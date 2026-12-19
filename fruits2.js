/* Dragon Sea — 8 more fruits: Bubble, Bloom, Echo, Dune, Prism, Orbit, Chrono, Celestial */
Object.assign(ITEMS,{
bubble:{type:'fruit',name:'Bubble Fruit',rar:'common',col:'#8fd8ff',b:13,cd:.4,desc:'Soapy, bouncy, surprisingly dangerous.',
 m1:{k:'proj',spd:520,r:10,d:1,life:.6,vis:'bubble',col:'#8fd8ff'},
 sk:[{n:'Bubble Shot',cd:5,m:0,desc:'A big bubble that traps an enemy inside.',a:[{k:'proj',spd:480,r:17,d:2,life:.85,vis:'bubble',eff:{bubble:2},col:'#8fd8ff'}]},
     {n:'Bubble Shield',cd:14,m:10,desc:'A bubble around you that soaks up damage (30% of your max HP) for 6s.',a:[{k:'shield',pct:.3,dur:6}]},
     {n:'Bubble Barrage',cd:10,m:25,desc:'Ten popping bubbles in a rapid stream.',a:[{k:'multi',times:10,gap:.07,act:{k:'proj',spd:560,r:11,d:.8,life:.6,vis:'bubble',jit:.25,col:'#8fd8ff'}}]}]},
bloom:{type:'fruit',name:'Bloom Fruit',rar:'common',col:'#ff8ac8',b:13,cd:.45,desc:'Flowers, thorns and life itself.',
 m1:{k:'proj',spd:600,r:8,d:1,life:.6,vis:'seed',eff:{poison:1},col:'#7ac943'},
 sk:[{n:'Seed Shot',cd:5,m:0,desc:'Three seeds that burst into thorny vines.',a:[{k:'proj',n:3,spread:.35,spd:560,r:10,d:1.6,life:.7,vis:'seed',boom:50,eff:{poison:3,root:.6},col:'#7ac943'}]},
     {n:'Healing Garden',cd:16,m:10,desc:'A flower patch that heals you while you stand in it.',a:[{k:'zone',at:'self',r:150,dur:6,tick:.5,d:.3,regen:.03}]},
     {n:'Vine Whip',cd:8,m:25,desc:'Lash out with a vine and yank an enemy in.',a:[{k:'proj',spd:760,r:10,d:2.4,life:.5,vis:'whip',hook:1,eff:{stun:.6},col:'#4f9a36'}]}]},
echo:{type:'fruit',name:'Echo Fruit',rar:'rare',col:'#e8e0ff',b:15,cd:.4,desc:'Sound that hits like a wall.',
 m1:{k:'proj',spd:700,r:10,d:1,life:.45,vis:'ring',col:'#e8e0ff'},
 sk:[{n:'Sonic Wave',cd:5,m:0,desc:'A wide cone of sound that blasts enemies back.',a:[{k:'cone',rg:240,w:.55,d:2.6,kb:520}]},
     {n:'Echo Boom',cd:8,m:10,desc:'A boom at a spot — then it booms again.',a:[{k:'multi',times:2,gap:.6,act:{k:'aoe',at:'aim',max:340,r:120,d:2,kb:200}}]},
     {n:'Deafening Scream',cd:13,m:25,desc:'Scream so loud that everything around you is stunned.',a:[{k:'aoe',at:'self',r:220,d:2.4,eff:{stun:1.6}}]}]},
dune:{type:'fruit',name:'Dune Fruit',rar:'rare',col:'#e0c070',b:16,cd:.45,desc:'The desert answers to you.',
 m1:{k:'proj',spd:640,r:9,d:1,life:.6,vis:'spear',col:'#e0c070'},
 sk:[{n:'Sand Spear',cd:4,m:0,desc:'A piercing spear of packed sand.',a:[{k:'proj',spd:820,r:12,d:2.6,pierce:1,life:.8,vis:'spear',col:'#e0c070'}]},
     {n:'Quicksand',cd:9,m:10,desc:'A sinking pit that slows and drains enemies.',a:[{k:'zone',at:'aim',max:340,r:130,dur:4,tick:.4,d:.5,eff:{slow:1}}]},
     {n:'Sand Coffin',cd:13,m:25,desc:'Wrap enemies in sand, then crush them.',a:[{k:'aoe',at:'aim',max:340,r:110,d:.8,eff:{root:1.4}},{k:'aoe',at:'aim',max:340,r:110,d:4.5,kb:300,delay:1.1}]}]},
prism:{type:'fruit',name:'Prism Fruit',rar:'legendary',col:'#fff6c8',b:18,cd:.32,desc:'Pure light, split into every color.',
 m1:{k:'proj',spd:1100,r:7,d:1,pierce:1,life:.5,vis:'prism',col:'#fff6c8'},
 sk:[{n:'Laser',cd:5,m:0,desc:'A near-instant rainbow laser.',a:[{k:'beam',len:700,w:22,d:3.6,charge:.15}]},
     {n:'Light Speed',cd:6,m:10,desc:'Dash so fast you leave a rainbow behind.',a:[{k:'dash',dist:380,d:2,w:46}]},
     {n:'Prism Rain',cd:12,m:25,desc:'Rainbow light rains down on an area.',a:[{k:'multi',times:9,gap:.09,act:{k:'aoe',at:'aim',max:360,jit:140,r:65,d:1.4,delay:.35,fall:'ray'}}]}]},
orbit:{type:'fruit',name:'Orbit Fruit',rar:'legendary',col:'#7a6ad0',b:19,cd:.5,desc:'Bend gravity around your fingers.',
 m1:{k:'proj',spd:560,r:11,d:1,life:.7,vis:'orb2',eff:{slow:1},col:'#7a6ad0'},
 sk:[{n:'Gravity Bolt',cd:5,m:0,desc:'A heavy bolt that slows and pulls in what it hits.',a:[{k:'proj',spd:520,r:16,d:2.4,life:.9,vis:'orb2',hook:1,eff:{slow:2},col:'#7a6ad0'}]},
     {n:'Singularity',cd:11,m:10,desc:'A black hole that sucks enemies in and crushes them.',a:[{k:'zone',at:'aim',max:340,r:150,dur:3,tick:.2,d:.35,vac:1}]},
     {n:'Meteor Pull',cd:14,m:25,desc:'Drag a meteor out of the sky onto a spot.',a:[{k:'aoe',at:'aim',max:380,r:170,d:6,kb:500,delay:1.1,fall:'meteor'}]}]},
chrono:{type:'fruit',name:'Chrono Fruit',rar:'mythic',col:'#7fa8d8',b:21,cd:.45,desc:'Time itself bends to you.',
 m1:{k:'proj',spd:700,r:9,d:1,life:.6,vis:'chrono',eff:{slow:1},col:'#7fa8d8'},
 sk:[{n:'Time Shard',cd:5,m:0,desc:'Three shards that slow enemies way down.',a:[{k:'proj',n:3,spread:.3,spd:640,r:12,d:1.8,life:.7,vis:'chrono',eff:{slow:4},col:'#7fa8d8'}]},
     {n:'Rewind',cd:18,m:10,desc:'Turn back time: your HP returns to what it was 3 seconds ago.',a:[{k:'rewind'}]},
     {n:'Time Stop',cd:28,m:25,desc:'Freeze every enemy, attack and projectile for 3 seconds. You keep moving.',a:[{k:'timestop',dur:3}]}]},
celestial:{type:'fruit',name:'Celestial Fruit',rar:'mythic',col:'#c8d8ff',b:23,cd:.45,desc:'A piece of the night sky.',
 m1:{k:'proj',spd:720,r:9,d:1,life:.6,vis:'star',col:'#c8d8ff'},
 sk:[{n:'Starfall',cd:6,m:0,desc:'Six stars crash down around your aim.',a:[{k:'multi',times:6,gap:.12,act:{k:'aoe',at:'aim',max:360,jit:110,r:75,d:1.8,delay:.5,fall:'star'}}]},
     {n:'Comet Dash',cd:7,m:10,desc:'Become a comet and blaze forward.',a:[{k:'dash',dist:340,d:2.8,w:50}]},
     {n:'Supernova',cd:32,m:25,cine:'supernova',desc:'Cutscene ultimate: gather the stars, then explode into a supernova.',a:[{k:'aoe',at:'self',r:360,d:13,kb:650,eff:{stun:1}}]}]}});
