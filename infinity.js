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
FX2.imirror=(o,p,a)=>{const b=o.b;g.globalAlpha=a*.6;const gl=g.createRadialGradient(o.x,o.y-14,2,o.x,o.y-14,60);gl.addColorStop(0,'rgba(255,255,255,.9)');gl.addColorStop(1,'rgba(138,90,255,0)');g.fillStyle=gl;g.fillRect(o.x-60,o.y-74,120,120);g.globalAlpha=a*.85;g.fillStyle='#c9a2ff';g.beginPath();g.ellipse(o.x,o.y-10,20,26,0,0,6.28);g.fill();g.fillStyle='#ffffff';g.beginPath();g.ellipse(o.x,o.y-38,11,11,0,0,6.28);g.fill();g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=2;g.beginPath();g.moveTo(o.x-12,o.y-30);g.lineTo(o.x+6,o.y+8);g.stroke();g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.arc(o.x,o.y,40+p*40,b-.9,b+.9);g.stroke();g.globalAlpha=1};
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

/* ================= v70: Infinity moves redesigned around the IDEA of infinity =================
   M1 Ouroboros Edge · Z Endless Echo · X Möbius Ribbon · C Hall of Mirrors · V Eternal Clock */
Object.assign(ITEMS.infinity,{m1:{k:'iouro',rg:100,w:1.45,d:1.65,kb:170},m1d:'Endless Chain: a blazing golden chain whips through enemies. Every 3rd hit, chains wrap the target in a full circle and snap tight.'});
ITEMS.infinity.sk=[
 {n:'Endless Echo',cd:6,m:0,desc:'Open a portal that strikes again and again — every echo half as strong as the last — and fires chains that drag enemies in.',a:[{k:'iecho',r:250,d:5.2}]},
 {n:'Möbius Ribbon',cd:7,m:10,desc:'A twisted endless ribbon loops around you. Star shards race along it, fly out, then boomerang back to hit again.',a:[{k:'imob',n:20,d:.95}]},
 {n:'Hall of Mirrors',cd:12,m:25,desc:'A tunnel of mirrors opens — 8 reflections throw chains, strike at once, and the mirrors shatter in an explosion of glass.',a:[{k:'ihall',r:290,d:6.4}]},
 {n:'Eternal Clock',cd:40,m:40,cine:0,desc:'ULTIMATE · Cutscene: time stops, a giant clock spins forever, endless chains lock the world in place — then everything shatters.',a:[{k:'iclock',r:650,d:26}]}];
const IGOLD=['#fff3c4','#ffd23a','#e0a92a'],IVIO=['#e8d4ff','#c9a2ff','#8a5aff'];
/* -- serpent (ouroboros) drawing: body along a circle from a0, sweeping span, head at the front -- */
function drawSerpent(cx,cy,r,a0,span,sc,al,ry){ry=ry||.72;const N=Math.max(10,Math.round(Math.abs(span)*14));g.globalAlpha=al;
 for(let i=N;i>=0;i--){const f=i/N,a=a0+span*f,x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r*ry,w=(4+9*Math.sin(Math.PI*Math.min(1,f*1.15)))*sc;
  g.fillStyle=i%2?'#ffd23a':'#e0a92a';g.beginPath();g.arc(x,y,w,0,6.28);g.fill();if(i%3===0){g.fillStyle='rgba(138,90,255,.8)';g.beginPath();g.arc(x,y,w*.45,0,6.28);g.fill()}}
 const ah=a0+span,hx=cx+Math.cos(ah)*r,hy=cy+Math.sin(ah)*r*ry,dir=ah+(span>0?Math.PI/2:-Math.PI/2);
 g.save();g.translate(hx,hy);g.rotate(dir);g.fillStyle='#ffd23a';g.beginPath();g.ellipse(4*sc,0,15*sc,10*sc,0,0,6.28);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(8*sc,-5*sc,3*sc,0,6.28);g.arc(8*sc,5*sc,3*sc,0,6.28);g.fill();g.fillStyle='#4a0a6a';g.beginPath();g.arc(9*sc,-5*sc,1.5*sc,0,6.28);g.arc(9*sc,5*sc,1.5*sc,0,6.28);g.fill();
 g.strokeStyle='#ff4ad0';g.lineWidth=2*sc;g.beginPath();g.moveTo(18*sc,0);g.lineTo(26*sc,0);g.lineTo(30*sc,-3*sc);g.moveTo(26*sc,0);g.lineTo(30*sc,3*sc);g.stroke();g.restore();g.globalAlpha=1}
FX2.isnake=(o,p,a)=>{const e=1-(1-p)*(1-p);drawSerpent(o.x,o.y,o.r,o.a0,o.span*e,o.sc||1,a,o.ry)};
FX2.icoil=(o,p,a)=>{const e=Math.min(1,p*1.6);drawSerpent(o.x,o.y,o.r*(1-p*.35),o.a0+p*3,6.1*e,1.6,a,.75);if(p>.6){g.globalAlpha=(1-p)*2.5;g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.arc(o.x,o.y,o.r*.5,0,6.28);g.stroke();g.globalAlpha=1}};
/* -- echo rings: rings inside rings, each smaller and fainter -- */
FX2.iechoring=(o,p,a)=>{for(let k=0;k<6;k++){const r=o.r*Math.pow(.62,k)*(.85+p*.3);g.globalAlpha=a*(1-k*.14);g.strokeStyle=k%2?IVIO[1]:IGOLD[1];g.lineWidth=Math.max(1,(7-k)*a);g.beginPath();g.ellipse(o.x,o.y,r,r*.72,0,0,6.28);g.stroke()}g.globalAlpha=1};
FX2.iportal=(o,p,a)=>{const r=o.r*Math.min(1,p*5);g.save();g.globalAlpha=Math.min(1,a*1.4);const gr=g.createRadialGradient(o.x,o.y,2,o.x,o.y,r);gr.addColorStop(0,'#05001a');gr.addColorStop(.6,'rgba(60,20,120,.85)');gr.addColorStop(1,'rgba(201,162,255,0)');g.fillStyle=gr;g.beginPath();g.ellipse(o.x,o.y,r,r*.72,0,0,6.28);g.fill();
 for(let k=0;k<9;k++){const rr=r*Math.pow(.72,k)*(1-((T*.8)%1)*.28);g.strokeStyle=k%2?'rgba(255,210,58,.8)':'rgba(201,162,255,.9)';g.lineWidth=Math.max(.6,3-k*.3);g.beginPath();g.ellipse(o.x,o.y,rr,rr*.72,T*.5*(k%2?1:-1),0,6.28);g.stroke()}g.restore()};
