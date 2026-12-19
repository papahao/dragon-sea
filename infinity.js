/* Dragon Sea — v64: ♾️ Infinity Fruit (Godly, the strongest), the Beast Hunter questline, opening-cutscene scene, Phoenix fruit art */
RAR.godly={n:'Godly',c:'#ffe066'};
ELMAP.infinity='infinity';ELC.infinity='#ffe9a8';
const INF_C=['#ffffff','#ffe9a8','#ffd23a','#c9a2ff','#8a5aff','#ff4ad0'];
Object.assign(ITEMS,{infinity:{type:'fruit',name:'Infinity Fruit',rar:'godly',col:'#e8d4ff',el:'infinity',b:34,cd:.32,
 desc:'⚜️ GODLY · The strongest fruit of all. Title: Beast Hunter. Bends space into endless loops — no transformation needed. +40% damage to beasts, +15% to everything else.',
 m1:{k:'iedge',rg:84,w:1.3,d:1.15,kb:140},m1d:'Endless Edge: infinity-shaped slashes. Every 3rd hit leaves an echo slash.',
 sk:[{n:'Event Horizon',cd:6,m:0,desc:'Throw a black hole that drags enemies in, then explodes in starlight.',a:[{k:'ihole',r:230,d:3.4}]},
  {n:'Infinite Barrage',cd:7,m:10,desc:'Rings of star-shards spin around you, then fire out in an infinity pattern.',a:[{k:'ibarr',n:16,d:.85}]},
  {n:'Mirror Infinity',cd:12,m:25,desc:'Four mirror copies of you appear and strike at once. You can\u2019t be hit while they attack.',a:[{k:'imirror',r:260,d:4.2}]},
  {n:'Infinity Collapse',cd:40,m:40,cine:0,desc:'ULTIMATE · Cutscene: time stops, the universe folds into an infinity sign, and everything around you shatters.',a:[{k:'iult',r:600,d:18}]}]}});
ITEMS.infinity.moves=4;
FP.infinity=[['Beast Hunter','+40% damage to dragons, foxes, phoenixes and other beasts · +15% to everything else'],['No Awakening','The Infinity Fruit has no transformation — it is already complete']];
FLY.infinity={n:'Starwalk',m:20,dur:12,cd:7,spd:2,desc:'Walk on starlight for 12 seconds.'};
SFX2.infinity=b=>{tone(880,.35*b,'sine',.04*b,-300);tone(1320,.3*b,'triangle',.025*b,-500,.05);noise(.25*b,.05*b,'highpass',2000,600)};
BURST2.infinity=(x,y,r,big)=>{addFx({k:'iring',x,y,r:r*1.3,dur:.6});addFx({k:'irays',x,y,r:r*1.5,n:big?20:12,rot:R(0,6),dur:.5});for(let i=0;i<(big?36:16);i++){const a=R(0,6.28),s=R(100,360);part(x,y,Math.cos(a)*s,Math.sin(a)*s*.7,R(.5,1),pick(INF_C),R(3,7))}};
const isBeast=m=>!!m&&(m.isDragon||m.phx||m.bk||/dragon|drake|wyrm|fox|kitsune|phoenix|beast|serpent|kraken|leviathan|hydra|wolf|hound/i.test((m.n||'')+' '+(m.t||'')));
{const _dd=dealDmg;dealDmg=function(m,dmg,a,kb,eff,src){if(m&&!m.pvp&&src&&src.id==='infinity')arguments[1]=dmg*(isBeast(m)?1.4:1.15);return _dd.apply(this,arguments)}}
/* ---------- art ---------- */
function infSign(x,y,s,rot,col,lw){g.save();g.translate(x,y);g.rotate(rot||0);g.strokeStyle=col;g.lineWidth=lw;g.lineCap='round';g.beginPath();for(let i=0;i<=64;i++){const t=i/64*6.283,d=1+Math.sin(t)**2;g.lineTo(s*Math.cos(t)/d,s*Math.sin(t)*Math.cos(t)/d)}g.stroke();g.restore()}
FX2.iring=(o,p,a)=>{for(let k=0;k<3;k++){g.strokeStyle=INF_C[k+1];g.globalAlpha=a*(1-k*.25);g.lineWidth=(10-k*3)*a+1;g.beginPath();g.ellipse(o.x,o.y,o.r*p*(1-k*.12),o.r*p*.7*(1-k*.12),0,0,6.28);g.stroke()}g.globalAlpha=1};
FX2.irays=(o,p,a)=>{const n=o.n||14;for(let k=0;k<n;k++){const b=k/n*6.283+o.rot+p*.6,r0=o.r*.1,r1=o.r*(.3+p);g.strokeStyle=k%2?'#ffffff':'#c9a2ff';g.globalAlpha=a*.85;g.lineWidth=(k%2?2:5)*a+1;g.beginPath();g.moveTo(o.x+Math.cos(b)*r0,o.y+Math.sin(b)*r0*.7);g.lineTo(o.x+Math.cos(b)*r1,o.y+Math.sin(b)*r1*.7);g.stroke()}g.globalAlpha=1};
FX2.iedgefx=(o,p,a)=>{g.globalAlpha=a;infSign(o.x+Math.cos(o.a)*o.r*.55,o.y+Math.sin(o.a)*o.r*.55,o.r*.55*(.7+p*.5),o.a+p*1.2,'#ffffff',6*a+1);infSign(o.x+Math.cos(o.a)*o.r*.55,o.y+Math.sin(o.a)*o.r*.55,o.r*.62*(.7+p*.5),o.a+p*1.2,'rgba(201,162,255,.8)',3);g.globalAlpha=1};
FX2.isign=(o,p,a)=>{g.globalAlpha=a;const gl=g.createRadialGradient(o.x,o.y,2,o.x,o.y,o.r*1.2);gl.addColorStop(0,'rgba(255,240,200,.5)');gl.addColorStop(1,'rgba(138,90,255,0)');g.fillStyle=gl;g.fillRect(o.x-o.r*1.3,o.y-o.r*1.3,o.r*2.6,o.r*2.6);infSign(o.x,o.y,o.r*(.6+p*.5),o.rot+p*2,'#ffffff',10*a+2);infSign(o.x,o.y,o.r*(.7+p*.5),o.rot+p*2,'#c9a2ff',4);g.globalAlpha=1};
FX2.ihole=(o,p,a)=>{const r=o.r*(o.grow?Math.min(1,p*3):1);const gr=g.createRadialGradient(o.x,o.y,1,o.x,o.y,r*1.6);gr.addColorStop(0,'#000');gr.addColorStop(.35,'#0a0016');gr.addColorStop(.55,'rgba(138,90,255,.7)');gr.addColorStop(.75,'rgba(255,233,168,.5)');gr.addColorStop(1,'rgba(255,233,168,0)');g.fillStyle=gr;g.globalAlpha=Math.min(1,a*1.6);g.fillRect(o.x-r*1.7,o.y-r*1.7,r*3.4,r*3.4);
 for(let k=0;k<3;k++){g.strokeStyle=INF_C[k+2];g.lineWidth=2;g.beginPath();g.ellipse(o.x,o.y,r*(1.1+k*.25),r*(.35+k*.08),o.t*2+k,0,6.28);g.stroke()}g.globalAlpha=1};
