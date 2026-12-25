/* Dragon Sea — v117: ✨ Heavenfall Fist, a Godly fighting style taught by Master Solen after the Trial of Heaven */
ITEMS.heavenfist={type:'style',name:'Heavenfall Fist',rar:'godly',col:'#ffd84b',b:26,cd:.24,el:'light',moves:4,
 desc:'Taught by Master Solen to those who pass the Trial of Heaven. ✨ Godly — the strongest fighting style.',
 m1:{k:'melee',rg:72,w:1.1,d:1.1,kb:190,combo:1,col:'#fff3a0'},
 sk:[{n:'Meteor Palm',cd:6,m:0,desc:'Blast a giant glowing palm forward that smashes through enemies.',a:[{k:'hfpalm',d:4}]},
     {n:'Hundred Heaven Strikes',cd:9,m:15,desc:'A flurry of punches in front of you, ending with a launching blow.',a:[{k:'hfrush',d:5.5}]},
     {n:'Sky Dragon Uppercut',cd:13,m:30,desc:'Rise in a pillar of gold light, launching everything around you.',a:[{k:'hfup',d:6.5}]},
     {n:'Heavenfall',cd:32,m:50,desc:'Leap into the sky and crash down on your aim, leaving a huge gold crater.',a:[{k:'hffall',d:15,r:400}]}]};
ITEMS.heavenfist.m1d='✨ Heaven Combo: fast gold punches; every 4th hit sends out a shockwave.';
const HFC='#ffd84b',HF2='#fff3a0';
FX2.hffist=(o,p,a)=>{g.save();g.globalCompositeOperation='lighter';g.translate(o.x,o.y);g.rotate(o.a);const s=o.s||1;g.fillStyle=`rgba(255,216,75,${a})`;g.beginPath();g.ellipse(10*s*(1+p),0,14*s,11*s,0,0,6.28);g.fill();g.strokeStyle=`rgba(255,250,210,${a})`;g.lineWidth=3;g.beginPath();g.arc(0,0,(20+p*30)*s,-.7,.7);g.stroke();g.restore()};
VIS3.hfpalm=(p,a)=>{g.save();g.globalCompositeOperation='lighter';g.translate(p.x,p.y);g.rotate(a);const gr=g.createRadialGradient(0,0,4,0,0,60);gr.addColorStop(0,'rgba(255,255,230,.95)');gr.addColorStop(.45,'rgba(255,210,70,.75)');gr.addColorStop(1,'rgba(255,150,30,0)');g.fillStyle=gr;g.beginPath();g.arc(0,0,60,0,6.28);g.fill();
 g.fillStyle='rgba(255,240,170,.9)';g.beginPath();g.ellipse(6,0,22,26,0,0,6.28);g.fill();for(let i=-2;i<=1;i++){g.beginPath();g.ellipse(28,i*11+5,13,5,0,0,6.28);g.fill()}g.beginPath();g.ellipse(4,-30,6,12,-.6,0,6.28);g.fill();g.restore()};
