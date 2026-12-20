/* Dragon Sea — v78: admin abuse scope (this server / global) + admin-only "Limitless" fighting style */

/* ================= 1. ADMIN ABUSE SCOPE ================= */
let AB_SCOPE='server';try{AB_SCOPE=localStorage.getItem('dragonSea.abScope')||'server'}catch(e){}
const AB_SEEN={};
{const _sa=showAdmin;showAdmin=function(){_sa.apply(this,arguments);try{if(ADM.tester)return;const h=[...pn.querySelectorAll('h3')].find(x=>/Admin abuse/.test(x.textContent));if(!h)return;
 h.insertAdjacentHTML('afterend',`<div class="row" style="border:1px solid #ffd23a55"><div><b>Who gets it?</b><small>${AB_SCOPE==='global'?'🌍 Global — your server plus every online friend and their servers':'🏠 This server — only players in your world'}</small></div><div class="bs"><button class="btn ${AB_SCOPE==='server'?'':'alt'}" data-c="abScope" data-v="server">🏠 This server</button><button class="btn ${AB_SCOPE==='global'?'':'alt'}" data-c="abScope" data-v="global">🌍 Global</button></div></div>`)}catch(e){}}}
CMD.abScope=v=>{AB_SCOPE=v==='global'?'global':'server';try{localStorage.setItem('dragonSea.abScope',AB_SCOPE)}catch(e){}showAdmin()};
{const _as=abStart;abStart=function(k,o){o=Object.assign({},o||{});o.eid=MPS.code+'-'+Date.now().toString(36)+Math.floor(Math.random()*1e5).toString(36);
 if(AB_SCOPE==='global'&&!(typeof ADM!=='undefined'&&ADM.tester)){o.gl=1;const send=Object.assign({},o,{by:String(typeof mpName==='function'?mpName():'').slice(0,20),role:'Admin'});
  for(const c in (MPS.friends||{})){if(MPS.blocked&&MPS.blocked[c])continue;if(MP.members&&MP.members[c])continue;if(MP.host===c)continue;try{mpSend(c,{t:'abg',k,o:send})}catch(e){}}}
 AB_SEEN[o.eid]=1;return _as.call(this,k,o)}}
{const _ar=abRun;abRun=function(k,o,from){o=o||{};if(o.eid){if(AB_SEEN[o.eid]&&from!==MPS.code)return;AB_SEEN[o.eid]=1}const r=_ar.apply(this,arguments);if(o.gl&&AB.by&&!/🌍/.test(AB.by))AB.by+=' 🌍';return r}}
{const _rv=mpRecv;mpRecv=function(code,d){if(d&&d.t==='abg'){try{const k=String(d.k||''),o=d.o||{};if(!AB_NAMES[k]||!o.eid||AB_SEEN[o.eid])return;abRun(k,o,code);if(inParty())mpParty({t:'ab',k,o})}catch(e){}return}return _rv.apply(this,arguments)}}

/* ================= 2. LIMITLESS — admin-only fighting style ================= */
LOOK.limitless=['#1a1f3a','#e8f2ff','#7fd8ff'];
ITEMS.limitless={type:'style',name:'Limitless',rar:'godly',col:'#9fe0ff',el:'limitless',b:30,cd:.2,adminOnly:1,
 desc:'👑 ADMIN ONLY · The fighting style with no limits. Space itself bends around you. Passive: Untouchable — 35% of hits never reach you, the rest are halved.',
 m1:{k:'lm1',rg:78,w:1.2,d:1.25,kb:190},
 sk:[{n:'Azure Pull',cd:6,m:0,desc:'A blue orb that drags every nearby enemy into one spot and grinds them.',a:[{k:'lazure',r:330,d:4.2}]},
  {n:'Crimson Repel',cd:7,m:0,desc:'A red blast that launches enemies far away.',a:[{k:'lcrimson',r:240,d:5}]},
  {n:'Violet Collapse',cd:12,m:0,desc:'Blue and red merge into a giant purple beam that tears through everything in a line.',a:[{k:'lviolet',len:950,w:80,d:9}]},
  {n:'Endless Domain',cd:40,m:0,cine:0,desc:'ULTIMATE · Cutscene: the world becomes an endless starry void. Every enemy freezes, then one hit takes a huge chunk of their health.',a:[{k:'ldomain',r:700,d:24}]}]};