FX2.imirror=(o,p,a)=>{const b=o.b;g.globalAlpha=a*.6;const gl=g.createRadialGradient(o.x,o.y-14,2,o.x,o.y-14,60);gl.addColorStop(0,'rgba(255,255,255,.9)');gl.addColorStop(1,'rgba(138,90,255,0)');g.fillStyle=gl;g.fillRect(o.x-60,o.y-74,120,120);g.globalAlpha=a*.85;g.fillStyle='#c9a2ff';g.beginPath();g.ellipse(o.x,o.y-10,20,26,0,0,6.28);g.fill();g.fillStyle='#ffffff';g.beginPath();g.ellipse(o.x,o.y-38,11,11,0,0,6.28);g.fill();infSign(o.x,o.y-10,16,T*3,'#ffe9a8',3);g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.arc(o.x,o.y,40+p*40,b-.9,b+.9);g.stroke();g.globalAlpha=1};
VIS3.ishard=(p,a)=>{g.save();g.translate(p.x,p.y);g.rotate(a+T*8);g.fillStyle='#ffffff';g.beginPath();g.moveTo(10,0);g.lineTo(0,4);g.lineTo(-10,0);g.lineTo(0,-4);g.fill();g.fillStyle='rgba(201,162,255,.8)';g.beginPath();g.moveTo(6,0);g.lineTo(0,9);g.lineTo(-6,0);g.lineTo(0,-9);g.fill();g.restore();if(Math.random()<.5)part(p.x,p.y,R(-20,20),R(-20,20),.3,pick(INF_C),3)};
VIS3.ihole=(p,a)=>{FX2.ihole({x:p.x,y:p.y,r:22,t:T},.5,1)};
{const _fm=fruitModel;fruitModel=function(x,y,r,id,t,X){if(id!=='infinity'&&id!=='phoenix')return _fm(x,y,r,id,t,X);X=X||g;
 if(id==='phoenix'){const gr=X.createRadialGradient(x-r*.4,y-r*.4,r*.1,x,y,r*1.15);gr.addColorStop(0,'#fff6c8');gr.addColorStop(.5,'#ffb02e');gr.addColorStop(1,'#c8381a');X.fillStyle=gr;X.beginPath();X.arc(x,y,r,0,6.28);X.fill();
  for(let i=0;i<5;i++){const a=-Math.PI/2+(i-2)*.32;X.fillStyle=i%2?'#ffd23a':'#ff7a2a';X.beginPath();X.moveTo(x+Math.cos(a)*r*.6,y+Math.sin(a)*r*.6);X.quadraticCurveTo(x+Math.cos(a)*r*1.4,y+Math.sin(a)*r*1.4-r*.2+Math.sin(t*6+i)*r*.08,x+Math.cos(a+.15)*r*.8,y+Math.sin(a+.15)*r*.8);X.fill()}X.fillStyle='rgba(255,255,255,.7)';X.beginPath();X.ellipse(x-r*.35,y-r*.3,r*.22,r*.14,-.6,0,6.28);X.fill();return}
 const gr=X.createRadialGradient(x-r*.35,y-r*.35,r*.05,x,y,r*1.2);gr.addColorStop(0,'#ffffff');gr.addColorStop(.4,'#e8d4ff');gr.addColorStop(.75,'#8a5aff');gr.addColorStop(1,'#1a0a3a');X.fillStyle=gr;X.beginPath();X.arc(x,y,r,0,6.28);X.fill();
 X.save();X.translate(x,y);X.rotate(Math.sin(t)*.2);X.strokeStyle='#ffe9a8';X.lineWidth=Math.max(1.5,r*.16);X.lineCap='round';X.beginPath();for(let i=0;i<=40;i++){const a=i/40*6.283,d=1+Math.sin(a)**2;X.lineTo(r*.62*Math.cos(a)/d,r*.62*Math.sin(a)*Math.cos(a)/d)}X.stroke();X.restore();
 for(let i=0;i<4;i++){const a=t*1.6+i*1.57;X.fillStyle=i%2?'#ffe9a8':'#ffffff';X.beginPath();X.arc(x+Math.cos(a)*r*1.35,y+Math.sin(a)*r*.55,Math.max(1,r*.1),0,6.28);X.fill()}}}