/* -- Möbius ribbon: a band whose width flips sign halfway round (the twist) -- */
function drawMobius(cx,cy,R,w,rot,al){const N=72;for(let i=0;i<N;i++){const t0=i/N*6.283,t1=(i+1)/N*6.283,h0=w*Math.cos(t0/2),h1=w*Math.cos(t1/2);
 const p=(t,h,s)=>[cx+Math.cos(t+rot)*(R+s*h),cy+Math.sin(t+rot)*(R+s*h)*.68-s*h*.25];const a=p(t0,h0,1),b=p(t1,h1,1),c=p(t1,h1,-1),d=p(t0,h0,-1);
 const front=Math.cos(t0/2)>0;g.globalAlpha=al*(front?.85:.55);g.fillStyle=front?(i%6<3?'#ffd23a':'#ffe9a8'):(i%6<3?'#8a5aff':'#c9a2ff');g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(c[0],c[1]);g.lineTo(d[0],d[1]);g.fill()}g.globalAlpha=1}
FX2.imobius=(o,p,a)=>{drawMobius(o.cx!==undefined?P.x:o.x,(o.cx!==undefined?P.y:o.y)-10,o.R*(.6+.4*Math.min(1,p*4)),o.w,o.rot+p*7,a)};
/* -- Hall of Mirrors: frames receding forever -- */
FX2.ihall=(o,p,a)=>{for(let k=7;k>=0;k--){const s=Math.pow(.74,k)*(1+p*.25),w=o.r*1.3*s,h=o.r*s;g.save();g.translate(o.x,o.y-20);g.rotate(Math.sin(T+k)*.03);g.globalAlpha=a*(1-k*.1);
 g.fillStyle=`rgba(200,220,255,${.12+.04*k})`;g.fillRect(-w/2,-h/2,w,h);g.strokeStyle=k%2?'#e8f2ff':'#c9a2ff';g.lineWidth=Math.max(1,5-k*.5);g.strokeRect(-w/2,-h/2,w,h);
 const cs=s*1.1;g.fillStyle='rgba(201,162,255,.85)';g.beginPath();g.ellipse(0,h*.12,13*cs,17*cs,0,0,6.28);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(0,h*.12-24*cs,8*cs,0,6.28);g.fill();
 g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=2;g.beginPath();g.moveTo(-w/2+8,-h/2+8);g.lineTo(-w/2+w*.25,-h/2+h*.4);g.stroke();g.restore()}g.globalAlpha=1};
