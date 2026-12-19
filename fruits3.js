/* Dragon Sea — unique fruit moves (v13): every fruit move has its own mechanic + look, V slot, flight on F */
const O3=(id,n)=>ITEMS[id].sk.find(s=>s.n===n);
const set3=(s,o)=>Object.assign(s,o);
const FSK={
 flame:[
  {n:'Fire Fist',cd:5,m:0,desc:'A giant flaming fist flies out and explodes.',a:[{k:'proj',spd:520,r:22,d:2.8,life:.8,boom:100,vis:'fist',eff:{burn:3,stun:.3},col:'#ff7a2a'}]},
  {n:'Fire Pillar',cd:8,m:10,desc:'A column of fire erupts under your aim and launches enemies into the air.',a:[{k:'pillar',max:360,r:85,d:3.4,eff:{burn:3}}]},
  {n:'Phoenix Dive',cd:11,m:25,desc:'Rise on burning wings, then crash down on your aim and leave a ring of fire.',a:[{k:'dive',style:'phoenix',max:380,r:150,d:4.4,kb:520,eff:{burn:4}}]}],
 frost:[
  {n:'Ice Lance',cd:5,m:0,desc:'One long spear of ice that pierces through every enemy in a line and freezes them.',a:[{k:'proj',spd:950,r:12,d:3,pierce:1,life:.65,vis:'lance',eff:{frz:1.2},col:'#bfe9ff'}]},
  {n:'Blizzard Dome',cd:10,m:10,desc:'A snowstorm dome follows you. Enemies inside get chilled until they freeze.',a:[{k:'zone',vis:'blizzard',at:'self',follow:1,r:170,dur:4.5,tick:.35,d:.45,eff:{chill:1},col:'#cfefff',hits:13}]},
  {n:'Ice Age',cd:12,m:25,desc:'A fan of giant ice spikes bursts out in front of you.',a:[{k:'fan',n:7,w:1.1,len:5,step:58,r:38,d:2.2,eff:{frz:1.6},col:'#bfe9ff',hits:2}]}],
 gale:[
  {n:'Wind Boomerangs',cd:6,m:0,desc:'Three spinning wind blades fly out and come back, hitting on the way out and the way back.',a:[{k:'boomer',n:3,rg:300,spd:620,d:1.4,col:'#d8fff0',hits:6}]},
  null,
  {n:'Sky Strike',cd:9,m:25,desc:'Launch high into the sky, then dive onto your aim with a crushing downdraft.',a:[{k:'dive',style:'sky',max:400,r:170,d:3.6,kb:760,eff:{stun:.5}}]}],
 venom:[
  {n:'Venom Fang',cd:5,m:0,desc:'A giant snake head lunges out and bites everything in a line.',a:[{k:'fang',rg:270,w:34,d:2.7,eff:{poison:5},col:'#9be15d'}]},
  {n:'Acid Rain',cd:10,m:10,desc:'Toxic drops rain over an area, poisoning and weakening enemies.',a:[{k:'rain',max:360,r:150,dur:2.6,d:.38,eff:{poison:2,weak:2},col:'#b8f070',hits:12}]},
  {n:'Hydra',cd:16,m:25,desc:'Summon a three-headed hydra that spits venom at nearby enemies for 6 seconds.',a:[{k:'hydra',dur:6,rg:440,d:1.1,eff:{poison:3},col:'#9be15d',hits:15}]}],
 quake:[
  {n:'Quake Punch',cd:5,m:0,desc:'Punch the air so hard it shatters, cracking the screen and blasting enemies away.',a:[{k:'qpunch',rg:160,w:.75,d:3.4,kb:760,eff:{stun:.5}}]},
  null,
  {n:'Seismic Dome',cd:14,m:25,desc:'A huge dome shockwave grows out of you and throws everything back.',a:[{k:'dome',r:300,d:4.2,kb:950,eff:{stun:.8}}]}],
 storm:[
  {n:'Ball Lightning',cd:8,m:0,desc:'A slow orb of lightning drifts forward and zaps everything near it.',a:[{k:'ball',spd:150,dur:3.2,rg:170,d:.65,eff:{stun:.15},col:'#e6d2ff',hits:10}]},
  null,null],
 shadow:[null,
  {n:'Shadow Clone',cd:14,m:10,desc:'A shadow copy of you appears for 5 seconds and repeats every attack you make.',a:[{k:'clone',dur:5,d:1.4}]},
  null,
  {n:'Shadow Step',cd:7,m:40,desc:'Sink into the ground and pop up behind the nearest enemy with a stunning strike.',a:[{k:'sstep',rg:420,r:95,d:3,kb:300,eff:{stun:.7}}]}],
 magma:[null,null,null,
  {n:'Lava Surf',cd:9,m:40,desc:'Ride a wave of lava forward, burning everything you pass and leaving lava behind.',a:[{k:'surf',dist:440,w:62,d:2.8,kb:420,eff:{burn:3}}]}],
 bubble:[null,null,
  {n:'Bubble Bomb',cd:12,m:25,desc:'Blow a giant bubble that pulls enemies in, then pops with a huge blast.',a:[{k:'bbomb',max:340,r:160,d:4.6,kb:620,eff:{bubble:1.4}}]}],
 bloom:[
  {n:'Thorn Bramble',cd:7,m:0,desc:'Grow a wall of thorns. Enemies that touch it get hurt and slowed for 5 seconds.',a:[{k:'bramble',max:300,len:260,dur:5,d:.9,eff:{slow:1,poison:1},hits:8}]},
  {n:'World Tree',cd:14,m:15,desc:'A giant tree sprouts. Its roots slam into nearby enemies, and it heals you while you stand close.',a:[{k:'tree',dur:6,rg:330,d:2.7,eff:{root:.8},hits:7}]}],
 echo:[
  {n:'Resonance Mine',cd:7,m:0,desc:'Plant a sound mine that pulses three times, blasting enemies back.',a:[{k:'mine',max:340,r:140,n:3,d:2.1,kb:340,eff:{stun:.3},hits:3}]},
  null],
 dune:[
  null,
  {n:'Desert Tomb',cd:11,m:15,desc:'A sand pyramid rises over your aim, traps everything inside, then crushes it.',a:[{k:'tomb',max:340,r:125,d:7,eff:{stun:.6}}]}],
 prism:[null,null,
  {n:'Refraction Cage',cd:15,m:25,desc:'Six prisms circle you and fire spinning lasers for 4 seconds.',a:[{k:'cage',dur:4,r:120,len:175,d:.55,hits:12}]}],
 orbit:[
  {n:'Orbiting Moons',cd:10,m:0,desc:'Three moons circle you for 6 seconds and smash any enemy they touch.',a:[{k:'moons',dur:6,r:88,d:1.2,kb:380,hits:10}]},
  null,null],
 chrono:[
  {n:'Clock Hands',cd:8,m:0,desc:'Giant clock hands sweep around you, cutting and slowing everything they pass.',a:[{k:'hands',dur:1.6,L:215,d:1.1,eff:{slow:2},hits:3}]},
  null,null],
 celestial:[null,
  {n:'Constellation',cd:11,m:10,desc:'Link up to 6 nearby enemies with star lines, hold them still, then detonate them all.',a:[{k:'const',rg:440,n:6,d:3.4,eff:{stun:.4}}]},
  null],
 abyss:[
  {n:'Depth Charge',cd:7,m:0,desc:'Drop a bomb that sinks into dark water, then blows up from below and drags enemies down.',a:[{k:'charge',max:350,r:160,d:4,kb:260,eff:{root:1.2}}]},
  null,null,
  {n:'Whirlpool',cd:12,m:40,desc:'A huge whirlpool drags everything to its center and crushes it.',a:[{k:'zone',vis:'whirl',at:'aim',max:340,r:175,dur:3.5,tick:.25,d:.42,vac:1,eff:{slow:1.5},col:'#3a6ab8',hits:14}]}]
};
/* reuse the moves that were already unique, retuned */
const KEEP3={
 gale:{1:['Tornado',{vis:'tornado'}]},
 quake:{1:['Fault Line',{}]},
 storm:{1:['Thunder Strike',{}],2:['Lightning Step',{}]},
 shadow:{0:['Shadow Grasp',{}],2:['Void',{}]},
 magma:{0:['Magma Fist',{vis:'fist'}],1:['Eruption',{}],2:['Volcano God',{}]},
 bubble:{0:['Bubble Shot',{n:'Bubble Trap',desc:'Shoot a big bubble that traps an enemy inside it.'}],1:['Bubble Shield',{}]},
 echo:{1:['Deafening Scream',{cd:11,m:15,boost:1.25}]},
 dune:{0:['Quicksand',{cd:7,boost:1.25,eff:{slow:1.2,weak:2}}]},
 prism:{0:['Laser',{}],1:['Light Speed',{}]},
 orbit:{1:['Singularity',{}],2:['Meteor Pull',{}]},
 chrono:{1:['Rewind',{}],2:['Time Stop',{}]},
 celestial:{0:['Starfall',{}],2:['Supernova',{}]},
 abyss:{1:['Tidal Wave',{}],2:['Leviathan Rising',{}]}};
for(const id in FSK){const old=ITEMS[id].sk,nw=FSK[id].map((s,i)=>{if(s)return s;const k=KEEP3[id][i],o=old.find(x=>x.n===k[0]);const c=JSON.parse(JSON.stringify(o));const{boost,eff,vis,...rest}=k[1];Object.assign(c,rest);
  if(boost)for(const a of c.a){const t=a.k==='multi'?a.act:a;t.d*=boost}if(eff)for(const a of c.a)a.eff={...(a.eff||{}),...eff};if(vis)for(const a of c.a)a.vis=vis;return c});
 ITEMS[id].sk=nw;ITEMS[id].moves=nw.length}
for(const id of FRUITS)if(!ITEMS[id].moves)ITEMS[id].moves=ITEMS[id].sk.length;
/* tornado & existing moves need a zone vis */
for(const s of ITEMS.gale.sk)for(const a of s.a)if(a.k==='zone')a.vis='tornado';

/* ---------- flight ---------- */
const FLY={
 flame:{n:'Phoenix Flight',m:40,dur:8,cd:10,spd:1.6,desc:'Fly on wings of fire for 8 seconds, leaving a burning trail. Recharges after you land.'},
 storm:{n:'Thundercloud Ride',m:40,dur:8,cd:12,spd:1.5,desc:'Ride a thundercloud for 8 seconds, zapping enemies below you. Recharges after you land.'},
 gale:{n:'Wind Glide',m:40,dur:0,cd:1,spd:1.9,desc:'Glide on the wind as long as you want. The fastest flyer.'},
 celestial:{n:'Starlight Wings',m:40,dur:0,cd:1,spd:1.7,desc:'Fly on wings of starlight as long as you want.'}};