/* ---------- moves ---------- */
let ICNT=0;
function iSpark(x,y,n,sp){for(let i=0;i<n;i++){const b=R(0,6.28),s=R(sp*.3,sp);part(x,y,Math.cos(b)*s,Math.sin(b)*s*.7,R(.4,.9),pick(INF_C),R(3,7))}}
let IGLOW=0;
{const _r2=runAct2;runAct2=function(a,id,dmgBase,src,face){if(_r2.apply(this,arguments))return true;const dmg=(a.d||0)*dmgBase;
 switch(a.k){
 case'iedge':{runAct({...a,k:'melee',eff:{}},id,dmgBase,src);addFx({k:'iedgefx',x:P.x,y:P.y,a:face,r:a.rg,dur:.32});iSpark(P.x+Math.cos(face)*a.rg*.6,P.y+Math.sin(face)*a.rg*.6,8,200);SFX2.infinity(.6);
  if(++ICNT%3===0)after(.16,()=>{arcHit(P.x,P.y,face,a.rg*1.3,a.w*1.2,dmg*.8,160,{},src);addFx({k:'isign',x:P.x+Math.cos(face)*a.rg*.7,y:P.y+Math.sin(face)*a.rg*.7,r:60,rot:face,dur:.45});addFx({k:'irays',x:P.x+Math.cos(face)*a.rg*.7,y:P.y+Math.sin(face)*a.rg*.7,r:120,n:10,rot:face,dur:.35});SFX2.infinity(1)});return true}
 case'ihole':{const c=aimPt(420),h={x:c.x,y:c.y,t:0,dur:1.3,r:a.r,dmg,src};addFx({k:'ihole',x:c.x,y:c.y,r:50,t:0,grow:1,dur:1.3});IHOLES.push(h);setPose('cast',.3);SFX2.infinity(1.4);tone(70,1.3,'sawtooth',.05,-20);doCallout('EVENT HORIZON','#c9a2ff');IGLOW=Math.max(IGLOW,.25);return true}
 case'ibarr':{const N=a.n,cx=P.x,cy=P.y;for(let i=0;i<N;i++){const b=i/N*6.283;ISHARDS.push({b,r:40,t:0,fire:.55+(i%2)*.12,n:i,dmg,src,cx,cy,face})}addFx({k:'isign',x:P.x,y:P.y,r:90,rot:face,dur:.7});SFX2.infinity(1.2);doCallout('INFINITE BARRAGE','#ffe9a8');return true}
 case'imirror':{P.di=Math.max(P.di||0,.9);P.inv=Math.max(P.inv||0,.9);const pts=[];for(let i=0;i<4;i++){const b=i/4*6.283+face+.78;pts.push({x:P.x+Math.cos(b)*150,y:P.y+Math.sin(b)*110,b:b+Math.PI})}
  for(const q of pts){addFx({k:'imirror',x:q.x,y:q.y,b:q.b,dur:.7});iSpark(q.x,q.y,10,160)}
  after(.25,()=>{for(const q of pts){const tx=P.x,ty=P.y;circHit((q.x+tx)/2,(q.y+ty)/2,a.r*.55,dmg*.3,260,{stun:.4},src);addFx({k:'slash',x:q.x,y:q.y,a:Math.atan2(ty-q.y,tx-q.x),r:170,w:.9,el:'infinity',dur:.3})}circHit(P.x,P.y,a.r,dmg*.4,400,{stun:.6},src);addFx({k:'isign',x:P.x,y:P.y,r:160,rot:0,dur:.8});addFx({k:'iring',x:P.x,y:P.y,r:a.r*1.2,dur:.6});addFx({k:'irays',x:P.x,y:P.y,r:a.r*1.3,n:18,rot:0,dur:.6});shake=Math.max(shake,11);flash=Math.max(flash,.3);IGLOW=Math.max(IGLOW,.45);SND3.boom();SFX2.infinity(1.8)});
  doCallout('MIRROR INFINITY','#ffffff');return true}
 case'iult':{if(!startKitCine('iult',4.4,{dmg,src,r:a.r}))return false;return true}}
 return false}}
