/* Dragon Sea v27 — Kitsune Fruit (mythic), Lv 55 cutscene, Kitsune Shrine trial, Kitsune Raid, Awakened Cosmic Kitsune */

const KIT_LV=55;
/* ---------- fruit ---------- */
ELMAP.kitsune='kitsune';ELC.kitsune='#9a8aff';
SFX2.kitsune=b=>{tone(880,.22*b,'sine',.035*b,520);tone(1320,.15*b,'triangle',.02*b,-300,.05);noise(.25*b,.04*b,'bandpass',2600,900)};
BURST2.kitsune=(x,y,r,big)=>{for(let i=0;i<(big?16:7);i++){const b=R(0,6.28);part(x,y,Math.cos(b)*R(60,200),Math.sin(b)*R(60,200)-60,.55,pick(['#9a8aff','#7ad8ff','#ffffff','#d88aff']),R(3,7))}if(big)ring(x,y,r*.8,'#9a8aff',.35)};
ITEMS.kitsune={type:'fruit',name:'Kitsune Fruit',rar:'mythic',col:'#9a8aff',el:'kitsune',b:25,cd:.4,
 desc:'The fruit of the nine-tailed fox. Blink through enemies, burn them with foxfire, and transform into a glowing nine-tailed spirit fox.',
 m1:{k:'melee',rg:70,w:1.25,d:1,kb:120,eff:{burn:1}},m1d:'Foxfire claw: a fast slash that burns.',
 sk:[{n:'Fox Fire',cd:6,m:0,desc:'Throw five blue foxfire flames in a fan.',a:[{k:'proj',n:5,spread:.7,spd:640,r:13,d:1.4,life:.6,vis:'orb',eff:{burn:2},col:'#8a9aff'}]},
     {n:'Spirit Step',cd:8,m:10,desc:'Blink behind the nearest enemy and slash it.',a:[{k:'kstep',rg:380,d:3,n:1}]},
     {n:'Kitsune Form',cd:40,m:25,desc:'Become a nine-tailed spirit fox for 35s with 4 new moves and the Kitsune Dash on F. You move 20% faster.',a:[{k:'kform'}]},
     {n:'Foxfire Wave',cd:10,m:40,desc:'A ring of foxfire bursts out from you and burns everything it touches.',a:[{k:'kwave',max:280,d:2.6}]}]};
ITEMS.kitsune.moves=4;FRUITS.push('kitsune');
FP.kitsune=[['Fox Spirit','+6% movement speed'],['Fragile Spirit','Take 5% more damage']];
const KF_M1={k:'melee',rg:80,w:1.4,d:1.2,kb:140,eff:{burn:2}};
const KF_SK=[
 {n:'Foxfire Orbs',cd:6,m:0,desc:'Nine foxfire orbs circle you, then fly at enemies.',a:[{k:'korbs',n:9,d:1.3}]},
 {n:'Spirit Step',cd:6,m:0,desc:'Blink behind two enemies in a row, slashing each one.',a:[{k:'kstep',rg:420,d:3.2,n:2}]},
 {n:'Illusion Clones',cd:10,m:0,desc:'Three fox clones dash at enemies and explode in foxfire.',a:[{k:'kclone',n:3,d:2.8}]},
 {n:'Nine-Tailed Judgment',cd:20,m:0,desc:'Cutscene: your nine tails rain foxfire over the whole area.',a:[{k:'kjudg',d:7}]}];
const KC_SK=[
 {n:'Starfire Orbs',cd:6,m:0,desc:'Nine star orbs leave trails and explode when they hit.',a:[{k:'korbs',n:9,d:1.6,star:1}]},
 {n:'Nebula Step',cd:6,m:0,desc:'Blink behind three enemies in a row in a flash of stardust.',a:[{k:'kstep',rg:460,d:3.4,n:3,star:1}]},
 {n:'Galaxy Clones',cd:10,m:0,desc:'Three cosmic clones fire star bolts, then explode.',a:[{k:'kclone',n:3,d:3.2,shoot:1}]},
 {n:'Cosmic Judgment',cd:20,m:0,desc:'Cutscene: the sky turns to space and a meteor storm crashes down.',a:[{k:'kjudg',d:9,cos:1}]}];
const kAwk=()=>!!(save.kawk&&save.kmode!=='norm');
FMOVE.kitsune={n:'Kitsune Dash',cd:2.5,form:1,key:'formFkitsune',a:{k:'kdash',d:1.2}};
{const _hf=hudF;hudF=function(id){if(id==='kitsune'&&P.form&&P.form.id==='kitsune')return FMOVE.kitsune;return _hf(id)}}
{const _in=inMul;inMul=function(e){return _in(e)*(fp('kitsune')?1.05:1)}}
const STAR_GLIDE={n:'Star Glide',m:0,dur:0,cd:1,spd:1.9,desc:'Glide on a trail of stardust as long as you want. Only while using the Awakened Cosmic Kitsune.'};
function syncKitFly(){const on=kAwk();if(on&&!FLY.kitsune)FLY.kitsune=STAR_GLIDE;else if(!on&&FLY.kitsune){if(P.fly&&P.fly.id==='kitsune')landFly();delete FLY.kitsune}}

/* ---------- fox drawing ---------- */
const KP={norm:{body:'#f6f0ff',body2:'#d8d0f0',tip:'#8a7aff',tip2:'#7ad8ff',glow:'140,120,255',eye:'#4a2aff',mark:'#ff5a8a'},
 cosmic:{body:'#14183a',body2:'#2a1f5a',tip:'#ff7ad8',tip2:'#7ad8ff',glow:'180,120,255',eye:'#fff6d0',mark:'#ffd23a',stars:1},
 spirit:{body:'rgba(170,200,255,.8)',body2:'rgba(130,160,255,.7)',tip:'#7ad8ff',tip2:'#ffffff',glow:'122,216,255',eye:'#ffffff',mark:'#7ad8ff'},
 guard:{body:'#f8f0e8',body2:'#e0d0c0',tip:'#ff4a3a',tip2:'#ffb347',glow:'255,90,60',eye:'#ff2a1a',mark:'#ff2a1a'},
 tamamo:{body:'#10142e',body2:'#2a1a50',tip:'#ffd23a',tip2:'#ff7ad8',glow:'255,210,80',eye:'#ffd23a',mark:'#ffd23a',stars:1}};
function drawFox(x,y,s,a,pal,o){o=o||{};const n=o.n||9,t=T+(o.ph||0),run=o.run?Math.sin(t*16):0;g.save();g.translate(x,y);
 const gr=g.createRadialGradient(0,0,4*s,0,0,70*s);gr.addColorStop(0,`rgba(${pal.glow},.35)`);gr.addColorStop(1,`rgba(${pal.glow},0)`);g.fillStyle=gr;g.beginPath();g.arc(0,0,70*s,0,6.28);g.fill();
 g.rotate(a);if(Math.cos(a)<0)g.scale(1,-1);g.scale(s,s);
 for(let i=0;i<n;i++){const f=n>1?i/(n-1)-.5:0,b=Math.PI+f*2.1+Math.sin(t*3+i*.7)*.14,L=52+Math.abs(f)*-8,bx=-20,by=0,mx=bx+Math.cos(b-.25*Math.sign(f||1))*L*.55,my=by+Math.sin(b-.25*Math.sign(f||1))*L*.55,ex=bx+Math.cos(b)*L,ey=by+Math.sin(b)*L,nx=-Math.sin(b),ny=Math.cos(b);
  const tg=g.createLinearGradient(bx,by,ex,ey);tg.addColorStop(0,pal.body2);tg.addColorStop(.55,pal.stars?pal.tip2:pal.body);tg.addColorStop(1,pal.tip);g.fillStyle=tg;
  g.beginPath();g.moveTo(bx+nx*6,by+ny*6);g.quadraticCurveTo(mx+nx*11,my+ny*11,ex,ey);g.quadraticCurveTo(mx-nx*11,my-ny*11,bx-nx*6,by-ny*6);g.closePath();g.fill();
  g.fillStyle=`rgba(${pal.glow},.55)`;g.beginPath();g.arc(ex,ey,4+Math.sin(t*8+i)*1.2,0,6.28);g.fill()}
 for(const[lx,ly,ph]of[[12,9,0],[12,-9,3.14],[-12,9,3.14],[-12,-9,0]]){g.fillStyle=pal.body2;g.beginPath();g.ellipse(lx+Math.sin(t*16+ph)*4*(o.run?1:0),ly,7,4,0,0,6.28);g.fill()}
 const body=()=>{g.beginPath();g.ellipse(0,0,26,14,0,0,6.28);g.moveTo(36,0);g.arc(24,0,12,0,6.28)};
 g.fillStyle=pal.body;body();g.fill();
 if(pal.stars){g.save();body();g.clip();const ng=g.createLinearGradient(-26,-14,36,14);ng.addColorStop(0,'rgba(255,90,200,.35)');ng.addColorStop(.5,'rgba(90,90,255,.25)');ng.addColorStop(1,'rgba(90,220,255,.3)');g.fillStyle=ng;g.fillRect(-30,-16,70,32);
  for(let i=0;i<22;i++){const sx=-24+((i*37)%58),sy=-12+((i*53)%24),tw=.5+.5*Math.sin(t*4+i*1.7);g.fillStyle=`rgba(255,255,255,${.4+.6*tw})`;g.beginPath();g.arc(sx,sy,i%5===0?1.6:.9,0,6.28);g.fill()}g.restore()}
 for(const sd of[-1,1]){g.fillStyle=pal.body;g.beginPath();g.moveTo(22,sd*6);g.lineTo(18,sd*22);g.lineTo(30,sd*9);g.closePath();g.fill();g.fillStyle=pal.tip;g.beginPath();g.moveTo(20,sd*16);g.lineTo(18,sd*22);g.lineTo(23,sd*17);g.fill()}
 g.fillStyle=pal.body;g.beginPath();g.ellipse(36,0,8,5.5,0,0,6.28);g.fill();g.fillStyle='#1a1a2a';g.beginPath();g.arc(43,0,2,0,6.28);g.fill();
 for(const sd of[-1,1]){g.fillStyle=pal.eye;g.beginPath();g.ellipse(28,sd*5,2.6,1.6,0,0,6.28);g.fill()}
 g.fillStyle=pal.mark;g.beginPath();g.moveTo(17,0);g.lineTo(22,-2);g.lineTo(26,0);g.lineTo(22,2);g.fill();
 g.restore();if(!o.noWisp)for(let i=0;i<3;i++){const b=t*2.4+i*2.09,wx=x+Math.cos(b)*44*s,wy=y+Math.sin(b)*24*s-10*s;g.fillStyle=`rgba(${pal.glow},.35)`;g.beginPath();g.arc(wx,wy,7*s,0,6.28);g.fill();g.fillStyle=pal.tip2;g.beginPath();g.arc(wx,wy,3*s,0,6.28);g.fill()}}
{const _fm=fruitModel;fruitModel=function(x,y,r,id,t,X){if(id!=='kitsune')return _fm(x,y,r,id,t,X);X=X||g;
 const gr=X.createRadialGradient(x-r*.4,y-r*.4,r*.1,x,y,r*1.15);gr.addColorStop(0,'#e8e0ff');gr.addColorStop(.6,'#8a7aff');gr.addColorStop(1,'#2a1a6a');X.fillStyle=gr;X.beginPath();X.arc(x,y,r,0,6.28);X.fill();
 X.strokeStyle='rgba(255,255,255,.75)';X.lineWidth=Math.max(1,r*.12);X.beginPath();for(let i=0;i<=16;i++){const a=i*.42+t,rr=i/16*r*.7;X.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}X.stroke();
 for(const sd of[-1,1]){X.fillStyle='#7ad8ff';X.beginPath();X.moveTo(x+sd*r*.25,y-r*.85);X.quadraticCurveTo(x+sd*r*.75,y-r*1.4,x+sd*r*.55,y-r*.55);X.fill();X.fillStyle='#ffffff';X.beginPath();X.arc(x+sd*r*.55,y-r*1.05,r*.1,0,6.28);X.fill()}
 for(let i=0;i<3;i++){const a=t*2+i*2.09;X.fillStyle='rgba(180,200,255,.8)';X.beginPath();X.arc(x+Math.cos(a)*r*1.25,y+Math.sin(a)*r*.6,Math.max(1,r*.12),0,6.28);X.fill()}}}

/* ---------- form ---------- */
{const _sf=startForm;startForm=function(id,dur){if(id!=='kitsune')return _sf(id,dur);const it=ITEMS.kitsune;if(!it._sk){it._sk=it.sk;it._m1=it.m1;it._cd=it.cd}
 const awk=kAwk();kitSync();it._sk=it.sk;it._m1=it.m1;it._cd=it.cd;P.form={id,t:dur,dur,fly:0,awk};it.sk=awk?KC_SK:KF_SK;it.m1=awk?KF_M1C:KF_M1N;it.cd=.3;for(let i=0;i<4;i++)P.cd['kitsune'+i]=0}}
{const _ef=endForm;endForm=function(){const was=P.form&&P.form.id==='kitsune';_ef();if(was){for(const i of[0,1,2,3])P.cd['kitsune'+i]=0;BURST2.kitsune(P.x,P.y,120,1)}}}
{const _dp=drawP;drawP=function(){if(P.form&&P.form.id==='kitsune'&&!P.dead&&!P.sail){const ok=!(P.inv>0&&Math.floor(T*20)%2);g.globalAlpha=ok?1:.55;shd(P.x,P.y+14,34,9);drawFox(P.x,P.y-8-(P.z||0),1.05,P.face,P.form.awk?KP.cosmic:KP.norm,{run:P.moving});g.globalAlpha=1;return}_dp()}}

/* ---------- moves ---------- */
const KO=[],KC=[],KW=[];let KD=null;
const kitCol=()=>kAwk()?pick(['#ff7ad8','#7ad8ff','#fff6d0']):pick(['#9a8aff','#7ad8ff','#ffffff']);
function kshot(x,y,ang,dmg,src,col){proj.push({x,y,vx:Math.cos(ang)*760,vy:Math.sin(ang)*760,a:ang,r:10,dmg,kb:120,hit:new Set(),life:.6,l0:.6,eff:{burn:2},vis:'orb',col,own:1,src,el:'kitsune'})}
{const _ra=runAct2;runAct2=function(a,id,dmgBase,src,face,col){if(_ra(a,id,dmgBase,src,face,col))return true;const dmg=(a.d||0)*dmgBase;
 switch(a.k){
 case'kform':{if(P.form&&P.form.id!=='kitsune')endForm();if(P.form){text(P.x,P.y-44,'Already transformed','#ccc',13);P.cd.kitsune2=T+1;return true}
  const awk=kAwk();startForm('kitsune',awk?60:35);doCallout(awk?'COSMIC KITSUNE':'KITSUNE FORM',awk?'#ff7ad8':'#9a8aff');flash=.5;shake=Math.max(shake,10);SFX2.kitsune(1.8);SND4.howl();
  for(let i=0;i<40;i++){const b=i/40*6.28;part(P.x,P.y,Math.cos(b)*R(150,320),Math.sin(b)*R(100,220),.7,kitCol(),R(4,8))}ring(P.x,P.y,180,awk?'#ff7ad8':'#9a8aff',.5);return true}
 case'kstep':{const n=a.n||1,hit=new Set();let any=0;for(let i=0;i<n;i++)after(i*.2,()=>{let t=null,bd=a.rg;for(const m of targets())if(!hit.has(m)){const d=D(P.x,P.y,m.x,m.y);if(d<bd){bd=d;t=m}}
   if(!t){if(i===0)text(P.x,P.y-44,'No target','#ccc',13);return}hit.add(t);const an=Math.atan2(t.y-P.y,t.x-P.x),bx=t.x+Math.cos(an)*(t.r+34),by=t.y+Math.sin(an)*(t.r+34);
   for(let k=0;k<10;k++)part(P.x+R(-12,12),P.y+R(-16,8),R(-40,40),R(-80,-10),.45,kitCol(),R(3,6));if(walk(bx,by,1)){P.x=bx;P.y=by}P.face=an+Math.PI;P.di=Math.max(P.di||0,.35);
   dealDmg(t,dmg,an,320,{stun:.45,burn:2},src);addFx({k:'impact',x:t.x,y:t.y-6,s:46,col:a.star?'#ff7ad8':'#9a8aff',dur:.3});BURST2.kitsune(t.x,t.y,80,1);SFX2.kitsune(1);shake=Math.max(shake,9);hitStop=Math.max(hitStop,.07);flash=Math.max(flash,.2);addFx({k:'shock',x:t.x,y:t.y,r:120,dur:.35});KX.push({k:'slash',x:t.x,y:t.y-6,a:an+Math.PI*.5,w:2.4,r:90,t:0,dur:.25,side:1,cos:a.star,fin:1})});return true}
 case'korbs':{flash=Math.max(flash,.2);addFx({k:'shock',x:P.x,y:P.y,r:130,dur:.35});for(let i=0;i<(a.n||9);i++)KO.push({a:i/(a.n||9)*6.28,t:0,life:4,dmg,src,star:a.star,tg:null,x:P.x,y:P.y,tr:[]});SFX2.kitsune(1.2);return true}
 case'kclone':{const ts=targets().filter(m=>D(P.x,P.y,m.x,m.y)<520).sort((p,q)=>D(P.x,P.y,p.x,p.y)-D(P.x,P.y,q.x,q.y));
  for(let i=0;i<(a.n||3);i++){const m=ts[i%Math.max(1,ts.length)],b=P.face+(i-1)*.7,tx=m?m.x:P.x+Math.cos(b)*260,ty=m?m.y:P.y+Math.sin(b)*260;KC.push({x:P.x,y:P.y,sx:P.x,sy:P.y,tx,ty,t:0,dur:.55,dmg,src,shoot:a.shoot,fired:0,m,a:Math.atan2(ty-P.y,tx-P.x)})}
  SFX2.kitsune(1.4);burst(P.x,P.y,'#9a8aff',24);flash=Math.max(flash,.3);addFx({k:'shock',x:P.x,y:P.y,r:160,dur:.4});return true}
 case'kwave':{KW.push({x:P.x,y:P.y,r:20,max:a.max||280,dmg,src,hit:new Set()});KW.push({x:P.x,y:P.y,r:-60,max:a.max||280,dmg:0,src,hit:new Set()});SFX2.kitsune(1.6);shake=Math.max(shake,12);flash=Math.max(flash,.35);for(let i=0;i<40;i++){const b=i/40*6.28;part(P.x,P.y,Math.cos(b)*420,Math.sin(b)*300,.6,kitCol(),R(4,8))}return true}
 case'kdash':{const an=P.moving?P.mvA:P.face;flash=Math.max(flash,.15);KD={t:.22,vx:Math.cos(an)*1500,vy:Math.sin(an)*1500,dmg,src,hit:new Set()};P.di=Math.max(P.di||0,.3);SFX2.kitsune(.8);return true}
 case'kjudg':{if(cine)return true;document.body.classList.add('cin');cine={k:'kit',kind:'judg',t:0,dur:a.cos?3.8:3.2,cos:a.cos,title:a.title,dmg,src,m:{x:P.x,y:P.y},fr:{}};P.di=4.5;return true}}
 return false}}
