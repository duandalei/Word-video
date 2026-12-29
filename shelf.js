(() => {
  const $ = id => document.getElementById(id);
  const allBooks = [...document.querySelectorAll('.book')];
  // Keep distant covers off the network even on browsers with a large lazy-load margin.
  const reveal = image => {
    image.src = image.dataset.src;
    image.removeAttribute('data-src');
  };
  const covers = document.querySelectorAll('.cover img[data-src]');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        observer.unobserve(entry.target);
        reveal(entry.target);
      }
    }, {rootMargin:'80px 0px'});
    covers.forEach(image => observer.observe(image));
  }
  const filters = $('filters');
  const classes = $('classes');
  const save = $('save'), notice = $('notice');
  let books, classId = '1';
  function labelDownload(){
    save.textContent = classId === '2' ? '存2班 · 0.4 MB' : '存全部 · 7.5 MB';
  }
  for (const book of allBooks) {
    const count = book.querySelector('.count');
    count.dataset.total = parseInt(count.textContent);
  }
  classes.onclick = event => {
    if (!event.target.matches('button')) return;
    classId = event.target.dataset.class;
    try { sessionStorage.setItem('wv:class', classId); } catch (_) {}
    try { localStorage.setItem('wv:class', classId); } catch (_) {}
    network();
    refresh();
  };
  function filter(label) {
    for (const button of filters.children) button.setAttribute('aria-pressed', button.textContent === label);
    for (const book of allBooks) {
      book.hidden = !books.includes(book) || (label !== '全部' && book.dataset.group !== label);
      if (!book.hidden && !('IntersectionObserver' in window)) {
        const cover = book.querySelector('img[data-src]');
        if (cover) reveal(cover);
      }
    }
  }
  filters.onclick = event => {
    if (!event.target.matches('button')) return;
    const label = event.target.textContent;
    filter(label);
    try { sessionStorage.setItem('wv:group', label); } catch (_) {}
  };
  function refresh() {
    try {
      const saved = sessionStorage.getItem('wv:class') || localStorage.getItem('wv:class');
      if (saved) classId = saved === '2' ? '2' : '1';
    } catch (_) {}
    if (!save.disabled) labelDownload();
    for (const button of classes.children) button.setAttribute('aria-pressed', button.dataset.class === classId);
    books = allBooks.filter(book => (book.dataset.class || '1') === classId);
    const total = books.reduce((sum, book) => sum + Number(book.querySelector('.count').dataset.total), 0);
    $('summary').textContent = books.length + ' 个故事 · ' + total + ' 个词条';
    $('intro').textContent = '点点图片，听听美式发音';
    $('start').href = books[0].href;
    $('start').textContent = '开始学习';
    filters.hidden = books.length === 1;
    filter('全部');
    try {
      const group = sessionStorage.getItem('wv:group');
      if (!filters.hidden && books.some(b => b.dataset.group === group)) filter(group);
      for (const book of books) {
        const key = 'wv:' + book.getAttribute('href');
        const saved = JSON.parse(localStorage.getItem(key));
        if (!Array.isArray(saved?.heard)) continue;
        const count = book.querySelector('.count');
        const total = count.dataset.total;
        count.textContent = saved.heard.length === Number(total) ? '✓ 全部听完' : '已听 ' + saved.heard.length + ' / ' + total;
        if (localStorage.getItem(classId === '1' ? 'wv:last' : 'wv:last:2') === key) {
          $('intro').textContent = book.querySelector('strong').textContent + ' · ' + saved.word;
          $('start').href = book.href;
          $('start').textContent = '继续学习';
        }
      }
    } catch (_) { /* Storage is optional in private browsers. */ }
  }
  refresh();
  window.addEventListener('pageshow', refresh);

  function network() {
    if (!save.disabled) notice.textContent = navigator.onLine ? '' : '已离线，可打开已保存的课程。';
  }
  network();
  window.addEventListener('online', network);
  window.addEventListener('offline', network);
  if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
  navigator.serviceWorker.ready.then(reg => {
    save.hidden = false;
    labelDownload();
    save.onclick = () => {
      const selected = classId;
      const scope = selected === '2' ? '2班课程' : '全部故事';
      const channel = new MessageChannel();
      save.disabled = true;
      notice.textContent = '正在保存' + scope + '，请保持页面打开。';
      let timeout;
      function finish(message) {
        clearTimeout(timeout);
        save.disabled = false;
        if (classId !== selected) labelDownload();
        notice.textContent = message;
        channel.port1.close();
      }
      function guard() {
        clearTimeout(timeout);
        timeout = setTimeout(() => finish('下载中断，请重试。已保存的内容会保留。'), 30000);
      }
      guard();
      channel.port1.onmessage = ({data}) => {
        guard();
        save.textContent = '保存中 ' + Math.floor(data.done * 100 / data.total) + '%';
        if (data.done !== data.total) return;
        save.textContent = data.failed ? '继续下载' : '检查离线包';
        finish(data.failed ? data.failed + ' 个文件未保存，请联网后继续下载。' : '已保存' + scope + '和发音，可离线学习。');
      };
      reg.active.postMessage(selected === '2' ? 'download-class2' : 'download', [channel.port2]);
    };
  });
})();
