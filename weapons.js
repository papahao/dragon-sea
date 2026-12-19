/* Dragon Sea v22 — unique sword & gun models (hand, hotbar, menus) */
const WART={
 cutlass:{sh:'curved',c1:'#c8b89a',c2:'#8a7a60',guard:'bar',hilt:'#5a3a1a',gc:'#a88a50',rust:1},
 coral:{sh:'wavy',c1:'#ff9a8a',c2:'#ff5a6a',guard:'shell',hilt:'#e8d8c0',gc:'#ffd8c8',glow:'#ff8a7a'},
 twin:{sh:'twin',c1:'#c8f0e8',c2:'#5aa8a0',guard:'bar',hilt:'#2a3a3a',gc:'#8fd1c9'},
 moon:{sh:'moon',c1:'#e8eeff',c2:'#8a9ad8',guard:'round',hilt:'#2a2a4a',gc:'#c9d8ff',glow:'#c9d8ff'},
 anchor:{sh:'anchor',c1:'#8a96a2',c2:'#4a5560',guard:'none',hilt:'#4a3a2a',gc:'#6d7a86'},
 katana:{sh:'katana',c1:'#ffe0d0',c2:'#ff5a36',guard:'round',hilt:'#1a1a1a',gc:'#ffd23a',glow:'#ff5a36',wrap:'#c0281a'},
 hook:{sh:'hook',c1:'#a8b8c4',c2:'#5a6a76',guard:'bar',hilt:'#3a2a1a',gc:'#e0a060',barn:1},
 frostfang:{sh:'serrated',c1:'#e8f8ff',c2:'#7fd8ff',guard:'wing',hilt:'#2a4a6a',gc:'#bfe9ff',glow:'#9fe0ff'},
 cursed:{sh:'curved',c1:'#9ad8c8',c2:'#2a6a5a',guard:'skull',hilt:'#1a2a2a',gc:'#e8e0d0',glow:'#7dffc8'},
 trident:{sh:'trident',c1:'#8fd8ff',c2:'#2a7aa8',guard:'none',hilt:'#1a3a5a',gc:'#ffd23a',glow:'#4fc3f7'},
 thornblade:{sh:'thorn',c1:'#9be15d',c2:'#3f7a22',guard:'leaf',hilt:'#5a3a1a',gc:'#ff8ac8'},
 khopesh:{sh:'khopesh',c1:'#f2d890',c2:'#a87a3a',guard:'bar',hilt:'#2a4a8a',gc:'#ffd23a',wrap:'#ffd23a'},
 agreat:{sh:'great',c1:'#e8f8ff',c2:'#7fb8d8',guard:'wing',hilt:'#2a3a4a',gc:'#bfe9ff',glow:'#bfe9ff'},
 hdblade:{sh:'dragon',c1:'#d8e8ff',c2:'#3a7ad8',guard:'dragon',hilt:'#14305a',gc:'#ffd23a',glow:'#6aa8ff',runes:1},
 sfblade:{sh:'feather',c1:'#efe2ff',c2:'#8a6bd8',guard:'wing',hilt:'#2a1a4a',gc:'#e6d2ff',glow:'#c99bff',bolt:1},
 voidreaver:{sh:'void',c1:'#2a0a4a',c2:'#b88aff',guard:'skull',hilt:'#0a0414',gc:'#8a4ad8',glow:'#b88aff',runes:1}};
