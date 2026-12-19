/* Dragon Sea v18 — longer dragon forms, cutscene V ultimates, Awakened Cloud Ride flight */
/* ---------- durations & cooldowns ---------- */
{const n=DBASE.sk[2];n.cd=38;n.a[0].dur=35;n.desc='Cutscene, then become a full dragon for 35s. You fly, shoot fireballs and get 4 new moves (V is a cutscene ultimate). You take 30% less damage.';
 const w=AWK_SK[2];w.cd=38;w.a[0].dur=60;w.desc='Cutscene, then become the Awakened eastern dragon for 60s with 4 awakened moves (V is a cutscene ultimate). You take 30% less damage.'}
DFORM_SK[3]={n:'Apocalypse Inferno',cd:16,m:0,desc:'CUTSCENE ULTIMATE: rise into a blood-red sky, rain dozens of meteors, then drop one giant meteor in the middle.',a:[{k:'dult',r:360,d:2,big:10,hits:20}]};
AWK_FORM_SK[3]={n:'Heavenly Judgment',cd:16,m:0,desc:'CUTSCENE ULTIMATE: split the clouds, call down golden lightning and meteors, then blast a giant pearl beam from the sky.',a:[{k:'dult',r:380,d:2.2,big:12,hits:22,awk:1}]};
ITEMS.dragon.desc=ITEMS.dragon.desc.replace('Inferno;','Apocalypse Inferno;');
/* ---------- Awakened flight: Cloud Ride ---------- */
const CLOUD_RIDE={n:'Cloud Ride',m:0,dur:0,cd:1,spd:1.85,desc:'Ride a golden cloud with a jade spirit-dragon as long as you want. Only while using the Awakened Dragon.'};
function syncDragonFly(){const on=dAwk();if(on&&!FLY.dragon)FLY.dragon=CLOUD_RIDE;else if(!on&&FLY.dragon){if(P.fly&&P.fly.id==='dragon')landFly();delete FLY.dragon}}
const _drawFlyBack7=drawFlyBack;drawFlyBack=function(x,y){if(!(P.fly&&P.fly.id==='dragon')){_drawFlyBack7(x,y);return}
 const gr=g.createRadialGradient(x,y+18,2,x,y+18,40);gr.addColorStop(0,'rgba(255,240,180,.9)');gr.addColorStop(1,'rgba(255,210,90,0)');g.fillStyle=gr;g.beginPath();g.ellipse(x,y+18,44,16,0,0,6.28);g.fill();
 for(const[ox,oy,r]of[[-20,20,12],[-6,16,15],[10,17,14],[24,21,10],[2,24,13]])C(x+ox+Math.sin(T*3+ox)*1.5,y+oy,r,'#fff3c8');for(const[ox,oy,r]of[[-12,14,8],[8,13,8]])C(x+ox,y+oy,r,'#ffffff');
 g.strokeStyle='#ffd23a';g.lineWidth=2;g.beginPath();g.arc(x+30,y+18,6,0,4.5);g.stroke();g.beginPath();g.arc(x-30,y+20,5,3,7.5);g.stroke();
 const b=T*2.2,sx=x+Math.cos(b)*46,sy=y-6+Math.sin(b)*20;eastDragon(sx,sy,b+1.57,.3,EAST_SERP,{n:10,idle:1,gy:y+24});if(Math.random()<.4)part(x+R(-30,30),y+20,R(-20,20),R(10,40),.6,pick(['#ffd23a','#ffffff','#7dffc8']),R(2,4))};

