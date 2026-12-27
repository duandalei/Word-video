(() => {
  const $ = id => document.getElementById(id);
  const books = [...document.querySelectorAll('.book')];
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
  } else covers.forEach(reveal);
  const filters = $('filters');
  filters.hidden = false;
  function filter(label) {
    for (const button of filters.children) button.setAttribute('aria-pressed', button.textContent === label);
    books.forEach(book => { book.hidden = label !== '全部' && book.dataset.group !== label; });
  }
  filters.onclick = event => {
    if (!event.target.matches('button')) return;
    const label = event.target.textContent;
    filter(label);
    try { sessionStorage.setItem('wv:group', label); } catch (_) {}
  };
  function refresh() {
    try {
      const group = sessionStorage.getItem('wv:group');
      if (books.some(b => b.dataset.group === group)) filter(group);
      for (const book of books) {
        const key = 'wv:' + book.getAttribute('href');
        const saved = JSON.parse(localStorage.getItem(key));
        if (!Array.isArray(saved?.heard)) continue;
        const count = book.querySelector('.count');
        const total = count.dataset.total || parseInt(count.textContent);
        count.dataset.total = total;
        count.textContent = saved.heard.length === Number(total) ? '✓ 全部听完' : '已听 ' + saved.heard.length + ' / ' + total;
        if (localStorage.getItem('wv:last') === key) {
          $('intro').textContent = book.querySelector('strong').textContent + ' · ' + saved.word;
          $('start').href = book.href;
          $('start').textContent = '继续学习';
        }
      }
    } catch (_) { /* Storage is optional in private browsers. */ }
  }
  refresh();
  window.addEventListener('pageshow', refresh);

  const save = $('save'), notice = $('notice');
  function network() {
    if (!save.disabled) notice.textContent = navigator.onLine ? '' : '已离线，可打开已保存的课程。';
  }
  network();
  window.addEventListener('online', network);
  window.addEventListener('offline', network);
  if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
  navigator.serviceWorker.ready.then(reg => {
    save.hidden = false;
    save.textContent = '离线下载 · 3.5 MB';
    save.onclick = () => {
      const channel = new MessageChannel();
      save.disabled = true;
      notice.textContent = '正在保存全部故事，请保持页面打开。';
      let timeout;
      function finish(message) {
        clearTimeout(timeout);
        save.disabled = false;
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
        finish(data.failed ? data.failed + ' 个文件未保存，请联网后继续下载。' : '已保存全部故事和发音，可离线学习。');
      };
      reg.active.postMessage('download', [channel.port2]);
    };
  });
})();
