(() => {
  const $ = id => document.getElementById(id);
  const icon = path => '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="' + path + '"/></svg>';
  const speaker = icon('M3 9h4l5-5v16l-5-5H3z M16 9q3 3 0 6 M19 5q7 7 0 14');
  $('player').innerHTML = `
    <div class="track"><div id="fill"></div></div>
    <button id="card" type="button">
      <span class="stage" aria-hidden="true"><span id="art"></span><span id="companion"></span><span id="fx"></span></span>
      <strong id="word" lang="en"></strong><span id="ipa" lang="en"></span><span id="cn"></span>
    </button>
    <div class="sound-line"><span id="status" role="status"></span><button id="switchAudio" hidden>没声音？切换</button></div>
    <div class="controls">
      <button id="prev" aria-label="上一个">${icon('M15 5l-7 7 7 7')}</button>
      <button id="play"></button>
      <button id="next" aria-label="下一个">${icon('M9 5l7 7-7 7')}</button>
    </div>
    <div class="bar"><h2>本课单词 <small id="heardCount"></small></h2><button id="all" aria-pressed="false"></button></div>
    <nav id="chips" aria-label="选择单词"></nav>`;
  const key = 'wv:' + location.pathname.split('/').pop();
  const classId = document.body.dataset.class || '1';
  try { sessionStorage.setItem('wv:class', classId); } catch (_) {}
  try { localStorage.setItem('wv:class', classId); } catch (_) {}
  const chips = $('chips'), art = $('art'), companion = $('companion');
  const learned = new Set();
  let index = 0, auto = false, timer, state;
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (saved && Array.isArray(saved.heard)) {
      index = Math.max(0, LESSONS.findIndex(item => item.word === saved.word));
      for (const item of LESSONS) if (saved.heard.includes(item.word)) learned.add(item.word);
    }
  } catch (_) {}
  function save() {
    try {
      localStorage.setItem(key, JSON.stringify({word:LESSONS[index].word, heard:[...learned]}));
      localStorage.setItem(classId === '1' ? 'wv:last' : 'wv:last:2', key);
    } catch (_) {}
  }

  function continuous(value) {
    clearTimeout(timer);
    auto = value;
    $('all').setAttribute('aria-pressed', value);
    $('all').innerHTML = value ? '停止连读' : icon('M4 7h14l-3-3M20 17H6l3 3M4 7v5m16 5v-5') + '全部连读';
  }
  const messages = {
    idle:'点图片或单词，听美式发音', loading:'正在加载发音…', playing:'正在播放 · 美式英语',
    blocked:'浏览器需要授权，请再点一次发音',
    done:'本课全部听完啦！点任意单词再听一次',
    heard:'听完了，跟着读一遍吧', waiting:'连读中…'
  };
  function report(value) {
    state = value;
    if (['idle','blocked','error'].includes(value)) actor?.stop?.();
    $('switchAudio').hidden = !reader.switchMode;
    const error = value === 'error' || value === 'blocked';
    if (error) continuous(false);
    $('status').textContent = messages[value] || (navigator.onLine ? '发音加载失败，请点重试' : '已离线，联网后可重试');
    $('status').classList.toggle('error', error);
    const busy = value === 'playing' || value === 'loading' || value === 'waiting';
    $('play').innerHTML = busy ? icon('M6 6h12v12H6z') + '停止' : speaker + (error ? '重试' : '听发音');
    $('card').classList.toggle('playing', value === 'playing');
  }

  function updateCount() {
    $('heardCount').textContent = '已听 ' + learned.size + '/' + LESSONS.length;
  }
  updateCount();
  function finish() {
    learned.add(LESSONS[index].word);
    updateCount();
    chips.children[index].classList.add('heard');
    save();
    if (auto && index + 1 < LESSONS.length) {
      report('waiting');
      timer = setTimeout(() => show(index + 1, true), 750);
    } else {
      continuous(false);
      report(learned.size === LESSONS.length ? 'done' : 'heard');
    }
  }
  const reader = typeof createReader === 'function' ? createReader(report, finish) :
    {stop(){}, warm(){}, play(){ report('error'); $('status').textContent = '播放器未加载，请刷新页面'; }};

  let actor;
  function animate(item, replay=false) {
    art.className = item.group ? 'art group' : 'art';
    companion.className = 'art-sm';
    $('fx').textContent = '';
    if (actor) {
      art.className = 'actor';
      if (replay) actor.play();
      return;
    }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    void art.offsetWidth;
    art.classList.add('anim-' + item.anim);
    if (item.anim === 'grow') companion.classList.add('anim-shrink');
    const effects = ['shine','photo','zap'].includes(item.anim) ? ['✦','✧','✦'] : [];
    effects.slice(0, 3).forEach((symbol, n) => {
      const particle = document.createElement('i');
      particle.textContent = symbol;
      particle.style.setProperty('--x', (n - 1) * 90 + 'px');
      $('fx').append(particle);
    });
  }
  function speak() {
    clearTimeout(timer);
    reader.play(LESSONS[index].word, LESSONS[index + 1]?.word);
    animate(LESSONS[index], true);
  }
  function centerChip() {
    const current = chips.children[index];
    const left = current.offsetLeft - (chips.clientWidth - current.offsetWidth) / 2;
    const top = current.offsetTop - (chips.clientHeight - current.offsetHeight) / 2;
    if (chips.scrollTo && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      chips.scrollTo({left,top,behavior:'smooth'});
    } else {
      chips.scrollLeft = left;
      chips.scrollTop = top;
    }
  }
  function draw(item) {
    actor?.destroy();
    art.textContent = item.art || item.chip;
    if (item.part) art.innerHTML = item.face ? faceSvg(item.part) : bodySvg(item.part, item.back);
    else if (window.drawPicture) window.drawPicture(art, item.word);
    art.style.setProperty('--scale', item.scale || 1);
    companion.hidden = !item.small;
    companion.textContent = item.small || '';
    companion.dataset.label = item.smallLabel || '';
    actor = window.paintScene?.(art,item,index);
    if (actor) companion.hidden = true;
  }
  // An illustration may arrive after the first tap. Only repaint the current word.
  for (const script of document.querySelectorAll('script[async][src="pictures.js"],script[async][src="family.js"],script[async][src="elephant.js"]')) {
    script.addEventListener('load', () => {
      if (!window.paintScene || (script.getAttribute('src') === 'elephant.js' && index !== 1 && index !== 2)) return;
      const item = LESSONS[index];
      draw(item);
      animate(item, state === 'playing');
    }, {once:true});
  }
  function show(i, play) {
    index = (i + LESSONS.length) % LESSONS.length;
    const item = LESSONS[index];
    const current = chips.children[index];
    chips.querySelector('[aria-current]')?.removeAttribute('aria-current');
    current.setAttribute('aria-current', 'true');
    centerChip();
    $('prog').textContent = (index + 1) + ' / ' + LESSONS.length;
    $('fill').style.width = ((index + 1) * 100 / LESSONS.length) + '%';
    $('card').style.setProperty('--accent-ink', item.ink);
    $('card').style.setProperty('--accent-soft', item.color + '33');
    $('word').textContent = item.word;
    $('word').className = item.word.length > 17 ? 'long' : item.word.length > 9 ? 'medium' : '';
    $('ipa').textContent = item.ipa;
    $('cn').textContent = item.cn;
    draw(item);
    if (play) {
      speak();
      save();
    } else {
      animate(item);
      report('idle');
      reader.warm(item.word);
    }
  }

  LESSONS.forEach((item, i) => {
    const button = document.createElement('button');
    const picture = document.createElement('span');
    picture.textContent = i + 1;
    picture.setAttribute('aria-hidden','true');
    button.append(picture, item.word);
    button.lang = 'en';
    button.classList.toggle('heard', learned.has(item.word));
    button.onclick = () => show(i, true);
    chips.append(button);
  });
  function stop() {
    continuous(false);
    reader.stop();
    report('idle');
  }
  $('card').onclick = speak;
  $('switchAudio').onclick = () => {
    continuous(false);
    reader.switchMode();
    speak();
  };
  $('play').onclick = () => ['loading','playing','waiting'].includes(state) ? stop() : speak();
  $('prev').onclick = () => show(index - 1, true);
  $('next').onclick = () => show(index + 1, true);
  $('all').onclick = () => {
    if (auto) return stop();
    continuous(true);
    show(0, true);
  };
  document.addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.repeat) return;
    if (e.key === 'ArrowRight') show(index + 1, true);
    else if (e.key === 'ArrowLeft') show(index - 1, true);
    else if (e.key === 'Escape') stop();
    else if (e.key === ' ' && !e.target.closest('button,a')) speak();
    else return;
    e.preventDefault();
  });
  window.addEventListener('pagehide', stop);
  window.addEventListener('resize', centerChip);
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  continuous(false);
  show(index, false);
})();
