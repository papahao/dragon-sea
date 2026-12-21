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

let LRTOK=0,LR_LAST=null,LZ_LAST=null,LV_LAST=null;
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
  if(c.t+dt>=c.dur&&kOnce('lhit')){const x=P.x,y=P.y;for(const m of targets())if(!m.dead&&D(m.x,m.y,x,y)<c.r+(m.r||20)){dealDmg(m,c.dmg,Math.atan2(m.y-y,m.x-x),300,{stun:4},c.src);m.stun=Math.max(m.stun||0,4)}setTimeout(()=>{addFx({k:'lring',x,y,r:c.r*.7,col:'#bfefff',dur:1});addFx({k:'shock',x,y,r:c.r,dur:.8});shake=22;hitStop=.07},30)}}_uk(dt)}}
{const _dk=drawKitCine;drawKitCine=function(){if(cine&&cine.kind==='ldom')return drawLdom();_dk()}}
/* admin panel button (admins only — testers never see it) */
{const _sa2=showAdmin;showAdmin=function(){_sa2.apply(this,arguments);try{if(ADM.tester)return;pn.insertAdjacentHTML('beforeend',`<h3>✨ Limitless style <small>admin only</small></h3><div class="row"><div><b>${save.own.includes('limitless')?'You have Limitless':'Get the Limitless fighting style'}</b><small>Azure Pull · Crimson Repel · Violet Collapse · Endless Domain · Untouchable passive</small></div><button class="btn" data-c="admLim">${save.own.includes('limitless')?'Equip':'Get & equip'}</button></div>`)}catch(e){}}}
CMD.admLim=()=>{if(typeof ADM==='undefined'||!ADM.on||ADM.tester)return;if(!save.own.includes('limitless'))save.own.push('limitless');save.eq.style='limitless';save.slot=SLOTS.indexOf('style');save.mast=save.mast||{};store();CMD.close();banner('✨ Limitless','Fighting style equipped — admin only');burst(P.x,P.y,'#9fe0ff',30,1)};
/* the item list in the admin "Give item" box stays, but nobody else can ever get it: strip it from non-admin saves on load */
{const _u2=update;let chk=0;update=function(dt){_u2(dt);try{if((chk-=dt)>0)return;chk=2;if(save.own&&save.own.includes('limitless')&&!(save.limAdm||(ADM&&ADM.on&&!ADM.tester))){save.own=save.own.filter(x=>x!=='limitless');if(save.eq.style==='limitless')save.eq.style='combat'}if(ADM&&ADM.on&&!ADM.tester&&save.own.includes('limitless'))save.limAdm=1}catch(e){}}}

/* ================= v82: Limitless — stronger, flashier, new look ================= */
LOOK.limitless=['#161a2e','#2a3152','#232a44'];
(function(){const L=ITEMS.limitless;L.m1.d=1.8;L.sk[0].a[0].d=6.3;L.sk[0].a[0].r=380;L.sk[1].a[0].d=7.5;L.sk[2].a[0].d=13.5;L.sk[2].a[0].len=1100;L.sk[2].a[0].w=95;L.sk[3].a[0].d=36;L.sk[3].a[0].r=760;
 L.m1d='Six-Eyes Strikes: a blinding 5-hit combo — the 5th hit teleports you behind the enemy for a huge finishing blow.';
 L.sk[1].desc='Charge a red orb at your fingertip, then fire a blast that rips forward and launches enemies across the screen.';
 L.sk[2].desc='Cutscene: blue and red orbs spin together and merge into purple — a colossal beam erases everything in a line and leaves a burning trench.';
 L.desc='👑 ADMIN ONLY · The fighting style with no limits. Passive: Untouchable — a shimmering barrier stops 45% of hits in mid-air, the rest are halved.'})();
