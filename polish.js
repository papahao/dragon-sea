/* Dragon Sea v20 — menacing bosses, Awakened Dragon M1 + new untransformed moves, smoother dragon models */
/* ---------- 1. menacing bosses ---------- */
const isBossM=m=>m&&(m.boss)&&!m.dead&&!m.under;
const _drawMob11=drawMob;drawMob=function(m){if(!isBossM(m)||!vis(m.x,m.y,m.r*3)){_drawMob11(m);return}
 const en=m.phase2,pul=.5+.5*Math.sin(T*(en?7:3)+m.x*.01),R0=m.r*(2.4+pul*.4);
 const gr=g.createRadialGradient(m.x,m.y,m.r*.4,m.x,m.y,R0);gr.addColorStop(0,en?'rgba(255,40,20,.45)':'rgba(40,0,30,.45)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.ellipse(m.x,m.y+m.r*.4,R0,R0*.55,0,0,6.28);g.fill();
 g.globalAlpha=.35+.2*pul;E(m.x,m.y+m.r*.75,m.r*(1.3+pul*.15),m.r*.38,'#000');g.globalAlpha=1;
 if(Math.random()<(en?.7:.4))part(m.x+R(-m.r,m.r),m.y+R(-m.r*.4,m.r*.4),R(-15,15),-R(30,80),R(.8,1.4),en?pick(['rgba(255,60,20,.7)','rgba(255,160,40,.7)','rgba(60,10,0,.6)']):pick(['rgba(40,20,50,.55)','rgba(20,10,30,.5)','rgba(255,90,60,.5)']),R(5,10));
 if(en){for(let i=0;i<6;i++){const b=T*3+i*1.05;g.globalAlpha=.35;flameWing(m.x+Math.cos(b)*m.r*1.1,m.y+Math.sin(b)*m.r*.45,.45,Math.sin(T*10+i));g.globalAlpha=1}}
 g.save();g.translate(m.x,m.y+m.r*.6);g.scale(1.15,1.15);g.translate(-m.x,-(m.y+m.r*.6));_drawMob11(m);g.restore();
 const fx=Math.cos(m.face||0),ey=m.y-(m.z||0)-m.r*1.05,ex=m.x+fx*m.r*.18;for(const s of[-1,1]){const x=ex+s*m.r*.2;const eg=g.createRadialGradient(x,ey,1,x,ey,9);eg.addColorStop(0,'rgba(255,255,255,.95)');eg.addColorStop(.3,en?'rgba(255,40,20,.9)':'rgba(255,60,40,.8)');eg.addColorStop(1,'rgba(255,0,0,0)');g.fillStyle=eg;g.beginPath();g.arc(x,ey,9,0,6.28);g.fill();
  if(m._mv){g.strokeStyle='rgba(255,50,30,.5)';g.lineWidth=2.5;g.beginPath();g.moveTo(x,ey);g.lineTo(x-fx*18,ey+2);g.stroke()}}};
const bossSeen=new Map();let droneT=0,bossVig=0;
function upMenace(dt){let fight=null;if(arena&&arena.m&&!arena.m.dead)fight=arena.m;if(dragon&&dragon.awake&&!dragon.dead)fight=dragon;bossVig+=((fight?1:0)-bossVig)*Math.min(1,dt*2);
 if(fight&&!cine&&(typeof STG!=='object'||STG.amb)){droneT-=dt;if(droneT<=0){droneT=2.4;tone(41,2.4,'sawtooth',.025,-4);tone(55,2.2,'sine',.03,-6,.2)}}
 for(const m of mobs){if(!isBossM(m))continue;const st=bossSeen.get(m)||{x:m.x,y:m.y,step:0,en:0};const mv=D(m.x,m.y,st.x,st.y);m._mv=mv>.6;st.step+=mv;
  if(st.step>70&&m.r>=40&&D(m.x,m.y,P.x,P.y)<700){st.step=0;shake=Math.max(shake,2.5);if(Math.random()<.5)decal({k:'crack',x:m.x+R(-10,10),y:m.y+m.r*.6,r:m.r*.5,dur:3,L:crackPts(m.r*.5)});debris(m.x,m.y+m.r*.6,4,['#6b5a40','#3a2a1a'],.6,4);tone(60,.15,'sine',.05,-20)}
  if(m.phase2&&!st.en){st.en=1;flash=Math.max(flash,.35);shake=Math.max(shake,14);SND4.roar();text(m.x,m.y-m.r-70,'ENRAGED!','#ff4b3a',24);addFx({k:'shock',x:m.x,y:m.y,r:m.r*5,dur:.6});m.spT=Math.min(m.spT||0,.5)}
  st.x=m.x;st.y=m.y;bossSeen.set(m,st)}}
const _dts11=drawTimeStop;drawTimeStop=function(){_dts11();if(bossVig>.02){const gr=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.32,W/2,H/2,Math.max(W,H)*.75);const en=arena&&arena.m&&arena.m.phase2;gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,en?`rgba(90,0,0,${.55*bossVig})`:`rgba(10,0,15,${.55*bossVig})`);g.fillStyle=gr;g.fillRect(0,0,W,H)}};
const _hud11=hud;hud=function(){_hud11();let B=null;if(dragon&&dragon.awake&&!dragon.dead)B=dragon;else if(arena&&arena.m&&!arena.m.dead)B=arena.m;if(!B||cine||B.multi===undefined&&B.max===undefined)return;
 const bb=bossBarRect(),w=bb.w,x=bb.x,by=bb.y;const sx=x-4,sy=by+8;C(sx,sy,14,'#1a0a0a');C(sx,sy,12,B.phase2||B.phase>1?'#c0281a':'#e8e0d0');g.fillStyle='#1a0a0a';C(sx-4,sy-2,3,'#1a0a0a');C(sx+4,sy-2,3,'#1a0a0a');g.fillRect(sx-5,sy+5,10,3);g.fillStyle=B.phase2||B.phase>1?'#c0281a':'#e8e0d0';g.fillRect(sx-3,sy+5,1.5,3);g.fillRect(sx+1,sy+5,1.5,3);
 if(!B.isDragon&&!B.multi){const mx=x+10+(w-20)*.5;g.fillStyle=B.phase2?'#ff4b3a':'#f6ead0';g.fillRect(mx-1.5,by+21,3,17);tri(mx-5,by+20,mx+5,by+20,mx,by+26,B.phase2?'#ff4b3a':'#f6ead0')}
 if(B.phase2&&!B.isDragon){g.globalAlpha=.25+.2*Math.sin(T*8);g.strokeStyle='#ff4b3a';g.lineWidth=3;rr(x,by,w,42,10);g.stroke();g.globalAlpha=1}};
