// One owner for the active gesture, network work and playback.
function createReader(report, completed) {
  const Context = window.AudioContext || window.webkitAudioContext;
  const buffers = new Map();
  const pending = new Map();
  const missing = new Set();
  let context, source, media, generation = 0, watchdog;
  let volume;
  if (Context && window.fetch && window.AbortController && location.protocol !== 'file:') {
    try {
      context = new Context();
      volume = context.createGain();
      volume.connect(context.destination);
    } catch (_) { context = null; }
  }

  function url(word) {
    return 'audio/' + word.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') + '.mp3';
  }

  // Keep compressed bytes for this lesson only. decodeAudioData takes
  // ownership of its input, so give it a fresh slice on every cache miss.
  const recordings = new Map();
  const keys = LESSONS.map(item => url(item.word));
  // Some native players only accept HTTP URLs. The worker serves their
  // range requests from this cache even when the device is offline.
  const nativeCache = !context && window.isSecureContext && navigator.serviceWorker?.controller
    ? caches.open('word-video-speech-1').catch(() => null) : null;
  const waiting = new Map();
  function storeClip(key, bytes) {
    recordings.set(key, bytes);
    waiting.get(key)?.();
    if (nativeCache) nativeCache.then(cache => cache?.put(key,
      new Response(bytes, {headers:{'Content-Type':'audio/mpeg'}}))).catch(() => {});
  }
  let pack, download;
  const tag = document.getElementById('recordings');
  if (tag) {
    try {
      const info = JSON.parse(tag.textContent);
      info.first.forEach((encoded, i) => {
        storeClip(keys[i], Uint8Array.from(atob(encoded), c => c.charCodeAt(0)));
      });
      if ((context || nativeCache) && window.fetch && window.AbortController) pack = info;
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
          storeClip(keys[index + 2], bytes.subarray(offset, end));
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
    if (context && word && !document.hidden && (!conserve || recordings.has(url(word)))) {
      const key = url(word);
      if (download && !recordings.has(key)) return;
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
    }
  }

  async function play(word, next) {
    const key = url(word);
    if (!recordings.has(key)) startPack();
    stop(key);
    const id = generation;
    function fail(error) {
      if (id !== generation) return;
      stop();
      report(error && error.name === 'NotAllowedError' ? 'blocked' : 'error');
    }
    function ended() {
      if (id !== generation) return;
      stop(next && url(next));
      completed();
    }
    report('loading');
    watchdog = setTimeout(fail, 16000);
    try {
      if (!context) {
        if (!media) media = new Audio();
        media.src = key;
        media.onended = ended;
        media.onerror = fail;
        media.onplaying = () => { if (id === generation) report('playing'); };
        await media.play();
        return;
      }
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
  return { play, stop, warm };
}