const GART={
 flint:{sh:'pistol',body:'#6a4a2a',metal:'#8a8a8a',acc:'#c9a36a',fl:'#ffe9a0'},
 blunder:{sh:'blunder',body:'#5a3a1e',metal:'#b08a4a',acc:'#3a2a1a',fl:'#ffd890'},
 harpoon:{sh:'harpoon',body:'#3a5a6a',metal:'#a8b8c0',acc:'#4f7a8a',fl:'#bfe9ff'},
 cannon:{sh:'cannon',body:'#3a3f45',metal:'#6a7078',acc:'#2a1a10',fl:'#ffe9a0'},
 rifle:{sh:'rifle',body:'#3a2a5a',metal:'#8a8a9a',acc:'#c99bff',fl:'#e6d2ff',glow:'#c99bff'},
 scepter:{sh:'scepter',body:'#c9a040',metal:'#ffd23a',acc:'#ff8a3a',fl:'#fff3b0',glow:'#ffd23a'},
 bblaster:{sh:'shell',body:'#c88050',metal:'#e8d0b0',acc:'#8a5a3a',fl:'#ffd8a0'},
 gcannon:{sh:'ice',body:'#7fb8d8',metal:'#e8f8ff',acc:'#bfe9ff',fl:'#e8f8ff',glow:'#9fe0ff'},
 gatling:{sh:'gatling',body:'#3a2a20',metal:'#5a4a40',acc:'#ff5a1f',fl:'#ffb347',glow:'#ff5a1f'},
 inkcannon:{sh:'ink',body:'#2a1a40',metal:'#4a3a6a',acc:'#a33a5a',fl:'#6a4a9a'},
 aharpoon:{sh:'harpoon',body:'#1a2a5a',metal:'#8fb0ff',acc:'#4fc3f7',fl:'#8fb0ff',glow:'#4fc3f7',chain:1},
 jrepeater:{sh:'repeater',body:'#1f8a64',metal:'#7dffc8',acc:'#ffd23a',fl:'#7dffc8',glow:'#2fbf8f'},
 pflint:{sh:'pistol',body:'#2a4a4a',metal:'#9ad8d0',acc:'#7dffc8',fl:'#7dffc8',glow:'#7dffc8',ghost:1},
 eclipse:{sh:'eclipse',body:'#1a0a2a',metal:'#5a2a9a',acc:'#b88aff',fl:'#b88aff',glow:'#8a4ad8'}};