FX2.ishard2=(o,p,a)=>{g.globalAlpha=a;g.fillStyle='#fff';g.beginPath();g.arc(o.x,o.y,o.r*(1-p),0,6.28);g.fill();g.globalAlpha=1};
FX2.istep=(o,p,a)=>{g.globalAlpha=a*.8;g.fillStyle='rgba(255,233,168,.55)';g.strokeStyle='#c9a2ff';g.lineWidth=1.5;const s=1-p*.3;g.beginPath();g.moveTo(o.x-16*s,o.y);g.lineTo(o.x,o.y-8*s);g.lineTo(o.x+16*s,o.y);g.lineTo(o.x,o.y+8*s);g.closePath();g.fill();g.stroke();g.globalAlpha=1};
/* -- moves -- */
let ICNT2=0;const IECHO=[],IMOB=[];
{const _r3=runAct2;runAct2=function(a,id,dmgBase,src,face){const dmg=(a.d||0)*dmgBase;
 switch(a.k){
 case'iouro':{runAct({...a,k:'melee',eff:{}},id,dmgBase,src);const s=++ICNT2%2?1:-1;addFx({k:'isnake',x:P.x,y:P.y-6,r:a.rg*.85,a0:face-s*1.2,span:s*2.4,sc:1.8,dur:.62});iSpark(P.x+Math.cos(face)*a.rg*.7,P.y+Math.sin(face)*a.rg*.6,12,240);addFx({k:'iflare',x:P.x+Math.cos(face)*a.rg*.7,y:P.y+Math.sin(face)*a.rg*.6,r:70,dur:.2});tone(520+s*60,.12,'triangle',.035,-200);tone(1600,.08,'square',.015,-300);noise(.12,.03,'highpass',3000,800);
  if(ICNT2%3===0){let bm=null,bd=a.rg*1.6;for(const m of targets()){if(m.dead)continue;const d=D(m.x,m.y,P.x,P.y);if(d<bd){bd=d;bm=m}}const tx=bm?bm.x:P.x+Math.cos(face)*a.rg*.8,ty=bm?bm.y:P.y+Math.sin(face)*a.rg*.6;
   addFx({k:'icoil',x:tx,y:ty-10,r:Math.max(46,(bm?bm.r:30)+26),a0:face,dur:.85});after(.6,()=>{circHit(tx,ty,80,dmg*1.3,170,{stun:.7},src);addFx({k:'shock',x:tx,y:ty,r:110,dur:.35});addFx({k:'iflare',x:tx,y:ty-10,r:120,dur:.3});iSpark(tx,ty,22,320);tone(220,.18,'square',.04,-120);noise(.2,.06,'highpass',2500,700);shake=Math.max(shake,9);flash=Math.max(flash,.15)})}return true}
 case'iecho':{const c=aimPt(420);IECHO.push({x:c.x,y:c.y,r:a.r,t:0,n:0,next:.25,dmg:dmg*.52,src});addFx({k:'iportal',x:c.x,y:c.y,r:a.r*.75,dur:3.6});setPose('cast',.3);doCallout('ENDLESS ECHO','#c9a2ff');tone(330,.4,'sine',.05,-60);return true}
 case'imob':{const rot=face;addFx({k:'imobius',x:P.x,y:P.y,cx:1,R:125,w:30,rot,dur:2.7});addFx({k:'imobius',x:P.x,y:P.y,cx:1,R:80,w:18,rot:rot+Math.PI,dur:2.5});addFx({k:'iflare',x:P.x,y:P.y-10,r:160,dur:.4});flash=Math.max(flash,.2);for(let i=0;i<a.n;i++)IMOB.push({u:i/a.n*6.283,t:0,ph:0,dmg,src,rot,hit:new Set(),x:P.x,y:P.y,dly:i*.03});doCallout('MÖBIUS RIBBON','#ffe9a8');SFX2.infinity(1.1);return true}
 case'ihall':{P.di=Math.max(P.di||0,1.5);P.inv=Math.max(P.inv||0,1.5);addFx({k:'ihall',x:P.x,y:P.y,r:200,dur:1.9});doCallout('HALL OF MIRRORS','#e8f2ff');tone(1500,.6,'sine',.03,-900);tone(1880,.5,'sine',.02,-1100,.08);
  const N=8,pts=[];for(let i=0;i<N;i++){const b=i/N*6.283+face;pts.push({x:P.x+Math.cos(b)*170,y:P.y+Math.sin(b)*120,b:b+Math.PI})}
  after(.5,()=>{for(const q of pts){addFx({k:'imirror',x:q.x,y:q.y,b:q.b,dur:.9});iSpark(q.x,q.y,10,170);const tg=targets().filter(m=>!m.dead&&D(m.x,m.y,q.x,q.y)<420).sort((a,b)=>D(a.x,a.y,q.x,q.y)-D(b.x,b.y,q.x,q.y))[0];if(tg)addFx({k:'ichain',x:q.x,y:q.y-14,tx:tg.x,ty:tg.y-10,dur:.8})}noise(.25,.05,'highpass',4000,1500)});
  after(1,()=>{for(const q of pts){circHit((q.x+P.x)/2,(q.y+P.y)/2,a.r*.5,dmg*.22,240,{stun:.4},src);addFx({k:'slash',x:q.x,y:q.y,a:Math.atan2(P.y-q.y,P.x-q.x),r:180,w:.8,el:'infinity',dur:.3})}circHit(P.x,P.y,a.r,dmg*.35,380,{stun:.6},src);
   for(let k=0;k<26;k++){const b=R(0,6.28),s=R(150,420);part(P.x,P.y-20,Math.cos(b)*s,Math.sin(b)*s*.7,R(.5,1),k%2?'#e8f2ff':'#c9a2ff',R(3,7))}addFx({k:'shock',x:P.x,y:P.y,r:a.r,dur:.5});addFx({k:'iglass',x:P.x,y:P.y-20,r:a.r,n:40,dur:1.7});addFx({k:'iflare',x:P.x,y:P.y-20,r:a.r*1.2,dur:.45});shake=Math.max(shake,16);flash=Math.max(flash,.45);hitStop=Math.max(hitStop,.05);IGLOW=Math.max(IGLOW,.55);SND3.boom();noise(.5,.08,'highpass',5000,1200)});return true}
 case'iclock':{if(!startKitCine('iclock',4.8,{dmg,src,r:a.r}))return false;return true}}
 return _r3.apply(this,arguments)}}