let flySafe=null;
const flyLocked=f=>!(typeof ADM!=='undefined'&&ADM.moves)&&(save.mast[f]||0)<FLY[f].m;
const flyOf=()=>{const f=save.eq.fruit;return f&&FLY[f]?f:null};
function canFly(){const f=flyOf();return f&&!flyLocked(f)}
function toggleFly(){if(P.dead||cine||isOpen())return;if(P.fly){landFly();return}const f=save.eq.fruit;
 if(!f||!FLY[f]){text(P.x,P.y-44,f?ITEMS[f].name+' can\'t fly':'Eat a fruit that can fly','#ccc',13);return}const F=FLY[f];
 if(flyLocked(f)){text(P.x,P.y-44,`${F.n} needs mastery ${F.m}`,'#ccc',13);return}
 const cd=(P.cd['fly'+f]||0)-T;if(cd>0){text(P.x,P.y-44,`${F.n} recharging ${cd.toFixed(1)}s`,'#ccc',13);return}
 if(P.stun>0||P.leap)return;
 if(P.sail){P.sail=0;flySafe={x:boat.x,y:boat.y,sea:1}}else flySafe={x:P.x,y:P.y,sea:0};
 P.fly={id:f,t:F.dur,tt:0};P.dash=null;text(P.x,P.y-60,F.n,ITEMS[f].col,16);flySfx(f,1);for(let i=0;i<14;i++)part(P.x+R(-20,20),P.y+R(-6,10),R(-80,80),R(-40,40),.6,'rgba(255,255,255,.7)',R(4,8));ring(P.x,P.y,70,ITEMS[f].col,.4)}
function landFly(){const id=P.fly.id,F=FLY[id];P.fly=null;P.z=0;P.cd['fly'+id]=T+F.cd*(F.dur?cdMul():1);
 if(!walk(P.x,P.y,1)){if(water(P.x,P.y)){boat.x=P.x;boat.y=P.y;boat.vx=boat.vy=0;P.sail=1;text(P.x,P.y-50,'Landed in your boat','#bfe9ff',13)}
  else if(flySafe){P.x=flySafe.x;P.y=flySafe.y;if(flySafe.sea){boat.x=P.x;boat.y=P.y;boat.vx=boat.vy=0;P.sail=1}}}
 burst(P.x,P.y,'#e8e0d0',10,.6);SFX.dash()}
const _walk3=walk;walk=function(x,y,isP){if(isP&&P.fly){const rz=typeof RDEF!=='undefined'&&Object.values(RDEF).some(d=>D(x,y,d.c.x,d.c.y)<900)||(typeof CAT_I!=='undefined'&&D(x,y,CAT_I.c[0],CAT_I.c[1])<900);if(!rz&&(x<WORLD.x0+60||x>WORLD.x1-60||y<WORLD.y0+60||y>WORLD.y1-60))return false;if(arena&&D(x,y,arena.x,arena.y)>arena.r)return false;const I=landAt(x,y);if(I&&I.G!==undefined&&!save.boss.warden&&y<I.G)return false;return true}return _walk3(x,y,isP)};
function flySfx(id,b){if(id==='flame'){noise(.5*b,.08*b,'bandpass',900,300);tone(220,.4,'sawtooth',.03*b,300)}else if(id==='storm'){noise(.6*b,.06*b,'lowpass',600,200);tone(90,.5,'sawtooth',.04*b,-30)}else if(id==='gale'){noise(.7*b,.07*b,'bandpass',1400,500)}else{[1320,1760,2093].forEach((f,i)=>tone(f,.3,'sine',.03*b,0,i*.06))}}
function upFly(dt){if(!P.fly)return;const id=P.fly.id,F=FLY[id];
 if(P.dead||P.sail||save.eq.fruit!==id){P.fly=null;P.z=0;return}
 if(F.dur){P.fly.t-=dt;if(P.fly.t<=0){landFly();return}}
 if(P.moving&&!P.dash&&!P.leap&&P.root<=0&&P.stun<=0&&!cine)mv(P,Math.cos(P.mvA)*235*(F.spd-1)*spdMul()*dt,Math.sin(P.mvA)*235*(F.spd-1)*spdMul()*dt,1);
 if(!P.leap&&!cine)P.z=44+Math.sin(T*3)*5;
 if(_walk3(P.x,P.y,1))flySafe={x:P.x,y:P.y,sea:0};else if(water(P.x,P.y))flySafe={x:P.x,y:P.y,sea:1};
 P.fly.tt-=dt;const db=ITEMS[id].b*dmgMul(id),src={id,sk:1};
 if(id==='flame'){if(P.fly.tt<=0&&P.moving){P.fly.tt=.16;zones.push({el:'fire',x:P.x,y:P.y,r:34,dur:1.8,t:0,tick:.4,tt:0,dmg:db*.3,eff:{burn:1.5},own:1,col:'#ff7a2a',src})}if(Math.random()<.8)part(P.x+R(-14,14),P.y-P.z+R(-6,6),R(-40,40),R(30,90),.5,pick(['#ffd23a','#ff7a2a','#ff5a1f']),R(4,8))}
 else if(id==='storm'){if(P.fly.tt<=0){P.fly.tt=.5;const m=nearT3(P.x,P.y,150);if(m){dealDmg(m,db*.8,Math.atan2(m.y-P.y,m.x-P.x),80,{stun:.2},src);bolts.push({pts:[[P.x,P.y-P.z+10],[m.x,m.y]],l:.25,col:'#e6d2ff'});SFX.zap()}}if(Math.random()<.15)addFx({k:'spark',x:P.x+R(-30,30),y:P.y-P.z+14,dur:.2})}
 else if(id==='gale'){if(Math.random()<.6)part(P.x+R(-30,30),P.y-P.z+R(0,16),-Math.cos(P.mvA)*R(80,200),-Math.sin(P.mvA)*R(80,200),.4,'rgba(216,255,240,.8)',R(2,4))}
 else if(Math.random()<.5)part(P.x+R(-26,26),P.y-P.z+R(-10,10),R(-30,30),R(10,60),.7,pick(['#ffffff','#ffe14a','#c8d8ff']),R(2,4))}
/* ground hazards & ground zones miss a flying player (inHaz checks P.fly) */

/* ---------- helpers ---------- */
let ents3=[],crackT=0,crackL=null;
function nearT3(x,y,r,ex){let b=null,bd=r;for(const m of targets()){if(ex&&ex.has(m))continue;const d=D(x,y,m.x,m.y)-m.r;if(d<bd){bd=d;b=m}}return b}
const segD=(px,py,x1,y1,x2,y2)=>{const dx=x2-x1,dy=y2-y1,l=dx*dx+dy*dy||1,t=cl(((px-x1)*dx+(py-y1)*dy)/l,0,1);return D(px,py,x1+dx*t,y1+dy*t)};
const hitOnce=(e,m,cd)=>{e.hc=e.hc||new Map();const t=e.hc.get(m)||-9;if(T-t<cd)return 0;e.hc.set(m,T);return 1};
const push3=e=>{e.t=0;ents3.push(e);return e};
const big=m=>m.boss||m.isDragon;
const SND3={
 fist:()=>{noise(.3,.08,'lowpass',900,200);tone(120,.25,'sawtooth',.05,-60)},
 pillar:()=>{noise(.9,.1,'bandpass',500,1600);tone(70,.6,'sawtooth',.06,120)},
 wings:()=>{noise(.35,.06,'bandpass',800,2000);tone(330,.3,'triangle',.04,400)},
 lance:()=>{tone(1800,.18,'sine',.05,-900);noise(.2,.05,'highpass',5000)},
 iceage:()=>{for(let i=0;i<5;i++)tone(1400-i*150,.08,'square',.025,0,i*.06);noise(.6,.07,'highpass',3000,1200)},
 boomer:()=>{noise(.5,.05,'bandpass',1600,700);tone(600,.3,'triangle',.03,-200)},
 sky:()=>{noise(.7,.08,'bandpass',600,2400);tone(200,.6,'sine',.04,600)},
 fang:()=>{noise(.25,.08,'highpass',2500);tone(180,.2,'sawtooth',.06,-100)},
 rain:()=>{noise(.8,.05,'highpass',3500,6000)},
 hydra:()=>{tone(110,.5,'sawtooth',.06,-40);tone(140,.5,'sawtooth',.04,-50,.1);noise(.4,.05,'bandpass',600)},
 punch:()=>{noise(.15,.15,'lowpass',2000,200);tone(60,.4,'square',.08,-30);tone(1800,.12,'square',.04,-1500,.02)},
 dome:()=>{tone(40,1,'sine',.12,-15);noise(1,.1,'lowpass',400,80)},
 ball:()=>{tone(220,.6,'sawtooth',.03,30);noise(.5,.04,'bandpass',1200)},
 clone:()=>{tone(200,.4,'sine',.05,-120);tone(300,.4,'sine',.03,-180,.1)},
 sstep:()=>{noise(.3,.06,'lowpass',500,100);tone(90,.3,'sine',.06,200,.15)},
 surf:()=>{noise(.8,.1,'lowpass',700,300);tone(80,.6,'sawtooth',.05,-20)},
 bblow:()=>{for(let i=0;i<6;i++)tone(300+i*60,.15,'sine',.03,40,i*.15)},
 bpop:()=>{tone(900,.12,'sine',.08,-700);noise(.25,.1,'highpass',2500)},
 thorn:()=>{noise(.4,.05,'bandpass',900,300);tone(260,.3,'triangle',.03,-80)},
 tree:()=>{tone(80,1,'triangle',.07,40);[523,659,784].forEach((f,i)=>tone(f,.4,'sine',.025,0,.3+i*.1))},
 root:()=>{noise(.2,.07,'lowpass',500,120);tone(70,.2,'square',.04,-30)},
 mine:()=>{tone(500,.3,'sine',.06,-300);tone(500,.25,'sine',.03,-300,.12)},
 tomb:()=>{noise(1,.08,'bandpass',500,200);tone(60,.9,'sawtooth',.05,30)},
 crush:()=>{noise(.4,.14,'lowpass',1200,150);tone(50,.4,'square',.08,-20)},
 cage:()=>{[880,1320,1760,2640].forEach((f,i)=>tone(f,.4,'sine',.025,0,i*.05))},
 moons:()=>{tone(140,.6,'sine',.06,-40);tone(280,.5,'triangle',.02,-90,.1)},
 hands:()=>{for(let i=0;i<4;i++)tone(i%2?900:1200,.04,'square',.04,0,i*.2);noise(.6,.04,'bandpass',2000)},
 constl:()=>{[1047,1319,1568,2093,2637].forEach((f,i)=>tone(f,.2,'sine',.03,0,i*.07))},
 detonate:()=>{tone(1800,.3,'sine',.05,-1500);noise(.5,.1,'highpass',2000,600)},
 charge:()=>{tone(300,.8,'sine',.04,-250);for(let i=0;i<4;i++)tone(700+i*120,.05,'sine',.02,0,i*.15)},
 boom:()=>{tone(45,.7,'sine',.12,-20);noise(.6,.12,'lowpass',700,100)}};