/* ---------- cutscene ultimates ---------- */
let goldT=0;
const _runAct2_7=runAct2;runAct2=function(a,id,dmgBase,src,face,col){if(a.k==='dult'){cine={k:'ult',kind:'dult',t:0,dur:2.4,id,awk:!!a.awk,a,base:dmgBase,src};P.di=3;if(a.awk){SND4.thunder();SND4.roar()}else{SND4.roar();SND4.boom()}return true}return _runAct2_7(a,id,dmgBase,src,face,col)};
function upDUlt(dt){const c=cine,t=c.t;P.z=34+Math.min(1,t/1.6)*170;shake=Math.min(12,t*7);
 if(c.awk){for(let i=0;i<5;i++)part(P.x+R(-300,300),P.y-R(100,400),R(-20,20),R(60,160),.8,pick(['#ffd23a','#fff3b0','#ffffff']),R(3,7));if(at2(c,.5)||at2(c,1.2)||at2(c,1.8)){const x=P.x+R(-260,260),y=P.y+R(-160,160);bolts.push({pts:[[x,y-500],[x+R(-30,30),y-250],[x,y]],l:.4,col:'#ffe9a8'});SND4.thunder()}}
 else{for(let i=0;i<6;i++){const b=T*4+i*1.05;part(P.x+Math.cos(b)*220,P.y-260+Math.sin(b)*60,-Math.sin(b)*80,Math.cos(b)*40,.6,pick(SKYC),R(5,10))}if(at2(c,.6)||at2(c,1.4))SND3.fist()}
 if(t>=c.dur){cine=null;P.di=.8;push3({k:c.awk?'judg':'apoc',dur:3.4,tt:0,r:c.a.r,dmg:c.a.d*c.base,bigd:c.a.big*c.base,src:c.src||{id:'dragon',sk:1},balls:[],x:P.x,y:P.y});if(c.awk)goldT=3.6;else darkT=3.8;flash=.5}}
function drawDUltCine(){const c=cine,t=c.t,dur=c.dur,k=Math.min(1,t*3,(dur-t)*3),bh=H*.14*k;
 if(c.awk){const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,`rgba(255,215,90,${.55*k})`);gr.addColorStop(1,`rgba(255,250,220,${.15*k})`);g.fillStyle=gr;g.fillRect(0,0,W,H);const sp=Math.min(1,t/1.4)*W*.35;g.fillStyle=`rgba(240,240,250,${.9*k})`;for(let i=0;i<6;i++){C(W/2-sp-i*90,H*.18+Math.sin(i)*20,90,`rgba(240,240,250,${.85*k})`);C(W/2+sp+i*90,H*.18+Math.cos(i)*20,90,`rgba(240,240,250,${.85*k})`)}
  g.globalAlpha=Math.min(1,t)*.8;const bx=W/2;const bg=g.createLinearGradient(bx-sp*.4,0,bx+sp*.4,0);bg.addColorStop(0,'rgba(255,240,180,0)');bg.addColorStop(.5,'rgba(255,250,220,.9)');bg.addColorStop(1,'rgba(255,240,180,0)');g.fillStyle=bg;g.fillRect(bx-sp*.4,0,sp*.8,H);g.globalAlpha=1}
 else{g.fillStyle=`rgba(120,10,0,${.55*k})`;g.fillRect(0,0,W,H);g.globalAlpha=.8*k;g.strokeStyle='#ff5a1f';g.lineWidth=10;g.beginPath();g.ellipse(W/2,H*.22,W*.28*Math.min(1,t/1.2),40,0,0,6.28);g.stroke();g.strokeStyle='#ffd23a';g.lineWidth=4;g.stroke();g.globalAlpha=1;
  for(let i=0;i<8;i++){const b=i/8*6.28+T;C(W/2+Math.cos(b)*W*.28*Math.min(1,t/1.2),H*.22+Math.sin(b)*40,14,'#ff7a2a')}}
 g.fillStyle='#000';g.fillRect(0,0,W,bh);g.fillRect(0,H-bh,W,bh);
 if(t>.3){const a=Math.min(1,(t-.3)*4,(dur-t)*5),y=H-bh-40;g.globalAlpha=a;g.fillStyle=c.awk?'rgba(60,40,0,.8)':'rgba(40,5,0,.85)';g.fillRect(0,y-50,W,74);label(W/2,y,c.awk?'HEAVENLY JUDGMENT':'APOCALYPSE INFERNO',c.awk?'#ffe9a8':'#ff7a2a',W<600?30:56,"'Pirata One',serif",400);label(W/2,y+20,c.awk?'Awakened Dragon · Ultimate':'Dragon Form · Ultimate','#f6ead0',14);g.globalAlpha=1}}