const NEWF=['bubble','bloom','echo','dune','prism','orbit','chrono','celestial'];
for(const id of NEWF){FRUITS.push(id);ELMAP[id]=id;ITEMS[id].el=id}
Object.assign(ELC,{bubble:'#c8f0ff',bloom:'#ffb8e0',echo:'#f0ecff',dune:'#f0d890',prism:'#fffbe0',orbit:'#b8a8ff',chrono:'#b8d8ff',celestial:'#e8f0ff'});
ELNAME.bubble='Bubble trap';
const RAINBOW=['#ff5a5a','#ffb347','#ffe14a','#7ae07a','#4fc3f7','#b48aff'];

/* ---------- state for new mechanics ---------- */
let timeStopT=0;P.shield=0;P.shieldT=0;P.hist=[];P.histT=0;

/* ---------- burst effects ---------- */
const BURST2={
 bubble:(x,y,r)=>{addFx({k:'pop',x,y,r,dur:.35});for(let i=0;i<8;i++)drop(x,y,pick(['#c8f0ff','#ffffff']))},
 bloom:(x,y,r)=>{addFx({k:'bloomfx',x,y,r,dur:1.2,seed:Math.random()*9});addFx({k:'spikes',x,y,r,el:'thorn',dur:.7,n:5,ring:0});for(let i=0;i<8;i++)part(x,y,R(-90,90),R(-90,90),.7,pick(['#ff8ac8','#ffd1ea','#7ac943']),4)},
 echo:(x,y,r)=>{addFx({k:'sonic',x,y,r,dur:.45});addFx({k:'sonic',x,y,r:r*.7,dur:.35})},
 dune:(x,y,r)=>{addFx({k:'swirl',x,y,r,dur:.55,col:'#e0c48a'});debris(x,y,10,['#e0c070','#c9a36a','#f2d38a'],1,4);addFx({k:'dust',x,y,r,dur:.6})},
 prism:(x,y,r)=>{addFx({k:'rainbow',x,y,r,dur:.45});for(let i=0;i<10;i++)part(x,y,R(-220,220),R(-220,220),.45,pick(RAINBOW),3)},
 orbit:(x,y,r,big)=>{addFx({k:'swirlIn',x,y,r,dur:.6});if(big){decal({k:'crack',x,y,r,dur:4,L:crackPts(r)});debris(x,y,14,['#3a3050','#7a6ad0','#5a4a9a'],1.3,6);addFx({k:'shock',x,y,r:r*1.5,dur:.5})}},
 chrono:(x,y,r)=>{addFx({k:'clock',x,y,r:Math.max(30,r*.6),dur:.6})},
 celestial:(x,y,r)=>{addFx({k:'starburst',x,y,r,dur:.55});for(let i=0;i<10;i++)part(x,y,R(-200,200),R(-200,200),.6,pick(['#ffffff','#c8d8ff','#ffe14a']),3)}};