function upKit(dt){if(FLY.kitsune){if(P.fly&&P.fly.id==='kitsune')landFly();delete FLY.kitsune}kitSync();
 for(let i=KO.length-1;i>=0;i--){const o=KO[i];o.t+=dt;o.life-=dt;if(o.t<.7){o.a+=dt*7;o.x=P.x+Math.cos(o.a)*70;o.y=P.y-8+Math.sin(o.a)*44}else{if(!o.tg||o.tg.dead)o.tg=nearestT(560);if(!o.tg){o.a+=dt*7;o.x=P.x+Math.cos(o.a)*70;o.y=P.y-8+Math.sin(o.a)*44}else{const an=Math.atan2(o.tg.y-o.y,o.tg.x-o.x);o.x+=Math.cos(an)*820*dt;o.y+=Math.sin(an)*820*dt;
   if(D(o.x,o.y,o.tg.x,o.tg.y)<o.tg.r+12){dealDmg(o.tg,o.dmg,an,140,{burn:2},o.src);if(o.star){circHit(o.x,o.y,70,o.dmg*.6,200,{burn:1},o.src);addFx({k:'impact',x:o.x,y:o.y,s:40,col:'#ff7ad8',dur:.3})}BURST2.kitsune(o.x,o.y,50,0);o.life=0}}}
  o.tr.push([o.x,o.y]);if(o.tr.length>(o.star?10:5))o.tr.shift();if(o.life<=0)KO.splice(i,1)}
 for(let i=KC.length-1;i>=0;i--){const c=KC[i];c.t+=dt;const k=Math.min(1,c.t/c.dur);c.x=c.sx+(c.tx-c.sx)*k;c.y=c.sy+(c.ty-c.sy)*k;
  if(c.shoot&&!c.fired&&k>.35){c.fired=1;const m=c.m&&!c.m.dead?c.m:nearestT(500);for(let j=-1;j<=1;j++)kshot(c.x,c.y,(m?Math.atan2(m.y-c.y,m.x-c.x):c.a)+j*.15,c.dmg*.4,c.src,'#ff9ae8')}
  if(k>=1){circHit(c.x,c.y,95,c.dmg,380,{burn:2,stun:.3},c.src);addFx({k:'shock',x:c.x,y:c.y,r:110,dur:.4});BURST2.kitsune(c.x,c.y,100,1);SFX2.kitsune(1);KC.splice(i,1)}}
 for(let i=KW.length-1;i>=0;i--){const w=KW[i];w.r+=dt*620;for(const m of targets())if(w.dmg&&w.r>0&&!w.hit.has(m)&&Math.abs(D(w.x,w.y,m.x,m.y)-w.r)<m.r+24){w.hit.add(m);dealDmg(m,w.dmg,Math.atan2(m.y-w.y,m.x-w.x),420,{burn:3},w.src)}if(w.r>=w.max)KW.splice(i,1)}
 if(KD){KD.t-=dt;const steps=3;for(let s=0;s<steps;s++)mv(P,KD.vx*dt/steps,KD.vy*dt/steps,1);if(Math.random()<.9)part(P.x+R(-10,10),P.y+R(-10,6),-KD.vx*.05,-KD.vy*.05,.4,kitCol(),R(4,7));
  for(const m of targets())if(!KD.hit.has(m)&&D(P.x,P.y,m.x,m.y)<m.r+40){KD.hit.add(m);dealDmg(m,KD.dmg,Math.atan2(m.y-P.y,m.x-P.x),260,{burn:1},KD.src)}if(KD.t<=0)KD=null}
 if(P.form&&P.form.id==='kitsune'&&Math.random()<.35)part(P.x+R(-30,30),P.y+R(-20,10),0,-40,.6,kitCol(),R(2,5));
 if(P.fly&&P.fly.id==='kitsune'&&Math.random()<.8)part(P.x+R(-16,16),P.y+R(-4,10),R(-20,20),R(10,40),.8,pick(['#ff7ad8','#7ad8ff','#fff6d0','#9a8aff']),R(2,5))}
function drawKit(){for(const o of KO){const c=o.star?'#ff9ae8':'#9aa8ff';for(let j=0;j<o.tr.length;j++){const p=o.tr[j];g.globalAlpha=j/o.tr.length*.5;C(p[0],p[1],5,c)}g.globalAlpha=1;C(o.x,o.y,11,o.star?'rgba(255,122,216,.3)':'rgba(140,150,255,.3)');C(o.x,o.y,6,c);C(o.x-1.5,o.y-1.5,2.5,'#fff')}
 for(const c of KC){g.globalAlpha=.7;drawFox(c.x,c.y-6,.7,c.a,kAwk()?KP.cosmic:KP.spirit,{run:1,noWisp:1,ph:c.sx});g.globalAlpha=1}
 for(const w of KW){if(w.r<=0)continue;g.strokeStyle=`rgba(154,138,255,${1-w.r/w.max})`;g.lineWidth=14;g.beginPath();g.ellipse(w.x,w.y,w.r,w.r*.7,0,0,6.28);g.stroke();g.strokeStyle=`rgba(255,255,255,${.7*(1-w.r/w.max)})`;g.lineWidth=4;g.stroke()}}

/* ---------- cutscenes (k:'kit') ---------- */
const KSH=(()=>{const I={id:IS.length,name:'Kitsune Shrine',min:55,lv:'Shrine · Lv 55+',secret:1,world:0,c:[-5600,6300],sea:'#1a3a6a',sand:'#d8c8e8',grass:'#5a4a8a',grass2:'#4a3a7a',deco:'none',npc:[],spawn:[],chest:[],dig:[],land:[],sh:[[0,0,540,390]]};
 I.S=I.sh.map(s=>[I.c[0]+s[0],I.c[1]+s[1],s[2],s[3]]);const s=I.S[0];I.bb=[s[0]-s[2],s[1]-s[3],s[0]+s[2],s[1]+s[3]];IS.push(I);return I})();
const SHRINE_K={x:KSH.c[0],y:KSH.c[1]-120},KGATE={x:KSH.c[0]+260,y:KSH.c[1]+40};
function startKitCine(kind,dur,o){if(cine)return 0;document.body.classList.add('cin');cine=Object.assign({k:'kit',kind,t:0,dur,m:{x:P.x,y:P.y},fr:{}},o||{});for(const k in K)K[k]=0;mouse.l=0;tb.atk=0;joy.on=0;P.di=dur+.5;return 1}
const kOnce=k=>{if(!cine.fr[k]){cine.fr[k]=1;return 1}return 0};
function upKitCine(dt){const c=cine,t=c.t;
 if(c.kind==='intro'){cam.zk=.85;if(t>.2&&kOnce('a'))tone(110,3,'sine',.05,30);if(t>2&&kOnce('b')){SND4.howl();flash=.4}if(t>4.5&&kOnce('c')){for(let i=0;i<6;i++)tone(660+i*110,.3,'triangle',.03,0,i*.12)}if(t>8&&kOnce('d')){SFX2.kitsune(2)}}
 else if(c.kind==='judg'){c.m.x=P.x;c.m.y=P.y-40;cam.zk=c.cos?.8:.9;if(kOnce('a')){SND4.howl();SFX2.kitsune(2)}
  if(t>1.1&&t<2.6&&Math.random()<.7){const x=P.x+R(-480,480),y=P.y+R(-340,340);addFx({k:'impact',x,y,s:50,col:c.cos?'#ff7ad8':'#9a8aff',dur:.3});BURST2.kitsune(x,y,60,0);shake=Math.max(shake,8)}
  if(t>2.2&&kOnce('hit')){hitStop=.12;for(const m of targets())if(D(P.x,P.y,m.x,m.y)<560)dealDmg(m,c.dmg,Math.atan2(m.y-P.y,m.x-P.x),500,{burn:4,stun:1},c.src);flash=1;shake=26;SND3.boom();addFx({k:'shock',x:P.x,y:P.y,r:560,dur:.8})}}
 else if(c.kind==='awk'){cam.zk=.9;if(t>.3&&kOnce('a'))tone(80,4,'sine',.06,40);if(t>2.4&&kOnce('b')){flash=1;shake=24;SND4.howl();SND3.boom()}}
 if(t>=c.dur){const k=c.kind;cine=null;cam.zk=1;document.body.classList.remove('cin');P.di=.5;
  if(k==='intro'||k==='legend'){if(save.kcut&&k==='legend'){store();return}save.kcut=1;save.disc[KSH.id]=1;save.cmp=KSH.id;store();banner('Kitsune Shrine marked on your map','Your compass now points to it');}
  if(k==='awk'){open(`<h2>✦ Kitsune Fruit Awakened</h2><p>Tamamo's starlight is yours. Kitsune Form now turns you into the <b>Cosmic Kitsune</b> for 60 seconds.</p><p><b>Cosmic moves:</b> Starfire Orbs, Nebula Step, Galaxy Clones, Cosmic Judgment.<br><b>Starlight Claw</b> M1, plus new moves: Star Shower, Nebula Blink, Supernova Ring. You walk on water on trails of starlight.</p><p class="mut">You can switch between Normal and Cosmic Kitsune in your Bag.</p><div class="acts"><button class="btn" data-c="close">Amazing!</button></div>`,'kawk')}}}
function drawKitCine(){const c=cine,t=c.t,k=Math.min(1,t*3,(c.dur-t)*3),bh=H*.11*k,S=Math.min(W,H)/600;
 if(c.kind==='intro'){const da=Math.min(.85,t*.5,(c.dur-t)*.8);g.fillStyle=`rgba(8,6,30,${Math.max(0,da)})`;g.fillRect(0,0,W,H);
  for(let i=0;i<26;i++){const b=t*.8+i*.24,r=Math.min(W,H)*(.15+.3*((i*37)%10)/10);C(W/2+Math.cos(b)*r,H*.45+Math.sin(b)*r*.5,3+((i*13)%4),`rgba(140,150,255,${.5*Math.min(1,t)})`)}
  if(t>1.6){const a=Math.min(1,(t-1.6)*1.5),s=S*2.4*(.8+.2*Math.min(1,(t-1.6)));g.globalAlpha=a;drawFox(W/2,H*.44,s,-Math.PI/2+Math.sin(t*.6)*.05,KP.norm,{n:Math.min(9,Math.floor((t-1.6)*4)+1)});g.globalAlpha=1}
  g.fillStyle='#000';g.fillRect(0,0,W,bh);g.fillRect(0,H-bh,W,bh);
  kcap('A strange light fills the sky…','',.4,2.2,'#c8c0ff');kcap('THE NINE-TAILED FOX','The Kitsune has been watching you',2.6,5.6,'#9a8aff');
  kcap('"You have grown strong, little captain."','',5.8,8.2,'#f6ead0');kcap('"Find my shrine, and the power of the Kitsune is yours."','Kitsune Shrine · far to the southwest',8.4,12,'#ffd23a')}
 else if(c.kind==='judg'){const a=Math.min(.75,t*1.2,(c.dur-t)*2);g.fillStyle=c.cos?`rgba(10,6,40,${a})`:`rgba(30,20,80,${a*.6})`;g.fillRect(0,0,W,H);
  if(c.cos)for(let i=0;i<60;i++){const sx=(i*97)%W,sy=(i*61)%H;C(sx,sy,i%7?1:2,`rgba(255,255,255,${a*(.5+.5*Math.sin(t*5+i))})`)}
  if(t<2.4){const s=S*2*Math.min(1,t*1.5);g.globalAlpha=Math.min(1,t*2);drawFox(W/2,H*.4,s,-Math.PI/2,c.cos?KP.cosmic:KP.norm,{});g.globalAlpha=1}
  if(t>1&&t<2.6)for(let i=0;i<14;i++){const p=((t-1)*1.6+i*.07)%1,x=(i*131+t*40)%W,y=-40+p*H*1.1;g.strokeStyle=c.cos?'rgba(255,170,230,.8)':'rgba(160,170,255,.8)';g.lineWidth=4;g.beginPath();g.moveTo(x-30,y-60);g.lineTo(x,y);g.stroke();C(x,y,7,c.cos?'#fff6d0':'#ffffff')}
  g.fillStyle='#000';g.fillRect(0,0,W,bh);g.fillRect(0,H-bh,W,bh);kcap(c.title||(c.cos?'COSMIC JUDGMENT':'NINE-TAILED JUDGMENT'),'Kitsune Fruit · Ultimate',.3,2,c.cos?'#ff7ad8':'#9a8aff')}
 else if(c.kind==='awk'){const a=Math.min(.85,t,(c.dur-t)*1.5);g.fillStyle=`rgba(6,4,24,${a})`;g.fillRect(0,0,W,H);for(let i=0;i<80;i++){const sx=(i*97)%W,sy=(i*61)%H;C(sx,sy,i%9?1:2,`rgba(255,255,255,${a*(.5+.5*Math.sin(t*4+i))})`)}
  const ng=g.createRadialGradient(W/2,H*.45,10,W/2,H*.45,Math.max(W,H)*.6);ng.addColorStop(0,`rgba(255,120,220,${.35*a})`);ng.addColorStop(.5,`rgba(90,90,255,${.25*a})`);ng.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=ng;g.fillRect(0,0,W,H);
  if(t>.8){g.globalAlpha=Math.min(1,(t-.8)*1.5);drawFox(W/2,H*.44,S*2.6,-Math.PI/2+Math.sin(t)*.05,KP.cosmic,{});g.globalAlpha=1}
  g.fillStyle='#000';g.fillRect(0,0,W,bh);g.fillRect(0,H-bh,W,bh);kcap('KITSUNE FRUIT AWAKENED','The Cosmic Kitsune answers your call',2.4,c.dur,'#ff7ad8')}}
function kcap(txt,sub,t0,t1,col){const t=cine.t;if(t<t0||t>t1)return;const a=Math.max(0,Math.min(1,(t-t0)*2.5,(t1-t)*2.5)),y=H*.8-H*.04;g.globalAlpha=a;g.fillStyle='rgba(10,6,30,.6)';g.fillRect(0,y-Math.min(44,W*.06),W,Math.min(80,W*.11));
 label(W/2,y,txt,col,Math.min(txt.length>34?30:44,W*(txt.length>34?.04:.06)),"'Pirata One',serif",400);if(sub)label(W/2,y+Math.min(24,W*.04),sub,'#f6ead0',Math.min(15,W*.028));g.globalAlpha=1}
{const _u=update;update=function(dt){if(cine&&cine.k==='kit'){cine.t+=dt;upFx(dt);upKitCine(dt);return}_u(dt);if(!cine){upKit(dt);upKTrial(dt);kitChecks()}}}
{const _dc=drawCine;drawCine=function(){if(cine&&cine.k==='kit')return drawKitCine();_dc()}}
function kitChecks(){if(!gameOn||P.dead||isOpen()||arena||RAID)return;if(save.lv>=KIT_LV&&!save.kcut)startKitCine('legend',32)}