function inf2Tick(dt){
 for(let i=IECHO.length-1;i>=0;i--){const e=IECHO[i];e.t+=dt;for(const m of targets()){if(m.dead||m.boss||m.isDragon||m.pvp)continue;const d=D(m.x,m.y,e.x,e.y);if(d<e.r&&d>12){m.x+=(e.x-m.x)/d*120*dt;m.y+=(e.y-m.y)/d*120*dt}}
  if(e.t>=e.next){const f=Math.pow(.5,e.n);circHit(e.x,e.y,e.r*(1-e.n*.08),e.dmg*f,120+200*f,{stun:.25},e.src);addFx({k:'iechoring',x:e.x,y:e.y,r:e.r*(1-e.n*.07),dur:.8});iSpark(e.x,e.y,Math.round(18*f)+3,300*f+60);tone(660*Math.pow(.84,e.n),.25,'sine',.05*f+.01,-80);if(e.n<4){const ts=targets().filter(m=>!m.dead&&D(m.x,m.y,e.x,e.y)<e.r*1.5).slice(0,4-Math.min(3,e.n));for(const m of ts){addFx({k:'ichain',x:e.x,y:e.y,tx:m.x,ty:m.y-10,dur:.6});if(!m.boss&&!m.isDragon&&!m.pvp){const d=D(m.x,m.y,e.x,e.y)||1;m.x+=(e.x-m.x)/d*Math.min(d,40);m.y+=(e.y-m.y)/d*Math.min(d,40)}}addFx({k:'iflare',x:e.x,y:e.y,r:e.r*f,dur:.3})}if(e.n===0){shake=Math.max(shake,12);flash=Math.max(flash,.3);IGLOW=Math.max(IGLOW,.45)}e.n++;e.next+=.46;if(e.n>=7)IECHO.splice(i,1)}}
 for(let i=IMOB.length-1;i>=0;i--){const s=IMOB[i];s.t+=dt;if(s.t<s.dly)continue;const t=s.t-s.dly;let x,y;
  if(t<1){const u=s.u+t*6,h=26*Math.cos(u/2)*.5;x=P.x+Math.cos(u+s.rot)*(120+h);y=P.y-10+Math.sin(u+s.rot)*(120+h)*.68;s.ox=Math.cos(u+s.rot);s.oy=Math.sin(u+s.rot)}
  else if(t<1.6){if(s.ph===0){s.ph=1;s.hit=new Set();s.sx=s.x;s.sy=s.y;let bm=null,bd=520;for(const m of targets()){if(m.dead)continue;const d=D(m.x,m.y,s.x,s.y);if(d<bd){bd=d;bm=m}}s.ang=bm?Math.atan2(bm.y-s.y,bm.x-s.x):Math.atan2(s.oy,s.ox)}const k=(t-1)/.6;x=s.sx+Math.cos(s.ang)*k*420;y=s.sy+Math.sin(s.ang)*k*420;s.fx=x;s.fy=y}
  else{if(s.ph===1){s.ph=2;s.hit=new Set()}const k=Math.min(1,(t-1.6)/.65),bend=Math.sin(k*Math.PI)*90;x=s.fx+(P.x-s.fx)*k+Math.cos(s.ang+1.57)*bend;y=s.fy+(P.y-s.fy)*k+Math.sin(s.ang+1.57)*bend;if(k>=1){IMOB.splice(i,1);continue}}
  s.x=x;s.y=y;if(s.ph>0)for(const m of targets()){if(m.dead||s.hit.has(m))continue;if(D(m.x,m.y,x,y)<(m.r||20)+14){s.hit.add(m);dealDmg(m,s.dmg*(s.ph===2?.85:1),Math.atan2(m.y-y,m.x-x),90,{},s.src);iSpark(x,y,5,160)}}
  if(Math.random()<.6)part(x,y,R(-15,15),R(-15,15),.3,s.ph===2?'#c9a2ff':'#ffe9a8',3);if(s.ph>0&&Math.random()<.35)addFx({k:'ilink',x,y,a:s.ang||0,dur:.4})}}
{const _dP2=drawP;drawP=function(){_dP2.apply(this,arguments);try{for(const s of IMOB){if(s.t<s.dly||s.x===undefined)continue;VIS3.ishard({x:s.x,y:s.y},s.ph===0?s.u:(s.ang||0))}
 if(save.eq.fruit==='infinity'&&!P.dead&&!P.sail&&!cine){for(let k=0;k<2;k++){const a=T*1.4+k*Math.PI,x=P.x+Math.cos(a)*34,y=P.y-14+Math.sin(a)*12;g.save();g.globalAlpha=.75;drawSerpent(x,y,7,T*4+k,5.6,.28,.75,1);g.restore()}
  if((P.fly||(P.form&&P.form.fly))&&Math.random()<.22)addFx({k:'istep',x:P.x+R(-6,6),y:P.y+14,dur:.9})}}catch(e){}}}
{const _u2=update;update=function(dt){_u2(dt);try{if(gameOn)inf2Tick(dt)}catch(e){console.warn(e)}}}
/* -- Eternal Clock ultimate -- */
function drawClockFace(cx,cy,R,t,al){g.globalAlpha=al;const gr=g.createRadialGradient(cx,cy,R*.1,cx,cy,R);gr.addColorStop(0,'rgba(40,20,80,.95)');gr.addColorStop(1,'rgba(10,0,30,.95)');g.fillStyle=gr;g.beginPath();g.arc(cx,cy,R,0,6.28);g.fill();
 g.strokeStyle='#ffd23a';g.lineWidth=Math.max(1,R*.05);g.beginPath();g.arc(cx,cy,R,0,6.28);g.stroke();g.strokeStyle='#c9a2ff';g.lineWidth=Math.max(1,R*.015);g.beginPath();g.arc(cx,cy,R*.88,0,6.28);g.stroke();
 for(let i=0;i<12;i++){const a=i/12*6.283-1.57,x=cx+Math.cos(a)*R*.76,y=cy+Math.sin(a)*R*.76,s=R*(i%3?.03:.055);g.fillStyle=i%3?'#e8d4ff':'#fff3c4';g.beginPath();for(let q=0;q<10;q++){const b=q/10*6.283-1.57,rr=q%2?s*.45:s;g.lineTo(x+Math.cos(b)*rr,y+Math.sin(b)*rr)}g.fill()}
 const hA=t*1.3-1.57,mA=t*9-1.57;g.lineCap='round';g.strokeStyle='#ffd23a';g.lineWidth=Math.max(1,R*.05);g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(hA)*R*.45,cy+Math.sin(hA)*R*.45);g.stroke();g.strokeStyle='#fff';g.lineWidth=Math.max(1,R*.03);g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(mA)*R*.7,cy+Math.sin(mA)*R*.7);g.stroke();
 g.fillStyle='#ff4ad0';g.beginPath();g.arc(cx,cy,Math.max(1,R*.04),0,6.28);g.fill();g.globalAlpha=1}
