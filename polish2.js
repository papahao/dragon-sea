/* Dragon Sea v21 — Cloud Ride aerial moves, flashier jade Jade Talon, F moves while transformed */
/* ---------- jade slash colour ---------- */
ELC.jade='#2fbf8f';
const _drawFx12=drawFx;drawFx=function(o){if(o.k==='slash'&&o.el==='jade'){if(!vis(o.x,o.y,200))return;const p=o.t/o.dur,a=1-p,s=o.a-o.w,e=o.a+o.w,sw=s+(e-s)*Math.min(1,p*3);g.lineCap='round';
  for(const[c,dr,lw]of[['15,90,64',2,16],['47,191,143',0,11],['125,255,200',-5,6],['255,225,120',-9,2.5]]){g.strokeStyle=`rgba(${c},${a})`;g.lineWidth=lw;g.beginPath();g.arc(o.x,o.y,o.r+dr,s,sw);g.stroke()}g.lineCap='butt';if(Math.random()<.5)part(o.x+Math.cos(o.a)*o.r,o.y+Math.sin(o.a)*o.r,R(-30,30),-40,.35,pick(['#7dffc8','#ffd23a']),3);return}_drawFx12(o)};
/* ---------- flashier Jade Talon ---------- */
const _runAct2_12=runAct2;runAct2=function(a,id,dmgBase,src,face,col){const dmg=(a.d||0)*dmgBase;switch(a.k){
 case'jtalon':case'stalon':{const air=a.k==='stalon';if(T-jComboT>1.2)jCombo=0;jComboT=T;jCombo++;const n=(jCombo-1)%3+1,third=n===3,hit=[];
  for(const m of targets()){const d=D(P.x,P.y,m.x,m.y),an=Math.atan2(m.y-P.y,m.x-P.x);if(d<a.rg+m.r&&Math.abs(AD(an,face))<a.w){dealDmg(m,dmg,an,a.kb,{stun:.08},src);hit.push(m)}}
  addFx({k:'slash',x:P.x,y:P.y-(air?(P.z||0)*.4:0),a:face+(n===2?-.4:.4),r:a.rg*.95,w:a.w,el:'jade',dur:.26});push3({k:'jclaw',x:P.x+Math.cos(face)*a.rg*.55,y:P.y+Math.sin(face)*a.rg*.45,ang:face,dur:.4,big:third});
  addFx({k:'shock',x:P.x+Math.cos(face)*40,y:P.y+Math.sin(face)*30,r:third?90:46,dur:.3});text(P.x+Math.cos(face)*30,P.y-52-n*6,n+'!',third?'#ffd23a':'#7dffc8',12+n*4);
  for(let i=0;i<8;i++){const b=face+R(-.8,.8);part(P.x+Math.cos(face)*40,P.y-10+Math.sin(face)*30,Math.cos(b)*R(150,320),Math.sin(b)*R(100,220),.35,pick(['#7dffc8','#2fbf8f','#ffd23a','#ffffff']),R(2,5))}
  if(air)for(const m of hit){bolts.push({pts:[[m.x+R(-20,20),m.y-420],[m.x+R(-15,15),m.y-200],[m.x,m.y]],l:.28,col:'#7dffc8'});dealDmg(m,dmg*.35,0,0,{stun:.15},src)}
  tone(1100+n*220,.06,'square',.035);if(third){const cx=P.x+Math.cos(face)*74,cy=P.y+Math.sin(face)*58;after(.06,()=>{circHit(cx,cy,85,dmg*1.5,340,{stun:.45},src);push3({k:'sbite',x:cx,y:cy,ang:face,dur:.5,big:1});for(let i=0;i<6;i++){const b=i/6*6.28;bolts.push({pts:[[cx,cy-14],[cx+Math.cos(b)*70,cy+Math.sin(b)*50-14]],l:.25,col:i%2?'#7dffc8':'#ffe9a8'})}SND4.thunder();shake=Math.max(shake,9);hitStop=Math.max(hitStop,.07);flash=Math.max(flash,.12)})}
  setPose('lunge',.12);return true}
 case'prain':{const L=targets().filter(m=>D(P.x,P.y,m.x,m.y)<a.rg).sort((p,q)=>D(P.x,P.y,p.x,p.y)-D(P.x,P.y,q.x,q.y));for(let i=0;i<a.n;i++){const m=L.length?L[i%L.length]:null,tx=m?m.x+R(-14,14):P.x+R(-180,180),ty=m?m.y+R(-10,10):P.y+R(-120,120);push3({k:'fpearl',x:tx,y:ty,z:R(300,380),dur:1.6,delay:i*.08,dmg,eff:a.eff,src})}SND4.pearl();tone(1500,.3,'sine',.04,-900);return true}
 case'tserp':{const L=targets().filter(m=>D(P.x,P.y,m.x,m.y)<a.rg).sort((p,q)=>D(P.x,P.y,p.x,p.y)-D(P.x,P.y,q.x,q.y)).slice(0,a.n*2);for(const s of[-1,1]){const mine=L.filter((m,i)=>(i%2===0)===(s<0));push3({k:'sserp',x:P.x,y:P.y-20,L:mine.length?mine:L,i:0,dur:3,dmg,eff:a.eff,src,tr:[[P.x,P.y-20]],ang:face+s*1.3,fin:0,small:1})}SND4.roar();return true}
 case'hdrop':{const c=aimPt(a.max);P.leap={sx:P.x,sy:P.y,tx:c.x,ty:c.y,t:0,dur:.42,a:{r:a.r,kb:a.kb,eff:a.eff},dmg,col:'#7dffc8',src,el:'storm',hdrop:1};P.di=.6;pfx.push({x:c.x,y:c.y,r:a.r,t:0,dur:.42,col:'#7dffc8'});tone(1200,.4,'sine',.05,-1000);
  after(.42,()=>{push3({k:'jdome',x:P.x,y:P.y,r:a.r,dur:1});addFx({k:'shock',x:P.x,y:P.y,r:a.r*1.5,dur:.6});for(let i=0;i<12;i++){const b=i/12*6.28;bolts.push({pts:[[P.x,P.y-20],[P.x+Math.cos(b)*a.r*.6,P.y+Math.sin(b)*a.r*.4-40],[P.x+Math.cos(b)*a.r,P.y+Math.sin(b)*a.r*.7]],l:.45,col:i%2?'#7dffc8':'#ffe9a8'})}decal({k:'crack',x:P.x,y:P.y,r:a.r*.6,dur:7,L:crackPts(a.r*.6)});flash=.45;shake=20;hitStop=.12;SND4.thunder();SND4.boom()});return true}
 case'howlf':{for(let i=0;i<3;i++){const b=face+(i-1)*.7;push3({k:'gwolf',x:P.x+Math.cos(b)*40,y:P.y+Math.sin(b)*30,face:b,dur:6,tt:R(0,.3),dmg,src,tg:null})}push3({k:'howlring',x:P.x,y:P.y,r:220,dur:.9,col:'#bfd8ff'});SND4.howl();setPose('cast',.5);return true}
 case'scoil':{ents3=ents3.filter(e=>e.k!=='scoil');push3({k:'scoil',dur:3,tt:0,r:170,dmg,src,rot:0});SND4.thunder();SND4.roar();return true}
 }return _runAct2_12(a,id,dmgBase,src,face,col)};