/* ---------- shrine & trial ---------- */
Object.assign(EN,{
 kspirit:{ab:'A spirit fox testing your strength. Pounces and throws foxfire.',n:'Trial Fox Spirit',lv:22,spd:150,r:22,rng:260,cd:1.1,shot:'spirit',sp:'pounce',spcd:3.5,hpx:4,duel:1},
 foxsp:{ab:'Spirit foxes that pounce and spit foxfire.',n:'Fox Spirit',lv:40,spd:160,r:18,rng:260,cd:1.1,shot:'spirit',sp:'pounce',spcd:4,hpx:1.6,raid:1,duel:1},
 oni:{ab:'Masked oni guards with heavy club slams.',n:'Oni Guard',lv:40,spd:85,r:22,rg:38,cd:1.4,sp:'slam',spcd:5,hpx:2.4,raid:1,duel:1},
 foxg1:{ab:'Twin of the Moon Guardian. Fast dashes and foxfire rings.',n:'Sun Guardian',title:'Raid Guardians · The Fox Guardians',lv:41,spd:140,r:38,rg:48,cd:1.1,boss:1,raid:1,duel:1,hpx:11,moves:['foxorbs','charge','mirror','phase']},
 foxg2:{ab:'Twin of the Sun Guardian. Blinks and copies its twin.',n:'Moon Guardian',title:'Raid Guardians · The Fox Guardians',lv:41,spd:140,r:38,rg:48,cd:1.1,boss:1,raid:1,duel:1,hpx:11,moves:['phase','foxorbs','mirror','charge']},
 tamamo:{ab:'Meteor foxfire, black-hole tails, sweeping star beams and spirit summons. Enrages at half health.',n:'Tamamo, the Cosmic Fox',title:'Raid Boss · Queen of the Night Sky',lv:44,spd:120,r:60,rg:70,cd:1,boss:1,raid:1,duel:1,hpx:34,moves:['meteor','bhtail','starbeam','foxorbs','summon','starbeam'],summon:'foxsp'}});
Object.assign(NEWMOB,{kspirit:1,foxsp:1,oni:1,foxg1:1,foxg2:1,tamamo:1});
Object.assign(BMN,{foxorbs:'Foxfire rings!',mirror:'Mirror swap!',meteor:'Meteor foxfire!',bhtail:'Black-hole tails!',starbeam:'Star beams!'});
Object.assign(BSFX,{foxorbs:()=>SFX2.kitsune(1.5),mirror:()=>SFX2.kitsune(1),meteor:()=>SND3.boom(),bhtail:()=>SFX2.abyss&&SFX2.abyss(1.4),starbeam:()=>elSfx('storm','ult')});
function kitMove(m,mv,a){const dm=m.dmg;switch(mv){
 case'foxorbs':{const n=m.phase2?16:12;for(let i=0;i<n;i++)eShoot(m,a+i/n*6.283,'spirit',300,.7,{burn:2});after(.4,()=>{if(!m.dead)for(let i=0;i<n;i++)eShoot(m,a+(i+.5)/n*6.283,'spirit',300,.7,{burn:2})});m.hold=.8;return 1}
 case'mirror':{const tw=mobs.find(o=>o!==m&&!o.dead&&(o.t==='foxg1'||o.t==='foxg2'));if(tw){const x=m.x,y=m.y;m.x=tw.x;m.y=tw.y;tw.x=x;tw.y=y;burst(m.x,m.y,'#ffb347',14);burst(tw.x,tw.y,'#ffb347',14)}
  hz({k:'cone',x:m.x,y:m.y,r:220,a:Math.atan2(P.y-m.y,P.x-m.x),w:.8,warn:.45,dmg:dm*1.2,col:'#ff4a3a',eff:{burn:2}});m.hold=.9;return 1}
 case'meteor':for(let i=0;i<(m.phase2?14:10);i++)after(i*.14,()=>hz({k:'c',x:P.x+R(-160,160),y:P.y+R(-130,130),r:64,warn:.7,dmg:dm*.95,met:'boulder',col:'#ffd23a',eff:{burn:2}}));m.hold=1;return 1;
 case'bhtail':{const px=P.x,py=P.y;eZone(px,py,180,3,dm*.15,{pull:[px,py],slow:1},'#2a0a4a',{el:'whirl'});hz({k:'c',x:px,y:py,r:120,warn:2.4,dmg:dm*1.7,col:'#ff7ad8',eff:{stun:.8},big:1});m.hold=.8;return 1}
 case'starbeam':for(let i=0;i<7;i++)hz({k:'cone',x:m.x,y:m.y,r:560,a:a-1.3+i*.43,w:.17,warn:.45+i*.2,dmg:dm*1.15,col:'#ffd23a',eff:{burn:2}});m.hold=1.9;return 1}
 return 0}
{const old=duelMove;duelMove=(m,mv,a)=>kitMove(m,mv,a)||old(m,mv,a)}
{const _dn=drawNewMob;drawNewMob=function(m,x,y,f,bb,fx,fy){const t=m.t,fl=m.flash>0;
 if(t==='kspirit'||t==='foxsp'){drawFox(x,y-6,m.r/30,m.face,fl?KP.norm:KP.spirit,{n:t==='kspirit'?3:2,run:1,noWisp:t==='foxsp',ph:m.bob});return 1}
 if(t==='foxg1'||t==='foxg2'){drawFox(x,y-8,m.r/26,m.face,t==='foxg1'?KP.guard:{...KP.guard,body:'#2a2a3a',body2:'#1a1a2a',tip:'#7ad8ff',glow:'122,216,255',eye:'#7ad8ff',mark:'#7ad8ff'},{n:5,run:1,ph:t==='foxg2'?2:0});return 1}
 if(t==='tamamo'){if(Math.random()<.4)part(x+R(-m.r*2,m.r*2),y+R(-m.r,m.r),0,-20,1,pick(['#fff6d0','#ff7ad8','#ffd23a']),R(2,5));drawFox(x,y-14,m.r/24,m.face,KP.tamamo,{n:9,run:m.moving});return 1}
 if(t==='oni'){const s=m.r/20;C(x,y+2,16*s,f('#a33a2a'));C(x,y-14*s+bb,11*s,f('#f6f0e8'));for(const sd of[-1,1])tri(x+sd*6*s,y-22*s+bb,x+sd*10*s,y-34*s+bb,x+sd*2*s,y-24*s+bb,'#f2c14e');g.fillStyle='#1a1a1a';g.fillRect(x-6*s,y-16*s+bb,4*s,2*s);g.fillRect(x+2*s,y-16*s+bb,4*s,2*s);g.fillStyle='#a33a2a';g.fillRect(x-5*s,y-10*s+bb,10*s,2*s);
  g.save();g.translate(x,y-2);g.rotate(m.face+.7);g.fillStyle='#4a2a1a';g.fillRect(8,-4,30*s,8);for(let i=0;i<4;i++)C(18+i*6*s,0,2.2,'#c9c9c9');g.restore();return 1}
 return _dn(m,x,y,f,bb,fx,fy)}}
let KT=null;
function startKTrial(){if(KT||save.kfruit||save.lv<KIT_LV)return;closeOv();KT={n:0,m:null};banner('Trial of the Fox','Defeat 3 fox spirits in a row');SND4.howl();spawnKSpirit()}
function spawnKSpirit(){const m=mk('kspirit',SHRINE_K.x+R(-120,120),SHRINE_K.y+120,KSH.id,0);const L=Math.max(KIT_LV,save.lv);m.hp=Math.round(m.hp*ehp(L)/ehp(22));m.max=m.hp;m.dmg=Math.round(m.dmg*edmg(L)/edmg(22));m.lv=L;m.temp=1;m.aggro=1;mobs.push(m);KT.m=m;
 KT.dummy={n:`Trial of the Fox · spirit ${KT.n+1} / 3`,hp:m.hp,max:m.max,dead:0};arena={x:SHRINE_K.x,y:SHRINE_K.y+120,r:420,m:KT.dummy};burst(m.x,m.y,'#9a8aff',20);SFX2.kitsune(1.5)}
function upKTrial(dt){if(!KT)return;if(P.dead){KT=null;arena=null;return}const m=KT.m;KT.dummy.hp=m.dead?0:m.hp;if(!m.dead)return;KT.n++;
 if(KT.n<3){text(P.x,P.y-60,`Spirit ${KT.n} / 3 defeated!`,'#9a8aff',18);after(1.2,()=>{if(KT)spawnKSpirit()})}
 else{KT=null;arena=null;save.kfruit=1;store();doCallout('TRIAL COMPLETE','#9a8aff');flash=.6;banner('The Kitsune smiles','You earned the Kitsune Fruit!');after(1.6,()=>foundFruit({k:'fruit',id:'kitsune',x:P.x,y:P.y,cool:0}))}}

/* ---------- raid ---------- */
TRINK.kittrophy=['Moonlit Shrine Trophy','Proof you outshone Tamamo','#ff7ad8'];
const KIT_I=(()=>{const I={id:IS.length,name:'Moonlit Shrine',min:55,lv:'Raid · Lv 55',secret:1,raid:'kit',world:0,c:[17500,3400],sea:'#0e1a3a',sand:'#3a2a4a',grass:'#2a1a3a',grass2:'#3a2450',deco:'none',npc:[],spawn:[],chest:[],dig:[],land:[],sh:[[0,0,640,470]]};
 I.S=I.sh.map(s=>[I.c[0]+s[0],I.c[1]+s[1],s[2],s[3]]);const s=I.S[0];I.bb=[s[0]-s[2],s[1]-s[3],s[0]+s[2],s[1]+s[3]];IS.push(I);return I})();
const KRC={x:KIT_I.c[0],y:KIT_I.c[1]};
RDEF.kit={k:'kit',name:'Trial of the Moonlit Shrine',I:KIT_I,c:KRC,gate:KGATE,waves:[[['foxsp',3],['oni',2]],[['foxsp',4],['oni',3]]],b1:['foxg1','foxg2'],b2:['tamamo'],w:'Fox Spirits & Oni Guards',cd:'kitCd',clr:'kitClears',trophy:'kittrophy',awk:0,final:'Tamamo fades into the stars!',twin:'The Fox Guardians'};
Object.assign(ITEMS,{moonveil:{type:'sword',name:'Moonveil Katana',rar:'mythic',col:'#ff7ad8',b:34,cd:.28,len:64,boss:'tamamo',desc:"Tamamo's blade, forged from moonlight. Every swing leaves a trail of stars.",
 m1:{k:'melee',rg:90,w:1.1,d:1,kb:160,eff:{burn:1}},
 sk:[{n:'Crescent Moon',cd:6,m:0,desc:'Fire a huge crescent of moonlight that cuts through everything.',a:[{k:'proj',spd:700,r:30,d:3,pierce:1,life:.6,vis:'crescent',eff:{burn:2},col:'#ff9ae8'}]},
     {n:'Starfall Dash',cd:10,m:10,desc:'Dash through enemies, leaving falling stars behind.',a:[{k:'dash',dist:320,d:3.6,w:56,eff:{stun:.5}}]}]}});
Object.assign(WART,{moonveil:{sh:'katana',c1:'#fff0fa',c2:'#ff7ad8',guard:'round',hilt:'#1a1440',gc:'#ffd23a',glow:'#ff7ad8',wrap:'#5a3aaa'}});
RDROP.tamamo='moonveil';
{const _rs=raidStart;raidStart=function(force,k='sky'){if(k==='kit'&&!force&&save.lv<KIT_LV){text(P.x,P.y-50,'You must be level '+KIT_LV,'#ff8a7a',15);return}_rs(force,k);if(RAID&&RAID.d.k==='kit'){if(save.eq.fruit==='kitsune'&&!save.kawk)banner(RAID.d.name,'Clear all 3 stages to awaken your Kitsune fruit');}}}
{const _rw=raidWin;raidWin=function(){const d=RAID.d;_rw();if(d.k==='kit'&&save.eq.fruit==='kitsune'&&!save.kawk){if(P.form)endForm();save.kawk=1;save.kmode='cosmic';store();after(1,()=>startKitCine('awk',5))}}}
function kitGate(){const lv=save.lv>=KIT_LV,cd=raidCdLeft('kit'),ok=lv&&!cd,kf=save.eq.fruit==='kitsune';
 open(`<h2>⛩️ Trial of the Moonlit Shrine</h2><p><i>"Through the gate waits Tamamo, the Cosmic Fox. Shine brighter than her stars, and the Kitsune will wake."</i></p>
 <p>${lv?'✔':'✘'} Level ${KIT_LV} <span style="opacity:.7">(you are ${save.lv})</span><br>${save.kawk?'✔ Your Kitsune is already awakened':kf?'✔ Kitsune Fruit eaten: clearing the raid awakens it':'✦ Eat the Kitsune Fruit before entering to awaken it (you can still enter for rewards)'}${cd?`<br>✘ Recovering from your last attempt: ${Math.ceil(cd)}s`:''}</p>
 <p style="opacity:.85">3 stages: Fox Spirits &amp; Oni Guards (2 waves) → The Fox Guardians (twins) → Tamamo, the Cosmic Fox. If you die, the raid ends.<br>Guaranteed drop: ⚔️ <b>Moonveil Katana</b> from Tamamo. Plus a Dragon Scale and 30,000 coins. Cleared ${save.kitClears||0} times.</p>
 <div class="acts"><button class="btn ${ok?'':'alt'}" data-c="kitEnter" ${ok?'':'disabled'}>${lv?(cd?'Not ready':'Enter the Shrine'):'Level '+KIT_LV+' required'}</button><button class="btn alt" data-c="close">Leave</button></div>`,'kraid')}
function kitShrine(){if(!save.kfruit&&save.lv<KIT_LV){open(`<h2>🦊 Kitsune Shrine</h2><p><i>"You are not ready yet, little captain. Return when you reach level ${KIT_LV}."</i></p><p class="mut">You are Lv ${save.lv}.</p><div class="acts"><button class="btn alt" data-c="close">Leave</button></div>`,'kshrine');return}if(!save.kfruit){open(`<h2>🦊 Kitsune Shrine</h2><p><i>"Show me your strength, captain. Defeat my three spirits in a row, and my fruit is yours."</i></p><p class="mut">Each spirit is as strong as you are (at least Lv 55). If you fall, you can try again.</p><div class="acts"><button class="btn" data-c="kTrial">Begin the Trial</button><button class="btn alt" data-c="close">Leave</button></div>`,'kshrine');return}
 open(`<h2>🦊 Kitsune Shrine</h2><p><i>"My power flows in you now. When you are strong enough, pass through the torii gate and face Tamamo."</i></p><div class="acts"><button class="btn alt" data-c="close">Bow and leave</button></div>`,'kshrine')}
{const _sn=secretNear;secretNear=function(c){_sn(c);if(P.sail||P.dead)return;if(D(P.x,P.y,SHRINE_K.x,SHRINE_K.y)<110&&!KT)c.unshift({k:'kshrine',label:'Pray at the Kitsune Shrine',s:'Pray'});if(D(P.x,P.y,KGATE.x,KGATE.y)<100)c.unshift({k:'kgate',label:'Enter the torii gate',s:'Gate'})}}
{const _sa=secretAct;secretAct=function(n){if(n.k==='kshrine'){kitShrine();return 1}if(n.k==='kgate'){kitGate();return 1}return _sa(n)}}
Object.assign(CMD,{kTrial:()=>startKTrial(),kitEnter:()=>raidStart(false,'kit'),
 kMode:()=>{if(!save.kawk)return;if(P.form&&P.form.id==='kitsune'){text(P.x,P.y-50,'Switch after your transformation ends','#ccc',13);return}save.kmode=save.kmode==='norm'?'cosmic':'norm';store();closeOv();text(P.x,P.y-50,save.kmode==='norm'?'Normal Kitsune':'Cosmic Kitsune','#ff7ad8',16)},
 admKit:()=>{closeOv();startKitCine('legend',32,{skip:1})},kLegend:()=>{if(!gameOn)return;closeOv();startKitCine('legend',32,{skip:1})},admKitAwk:()=>{save.kawk=1;save.kmode='cosmic';save.kfruit=1;store();closeOv();startKitCine('awk',5)},admKitRaid:()=>raidStart(true,'kit')});
{const _si=showInv;showInv=function(){_si.apply(this,arguments);if(save.kawk&&save.eq.fruit==='kitsune'){const h=`<div class="row"><span class="ic" style="--c:#14183a;--r:#ff7ad8;display:inline-flex;align-items:center;justify-content:center;font-size:18px">🦊</span><div><b>Kitsune mode: ${save.kmode==='norm'?'Normal':'Cosmic'}</b><small>Cosmic Kitsune has awakened moves and Star Glide flight.</small></div><button class="btn" data-c="kMode">Switch to ${save.kmode==='norm'?'Cosmic':'Normal'}</button></div>`;const a=pn.querySelector('.acts');if(a)a.insertAdjacentHTML('beforebegin',h);else pn.insertAdjacentHTML('beforeend',h)}}}
{const _sa2=showAdmin;showAdmin=function(){_sa2.apply(this,arguments);const h=`<h3>Kitsune</h3><div class="adr"><button class="btn alt" data-c="admKit">Play Clash of Legends cinematic</button><button class="btn alt" data-c="admKitAwk">Awaken Kitsune</button><button class="btn alt" data-c="admKitRaid">Start Kitsune Raid</button></div>`;const a=pn.querySelector('.acts');if(a)a.insertAdjacentHTML('beforebegin',h);else pn.insertAdjacentHTML('beforeend',h)}}