function hfSpark(x,y,n,sp){for(let i=0;i<n;i++){const b=R(0,6.28),s=R(sp*.3,sp);part(x,y,Math.cos(b)*s,Math.sin(b)*s*.7,R(.3,.7),pick([HFC,HF2,'#ffffff','#ffb020']),R(3,8))}}
/* M1: gold punches, shockwave on every 4th */
{const _r=runAct2;runAct2=function(a,id,dmgBase,src,face){const r=_r.apply(this,arguments);try{if(id==='heavenfist'&&a&&a.k==='melee'){P.hfc=((P.hfc||0)+1)%4;addFx({k:'hffist',x:P.x+Math.cos(face)*34,y:P.y-8+Math.sin(face)*26,a:face,s:1,dur:.2});
  if(P.hfc===0){arcHit(P.x,P.y,face,150,1.2,dmgBase*1.5,460,{stun:.3},src);addFx({k:'sbring',x:P.x+Math.cos(face)*60,y:P.y+Math.sin(face)*44,r:130,c:HFC,c2:HF2,dur:.4});hfSpark(P.x+Math.cos(face)*70,P.y+Math.sin(face)*52,14,340);shake=Math.max(shake,6)}}}catch(e){}return r}}
{const _r=runAct2;runAct2=function(a,id,dmgBase,src,face){if(!a||!/^hf(palm|rush|up|fall)$/.test(a.k))return _r.apply(this,arguments);const dmg=(a.d||0)*dmgBase,fx=Math.cos(face),fy=Math.sin(face);
 if(a.k==='hfpalm'){proj.push({x:P.x+fx*30,y:P.y-8+fy*22,vx:fx*720,vy:fy*720,a:face,r:44,dmg,kb:520,hit:new Set(),life:.6,l0:.6,eff:{stun:.4},vis:'hfpalm',col:HFC,own:1,src,el:'light'});ring(P.x+fx*40,P.y+fy*30,80,HFC,.3);hfSpark(P.x+fx*40,P.y+fy*30,14,300);shake=Math.max(shake,8);doCallout(L('METEOR PALM','流星掌'),HFC);return true}
 if(a.k==='hfrush'){doCallout(L('HUNDRED HEAVEN STRIKES','百烈天拳'),HFC);P.di=Math.max(P.di||0,.9);
  for(let i=0;i<12;i++)after(i*.07,()=>{if(P.dead)return;const f=P.face,b=f+R(-.4,.4),d=R(30,90);{const nx=P.x+Math.cos(f)*7,ny=P.y+Math.sin(f)*5;if(walk(nx,ny,1)){P.x=nx;P.y=ny}}arcHit(P.x,P.y,f,175,.9,dmg/14,40,{stun:.2},src);addFx({k:'hffist',x:P.x+Math.cos(b)*d,y:P.y-8+Math.sin(b)*d*.72,a:b,s:.8,dur:.18});if(i%3===0)hfSpark(P.x+Math.cos(f)*80,P.y+Math.sin(f)*60,5,200)});
  after(.9,()=>{if(P.dead)return;const f=P.face;arcHit(P.x,P.y,f,190,1,dmg*.25,750,{stun:.6},src);addFx({k:'hffist',x:P.x+Math.cos(f)*50,y:P.y-8+Math.sin(f)*36,a:f,s:2,dur:.35});ring(P.x+Math.cos(f)*70,P.y+Math.sin(f)*52,120,HFC,.4);shake=Math.max(shake,10)});return true}
 if(a.k==='hfup'){doCallout(L('SKY DRAGON UPPERCUT','天龍昇拳'),HFC);P.di=Math.max(P.di||0,.6);P.leap={sx:P.x,sy:P.y,tx:P.x,ty:P.y,t:0,dur:.5,a:{r:150,kb:300,eff:{stun:.3}},dmg:dmg*.2,col:HFC,src,el:'light'};circHit(P.x,P.y,170,dmg,520,{stun:.8},src);
  if(FX2.sunpil)addFx({k:'sunpil',x:P.x,y:P.y,w:90,dur:.7});addFx({k:'sbring',x:P.x,y:P.y,r:190,c:HFC,c2:HF2,dur:.5});hfSpark(P.x,P.y,26,420);shake=Math.max(shake,12);return true}
 if(a.k==='hffall'){const c=aimPt(420),x=c.x,y=c.y,r=a.r||400;doCallout(L('HEAVENFALL','天降'),HFC);P.di=Math.max(P.di||0,1.1);P.leap={sx:P.x,sy:P.y,tx:x,ty:y,t:0,dur:.9,a:{r:120,kb:300,eff:{}},dmg:dmg*.1,col:HFC,src,el:'light'};
  addFx({k:'sbring',x,y,r:r*.6,c:'#ff8a3a',c2:HFC,dur:.9});
  after(.9,()=>{circHit(x,y,r,dmg,800,{stun:1},src);if(FX2.sdcrater)addFx({k:'sdcrater',x,y,r:r*.7,dur:3});addFx({k:'shock',x,y,r,dur:.6});addFx({k:'sbring',x,y,r,c:HFC,c2:HF2,dur:.7});for(let k=0;k<4;k++)after(k*.08,()=>ring(x,y,r*(.4+k*.2),k%2?HF2:HFC,.4));hfSpark(x,y,50,620);shake=24;flash=.5;if(typeof HSTOP!=='undefined')HSTOP=Math.max(HSTOP,.07);try{SND3.boom()}catch(e){}});return true}}}
