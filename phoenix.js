/* Dragon Sea — v53: Phoenix Fruit (mythic), Phoenix awakening (Ember Sanctum trial, Phoenix Form, Supernova), team fruit combos */
ELMAP.phoenix='phoenix';ELC.phoenix='#ffb02e';
const PHX_COL=['#fff6c8','#ffd23a','#ffb02e','#ff7a2a','#ff3d1f'];
Object.assign(ITEMS,{phoenix:{type:'fruit',name:'Phoenix Fruit',rar:'mythic',col:'#ff9a2a',el:'phoenix',b:24,cd:.4,
 desc:'A legendary bird of fire. Burning feathers, healing flames, and once every 3 minutes you rise again from defeat. Awakens at Lv 60.',
 m1:{k:'pclaw',rg:72,w:1.25,d:1.05,kb:120,eff:{burn:1}},m1d:'Flame claw: glowing slashes that leave fire trails.',
 sk:[{n:'Blazing Feathers',cd:5,m:0,desc:'Throw a fan of 9 burning feathers.',a:[{k:'pfeath',n:9,spread:1.15,spd:760,r:11,d:.72,life:.62,eff:{burn:2}}]},
  {n:'Phoenix Dive',cd:8,m:10,desc:'Fly up and dive-bomb your aim, leaving a field of fire.',a:[{k:'pdive',max:430,r:175,d:3.6,kb:600,eff:{burn:3}}]},
  {n:'Healing Flame',cd:14,m:20,desc:'A pillar of golden fire heals you and friends nearby and burns enemies.',a:[{k:'pheal',r:240,d:1.7,h:.2,eff:{burn:2}}]},
  {n:'Sun Wing',cd:10,m:35,desc:'Sweep a giant wing of fire that throws enemies far away.',a:[{k:'pwing',rg:310,w:1.15,d:2.9,kb:1050,eff:{burn:3,slow:2}}]}]}});
ITEMS.phoenix.moves=4;FRUITS.push('phoenix');
FP.phoenix=[['Rebirth','Once every 3 minutes, rise again with half health instead of being defeated'],['Fear of Water','Take 10% more damage while sailing']];
{const _im=inMul;inMul=function(e){return _im(e)*(fp('phoenix')&&P.sail?1.1:1)}}
FLY.phoenix={n:'Wings of Fire',m:30,dur:10,cd:8,spd:1.8,desc:'Fly on blazing wings for 10 seconds, dropping embers.'};
SFX2.phoenix=b=>{noise(.3*b,.07*b,'bandpass',1200,500);tone(520,.25*b,'triangle',.035*b,400);tone(1040,.18*b,'sine',.02*b,600,.05)};
BURST2.phoenix=(x,y,r,big)=>{addFx({k:'flames',x,y,r:r*.5,dur:.55,n:big?9:5});addFx({k:'pnova',x,y,r:r*1.1,dur:.5});for(let i=0;i<(big?26:12);i++){const a=R(0,6.28),s=R(80,260);part(x,y,Math.cos(a)*s,Math.sin(a)*s-60,.6,pick(PHX_COL),R(3,8))}};
const pAwk=()=>!!save.pawk;
const pAwkN=()=>{if(!save.pawk)return 0;if(save.pawkN===undefined)save.pawkN=1;return save.pawkN};
/* ---------- drawing: the phoenix bird ---------- */
function drawPhoenix(x,y,s,face,t,o){o=o||{};const fl=Math.sin(t*(o.fast?14:8)),dir=Math.cos(face)<0?-1:1;g.save();g.translate(x,y);g.scale(s*dir,s);
 const gl=g.createRadialGradient(0,0,4,0,0,110);gl.addColorStop(0,'rgba(255,220,120,.55)');gl.addColorStop(1,'rgba(255,120,40,0)');g.fillStyle=gl;g.fillRect(-120,-120,240,240);
 for(let i=0;i<5;i++){const k=i/4,ang=Math.PI*.95+(k-.5)*.7+Math.sin(t*5+i)*.08;g.strokeStyle=PHX_COL[i];g.lineWidth=7-i;g.lineCap='round';g.beginPath();g.moveTo(-10,6);g.quadraticCurveTo(Math.cos(ang)*50,Math.sin(ang)*30+20,Math.cos(ang)*92,Math.sin(ang)*40+38+Math.sin(t*6+i)*6);g.stroke()}
 for(const sd of[-1,1]){g.save();g.scale(1,sd);const up=fl*.55*sd;g.rotate(-.35+up*.6);const wg=g.createLinearGradient(0,0,0,-90);wg.addColorStop(0,'#ff7a2a');wg.addColorStop(.6,'#ffb02e');wg.addColorStop(1,'#fff6c8');g.fillStyle=wg;
  g.beginPath();g.moveTo(-6,-4);g.bezierCurveTo(-20,-60,10,-95,48,-100);g.bezierCurveTo(30,-78,40,-62,62,-58);g.bezierCurveTo(40,-48,46,-34,58,-26);g.bezierCurveTo(30,-22,20,-10,12,-2);g.closePath();g.fill();
  g.strokeStyle='rgba(255,246,200,.7)';g.lineWidth=1.5;for(let k=0;k<4;k++){g.beginPath();g.moveTo(0,-6);g.quadraticCurveTo(14+k*8,-40-k*10,28+k*9,-62-k*8);g.stroke()}g.restore()}
 const bg=g.createRadialGradient(4,-4,2,0,0,26);bg.addColorStop(0,'#fff6c8');bg.addColorStop(.5,'#ffb02e');bg.addColorStop(1,'#ff5a1f');g.fillStyle=bg;g.beginPath();g.ellipse(0,0,26,15,-.15,0,6.28);g.fill();
 g.fillStyle='#ffcf5a';g.beginPath();g.arc(26,-10,11,0,6.28);g.fill();g.fillStyle='#ff7a2a';for(let k=0;k<3;k++){g.beginPath();g.moveTo(22+k*3,-18);g.quadraticCurveTo(14+k*6,-36-k*4+Math.sin(t*9+k)*3,10+k*7,-30);g.lineTo(26,-16);g.fill()}
 g.fillStyle='#7a3a0a';g.beginPath();g.moveTo(35,-11);g.lineTo(46,-7);g.lineTo(35,-5);g.fill();g.fillStyle=o.boss?'#ff2a2a':'#2a1a4a';g.beginPath();g.arc(29,-12,2.6,0,6.28);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(30,-13,1,0,6.28);g.fill();
 g.restore();if(Math.random()<.6)part(x+R(-30,30)*s,y+R(-10,20)*s,R(-40,40),R(-120,-40),.6,pick(PHX_COL),R(3,6)*s)}
FX2.pnova=(o,p,a)=>{g.strokeStyle=`rgba(255,${200-p*80|0},90,${a})`;g.lineWidth=10*a+2;g.beginPath();g.ellipse(o.x,o.y,o.r*p,o.r*p*.7,0,0,6.28);g.stroke();g.strokeStyle=`rgba(255,246,200,${a*.8})`;g.lineWidth=3;g.beginPath();g.ellipse(o.x,o.y,o.r*p*.8,o.r*p*.56,0,0,6.28);g.stroke()};
FX2.ppillar=(o,p,a)=>{const w=o.r*(.35+.2*Math.sin(p*20)),h=360*Math.min(1,p*4);const gr=g.createLinearGradient(0,o.y-h,0,o.y);gr.addColorStop(0,'rgba(255,246,200,0)');gr.addColorStop(.4,`rgba(255,215,90,${.6*a})`);gr.addColorStop(1,`rgba(255,140,40,${.8*a})`);g.fillStyle=gr;g.beginPath();g.ellipse(o.x,o.y-h/2,w*.5,h/2,0,0,6.28);g.fill();
 g.fillStyle=`rgba(255,240,170,${.35*a})`;g.beginPath();g.ellipse(o.x,o.y,o.r,o.r*.7,0,0,6.28);g.fill();for(let k=0;k<3;k++){const yy=o.y-((p*3+k/3)%1)*h;g.fillStyle=`rgba(255,255,255,${.7*a})`;C(o.x+Math.sin(p*30+k*2)*w*.3,yy,4,g.fillStyle)}};
