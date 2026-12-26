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
