// A self-contained picture book. Coordinates are in a 320 × 300 stage.
(() => {
  const cream='#fffaf0', gold='#ffbf39', coral='#f66456', dark='#40283a', skin='#ffc394';
  const rect=(x,y,w,h,c,r=8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
  const oval=(x,y,r,c,h=r)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${c}"/>`;
  const path=(d,c)=>`<path d="${d}" fill="${c}"/>`;
  const line=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
  const part=(name,art)=>`<g class="${name}">${art}</g>`;
  const star=(x,y,s,c)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 -13Q2 -2 11 0Q2 2 0 13Q-2 2 -11 0Q-2 -2 0 -13" fill="${c}"/>`;
  const stars=star(42,72,1,gold)+star(288,105,.7,cream)+star(70,240,.6,cream)+star(263,46,.8,gold);
  const paint=(id,top,bottom)=>`<linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient>`;
  const defs=paint('face','#ffdbac','#ffb486')+paint('hair','#7c4734','#442436')+
    paint('sky','#78ccfa','#fff6c1')+paint('water','#84e8e3','#3f99d7');
  const hair='url(#hair)', face='url(#face)';
  function portrait({word,color}){
    const dad=word==='daddy', mom=word==='mommy', boy=word==='brother', girl=word==='sister', baby=word==='baby';
    const eyes=[121,189].map(x=>part('eye',oval(x,130,8,dark,11)+oval(x-2,126,3,cream))+
      line(`M${x-9} 109q8 -6 18 0`,dark,4)+oval(x+(x<150?-13:13),151,14,'#ff917b',8)).join('');
    const fringe=path('M65 129Q43 45 108 34Q146 2 198 34Q258 39 242 128Q219 119 207 78Q188 99 145 95L159 80Q130 99 91 93Q86 121 65 129',hair)+
      line('M95 66Q109 51 126 51','#995e42',7);
    const cap=path('M65 81Q67 19 149 22Q224 19 239 77Z',color)+rect(48,68,161,20,gold,12)+star(130,45,.9,cream);
    const bun=girl?[66,243].map(x=>oval(x,76,37,hair)+oval(x,53,18,coral,9)).join(''):'';
    const glasses=dad?line('M147 129Q155 124 163 129','#25445a',6)+
      '<g stroke="#25445a" stroke-width="5">'+oval(121,130,26,'none',23)+oval(189,130,26,'none',23)+'</g>':'';
    const mouth=baby?oval(155,173,21,cream)+oval(155,173,15,'#25bcb7')+oval(155,169,7,'#9cfff1',4):
      path('M135 163Q155 170 175 163C172 192 139 192 135 163',dark)+path('M143 179Q154 168 168 179Q155 191 143 179','#ff7880');
    const head=bun+oval(68,139,16,skin)+oval(242,139,16,skin)+
      rect(67,42,176,164,face,75)+eyes+oval(155,148,6,'#ef9167',4)+part('smile',mouth)+glasses+
      (baby?line('M143 61C187 57 174 8 148 24Q135 36 150 39',dark,10):fringe)+(boy?cap:'');
    const body=rect(71,186,168,136,color,69)+path('M112 196Q155 266 198 196',cream)+
      (baby?path('M113 209Q155 246 197 209L186 265Q155 287 124 265',cream):'')+
      star(155,250,1.3,baby?gold:cream);
    const hand=part('hello',line('M217 259Q259 262 274 216',color,33)+
      line('M272 218L273 198',skin,24)+oval(273,193,20,face,23)+
      line('M261 193L249 182M263 181L257 165M273 182L273 158M283 181L291 164M289 191L301 181',skin,10));
    return oval(157,163,137,'#ffffff70')+stars+
      part('person',(mom?rect(53,44,202,228,hair,80):'')+body+part('head',head)+hand);
  }

  function finger(){
    return oval(160,154,130,'#ffffff88')+stars+
      '<g stroke="#ce7249" stroke-width="4">'+
      rect(103,38,41,157,face,21)+path('M103 167L73 136C53 116 30 147 53 171L101 233Q111 246 111 266H218L221 240Q252 208 238 146Q234 116 144 118V162',skin)+
      [144,177,210].map((x,i)=>rect(x,111+i*9,33,68-i*5,face,16)).join('')+'</g>'+
      rect(97,252,135,59,'url(#water)',15)+part('pointer',path('M241 54H195V36L161 68L195 99V81H241Z',coral))+
      part('rays',line('M76 65L53 61M84 41L68 23M77 91L58 101',gold,7));
  }

  function room(word){
    const night=word==='bedroom', wood='#ae6045', mint='#279d91';
    const windowPane=rect(31,26,110,114,cream,12)+rect(39,34,94,96,night?'#41428c':'url(#sky)')+
      (night?path('M56 50Q53 86 80 74Q55 99 48 69Q47 57 56 50',gold)+star(111,58,.7,cream)+star(68,111,.5,cream):
        oval(63,58,15,gold)+path('M39 117Q63 89 93 115Q110 87 133 94V130H39','#74c990'))+
      rect(83,32,6,101,cream)+rect(35,80,101,6,cream)+rect(22,132,128,10,cream);
    const base=rect(-500,-200,1320,500,night?'#a6a7de':word==='bathroom'?'#b5ebe8':'#ffe7b9')+
      rect(-500,195,1320,110,'#ebaf77',0)+rect(-500,185,1320,11,cream,0)+windowPane+
      oval(158,259,148,'#ce855c',19)+oval(158,260,140,'#fff0c3',17);
    if(night)return base+rect(22,119,24,136,wood)+rect(264,183,22,72,wood)+
      rect(43,161,228,58,cream,17)+rect(48,145,90,35,'#fff',17)+rect(24,209,259,21,wood)+
      part('blanket',path('M104 218V169Q104 149 129 149H263V218Z','#5577cd')+
        rect(101,149,26,71,'#8ecaff')+star(170,181,1,gold)+star(230,194,.6,cream))+
      part('dream','<path d="M160 120h19l-19 19h19M183 84h24l-24 24h24M213 40h30l-30 30h30" stroke="#fff" stroke-width="6" fill="none"/>');
    if(word==='kitchen')return base+rect(166,24,130,62,wood)+
      [170,233].map(x=>rect(x,27,59,54,'#e99253')+oval(x+30,70,4,cream)).join('')+
      rect(18,172,284,81,mint)+rect(31,184,102,60,'#70cda8')+rect(61,194,42,7,cream)+
      rect(153,175,140,78,'#34475e')+rect(163,200,120,43,'#51718b')+
      [175,201,227].map(x=>oval(x,187,5,gold)).join('')+rect(9,158,302,15,cream)+
      oval(63,147,14,coral)+oval(90,148,12,gold)+line('M63 135l-4 -8',mint,5)+
      rect(165,122,114,11,dark)+rect(178,118,89,40,coral,13)+
      part('steam',line('M193 110q-13 -10 0 -19M249 110q12 -9 0 -19',cream,6))+
      part('lid',rect(170,111,105,10,dark)+rect(210,101,24,12,dark));
    if(word==='living room')return base+
      rect(256,80,8,150,wood)+rect(233,224,55,12,wood)+
      part('light',oval(260,97,54,'#ffdb5877')+oval(260,98,14,cream))+
      path('M237 45H282L302 97H217Z',gold)+rect(43,215,16,41,wood)+rect(186,215,16,41,wood)+
      rect(32,128,181,101,mint,25)+rect(40,138,165,67,'#63cbb0',20)+
      part('cushion',rect(64,151,47,46,gold,12)+star(87,173,1,cream))+
      rect(145,156,39,39,coral,11)+rect(32,193,176,27,'#86debf',12)+
      [16,195].map(x=>rect(x,176,33,60,mint,15)).join('');
    return base+line('M272 153V52Q272 34 254 34H224Q209 34 209 51','#468ba8',11)+
      path('M181 66Q209 25 237 66','#458ab0')+
      part('drops','<g stroke-dasharray="5 15">'+[190,209,228].map(x=>line(`M${x} 75v65`,'#429edd',6)).join('')+'</g>')+
      [70,232].map(x=>rect(x,222,16,35,wood)).join('')+
      rect(29,157,250,81,cream,39)+part('duck',oval(103,148,32,gold,19)+oval(84,131,17,gold)+
        oval(80,127,3,dark)+path('M70 129L53 135L70 140','#ff7c29')+oval(110,146,13,'#ff9f25',7))+
      part('foam',[130,165,198,228].map((x,i)=>oval(x,151-i%2*8,21,'#efffff')).join(''))+
      rect(18,150,273,18,'url(#water)');
  }

  function pet(cat){
    const fur=cat?'#ffac43':'#e99951', brown='#934527';
    const ears=cat?path('M60 137L55 36Q55 22 69 30L146 79M260 137L265 36Q265 22 251 30L174 79',fur)+
      path('M73 108L70 49L120 84M247 108L250 49L200 84',coral):
      part('ears',[82,238].map(x=>oval(x,140,47,brown,79)).join(''));
    return stars+part('pet',ears+oval(160,156,107,fur,94)+
      (cat?[135,160,185].map(x=>line('M'+x+' 73v18','#d46a26',11)).join(''):oval(115,143,37,brown,43))+
      [116,204].map(x=>part('eye',oval(x,146,10,dark,14)+oval(x-3,141,4,cream))).join('')+
      (cat?line('M83 180l-47 -8M83 193l-45 9M237 180l47 -8M237 193l45 9',dark,4):
        rect(145,190,30,41,coral,15))+
      oval(139,187,29,cream,22)+oval(181,187,29,cream,22)+
      path('M143 174Q160 163 177 174Q160 201 143 174',cat?coral:dark)+
      line('M160 184Q150 204 133 193M160 184Q170 204 187 193',dark,4));
  }
  function outdoors(word){
    const sky=rect(-500,-200,1320,600,'url(#sky)')+oval(266,54,27,gold);
    if(word==='chimney')return sky+
      part('smoke',oval(158,77,14,'white')+oval(172,53,19,'white')+oval(198,35,23,'white'))+
      rect(107,113,106,127,'#ca5037')+
      line('M108 150h104M108 185h104M160 123v27M134 150v35M186 150v35M160 185v34','#ffab78',5)+
      rect(91,96,138,31,'#96392e')+rect(91,96,138,21,'#f6744b')+
      path('M-500 218H820V400H-500','#406587')+rect(-500,208,1320,17,'#548bad');
    return sky+oval(160,345,530,'#abd96c',153)+oval(160,246,125,'#80be57',18)+
      part('grass',[-3,-2,-1,0,1,2,3].map(i=>
        `<g transform="translate(${160+i*22} 245) rotate(${i*15}) scale(1 ${1-Math.abs(i)*.1})">`+
        path('M-15 0Q-32 -96 11 -186Q3 -104 18 0',i%2?'#238d52':'#40b242')+
        line('M0 -5Q-9 -55 1 -112','#91de5c',5)+'</g>').join(''));
  }
  window.paintScene=(root,item)=>{
    const stage=root.parentElement, word=item.word;
    const person=['daddy','mommy','brother','sister','baby'].includes(word);
    stage.dataset.kind=person?'gesture':word==='finger'?'anatomy':'object';
    stage.dataset.word=word;
    stage.style.setProperty('--wash-hue',person?40:185);
    const scene=person?portrait(item):word==='finger'?finger():
      ['cat','dog'].includes(word)?pet(word==='cat'):
      ['grass','chimney'].includes(word)?outdoors(word):room(word);
    root.innerHTML=`<svg viewBox="0 0 320 300" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><defs>${defs}</defs>${scene}</svg>`;
    const motions=[];
    function stop(){
      for(const animation of motions)animation.cancel();
      motions.length=0;
    }
    function play(){
      stop();
      if(matchMedia('(prefers-reduced-motion: reduce)').matches || !root.animate)return;
      function move(name,frames,duration,iterations=1,origin='center'){
        for(const node of root.querySelectorAll('.'+name)){
          node.style.transformBox='fill-box';
          node.style.transformOrigin=origin;
          const animation=node.animate(frames.map(transform=>({transform})),{duration,iterations,easing:'ease-in-out'});
          animation.id='action';
          motions.push(animation);
        }
      }
      if(person){
        const tilt={daddy:5,mommy:-8,brother:-4,sister:9,baby:-10}[word];
        move('head',['none',`rotate(${tilt}deg) translateY(4px)`,'none'],1100,1,'center bottom');
        move('hello',['none','rotate(-18deg)','rotate(4deg)','none'],630,2,'20% 90%');
        move('eye',['none','scaleY(.09)','none'],200);
        move('smile',['none','scaleY(1.22)','none'],520,2);
        if(word==='brother')move('person',['none','translateY(-10px)','none'],600,2);
      }else if(word==='finger'){
        move('pointer',['none','translateX(-15px)','none'],610,2);
        move('rays',['none','scale(1.25)','none'],610,2);
      }else if(word==='dog'||word==='cat'){
        move('pet',['none','rotate(-9deg)','rotate(6deg)','none'],1350);
        move('eye',['none','scaleY(.08)','none'],240);
        if(word==='dog')move('ears',['none','translateY(-13px)','none'],450,3);
      }else if(word==='chimney'){
        move('smoke',['none','translate(18px,-23px) scale(1.12)','none'],1600);
      }else if(word==='grass'){
        move('grass',['none','skewX(9deg)','skewX(-7deg)','none'],1400,1,'center bottom');
      }else if(word==='bedroom'){
        move('blanket',['none','scaleY(1.09)','none'],1600,1,'center bottom');
        move('dream',['none','translate(8px,-16px)','none'],1600);
      }else if(word==='kitchen'){
        move('lid',['none','translateY(-8px) rotate(5deg)','none'],400,3);
        move('steam',['none','translateY(-9px)','none'],600,2);
      }else if(word==='living room'){
        move('light',['none','scale(1.35)','none'],1250);
        move('cushion',['none','translateY(-12px) rotate(-15deg)','rotate(5deg)','none'],1000);
      }else{
        move('drops',['none','translateY(20px)'],360,4);
        move('duck',['none','translateY(-8px) rotate(-9deg)','none'],730,2);
        move('foam',['none','translateX(9px)','none'],1100);
      }
    }
    return {play,stop,destroy(){stop();root.replaceChildren()}};
  };
})();