FX2.pwingfx=(o,p,a)=>{for(let k=0;k<3;k++){const r=o.rg*(.45+p*.6)-k*22;g.strokeStyle=PHX_COL[k+1];g.globalAlpha=a*(1-k*.25);g.lineWidth=18-k*5;g.beginPath();g.arc(o.x,o.y,Math.max(10,r),o.ang-o.w,o.ang+o.w);g.stroke()}g.globalAlpha=1;for(let i=0;i<4;i++){const b=o.ang+R(-o.w,o.w),r=o.rg*(.4+p*.6);part(o.x+Math.cos(b)*r,o.y+Math.sin(b)*r,Math.cos(b)*120,Math.sin(b)*120,.4,pick(PHX_COL),5)}};
FX2.pfield=(o,p,a)=>{g.globalAlpha=Math.min(1,a*1.6)*.75;for(let k=0;k<7;k++){const b=k/7*6.28+o.t*.8,r=o.r*.55;const x=o.x+Math.cos(b)*r,y=o.y+Math.sin(b)*r*.7,h=18+10*Math.sin(o.t*12+k);const gr=g.createLinearGradient(0,y-h,0,y);gr.addColorStop(0,'rgba(255,246,200,0)');gr.addColorStop(1,'#ff7a2a');g.fillStyle=gr;g.beginPath();g.ellipse(x,y-h/2,7,h/2,0,0,6.28);g.fill()}g.fillStyle='rgba(255,120,40,.22)';g.beginPath();g.ellipse(o.x,o.y,o.r,o.r*.7,0,0,6.28);g.fill();g.globalAlpha=1};
FX2.pclawfx=(o,p,a)=>{for(let k=0;k<3;k++){g.strokeStyle=PHX_COL[k];g.globalAlpha=a;g.lineWidth=7-k*2;g.beginPath();g.arc(o.x,o.y,o.r-k*7,o.a-o.w*.6+p*.5,o.a+o.w*.6+p*.5);g.stroke()}g.globalAlpha=1};
VIS3.pfeather=(p,a)=>{g.save();g.translate(p.x,p.y);g.rotate(a);const gr=g.createLinearGradient(-18,0,10,0);gr.addColorStop(0,'rgba(255,90,30,0)');gr.addColorStop(.5,'#ff7a2a');gr.addColorStop(1,'#fff6c8');g.fillStyle=gr;g.beginPath();g.moveTo(12,0);g.quadraticCurveTo(0,-7,-18,0);g.quadraticCurveTo(0,7,12,0);g.fill();g.strokeStyle='#fff6c8';g.lineWidth=1;g.beginPath();g.moveTo(10,0);g.lineTo(-14,0);g.stroke();g.restore();if(Math.random()<.5)part(p.x,p.y,R(-30,30),R(-30,30),.3,pick(PHX_COL),3)};
VIS3.pfire=(p,a)=>{const gr=g.createRadialGradient(p.x,p.y,1,p.x,p.y,p.r*2.2);gr.addColorStop(0,'#fff6c8');gr.addColorStop(.4,'#ffb02e');gr.addColorStop(1,'rgba(255,90,30,0)');g.fillStyle=gr;g.fillRect(p.x-p.r*2.3,p.y-p.r*2.3,p.r*4.6,p.r*4.6);for(let i=0;i<2;i++)part(p.x,p.y,-Math.cos(a)*R(60,140)+R(-30,30),-Math.sin(a)*R(60,140)+R(-30,30),.35,pick(PHX_COL),R(3,6))};
/* fire fields left by dives */
const PFIELD=[];
/* ---------- moves ---------- */
const PF_M1={k:'proj',spd:720,r:15,d:1.45,life:.7,boom:72,vis:'pfire',eff:{burn:2},col:'#ffb02e'};
const PF_SK=[
 {n:'Solar Barrage',cd:6,m:0,desc:'Call down a rain of 14 sun-fire bolts around your aim.',a:[{k:'pbarr',n:14,r:330,d:1.5}]},
 {n:'Firestorm Dive',cd:8,m:0,desc:'A huge flaming dive that shakes the ground.',a:[{k:'pdive',max:540,r:250,d:5.6,kb:800,eff:{burn:4},big:1}]},
 {n:'Rebirth Blaze',cd:16,m:0,desc:'Burst into holy fire: heal 35% for you and nearby friends and blast enemies.',a:[{k:'pheal',r:330,d:3.2,h:.35,eff:{burn:3},big:1}]},
 {n:'Supernova',cd:45,m:0,desc:'ULTIMATE · Cutscene: rise into the sky and crash down as a new sun.',a:[{k:'psuper',r:560,d:15}]}];
{const _r2=runAct2;runAct2=function(a,id,dmgBase,src,face,col){if(_r2.apply(this,arguments))return true;const dmg=(a.d||0)*dmgBase;
 switch(a.k){
 case'pclaw':{runAct({...a,k:'melee'},id,dmgBase,src);addFx({k:'pclawfx',x:P.x,y:P.y,a:face,r:a.rg,w:a.w,dur:.24});for(let i=0;i<5;i++){const b=face+R(-.6,.6);part(P.x+Math.cos(b)*a.rg*.7,P.y+Math.sin(b)*a.rg*.7,Math.cos(b)*60,-R(40,120),.45,pick(PHX_COL),R(3,6))}return true}
 case'pfeath':{for(let i=0;i<a.n;i++){const b=face+(i/(a.n-1)-.5)*a.spread;proj.push({x:P.x+Math.cos(b)*18,y:P.y-6+Math.sin(b)*18,vx:Math.cos(b)*a.spd,vy:Math.sin(b)*a.spd,a:b,r:a.r,dmg,kb:110,hit:new Set(),life:a.life,l0:a.life,eff:a.eff,vis:'pfeather',col:'#ffb02e',own:1,src,el:'phoenix'})}
  addFx({k:'pnova',x:P.x,y:P.y,r:90,dur:.35});setPose('cast',.25);SFX2.phoenix(1.2);return true}
 case'pdive':{const c=aimPt(a.max);P.leap={sx:P.x,sy:P.y,tx:c.x,ty:c.y,t:0,dur:a.big?.8:.65,a:{r:a.r,kb:a.kb,eff:a.eff},dmg,col:'#ffb02e',src,el:'phoenix',ddive:1};P.di=a.big?.9:.75;pfx.push({x:c.x,y:c.y,r:a.r,t:0,dur:P.leap.dur,col:'#ffb02e'});SFX2.phoenix(1.5);
  after(P.leap.dur,()=>{addFx({k:'pnova',x:P.x,y:P.y,r:a.r*1.4,dur:.6});addFx({k:'shock',x:P.x,y:P.y,r:a.r*1.3,dur:.5});BURST2.phoenix(P.x,P.y,a.r,1);PFIELD.push({x:P.x,y:P.y,r:a.r*.8,t:0,dur:a.big?4:3,tk:0,dmg:dmg*.12,src});addFx({k:'pfield',x:P.x,y:P.y,r:a.r*.8,dur:a.big?4:3});flash=Math.max(flash,a.big?.35:.15);shake=Math.max(shake,a.big?18:11);SND3.boom();if(a.big)hitStop=Math.max(hitStop,.08)});return true}
 case'pheal':{const h=Math.round(maxHp()*a.h);P.hp=Math.min(maxHp(),P.hp+h);text(P.x,P.y-56,'+'+h,'#7dff8a',18);circHit(P.x,P.y,a.r,dmg,260,a.eff,src);addFx({k:'ppillar',x:P.x,y:P.y,r:a.r*.55,dur:1.1});addFx({k:'pnova',x:P.x,y:P.y,r:a.r,dur:.7});if(a.big){addFx({k:'shock',x:P.x,y:P.y,r:a.r*1.2,dur:.6});flash=Math.max(flash,.3)}
  for(let i=0;i<30;i++)part(P.x+R(-a.r*.4,a.r*.4),P.y+R(-20,20),R(-30,30),-R(120,360),.9,pick(['#fff6c8','#ffd23a','#9be15d']),R(3,7));if(typeof mpParty==='function'&&inParty())mpParty({t:'phh',x:P.x,y:P.y,r:a.r,h:a.h});tone(660,.5,'sine',.05,300);tone(990,.6,'sine',.035,200,.1);shake=Math.max(shake,6);return true}
 case'pwing':{for(const m of targets()){const d=D(P.x,P.y,m.x,m.y),an=Math.atan2(m.y-P.y,m.x-P.x);if(d<a.rg+m.r&&Math.abs(AD(an,face))<a.w)dealDmg(m,dmg,an,a.kb,a.eff,src)}addFx({k:'pwingfx',x:P.x,y:P.y,ang:face,rg:a.rg,w:a.w,dur:.5});addFx({k:'shock',x:P.x+Math.cos(face)*a.rg*.5,y:P.y+Math.sin(face)*a.rg*.5,r:a.rg*.7,dur:.4});setPose('cast',.35);SND4.gust();SFX2.phoenix(1.4);shake=Math.max(shake,9);return true}
 case'pbarr':{const c=aimPt(380);for(let i=0;i<a.n;i++){const x=c.x+R(-a.r,a.r)*.8,y=c.y+R(-a.r,a.r)*.6,dl=.2+i*.09;pfx.push({x,y,r:70,t:0,dur:dl+.25,col:'#ffd23a'});after(dl+.25,()=>{circHit(x,y,72,dmg,180,{burn:3},src);addFx({k:'pnova',x,y,r:110,dur:.35});BURST2.phoenix(x,y,60,0);shake=Math.max(shake,5);if(i%3===0)SND3.boom()})}
  doCallout('SOLAR BARRAGE','#ffd23a');return true}
 case'psuper':{startKitCine('phxult',4.6,{dmg,src,r:a.r,cx:P.x,cy:P.y});return true}}
 return false}}