/* gold aura on your fists */
{const _dw=drawWorld;drawWorld=function(){_dw.apply(this,arguments);try{if(curItem()!=='heavenfist'||P.dead||P.sail)return;g.save();g.globalCompositeOperation='lighter';for(const s of[-1,1]){const x=P.x+Math.cos(P.face+s*.9)*14,y=P.y-(P.z||0)-6+Math.sin(P.face+s*.9)*9;const gr=g.createRadialGradient(x,y,1,x,y,12);gr.addColorStop(0,'rgba(255,245,200,.9)');gr.addColorStop(1,'rgba(255,200,60,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,12+Math.sin(T*8+s)*2,0,6.28);g.fill()}g.restore()}catch(e){}}}

/* ================= Master Solen and the Trial of Heaven ================= */
NPC.solen={n:'Master Solen',col:'#c8a030',line:'Two great styles, mastered fully. Show me that, then survive my Trial of Heaven — and the Heavenfall Fist is yours.'};
addNpc('solen',RING,-470,110);
const HFREQ=[['thunder','Thunder Step','雷步'],['titanfist','Titan Fists','巨人之拳']];
const hfOk=()=>HFREQ.every(([id])=>(save.mast[id]||0)>=100);
let HVT=null;
function showSolen(){const got=save.own.includes('heavenfist');
 open(`<h2>🥋 ${esc(L(NPC.solen.n,'天僧索倫'))}</h2><p>${esc(L(NPC.solen.line,'把兩種強大的流派練到極致給我看，然後撐過我的天之試煉 —— 天降拳就是你的。'))}</p>
 <div class="row" style="border-color:#ffd84b"><div><b style="color:#ffd84b">✨ ${L('Heavenfall Fist','天降拳')} · ${L('Godly fighting style','神級格鬥流派')}</b><small>${L('Meteor Palm · Hundred Heaven Strikes · Sky Dragon Uppercut · Heavenfall','流星掌 · 百烈天拳 · 天龍昇拳 · 天降')}</small>
 <small>${HFREQ.map(([id,en,zh])=>{const m=Math.min(100,save.mast[id]||0);return(m>=100?'✅ ':'❌ ')+L(en,zh)+' '+m+'/100'}).join(' · ')}</small></div>
 ${got?`<b class="gold">${L('Learned ✓','已學會 ✓')}</b>`:hfOk()?`<button class="btn" data-c="hvGo">${L('Begin the Trial','開始試煉')}</button>`:''}</div>
 <div class="acts"><button class="btn alt" data-c="close">${L('Close','關閉')}</button></div>`,'solen')}
{const _on=openNpc;openNpc=function(n){if(n&&n.id==='solen'){curNpc=n;return showSolen()}return _on.apply(this,arguments)}}
CMD.hvGo=()=>{if(HVT||!hfOk()||MP.duel||P.dead)return;CMD.close();tpTo(RCX,RCY+200);const lv=Math.max(save.lv,80);const m=mk('seraphon',RCX,RCY-120,RING.id,0);const hp=Math.round(ehp(lv)*34);
 Object.assign(m,{t:'hv_solen',hv:1,boss:1,temp:1,lv,hp,max:hp,hx:RCX,hy:RCY,ar:RING_R+60,r:40,ai:{t:2.5,k:0},n:L('Master Solen','天僧索倫')});m.e=Object.assign({},m.e,{n:m.n,title:L('Trial of Heaven','天之試煉'),drop:null,world:0,raid:0});
 mobs.push(m);HVT={m};startArena(m);banner(L('🥋 Trial of Heaven','🥋 天之試煉'),L('Defeat Master Solen','打敗天僧索倫'));doCallout(L('TRIAL OF HEAVEN','天之試煉'),HFC)};
{const _u=update;update=function(dt){_u(dt);try{if(!HVT)return;const m=HVT.m;if(P.dead||D(P.x,P.y,RCX,RCY)>1400){m.dead=1;HVT=null;if(arena)endArena();banner(L('The trial is over','試煉結束'),L('Master Solen: "Come back when you are ready."','天僧索倫：「準備好了再來。」'))}}catch(e){}}}
{const _k=kill;kill=function(m){const was=m&&m.dead;_k.apply(this,arguments);try{if(m&&m.hv&&!was&&m.dead){HVT=null;if(!save.own.includes('heavenfist')){save.own.push('heavenfist');save.titles=save.titles||{};save.titles["Heaven's Fist"]=1;store();
  setTimeout(()=>{banner(L('✨ HEAVENFALL FIST LEARNED','✨ 學會天降拳'),L("Godly fighting style · title: Heaven's Fist · equip it in your Bag","神級格鬥流派 · 稱號：天之拳 · 在背包裡裝備"));doCallout(L('HEAVENFALL FIST','天降拳'),HFC);for(let i=0;i<4;i++)after(i*.2,()=>ring(P.x,P.y,90+i*50,i%2?HF2:HFC,.5));try{SFX.quest()}catch(e){}},1500)}}}catch(e){}}}
/* his fighting */
{const _um=upMob;upMob=function(m,dt){if(!m.hv)return _um.apply(this,arguments);if(m.dead)return;if(m.stun>0){m.stun-=dt;return}const ai=m.ai,a0=Math.atan2(P.y-m.y,P.x-m.x),d0=D(P.x,P.y,m.x,m.y),f=m.hp/m.max,ph=f<.33?3:f<.66?2:1,dm=edmg(m.lv)*(1.4+.3*ph);m.face=a0;m.flash=Math.max(0,(m.flash||0)-dt);
 if(ph!==m.ph2){if(m.ph2){banner(L('Master Solen','天僧索倫'),ph===3?L('"Now, the real Heavenfall!"','「現在，真正的天降！」'):L('"Not bad. Faster!"','「不錯。再快一點！」'));ring(m.x,m.y,220,HFC,.5);shake=Math.max(shake,12)}m.ph2=ph}
 if(d0>150){const sp=90+35*ph,nx=m.x+Math.cos(a0)*sp*dt,ny=m.y+Math.sin(a0)*sp*dt;if(D(nx,ny,RCX,RCY)<RING_R){m.x=nx;m.y=ny}}
 ai.t-=dt;if(ai.t>0)return;ai.t=Math.max(1,2.2-.35*ph);const k=ai.k++%4;
 if(k===0){for(let j=-(ph-1);j<=ph-1;j++)cs2Line(m.x,m.y,a0+j*.3,8,62,36,.55,.05,dm,HFC)}
 else if(k===1){const x=P.x,y=P.y;hz({k:'cone',x:m.x,y:m.y,r:200,a:a0,w:.6,warn:.7,dmg:dm*.6,col:HFC});after(.75,()=>{if(m.dead)return;const b=Math.atan2(y-m.y,x-m.x);m.x+=Math.cos(b)*Math.min(160,D(x,y,m.x,m.y)-60);m.y+=Math.sin(b)*Math.min(120,D(x,y,m.x,m.y)-40);hz({k:'cone',x:m.x,y:m.y,r:220,a:b,w:.7,warn:.35,dmg:dm*1.1,col:'#ffb020'})})}
 else if(k===2){for(let i=0;i<1+ph;i++){const x=P.x+R(-90,90),y=P.y+R(-60,60);cs2W(x,y,90,.9+i*.3,dm*1.2,HF2)}}
 else{const x=P.x,y=P.y;cs2W(x,y,190,1.4,dm*1.9,'#ff8a3a');m.jump=1.4;after(1.4,()=>{if(m.dead)return;m.x=x;m.y=y-10;m.jump=0;shake=Math.max(shake,14);if(ph>1)cs2Ring(x,y,220,14,40,.5,dm,HFC)})}}}
{const _dm=drawMob;drawMob=function(m){if(!m.hv)return _dm.apply(this,arguments);if(m.dead||!vis(m.x,m.y,240))return;const x=m.x,y=m.y-(m.jump>0?Math.sin(Math.min(1,(1.4-m.jump)/1.4)*Math.PI)*160:0);shd(m.x,m.y+26,34,11);g.save();if(m.flash>0)g.globalAlpha=.75;
 const gr=g.createRadialGradient(x,y-40,6,x,y-40,90);gr.addColorStop(0,'rgba(255,216,75,.45)');gr.addColorStop(1,'rgba(255,216,75,0)');g.fillStyle=gr;g.fillRect(x-100,y-140,200,200);
 g.fillStyle='#e8a030';g.beginPath();g.moveTo(x-26,y+20);g.lineTo(x-18,y-40);g.lineTo(x+18,y-40);g.lineTo(x+26,y+20);g.closePath();g.fill();g.fillStyle='#b04a20';g.fillRect(x-20,y-12,40,7);
 g.fillStyle='#f0c8a0';g.beginPath();g.arc(x,y-56,15,0,6.28);g.fill();g.strokeStyle='#ffd84b';g.lineWidth=3;g.beginPath();g.arc(x,y-56,22+Math.sin(T*3)*2,0,6.28);g.stroke();
 g.fillStyle='#2a1a0a';g.fillRect(x-7,y-59,4,2);g.fillRect(x+3,y-59,4,2);for(const s of[-1,1]){const fx=x+Math.cos(m.face+s*.8)*26,fy=y-24+Math.sin(m.face+s*.8)*14;g.fillStyle='#ffe9a0';g.beginPath();g.arc(fx,fy,8,0,6.28);g.fill()}
 g.restore();label(x,y-90,'🥋 '+m.n+' · Lv '+m.lv,'#ffd84b',13)}}
/* Chinese */
if(typeof ZH==='function'&&ZH()){const h=ITEMS.heavenfist;h.name='天降拳';h.desc='天僧索倫傳授給通過天之試煉的人。✨ 神級 —— 最強的格鬥流派。';h.m1d='✨ 天之連擊：快速的金色拳擊，每第 4 下會放出衝擊波。';
 [['流星掌','向前打出巨大的發光掌印，擊碎路上的敵人。'],['百烈天拳','在前方連續出拳，最後一拳把敵人打飛。'],['天龍昇拳','在金色光柱中升起，把周圍的一切打上天。'],['天降','跳上天空，砸向你瞄準的地方，留下巨大的金色坑。']].forEach(([n,d],i)=>{h.sk[i].n=n;h.sk[i].desc=d});NPC.solen.n='天僧索倫';
 Object.assign(ZHD,{'METEOR PALM':'流星掌','HUNDRED HEAVEN STRIKES':'百烈天拳','SKY DRAGON UPPERCUT':'天龍昇拳','HEAVENFALL':'天降','HEAVENFALL FIST':'天降拳','Heavenfall Fist':'天降拳','Master Solen':'天僧索倫',"Heaven's Fist":'天之拳'})}
/* admin */
CMD.admHf=()=>{if(!save.own.includes('heavenfist'))save.own.push('heavenfist');save.eq.style='heavenfist';save.mast.heavenfist=Math.max(save.mast.heavenfist||0,60);try{setSlot(SLOTS.indexOf('style'))}catch(e){}store();notify('🥋',L('Heavenfall Fist equipped','已裝備天降拳'),HFC)};
{const _sa=showAdmin;showAdmin=function(){_sa.apply(this,arguments);setTimeout(()=>{try{if(ADM.tester||menu!=='admin')return;const r=document.getElementById('admGodR');if(r&&!pn.querySelector('[data-c="admHf"]'))r.querySelector('.bs').insertAdjacentHTML('beforeend','<button class="btn" data-c="admHf">🥋 Give Heavenfall Fist</button>')}catch(e){}},20)}}