const _drawHaz11=drawHaz;drawHaz=function(h){_drawHaz11(h);if(!h.warn||h.t>=h.warn||!vis(h.x,h.y,h.r||200))return;const left=h.warn-h.t;if(left<.3&&h.k==='c'){g.globalAlpha=(Math.floor(T*30)%2?.55:.2);g.strokeStyle='#ffffff';g.lineWidth=4;g.beginPath();g.ellipse(h.x,h.y,h.r,h.r*.62,0,0,6.28);g.stroke();g.fillStyle='rgba(255,40,20,.3)';g.fill();g.globalAlpha=1}
 else if(h.k==='c'){g.globalAlpha=.2+.2*Math.sin(T*16);g.strokeStyle='#ff2a1a';g.lineWidth=2;g.beginPath();g.ellipse(h.x,h.y,h.r*(h.t/h.warn),h.r*.62*(h.t/h.warn),0,0,6.28);g.stroke();g.globalAlpha=1}};

/* ---------- 2. Awakened Dragon: M1s and untransformed moves ---------- */
AWK_SK[0]={n:'Pearl Barrage',cd:6,m:0,desc:'Release 5 glowing pearls that home in on enemies and burst into lightning.',a:[{k:'pbarrage',n:5,rg:480,d:1.8,eff:{stun:.25},hits:5}]};
AWK_SK[1]={n:'Sky Serpent',cd:9,m:10,desc:'A jade spirit-dragon flies out and weaves through up to 6 enemies, biting each one.',a:[{k:'sserp',rg:520,n:6,d:2.2,eff:{weak:2,stun:.3},hits:6}]};
AWK_SK[3]={n:'Cloud Ascension',cd:9,m:40,desc:'Rise high on a golden cloud, then slam down in a dome of jade lightning.',a:[{k:'cascend',max:380,r:210,d:5.4,kb:700,eff:{stun:.8}}]};
const AWK_M1={k:'jtalon',rg:84,w:1.15,d:1.55,kb:160};
AWK_FORM_M1.d=1.2;AWK_FORM_M1.r=17;
ITEMS.dragon.m1d='Dragon claw: a heavy burning swipe.';
const _applyDM11=applyDragonMode;applyDragonMode=function(){_applyDM11();const it=ITEMS.dragon;if(P.form&&P.form.id==='dragon')return;if(dAwk()){it.m1=AWK_M1;it._m1=AWK_M1;it.m1d='Jade Talon: a 3-hit claw combo with jade lightning; every 3rd hit summons a spirit dragon bite.'}else{it.m1=DBASE.m1;it._m1=DBASE.m1;it.m1d='Dragon claw: a heavy burning swipe.'}};
let jCombo=0,jComboT=0;
const _runAct2_11=runAct2;runAct2=function(a,id,dmgBase,src,face,col){const dmg=(a.d||0)*dmgBase;switch(a.k){
 case'jtalon':{if(T-jComboT>1.2)jCombo=0;jComboT=T;jCombo++;const third=jCombo%3===0;arcHit(P.x,P.y,face,a.rg,a.w,dmg,a.kb,{stun:.08},src);
  addFx({k:'slash',x:P.x,y:P.y,a:face+(jCombo%2?.4:-.4),r:a.rg*.9,w:a.w,el:'storm',dur:.22});for(let i=0;i<3;i++){const b=face+R(-.6,.6),d=R(30,a.rg);bolts.push({pts:[[P.x+Math.cos(b)*20,P.y-10+Math.sin(b)*14],[P.x+Math.cos(b)*d,P.y-10+Math.sin(b)*d*.7]],l:.15,col:'#7dffc8'})}tone(1300+jCombo%3*200,.05,'square',.03);
  if(third){const cx=P.x+Math.cos(face)*70,cy=P.y+Math.sin(face)*55;after(.08,()=>{circHit(cx,cy,75,dmg*1.4,300,{stun:.4},src);push3({k:'sbite',x:cx,y:cy,ang:face,dur:.45});SND4.thunder();shake=Math.max(shake,6)})}setPose('lunge',.12);return true}
 case'twin':{for(const s of[-1,1])proj.push({x:P.x+Math.cos(face)*30,y:P.y-(P.z||0)*.5+Math.sin(face)*20,vx:Math.cos(face)*a.spd,vy:Math.sin(face)*a.spd,a:face,r:a.r,dmg,kb:160,hit:new Set(),life:a.life,l0:a.life,eff:a.eff,boom:70,vis:'dtwin',ph:s,col:s>0?'#ff7a2a':'#7dffc8',own:1,src:{...src,twin:1},el:'dragon'});SFX2.dragon(.7);tone(900,.06,'sine',.02,400);return true}
 case'pbarrage':{const used=new Set();for(let i=0;i<a.n;i++){const b=face+(i-(a.n-1)/2)*.45;push3({k:'hpearl',x:P.x+Math.cos(b)*30,y:P.y-10+Math.sin(b)*20,vx:Math.cos(b)*420,vy:Math.sin(b)*420,dur:2.6,dmg,eff:a.eff,src,rg:a.rg,used,tr:[]})}SND4.pearl();tone(700,.3,'sine',.04,500);return true}
 case'sserp':{const L=targets().filter(m=>D(P.x,P.y,m.x,m.y)<a.rg).sort((p,q)=>D(P.x,P.y,p.x,p.y)-D(P.x,P.y,q.x,q.y)).slice(0,a.n);push3({k:'sserp',x:P.x,y:P.y-20,L,i:0,dur:3,dmg,eff:a.eff,src,tr:[[P.x,P.y-20]],ang:face,fin:0});SND4.roar();return true}
 case'cascend':{const c=aimPt(a.max);P.leap={sx:P.x,sy:P.y,tx:c.x,ty:c.y,t:0,dur:.9,a:{r:a.r,kb:a.kb,eff:a.eff},dmg,col:'#7dffc8',src,el:'storm',cloud:1};P.di=1;pfx.push({x:c.x,y:c.y,r:a.r,t:0,dur:.9,col:'#7dffc8'});tone(400,.8,'sine',.04,600);
  after(.9,()=>{push3({k:'jdome',x:P.x,y:P.y,r:a.r,dur:.9});for(let i=0;i<10;i++){const b=i/10*6.28;bolts.push({pts:[[P.x,P.y-20],[P.x+Math.cos(b)*a.r*.6,P.y+Math.sin(b)*a.r*.4-40],[P.x+Math.cos(b)*a.r,P.y+Math.sin(b)*a.r*.7]],l:.4,col:i%2?'#7dffc8':'#ffe9a8'})}flash=.4;shake=18;hitStop=.1;SND4.thunder();SND4.boom()});return true}
 }return _runAct2_11(a,id,dmgBase,src,face,col)};
