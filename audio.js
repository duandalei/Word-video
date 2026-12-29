// One owner for the active gesture, network work and playback.
function createReader(report, completed) {
  const Context = window.AudioContext || window.webkitAudioContext;
  const buffers = new Map();
  const pending = new Map();
  const missing = new Set();
  let context, source, media, generation = 0, watchdog;
  let volume, objectURL;
  const webAvailable = Context && window.fetch && window.AbortController && location.protocol !== 'file:';
  const mobile = /iPhone|iPad|iPod|Android|HarmonyOS|OpenHarmony|MicroMessenger|HUAWEI/i.test(navigator.userAgent)
    || (/Mac/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  let native = !webAvailable || mobile;
  try {
    const mode = sessionStorage.getItem('wv:audio');
    if (mode && webAvailable) native = mode === 'media';
  } catch (_) {}
  // Avoid opening a second audio session on iOS until Web Audio is requested.
  function openContext() {
    if (context && context.state !== 'closed') return true;
    if (!webAvailable) return false;
    try {
      context = new Context();
      volume = context.createGain();
      volume.connect(context.destination);
      return true;
    } catch (_) { context = null; return false; }
  }
  if (!native && !openContext()) native = true;

  function url(word) {
    return 'audio/' + word.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') + '.mp3';
  }

  // Keep compressed bytes for this lesson only. decodeAudioData takes
  // ownership of its input, so give it a fresh slice on every cache miss.
  const recordings = new Map();
  const keys = LESSONS.map(item => url(item.word));
  // Some native players only accept HTTP URLs. The worker serves their
  // range requests from this cache even when the device is offline.
  const nativeCache = native && window.isSecureContext && window.caches && navigator.serviceWorker?.controller
    ? caches.open('word-video-speech-1').catch(() => null) : null;
  const waiting = new Map();
  function storeClip(key, bytes) {
    recordings.set(key, bytes);
    waiting.get(key)?.();
    if (nativeCache) nativeCache.then(cache => cache?.put(key,
      new Response(bytes, {headers:{'Content-Type':'audio/mpeg'}}))).catch(() => {});
  }
  function embedded(clips, offset) {
    clips.forEach((encoded, i) => {
      storeClip(keys[offset + i], Uint8Array.from(atob(encoded), c => c.charCodeAt(0)));
    });
  }
  let receivingClips = false;
  function finishEmbedded(){
    receivingClips = false;
    const more = document.getElementById('remaining-recordings');
    if (!more) return;
    try { embedded(JSON.parse(more.textContent), 2); }
    catch (_) { /* A truncated page can still use individual MP3s. */ }
    more.remove();
  }
  let pack, download;
  const tag = document.getElementById('recordings');
  if (tag) {
    try {
      const info = JSON.parse(tag.textContent);
      embedded(info.first, 0);
      if (!info.pack) {
        receivingClips = document.readyState === 'loading';
        if (receivingClips) document.addEventListener('DOMContentLoaded', finishEmbedded, {once:true});
        else finishEmbedded();
      }
      if (info.pack && location.protocol !== 'file:' && window.fetch && window.AbortController) pack = info;
    } catch (_) { /* Individual MP3s remain available. */ }
    tag.remove();
  }

  function startPack() {
    if (!pack || download) return;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);
    download = fetch(pack.pack, {signal:controller.signal}).then(async response => {
      if (!response.ok) return;
      const total = pack.sizes.reduce((sum, size) => sum + size, 0);
      const bytes = new Uint8Array(total);
      let available = 0, offset = 0, index = 0;
      function append(chunk) {
        bytes.set(chunk, available);
        available += chunk.length;
        while (index < pack.sizes.length && offset + pack.sizes[index] <= available) {
          const end = offset + pack.sizes[index];
          storeClip(keys[index + pack.first.length], bytes.subarray(offset, end));
          offset = end;
          index++;
        }
      }
      if (!response.body?.getReader) return append(new Uint8Array(await response.arrayBuffer()));
      const stream = response.body.getReader();
      while (true) {
        const chunk = await stream.read();
        if (chunk.done) break;
        append(chunk.value);
      }
    }).catch(() => {}).finally(() => clearTimeout(timeout));
  }
  const net = navigator.connection;
  const conserve = net && (net.saveData || /2g/.test(net.effectiveType));
  if (!conserve || !navigator.onLine) startPack();

  async function readBytes(key, signal, retry) {
    if (!retry && !recordings.has(key) && download) {
      // Give an in-flight pack a short head start before requesting a single file.
      const arrives = new Promise(resolve => waiting.set(key,resolve));
      await Promise.race([download, arrives, new Promise(resolve => setTimeout(resolve, 500))]);
      waiting.delete(key);
    }
    if (!retry && recordings.has(key)) return recordings.get(key).slice().buffer;
    const response = await fetch(key, {signal, cache:retry ? 'reload' : 'default'});
    if (!response.ok) throw Error('HTTP ' + response.status);
    return response.arrayBuffer();
  }

  function retain(keys) {
    pending.forEach((job, key) => {
      if (!keys.includes(key)) {
        pending.delete(key);
        job.controller.abort();
      }
    });
  }

  // Keep a 70 ms guard before the first quiet consonant. Never skip more
  // than 120 ms. Modest gain compensation leaves at least 5% peak headroom.
  function measure(buffer) {
    let onset = buffer.length, peak = 0;
    for (let c = 0; c < buffer.numberOfChannels; c++) {
      const channel = buffer.getChannelData(c);
      for (let i = 0; i < channel.length; i++) {
        const value = Math.abs(channel[i]);
        if (value > peak) peak = value;
        if (value > .0005 && i < onset) onset = i;
      }
    }
    if (!peak) throw Error('Silent recording');
    const offset = Math.max(0, Math.min(.12, onset / buffer.sampleRate - .07));
    return {buffer, offset, gain:Math.min(1.4, .8 / peak)};
  }

  function load(key, retry = false) {
    if (missing.delete(key)) return Promise.reject(Error('HTTP 404'));
    if (buffers.has(key)) return Promise.resolve(buffers.get(key));
    if (pending.has(key)) return pending.get(key).promise;
    const controller = new AbortController();
    const job = { controller };
    const timer = setTimeout(() => controller.abort(), 6500);
    job.promise = readBytes(key, controller.signal, retry).then(bytes => new Promise((resolve, reject) => {
      // Old Safari only calls the callbacks. Modern engines also reject a Promise.
      const decoding = context.decodeAudioData(bytes, resolve, reject);
      if (decoding) decoding.catch(reject);
    })).then(measure).then(buffer => {
      if (!controller.signal.aborted) {
        if (buffers.size >= 6) buffers.delete(buffers.keys().next().value);
        buffers.set(key, buffer);
      }
      return buffer;
    }).finally(() => {
      clearTimeout(timer);
      if (pending.get(key) === job) pending.delete(key);
    });
    pending.set(key, job);
    return job.promise;
  }

  function warm(word) {
    if (!native && context && word && !document.hidden && (!conserve || recordings.has(url(word)))) {
      const key = url(word);
      if ((download || receivingClips) && !recordings.has(key)) return;
      if (missing.has(key)) return;
      load(key).catch(error => {
        if (error.message === 'HTTP 404' && !pending.has(key)) missing.add(key);
      });
    }
  }

  function stop(keep) {
    generation++;
    clearTimeout(watchdog);
    retain(keep ? [keep] : []);
    if (source) {
      source.onended = null;
      try { source.stop(); } catch (_) {}
      source.disconnect();
      source = null;
    }
    if (media) {
      media.onplaying = media.onerror = media.onended = null;
      media.pause();
      media.removeAttribute('src');
      media.load();
    }
    if (objectURL) URL.revokeObjectURL(objectURL);
    objectURL = null;
  }

  async function play(word, next, route = native ? 'media' : 'web', fallback = true) {
    const key = url(word);
    if (!recordings.has(key)) startPack();
    stop(key);
    const id = generation;
    function fail(error) {
      if (id !== generation) return;
      if (route === 'media' && objectURL && error?.name !== 'NotAllowedError') {
        return play(word, next, 'direct', fallback);
      }
      // A rejected play or a stalled session may need a fresh user gesture.
      // Never retry completed audio: browsers cannot detect physical silence.
      if (fallback && webAvailable && (route !== 'web' || error?.name === 'NotAllowedError' ||
          (error?.name === 'EncodingError' && recordings.has(key)) || error?.name === 'InvalidStateError' || !error)) {
        return play(word, next, route === 'web' ? 'media' : 'web', false);
      }
      stop();
      report(error && error.name === 'NotAllowedError' ? 'blocked' : 'error');
    }
    function ended() {
      if (id !== generation) return;
      if (!fallback) native = route !== 'web';
      stop(next && url(next));
      completed();
    }
    report('loading');
    watchdog = setTimeout(fail, 10000);
    try {
      try {
        if (navigator.audioSession) navigator.audioSession.type = 'playback';
      } catch (_) { /* Optional in embedded browsers. */ }
      if (route !== 'web') {
        if (!media) media = new Audio();
        if (route === 'media' && recordings.has(key) && window.URL?.createObjectURL) {
          try {
            objectURL = URL.createObjectURL(new Blob([recordings.get(key)], {type:'audio/mpeg'}));
          } catch (_) { /* Use same-origin MP3 below. */ }
        }
        media.onended = () => { if (media.ended) ended(); };
        media.onerror = () => { if (media.error) fail(media.error); };
        media.onplaying = () => { if (id === generation && !media.paused) report('playing'); };
        media.src = objectURL || key;
        await media.play();
        return;
      }
      if (!openContext()) return fail({name:'InvalidStateError'});
      // Call resume before the first await, while still inside the tap.
      const ready = context.state === 'running' ? undefined : context.resume();
      const data = load(key).catch(error => {
        if (id !== generation || error.message === 'HTTP 404' || !navigator.onLine) throw error;
        return load(key, true);
      });
      const [clip] = await Promise.all([data, ready]);
      if (id !== generation) return;
      if (context.state !== 'running') return fail({name:'NotAllowedError'});
      source = context.createBufferSource();
      source.buffer = clip.buffer;
      volume.gain.value = clip.gain;
      source.connect(volume);
      source.onended = ended;
      source.start(0, clip.offset);
      report('playing');
      warm(next);
    } catch (error) { fail(error); }
    finally { if (id === generation || !pending.has(key)) missing.delete(key); }
  }
  function switchMode() {
    native = !native;
    try { sessionStorage.setItem('wv:audio', native ? 'media' : 'web'); } catch (_) {}
  }
  return { play, stop, warm, switchMode: webAvailable ? switchMode : null };
}
