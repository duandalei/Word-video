const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const types = {html:'text/html',js:'text/javascript',css:'text/css',mp3:'audio/mpeg',svg:'image/svg+xml',json:'application/json',png:'image/png',woff2:'font/woff2'};
types.webp = 'image/webp';
types.bin = 'application/octet-stream';
module.exports = async function serve(intercept) {
  const server = http.createServer((req,res) => {
    const file = decodeURIComponent(req.url.split('?')[0].slice('/Word-video/'.length)) || 'index.html';
    const type = types[path.extname(file).slice(1)];
    if (!type || !/^(?:(?:audio|icons|fonts|art)\/)?[^/\\:]+$/.test(file) || !fs.existsSync(file)) return res.writeHead(404).end();
    res.setHeader('Content-Type',type);
    if (intercept?.(file,res)) return;
    res.end(fs.readFileSync(file));
  });
  await new Promise(resolve => server.listen(0,'127.0.0.1',resolve));
  return {url:'http://127.0.0.1:' + server.address().port + '/Word-video/', close:()=>server.close()};
};