const _dealDmg11=dealDmg;dealDmg=function(m,dmg,a,kb,eff,src){const r=_dealDmg11(m,dmg,a,kb,eff,src);if(src&&src.twin&&m&&!m.dead&&Math.random()<.6){bolts.push({pts:[[m.x+R(-20,20),m.y-140],[m.x+R(-10,10),m.y-60],[m.x,m.y-10]],l:.25,col:'#ffe9a8'});addFx({k:'spark',x:m.x,y:m.y-10,dur:.25})}return r};
Object.assign(UP3,{
 sbite:()=>{},
 hpearl:(e,dt)=>{if(!e.tg||e.tg.dead){let best=null,bd=e.rg;for(const m of targets()){const d=D(e.x,e.y,m.x,m.y);if(d<bd&&!e.used.has(m)){bd=d;best=m}}if(!best)best=nearT3(e.x,e.y,e.rg);e.tg=best;if(best)e.used.add(best)}
  if(e.tg){const an=Math.atan2(e.tg.y-e.y,e.tg.x-e.x);e.vx+=Math.cos(an)*1900*dt;e.vy+=Math.sin(an)*1900*dt}const sp=Math.hypot(e.vx,e.vy),mx=620;if(sp>mx){e.vx*=mx/sp;e.vy*=mx/sp}e.x+=e.vx*dt;e.y+=e.vy*dt;e.tr.push([e.x,e.y]);if(e.tr.length>10)e.tr.shift();
  if(e.tg&&D(e.x,e.y,e.tg.x,e.tg.y)<e.tg.r+14){const m=e.tg;dealDmg(m,e.dmg,Math.atan2(e.vy,e.vx),200,e.eff,e.src);bolts.push({pts:[[m.x,m.y-160],[m.x+R(-15,15),m.y-80],[m.x,m.y]],l:.3,col:'#ffe9a8'});addFx({k:'starburst',x:m.x,y:m.y,r:50,dur:.35});SND4.pearl();e.t=e.dur}},
 sserp:(e,dt)=>{const L=e.L.filter(m=>!m.dead);const tg=e.fin?{x:P.x,y:P.y-20}:L[e.i%Math.max(1,L.length)];if(!L.length&&!e.fin)e.fin=1;if(!tg){e.t=e.dur;return}const an=Math.atan2(tg.y-e.y,tg.x-e.x);e.ang+=AD(an,e.ang)*Math.min(1,dt*9);const sp=760;e.x+=Math.cos(e.ang)*sp*dt;e.y+=Math.sin(e.ang)*sp*dt;e.tr.push([e.x,e.y]);if(e.tr.length>60)e.tr.shift();
  if(e.fin){if(D(e.x,e.y,P.x,P.y-20)<40)e.t=e.dur;return}if(D(e.x,e.y,tg.x,tg.y)<tg.r+20){dealDmg(tg,e.dmg,e.ang,240,e.eff,e.src);addFx({k:'slash',x:tg.x,y:tg.y,a:e.ang,r:50,w:1,el:'storm',dur:.25});tone(500,.08,'square',.04,-200);e.i++;if(e.i>=L.length*1)e.fin=1}},
 jdome:()=>{}});