/* ---------- world drawing: shrine, torii, raid decor ---------- */
function torii(x,y,s,col){g.fillStyle=col||'#c0281a';g.fillRect(x-40*s,y-90*s,8*s,90*s);g.fillRect(x+32*s,y-90*s,8*s,90*s);g.fillRect(x-54*s,y-96*s,108*s,10*s);g.fillStyle='#1a1a1a';g.fillRect(x-58*s,y-104*s,116*s,8*s);g.fillStyle=col||'#c0281a';g.fillRect(x-44*s,y-74*s,88*s,6*s)}
function lantern(x,y){g.fillStyle='#3a2a2a';g.fillRect(x-2,y-34,4,34);const p=.6+.4*Math.sin(T*3+x);C(x,y-40,12,`rgba(255,180,80,${.25*p})`);g.fillStyle='#e0413a';rr(x-6,y-48,12,14,4);g.fill();C(x,y-41,3,`rgba(255,230,150,${p})`)}
{const _ds=drawSecrets;drawSecrets=function(){_ds();drawKit();
 if(vis(KSH.c[0],KSH.c[1],700)){const x=SHRINE_K.x,y=SHRINE_K.y;shd(x,y+8,60,14);g.fillStyle='#5a3a2a';g.fillRect(x-46,y-40,92,42);tri(x-60,y-38,x,y-80,x+60,y-38,'#2a1a3a');g.fillStyle='#c0281a';g.fillRect(x-50,y-44,100,6);
  C(x,y-20,10+Math.sin(T*3)*2,'rgba(154,138,255,.35)');C(x,y-20,5,'#e8e0ff');for(const sd of[-1,1]){g.fillStyle='#e8e0d8';rr(x+sd*72-8,y-24,16,26,4);g.fill();tri(x+sd*72-7,y-24,x+sd*72-3,y-34,x+sd*72,y-24,'#e8e0d8');tri(x+sd*72+7,y-24,x+sd*72+3,y-34,x+sd*72,y-24,'#e8e0d8')}
  label(x,y-96,'Kitsune Shrine','#c8c0ff',13);torii(KGATE.x,KGATE.y,1,'#c0281a');C(KGATE.x,KGATE.y-50,26+Math.sin(T*2)*4,'rgba(255,122,216,.18)');label(KGATE.x,KGATE.y-116,'Moonlit Torii · Kitsune Raid','#ff9ae8',12);
  for(let i=0;i<6;i++){const a=i/6*6.28;lantern(KSH.c[0]+Math.cos(a)*380,KSH.c[1]+Math.sin(a)*250)}}
 if(vis(KRC.x,KRC.y,900)){for(let i=0;i<10;i++){const a=i/10*6.28;lantern(KRC.x+Math.cos(a)*470,KRC.y+Math.sin(a)*330)}torii(KRC.x,KRC.y-380,1.4,'#c0281a');for(let i=0;i<16;i++){const a=T*.2+i*.39;C(KRC.x+Math.cos(a)*520,KRC.y+Math.sin(a)*380-60,2.2,`rgba(255,255,255,${.4+.4*Math.sin(T*3+i)})`)}}}}
{const _di=drawIsland;drawIsland=function(I){if(I.raid!=='kit')return _di(I);const s=I.S[0],x=s[0],y=s[1];if(!vis(x,y,900))return;
 const gr=g.createRadialGradient(x,y,s[2]*.6,x,y,s[2]*1.5);gr.addColorStop(0,'rgba(255,122,216,.25)');gr.addColorStop(1,'rgba(20,10,60,0)');g.fillStyle=gr;g.beginPath();g.ellipse(x,y,s[2]*1.5,s[3]*1.5,0,0,6.28);g.fill();
 g.fillStyle='#1a1230';g.beginPath();g.ellipse(x,y+18,s[2]+14,s[3]+14,0,0,6.28);g.fill();g.fillStyle='#3a2a4a';g.beginPath();g.ellipse(x,y,s[2],s[3],0,0,6.28);g.fill();
 g.strokeStyle='rgba(255,210,80,.35)';g.lineWidth=3;for(const k of[.85,.6,.35]){g.beginPath();g.ellipse(x,y,s[2]*k,s[3]*k,0,0,6.28);g.stroke()}
 for(let i=0;i<12;i++){const a=i/12*6.28;g.strokeStyle='rgba(255,210,80,.18)';g.beginPath();g.moveTo(x+Math.cos(a)*s[2]*.35,y+Math.sin(a)*s[3]*.35);g.lineTo(x+Math.cos(a)*s[2]*.85,y+Math.sin(a)*s[3]*.85);g.stroke()}
 C(x,y,60+Math.sin(T*2)*6,'rgba(255,246,208,.12)')}}

/* ===================== v32: Kitsune rework (special M1s, separate cosmic kit, water walking) ===================== */
const KM1_N={k:'kclaw',rg:76,w:1.35,d:1,kb:120},KM1_C={k:'kclaw',rg:82,w:1.45,d:1.1,kb:140,cos:1};
const KF_M1N={k:'ktail',rg:118,w:2.4,d:1.25,kb:220},KF_M1C={k:'ktail',rg:126,w:2.6,d:1.35,kb:240,cos:1};
ITEMS.kitsune.sk[0]={n:'Fox Fire',cd:6,m:0,desc:'Throw five blue foxfire flames in a fan that burst on hit.',a:[{k:'kfan',n:5,d:1.4}]};
const KB_N=ITEMS.kitsune.sk;
const KB_C=[
 {n:'Star Shower',cd:6,m:0,desc:'Twelve falling stars crash down around your aim.',a:[{k:'kshower',n:12,r:170,d:1.15}]},
 {n:'Nebula Blink',cd:7,m:10,desc:'Teleport toward your aim. A stardust bomb explodes where you were.',a:[{k:'kblink',dist:340,d:3.2}]},
 {n:'Cosmic Form',cd:40,m:25,desc:'Become the Cosmic Kitsune for 60s with 4 cosmic moves and the Kitsune Dash on F.',a:[{k:'kform'}]},
 {n:'Supernova Ring',cd:11,m:40,desc:'Pull every enemy around you in, then explode like a supernova.',a:[{k:'knova',r:270,d:3.4}]}];
ITEMS.kitsune.m1=KM1_N;ITEMS.kitsune.m1d='Foxfire Claw (Cosmic: Starlight Claw): a 3-hit combo. The 3rd hit bursts into foxfire (Cosmic: a mini meteor).';
ITEMS.kitsune.desc='The fruit of the nine-tailed fox. Special foxfire claws, blinking strikes and a nine-tailed spirit form. Passive: walk on water. Awakens into the Cosmic Kitsune with a completely different set of moves.';
function kitSync(){if(typeof save==='undefined'||!save)return;if(P.form&&P.form.id==='kitsune')return;const it=ITEMS.kitsune,c=kAwk();it.sk=c?KB_C:KB_N;it.m1=c?KM1_C:KM1_N;it.cd=.34}
const KX=[];
const aimP=()=>typeof aimPt==='function'?aimPt():{x:P.x+Math.cos(P.face)*200,y:P.y+Math.sin(P.face)*200};
{const _ra3=runAct2;runAct2=function(a,id,dmgBase,src,face,col){const dmg=(a.d||0)*dmgBase;
 switch(a.k){
 case'kclaw':{const cos=a.cos;P.kc=(T-(P.kcT||0)<.9?(P.kc||0)+1:1)%3;P.kcT=T;const fin=P.kc===0,rg=a.rg*(fin?1.15:1),w=a.w*(fin?1.3:1);try{setPose('lunge',.18)}catch(e){}P.swing=.18;P.swingC=cos?'#ff7ad8':'#9a8aff';
  KX.push({k:'slash',x:P.x,y:P.y-6,a:P.face,w,r:rg,t:0,dur:.24,side:P.kc%2?1:-1,cos,fin});
  if(arcHit(P.x,P.y,P.face,rg,w,dmg*(fin?1.8:1),a.kb*(fin?2.4:1),fin?{burn:2,stun:.35}:{burn:1},src)){SFX.hit();hitStop=Math.max(hitStop,fin?.07:.025)}SFX2.kitsune(fin?1.2:.5);
  if(fin){const fx=P.x+Math.cos(P.face)*rg*.8,fy=P.y+Math.sin(P.face)*rg*.8;if(cos)KX.push({k:'meteor',x:fx,y:fy,t:0,dur:.32,dmg:dmg*1.4,src});else{circHit(fx,fy,85,dmg*1.2,300,{burn:3},src);addFx({k:'shock',x:fx,y:fy,r:95,dur:.35});BURST2.kitsune(fx,fy,90,1)}shake=Math.max(shake,7)}
  for(let i=0;i<(fin?14:6);i++){const b=P.face+R(-.8,.8);part(P.x+Math.cos(b)*rg*.7,P.y+Math.sin(b)*rg*.7,Math.cos(b)*140,Math.sin(b)*140,.45,cos?pick(['#ff7ad8','#ffd23a','#fff']):pick(['#9a8aff','#7ad8ff','#fff']),R(2,5))}return true}
 case'ktail':{const cos=a.cos;try{setPose('lunge',.2)}catch(e){}KX.push({k:'tails',x:P.x,y:P.y-8,a:P.face,w:a.w,r:a.rg,t:0,dur:.3,cos});
  if(arcHit(P.x,P.y,P.face,a.rg,a.w,dmg,a.kb,{burn:2},src)){SFX.hit();hitStop=Math.max(hitStop,.04)}SFX2.kitsune(.9);shake=Math.max(shake,4);
  if(cos){const fx=P.x+Math.cos(P.face)*a.rg,fy=P.y+Math.sin(P.face)*a.rg;after(.18,()=>{circHit(fx,fy,60,dmg*.5,160,{burn:1},src);for(let i=0;i<12;i++){const b=i/12*6.28;part(fx,fy,Math.cos(b)*200,Math.sin(b)*200,.4,pick(['#fff6d0','#ff7ad8','#7ad8ff']),R(2,4))}})}return true}
 case'kfan':{for(let i=0;i<(a.n||5);i++){const b=P.face+(i/((a.n||5)-1)-.5)*.75;proj.push({x:P.x+Math.cos(b)*18,y:P.y-4+Math.sin(b)*18,vx:Math.cos(b)*680,vy:Math.sin(b)*680,a:b,r:14,dmg,kb:150,hit:new Set(),life:.6,l0:.6,boom:55,eff:{burn:2},vis:'orb',col:pick(['#8a9aff','#7ad8ff','#b8a8ff']),own:1,src,el:'kitsune'})}
  flash=Math.max(flash,.18);ring(P.x,P.y,90,'#9a8aff',.3);for(let i=0;i<18;i++){const b=P.face+R(-.6,.6);part(P.x,P.y,Math.cos(b)*R(200,420),Math.sin(b)*R(200,420),.4,kitCol(),R(3,6))}SFX2.kitsune(1.2);return true}
 case'kshower':{const p0=aimP(),cx=P.x+Math.max(-380,Math.min(380,p0.x-P.x)),cy=P.y+Math.max(-300,Math.min(300,p0.y-P.y));doCallout('STAR SHOWER','#ff7ad8');
  for(let i=0;i<(a.n||12);i++)after(i*.07,()=>{const r=Math.sqrt(Math.random())*(a.r||170),b=R(0,6.28);KX.push({k:'star',x:cx+Math.cos(b)*r,y:cy+Math.sin(b)*r*.75,t:0,dur:.38,dmg,src})});SFX2.kitsune(1.4);return true}
 case'kblink':{const p0=aimP(),an=Math.atan2(p0.y-P.y,p0.x-P.x),ox=P.x,oy=P.y;let nx=P.x,ny=P.y;for(let d=20;d<=(a.dist||340);d+=20){const x=P.x+Math.cos(an)*d,y=P.y+Math.sin(an)*d;if(walk(x,y,1)){nx=x;ny=y}else break}
  for(let i=0;i<20;i++)part(ox+R(-16,16),oy+R(-20,10),R(-60,60),R(-90,-10),.5,pick(['#ff7ad8','#7ad8ff','#fff6d0']),R(3,6));P.x=nx;P.y=ny;P.face=an;P.di=Math.max(P.di||0,.35);
  KX.push({k:'bomb',x:ox,y:oy,t:0,dur:.45,dmg,src,r:130});KX.push({k:'trail',x1:ox,y1:oy,x2:nx,y2:ny,t:0,dur:.35});BURST2.kitsune(nx,ny,70,1);flash=Math.max(flash,.25);SFX2.kitsune(1.3);return true}
 case'knova':{KX.push({k:'nova',x:P.x,y:P.y,t:0,dur:1.05,dmg,src,r:a.r||270});doCallout('SUPERNOVA','#ffd23a');SFX2.kitsune(1.8);tone(60,1,'sawtooth',.05,200);return true}}
 return _ra3(a,id,dmgBase,src,face,col)}}
function upKX(dt){for(let i=KX.length-1;i>=0;i--){const x=KX[i];x.t+=dt;const k=x.t/x.dur;
 if(x.k==='meteor'&&k>=1&&!x.done){x.done=1;circHit(x.x,x.y,80,x.dmg,320,{burn:2,stun:.4},x.src);addFx({k:'shock',x:x.x,y:x.y,r:100,dur:.35});for(let j=0;j<16;j++){const b=j/16*6.28;part(x.x,x.y,Math.cos(b)*260,Math.sin(b)*180,.5,pick(['#fff6d0','#ffd23a','#ff7ad8']),R(3,6))}shake=Math.max(shake,8);SND3.boom()}
 if(x.k==='star'&&k>=1&&!x.done){x.done=1;circHit(x.x,x.y,62,x.dmg,220,{burn:2},x.src);addFx({k:'impact',x:x.x,y:x.y,s:44,col:'#ff7ad8',dur:.3});for(let j=0;j<8;j++)part(x.x,x.y,R(-160,160),R(-160,60),.45,pick(['#fff6d0','#ff7ad8','#7ad8ff']),R(2,5));shake=Math.max(shake,4)}
 if(x.k==='bomb'&&k>=1&&!x.done){x.done=1;circHit(x.x,x.y,x.r,x.dmg,380,{burn:2,stun:.5},x.src);addFx({k:'shock',x:x.x,y:x.y,r:x.r+20,dur:.4});BURST2.kitsune(x.x,x.y,x.r,1);flash=Math.max(flash,.3);shake=Math.max(shake,10);SND3.boom()}
 if(x.k==='nova'){if(k<.7){for(const m of targets()){const d=D(x.x,x.y,m.x,m.y);if(d<x.r+120&&d>30&&!m.boss){m.x+=(x.x-m.x)*Math.min(1,dt*3.2);m.y+=(x.y-m.y)*Math.min(1,dt*3.2)}}for(let j=0;j<4;j++){const b=R(0,6.28),r=x.r*(1-k)+20;part(x.x+Math.cos(b)*r,x.y+Math.sin(b)*r*.7,-Math.cos(b)*300,-Math.sin(b)*200,.3,pick(['#fff6d0','#ff7ad8','#7ad8ff','#ffd23a']),R(3,6))}}
  else if(!x.done){x.done=1;circHit(x.x,x.y,x.r,x.dmg,700,{burn:3,stun:1},x.src);flash=.8;shake=20;hitStop=.1;addFx({k:'shock',x:x.x,y:x.y,r:x.r+60,dur:.6});for(let j=0;j<50;j++){const b=j/50*6.28;part(x.x,x.y,Math.cos(b)*R(300,600),Math.sin(b)*R(200,400),.7,pick(['#fff6d0','#ff7ad8','#7ad8ff','#ffd23a']),R(4,9))}SND3.boom();SND4.roar()}}
 if(x.t>=x.dur+.15)KX.splice(i,1)}}
