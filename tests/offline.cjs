const assert = require('node:assert/strict');
const {chromium} = require('playwright');
const serve = require('./server.cjs');

(async()=>{
  const attempts = {};
  const server = await serve((file,res)=>{
    attempts[file] = (attempts[file] || 0)+1;
    if (file === 'class2-finger-family.html' && attempts[file]===1) {
      res.writeHead(503);
      res.end();
      return true;
    }
    if (file === 'g4-peek-a-boo.html' && attempts[file]===1) {
      res.setHeader('Content-Length',5000);
      res.write('truncated');
      setTimeout(()=>res.destroy(),80);
      return true;
    }
    if (file === 'l2-i-have-a-pet-cat.html' && attempts[file]===1) {
      res.writeHead(502);
      res.end();
      return true;
    }
    if (file === 'l3-rain-rain-go-away.html') {
      res.writeHead(503,{'Retry-After':'60'});
      res.end();
      return true;
    }
  });
  const browser = await chromium.launch({channel:'chrome'});
  try {
    const context = await browser.newContext({viewport:{width:320,height:568},isMobile:true});
    let page = await context.newPage();
    page.setDefaultTimeout(10000);
    // Seed a previous installation before the application registers its worker.
    await page.goto(server.url+'manifest.json');
    await page.evaluate(async () => {
      localStorage.setItem('wv:class','2');
      const old = await caches.open('word-video-v20');
      await old.addAll(['audio/zoo.bin','art/forest.webp','zoo.html']);
      await old.put('g4-peek-a-boo.html',new Response('obsolete page'));
      await old.put('art/l2.webp',new Response('obsolete'));
    });
    await page.goto(server.url);
    await page.waitForSelector('#save:visible');
    assert.match(await page.innerText('#save'),/2班/);
    await page.click('#save');
    await page.waitForFunction(()=>!document.querySelector('#save').disabled);
    assert.match(await page.innerText('#notice'),/已保存2班/);
    assert.equal(attempts['class2-finger-family.html'],2);
    assert.equal(attempts['zoo.html'],1);
    assert.equal(attempts['g4-peek-a-boo.html'],2);
    const paths = await page.evaluate(async()=>{
      const names = await caches.keys();
      const cache = await caches.open(names.find(name=>/^word-video-v\d+$/.test(name)));
      return (await cache.keys()).map(req=>req.url);
    });
    for (const file of ['audio/zoo.bin','art/forest.webp','zoo.html','class2-finger-family.html','family.js']) {
      assert(paths.includes(server.url+file),file);
    }
    for (const file of ['art/l2.webp','audio/g4-peek-a-boo.bin','l2-i-have-a-pet-cat.html']) {
      assert(!paths.includes(server.url+file),file);
    }
    await page.goto(server.url+'l2-i-have-a-pet-cat.html');
    await page.waitForSelector('#card');
    assert.equal(attempts['l2-i-have-a-pet-cat.html'],2);
    const unavailable = await page.goto(server.url+'l3-rain-rain-go-away.html');
    assert.equal(unavailable.status(),503);
    assert.equal(attempts['l3-rain-rain-go-away.html'],1);
    assert.match(await page.innerText('body'),/重新加载/);
    await page.evaluate(()=>localStorage.setItem('wv:class','2'));
    await page.close();
    await context.setOffline(true);
    page = await context.newPage();
    page.setDefaultTimeout(8000);
    await page.goto(server.url);
    assert.match(await page.innerText('#save'),/2班/);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await page.click('#start');
    await page.locator('#chips button').last().click();
    await page.waitForSelector('#chips button:last-child.heard');
    assert.equal(await page.innerText('#word'),'bathroom');
    assert.equal(await page.locator('#art .duck').count(),1);
    console.log('Cache migration, class 2 download, offline restart and last recording OK');
  } finally {await browser.close();server.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