Object.assign(FX2,{
 pop:(o,p,a)=>{g.strokeStyle=`rgba(200,240,255,${a})`;g.lineWidth=3;g.beginPath();g.arc(o.x,o.y,o.r*(.3+p*.8),0,6.28);g.stroke();for(let i=0;i<8;i++){const b=i/8*6.28;C(o.x+Math.cos(b)*o.r*(.4+p),o.y+Math.sin(b)*o.r*(.4+p)*.7,3*a,'#ffffff')}},
 bloomfx:(o,p,a)=>{const g2=Math.min(1,p*4);g.globalAlpha=Math.min(1,a*2);for(let i=0;i<6;i++){const b=i*1.05+o.seed,d=o.r*.5*((i*.37+o.seed)%1),x=o.x+Math.cos(b)*d,y=o.y+Math.sin(b)*d*.6;flower(x,y,7*g2,pick2((i+o.seed)/10,['#ff8ac8','#ffde59','#ffffff','#c99bff']))}g.globalAlpha=1},
 sonic:(o,p,a)=>{g.strokeStyle=`rgba(232,224,255,${a})`;for(let i=0;i<3;i++){const rr=o.r*(p+i*.15);if(rr<=0)continue;g.lineWidth=4-i;if(o.a!==undefined){g.beginPath();g.arc(o.x,o.y,rr,o.a-o.w,o.a+o.w);g.stroke()}else{g.beginPath();g.ellipse(o.x,o.y,rr,rr*.6,0,0,6.28);g.stroke()}}},
 swirlIn:(o,p,a)=>{g.strokeStyle=`rgba(122,106,208,${a})`;g.lineWidth=3;for(let i=0;i<5;i++){const b=i*1.26-p*6;g.beginPath();for(let k=0;k<20;k++){const t=k/20,rr=o.r*(1-p*.7)*(1-t),ang=b+t*3;g.lineTo(o.x+Math.cos(ang)*rr,o.y+Math.sin(ang)*rr*.6)}g.stroke()}C(o.x,o.y,10*(1-p)+4,'#120626')},
 clock:(o,p,a)=>{g.globalAlpha=a;g.strokeStyle='#b8d8ff';g.lineWidth=3;g.beginPath();g.arc(o.x,o.y,o.r,0,6.28);g.stroke();for(let i=0;i<12;i++){const b=i/12*6.28;g.beginPath();g.moveTo(o.x+Math.cos(b)*o.r*.82,o.y+Math.sin(b)*o.r*.82);g.lineTo(o.x+Math.cos(b)*o.r,o.y+Math.sin(b)*o.r);g.stroke()}
  g.lineWidth=4;g.beginPath();g.moveTo(o.x,o.y);g.lineTo(o.x+Math.cos(-1.57-p*6.28)*o.r*.7,o.y+Math.sin(-1.57-p*6.28)*o.r*.7);g.stroke();g.lineWidth=3;g.beginPath();g.moveTo(o.x,o.y);g.lineTo(o.x+Math.cos(-p*2)*o.r*.45,o.y+Math.sin(-p*2)*o.r*.45);g.stroke();g.globalAlpha=1},
 starburst:(o,p,a)=>{g.globalAlpha=a;star(o.x,o.y,o.r*(.3+p*.7),'rgba(232,240,255,.85)');star(o.x,o.y,o.r*(.15+p*.35),'#ffe14a');g.strokeStyle='#ffffff';g.lineWidth=2;g.beginPath();g.arc(o.x,o.y,o.r*(.5+p*.7),0,6.28);g.stroke();g.globalAlpha=1},
 rainbow:(o,p,a)=>{g.globalAlpha=a;RAINBOW.forEach((c,i)=>{g.strokeStyle=c;g.lineWidth=4;g.beginPath();g.ellipse(o.x,o.y,o.r*(.3+p*.8)+i*4,(o.r*(.3+p*.8)+i*4)*.6,0,0,6.28);g.stroke()});g.globalAlpha=1},
 fall:(o,p,a)=>{const y=o.y-(1-p)*360,x=o.x+(1-p)*120;
  if(o.kind==='meteor'){C(x,y,26,'#3a3050');C(x,y,18,'#5a4a9a');g.strokeStyle='rgba(122,106,208,.6)';g.lineWidth=10;g.beginPath();g.moveTo(x,y);g.lineTo(x+40,y-120);g.stroke();C(x-6,y-6,6,'#b8a8ff')}
  else if(o.kind==='star'){g.strokeStyle='rgba(232,240,255,.7)';g.lineWidth=5;g.beginPath();g.moveTo(x,y);g.lineTo(x+30,y-90);g.stroke();star(x,y,14,'#ffffff');star(x,y,7,'#ffe14a')}
  else{g.strokeStyle=RAINBOW[Math.floor(o.x)%6];g.globalAlpha=.85;g.lineWidth=8;g.beginPath();g.moveTo(o.x,o.y);g.lineTo(o.x,o.y-400*(1-p*.6));g.stroke();g.globalAlpha=1}},
 timestop:(o,p,a)=>{}});
