importScripts('offline-list.js');
const CACHE = 'word-video-v21';
const MEDIA = 'word-video-speech-1';
const shell = ['index.html','app.css','shelf.js','fonts/baloo2-latin.woff2','sw-register.js','manifest.json'];
const lessons = ['motions.css','lesson.js','audio.js','pictures.js','elephant.js','family.js'];
const icons = ['icons/icon-192.png','icons/icon-512.png','icons/icon-maskable-512.png','icons/apple-touch-icon.png'];
const files = [...new Set([...shell,...lessons,...self.offlineFiles,...icons])];
const secondClass = [...shell,...icons,'art/hero.webp','art/family.svg','family.js','motions.css',
  'lesson.js','audio.js','class2-finger-family.html'];
const oldVersion = name => /^word-video-v\d+$/.test(name) && name !== CACHE;

async function reuseLessons(old, cache) {
  const ids = new Map(self.offlineFiles.map((path,i) => [new URL(path,self.registration.scope).href,self.revisions[i]]));
  for (const request of await old.keys()) {
    const expected = ids.get(request.url);
    if (!expected || request.url.endsWith('/index.html')) continue;
    try {
      const response = await old.match(request);
      if (response?.status !== 200) continue;
      const digest = await crypto.subtle.digest('SHA-256',await response.clone().arrayBuffer());
      const id = btoa(String.fromCharCode(...new Uint8Array(digest))).slice(0,16);
      if (id === expected) await cache.put(request,response);
    } catch (_) { /* Missing or evicted assets can be loaded on demand. */ }
  }
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const previous = (await caches.keys()).filter(oldVersion);
    // On first visit the browser has already fetched the shelf. Reuse its HTTP cache.
    const initial = previous.length ? [...shell,...lessons,...icons] : shell;
    await cache.addAll(initial.map(path => new Request(path,{cache:previous.length?'no-cache':'default'})));
    for (const name of previous) await reuseLessons(await caches.open(name),cache);
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (oldVersion(name)) {
        const old = await caches.open(name);
        const audio = await caches.open(MEDIA);
        // Carry previously downloaded recordings into the new on-demand cache.
        for (const req of await old.keys()) {
          if (req.url.endsWith('.mp3') && !await audio.match(req)) {
            await audio.put(req, await old.match(req)).catch(() => {});
          }
        }
        await caches.delete(name);
      }
    }
    await self.clients.claim();
    for (const client of await self.clients.matchAll()) {
      const path = new URL(client.url).pathname;
      if (path.endsWith('.html') && !path.endsWith('/index.html')) {
        const url = new URL(client.url);
        url.search = '';
        const scripts = ['lesson.js','audio.js','motions.css',path.endsWith('/class2-finger-family.html')?'family.js':'pictures.js'];
        if (path.endsWith('/zoo.html')) scripts.push('elephant.js');
        await Promise.all([url.href,...scripts].map(file => cached(new Request(file)).catch(() => {})));
      }
    }
  })());
});

async function cached(request, strict = false, event) {
  const speech = new URL(request.url).pathname.endsWith('.mp3');
  const cache = await caches.open(speech ? MEDIA : CACHE);
  const hit = !(speech && request.cache === 'reload') && await cache.match(request);
  if (hit) return hit;
  const response = await fetch(request);
  if (response.status === 200 && (!speech || !/text\/html/.test(response.headers.get('content-type')))) {
    const writing = cache.put(request, response.clone());
    if (event) event.waitUntil(writing.catch(() => {}));
    else if (strict) await writing;
    else await writing.catch(() => {});
  } else if (strict) throw Error('Incomplete download');
  return response;
}

// Native media elements can probe a recording using a single byte range.
async function rangeResponse(request) {
  const match = /^bytes=(\d+)-(\d*)$/.exec(request.headers.get('range'));
  if (!match) return fetch(request);
  const full = await cached(new Request(request.url));
  if (!full.ok) return full;
  const bytes = await full.arrayBuffer();
  const start = Number(match[1]);
  const end = Math.min(match[2] ? Number(match[2]) : bytes.byteLength - 1, bytes.byteLength - 1);
  if (start > end) return new Response(null, {status:416,headers:{'Content-Range':'bytes */'+bytes.byteLength}});
  return new Response(bytes.slice(start, end + 1), {status:206, headers:{
    'Content-Type':'audio/mpeg', 'Accept-Ranges':'bytes',
    'Content-Length':String(end - start + 1),
    'Content-Range':'bytes ' + start + '-' + end + '/' + bytes.byteLength
  }});
}

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || !req.url.startsWith(self.registration.scope)) return;
  if (req.headers.has('range')) {
    if (req.url.endsWith('.mp3')) event.respondWith(rangeResponse(req));
    return;
  }
  const url = new URL(req.url);
  if (url.pathname.endsWith('/')) url.pathname += 'index.html';
  if (!/\.(html|css|js|woff2|svg|png|webp|json|mp3|bin)$/.test(url.pathname)) return;
  if (req.mode === 'navigate') url.search = '';
  const resource = req.mode === 'navigate' ? new Request(url.href) : req;
  event.respondWith(cached(resource, false, event).catch(async () => {
    if (req.mode !== 'navigate') return Response.error();
    return new Response('<meta charset="utf-8"><meta name="viewport" content="width=device-width"><p>这节课还没离线保存。请联网后刷新。</p><a href="index.html">回到故事书架</a>',
      {status:503, headers:{'Content-Type':'text/html; charset=utf-8'}});
  }));
});

self.addEventListener('message', event => {
  if (!['download','download-class2'].includes(event.data) || !event.ports[0]) return;
  const selection = event.data === 'download-class2' ? secondClass : files;
  const port = event.ports[0];
  let cursor = 0, done = 0, failed = 0;
  async function worker() {
    while (cursor < selection.length) {
      const file = selection[cursor++];
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 15000);
      try { await cached(new Request(file, {signal:controller.signal}), true); }
      catch (_) { failed++; }
      finally { clearTimeout(timeout); }
      port.postMessage({done:++done, total:selection.length, failed});
    }
  }
  event.waitUntil(Promise.all([worker(),worker(),worker()]));
});