/* barrier passive: 45% block (old rule blocked 35%; add the extra 10% on top of it) */
{const _hp=hurtP;hurtP=function(d,eff,soft){if(limOn()&&!P.dead&&!soft&&Math.random()<.154){text(P.x,P.y-44,'Untouchable','#bfefff',14);addFx({k:'lripple',x:P.x,y:P.y-14,dur:.5});return}return _hp.apply(this,arguments)}}
FX2.lripple=(o,p,a)=>{g.save();g.globalCompositeOperation='lighter';for(let k=0;k<3;k++){const r=30+p*40+k*8;g.strokeStyle=`rgba(180,235,255,${a*(1-k*.3)})`;g.lineWidth=3-k;g.beginPath();g.ellipse(o.x,o.y,r,r*.85,0,0,6.28);g.stroke()}g.restore()};
FX2.lshock=(o,p,a)=>{g.save();g.globalCompositeOperation='lighter';const r=o.r*(.2+p);const gr=g.createRadialGradient(o.x,o.y,r*.6,o.x,o.y,r);gr.addColorStop(0,'rgba(127,224,255,0)');gr.addColorStop(.8,`rgba(127,224,255,${.7*a})`);gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.beginPath();g.ellipse(o.x,o.y,r,r*.72,0,0,6.28);g.fill();g.restore()};
FX2.ltrench=(o,p,a)=>{g.save();g.translate(o.x,o.y);g.rotate(o.a);g.globalCompositeOperation='lighter';g.globalAlpha=a*.8;const gr=g.createLinearGradient(0,-o.w,0,o.w);gr.addColorStop(0,'rgba(120,40,220,0)');gr.addColorStop(.5,`rgba(200,120,255,${.55})`);gr.addColorStop(1,'rgba(120,40,220,0)');g.fillStyle=gr;g.fillRect(40,-o.w*.5,o.len,o.w);for(let k=0;k<10;k++){const x=40+((k*131)%o.len);g.fillStyle=`rgba(255,220,255,${.5*a})`;g.fillRect(x,R(-o.w*.3,o.w*.3),3,3)}g.restore()};
FX2.lcrim2=(o,p,a)=>{const x=o.x+Math.cos(o.a)*o.d*p,y=o.y+Math.sin(o.a)*o.d*p*.75;orbFx(x,y,28,'rgba(255,90,90,.95)','rgba(220,20,50,.55)',T);g.save();g.globalCompositeOperation='lighter';g.strokeStyle=`rgba(255,120,120,${a})`;g.lineWidth=18*(1-p)+4;g.lineCap='round';g.beginPath();g.moveTo(o.x,o.y);g.lineTo(x,y);g.stroke();g.restore()};
let LGLOW=0;
{const _r=runAct2;runAct2=function(a,id,dmgBase,src,face){const dmg=(a.d||0)*dmgBase;
 switch(a.k){
 case'lm1':{runAct({...a,k:'melee',eff:{}},id,dmgBase,src);LCNT++;const hx=P.x+Math.cos(face)*a.rg*.7,hy=P.y+Math.sin(face)*a.rg*.55;addFx({k:'lring',x:hx,y:hy,r:60,col:LCNT%2?'#9fe0ff':'#ffffff',dur:.35});addFx({k:'lghost',x:P.x-Math.cos(face)*24,y:P.y-Math.sin(face)*18,dur:.45});addFx({k:'iflare',x:hx,y:hy,r:60,dur:.18});
  for(let i=0;i<12;i++){const b=face+R(-.8,.8),s=R(180,360);part(hx,hy,Math.cos(b)*s,Math.sin(b)*s*.7,R(.25,.5),pick(['#ffffff','#9fe0ff','#bfefff']),R(2,5))}SFX2.limitless(.7);
  if(LCNT%5===0){const tg=targets().filter(m=>!m.dead&&D(m.x,m.y,P.x,P.y)<240).sort((p,q)=>D(p.x,p.y,P.x,P.y)-D(q.x,q.y,P.x,P.y))[0];
   if(tg){const an=Math.atan2(tg.y-P.y,tg.x-P.x);addFx({k:'lghost',x:P.x,y:P.y,dur:.6});P.x=tg.x+Math.cos(an)*55;P.y=tg.y+Math.sin(an)*40;P.face=an+Math.PI;tone(2200,.08,'sine',.03,-1500)}
   after(.1,()=>{const x=tg?tg.x:hx,y=tg?tg.y:hy;circHit(x,y,90,dmg*2.2,520,{stun:.6},src);addFx({k:'lshock',x,y,r:220,dur:.5});addFx({k:'lring',x,y,r:140,col:'#ffffff',dur:.45});addFx({k:'iflare',x,y,r:150,dur:.3});shake=Math.max(shake,12);flash=Math.max(flash,.25);hitStop=Math.max(hitStop,.05);LGLOW=.4;SND3.boom()})}return true}
 case'lazure':{const c=aimPt(400);LAZ.push({x:c.x,y:c.y,r:a.r,t:0,dur:2.2,tick:0,dmg,src,big:1});LZ_LAST={dmg,src,t:performance.now()};addFx({k:'lazure',x:c.x,y:c.y,r0:46,pr:a.r,dur:2.3});addFx({k:'lshock',x:c.x,y:c.y,r:a.r,dur:2.2});doCallout('AZURE PULL','#7fc8ff');tone(160,2,'sine',.06,80);noise(1.6,.05,'lowpass',600,200);LGLOW=.35;return true}
 case'lcrimson':{const an=face,x0=P.x+Math.cos(an)*26,y0=P.y-12+Math.sin(an)*20,tok=++LRTOK;LR_LAST={dmg,src,t:performance.now(),an};addFx({k:'lcrim',x:x0,y:y0,r0:22,r:60,dur:.6});doCallout('CRIMSON REPEL','#ff6a6a');tone(700,.55,'sawtooth',.03,700);P.di=Math.max(P.di||0,.5);
  after(.55,()=>{if(tok!==LRTOK)return;const d=560;addFx({k:'lcrim2',x:x0,y:y0,a:an,d,dur:.4});const hit=new Set();let fused=false;for(let k=1;k<=8;k++)after(k*.045,()=>{if(fused)return;const x=x0+Math.cos(an)*d*k/8,y=y0+Math.sin(an)*d*k/8*.75;{const z=LAZ.find(z=>D(z.x,z.y,x,y)<90);if(z){fused=true;violetFusion(z,an,dmg,src);return}}for(const m of targets()){if(m.dead||hit.has(m))continue;if(D(m.x,m.y,x,y)<a.r*.55+(m.r||20)){hit.add(m);dealDmg(m,dmg,an,m.boss?400:1500,{stun:.8},src);addFx({k:'iflare',x:m.x,y:m.y,r:90,dur:.25})}}if(k===8){addFx({k:'lcrim',x,y,r0:1,r:a.r*1.6,dur:.6});addFx({k:'shock',x,y,r:a.r*1.4,dur:.5});SND3.boom()}});
   for(let i=0;i<30;i++){const b=an+R(-.5,.5),s=R(300,700);part(x0,y0,Math.cos(b)*s,Math.sin(b)*s*.7,R(.4,.8),pick(['#ff4a4a','#ffffff','#ff9a9a']),R(3,7))}shake=Math.max(shake,16);flash=Math.max(flash,.35);hitStop=Math.max(hitStop,.05);LGLOW=.35});return true}
 case'lviolet':{if(!startKitCine('lvio',2.1,{dmg,src,len:a.len,w:a.w,face}))return false;LV_LAST={dmg,src,t:performance.now(),face};return true}
 case'ldomain':{if(!startKitCine('ldom',6.5,{dmg,src,r:a.r}))return false;return true}}
 return _r.apply(this,arguments)}}
/* stronger Azure tick */
{const _lt=lazTick;lazTick=function(dt){for(const z of LAZ)if(z.big){for(const m of targets()){if(m.dead||m.pvp||m.boss||m.isDragon)continue;const d=D(m.x,m.y,z.x,z.y);if(d<z.r&&d>8){const sp=Math.min(d,300*dt);m.x+=(z.x-m.x)/d*sp;m.y+=(z.y-m.y)/d*sp}}if(Math.random()<dt*50){const b=R(0,6.28),r=R(80,z.r);part(z.x+Math.cos(b)*r,z.y+Math.sin(b)*r*.7,-Math.cos(b)*r*2.4,-Math.sin(b)*r*1.7,.4,pick(['#9fe0ff','#ffffff','#3a7bff']),R(2,5))}}_lt(dt)}}
/* Violet Collapse cutscene, then the beam fires */
function lvioFire(c){if(c.spect)SPECT_T=Math.max(SPECT_T,1);const x=P.x,y=P.y-10,an=c.face,fx=Math.cos(an),fy=Math.sin(an);addFx({k:'lvio',x,y,a:an,len:c.len,w:c.w,dur:1.6,p0:.45});
 for(const m of targets()){if(m.dead)continue;const dx=m.x-x,dy=m.y-y,along=dx*fx+dy*fy,side=Math.abs(-dx*fy+dy*fx);if(along>0&&along<c.len&&side<c.w+(m.r||20))dealDmg(m,c.dmg,an,800,{stun:1},c.src)}
 addFx({k:'ltrench',x,y,a:an,len:c.len,w:c.w*1.4,dur:4.5});for(let k=0;k<14;k++){const L=60+k*c.len/14;addFx({k:'lring',x:x+fx*L,y:y+fy*L,r:70,col:'#c08aff',dur:.7})}shake=26;flash=.7;hitStop=.08;LGLOW=.6;SND3.boom();SND4.roar();noise(1,.1,'highpass',2000,400)}