function flower(x,y,s,c){if(s<=0)return;for(let i=0;i<5;i++){const b=i/5*6.28;C(x+Math.cos(b)*s*.7,y+Math.sin(b)*s*.7,s*.55,c)}C(x,y,s*.4,'#ffd23a')}

/* ---------- projectiles ---------- */
const PROJ2={
 bubble:(p)=>{C(p.x,p.y,p.r,'rgba(170,225,255,.35)');g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=2;g.beginPath();g.arc(p.x,p.y,p.r,0,6.28);g.stroke();C(p.x-p.r*.35,p.y-p.r*.35,p.r*.25,'#ffffff');g.strokeStyle='rgba(255,170,230,.5)';g.beginPath();g.arc(p.x,p.y,p.r*.75,.5,1.8);g.stroke()},
 bloom:(p,a,vx,vy)=>{if(p.vis==='whip'){g.strokeStyle='#4f9a36';g.lineWidth=5;g.beginPath();g.moveTo(P.x,P.y-6);g.quadraticCurveTo((P.x+p.x)/2+vy*20,(P.y+p.y)/2-vx*20,p.x,p.y);g.stroke();for(let i=1;i<4;i++){const t=i/4;E(P.x+(p.x-P.x)*t,P.y+(p.y-P.y)*t-6,6,3,'#7ac943',a+1)}C(p.x,p.y,7,'#ff8ac8');return}
  E(p.x,p.y,p.r,p.r*.65,'#6b4a26',a);E(p.x+vx*3,p.y+vy*3-3,p.r*.6,p.r*.3,'#7ac943',a+.6)},
 echo:(p,a)=>{g.strokeStyle='rgba(232,224,255,.9)';for(let i=0;i<3;i++){g.lineWidth=3-i*.7;g.beginPath();g.arc(p.x-Math.cos(a)*i*8,p.y-Math.sin(a)*i*8,p.r-i*2,a-1,a+1);g.stroke()}},
 dune:(p,a)=>{g.save();g.translate(p.x,p.y);g.rotate(a);g.fillStyle='#c9a36a';g.beginPath();g.moveTo(p.r*1.8,0);g.lineTo(-p.r*1.6,-p.r*.45);g.lineTo(-p.r*1.6,p.r*.45);g.closePath();g.fill();g.fillStyle='#f2d38a';g.beginPath();g.moveTo(p.r*1.8,0);g.lineTo(-p.r,-p.r*.2);g.lineTo(-p.r,p.r*.1);g.fill();g.restore();if(Math.random()<.5)part(p.x,p.y,R(-30,30),R(-30,30),.4,'#e0c070',3)},
 prism:(p,a,vx,vy)=>{RAINBOW.forEach((c,i)=>{g.strokeStyle=c;g.lineWidth=2;g.beginPath();g.moveTo(p.x+vy*(i-2.5)*1.5,p.y-vx*(i-2.5)*1.5);g.lineTo(p.x-vx*26+vy*(i-2.5)*1.5,p.y-vy*26-vx*(i-2.5)*1.5);g.stroke()});C(p.x,p.y,4,'#ffffff')},
 orbit:(p)=>{C(p.x,p.y,p.r+6,'rgba(122,106,208,.3)');C(p.x,p.y,p.r,'#120626');g.strokeStyle='#b8a8ff';g.lineWidth=2;g.beginPath();g.ellipse(p.x,p.y,p.r+8,(p.r+8)*.35,T*3,0,6.28);g.stroke()},
 chrono:(p,a)=>{g.save();g.translate(p.x,p.y);g.rotate(a);g.fillStyle='#7fa8d8';g.beginPath();g.moveTo(14,0);g.lineTo(-8,-7);g.lineTo(-12,0);g.lineTo(-8,7);g.closePath();g.fill();g.restore();C(p.x,p.y,p.r*.6,'rgba(255,255,255,.7)');g.strokeStyle='#2a3a5a';g.lineWidth=1.5;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x+Math.cos(T*8)*5,p.y+Math.sin(T*8)*5);g.stroke()},
 celestial:(p,a,vx,vy)=>{g.strokeStyle='rgba(200,216,255,.5)';g.lineWidth=4;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x-vx*24,p.y-vy*24);g.stroke();star(p.x,p.y,p.r+3,'#ffffff');star(p.x,p.y,p.r*.5,'#ffe14a')}};