const IHOLES=[],ISHARDS=[];
function infTick(dt){for(let i=IHOLES.length-1;i>=0;i--){const h=IHOLES[i];h.t+=dt;for(const m of targets()){if(m.dead||m.boss||m.isDragon||m.pvp)continue;const d=D(m.x,m.y,h.x,h.y);if(d<h.r*1.4&&d>10){m.x+=(h.x-m.x)/d*260*dt;m.y+=(h.y-m.y)/d*260*dt}}if(Math.random()<dt*40){const b=R(0,6.28),r=R(80,200);part(h.x+Math.cos(b)*r,h.y+Math.sin(b)*r*.6,-Math.cos(b)*r*2,-Math.sin(b)*r*1.2,.45,pick(INF_C),R(2,5))}
  if(h.t>=h.dur){IHOLES.splice(i,1);circHit(h.x,h.y,h.r,h.dmg,420,{stun:.5},h.src);BURST2.infinity(h.x,h.y,h.r,1);addFx({k:'isign',x:h.x,y:h.y,r:h.r*.8,rot:R(0,6),dur:.7});addFx({k:'shock',x:h.x,y:h.y,r:h.r*1.3,dur:.5});shake=Math.max(shake,12);flash=Math.max(flash,.25);IGLOW=Math.max(IGLOW,.4);SND3.boom()}}
 for(let i=ISHARDS.length-1;i>=0;i--){const s=ISHARDS[i];s.t+=dt;if(s.t<s.fire){s.b+=dt*7;s.r=40+s.t*90}else{const t=s.n/16*6.283,d=1+Math.sin(t)**2;let a=Math.atan2(Math.sin(t)*Math.cos(t)/d,Math.cos(t)/d)+s.face;let x=P.x+Math.cos(s.b)*s.r,y=P.y+Math.sin(s.b)*s.r*.7;{let bm=null,bd=640;for(const m of targets()){if(m.dead)continue;const dd=D(m.x,m.y,x,y);if(dd<bd){bd=dd;bm=m}}if(bm&&s.n%3!==2)a=Math.atan2(bm.y-y,bm.x-x)+R(-.12,.12)}
  proj.push({x,y,vx:Math.cos(a)*820,vy:Math.sin(a)*820,a,r:10,dmg:s.dmg,kb:120,hit:new Set(),life:.7,l0:.7,eff:{},vis:'ishard',col:'#ffe9a8',own:1,src:s.src,el:'infinity'});ISHARDS.splice(i,1);if(s.n%4===0)SFX2.infinity(.5)}}}
{const _dP=drawP;drawP=function(){_dP.apply(this,arguments);try{for(const s of ISHARDS){if(s.t>=s.fire)continue;const x=P.x+Math.cos(s.b)*s.r,y=P.y+Math.sin(s.b)*s.r*.7;VIS3.ishard({x,y},s.b)}
 if(save.eq.fruit==='infinity'&&!P.dead&&!P.sail&&Math.random()<.3)part(P.x+R(-14,14),P.y+R(-18,6),R(-15,15),-R(20,60),.6,pick(INF_C),R(2,4))}catch(e){}}}
{const _dw=drawWeather;drawWeather=function(dt){_dw.apply(this,arguments);try{if(IGLOW>0){const gr=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.25,W/2,H/2,Math.max(W,H)*.72);gr.addColorStop(0,'rgba(138,90,255,0)');gr.addColorStop(1,`rgba(138,90,255,${Math.min(.5,IGLOW)})`);g.fillStyle=gr;g.fillRect(0,0,W,H);IGLOW=Math.max(0,IGLOW-dt*1.3)}}catch(e){}}}
/* ultimate cutscene */
function drawIult(){const c=cine,t=c.t,cx=W/2,cy=H/2,S=Math.min(W,H)/600,p1=Math.min(1,t/1.2),p2=Math.max(0,Math.min(1,(t-1.2)/1.6)),p3=Math.max(0,(t-2.9)/1.5);
 g.fillStyle=`rgba(5,0,18,${.6+.35*p1})`;g.fillRect(0,0,W,H);for(let i=0;i<120;i++){const a=i*2.399+t*(.2+p2*2),r=(i*7%Math.max(W,H))*(1-p2*.6);C(cx+Math.cos(a)*r,cy+Math.sin(a)*r*.6,1+(i%3),`rgba(255,255,255,${.3+.4*Math.sin(T*3+i)})`)}
 const s=(80+260*p2)*S;g.save();g.globalAlpha=1-p3;const gl=g.createRadialGradient(cx,cy,4,cx,cy,s*1.4);gl.addColorStop(0,'rgba(255,240,200,.7)');gl.addColorStop(1,'rgba(138,90,255,0)');g.fillStyle=gl;g.fillRect(cx-s*1.5,cy-s*1.5,s*3,s*3);infSign(cx,cy,s,t*.6,'#ffffff',14*S);infSign(cx,cy,s*1.08,t*.6,'#c9a2ff',6*S);infSign(cx,cy,s*1.16,t*.6,'rgba(255,233,168,.6)',3*S);g.restore();
 if(t<1.3)kcap('TIME STOPS','',.2,1.3,'#ffffff');else if(t<2.9)kcap('INFINITY COLLAPSE','',1.3,2.9,'#ffe9a8');
 if(p3>0){for(let k=0;k<6;k++){const b=k/6*6.283+.3;g.strokeStyle=`rgba(255,255,255,${1-p3})`;g.lineWidth=4*S;g.beginPath();g.moveTo(cx,cy);let x=cx,y=cy;for(let q=0;q<6;q++){x+=Math.cos(b+R(-.3,.3))*W*.1;y+=Math.sin(b+R(-.3,.3))*H*.1;g.lineTo(x,y)}g.stroke()}g.fillStyle=`rgba(255,255,255,${Math.max(0,.95-p3)})`;g.fillRect(0,0,W,H)}
 const bh=H*.1*Math.min(1,t*3,(c.dur-t)*3);g.fillStyle='#000';g.fillRect(0,0,W,bh);g.fillRect(0,H-bh,W,bh)}
{const _uk=upKitCine;upKitCine=function(dt){if(cine.kind==='iult'){const c=cine;cam.zk=1;c.m.x=P.x;c.m.y=P.y;if(c.t>.1&&kOnce('i0')){tone(1200,1.2,'sine',.05,-1100);noise(1.2,.06,'lowpass',400,100)}if(c.t>1.3&&kOnce('i1')){SFX2.infinity(2);tone(55,1.6,'sawtooth',.07,30)}if(c.t>2.9&&kOnce('i2')){SND3.boom();SND4.roar();flash=1}
  if(c.t+dt>=c.dur&&kOnce('ihit')){const x=P.x,y=P.y;for(const m of targets())if(!m.dead&&!m.pvp&&D(m.x,m.y,x,y)<c.r+m.r)dealDmg(m,c.dmg,Math.atan2(m.y-y,m.x-x),900,{stun:1.2},c.src);setTimeout(()=>{BURST2.infinity(x,y,c.r*.6,1);addFx({k:'isign',x,y,r:c.r*.6,rot:0,dur:1.1});addFx({k:'shock',x,y,r:c.r,dur:.8});shake=24;hitStop=.07;IGLOW=.6},30)}}_uk(dt)}}
{const _dk=drawKitCine;drawKitCine=function(){if(cine.kind==='iult')return drawIult();_dk()}}