ITEMS.limitless.moves=4;
if(typeof ELC!=='undefined')ELC.limitless='#9fe0ff';if(typeof ELMAP!=='undefined')ELMAP.limitless='limitless';
if(typeof SFX2!=='undefined')SFX2.limitless=b=>{tone(1400,.18*b,'sine',.035*b,-700);noise(.15*b,.04*b,'highpass',3500,900)};
if(typeof BURST2!=='undefined')BURST2.limitless=(x,y,r)=>{addFx({k:'lring',x,y,r:r*1.2,col:'#9fe0ff',dur:.5})};
const limOn=()=>save.eq&&save.eq.style==='limitless';
/* passive: Untouchable */
{const _hp=hurtP;hurtP=function(d,eff,soft){if(limOn()&&!P.dead&&!soft&&Math.random()<.35){text(P.x,P.y-44,'Untouchable','#bfefff',14);addFx({k:'lring',x:P.x,y:P.y-14,r:46,col:'#bfefff',dur:.35});return}if(limOn())arguments[0]=d*.5;return _hp.apply(this,arguments)}}
/* effects */
FX2.lring=(o,p,a)=>{g.save();g.globalCompositeOperation='lighter';g.globalAlpha=a;g.strokeStyle=o.col||'#9fe0ff';g.lineWidth=6*a+1;g.beginPath();g.ellipse(o.x,o.y,o.r*(.4+p*.8),o.r*(.4+p*.8)*.7,0,0,6.28);g.stroke();g.lineWidth=2;g.strokeStyle='#fff';g.beginPath();g.ellipse(o.x,o.y,o.r*(.3+p*.7),o.r*(.3+p*.7)*.7,0,0,6.28);g.stroke();g.restore()};
FX2.lghost=(o,p,a)=>{g.globalAlpha=a*.5;g.fillStyle='#bfefff';g.beginPath();g.ellipse(o.x,o.y-10,11,15,0,0,6.28);g.fill();g.beginPath();g.arc(o.x,o.y-31,8,0,6.28);g.fill();g.globalAlpha=1};
function orbFx(x,y,r,c1,c2,t){g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(x,y,1,x,y,r*2.2);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.25,c1);gr.addColorStop(.6,c2);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r*2.2,0,6.28);g.fill();
 g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=2;for(let k=0;k<3;k++){g.beginPath();g.ellipse(x,y,r*(1.3+k*.3),r*(.4+k*.1),t*3+k*2,0,6.28);g.stroke()}g.restore()}