function drawLvio(){const c=cine,t=c.t,cx=W/2,cy=H/2,S=Math.min(W,H)/600;g.fillStyle=`rgba(4,2,14,${Math.min(.92,t*2)})`;g.fillRect(0,0,W,H);
 const spin=t*(3+t*5),d=Math.max(0,(1-t/1.5))*140*S;if(t<1.55){orbFx(cx+Math.cos(spin)*d,cy+Math.sin(spin)*d*.6,24*S,'rgba(110,190,255,.95)','rgba(30,80,255,.45)',T);orbFx(cx-Math.cos(spin)*d,cy-Math.sin(spin)*d*.6,24*S,'rgba(255,90,90,.95)','rgba(220,20,50,.45)',T)}
 if(t>1.2){const q=Math.min(1,(t-1.2)/.6);orbFx(cx,cy,(20+50*q)*S,'rgba(210,140,255,.98)','rgba(120,40,220,.6)',T);g.save();g.globalCompositeOperation='lighter';for(let k=0;k<12;k++){const b=k/12*6.283+t*2;g.strokeStyle=`rgba(220,170,255,${.5*q})`;g.lineWidth=3;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(b)*300*S*q,cy+Math.sin(b)*200*S*q);g.stroke()}g.restore()}
 kcap('VIOLET COLLAPSE','',.25,1.9,'#d8b0ff');if(t>1.9){g.fillStyle=`rgba(255,255,255,${(t-1.9)/.2})`;g.fillRect(0,0,W,H)}
 const bh=H*.1*Math.min(1,t*4,(c.dur-t)*4);g.fillStyle='#000';g.fillRect(0,0,W,bh);g.fillRect(0,H-bh,W,bh)}
{const _uk=upKitCine;upKitCine=function(dt){if(cine&&cine.kind==='lvio'){const c=cine;cam.zk=1;c.m.x=P.x;c.m.y=P.y;if(c.t>.1&&kOnce('v0')){tone(300,1.4,'sine',.05,500);tone(150,1.6,'sine',.05,-60)}if(c.t>1.2&&kOnce('v1'))SFX2.limitless(2);if(c.t+dt>=c.dur&&kOnce('vfire')){const cc=c;setTimeout(()=>lvioFire(cc),20)}}_uk(dt)}}
{const _dk=drawKitCine;drawKitCine=function(){if(cine&&cine.kind==='lvio')return drawLvio();_dk()}}
/* the beam FX starts already-charged when fired after the cutscene */
{const _fv=FX2.lvio;FX2.lvio=(o,p,a)=>_fv(o,o.p0?o.p0+p*(1-o.p0):p,a)}
/* longer, layered Endless Domain (6.5s), stun 5s */
{const _dl=drawLdom;drawLdom=function(){const c=cine,t0=c.t,d0=c.dur;c.t=t0*5/6.5;c.dur=5;try{_dl()}finally{c.t=t0;c.dur=d0}const t=t0,cx=W/2,cy=H/2,S=Math.min(W,H)/600;
 if(t>1&&t<5.5){g.save();g.globalCompositeOperation='lighter';for(let k=0;k<3;k++){const p=((t*.4+k/3)%1),r=p*Math.max(W,H);g.strokeStyle=`rgba(160,220,255,${.4*(1-p)})`;g.lineWidth=3;g.beginPath();g.ellipse(cx,cy,r,r*.55,0,0,6.28);g.stroke()}
  for(let i=0;i<60;i++){const b=i*2.399,s=((t*1.8+i*.07)%1),r=s*Math.max(W,H)*.8;g.strokeStyle=`rgba(255,255,255,${.6*s})`;g.lineWidth=1.5;g.beginPath();g.moveTo(cx+Math.cos(b)*r*.7,cy+Math.sin(b)*r*.42);g.lineTo(cx+Math.cos(b)*r,cy+Math.sin(b)*r*.6);g.stroke()}g.restore()}
 if(t>3.2&&t<5.6&&Math.random()<.5){g.fillStyle='rgba(127,224,255,.25)';g.fillRect(0,R(0,H),W,R(2,10))}}}
{const _uk2=upKitCine;upKitCine=function(dt){if(cine&&cine.kind==='ldom'&&cine.dur>6){const c=cine;if(c.t+dt>=c.dur&&!c.fired2){c.fired2=1;setTimeout(()=>{for(const m of targets())if(!m.dead&&D(m.x,m.y,P.x,P.y)<c.r)m.stun=Math.max(m.stun||0,5);LGLOW=.6},60)}}_uk2(dt)}}
/* aura + barrier + glow */
{const _dP=drawP;drawP=function(){_dP.apply(this,arguments);try{if(!limOn()||P.dead||P.sail)return;const x=P.x,y=P.y-14;g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(x,y,8,x,y,40);gr.addColorStop(0,'rgba(127,224,255,0)');gr.addColorStop(.8,`rgba(127,224,255,${.12+.06*Math.sin(T*3)})`);gr.addColorStop(1,'rgba(127,224,255,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,40,0,6.28);g.fill();
 g.strokeStyle=`rgba(190,240,255,${.25+.15*Math.sin(T*4)})`;g.lineWidth=1.5;g.beginPath();for(let i=0;i<=40;i++){const b=i/40*6.283,r=34+Math.sin(b*6+T*5)*1.5;g.lineTo(x+Math.cos(b)*r,y+Math.sin(b)*r*.9)}g.stroke();g.restore()}catch(e){}}}
{const _dw=drawWeather;drawWeather=function(dt){_dw.apply(this,arguments);try{if(LGLOW>0){const gr=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.25,W/2,H/2,Math.max(W,H)*.72);gr.addColorStop(0,'rgba(90,170,255,0)');gr.addColorStop(1,`rgba(90,170,255,${Math.min(.5,LGLOW)})`);g.fillStyle=gr;g.fillRect(0,0,W,H);LGLOW=Math.max(0,LGLOW-dt*1.2)}}catch(e){}}}

/* ================= v83: Violet Fusion — fire Crimson Repel (red) into an Azure Pull orb (blue) ================= */
FX2.lfuse=(o,p,a)=>{const S=1+p*1.5,sp=T*14;if(p<.55){const d=60*(1-p/.55);orbFx(o.x+Math.cos(sp)*d,o.y+Math.sin(sp)*d*.6,26*S,'rgba(110,190,255,.95)','rgba(30,80,255,.45)',T);orbFx(o.x-Math.cos(sp)*d,o.y-Math.sin(sp)*d*.6,26*S,'rgba(255,90,90,.95)','rgba(220,20,50,.45)',T)}
 if(p>.35){const q=Math.min(1,(p-.35)/.3);orbFx(o.x,o.y,(30+60*q)*S,'rgba(215,150,255,.98)','rgba(120,40,220,.6)',T);g.save();g.globalCompositeOperation='lighter';for(let k=0;k<16;k++){const b=k/16*6.283+T*3;g.strokeStyle=`rgba(225,180,255,${.6*q*a})`;g.lineWidth=3;g.beginPath();g.moveTo(o.x,o.y);g.lineTo(o.x+Math.cos(b)*260*q,o.y+Math.sin(b)*180*q);g.stroke()}g.restore()}};
function violetFusion(z,an,crimDmg,src){const i=LAZ.indexOf(z);if(i>=0)LAZ.splice(i,1);const x=z.x,y=z.y,tot=(z.dmg+crimDmg)*1.5;
 const cut=!cine&&startKitCine('lfus',2.3,{x,y,an,tot,src});if(cut){try{if(typeof duelOn==='function'&&duelOn())mpSendTo(MP.duel.opp,{t:'dcine',k:'kit',kind:'lfus',dur:2.3,id:'limitless',i:1,n:typeof mpName==='function'?mpName():''})}catch(e){}}else{addFx({k:'lfuse',x,y,dur:.95});doCallout('VIOLET FUSION!','#d8a8ff')}flash=Math.max(flash,.5);LGLOW=.6;
 for(const m of targets()){if(m.dead||m.pvp||m.boss||m.isDragon)continue;const d=D(m.x,m.y,x,y);if(d<320&&d>10){m.x+=(x-m.x)/d*Math.min(d,120);m.y+=(y-m.y)/d*Math.min(d,120)}}
 if(!cut)after(.55,()=>fusionBlast(x,y,an,tot,src))}
