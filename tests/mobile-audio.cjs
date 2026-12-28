const assert = require('node:assert/strict');
const {chromium} = require('playwright');
const serve = require('./server.cjs');

(async()=>{
  const server=await serve();
  const browser=await chromium.launch({channel:'chrome'});
  try {
    for(const device of ['iPhone MicroMessenger','Android','HarmonyOS','Macintosh']){
      const page=await browser.newPage({userAgent:'Mozilla/5.0 '+device, hasTouch:true,viewport:{width:390,height:844}});
      page.setDefaultTimeout(6000);
      await page.addInitScript(device=>{
        if(device==='Macintosh')Object.defineProperty(navigator,'maxTouchPoints',{value:5});
        Object.defineProperty(navigator,'audioSession',{value:{type:'auto'}});
        window.traces=[];
        const play=HTMLMediaElement.prototype.play;
        HTMLMediaElement.prototype.play=function(){
          traces.push(this.src.split(':')[0]);
          if(window.denyMedia)return Promise.reject(new DOMException('Playback','NotAllowedError'));
          if(window.rejectBlob && this.src.startsWith('blob:'))return Promise.reject(new DOMException('URL','NotSupportedError'));
          return play.call(this);
        };
        const start=AudioBufferSourceNode.prototype.start;
        AudioBufferSourceNode.prototype.start=function(...args){ traces.push('buffer');return start.apply(this,args); };
      },device);
      await page.goto(server.url+'g3-tickle-monster.html');
      await page.tap('#play');
      await page.waitForSelector('.heard');
      assert.deepEqual(await page.evaluate(()=>traces),['blob']);
      assert.equal(await page.evaluate(()=>navigator.audioSession.type),'playback');
      await page.evaluate(()=>window.rejectBlob=true);
      await page.tap('#next');
      await page.waitForSelector('#chips button:nth-child(2).heard');
      assert.deepEqual(await page.evaluate(()=>traces.slice(-2)),['blob','http']);
      await page.tap('#switchAudio');
      await page.waitForFunction(()=>traces.at(-1)==='buffer');
      await page.tap('#play');
      await page.tap('#switchAudio');
      await page.waitForFunction(()=>traces.at(-1)==='http');
      await page.tap('#play');
      await page.evaluate(()=>window.rejectBlob=false);
      await page.tap('#all');
      await page.waitForFunction(()=>document.querySelector('#word').textContent==='sound asleep');
      await page.tap('#all');
      await page.evaluate(()=>window.denyMedia=true);
      await page.tap('#next');
      await page.waitForSelector('#chips button:nth-child(3).heard');
      assert.deepEqual(await page.evaluate(()=>traces.slice(-2)),['blob','buffer']);
      await page.close();
      console.log(device,'media, fallback, switch and continuous playback OK');
    }
  }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