/* ================= THE BEAST HUNTER QUESTLINE ================= */
const BH_LV=65;
const BHI=(()=>{const I={id:IS.length,name:"Hunter's Rest",min:BH_LV,lv:'Lv 65+ · ???',secret:0,world:0,c:[-12600,-16600],sea:'#1a1030',sand:'#cfc2e8',grass:'#5a4a7a',grass2:'#4a3a6a',deco:'none',npc:[],spawn:[],chest:[],dig:[],land:[],sh:[[0,0,600,430],[-320,-220,220,160]]};
 I.S=I.sh.map(s=>[I.c[0]+s[0],I.c[1]+s[1],s[2],s[3]]);I.bb=[I.c[0]-600,I.c[1]-430,I.c[0]+600,I.c[1]+430];IS.push(I);return I})();
Object.assign(NPC,{kael:{n:'Hunter Kael',col:'#5a2a6a',line:'Dragons. Foxes. Firebirds. I have hunted them all. Prove you can too.'}});
addNpc('kael',BHI,-250,150);
const BHC={x:BHI.c[0]+80,y:BHI.c[1]-30};
const bh=()=>{save.bh=save.bh||{st:0,nk:0,rd:0};const b=save.bh;if(b.acc===undefined&&(b.st>0||b.nk>0||b.rd>0))b.acc=1;return b};
const BH_STEPS=[
 {n:'Hunt the three great beasts',d:'Defeat Ignivar, the Cataclysm Dragon and the Eternal Phoenix.',ok:()=>!!save.won&&(save.catWins||0)>=1&&((save.phxWins||0)>=1||!!save.pawk)},
 {n:'Night hunter',d:'Defeat 300 enemies at night.',ok:()=>bh().nk>=300,prog:()=>Math.min(300,bh().nk)+' / 300'},
 {n:'Raid veteran',d:'Clear 3 raids at tier 3 or higher.',ok:()=>bh().rd>=3,prog:()=>Math.min(3,bh().rd)+' / 3'},
 {n:'The Beast King',d:'Defeat the Beast King on Hunter\u2019s Rest. No potions allowed!',ok:()=>bh().st>=4}];
function bhAdvance(){const b=bh();while(b.st<3&&BH_STEPS[b.st].ok()){b.st++;notify('🗡️','Beast Hunter: step '+b.st+' done!','#ffe9a8');store()}}
{const _k=kill;kill=function(m){const was=m&&m.dead;_k.apply(this,arguments);if(!m||was||!m.dead||m.pvp)return;const b=bh();if(b.acc&&b.st>=1&&b.st<4&&save.lv>=BH_LV&&typeof isNight==='function'&&isNight())b.nk++;if(m.bk)bkWin(m)}}
if(typeof raidWin==='function'){const _rw=raidWin;raidWin=function(){const t=(typeof RAID!=='undefined'&&RAID&&RAID.tier)||1;_rw.apply(this,arguments);const b=bh();if(b.acc&&save.lv>=BH_LV&&b.st>=2&&t>=3){b.rd++;store()}}}
function showKael(){bhAdvance();const b=bh(),lv=save.lv;
 open(`<h2>🗡️ Hunter Kael</h2><p>${esc(NPC.kael.line)}</p>${lv<BH_LV?`<p class="mut">Come back when you are level ${BH_LV}.</p>`:''}
 <h3>The Beast Hunter ${b.st>=4?'✅':''}</h3>${BH_STEPS.map((s,i)=>`<div class="row"><div><b>${b.st>i?'✅':b.st===i?'▶️':'🔒'} ${i+1}. ${s.n}</b><small>${s.d}${s.prog&&b.st===i?' · '+s.prog():''}</small></div>${i===3&&b.st===3&&lv>=BH_LV?'<button class="btn" data-c="bkGo">Face the Beast King</button>':''}</div>`).join('')}
 <p class="mut">Reward: the ♾️ <b>Infinity Fruit</b> (Godly — the strongest fruit) and the title <b>Beast Hunter</b>.</p>
 ${b.st>=4?'<div class="acts"><button class="btn alt" data-c="bkGo">Fight the Beast King again</button></div>':''}<div class="acts"><button class="btn" data-c="close">Close</button></div>`,'kael')}
{const _on=openNpc;openNpc=function(n){if(n&&n.id==='kael'){curNpc=n;return showKael()}return _on(n)}}
/* the Beast King */
let BKF=null;
function bkStart(){if(BKF||P.dead)return;CMD.close();const base=Object.keys(EN).find(k=>EN[k].boss&&!EN[k].sea)||Object.keys(EN)[0];const m=mk(base,BHC.x,BHC.y-80,BHI.id,0);const lv=Math.max(70,save.lv+5),hp=Math.round(ehp(lv)*80);
 Object.assign(m,{bk:1,boss:1,n:'The Beast King',lv,hp,max:hp,r:60,hx:BHC.x,hy:BHC.y,ar:800,ai:{t:2.5,k:0},ph:1,temp:1});mobs.push(m);BKF={m};P.x=BHC.x;P.y=BHC.y+260;startArena(m);doCallout('THE BEAST KING','#ff4a6a');flash=.7;shake=18;SND4.roar();banner('👑 The Beast King','Dragon, fox and firebird in one — no potions in this fight!')}