/* ---------- new move kinds ---------- */
const _runAct2_3=runAct2;
runAct2=function(a,id,dmgBase,src,face,col){if(_runAct2_3(a,id,dmgBase,src,face,col))return true;
 const dmg=(a.d||0)*dmgBase,el=ITEMS[id].el;
 if(P.sail&&['dive','surf','sstep','tree','hydra'].includes(a.k)){text(P.x,P.y-44,'Can\'t use that on a boat','#ccc',13);return true}
 switch(a.k){
 case'zone':{if(!a.vis)return false;let c;if(a.at==='self')c={x:P.x,y:P.y};else if(a.at==='front')c={x:P.x+Math.cos(face)*a.dist,y:P.y+Math.sin(face)*a.dist};else c=aimPt(a.max);
  zones.push({el,vis:a.vis,x:c.x,y:c.y,r:a.r,dur:a.dur,t:0,tick:a.tick,tt:0,dmg,eff:a.eff,own:1,follow:a.follow,vx:a.move?Math.cos(face)*a.move:0,vy:a.move?Math.sin(face)*a.move:0,vac:a.vac,col,src});
  if(a.vis==='whirl'){SFX2.abyss(1.2);noise(1.4,.06,'bandpass',500,150)}else if(a.vis==='blizzard')noise(1.2,.06,'highpass',2500,5000);else SFX.skill();return true}
 case'pillar':{const c=aimPt(a.max);pfx.push({x:c.x,y:c.y,r:a.r,t:0,dur:.35,col:'#ff5a1f'});for(let i=0;i<10;i++)part(c.x+R(-a.r,a.r)*.7,c.y+R(-a.r,a.r)*.4,0,-60,.35,'#ffb347',4);
  after(.35,()=>{for(const m of targets())if(D(c.x,c.y,m.x,m.y)<a.r+m.r){dealDmg(m,dmg,Math.atan2(m.y-c.y,m.x-c.x),60,{...a.eff,stun:.9},src);if(!big(m))push3({k:'launch',m,dur:.9})}
   push3({k:'pillar',x:c.x,y:c.y,r:a.r,dur:1});burstFx('fire',c.x,c.y,a.r,1);shake=Math.max(shake,9);SND3.pillar()});return true}
 case'dive':{const c=aimPt(a.max);P.leap={sx:P.x,sy:P.y,tx:c.x,ty:c.y,t:0,dur:a.style==='sky'?.8:.62,a:{r:a.r,kb:a.kb,eff:a.eff},dmg,col,src,el,style:a.style};P.di=.9;pfx.push({x:c.x,y:c.y,r:a.r,t:0,dur:P.leap.dur,col});
  if(a.style==='phoenix'){push3({k:'wings',dur:P.leap.dur+.1});SND3.wings();after(P.leap.dur,()=>{zones.push({el:'fire',x:P.x,y:P.y,r:a.r*.75,dur:2.2,t:0,tick:.4,tt:0,dmg:dmg*.12,eff:{burn:2},own:1,col:'#ff5a1f',src});push3({k:'firering',x:P.x,y:P.y,r:a.r,dur:.7});SND3.fist()})}
  else{push3({k:'skytrail',dur:P.leap.dur});SND3.sky();after(P.leap.dur,()=>{push3({k:'downdraft',x:P.x,y:P.y,r:a.r,dur:.7});for(let i=0;i<24;i++){const b=i/24*6.28;part(P.x,P.y,Math.cos(b)*520,Math.sin(b)*330,.45,'rgba(216,255,240,.9)',5)}})}return true}
 case'boomer':{for(let i=0;i<a.n;i++)push3({k:'boomer',ang:face+(i-(a.n-1)/2)*.38,x:P.x,y:P.y,dist:0,out:1,spd:a.spd,max:a.rg,hit:new Set(),dmg,col,src,dur:4,spin:0});SND3.boomer();return true}
 case'fang':{const x2=P.x+Math.cos(face)*a.rg,y2=P.y+Math.sin(face)*a.rg;after(.08,()=>{for(const m of targets())if(segD(m.x,m.y,P.x,P.y,x2,y2)<a.w+m.r)dealDmg(m,dmg,face,260,a.eff,src);burst(x2,y2,'#9be15d',10)});push3({k:'fang',ang:face,len:a.rg,dur:.42});SND3.fang();setPose('lunge',.2);return true}
 case'rain':{const c=aimPt(a.max);push3({k:'rain',x:c.x,y:c.y,r:a.r,dur:a.dur,dmg,eff:a.eff,src,drops:[],tt:0});SND3.rain();return true}
 case'hydra':{const x=P.x+Math.cos(face)*50,y=P.y+Math.sin(face)*50;const hx=walk(x,y)?x:P.x,hy=walk(x,y)?y:P.y;push3({k:'hydra',x:hx,y:hy,dur:a.dur,rg:a.rg,dmg,eff:a.eff,src,cds:[.2,.45,.7],heads:[0,0,0]});burstFx('venom',hx,hy,70);SND3.hydra();return true}
 case'qpunch':{for(const m of targets()){const d=D(P.x,P.y,m.x,m.y),an=Math.atan2(m.y-P.y,m.x-P.x);if(d<a.rg+m.r&&Math.abs(AD(an,face))<a.w)dealDmg(m,dmg,an,a.kb,a.eff,src)}
  P.punch=.2;setPose('lunge',.22);addFx({k:'impact',x:P.x+Math.cos(face)*50,y:P.y-4+Math.sin(face)*50,s:46,col:'#e6b35a',dur:.3});push3({k:'airshatter',x:P.x+Math.cos(face)*60,y:P.y+Math.sin(face)*60,ang:face,dur:.5});
  crackT=1;crackL=null;shake=Math.max(shake,14);hitStop=Math.max(hitStop,.08);SND3.punch();return true}
 case'dome':{push3({k:'dome',x:P.x,y:P.y,R:a.r,dur:.9,hit:new Set(),dmg,kb:a.kb,eff:a.eff,src});SND3.dome();shake=Math.max(shake,10);decal({k:'crack',x:P.x,y:P.y,r:a.r*.5,dur:4,L:crackPts(a.r*.5)});return true}
 case'ball':{push3({k:'ball',x:P.x+Math.cos(face)*30,y:P.y+Math.sin(face)*30,vx:Math.cos(face)*a.spd,vy:Math.sin(face)*a.spd,dur:a.dur,rg:a.rg,dmg,eff:a.eff,src,tt:0});SND3.ball();return true}
 case'clone':{ents3=ents3.filter(e=>e.k!=='clone');push3({k:'clone',x:P.x-Math.cos(face)*44,y:P.y-Math.sin(face)*44,dur:a.dur,dmg,src,tt:0,face});for(let i=0;i<10;i++)addFx({k:'puff',x:P.x+R(-20,20),y:P.y+R(-14,10),s:R(8,14),col:'#2a1a4a',dur:.6});SND3.clone();return true}
 case'sstep':{let t=nearT3(P.x,P.y,a.rg),bx,by;if(t){const an=Math.atan2(t.y-P.y,t.x-P.x);bx=t.x+Math.cos(an)*(t.r+30);by=t.y+Math.sin(an)*(t.r+30);if(!walk(bx,by,1)){bx=t.x-Math.cos(an)*(t.r+30);by=t.y-Math.sin(an)*(t.r+30)}}else{bx=P.x+Math.cos(face)*240;by=P.y+Math.sin(face)*240}
  if(!walk(bx,by,1)){bx=P.x;by=P.y}push3({k:'puddle',x:P.x,y:P.y,dur:.6});P.hide=.22;P.di=.45;SND3.sstep();
  after(.22,()=>{P.x=bx;P.y=by;if(t)P.face=Math.atan2(t.y-P.y,t.x-P.x);push3({k:'puddle',x:bx,y:by,dur:.6,up:1});circHit(bx,by,a.r,dmg,a.kb,a.eff,src);for(let i=0;i<6;i++)addFx({k:'puff',x:bx+R(-24,24),y:by+R(-16,8),s:R(8,14),col:'#1a0f30',dur:.5});addFx({k:'slash',x:bx,y:by,a:P.face,r:60,w:1.1,el:'shadow',dur:.25});shake=Math.max(shake,5)});return true}
 case'surf':{P.dash={a:face,spd:a.dist/.45,t:.45,dmg,w:a.w,eff:a.eff,hit:new Set(),col:'#ff5a1f',src,kb:a.kb,el:'magma'};P.di=.5;push3({k:'surf',dur:.5,tt:0,ang:face,dmg,src});SND3.surf();return true}
 case'bbomb':{const c=aimPt(a.max);push3({k:'bbomb',x:c.x,y:c.y,R:a.r,dur:1.25,dmg,kb:a.kb,eff:a.eff,src});SND3.bblow();return true}
 case'bramble':{const c=aimPt(a.max);push3({k:'bramble',x:c.x,y:c.y,ang:face+1.5708,len:a.len,dur:a.dur,dmg,eff:a.eff,src,seed:Math.random()*99});SND3.thorn();debris(c.x,c.y,10,['#4f9a36','#6b4a26'],1,4);return true}
 case'tree':{const c={x:P.x+Math.cos(face)*60,y:P.y+Math.sin(face)*60};if(!walk(c.x,c.y)){c.x=P.x;c.y=P.y}push3({k:'tree',x:c.x,y:c.y,dur:a.dur,rg:a.rg,dmg,eff:a.eff,src,tt:.7,roots:[]});SND3.tree();debris(c.x,c.y,14,['#6b4a26','#4f9a36'],1.2,5);return true}
 case'mine':{const c=aimPt(a.max);push3({k:'mine',x:c.x,y:c.y,r:a.r,n:a.n,tt:.5,dur:.5+a.n*.7+.3,dmg,kb:a.kb,eff:a.eff,src,pulses:[]});tone(800,.08,'square',.04);return true}
 case'tomb':{const c=aimPt(a.max);const trap=[];for(const m of targets())if(D(c.x,c.y,m.x,m.y)<a.r+m.r){trap.push(m);m.root=Math.max(m.root||0,big(m)?.6:1.6)}push3({k:'tomb',x:c.x,y:c.y,r:a.r,dur:1.9,dmg,eff:a.eff,src,trap});SND3.tomb();debris(c.x,c.y,16,['#e0c070','#c9a36a'],1.2,5);return true}
 case'cage':{ents3=ents3.filter(e=>e.k!=='cage');push3({k:'cage',dur:a.dur,r:a.r,len:a.len,dmg,src,rot:face});SND3.cage();return true}
 case'moons':{ents3=ents3.filter(e=>e.k!=='moons');push3({k:'moons',dur:a.dur,r:a.r,dmg,kb:a.kb,src,rot:face});SND3.moons();return true}
 case'hands':{push3({k:'hands',dur:a.dur,L:a.L,dmg,eff:a.eff,src,rot0:face-1.5708});SND3.hands();return true}
 case'const':{const L=targets().filter(m=>D(P.x,P.y,m.x,m.y)<a.rg).sort((p,q)=>D(P.x,P.y,p.x,p.y)-D(P.x,P.y,q.x,q.y)).slice(0,a.n);
  if(!L.length){text(P.x,P.y-44,'No stars to link','#ccc',13);P.cd[id+1]=T+1;return true}for(const m of L){m.stun=Math.max(m.stun||0,big(m)?.25:1.2)}push3({k:'const',L,dur:1.35,dmg:dmg*(1+.12*(L.length-1)),eff:a.eff,src});SND3.constl();return true}
 case'charge':{const c=aimPt(a.max);push3({k:'charge',x:c.x,y:c.y,r:a.r,dur:.95,dmg,kb:a.kb,eff:a.eff,src});SND3.charge();return true}
 case'fan':{for(let j=0;j<a.n;j++){const b=face+(j/(a.n-1)-.5)*a.w,hit=new Set();for(let i=0;i<a.len;i++){const x=P.x+Math.cos(b)*(55+i*a.step),y=P.y+Math.sin(b)*(55+i*a.step);
   after(i*.05,()=>{if(!walk(x,y)&&!water(x,y))return;for(const m of targets())if(!hit.has(m)&&D(x,y,m.x,m.y)<a.r+m.r){hit.add(m);dealDmg(m,dmg,b,180,a.eff,src)}push3({k:'icespike',x,y,s:18+i*5,dur:1.4,a:b})})}}
  SND3.iceage();shake=Math.max(shake,6);return true}
 }return false};