function drawKX(){for(const x of KX){const k=Math.min(1,x.t/x.dur);
 if(x.k==='slash'){const pal=x.cos?['#ffd23a','#ff7ad8','#fff6d0']:['#7a6aff','#7ad8ff','#ffffff'],a0=x.a-x.w/2*x.side,sweep=x.w*x.side*Math.min(1,k*1.6),fade=1-Math.max(0,(k-.55)/.45);
  for(let j=2;j>=0;j--){g.globalAlpha=fade*(j===0?1:.35/j);g.strokeStyle=pal[j];g.lineWidth=(x.fin?18:12)-j*4;g.lineCap='round';g.beginPath();g.ellipse(x.x,x.y,x.r*(1-j*.08),x.r*.75*(1-j*.08),0,Math.min(a0,a0+sweep),Math.max(a0,a0+sweep));g.stroke()}
  if(x.cos)for(let j=0;j<5;j++){const b=a0+sweep*(j/4);C(x.x+Math.cos(b)*x.r,x.y+Math.sin(b)*x.r*.75,2.2,`rgba(255,246,208,${fade})`)}g.globalAlpha=1;g.lineCap='butt'}
 else if(x.k==='tails'){const fade=1-k;for(let j=0;j<9;j++){const b=x.a-x.w/2+x.w*(j/8),L=x.r*Math.min(1,k*2.2);const gr=g.createLinearGradient(x.x,x.y,x.x+Math.cos(b)*L,x.y+Math.sin(b)*L*.75);
   gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(1,x.cos?(j%2?'#ff7ad8':'#7ad8ff'):(j%2?'#9a8aff':'#7ad8ff'));g.strokeStyle=gr;g.globalAlpha=fade;g.lineWidth=10;g.lineCap='round';g.beginPath();g.moveTo(x.x,x.y);g.quadraticCurveTo(x.x+Math.cos(b-.3)*L*.6,x.y+Math.sin(b-.3)*L*.45,x.x+Math.cos(b)*L,x.y+Math.sin(b)*L*.75);g.stroke();
   C(x.x+Math.cos(b)*L,x.y+Math.sin(b)*L*.75,5,x.cos?'#fff6d0':'#ffffff')}g.globalAlpha=1;g.lineCap='butt'}
 else if(x.k==='meteor'||x.k==='star'){if(k<1){const h=(x.k==='meteor'?280:340)*(1-k),sx=x.x-h*.35,sy=x.y-h;g.strokeStyle=x.k==='meteor'?'rgba(255,210,80,.8)':'rgba(255,170,230,.8)';g.lineWidth=x.k==='meteor'?8:5;g.beginPath();g.moveTo(sx-40,sy-90);g.lineTo(sx,sy);g.stroke();C(sx,sy,x.k==='meteor'?12:7,'#fff6d0');
   g.strokeStyle='rgba(255,122,216,.6)';g.lineWidth=2;g.beginPath();g.ellipse(x.x,x.y,(x.k==='meteor'?80:60)*k,(x.k==='meteor'?56:42)*k,0,0,6.28);g.stroke()}}
 else if(x.k==='bomb'){if(k<1){const p=.5+.5*Math.sin(x.t*40);C(x.x,x.y,20+k*20,`rgba(255,122,216,${.4+.3*p})`);C(x.x,x.y,8,'#fff6d0');g.strokeStyle='rgba(122,216,255,.7)';g.lineWidth=2;g.beginPath();g.ellipse(x.x,x.y,x.r*k,x.r*.7*k,0,0,6.28);g.stroke()}}
 else if(x.k==='trail'){g.globalAlpha=1-k;g.strokeStyle='#ff7ad8';g.lineWidth=14*(1-k);g.beginPath();g.moveTo(x.x1,x.y1);g.lineTo(x.x2,x.y2);g.stroke();g.strokeStyle='#ffffff';g.lineWidth=4*(1-k);g.stroke();g.globalAlpha=1}
 else if(x.k==='nova'){if(x.t<x.dur*.7){const r=x.r*(1-k/.7*.6);const gr=g.createRadialGradient(x.x,x.y,4,x.x,x.y,r);gr.addColorStop(0,'rgba(255,246,208,.9)');gr.addColorStop(.3,'rgba(255,122,216,.4)');gr.addColorStop(1,'rgba(40,20,120,0)');g.fillStyle=gr;g.beginPath();g.ellipse(x.x,x.y,r,r*.7,0,0,6.28);g.fill();
   g.strokeStyle='rgba(255,210,80,.8)';g.lineWidth=3;g.beginPath();g.ellipse(x.x,x.y,x.r,x.r*.7,T*2,0,6.28);g.stroke()}else{const q=(x.t-x.dur*.7)/(x.dur*.3+.15);g.strokeStyle=`rgba(255,246,208,${1-q})`;g.lineWidth=20*(1-q);g.beginPath();g.ellipse(x.x,x.y,x.r*(.6+q*.6),x.r*.7*(.6+q*.6),0,0,6.28);g.stroke()}}}}
{const _dk=drawKit;drawKit=function(){_dk();drawKX()}}
{const _uk=upKit;upKit=function(dt){_uk(dt);upKX(dt)}}

/* ===================== v32: Clash of Legends cinematic ===================== */
function bolt(x1,y1,x2,y2,col,w){g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(x1,y1);const n=8;for(let i=1;i<n;i++){const k=i/n;g.lineTo(x1+(x2-x1)*k+R(-18,18),y1+(y2-y1)*k+R(-18,18))}g.lineTo(x2,y2);g.stroke()}
function legendBg(t,S){const gr=g.createLinearGradient(0,0,0,H);const storm=Math.min(1,Math.max(0,(t-4)/2));gr.addColorStop(0,`rgb(${10+20*storm|0},${8+10*storm|0},${30+30*storm|0})`);gr.addColorStop(.6,`rgb(${30+40*storm|0},${20+20*storm|0},${60+30*storm|0})`);gr.addColorStop(1,'#0a1428');g.fillStyle=gr;g.fillRect(0,0,W,H);
 for(let i=0;i<70;i++){const sx=(i*97)%W,sy=(i*53)%(H*.6);C(sx,sy,i%9?1:1.8,`rgba(255,255,255,${.3+.4*Math.sin(t*2+i)})`)}
 g.fillStyle='#120c22';g.beginPath();g.moveTo(0,H*.82);for(let i=0;i<=12;i++){const x=i/12*W;g.lineTo(x,H*(.66+((i*37)%7)/60)-((i===3)?H*.12:0))}g.lineTo(W,H);g.lineTo(0,H);g.fill();
 g.fillStyle='#0a0814';g.fillRect(0,H*.86,W,H*.14)}
function upLegend(dt){const c=cine,t=c.t;cam.zk=1;c.m.x=P.x;c.m.y=P.y;
 const beats=[[.2,()=>tone(45,4,'sawtooth',.06,10)],[4.2,()=>{SND4.thunder();SND4.roar()}],[7,()=>{SND4.howl();SFX2.kitsune(2)}],[10,()=>{SND3.boom();SND4.thunder()}],[11.5,()=>SND3.boom()],[13,()=>SFX2.kitsune(2)],[14.5,()=>SND4.roar()],[15.5,()=>SND3.boom()],[16.5,()=>SND3.boom()],[17.5,()=>{SND4.thunder();SND4.howl()}],[20,()=>tone(60,2.5,'sawtooth',.07,180)],[22.6,()=>{SND3.boom();SND4.roar();SND4.howl()}],[23.2,()=>{SND3.boom();SND3.boom()}],[25,()=>tone(196,3,'sine',.04,-40)],[28,()=>tone(165,3,'sine',.04,-30)],[30,()=>{for(let i=0;i<4;i++)tone(660+i*110,.4,'triangle',.025,0,i*.18)}]];
 for(const[bt,f]of beats)if(t>=bt&&kOnce('b'+bt))f();
 if((t>10&&t<13)||(t>17&&t<20))shake=Math.max(shake,5);if(t>22.5&&t<23.6)shake=24;if(t>23.2&&kOnce('wf'))flash=1}
function drawLegend(){const c=cine,t=c.t,S=Math.min(W,H)/600,k=Math.min(1,t*3,(c.dur-t)*3),bh=H*.1*k;
 if(t<4){g.fillStyle='#000';g.fillRect(0,0,W,H);kcap('Long before you set sail…','',.6,3.8,'#c8c0ff');return}
 legendBg(t,S);
 const dIn=Math.min(1,(t-4)/2.5),kIn=Math.min(1,Math.max(0,(t-6.8)/2.5)),end=t>23.6;
 let dx=-W*.3+dIn*W*.58,dy=H*.42,kx=W*1.2-kIn*W*.48,ky=H*.42;
 if(t>13&&t<15){kx=W*.72+Math.round(Math.sin(t*9))*W*.08;ky=H*(.36+.1*Math.round(Math.cos(t*7)))}
 if(t>14&&t<16)dx=W*.28+Math.sin((t-14)*Math.PI)*W*.12;
 if(t>20&&t<23.2){dx=W*.24;kx=W*.76}
 if(!end){const dd=t<20?1:1+Math.min(1,(t-20)/2.5)*.3;
  if(t>20){const r=(t-20)*60*S;const gr=g.createRadialGradient(dx,dy,4,dx,dy,r);gr.addColorStop(0,'rgba(125,255,200,.6)');gr.addColorStop(1,'rgba(125,255,200,0)');g.fillStyle=gr;g.fillRect(0,0,W,H);const g2=g.createRadialGradient(kx,ky,4,kx,ky,r);g2.addColorStop(0,'rgba(255,122,216,.6)');g2.addColorStop(1,'rgba(255,122,216,0)');g.fillStyle=g2;g.fillRect(0,0,W,H)}
  eastDragon(dx,dy,t<15?Math.sin(t)*.2:.3*Math.sin(t*2),S*1.7*dd,EAST_PLAYER,{n:26,idle:1,pearl:1,gy:H*.86});
  if(t>13&&t<15)for(let i=1;i<3;i++){g.globalAlpha=.25;drawFox(kx+i*40*S,ky+i*20*S,S*1.7,Math.PI,KP.cosmic,{noWisp:1});g.globalAlpha=1}
  drawFox(kx,ky,S*1.8*(t>20?1+Math.min(1,(t-20)/2.5)*.3:1),Math.PI,KP.cosmic,{})}
 const beam=(x1,y1,x2,y2,c1,w)=>{g.strokeStyle=c1;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();g.strokeStyle='#ffffff';g.lineWidth=w*.35;g.stroke();g.lineCap='butt'};
 const clash=(cx,cy,big)=>{const r=(big?70:40)*S*(1+.2*Math.sin(t*30));const gr=g.createRadialGradient(cx,cy,2,cx,cy,r*2);gr.addColorStop(0,'#ffffff');gr.addColorStop(.3,'rgba(255,240,200,.9)');gr.addColorStop(1,'rgba(255,200,255,0)');g.fillStyle=gr;g.beginPath();g.arc(cx,cy,r*2,0,6.28);g.fill();for(let i=0;i<10;i++){const b=R(0,6.28);g.strokeStyle=pick(['#7dffc8','#ff7ad8','#fff6d0']);g.lineWidth=2;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(b)*r*R(1.5,3),cy+Math.sin(b)*r*R(1.5,3));g.stroke()}};
 if(t>10&&t<13){const cx=W*.5+Math.sin(t*6)*W*.04;beam(dx+40*S,dy,cx,H*.42,'#7dffc8',22*S);beam(kx-40*S,ky,cx,H*.42,'#ff7ad8',22*S);clash(cx,H*.42,0)}
 if(t>14&&t<17){for(let i=0;i<3;i++)if(Math.random()<.5)bolt(R(0,W),0,R(0,W),H*.86,'rgba(220,240,255,.9)',3)}
 if(t>15.5&&t<17.5)for(let i=0;i<8;i++){const p=((t-15.5)*1.4+i*.13)%1,x=(i*W/8+p*W*.2)%W,y=p*H*.9;g.strokeStyle='rgba(255,180,230,.8)';g.lineWidth=4;g.beginPath();g.moveTo(x-40,y-80);g.lineTo(x,y);g.stroke();C(x,y,6*S,'#fff6d0')}
 if(t>17.5&&t<20){const cx=W*.5;beam(dx+40*S,dy,cx,H*.42,'#7dffc8',34*S);beam(kx-40*S,ky,cx,H*.42,'#ff7ad8',34*S);clash(cx,H*.42,1)}
 if(t>22.4&&t<23.6){const cx=W*.5;beam(dx,dy,cx,H*.42,'#7dffc8',60*S);beam(kx,ky,cx,H*.42,'#ff7ad8',60*S);clash(cx,H*.42,1);const q=(t-22.4)/1.2;g.fillStyle=`rgba(255,255,255,${q})`;g.fillRect(0,0,W,H)}
 if(end){const wf=Math.max(0,1-(t-23.6)/1.4);
  const mx=W*.26,my=H*.55;g.globalAlpha=.85;eastDragon(mx,my,.0,S*1.2,EAST_PLAYER,{n:26,idle:1,gy:H*.86});g.globalAlpha=1;g.fillStyle='rgba(10,8,30,.35)';g.fillRect(0,0,W,H);
  label(mx+60*S,my-80*S-Math.sin(t*2)*6,'z z z','rgba(255,255,255,.75)',18*S);
  const fx=W*.74,fy=H*.56;C(W*.82,H*.2,40*S,'rgba(255,246,208,.9)');C(W*.82,H*.2,70*S,'rgba(255,246,208,.15)');g.globalAlpha=.85;drawFox(fx,fy,S*1.1,Math.PI*.9+Math.sin(t)*.02,KP.cosmic,{noWisp:1});g.globalAlpha=1;label(fx+40*S,fy-60*S-Math.cos(t*2)*6,'z z z','rgba(255,255,255,.75)',16*S);
  if(wf>0){g.fillStyle=`rgba(255,255,255,${wf})`;g.fillRect(0,0,W,H)}}
 g.fillStyle='#000';g.fillRect(0,0,W,bh);g.fillRect(0,H-bh,W,bh);
 kcap('THE AWAKENED DRAGON','Lord of storm and jade fire',4.5,6.8,'#7dffc8');kcap('THE COSMIC KITSUNE','Queen of the night sky',7.2,9.8,'#ff7ad8');
 kcap('THE CLASH OF LEGENDS','',10.2,12.8,'#ffd23a');kcap('Lightning against starlight…','',17.6,19.8,'#f6ead0');kcap('One final blow…','',20.2,22.3,'#ffffff');
 kcap('The Awakened Dragon fell into a deep slumber.','If it ever wakes… it could shatter the earth.',24.6,27.6,'#7dffc8');
 kcap('The Cosmic Kitsune sleeps too.','Its waking would tear the sky apart.',27.8,30,'#ff7ad8');
 kcap('"Find my shrine… my power still waits there."','The Kitsune Shrine · far to the southwest',30.1,32,'#ffd23a');
}
{const _uc=upKitCine;upKitCine=function(dt){if(cine.kind==='legend'){upLegend(dt);if(cine.t>=cine.dur){const k='legend';_uc(0)}return}_uc(dt)}}
{const _dc2=drawKitCine;drawKitCine=function(){if(cine.kind==='legend')return drawLegend();_dc2()}}
const kSkip=()=>{if(cine&&cine.k==='kit'&&cine.kind!=='legend'&&cine.skip&&cine.t>1){cine.t=cine.dur;return 1}return 0};
cv.addEventListener('mousedown',e=>{if(kSkip())e.stopImmediatePropagation()},true);
cv.addEventListener('touchstart',e=>{if(kSkip()){e.stopImmediatePropagation();e.preventDefault()}},{capture:true,passive:false});
addEventListener('keydown',e=>{if(e.key==='Escape'||e.key===' ')kSkip()});

/* ===================== v34: tails, transform button (awakened only), all-new moves, bigger form model, custom dashes ===================== */
KB_N.length=0;KB_N.push(
 {n:'Foxfire Lance',cd:5,m:0,desc:'Fire a piercing lance of blue foxfire straight ahead.',a:[{k:'klance',len:520,w:34,d:2.6}]},
 {n:'Phantom Fox Rush',cd:8,m:10,desc:'Dash through enemies as a phantom fox. Foxfire pillars erupt along your path.',a:[{k:'krush',dist:380,d:2.4}]},
 {n:'Fox Spirit Barrage',cd:9,m:25,desc:'Nine fox spirits spiral out of you and explode on enemies.',a:[{k:'kbarrage',n:9,d:1.25}]},
 {n:'Kitsune Seal',cd:12,m:40,desc:'Draw a giant glowing seal at your aim. It erupts in a tower of foxfire.',a:[{k:'kseal',r:200,d:3.8}]});
KB_C.length=0;KB_C.push(
 {n:'Starlight Lance',cd:5,m:0,desc:'Fire a lance of pure starlight that pierces everything.',a:[{k:'klance',len:600,w:40,d:2.9,cos:1}]},
 {n:'Comet Rush',cd:8,m:10,desc:'Become a comet and crash through enemies, exploding at the end.',a:[{k:'krush',dist:440,d:2.8,cos:1}]},
 {n:'Meteor Swarm',cd:9,m:25,desc:'Ten small comets spiral out and home in on enemies.',a:[{k:'kbarrage',n:10,d:1.35,cos:1}]},
 {n:'Constellation Seal',cd:12,m:40,desc:'Link up to 6 enemies with star lines, then detonate every one of them.',a:[{k:'kconst',r:440,d:3.4}]});
KC_SK.length=0;KC_SK.push(
 {n:'Galaxy Rain',cd:5,m:0,desc:'Twenty-two stars rain down all around you.',a:[{k:'kshower',n:22,r:280,d:1.2,around:1}]},
 {n:'Nebula Vortex',cd:8,m:0,desc:'Spin into a black-hole vortex that drags enemies in and shreds them.',a:[{k:'kvortex',r:240,d:.55,dur:2.2}]},
 {n:'Star Howl',cd:10,m:0,desc:'A giant starry fox head roars forward, blasting everything in front of you.',a:[{k:'khowl',len:560,w:130,d:4.4}]},
 {n:'Big Bang',cd:20,m:0,desc:'Cutscene: everything collapses into a single point, then explodes.',a:[{k:'kjudg',d:11,cos:1,title:'BIG BANG'}]});
ITEMS.kitsune.desc='The fruit of the nine-tailed fox. Foxfire lances, phantom rushes and fox spirits. Build tails by fighting (they show on your back), then press T with 3+ tails to become a giant spirit fox. Passive: walk on water. Awaken it to unlock the Cosmic Kitsune.';
/* ---- tails ---- */
const TAIL_PTS=14;
function addTail(n){if(!fp('kitsune')||(P.form&&P.form.id==='kitsune'))return;save.ktails=save.ktails||0;if(save.ktails>=9)return;save.ktp=(save.ktp||0)+n;
 while(save.ktp>=TAIL_PTS&&save.ktails<9){save.ktp-=TAIL_PTS;save.ktails++;text(P.x,P.y-64,`🦊 Tail ${save.ktails} / 9`,kAwk()?'#ff7ad8':'#9a8aff',16);ring(P.x,P.y,70,kAwk()?'#ff7ad8':'#9a8aff',.35);SFX2.kitsune(.8);if(save.ktails===3&&kAwk())notify&&notify('🦊','3 tails! Press T to transform','#ff7ad8')}}
{const _dd=dealDmg;dealDmg=function(m,dmg,a,kb,eff,src){const r=_dd(m,dmg,a,kb,eff,src);if(src&&src.id==='kitsune')addTail(1);return r}}
{const _kl=kill;kill=function(m){const was=m&&m.dead;_kl(m);if(!was&&m&&m.lastSrc&&m.lastSrc.id==='kitsune')addTail(5)}}
function kTransform(){if(P.dead||cine||isOpen())return;if(save.eq.fruit!=='kitsune'){text(P.x,P.y-50,'Eat the Kitsune Fruit first','#ccc',13);return}
if(P.form&&P.form.id==='kitsune'){text(P.x,P.y-50,'Already transformed','#ccc',13);return}
 const n=save.ktails||0;if(n<3){text(P.x,P.y-50,`Needs 3 tails (you have ${n})`,'#ff8a7a',14);return}if(P.form)endForm();if(P.sail){text(P.x,P.y-50,"Can't transform on a boat",'#ccc',13);return}
 const cz=kAwk();save.ktails=0;save.ktp=0;startForm('kitsune',20+5*n);P.form.tails=n;doCallout(`${cz?'COSMIC':'KITSUNE'} FORM · ${n} TAILS`,cz?'#ff7ad8':'#9a8aff');flash=.8;shake=Math.max(shake,16);hitStop=.12;SFX2.kitsune(2);SND4.howl();SND3.boom();
 addFx({k:'shock',x:P.x,y:P.y,r:320,dur:.7});for(let i=0;i<70;i++){const b=i/70*6.28;part(P.x,P.y,Math.cos(b)*R(200,520),Math.sin(b)*R(140,360),.9,pick(['#ff7ad8','#7ad8ff','#fff6d0','#ffd23a']),R(4,9))}store()}