/* ---------- zones ---------- */
const ZONE2={
 bloom:(z,a)=>{const x=z.x,y=z.y,R0=z.r;E(x,y,R0,R0*.62,'rgba(122,201,67,.28)');g.strokeStyle='rgba(255,138,200,.6)';g.lineWidth=2;g.beginPath();g.ellipse(x,y,R0,R0*.62,0,0,6.28);g.stroke();
  for(let i=0;i<10;i++){const b=i*2.4,d=R0*.85*((i*.37)%1),s=5+Math.sin(T*3+i)*1.5;flower(x+Math.cos(b)*d,y+Math.sin(b)*d*.6,s,['#ff8ac8','#ffde59','#ffffff','#c99bff'][i%4])}if(Math.random()<.3)part(x+R(-R0,R0)*.7,y+R(-R0,R0)*.4,0,-40,.8,'#9be15d',3)},
 dune:(z,a)=>{ZONE2.sand(z,a)},
 sand:(z,a)=>{const x=z.x,y=z.y,R0=z.r;E(x,y,R0,R0*.6,'rgba(176,136,80,.5)');g.strokeStyle='rgba(120,90,50,.7)';g.lineWidth=2;g.beginPath();for(let i=0;i<60;i++){const b=i*.35+T*3,rr2=R0*i/60;g.lineTo(x+Math.cos(b)*rr2,y+Math.sin(b)*rr2*.6)}g.stroke()},
 orbit:(z,a)=>{const x=z.x,y=z.y,R0=z.r;const gr=g.createRadialGradient(x,y,0,x,y,R0);gr.addColorStop(0,'rgba(0,0,0,.95)');gr.addColorStop(.35,'rgba(40,20,80,.8)');gr.addColorStop(1,'rgba(122,106,208,0)');g.fillStyle=gr;g.beginPath();g.ellipse(x,y,R0,R0*.65,0,0,6.28);g.fill();
  g.strokeStyle='rgba(184,168,255,.8)';g.lineWidth=2;for(let i=0;i<5;i++){const rr=R0*(.25+i*.16);g.beginPath();g.ellipse(x,y,rr,rr*.55,0,-T*6-i,-T*6-i+2.4);g.stroke()}C(x,y,R0*.14,'#000');g.strokeStyle='#ffe14a';g.lineWidth=2;g.beginPath();g.ellipse(x,y,R0*.2,R0*.07,.3,0,6.28);g.stroke();
  if(Math.random()<.6){const b=R(0,6.28);part(x+Math.cos(b)*R0,y+Math.sin(b)*R0*.6,-Math.cos(b)*R0*2,-Math.sin(b)*R0*1.2,.45,'#b8a8ff',3)}}};