function drawIclock(){const c=cine,t=c.t,cx=W/2,cy=H/2,S=Math.min(W,H)/600;g.fillStyle=`rgba(5,0,18,${Math.min(.95,.5+t)})`;g.fillRect(0,0,W,H);
 for(let i=0;i<110;i++){const a=i*2.399,r=(i*9%Math.max(W,H));C(cx+Math.cos(a)*r,cy+Math.sin(a)*r*.6,1+(i%3)*.6,`rgba(255,255,255,${.25+.35*Math.sin(i)})`)}
 const spin=t<1.2?t*.3:.36+Math.pow(t-1.2,2.2)*4;
 if(t<2.2){const R=(120+90*Math.min(1,t/1.2))*S;drawClockFace(cx,cy,R,spin,Math.min(1,t*2.5))}
 else if(t<3.9){const z=Math.pow(2.4,((t-2.2)/1.7)*4.5);for(let k=0;k<9;k++){const R=210*S*z*Math.pow(.42,k);if(R>Math.max(W,H)*1.6||R<3)continue;drawClockFace(cx,cy,R,spin+k*.7,1)}}
 else{const p=(t-3.9)/.9;drawClockFace(cx,cy,210*S,spin,1-p);for(let k=0;k<10;k++){const b=k/10*6.283+.2;g.strokeStyle=`rgba(255,255,255,${1-p})`;g.lineWidth=4*S;g.beginPath();g.moveTo(cx,cy);let x=cx,y=cy;for(let q=0;q<6;q++){x+=Math.cos(b+Math.sin(q*3+k)*.3)*W*.09;y+=Math.sin(b+Math.cos(q*2+k)*.3)*H*.09;g.lineTo(x,y)}g.stroke()}g.fillStyle=`rgba(255,255,255,${Math.max(0,.9-p)})`;g.fillRect(0,0,W,H)}
 kcap('TIME STOPS','',.2,1.4,'#ffffff');kcap('ETERNAL CLOCK','forever, and ever, and ever…',1.5,3.2,'#ffe9a8');
 const bh=H*.1*Math.min(1,t*3,(c.dur-t)*3);g.fillStyle='#000';g.fillRect(0,0,W,bh);g.fillRect(0,H-bh,W,bh)}
{const _uk3=upKitCine;upKitCine=function(dt){if(cine.kind==='iclock'){const c=cine;cam.zk=1;c.m.x=P.x;c.m.y=P.y;
  if(c.t>.1&&kOnce('c0')){tone(1200,1.2,'sine',.05,-1100);noise(1.2,.06,'lowpass',400,100)}
  for(let i=0;i<14;i++)if(c.t>.4+i*(i<6?.3:.12)&&kOnce('tk'+i))tone(i%2?1800:1400,.05,'square',.03,0);
  if(c.t>2.2&&kOnce('c1')){SFX2.infinity(2);tone(55,1.8,'sawtooth',.07,30)}if(c.t>3.9&&kOnce('c2')){SND3.boom();SND4.roar();flash=1}
  if(c.t+dt>=c.dur&&kOnce('chit')){const x=P.x,y=P.y;for(const m of targets())if(!m.dead&&!m.pvp&&D(m.x,m.y,x,y)<c.r+m.r)dealDmg(m,c.dmg,Math.atan2(m.y-y,m.x-x),900,{stun:1.4},c.src);setTimeout(()=>{addFx({k:'iechoring',x,y,r:c.r*.6,dur:1});addFx({k:'shock',x,y,r:c.r,dur:.8});BURST2.infinity(x,y,c.r*.5,1);shake=24;hitStop=.07;IGLOW=.6},30)}}_uk3(dt)}}
{const _dk3=drawKitCine;drawKitCine=function(){if(cine.kind==='iclock')return drawIclock();_dk3()}}

/* ================= v71: CHAINS — no serpents, way more flash ================= */
function chainLink(x,y,a,L,sc,al,col,flat){g.save();g.translate(x,y);g.rotate(a);g.globalAlpha=al;const w=L*.62,h=L*.36*(flat?.45:1);
 g.lineWidth=Math.max(1.2,3.2*sc);g.strokeStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(1,1.5,w/2,h/2+1,0,0,6.28);g.stroke();
 g.strokeStyle=col||'#ffd23a';g.beginPath();g.ellipse(0,0,w/2,h/2+1,0,0,6.28);g.stroke();g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=Math.max(.8,1.2*sc);g.beginPath();g.ellipse(0,0,w/2,h/2+1,0,3.5,5.2);g.stroke();g.restore()}
function chainLine(x1,y1,x2,y2,sc,al,glow){const d=D(x1,y1,x2,y2),a=Math.atan2(y2-y1,x2-x1),L=16*sc,n=Math.max(1,Math.floor(d/(L*.78)));
 if(glow){g.save();g.globalAlpha=al*.5;g.strokeStyle='rgba(255,210,58,.55)';g.lineWidth=14*sc;g.lineCap='round';g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();g.strokeStyle='rgba(201,162,255,.5)';g.lineWidth=26*sc;g.globalAlpha=al*.25;g.stroke();g.restore()}
 for(let i=0;i<=n;i++){const f=i/n;chainLink(x1+(x2-x1)*f,y1+(y2-y1)*f,a,L,sc,al,i%2?'#ffe9a8':'#ffd23a',i%2)}}
/* every former serpent is now a chain along an arc */
drawSerpent=function(cx,cy,r,a0,span,sc,al,ry){ry=ry||.72;const L=16*sc,len=Math.abs(span)*r,n=Math.max(3,Math.floor(len/(L*.78)));
 g.save();g.globalCompositeOperation='lighter';g.globalAlpha=al*.55;g.strokeStyle='rgba(255,210,58,.7)';g.lineWidth=20*sc;g.lineCap='round';g.beginPath();for(let i=0;i<=24;i++){const a=a0+span*i/24;g.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r*ry)}g.stroke();g.restore();
 for(let i=0;i<=n;i++){const a=a0+span*i/n,x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r*ry,t=a+(span>0?Math.PI/2:-Math.PI/2);chainLink(x,y,Math.atan2(Math.sin(t)*ry,Math.cos(t)),L,sc,al,i%2?'#ffe9a8':'#ffd23a',i%2)}
 const ah=a0+span,hx=cx+Math.cos(ah)*r,hy=cy+Math.sin(ah)*r*ry;g.globalAlpha=al;const gr=g.createRadialGradient(hx,hy,1,hx,hy,22*sc);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.4,'rgba(255,233,168,.8)');gr.addColorStop(1,'rgba(201,162,255,0)');g.fillStyle=gr;g.beginPath();g.arc(hx,hy,22*sc,0,6.28);g.fill();
 g.fillStyle='#fff';g.save();g.translate(hx,hy);g.rotate(T*6);g.beginPath();for(let q=0;q<8;q++){const b=q/8*6.283,rr=q%2?4*sc:10*sc;g.lineTo(Math.cos(b)*rr,Math.sin(b)*rr)}g.fill();g.restore();g.globalAlpha=1};