Object.assign(UP3,{
 jclaw:()=>{},
 fpearl:(e,dt)=>{if(e.delay>0){e.delay-=dt;e.t-=dt;return}e.z-=1000*dt;if(e.z<=0&&!e.done){e.done=1;e.t=e.dur-.3;for(const m of targets())if(D(e.x,e.y,m.x,m.y)<46+m.r)dealDmg(m,e.dmg,0,160,e.eff,e.src);bolts.push({pts:[[e.x+R(-20,20),e.y-200],[e.x,e.y]],l:.25,col:'#ffe9a8'});addFx({k:'starburst',x:e.x,y:e.y,r:55,dur:.35});if(Math.random()<.5)SND4.pearl()}},
 gwolf:(e,dt)=>{if(!e.tg||e.tg.dead||D(e.x,e.y,e.tg.x,e.tg.y)>500)e.tg=nearT3(e.x,e.y,420);const tx=e.tg?e.tg.x:P.x+Math.cos(e.face)*60,ty=e.tg?e.tg.y:P.y+Math.sin(e.face)*40,an=Math.atan2(ty-e.y,tx-e.x),d=D(e.x,e.y,tx,ty);e.face=an;if(d>(e.tg?e.tg.r+16:30)){e.x+=Math.cos(an)*420*dt;e.y+=Math.sin(an)*420*dt;e.run=1}else e.run=0;
  e.tt-=dt;if(e.tg&&d<e.tg.r+30&&e.tt<=0){e.tt=.6;dealDmg(e.tg,e.dmg,an,120,{slow:1},e.src);addFx({k:'slash',x:e.tg.x,y:e.tg.y,a:an,r:30,w:.8,el:'wild',dur:.2});e.bite=.2;tone(400,.06,'sawtooth',.025,-150)}if(e.bite>0)e.bite-=dt;if(Math.random()<.3)part(e.x+R(-10,10),e.y+R(-6,6),0,-20,.5,'rgba(191,216,255,.5)',4)},
 scoil:(e,dt)=>{e.rot+=dt*7;e.tt-=dt;for(const m of targets())if(!big(m)&&D(P.x,P.y,m.x,m.y)<e.r*1.8){const an=Math.atan2(P.y-m.y,P.x-m.x);m.kx+=Math.cos(an)*300*dt*6;m.ky+=Math.sin(an)*300*dt*6}
  if(e.tt<=0){e.tt=.25;let n=0;for(const m of targets())if(D(P.x,P.y,m.x,m.y)<e.r+m.r){dealDmg(m,e.dmg,0,0,{stun:.2},e.src);if(n++<4)bolts.push({pts:[[P.x+Math.cos(e.rot)*e.r,P.y-20+Math.sin(e.rot)*e.r*.6],[m.x,m.y]],l:.2,col:'#e6d2ff'})}if(n)SFX.zap()}}});