addEventListener('keydown',e=>{if((e.key==='t'||e.key==='T')&&!isOpen()&&gameOn)kTransform()});
const tTB=document.createElement('button');tTB.className='tb';tTB.id='tT';tTB.textContent='🦊';tTB.style.cssText='right:206px;bottom:168px;width:50px;height:50px;font-size:20px;border-color:#ff7ad8;display:none';
tTB.addEventListener('pointerdown',e=>{e.preventDefault();kTransform()});document.getElementById('tc').appendChild(tTB);
/* ---- moves ---- */
function lineHit(x1,y1,x2,y2,w,dmg,kb,eff,src){let n=0;const a=Math.atan2(y2-y1,x2-x1);for(const m of targets())if(segD(m.x,m.y,x1,y1,x2,y2)<w+m.r){dealDmg(m,dmg,a,kb,eff,src);n++}return n}
const kcol=c=>c?pick(['#ff7ad8','#7ad8ff','#fff6d0','#ffd23a']):pick(['#9a8aff','#7ad8ff','#ffffff','#b8a8ff']);
{const _ra4=runAct2;runAct2=function(a,id,dmgBase,src,face,col){const dmg=(a.d||0)*dmgBase,c=a.cos;
 switch(a.k){
 case'klance':{const x2=P.x+Math.cos(P.face)*a.len,y2=P.y+Math.sin(P.face)*a.len;after(.08,()=>{lineHit(P.x,P.y,x2,y2,a.w,dmg,360,{burn:2},src)});KX.push({k:'beam',x:P.x,y:P.y-6,a:P.face,len:a.len,w:a.w,t:0,dur:.45,cos:c});
  flash=Math.max(flash,.3);shake=Math.max(shake,8);hitStop=Math.max(hitStop,.05);for(let i=0;i<30;i++){const d=R(0,a.len);part(P.x+Math.cos(P.face)*d,P.y+Math.sin(P.face)*d,R(-80,80),R(-120,20),.5,kcol(c),R(3,7))}SFX2.kitsune(1.6);tone(c?1400:900,.4,'sawtooth',.03,-600);return true}
 case'krush':{const an=P.moving?P.mvA:P.face;KD={t:a.dist/1800,vx:Math.cos(an)*1800,vy:Math.sin(an)*1800,dmg,src,hit:new Set(),rush:1,cos:c,last:{x:P.x,y:P.y},sx:P.x,sy:P.y};P.di=Math.max(P.di||0,.4);P.face=an;flash=Math.max(flash,.2);SFX2.kitsune(1.4);SFX.dash();return true}
 case'kbarrage':{for(let i=0;i<(a.n||9);i++)KO.push({a:i/(a.n||9)*6.28,t:0,life:4.2,dmg,src,star:c,tg:null,x:P.x,y:P.y,tr:[],spiral:1,r0:0});flash=Math.max(flash,.25);addFx({k:'shock',x:P.x,y:P.y,r:150,dur:.4});SFX2.kitsune(1.6);return true}
 case'kseal':{const p0=aimP(),cx=P.x+Math.max(-360,Math.min(360,p0.x-P.x)),cy=P.y+Math.max(-280,Math.min(280,p0.y-P.y));KX.push({k:'seal',x:cx,y:cy,r:a.r,t:0,dur:1.1,dmg,src});SFX2.kitsune(1.8);tone(220,1,'sine',.05,220);return true}
 case'kconst':{const ts=targets().filter(m=>D(P.x,P.y,m.x,m.y)<a.r).sort((p,q)=>D(P.x,P.y,p.x,p.y)-D(P.x,P.y,q.x,q.y)).slice(0,6);if(!ts.length){text(P.x,P.y-44,'No targets','#ccc',13);return true}
  KX.push({k:'const',ms:ts,t:0,dur:1.1,dmg,src});for(const m of ts){m.stun=Math.max(m.stun||0,1.1)}flash=Math.max(flash,.2);SFX2.kitsune(1.6);return true}
 case'kvortex':{KX.push({k:'vortex',x:P.x,y:P.y,r:a.r,t:0,dur:a.dur,dmg,src,tt:0});flash=Math.max(flash,.3);SFX2.kitsune(2);tone(70,a.dur,'sawtooth',.05,120);return true}
 case'khowl':{KX.push({k:'howl',x:P.x,y:P.y,a:P.face,len:a.len,w:a.w,t:0,dur:.8,dmg,src,hit:0});flash=Math.max(flash,.4);shake=Math.max(shake,14);SND4.howl();SND4.roar();return true}
 case'kshower':if(a.around){for(let i=0;i<(a.n||22);i++)after(i*.05,()=>{const r=Math.sqrt(Math.random())*a.r,b=R(0,6.28);KX.push({k:'star',x:P.x+Math.cos(b)*r,y:P.y+Math.sin(b)*r*.75,t:0,dur:.38,dmg,src})});flash=Math.max(flash,.3);SFX2.kitsune(1.8);return true}break}
 return _ra4(a,id,dmgBase,src,face,col)}}
{const _ukx=upKX;upKX=function(dt){_ukx(dt);for(const x of KX){const k=x.t/x.dur;
 if(x.k==='seal'&&k>=1&&!x.done){x.done=1;circHit(x.x,x.y,x.r,x.dmg,600,{burn:3,stun:.8},x.src);flash=.7;shake=20;hitStop=.1;addFx({k:'shock',x:x.x,y:x.y,r:x.r+60,dur:.6});for(let j=0;j<60;j++){const b=R(0,6.28),r=R(0,x.r);part(x.x+Math.cos(b)*r,x.y+Math.sin(b)*r*.7,R(-40,40),-R(300,700),.8,pick(['#9a8aff','#7ad8ff','#ffffff']),R(4,9))}SND3.boom();SND4.howl()}
 if(x.k==='const'&&k>=1&&!x.done){x.done=1;for(const m of x.ms){circHit(m.x,m.y,90,x.dmg,420,{burn:2,stun:.5},x.src);addFx({k:'shock',x:m.x,y:m.y,r:110,dur:.4});BURST2.kitsune(m.x,m.y,100,1)}flash=.6;shake=18;hitStop=.1;SND3.boom()}
 if(x.k==='vortex'){x.x=P.x;x.y=P.y;x.tt-=dt;for(const m of targets()){const d=D(x.x,x.y,m.x,m.y);if(d<x.r+120&&!m.boss&&d>40){m.x+=(x.x-m.x)*Math.min(1,dt*2.6);m.y+=(x.y-m.y)*Math.min(1,dt*2.6)}}if(x.tt<=0){x.tt=.18;circHit(x.x,x.y,x.r,x.dmg,60,{burn:1},x.src);shake=Math.max(shake,4)}
  for(let j=0;j<3;j++){const b=T*8+j*2.09,r=x.r*R(.3,1);part(x.x+Math.cos(b)*r,x.y+Math.sin(b)*r*.7,-Math.sin(b)*300,Math.cos(b)*200,.4,pick(['#ff7ad8','#7ad8ff','#fff6d0','#2a1a6a']),R(3,6))}if(k>=1&&!x.done){x.done=1;circHit(x.x,x.y,x.r+40,x.dmg*4,600,{stun:.6},x.src);flash=.6;shake=16;addFx({k:'shock',x:x.x,y:x.y,r:x.r+80,dur:.5});SND3.boom()}}
 if(x.k==='howl'){const d=x.len*Math.min(1,k*1.4);if(!x.hit&&k>.25){x.hit=1;const x2=x.x+Math.cos(x.a)*x.len,y2=x.y+Math.sin(x.a)*x.len;lineHit(x.x,x.y,x2,y2,x.w*.6,x.dmg,700,{burn:3,stun:.8},x.src);hitStop=.1;flash=.6}
  part(x.x+Math.cos(x.a)*d+R(-40,40),x.y+Math.sin(x.a)*d+R(-40,40),R(-60,60),R(-60,60),.5,pick(['#ff7ad8','#7ad8ff','#fff6d0']),R(3,7))}}}}
{const _dkx=drawKX;drawKX=function(){_dkx();for(const x of KX){const k=Math.min(1,x.t/x.dur);
 if(x.k==='beam'){const fade=1-Math.max(0,(k-.3)/.7),L=x.len*Math.min(1,k*5),ex=x.x+Math.cos(x.a)*L,ey=x.y+Math.sin(x.a)*L;g.lineCap='round';
  for(const[w,c]of[[x.w*1.8,x.cos?'rgba(255,122,216,.25)':'rgba(140,120,255,.25)'],[x.w,x.cos?'#ff7ad8':'#7a6aff'],[x.w*.5,x.cos?'#fff6d0':'#bfe9ff'],[x.w*.18,'#ffffff']]){g.globalAlpha=fade;g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x.x,x.y);g.lineTo(ex,ey);g.stroke()}
  g.globalAlpha=1;g.lineCap='butt';C(ex,ey,x.w*(1+Math.sin(T*30)*.2),x.cos?'rgba(255,246,208,.8)':'rgba(220,230,255,.8)')}
 else if(x.k==='seal'){const r=x.r*Math.min(1,k*2.5),rot=T*1.5;g.strokeStyle=`rgba(154,138,255,${.9})`;g.lineWidth=4;g.beginPath();g.ellipse(x.x,x.y,r,r*.7,0,0,6.28);g.stroke();g.beginPath();g.ellipse(x.x,x.y,r*.72,r*.5,0,0,6.28);g.stroke();
  g.strokeStyle='rgba(122,216,255,.9)';g.lineWidth=2.5;g.beginPath();for(let i=0;i<=5;i++){const b=rot+i*2*2.513;g.lineTo(x.x+Math.cos(b)*r*.72,x.y+Math.sin(b)*r*.5)}g.stroke();for(let i=0;i<9;i++){const b=-rot+i/9*6.28;C(x.x+Math.cos(b)*r*.86,x.y+Math.sin(b)*r*.6,5,'#ffffff')}
  C(x.x,x.y,20+Math.sin(T*20)*5,'rgba(154,138,255,.5)');if(x.t>x.dur){const q=(x.t-x.dur)/.15;g.fillStyle=`rgba(200,200,255,${.6*(1-q)})`;g.fillRect(x.x-60,x.y-500,120,500)}}
 else if(x.k==='const'){const ms=x.ms.filter(m=>!m.dead);g.strokeStyle=`rgba(255,246,208,${.5+.5*Math.sin(T*20)})`;g.lineWidth=3;g.beginPath();ms.forEach((m,i)=>{if(i)g.lineTo(m.x,m.y);else g.moveTo(m.x,m.y)});g.stroke();for(const m of ms){C(m.x,m.y-4,10+k*10,'rgba(255,122,216,.35)');C(m.x,m.y-4,4,'#fff6d0')}}
 else if(x.k==='vortex'){const gr=g.createRadialGradient(x.x,x.y,4,x.x,x.y,x.r);gr.addColorStop(0,'rgba(10,0,30,.85)');gr.addColorStop(.4,'rgba(90,40,180,.4)');gr.addColorStop(.8,'rgba(255,122,216,.2)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.ellipse(x.x,x.y,x.r,x.r*.7,0,0,6.28);g.fill();
  for(let i=0;i<4;i++){g.strokeStyle=['#ff7ad8','#7ad8ff','#fff6d0','#b88aff'][i];g.lineWidth=3;g.beginPath();g.ellipse(x.x,x.y,x.r*(.4+i*.15),x.r*.7*(.4+i*.15),0,T*6+i,T*6+i+3.4);g.stroke()}}
 else if(x.k==='howl'){const d=x.len*Math.min(1,k*1.4),hx=x.x+Math.cos(x.a)*d,hy=x.y+Math.sin(x.a)*d,fade=1-Math.max(0,(k-.6)/.4);g.globalAlpha=fade*.9;
  g.fillStyle='rgba(255,122,216,.25)';g.beginPath();g.moveTo(x.x,x.y);g.lineTo(hx+Math.cos(x.a+1.57)*x.w,hy+Math.sin(x.a+1.57)*x.w);g.lineTo(hx+Math.cos(x.a-1.57)*x.w,hy+Math.sin(x.a-1.57)*x.w);g.fill();
  g.save();g.translate(hx,hy);g.rotate(x.a);if(Math.cos(x.a)<0)g.scale(1,-1);const s=2.6;g.fillStyle='#1a1840';g.beginPath();g.arc(0,0,30*s,0,6.28);g.fill();g.beginPath();g.ellipse(32*s,0,20*s,13*s,0,0,6.28);g.fill();
  for(const sd of[-1,1]){g.beginPath();g.moveTo(-6*s,sd*16*s);g.lineTo(-22*s,sd*52*s);g.lineTo(10*s,sd*24*s);g.fill()}for(let i=0;i<14;i++){C(-20*s+((i*29)%60)*s,-18*s+((i*41)%36)*s,i%4?1.5:2.6,'#ffffff')}
  for(const sd of[-1,1])C(14*s,sd*10*s,5*s,'#fff6d0');g.fillStyle='#ff7ad8';g.beginPath();g.moveTo(42*s,-6*s);g.lineTo(54*s,0);g.lineTo(42*s,6*s);g.fill();g.restore();g.globalAlpha=1}}}}
/* rush & barrage behaviour (extends KD / KO) */
{const _uk2=upKit;upKit=function(dt){const kd=KD;_uk2(dt);
 if(kd&&kd.rush){if(D(kd.last.x,kd.last.y,P.x,P.y)>60){kd.last={x:P.x,y:P.y};const px=P.x,py=P.y,c=kd.cos;after(.25,()=>{circHit(px,py,55,kd.dmg*.6,240,{burn:2},kd.src);for(let j=0;j<10;j++)part(px+R(-14,14),py,R(-30,30),-R(250,500),.6,kcol(c),R(3,7))})}
  for(let j=0;j<4;j++)part(P.x+R(-14,14),P.y+R(-12,8),-kd.vx*.08,-kd.vy*.08,.5,kcol(kd.cos),R(4,8));if(!KD&&kd.cos){circHit(P.x,P.y,120,kd.dmg*1.4,500,{burn:2,stun:.5},kd.src);addFx({k:'shock',x:P.x,y:P.y,r:140,dur:.45});BURST2.kitsune(P.x,P.y,130,1);flash=.4;shake=14;SND3.boom()}}
 for(const o of KO)if(o.spiral&&o.t<.7){o.r0=Math.min(130,o.r0+dt*240);o.a+=dt*9;o.x=P.x+Math.cos(o.a)*o.r0;o.y=P.y-8+Math.sin(o.a)*o.r0*.7}
 if(Math.random()<.3&&fp('kitsune')&&!P.form&&(save.ktails||0)>0&&!P.sail){const b=P.face+Math.PI+R(-.8,.8);part(P.x+Math.cos(b)*26,P.y+Math.sin(b)*16,0,-20,.6,kcol(kAwk()),R(2,4))}
 if(KDASH){KDASH.t-=dt;for(let j=0;j<3;j++)part(P.x+R(-10,10),P.y+R(-12,6),R(-20,20),R(-30,0),.5,kcol(KDASH.cos),R(3,6));if(!P.dash){const k=KDASH;KDASH=null;if(k.form){circHit(P.x,P.y,110,k.dmg,420,{burn:2,stun:.4},{id:'kitsune',sk:1});addFx({k:'shock',x:P.x,y:P.y,r:130,dur:.4});BURST2.kitsune(P.x,P.y,120,1);shake=Math.max(shake,10);flash=Math.max(flash,.3);SND3.boom()}else BURST2.kitsune(P.x,P.y,50,0)}}
 tTB.style.display=save&&save.eq.fruit==='kitsune'?'':'none';if(tTB.style.display==='')tTB.textContent=P.form&&P.form.id==='kitsune'?'🦊✓':`🦊${save.ktails||0}`}}