/* ---------- sounds ---------- */
const SFX2={
 bubble:(b)=>{for(let i=0;i<3;i++)tone(600+i*220,.06,'sine',.05*b,500,i*.04)},
 bloom:(b)=>{tone(660,.25,'triangle',.04*b);tone(990,.3,'triangle',.03*b,0,.08);noise(.2,.03*b,'highpass',5000)},
 echo:(b)=>{tone(300,.35*b,'sine',.08*b,-200);tone(300,.3,'sine',.04*b,-200,.18);tone(300,.25,'sine',.02*b,-200,.34)},
 dune:(b)=>{noise(.45*b,.1*b,'bandpass',700,250);tone(110,.2,'triangle',.03*b,-40)},
 prism:(b)=>{tone(1500,.25,'sine',.04*b,900);tone(2250,.2,'sine',.03*b,600,.05);noise(.12,.03*b,'highpass',6000)},
 orbit:(b)=>{tone(70,.6*b,'sine',.1*b,-30);tone(140,.5*b,'triangle',.04*b,-90);noise(.5*b,.05*b,'lowpass',400,100)},
 chrono:(b)=>{tone(1200,.04,'square',.04*b);tone(900,.04,'square',.04*b,0,.18);tone(400,.5*b,'sine',.04*b,-250,.05)},
 celestial:(b)=>{[1320,1760,2093,2637].forEach((f,i)=>tone(f,.25,'sine',.03*b,0,i*.05));if(b>1)tone(60,.8,'sawtooth',.08,-20)}};

