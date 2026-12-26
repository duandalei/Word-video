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
    job.promise = fetch(key, { signal: controller.signal, cache:retry ? 'reload' : 'default' }).then(response => {
      if (!response.ok) throw Error('HTTP ' + response.status);
      return response.arrayBuffer();
    }).then(bytes => new Promise((resolve, reject) => {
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
    const net = navigator.connection;
    if (context && word && !document.hidden && !(net && (net.saveData || /2g/.test(net.effectiveType)))) {
      const key = url(word);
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
