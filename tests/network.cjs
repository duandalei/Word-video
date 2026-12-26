const {chromium} = require('playwright');
const assert = require('node:assert/strict');
const serve = require('./server.cjs');

(async()=>{
  const server = await serve();
  const browser = await chromium.launch({channel:'chrome'});
  try {
    const page = await browser.newPage({serviceWorkers:'block',viewport:{width:360,height:640},isMobile:true,hasTouch:true});
    page.setDefaultTimeout(7000);
    const errors = [];
    page.on('pageerror',e=>errors.push(e.message));
    // Reproduce the WeChat recording: each cold audio request costs 3 s.
    let packs = 0, singles = 0;
    await page.route(/\.(mp3|bin)$/,async route=>{
      if (route.request().url().endsWith('.bin')) packs++;
      else singles++;
      await new Promise(r=>setTimeout(r,3000));
      await route.continue();
    });
    await page.goto(server.url+'g4-peek-a-boo.html');
    await page.evaluate(()=>{
      window.latencies = [];
      let click;
      document.addEventListener('click',()=>{click=performance.now();},true);
      const start = AudioBufferSourceNode.prototype.start;
      AudioBufferSourceNode.prototype.start = function(...args) {
        start.apply(this,args);
        window.latencies.push(Math.round(performance.now()-click));
      };
    });
    for (let i=0;i<7;i++) {
      await page.tap(i===0 ? '#word' : '#next');
      await page.waitForFunction(n=>window.latencies.length===n,i+1,{timeout:1200});
      if (i<2) await page.waitForSelector('#chips button:nth-child('+(i+1)+').heard');
    }
    assert.equal(packs,1);
    assert.equal(singles,0);
    console.log('G4 click to Web Audio start (ms), 3000 ms audio delay:',await page.evaluate(()=>window.latencies));
    await page.unrouteAll();
    await page.route('**/*.bin',route=>route.abort());
    await page.goto(server.url+'g4-peek-a-boo.html');
    await page.locator('#chips button').nth(3).tap();
    await page.waitForSelector('#chips button:nth-child(4).heard');
    await page.unrouteAll();
    const calls = {};
    // Exercise the old-page / missing-pack fallback as well as the fast path.
    await page.route('**/zoo.html',async route=>{
      const response = await route.fetch();
      const body = (await response.text()).replace(/<script type="application\/json" id="recordings">.*?<\/script>/,'');
      await route.fulfill({response,body});
    });
    await page.route('**/*.mp3',async route=>{
      const name = route.request().url().split('/').pop();
      calls[name]=(calls[name] || 0)+1;
      if(name==='zoo.mp3') await new Promise(r=>setTimeout(r,1100));
      if(name==='stomp.mp3') return route.fulfill({status:404,body:''});
      if(name==='penguin.mp3' && calls[name]===1) return route.abort();
      if(name==='bump.mp3') return route.fulfill({status:200,body:'bad mp3'});
      await route.continue();
    });
    await page.goto(server.url+'zoo.html');
    await page.waitForTimeout(150);
    assert.deepEqual(calls,{'zoo.mp3':1});
    await page.tap('#word');
    assert.match(await page.innerText('#status'),/加载/);
    await page.tap('#next');
    await page.waitForSelector('.heard');
    assert.equal(await page.locator('.heard').count(),1);
    assert.match(await page.innerText('.heard'),/elephant/);
    await page.tap('#next');
    await page.waitForSelector('#status.error');
    await page.tap('#play');
    await page.waitForSelector('#status.error');
    assert.equal(calls['stomp.mp3'],2);
    await page.locator('#chips button').nth(7).tap();
    await page.waitForSelector('#chips button:nth-child(8).heard');
    assert.equal(calls['penguin.mp3'],2);
    await page.locator('#chips button').nth(9).tap();
    await page.waitForSelector('#status.error');
    assert.equal(calls['bump.mp3'],2);
    await page.tap('#all');
    await page.tap('#play');
    await page.waitForTimeout(1600);
    assert.equal(await page.getAttribute('#all','aria-pressed'),'false');
    assert.equal(await page.innerText('#word'),'zoo');
    assert.equal(await page.locator('.heard').count(),2);
    await page.tap('#card');
    await page.evaluate(()=>window.dispatchEvent(new Event('pagehide')));
    await page.waitForTimeout(2000);
    assert.equal(await page.locator('.heard').count(),2);
    await page.route('**/pictures.js',route=>route.abort());
    await page.goto(server.url+'zoo.html');
    assert.equal(await page.innerText('#art'),'🦁');
    assert.deepEqual(errors,[]);
    console.log('Delayed tap, stale request, missing/corrupt audio, transient retry, stop, pagehide and illustration fallback OK');
  } finally {await browser.close(); server.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
