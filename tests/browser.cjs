const assert = require('node:assert/strict');
const pw = require('playwright');
const serve = require('./server.cjs');
const {pathToFileURL} = require('node:url');

async function checkLocalFamily(browser) {
  const page = await browser.newPage();
  try {
    await page.addInitScript(() => {
      window.played = [];
      const play = HTMLMediaElement.prototype.play;
      HTMLMediaElement.prototype.play = function(){
        if (!this.src.startsWith('blob:')) return Promise.reject(new DOMException('Local MP3 blocked','NotSupportedError'));
        this.addEventListener('ended',()=>played.push(document.querySelector('#word').textContent),{once:true});
        return play.call(this);
      };
    });
    await page.goto(pathToFileURL('class2-finger-family.html').href);
    const words = await page.evaluate(()=>LESSONS.map(item=>item.word));
    for (let i=0; i<words.length; i++){
      await page.locator('#chips button').nth(i).click();
      await page.waitForFunction(n=>played.length===n,i+1,{timeout:5000});
    }
    await page.click('#all');
    await page.waitForFunction(n=>played.length===2*n,words.length,{timeout:40000});
    assert.deepEqual(await page.evaluate(()=>played),words.concat(words));
    console.log('Local Finger Family: all 10 taps and continuous playback OK');
  } finally { await page.close(); }
}