function fusionBlast(x,y,an,tot,src){{circHit(x,y,280,tot*.6,900,{stun:1},src);const len=1000,w=90,fx=Math.cos(an),fy=Math.sin(an);addFx({k:'lvio',x,y,a:an,len,w,dur:1.5,p0:.45});addFx({k:'ltrench',x,y,a:an,len,w:w*1.4,dur:4.5});
  for(const m of targets()){if(m.dead)continue;const dx=m.x-x,dy=m.y-y,along=dx*fx+dy*fy,side=Math.abs(-dx*fy+dy*fx);if(along>40&&along<len&&side<w+(m.r||20))dealDmg(m,tot*.5,an,800,{stun:1},src)}
  addFx({k:'shock',x,y,r:360,dur:.7});addFx({k:'lring',x,y,r:300,col:'#d8a8ff',dur:.8});addFx({k:'iflare',x,y,r:320,dur:.4});for(let k=0;k<60;k++){const b=R(0,6.28),s=R(250,800);part(x,y,Math.cos(b)*s,Math.sin(b)*s*.7,R(.5,1.1),pick(['#d8a8ff','#ffffff','#9a5aff','#ff9adf']),R(3,8))}
  shake=28;flash=.8;hitStop=.09;LGLOW=.7;SND3.boom();SND4.roar()}}

/* v85: Violet Fusion gets its own short cutscene */
function drawLfus(){const c=cine,t=c.t,cx=W/2,cy=H/2,S=Math.min(W,H)/600;g.fillStyle=`rgba(4,2,16,${Math.min(.94,t*3)})`;g.fillRect(0,0,W,H);
 for(let i=0;i<90;i++){const a=i*2.399,r=((i*53)%600)*S*(1+t*.3);C(cx+Math.cos(a)*r,cy+Math.sin(a)*r*.6,1+(i%3)*.5,`rgba(220,210,255,${.25+.3*Math.sin(T*3+i)})`)}
 const bx=cx-40*S,by=cy;if(t<1.05){orbFx(bx,by,34*S,'rgba(110,190,255,.95)','rgba(30,80,255,.45)',T)}
 if(t<.75){const q=t/.75,rx=W+60-(W+60-(cx+40*S))*q*q;orbFx(rx,cy,24*S,'rgba(255,90,90,.95)','rgba(220,20,50,.5)',T);g.save();g.globalCompositeOperation='lighter';g.strokeStyle='rgba(255,110,110,.7)';g.lineWidth=14*S;g.lineCap='round';g.beginPath();g.moveTo(W+60,cy);g.lineTo(rx,cy);g.stroke();g.restore()}
 if(t>=.75&&t<1.6){const q=(t-.75)/.85,sp=T*16,d=60*S*(1-q);orbFx(cx+Math.cos(sp)*d,cy+Math.sin(sp)*d*.6,28*S,'rgba(110,190,255,.95)','rgba(30,80,255,.4)',T);orbFx(cx-Math.cos(sp)*d,cy-Math.sin(sp)*d*.6,28*S,'rgba(255,90,90,.95)','rgba(220,20,50,.4)',T);
  if(q>.4)orbFx(cx,cy,(30+70*(q-.4)/.6)*S,'rgba(215,150,255,.98)','rgba(120,40,220,.6)',T)}
 if(t>=1.6){const q=Math.min(1,(t-1.6)/.4);orbFx(cx,cy,(100+40*Math.sin(T*20))*S,'rgba(225,170,255,1)','rgba(130,40,230,.7)',T);g.save();g.globalCompositeOperation='lighter';for(let k=0;k<20;k++){const b=k/20*6.283+t*3;g.strokeStyle=`rgba(230,190,255,${.7*q})`;g.lineWidth=3;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(b)*W*q,cy+Math.sin(b)*H*.6*q);g.stroke()}g.restore()}
 if(t>.72&&t<.9){g.fillStyle=`rgba(255,255,255,${1-(t-.72)/.18})`;g.fillRect(0,0,W,H)}
 kcap('VIOLET FUSION','',1.0,2.1,'#e0b8ff');if(t>2.05){g.fillStyle=`rgba(255,255,255,${(t-2.05)/.25})`;g.fillRect(0,0,W,H)}
 const bh=H*.1*Math.min(1,t*4,(c.dur-t)*4);g.fillStyle='#000';g.fillRect(0,0,W,bh);g.fillRect(0,H-bh,W,bh)}
{const _uk=upKitCine;upKitCine=function(dt){if(cine&&cine.kind==='lfus'){const c=cine;cam.zk=1;c.m.x=P.x;c.m.y=P.y;if(c.t>.05&&kOnce('f0'))tone(900,.7,'sawtooth',.03,-500);if(c.t>.72&&kOnce('f1')){SND3.boom();tone(260,.9,'sine',.06,700)}if(c.t>1&&kOnce('f2'))SFX2.limitless(2);
  if(c.t+dt>=c.dur&&kOnce('fend')){const cc=c;setTimeout(()=>{if(!cc.spect&&cc.x!==undefined)fusionBlast(cc.x,cc.y,cc.an,cc.tot,cc.src)},20)}}_uk(dt)}}
{const _dk=drawKitCine;drawKitCine=function(){if(cine&&cine.kind==='lfus')return drawLfus();_dk()}}

/* ================= v87: Dark Spark · Red Wrap combo (X twice) · Violet Fusion explodes in place ================= */
let ZONE_T=0,DS_CD=0,LM5_T=0,LM1_T=0;
function darkSparkFx(x,y){addFx({k:'dspark',x,y,dur:.6});addFx({k:'shock',x,y,r:160,dur:.4});DSFLASH=.14;doCallout('DARK SPARK!','#ff3b3b');hitStop=Math.max(hitStop,.09);shake=Math.max(shake,14);tone(80,.35,'square',.07,-30);noise(.3,.09,'bandpass',1200,300);tone(1800,.08,'sawtooth',.03,-1200)
 for(let i=0;i<24;i++){const b=R(0,6.28),s=R(200,600);part(x,y,Math.cos(b)*s,Math.sin(b)*s*.7,R(.3,.6),pick(['#000000','#ff2a2a','#1a0000','#ff6a6a']),R(3,7))}ZONE_T=10}
let DSFLASH=0;
FX2.dspark=(o,p,a)=>{g.save();for(let k=0;k<7;k++){const b=k/7*6.283+o.x*.01;let x=o.x,y=o.y-10;g.strokeStyle=k%2?'#ff2a2a':'#000';g.lineWidth=(k%2?3:6)*a+1;g.shadowColor='#ff2a2a';g.shadowBlur=12;g.beginPath();g.moveTo(x,y);for(let q=0;q<5;q++){x+=Math.cos(b+Math.sin(q*7+k)*.6)*28*(1+p);y+=Math.sin(b+Math.cos(q*5+k)*.6)*20*(1+p);g.lineTo(x,y)}g.stroke()}
 g.globalAlpha=a;g.fillStyle='#000';g.beginPath();g.arc(o.x,o.y-10,22*(1-p)+6,0,6.28);g.fill();g.strokeStyle='#ff2a2a';g.lineWidth=3;g.stroke();g.restore()};
{const _dd=dealDmg;dealDmg=function(m,dmg,a,kb,eff,src){try{if(src&&src.id==='limitless'&&m&&!m.dead&&dmg>0){if(ZONE_T>0)dmg*=1.2;
  if(src.dsForce||(LM1_T>0&&DS_CD<=0&&Math.random()<(LM5_T>0?.3:1/12))){dmg*=2.5;DS_CD=.6;darkSparkFx(m.x,m.y)}arguments[1]=dmg}}catch(e){}return _dd.apply(this,arguments)}}
{const _u=update;update=function(dt){_u(dt);if(ZONE_T>0)ZONE_T-=dt;if(DS_CD>0)DS_CD-=dt;if(LM5_T>0)LM5_T-=dt;if(LM1_T>0)LM1_T-=dt}}
{const _r=runAct2;runAct2=function(a){if(a&&a.k==='lm1'){LM1_T=.35;if((LCNT+1)%5===0)LM5_T=.4}return _r.apply(this,arguments)}}
{const _dw=drawWeather;drawWeather=function(dt){_dw.apply(this,arguments);try{if(DSFLASH>0){g.fillStyle=DSFLASH>.07?'rgba(0,0,0,.85)':'rgba(255,30,30,.35)';g.fillRect(0,0,W,H);DSFLASH-=dt}
 if(ZONE_T>0&&limOn()){const t=`⚡ In the zone ${Math.ceil(ZONE_T)}s · +20% damage`;g.font='bold 13px system-ui';const w=g.measureText(t).width+20,x=W/2-w/2,y=H-(touch?268:244);g.fillStyle='rgba(20,0,0,.75)';g.strokeStyle='#ff3b3b';g.lineWidth=1.5;g.beginPath();g.roundRect(x,y,w,24,12);g.fill();g.stroke();g.fillStyle='#ffb0b0';g.textAlign='center';g.fillText(t,W/2,y+16);g.textAlign='left'}}catch(e){}}}