/* ---------- new skill kinds ---------- */
function runAct2(a,id,dmgBase,src,face,col){
 const dmg=(a.d||0)*dmgBase;
 switch(a.k){
 case'cone':{for(const m of targets()){const d=D(P.x,P.y,m.x,m.y),an=Math.atan2(m.y-P.y,m.x-P.x);if(d<a.rg+m.r&&Math.abs(AD(an,face))<a.w)dealDmg(m,dmg,an,a.kb||0,a.eff,src)}
  elSfx(ITEMS[id].el,src&&src.sk?'sk':'m1');if(ITEMS[id].el==='fire'){for(let i=1;i<=4;i++){const d=a.rg*i/4.5;addFx({k:'flames',x:P.x+Math.cos(face)*d,y:P.y+Math.sin(face)*d,r:14+i*6,dur:.3,n:3})}for(let i=0;i<8;i++){const b=face+R(-a.w,a.w),v=R(220,420);part(P.x+Math.cos(face)*20,P.y+Math.sin(face)*20-4,Math.cos(b)*v,Math.sin(b)*v,.35,pick(['#ffd23a','#ff7a2a','#ff5a1f']),R(4,8))}fireAt(P.x+Math.cos(face)*a.rg*.6,P.y+Math.sin(face)*a.rg*.6,a.rg*.5);setPose('cast',.15)}
  else{addFx({k:'sonic',x:P.x,y:P.y-4,r:a.rg,a:face,w:a.w,dur:.4});addFx({k:'sonic',x:P.x,y:P.y-4,r:a.rg*.7,a:face,w:a.w,dur:.3});shake=Math.max(shake,5)}return true}
 case'shield':{P.shield=Math.round(maxHp()*a.pct);P.shieldT=a.dur;addFx({k:'pop',x:P.x,y:P.y,r:40,dur:.4});banner('Bubble Shield',`Blocks the next ${P.shield} damage`);return true}
 case'rewind':{const old=P.hist.find(h=>h.t>=T-3.05)||{hp:P.hp};const gain2=Math.max(0,Math.round(old.hp-P.hp));P.hp=Math.min(maxHp(),Math.max(P.hp,old.hp));P.poi=P.burn=null;
  addFx({k:'clock',x:P.x,y:P.y-10,r:60,dur:.9});for(let i=0;i<6;i++)afterImg(P.x+R(-30,30),P.y+R(-20,20),'#7fa8d8');text(P.x,P.y-60,gain2>0?`Rewound +${gain2} HP`:'Rewound','#b8d8ff',16);return true}
 case'timestop':{timeStopT=a.dur;flash=Math.max(flash,.4);addFx({k:'clock',x:P.x,y:P.y-10,r:120,dur:1});tone(1200,.05,'square',.05);tone(200,1.2,'sine',.06,-150,.05);return true}}
 return false}
function shieldHit(d){if(P.shield<=0)return d;const a=Math.min(P.shield,d);P.shield-=a;if(P.shield<=0){P.shield=0;addFx({k:'pop',x:P.x,y:P.y,r:46,dur:.4});SFX2.bubble(1.4);text(P.x,P.y-50,'Shield popped','#c8f0ff',14)}else if(Math.random()<.4)text(P.x,P.y-50,'Blocked','#c8f0ff',13);return d-a}
function upNew(dt){if(timeStopT>0)timeStopT-=dt;if(P.shieldT>0){P.shieldT-=dt;if(P.shieldT<=0)P.shield=0}
 P.histT-=dt;if(P.histT<=0){P.histT=.2;P.hist.push({t:T,hp:P.hp});while(P.hist.length&&P.hist[0].t<T-3.4)P.hist.shift()}}
