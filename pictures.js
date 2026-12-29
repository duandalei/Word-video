// Fixed local artwork only. Unillustrated words keep their lesson pictogram.
(() => {
  const ink = '#392a40', cream = '#fff6df', gold = '#ffbe36', red = '#ff6252';
  const dot = (x,y,r,c=ink) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const shape = (d,c) => `<path d="${d}" fill="${c}"/>`;
  const line = (d,c=ink,w=3) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const face = dot(42,60,4)+dot(78,60,4)+dot(33,68,5,'#ff9782')+dot(87,68,5,'#ff9782')+line('M54 71q6 7 12 0');
  const snout = dot(52,72,11,cream)+dot(68,72,11,cream)+shape('M53 66Q60 62 67 66Q60 79 53 66',ink);
  const cat = shape('M17 57Q9 3 23 13L45 29Q60 25 75 29L99 12Q111 11 103 58C124 117-4 117 17 57','#ff9a3e')+
    shape('M23 43L21 23L36 35M84 35L100 23L97 43','#ff7864')+line('M53 31v8m12-8v12m11-10v5','#df632c',5)+face+snout+line('M24 68L4 65M24 74L7 78M96 68L116 65M96 74L113 78',ink,2);
  const dog = dot(60,60,44,cream)+shape('M40 23Q-2 16 8 74Q28 82 40 23M80 23Q122 16 112 74Q92 82 80 23','#ae562a')+dot(77,55,17,'#edaa61')+face+snout;
  const lion = Array.from({length:10},(_,i)=>dot(60+37*Math.sin(i*.628),60+37*Math.cos(i*.628),21,'#eb672b')).join('')+
    dot(32,35,13,gold)+dot(88,35,13,gold)+dot(60,61,36,gold)+face+snout;
  const duck = shape('M13 55C4 3 88-1 78 59Q97 63 109 49C116 126 8 119 13 55','#ffcd34')+dot(35,40,5)+dot(27,52,5,'#ff9160')+shape('M18 44Q-12 49 17 58L23 50','#ff8428')+shape('M44 71Q53 95 88 73Q73 60 44 71','#ff9a22');
  const star = shape('M60 6L76 38L113 44L87 70L92 108L60 89L26 108L33 70L6 44L44 38Z',gold)+face;
  const wand = line('M25 105L79 46','#6140b6',15)+line('M25 105l9-10','#a381ed',15)+'<g transform="translate(33 -2) scale(.69)">'+star+'</g>'+dot(19,39,6,gold)+dot(89,87,5,'#fff');
  const boat = shape('M9 76H113L91 103H31Z','#e35a38')+line('M58 12V75',ink,4)+shape('M53 18L14 69H53Z',cream)+shape('M63 27L101 69H63Z',gold)+line('M14 105q10-6 20 0t20 0t20 0t20 0t20 0','#459de5',6);
  const tree = line('M60 105V46','#9c4b2a',13)+dot(34,54,28,'#42b47b')+dot(83,50,30,'#42b47b')+dot(57,36,31,'#78c743')+dot(38,48,8,red)+dot(84,56,7,red);
  const apple = shape('M60 32C-18-3 9 127 60 101C112 126 139 1 60 32',red)+shape('M59 31Q57 1 90 6Q87 29 59 31','#318757')+face;
  const rain = line('M32 84l-6 14m34-14l-6 14m34-14l-6 14','#3c83eb',7)+dot(30,54,24,'white')+dot(60,43,33,'white')+dot(89,54,24,'white')+face;
  const images = {
    lion, zoo:lion, duck, 'baby duckling':duck, cat, pet:cat, puppy:dog, dog, wand, star, tree, apple, boat, river:boat, rain, rainy:rain,
    'turn into':dot(24,62,18,red)+line('M48 62h17l-6-6m6 6-6 6')+'<g transform="translate(66 35) scale(.46)">'+star+'</g>',
    smile:dot(60,60,51,gold)+face+line('M39 71q21 27 42 0',ink,5),
    giggle:dot(60,60,50,gold)+line('M30 49q10-15 20 0m20 0q10-15 20 0',ink,5)+shape('M35 65H85Q60 122 35 65',ink)+dot(30,60,6,'#f88')+dot(90,60,6,'#f88'),
    toothbrush:line('M22 95L93 24','#4165da',14)+line('M23 94L54 63','#79d4ee',21)+line('M72 40L61 29M80 32L69 21M88 24L77 13','#60becd',7),
    fork:line('M60 105V48M39 11V38Q60 66 81 38V11M60 11V38','#627891',9)+line('M60 71V105','#e76949',14),
    'a marble':dot(60,60,46,'#4abaca')+shape('M21 83Q36 34 101 44Q77 49 60 80Q40 99 21 83','#6d57c3')+dot(40,36,9,'white')+dot(56,27,4,'white'),
    'an eraser':shape('M9 67L65 11L110 56L57 109H48Z','#fd8890')+shape('M28 48L57 19L101 63L72 92Z','#5188d4')+line('M49 47L60 36','white',5),
    'apple seeds':shape('M10 61Q4 34 30 33L60 40L90 33Q116 34 110 61Q90 120 60 94Q30 120 10 61',red)+shape('M15 59Q10 38 30 38L60 45L90 38Q110 38 105 59Q88 112 60 89Q32 112 15 59',cream)+shape('M54 54Q33 74 50 76Q61 75 54 54M66 54Q87 74 70 76Q59 75 66 54',ink)+line('M60 41L53 20',ink,5),
    sunshine:dot(60,60,37,gold)+face+Array.from({length:12},(_,i)=>'<g transform="rotate('+i*30+' 60 60)">'+line('M60 5V14','#ff9b27',6)+'</g>').join(''),
    'a bag of chips':shape('M20 11H100L94 60L100 109H20L26 60Z',red)+dot(60,60,30,cream)+dot(54,61,17,gold)+dot(70,52,14,'#ff962b')+line('M30 21h60M30 99h60',cream,4),
    'a box of tissues':shape('M31 64L21 15Q40 7 60 26T94 21L83 64','#9ac8ff')+shape('M8 49H112V102H8Z','#32847e')+line('M32 57H88',ink,6)+shape('M41 55L31 23Q48 23 62 34L81 29L77 55','white'),
    curtain:shape('M16 16H104V105H16Z','#8cd9ff')+line('M63 16V105M18 58H101',cream,6)+shape('M12 16H53Q52 44 27 62L40 104H12ZM108 16H67Q68 44 93 62L80 104H108Z',red)+line('M5 14H115',ink,6),
    heart:shape('M60 109C-53 35 29-10 60 31C91-10 173 35 60 109',red)+face,
    hide:cat+shape('M0 72H120V120H0Z','#348975')+line('M21 78h15m28 0h15',cream,9),
    monster:shape('M18 27L26 6L46 29M74 29L94 6L102 27',gold)+shape('M11 93V50C11-6 109-6 109 50V93L94 109L75 97L59 109L42 97L24 109Z','#9061cf')+dot(60,51,23,cream)+dot(60,51,12)+dot(64,46,4,'white')+line('M49 84q11 9 22 0',cream,4),
    basket:line('M27 58C27-8 93-8 93 58','#9e5532',8)+dot(42,49,17,red)+dot(74,43,19,'#6aa948')+shape('M9 48H111L98 102H22Z','#dc8731')+line('M15 55h90M26 76h68M32 92h56',gold,8),
    barn:shape('M16 43L60 12L104 43V101H16Z',red)+line('M8 46L60 8L112 46',ink,8)+shape('M40 60H80V101H40Z',ink)+line('M40 60L80 101M40 101L80 60',cream,4),
    carrot:shape('M74 26Q108 39 89 63L17 109Q6 112 12 99L44 41Q56 19 74 26','#ff8728')+line('M83 32L84 10M89 33L106 14M91 38L112 35','#318757',9)+line('M45 49l13 9M33 72l9 6','#d75328',5),
    block:shape('M18 32L61 10L104 32V84L61 107L18 84Z','#e23647')+shape('M18 32L61 10L104 32L61 54Z','#ff9e8e')+shape('M18 32L61 54V107L18 84Z',red),
    bug:dot(36,33,22,'white')+dot(84,33,22,'white')+dot(60,63,31,'#7667ba')+line('M34 72L10 92M87 72L110 92M60 91V112',ink,5)+face,
    bread:shape('M23 58C-21-2 141-2 97 58V99H23Z','#bc642c')+shape('M31 54C-8 8 128 8 89 54V90H31Z','#ffe19d')+face,
    elephant:dot(28,51,27,'#8094d4')+dot(92,51,27,'#8094d4')+dot(60,51,38,'#a1b8ee')+face+line('M60 69v19q0 24 24 12','#a1b8ee',16),
    penguin:shape('M17 85C15-14 105-14 103 85Q61 124 17 85',ink)+dot(60,68,34,cream)+face+shape('M49 67L60 76L71 67',gold)
  };
  Object.assign(images, {'a red block':images.block, 'tickle monster':images.monster, 'a small boat':boat,
    'tall and strong':tree, 'happy and sweet':images.heart, 'go on a picnic':images.basket,
    'arrive at the farm':images.barn, sunny:images.sunshine});
  window.drawPicture = (element, name) => {
    if (Object.hasOwnProperty.call(images,name) && images[name]) {
      element.innerHTML = '<svg viewBox="0 0 120 120" aria-hidden="true">' + images[name] + '</svg>';
    }
  };
  document.querySelectorAll('[data-picture]').forEach(el => window.drawPicture(el,el.dataset.picture));
})();
// Only the active word mounts scenery and motion.
(() => {
  const file=decodeURIComponent(location.pathname.split('/').pop()).toLowerCase();
  const lesson=file.startsWith('will-') ? 'w'+file.at(-6) : file.split(/[- .]/)[0];
  // Full landscapes locate an action. Unlisted words get a quiet, contrasting wash.
  const settings = {
    zoo:{forest:['zoo','elephant','stomp'],hills:['kangaroo'],canopy:['swing'],trail:['monkey'],
      ice:['waddle','penguin','fall off']},
    g1:{room:['hide the block','check']},
    g2:{magic:['turn into','zap'],stars:['wand']},
    g3:{nursery:['sound asleep','curl up'],bedroom:['wake up'],magic:['tickle monster']},
    g4:{room:['go and hide','seeker'],bedroom:['look for']},
    l1:{garden:['start','sprout'],orchard:['sapling','young and thin','tall and strong','lots of leaves'],park:['sunshine']},
    l2:{room:['pet','naughty kitty'],cushion:['soft kitty','purr'],field:['fast and quick','warm kitty'],
      kitchen:['hungry kitty','thirsty kitty'],nursery:['quiet kitty']},
    l3:{rain:['rainy','come again another day'],park:['sunny','windy','play with a water gun'],
      picnic:['have a picnic'],beach:['play with sand','go sunbathing'],lake:['go fishing'],lagoon:['go swimming'],
      field:['go square dancing']},
    l5:{garden:['mosquito'],room:['trusted adult']},
    l6:{river:['row'],creek:['crocodile','stream'],lake:['boat'],stars:['dream'],trail:['mouse','hare'],canopy:['owl','squirrel','jungle']},
    l7:{cottage:['go out one day'],hills:['over the hills'],road:['far away'],dusk:['come back'],
      lagoon:['in the pond'],trail:['an adventure'],nest:['baby duckling'],lake:['ducklings'],lilies:['a lotus flower','a lotus leaf']},
    l8:{garden:['work hard','pick the vegetables'],farm:['feed','milk the cow','collect the eggs'],
      field:['all the farm animals','harvest the crop'],hills:["experience a farm's day"]},
    l9:{orchard:['grow'],stars:['shining moments'],park:['get up by yourself after falling']},
    l10:{room:['puppy','parents'],park:['play all day together'],cushion:['my best friend'],
      kitchen:['take good care of'],road:['leave'],nursery:['miss him']},
    w1:{field:['snake'],park:['bubble maker']},
    w2:{picnic:['go on a picnic'],park:['do morning exercise first'],room:['pack the basket'],
      field:['near'],rain:['wet'],hills:['straw shelter']},
    w3:{field:['arrive at the farm'],rain:['begin to fall','a straw shelter'],park:['fly'],farm:['wave','sing']},
    w4:{trail:['look around'],picnic:['by the basket'],field:['near the shelter'],creek:['point to the stream','a small boat','row down the stream','get into'],
      river:['row the boat'],lake:['row']},
    w5:{melons:['find','sniffing','the melon patch'],field:['wag'],trail:['help'],dusk:['a big hug']}
  };
  const settingFor = new Map();
  for(const [place,words] of Object.entries(settings[lesson] || {})){
    for(const word of words)settingFor.set(word,place);
  }
  function backdrop(root,item,type){
    const stage=root.parentElement;
    const place=settingFor.get(item.word);
    const kind=place?'landscape':type==='count'?'numbers':item.part?'anatomy':type?'gesture':'object';
    stage.dataset.kind=kind;
    stage.dataset.place=place||'';
    stage.dataset.word=item.word;
    stage.style.backgroundImage=place?'url(art/'+place+'.webp)':'';
    // Use a low saturation tint across the colour wheel from the main illustration.
    const rgb=parseInt((item.color||'#ffc146').slice(1),16);
    const r=rgb>>16,g=rgb>>8&255,b=rgb&255;
    const hue=Math.round(Math.atan2(1.732*(g-b),2*r-g-b)*180/Math.PI)+180;
    stage.style.setProperty('--wash-hue',hue);
    return place;
  }
  const props=['pumpkin','cabbage','carrots','cherry','tomato','red pepper','avocado','kiwi fruit','celery','broccoli',
    'pineapple','corn','fresh milk','collect the eggs','harvest the crop','cupcake','lollipop','snack','a picnic mat',
    'sunglasses','a frisbee','camera','bike','hat','the melon patch',
    'a candy','a shell','chocolate','toothbrush','brush','fork','hook','hammer','curtain','bookshelf',
    'armchair','cushion','yarn','play basketball','play with a water gun','play with sand','go fishing','go sunbathing','a lotus flower','a lotus leaf',
    'work hard','straw shelter','got','from','how creative',
    'mosquito','crocodile','snake','fly','jungle','all the farm animals','milk the cow','a hen house','feed','pick the vegetables',
    'rain','thunder','sunny','pretty','soil','proud','best','so lucky','world','share your strawberry',
    'put on your shoes','flip the leaves','a sticker','kindness','safe',
    'left hand','right hand','point','tap','hold out','bubble maker','begin','stop','arrive at','fresh',
    'flesh','tongue','blood','gently','dream','blow bubbles','always','windy','stream','finally',
    'merrily','forget','have a picnic','mean','try again'];
  const variants={'a straw shelter':46, 'near the shelter':46, 'give':47, get:47, rainy:60,
    'brush your teeth all by yourself':28, unique:72,'shining moments':72,feel:73, 'so much':73,
    'experience a farm\'s day':45, 'come again another day':60, 'start to':81,start:81,'point to the stream':77,
    'by the basket':97, poke:77, 'tell me':98, photo:21, arrive:83, joy:94, alive:73,breathe:92,roar:51,have:47};
  const reduce=matchMedia('(prefers-reduced-motion:reduce)');
  const path=(d,fill,extra='')=>`<path d="${d}" fill="${fill}" ${extra}/>`;
  const oval=(x,y,rx,ry,c)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}"/>`;
  const group=(name,html)=>`<g class="${name}">${html}</g>`;
  const ink='#25223e', cream='#fff4d8', gold='#ffae2f', pink='#ff8993', fur='url(#fur)';
  const stroke=(d,c,w)=>path(d,'none',`stroke="${c}" stroke-width="${w}" stroke-linecap="round"`);
  const eye=x=>group('eyelid',oval(x,115,12,16,'white')+oval(x,116,10,14,ink)+oval(x-3,110,4,4,'white')+oval(x+4,122,2,2,'#9cefff'));
  const shadow=oval(150,253,89,10,'#19354124')+oval(150,255,66,6,'#22314526');
  const colors={penguin:['#587aa6','#142449'],monkey:['#dc9253','#713524'],
    cat:['#ffce69','#eb6a26'],dog:['#ffa94a','#903e21'],duck:['#fff486','#ffae13'],monster:['#db9bff','#6939c8'],
    hare:['#fffaf2','#e9a891'],owl:['#f5ad75','#9e5236'],lion:['#ffdc72','#f39218']};
  function mouse(){
    const coat='url(#mouse-coat)', rose='#f68e94', paw='#ffb5ad';
    const defs='<defs><radialGradient id="mouse-coat" cx=".36" cy=".24" r=".82"><stop stop-color="#e2e5f5"/><stop offset=".63" stop-color="#a6afcf"/><stop offset="1" stop-color="#727fa6"/></radialGradient></defs>';
    const tail=group('mouse-tail',path('M112 216C49 284 3 226 15 177C25 134 68 147 56 174Q52 182 52 175C60 154 27 143 21 180C14 226 61 266 102 207Z',rose));
    const foot=x=>group('step',oval(x,246,22,8,paw)+stroke('M'+(x+11)+' 242l5 5','#dc7782',2));
    const body=path('M180 145C134 119 73 163 73 210C73 261 183 264 192 219Q199 184 180 145',coat)+
      path('M166 164Q207 190 184 232Q163 253 128 239Q164 222 151 191Z',cream)+
      oval(110,215,37,31,coat);
    const ear=group('mouse-ear',oval(109,91,45,47,coat)+oval(109,91,35,36,'#ef8696')+
      oval(111,96,30,30,'#ffb4b7')+stroke('M88 88Q91 70 108 69','#ffdbd3',5));
    const face=oval(188,78,33,34,'#7a85ab')+oval(188,78,25,26,rose)+
      path('M113 128C113 70 182 56 211 95Q233 126 258 136C255 161 198 191 157 180Q112 171 113 128',coat)+
      path('M136 161Q160 178 187 154Q204 140 253 140C239 174 170 201 136 161Z',cream)+ear+
      group('eyelid',oval(188,117,15,18,'#fff')+oval(190,117,13,16,ink)+oval(186,111,5,5,'white')+oval(196,122,2,2,'#bdeefa'))+
      oval(163,148,13,7,'#fa979e')+
      path('M218 162L226 160L227 168Q224 174 218 169Z','white','stroke="#867391" stroke-width="1.5"')+
      stroke('M206 160Q216 171 232 155',ink,3)+
      group('whiskers',stroke('M232 143Q214 136 188 140M230 146Q210 144 180 150M229 149Q199 153 185 163M253 141L280 127M255 146L285 146M249 151L277 162','#433951',1.9))+
      group('sniff',oval(254,137,11,9,'#ed607a')+oval(252,134,4,2.5,'#ffe7df'));
    const snack=group('snack',oval(193,197,13,8,paw)+
      path('M167 208L211 186L215 221L167 224Z','#ffb326')+path('M167 208L195 182L211 186L191 208Z','#ffe775')+
      oval(202,205,5,5,'#ec8520')+oval(185,215,4,4,'#ec8520')+
      stroke('M141 189Q152 208 169 206','#7c89ad',17)+oval(173,205,12,9,paw)+stroke('M176 202l6 -1','#d97883',2));
    return defs+group('pet',tail+foot(173)+body+foot(124)+group('snout',face)+snack);
  }
  function squirrel(){
    const red='#d76326', orange='#f89032';
    const tail=group('wag',path('M145 233C20 276 -33 68 51 34C126 5 147 129 75 126Q32 120 65 82Q61 115 86 94C113 50 4 67 79 154Q92 166 147 172Z',red)+
      path('M99 211Q11 166 24 82Q33 40 68 49C18 67 70 151 112 156L96 165L131 181Z','#ffb23c'));
    const ears=[128,214].map(x=>path('M'+(x-18)+' 101q-5-30 10-58q23 19 26 45Z',red)+oval(x,81,9,16,pink)).join('');
    const face=group('nod',ears+oval(170,126,72,61,orange)+oval(169,152,62,32,cream)+
      '<g transform="translate(20 4)">'+eye(117)+eye(183)+'</g>'+oval(170,139,11,7,ink)+stroke('M159 152q12 10 23 0',ink,3)+path('M164 157h12v9h-12Z','white'));
    return group('pet',tail+oval(157,201,57,52,red)+oval(168,211,37,36,cream)+
      oval(121,246,25,9,red)+oval(196,246,25,9,red)+face+
      group('arm',stroke('M135 195Q153 216 181 209',orange,17))+oval(222,210,11,10,orange));
  }
  function kangaroo(){
    const tan='#df8d42', shade='#ab5c2f';
    const ears=group('flap',path('M132 88Q83 58 94 7Q133 21 148 72M173 66Q178 19 207 5Q216 42 191 78',tan)+
      path('M127 64Q102 42 103 22Q122 35 135 67M181 62Q192 25 201 22L189 61',pink));
    const face=group('nod',ears+oval(166,92,50,46,tan)+
      path('M143 105Q167 85 224 101Q240 130 182 137Q148 141 143 105',cream)+
      '<g transform="translate(63 -9) scale(.82)">'+eye(117)+eye(183)+'</g>'+
      oval(220,104,12,9,ink)+stroke('M183 116q13 10 26 1',shade,3));
    const baby=group('joey',oval(163,161,8,18,tan)+oval(203,161,8,18,tan)+oval(183,178,28,23,'#ffb659')+
      oval(172,175,4,5,ink)+oval(194,175,4,5,ink)+oval(183,183,6,4,ink));
    return group('pet',group('wag',path('M132 177Q79 245 4 237Q36 267 131 240',tan))+
      oval(144,177,55,68,tan)+oval(170,184,40,61,cream)+oval(112,207,43,39,shade)+
      stroke('M186 226l-7 20h67',shade,16)+stroke('M111 225l-16 24h67',tan,17)+
      face+baby+path('M142 183Q187 206 220 182C222 250 145 247 142 183','#f6aa5d')+
      stroke('M146 184Q187 205 217 184',shade,5)+group('arm',stroke('M139 143Q121 165 156 189',shade,16)));
  }
  function animal(type,word){
    if(type==='mouse')return mouse();
    if(type==='squirrel')return squirrel();
    if(type==='kangaroo')return kangaroo();
    const bird=['penguin','duck','owl'].includes(type), bunny=type==='hare';
    const [light,dark]=colors[type];
    const ear=side=>{
      const x=150+side*69;
      let shape=oval(x,73,35,36,fur)+oval(x,73,23,24,pink);
      if(bunny)shape=oval(x,52,19,50,fur)+oval(x,46,10,36,pink);
      if(type==='dog')shape=path(side<0?'M105 60Q68 29 36 92C3 154 64 168 80 118Z':'M195 60Q232 29 264 92C297 154 236 168 220 118Z',dark);
      if(['cat','monster','owl'].includes(type))shape=path(`M${x-30} 82l${side===1?48:12}-58  ${side===1?12:48} 62Z`,type==='monster'?gold:dark);
      return group('flap',shape);
    };
    let tail=bird||type==='monster'?'':group('wag',stroke('M117 228Q33 249 41 164Q46 136 64 162',dark,16));
    if(type==='hare')tail=oval(88,220,21,21,'white');
    if(type==='dog')tail=group('wag',path('M95 198Q54 207 34 155Q10 213 99 228',fur));
    const foot=side=>group(side===1?'step':'step other',oval(150+side*40,244,29,14,bird?gold:dark)+oval(151+side*40,240,21,7,bird?'#ffca45':light));
    const arm=side=>group(side===1?'arm':'arm other',path(side===1?'M190 158Q224 145 243 206Q251 245 198 211Z':'M110 158Q76 145 57 206Q49 245 102 211Z',fur));
    let cap='';
    if(type==='lion')cap=Array.from({length:12},(_,i)=>`<g transform="rotate(${i*30} 150 111)">${oval(150,44,36,35,'#ea671e')}</g>`).join('');
    if(!['penguin','duck','lion'].includes(type))cap+=ear(-1)+ear(1);
    let eyes=/sleep|quiet|purr/.test(word)?stroke('M106 115q11 10 22 0m44 0q11 10 22 0',ink,5):eye(117)+eye(183);
    if(type==='dog')eyes=oval(116,109,26,33,'#91442b')+eyes;
    if(type==='owl')eyes=[115,185].map(x=>group('eyelid',oval(x,109,36,36,cream)+oval(x,109,26,27,gold)+oval(x,109,20,22,ink)+oval(x-6,101,7,7,'white'))).join('');
    const nose=bird?path('M129 134Q150 120 171 134L150 150Z','#ff9133'):
      oval(150,143,32,19,cream)+oval(150,132,10,7,ink)+stroke('M137 144q6 9 13 0q7 9 13 0',ink,3);
    let details='';
    if(type==='dog')details=path('M139 145H161V157Q150 175 139 157Z','#f46c7f')+
      oval(137,143,15,10,cream)+oval(163,143,15,10,cream)+path('M134 130Q150 119 166 130Q163 143 150 144Q137 142 134 130',ink)+oval(144,130,5,2,'white');
    if(type==='hare')details=path('M139 148H161V161H139Z','white')+stroke('M150 149v11M91 138l-36 -7m37 14l-33 8m150-15l36-7m-37 14l33 8','#a96964',2)+oval(150,132,11,8,'#ec7884');
    if(type==='owl')details=path('M137 135L150 126L163 135L150 155Z','#ec8414')+
      stroke('M106 190l8 8 8-8m13 0 8 8 8-8m13 0 8 8 8-8M122 211l8 8 8-8m13 0 8 8 8-8','#bc753c',5);
    if(type==='cat')details=stroke('M91 139l-37 -9m37 15l-34 7m152-13l37-9m-37 15l34 7M150 53v19m-18-16 3 12m33-12-3 12',dark,4);
    if(word==='bump')details=group('stars',oval(149,47,21,13,pink)+'<text x="95" y="38" fill="#ffe23b" font-size="34">✦ ✦ ✦</text>');
    if(word==='doctor')details=group('cap',path('M104 65L99 24H201L196 65Z','white')+stroke('M150 34v20m-10-10h20','#e64e61',8));
    const mask=bird&&type!=='duck'||type==='monkey'?oval(122,118,40,44,cream)+oval(178,118,40,44,cream)+oval(150,144,44,24,cream):'';
    const head=group('nod',cap+oval(150,110,82,70,fur)+mask+eyes+oval(99,137,12,7,pink)+oval(201,137,12,7,pink)+nose+details);
    const body=oval(150,185,63,65,fur)+oval(150,203,44,39,cream);
    const kit=word==='doctor'?stroke('M112 169Q102 219 150 208Q198 219 187 169M150 208v20','#239ba2',6)+oval(150,228,11,11,ink)+oval(150,228,7,7,'white'):'';
    const collar=type==='dog'?stroke('M111 174Q150 192 189 174','#009a99',12)+oval(150,195,12,12,gold)+oval(150,195,6,6,'#fff1a3'):'';
    return `<defs><radialGradient id="fur" cx=".36" cy=".24" r=".81"><stop stop-color="${light}"/><stop offset="1" stop-color="${dark}"/></radialGradient></defs>`+
      group('pet',tail+body+arm(-1)+arm(1)+foot(-1)+foot(1)+head+kit+collar);
  }
  function zooGate(){
    const fence=x=>Array.from({length:4},(_,i)=>stroke(`M${x+i*15} 131V245`,'#9b502a',10)).join('')+stroke(`M${x} 157h45m-45 55h45`,'#e79848',12);
    return '<g transform="translate(72 99) scale(.52)">'+animal('lion','zoo')+'</g>'+
      group('gateL',fence(98))+group('gateR',fence(157))+
      stroke('M78 246V110M222 246V110','#88411f',23)+stroke('M78 246V110M222 246V110','#e89648',15)+
      path('M40 70Q150 12 260 70L249 124Q150 88 51 124Z','#ad5527','stroke="#ffca68" stroke-width="6"')+
      '<text x="150" y="94" font-family="Baloo" text-anchor="middle" font-size="56" fill="#fff5c7">ZOO</text>';
  }
  function tree(i){
    const h=[0,26,54,42,105,140,173,163][i]||155;
    return oval(150,246,68,11,'#5e301c55')+group('stem',stroke('M150 245v-'+h,i<5?'#739931':'#915122',i<6?9:22)+
      (i<5?path(`M151 ${258-h}q-73 3-73-49 70-2 73 49q67-1 76-61-75 1-76 61`,'#6abc31'):
      [0,1,2,3,4].map(j=>oval(150+Math.cos(j*1.257)*48,250-h+Math.sin(j*1.257)*34,52,49,['#59ac37','#36843f','#409e36','#7abc31','#99d531'][j])).join('')+oval(150,250-h,50,38,'#75bc32')));
  }

  function cast(item,i){
    const w=item.word;
    if(['stream','jungle','behind the clothes','get into','near the shelter','by the basket','gone','wet'].includes(w))return 'scene';
    if(item.anim==='count'||w==='count')return 'count';
    if(w==='grow')return 'tree';
    if(['both hands','near','bite','bought','is','armpit','butt'].includes(w))return 'pair';
    if(['wave','cry','say','ask','sing','excited','feel worried','touch his head','touch her knees',
        'get up by yourself after falling','do morning exercise first','parents','help','trusted adult',
        'go square dancing','go swimming','strong and brave','leave','scream'].includes(w))return 'child';
    if(['hide the block','check','inside','pack the basket'].includes(w))return 'box';
    if(['open the curtain','pull back','go and hide','hide','look outside'].includes(w))return 'window';
    if(['find','look for','look around','see','look','seeker'].includes(w))return 'search';
    if(['rain','rainy','thunder','begin to fall'].includes(w))return 'weather';
    if(['turn into','zap','wand'].includes(w))return 'magic';
    if(lesson==='zoo')return ['gate',null,null,'kangaroo','monkey','monkey','penguin','penguin','penguin','penguin','penguin'][i];
    if(lesson==='l1'&&i>=1&&i<=7)return 'tree';
    if(lesson==='l2'&&w!=='yarn')return 'cat';
    if(lesson==='l7'&&i<8)return 'duck';
    if(lesson==='l10'&&[0,1,3,4,8,11].includes(i)||['wag','sit','sniffing','a big hug'].includes(w))return 'dog';
    if(lesson==='g3'&&i<10)return 'monster';
    if(['mouse','squeak','hare','squirrel','owl'].includes(w))return w==='squeak'?'mouse':w;
    if(w==='bravery')return 'lion';
    if(['row','row the boat','row down the stream','boat','a small boat'].includes(w))return 'boat';
    return null;
  }
  const image=(id,x,y,size)=>`<image href="art/item${id}.webp" x="${x}" y="${y}" width="${size}" height="${size}"/>`;
  // Local coordinates: the waterline is y=155, walking feet touch y=192.
  function waterline(x,y,width){
    const ring=cls=>`<ellipse class="${cls}" cx="${x}" cy="${y}" rx="${width}" ry="${width*.13}" fill="none" stroke="#edffff" stroke-width="1.6"/>`;
    return oval(x,y,width*.88,width*.115,'#0c526939')+ring('ripple')+ring('ripple second');
  }
  const duckPaint=`<defs>
    <radialGradient id="down" cx=".33" cy=".22" r=".81">
      <stop stop-color="#fffca7"/><stop offset=".47" stop-color="#ffe14c"/><stop offset=".81" stop-color="#ffbd25"/><stop offset="1" stop-color="#f88d24"/>
    </radialGradient>
    <linearGradient id="bill" x2=".2" y2="1"><stop stop-color="#ffbd43"/><stop offset="1" stop-color="#f25b13"/></linearGradient>
    <linearGradient id="mirror" x2="0" y2="1"><stop stop-color="#ffe884" stop-opacity=".55"/><stop offset="1" stop-color="#ffcc40" stop-opacity="0"/></linearGradient>
    <clipPath id="waterCut"><path d="M0 -10H210V155Q100 169 0 155Z"/></clipPath>
  </defs>`;
  function duck(swimming){
    const yellow='url(#down)';
    const feet=[71,116].map((x,i)=>group('duck-foot f'+i,stroke('M'+x+' 155v28','#ee731b',8)+
      path('M'+(x-8)+' 183q4-9 20-5q28 4 14 12q-38 7-34-7','url(#bill)'))).join('');
    const body=path('M20 99Q40 116 72 102C105 86 165 96 164 135C163 177 60 192 31 147Q21 133 20 99',yellow)+
      path('M51 151Q101 171 151 136Q142 172 90 170Q64 170 51 151','#fff0a9')+
      group('duck-wing',path('M34 122Q54 126 72 117C104 104 127 137 99 150Q75 164 46 146L59 145Q42 142 34 122',yellow)+
        stroke('M50 128q17-1 28-7','#fffaad',4));
    const face=group('duck-head',
      path('M76 93C54 57 79 25 109 24Q99 17 103 11Q117 11 124 22Q135 9 144 15L137 24C171 25 184 63 174 88Q166 115 128 116Q94 116 76 93',yellow)+
      stroke('M83 49Q89 36 105 33','#fffec0',4)+
      oval(98,87,13,7,'#ff9e58')+
      group('eyelid',oval(116,67,13,17,'#fffcee')+oval(119,68,10,14,ink)+oval(116,62,4,4,'white')+oval(123,74,2,2,'#80d4ef')+
        oval(161,66,8,13,'#fffcee')+oval(163,66,7,11,ink)+oval(161,62,3,3,'white'))+
      path('M138 85Q150 74 166 81Q179 86 187 82Q178 104 154 104Q144 102 138 85','#a03f1b')+
      path('M141 92Q158 101 184 86Q165 111 150 103Z','#ff821c')+
      path('M137 86Q148 72 161 78Q171 83 182 80Q192 79 188 85Q155 98 137 86','url(#bill)')+oval(157,81,3,1.5,'#b45410'));
    if(!swimming)return oval(100,192,70,7,'#4231233b')+group('walker',feet+body+face);
    return waterline(99,156,94)+
      path('M36 160Q116 150 165 159L151 170L169 176L152 184L161 195L111 219L93 186L58 182L69 175Z','url(#mirror)')+
      '<g clip-path="url(#waterCut)">'+group('bob',body+face)+'</g>'+
      stroke('M28 155q18 2 28 5m9 1q48 6 90-4m8-1 10-2M96 175l27 1m11 12 14-1','#e7ffff',2);
  }
  function duckScene(w){
    const place=(x,y,s,swim,reverse=false)=>`<g transform="translate(${x} ${y}) scale(${reverse?-s:s} ${s}) translate(-100 ${swim?-156:-192})">${duck(swim)}</g>`;
    if(w==='ducklings')return duckPaint+group('flock',place(194,154,.54,true)+place(80,190,.59,true)+place(187,233,.72,true));
    if(w==='in the pond')return duckPaint+group('flock',place(141,192,.96,true));
    if(w==='baby duckling')return duckPaint+place(150,198,.76,false)+
      path('M91 156L117 165L134 146L159 168L181 151L209 158Q206 215 149 216Q100 217 91 156','#fff4d2','stroke="#d99249" stroke-width="2"');
    const [x,y,s]=({'go out one day':[162,248,.82],'over the hills':[140,216,.74],
      'far away':[147,176,.39],'come back':[139,249,.88],'an adventure':[165,253,.83]})[w];
    return duckPaint+group('journey',place(x,y,s,false,w==='come back'));
  }
  function counting(n){
    const duck=oval(0,4,18,13,'#ffb820')+oval(7,-7,12,12,'#ffe155')+
      oval(11,-9,2,2,ink)+oval(20,-5,6,3,'#eb6826')+oval(-6,5,9,5,'#fff084');
    const startY=106+(4-Math.ceil(n/5))*21;
    return `<text x="150" y="${startY-40}" font-family="Baloo" font-size="74" text-anchor="middle" fill="#133858">${n}</text>`+
      Array.from({length:n},(_,j)=>`<g transform="translate(${45+j%5*51} ${startY+Math.floor(j/5)*48})">${group('mini',lesson==='l7'?duck:image(72,-20,-20,40))}</g>`).join('');
  }
  function child(w,shirt='#03a899'){
    const skin='#ffc394',hair='#6c3221',sad=['cry','feel worried','scream'].includes(w);
    const limb=(d)=>stroke(d,skin,18);
    const hand=(side)=>group(side===1?'wave':'reach',limb(side===1?'M184 153l33 37':'M116 153l-33 37')+
      oval(150+67*side,190,13,13,skin));
    const head=oval(150,86,64,62,hair)+oval(150,94,61,52,skin)+
      path('M88 87Q73 24 154 18Q221 18 213 89Q185 80 175 51Q161 74 114 80L127 64Q115 78 88 87',hair)+
      '<g transform="translate(23 -2) scale(.84)">'+eye(117)+eye(183)+'</g>'+
      oval(106,113,10,5,pink)+oval(194,113,10,5,pink)+
      (['say','ask','sing','scream'].includes(w)?group('mouth',oval(150,121,12,13,'#8f342f')):
      stroke(sad?'M139 125q11-13 22 0':'M138 116q12 15 24 0','#a6493e',4))+
      (w==='cry'?group('tear',oval(117,114,5,9,'#4ad6ff')+oval(182,114,5,9,'#4ad6ff')):'');
    const knees=w==='touch her knees', touch=w==='touch his head';
    const gesture=touch?limb('M193 158Q272 139 204 60')+oval(204,60,14,14,skin):
      knees?limb('M109 161Q88 207 130 231M191 161Q212 207 170 231')+oval(130,231,13,12,skin)+oval(170,231,13,12,skin):'';
    const bows=knees?oval(84,58,21,26,hair)+oval(216,58,21,26,hair)+oval(96,49,9,9,pink)+oval(204,49,9,9,pink):'';
    return group('kid',limb('M130 209V250M170 209V250')+oval(124,252,20,10,ink)+oval(176,252,20,10,ink)+
      path('M110 186H190V228H154L150 211L146 228H110Z','#305f96')+(knees||w==='a big hug'?'':hand(-1))+(knees||touch||w==='a big hug'?'':hand(1))+
      path('M112 137H188L207 159L183 177V201H117V177L93 159Z',shirt)+
      path('M150 152l6 11 12 2-9 9 2 12-11-6-11 6 2-12-9-9 12-2Z','#ffdb5b')+group('nod',bows+head)+group('touch',gesture));
  }
  function adult(x,mom){
    const skin='#ffc394',hair='#59312a',shirt=mom?'#db5371':'#307ba8';
    const top=mom?'M-36 107Q0 88 36 107L52 203H-52Z':'M-39 104Q0 91 39 104L41 175H-41Z';
    const glasses=stroke('M-34 66h7m19 0H8m19 0h7','#254468',4)+
      '<g fill="none" stroke="#254468" stroke-width="4"><circle cx="-17" cy="67" r="12"/><circle cx="17" cy="67" r="12"/></g>';
    return '<g transform="translate('+x+' 0)">'+
      stroke('M-19 168v79M19 168v79',mom?skin:'#254468',23)+oval(-23,249,19,9,ink)+oval(23,249,19,9,ink)+
      (mom?oval(0,80,55,68,hair):'')+stroke('M-30 117L-53 177M30 117L53 177',skin,17)+
      path(top,shirt)+path('M-17 101L0 124L17 101',cream)+
      group('nod',oval(0,63,45,46,skin)+path('M-46 67Q-57 11 0 11Q54 7 46 67Q32 54 24 36Q-3 55 -38 49Z',hair)+
        oval(-17,67,4,6,ink)+oval(17,67,4,6,ink)+stroke('M-10 85q10 10 20 0','#af4532',4)+
        (mom?oval(-28,81,7,4,pink)+oval(28,81,7,4,pink):glasses))+'</g>';
  }
  function scene(w){
    if(w==='stream')return group('current',stroke('M124 173q14 5 29 0m-62 29q16 5 36 1m21 23q20 7 49 0m-118 20q25 6 42 2','#f5ffff',4));
    if(w==='jungle'){
      const vines=stroke('M-50 -55C-25 136 104 -15 25 105Q2 153 36 172M342 -55Q264 113 262 32Q253 3 310 165','#366526',9);
      const leaf=path('M10 131Q-53 106 -17 68Q32 83 10 131M1 149Q35 94 74 127Q47 176 1 149','#499f31');
      return group('vine',vines+leaf+'<g transform="translate(300 11) scale(-1 1)">'+leaf+'</g>');
    }
    if(w==='get into')return group('board','<g transform="translate(63 51) scale(.58)">'+child(w)+'</g>')+boat();
    if(w==='by the basket'||w==='near the shelter')return image(w==='by the basket'?97:46,89,38,205)+group('beside',image(53,-3,133,101));
    if(w==='gone')return '<path d="M96 100l54-27 54 27v62l-54 27-54-27Z M96 100l54 27 54-27M150 127v62" fill="none" stroke="#748aa0" stroke-width="5" stroke-dasharray="8 8"/>'+
      group('vanish',path('M96 100l54-27 54 27v62l-54 27-54-27Z','#ee4444')+path('M96 100l54-27 54 27-54 27Z','#ff9383'))+
      group('cue',stroke('M71 87L49 69M224 89l28-17M151 49V21',gold,8));
    if(w==='wet')return oval(150,249,103,11,'#65b7e788')+
      path('M108 47Q150 76 192 47L265 100L225 142L205 126V211H95V126L75 142L35 100Z','#70d2dc')+
      path('M95 133Q127 92 156 131T205 135V211H95Z','#2689b8')+
      [101,150,192].map((x,i)=>group('drip',path('M'+x+' '+(192+i%2*12)+'q-23 33 0 34q23-1 0-34','#57c7ff'))).join('');
    if(w==='behind the clothes'){
      const shirt=(x,color)=>'<g transform="translate('+x+' 0)">'+
        stroke('M-9 48a10 10 0 1 1 9 10v8l-46 30h92L0 66','#754432',6)+
        path('M-26 78Q0 108 26 78L72 108L53 149L38 140V252H-38V140L-53 149L-72 108Z',color)+
        stroke('M-32 216H32M-32 233H32','#ffffffaa',8)+'</g>';
      return stroke('M17 39H283','#ae6a40',12)+'<g transform="translate(41 57) scale(.72)">'+animal('cat',w)+'</g>'+
        group('shirtA',shirt(71,'#09a597'))+group('shirtB',shirt(229,'#ef775d'));
    }
  }
  function vignette(type,w){
    if(type==='scene')return scene(w);
    if(w==='a big hug')return '<g transform="translate(-44 0)">'+child(w)+'</g>'+
      '<g transform="translate(74 66) scale(.74)">'+animal('dog',w)+'</g>'+
      group('embrace',stroke('M61 166Q107 221 176 208M241 186Q239 204 210 205','#ffc394',18)+oval(175,207,13,12,'#ffc394')+oval(207,205,13,12,'#ffc394'));
    if(type==='child'){
      if(w==='parents')return adult(88,false)+adult(212,true);
      if(w==='trusted adult'||w==='help')return adult(97,true)+'<g transform="translate(122 94) scale(.62)">'+child('wave')+'</g>'+group('cue',image(w==='help'?73:74,178,9,68));
      if(w==='go swimming')return group('swim-arm',stroke('M134 150Q83 108 51 160','#ffc394',17))+group('swim-arm other',stroke('M166 150Q217 108 249 160','#ffc394',17))+'<clipPath id="surface"><rect width="300" height="168"/></clipPath><g clip-path="url(#surface)">'+child(w)+'</g>'+stroke('M68 166q40 5 82 1t85-2','#f3ffff',4);
      const cue=w==='sing'?image(95,205,20,69):w==='say'?image(98,198,5,76):w==='ask'?'<text x="215" y="70" fill="#126c7e" font-size="65">?</text>':'';
      return child(w)+group('cue',cue);
    }
    if(type==='pair'){
      if(w==='both hands')return image(75,10,65,139)+image(76,151,65,139);
      if(w==='bite')return stroke('M52 225L237 206','#ffc38b',58)+group('bug',image(50,96,43,143))+oval(107,200,13,9,pink);
      if(w==='near')return image(46,136,80,150)+group('walker',image(53,22,135,93));
      if(w==='bought')return image(47,129,77,145)+group('coin',oval(86,150,41,41,gold)+oval(86,150,32,32,'#ffe259'));
      if(w==='is')return image(4,14,99,100)+oval(235,149,46,46,'#ee3530')+stroke('M130 140h40m-40 20h40',ink,9);
      const back=w==='butt';
      const rear=path('M74 90L85 23L122 69M226 90L215 23L178 69',gold)+
        oval(150,108,82,70,'#9056c9')+oval(150,193,65,60,'#a269d6')+
        [1,-1].map(side=>oval(150+side*65,195,17,37,'#8143a3')+oval(150+side*36,246,27,13,'#7440aa')).join('')+
        path('M88 201Q150 209 212 201L205 234L157 238L150 228L143 238L95 234Z','#4270aa');
      return (back?rear:animal('monster',w))+
        group('target',`<circle cx="${back?150:202}" cy="${back?215:177}" r="23" fill="#ff925555" stroke="#ffdd42" stroke-width="6"/>`);
    }
    if(type==='box'){
      const block=path('M113 110L150 93L187 110V156L150 174L113 156Z','#e92b3d')+
        path('M113 110L150 93L187 110L150 127Z','#ff7463')+path('M150 127L187 110V156L150 174Z','#ad253b');
      const hide=w==='hide the block';
      return path('M48 152L85 106H215L252 152Z','#855125')+
        group('parcel',w==='pack the basket'?image(69,111,79,78):w==='inside'?oval(150,125,32,32,'#33bdeb'):block)+
        path('M48 152H252L229 248H71Z','#e18936')+stroke('M48 152H252','#ffca64',13)+
        stroke('M76 184H224M80 208H220M85 232H215','#ffbc4f',12)+
        (hide?group('lid',stroke('M47 146H253','#96522a',10)):'');
    }
    if(type==='window'){
      const curtain=path('M26 51H126Q94 146 63 159L100 237H26Z','#0e9995')+stroke('M35 156l28 3','#fac350',12);
      return path('M23 45H277V245H23Z','#fde5b2')+path('M38 62H262V230H38Z','#91d9fb')+
        (lesson==='l3'?image(60,78,68,144):'<g transform="translate(50 65) scale(.66)">'+animal('cat',w)+'</g>')+
        group('leftPanel',curtain)+'<g transform="translate(300 0) scale(-1 1)">'+group('rightPanel',curtain)+'</g>'+
        stroke('M16 44H284','#a55c28',12)+stroke('M19 244H281','#a55c28',14);
    }
    if(type==='search' && (w==='look'||w==='see'))return child(w)+
      group('lens',stroke('M200 91l30 -14m-28 27 35 1','#de8434',4)+(w==='see'?image(72,224,40,71):''));
    if(type==='search' && w==='seeker')return child(w)+group('lens',stroke('M215 126L244 167',ink,12)+
      '<circle cx="182" cy="96" r="46" stroke="#168b84" stroke-width="10" fill="#b6fcff55"/>');
    if(type==='search')return image(72,99,97,81)+group('lens',stroke('M180 170L244 238',ink,25)+
      oval(133,125,69,69,'#d7feff55')+oval(133,125,74,74,'none').replace('/>',' stroke="#118a89" stroke-width="15"/>')+
      stroke('M86 119Q93 86 123 83','white',9));
    if(type==='weather')return group('cloud',image(w==='thunder'?61:60,53,12,194))+
      Array.from({length:12},(_,i)=>group('drop',stroke('M'+(67+i%6*34)+' '+(178+Math.floor(i/6)*35)+'l-6 15','#94efff',6))).join('');
    if(type==='magic')return group('wand',stroke('M63 234L168 128','#643790',16)+stroke('M63 234L89 208','#ffc951',16)+image(72,111,51,111))+
      (w==='wand'?'':group('spark',image(25,185,166,79)));
  }
  function boat(){
    return group('hull',path('M30 175Q150 200 270 175L226 233H75Z','#b95025','stroke="#723723" stroke-width="4"')+
      stroke('M29 175Q150 200 271 175','#ffc46a',12)+stroke('M60 210H242','#fc974d',6)+
      group('oar',stroke('M107 135L189 231','#7c421f',10)+stroke('M170 208L203 245','#f2ab4b',21)))+
      stroke('M35 240q29-11 58 0t58 0 58 0 58 0','#e4ffff',6);
  }
  function accessory(w){
    if(w==='hungry kitty'||w==='thirsty kitty'||w==='take good care of'){
      const food=w==='hungry kitty'?oval(239,227,26,10,'#73b5ca')+path('M256 227l21-10v20Z','#517fb8')+oval(226,225,2,2,ink):
        w==='thirsty kitty'?oval(237,231,37,7,'white'):[219,233,247,259].map(x=>oval(x,228,9,8,'#965332')).join('');
      return oval(237,259,45,6,'#47281333')+oval(237,231,42,9,'#a23827')+food+
        path('M195 231Q237 244 279 231L266 257Q237 264 208 257Z','#f56545')+stroke('M198 233q42 10 78 0','#ffe1af',4);
    }
    if(w==='play all day together')return oval(250,257,32,6,'#17354933')+group('ball',oval(250,230,27,27,'#b5dc37')+
      stroke('M234 209q35 12 29 44','#fffbd6',4));
    if(w==='sniffing')return stroke('M253 252Q242 231 232 200','#57964b',4)+image(63,202,169,60)+group('scent',stroke('M214 170Q197 175 193 164M210 184Q185 191 178 174',cream,4));
    if(w==='my best friend'||w==='happy and sweet'||w==='a big hug')return group('cue',image(73,197,21,71));
    if(w==='bravery')return image(74,180,164,78);
    if(w==='miss him')return image(96,196,2,88);
    if(w==='squeak')return group('cue',stroke('M252 102l14 -17M266 113l18 -9M233 95l5 -18','#e86653',5));
    if(w.startsWith('tickle your'))return group('tickle',image(77,w.includes('tummy')?58:15,w.includes('head')?65:w.includes('feet')?212:166,78));
    if(w==='squirrel')return group('cue',oval(196,209,19,23,'#ac582d')+oval(196,196,23,10,'#633421')+stroke('M196 192l6-9','#693121',6));
    if(w==='sound asleep'||w==='quiet kitty')return group('cue','<text x="206" y="56" font-size="32" font-family="Baloo" fill="#fffde4">z<tspan dy="-13" font-size="42">Z</tspan></text>');
    if(w==='soft kitty')return '';
    if(w==='monkey')return path('M99 190Q141 254 194 189Q159 284 99 190','#ffdb38','stroke="#e99115" stroke-width="4"');
    const cues={purr:'♥','wake up':'⏰','pretend':'🎭','answer my question':'❓'};
    return cues[w]?group('cue',`<text x="221" y="70" font-size="43" fill="#ed5467">${cues[w]}</text>`):'';
  }
  function perch(){
    return path('M-190 249Q104 222 242 248T500 200L500 249Q354 326 153 271L-190 294Z','#85482a')+
      stroke('M-180 249Q104 222 242 248T500 200','#c98342',12)+
      path('M44 244Q-10 232-15 190Q41 191 44 244M271 253Q275 193 334 207Q310 257 271 253','#57a535');
  }
  function controller(root,type,w){
    const play=(sel,frames,ms=1050,repeat=1,delay=0)=>{
      if(reduce.matches)return;
      for(const node of root.querySelectorAll(sel)){
        node.animate(frames.map(transform=>({transform})),{duration:ms,iterations:repeat,delay,easing:'ease-in-out'});
      }
    };
    const turn=(sel,angle,ms,n)=>play(sel,['none','rotate('+angle+'deg)','none'],ms,n);
    function perform(){
      for(const anim of root.getAnimations({subtree:true}))if(anim.id==='action')anim.cancel();
      const before=new Set(root.getAnimations({subtree:true}));
      if(type==='duck'){
        const routes={
          'go out one day':['translate(-72px,-30px)','none'],
          'over the hills':['none','translate(65px,65px) scale(.61)','translate(113px,76px) scale(.36)'],
          'far away':['none','translate(96px,96px) scale(.35)'],
          'come back':['translate(171px,89px) scale(.27)','none'],
          'an adventure':['translate(-48px,-6px)','translate(-18px,-12px)','none']
        };
        if(routes[w]){
          play('.journey',routes[w],2080);
          play('.duck-foot.f0',['none','translate(6px,-9px)','none'],520,4);
          play('.duck-foot.f1',['none','translate(6px,-9px)','none'],520,4,245);
          play('.walker',['none','translateY(-4px)','none'],260,8);
        }
        play('.flock',['translateX(-28px)','translateX(8px)','none'],2350);
        turn('.duck-wing',23,560,3);
        turn('.duck-head',-10,910,2);
      }else if(type==='count'){
        root.querySelectorAll('.mini').forEach((node,i)=>{
          if(!reduce.matches)node.animate([{transform:'translateY(0)'},{transform:'translateY(-8px)'},{transform:'translateY(0)'}],{duration:380,delay:i*72});
        });
      }else if(type==='scene'){
        play('.current',['translate(-8px,-12px)','translate(10px,15px)'],920,2);
        play('.vine',['none','translate(9px,4px)','none'],1500);
        play('.board',['translate(-100px,-45px)','translate(-55px,-65px)','none'],1340);
        play('.beside',['translateX(-54px)','none'],1180);
        play('.drip',['none','translateY(24px)'],800,2);
        play('.shirtA',['none','translateX(21px)','none'],1350);
        play('.shirtB',['none','translateX(-21px)','none'],1350);
        play('.vanish',['scale(1)','scale(1)','scale(0)'],900);
      }else if(w==='a big hug'){
        play('.embrace',['none','translateY(-7px)','none'],800,2);
        turn('.nod',-7,840,2);
      }else if(type==='child'){
        play('.swim-arm:not(.other)',['none','translateY(14px)','none'],750,2);
        play('.swim-arm.other',['none','translateY(14px)','none'],750,2,350);
        const moves={'strong and brave':'rotate(-107deg)','go swimming':'rotate(-270deg)'};
        play('.touch',['none',w==='touch his head'?'translate(6px,-8px)':'translateY(-9px)','none'],640,2);
        play('.wave',['none',moves[w]||'rotate(-108deg)','none'],900,2);
        if(['do morning exercise first','strong and brave','go swimming','go square dancing','excited'].includes(w))turn('.reach',111,900,2);
        if(w==='leave')play('.kid',['none','translateX(255px)','translateX(255px)','none'],2300);
        else if(w==='get up by yourself after falling')play('.kid',['rotate(74deg) scale(.72)','none'],1700);
        else if(['go square dancing','excited','do morning exercise first'].includes(w))turn('.kid',14,530,3);
        play('.tear',['none','translateY(74px)'],650,3);
        play('.mouth',['none','scaleY(.24)','none'],390,5);
        turn('.nod',8,750,2);
      }else if(type==='pair'){
        play('.bug',['none','translate(-12px,28px)','none'],750,2);
        play('.walker,.coin',['none','translateX(68px)','none'],1850);
        play('.target',['none','scale(1.25)','none'],750,2);
        turn('.pendulum',4,800,2);
      }else if(type==='box'){
        const lift=['none','translateY(-50px)','translateY(75px)','translateY(75px)','none'];
        play('.parcel',w==='check'?['translateY(75px)','translateY(-44px)','none']:lift,2100);
        play('.lid',['none','translate(-80px,-15px)','none'],1900);
      }else if(type==='window'){
        const closed=['hide','go and hide'].includes(w);
        play('.leftPanel,.rightPanel',closed?['none','scaleX(1.3)','scaleX(1.3)','none']:['scaleX(1.3)','scaleX(.62)','none'],1900);
        turn('.nod',16,950,2);
      }else if(type==='search'){
        if (w==='see'||w==='look')play('.lens',['none','translateX(12px)','none'],850,2);
        else play('.lens',['none','translate(-46px,34px)','translate(47px,-21px)','none'],1900);
      }else if(type==='weather'){
        play('.cloud',['none','translateX(12px)','none'],900,2);
        play('.drop',['translateY(-26px)','translateY(60px)'],510,4);
      }else if(type==='magic'){
        turn('.wand',32,880,2);
        play('.spark',['scale(0)','scale(1.18)','scale(1)'],1340);
      }else if(type==='gate'){
        play('.gateL',['none','translateX(-46px)','translateX(-46px)','none'],2400);
        play('.gateR',['none','translateX(46px)','translateX(46px)','none'],2400);
      }else if(type==='tree'){
        play('.stem',['scale(.2)','scale(1.08)','scale(1)'],1500);
      }else if(type==='boat'){
        turn('.oar',-65,900,2);turn('.hull',-6,900,2);
      }else if(w==='swing'){
        play('.pendulum',['rotate(0)','rotate(23deg)','rotate(-23deg)','rotate(16deg)','rotate(0)'],2450);
        turn('.arm:not(.other)',-65,800,3);
      }else if(w==='fall off'){
        play('.pet',['none','translateX(22px) rotate(15deg)','translate(62px,90px) rotate(85deg)','translate(62px,90px) rotate(85deg)','none'],2100);
        play('.splash',['scale(0)','scale(1)','scale(0)'],850,1,650);
      }else if(w==='waddle'){
        play('.pet',['none','translateX(-21px) rotate(-10deg)','translateX(0) rotate(8deg)','translateX(21px) rotate(-8deg)','none'],1900);
        play('.step:not(.other)',['none','translateY(-12px)','none'],490,3);
        play('.step.other',['none','translateY(-12px)','none'],490,3,245);

      }else if(w==='wag'){
        turn('.wag',-23,300,5);
        turn('.nod',6,750,2);
      }else if(w==='squirrel'){
        turn('.nod',8,520,3);
        play('.arm',['none','translateY(-10px)','none'],520,3);
      }else if(w==='owl'){
        turn('.nod',22,860,2);
        turn('.arm',-22,430,4);
      }else if(w==='kangaroo'||w==='hare'||w==='wake up'||w==='pet'){
        play('.pet',['none','scale(1.12,.8)','translateY(-34px) scale(.95,1.05)','scale(1.04,.93)','none'],980,2);
        turn('.flap',14,490,4);
      }else if(w==='bump'){
        turn('.stars',24,300,4);turn('.nod',-14,310,4);
      }else if(w==='doctor'){
        turn('.nod',12,690,2);turn('.arm',-88,740,2);
      }else if(w==='sit'||w==='curl up'||w==='tiny kitty'||w==='sound asleep'){
        play('.pet',['none',w==='tiny kitty'?'scale(.45)':'scale(1,.79)','none'],2100);
      }else if(type==='mouse'){
        turn('.mouse-ear',-9,470,3);
        turn('.mouse-tail',9,720,2);
        play('.sniff',['none','translate(2px,-3px)','none'],230,6);
        play('.whiskers',['none','translateY(-2px)','none'],230,6);
        if(w==='mouse'){
          play('.pet',['none','translate(10px,-4px)','translate(11px,0)','none'],1250);
          play('.snack',['none','translate(-2px,-7px)','none'],650,2);
        }else{
          play('.snout',['none','translateY(-6px) rotate(-5deg)','none'],400,3);
        }
      }else if(w==='fast and quick'){
        play('.pet',['none','translateX(80px)','translateX(-80px)','none'],900);
      }else if(w==='little ball of fur'){
        turn('.pet',360,1350,1);
      }else if(w==='sniffing'||w==='thirsty kitty'||w==='hungry kitty'){
        play('.scent',['none','translate(-8px,-11px)','none'],640,3);
        play('.nod',['none','translate(10px,22px) rotate(15deg)','none'],640,3);
      }else{
        turn('.nod',w==='monkey'?-17:10,580,3);
        turn('.arm:not(.other)',w==='monkey'?-156:-68,680,3);
        turn('.wag',-34,340,5);
      }
      play('.tickle',['none','translateX(25px)','none'],360,5);
      play('.ball',['none','translateY(-98px)','none'],820,2);
      play('.cue',['scale(.75)','scale(1.15)','scale(1)'],750,2);
      for(const anim of root.getAnimations({subtree:true}))if(!before.has(anim))anim.id='action';
    }
    return {play:perform,destroy(){root.replaceChildren()}};
  }
  window.paintScene=(root,item,i)=>{
    const w=item.word;
    const type=cast(item,i);
    const place=backdrop(root,item,type);
    if(lesson==='zoo'&&(i===1||i===2)&&window.mountElephant)return window.mountElephant(root,i===2);
    const prop=type ? -1 : variants[w]??props.indexOf(w);
    if(prop>=0){
      root.innerHTML='<img alt="" src="art/item'+prop+'.webp">';
      root.firstChild.onerror=()=>{ if(root.firstChild?.tagName==='IMG' && root.firstChild.getAttribute('src')==='art/item'+prop+'.webp')root.textContent=item.art; };
      root.nextElementSibling.hidden=true;
    }
    if(!type)return;
    let content=type==='count'?counting(Number(item.art)||5):vignette(type,w);
    if(!content&&type!=='duck')content=type==='gate'?zooGate():type==='tree'?tree(w==='grow'?6:i):type==='boat'?boat():animal(type,w);
    if(w==='swing')content=stroke('M69 -20Q40 54 78 203','#3f7625',8)+path('M62 66Q8 61 25 106Q62 101 62 66','#82ba37')+content;

    const accent=accessory(w);
    const splash=w==='fall off'?'<g class="splash" transform="scale(0)">'+path('M110 292Q55 215 152 268Q136 189 192 255Q253 185 234 260Q316 219 273 293Z','#6ee7ff','stroke="white" stroke-width="5"')+'</g>':'';
    const pose=place?({
      canopy:[.67,245],cushion:[.72,204],nursery:[.71,244],kitchen:[.68,246],
      road:[.67,243],ice:[.75,249],room:[.79,252],bedroom:[.77,246],
      lake:[.81,218],river:[.78,221],creek:[.72,221],lagoon:[.77,201]
    }[place] || [.77,246]):[.9,265];
    const [size,baseline]=pose;
    const onWater=type==='boat'||w==='go swimming';
    const standing=['child','gate','tree','box','penguin','cat','dog','monster','monkey','kangaroo','mouse','owl','squirrel','hare','lion'].includes(type);
    const feet=w==='go swimming'?168:253;
    const y=standing||onWater?baseline-feet*size:150*(1-size);
    const branch=place==='canopy'&&w!=='swing'?perch():'';
    const anchor=onWater?waterline(150,w==='go swimming'?168:238,115):standing&&w!=='swing'?shadow:'';
    const layer=branch+anchor+group('pendulum',content)+accent+splash;
    const art=type==='duck'?duckScene(w):type==='count'?content:
      `<g transform="translate(${150*(1-size)} ${y}) scale(${size})">${layer}</g>`;
    root.innerHTML='<svg viewBox="0 0 300 300" aria-hidden="true">'+art+'</svg>';
    return controller(root,type,w);
  };
})();