/* draws a sword along +x (pommel at 0, tip at ~L+6) in the current transform */
function swordModel(id,L,X,t){X=X||g;t=t??T;const A=WART[id];if(!A)return false;const C=(x,y,r,c)=>{X.fillStyle=c;X.beginPath();X.arc(x,y,Math.max(0,r),0,6.28);X.fill()};
 const b0=13,b1=L+6,bl=b1-b0,gr=X.createLinearGradient(0,-6,0,6);gr.addColorStop(0,A.c1);gr.addColorStop(1,A.c2);
 if(A.glow){X.save();X.globalAlpha=.35+.15*Math.sin(t*5);X.strokeStyle=A.glow;X.lineWidth=A.sh==='great'?18:12;X.lineCap='round';X.beginPath();X.moveTo(b0,0);X.lineTo(b1,0);X.stroke();X.restore()}
 X.fillStyle=gr;X.strokeStyle='rgba(0,0,0,.45)';X.lineWidth=1;X.beginPath();
 switch(A.sh){
 case'curved':X.moveTo(b0,-3);X.quadraticCurveTo(b0+bl*.6,-5,b1,-6);X.quadraticCurveTo(b0+bl*.6,1,b0,3);break;
 case'katana':X.moveTo(b0,-2.5);X.quadraticCurveTo(b0+bl*.7,-4.5,b1,-5);X.lineTo(b1-5,-1);X.quadraticCurveTo(b0+bl*.6,1.5,b0,2.5);break;
 case'wavy':X.moveTo(b0,-3);for(let i=0;i<=8;i++){const x=b0+bl*i/8;X.lineTo(x,-3-Math.sin(i*1.6)*1.8*(1-i/9))}X.lineTo(b1+2,0);for(let i=8;i>=0;i--){const x=b0+bl*i/8;X.lineTo(x,3+Math.sin(i*1.6+1)*1.5*(1-i/9))}break;
 case'twin':X.rect(b0,-5,bl*.8,3);X.moveTo(b0+bl*.8,-5);X.lineTo(b0+bl*.95,-3.5);X.lineTo(b0+bl*.8,-2);X.rect(b0,2,bl*.8,3);X.moveTo(b0+bl*.8,2);X.lineTo(b0+bl*.95,3.5);X.lineTo(b0+bl*.8,5);break;
 case'moon':X.moveTo(b0,-2);X.quadraticCurveTo(b0+bl*.5,-14,b1,-4);X.quadraticCurveTo(b0+bl*.5,-6,b0,2);break;
 case'anchor':X.rect(b0,-2.5,bl-10,5);X.moveTo(b1-12,-14);X.quadraticCurveTo(b1+4,0,b1-12,14);X.lineTo(b1-8,10);X.quadraticCurveTo(b1-2,0,b1-8,-10);X.closePath();break;
 case'hook':X.moveTo(b0,-2.5);X.lineTo(b1-8,-2.5);X.quadraticCurveTo(b1+6,-2,b1,9);X.lineTo(b1-4,7);X.quadraticCurveTo(b1-2,2,b1-10,2.5);X.lineTo(b0,2.5);break;
 case'serrated':X.moveTo(b0,-3);for(let i=0;i<=9;i++){const x=b0+bl*i/9;X.lineTo(x,i%2?-6:-3)}X.lineTo(b1+3,0);X.lineTo(b0,3);break;
 case'trident':X.rect(b0,-2,bl-12,4);for(const o of[-7,0,7]){X.moveTo(b1-12,o-1.5);X.lineTo(b1+(o?-2:4),o);X.lineTo(b1-12,o+1.5)}X.rect(b1-14,-8,3,16);break;
 case'thorn':X.moveTo(b0,-3);X.lineTo(b1-4,-2);X.lineTo(b1+3,0);X.lineTo(b1-4,2);X.lineTo(b0,3);for(let i=1;i<6;i++){const x=b0+bl*i/6;X.moveTo(x,-2.5);X.lineTo(x+3,-7);X.lineTo(x+4,-2.5);X.moveTo(x+2,2.5);X.lineTo(x+5,7);X.lineTo(x+6,2.5)}break;
 case'khopesh':X.moveTo(b0,-2.5);X.lineTo(b0+bl*.45,-2.5);X.quadraticCurveTo(b1+6,-16,b1+2,4);X.quadraticCurveTo(b1-4,-4,b0+bl*.45,2.5);X.lineTo(b0,2.5);break;
 case'great':X.moveTo(b0,-6);X.lineTo(b1-8,-7);X.lineTo(b1+4,0);X.lineTo(b1-8,7);X.lineTo(b0,6);break;
 case'dragon':X.moveTo(b0,-3.5);X.quadraticCurveTo(b0+bl*.6,-6,b1,-3);X.lineTo(b1+5,0);X.lineTo(b1,3);X.quadraticCurveTo(b0+bl*.6,5,b0,3.5);break;
 case'feather':X.moveTo(b0,0);X.quadraticCurveTo(b0+bl*.5,-9,b1+3,0);X.quadraticCurveTo(b0+bl*.5,9,b0,0);break;
 case'void':X.moveTo(b0,-4);for(let i=0;i<=8;i++){const x=b0+bl*i/8;X.lineTo(x,-4-(i%2)*2.5+Math.sin(t*6+i)*.8)}X.lineTo(b1+5,0);for(let i=8;i>=0;i--){const x=b0+bl*i/8;X.lineTo(x,4+(i%2)*2+Math.sin(t*6+i+2)*.8)}break;
 default:X.rect(b0,-2.5,bl,5)}
 X.closePath();X.fill();X.stroke();
 if(A.sh!=='twin'&&A.sh!=='anchor'&&A.sh!=='trident'){X.strokeStyle='rgba(255,255,255,.65)';X.lineWidth=1;X.beginPath();X.moveTo(b0+2,-1.5);X.lineTo(b1-6,A.sh==='moon'?-6:-1.5);X.stroke();X.strokeStyle='rgba(0,0,0,.18)';X.beginPath();X.moveTo(b0+3,.5);X.lineTo(b0+bl*.7,.5);X.stroke()}
 if(A.sh==='void'){X.strokeStyle=`rgba(184,138,255,${.6+.4*Math.sin(t*8)})`;X.lineWidth=1.6;X.beginPath();X.moveTo(b0,-4);for(let i=0;i<=8;i++)X.lineTo(b0+bl*i/8,-4-(i%2)*2.5);X.stroke()}
 if(A.rust)for(let i=0;i<4;i++)C(b0+bl*(.2+i*.2),i%2?-1:1,1.2,'rgba(120,60,20,.6)');
 if(A.barn)for(let i=0;i<3;i++)C(b0+bl*(.3+i*.15),1.5,1.8,'#e8d8c0');
 if(A.runes)for(let i=0;i<4;i++){const x=b0+((t*30+i*bl/4)%bl);X.globalAlpha=.8;C(x,0,1.3,A.glow);X.globalAlpha=1}
 if(A.bolt&&Math.sin(t*9)>.6){X.strokeStyle='#ffffff';X.lineWidth=1;X.beginPath();X.moveTo(b0+bl*.3,-3);X.lineTo(b0+bl*.45,2);X.lineTo(b0+bl*.6,-2);X.lineTo(b0+bl*.75,1);X.stroke()}
 /* guard */X.fillStyle=A.gc;switch(A.guard){case'bar':X.fillRect(10,-6,3.5,12);break;case'round':C(11.5,0,5,A.gc);C(11.5,0,2,A.hilt);break;
 case'wing':X.beginPath();X.moveTo(13,0);X.quadraticCurveTo(10,-10,15,-11);X.lineTo(11,0);X.quadraticCurveTo(10,10,15,11);X.closePath();X.fill();break;
 case'shell':X.beginPath();X.arc(12,0,6,-1.6,1.6);X.fill();X.strokeStyle='rgba(0,0,0,.2)';for(let i=-2;i<=2;i++){X.beginPath();X.moveTo(12,0);X.lineTo(12+Math.cos(i*.6)*6,Math.sin(i*.6)*6);X.stroke()}break;
 case'skull':C(11.5,0,5,A.gc);C(10,-1.5,1.3,'#000');C(13,-1.5,1.3,'#000');X.fillStyle='#000';X.fillRect(10.5,2,2,1);break;
 case'leaf':X.beginPath();X.ellipse(12,-5,2.5,5,.3,0,6.28);X.ellipse(12,5,2.5,5,-.3,0,6.28);X.fill();C(12,0,2.2,'#ff8ac8');break;
 case'dragon':X.beginPath();X.moveTo(9,-7);X.lineTo(16,-4);X.lineTo(14,0);X.lineTo(16,4);X.lineTo(9,7);X.closePath();X.fill();C(13,-2,1.2,'#ff4b3a');break}
 /* hilt */X.fillStyle=A.hilt;X.fillRect(2,-2.2,8,4.4);if(A.wrap){X.strokeStyle=A.wrap;X.lineWidth=1;for(let i=3;i<10;i+=2){X.beginPath();X.moveTo(i,-2.2);X.lineTo(i+1.5,2.2);X.stroke()}}C(1.5,0,2.6,A.gc);return true}