/* ---- custom dashes ---- */
let KDASH=null;
{const _dsh=dashP;dashP=function(){const before=P.dash;_dsh();if(!P.dash||P.dash===before||save.eq.fruit!=='kitsune')return;const f=P.form&&P.form.id==='kitsune',c=kAwk();
 KDASH={t:.3,form:f,cos:c,dmg:ITEMS.kitsune.b*dmgMul('kitsune')*1.6};P.dash.spd*=f?1.35:1.25;P.dash.t*=f?1.2:1;if(f)Object.assign(P.dash,{dmg:KDASH.dmg,w:56,kb:380,eff:{burn:2},col:'#ff7ad8',src:{id:'kitsune',sk:1},el:'kitsune',hit:new Set()});
 doCalloutMini(f?(c?'Meteor Pounce':'Spirit Pounce'):(c?'Stardust Blink':'Fox Blink'));for(let i=0;i<16;i++)part(P.x+R(-16,16),P.y+R(-16,8),R(-80,80),R(-80,40),.5,kcol(c),R(3,7));SFX2.kitsune(.9)}}
function doCalloutMini(s){text(P.x,P.y-56,s,kAwk()?'#ff7ad8':'#9a8aff',14)}
/* ---- avatar tails & bigger form model ---- */
function drawAvatarTails(){const n=save.ktails||0;if(!n)return;const c=kAwk(),a=P.face+Math.PI;g.save();g.translate(P.x,P.y-4);
 for(let i=0;i<n;i++){const f=n>1?i/(n-1)-.5:0,b=a+f*1.9+Math.sin(T*3+i)*.12,L=30+n*1.5,ex=Math.cos(b)*L,ey=Math.sin(b)*L*.7,mx=Math.cos(b-.3)*L*.55,my=Math.sin(b-.3)*L*.45;
  const gr=g.createLinearGradient(0,0,ex,ey);gr.addColorStop(0,c?'#2a1f5a':'#e8e0ff');gr.addColorStop(.6,c?'#7ad8ff':'#b8a8ff');gr.addColorStop(1,c?'#ff7ad8':'#7a6aff');g.fillStyle=gr;g.globalAlpha=.9;
  g.beginPath();g.moveTo(-3,3);g.quadraticCurveTo(mx-4,my+4,ex,ey);g.quadraticCurveTo(mx+4,my-4,3,-3);g.closePath();g.fill();C(ex,ey,3+Math.sin(T*6+i),c?'rgba(255,246,208,.9)':'rgba(200,220,255,.9)')}g.globalAlpha=1;g.restore()}
function drawFoxForm(x,y,s,a,n,cz){const t=T;if(!cz)return drawFoxFormN(x,y,s,a,n);
 for(let i=0;i<10;i++){const b=t*.8+i*.63,r=(70+10*Math.sin(t*3+i))*s;C(x+Math.cos(b)*r,y+Math.sin(b)*r*.5-10*s,2.5*s,`rgba(255,246,208,${.5+.5*Math.sin(t*4+i)})`)}
 for(let i=0;i<7;i++){const b=i/7*6.28+t,h=(18+10*Math.sin(t*9+i))*s;g.fillStyle=`rgba(255,122,216,${.25})`;g.beginPath();g.moveTo(x+Math.cos(b)*34*s,y+Math.sin(b)*18*s);g.lineTo(x+Math.cos(b)*30*s,y+Math.sin(b)*18*s-h);g.lineTo(x+Math.cos(b+.3)*34*s,y+Math.sin(b+.3)*18*s);g.fill()}
 drawFox(x,y,s,a,KP.cosmic,{n:Math.max(3,n),run:P.moving});
 g.save();g.translate(x,y);g.rotate(a);if(Math.cos(a)<0)g.scale(1,-1);g.scale(s,s);
 g.strokeStyle='rgba(255,246,208,.7)';g.lineWidth=.8;g.beginPath();g.moveTo(-18,-6);g.lineTo(-6,4);g.lineTo(6,-5);g.lineTo(16,3);g.stroke();for(const[px,py]of[[-18,-6],[-6,4],[6,-5],[16,3]])C(px,py,1.6,'#fff6d0');
 g.strokeStyle='#ffd23a';g.lineWidth=1.6;for(const sd of[-1,1]){g.beginPath();g.moveTo(22,sd*3);g.quadraticCurveTo(27,sd*7,31,sd*4);g.stroke()}g.fillStyle='#ff4a8a';for(const sd of[-1,1]){g.beginPath();g.moveTo(21,sd*9);g.lineTo(19,sd*17);g.lineTo(25,sd*10);g.fill()}
 for(const sd of[-1,1]){C(28,sd*5,3.4,'rgba(255,246,208,.6)');C(28,sd*5,1.6,'#ffffff')}g.restore();
 if(Math.random()<.5){const b=a;part(x+Math.cos(b)*28*s+R(-3,3),y+Math.sin(b)*28*s-4*s,-Math.cos(b)*60,-Math.sin(b)*60-20,.4,'#fff6d0',R(2,3))}}
{const _dp2=drawP;drawP=function(){if(P.form&&P.form.id==='kitsune'&&!P.dead&&!P.sail){const ok=!(P.inv>0&&Math.floor(T*20)%2);g.globalAlpha=ok?1:.55;shd(P.x,P.y+16,46,12);drawFoxForm(P.x,P.y-12-(P.z||0),1.45,P.face,P.form.tails||3,P.form.awk);g.globalAlpha=1;return}
 if(fp('kitsune')&&!P.dead&&!P.sail)drawAvatarTails();_dp2()}}
/* ---- HUD: tails + transform box ---- */
{const _h34=hud;hud=function(){_h34();if(cine||save.eq.fruit!=='kitsune')return;const sm=W<640,n=save.ktails||0,inF=P.form&&P.form.id==='kitsune';
 if(!touch&&curItem()==='kitsune'){const sw=sm?96:118,sz=sm?38:46,hy=H-sz-14,sy=hy-62,nn=ITEMS.kitsune.sk.length+((typeof hudF==='function'&&hudF('kitsune'))||FLY.kitsune?1:0),sx=(W-(sw*nn+8*(nn-1)))/2,x=sx+nn*(sw+8);
  {const cz=kAwk();g.fillStyle=inF?(cz?'rgba(70,20,60,.9)':'rgba(30,30,80,.9)'):'rgba(6,26,41,.85)';rr(x,sy,sw,44,10);g.fill();if(inF){g.fillStyle='rgba(255,122,216,.25)';rr(x,sy,sw*Math.max(0,P.form.t/P.form.dur),44,10);g.fill()}
   g.textAlign='left';g.font='800 12px Nunito,sans-serif';g.fillStyle=n>=3||inF?'#f6ead0':'#8a8a8a';g.fillText(inF?(cz?'Cosmic Form':'Kitsune Form'):(cz?'Cosmic Form':'Kitsune Form'),x+28,sy+19);g.font='600 11px Nunito,sans-serif';g.fillStyle=cz?'#ff9ae8':'#b8a8ff';g.fillText(inF?P.form.t.toFixed(0)+'s left':n>=3?`Ready · ${n} tails`:`Needs 3 tails (${n})`,x+28,sy+35);
   C(x+15,sy+22,10,n>=3||inF?(cz?'#ff7ad8':'#9a8aff'):'#555');g.fillStyle='#14161a';g.textAlign='center';g.font='800 11px Nunito,sans-serif';g.fillText('T',x+15,sy+26)}}
 if(!inF){const x=touch?14:W/2-90,y=touch?H-(sm?38:46)-14-60:H-(sm?38:46)-14-62-62;g.fillStyle='rgba(6,26,41,.8)';rr(x,y,180,20,10);g.fill();g.textAlign='left';g.font='800 11px Nunito,sans-serif';g.fillStyle=kAwk()?'#ff9ae8':'#b8a8ff';g.fillText('Tails',x+8,y+14);
  for(let i=0;i<9;i++)C(x+48+i*14,y+10,5,i<n?(kAwk()?'#ff7ad8':'#9a8aff'):'rgba(255,255,255,.15)');g.fillStyle='rgba(255,255,255,.35)';g.fillRect(x+40,y+17,130*((save.ktp||0)/TAIL_PTS)*(n<9?1:0),2)}g.textAlign='left'}}
/* ---- admin ---- */
Object.assign(CMD,{admKitUnawk:()=>{if(P.form&&P.form.id==='kitsune')endForm();save.kawk=0;save.kmode='norm';store();closeOv();text(P.x,P.y-50,'Kitsune unawakened','#7dff8a',15)},admKitT9:()=>{save.ktails=9;save.ktp=0;store();closeOv()},admKitT0:()=>{save.ktails=0;save.ktp=0;store();closeOv()}});
{const _sa3=showAdmin;showAdmin=function(){_sa3.apply(this,arguments);const b=[...pn.querySelectorAll('[data-c=admKitRaid]')][0];if(b)b.insertAdjacentHTML('afterend','<button class="btn alt" data-c="admKitUnawk">Unawaken Kitsune</button><button class="btn alt" data-c="admKitT9">+9 tails</button><button class="btn alt" data-c="admKitT0">0 tails</button>')}}

/* ===================== v35: Normal Kitsune Form returns ===================== */
KF_SK.length=0;KF_SK.push(
 {n:'Foxfire Meteor Rain',cd:5,m:0,desc:'Blue foxfire meteors crash down all around you.',a:[{k:'kshower',n:18,r:260,d:1.15,around:1,fox:1}]},
 {n:'Nine-Tail Whirlwind',cd:8,m:0,desc:'Spin with your nine tails, slicing everything near you.',a:[{k:'kwhirl',r:170,d:.6,dur:1.6}]},
 {n:'Spirit Howl',cd:10,m:0,desc:'A huge ghostly fox head roars forward, blasting everything in its path.',a:[{k:'khowl',len:520,w:120,d:4,fox:1}]},
 {n:'Heavenly Foxfire',cd:20,m:0,desc:'Cutscene: the heavens open and foxfire pours down on the whole area.',a:[{k:'kjudg',d:9,title:'HEAVENLY FOXFIRE'}]});
{const _ra5=runAct2;runAct2=function(a,id,dmgBase,src,face,col){const dmg=(a.d||0)*dmgBase;
 if(a.k==='kshower'&&a.fox){for(let i=0;i<(a.n||18);i++)after(i*.055,()=>{const r=Math.sqrt(Math.random())*a.r,b=R(0,6.28);KX.push({k:'meteor',fox:1,x:P.x+Math.cos(b)*r,y:P.y+Math.sin(b)*r*.75,t:0,dur:.34,dmg,src})});flash=Math.max(flash,.3);shake=Math.max(shake,6);SFX2.kitsune(1.8);return true}
 if(a.k==='kwhirl'){KX.push({k:'whirl',x:P.x,y:P.y,r:a.r,t:0,dur:a.dur,dmg,src,tt:0});flash=Math.max(flash,.25);SFX2.kitsune(1.6);noise(a.dur,.06,'bandpass',900,1800);return true}
 if(a.k==='khowl'&&a.fox){KX.push({k:'howl',fox:1,x:P.x,y:P.y,a:P.face,len:a.len,w:a.w,t:0,dur:.8,dmg,src,hit:0});flash=Math.max(flash,.4);shake=Math.max(shake,14);SND4.howl();SND4.roar();return true}
 return _ra5(a,id,dmgBase,src,face,col)}}
{const _uk5=upKX;upKX=function(dt){for(const x of KX)if(x.k==='whirl'){x.x=P.x;x.y=P.y;x.tt-=dt;if(x.tt<=0){x.tt=.16;circHit(x.x,x.y,x.r,x.dmg,260,{burn:1},x.src);shake=Math.max(shake,3)}
  for(let j=0;j<3;j++){const b=T*12+j*2.09;part(x.x+Math.cos(b)*x.r,x.y+Math.sin(b)*x.r*.7,-Math.sin(b)*260,Math.cos(b)*180,.35,pick(['#9a8aff','#7ad8ff','#ffffff']),R(3,6))}
  if(x.t+dt>=x.dur&&!x.done){x.done=1;circHit(x.x,x.y,x.r+40,x.dmg*3,600,{burn:2,stun:.5},x.src);addFx({k:'shock',x:x.x,y:x.y,r:x.r+70,dur:.45});flash=Math.max(flash,.4);shake=14;SND3.boom()}}_uk5(dt)}}
{const _dk5=drawKX;drawKX=function(){for(const x of KX){if(x.k==='whirl'){for(let j=0;j<9;j++){const b=T*10+j/9*6.28,ex=x.x+Math.cos(b)*x.r,ey=x.y-6+Math.sin(b)*x.r*.7;const gr=g.createLinearGradient(x.x,x.y,ex,ey);gr.addColorStop(0,'rgba(255,255,255,.1)');gr.addColorStop(1,j%2?'#9a8aff':'#7ad8ff');g.strokeStyle=gr;g.lineWidth=12;g.lineCap='round';g.beginPath();g.moveTo(x.x,x.y-6);g.quadraticCurveTo(x.x+Math.cos(b-.6)*x.r*.6,x.y-6+Math.sin(b-.6)*x.r*.42,ex,ey);g.stroke();C(ex,ey,5,'#ffffff')}g.lineCap='butt';
   g.strokeStyle='rgba(154,138,255,.5)';g.lineWidth=3;g.beginPath();g.ellipse(x.x,x.y,x.r,x.r*.7,0,0,6.28);g.stroke()}}
 const fx=KX.filter(x=>x.fox&&(x.k==='meteor'||x.k==='howl'));for(const x of fx)x.k=x.k==='meteor'?'fmeteor':'fhowl';_dk5();for(const x of fx)x.k=x.k==='fmeteor'?'meteor':'howl';
 for(const x of fx){const k=Math.min(1,x.t/x.dur);
  if(x.k==='meteor'&&k<1){const h=280*(1-k),sx=x.x-h*.35,sy=x.y-h;g.strokeStyle='rgba(122,216,255,.85)';g.lineWidth=8;g.beginPath();g.moveTo(sx-40,sy-90);g.lineTo(sx,sy);g.stroke();C(sx,sy,12,'#e8f0ff');C(sx,sy,20,'rgba(154,138,255,.4)');g.strokeStyle='rgba(154,138,255,.6)';g.lineWidth=2;g.beginPath();g.ellipse(x.x,x.y,80*k,56*k,0,0,6.28);g.stroke()}
  if(x.k==='howl'){const d=x.len*Math.min(1,k*1.4),hx=x.x+Math.cos(x.a)*d,hy=x.y+Math.sin(x.a)*d,fade=1-Math.max(0,(k-.6)/.4);g.globalAlpha=fade*.9;g.fillStyle='rgba(154,138,255,.25)';g.beginPath();g.moveTo(x.x,x.y);g.lineTo(hx+Math.cos(x.a+1.57)*x.w,hy+Math.sin(x.a+1.57)*x.w);g.lineTo(hx+Math.cos(x.a-1.57)*x.w,hy+Math.sin(x.a-1.57)*x.w);g.fill();
   g.save();g.translate(hx,hy);g.rotate(x.a);if(Math.cos(x.a)<0)g.scale(1,-1);const s=2.6;g.fillStyle='rgba(220,230,255,.85)';g.beginPath();g.arc(0,0,30*s,0,6.28);g.fill();g.beginPath();g.ellipse(32*s,0,20*s,13*s,0,0,6.28);g.fill();
   for(const sd of[-1,1]){g.beginPath();g.moveTo(-6*s,sd*16*s);g.lineTo(-22*s,sd*52*s);g.lineTo(10*s,sd*24*s);g.fill()}g.fillStyle='#7a6aff';for(const sd of[-1,1])C(14*s,sd*10*s,5*s,'#4a2aff');g.fillStyle='#ff4a5a';g.beginPath();g.moveTo(4*s,-3*s);g.lineTo(20*s,0);g.lineTo(4*s,3*s);g.fill();g.restore();g.globalAlpha=1}}}}
function drawFoxFormN(x,y,s,a,n){const t=T;
 for(let i=0;i<8;i++){const b=i/8*6.28+t*1.4,h=(20+12*Math.sin(t*9+i))*s;g.fillStyle='rgba(122,150,255,.28)';g.beginPath();g.moveTo(x+Math.cos(b)*36*s,y+Math.sin(b)*20*s);g.lineTo(x+Math.cos(b)*30*s,y+Math.sin(b)*20*s-h);g.lineTo(x+Math.cos(b+.3)*36*s,y+Math.sin(b+.3)*20*s);g.fill()}
 for(let i=0;i<4;i++){const b=t*2+i*1.57;C(x+Math.cos(b)*58*s,y+Math.sin(b)*30*s-14*s,7*s,'rgba(140,150,255,.3)');C(x+Math.cos(b)*58*s,y+Math.sin(b)*30*s-14*s,3.5*s,'#bfe9ff')}
 drawFox(x,y,s,a,KP.norm,{n:Math.max(3,n),run:P.moving,noWisp:1});
 g.save();g.translate(x,y);g.rotate(a);if(Math.cos(a)<0)g.scale(1,-1);g.scale(s,s);
 g.strokeStyle='#e0413a';g.lineWidth=1.8;for(const sd of[-1,1]){g.beginPath();g.moveTo(22,sd*3);g.quadraticCurveTo(27,sd*8,32,sd*4);g.stroke();g.beginPath();g.moveTo(-4,sd*8);g.lineTo(6,sd*11);g.stroke()}
 g.fillStyle='#ff5a8a';for(const sd of[-1,1]){g.beginPath();g.moveTo(21,sd*9);g.lineTo(19,sd*17);g.lineTo(25,sd*10);g.fill()}for(const sd of[-1,1]){C(28,sd*5,3.4,'rgba(122,216,255,.6)');C(28,sd*5,1.6,'#ffffff')}g.restore();
 if(Math.random()<.5)part(x+Math.cos(a)*28*s,y+Math.sin(a)*28*s-4*s,-Math.cos(a)*60,-Math.sin(a)*60-20,.4,'#bfe9ff',R(2,3))}