const _upUlt7=upUlt;upUlt=function(dt){if(cine&&cine.kind==='dult'){upDUlt(dt);return}_upUlt7(dt)};
const _drawUlt7=drawUltCine;drawUltCine=function(){if(cine&&cine.kind==='dult'){drawDUltCine();return}_drawUlt7()};
Object.assign(UP3,{
 apoc:(e,dt)=>{if(!P.leap)P.z=Math.max(34,(P.z||34)-dt*300);e.tt-=dt;if(e.tt<=0&&e.t<2.4){e.tt=.05;const b=R(0,6.28),r=Math.sqrt(Math.random())*e.r;e.balls.push({x:P.x+Math.cos(b)*r,y:P.y+Math.sin(b)*r*.75,z:R(380,480),dx:R(-260,260)})}
  for(const f of e.balls){f.z-=1200*dt;f.x+=f.dx*dt*.12;if(f.z<=0&&!f.done){f.done=1;for(const m of targets())if(D(f.x,f.y,m.x,m.y)<66+m.r)dealDmg(m,e.dmg,Math.atan2(m.y-f.y,m.x-f.x),220,{burn:3},e.src);BURST2.dragon(f.x,f.y,66,1);decal({k:'scorch',x:f.x,y:f.y,r:40,dur:7});shake=Math.max(shake,5);if(Math.random()<.3)SND3.fist()}}e.balls=e.balls.filter(f=>!f.done);
  if(e.t>=2.2&&!e.warn){e.warn=1;e.gx=P.x+Math.cos(P.face)*120;e.gy=P.y+Math.sin(P.face)*90;SND4.roar()}
  if(e.t>=2.9&&!e.done){e.done=1;slowT=.9;flash=1;shake=34;hitStop=.2;circHit(e.gx,e.gy,260,e.bigd,900,{burn:5,stun:1},e.src);push3({k:'mushroom',x:e.gx,y:e.gy,dur:1.6});push3({k:'firering',x:e.gx,y:e.gy,r:280,dur:1});addFx({k:'shock',x:e.gx,y:e.gy,r:520,dur:.8});
   decal({k:'crack',x:e.gx,y:e.gy,r:170,dur:10,L:crackPts(170)});decal({k:'scorch',x:e.gx,y:e.gy,r:150,dur:10});for(let i=0;i<8;i++){const b=i/8*6.28;zones.push({el:'fire',x:e.gx+Math.cos(b)*140,y:e.gy+Math.sin(b)*100,r:50,dur:4,t:0,tick:.4,tt:0,dmg:e.dmg*.2,eff:{burn:2},own:1,col:'#ff5a1f',src:e.src})}SND4.boom();SND4.boom()}},
 judg:(e,dt)=>{if(!P.leap)P.z=Math.max(34,(P.z||34)-dt*300);e.tt-=dt;if(e.tt<=0&&e.t<2.4){e.tt=.07;const b=R(0,6.28),r=Math.sqrt(Math.random())*e.r,x=P.x+Math.cos(b)*r,y=P.y+Math.sin(b)*r*.75;
   if(Math.random()<.5){bolts.push({pts:[[x+R(-30,30),y-480],[x+R(-20,20),y-240],[x,y]],l:.3,col:'#ffe9a8'});for(const m of targets())if(D(x,y,m.x,m.y)<60+m.r)dealDmg(m,e.dmg,0,120,{stun:.3},e.src);addFx({k:'spark',x,y,dur:.3});if(Math.random()<.3)SFX.zap()}else e.balls.push({x,y,z:R(380,480),dx:R(-200,200)})}
  for(const f of e.balls){f.z-=1200*dt;f.x+=f.dx*dt*.12;if(f.z<=0&&!f.done){f.done=1;for(const m of targets())if(D(f.x,f.y,m.x,m.y)<64+m.r)dealDmg(m,e.dmg,Math.atan2(m.y-f.y,m.x-f.x),200,{burn:3},e.src);BURST2.dragon(f.x,f.y,60,1);decal({k:'scorch',x:f.x,y:f.y,r:36,dur:6});shake=Math.max(shake,4)}}e.balls=e.balls.filter(f=>!f.done);
  if(e.t>=2.2&&!e.warn){e.warn=1;e.gx=P.x+Math.cos(P.face)*120;e.gy=P.y+Math.sin(P.face)*90;SND4.thunder()}
  if(e.t>=2.8&&!e.done){e.done=1;slowT=.9;flash=1;shake=34;hitStop=.2;circHit(e.gx,e.gy,280,e.bigd,900,{stun:1.2},e.src);addFx({k:'shock',x:e.gx,y:e.gy,r:560,dur:.8});push3({k:'howlring',x:e.gx,y:e.gy,r:340,dur:1,col:'#ffd23a'});
   decal({k:'crack',x:e.gx,y:e.gy,r:180,dur:10,L:crackPts(180)});for(let i=0;i<12;i++){const b=i/12*6.28;bolts.push({pts:[[e.gx,e.gy],[e.gx+Math.cos(b)*150,e.gy+Math.sin(b)*110],[e.gx+Math.cos(b)*300,e.gy+Math.sin(b)*220]],l:.5,col:'#ffe9a8'})}SND4.thunder();SND4.boom()}}});