/* phoenix form */
{const _sf=startForm;startForm=function(id,dur){if(id!=='phoenix')return _sf(id,dur);const it=ITEMS.phoenix;if(!it._sk){it._sk=it.sk;it._m1=it.m1;it._cd=it.cd}P.form={id,t:dur,dur,fly:1,awk:1};it.sk=PF_SK;it.m1=PF_M1;it.cd=.32;P.sail=0;P.fly=null;window.pformSafe={x:P.x,y:P.y};for(let i=0;i<4;i++)P.cd['phoenix'+i]=0}}
{const _ef=endForm;endForm=function(){const was=P.form&&P.form.id==='phoenix';_ef();if(!was)return;for(let i=0;i<4;i++)P.cd['phoenix'+i]=0;P.z=0;P.cd.phxT=T+40*cdMul();
 if(!walk(P.x,P.y,1)){if(water(P.x,P.y)){boat.x=P.x;boat.y=P.y;boat.vx=boat.vy=0;P.sail=1}else if(window.pformSafe){P.x=pformSafe.x;P.y=pformSafe.y}}BURST2.phoenix(P.x,P.y,140,1)}}
function phTransform(){if(P.dead||cine||isOpen())return;if(!pAwk()){text(P.x,P.y-50,'Awaken the Phoenix at the Ember Sanctum (Lv 60)','#ffb0a0',14);return}if(P.form&&P.form.id==='phoenix'){text(P.x,P.y-50,'Already transformed','#ccc',13);return}
 const cd=(P.cd.phxT||0)-T;if(cd>0){text(P.x,P.y-50,'Phoenix Form recharging '+cd.toFixed(0)+'s','#ccc',13);return}if(P.form)endForm();
 startForm('phoenix',22);doCallout('PHOENIX FORM','#ffb02e');flash=.9;shake=Math.max(shake,18);hitStop=.12;SFX2.phoenix(2);SND3.boom();tone(60,1.4,'sawtooth',.06,40);
 addFx({k:'shock',x:P.x,y:P.y,r:360,dur:.7});addFx({k:'ppillar',x:P.x,y:P.y,r:120,dur:1.2});for(let i=0;i<90;i++){const b=i/90*6.28;part(P.x,P.y,Math.cos(b)*R(200,560),Math.sin(b)*R(150,380),.9,pick(PHX_COL),R(4,10))}}
{const _kt=kTransform;kTransform=function(){if(save.eq.fruit==='phoenix')return phTransform();return _kt.apply(this,arguments)}}
{const _ds=drawP;drawP=function(){if(P.form&&P.form.id==='phoenix'&&!P.dead&&!P.sail){const ok=!(P.inv>0&&Math.floor(T*20)%2);g.globalAlpha=ok?1:.55;shd(P.x,P.y+14,40,10);drawPhoenix(P.x,P.y-46-(P.z||0),1.05,P.face,T,{fast:P.moving});g.globalAlpha=1;return}
 _ds.apply(this,arguments);if(save.eq.fruit==='phoenix'&&!P.dead&&!P.form){if(Math.random()<.25)part(P.x+R(-10,10),P.y+R(-14,4),R(-15,15),-R(30,70),.5,pick(PHX_COL),R(2,4))}}}
/* awakened moves unlock one per raid clear */
{const _as=awkSet;awkSet=function(){if(save.eq.fruit==='phoenix'&&P.form&&P.form.id==='phoenix')return{f:'phoenix',sk:PF_SK};return _as.apply(this,arguments)}}
{const _al=awkLocked;awkLocked=function(f,i){if(f==='phoenix')return !(typeof ADM!=='undefined'&&ADM.moves)&&i>=pAwkN();return _al.apply(this,arguments)}}
AWK_RAID_NAME.phoenix='raid';
{const _rw=raidWin;raidWin=function(){_rw.apply(this,arguments);if(save.pawk&&pAwkN()<4){save.pawkN=pAwkN()+1;setTimeout(()=>banner('🔥 New Phoenix Form move!',PF_SK[save.pawkN-1].n+' unlocked'),2500);store()}}}
/* Rebirth */
{const _dp=dieP;dieP=function(){if(save.eq.fruit==='phoenix'&&!(typeof MP!=='undefined'&&MP.duel)&&Date.now()-(save.phxR||0)>180000){save.phxR=Date.now();P.dead=0;P.hp=Math.round(maxHp()*.5);P.inv=2;P.di=1.2;
  doCallout('REBIRTH!','#ffd23a');addFx({k:'ppillar',x:P.x,y:P.y,r:140,dur:1.4});addFx({k:'shock',x:P.x,y:P.y,r:300,dur:.7});BURST2.phoenix(P.x,P.y,200,1);circHit(P.x,P.y,260,(ITEMS.phoenix.b*dmgMul('phoenix'))*2.5,500,{burn:3},{id:'phoenix',sk:1});flash=1;shake=20;tone(70,1.6,'sawtooth',.07,50);SFX2.phoenix(2);store();return}
 if(PHT)phtFail();return _dp.apply(this,arguments)}}
/* friends' healing flames */
{const _rv=mpRecv;mpRecv=function(code,d){if(d&&d.t==='pb'&&d.m&&(d.m.t==='phh'||d.m.t==='cb'||d.m.t==='cbx')){if(isHost()&&MP.members[code])mpBroadcast({t:'pb',fr:code,m:d.m},code);else if(MP.host!==code)return;const fr=String(d.fr||code).slice(0,8),m=d.m;
 if(m.t==='phh'){if(D(P.x,P.y,+m.x,+m.y)<(+m.r||240)+40&&!P.dead){const h=Math.round(maxHp()*Math.min(.35,+m.h||.2));P.hp=Math.min(maxHp(),P.hp+h);text(P.x,P.y-56,'+'+h+' 🔥 '+fName(fr),'#7dff8a',15);addFx({k:'ppillar',x:P.x,y:P.y,r:60,dur:.9})}}
 else cbRecv(fr,m);return}return _rv.apply(this,arguments)}}