/* shadow clone copies your attacks */
const _runAct3=runAct;runAct=function(a,id,db,src){_runAct3(a,id,db,src);if(!src||src.clone||id!=='shadow')return;const c=ents3.find(e=>e.k==='clone');if(!c)return;
 after(.12,()=>{if(c.t>=c.dur)return;const t=nearT3(c.x,c.y,320),f=t?Math.atan2(t.y-c.y,t.x-c.x):P.face;c.face=f;c.atk=.2;
  if(t&&D(c.x,c.y,t.x,t.y)>110){c.x+=Math.cos(f)*(D(c.x,c.y,t.x,t.y)-70);c.y+=Math.sin(f)*(D(c.x,c.y,t.x,t.y)-70)}
  arcHit(c.x,c.y,f,100,1,c.dmg*(src.sk?1.4:.7),180,{steal:.05},{...src,clone:1});addFx({k:'slash',x:c.x,y:c.y,a:f,r:70,w:1,el:'shadow',dur:.22})})};

/* ---------- entity update ---------- */
const UP3={
 launch:(e,dt)=>{const k=e.t/e.dur;e.m.z=Math.sin(Math.min(1,k)*Math.PI)*90;if(e.t>=e.dur){e.m.z=0;if(!e.m.dead){burst(e.m.x,e.m.y,'#c9a36a',8);shake=Math.max(shake,3)}}},
 pillar:(e)=>{if(Math.random()<.9)part(e.x+R(-e.r,e.r)*.5,e.y,R(-20,20),-R(300,600),.5,pick(['#ffd23a','#ff7a2a','#ff5a1f','#fff3b0']),R(5,10))},
 boomer:(e,dt)=>{e.spin+=dt*22;if(e.out){e.x+=Math.cos(e.ang)*e.spd*dt;e.y+=Math.sin(e.ang)*e.spd*dt;e.dist+=e.spd*dt;if(e.dist>=e.max){e.out=0;e.hit.clear()}}
  else{const an=Math.atan2(P.y-e.y,P.x-e.x);e.x+=Math.cos(an)*e.spd*1.15*dt;e.y+=Math.sin(an)*e.spd*1.15*dt;if(D(e.x,e.y,P.x,P.y)<26){e.t=e.dur;burst(P.x,P.y,'#d8fff0',5,.4)}}
  for(const m of targets())if(!e.hit.has(m)&&D(e.x,e.y,m.x,m.y)<28+m.r){e.hit.add(m);dealDmg(m,e.dmg,e.out?e.ang:Math.atan2(m.y-e.y,m.x-e.x),e.out?240:-180,null,e.src)}
  if(Math.random()<.4)part(e.x,e.y,R(-30,30),R(-30,30),.3,'rgba(216,255,240,.8)',3)},
 rain:(e,dt)=>{e.tt-=dt;while(e.tt<=0&&e.t<e.dur-.3){e.tt+=.06;const b=R(0,6.28),r=Math.sqrt(Math.random())*e.r;e.drops.push({x:e.x+Math.cos(b)*r,y:e.y+Math.sin(b)*r*.7,z:R(220,300)})}
  for(const d of e.drops){d.z-=900*dt;if(d.z<=0&&!d.done){d.done=1;for(const m of targets())if(D(d.x,d.y,m.x,m.y)<26+m.r&&hitOnce(e,m,.3))dealDmg(m,e.dmg,0,0,e.eff,e.src);addFx({k:'puff',x:d.x,y:d.y,s:R(5,9),col:'#9be15d',dur:.35});if(Math.random()<.3)drop(d.x,d.y,'#b8f070')}}e.drops=e.drops.filter(d=>!d.done)},
 hydra:(e,dt)=>{for(let i=0;i<3;i++){e.cds[i]-=dt;e.heads[i]+=dt;if(e.cds[i]<=0){const t=nearT3(e.x,e.y,e.rg);if(!t){e.cds[i]=.3;continue}e.cds[i]=.75;e.heads[i]=0;const hx=e.x+(i-1)*26,hy=e.y-46-(i===1?12:0),an=Math.atan2(t.y-hy,t.x-hx);
   proj.push({x:hx,y:hy,vx:Math.cos(an)*560,vy:Math.sin(an)*560,a:an,r:10,dmg:e.dmg,kb:120,hit:new Set(),life:.9,l0:.9,eff:e.eff,vis:'venomglob',col:'#9be15d',own:1,src:e.src,el:'venom'});tone(220+i*60,.12,'sawtooth',.025,-120)}}},
 dome:(e)=>{const k=Math.min(1,e.t/.55),r=e.R*(1-Math.pow(1-k,3));for(const m of targets())if(!e.hit.has(m)&&D(e.x,e.y,m.x,m.y)<r+m.r){e.hit.add(m);dealDmg(m,e.dmg,Math.atan2(m.y-e.y,m.x-e.x),e.kb,e.eff,e.src)}if(k<1&&Math.random()<.9)debris(e.x+Math.cos(R(0,6.28))*r,e.y+Math.sin(R(0,6.28))*r*.6,1,['#e6b35a','#9a7a40'],.6,5)},
 ball:(e,dt)=>{e.x+=e.vx*dt;e.y+=e.vy*dt;e.tt-=dt;if(e.tt<=0){e.tt=.28;const hit=new Set();for(let i=0;i<2;i++){const m=nearT3(e.x,e.y,e.rg,hit);if(!m)break;hit.add(m);dealDmg(m,e.dmg,Math.atan2(m.y-e.y,m.x-e.x),60,e.eff,e.src);bolts.push({pts:[[e.x,e.y-20],[m.x,m.y]],l:.22,col:'#e6d2ff'})}if(hit.size)SFX.zap()}
  if(Math.random()<.3)addFx({k:'spark',x:e.x+R(-20,20),y:e.y-20+R(-20,20),dur:.2})},
 clone:(e,dt)=>{e.atk=(e.atk||0)-dt;const tx=P.x-Math.cos(P.face+.6)*46,ty=P.y-Math.sin(P.face+.6)*46;e.x+=(tx-e.x)*Math.min(1,dt*6);e.y+=(ty-e.y)*Math.min(1,dt*6);if(e.atk<=0)e.face=P.face;if(Math.random()<.3)part(e.x+R(-10,10),e.y+R(-20,10),0,-30,.6,'rgba(40,20,80,.7)',R(4,7))},
 surf:(e,dt)=>{e.tt-=dt;if(e.tt<=0){e.tt=.07;zones.push({el:'magma',x:P.x,y:P.y,r:44,dur:2.4,t:0,tick:.4,tt:0,dmg:e.dmg*.15,eff:{burn:2},own:1,col:'#ff3d1f',src:e.src})}for(let i=0;i<3;i++)part(P.x+R(-30,30),P.y+R(-10,10),-Math.cos(e.ang)*R(60,200)+R(-60,60),R(-160,-40),.5,pick(['#ff3d1f','#ff7a2a','#ffd23a','#3a1a10']),R(5,10))},
 bbomb:(e,dt)=>{for(const m of targets()){const d=D(e.x,e.y,m.x,m.y);if(d<e.R*1.6&&!big(m)){const an=Math.atan2(e.y-m.y,e.x-m.x);m.kx+=Math.cos(an)*420*dt*6;m.ky+=Math.sin(an)*420*dt*6}}
  if(e.t>=e.dur&&!e.done){e.done=1;circHit(e.x,e.y,e.R,e.dmg,e.kb,e.eff,e.src);addFx({k:'pop',x:e.x,y:e.y,r:e.R,dur:.45});for(let i=0;i<10;i++){const b=R(0,6.28);addFx({k:'pop',x:e.x+Math.cos(b)*R(20,e.R),y:e.y+Math.sin(b)*R(20,e.R)*.7,r:R(10,24),dur:.35})}for(let i=0;i<24;i++)drop(e.x+R(-e.R,e.R)*.6,e.y+R(-e.R,e.R)*.4,pick(['#c8f0ff','#ffffff','#ffc8ec']));shake=Math.max(shake,10);SND3.bpop()}},
 bramble:(e)=>{const x1=e.x-Math.cos(e.ang)*e.len/2,y1=e.y-Math.sin(e.ang)*e.len/2,x2=e.x+Math.cos(e.ang)*e.len/2,y2=e.y+Math.sin(e.ang)*e.len/2;
  for(const m of targets())if(segD(m.x,m.y,x1,y1,x2,y2)<22+m.r&&hitOnce(e,m,.4)){dealDmg(m,e.dmg,Math.atan2(m.y-e.y,m.x-e.x),160,e.eff,e.src);burst(m.x,m.y,'#7ac943',4,.4)}},
 tree:(e,dt)=>{e.tt-=dt;if(e.tt<=0&&e.t<e.dur-.5){e.tt=.85;const L=targets().filter(m=>D(e.x,e.y,m.x,m.y)<e.rg);if(L.length){const m=pick(L),x=m.x,y=m.y;e.roots.push({x,y,t:0});SND3.root();
   after(.28,()=>{circHit(x,y,70,e.dmg,200,e.eff,e.src);debris(x,y,8,['#6b4a26','#4f9a36','#3a2a14'],1,5);shake=Math.max(shake,4)})}}
  for(const r of e.roots)r.t+=dt;e.roots=e.roots.filter(r=>r.t<.8);if(D(P.x,P.y,e.x,e.y)<170&&!P.dead&&P.hp<maxHp()){P.hp=Math.min(maxHp(),P.hp+maxHp()*.025*dt);if(Math.random()<.1)part(P.x+R(-14,14),P.y,0,-50,.6,'#7dff8a',3)}
  if(Math.random()<.2)part(e.x+R(-60,60),e.y-R(60,120),R(-20,20),R(20,50),1.2,pick(['#ff8ac8','#ffd1ea','#9be15d']),3)},
 mine:(e,dt)=>{e.tt-=dt;if(e.tt<=0&&e.n>0){e.n--;e.tt=.7;e.pulses.push(0);circHit(e.x,e.y,e.r,e.dmg,e.kb,e.eff,e.src);addFx({k:'sonic',x:e.x,y:e.y,r:e.r,dur:.45});SND3.mine();shake=Math.max(shake,4)}e.pulses=e.pulses.map(p=>p+dt).filter(p=>p<.5)},
 tomb:(e)=>{if(e.t>=1.35&&!e.done){e.done=1;for(const m of targets())if(D(e.x,e.y,m.x,m.y)<e.r+m.r)dealDmg(m,e.dmg,Math.atan2(m.y-e.y,m.x-e.x),280,e.eff,e.src);debris(e.x,e.y,26,['#e0c070','#c9a36a','#f2d38a','#8a6a3a'],1.6,7);addFx({k:'dust',x:e.x,y:e.y,r:e.r*1.3,dur:.8});shake=Math.max(shake,12);hitStop=Math.max(hitStop,.06);SND3.crush()}},
 cage:(e,dt)=>{e.rot+=dt*1.6;for(let i=0;i<6;i++){const b=e.rot+i*1.0472,px=P.x+Math.cos(b)*e.r,py=P.y+Math.sin(b)*e.r*.75,bx=px+Math.cos(b+.9)*e.len,by=py+Math.sin(b+.9)*e.len;
   for(const m of targets())if(segD(m.x,m.y,px,py,bx,by)<12+m.r&&hitOnce(e,m,.3))dealDmg(m,e.dmg,b,120,null,e.src)}},
 moons:(e,dt)=>{e.rot+=dt*4.4;for(let i=0;i<3;i++){const b=e.rot+i*2.094,mx=P.x+Math.cos(b)*e.r,my=P.y+Math.sin(b)*e.r*.8;for(const m of targets())if(D(mx,my,m.x,m.y)<20+m.r){const key=e['h'+i]=e['h'+i]||new Map();if(T-(key.get(m)||-9)>.5){key.set(m,T);dealDmg(m,e.dmg,Math.atan2(m.y-my,m.x-mx),e.kb,{slow:1},e.src);debris(mx,my,4,['#b8a8ff','#5a4a9a'],.6,4)}}}},
 hands:(e)=>{const k=e.t/e.dur,a1=e.rot0+k*Math.PI*3,a2=e.rot0-k*Math.PI*2;for(const[an,L]of[[a1,e.L],[a2,e.L*.65]])for(const m of targets()){const d=D(P.x,P.y,m.x,m.y);if(d>L+m.r)continue;if(Math.abs(AD(Math.atan2(m.y-P.y,m.x-P.x),an))<(m.r+18)/Math.max(d,20)&&hitOnce(e,m,.35)){dealDmg(m,e.dmg,an+1.57,200,e.eff,e.src);BURST2.chrono(m.x,m.y,30)}}
  if(Math.floor(e.t*5)!==Math.floor((e.t-1/60)*5))tone(1200,.03,'square',.02)},
 const:(e)=>{if(e.t>=1.1&&!e.done){e.done=1;for(const m of e.L)if(!m.dead){dealDmg(m,e.dmg,0,300,e.eff,e.src);addFx({k:'starburst',x:m.x,y:m.y,r:70,dur:.5});for(let i=0;i<8;i++)part(m.x,m.y,R(-200,200),R(-200,200),.5,pick(['#ffffff','#ffe14a','#c8d8ff']),3)}flash=Math.max(flash,.3);shake=Math.max(shake,9);SND3.detonate()}},
 charge:(e)=>{if(Math.random()<.5)part(e.x+R(-20,20),e.y+R(-10,10),0,-60,.6,'rgba(200,230,255,.7)',R(2,5));if(e.t>=e.dur&&!e.done){e.done=1;circHit(e.x,e.y,e.r,e.dmg,e.kb,e.eff,e.src);push3({k:'geyser',x:e.x,y:e.y,r:e.r,dur:.8});burstFx('abyss',e.x,e.y,e.r,1);for(let i=0;i<30;i++)drop(e.x+R(-e.r,e.r)*.5,e.y+R(-e.r,e.r)*.3,pick(['#2a4a8a','#8fb0ff','#ffffff']));shake=Math.max(shake,11);SND3.boom()}},
 wings:()=>{if(Math.random()<.9)part(P.x+R(-30,30),P.y-(P.z||0)+R(-10,10),R(-60,60),R(20,80),.5,pick(['#ffd23a','#ff7a2a','#ff5a1f']),R(4,8))},
 skytrail:()=>{if(P.leap){const k=P.leap.t/P.leap.dur;P.z=Math.sin(k*Math.PI)*170*(k<.5?1:1)}if(Math.random()<.8)part(P.x+R(-10,10),P.y-(P.z||0)+R(0,20),R(-20,20),R(60,160),.4,'rgba(216,255,240,.9)',R(2,4))}};