FX2.ichain=(o,p,a)=>{const e=Math.min(1,p*3.5),x=o.x+(o.tx-o.x)*e,y=o.y+(o.ty-o.y)*e;chainLine(o.x,o.y,x,y,.85,a,1);if(e>=1){const gr=g.createRadialGradient(o.tx,o.ty,1,o.tx,o.ty,34);gr.addColorStop(0,`rgba(255,255,255,${a})`);gr.addColorStop(1,'rgba(201,162,255,0)');g.fillStyle=gr;g.beginPath();g.arc(o.tx,o.ty,34,0,6.28);g.fill()}};
FX2.ilink=(o,p,a)=>chainLink(o.x,o.y,o.a+p*4,14,.7,a*.9,'#ffe9a8');
FX2.istep=(o,p,a)=>{chainLink(o.x,o.y,T*2+o.x*.01,15,.75,a*.85,'#ffd23a');chainLink(o.x+9,o.y+2,T*2+1.57,15,.75,a*.85,'#c9a2ff',1)};
FX2.iflare=(o,p,a)=>{const r=o.r*(.5+p*.8);g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(o.x,o.y,1,o.x,o.y,r);gr.addColorStop(0,`rgba(255,255,255,${.9*a})`);gr.addColorStop(.35,`rgba(255,220,120,${.6*a})`);gr.addColorStop(1,'rgba(138,90,255,0)');g.fillStyle=gr;g.beginPath();g.arc(o.x,o.y,r,0,6.28);g.fill();
 g.strokeStyle=`rgba(255,255,255,${a})`;g.lineWidth=3;for(let k=0;k<4;k++){const b=k*Math.PI/4+p;g.beginPath();g.moveTo(o.x-Math.cos(b)*r*1.2,o.y-Math.sin(b)*r*.7);g.lineTo(o.x+Math.cos(b)*r*1.2,o.y+Math.sin(b)*r*.7);g.stroke()}g.restore()};
FX2.iglass=(o,p,a)=>{o.sh=o.sh||Array.from({length:o.n},(_,i)=>({b:i/o.n*6.283+R(-.2,.2),s:R(.4,1),rot:R(0,6),w:R(8,20)}));for(const q of o.sh){const d=o.r*q.s*(.15+p*1.1),x=o.x+Math.cos(q.b)*d,y=o.y+Math.sin(q.b)*d*.7+p*p*60;g.save();g.translate(x,y);g.rotate(q.rot+p*8*q.s);g.globalAlpha=a;
 g.fillStyle=q.s>.7?'rgba(232,242,255,.85)':'rgba(201,162,255,.8)';g.beginPath();g.moveTo(0,-q.w);g.lineTo(q.w*.55,q.w*.4);g.lineTo(-q.w*.45,q.w*.6);g.closePath();g.fill();g.strokeStyle='#fff';g.lineWidth=1.2;g.stroke();g.restore()}g.globalAlpha=1};
/* Eternal Clock: giant chains crash in from the screen edges and lock everything, then shatter */
{const _dic=drawIclock;drawIclock=function(){_dic();const c=cine,t=c.t,cx=W/2,cy=H/2,S=Math.min(W,H)/600;if(c.sky||t<3.0||t>4.4)return;
 const ends=[[0,0],[W,0],[0,H],[W,H],[W/2,0],[W/2,H],[0,H/2],[W,H/2]];for(let i=0;i<ends.length;i++){const st=3.0+i*.06,e=Math.max(0,Math.min(1,(t-st)/.22));if(e<=0)continue;const[ex,ey]=ends[i];
  const al=t>3.9?Math.max(0,1-(t-3.9)/.5):1;const sh=t>3.9?(t-3.9)*60:0;chainLine(ex,ey,ex+(cx-ex)*e+R(-sh,sh),ey+(cy-ey)*e+R(-sh,sh),2.2*S,al,1)}
 if(t>3.25&&t<3.9){g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(cx,cy,2,cx,cy,140*S);gr.addColorStop(0,'rgba(255,255,255,.9)');gr.addColorStop(1,'rgba(255,210,58,0)');g.fillStyle=gr;g.beginPath();g.arc(cx,cy,140*S,0,6.28);g.fill();g.restore();kcap('LOCKED IN TIME','',3.25,3.9,'#ffd23a')}}}
{const _uk4=upKitCine;upKitCine=function(dt){if(cine.kind==='iclock'){const c=cine;for(let i=0;i<8;i++)if(c.t>3.0+i*.06+.2&&kOnce('ch'+i)){tone(180-i*8,.15,'square',.05,-60);noise(.12,.06,'bandpass',1800,600);shake=Math.max(shake,8)}}_uk4(dt)}}

/* v72: Eternal Clock plays in slow motion (4.8s → 6.4s) so everyone can follow it */
{const _uk5=upKitCine;upKitCine=function(dt){if(cine&&cine.kind==='iclock'){cine.t-=dt*.25;dt*=.75}_uk5(dt)}}

/* ================= v73: SKY versions of every Infinity move (used while flying) ================= */
const iFly=()=>!!(P.fly||(P.form&&P.form.fly));const skyY=()=>P.y-Math.max(60,(P.z||0)+40);
FX2.icrater=(o,p,a)=>{const r=o.r*(.6+.4*Math.min(1,p*4));g.save();g.globalAlpha=a*.85;g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(o.x,o.y,1,o.x,o.y,r);gr.addColorStop(0,'rgba(255,255,255,.9)');gr.addColorStop(.4,'rgba(255,210,58,.6)');gr.addColorStop(1,'rgba(138,90,255,0)');g.fillStyle=gr;g.beginPath();g.ellipse(o.x,o.y,r,r*.5,0,0,6.28);g.fill();
 g.fillStyle='rgba(255,255,255,.9)';g.beginPath();for(let q=0;q<10;q++){const b=q/10*6.283+o.rot,rr=q%2?r*.18:r*.55;g.lineTo(o.x+Math.cos(b)*rr,o.y+Math.sin(b)*rr*.5)}g.fill();g.restore()};
FX2.ipillar=(o,p,a)=>{const w=o.w*(1-p*.5);g.save();g.globalCompositeOperation='lighter';const gr=g.createLinearGradient(o.x-w,0,o.x+w,0);gr.addColorStop(0,'rgba(138,90,255,0)');gr.addColorStop(.5,`rgba(255,240,200,${.9*a})`);gr.addColorStop(1,'rgba(138,90,255,0)');g.fillStyle=gr;g.fillRect(o.x-w,o.y-700,w*2,700);
 g.fillStyle=`rgba(255,255,255,${a})`;g.fillRect(o.x-w*.18,o.y-700,w*.36,700);g.restore();FX2.iechoring({x:o.x,y:o.y,r:o.w*2.2},p,a)};
