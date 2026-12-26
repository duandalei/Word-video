const assert = require('node:assert/strict');
const pw = require('playwright');
const serve = require('./server.cjs');

async function run(engine, url) {
  const browser = await pw[engine].launch(engine === 'chromium' ? {channel:'chrome'} : {});
  try {
    const context = await browser.newContext({viewport:{width:390,height:844}, isMobile:true, hasTouch:true, reducedMotion:'reduce'});
    const page = await context.newPage();
    page.setDefaultTimeout(10000);
    const errors = [], requests = [];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('console',m=>{if(m.type()==='error') errors.push(m.text());});
    page.on('request',req=>requests.push(req.url()));
    await page.goto(url);
    const links = await page.locator('.book').evaluateAll(a=>a.map(x=>x.href));
    assert.equal(links.length,19);
    await page.click('#filters button:nth-child(2)');
    assert.equal(await page.locator('.book:visible').count(),4);
    await page.click('#filters button');
    assert(!requests.some(x=>x.endsWith('.mp3')));
    await page.click('#start');
    await page.tap('#card');
    await page.waitForTimeout(3000);
    console.log(engine,'speech',await page.innerText('#status'),errors);
    assert.equal(await page.locator('.heard').count(),1);
    await page.tap('#next');
    await page.reload();
    assert.equal(await page.innerText('#word'),'elephant');
    await page.click('.back');
    assert.equal(await page.innerText('#start'),'继续学习');
    await page.click('#start');
    await page.click('#all');
    await page.waitForFunction(()=>document.querySelector('#word').textContent==='elephant');
    await page.click('#all');
    await page.waitForTimeout(2000);
    assert.equal(await page.innerText('#word'),'elephant');
    console.log(engine,'navigation and sequence OK');
    await page.goto(url);
    await page.click('#save');
    await page.waitForFunction(()=>document.querySelector('#save').disabled===false,null,{timeout:60000});
    console.log(engine,await page.innerText('#notice'));
    assert.match(await page.innerText('#notice'),/已保存全部/);
    await context.setOffline(true);
    await page.goto(links[3]);
    await page.tap('#word');
    await page.waitForSelector('.heard');
    await context.setOffline(false);
    const stats = await page.evaluate(async () => {
      const files = await (await caches.open('word-video-speech-1')).keys();
      if (!window.AudioContext && !window.webkitAudioContext) return [files.length,'native media fallback'];
      const audio = new (window.AudioContext || window.webkitAudioContext)();
      const measurements = [];
      for (const req of files) {
        const bytes = await (await fetch(req)).arrayBuffer();
        const buffer = await new Promise((resolve,reject)=>audio.decodeAudioData(bytes,resolve,reject));
        const data = buffer.getChannelData(0);
        let peak=0, energy=0;
        for(const f of data) {peak=Math.max(peak,Math.abs(f));energy+=f*f;}
        if (!(peak>0.01 && buffer.duration>0.2)) throw Error(req.url);
        measurements.push([buffer.duration,peak,10*Math.log10(energy/data.length),data.findIndex(x=>Math.abs(x)>.01)/buffer.sampleRate]);
      }
      await audio.close();
      return [measurements.length,...[0,1,2,3].map(i=>[Math.min(...measurements.map(m=>m[i])),Math.max(...measurements.map(m=>m[i]))])];
    });
    console.log(engine,'audio count, duration, peak, RMS dB, onset',stats);
    assert.equal(stats[0],278);
    for (const [width,height] of [[320,568],[375,667],[390,844],[568,320],[844,390],[1280,800]]) {
      await page.emulateMedia({colorScheme:width===320 ? 'dark' : 'light'});
      await page.setViewportSize({width,height});
      await page.goto(url);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth), 'shelf '+width);
      let n=0;
      for(const href of links) {
        await page.goto(href);
        n+=await page.evaluate(()=>{
          const buttons=[...document.querySelectorAll('#chips button')];
          buttons.forEach((b,i)=>{
            b.click();
            const rect=id=>document.getElementById(id).getBoundingClientRect();
            const word=document.getElementById('word').textContent;
            if (word!==LESSONS[i].word || document.documentElement.scrollWidth>innerWidth ||
              rect('play').bottom>innerHeight+1 || rect('art').width>rect('card').width ||
              rect('word').right>rect('card').right+1 ||
              document.querySelector('#art').textContent.includes('undefined'))
              throw Error(JSON.stringify({word,width:innerWidth,play:rect('play').bottom,art:rect('art').width}));
          });
          document.getElementById('play').click();
          return buttons.length;
        });
      }
      console.log(engine,width,n,'layouts OK');
      assert.equal(n,285);
    }
    assert.deepEqual(errors,[]);
    assert(requests.every(x=>x.startsWith(url)));
  } finally {await browser.close();}
}
(async()=>{
  const server=await serve();
  try {await run(process.argv[2] || 'chromium',server.url);}
  finally {server.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