FX2.lazure=(o,p,a)=>{const r=o.r0*Math.min(1,p*4)*(1+.15*Math.sin(T*20));orbFx(o.x,o.y,r,'rgba(110,190,255,.95)','rgba(30,80,255,.45)',T);for(let k=0;k<5;k++){const b=T*4+k*1.25,d=o.pr*(1-((T*1.4+k*.2)%1));g.fillStyle='rgba(180,225,255,.8)';g.beginPath();g.arc(o.x+Math.cos(b)*d,o.y+Math.sin(b)*d*.7,3,0,6.28);g.fill()}};
FX2.lcrim=(o,p,a)=>{if(p<.4){orbFx(o.x,o.y,o.r0*(p/.4),'rgba(255,90,90,.95)','rgba(200,20,40,.45)',T)}else{const q=(p-.4)/.6;g.save();g.globalCompositeOperation='lighter';g.globalAlpha=1-q;const gr=g.createRadialGradient(o.x,o.y,1,o.x,o.y,o.r*(.3+q));gr.addColorStop(0,'rgba(255,255,255,.9)');gr.addColorStop(.4,'rgba(255,60,60,.7)');gr.addColorStop(1,'rgba(180,0,30,0)');g.fillStyle=gr;g.beginPath();g.ellipse(o.x,o.y,o.r*(.3+q),o.r*(.3+q)*.75,0,0,6.28);g.fill();g.restore()}};
FX2.lvio=(o,p,a)=>{const ch=.45;const fx=Math.cos(o.a),fy=Math.sin(o.a);
 if(p<ch){const q=p/ch,d=50*(1-q);orbFx(o.x+fx*40-fy*d,o.y+fy*40+fx*d*.7,14,'rgba(110,190,255,.95)','rgba(30,80,255,.4)',T);orbFx(o.x+fx*40+fy*d,o.y+fy*40-fx*d*.7,14,'rgba(255,90,90,.95)','rgba(200,20,40,.4)',T);if(q>.8)orbFx(o.x+fx*40,o.y+fy*40,22*q,'rgba(200,120,255,.95)','rgba(110,30,200,.5)',T)}
 else{const q=(p-ch)/(1-ch),w=o.w*(q<.15?q/.15:1)*(1-q*.6);g.save();g.globalCompositeOperation='lighter';g.globalAlpha=1-q*.8;g.translate(o.x,o.y);g.rotate(o.a);
  const gr=g.createLinearGradient(0,-w,0,w);gr.addColorStop(0,'rgba(90,20,180,0)');gr.addColorStop(.3,'rgba(170,80,255,.8)');gr.addColorStop(.5,'rgba(255,255,255,1)');gr.addColorStop(.7,'rgba(170,80,255,.8)');gr.addColorStop(1,'rgba(90,20,180,0)');g.fillStyle=gr;g.fillRect(30,-w,o.len,w*2);
  for(let k=0;k<14;k++){const x=30+((k*97+T*900)%o.len);g.fillStyle='rgba(255,255,255,.9)';g.fillRect(x,-w*.15+R(-w*.5,w*.5),40,3)}g.restore()}};
FX2.lstar=(o,p,a)=>{g.globalAlpha=a;g.fillStyle='#e8f2ff';g.beginPath();g.arc(o.x,o.y-p*30,3*(1-p)+1,0,6.28);g.fill();g.globalAlpha=1};
/* moves */
let LCNT=0;const LAZ=[];
{const _r=runAct2;runAct2=function(a,id,dmgBase,src,face){const dmg=(a.d||0)*dmgBase;
 switch(a.k){
 case'lm1':{runAct({...a,k:'melee',eff:{}},id,dmgBase,src);LCNT++;const hx=P.x+Math.cos(face)*a.rg*.7,hy=P.y+Math.sin(face)*a.rg*.55;addFx({k:'lring',x:hx,y:hy,r:50,col:LCNT%2?'#9fe0ff':'#ffffff',dur:.3});addFx({k:'lghost',x:P.x-Math.cos(face)*24,y:P.y-Math.sin(face)*18,dur:.35});
  for(let i=0;i<8;i++){const b=face+R(-.8,.8),s=R(160,320);part(hx,hy,Math.cos(b)*s,Math.sin(b)*s*.7,R(.25,.5),pick(['#ffffff','#9fe0ff','#bfefff']),R(2,5))}SFX2.limitless(.6);if(LCNT%4===0){after(.08,()=>{runAct({...a,k:'melee',eff:{}},id,dmgBase*.8,src);addFx({k:'lring',x:hx,y:hy,r:80,col:'#ffffff',dur:.35});shake=Math.max(shake,5)})}return true}
 case'lazure':{const c=aimPt(380);LAZ.push({x:c.x,y:c.y,r:a.r,t:0,dur:1.8,tick:0,dmg,src});addFx({k:'lazure',x:c.x,y:c.y,r0:30,pr:a.r,dur:1.9});doCallout('AZURE PULL','#7fc8ff');tone(180,1.6,'sine',.05,90);noise(1.2,.04,'lowpass',600,200);return true}
 case'lcrimson':{const x=P.x+Math.cos(face)*60,y=P.y+Math.sin(face)*45;addFx({k:'lcrim',x,y,r0:26,r:a.r*1.6,dur:.9});doCallout('CRIMSON REPEL','#ff6a6a');tone(900,.3,'sawtooth',.03,-600);
  after(.36,()=>{for(const m of targets()){if(m.dead)continue;const d=D(m.x,m.y,x,y);if(d<a.r+(m.r||20)){const an=Math.atan2(m.y-y,m.x-x);dealDmg(m,dmg,an,m.boss?300:1100,{stun:.6},src)}}addFx({k:'shock',x,y,r:a.r*1.3,dur:.5});for(let i=0;i<30;i++){const b=R(0,6.28),s=R(200,520);part(x,y,Math.cos(b)*s,Math.sin(b)*s*.7,R(.4,.8),pick(['#ff4a4a','#ffffff','#ff9a9a']),R(3,7))}shake=Math.max(shake,14);flash=Math.max(flash,.3);hitStop=Math.max(hitStop,.05);SND3.boom()});return true}
 case'lviolet':{const x=P.x,y=P.y-10,an=face;addFx({k:'lvio',x,y,a:an,len:a.len,w:a.w,dur:2});doCallout('VIOLET COLLAPSE','#c08aff');P.di=Math.max(P.di||0,1);tone(220,.9,'sine',.05,600);
  after(.9,()=>{const fx=Math.cos(an),fy=Math.sin(an);for(const m of targets()){if(m.dead)continue;const dx=m.x-x,dy=m.y-y,along=dx*fx+dy*fy,side=Math.abs(-dx*fy+dy*fx);if(along>0&&along<a.len&&side<a.w+(m.r||20))dealDmg(m,dmg,an,700,{stun:.8},src)}
   for(let k=0;k<12;k++){const L=60+k*a.len/12;addFx({k:'lring',x:x+fx*L,y:y+fy*L,r:60,col:'#c08aff',dur:.6})}shake=Math.max(shake,22);flash=Math.max(flash,.55);hitStop=Math.max(hitStop,.07);SND3.boom();SND4.roar();noise(.8,.09,'highpass',2000,400)});return true}
 case'ldomain':{if(!startKitCine('ldom',5,{dmg,src,r:a.r}))return false;return true}}
 return _r.apply(this,arguments)}}