Object.assign(DR3,{
 jclaw:(e)=>{const k=e.t/e.dur,s=e.big?1.5:1;g.save();g.translate(e.x,e.y-14);g.rotate(e.ang+1.57);g.globalAlpha=(1-k)*.45;g.fillStyle='#2fbf8f';g.beginPath();g.ellipse(0,0,26*s,18*s,0,0,6.28);g.fill();for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(i*12*s,-8*s);g.quadraticCurveTo(i*16*s,-26*s,i*10*s,-38*s);g.lineTo(i*8*s,-10*s);g.fill()}
  g.globalAlpha=1-k;g.lineCap='round';for(let i=-1;i<=1;i++){const off=i*11*s,L=(50+10*s)*Math.min(1,k*5);g.strokeStyle='#0f5a40';g.lineWidth=7;g.beginPath();g.moveTo(off-L*.5,-L*.5);g.lineTo(off+L*.5,L*.5);g.stroke();g.strokeStyle='#7dffc8';g.lineWidth=4;g.stroke();g.strokeStyle='#ffe9a8';g.lineWidth=1.5;g.stroke()}g.lineCap='butt';g.restore();g.globalAlpha=1},
 fpearl:(e)=>{if(e.delay>0)return;if(!e.done){g.globalAlpha=.4;E(e.x,e.y,14+20*(1-e.z/380),8+8*(1-e.z/380),'#2fbf8f');g.globalAlpha=1;const y=e.y-e.z;for(let i=1;i<6;i++)C(e.x,y-i*12,9-i,`rgba(255,233,168,${.5-i*.08})`);const gp=g.createRadialGradient(e.x,y,1,e.x,y,15);gp.addColorStop(0,'#ffffff');gp.addColorStop(.5,'#ffe9a8');gp.addColorStop(1,'rgba(255,233,168,0)');g.fillStyle=gp;g.beginPath();g.arc(e.x,y,15,0,6.28);g.fill()}},
 gwolf:(e)=>{const a=Math.min(1,e.t*4,(e.dur-e.t)*3)*.75,fx=Math.cos(e.face)>=0?1:-1,bob=e.run?Math.sin(T*20)*3:0;g.globalAlpha=a;g.save();g.translate(e.x,e.y-12+bob);g.scale(fx,1);const c='#bfd8ff';E(0,0,22,10,c);E(18,-6,10,8,c);g.fillStyle=c;g.beginPath();g.moveTo(12,-12);g.lineTo(16,-22);g.lineTo(20,-12);g.fill();g.beginPath();g.moveTo(26,-6);g.lineTo(36,-2+(e.bite>0?4:0));g.lineTo(26,0);g.fill();
  g.strokeStyle=c;g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(-20,-2);g.quadraticCurveTo(-32,-14,-36,-6+Math.sin(T*10)*3);g.stroke();for(const lx of[-12,-4,8,14]){g.beginPath();g.moveTo(lx,6);g.lineTo(lx+(e.run?Math.sin(T*20+lx)*5:0),16);g.stroke()}g.lineCap='butt';C(20,-8,2,'#ffffff');g.restore();g.globalAlpha=1},
 scoil:(e)=>{const a=Math.min(1,e.t*4,(e.dur-e.t)*3);g.globalAlpha=a*.3;E(P.x,P.y,e.r*1.2,e.r*.7,'#3a7ad8');g.globalAlpha=a;g.lineCap='round';for(let i=0;i<22;i++){const b=e.rot+i*.28,rr2=e.r*(.95-i*.012),x=P.x+Math.cos(b)*rr2,y=P.y-20+Math.sin(b)*rr2*.6,r=13-i*.35;C(x,y,r+1.5,'#7a160e');C(x,y,r,'#d8402a');C(x,y-r*.3,r*.5,'#ffd98a')}
  for(let i=0;i<5;i++){const b=e.rot*1.5+i*1.26;g.strokeStyle='#e6d2ff';g.lineWidth=2.5;g.beginPath();g.moveTo(P.x+Math.cos(b)*e.r*.3,P.y-20+Math.sin(b)*e.r*.2);g.lineTo(P.x+Math.cos(b+.4)*e.r*.7+R(-6,6),P.y-20+Math.sin(b+.4)*e.r*.45);g.lineTo(P.x+Math.cos(b+.2)*e.r,P.y-20+Math.sin(b+.2)*e.r*.6);g.stroke()}g.lineCap='butt';g.globalAlpha=1}});