function upFruits3(dt){upFly(dt);if(P.hide>0)P.hide-=dt;if(crackT>0)crackT-=dt*.9;
 for(const e of ents3){e.t+=dt;if(UP3[e.k])UP3[e.k](e,dt)}ents3=ents3.filter(e=>e.t<e.dur)}
const _upNew3=upNew;upNew=function(dt){_upNew3(dt);upFruits3(dt)};

/* ---------- drawing ---------- */
const GROUND3={pillar:1,firering:1,rain:0,mine:1,bramble:1,tomb:0,charge:1,puddle:1,downdraft:1,icespike:0,dome:1,geyser:0,tree:0};
function flameWing(x,y,s,fl){g.save();g.translate(x,y);g.scale(s,1);for(let i=0;i<5;i++){const b=-.2-i*.28+fl*.25;g.fillStyle=['#fff3b0','#ffd23a','#ffb347','#ff7a2a','#ff5a1f'][i];g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(Math.cos(b)*30,Math.sin(b)*30-10,Math.cos(b)*(48-i*3),Math.sin(b)*(48-i*3));g.quadraticCurveTo(Math.cos(b+.3)*24,Math.sin(b+.3)*24,0,6);g.fill()}g.restore()}
const DR3={
 pillar:(e)=>{const k=e.t/e.dur,a=Math.min(1,(1-k)*3),h=260*Math.min(1,e.t*6),w=e.r*.75*(1-k*.4);g.globalAlpha=a;E(e.x,e.y,e.r,e.r*.5,'rgba(255,90,31,.45)');
  const gr=g.createLinearGradient(0,e.y-h,0,e.y);gr.addColorStop(0,'rgba(255,240,180,0)');gr.addColorStop(.3,'rgba(255,180,70,.85)');gr.addColorStop(1,'rgba(255,90,31,.95)');g.fillStyle=gr;g.beginPath();g.moveTo(e.x-w,e.y);
  for(let i=0;i<=10;i++){const t=i/10;g.lineTo(e.x-w*(1-t*.5)+Math.sin(T*20+i)*6,e.y-h*t)}for(let i=10;i>=0;i--){const t=i/10;g.lineTo(e.x+w*(1-t*.5)+Math.sin(T*18+i*2)*6,e.y-h*t)}g.closePath();g.fill();E(e.x,e.y-h*.15,w*.5,h*.1,'rgba(255,255,220,.6)');g.globalAlpha=1},
 firering:(e)=>{const k=e.t/e.dur;g.globalAlpha=1-k;g.strokeStyle='#ffb347';g.lineWidth=10*(1-k);g.beginPath();g.ellipse(e.x,e.y,e.r*(.4+k*.8),e.r*(.25+k*.5),0,0,6.28);g.stroke();for(let i=0;i<10;i++){const b=i/10*6.28;flameWing(e.x+Math.cos(b)*e.r*(.4+k*.8),e.y+Math.sin(b)*e.r*(.25+k*.5),.4,Math.sin(T*10+i))}g.globalAlpha=1},
 boomer:(e)=>{g.save();g.translate(e.x,e.y-10);g.rotate(e.spin);g.fillStyle='rgba(216,255,240,.9)';g.strokeStyle='#a8f0c8';g.lineWidth=2;g.beginPath();g.moveTo(-22,4);g.quadraticCurveTo(0,-20,22,4);g.quadraticCurveTo(0,-8,-22,4);g.fill();g.stroke();g.rotate(Math.PI);g.beginPath();g.moveTo(-22,4);g.quadraticCurveTo(0,-20,22,4);g.quadraticCurveTo(0,-8,-22,4);g.fill();g.stroke();g.restore()},
 fang:(e)=>{const k=e.t/e.dur,ext=k<.35?k/.35:1-(k-.35)/.65,L=e.len*Math.max(0,ext),hx=P.x+Math.cos(e.ang)*L,hy=P.y-6+Math.sin(e.ang)*L,nx=-Math.sin(e.ang),ny=Math.cos(e.ang);
  g.strokeStyle='#3f7a22';g.lineWidth=16;g.lineCap='round';g.beginPath();g.moveTo(P.x,P.y-6);for(let i=1;i<=12;i++){const t=i/12,w=Math.sin(t*9-T*20)*10*(1-t);g.lineTo(P.x+Math.cos(e.ang)*L*t+nx*w,P.y-6+Math.sin(e.ang)*L*t+ny*w)}g.stroke();g.strokeStyle='#9be15d';g.lineWidth=6;g.stroke();g.lineCap='butt';
  g.save();g.translate(hx,hy);g.rotate(e.ang);const op=ext>.8?.5:.15;g.fillStyle='#3f7a22';g.beginPath();g.moveTo(-10,-14);g.lineTo(30,-14*op-4);g.lineTo(26,0);g.lineTo(-10,0);g.fill();g.beginPath();g.moveTo(-10,14);g.lineTo(30,14*op+4);g.lineTo(26,0);g.lineTo(-10,0);g.fill();
  g.fillStyle='#ffffff';g.beginPath();g.moveTo(20,-6);g.lineTo(24,4);g.lineTo(16,-4);g.fill();g.beginPath();g.moveTo(20,6);g.lineTo(24,-4);g.lineTo(16,4);g.fill();C(4,-9,3,'#ffe14a');C(4,9,3,'#ffe14a');C(4,-9,1.5,'#000');C(4,9,1.5,'#000');g.restore()},
 rain:(e)=>{const a=Math.min(1,e.t*3,(e.dur-e.t)*2);g.globalAlpha=a*.5;E(e.x,e.y-240,e.r*1.1,40,'#2f4a22');E(e.x-40,e.y-255,e.r*.6,28,'#3f5f2a');E(e.x+50,e.y-250,e.r*.55,26,'#36522a');g.globalAlpha=a*.25;E(e.x,e.y,e.r,e.r*.7,'#9be15d');g.globalAlpha=1;
  g.strokeStyle='#b8f070';g.lineWidth=3;for(const d of e.drops){g.beginPath();g.moveTo(d.x,d.y-d.z);g.lineTo(d.x,d.y-d.z+14);g.stroke()}},
 hydra:(e)=>{const a=Math.min(1,e.t*4,(e.dur-e.t)*3);g.globalAlpha=a;shd(e.x,e.y+6,34,10);E(e.x,e.y,30,14,'#2f5a1a');for(let i=0;i<3;i++){const hx=e.x+(i-1)*26,hy=e.y-46-(i===1?12:0)+Math.sin(T*4+i)*4-(e.heads[i]<.15?-6:0);
   g.strokeStyle='#3f7a22';g.lineWidth=12;g.lineCap='round';g.beginPath();g.moveTo(e.x+(i-1)*10,e.y-4);g.quadraticCurveTo(e.x+(i-1)*30,e.y-24,hx,hy);g.stroke();g.strokeStyle='#7ac943';g.lineWidth=4;g.stroke();
   E(hx,hy,13,10,'#3f7a22');E(hx+3,hy+2,9,5,'#9be15d');C(hx-4,hy-4,2.5,'#ffe14a');C(hx+4,hy-4,2.5,'#ffe14a');if(e.heads[i]<.2){g.fillStyle='#2a0a0a';g.beginPath();g.ellipse(hx,hy+5,6,4,0,0,6.28);g.fill()}}g.lineCap='butt';g.globalAlpha=1},
 dome:(e)=>{const k=Math.min(1,e.t/.55),r=e.R*(1-Math.pow(1-k,3)),a=1-e.t/e.dur;g.globalAlpha=a*.35;g.fillStyle='#e6b35a';g.beginPath();g.ellipse(e.x,e.y,r,r*.6,0,Math.PI,0);g.ellipse(e.x,e.y,r,r*.2,0,0,Math.PI);g.fill();
  g.globalAlpha=a;g.strokeStyle='#fff0c8';g.lineWidth=5;g.beginPath();g.ellipse(e.x,e.y,r,r*.6,0,Math.PI,0);g.stroke();g.strokeStyle='#e6b35a';g.lineWidth=8;g.beginPath();g.ellipse(e.x,e.y,r,r*.35,0,0,6.28);g.stroke();g.globalAlpha=1},
 ball:(e)=>{const y=e.y-20,a=Math.min(1,(e.dur-e.t)*3);g.globalAlpha=a;shd(e.x,e.y+8,18,6);const gr=g.createRadialGradient(e.x,y,2,e.x,y,34);gr.addColorStop(0,'#ffffff');gr.addColorStop(.35,'rgba(230,210,255,.9)');gr.addColorStop(1,'rgba(201,155,255,0)');g.fillStyle=gr;g.beginPath();g.arc(e.x,y,34,0,6.28);g.fill();
  g.strokeStyle='#fff';g.lineWidth=2;for(let i=0;i<4;i++){const b=R(0,6.28);g.beginPath();g.moveTo(e.x,y);g.lineTo(e.x+Math.cos(b)*14+R(-4,4),y+Math.sin(b)*14);g.lineTo(e.x+Math.cos(b)*28,y+Math.sin(b)*28);g.stroke()}g.globalAlpha=1},
 clone:(e)=>{const a=Math.min(1,e.t*4,(e.dur-e.t)*3)*.75;g.globalAlpha=a;shd(e.x,e.y+14,13,4);const o=e.atk>0?6:0,x=e.x+Math.cos(e.face)*o,y=e.y+Math.sin(e.face)*o;E(x,y+2,13,15,'#1a0f30');C(x,y-16,11,'#24143f');C(x+Math.cos(e.face)*4-4,y-18,2.4,'#c99bff');C(x+Math.cos(e.face)*4+4,y-18,2.4,'#c99bff');
  for(let i=0;i<3;i++)part(x+R(-12,12),y+R(-24,10),0,-20,.3,'rgba(30,15,60,.6)',4);if(e.atk>0){g.strokeStyle='#8a6bd8';g.lineWidth=4;g.beginPath();g.arc(x,y,40,e.face-.8,e.face+.8);g.stroke()}g.globalAlpha=1},
 surf:(e)=>{const k=e.t/e.dur,nx=-Math.sin(e.ang),ny=Math.cos(e.ang),bx=P.x-Math.cos(e.ang)*14,by=P.y-Math.sin(e.ang)*14+10;g.globalAlpha=1-k*.5;g.fillStyle='#ff3d1f';g.beginPath();g.moveTo(bx+nx*46,by+ny*46);g.quadraticCurveTo(bx+Math.cos(e.ang)*30,by+Math.sin(e.ang)*30-50,bx-nx*46,by-ny*46);g.closePath();g.fill();
  g.fillStyle='#ffb347';g.beginPath();g.moveTo(bx+nx*30,by+ny*30-6);g.quadraticCurveTo(bx+Math.cos(e.ang)*24,by+Math.sin(e.ang)*24-38,bx-nx*30,by-ny*30-6);g.closePath();g.fill();g.fillStyle='#3a1a10';for(let i=0;i<5;i++)C(bx+nx*R(-40,40),by+ny*R(-40,40)-R(0,20),R(3,6),'#3a1a10');g.globalAlpha=1},
 bbomb:(e)=>{if(e.done)return;const k=Math.min(1,e.t/e.dur),r=20+(e.R-20)*k*k*(3-2*k),wob=Math.sin(T*14)*r*.04*k;C(e.x,e.y-r*.3,r+wob,'rgba(170,225,255,.25)');g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=3;g.beginPath();g.ellipse(e.x,e.y-r*.3,r+wob,r-wob,0,0,6.28);g.stroke();
  g.strokeStyle='rgba(255,170,230,.6)';g.beginPath();g.arc(e.x,e.y-r*.3,r*.8,.4,1.9);g.stroke();g.strokeStyle='rgba(160,255,200,.5)';g.beginPath();g.arc(e.x,e.y-r*.3,r*.7,3.6,4.6);g.stroke();C(e.x-r*.4,e.y-r*.7,r*.15,'rgba(255,255,255,.9)');if(k>.8&&Math.floor(T*16)%2)label(e.x,e.y-r*1.4,'!','#fff',22)},
 bramble:(e)=>{const a=Math.min(1,e.t*3,(e.dur-e.t)*2),grow=Math.min(1,e.t*4);g.globalAlpha=a;seed=Math.floor(e.seed);const n=14;
  for(let i=0;i<n;i++){const t=(i/(n-1)-.5)*e.len*grow,x=e.x+Math.cos(e.ang)*t,y=e.y+Math.sin(e.ang)*t;g.strokeStyle='#3f6a22';g.lineWidth=5;g.beginPath();g.moveTo(x,y+6);g.quadraticCurveTo(x+(rnd()-.5)*30,y-20,x+(rnd()-.5)*20,y-34-rnd()*14);g.stroke();
   g.fillStyle='#d8e0c0';for(let j=0;j<3;j++){const yy=y-8-j*10,dd=j%2?1:-1;g.beginPath();g.moveTo(x,yy);g.lineTo(x+dd*9,yy-3);g.lineTo(x,yy-4);g.fill()}if(i%4===1)flower(x,y-36,4,'#ff8ac8')}g.globalAlpha=1},
 tree:(e)=>{const a=Math.min(1,(e.dur-e.t)*2),gr=Math.min(1,e.t*2.2),s=gr;g.globalAlpha=a;shd(e.x,e.y+6,60*s,18*s);for(const r of e.roots){const k=r.t/.8,h=k<.35?k/.35:1-(k-.35)/.65;g.strokeStyle='#5a3a1a';g.lineWidth=14*h;g.lineCap='round';g.beginPath();g.moveTo(r.x-24,r.y+6);g.quadraticCurveTo(r.x-6,r.y-50*h,r.x+4,r.y-70*h);g.stroke();g.lineWidth=9*h;g.beginPath();g.moveTo(r.x+22,r.y+6);g.quadraticCurveTo(r.x+10,r.y-36*h,r.x+2,r.y-60*h);g.stroke();g.lineCap='butt'}
  g.fillStyle='#5a3a1a';g.beginPath();g.moveTo(e.x-18*s,e.y+4);g.lineTo(e.x-10*s,e.y-110*s);g.lineTo(e.x+10*s,e.y-110*s);g.lineTo(e.x+18*s,e.y+4);g.fill();g.strokeStyle='#5a3a1a';g.lineWidth=6*s;for(const d of[-1,1]){g.beginPath();g.moveTo(e.x,e.y-70*s);g.lineTo(e.x+d*40*s,e.y-120*s);g.stroke()}
  const cy=e.y-140*s;for(const[ox,oy,r2,c]of[[-46,10,46,'#2f7a2a'],[46,10,46,'#2f7a2a'],[0,-18,58,'#3f9a36'],[-24,-6,40,'#4fb040'],[26,-8,38,'#4fb040']])C(e.x+ox*s,cy+oy*s+Math.sin(T*2+ox)*2,r2*s,c);
  for(let i=0;i<9;i++)flower(e.x+Math.cos(i*2.3)*50*s,cy+Math.sin(i*1.7)*36*s,5*s,['#ff8ac8','#ffffff','#ffd1ea'][i%3]);g.globalAlpha=.18*a;E(e.x,e.y,170,100,'#7dff8a');g.globalAlpha=1},
 mine:(e)=>{const blink=Math.floor(T*8)%2;C(e.x,e.y,13,'#4a4560');C(e.x,e.y,8,blink?'#e8e0ff':'#8a80b0');g.strokeStyle='#e8e0ff';g.lineWidth=2;for(let i=0;i<3;i++){g.beginPath();g.arc(e.x,e.y,18+i*6+Math.sin(T*6)*2,-.6+i*.1,.6-i*.1);g.stroke();g.beginPath();g.arc(e.x,e.y,18+i*6+Math.sin(T*6)*2,2.54+i*.1,3.74-i*.1);g.stroke()}
  for(const p of e.pulses){g.globalAlpha=1-p/.5;g.strokeStyle='#f0ecff';g.lineWidth=6;g.beginPath();g.ellipse(e.x,e.y,e.r*(p/.5),e.r*(p/.5)*.62,0,0,6.28);g.stroke()}g.globalAlpha=1;label(e.x,e.y-24,'◆'.repeat(e.n),'#e8e0ff',11)},
 tomb:(e)=>{const rise=Math.min(1,e.t/.6),crush=e.t>1.35?Math.min(1,(e.t-1.35)/.2):0,fade=e.t>1.6?1-(e.t-1.6)/.3:1,h=e.r*1.25*rise*(1-crush*.75),w=e.r;g.globalAlpha=Math.max(0,fade);E(e.x,e.y+6,w*1.05,w*.42,'rgba(120,90,50,.45)');
  g.fillStyle='#c9a36a';g.beginPath();g.moveTo(e.x-w,e.y+8);g.lineTo(e.x,e.y-h);g.lineTo(e.x,e.y+w*.3);g.closePath();g.fill();g.fillStyle='#e0c070';g.beginPath();g.moveTo(e.x+w,e.y+8);g.lineTo(e.x,e.y-h);g.lineTo(e.x,e.y+w*.3);g.closePath();g.fill();
  g.strokeStyle='rgba(90,60,30,.5)';g.lineWidth=2;for(let i=1;i<5;i++){const t=i/5;g.beginPath();g.moveTo(e.x-w*(1-t),e.y+8-(h+8)*t+w*.3*t*0);g.lineTo(e.x,e.y+w*.3-(w*.3+h)*t);g.lineTo(e.x+w*(1-t),e.y+8-(h+8)*t);g.stroke()}if(rise>=1&&!e.done){C(e.x,e.y-h*.55,6,'#ffe14a');C(e.x,e.y-h*.55,3,'#3a2a14')}g.globalAlpha=1},
 cage:(e)=>{const a=Math.min(1,e.t*4,(e.dur-e.t)*3);g.globalAlpha=a;g.lineCap='round';for(let i=0;i<6;i++){const b=e.rot+i*1.0472,px=P.x+Math.cos(b)*e.r,py=P.y+Math.sin(b)*e.r*.75-14,bx=px+Math.cos(b+.9)*e.len,by=py+Math.sin(b+.9)*e.len,c=RAINBOW[i];
   g.strokeStyle=c;g.lineWidth=8;g.globalAlpha=a*.5;g.beginPath();g.moveTo(px,py);g.lineTo(bx,by);g.stroke();g.globalAlpha=a;g.strokeStyle='#fff';g.lineWidth=2.5;g.stroke();
   g.save();g.translate(px,py);g.rotate(T*3+i);g.fillStyle='rgba(255,255,255,.85)';g.beginPath();g.moveTo(0,-12);g.lineTo(10,6);g.lineTo(-10,6);g.closePath();g.fill();g.strokeStyle=c;g.lineWidth=2;g.stroke();g.restore()}g.lineCap='butt';g.globalAlpha=1},
 moons:(e)=>{const a=Math.min(1,e.t*4,(e.dur-e.t)*3);g.globalAlpha=a*.4;g.strokeStyle='#b8a8ff';g.lineWidth=1.5;g.beginPath();g.ellipse(P.x,P.y-10,e.r,e.r*.8,0,0,6.28);g.stroke();g.globalAlpha=a;
  for(let i=0;i<3;i++){const b=e.rot+i*2.094,mx=P.x+Math.cos(b)*e.r,my=P.y+Math.sin(b)*e.r*.8-10;for(let j=1;j<5;j++){const bb=b-j*.12;g.globalAlpha=a*(.3-j*.06);C(P.x+Math.cos(bb)*e.r,P.y+Math.sin(bb)*e.r*.8-10,16-j*2,'#b8a8ff')}g.globalAlpha=a;
   C(mx,my,16,'#cfc8e8');C(mx+5,my-4,16,'rgba(90,74,154,.35)');C(mx-5,my-3,4,'#a49cc8');C(mx+3,my+5,3,'#a49cc8');C(mx-2,my+7,2,'#a49cc8')}g.globalAlpha=1},
 hands:(e)=>{const k=e.t/e.dur,a=Math.min(1,e.t*6,(e.dur-e.t)*5),a1=e.rot0+k*Math.PI*3,a2=e.rot0-k*Math.PI*2,y=P.y-6;g.globalAlpha=a*.25;g.strokeStyle='#b8d8ff';g.lineWidth=3;g.beginPath();g.ellipse(P.x,y,e.L,e.L*.75,0,0,6.28);g.stroke();
  for(let i=0;i<12;i++){const b=i/12*6.28;g.beginPath();g.moveTo(P.x+Math.cos(b)*e.L*.9,y+Math.sin(b)*e.L*.75*.9);g.lineTo(P.x+Math.cos(b)*e.L,y+Math.sin(b)*e.L*.75);g.stroke()}g.globalAlpha=a;
  for(const[an,L,w]of[[a1,e.L,10],[a2,e.L*.65,14]]){const ex=P.x+Math.cos(an)*L,ey=y+Math.sin(an)*L*.75;g.globalAlpha=a*.35;g.fillStyle='#7fa8d8';g.beginPath();g.moveTo(P.x,y);g.arc(P.x,y,L,an-.5,an);g.fill();g.globalAlpha=a;
   g.strokeStyle='#2a3a5a';g.lineWidth=w+4;g.lineCap='round';g.beginPath();g.moveTo(P.x,y);g.lineTo(ex,ey);g.stroke();g.strokeStyle='#e8f0ff';g.lineWidth=w;g.stroke();g.lineCap='butt';g.fillStyle='#e8f0ff';g.beginPath();g.moveTo(ex+Math.cos(an)*16,ey+Math.sin(an)*12);g.lineTo(ex+Math.cos(an+2.2)*12,ey+Math.sin(an+2.2)*9);g.lineTo(ex+Math.cos(an-2.2)*12,ey+Math.sin(an-2.2)*9);g.fill()}
  C(P.x,y,9,'#2a3a5a');C(P.x,y,5,'#ffe14a');g.globalAlpha=1},
 const:(e)=>{const k=Math.min(1,e.t/.6),live=e.L.filter(m=>!m.dead);if(e.done){const a=1-(e.t-1.1)/.25;g.globalAlpha=Math.max(0,a)}g.strokeStyle='rgba(200,216,255,.8)';g.lineWidth=2;g.setLineDash([6,6]);g.beginPath();g.moveTo(P.x,P.y-20);
  for(let i=0;i<live.length;i++){const m=live[i],t=cl(k*live.length-i,0,1),pv=i?live[i-1]:{x:P.x,y:P.y+0};const px=pv.x,py=pv.y-(i?16:20);g.lineTo(px+(m.x-px)*t,py+(m.y-16-py)*t)}g.stroke();g.setLineDash([]);
  for(const m of live){const s=8+Math.sin(T*10)*2+(e.t>.9?(e.t-.9)*30:0);star(m.x,m.y-16,s,'#ffffff');star(m.x,m.y-16,s*.5,'#ffe14a')}g.globalAlpha=1},
 charge:(e)=>{const k=e.t/e.dur;E(e.x,e.y,50+k*30,26+k*16,'rgba(10,20,50,.55)');g.strokeStyle='rgba(143,176,255,.6)';g.lineWidth=2;g.beginPath();g.ellipse(e.x,e.y,60+k*60,30+k*30,0,0,6.28);g.stroke();
  const by=e.y-30+k*34,s=1-k*.6;g.globalAlpha=1-k*.7;C(e.x,by,14*s,'#1a2440');g.strokeStyle='#8fb0ff';g.lineWidth=2;g.beginPath();g.arc(e.x,by,14*s,0,6.28);g.stroke();C(e.x,by-14*s,3*s,Math.floor(T*10)%2?'#ff4b3a':'#5a1a1a');g.globalAlpha=1},
 geyser:(e)=>{const k=e.t/e.dur,a=1-k,h=220*Math.min(1,e.t*5);g.globalAlpha=a;E(e.x,e.y,e.r*(.5+k*.6),e.r*(.3+k*.4),'rgba(40,70,140,.5)');const gr=g.createLinearGradient(0,e.y-h,0,e.y);gr.addColorStop(0,'rgba(220,235,255,0)');gr.addColorStop(.4,'rgba(143,176,255,.8)');gr.addColorStop(1,'rgba(42,74,138,.9)');g.fillStyle=gr;
  g.beginPath();g.moveTo(e.x-e.r*.45,e.y);g.quadraticCurveTo(e.x-e.r*.2,e.y-h*.6,e.x+Math.sin(T*9)*10,e.y-h);g.quadraticCurveTo(e.x+e.r*.2,e.y-h*.6,e.x+e.r*.45,e.y);g.closePath();g.fill();g.globalAlpha=1},
 puddle:(e)=>{const k=e.t/e.dur,a=1-k;g.globalAlpha=a;E(e.x,e.y+6,30+k*10,12+k*4,'#120826');if(!e.up){for(let i=0;i<3;i++){const s=(1-k)*14;C(e.x+(i-1)*12,e.y-s*.6,s*.5,'rgba(30,15,60,.8)')}}else{g.strokeStyle='#6b4fa8';g.lineWidth=3;for(let i=0;i<5;i++){const b=i/5*6.28;g.beginPath();g.moveTo(e.x+Math.cos(b)*14,e.y+Math.sin(b)*6);g.lineTo(e.x+Math.cos(b)*(30+k*30),e.y+Math.sin(b)*(12+k*12)-k*20);g.stroke()}}g.globalAlpha=1},
 downdraft:(e)=>{const k=e.t/e.dur;g.globalAlpha=1-k;g.strokeStyle='#d8fff0';for(let i=0;i<3;i++){g.lineWidth=6-i*1.5;g.beginPath();g.ellipse(e.x,e.y,e.r*(k+i*.15),e.r*(k+i*.15)*.55,0,0,6.28);g.stroke()}for(let i=0;i<8;i++){const b=i/8*6.28+k*3;g.beginPath();g.arc(e.x,e.y,e.r*k*.8,b,b+.5);g.stroke()}g.globalAlpha=1},
 icespike:(e)=>{const k=e.t/e.dur,up=Math.min(1,e.t*9),a=k>.75?1-(k-.75)/.25:1,s=e.s*up;g.globalAlpha=a;E(e.x,e.y+3,s*.8,s*.3,'rgba(120,200,255,.35)');g.fillStyle='#bfe9ff';g.beginPath();g.moveTo(e.x-s*.45,e.y+2);g.lineTo(e.x+Math.cos(e.a)*s*.25,e.y-s*1.6);g.lineTo(e.x+s*.45,e.y+2);g.closePath();g.fill();
  g.fillStyle='#ffffff';g.beginPath();g.moveTo(e.x-s*.1,e.y);g.lineTo(e.x+Math.cos(e.a)*s*.25,e.y-s*1.6);g.lineTo(e.x-s*.3,e.y);g.fill();g.fillStyle='#7fd8ff';g.beginPath();g.moveTo(e.x+s*.15,e.y+2);g.lineTo(e.x+Math.cos(e.a)*s*.25,e.y-s*1.6);g.lineTo(e.x+s*.45,e.y+2);g.fill();g.globalAlpha=1},
 airshatter:(e)=>{const k=e.t/e.dur;g.globalAlpha=1-k;g.strokeStyle='#fff6e0';g.lineWidth=3;seed=7;for(let i=0;i<10;i++){const b=e.ang+(rnd()-.5)*2.4,l=30+rnd()*50+k*40;g.beginPath();g.moveTo(e.x,e.y-10);g.lineTo(e.x+Math.cos(b)*l*.5+R(-3,3),e.y-10+Math.sin(b)*l*.5);g.lineTo(e.x+Math.cos(b)*l,e.y-10+Math.sin(b)*l);g.stroke()}
  g.fillStyle='rgba(255,246,224,.7)';for(let i=0;i<8;i++){const b=e.ang+(i/8-.5)*2,d=20+k*90;g.beginPath();g.moveTo(e.x+Math.cos(b)*d,e.y-10+Math.sin(b)*d);g.lineTo(e.x+Math.cos(b+.15)*(d+12),e.y-10+Math.sin(b+.15)*(d+12));g.lineTo(e.x+Math.cos(b-.1)*(d+8),e.y-6+Math.sin(b-.1)*(d+8));g.fill()}g.globalAlpha=1}};