/* ===================== v37: dragon-style M1s, flashier everything, new ultimate cutscenes ===================== */
let KTINT=null;
function kPunch(col,a,z){KTINT={c:col,a:a||.18,l:.35};cam.zk=Math.max(cam.zk||1,z||1.06)}
function kPillar(x,y,col,h){KX.push({k:'pillar',x,y,col:col||'#9a8aff',h:h||260,t:0,dur:.5})}
function kCres(x,y,a,dmg,src,cos,spd,r){proj.push({x,y,vx:Math.cos(a)*(spd||820),vy:Math.sin(a)*(spd||820),a,r:r||22,dmg,kb:160,pierce:1,hit:new Set(),life:.34,l0:.34,eff:{burn:2},vis:'crescent',col:cos?pick(['#ff7ad8','#ffd23a']):pick(['#7a6aff','#7ad8ff']),own:1,src,el:'kitsune'})}
{const _ra6=runAct2;runAct2=function(a,id,dmgBase,src,face,col){const r=_ra6(a,id,dmgBase,src,face,col);if(!r||!a||typeof a.k!=='string'||a.k[0]!=='k')return r;const dmg=(a.d||0)*dmgBase,c=a.cos||kAwk(),pc=c?'#ff7ad8':'#9a8aff';
 switch(a.k){
 case'kclaw':{kCres(P.x,P.y-4,P.face,dmg*.6,src,a.cos);const fin=P.kc===0;
  if(fin){const fx=P.x+Math.cos(P.face)*a.rg*.9,fy=P.y+Math.sin(P.face)*a.rg*.9;if(a.cos){KX.push({k:'nova2',x:fx,y:fy,t:0,dur:.5,col:'#ffd23a'});for(let i=-2;i<=2;i++)kCres(P.x,P.y-4,P.face+i*.18,dmg*.45,src,1,900,16)}else{KX.push({k:'foxhead',x:fx,y:fy,a:P.face,t:0,dur:.55});circHit(fx,fy,110,dmg*.9,420,{burn:3,stun:.4},src)}
   kPunch(pc,.22,1.08);hitStop=Math.max(hitStop,.09)}
  else kPunch(pc,.08,1.02);break}
 case'ktail':{if(a.cos){for(let i=0;i<5;i++)KO.push({a:P.face+(i-2)*.35,t:.7,life:2,dmg:dmg*.5,src,star:1,tg:null,x:P.x+Math.cos(P.face)*40,y:P.y+Math.sin(P.face)*40,tr:[]})}else for(let i=-1;i<=1;i++)kCres(P.x,P.y-6,P.face+i*.45,dmg*.55,src,0,760,26);kPunch(pc,.12,1.04);break}
 case'klance':{KX.push({k:'scar',x:P.x,y:P.y,a:P.face,len:a.len,t:0,dur:2.2,dmg:dmg*.12,src,tt:0,cos:a.cos});kPillar(P.x,P.y,pc,300);kPunch(pc,.25,1.07);break}
 case'krush':{kPillar(P.x,P.y,pc,320);kPunch(pc,.2,1.05);break}
 case'kbarrage':{kPillar(P.x,P.y,pc,360);for(let i=0;i<24;i++){const b=i/24*6.28;part(P.x,P.y,Math.cos(b)*380,Math.sin(b)*260,.6,kcol(a.cos),R(4,8))}kPunch(pc,.22,1.06);break}
 case'kseal':case'kconst':case'kshower':{kPunch(pc,.2,1.04);break}
 case'kvortex':case'kwhirl':{kPillar(P.x,P.y,pc,420);kPunch(pc,.25,1.06);break}
 case'khowl':{kPillar(P.x,P.y,pc,480);kPunch('#ffffff',.35,1.1);break}
 case'kjudg':{if(cine&&cine.k==='kit'&&cine.kind==='judg'){cine.dur=5.2;cine.fr.hit=1;cine.fr.a=1;cine.sp=1}break}}
 return r}}
{const _uk7=upKX;upKX=function(dt){_uk7(dt);if(KTINT){KTINT.l-=dt;if(KTINT.l<=0)KTINT=null}
 for(const x of KX)if(x.k==='scar'){x.tt-=dt;if(x.tt<=0){x.tt=.3;const x2=x.x+Math.cos(x.a)*x.len,y2=x.y+Math.sin(x.a)*x.len;lineHit(x.x,x.y,x2,y2,26,x.dmg,0,{burn:1},x.src)}if(Math.random()<.6){const d=R(0,x.len);part(x.x+Math.cos(x.a)*d,x.y+Math.sin(x.a)*d,0,-60,.6,kcol(x.cos),R(3,6))}}}}
{const _dk7=drawKX;drawKX=function(){for(const x of KX)if(x.k==='scar'){const k=x.t/x.dur,a=1-k;g.strokeStyle=x.cos?`rgba(255,122,216,${.55*a})`:`rgba(122,140,255,${.55*a})`;g.lineWidth=18;g.lineCap='round';g.beginPath();g.moveTo(x.x,x.y);g.lineTo(x.x+Math.cos(x.a)*x.len,x.y+Math.sin(x.a)*x.len);g.stroke();g.strokeStyle=`rgba(255,255,255,${.5*a})`;g.lineWidth=4;g.stroke();g.lineCap='butt'}
 _dk7();
 for(const x of KX){const k=Math.min(1,x.t/x.dur);
  if(x.k==='pillar'){const a=1-k,w=40*(1-k*.5);const gr=g.createLinearGradient(0,x.y-x.h,0,x.y);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(1,x.col);g.globalAlpha=a*.8;g.fillStyle=gr;g.fillRect(x.x-w/2,x.y-x.h,w,x.h);g.fillStyle='rgba(255,255,255,.8)';g.fillRect(x.x-w/6,x.y-x.h*.9,w/3,x.h*.9);g.globalAlpha=1;g.strokeStyle=x.col;g.lineWidth=4*a;g.beginPath();g.ellipse(x.x,x.y,60+k*80,(60+k*80)*.6,0,0,6.28);g.stroke()}
  else if(x.k==='nova2'){const r=20+k*120;g.strokeStyle=`rgba(255,210,80,${1-k})`;g.lineWidth=10*(1-k);g.beginPath();g.ellipse(x.x,x.y,r,r*.7,0,0,6.28);g.stroke();for(let i=0;i<8;i++){const b=i/8*6.28+k;C(x.x+Math.cos(b)*r,x.y+Math.sin(b)*r*.7,3,`rgba(255,246,208,${1-k})`)}C(x.x,x.y,30*(1-k),'rgba(255,246,208,.6)')}
  else if(x.k==='foxhead'){const s=.9+k*1.4,a=1-k;g.save();g.translate(x.x,x.y-10);g.globalAlpha=a*.85;g.scale(s,s);C(0,0,34,'rgba(140,150,255,.55)');g.fillStyle='rgba(200,215,255,.9)';g.beginPath();g.arc(0,0,22,0,6.28);g.fill();for(const sd of[-1,1]){g.beginPath();g.moveTo(sd*8,-14);g.lineTo(sd*22,-40);g.lineTo(sd*20,-8);g.fill()}
   g.beginPath();g.ellipse(0,14,11,9,0,0,6.28);g.fill();g.fillStyle='#4a2aff';for(const sd of[-1,1]){g.beginPath();g.ellipse(sd*8,-2,4,2.5,sd*.4,0,6.28);g.fill()}g.fillStyle='#ff4a5a';g.beginPath();g.moveTo(-3,-14);g.lineTo(0,-8);g.lineTo(3,-14);g.fill();g.restore();g.globalAlpha=1}}}}
{const _h37=hud;hud=function(){if(KTINT&&!cine){g.fillStyle=KTINT.c;g.globalAlpha=KTINT.a*(KTINT.l/.35);g.fillRect(0,0,W,H);g.globalAlpha=1}_h37()}}
/* ---- new ultimate cutscenes ---- */
const isSpUlt=c=>c&&c.k==='kit'&&c.kind==='judg'&&(c.sp||c.title==='HEAVENLY FOXFIRE'||c.title==='BIG BANG');
{const _uc7=upKitCine;upKitCine=function(dt){const c=cine;if(!isSpUlt(c))return _uc7(dt);if(!c.sp){c.sp=1;c.dur=5.2;c.fr.hit=1;c.fr.a=1}const t=c.t,bang=c.title==='BIG BANG'||(c.cos&&c.title!=='HEAVENLY FOXFIRE');c.m.x=P.x;c.m.y=P.y-30;cam.zk=.85;
 const hit=()=>{for(const m of targets())if(D(P.x,P.y,m.x,m.y)<600)dealDmg(m,c.dmg,Math.atan2(m.y-P.y,m.x-P.x),600,{burn:4,stun:1.2},c.src);hitStop=.12;addFx({k:'shock',x:P.x,y:P.y,r:600,dur:.8})};
 if(bang){if(t>.1&&kOnce('s1'))tone(55,2.6,'sawtooth',.05,200);if(t>1&&kOnce('s2'))tone(220,1.6,'sine',.04,900);if(t>3&&kOnce('boom')){hit();flash=1;shake=30;SND3.boom();SND3.boom();SND4.roar();noise(1.2,.12,'lowpass',800,100)}if(t>3.6&&kOnce('s3'))for(let i=0;i<5;i++)tone(440+i*110,.6,'triangle',.03,0,i*.12)}
 else{if(t>.1&&kOnce('s1')){tone(392,1.2,'triangle',.035);tone(523,1.2,'triangle',.03,0,.2)}if(t>1&&kOnce('s2'))SFX2.kitsune(2);if(t>2.2&&kOnce('s3')){SND4.howl();shake=16}if(t>3.4&&kOnce('boom')){hit();flash=.9;shake=26;SND3.boom();SFX2.kitsune(2.5)}if(t>4.2&&kOnce('s4'))for(let i=0;i<5;i++)tone(660+i*110,.4,'sine',.03,0,i*.1)}
 if(t>=c.dur)_uc7(0)}}
{const _dk8=drawKitCine;drawKitCine=function(){const c=cine;if(!isSpUlt(c))return _dk8();const t=c.t,S=Math.min(W,H)/600,k=Math.min(1,t*3,(c.dur-t)*3),bh=H*.11*k,bang=c.title==='BIG BANG'||(c.cos&&c.title!=='HEAVENLY FOXFIRE'),cx=W/2,cy=H*.48;
 if(bang){const sp=Math.min(.92,t*1.2,(c.dur-t)*1.5);g.fillStyle=`rgba(4,2,16,${sp})`;g.fillRect(0,0,W,H);for(let i=0;i<90;i++){const sx=(i*97)%W,sy=(i*61)%H;C(sx,sy,i%9?1:2,`rgba(255,255,255,${sp*(.4+.4*Math.sin(t*4+i))})`)}
  if(t>.8&&t<3){const p=(t-.8)/2.2;for(let i=0;i<70;i++){const b=i*.7+t*3*(1+p*3),r=(1-((p+i*.013)%1))*Math.max(W,H)*.6;C(cx+Math.cos(b)*r,cy+Math.sin(b)*r*.6,3.4*S,pick(['#ff7ad8','#7ad8ff','#fff6d0','#b88aff']))}const cr=6+p*16+Math.sin(t*40)*2;C(cx,cy,cr*S*3,'rgba(255,246,208,.25)');C(cx,cy,cr*S,'#ffffff')}
  if(t>=3&&t<3.6){const q=(t-3)/.6;for(let i=0;i<4;i++){g.strokeStyle=['#ffffff','#ff7ad8','#7ad8ff','#ffd23a'][i];g.lineWidth=(30-i*6)*S*(1-q);g.beginPath();g.ellipse(cx,cy,q*W*(.4+i*.15),q*W*(.4+i*.15)*.6,0,0,6.28);g.stroke()}g.fillStyle=`rgba(255,255,255,${1-q})`;g.fillRect(0,0,W,H)}
  if(t>=3.4){const p=Math.min(1,(t-3.4)/1.4);for(let arm=0;arm<3;arm++)for(let i=0;i<40;i++){const r=i*5*S*p*1.5,b=arm*2.09+i*.18+t*.8;C(cx+Math.cos(b)*r,cy+Math.sin(b)*r*.55,(2.4-i*.04)*S,arm===0?'#ff9ae8':arm===1?'#9ad8ff':'#fff6d0')}C(cx,cy,26*S*p,'rgba(255,246,208,.6)')}}
 else{const da=Math.min(.7,t,(c.dur-t)*1.5);g.fillStyle=`rgba(20,16,60,${da})`;g.fillRect(0,0,W,H);
  const op=Math.min(1,t/1);for(const sd of[-1,1]){g.fillStyle='rgba(240,240,255,.85)';for(let i=0;i<4;i++){g.beginPath();g.ellipse(cx+sd*(W*.15+op*W*.35)+i*30*sd,H*.12+i*20,W*.22,H*.07,0,0,6.28);g.fill()}}
  if(t>.3){const ga=Math.min(1,(t-.3)*2);g.globalAlpha=ga;const gr=g.createRadialGradient(cx,H*.2,10,cx,H*.2,W*.4);gr.addColorStop(0,'rgba(255,230,150,.6)');gr.addColorStop(1,'rgba(255,230,150,0)');g.fillStyle=gr;g.fillRect(0,0,W,H*.6);torii(cx,H*.44,S*1.6*(.7+.3*ga),'#ffd23a');g.globalAlpha=1}
  if(t>1&&t<2.6){const p=(t-1)/1.6;for(let i=0;i<9;i++){const b=Math.PI/2+(i-4)*.22+Math.sin(p*Math.PI)*.6*(i%2?1:-1),L=H*1.1;const ex=cx+Math.cos(b)*L,ey=H*.3+Math.sin(b)*L;const tg=g.createLinearGradient(cx,H*.3,ex,ey);tg.addColorStop(0,'rgba(255,255,255,.9)');tg.addColorStop(.6,'rgba(170,180,255,.7)');tg.addColorStop(1,'rgba(122,216,255,0)');g.strokeStyle=tg;g.lineWidth=60*S;g.lineCap='round';g.beginPath();g.moveTo(cx,H*.3);g.quadraticCurveTo(cx+Math.cos(b+.4)*L*.5,H*.3+Math.sin(b+.4)*L*.5,ex,ey);g.stroke()}g.lineCap='butt'}
  if(t>2.1&&t<3.6){const p=Math.min(1,(t-2.1)*2),s=S*4*p;g.save();g.translate(cx,H*.36);g.globalAlpha=Math.min(1,(3.6-t)*2);C(0,0,60*s,'rgba(140,150,255,.35)');g.fillStyle='rgba(225,232,255,.95)';g.beginPath();g.arc(0,0,22*s,0,6.28);g.fill();for(const sd of[-1,1]){g.beginPath();g.moveTo(sd*8*s,-14*s);g.lineTo(sd*24*s,-44*s);g.lineTo(sd*20*s,-6*s);g.fill()}
   g.beginPath();g.ellipse(0,16*s,12*s,10*s,0,0,6.28);g.fill();g.fillStyle='#4a2aff';for(const sd of[-1,1]){g.beginPath();g.ellipse(sd*9*s,-2*s,5*s,2.6*s,sd*.4,0,6.28);g.fill();C(sd*9*s,-2*s,10*s,'rgba(122,216,255,.4)')}g.fillStyle='#e0413a';g.beginPath();g.moveTo(-4*s,-15*s);g.lineTo(0,-8*s);g.lineTo(4*s,-15*s);g.fill();
   g.fillStyle='rgba(30,20,80,.9)';g.beginPath();g.ellipse(0,22*s,8*s,5*s*(.5+.5*Math.sin(t*12)),0,0,6.28);g.fill();g.restore();g.globalAlpha=1;for(let i=0;i<3;i++){g.strokeStyle=`rgba(200,210,255,${.5-i*.15})`;g.lineWidth=4;g.beginPath();g.arc(cx,H*.36,((t-2.1)*300+i*60)*S,0,6.28);g.stroke()}}
  if(t>3.2&&t<4.6){const p=Math.min(1,(t-3.2)*3);for(let i=0;i<12;i++){const b=i/12*6.28,px=cx+Math.cos(b)*W*.32,py=H*.62+Math.sin(b)*H*.2,h=H*.7*p;const pg=g.createLinearGradient(0,py-h,0,py);pg.addColorStop(0,'rgba(122,216,255,0)');pg.addColorStop(1,'rgba(160,170,255,.9)');g.fillStyle=pg;g.fillRect(px-18*S,py-h,36*S,h);g.fillStyle='rgba(255,255,255,.8)';g.fillRect(px-5*S,py-h*.9,10*S,h*.9)}}
  if(t>4.1&&t<4.8){const q=(t-4.1)/.7;g.fillStyle=`rgba(220,235,255,${1-q})`;g.fillRect(0,0,W,H);g.strokeStyle=`rgba(122,216,255,${1-q})`;g.lineWidth=30*(1-q);g.beginPath();g.ellipse(cx,H*.6,q*W*.7,q*W*.42,0,0,6.28);g.stroke()}}
 g.fillStyle='#000';g.fillRect(0,0,W,bh);g.fillRect(0,H-bh,W,bh);kcap(c.title||(bang?'BIG BANG':'HEAVENLY FOXFIRE'),'Kitsune Fruit · Ultimate',.3,2.2,bang?'#ff7ad8':'#9a8aff')}}
