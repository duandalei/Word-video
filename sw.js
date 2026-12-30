importScripts('offline-list.js');
const CACHE = 'word-video-v24';
const MEDIA = 'word-video-speech-1';
const shell = ['index.html','app.css','shelf.js','fonts/baloo2-latin.woff2','sw-register.js','manifest.json'];
const lessons = ['motions.css','lesson.js','audio.js','pictures.js','elephant.js','family.js'];
const icons = ['icons/owl-32.png','icons/owl.svg','icons/icon-192.png','icons/icon-512.png','icons/icon-maskable-512.png','icons/apple-touch-icon.png'];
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
      else if (request.url.endsWith('.html')) {
        // Keep previously saved lessons available after a page-only update.
        await cached(new Request(request,{cache:'no-cache'}),true);
      }
    } catch (_) { /* Missing or evicted assets can be loaded on demand. */ }
  }
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const previous = (await caches.keys()).filter(oldVersion);
    // On first visit the browser has already fetched the shelf. Reuse its HTTP cache.
    const initial = previous.length ? [...shell,...lessons,...icons] : shell;
    await Promise.all(initial.map(path => cached(new Request(path,{cache:previous.length?'no-cache':'default'}),true)));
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

const transient = new Set([408,500,502,503,504]);
const pause = ms => new Promise(resolve=>setTimeout(resolve,ms));

// Retry only a failed read. Never race healthy requests or replay an audio gesture.
async function fetchResource(request, destination) {
  if (!destination && !/\.(html|css|js)$/.test(request.url)) return fetch(request);
  for (let attempt=0; attempt<2; attempt++) {
    const controller = new AbortController();
    const abort = () => controller.abort();
    if (request.signal.aborted) abort();
    request.signal.addEventListener('abort',abort,{once:true});
    // Background downloads need the whole file. For streaming pages, stop the
    // timer as soon as headers arrive so slow but healthy transfers can finish.
    const timeout = setTimeout(abort,destination || attempt ? 15000 : 9000);
    let retryable = true;
    try {
      const response = await fetch(request,{signal:controller.signal,cache:attempt?'no-cache':request.cache});
      const htmlError = response.status === 200 && !request.url.endsWith('.html') &&
        /text\/html/i.test(response.headers.get('content-type'));
      if (transient.has(response.status) || htmlError || (destination && response.status !== 200)) {
        retryable = !response.headers.has('retry-after') && (transient.has(response.status) || htmlError);
        response.body?.cancel().catch(()=>{});
        throw Error('Unexpected response: '+response.status);
      }
      if (destination) await destination.put(request,response);
      return response;
    } catch (error) {
      if (attempt || !retryable || request.signal.aborted || !self.navigator.onLine || error.name === 'QuotaExceededError') throw error;
    } finally {
      clearTimeout(timeout);
      request.signal.removeEventListener('abort',abort);
    }
    await pause(350);
  }
}

async function cached(request, strict = false, event) {
  const speech = new URL(request.url).pathname.endsWith('.mp3');
  const cache = await caches.open(speech ? MEDIA : CACHE);
  const hit = !(speech && request.cache === 'reload') && await cache.match(request);
  if (hit) return hit;
  if (strict) return fetchResource(request,cache);
  const response = await fetchResource(request);
  if (response.status === 200 && (request.url.endsWith('.html') || !/text\/html/i.test(response.headers.get('content-type')))) {
    const writing = cache.put(request, response.clone()).catch(() => {});
    if (event) event.waitUntil(writing);
    else await writing;
  }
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
    return new Response('<meta charset="utf-8"><meta name="viewport" content="width=device-width"><p>暂时无法打开这节课，请检查网络连接。</p><p><a href="">重新加载</a>　<a href="index.html">回到故事书架</a></p>',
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
      try { await cached(new Request(file),true); }
      catch (_) { failed++; }
      port.postMessage({done:++done, total:selection.length, failed});
    }
  }
  event.waitUntil(Promise.all([worker(),worker(),worker()]));
});