function bkEnd(win){const f=BKF;BKF=null;if(f&&f.m&&!f.m.dead){f.m.dead=1}if(arena&&f&&arena.m===f.m)endArena();if(!win)setTimeout(()=>banner('The Beast King was too strong','Rest up and try again with Hunter Kael'),2000)}
function bkWin(m){const first=bh().st<4;bkEnd(1);bh().st=4;save.titles=save.titles||{};save.titles['Beast Hunter']=1;store();for(let i=0;i<80;i++)part(m.x,m.y-40,R(-500,500),R(-500,200),1.3,pick(INF_C.concat(['#ff4a6a','#ffb02e','#7ad8ff'])),R(4,10));
 if(first){setTimeout(()=>{dropFruit(P.x+50,P.y+20,0,'infinity');banner('♾️ THE INFINITY FRUIT','You are now a Beast Hunter')},1500)}else{const c=8000*save.lv;save.coins+=c;banner('👑 Beast King defeated again!','+'+c.toLocaleString()+' coins');if(Math.random()<.1)dropFruit(P.x+50,P.y,0,'infinity')}}
{const _dk2=drink;drink=function(){if(BKF){text(P.x,P.y-50,'No potions against the Beast King!','#ff8a7a',14);return}return _dk2.apply(this,arguments)}}
{const _dp=dieP;dieP=function(){if(BKF){const r=_dp.apply(this,arguments);if(P.dead)bkEnd(0);return r}return _dp.apply(this,arguments)}}
{const _um=upMob;upMob=function(m,dt){if(!m.bk)return _um.apply(this,arguments);if(m.dead)return;const ai=m.ai,f=m.hp/m.max;const ph=f>.66?1:f>.33?2:3;if(ph>m.ph){m.ph=ph;doCallout(ph===2?'THE KING ROARS!':'FINAL FORM!','#ff4a6a');flash=.6;shake=18;SND4.roar();ai.t=2;BURST2.phoenix&&BURST2.phoenix(m.x,m.y,220,1)}
 const dm=edmg(m.lv)*(1.4+.3*m.ph),sp=60+40*m.ph;const a0=Math.atan2(P.y-m.y,P.x-m.x),d0=D(P.x,P.y,m.x,m.y);if(d0>220){m.x+=Math.cos(a0)*sp*dt;m.y+=Math.sin(a0)*sp*dt}m.face=a0;m.flash=Math.max(0,(m.flash||0)-dt);
 ai.t-=dt;if(ai.t>0)return;ai.t=[0,2.3,1.8,1.3][m.ph];const k=ai.k++%(m.ph+2);
 if(k===0){for(let i=0;i<5+m.ph*2;i++){const b=a0+(i-(2+m.ph))*.18;for(let q=1;q<=7;q++)hz({k:'c',x:m.x+Math.cos(b)*q*70,y:m.y+Math.sin(b)*q*55,r:40,warn:.55+q*.07,dmg:dm,col:'#ff7a2a',met:q===7?'ball':undefined})}}
 else if(k===1){for(let i=0;i<6+m.ph*2;i++)hz({k:'c',x:P.x+R(-200,200),y:P.y+R(-150,150),r:55,warn:.9,dmg:dm,met:'ball',col:'#7ad8ff'})}
 else if(k===2){const x=P.x,y=P.y;hz({k:'c',x,y,r:170,warn:1.1,dmg:dm*1.8,col:'#ff4a6a'});after(1.1,()=>{if(m.dead)return;m.x=x;m.y=y-30;addFx({k:'shock',x,y,r:300,dur:.6});shake=Math.max(shake,14)})}
 else if(k===3){for(let i=0;i<14;i++){const b=i/14*6.28;hz({k:'c',x:m.x+Math.cos(b)*260,y:m.y+Math.sin(b)*190,r:55,warn:1,dmg:dm,col:'#ffd23a'})}}
 else{for(let r=1;r<=3;r++)for(let i=0;i<8*r;i++){const b=i/(8*r)*6.28+r;hz({k:'c',x:m.x+Math.cos(b)*r*120,y:m.y+Math.sin(b)*r*90,r:44,warn:.7+r*.35,dmg:dm*1.2,col:'#c9a2ff'})}}}}
{const _dm=drawMob;drawMob=function(m){if(!m.bk)return _dm.apply(this,arguments);if(m.dead||!vis(m.x,m.y,260))return;const x=m.x,y=m.y,fl=m.flash>0;shd(x,y+40,80,20);g.globalAlpha=fl?.7:1;
 const au=g.createRadialGradient(x,y-40,10,x,y-40,170);au.addColorStop(0,`rgba(255,74,106,${.25+.1*m.ph})`);au.addColorStop(1,'rgba(255,74,106,0)');g.fillStyle=au;g.fillRect(x-180,y-210,360,340);
 try{drawPhoenix(x,y-70,1.6,m.face,T,{boss:1,fast:1})}catch(e){}try{drawFox(x,y-10,2.2,m.face,typeof KP!=='undefined'?KP.cosmic:undefined,{n:9,run:1})}catch(e){}
 g.fillStyle='#3a0a14';g.beginPath();g.ellipse(x+Math.cos(m.face)*40,y-60,26,18,0,0,6.28);g.fill();for(const s of[-1,1]){g.fillStyle='#ffd23a';g.beginPath();g.moveTo(x+Math.cos(m.face)*40+s*10,y-74);g.lineTo(x+Math.cos(m.face)*40+s*22,y-104);g.lineTo(x+Math.cos(m.face)*40+s*4,y-78);g.fill()}
 g.fillStyle='#ff2a2a';C(x+Math.cos(m.face)*48,y-62,4,'#ff2a2a');g.globalAlpha=1;label(x,y-150,'👑 THE BEAST KING · Phase '+m.ph,'#ff4a6a',14)}}
{const _u=update;update=function(dt){_u(dt);try{if(!gameOn)return;infTick(dt);if(BKF&&D(P.x,P.y,BHC.x,BHC.y)>1700&&!P.dead)bkEnd(0);if(Math.random()<dt*.5)bhAdvance()}catch(e){console.warn(e)}}}
Object.assign(CMD,{bkGo:()=>{if(save.lv<BH_LV)return;if(bh().st<3)return;bkStart()}});
if(typeof ACH!=='undefined')ACH.push({id:'bhunt',n:'Beast Hunter',d:'Finish the Beast Hunter questline',ic:'♾️',ok:()=>bh().st>=4,rew:{c:500000},title:'Beast Hunter'});
/* admin */
{const _sa=showAdmin;showAdmin=function(){_sa.apply(this,arguments);try{pn.insertAdjacentHTML('beforeend',`<h3>♾️ Infinity / Beast Hunter</h3><div style="display:flex;flex-wrap:wrap;gap:6px"><button class="btn alt" data-c="admInfGive">Give Infinity Fruit</button><button class="btn alt" data-c="admBhNext">Beast Hunter: next step</button><button class="btn alt" data-c="admBhGo">Go to Hunter's Rest</button><button class="btn alt" data-c="admBk">Fight the Beast King</button></div>`)}catch(e){}}}
Object.assign(CMD,{admInfGive:()=>{CMD.close();dropFruit(P.x+40,P.y,0,'infinity')},admBhNext:()=>{const b=bh();b.acc=1;b.st=Math.min(3,b.st+1);store();notify('🗡️','Beast Hunter step '+b.st,'#ffe9a8')},admBhGo:()=>{CMD.close();P.sail=0;P.fly=null;P.x=BHC.x-200;P.y=BHC.y+180},admBk:()=>{CMD.close();P.sail=0;bkStart()}});