GROUND3.jclaw=0;GROUND3.fpearl=0;GROUND3.gwolf=0;GROUND3.scoil=0;
/* bigger spirit bite on combo finisher, smaller twin serpents */
{const sb=DR3.sbite;DR3.sbite=e=>{if(!e.big){sb(e);return}g.save();g.translate(e.x,e.y);g.scale(1.35,1.35);g.translate(-e.x,-e.y);sb(e);g.restore()}}
{const ss=DR3.sserp;DR3.sserp=e=>{if(!e.small){ss(e);return}if(e.tr.length<2)return;eastDragon(e.x,e.y,e.ang,.4,EAST_SERP,{n:12,trail:e.tr.slice(0,-1),gy:e.y+40})}}
/* sky serpent bites in jade instead of white */
{const us=UP3.sserp;UP3.sserp=(e,dt)=>{const n=fx.length;us(e,dt);for(let i=n;i<fx.length;i++)if(fx[i].k==='slash'&&fx[i].el==='storm')fx[i].el='jade'}}

/* ---------- Cloud Ride aerial versions ---------- */
const AIR_SK=[
 {n:'Pearl Rain',cd:6,m:0,desc:'AERIAL: 8 pearls fall from the sky onto the enemies below and burst into lightning.',a:[{k:'prain',n:8,rg:440,d:1.55,eff:{stun:.25},hits:8}]},
 {n:'Twin Serpents',cd:9,m:10,desc:'AERIAL: two jade spirit-dragons spiral out in opposite directions and bite through enemies.',a:[{k:'tserp',rg:520,n:4,d:1.7,eff:{weak:2,stun:.3},hits:8}]},
 null,
 {n:'Heaven Drop',cd:9,m:40,desc:'AERIAL: plunge straight down from the sky into a huge jade lightning dome.',a:[{k:'hdrop',max:380,r:240,d:5.6,kb:750,eff:{stun:.9}}]}];
const AIR_M1={k:'stalon',rg:90,w:1.2,d:1.45,kb:150};
let airOn=null;
function upAir(){if(P.form)return;const it=ITEMS.dragon,want=!!(P.fly&&P.fly.id==='dragon'&&!P.form&&dAwk());
 if(want&&!airOn){airOn={sk:it.sk,m1:it.m1,m1d:it.m1d};it.sk=it.sk.map((s,i)=>AIR_SK[i]||s);it.m1=AIR_M1;it.m1d='Sky Talon: swooping jade claw strikes; each hit calls lightning down on the enemy.'}
 if(airOn&&want){it.m1=AIR_M1;it.m1d='Sky Talon: swooping jade claw strikes; each hit calls lightning down on the enemy.'}
 else if(!want&&airOn){airOn=null;dModeApplied=null;applyDragonMode()}}
const _startForm12=startForm;startForm=function(id,dur){if(id==='dragon'&&airOn){airOn=null;dModeApplied=null;applyDragonMode()}_startForm12(id,dur)};
const _toggleFly12=toggleFly;

/* ---------- F moves while transformed ---------- */
const FMOVE={wolf:{n:'Moon Howl',cd:12,form:1,key:'formFwolf',a:{k:'howlf',d:1.1}},dragon:{n:'Storm Coil',cd:10,form:1,key:'formFdragon',a:{k:'scoil',d:.75}}};
function hudF(id){if(!P.form||P.form.id!==id)return null;if(id==='wolf')return FMOVE.wolf;if(id==='dragon'&&P.form.awk)return FMOVE.dragon;return null}
toggleFly=function(){const f=P.form&&hudF(P.form.id);if(f){if(P.dead||cine||isOpen())return;const id=P.form.id,cd=(P.cd[f.key]||0)-T;if(cd>0){text(P.x,P.y-60,`${f.n} ${cd.toFixed(1)}s`,'#ccc',13);return}
  P.cd[f.key]=T+f.cd*cdMul();runAct2(f.a,id,ITEMS[id].b*dmgMul(id),{id,sk:1},P.face,ITEMS[id].col);doCallout(f.n.toUpperCase(),ITEMS[id].col);return}
 _toggleFly12()};
const _upNew12=upNew;upNew=function(dt){_upNew12(dt);upAir();if(P.leap&&P.leap.hdrop){const k=P.leap.t/P.leap.dur;P.z=44+160*(1-k)*(1-k)-44*k*k;for(let i=0;i<3;i++)part(P.x+R(-14,14),P.y-P.z+R(0,20),R(-20,20),-R(100,200),.35,pick(['#7dffc8','#ffe9a8']),R(3,6))}};