/* --- Red Wrap: press X again right after Crimson Repel --- */
let XKEYS=[];
{const _us=useSkill;useSkill=function(i){if(i===1&&limOn()&&LR_LAST&&!LR_LAST.used&&!cine&&performance.now()-LR_LAST.t<750&&!P.dead){const tg=targets().filter(m=>!m.dead&&D(m.x,m.y,P.x,P.y)<480).sort((p,q)=>D(p.x,p.y,P.x,P.y)-D(q.x,q.y,P.x,P.y))[0];
  if(tg){LR_LAST.used=1;LRTOK++;redWrap(tg,LR_LAST.dmg,LR_LAST.src);for(const k of XKEYS)if(P.cd[k]>0)P.cd[k]+=2;return}}
 const before=JSON.parse(JSON.stringify(P.cd||{}));const r=_us.apply(this,arguments);try{if(i===1&&limOn()){XKEYS=Object.keys(P.cd||{}).filter(k=>(P.cd[k]||0)>(before[k]||0))}}catch(e){}return r}}
function redWrap(tg,dmg,src){const cc={tg,dmg,src};if(startKitCine('lwrap',2.6,cc)){try{if(typeof duelOn==='function'&&duelOn())mpSendTo(MP.duel.opp,{t:'dcine',k:'kit',kind:'lwrap',dur:2.6,id:'limitless',i:1,n:typeof mpName==='function'?mpName():''})}catch(e){}}else wrapHit(cc)}
function wrapHit(c){const m=c.tg;if(!m||m.dead)return;const an=Math.atan2(m.y-P.y,m.x-P.x);P.x=m.x-Math.cos(an)*60;P.y=m.y-Math.sin(an)*45;P.face=an;
 dealDmg(m,c.dmg*.6,an+Math.PI,300,{stun:.6},Object.assign({},c.src,{id:'limitless'}));addFx({k:'lcrim',x:m.x,y:m.y,r0:1,r:180,dur:.5});
 setTimeout(()=>{if(m.dead)return;dealDmg(m,c.dmg*.48,an,900,{stun:1},Object.assign({},c.src,{id:'limitless',dsForce:1}));SND3.boom()},120)}
function drawLwrap(){const c=cine,t=c.t,cx=W/2,cy=H/2,S=Math.min(W,H)/600;g.fillStyle=`rgba(10,0,4,${Math.min(.93,t*3)})`;g.fillRect(0,0,W,H);
 const ex=cx+90*S,ey=cy+20*S,lurch=t>1.25?Math.min(1,(t-1.25)/.2)*-40*S:0;
 g.fillStyle='#2a1a22';g.beginPath();g.ellipse(ex+lurch,ey,26*S,34*S,0,0,6.28);g.fill();g.beginPath();g.arc(ex+lurch,ey-44*S,15*S,0,6.28);g.fill();
 if(t<1.3){const q=Math.min(1,t/1.3),ang=Math.PI*(1-q)*1.4+(-.4),r=150*S*(1-q*.75);const ox=ex+Math.cos(Math.PI+ang*1.6)*r*(q<.5?1:1),oy=ey-20*S-Math.sin(ang*1.6)*r*.7;
  g.save();g.globalCompositeOperation='lighter';g.strokeStyle='rgba(255,80,80,.5)';g.lineWidth=10*S;g.beginPath();for(let k=0;k<=20;k++){const qq=q*k/20,aa=Math.PI*(1-qq)*1.4-.4,rr=150*S*(1-qq*.75);g.lineTo(ex+Math.cos(Math.PI+aa*1.6)*rr,ey-20*S-Math.sin(aa*1.6)*rr*.7)}g.stroke();g.restore();orbFx(ox,oy,20*S,'rgba(255,90,90,.95)','rgba(220,20,50,.5)',T)}
 if(t>1.25&&t<1.45){g.fillStyle=`rgba(255,60,60,${.6-(t-1.25)*3})`;g.fillRect(0,0,W,H)}
 const px=cx-260*S+Math.min(1,Math.max(0,(t-1.4)/.35))*300*S;g.fillStyle='#161a2e';g.beginPath();g.ellipse(px,cy+20*S,22*S,30*S,0,0,6.28);g.fill();g.fillStyle='#232a44';g.beginPath();g.arc(px,cy-20*S,13*S,0,6.28);g.fill();C(px+5*S,cy-21*S,2.5*S,'#9ff0ff');
 if(t>1.8&&t<1.95){g.fillStyle='#000';g.fillRect(0,0,W,H)}
 if(t>=1.95){const q=Math.min(1,(t-1.95)/.5);g.save();g.shadowColor='#ff2a2a';g.shadowBlur=30;for(let k=0;k<10;k++){const b=k/10*6.283;let x=ex-20*S,y=ey;g.strokeStyle=k%2?'#ff2a2a':'#000';g.lineWidth=(k%2?4:8)*S;g.beginPath();g.moveTo(x,y);for(let qq=0;qq<6;qq++){x+=Math.cos(b+Math.sin(qq*5+k)*.5)*60*S*q;y+=Math.sin(b+Math.cos(qq*3+k)*.5)*45*S*q;g.lineTo(x,y)}g.stroke()}g.restore();
  g.fillStyle=`rgba(255,40,40,${.25*(1-q)})`;g.fillRect(0,0,W,H)}
 kcap('RED WRAP','',.2,1.3,'#ff8a8a');kcap('DARK SPARK!','',1.95,2.55,'#ff3b3b');
 const bh=H*.1*Math.min(1,t*4,(c.dur-t)*4);g.fillStyle='#000';g.fillRect(0,0,W,bh);g.fillRect(0,H-bh,W,bh)}
{const _uk=upKitCine;upKitCine=function(dt){if(cine&&cine.kind==='lwrap'){const c=cine;cam.zk=1;c.m.x=P.x;c.m.y=P.y;if(c.t>.05&&kOnce('w0'))tone(700,1.2,'sawtooth',.03,-300);if(c.t>1.25&&kOnce('w1')){SND3.boom();shake=10}if(c.t>1.8&&kOnce('w2')){tone(80,.4,'square',.08,-30);noise(.4,.1,'bandpass',1200,300)}
  if(c.t+dt>=c.dur&&kOnce('wend')){const cc=c;setTimeout(()=>{if(!cc.spect&&cc.tg)wrapHit(cc)},20)}}_uk(dt)}}
{const _dk=drawKitCine;drawKitCine=function(){if(cine&&cine.kind==='lwrap')return drawLwrap();_dk()}}
/* --- Violet Fusion now explodes right where red met blue --- */
FX2.ldome=(o,p,a)=>{const r=o.r*(p<.5?p/.5:1);g.save();g.globalCompositeOperation='lighter';g.globalAlpha=p<.5?1:1-(p-.5)/.5;const gr=g.createRadialGradient(o.x,o.y,r*.1,o.x,o.y,r);gr.addColorStop(0,'rgba(255,255,255,.95)');gr.addColorStop(.35,'rgba(220,150,255,.8)');gr.addColorStop(.85,'rgba(130,40,230,.55)');gr.addColorStop(1,'rgba(90,20,180,0)');g.fillStyle=gr;g.beginPath();g.ellipse(o.x,o.y,r,r*.75,0,0,6.28);g.fill();
 if(p>.5){const q=(p-.5)/.5;g.strokeStyle=`rgba(255,220,255,${1-q})`;g.lineWidth=4;for(let k=0;k<12;k++){const b=k/12*6.283;g.beginPath();g.moveTo(o.x+Math.cos(b)*r*.3,o.y+Math.sin(b)*r*.22);g.lineTo(o.x+Math.cos(b)*r*(1+q*.4),o.y+Math.sin(b)*r*.75*(1+q*.4));g.stroke()}}g.restore()};