/* ================= OPENING CUTSCENE: Kitsune + Phoenix join the lineup, then the Infinity Fruit hunts the beasts ================= */
if(typeof ALLF!=='undefined'){for(const f of['kitsune','phoenix'])if(!ALLF.includes(f))ALLF.push(f)}
const OPX=8,OPAT=25;
{const _si=startIntro;startIntro=function(){_si.apply(this,arguments);if(cine&&cine.kind==='opening')cine.dur+=OPX}}
function opRemap(fn){const c=cine;if(!c||c.kind!=='opening')return fn();if(c.t<OPAT)return fn();if(c.t<OPAT+OPX)return null;const t0=c.t,d0=c.dur,l0=c.lt;c.t-=OPX;c.dur-=OPX;c.lt=(l0||0)>=OPAT+OPX?l0-OPX:OPAT;try{return fn()}finally{c.t=t0;c.dur=d0;c.lt=l0}}
{const _uo=upOpening;upOpening=function(dt){const c=cine;if(c&&c.t>=OPAT&&c.t<OPAT+OPX){upInfScene(dt,c.t-OPAT);return}return opRemap(()=>_uo(dt))}}
{const _do=drawOpening;drawOpening=function(){const c=cine;if(c&&c.t>=OPAT&&c.t<OPAT+OPX)return drawInfScene(c.t-OPAT);return opRemap(()=>_do())}}
const ISB={};
function upInfScene(dt,k){const once=(n,t)=>{if(k>=t&&!ISB[n]){ISB[n]=1;return true}return false};if(k<.1)for(const n in ISB)delete ISB[n];
 if(once('a',.2))tone(70,3,'sine',.06,10);if(once('b',1.6)){SFX2.infinity(2);tone(1320,.8,'sine',.04,-800)}for(const[n,t]of[['c',2.8],['d',3.8],['e',4.8]])if(once(n,t)){SND3.boom();SFX2.infinity(1.5)}if(once('f',5.9)){SND4.roar();flash=.6}}
function drawInfScene(k){const cx=W/2,cy=H/2,S=Math.min(W,H)/600;const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#05001a');gr.addColorStop(1,'#2a0a4a');g.fillStyle=gr;g.fillRect(0,0,W,H);
 for(let i=0;i<90;i++)C((i*137)%W,(i*71)%H,1+(i%3)*.5,`rgba(255,255,255,${.25+.3*Math.sin(T*2+i)})`);
 const beasts=[{x:cx-W*.3,y:cy+40*S,kill:2.8,dr:(x,y)=>{g.save();g.translate(x,y);g.scale(1.1*S,1.1*S);const oz=P.z;P.z=0;try{drawWestDragon(0,0)}catch(e){}P.z=oz;g.restore()}},
  {x:cx,y:cy+90*S,kill:3.8,dr:(x,y)=>{try{drawFox(x,y,2.4*S,-Math.PI/2,KP.norm,{n:9})}catch(e){}}},
  {x:cx+W*.3,y:cy+30*S,kill:4.8,dr:(x,y)=>{try{drawPhoenix(x,y,1.4*S,Math.PI,T,{fast:1})}catch(e){}}}];
 for(const b of beasts){if(k<b.kill)b.dr(b.x,b.y);else if(k<b.kill+.6){const p=(k-b.kill)/.6;for(let i=0;i<10;i++){const a=i/10*6.28+p;C(b.x+Math.cos(a)*p*160*S,b.y+Math.sin(a)*p*110*S,(1-p)*10*S,pick(INF_C))}}}
 const fy=cy-150*S,ap=Math.max(0,Math.min(1,(k-1.4)/.8));if(ap>0){g.globalAlpha=ap;try{fruitAura(cx,fy,40*S,'infinity',T)}catch(e){}fruitModel(cx,fy,32*S*(.6+.4*ap),'infinity',T);g.globalAlpha=1}
 for(const b of beasts){const t0=b.kill-.25;if(k>t0&&k<b.kill+.3){const p=(k-t0)/.55;g.strokeStyle=`rgba(255,255,255,${1-p})`;g.lineWidth=14*S*(1-p)+2;g.beginPath();g.moveTo(cx,fy);g.lineTo(b.x,b.y);g.stroke();g.strokeStyle=`rgba(201,162,255,${1-p})`;g.lineWidth=28*S*(1-p)+2;g.globalAlpha=.5;g.beginPath();g.moveTo(cx,fy);g.lineTo(b.x,b.y);g.stroke();g.globalAlpha=1;if(p<.3){g.fillStyle=`rgba(255,255,255,${.5-p})`;g.fillRect(0,0,W,H)}}}
 if(k>5.6){const p=Math.min(1,(k-5.6)/.8);g.globalAlpha=p;infSign(cx,cy+20*S,150*S,T*.4,'#ffffff',10*S);infSign(cx,cy+20*S,160*S,T*.4,'#c9a2ff',4*S);g.globalAlpha=1}
 caption('But one fruit was made to hunt them all…','',OPAT+.2,OPAT+2.5,H*.16,'#e8d4ff');
 if(k>5.8){caption('THE INFINITY FRUIT','Title · Beast Hunter',5.8+OPAT,7.9+OPAT,H*.14,'#ffe9a8',Math.min(48,W*.07))}
 if(k<.3){g.fillStyle=`rgba(0,0,0,${1-k/.3})`;g.fillRect(0,0,W,H)}if(k>7.7){g.fillStyle=`rgba(0,0,0,${(k-7.7)/.3})`;g.fillRect(0,0,W,H)}
 const bh2=H*.07;g.fillStyle='#000';g.fillRect(0,0,W,bh2);g.fillRect(0,H-bh2,W,bh2)}