/* draws a gun along +x (grip at origin) */
function gunModel(id,X,t,firing){X=X||g;t=t??T;const A=GART[id];if(!A)return false;const C=(x,y,r,c)=>{X.fillStyle=c;X.beginPath();X.arc(x,y,Math.max(0,r),0,6.28);X.fill()},rect=(x,y,w,h,c)=>{X.fillStyle=c;X.fillRect(x,y,w,h)};let mz=30;
 if(A.glow){X.save();X.globalAlpha=.25+.15*Math.sin(t*5);X.fillStyle=A.glow;X.beginPath();X.ellipse(16,0,20,8,0,0,6.28);X.fill();X.restore()}
 switch(A.sh){
 case'pistol':rect(4,0,5,8,A.body);X.fillStyle=A.body;X.beginPath();X.moveTo(3,7);X.lineTo(9,7);X.lineTo(6,12);X.lineTo(1,11);X.fill();rect(6,-3.5,20,5,A.metal);rect(6,-4,6,6,A.body);rect(10,1,4,3,A.acc);C(26,-1,2.4,A.metal);if(A.ghost){X.globalAlpha=.4+.3*Math.sin(t*6);rect(6,-4,22,7,A.acc);X.globalAlpha=1}mz=28;break;
 case'blunder':rect(4,0,6,8,A.body);rect(6,-4,16,6,A.body);X.fillStyle=A.metal;X.beginPath();X.moveTo(20,-4);X.lineTo(32,-8);X.lineTo(32,6);X.lineTo(20,2);X.fill();rect(10,-5,2,8,A.metal);mz=34;break;
 case'harpoon':rect(4,0,5,8,A.body);rect(4,-4,22,6,A.body);rect(2,-6,4,10,A.metal);rect(24,-2,12,2,A.metal);X.fillStyle=A.metal;X.beginPath();X.moveTo(36,-5);X.lineTo(43,-1);X.lineTo(36,3);X.fill();X.beginPath();X.moveTo(34,-1);X.lineTo(31,-6);X.lineTo(33,-1);X.fill();if(A.chain){X.strokeStyle=A.acc;X.lineWidth=1;for(let i=0;i<5;i++){X.beginPath();X.ellipse(8+i*4,4,2,1.2,0,0,6.28);X.stroke()}}mz=44;break;
 case'cannon':rect(3,1,6,8,A.acc);rect(6,-6,26,10,A.body);for(const x of[10,20,30])rect(x,-7,2.5,12,A.metal);C(6,-1,5,A.body);mz=34;break;
 case'rifle':rect(0,-2,10,5,A.body);rect(3,2,4,7,A.body);rect(10,-3,30,4,A.metal);rect(14,-7,12,3,'#222');C(14,-5.5,1.8,A.acc);C(26,-5.5,1.8,A.acc);if(Math.sin(t*7)>.5){X.strokeStyle=A.acc;X.lineWidth=1;X.beginPath();X.moveTo(12,-1);X.lineTo(20,1);X.lineTo(28,-1);X.stroke()}mz=42;break;
 case'scepter':rect(0,-1.5,30,3,A.body);rect(4,-2.5,3,5,A.metal);X.fillStyle=A.metal;X.beginPath();X.moveTo(28,-6);X.lineTo(34,0);X.lineTo(28,6);X.lineTo(31,0);X.fill();C(36,0,5+Math.sin(t*6),A.acc);C(36,0,2.5,'#fff3b0');for(let i=0;i<6;i++){const b=i*1.05+t;X.strokeStyle=A.metal;X.lineWidth=1;X.beginPath();X.moveTo(36+Math.cos(b)*6,Math.sin(b)*6);X.lineTo(36+Math.cos(b)*9,Math.sin(b)*9);X.stroke()}mz=40;break;
 case'shell':rect(4,1,5,8,A.acc);X.fillStyle=A.body;X.beginPath();X.ellipse(16,-1,14,7,0,0,6.28);X.fill();for(let i=0;i<4;i++)C(8+i*6,-4+(i%2)*5,2.4,A.metal);X.fillStyle=A.metal;X.beginPath();X.moveTo(28,-4);X.lineTo(34,-6);X.lineTo(34,4);X.lineTo(28,2);X.fill();mz=35;break;
 case'ice':rect(4,1,6,8,'#4a6a8a');rect(6,-5,24,9,A.body);for(const[x,h]of[[10,8],[16,11],[23,7]]){X.fillStyle=A.metal;X.beginPath();X.moveTo(x-3,-5);X.lineTo(x,-5-h);X.lineTo(x+3,-5);X.fill()}C(31,-.5,5,A.acc);C(31,-.5,2.5,'#ffffff');mz=36;break;
 case'gatling':rect(2,0,8,9,A.body);rect(6,-6,10,12,A.metal);const sp=firing?t*40:t*2;for(let i=0;i<4;i++){const o=Math.sin(sp+i*1.57)*4;X.fillStyle=Math.cos(sp+i*1.57)>0?'#6a6a70':'#3a3a40';X.fillRect(16,o-1.3,18,2.6)}rect(30,-6,3,12,A.metal);C(10,0,2.5,A.acc);mz=36;break;
 case'ink':rect(4,1,6,8,A.metal);rect(6,-5,24,9,A.body);X.strokeStyle=A.acc;X.lineWidth=2.5;X.lineCap='round';X.beginPath();X.moveTo(8,5);X.bezierCurveTo(14,-9,20,9,28,-6);X.stroke();X.beginPath();X.moveTo(12,-6);X.quadraticCurveTo(18,6,24,4);X.stroke();X.lineCap='butt';for(let i=0;i<4;i++)C(10+i*5,-6.5,1,'#e8c0d0');C(31,-.5,4.5,'#0a0414');mz=34;break;
 case'repeater':rect(3,0,6,8,A.body);rect(4,-3,26,5,A.body);X.strokeStyle=A.metal;X.lineWidth=2;X.beginPath();X.moveTo(24,-12);X.quadraticCurveTo(18,-1,24,10);X.stroke();X.strokeStyle='#e8fff4';X.lineWidth=.8;X.beginPath();X.moveTo(24,-12);X.lineTo(14,-1);X.lineTo(24,10);X.stroke();rect(10,-6,12,2,A.acc);C(30,-.5,2,A.metal);mz=32;break;
 case'eclipse':rect(3,1,7,9,A.metal);rect(6,-7,28,12,A.body);X.strokeStyle=A.acc;X.lineWidth=1.5;X.strokeRect(6,-7,28,12);const cx=22,cy=-1;C(cx,cy,6,'#000');X.strokeStyle=`rgba(184,138,255,${.6+.4*Math.sin(t*6)})`;X.lineWidth=2;X.beginPath();X.arc(cx,cy,7,0,6.28);X.stroke();for(let i=0;i<8;i++){const b=i*.785+t;X.beginPath();X.moveTo(cx+Math.cos(b)*8,cy+Math.sin(b)*8);X.lineTo(cx+Math.cos(b)*10,cy+Math.sin(b)*10);X.stroke()}rect(34,-5,4,8,A.metal);mz=38;break}
 if(firing){C(mz+2,-.5,7,A.fl+'aa');C(mz+2,-.5,3.5,'#ffffff');for(let i=0;i<4;i++){const b=(i-1.5)*.4;X.strokeStyle=A.fl;X.lineWidth=1.5;X.beginPath();X.moveTo(mz+4,-.5);X.lineTo(mz+12+Math.cos(b)*4,-.5+Math.sin(b)*8);X.stroke()}}return true}