/* fire fields tick */
function pfTick(dt){for(let i=PFIELD.length-1;i>=0;i--){const f=PFIELD[i];f.t+=dt;f.tk-=dt;if(f.tk<=0){f.tk=.3;circHit(f.x,f.y,f.r,f.dmg,0,{burn:1},f.src)}if(f.t>f.dur)PFIELD.splice(i,1)}}

/* ================= EMBER SANCTUM (quest line + trial) ================= */
const PSANC=(()=>{const I={id:IS.length,name:'Ember Sanctum',min:40,lv:'Phoenix shrine · Lv 40+',secret:0,world:0,c:[-13700,-6200],sea:'#5a2a1a',sand:'#e8b888',grass:'#a8502a',grass2:'#8a3a1a',deco:'none',npc:[],spawn:[],chest:[],dig:[],land:[],sh:[[0,0,560,420],[300,-260,200,150]]};
 I.S=I.sh.map(s=>[I.c[0]+s[0],I.c[1]+s[1],s[2],s[3]]);I.bb=[I.c[0]-560,I.c[1]-420,I.c[0]+500,I.c[1]+420];IS.push(I);return I})();
Object.assign(NPC,{ignara:{n:'Ember Sage Ignara',col:'#c84a1a',line:'The Phoenix never truly dies. Will you carry its flame?'}});
addNpc('ignara',PSANC,-260,160);
const PHF_NEED=7,PHX_LV=60,PSC={x:PSANC.c[0]+60,y:PSANC.c[1]-40};
let PHT=null;
function showSanctum(){const f=save.phf||0,q=save.phq,lv=save.lv,hasF=save.eq.fruit==='phoenix';
 open(`<h2>🔥 Ember Sanctum</h2><p>${esc(NPC.ignara.line)}</p>
 <h3>Quest · The Last Feathers ${q==='done'?'✅':''}</h3><div class="row"><div><b>Bring 7 Phoenix Feathers</b><small>${lv<40?'Come back at level 40.':'Feathers drop from bosses (30%) and every world event you clear.'}</small><div class="qbar"><i style="width:${Math.min(100,f/PHF_NEED*100)}%"></i></div></div>${q==='done'?'<span class="mut">Done</span>':f>=PHF_NEED&&lv>=40?'<button class="btn" data-c="phqDone">Give feathers</button>':`<b class="gold">${f} / ${PHF_NEED}</b>`}</div>
 <h3>Trial · Phoenix Awakening ${save.pawk?'✅':''}</h3><div class="row"><div><b>${save.pawk?'Your Phoenix is awakened':'Survive 3 waves, then defeat the Eternal Phoenix'}</b><small>${save.pawk?'Press T (or the 🔥 button) for Phoenix Form. Moves unlocked: '+pAwkN()+' / 4 — clear raids for more. Fight the Eternal Phoenix again any time for coins, Dragon Scales and a chance at the Phoenix Fruit.':'Needs level '+PHX_LV+' and the Phoenix Fruit eaten.'}</small></div>${save.pawk?(lv>=PHX_LV?'<div class="bs"><button class="btn" data-c="phTrial">Fight again</button><button class="btn alt" data-c="phWatch">Watch the awakening</button></div>':'<button class="btn alt" data-c="phWatch">Watch the awakening</button>'):lv>=PHX_LV&&hasF?'<button class="btn" data-c="phTrial">Begin the trial</button>':`<span class="mut">${lv<PHX_LV?'Lv '+PHX_LV:'Eat the Phoenix Fruit'}</span>`}</div>
 <div class="acts"><button class="btn" data-c="close">Close</button></div>`,'sanct')}
{const _on=openNpc;openNpc=function(n){if(n&&n.id==='ignara'){curNpc=n;return showSanctum()}return _on(n)}}
const phtPool=()=>{const a=Object.keys(EN).filter(t=>{const e=EN[t];return!e.boss&&!e.sea&&!e.world&&!e.duel&&!e.title&&e.lv<=save.lv+2}).sort((x,y)=>EN[y].lv-EN[x].lv).slice(0,6);return a.length?a:Object.keys(EN).filter(t=>!EN[t].boss&&!EN[t].sea).slice(0,4)};
const PHT_N=5;
function phtSpawn1(t,w){let x=PSC.x,y=PSC.y;for(let i=0;i<30;i++){x=PSC.x+R(-380,380);y=PSC.y+R(-260,260);if(walk(x,y)&&D(x,y,P.x,P.y)>200)break}const el=w>=3&&Math.random()<.35;const m=mk(t,x,y,PSANC.id,el);m.temp=1;m.aggro=1;m.n='Ash '+m.n;m.lv=Math.max(m.lv,save.lv);m.hp=m.max=Math.round(ehp(m.lv)*(1.2+w*.25)*(el?1.6:1));mobs.push(m);burst(x,y,'#ff7a2a',14,1);addFx({k:'shock',x,y,r:70,dur:.4});PHT.ms.push(m);return m}
function phtWave(){const w=PHT.wave,pl=phtPool();PHT.q=Array.from({length:4+w*2},()=>pick(pl));PHT.ms=[];PHT.gt=.3;PHT.st='fight';banner('🔥 Wave '+(w+1)+' / '+PHT_N,w===PHT_N-1?'Last wave — then the Phoenix awakens':'Ash warriors are coming in groups')}
function phtBoss(){const base=Object.keys(EN).find(k=>EN[k].boss&&!EN[k].sea)||Object.keys(EN)[0];const m=mk(base,PSC.x,PSC.y-60,PSANC.id,0);const hp=Math.round(ehp(PHX_LV+2)*34);
 Object.assign(m,{phx:1,boss:1,n:'Eternal Phoenix',lv:PHX_LV+2,hp,max:hp,r:46,hx:PSC.x,hy:PSC.y,ar:760,ai:{t:2,k:0},reb:0,temp:1});mobs.push(m);PHT.boss=m;startArena(m);doCallout('THE ETERNAL PHOENIX','#ff7a2a');flash=.7;shake=16;SND4.roar();SFX2.phoenix(2)}