/* ================= mobile fixes: Phoenix form button + leave/board boat button ================= */
document.head.insertAdjacentHTML('beforeend','<style>html body.touch #brdB{position:fixed!important;top:auto!important;bottom:calc(10px + env(safe-area-inset-bottom))!important;left:50%;font-size:14px;padding:10px 16px;min-height:44px;border-radius:14px;z-index:30;max-width:34vw;white-space:normal;line-height:1.15}html body.touch #tT.phx{background:radial-gradient(circle at 35% 30%,#fff2b0,#ff8a2a 55%,#b8321a);color:#fff;font-size:18px;font-weight:900;border:2px solid #ffd23a;box-shadow:0 0 14px #ff8a2a}</style>');
{const _u=update;update=function(dt){_u(dt);try{if(typeof tTB==='undefined')return;const ph=save.eq.fruit==='phoenix'&&save.pawk&&!P.sail;if(ph){tTB.style.display='';tTB.classList.add('phx');const on=P.form&&P.form.id==='phoenix';tTB.textContent=on?'🔥✓':'🔥';}else tTB.classList.remove('phx');document.body.classList.toggle('port',innerHeight>innerWidth)}catch(e){}}}

/* ================= v65: Beast Hunter is a real quest — accept it, track it, compass points to Hunter's Rest ================= */
const BHQ={id:'bhunt',name:'Beast Hunter',main:1,ty:'bhunt',txt:''};
const bhOn=()=>save.lv>=BH_LV&&bh().acc&&bh().st<4;
function bhStepTxt(){const b=bh();if(!b.acc)return'Talk to Hunter Kael on Hunter\u2019s Rest';const s=BH_STEPS[Math.min(3,b.st)];return s.n+(s.prog?' · '+s.prog():'')}
function bhActs(){return bhOn()?[BHQ]:[]}
{const _tq=trackedQ;trackedQ=function(){if(save.track==='bhunt'){if(save.lv>=BH_LV&&bh().st<4){BHQ.txt=bhStepTxt();return BHQ}save.track=null}const r=_tq.apply(this,arguments);if(!r&&bhOn()){save.track='bhunt';BHQ.txt=bhStepTxt();return BHQ}return r}}
{const _qt=qTarget;qTarget=function(q){if(q&&q.id==='bhunt'){const b=bh();if(b.acc&&b.st===1)return null;if(b.acc&&b.st===2)return null;const k=NPCBY.kael;return k?{x:k.x,y:k.y}:{x:BHC.x,y:BHC.y}}return _qt.apply(this,arguments)}}
{const _qh=qHint;qHint=function(q){if(q&&q.id==='bhunt')return bhStepTxt();return _qh.apply(this,arguments)}}
{const _sq=showQuests;showQuests=function(){_sq.apply(this,arguments);try{if(save.lv<BH_LV||bh().st>=4)return;const b=bh(),tr=save.track==='bhunt';
 const html=`<div class="row" style="border:1px solid #c9a2ff66"><div><b>♾️ Beast Hunter ${b.acc?'':'<span class="mut">(not accepted yet)</span>'}</b><small>${esc(b.acc?BH_STEPS[Math.min(3,b.st)].d:'A very hard questline. Reward: the Infinity Fruit and the Beast Hunter title.')}</small><small class="gold">${esc(bhStepTxt())}</small></div><button class="btn ${tr?'':'alt'}" data-c="track" data-v="bhunt" ${tr?'disabled':''}>${tr?'Tracking':'Track'}</button></div>`;
 const h=[...pn.querySelectorAll('h3')].find(x=>/Active/.test(x.textContent));if(h)h.insertAdjacentHTML('afterend',html);else pn.insertAdjacentHTML('afterbegin',html)}catch(e){console.warn(e)}}}
/* accept button at Kael */
{const _sk=showKael;showKael=function(){_sk.apply(this,arguments);try{const b=bh();if(save.lv<BH_LV||b.acc||b.st>=4)return;const a=pn.querySelector('.acts');const btn='<button class="btn" data-c="bhAccept">✅ Accept the Beast Hunter quest</button>';if(a)a.insertAdjacentHTML('afterbegin',btn);else pn.insertAdjacentHTML('beforeend','<div class="acts">'+btn+'</div>')}catch(e){}}}
Object.assign(CMD,{bhAccept:()=>{const b=bh();b.acc=1;save.track='bhunt';store();SFX.quest();banner('Quest accepted','♾️ Beast Hunter');showKael()}});
/* progress only counts once accepted; older saves that already made progress count as accepted */
{const _ba=bhAdvance;bhAdvance=function(){if(!bh().acc)return;return _ba.apply(this,arguments)}}
{const _bg=CMD.bkGo;CMD.bkGo=function(){if(!bh().acc&&bh().st<4)return;return _bg.apply(this,arguments)}}