Object.assign(DR3,{
 apoc:(e)=>{for(const f of e.balls){const fy=f.y-f.z;g.globalAlpha=.35;E(f.x,f.y,30*(1-f.z/480)+10,12,'#ff3d1f');g.globalAlpha=1;for(let i=1;i<10;i++)C(f.x-f.dx*i*.05,fy-i*15,18-i*1.6,`rgba(255,${200-i*18},60,${.6-i*.06})`);C(f.x,fy,18,'#ff5a1f');C(f.x,fy,11,'#ffd23a');C(f.x-3,fy-3,5,'#fff3b0')}
  if(e.warn&&!e.done){const k=Math.min(1,(e.t-2.2)/.7),fy=e.gy-520*(1-k);g.globalAlpha=.5;E(e.gx,e.gy,260*k,180*k,'rgba(255,60,20,.5)');g.globalAlpha=1;g.strokeStyle='#ff3d1f';g.lineWidth=4;g.beginPath();g.ellipse(e.gx,e.gy,260,180,0,0,6.28);g.stroke();
   for(let i=1;i<14;i++)C(e.gx,fy-i*22,70-i*4,`rgba(255,${190-i*12},60,${.6-i*.04})`);C(e.gx,fy,70,'#7a160e');C(e.gx,fy,58,'#ff5a1f');C(e.gx,fy,38,'#ffd23a');C(e.gx-12,fy-14,16,'#fff3b0')}},
 judg:(e)=>{for(const f of e.balls){const fy=f.y-f.z;for(let i=1;i<8;i++)C(f.x-f.dx*i*.05,fy-i*14,15-i*1.6,`rgba(255,${230-i*10},140,${.6-i*.07})`);C(f.x,fy,15,'#ffd23a');C(f.x,fy,8,'#ffffff')}
  if(e.warn&&!e.done){const k=Math.min(1,(e.t-2.2)/.6);g.globalAlpha=.4+.3*k;g.strokeStyle='#ffe9a8';g.lineWidth=4;g.beginPath();g.ellipse(e.gx,e.gy,280,200,0,0,6.28);g.stroke();g.globalAlpha=.2*k;E(e.gx,e.gy,280,200,'#ffd23a');g.globalAlpha=1;const pr=g.createRadialGradient(e.gx,e.gy-500,2,e.gx,e.gy-500,40+40*k);pr.addColorStop(0,'#ffffff');pr.addColorStop(.5,'#ffe9a8');pr.addColorStop(1,'rgba(255,233,168,0)');g.fillStyle=pr;g.beginPath();g.arc(e.gx,e.gy-500,40+40*k,0,6.28);g.fill()}
  if(e.done&&e.t<3.4){const k=1-(e.t-2.8)/.6;if(k>0){g.globalAlpha=k;const bg=g.createLinearGradient(e.gx-110,0,e.gx+110,0);bg.addColorStop(0,'rgba(255,233,168,0)');bg.addColorStop(.3,'rgba(255,233,168,.9)');bg.addColorStop(.5,'#ffffff');bg.addColorStop(.7,'rgba(255,233,168,.9)');bg.addColorStop(1,'rgba(255,233,168,0)');g.fillStyle=bg;g.fillRect(e.gx-110,e.gy-900,220,900);E(e.gx,e.gy,200,140,'rgba(255,250,220,.8)');g.globalAlpha=1}}}});
GROUND3.apoc=0;GROUND3.judg=0;
const _dts7=drawTimeStop;drawTimeStop=function(){_dts7();if(goldT>0){g.fillStyle=`rgba(255,200,60,${Math.min(.3,goldT*.25)})`;g.fillRect(0,0,W,H)}};
const _upNew7=upNew;upNew=function(dt){_upNew7(dt);if(goldT>0)goldT-=dt;syncDragonFly()};
const _toggleFly7=toggleFly;toggleFly=function(){if(P.form&&P.form.fly&&!P.fly){text(P.x,P.y-60,'Already flying in Dragon Form','#ccc',13);return}_toggleFly7()};
const _applyDM7=applyDragonMode;applyDragonMode=function(){_applyDM7();syncDragonFly()};