FX2.lcrater=(o,p,a)=>{g.save();g.globalAlpha=a*.85;const gr=g.createRadialGradient(o.x,o.y,2,o.x,o.y,o.r);gr.addColorStop(0,'rgba(30,0,50,.9)');gr.addColorStop(.7,'rgba(120,40,220,.45)');gr.addColorStop(1,'rgba(120,40,220,0)');g.fillStyle=gr;g.beginPath();g.ellipse(o.x,o.y,o.r,o.r*.5,0,0,6.28);g.fill();g.restore()};
fusionBlast=function(x,y,an,tot,src){const R0=380;addFx({k:'ldome',x,y,r:R0,dur:1.1});addFx({k:'lcrater',x,y:y+10,r:R0*.8,dur:5});addFx({k:'lring',x,y,r:R0*1.2,col:'#d8a8ff',dur:.9});addFx({k:'shock',x,y,r:R0*1.4,dur:.8});addFx({k:'iflare',x,y,r:R0,dur:.5});
 for(const m of targets()){if(m.dead)continue;if(D(m.x,m.y,x,y)<R0+(m.r||20))dealDmg(m,tot*1.05,Math.atan2(m.y-y,m.x-x),1000,{stun:1.2},src)}
 for(let k=0;k<80;k++){const b=R(0,6.28),s=R(250,900);part(x,y,Math.cos(b)*s,Math.sin(b)*s*.7,R(.5,1.2),pick(['#d8a8ff','#ffffff','#9a5aff','#ff9adf']),R(3,9))}
 shake=30;flash=.85;hitStop=.1;LGLOW=.75;SND3.boom();SND4.roar();noise(1,.1,'lowpass',500,80)};

/* v88: the Red Wrap cutscene shows the REAL player and the REAL enemy */
const _lwOld=drawLwrap;drawLwrap=function(){const c=cine,t=c.t,m=c.tg,cx=W/2,cy=H/2;if(!m||!m.x)return _lwOld();
 g.fillStyle=`rgba(8,0,6,${Math.min(.92,t*3)})`;g.fillRect(0,0,W,H);
 if(!c.p0){c.p0={x:P.x,y:P.y};c.m0={x:m.x,y:m.y}}const p0=c.p0,m0=c.m0,an=Math.atan2(m0.y-p0.y,m0.x-p0.x),dist=D(p0.x,p0.y,m0.x,m0.y);
 const fx=(p0.x+m0.x)/2,fy=(p0.y+m0.y)/2-20,Z=Math.min(2.2,Math.max(1.2,Math.min(W,H)*.55/Math.max(140,dist)));
 const hit=t>1.25,push=hit?Math.min(1,(t-1.25)/.18)*-46:0,dash=Math.min(1,Math.max(0,(t-1.4)/.35));
 const ex=m0.x+Math.cos(an)*push,ey=m0.y+Math.sin(an)*push,px=p0.x+(ex-Math.cos(an)*55-p0.x)*dash,py=p0.y+(ey-Math.sin(an)*40-p0.y)*dash;
 g.save();g.translate(cx,cy);g.scale(Z,Z);g.translate(-fx,-fy);
 /* ground glow under both */
 for(const[x,y,col]of[[px,py,'rgba(127,224,255,.25)'],[ex,ey,'rgba(255,60,60,.25)']]){const gr=g.createRadialGradient(x,y+10,2,x,y+10,60);gr.addColorStop(0,col);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.ellipse(x,y+10,60,22,0,0,6.28);g.fill()}
 const om={x:m.x,y:m.y,fl:m.flash};m.x=ex;m.y=ey;if(t>1.25&&t<1.45)m.flash=.2;try{drawMob(m)}catch(e){}m.x=om.x;m.y=om.y;m.flash=om.fl;
 const op={x:P.x,y:P.y,f:P.face};P.x=px;P.y=py;P.face=an;try{drawP()}catch(e){}P.x=op.x;P.y=op.y;P.face=op.f;
 if(dash>0&&dash<1){for(let k=1;k<=4;k++){g.globalAlpha=.25/k;g.fillStyle='#9fe0ff';g.beginPath();g.ellipse(px-Math.cos(an)*k*22,py-14-Math.sin(an)*k*16,11,15,0,0,6.28);g.fill()}g.globalAlpha=1}
 /* the red orb: leaves your fingertip, curves around the enemy, hits from behind */
 if(t<1.3){const q=Math.min(1,t/1.25),perp=an+Math.PI/2,R0=Math.max(70,dist*.55);const path=u=>{if(u<.35){const k=u/.35;return[p0.x+Math.cos(an)*dist*.5*k+Math.cos(perp)*R0*Math.sin(k*Math.PI/2),p0.y-12+Math.sin(an)*dist*.5*k+Math.sin(perp)*R0*.7*Math.sin(k*Math.PI/2)]}
   const k=(u-.35)/.65,b=perp+k*Math.PI*1.1;return[m0.x+Math.cos(b)*R0*(1-k*.6),m0.y-14+Math.sin(b)*R0*.7*(1-k*.6)]};
  g.save();g.globalCompositeOperation='lighter';g.strokeStyle='rgba(255,80,80,.55)';g.lineWidth=9;g.lineCap='round';g.beginPath();for(let k=0;k<=24;k++){const[x,y]=path(q*k/24);g.lineTo(x,y)}g.stroke();g.restore();const[ox,oy]=path(q);orbFx(ox,oy,14,'rgba(255,90,90,.95)','rgba(220,20,50,.5)',T)}
 if(t>=1.25&&t<1.6){const q=(t-1.25)/.35;g.save();g.globalCompositeOperation='lighter';g.strokeStyle=`rgba(255,120,120,${1-q})`;g.lineWidth=5;g.beginPath();g.ellipse(ex,ey-14,30+q*80,(30+q*80)*.7,0,0,6.28);g.stroke();g.restore()}
 if(t>=1.95){const q=Math.min(1,(t-1.95)/.5),hx=(px+ex)/2,hy=(py+ey)/2-16;g.save();g.shadowColor='#ff2a2a';g.shadowBlur=20;for(let k=0;k<10;k++){const b=k/10*6.283;let x=hx,y=hy;g.strokeStyle=k%2?'#ff2a2a':'#000';g.lineWidth=k%2?3:6;g.beginPath();g.moveTo(x,y);for(let qq=0;qq<6;qq++){x+=Math.cos(b+Math.sin(qq*5+k)*.5)*30*q;y+=Math.sin(b+Math.cos(qq*3+k)*.5)*22*q;g.lineTo(x,y)}g.stroke()}g.fillStyle='#000';g.beginPath();g.arc(hx,hy,16*(1-q)+4,0,6.28);g.fill();g.restore()}
 g.restore();
 if(t>1.8&&t<1.95){g.fillStyle='#000';g.fillRect(0,0,W,H)}if(t>=1.95&&t<2.1){g.fillStyle=`rgba(255,40,40,${.45-(t-1.95)*3})`;g.fillRect(0,0,W,H)}
 kcap('RED WRAP','',.2,1.3,'#ff8a8a');kcap('DARK SPARK!','',1.95,2.55,'#ff3b3b');
 const bh=H*.1*Math.min(1,t*4,(c.dur-t)*4);g.fillStyle='#000';g.fillRect(0,0,W,bh);g.fillRect(0,H-bh,W,bh)};