const ISKY=[],IFALL=[];
{const _r4=runAct2;runAct2=function(a,id,dmgBase,src,face){if(id!=='infinity'||!iFly()||!['iouro','iecho','imob','ihall','iclock'].includes(a.k))return _r4.apply(this,arguments);const dmg=(a.d||0)*dmgBase,sy=skyY();
 switch(a.k){
 case'iouro':{const ts=targets().filter(m=>!m.dead&&D(m.x,m.y,P.x,P.y)<300).sort((p,q)=>D(p.x,p.y,P.x,P.y)-D(q.x,q.y,P.x,P.y)).slice(0,3);const pts=ts.length?ts.map(m=>({x:m.x,y:m.y})):[{x:P.x+Math.cos(face)*120,y:P.y+Math.sin(face)*90+30}];
  ICNT2++;for(const q of pts){addFx({k:'ichain',x:P.x,y:sy,tx:q.x,ty:q.y,dur:.6})}tone(1600,.08,'square',.015,-300);noise(.1,.04,'highpass',3000,800);
  after(.18,()=>{ts.forEach(m=>{if(!m.dead)dealDmg(m,dmg,Math.atan2(m.y-P.y,m.x-P.x),150,{},src)});for(const q of pts){addFx({k:'icrater',x:q.x,y:q.y+8,r:70,rot:R(0,6),dur:1.1});addFx({k:'iflare',x:q.x,y:q.y,r:80,dur:.3});iSpark(q.x,q.y,12,240)}shake=Math.max(shake,5)});
  if(ICNT2%3===0&&ts[0]){const m=ts[0];addFx({k:'icoil',x:m.x,y:m.y-10,r:Math.max(46,(m.r||30)+26),a0:face,dur:.85});after(.6,()=>{circHit(m.x,m.y,80,dmg*1.3,170,{stun:.7},src);addFx({k:'iflare',x:m.x,y:m.y-10,r:120,dur:.3});addFx({k:'icrater',x:m.x,y:m.y+8,r:110,rot:0,dur:1.3});iSpark(m.x,m.y,22,320);shake=Math.max(shake,9);flash=Math.max(flash,.15)})}
  if(!pts.length)return true;return true}
 case'iecho':{const c=aimPt(420);ISKY.push({x:c.x,y:c.y,r:a.r,t:0,n:0,next:.35,dmg:dmg*.52,src});addFx({k:'iportal',x:c.x,y:c.y-190,r:a.r*.6,dur:3.8});addFx({k:'iechoring',x:c.x,y:c.y,r:a.r,dur:3.6});doCallout('✦ SKY · FALLING ECHO','#c9a2ff');tone(330,.4,'sine',.05,-60);return true}
 case'imob':{for(let i=0;i<a.n;i++)IFALL.push({i,n:a.n,t:0,dly:i*.04,dmg,src,ph:0});addFx({k:'iflare',x:P.x,y:sy,r:160,dur:.4});doCallout('✦ SKY · STARFALL RIBBON','#ffe9a8');SFX2.infinity(1.1);flash=Math.max(flash,.2);return true}
 case'ihall':{P.di=Math.max(P.di||0,1.5);P.inv=Math.max(P.inv||0,1.5);after(.02,()=>doCallout('✦ SKY · SKY MIRRORS','#e8f2ff'));tone(1500,.6,'sine',.03,-900);const N=8,pts=[];
  for(let i=0;i<N;i++){const b=i/N*6.283;pts.push({x:P.x+Math.cos(b)*230,y:sy-90+Math.sin(b)*70})}
  for(const q of pts)addFx({k:'ihall',x:q.x,y:q.y+20,r:70,dur:1.9});
  after(.5,()=>{for(const q of pts){const tg=targets().filter(m=>!m.dead&&D(m.x,m.y,P.x,P.y)<a.r*1.3).sort(()=>Math.random()-.5)[0];const tx=tg?tg.x:P.x+R(-120,120),ty=tg?tg.y:P.y+R(-60,80);q.tx=tx;q.ty=ty;addFx({k:'ichain',x:q.x,y:q.y,tx,ty,dur:.8});addFx({k:'imirror',x:q.x,y:q.y,b:Math.atan2(ty-q.y,tx-q.x),dur:.9})}noise(.25,.05,'highpass',4000,1500)});
  after(1,()=>{for(const q of pts){circHit(q.tx,q.ty,a.r*.35,dmg*.22,240,{stun:.4},src);addFx({k:'icrater',x:q.tx,y:q.ty+6,r:80,rot:R(0,6),dur:1.2});addFx({k:'iglass',x:q.tx,y:q.ty-10,r:110,n:12,dur:1.4})}circHit(P.x,P.y,a.r,dmg*.35,380,{stun:.6},src);addFx({k:'iflare',x:P.x,y:P.y,r:a.r,dur:.45});shake=Math.max(shake,16);flash=Math.max(flash,.45);hitStop=Math.max(hitStop,.05);IGLOW=Math.max(IGLOW,.55);SND3.boom()});return true}
 case'iclock':{if(!startKitCine('iclock',4.8,{dmg,src,r:a.r,sky:1}))return false;return true}}
 return _r4.apply(this,arguments)}}
