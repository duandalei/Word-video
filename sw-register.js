if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
  const register = () => navigator.serviceWorker.register('sw.js', {updateViaCache:'none'}).catch(() => {
    const notice = document.getElementById('notice');
    if (notice) notice.textContent = '此浏览器暂时无法保存离线课程，仍可在线学习。';
  });
  if (document.readyState === 'complete') register();
  else window.addEventListener('load', register, {once:true});
}