const drawEnts3=gr=>{for(const e of ents3)if(DR3[e.k]&&(GROUND3[e.k]?1:0)===gr&&vis(e.x??P.x,e.y??P.y,400))DR3[e.k](e)};
const _dsw3=drawSeaWorld;drawSeaWorld=function(){_dsw3();drawEnts3(1)};
const _dgp3=drawGp;drawGp=function(){drawEnts3(0);_dgp3()};

/* projectile looks */
const VIS3={
 fist:(p,a)=>{const s=p.r/22,c1=p.el==='magma'?'#ff3d1f':'#ff7a2a',c2=p.el==='magma'?'#3a1a10':'#ffd23a';for(let i=1;i<6;i++)C(p.x-Math.cos(a)*i*9,p.y-Math.sin(a)*i*9,(p.r-i*2)*.9,`rgba(255,${120-i*15},40,${.35-i*.05})`);
  g.save();g.translate(p.x,p.y);g.rotate(a);g.scale(s,s);g.fillStyle=c1;rr(-16,-18,30,36,10);g.fill();g.fillStyle=c2;for(let i=0;i<4;i++){rr(8,-17+i*9,12,8,4);g.fill()}g.fillStyle=c1;rr(-4,-24,16,10,5);g.fill();g.restore();if(Math.random()<.6)part(p.x,p.y,R(-60,60),R(-60,60),.35,pick(['#ffd23a','#ff7a2a',c1]),R(4,8))},
 lance:(p,a)=>{g.save();g.translate(p.x,p.y);g.rotate(a);g.fillStyle='rgba(191,233,255,.35)';g.fillRect(-90,-5,90,10);g.fillStyle='#bfe9ff';g.beginPath();g.moveTo(30,0);g.lineTo(-70,-6);g.lineTo(-80,0);g.lineTo(-70,6);g.closePath();g.fill();g.fillStyle='#ffffff';g.beginPath();g.moveTo(30,0);g.lineTo(-40,-2);g.lineTo(-40,1);g.fill();g.fillStyle='#7fd8ff';g.beginPath();g.moveTo(-60,0);g.lineTo(-74,-12);g.lineTo(-66,0);g.lineTo(-74,12);g.fill();g.restore();if(Math.random()<.5)part(p.x,p.y,R(-30,30),R(-30,30),.4,'#ffffff',2)},
 venomglob:(p,a)=>{C(p.x,p.y,p.r,'#7ac943');C(p.x-3,p.y-3,p.r*.4,'#d8ffb0');if(Math.random()<.5)drop(p.x,p.y,'#9be15d')}};