async function run(engine, url) {
  const browser = await pw[engine].launch(engine === 'chromium' ? {channel:'chrome'} : {});
  try {
    if (engine === 'chromium') await checkLocalFamily(browser);
    const context = await browser.newContext({viewport:{width:390,height:844}, isMobile:true, hasTouch:true, reducedMotion:'reduce'});
    const page = await context.newPage();
    page.setDefaultTimeout(10000);
    const errors = [], requests = [];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('console',m=>{if(m.type()==='error') errors.push(m.text());});
    page.on('request',req=>requests.push(req.url()));
    await page.goto(url);
    const links = await page.locator('.book').evaluateAll(a=>a.map(x=>x.href));
    assert.equal(links.length,20);
    assert.equal(await page.locator('.book:visible').count(),19);
    await page.click('#classes button:last-child');
    assert.equal(await page.locator('.book:visible').count(),1);
    await page.click('#start');
    assert.equal(await page.innerText('#word'),'daddy');
    await page.tap('#next');
    assert.equal(await page.locator('#art').evaluate(art=>art.getAnimations({subtree:true}).length),0);
    await page.waitForSelector('#chips .heard');
    assert.equal(await page.innerText('#heardCount'),'已听 1/10');
    await page.click('.back');
    assert.match(await page.innerText('#intro'),/mommy/);
    await page.click('#classes button:first-child');
    assert.equal(await page.innerText('#start'),'开始学习');
    await page.click('#filters button:nth-child(2)');
    assert.equal(await page.locator('.book:visible').count(),4);
    await page.locator('.book:visible img').last().scrollIntoViewIfNeeded();
    await page.waitForFunction(()=>[...document.querySelectorAll('.book:not([hidden]) img')].every(img=>img.naturalWidth));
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
    await page.locator('#chips button').nth(3).tap();
    await page.waitForSelector('#chips button:nth-child(4).heard');
    await context.setOffline(false);
    const stats = await page.evaluate(async () => {
      const files = new Map();
      for (const link of await (await caches.open('word-video-v23')).keys()) {
        if (!link.url.endsWith('.html') || link.url.endsWith('index.html')) continue;
        const html = await (await fetch(link)).text();
        const info = JSON.parse(html.match(/id="recordings">(.*?)<\/script>/)[1]);
        const words = [...html.matchAll(/\bword:\s*"([^"]+)"/g)].map(m=>m[1]);
        const pack = info.pack ? await (await fetch(info.pack)).arrayBuffer() : null;
        let offset = 0;
        const tail = html.match(/id="remaining-recordings">(.*?)<\/script>/);
        const inline = info.first.concat(tail ? JSON.parse(tail[1]) : []);
        inline.forEach((s,i)=>files.set(words[i],Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer));
        info.sizes.forEach((size,i)=>{
          files.set(words[i+info.first.length],pack.slice(offset,offset+size));
          offset+=size;
        });
      }
      if (!window.AudioContext && !window.webkitAudioContext) return [files.size,'native media fallback'];
      const audio = new (window.AudioContext || window.webkitAudioContext)();
      const measurements = [];
      for (const [word,bytes] of files) {
        const buffer = await new Promise((resolve,reject)=>audio.decodeAudioData(bytes,resolve,reject));
        const data = buffer.getChannelData(0);
        let peak=0, energy=0;
        for(const f of data) {peak=Math.max(peak,Math.abs(f));energy+=f*f;}
        if (!(peak>0.01 && buffer.duration>0.2)) throw Error(word);
        measurements.push([buffer.duration,peak,10*Math.log10(energy/data.length),data.findIndex(x=>Math.abs(x)>.01)/buffer.sampleRate]);
      }
      await audio.close();
      return [measurements.length,...[0,1,2,3].map(i=>[Math.min(...measurements.map(m=>m[i])),Math.max(...measurements.map(m=>m[i]))])];
    });
    console.log(engine,'audio count, duration, peak, RMS dB, onset',stats);
    assert.equal(stats[0],288);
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
      assert.equal(n,295);
    }
    await page.emulateMedia({reducedMotion:'no-preference'});
    await page.setViewportSize({width:390,height:844});
    await context.setOffline(true);
    const totals={};
    for (const href of links) {
      await page.goto(href);
      const kinds=await page.evaluate(async ()=>{
        const art = document.querySelector('#art');
        const stage=art.parentElement;
        const result=[];
        for (const chip of document.querySelectorAll('#chips button')) {
          chip.click();
          const {kind,word,place}=stage.dataset;
          const background=getComputedStyle(stage).backgroundImage;
          if(!kind || word!==document.querySelector('#word').textContent)throw Error('Stale scene: '+chip.textContent);
          if (word==='mouse' || word==='squeak') {
            for (const part of ['.sniff','.whiskers','.mouse-tail','.mouse-ear','.snack']) {
              if (!art.querySelector(part)) throw Error('Missing mouse detail: '+part);
            }
          }
          const cue = {stream:'.current',jungle:'.vine',wet:'.drip',gone:'.vanish',
            'behind the clothes':'.shirtA','get into':'.board',kangaroo:'.joey','a big hug':'.embrace'}[word];
          if (cue && !art.querySelector(cue)) throw Error('Missing visual cue: '+word);
          result.push(kind);
          if(kind==='landscape'){
            const url=background.split('"')[1];
            if(!place || !url?.endsWith('/art/'+place+'.webp') || !(await caches.match(url)))throw Error('Missing setting: '+word);
            const img=new Image();
            img.src=url;
            await img.decode();
          }else if(background.includes('url(')||place) throw Error('Unexpected scenery: '+word);
          if(word==='in the pond' && (!art.querySelector('.ripple')||art.querySelector('.duck-foot')))throw Error('Swimming pose missing');
          if(kind==='numbers' && art.querySelectorAll('.mini').length!==Number(art.querySelector('text').textContent))throw Error('Wrong count: '+word);
          await Promise.all([...art.querySelectorAll('img')].map(img=>img.decode()));
          for(const image of art.querySelectorAll('image')) {
            if(!(await caches.match(image.getAttribute('href')))) throw Error('Missing prop: '+chip.textContent);
          }
          if(!art.querySelector('svg,img')) throw Error('Blank art: '+chip.textContent);
          if(art.classList.contains('actor') && !art.querySelector('#animal') &&
             !art.getAnimations({subtree:true}).some(a=>a.id==='action')) throw Error('Missing motion: '+chip.textContent);
        }
        return result;
      });
      for(const kind of kinds)totals[kind]=(totals[kind]||0)+1;
    }
    assert.equal(Object.values(totals).reduce((a,b)=>a+b),295);
    console.log(engine,'offline artwork and full motion OK',totals);
    assert.deepEqual(errors,[]);
    assert(requests.every(x=>x.startsWith(url)));
  } finally {await browser.close();}
}
(async()=>{
  const server=await serve();
  try {await run(process.argv[2] || 'chromium',server.url);}
  finally {server.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