function drawShield(x,y){if(P.shield<=0)return;C(x,y-4,26,'rgba(170,225,255,.22)');g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=2;g.beginPath();g.arc(x,y-4,26+Math.sin(T*5)*1.5,0,6.28);g.stroke();C(x-9,y-14,4,'rgba(255,255,255,.8)')}
function drawTimeStop(){if(timeStopT<=0)return;const a=Math.min(1,timeStopT*2,(3-timeStopT)*6+.3);g.fillStyle=`rgba(90,110,150,${.28*a})`;g.fillRect(0,0,W,H);
 const cx=W/2,cy=H/2,r=Math.min(W,H)*.32;g.globalAlpha=.25*a;g.strokeStyle='#e8f0ff';g.lineWidth=4;g.beginPath();g.arc(cx,cy,r,0,6.28);g.stroke();for(let i=0;i<12;i++){const b=i/12*6.28;g.beginPath();g.moveTo(cx+Math.cos(b)*r*.88,cy+Math.sin(b)*r*.88);g.lineTo(cx+Math.cos(b)*r,cy+Math.sin(b)*r);g.stroke()}
 g.lineWidth=6;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(-1.57)*r*.7,cy+Math.sin(-1.57)*r*.7);g.stroke();g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+r*.45,cy);g.stroke();g.globalAlpha=1;
 label(W/2,90,`TIME STOP  ${timeStopT.toFixed(1)}`,'#e8f0ff',18)}

/* ---------- Supernova cutscene ---------- */
function upSupernova(dt){const c=cine,t=c.t;
 if(t<1.55){P.z=Math.min(1,t/1.2)*70;shake=Math.min(10,t*7);for(let i=0;i<5;i++){const b=R(0,6.28),r=R(160,320);part(P.x+Math.cos(b)*r,P.y-P.z+Math.sin(b)*r*.6,-Math.cos(b)*r*1.8,-Math.sin(b)*r*1.1,.5,pick(['#ffffff','#c8d8ff','#ffe14a','#b48aff']),R(2,5))}
  if(at2(c,.3)||at2(c,.8)||at2(c,1.2))SFX2.celestial(1)}
 if(!c.slam&&t>=1.55){c.slam=1;P.z=0;const src={id:c.id,sk:1};runAct(c.s.a[0],c.id,c.base,src);flash=1;shake=30;hitStop=.18;SFX2.celestial(1.6);elSfx('quake','ult');
  for(let i=0;i<3;i++)addFx({k:'starburst',x:P.x,y:P.y,r:200+i*120,dur:.6+i*.15});addFx({k:'shock',x:P.x,y:P.y,r:480,dur:.7});
  for(let i=0;i<12;i++){const x=P.x+R(-340,340),y=P.y+R(-240,240);after(.2+i*.1,()=>{addFx({k:'fall',x,y,kind:'star',dur:.45});after(.45,()=>{circHit(x,y,75,c.base*2,250,{stun:.4},src);BURST2.celestial(x,y,75)})})}}
 c.lt=t;if(t>=c.dur){cine=null;P.di=.6;P.z=0}}
const at2=(c,x)=>(c.lt||0)<x&&c.t>=x;
function drawSupernovaCine(){const t=cine.t,k=Math.min(1,t*3,(cine.dur-t)*3),bh=H*.13*k;
 g.fillStyle=`rgba(4,6,24,${(t<1.55?.65:.3)*k})`;g.fillRect(0,0,W,H);seed=7;for(let i=0;i<70;i++){const x=rnd()*W,y=rnd()*H;C(x,y,rnd()*1.8+.4,`rgba(255,255,255,${(.4+.6*Math.abs(Math.sin(T*3+i)))*k})`)}
 g.fillStyle='#000';g.fillRect(0,0,W,bh);g.fillRect(0,H-bh,W,bh);
 if(t>.5&&t<1.6){const a=Math.min(1,(t-.5)*4,(1.6-t)*5),y=H-bh-40,sc=1+Math.max(0,.75-t)*.8;g.globalAlpha=a;g.fillStyle='rgba(10,14,40,.8)';g.fillRect(0,y-50,W,74);g.save();g.translate(W/2,y);g.scale(sc,sc);label(0,0,'SUPERNOVA','#e8f0ff',W<600?36:58,"'Pirata One',serif",400);g.restore();label(W/2,y+20,'Celestial Fruit · Ultimate','#ffe14a',14);g.globalAlpha=1}}