function lazTick(dt){for(let i=LAZ.length-1;i>=0;i--){const z=LAZ[i];z.t+=dt;z.tick-=dt;for(const m of targets()){if(m.dead||m.pvp)continue;const d=D(m.x,m.y,z.x,z.y);if(d<z.r&&d>8&&!m.boss&&!m.isDragon){const sp=Math.min(d,480*dt);m.x+=(z.x-m.x)/d*sp;m.y+=(z.y-m.y)/d*sp}}
 if(z.tick<=0){z.tick=.3;circHit(z.x,z.y,90,z.dmg*.14,30,{stun:.35},z.src)}
 if(z.t>=z.dur){LAZ.splice(i,1);circHit(z.x,z.y,130,z.dmg*.45,500,{stun:.6},z.src);addFx({k:'lring',x:z.x,y:z.y,r:200,col:'#7fc8ff',dur:.6});addFx({k:'shock',x:z.x,y:z.y,r:220,dur:.5});shake=Math.max(shake,12);flash=Math.max(flash,.25);SND3.boom()}}}
{const _u=update;update=function(dt){_u(dt);try{if(gameOn&&LAZ.length)lazTick(dt);if(limOn()&&!P.dead&&Math.random()<dt*6)addFx({k:'lstar',x:P.x+R(-18,18),y:P.y+R(-30,4),dur:.8})}catch(e){}}}
/* Endless Domain cutscene */
function drawLdom(){const c=cine,t=c.t,cx=W/2,cy=H/2,S=Math.min(W,H)/600;const open=Math.min(1,t/.8);g.fillStyle='#02030c';g.fillRect(0,0,W,H);
 for(let i=0;i<220;i++){const a=i*2.399+t*.15,r=((i*37)%1000)/1000*Math.max(W,H)*.75*(.4+open*.6),z=(i%5)/5;C(cx+Math.cos(a)*r,cy+Math.sin(a)*r*.6,1+z*1.5,`rgba(${200+z*55},${220+z*35},255,${.3+.5*Math.sin(T*2+i)})`)}
 g.save();g.globalCompositeOperation='lighter';for(let k=0;k<6;k++){const rr=(80+k*70)*S*open;g.strokeStyle=`rgba(140,200,255,${.35-k*.05})`;g.lineWidth=2;g.beginPath();g.ellipse(cx,cy,rr,rr*.38,t*.3+k*.5,0,6.28);g.stroke()}
 const gr=g.createRadialGradient(cx,cy,2,cx,cy,90*S*open);gr.addColorStop(0,'rgba(255,255,255,.95)');gr.addColorStop(.4,'rgba(150,210,255,.5)');gr.addColorStop(1,'rgba(40,60,200,0)');g.fillStyle=gr;g.beginPath();g.arc(cx,cy,90*S*open,0,6.28);g.fill();g.restore();
 if(t>1.2&&t<4){for(let i=0;i<40;i++){const y=((i*53+t*260)%H),x=(i*131)%W;g.fillStyle='rgba(200,230,255,.25)';g.fillRect(x,y,2,18+(i%4)*10)}}
 kcap('ENDLESS DOMAIN','',.4,2.4,'#bfefff');kcap('Nothing moves.','',2.5,3.9,'#ffffff');
 if(t>4.1){const q=(t-4.1)/.9;g.fillStyle=`rgba(255,255,255,${Math.max(0,1-q)})`;g.fillRect(0,0,W,H)}
 const bh=H*.1*Math.min(1,t*3,(c.dur-t)*3);g.fillStyle='#000';g.fillRect(0,0,W,bh);g.fillRect(0,H-bh,W,bh)}
{const _uk=upKitCine;upKitCine=function(dt){if(cine&&cine.kind==='ldom'){const c=cine;cam.zk=1;c.m.x=P.x;c.m.y=P.y;if(c.t>.1&&kOnce('l0')){tone(110,3,'sine',.06,-30);noise(1.5,.05,'lowpass',300,90)}if(c.t>2.5&&kOnce('l1'))tone(1760,1.2,'sine',.03,-1500);if(c.t>4.1&&kOnce('l2')){SND3.boom();flash=1}
  if(c.t+dt>=c.dur&&kOnce('lhit')){const x=P.x,y=P.y;for(const m of targets())if(!m.dead&&!m.pvp&&D(m.x,m.y,x,y)<c.r+m.r){dealDmg(m,c.dmg,Math.atan2(m.y-y,m.x-x),300,{stun:4},c.src);m.stun=Math.max(m.stun||0,4)}setTimeout(()=>{addFx({k:'lring',x,y,r:c.r*.7,col:'#bfefff',dur:1});addFx({k:'shock',x,y,r:c.r,dur:.8});shake=22;hitStop=.07},30)}}_uk(dt)}}
{const _dk=drawKitCine;drawKitCine=function(){if(cine&&cine.kind==='ldom')return drawLdom();_dk()}}
/* admin panel button (admins only — testers never see it) */
{const _sa2=showAdmin;showAdmin=function(){_sa2.apply(this,arguments);try{if(ADM.tester)return;pn.insertAdjacentHTML('beforeend',`<h3>✨ Limitless style <small>admin only</small></h3><div class="row"><div><b>${save.own.includes('limitless')?'You have Limitless':'Get the Limitless fighting style'}</b><small>Azure Pull · Crimson Repel · Violet Collapse · Endless Domain · Untouchable passive</small></div><button class="btn" data-c="admLim">${save.own.includes('limitless')?'Equip':'Get & equip'}</button></div>`)}catch(e){}}}
CMD.admLim=()=>{if(typeof ADM==='undefined'||!ADM.on||ADM.tester)return;if(!save.own.includes('limitless'))save.own.push('limitless');save.eq.style='limitless';save.slot=SLOTS.indexOf('style');save.mast=save.mast||{};store();CMD.close();banner('✨ Limitless','Fighting style equipped — admin only');burst(P.x,P.y,'#9fe0ff',30,1)};
/* the item list in the admin "Give item" box stays, but nobody else can ever get it: strip it from non-admin saves on load */
{const _u2=update;let chk=0;update=function(dt){_u2(dt);try{if((chk-=dt)>0)return;chk=2;if(save.own&&save.own.includes('limitless')&&!(save.limAdm||(ADM&&ADM.on&&!ADM.tester))){save.own=save.own.filter(x=>x!=='limitless');if(save.eq.style==='limitless')save.eq.style='combat'}if(ADM&&ADM.on&&!ADM.tester&&save.own.includes('limitless'))save.limAdm=1}catch(e){}}}