/* ================= v89: secret double-taps — Azure Spin (Z,Z) and Violet Nova (C,C) ================= */
let ASPIN=null,ZKEYS=[],CKEYS=[];
{const _us=useSkill;useSkill=function(i){const now=performance.now();
 if(limOn()&&!P.dead){
  if(i===0&&LZ_LAST&&!LZ_LAST.used&&now-LZ_LAST.t<750&&!ASPIN){LZ_LAST.used=1;azureSpin(LZ_LAST.dmg,LZ_LAST.src);for(const k of ZKEYS)if(P.cd[k]>0)P.cd[k]+=2;return}
  if(i===2&&LV_LAST&&!LV_LAST.used&&now-LV_LAST.t<750&&cine&&cine.kind==='lvio'){LV_LAST.used=1;cine=null;document.body.classList.remove('cin');violetNova(LV_LAST.dmg,LV_LAST.src,LV_LAST.face);for(const k of CKEYS)if(P.cd[k]>0)P.cd[k]+=15;return}}
 const before=JSON.parse(JSON.stringify(P.cd||{}));const r=_us.apply(this,arguments);try{if(limOn()){const ch=Object.keys(P.cd||{}).filter(k=>(P.cd[k]||0)>(before[k]||0));if(ch.length){if(i===0)ZKEYS=ch;if(i===2)CKEYS=ch}}}catch(e){}return r}}
/* --- Azure Spin: the blue orb snaps back and orbits you, dragging enemies around --- */
function azureSpin(dmg,src){const z=LAZ.pop();if(z){for(let i=fx.length-1;i>=0;i--){const f=fx[i];if((f.k==='lazure'||f.k==='lshock')&&Math.abs(f.x-z.x)<2&&Math.abs(f.y-z.y)<2)fx.splice(i,1)}}
 ASPIN={t:0,dur:3,a:P.face||0,dmg:dmg*1.6,src,tick:0,held:new Set(),x:P.x,y:P.y};doCallout('AZURE SPIN','#7fc8ff');tone(220,2.8,'sine',.05,140);noise(2.6,.04,'bandpass',900,300);LGLOW=.35}
function spinTick(dt){const s=ASPIN;if(!s)return;s.t+=dt;const sp=7+Math.min(5,s.t*3);s.a+=dt*sp;const R0=115,x=P.x+Math.cos(s.a)*R0,y=P.y-10+Math.sin(s.a)*R0*.72;s.x=x;s.y=y;
 for(const m of targets()){if(m.dead||m.pvp)continue;if(!s.held.has(m)&&D(m.x,m.y,x,y)<85+(m.r||20)&&!m.boss&&!m.isDragon)s.held.add(m)}
 for(const m of s.held){if(m.dead){s.held.delete(m);continue}const k=Math.min(1,dt*14);m.x+=(x+Math.cos(s.a+.4)*18-m.x)*k;m.y+=(y+Math.sin(s.a+.4)*14-m.y)*k}
 s.tick-=dt;if(s.tick<=0){s.tick=.2;for(const m of targets()){if(m.dead)continue;if(D(m.x,m.y,x,y)<75+(m.r||20)||s.held.has(m))dealDmg(m,s.dmg/7,s.a,40,{stun:.3},s.src)}addFx({k:'lring',x,y,r:60,col:'#9fe0ff',dur:.3})}
 for(let i=0;i<4;i++)part(x+R(-10,10),y+R(-10,10),-Math.sin(s.a)*R(80,200),Math.cos(s.a)*R(60,150),R(.4,.8),pick(['#9fe0ff','#ffffff','#3a7bff']),R(2,5));
 if(Math.random()<dt*30){const b=R(0,6.28),r=R(140,260);part(P.x+Math.cos(b)*r,P.y+Math.sin(b)*r*.7,(P.x-(P.x+Math.cos(b)*r))*2,(P.y-(P.y+Math.sin(b)*r*.7))*2,.45,'#bfefff',2)}
 if(s.t>=s.dur){for(const m of s.held){if(m.dead)continue;const an=Math.atan2(m.y-P.y,m.x-P.x);dealDmg(m,s.dmg*.25,an,1100,{stun:.7},s.src)}circHit(x,y,140,s.dmg*.2,600,{stun:.5},s.src);addFx({k:'lshock',x,y,r:240,dur:.5});addFx({k:'lring',x,y,r:180,col:'#ffffff',dur:.5});shake=Math.max(shake,14);flash=Math.max(flash,.3);SND3.boom();ASPIN=null}}
{const _u=update;update=function(dt){_u(dt);try{if(gameOn&&ASPIN&&!cine)spinTick(dt)}catch(e){console.warn(e)}}}
{const _dP=drawP;drawP=function(){_dP.apply(this,arguments);try{const s=ASPIN;if(!s)return;g.save();g.globalCompositeOperation='lighter';g.strokeStyle='rgba(127,200,255,.55)';g.lineWidth=8;g.lineCap='round';g.beginPath();for(let k=0;k<=18;k++){const a=s.a-k*.12,r=115-k*1.5;g.lineTo(P.x+Math.cos(a)*r,P.y-10+Math.sin(a)*r*.72)}g.stroke();g.restore();orbFx(s.x,s.y,22,'rgba(110,190,255,.95)','rgba(30,80,255,.45)',T)}catch(e){}}}
/* --- Violet Nova: a giant purple orb thrown like a nuke --- */
function violetNova(dmg,src,face){const an=face||P.face||0,tx=P.x+Math.cos(an)*320,ty=P.y+Math.sin(an)*240,c={dmg:dmg*2,src,an,tx,ty};
 if(startKitCine('lnova',3.6,c)){try{if(typeof duelOn==='function'&&duelOn())mpSendTo(MP.duel.opp,{t:'dcine',k:'kit',kind:'lnova',dur:3.6,id:'limitless',i:2,n:typeof mpName==='function'?mpName():''})}catch(e){}}else novaBoom(c)}
