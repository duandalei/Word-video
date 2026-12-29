const assert = require('node:assert/strict');
const fs = require('node:fs');
const {chromium} = require('playwright');
const serve = require('./server.cjs');

// Hold the HTML tail and artwork indefinitely, independent of the runner's speed.
(async()=>{
  const held = new Map(), requests = [];
  const server = await serve((file,res)=>{
    requests.push(file);
    if (file === 'class2-finger-family.html') {
      const html = fs.readFileSync(file,'utf8');
      const split = html.indexOf('<script type="application/json" id="remaining-recordings">');
      assert(split>0);
      res.write(html.slice(0,split));
      held.set(file,()=>res.end(html.slice(split)));
      return true;
    }
    if (['family.js','pictures.js','elephant.js'].includes(file)) {
      held.set(file,()=>res.end(fs.readFileSync(file)));
      return true;
    }
  });
  const browser = await chromium.launch({channel:'chrome'});
  try {
    const page = await browser.newPage({serviceWorkers:'block'});
    page.setDefaultTimeout(6000);
    const errors = [];
    page.on('pageerror',e=>errors.push(e.message));
    await page.goto(server.url+'class2-finger-family.html',{waitUntil:'commit'});
    await page.click('#card');
    await page.waitForSelector('.heard');
    assert.equal(await page.evaluate(()=>document.readyState),'loading');
    assert(!requests.some(f=>f.endsWith('.mp3')));
    await page.click('#next');
    held.get('family.js')();
    await page.waitForSelector('#art .hello');
    await page.waitForSelector('#chips button:nth-child(2).heard');
    assert.equal(await page.innerText('#word'),'mommy');
    held.get('class2-finger-family.html')();
    await page.waitForLoadState('load');
    await page.locator('#chips button').last().click();
    await page.waitForSelector('#chips button:last-child.heard');
    assert(!requests.some(f=>f.endsWith('.mp3')));
    await page.goto(server.url+'zoo.html',{waitUntil:'domcontentloaded'});
    await page.click('#next');
    await page.waitForSelector('.heard');
    held.get('pictures.js')();
    held.get('elephant.js')();
    await page.waitForSelector('#animal');
    assert.equal(await page.innerText('#word'),'elephant');
    assert.deepEqual(errors,[]);
    console.log('Early playback, delayed art, streaming inline audio and current word OK');
  } finally {await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