const _drawProj3=drawProj;drawProj=function(p){if(VIS3[p.vis]){if(vis(p.x,p.y))VIS3[p.vis](p,p.a||Math.atan2(p.vy,p.vx));return}_drawProj3(p)};

/* zone looks */
const ZVIS3={
 blizzard:(z,a)=>{const x=z.x,y=z.y,R0=z.r;g.globalAlpha=a*.3;g.fillStyle='#dff4ff';g.beginPath();g.ellipse(x,y,R0,R0*.62,0,Math.PI,0);g.ellipse(x,y,R0,R0*.25,0,0,Math.PI);g.fill();g.globalAlpha=a*.7;g.strokeStyle='#ffffff';g.lineWidth=2;g.beginPath();g.ellipse(x,y,R0,R0*.62,0,Math.PI,0);g.stroke();
  g.globalAlpha=a;for(let i=0;i<26;i++){const b=i*.9+T*(2+i%3),r=R0*((i*.37+T*.3)%1);const sx=x+Math.cos(b)*r,sy=y+Math.sin(b)*r*.5-((i*13+T*60)%(R0*.5));g.fillStyle='#ffffff';g.fillRect(sx,sy,3,3)}g.globalAlpha=1},
 tornado:(z,a)=>{const x=z.x,y=z.y,R0=z.r;g.globalAlpha=a*.25;E(x,y,R0,R0*.4,'#a8f0c8');g.globalAlpha=a;for(let i=0;i<9;i++){const t=i/8,rr2=R0*(.25+t*.75),yy=y-t*170;g.strokeStyle=`rgba(216,255,240,${.9-t*.4})`;g.lineWidth=4-t*2;g.beginPath();g.ellipse(x+Math.sin(T*4+i)*12*t,yy,rr2,rr2*.28,0,-T*9-i,-T*9-i+4.2);g.stroke()}
  if(Math.random()<.5)debris(x+R(-R0,R0)*.5,y,1,['#6b8a5a','#c9a36a','#d8fff0'],.5,3);g.globalAlpha=1},
 whirl:(z,a)=>{const x=z.x,y=z.y,R0=z.r;g.globalAlpha=a;const gr=g.createRadialGradient(x,y,0,x,y,R0);gr.addColorStop(0,'rgba(5,10,30,.95)');gr.addColorStop(.4,'rgba(30,60,130,.7)');gr.addColorStop(1,'rgba(58,106,184,0)');g.fillStyle=gr;g.beginPath();g.ellipse(x,y,R0,R0*.6,0,0,6.28);g.fill();
  g.strokeStyle='rgba(200,225,255,.75)';g.lineWidth=2.5;for(let i=0;i<4;i++){g.beginPath();for(let j=0;j<40;j++){const t=j/40,b=t*7+T*5+i*1.57,rr2=R0*(1-t)*.95;g.lineTo(x+Math.cos(b)*rr2,y+Math.sin(b)*rr2*.6)}g.stroke()}if(Math.random()<.5)drop(x+R(-R0,R0)*.7,y+R(-R0,R0)*.4,'#c8e0ff');g.globalAlpha=1}};