function skyTick(dt){
 for(let i=ISKY.length-1;i>=0;i--){const e=ISKY[i];e.t+=dt;if(e.t>=e.next){const f=Math.pow(.5,e.n);circHit(e.x,e.y,e.r*(1-e.n*.08),e.dmg*f,120+200*f,{stun:.25},e.src);addFx({k:'ipillar',x:e.x,y:e.y,w:e.r*.35*(f*.6+.4),dur:.6});
   if(e.n<4)for(const m of targets().filter(m=>!m.dead&&D(m.x,m.y,e.x,e.y)<e.r*1.5).slice(0,3)){addFx({k:'ichain',x:e.x,y:e.y-190,tx:m.x,ty:m.y-10,dur:.6});if(!m.boss&&!m.isDragon&&!m.pvp){const d=D(m.x,m.y,e.x,e.y)||1;m.x+=(e.x-m.x)/d*Math.min(d,45);m.y+=(e.y-m.y)/d*Math.min(d,45)}}
   iSpark(e.x,e.y,Math.round(18*f)+4,300*f+60);tone(500*Math.pow(.84,e.n),.3,'sine',.05*f+.012,-150);if(e.n===0){shake=Math.max(shake,12);flash=Math.max(flash,.3);IGLOW=Math.max(IGLOW,.45)}e.n++;e.next+=.46;if(e.n>=7)ISKY.splice(i,1)}}
 for(let i=IFALL.length-1;i>=0;i--){const s=IFALL[i];s.t+=dt;if(s.t<s.dly)continue;const t=s.t-s.dly;let x,y;
  if(t<.9){const u=s.i/s.n*6.283+t*7,h=t/.9;x=P.x+Math.cos(u)*(50+20*Math.sin(u*2));y=P.y+40-h*200+Math.sin(u)*18;s.lx=x;s.ly=y}
  else if(t<1.4){if(s.ph===0){s.ph=1;const ts=targets().filter(m=>!m.dead&&D(m.x,m.y,P.x,P.y)<520);const m=ts.length?ts[s.i%ts.length]:null;s.tx=m?m.x+R(-14,14):P.x+R(-220,220);s.ty=m?m.y:P.y+R(-120,160);s.sx=s.tx+R(-60,60);s.sy=s.ty-520}
   const k=(t-.9)/.5;x=s.sx+(s.tx-s.sx)*k*k;y=s.sy+(s.ty-s.sy)*k*k;if(Math.random()<.5)addFx({k:'ilink',x,y,a:1.57,dur:.35})}
  else if(t<2.1){if(s.ph===1){s.ph=2;circHit(s.tx,s.ty,55,s.dmg,120,{},s.src);addFx({k:'icrater',x:s.tx,y:s.ty+6,r:55,rot:R(0,6),dur:1});iSpark(s.tx,s.ty,6,200);if(s.i%4===0){tone(200,.12,'square',.03,-80);shake=Math.max(shake,4)}}
   const k=(t-1.4)/.7;x=s.tx+(P.x-s.tx)*k;y=s.ty+(skyY()-s.ty)*k-Math.sin(k*Math.PI)*120}
  else{IFALL.splice(i,1);continue}
  s.x=x;s.y=y;if(Math.random()<.5)part(x,y,R(-15,15),R(-15,15),.3,s.ph===2?'#c9a2ff':'#ffe9a8',3)}}
{const _dP3=drawP;drawP=function(){_dP3.apply(this,arguments);try{for(const s of IFALL)if(s.x!==undefined&&s.t>=s.dly)VIS3.ishard({x:s.x,y:s.y},s.ph===1?1.57:s.t*6)}catch(e){}}}
{const _u3=update;update=function(dt){_u3(dt);try{if(gameOn)skyTick(dt)}catch(e){console.warn(e)}}}
/* Midnight version of the Eternal Clock: bell at 12, chains + stars rain from the TOP only */
{const _dic2=drawIclock;drawIclock=function(){const c=cine;_dic2();if(!c.sky)return;const tt=c.t;
 const cx=W/2,cy=H/2,S=Math.min(W,H)/600;
 if(tt>1.3&&tt<2.6){const p=(tt-1.3)/1.3;g.save();g.globalAlpha=Math.min(1,p*4,(1-p)*4);g.font=`900 ${Math.round(64*S)}px Georgia,serif`;g.textAlign='center';g.fillStyle='#fff3c4';g.shadowColor='#ffd23a';g.shadowBlur=30;g.fillText('MIDNIGHT',cx,cy-150*S);g.restore()}
 if(tt>2.6&&tt<4.4){for(let i=0;i<26;i++){const x=(i*97+tt*40)%W,y=((tt-2.6)*900+i*137)%H;g.strokeStyle='rgba(255,240,200,.8)';g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.lineTo(x-14,y-46);g.stroke();C(x,y,3,'#fff')}}
 if(tt>=3.0&&tt<=4.4){for(let i=0;i<9;i++){const ex=W*(i+.5)/9,st=3.0+i*.05,e=Math.max(0,Math.min(1,(tt-st)/.25));if(e<=0)continue;const al=tt>3.9?Math.max(0,1-(tt-3.9)/.5):1,sh=tt>3.9?(tt-3.9)*60:0;chainLine(ex,0,ex+(cx-ex)*e*.85+R(-sh,sh),cy*e+R(-sh,sh),2*S,al,1)}
  if(tt>3.25&&tt<3.9){g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(cx,cy,2,cx,cy,140*S);gr.addColorStop(0,'rgba(255,255,255,.9)');gr.addColorStop(1,'rgba(255,210,58,0)');g.fillStyle=gr;g.beginPath();g.arc(cx,cy,140*S,0,6.28);g.fill();g.restore();kcap('LOCKED IN TIME','',3.25,3.9,'#ffd23a')}}}}
{const _uk6=upKitCine;upKitCine=function(dt){if(cine&&cine.kind==='iclock'&&cine.sky){const c=cine;for(let i=0;i<3;i++)if(c.t>1.3+i*.35&&kOnce('bell'+i)){tone(392,1.6,'sine',.07,-6);tone(784,1.2,'triangle',.03,-10);tone(196,1.8,'sine',.05,-3)}}_uk6(dt)}}
/* skill bar shows the SKY names while flying */
{const GN=['Endless Echo','Möbius Ribbon','Hall of Mirrors','Eternal Clock'],SN=['✦ Falling Echo','✦ Starfall Ribbon','✦ Sky Mirrors','✦ Midnight Clock'];let was=null;
 const _u4=update;update=function(dt){_u4(dt);try{const f=iFly();if(f!==was){was=f;ITEMS.infinity.sk.forEach((s,i)=>s.n=(f?SN:GN)[i])}}catch(e){}}}