Object.assign(DR3,{
 sbite:(e)=>{const k=e.t/e.dur,op=k<.4?1-k/.4:0;g.globalAlpha=1-k;g.save();g.translate(e.x,e.y-20);g.rotate(e.ang);g.scale(1.6,1.6);g.fillStyle='#2fbf8f';g.beginPath();g.moveTo(-26,-6);g.lineTo(18,-6-op*14);g.lineTo(24,-2);g.lineTo(-26,0);g.fill();g.beginPath();g.moveTo(-26,6);g.lineTo(18,6+op*14);g.lineTo(24,2);g.lineTo(-26,0);g.fill();for(let i=0;i<4;i++){tri(-6+i*6,-6-op*10*(i/4),-3+i*6,0,0+i*6,-6-op*10*(i/4),'#ffffff');tri(-6+i*6,6+op*10*(i/4),-3+i*6,0,0+i*6,6+op*10*(i/4),'#ffffff')}
  g.fillStyle='#7dffc8';for(let i=0;i<4;i++){g.beginPath();g.moveTo(-26,-6+i*4);g.quadraticCurveTo(-40,-14+i*8,-48,-4+i*6);g.lineTo(-26,-2+i*4);g.fill()}C(-6,-10,3,'#ffe14a');g.restore();g.globalAlpha=1},
 hpearl:(e)=>{e.tr.forEach(([x,y],i)=>{g.globalAlpha=i/e.tr.length*.5;C(x,y,6*i/e.tr.length+2,'#bfe9ff')});g.globalAlpha=1;const gp=g.createRadialGradient(e.x,e.y,1,e.x,e.y,16);gp.addColorStop(0,'#ffffff');gp.addColorStop(.45,'#ffe9a8');gp.addColorStop(1,'rgba(255,233,168,0)');g.fillStyle=gp;g.beginPath();g.arc(e.x,e.y,16,0,6.28);g.fill();C(e.x,e.y,5,'#ffffff')},
 sserp:(e)=>{if(e.tr.length<2)return;const tr=e.tr;eastDragon(e.x,e.y,e.ang,.55,EAST_SERP,{n:14,trail:tr.slice(0,-1),gy:e.y+40})},
 jdome:(e)=>{const k=e.t/e.dur,r=e.r*Math.min(1,k*3),a=1-k;g.globalAlpha=a*.35;g.fillStyle='#7dffc8';g.beginPath();g.ellipse(e.x,e.y,r,r*.62,0,Math.PI,0);g.ellipse(e.x,e.y,r,r*.25,0,0,Math.PI);g.fill();g.globalAlpha=a;g.strokeStyle='#e8fff4';g.lineWidth=4;g.beginPath();g.ellipse(e.x,e.y,r,r*.62,0,Math.PI,0);g.stroke();g.strokeStyle='#ffe9a8';g.lineWidth=2;for(let i=0;i<6;i++){g.beginPath();g.ellipse(e.x,e.y,r*(i/6),r*.62,0,Math.PI,0);g.stroke()}g.globalAlpha=1}});
