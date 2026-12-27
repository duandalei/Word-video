window.mountElephant = function(root,stomp){
root.innerHTML = `<svg id="animal" viewBox="0 0 500 500" aria-hidden="true">
<defs>
 <radialGradient id="skin" cx=".35" cy=".22" r=".8">
  <stop stop-color="#e0dcff"/><stop offset=".44" stop-color="#a8baf4"/><stop offset=".78" stop-color="#829bdf"/><stop offset="1" stop-color="#526eb4"/>
 </radialGradient>
 <linearGradient id="leg" x2=".94" y2=".28"><stop stop-color="#667fc4"/><stop offset=".55" stop-color="#97ace8"/><stop offset="1" stop-color="#708acb"/></linearGradient>
 <radialGradient id="rose" cx=".34" cy=".65" r=".7"><stop stop-color="#ffc0af"/><stop offset=".7" stop-color="#f08fa6"/><stop offset="1" stop-color="#bc618d"/></radialGradient>
 <radialGradient id="blush"><stop stop-color="#ff8da6"/><stop offset="1" stop-color="#ff91ad" stop-opacity="0"/></radialGradient>
 <radialGradient id="shade"><stop stop-color="#183946" stop-opacity=".75"/><stop offset="1" stop-color="#214539" stop-opacity="0"/></radialGradient>
 <g id="toes" fill="#ffebdb" stroke="#745e99" stroke-width="1">
 <path d="M0 0Q4-24 15 2Q24-26 34 2Q45-22 50 0Q26 7 0 0"/>
 </g>
 <g id="eye">
 <ellipse rx="17" ry="23" fill="#fffaf0"/>
 <ellipse cx="4" cy="-1" rx="13" ry="20" fill="#182548"/>
 <path d="M-6 5Q5 15 15 1Q10 28-6 13" fill="#3775a3"/>
 <path d="M-18 4C-20-29 11-34 18-8C9-25-13-24-18 4" fill="#25264c"/>
 <circle cx="0" cy="-11" r="5.5" fill="white"/><circle cx="10" cy="5" r="2.4" fill="white"/>
 </g>
</defs>
<ellipse cx="237" cy="415" rx="169" ry="27" fill="url(#shade)"/>
<g id="body" stroke="#455c9d" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
 <g id="tail"><path d="M139 310Q82 350 67 293" stroke-width="8" fill="none" stroke="#7392d6"/>
 <path d="M69 300Q44 296 48 264Q70 274 69 300" fill="url(#skin)"/></g>
 <path d="M177 329L156 389Q148 409 168 410H200Q210 410 220 351M278 327L290 394Q288 407 305 407H340Q353 406 344 386L327 318" fill="#536bb0"/>
 <use href="#toes" transform="translate(164 407) scale(.8)"/><use href="#toes" transform="translate(305 404) scale(.8)"/>
 <path fill="url(#skin)" d="M116 354C84 286 145 229 224 236C322 221 363 317 292 361Q230 402 166 365Z"/>
 <path d="M111 316Q116 275 154 258" fill="none" stroke="#ffdf9f" stroke-width="5"/>
 <path fill="url(#leg)" d="M112 328Q115 359 91 397Q79 420 104 422L141 423Q156 423 157 405L183 357"/>
 <use href="#toes" transform="translate(98 419)"/>
 <g id="foot">
 <path fill="url(#leg)" d="M210 328L218 402Q212 426 234 428L277 426Q294 423 283 399L282 339"/>
 <use href="#toes" transform="translate(231 424)"/>
 </g>
 <g id="head">
 <g id="farEar"><path fill="url(#skin)" d="M306 180C397 100 416 196 384 262Q368 299 316 260Z"/>
 <path fill="url(#rose)" stroke="none" d="M318 188Q413 105 376 251Q360 290 320 250Z"/></g>
 <path fill="url(#skin)" d="M168 230C155 132 265 103 323 151Q358 175 359 236C373 307 266 346 199 297Q164 280 168 230Z"/>
 <path d="M185 167Q234 107 310 143" stroke="#ffebbd" stroke-width="5" fill="none"/>
 <path fill="#889ee1" d="M225 140Q207 116 225 117L244 132Q231 104 253 115L267 133" stroke="none"/>
 <g id="ear">
 <path d="M206 170C151 106 34 164 69 234C82 265 115 265 139 300Q171 340 205 278" fill="url(#skin)"/>
 <path d="M70 197Q99 121 189 157" stroke="#ffe5b6" stroke-width="5" fill="none"/>
 <path d="M195 188C141 133 50 193 95 236Q128 252 154 288Q188 318 192 247Q173 207 195 188" fill="url(#rose)" stroke="none"/>
 </g>
 <g stroke="none">
 <ellipse cx="232" cy="251" rx="35" ry="19" fill="url(#blush)"/>
 <g transform="translate(252 212) rotate(-15)"><use class="eye" href="#eye"/></g>
 <g transform="translate(335 199) rotate(-15) scale(.77 .87)"><use class="eye" href="#eye"/></g>
 <path d="M226 185Q236 159 254 177Q240 173 226 185M314 168Q329 151 340 176Q327 164 314 168" fill="#283766"/>
 <path d="M263 260Q290 277 318 251C322 300 285 311 263 260" fill="#572345"/>
 <path d="M278 281Q298 269 309 284Q294 301 278 281" fill="#ff7e90"/>
 </g>
 <g id="trunk">
 <path d="M294 232C321 210 374 228 375 157Q375 142 394 145Q419 146 413 164C411 241 354 262 307 256" fill="url(#skin)"/>
 <ellipse cx="395" cy="154" rx="17" ry="8" fill="#574e94" stroke="#b6cafd" stroke-width="4"/>
 <path d="M379 178l12 3M373 198l13 5M358 216l10 7" fill="none" stroke="#627ccb" stroke-width="3"/>
 </g>
 </g>
</g>
<g id="particles"></g>
</svg>`;
const $=id=>root.querySelector("#"+id);
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let index=Number(stomp),start=-Infinity,frame;
const drops=Array.from({length:24},(_,i)=>{
 const node=document.createElementNS('http://www.w3.org/2000/svg','g');
 node.innerHTML='<ellipse rx="5" ry="8" stroke="#ebfcff" stroke-width="1.4"/><ellipse cx="-2" cy="-2" rx="1" ry="3" fill="white"/>';
 $('particles').append(node);
 return node;
});
function pose(id,value){$(id).setAttribute('transform',value)}
function nozzle(at){
 const b=Math.sin((start/1000+at)*2.7),s=Math.sin(Math.PI*at/1.6)**2;
 let x=395,y=154;
 function rotate(cx,cy,degrees){
   const a=degrees*Math.PI/180,c=Math.cos(a),d=Math.sin(a);
   [x,y]=[cx+(x-cx)*c-(y-cy)*d,cy+(x-cx)*d+(y-cy)*c];
 }
 rotate(305,243,14+3*b-24*s);
 rotate(258,269,1.6*b-5*s);
 return [x,422+(y-422)*(1+.009*b)];
}
function draw(now){
 const t=(now-start)/1000, idle=reduce.matches?0:now/1000;
 const pulse=(a,b)=>t>a&&t<b?Math.sin(Math.PI*(t-a)/(b-a))**2:0;
 const lift=index?pulse(0,.68)**.5:0;
 const spray=index?0:pulse(0,1.6);
 const impact=index?pulse(.6,.87):0;
 const breath=Math.sin(idle*2.7);
 const flap=Math.sin(idle*3.5)*5+spray*12-impact*9;
 pose('body',`translate(0 422) scale(1 ${1+.009*breath-.044*impact}) translate(0 -422)`);
 pose('foot',`rotate(${-52*lift} 249 330)`);
 pose('head',`rotate(${1.6*breath-5*spray+5*impact} 258 269)`);
 pose('ear',`rotate(${flap} 198 208)`);
 pose('farEar',`rotate(${-flap} 320 210)`);
 pose('tail',`rotate(${Math.sin(idle*4)*14} 135 310)`);
 pose('trunk',`rotate(${14+3*breath-24*spray} 305 243)`);
 const blink=Math.max(0,1-Math.abs(idle%3.7-2.8)*9);
 root.querySelectorAll('.eye').forEach(n=>n.setAttribute('transform','scale(1 '+(1-.95*blink)+')'));
 drops.forEach((n,i)=>{
   const launch=index ? .66+i*.004 : .53+i*.018;
   const u=(t-launch)/(index ? .54 : .88);
   if(u<0||u>1){if(n.getAttribute('opacity')!=='0')n.setAttribute('opacity',0);return}
   const side=i%2?1:-1;
   const [sx,sy]=index?[250,421]:nozzle(launch);
   const x=index?sx+side*(20+u*(40+i*3)):sx+u*[-135,55,119][i%3];
   const y=index?sy-(100+i*4)*u*(1-u):sy-(385+i*6)*u+(530+i*6)*u*u;
   n.setAttribute('opacity',(1-u**3)*(index?.63:1));
   n.setAttribute('fill',index?'#ffdb93':'#21b5ff');
   n.setAttribute('transform',`translate(${x} ${y}) rotate(${index?90:u*170}) scale(${(.6+i%5*.19)*(index?1.8:1)})`);
 });
 if(!reduce.matches)frame=requestAnimationFrame(draw);
}
function restart(){cancelAnimationFrame(frame);start=-Infinity;draw(performance.now())}
reduce.addEventListener("change",restart); restart();
return {play(){if(!reduce.matches)start=performance.now()}, destroy(){cancelAnimationFrame(frame);reduce.removeEventListener("change",restart)}};
};
