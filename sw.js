importScripts('offline-list.js');
const CACHE = 'word-video-v20';
const MEDIA = 'word-video-speech-1';
const shell = ['index.html','app.css','motions.css','lesson.js','audio.js','shelf.js',
  'pictures.js','elephant.js','fonts/baloo2-latin.woff2','sw-register.js','manifest.json'];
const files = [...new Set([...shell, 'family.js', ...self.offlineFiles, 'icons/icon-192.png',
  'icons/icon-512.png','icons/icon-maskable-512.png','icons/apple-touch-icon.png'])];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache =>
    cache.addAll(shell.map(path => new Request(path,{cache:'reload'})))));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (/^word-video-v\d+$/.test(name) && name !== CACHE) {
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
        await cached(new Request(client.url)).catch(() => {});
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
  if (event.data !== 'download' || !event.ports[0]) return;
  const port = event.ports[0];
  let cursor = 0, done = 0, failed = 0;
  async function worker() {
    while (cursor < files.length) {
      const file = files[cursor++];
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 15000);
      try { await cached(new Request(file, {signal:controller.signal}), true); }
      catch (_) { failed++; }
      finally { clearTimeout(timeout); }
      port.postMessage({done:++done, total:files.length, failed});
    }
  }
  event.waitUntil(Promise.all([worker(),worker(),worker()]));
});