GROUND3.jdome=0;GROUND3.sbite=0;GROUND3.hpearl=0;GROUND3.sserp=0;
/* golden cloud under Cloud Ascension */
const _drawP11=drawP;drawP=function(){if(P.leap&&P.leap.cloud&&!P.dead){const x=P.x,y=P.y-(P.z||0)+20;for(const[ox,oy,r]of[[-20,4,13],[-6,0,16],[10,1,15],[24,5,11]])C(x+ox,y+oy,r,'#fff3c8');C(x-10,y-4,8,'#ffffff')}_drawP11()};

/* ---------- 3. smoother dragon motion ---------- */
const PTRAIL=[];let lastHead=null;
const _drawAwk11=drawAwkPlayer;drawAwkPlayer=function(x,y){const hx=x,hy=y-14;if(!lastHead||D(hx,hy,lastHead[0],lastHead[1])>2.5){PTRAIL.push([hx,hy]);lastHead=[hx,hy];if(PTRAIL.length>420)PTRAIL.shift()}
 const gy=y+(P.z||0);const gr=g.createRadialGradient(x,gy,6,x,gy,130);gr.addColorStop(0,'rgba(255,210,90,.35)');gr.addColorStop(.6,'rgba(47,191,143,.15)');gr.addColorStop(1,'rgba(47,191,143,0)');g.fillStyle=gr;g.beginPath();g.ellipse(x,gy,140,52,0,0,6.28);g.fill();
 const pts=eastDragon(hx,hy,dFace,1.35,EAST_PLAYER,{pearl:1,idle:!P.moving,gy:gy-14,n:26,trail:PTRAIL.slice(0,-1)});
 if(pts){for(const i of[5,14]){const p2=pts[i];if(p2&&Math.random()<.35)part(p2[0]+R(-8,8),p2[1]+R(6,14),R(-20,20),R(10,30),.8,'rgba(255,255,255,.6)',R(4,8))}const h=pts[1];if(h&&Math.random()<.5)part(h[0],h[1]-10,R(-30,30),R(-40,-10),.7,pick(['#7dffc8','#2fbf8f','#ffffff']),R(2,4))}
 if(Math.random()<.5)part(x+R(-80,80),y+R(-40,30),R(-20,20),R(-40,-10),.8,pick(['#ffd23a','#7dffc8','#ffffff']),R(2,4))};