function phtStart(){if(PHT||P.dead)return;CMD.close();PHT={wave:0,ms:[],q:[],boss:null,t:0,st:'fight'};P.x=PSC.x-120;P.y=PSC.y+120;phtWave()}
function phtFail(){if(!PHT)return;for(const m of PHT.ms)m.dead=1;if(PHT.boss){PHT.boss.dead=1;if(arena&&arena.m===PHT.boss)endArena()}PHT=null;setTimeout(()=>banner('The trial ended','Rest, then try again with Ember Sage Ignara'),2500)}
function phtTick(dt){if(!PHT)return;PHT.t+=dt;
 if(PHT.st==='fight'){PHT.gt-=dt;const alive=PHT.ms.filter(m=>!m.dead).length;if(PHT.q.length&&(PHT.gt<=0||alive===0)&&alive<6){const n=Math.min(PHT.q.length,2+(PHT.wave>=2?1:0));for(let i=0;i<n;i++)phtSpawn1(PHT.q.shift(),PHT.wave);PHT.gt=3.2}
  if(!PHT.q.length&&alive===0){PHT.wave++;if(PHT.wave<PHT_N){PHT.st='rest';PHT.rt=4;banner('✅ Wave '+PHT.wave+' cleared','Next wave in 4 seconds…')}else{PHT.st='boss';setTimeout(()=>{if(PHT)phtBoss()},1800);banner('🔥 All waves cleared!','The Eternal Phoenix rises…')}}}
 else if(PHT.st==='rest'){PHT.rt-=dt;if(PHT.rt<=0)phtWave()}
 if(D(P.x,P.y,PSC.x,PSC.y)>1500&&!P.dead){phtFail();}}
{const _um=upMob;upMob=function(m,dt){if(!m.phx)return _um.apply(this,arguments);if(m.dead)return;const ai=m.ai,low=m.hp/m.max<.5,dm=edmg(m.lv)*1.4;
 const ang=T*.6,tx=P.x+Math.cos(ang)*260,ty=P.y+Math.sin(ang)*170-40;m.x+=(tx-m.x)*Math.min(1,dt*1.6);m.y+=(ty-m.y)*Math.min(1,dt*1.6);m.face=Math.atan2(P.y-m.y,P.x-m.x);m.flash=Math.max(0,(m.flash||0)-dt);
 if(!m.reb&&m.hp/m.max<.3){m.reb=1;m.hp=m.max*.6;doCallout('THE PHOENIX IS REBORN!','#ffd23a');flash=.8;shake=16;addFx({k:'ppillar',x:m.x,y:m.y,r:160,dur:1.4});BURST2.phoenix(m.x,m.y,220,1);SFX2.phoenix(2);ai.t=2.5}
 ai.t-=dt;if(ai.t>0)return;ai.t=low?1.6:2.3;const k=ai.k++%(low?4:3);
 if(k===0){for(let i=0;i<(low?10:7);i++)hz({k:'c',x:P.x+R(-180,180),y:P.y+R(-130,130),r:58,warn:.95,dmg:dm,met:'ball',col:'#ffb02e'})}
 else if(k===1){const x=P.x,y=P.y;hz({k:'c',x,y,r:150,warn:1.15,dmg:dm*1.7,col:'#ff5a1f'});after(1.15,()=>{if(m.dead)return;m.x=x;m.y=y-20;addFx({k:'pnova',x,y,r:260,dur:.6});BURST2.phoenix(x,y,160,1);shake=Math.max(shake,12)})}
 else if(k===2){for(let i=0;i<12;i++){const b=i/12*6.28;hz({k:'c',x:m.x+Math.cos(b)*240,y:m.y+40+Math.sin(b)*170,r:56,warn:1,dmg:dm,col:'#ffd23a'})}}
 else{const a=Math.atan2(P.y-m.y,P.x-m.x);for(let i=1;i<=8;i++)hz({k:'c',x:m.x+Math.cos(a)*i*70,y:m.y+40+Math.sin(a)*i*55,r:50,warn:.6+i*.08,dmg:dm*1.2,col:'#fff6c8'})}}}
{const _dm=drawMob;drawMob=function(m){if(!m.phx)return _dm.apply(this,arguments);if(m.dead||!vis(m.x,m.y,200))return;shd(m.x,m.y+40,60,16);g.globalAlpha=m.flash>0?.7:1;drawPhoenix(m.x,m.y-40,1.7,m.face,T,{boss:1,fast:1});g.globalAlpha=1}}
{const _k=kill;kill=function(m){const was=m&&m.dead;_k.apply(this,arguments);if(!m||was||!m.dead)return;
 if(m.phx&&PHT){PHT=null;if(arena&&arena.m===m)endArena();for(let i=0;i<60;i++)part(m.x,m.y-40,R(-400,400),R(-400,200),1.2,pick(PHX_COL),R(4,10));if(save.pawk){const c=3000*save.lv;save.coins+=c;save.scales=(save.scales||0)+2;save.phxWins=(save.phxWins||0)+1;banner('🔥 Eternal Phoenix defeated!','+'+c.toLocaleString()+' coins · 2 Dragon Scales');if(Math.random()<.25)dropFruit(m.x,m.y,0,'phoenix');store();return}save.pawkPend=1;store();return}
 if(save.lv>=40&&save.phq!=='done'&&(m.boss||m.isDragon)&&!m.temp&&Math.random()<.3)phFeather()}}
function phFeather(){save.phf=(save.phf||0)+1;notify('🪶','Phoenix Feather ('+Math.min(save.phf,PHF_NEED)+' / '+PHF_NEED+')','#ffb02e');if(save.phf===PHF_NEED)banner('🪶 7 Phoenix Feathers!','Bring them to Ember Sage Ignara at the Ember Sanctum');store()}
if(typeof evEnd==='function'){const _ee=evEnd;evEnd=function(win){const e=EV;_ee.apply(this,arguments);if(e&&win&&save.lv>=40&&save.phq!=='done')phFeather()}}
Object.assign(CMD,{phqDone:()=>{if((save.phf||0)<PHF_NEED||save.phq==='done')return;save.phq='done';store();CMD.close();dropFruit(P.x+50,P.y+20,0,'phoenix');banner('🔥 The Phoenix Fruit!','Ignara gives you the fruit of rebirth')},phTrial:phtStart,phWatch:()=>{CMD.close();setTimeout(()=>startKitCine('phxawk',12.5,{skip:1,replay:1}),200)}});

/* ================= CUTSCENES ================= */
function upPhxCine(dt){const c=cine,t=c.t;cam.zk=1;c.m.x=P.x;c.m.y=P.y;
 if(c.kind==='phxawk'){if(t>.3&&kOnce('a0'))tone(55,4,'sine',.06,10);if(t>3&&kOnce('a1')){noise(1,.08,'lowpass',500,200);tone(90,1.5,'sawtooth',.05,40)}if(t>5.5&&kOnce('a2')){SFX2.phoenix(2);SND3.boom()}if(t>7&&kOnce('a3')){SND4.roar();flash=.8}if(t>9.4&&kOnce('a4'))for(let i=0;i<6;i++)tone(440+i*110,.5,'triangle',.03,0,i*.1)}
 else{if(t>.2&&kOnce('u0')){SFX2.phoenix(2);tone(80,2,'sawtooth',.06,120)}if(t>2.2&&kOnce('u1'))tone(1200,1,'sine',.04,-600);if(t>3.3&&kOnce('u2')){SND3.boom();SND4.roar();flash=1}}}