/* icons: hotbar (canvas) + menus (image) */
const _iconAt22=iconAt;iconAt=function(x,y,r,id){const it=ITEMS[id];if(!it||(it.type!=='sword'&&it.type!=='gun')||!(WART[id]||GART[id])){_iconAt22(x,y,r,id);return}
 C(x,y,r,'rgba(6,26,41,.9)');g.strokeStyle=RAR[it.rar].c;g.lineWidth=2.5;g.beginPath();g.arc(x,y,r,0,6.28);g.stroke();g.save();g.translate(x,y);
 if(it.type==='sword'){const L=it.len||50,s=r*1.7/(L+8);g.rotate(-.785);g.scale(s,s);g.translate(-(L+8)/2,0);swordModel(id,L)}else{g.scale(r/26,r/26);g.rotate(-.35);g.translate(-20,2);gunModel(id)}g.restore()};
const WIMG={};function weaponImg(id){if(WIMG[id])return WIMG[id];const c2=document.createElement('canvas');c2.width=c2.height=96;const X=c2.getContext('2d'),it=ITEMS[id];X.translate(48,48);
 try{if(it.type==='sword'){const L=it.len||50,s=78/(L+8);X.rotate(-.785);X.scale(s,s);X.translate(-(L+8)/2,0);swordModel(id,L,X,1)}else{X.scale(1.9,1.9);X.rotate(-.35);X.translate(-20,2);gunModel(id,X,1)}}catch(e){}WIMG[id]=c2.toDataURL();return WIMG[id]}