const _drawZone3=drawZone;drawZone=function(z){if(z.vis&&ZVIS3[z.vis]){if(!vis(z.x,z.y,z.r))return;const a=Math.min(1,z.t*4,(z.dur-z.t)*2);ZVIS3[z.vis](z,a);g.globalAlpha=1;return}_drawZone3(z)};

/* player: wings / cloud while flying, hide while shadow-stepping, flight meter */
function drawFlyBack(x,y){const id=P.fly?P.fly.id:(ents3.some(e=>e.k==='wings')?'flame':null);if(!id)return;const fl=Math.sin(T*(id==='flame'?9:6));
 if(id==='flame'){flameWing(x-6,y-14,-1,fl);flameWing(x+6,y-14,1,fl)}
 else if(id==='celestial'){g.globalAlpha=.75;for(const d of[-1,1]){g.fillStyle='rgba(200,216,255,.45)';g.beginPath();g.moveTo(x+d*4,y-14);g.quadraticCurveTo(x+d*40,y-50-fl*10,x+d*56,y-20-fl*6);g.quadraticCurveTo(x+d*30,y-8,x+d*4,y-6);g.fill();for(let i=0;i<4;i++)star(x+d*(18+i*10),y-22-fl*4-i*3,3,'#ffffff')}g.globalAlpha=1}
 else if(id==='gale'){g.globalAlpha=.8;for(let i=0;i<3;i++){g.strokeStyle='rgba(216,255,240,.85)';g.lineWidth=3;g.beginPath();g.ellipse(x,y+16+i*5,26-i*4,8-i*2,0,-T*8-i,-T*8-i+4);g.stroke()}E(x,y+16,22,7,'rgba(216,255,240,.35)');g.globalAlpha=1}
 else if(id==='storm'){for(const[ox,oy,r]of[[-16,18,14],[0,14,18],[16,18,14],[0,22,16]])C(x+ox,y+oy,r,'#4a4560');for(const[ox,oy,r]of[[-10,12,9],[8,11,10]])C(x+ox,y+oy,r,'#6a6488');if(Math.floor(T*10)%4===0){g.strokeStyle='#e6d2ff';g.lineWidth=2;g.beginPath();g.moveTo(x+R(-12,12),y+30);g.lineTo(x+R(-16,16),y+44);g.lineTo(x+R(-10,10),y+56);g.stroke()}}}
const _drawP3=drawP;drawP=function(){if(P.dead||P.sail){_drawP3();return}if(P.hide>0)return;const o=poseOff(),x=P.x+o[0],y=P.y+o[1]-(P.z||0);
 const back=P.fly&&P.fly.id!=='gale'&&P.fly.id!=='storm';if(back||ents3.some(e=>e.k==='wings'))drawFlyBack(x,y);_drawP3();if(P.fly&&!back)drawFlyBack(x,y);
 if(P.fly){const F=FLY[P.fly.id];if(F.dur){const k=Math.max(0,P.fly.t/F.dur);g.fillStyle='rgba(0,0,0,.55)';rr(x-22,y-58,44,6,3);g.fill();g.fillStyle=k<.25?'#ff6b5b':ITEMS[P.fly.id].col;rr(x-22,y-58,44*k,6,3);g.fill()}}};
/* screen crack for Quake Punch */
const _dts3=drawTimeStop;drawTimeStop=function(){_dts3();if(crackT<=0)return;const cx=W/2+(P.x+Math.cos(P.face)*60-cam.x)*Z*cam.z,cy=H/2+(P.y+Math.sin(P.face)*60-cam.y)*Z*cam.z;
 if(!crackL){crackL=[];for(let i=0;i<9;i++){let b=i/9*6.28+R(-.2,.2),x=0,y=0;const pts=[[0,0]];for(let j=0;j<6;j++){b+=R(-.4,.4);const l=R(30,70);x+=Math.cos(b)*l;y+=Math.sin(b)*l;pts.push([x,y])}crackL.push(pts)}}
 g.globalAlpha=Math.min(1,crackT*1.5);g.lineJoin='round';for(const w of[5,2]){g.strokeStyle=w>3?'rgba(0,0,0,.5)':'rgba(255,255,255,.9)';g.lineWidth=w;for(const pts of crackL){g.beginPath();g.moveTo(cx,cy);for(const[x,y]of pts)g.lineTo(cx+x,cy+y);g.stroke()}}
 g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=1.5;for(let r=40;r<=110;r+=35){g.beginPath();for(let i=0;i<=9;i++){const pts=crackL[i%9],k=Math.min(pts.length-1,Math.round(r/45));g.lineTo(cx+pts[k][0],cy+pts[k][1])}g.stroke()}g.globalAlpha=1};