const _upDFace11=upDFace;upDFace=function(dt){const prev=dTurn;_upDFace11(dt);const turnV=(dTurn-prev)/Math.max(dt,.001);dTilt+=((P.moving?Math.sin(P.mvA)*.08*dTurn:0)-turnV*.02-dTilt)*Math.min(1,dt*5);dTilt=cl(dTilt,-.25,.25);const want=cl(Math.sin(P.face)*.35,-.35,.35)*(Math.cos(P.face)>=0?1:1);dHead+=(want-dHead)*Math.min(1,dt*6);if(!(P.form&&P.form.id==='dragon'))PTRAIL.length=0};
/* western: glowing wing veins, scale embers, jaw drip */
const _drawWest11=drawWestDragon;drawWestDragon=function(x,y){_drawWest11(x,y);const S=1.45;if(Math.random()<.6)part(x+R(-50,50),y+R(-30,20),R(-15,15),-R(30,70),.7,pick(['#ffb347','#ff7a2a','#ffd23a']),R(2,4));
 const jx=x+dTurn*(44+20)*S,jy=y-(54-12)*S;if(Math.random()<.4)part(jx+R(-4,4),jy,R(-10,10),R(40,90),.5,pick(['#ff5a1f','#ffd23a']),R(3,5));
 g.globalAlpha=.35+.25*Math.sin(T*4);g.strokeStyle='#ffb347';g.lineWidth=1.5;for(let i=0;i<3;i++){const b=-2.4+i*.35;g.beginPath();g.moveTo(x-dTurn*8,y-30);g.quadraticCurveTo(x-dTurn*60*Math.cos(b+1),y-80,x-dTurn*(120+i*20)*Math.cos(b+.9)*.7,y-95+i*20);g.stroke()}g.globalAlpha=1};
/* Tianlong follows its own path too */
const _drawRM11=drawRaidMob;drawRaidMob=function(m,x,y,f,bb){if(m.t==='tianlong'){m.etr=m.etr||[];const hy=y-34+bb,l=m.etr[m.etr.length-1];if(!l||D(x,hy,l[0],l[1])>3){m.etr.push([x,hy]);if(m.etr.length>500)m.etr.shift()}const z=m.diveT>0?Math.sin(Math.min(1,(1.15-m.diveT)/1.15)*Math.PI)*260:0;g.globalAlpha=z>200?.4:1;
  eastDragon(x,hy-z,m.face,1.5,EAST_BOSS,{pearl:1,n:28,gy:y-20,trail:z>0?null:m.etr.slice(0,-1)});g.globalAlpha=1;if(m.phase2){g.globalAlpha=.18+.1*Math.sin(T*8);C(x,y-30,m.r*1.6,'#bfe9ff');g.globalAlpha=1}if(Math.random()<.2)addFx({k:'spark',x:x+R(-60,60),y:y-40+R(-40,40),dur:.2});return}_drawRM11(m,x,y,f,bb)};
const _upNew11=upNew;upNew=function(dt){_upNew11(dt);upMenace(dt);if(P.leap&&P.leap.cloud){const k=P.leap.t/P.leap.dur;P.z=k<.6?Math.sin(k/.6*Math.PI/2)*240:240*(1-(k-.6)/.4)**2;if(Math.random()<.8)part(P.x+R(-24,24),P.y-P.z+20,R(-20,20),R(20,60),.6,pick(['#fff3c8','#ffd23a','#7dffc8']),R(3,6))}};