function drawPhxCine(){const c=cine,t=c.t,S=Math.min(W,H)/600,k=Math.min(1,t*3,(c.dur-t)*3),bh=H*.1*k;
 if(c.kind==='phxawk'){g.fillStyle='#07030a';g.fillRect(0,0,W,H);const cx=W/2,cy=H*.62;
  const glow=Math.min(1,Math.max(0,(t-2.5)/3));const gr=g.createRadialGradient(cx,cy,10,cx,cy,Math.max(W,H)*.7);gr.addColorStop(0,`rgba(255,160,60,${.6*glow})`);gr.addColorStop(1,'rgba(40,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,W,H);
  g.fillStyle='#2a2028';g.beginPath();g.ellipse(cx,cy+40*S,130*S,26*S,0,0,6.28);g.fill();
  for(let i=0;i<40;i++){const p=((t*.25+i*.137)%1),x=cx+Math.sin(i*7.3)*W*.45,y=H-p*H*1.1;C(x,y,(2+i%3)*S,`rgba(255,${150+i%5*20},60,${.7*(1-p)})`)}
  if(t>3&&t<6){for(let i=0;i<8;i++){const h=Math.max(6,(70+50*Math.sin(t*9+i))*S*Math.min(1,(t-3)));const x=cx+(i-3.5)*22*S;const fg=g.createLinearGradient(0,cy-h,0,cy);fg.addColorStop(0,'rgba(255,246,200,0)');fg.addColorStop(1,'#ff7a2a');g.fillStyle=fg;g.beginPath();g.ellipse(x,cy-h/2+30*S,12*S,h/2,0,0,6.28);g.fill()}}
  if(t>5.5){const p=Math.min(1,(t-5.5)/2.2),y=cy-p*170*S;for(let i=0;i<14;i++){const a=i/14*6.28+t*.3;g.strokeStyle=`rgba(255,220,120,${.25*p})`;g.lineWidth=10*S;g.beginPath();g.moveTo(cx,y);g.lineTo(cx+Math.cos(a)*W,y+Math.sin(a)*W);g.stroke()}drawPhoenix(cx,y,(1.4+1.6*p)*S,0,t,{fast:p<1})}
  if(t>9){g.fillStyle=`rgba(255,240,200,${Math.max(0,1-(t-9)*2)*.8})`;g.fillRect(0,0,W,H)}
  g.fillStyle='#000';g.fillRect(0,0,W,bh);g.fillRect(0,H-bh,W,bh);
  kcap('From the ashes…','',1,3.6,'#ffb88a');kcap('…a flame that never dies','',3.8,5.8,'#ffd23a');kcap('THE PHOENIX AWAKENS','',7,9.6,'#ff9a2a');kcap('PHOENIX FORM UNLOCKED','Press T (or tap 🔥) to become the Phoenix',9.8,12.4,'#ffd23a')}
 else{const cx=W/2,p1=Math.min(1,t/2),p2=Math.max(0,Math.min(1,(t-2)/1.3)),p3=Math.max(0,(t-3.3)/1.3);g.fillStyle=`rgba(${40+200*p2|0},${20+120*p2|0},${10+40*p2|0},${.55+.3*p1})`;g.fillRect(0,0,W,H);
  const sy=H*.25,sr=(30+140*p2)*S;const sg=g.createRadialGradient(cx,sy,2,cx,sy,sr*2.4);sg.addColorStop(0,'#fff');sg.addColorStop(.3,'#ffe28a');sg.addColorStop(1,'rgba(255,140,40,0)');g.fillStyle=sg;g.fillRect(cx-sr*2.5,sy-sr*2.5,sr*5,sr*5);
  if(t<3.3){const y=H*.8-(H*.8-sy)*p1;drawPhoenix(cx,y,(1.2+p2*1.2)*S,0,t,{fast:1});for(let i=0;i<6;i++)part(P.x+R(-60,60),P.y,R(-60,60),-R(200,500),.6,pick(PHX_COL),R(4,9))}
  else{const r=p3*Math.max(W,H)*1.2;for(let i=0;i<3;i++){g.strokeStyle=`rgba(255,${240-i*50},${180-i*60},${Math.max(0,1-p3)})`;g.lineWidth=(40-i*10)*S;g.beginPath();g.arc(cx,H*.6,Math.max(1,r-i*60*S),0,6.28);g.stroke()}g.fillStyle=`rgba(255,255,240,${Math.max(0,.9-p3)})`;g.fillRect(0,0,W,H)}
  g.fillStyle='#000';g.fillRect(0,0,W,bh);g.fillRect(0,H-bh,W,bh);kcap('SUPERNOVA','',.4,3.2,'#ffd23a')}}
{const _uk=upKitCine;upKitCine=function(dt){if(cine.kind==='phxawk'||cine.kind==='phxult'){upPhxCine(dt);if(cine.t>=cine.dur){const c=cine;if(c.kind==='phxawk'&&!c.replay){save.pawk=1;if(save.pawkN===undefined)save.pawkN=1;store();setTimeout(()=>banner('🔥 Phoenix Awakened!','Press T for Phoenix Form · clear raids to unlock more moves'),400)}
 if(c.kind==='phxult'){const x=P.x,y=P.y;for(const m of targets())if(!m.dead&&!m.pvp&&D(m.x,m.y,x,y)<c.r+m.r)dealDmg(m,c.dmg,Math.atan2(m.y-y,m.x-x),900,{burn:5,stun:1},c.src);setTimeout(()=>{addFx({k:'pnova',x,y,r:c.r*1.3,dur:.9});addFx({k:'shock',x,y,r:c.r,dur:.8});BURST2.phoenix(x,y,c.r*.6,1);PFIELD.push({x,y,r:c.r*.6,t:0,dur:5,tk:0,dmg:c.dmg*.03,src:c.src});addFx({k:'pfield',x,y,r:c.r*.6,dur:5});shake=26;hitStop=.15},30)}}}
 _uk(dt)}}
{const _dk=drawKitCine;drawKitCine=function(){if(cine.kind==='phxawk'||cine.kind==='phxult')return drawPhxCine();_dk()}}

/* ================= TEAM FRUIT COMBOS ================= */
const COMBOS={spirit:{n:'Spirit Flame',ic:'🐉🦊',c:['#7ad8ff','#ff7a2a'],d:9,ok:(a,b)=>pair(a,b,'dragon','kitsune')},
 rebirth:{n:'Light of Rebirth',ic:'🕊️🦊',c:['#fff6c8','#ff9ae8'],d:7,heal:.3,ok:(a,b)=>pair(a,b,'phoenix','kitsune')},
 inferno:{n:'Inferno Nova',ic:'🕊️🔥',c:['#ffd23a','#ff3d1f'],d:9,ok:(a,b)=>(a==='phoenix'&&['flame','magma','dragon','phoenix'].includes(b))||(b==='phoenix'&&['flame','magma','dragon'].includes(a))},
 blizzard:{n:'Thunder Blizzard',ic:'❄️⚡',c:['#bfe6ff','#ffe066'],d:8,ok:(a,b)=>pair(a,b,'frost','storm')},
 volcano:{n:'Volcano',ic:'🌋',c:['#ff5a1f','#5a3a2a'],d:8,ok:(a,b)=>pair(a,b,'quake','magma')},
 double:{n:'Double Strike',ic:'✨',c:['#ffffff','#f2c14e'],d:4,ok:()=>true}};
const pair=(a,b,x,y)=>a===x&&b===y||a===y&&b===x;
const CBEV=[];let cbCd=0;
function cbFind(a,b){for(const k in COMBOS)if(COMBOS[k].ok(a,b))return k;return'double'}
{const _us=useSkill;useSkill=function(i){const cd0=JSON.stringify(P.cd);_us.apply(this,arguments);if(JSON.stringify(P.cd)===cd0)return;const f=save.eq.fruit,id=curItem();if(!f||id!==f||!inParty())return;const c=aimPt(300);const e={f,x:c.x,y:c.y,t:performance.now(),me:1};CBEV.push(e);mpParty({t:'cb',f,x:Math.round(c.x),y:Math.round(c.y)});cbTry(e)}}
function cbRecv(fr,m){if(m.t==='cb'){const e={f:String(m.f||'').slice(0,12),x:+m.x,y:+m.y,t:performance.now(),fr};CBEV.push(e);return}
 if(m.t==='cbx'&&COMBOS[m.id]){cbFire(m.id,+m.x,+m.y,fr,0)}}
function cbTry(mine){const now=performance.now();for(let i=CBEV.length-1;i>=0;i--)if(now-CBEV[i].t>1600)CBEV.splice(i,1);if(cbCd>now)return;
 const o=CBEV.find(e=>!e.me&&D(e.x,e.y,mine.x,mine.y)<520);if(!o)return;const id=cbFind(mine.f,o.f);const x=(mine.x+o.x)/2,y=(mine.y+o.y)/2;CBEV.length=0;cbFire(id,x,y,o.fr,1);mpParty({t:'cbx',id,x:Math.round(x),y:Math.round(y)})}
function cbFire(id,x,y,fr,mine){const C0=COMBOS[id];cbCd=performance.now()+6000;const f=save.eq.fruit,db=f&&ITEMS[f]?ITEMS[f].b*dmgMul(f):30,dmg=db*C0.d;
 for(const m of targets())if(!m.dead&&!m.pvp&&D(m.x,m.y,x,y)<300+m.r)dealDmg(m,dmg,Math.atan2(m.y-y,m.x-x),500,id==='blizzard'?{slow:3,stun:.8}:id==='volcano'?{burn:4,stun:.6}:{burn:3},{id:f||'combo',sk:1});
 if(C0.heal){const h=Math.round(maxHp()*C0.heal);P.hp=Math.min(maxHp(),P.hp+h);text(P.x,P.y-60,'+'+h,'#7dff8a',16)}
 CBFX.push({id,x,y,t:0,dur:1.6});addFx({k:'shock',x,y,r:360,dur:.7});for(let i=0;i<70;i++){const b=R(0,6.28),s=R(150,520);part(x,y,Math.cos(b)*s,Math.sin(b)*s*.7-80,1,pick(C0.c),R(4,10))}
 flash=Math.max(flash,.6);shake=Math.max(shake,20);hitStop=Math.max(hitStop,.12);SND3.boom();tone(110,1,'sawtooth',.06,80);tone(880,.5,'triangle',.04,400,.1);
 banner('💥 COMBO! '+C0.ic+' '+C0.n,'with '+fName(fr));save.combos=save.combos||{};if(!save.combos[id]){save.combos[id]=1;notify('💥','New combo found: '+C0.n,'#ffd23a')}save.combosN=(save.combosN||0)+1;store()}
const CBFX=[];
function drawCbFx(){for(let i=CBFX.length-1;i>=0;i--){const o=CBFX[i],p=o.t/o.dur,a=1-p,C0=COMBOS[o.id];if(p>=1){CBFX.splice(i,1);continue}
 for(let k=0;k<4;k++){const r=(80+380*p)*(1-k*.18);g.strokeStyle=C0.c[k%2];g.globalAlpha=a*(1-k*.2);g.lineWidth=(22-k*4)*a+2;g.beginPath();g.ellipse(o.x,o.y,r,r*.7,0,0,6.28);g.stroke()}
 const gr=g.createRadialGradient(o.x,o.y,4,o.x,o.y,220);gr.addColorStop(0,`rgba(255,255,255,${.8*a})`);gr.addColorStop(.4,C0.c[0]+'99');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.globalAlpha=a;g.fillRect(o.x-230,o.y-230,460,460);
 if(o.id==='volcano'||o.id==='inferno'||o.id==='spirit'){for(let k=0;k<6;k++){const b=k/6*6.28+p*3;const x=o.x+Math.cos(b)*140*p,y=o.y+Math.sin(b)*100*p,h=200*a;const fg=g.createLinearGradient(0,y-h,0,y);fg.addColorStop(0,'rgba(255,255,255,0)');fg.addColorStop(1,C0.c[k%2]);g.fillStyle=fg;g.beginPath();g.ellipse(x,y-h/2,14,h/2,0,0,6.28);g.fill()}}
 if(o.id==='blizzard'){g.strokeStyle='#fff8a0';g.lineWidth=4;for(let k=0;k<5;k++){g.beginPath();let x=o.x+R(-160,160),y=o.y-260;g.moveTo(x,y);for(let s=0;s<6;s++){x+=R(-30,30);y+=48;g.lineTo(x,y)}g.stroke()}}
 g.globalAlpha=1}}
if(typeof ACH!=='undefined')ACH.push({id:'cb1',n:'Teamwork',d:'Pull off a team fruit combo',ic:'💥',ok:()=>(save.combosN||0)>=1,rew:{c:20000}},{id:'cbAll',n:'Combo Master',d:'Find all 6 team fruit combos',ic:'🌟',ok:()=>Object.keys(save.combos||{}).length>=6,rew:{c:250000},title:'Combo Master'},
 {id:'phx',n:'Rise from the Ashes',d:'Awaken the Phoenix Fruit',ic:'🔥',ok:()=>!!save.pawk,rew:{c:150000},title:'Eternal Flame'});
/* Awards tab: list of combos */
{const _sa=showAch;showAch=function(){_sa.apply(this,arguments);try{const g0=pn.querySelector('.achg');if(!g0)return;const cs=save.combos||{};g0.insertAdjacentHTML('beforebegin',`<h3>💥 Team fruit combos <small>${Object.keys(cs).length} / 6 · use moves near a friend at the same time</small></h3><div class="achg" style="margin-bottom:12px">${Object.keys(COMBOS).map(k=>{const c=COMBOS[k];return`<div class="ach ${cs[k]?'got':''}"><i>${cs[k]?c.ic:'❔'}</i><div><b>${c.n}</b><small>${{spirit:'Dragon + Kitsune',rebirth:'Phoenix + Kitsune',inferno:'Phoenix + Flame, Magma or Dragon',blizzard:'Frost + Storm',volcano:'Quake + Magma',double:'Any two fruits'}[k]}</small></div></div>`}).join('')}</div>`)}catch(e){}}}
/* tick + draw hooks */
{let pwT=1.8;const _u=update;update=function(dt){_u(dt);try{if(!gameOn)return;if(save.pawkPend&&!cine&&!P.dead){pwT-=dt;if(pwT<=0){pwT=1.8;if(startKitCine('phxawk',12.5,{skip:1}))delete save.pawkPend}}pfTick(dt);phtTick(dt);for(const o of CBFX)o.t+=dt}catch(e){console.warn(e)}}}
{const _dP2=drawP;drawP=function(){_dP2.apply(this,arguments);try{drawCbFx()}catch(e){}}}
/* T button shows 🔥 for an awakened Phoenix */
setInterval(()=>{try{const b=document.getElementById('tT');if(!b||!save)return;if(save.eq.fruit==='phoenix'&&save.pawk){b.style.display='';b.textContent=P.form&&P.form.id==='phoenix'?'🔥✓':'🔥';b.style.borderColor='#ffb02e'}else if(save.eq.fruit!=='kitsune')b.style.display='none'}catch(e){}},400);
/* admin */
{const _sa2=showAdmin;showAdmin=function(){_sa2.apply(this,arguments);try{pn.insertAdjacentHTML('beforeend',`<h3>Phoenix</h3><div style="display:flex;flex-wrap:wrap;gap:6px"><button class="btn alt" data-c="admPhxGive">Give Phoenix Fruit</button><button class="btn alt" data-c="admPhxAwk">Awaken / unawaken</button><button class="btn alt" data-c="admPhxGo">Go to Ember Sanctum</button><button class="btn alt" data-c="admPhxFth">+7 feathers</button><button class="btn alt" data-c="phWatch">Awakening cutscene</button><button class="btn alt" data-c="admCombo">Test a combo</button></div>`)}catch(e){}}}
Object.assign(CMD,{admPhxGive:()=>{CMD.close();dropFruit(P.x+40,P.y,0,'phoenix')},admPhxAwk:()=>{save.pawk=save.pawk?0:1;save.pawkN=save.pawk?4:undefined;store();notify('🔥',save.pawk?'Phoenix awakened':'Phoenix unawakened','#ffb02e')},
 admPhxGo:()=>{CMD.close();P.sail=0;P.fly=null;P.x=PSC.x-200;P.y=PSC.y+150},admPhxFth:()=>{save.phf=(save.phf||0)+7;store();notify('🪶','+7 feathers','#ffb02e')},
 admCombo:()=>{CMD.close();const ks=Object.keys(COMBOS);const id=ks[(save.combosN||0)%ks.length];cbFire(id,P.x+Math.cos(P.face)*160,P.y+Math.sin(P.face)*160,MPS.code,1)}});
/* v61: stronger, faster Phoenix Form */
PF_SK[0].cd=4;PF_SK[1].cd=5;PF_SK[2].cd=10;PF_SK[3].cd=30;PF_M1.d=1.9;PF_M1.spd=820;PF_M1.boom=90;
PF_SK.forEach(s=>s.a.forEach(a=>{if(a.d)a.d*=1.35}));
{const _sf2=startForm;startForm=function(id,dur){if(id==='phoenix')dur=30;_sf2.call(this,id,dur);if(id==='phoenix'&&ITEMS.phoenix)ITEMS.phoenix.cd=.22}}
const pfOn=()=>P.form&&P.form.id==='phoenix'&&!P.dead;
{const _dd=dealDmg;dealDmg=function(m,dmg,a,kb,eff,src){if(pfOn()&&src&&src.id==='phoenix'&&m&&!m.pvp)arguments[1]=dmg*1.5;return _dd.apply(this,arguments)}}
{const _im2=inMul;inMul=function(e){return _im2(e)*(pfOn()?.6:1)}}
{let px=0,py=0;const _u=update;update=function(dt){px=P.x;py=P.y;_u(dt);try{if(pfOn()&&!cine&&!P.sail){const dx=(P.x-px)*.7,dy=(P.y-py)*.7;if(Math.hypot(dx,dy)<80&&walk(P.x+dx,P.y+dy)){P.x+=dx;P.y+=dy}if(P.moving&&Math.random()<dt*25)part(P.x+R(-20,20),P.y-30+R(-10,10),R(-60,60),R(-40,40),.5,pick(PHX_COL),R(3,7))}}catch(e){}}}
/* v61: extra-flashy Phoenix moves (normal + Phoenix Form) */
let PGLOW=0;
FX2.prays=(o,p,a)=>{const n=o.n||14;for(let k=0;k<n;k++){const b=k/n*6.283+o.rot,r0=o.r*.2,r1=o.r*(.4+p*.9);g.strokeStyle=k%2?`rgba(255,246,200,${a*.8})`:`rgba(255,170,60,${a*.7})`;g.lineWidth=(k%2?3:6)*a+1;g.beginPath();g.moveTo(o.x+Math.cos(b)*r0,o.y+Math.sin(b)*r0*.7);g.lineTo(o.x+Math.cos(b)*r1,o.y+Math.sin(b)*r1*.7);g.stroke()}};
FX2.phalo=(o,p,a)=>{for(let k=0;k<3;k++){const r=o.r*(.5+p*.7)+k*14;g.strokeStyle=`rgba(255,${230-k*30},${150-k*40},${a*(1-k*.25)})`;g.lineWidth=5-k;g.beginPath();g.ellipse(o.x,o.y-o.h*p,r,r*.35,0,0,6.28);g.stroke()}};
FX2.pwings=(o,p,a)=>{g.save();g.translate(o.x,o.y);g.globalAlpha=a*.85;for(const sd of[-1,1]){g.save();g.scale(sd,1);const s=o.s*(.8+p*.5);const wg=g.createLinearGradient(0,0,90*s,-60*s);wg.addColorStop(0,'rgba(255,120,40,.9)');wg.addColorStop(1,'rgba(255,246,200,0)');g.fillStyle=wg;g.beginPath();g.moveTo(0,-10);g.bezierCurveTo(40*s,-90*s,110*s,-70*s,130*s,-20*s);g.bezierCurveTo(90*s,-30*s,60*s,-5*s,0,8);g.fill();g.restore()}g.restore();g.globalAlpha=1};
function pSpark(x,y,n,sp,up){for(let i=0;i<n;i++){const b=R(0,6.28),s=R(sp*.3,sp);part(x,y,Math.cos(b)*s,Math.sin(b)*s*.7-(up||0),R(.4,.9),pick(PHX_COL),R(3,8))}}
{const _r3=runAct2;runAct2=function(a,id,dmgBase,src,face){const r=_r3.apply(this,arguments);if(!r||id!=='phoenix')return r;const form=P.form&&P.form.id==='phoenix',K=form?1.6:1;try{
 switch(a.k){
 case'pclaw':addFx({k:'pclawfx',x:P.x,y:P.y,a:face,r:a.rg*1.15,w:a.w,dur:.3});pSpark(P.x+Math.cos(face)*a.rg*.8,P.y+Math.sin(face)*a.rg*.8,8,180,60);addFx({k:'impact',x:P.x+Math.cos(face)*a.rg*.8,y:P.y+Math.sin(face)*a.rg*.8,s:20,col:'#ffd23a',dur:.22});break;
 case'pfeath':addFx({k:'pwings',x:P.x,y:P.y-10,s:.8,dur:.45});addFx({k:'prays',x:P.x,y:P.y,r:140,n:12,rot:face,dur:.35});pSpark(P.x,P.y,18,260,40);PGLOW=Math.max(PGLOW,.25);break;
 case'pdive':{const sx=P.x,sy=P.y;addFx({k:'ppillar',x:sx,y:sy,r:70*K,dur:.7});addFx({k:'pwings',x:sx,y:sy-20,s:1.1*K,dur:.6});pSpark(sx,sy,24,240,200);
  after((P.leap&&P.leap.dur)||.65,()=>{addFx({k:'prays',x:P.x,y:P.y,r:(a.r||170)*1.6,n:18,rot:R(0,6),dur:.6});addFx({k:'pnova',x:P.x,y:P.y,r:(a.r||170)*2,dur:.8});addFx({k:'ppillar',x:P.x,y:P.y,r:(a.r||170)*.5,dur:1});pSpark(P.x,P.y,50*K|0,520,120);PGLOW=Math.max(PGLOW,.55*K)});break}
 case'pheal':addFx({k:'phalo',x:P.x,y:P.y,r:(a.r||240)*.45,h:90,dur:1.2});addFx({k:'prays',x:P.x,y:P.y,r:(a.r||240)*1.2,n:16,rot:T,dur:.8});addFx({k:'pwings',x:P.x,y:P.y-14,s:1.2*K,dur:.9});pSpark(P.x,P.y,40,300,260);PGLOW=Math.max(PGLOW,.4);break;
 case'pwing':addFx({k:'pwingfx',x:P.x,y:P.y,ang:face,rg:(a.rg||310)*1.2,w:(a.w||1.1)*1.1,dur:.6});addFx({k:'pwings',x:P.x,y:P.y-10,s:1.3,dur:.5});for(let i=0;i<30;i++){const b=face+R(-a.w,a.w),d=R(.3,1)*a.rg;part(P.x+Math.cos(b)*d,P.y+Math.sin(b)*d,Math.cos(b)*300,Math.sin(b)*300,.6,pick(PHX_COL),R(4,8))}PGLOW=Math.max(PGLOW,.3);break;
 case'pbarr':addFx({k:'prays',x:P.x,y:P.y,r:220,n:20,rot:T,dur:.6});addFx({k:'pwings',x:P.x,y:P.y-30,s:1.6,dur:.8});PGLOW=Math.max(PGLOW,.45);break;
 case'psuper':break;
 case'proj':if(form){addFx({k:'pnova',x:P.x+Math.cos(face)*30,y:P.y+Math.sin(face)*30,r:60,dur:.25});pSpark(P.x+Math.cos(face)*24,P.y+Math.sin(face)*24,6,160,20)}break}}catch(e){}return r}}
/* form M1 fireballs go through runAct's generic 'proj' (not runAct2), so add their flash on the M1 itself */
{const _m1=useM1;useM1=function(){const t0=P.atkT;_m1.apply(this,arguments);if(P.atkT>t0&&P.form&&P.form.id==='phoenix'){const f=P.face;addFx({k:'pnova',x:P.x+Math.cos(f)*34,y:P.y-30+Math.sin(f)*34,r:70,dur:.25});pSpark(P.x+Math.cos(f)*30,P.y-30+Math.sin(f)*30,8,200,20)}}}
/* bigger glow on Phoenix Form fireballs */
{const _pf=VIS3.pfire;VIS3.pfire=(p,a)=>{const gr=g.createRadialGradient(p.x,p.y,1,p.x,p.y,p.r*4);gr.addColorStop(0,'rgba(255,240,180,.55)');gr.addColorStop(1,'rgba(255,120,40,0)');g.fillStyle=gr;g.fillRect(p.x-p.r*4,p.y-p.r*4,p.r*8,p.r*8);_pf(p,a)}}
/* warm screen glow on big Phoenix moves, and a soft aura while transformed */
{const _dw=drawWeather;drawWeather=function(dt){_dw.apply(this,arguments);try{if(PGLOW>0||(P.form&&P.form.id==='phoenix')){const k=PGLOW+(P.form&&P.form.id==='phoenix'?.12+.04*Math.sin(T*4):0);const gr=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.25,W/2,H/2,Math.max(W,H)*.7);gr.addColorStop(0,'rgba(255,170,60,0)');gr.addColorStop(1,`rgba(255,140,40,${Math.min(.5,k)})`);g.fillStyle=gr;g.fillRect(0,0,W,H)}PGLOW=Math.max(0,PGLOW-dt*1.4)}catch(e){}}}