function novaBoom(c){const x=c.tx,y=c.ty,R0=520;addFx({k:'ldome',x,y,r:R0,dur:1.4});addFx({k:'lcrater',x,y:y+10,r:R0*.85,dur:7});addFx({k:'lring',x,y,r:R0*1.3,col:'#d8a8ff',dur:1});addFx({k:'shock',x,y,r:R0*1.6,dur:1});addFx({k:'iflare',x,y,r:R0*1.1,dur:.6});
 for(const m of targets()){if(m.dead)continue;if(D(m.x,m.y,x,y)<R0+(m.r||20))dealDmg(m,c.dmg,Math.atan2(m.y-y,m.x-x),1400,{stun:1.5},c.src)}
 for(let k=0;k<120;k++){const b=R(0,6.28),s=R(300,1100);part(x,y,Math.cos(b)*s,Math.sin(b)*s*.7,R(.6,1.4),pick(['#d8a8ff','#ffffff','#9a5aff','#ff9adf']),R(3,10))}shake=34;flash=1;hitStop=.12;LGLOW=.9;SND3.boom();SND4.roar();noise(1.4,.12,'lowpass',400,60)}
function drawLnova(){const c=cine,t=c.t,cx=W/2,cy=H/2;g.fillStyle=`rgba(6,0,12,${Math.min(.9,t*3)})`;g.fillRect(0,0,W,H);
 const Z=t<2.1?1.6:1.6-Math.min(.75,(t-2.1)*1.5);const fx0=P.x+Math.cos(c.an)*Math.min(1,Math.max(0,(t-1.4)/.7))*160,fy0=P.y-60+Math.sin(c.an)*Math.min(1,Math.max(0,(t-1.4)/.7))*120;
 g.save();g.translate(cx,cy);g.scale(Z,Z);g.translate(-fx0,-fy0);
 try{const of=P.face;P.face=c.an;drawP();P.face=of}catch(e){}
 for(const m of targets()){if(m.dead||m.pvp||D(m.x,m.y,c.tx,c.ty)>700)continue;try{drawMob(m)}catch(e){}}
 const grow=Math.min(1,t/1.3),hx=P.x,hy=P.y-70;let ox=hx,oy=hy-grow*30,or=8+grow*46;
 if(t>1.4&&t<2.1){const q=(t-1.4)/.7;ox=hx+(c.tx-hx)*q*q;oy=(hy-30)+(c.ty-20-(hy-30))*q*q-Math.sin(q*Math.PI)*80;or=54-q*10}
 if(t<2.1){g.save();g.globalCompositeOperation='lighter';for(let k=0;k<4;k++){g.strokeStyle=`rgba(200,140,255,${.25-k*.05})`;g.lineWidth=2;g.beginPath();g.ellipse(ox,oy,or*(1.6+k*.4+.1*Math.sin(T*8+k)),or*(1.2+k*.3),T*(k%2?1:-1),0,6.28);g.stroke()}g.restore();orbFx(ox,oy,or,'rgba(215,150,255,.98)','rgba(120,40,220,.6)',T)}
 if(t>=2.1&&t<2.4){C(c.tx,c.ty-10,6,'#fff')}
 if(t>=2.4){const q=Math.min(1,(t-2.4)/1),R0=520*q,x=c.tx,y=c.ty;g.save();g.globalCompositeOperation='lighter';
  const gr=g.createRadialGradient(x,y,R0*.05,x,y,R0);gr.addColorStop(0,'rgba(255,255,255,.95)');gr.addColorStop(.4,'rgba(220,150,255,.8)');gr.addColorStop(1,'rgba(110,30,210,0)');g.fillStyle=gr;g.beginPath();g.ellipse(x,y,R0,R0*.6,0,0,6.28);g.fill();
  const sh=q*q,cw=60+120*q,cap=140*q+40;g.fillStyle=`rgba(200,130,255,${.7*(1-q*.3)})`;g.fillRect(x-cw*.25,y-sh*380,cw*.5,sh*380);
  const cg=g.createRadialGradient(x,y-sh*380,5,x,y-sh*380,cap);cg.addColorStop(0,'rgba(255,240,255,.95)');cg.addColorStop(.5,'rgba(200,120,255,.8)');cg.addColorStop(1,'rgba(110,30,210,0)');g.fillStyle=cg;g.beginPath();g.ellipse(x,y-sh*380,cap*1.3,cap*.7,0,0,6.28);g.fill();
  g.strokeStyle=`rgba(255,220,255,${1-q})`;g.lineWidth=6;g.beginPath();g.ellipse(x,y,R0*1.5,R0*.9,0,0,6.28);g.stroke();g.restore()}
 g.restore();
 if(t>2.1&&t<2.4){g.fillStyle='#000';g.fillRect(0,0,W,H);C(cx+(c.tx-fx0)*Z,cy+(c.ty-fy0)*Z,4,'#fff')}if(t>=2.4&&t<2.6){g.fillStyle=`rgba(255,255,255,${1-(t-2.4)*5})`;g.fillRect(0,0,W,H)}
 kcap('VIOLET NOVA','',.3,2,'#e0b8ff');if(t>3.35){g.fillStyle=`rgba(255,255,255,${(t-3.35)/.25})`;g.fillRect(0,0,W,H)}
 const bh=H*.1*Math.min(1,t*4,(c.dur-t)*4);g.fillStyle='#000';g.fillRect(0,0,W,bh);g.fillRect(0,H-bh,W,bh)}
{const _uk=upKitCine;upKitCine=function(dt){if(cine&&cine.kind==='lnova'){const c=cine;cam.zk=1;c.m.x=P.x;c.m.y=P.y;if(c.t>.05&&kOnce('n0'))tone(120,1.4,'sine',.07,180);if(c.t>1.4&&kOnce('n1'))noise(.6,.06,'highpass',3000,800);if(c.t>2.4&&kOnce('n2')){SND3.boom();SND4.roar();shake=20;noise(1.2,.12,'lowpass',300,60)}
  if(c.t+dt>=c.dur&&kOnce('nend')){const cc=c;setTimeout(()=>{if(!cc.spect&&cc.tx!==undefined)novaBoom(cc)},20)}}_uk(dt)}}
{const _dk=drawKitCine;drawKitCine=function(){if(cine&&cine.kind==='lnova'){if(cine.tx===undefined){cine.an=0;cine.tx=P.x+200;cine.ty=P.y}return drawLnova()}_dk()}}
/* Violet Nova input: the second C press happens while Violet Collapse's cutscene is playing, so listen for it directly */
function novaTry(){if(!(limOn()&&cine&&cine.kind==='lvio'&&LV_LAST&&!LV_LAST.used&&performance.now()-LV_LAST.t<750))return false;useSkill(2);return true}
addEventListener('keydown',e=>{if(e.repeat)return;if(e.key&&e.key.toLowerCase()==='c'&&novaTry()){e.stopImmediatePropagation();e.preventDefault()}},true);
addEventListener('pointerdown',e=>{if(typeof touch!=='undefined'&&touch&&novaTry()){e.stopImmediatePropagation()}},true);
