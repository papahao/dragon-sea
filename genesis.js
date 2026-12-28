/* Dragon Sea — v120: 🌌 Genesis Fruit (Godly) — a reward from The Collector for owning every sword, gun and fighting style */
ITEMS.genesis={type:'fruit',name:'Genesis Fruit',rar:'godly',col:'#ffffff',el:'light',b:36,cd:.3,moves:4,
 desc:'⚜️ GODLY · The fruit of creation. It commands stars, gravity and every element at once. Only The Collector can give it, to someone who owns every sword, gun and fighting style. +20% damage to everything.',
 m1:{k:'gorb',d:1.2},m1d:'Prism Orbs: each orb is a different element in turn: 🔥 fire burns, ❄️ ice slows, ⚡ lightning jumps to another enemy, 🌪️ wind knocks back.',
 sk:[{n:'Prism Lance',cd:6,m:0,desc:'Fire a giant beam of rainbow light that pierces everything in a line.',a:[{k:'gnlance',d:4.6}]},
  {n:'Elemental Storm',cd:9,m:10,desc:'Fire, ice, lightning and wind orbs circle you, then fly into the nearest enemies.',a:[{k:'gnstorm',d:6.5}]},
  {n:'Gravity Collapse',cd:13,m:25,desc:'Open a black hole that pulls enemies together, then explodes.',a:[{k:'gngrav',r:270,d:8.5}]},
  {n:'Genesis Nova',cd:40,m:40,desc:'ULTIMATE · A new star is born above the battlefield, then explodes in a giant blast of light.',a:[{k:'gnnova',r:640,d:22}]}]};
if(typeof FP!=='undefined')FP.genesis=[['Creation','+20% damage to everything'],['Four Elements','Your M1 cycles fire, ice, lightning and wind']];
if(typeof FLY!=='undefined')FLY.genesis={n:'Starborne',m:20,dur:40,cd:7,spd:2.1,desc:'Fly on a trail of stars for 40 seconds.'};
if(typeof ELC!=='undefined')ELC.genesis='#ffffff';
const GNE=[{k:'fire',c:'#ff6a2a',c2:'#ffd08a',eff:{burn:3}},{k:'ice',c:'#8fe0ff',c2:'#e8fbff',eff:{slow:2.5,chill:2}},{k:'bolt',c:'#ffe14a',c2:'#fffbd0',eff:{stun:.25}},{k:'wind',c:'#9ff0c0',c2:'#eafff2',eff:{push:1}}];
const GNOR=[];
VIS3.gorb=(p,a)=>{const E=GNE[p.gne||0];g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(p.x,p.y,1,p.x,p.y,24);gr.addColorStop(0,'rgba(255,255,255,.95)');gr.addColorStop(.35,E.c);gr.addColorStop(1,hexA(E.c,0));g.fillStyle=gr;g.beginPath();g.arc(p.x,p.y,24,0,6.28);g.fill();
 if(E.k==='wind'){g.strokeStyle=hexA(E.c2,.8);g.lineWidth=2;for(let i=0;i<3;i++){g.beginPath();g.arc(p.x,p.y,10+i*5,T*12+i*2,T*12+i*2+2.4);g.stroke()}}
 if(E.k==='bolt'){g.strokeStyle='#fffbd0';g.lineWidth=2;g.beginPath();let x=p.x-14,y=p.y;g.moveTo(x,y);for(let i=0;i<4;i++){x+=7;y+=R(-8,8);g.lineTo(x,y)}g.stroke()}g.restore()};
FX2.gnswirl=(o,p,a)=>{g.save();g.globalCompositeOperation='lighter';g.strokeStyle=`rgba(180,255,210,${a*.7})`;g.lineWidth=3;for(let i=0;i<3;i++){g.beginPath();g.arc(o.x,o.y,(20+i*14)*(1+p),T*10+i*2,T*10+i*2+3.2);g.stroke()}g.restore()};
FX2.gnbolt=(o,p,a)=>{g.save();g.globalCompositeOperation='lighter';g.strokeStyle=`rgba(255,240,120,${a})`;g.lineWidth=3;g.beginPath();let x=o.x,y=o.y;g.moveTo(x,y);const n=7;for(let i=1;i<=n;i++){const u=i/n;g.lineTo(o.x+(o.x2-o.x)*u+(i<n?R(-12,12):0),o.y+(o.y2-o.y)*u+(i<n?R(-12,12):0))}g.stroke();g.restore()};
FX2.gnbeam=(o,p,a)=>{g.save();g.globalCompositeOperation='lighter';const w=o.w*(p<.15?p/.15:1)*a;const cols=['#ff5a5a','#ffb03a','#ffe14a','#7dff8a','#5ad8ff','#a87aff'];g.lineCap='round';
 cols.forEach((c,i)=>{g.strokeStyle=hexA(c,.55*a);g.lineWidth=w*(1-i*.12);g.beginPath();g.moveTo(o.x,o.y+(i-2.5)*w*.08);g.lineTo(o.x2,o.y2+(i-2.5)*w*.08);g.stroke()});g.strokeStyle=`rgba(255,255,255,${a})`;g.lineWidth=w*.3;g.beginPath();g.moveTo(o.x,o.y);g.lineTo(o.x2,o.y2);g.stroke();g.restore()};
FX2.gnhole=(o,p,a)=>{const r=o.r*(p<.15?p/.15:p>.8?1+(p-.8)*2:1);g.save();for(let i=0;i<14;i++){const b=i/14*6.283+T*4,rr=r*(.5+.5*((T*2+i*.37)%1));g.strokeStyle=`rgba(180,140,255,${.5*a})`;g.lineWidth=2;g.beginPath();g.arc(o.x,o.y,rr,b,b+.7);g.stroke()}
 const gr=g.createRadialGradient(o.x,o.y,2,o.x,o.y,r*.5);gr.addColorStop(0,'rgba(0,0,0,.95)');gr.addColorStop(.7,'rgba(20,0,40,.8)');gr.addColorStop(1,'rgba(160,110,255,0)');g.fillStyle=gr;g.beginPath();g.arc(o.x,o.y,r*.5,0,6.28);g.fill();g.strokeStyle=`rgba(255,220,255,${a})`;g.lineWidth=3;g.beginPath();g.ellipse(o.x,o.y,r*.34,r*.12,T,0,6.28);g.stroke();g.restore()};
FX2.gnstar=(o,p,a)=>{const k=Math.min(1,p/.6),r=20+k*120,x=o.x,y=o.y-260;g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(x,y,2,x,y,r*2.2);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.25,'rgba(255,240,200,.9)');gr.addColorStop(.6,'rgba(160,180,255,.4)');gr.addColorStop(1,'rgba(120,80,255,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r*2.2,0,6.28);g.fill();
 for(let i=0;i<16;i++){const b=i/16*6.283+T*.8;g.strokeStyle=`rgba(255,255,255,${.5*a})`;g.lineWidth=2;g.beginPath();g.moveTo(x+Math.cos(b)*r,y+Math.sin(b)*r);g.lineTo(x+Math.cos(b)*r*(2+Math.sin(T*6+i)*.4),y+Math.sin(b)*r*(2+Math.sin(T*6+i)*.4));g.stroke()}g.restore()};
function gnSpark(x,y,n,sp,cols){for(let i=0;i<n;i++){const b=R(0,6.28),s=R(sp*.3,sp);part(x,y,Math.cos(b)*s,Math.sin(b)*s*.7,R(.3,.8),pick(cols||['#ff6a6a','#ffd23a','#7dff8a','#5ad8ff','#c08aff','#ffffff']),R(3,8))}}
const GSKY={t:0};
function gnOrb(x,y,a,spd,dmg,src,k,o){const p=Object.assign({x,y,vx:Math.cos(a)*spd,vy:Math.sin(a)*spd,a,r:16,dmg,kb:k===3?620:160,hit:new Set(),life:.7,l0:.7,eff:GNE[k].eff,vis:'gorb',col:GNE[k].c,own:1,src,el:'light',gne:k},o||{});proj.push(p);GNOR.push(p);return p}
{const _r=runAct2;runAct2=function(a,id,dmgBase,src,face){if(!a||!/^(gorb|gnlance|gnstorm|gngrav|gnnova)$/.test(a.k))return _r.apply(this,arguments);const dmg=(a.d||0)*dmgBase,fx=Math.cos(face),fy=Math.sin(face);
 if(a.k==='gorb'){const k=P.gnk=((P.gnk===undefined?-1:P.gnk)+1)%4;gnOrb(P.x+fx*20,P.y-8+fy*16,face,950,dmg,src,k);ring(P.x+fx*24,P.y+fy*18,26,GNE[k].c,.15);return true}
 if(a.k==='gnlance'){const x1=P.x+fx*680,y1=P.y+fy*680*.72;doCallout(L('PRISM LANCE','稜光長槍'),'#ffffff');addFx({k:'gnbeam',x:P.x+fx*20,y:P.y-10,x2:x1,y2:y1-10,w:46,dur:.55});
  for(let i=0;i<3;i++)after(i*.12,()=>sbHitLine(P.x,P.y,x1,y1,46,dmg/3,src,{burn:1}));for(let i=0;i<10;i++){const u=i/10;gnSpark(P.x+(x1-P.x)*u,P.y+(y1-P.y)*u,4,220)}shake=Math.max(shake,10);flash=Math.max(flash,.2);return true}
 if(a.k==='gnstorm'){doCallout(L('ELEMENTAL STORM','元素風暴'),'#9ff0c0');const orbs=[];for(let i=0;i<8;i++)orbs.push({k:i%4,b:i/8*6.283});P.gnSt={t:0,orbs};
  after(1.05,()=>{const tg=targets().filter(m=>!m.dead&&D(m.x,m.y,P.x,P.y)<520).sort((a,b)=>D(a.x,a.y,P.x,P.y)-D(b.x,b.y,P.x,P.y));P.gnSt=null;
   orbs.forEach((o,i)=>{const x=P.x+Math.cos(o.b+T*6)*70,y=P.y-8+Math.sin(o.b+T*6)*50,m=tg.length?tg[i%tg.length]:null,an=m?Math.atan2(m.y-y,m.x-x):face+(i-3.5)*.2;gnOrb(x,y,an,820,dmg/8,src,o.k,{r:20,life:.9,l0:.9,home:m})});shake=Math.max(shake,8)});return true}
 if(a.k==='gngrav'){const c=aimPt(380),x=c.x,y=c.y,r=a.r||270;doCallout(L('GRAVITY COLLAPSE','重力崩塌'),'#c08aff');addFx({k:'gnhole',x,y,r,dur:1.5});
  for(let i=0;i<12;i++)after(i*.1,()=>{for(const m of targets()){if(m.dead||m.pvp||m.boss&&m.max>1e8)continue;const d=D(m.x,m.y,x,y);if(d<r*1.6&&d>20){const s=Math.min(d-18,60);m.x+=(x-m.x)/d*s*(m.boss?.3:1);m.y+=(y-m.y)/d*s*(m.boss?.3:1)}}if(i%3===0)circHit(x,y,r,dmg*.04,0,{slow:1},src)});
  after(1.25,()=>{circHit(x,y,r,dmg*.84,700,{stun:.8},src);addFx({k:'shock',x,y,r,dur:.6});for(let k=0;k<4;k++)after(k*.06,()=>ring(x,y,r*(.4+k*.2),['#c08aff','#ffffff','#5ad8ff','#ff8aff'][k],.4));gnSpark(x,y,50,560);shake=Math.max(shake,18);flash=Math.max(flash,.35);try{SND3.boom()}catch(e){}});return true}
 if(a.k==='gnnova'){const x=P.x,y=P.y,r=a.r||640;doCallout(L('GENESIS NOVA','創世新星'),'#ffffff');GSKY.t=3;addFx({k:'gnstar',x,y,dur:1.7});P.di=Math.max(P.di||0,1.6);
  for(let i=0;i<10;i++)after(.2+i*.12,()=>{const b=R(0,6.28),d=R(80,r*.8),sx=x+Math.cos(b)*d,sy=y+Math.sin(b)*d*.7;addFx({k:'sunball',x:sx,y:sy,dur:.35});after(.35,()=>{circHit(sx,sy,90,dmg*.012,150,{},src);gnSpark(sx,sy,10,240)})});
  after(1.7,()=>{circHit(x,y,r,dmg*.88,950,{stun:1.2,burn:3},src);addFx({k:'sbring',x,y,r,c:'#ffffff',c2:'#c0d0ff',dur:.9});addFx({k:'shock',x,y,r,dur:.8});if(FX2.sunpil)addFx({k:'sunpil',x,y,w:260,dur:1});
   for(let k=0;k<6;k++)after(k*.07,()=>ring(x,y,r*(.2+k*.16),['#ff6a6a','#ffd23a','#7dff8a','#5ad8ff','#c08aff','#ffffff'][k],.5));gnSpark(x,y,90,820);shake=32;flash=.8;if(typeof HSTOP!=='undefined')HSTOP=Math.max(HSTOP,.12);try{SND3.boom();SND4.roar()}catch(e){}});return true}}}
/* orbs: hit effects, homing, trails */
{const _uf=upFx;upFx=function(dt){_uf.apply(this,arguments);try{
 for(let i=GNOR.length-1;i>=0;i--){const p=GNOR[i];if(proj.includes(p)){if(p.home&&!p.home.dead){const w=Math.atan2(p.home.y-p.y,p.home.x-p.x);let d=w-p.a;d=Math.atan2(Math.sin(d),Math.cos(d));p.a+=Math.max(-7*dt,Math.min(7*dt,d));const s=Math.hypot(p.vx,p.vy);p.vx=Math.cos(p.a)*s;p.vy=Math.sin(p.a)*s}
   p.lx=p.x;p.ly=p.y;if(Math.random()<.7)part(p.x,p.y,R(-30,30),R(-30,30),.3,GNE[p.gne].c,R(3,6));continue}
  GNOR.splice(i,1);if(!p.hit||!p.hit.size)continue;const x=p.lx||p.x,y=p.ly||p.y,E=GNE[p.gne];ring(x,y,40,E.c,.25);gnSpark(x,y,8,220,[E.c,E.c2,'#ffffff']);
  if(E.k==='bolt'){const o=targets().filter(m=>!m.dead&&!p.hit.has(m)&&D(m.x,m.y,x,y)<260).sort((a,b)=>D(a.x,a.y,x,y)-D(b.x,b.y,x,y))[0];if(o){addFx({k:'gnbolt',x,y,x2:o.x,y2:o.y-10,dur:.25});dealDmg(o,p.dmg*.6,0,60,{stun:.2},p.src)}}
  if(E.k==='wind')addFx({k:'gnswirl',x,y,dur:.5})}
 if(P.gnSt)P.gnSt.t+=dt}catch(e){}}}
{const _dw=drawWorld;drawWorld=function(){_dw.apply(this,arguments);try{if(!P.gnSt)return;g.save();g.globalCompositeOperation='lighter';for(const o of P.gnSt.orbs){const x=P.x+Math.cos(o.b+T*6)*70,y=P.y-8+Math.sin(o.b+T*6)*50;VIS3.gorb({x,y,gne:o.k},0)}g.restore()}catch(e){}}}
{const _dd=dealDmg;dealDmg=function(m,dmg,a,kb,eff,src){if(src&&src.id==='genesis'&&m&&!m.pvp)dmg*=1.2;return _dd.call(this,m,dmg,a,kb,eff,src)}}
{const _dw=drawWeather;drawWeather=function(dt){_dw.apply(this,arguments);try{if(typeof MP!=='undefined'&&MP.duel)GSKY.t=0;if(GSKY.t<=0)return;GSKY.t-=dt;const a=Math.min(1,(3-GSKY.t)*3,GSKY.t*2);g.save();g.setTransform(DPR,0,0,DPR,0,0);
 const gr=g.createLinearGradient(0,0,W,H);gr.addColorStop(0,`rgba(20,10,60,${.55*a})`);gr.addColorStop(.5,`rgba(70,30,120,${.45*a})`);gr.addColorStop(1,`rgba(10,30,80,${.55*a})`);g.fillStyle=gr;g.fillRect(0,0,W,H);
 g.fillStyle=`rgba(255,255,255,${.8*a})`;for(let i=0;i<70;i++){const sx=(i*137.5%1)*W||((i*977)%W),sy=(i*71)%H;g.fillRect((i*197)%W,sy,1.5+(i%3),1.5+(i%3))}
 g.globalCompositeOperation='lighter';g.translate(W/2,H/2);g.rotate(T*.2);for(let i=0;i<3;i++){g.rotate(2.09);const gg=g.createRadialGradient(W*.15,0,4,W*.15,0,W*.3);gg.addColorStop(0,`rgba(200,160,255,${.25*a})`);gg.addColorStop(1,'rgba(120,80,255,0)');g.fillStyle=gg;g.beginPath();g.ellipse(W*.15,0,W*.3,H*.08,0,0,6.28);g.fill()}g.restore()}catch(e){}}}

/* ================= 📚 The Collector ================= */
NPC.collector={n:'The Collector',col:'#6a3a8a',line:'Every blade, every gun, every fighting style on these seas. Bring me proof you own them all, and I will give you the rarest fruit in the world.'};
addNpc('collector',IS[14]||IS[0],-220,-160);
const COLT=['sword','gun','style'];
function colList(){const out={sword:[],gun:[],style:[]};for(const id in ITEMS){const it=ITEMS[id];if(!out[it.type]||it.adminOnly||it.noCol)continue;out[it.type].push(id)}return out}
const COLH={combat:['Starting style','初始流派'],cutlass:['Starting sword','初始劍'],flint:['Starting gun','初始槍'],spiritblade:['Clear the Endless Castle','通關無盡城'],wyrmfang:['Drops from Ignivar, the Cataclysm','災厄之龍 Ignivar 掉落'],sovdrake:['Forged by the Drake Forger (Ember Peak)','熔岩峰的屠龍鍛造師鍛造'],heavenfist:['Beat Master Solen\u2019s Trial of Heaven','通過天僧索倫的天之試煉'],
 ascended:['Ascension (master the four styles)','升華（精通四種流派）'],catfang:['Cataclysm reward','災厄之龍獎勵'],coralblade:['Hidden treasure on the seas','海上的隱藏寶藏'],starblade:['Hidden treasure on the seas','海上的隱藏寶藏'],palecannon:['Hidden treasure on the seas','海上的隱藏寶藏'],moonveil:['Kitsune legend reward','九尾狐傳說獎勵'],cursed:['A secret on Ghost Isle','幽靈島的秘密'],titanfist:['Boss reward','首領獎勵'],katana:['Drops from the final dragon boss','最終巨龍首領掉落'],rifle:['Treasure chest on '+(IS[6]?IS[6].name:'a far island'),(IS[6]?IS[6].name:'遠方島嶼')+'的寶箱']};
function colHint(id){if(COLH[id])return L(COLH[id][0],COLH[id][1]);try{const q=Q.find(q=>q.rew&&q.rew.item===id);if(q)return L('Quest: ','任務：')+(q.name||q.n||'')+(NPCBY&&NPCBY[q.g]?' · '+NPCBY[q.g].n:'')}catch(e){}
 try{for(const t in EN){if(typeof bossDrops==='function'&&bossDrops(t).some(d=>d[0]===id))return L('Drops from ','掉落自 ')+(EN[t].n||t)}}catch(e){}
 try{for(const k in SHOP)if(SHOP[k].includes(id))return L('Sold on ','販售於 ')+IS[k].name}catch(e){}return L('Found somewhere on the seas','在海上的某處')}
function colProg(){const l=colList(),o={};let all=1;for(const t of COLT){const have=l[t].filter(id=>save.own.includes(id)).length;o[t]=[have,l[t].length];if(have<l[t].length)all=0}o.all=all;return o}
function showCollector(tab){const l=colList(),pr=colProg(),got=save.gnGot,has=save.eq.fruit==='genesis'||(save.stored||[]).some(x=>x==='genesis'||x&&x.id==='genesis');tab=COLT.includes(tab)?tab:(tab||'sword');
 const nm={sword:L('Swords','劍'),gun:L('Guns','槍'),style:L('Styles','流派')};const cnt=t=>`${pr[t][0]}/${pr[t][1]}`;
 const rows=l[tab].slice().sort((a,b)=>(save.own.includes(b)-save.own.includes(a))||Object.keys(RAR).indexOf(ITEMS[a].rar)-Object.keys(RAR).indexOf(ITEMS[b].rar)).map(id=>{const it=ITEMS[id],own=save.own.includes(id);
  return`<div class="row" style="padding:5px 8px;${own?'':'opacity:.8'}"><div><b style="color:${RAR[it.rar].c}">${own?'✅':'🔒'} ${esc(it.name)}</b><small>${esc(RAR[it.rar].n)}${own?'':' · '+esc(colHint(id))}</small></div></div>`}).join('');
 open(`<h2>📚 ${esc(L(NPC.collector.n,'收藏家'))}</h2><p>${esc(L(NPC.collector.line,'這片海上所有的劍、所有的槍、所有的格鬥流派。證明你全部擁有，我就給你世界上最稀有的果實。'))}</p>
 <div class="row" style="border-color:#ffffff"><div><b style="color:#fff">🌌 ${L('Genesis Fruit','創世果實')} · ✨ ${L('Godly','神級')}</b><small>⚔️ ${nm.sword} ${cnt('sword')} · 🔫 ${nm.gun} ${cnt('gun')} · 🥋 ${nm.style} ${cnt('style')}</small></div>
 ${pr.all?(got&&has?`<b class="gold">${L('Yours ✓','已擁有 ✓')}</b>`:`<button class="btn" data-c="gnClaim">${got?L('Get it again','再次領取'):L('Claim','領取')}</button>`):''}</div>
 <div class="bs" style="margin:6px 0">${COLT.map(t=>`<button class="btn ${t===tab?'':'alt'}" data-c="colTab" data-v="${t}">${nm[t]} ${cnt(t)}</button>`).join('')}</div>
 <div style="max-height:44vh;overflow:auto">${rows}</div><div class="acts"><button class="btn alt" data-c="close">${L('Close','關閉')}</button></div>`,'collector')}
{const _on=openNpc;openNpc=function(n){if(n&&n.id==='collector'){curNpc=n;return showCollector()}return _on.apply(this,arguments)}}
CMD.colTab=v=>showCollector(v);
CMD.gnClaim=()=>{if(!colProg().all)return;const first=!save.gnGot;save.gnGot=1;save.titles=save.titles||{};save.titles['The Collector']=1;store();CMD.close();GSKY.t=3;
 banner(L('🌌 THE GENESIS FRUIT','🌌 創世果實'),L(first?'The Collector bows: "Every weapon of the seas. You have earned creation itself."':'"Take it again. You earned it."',first?'收藏家鞠躬：「海上的每一把武器。你配得上創造本身。」':'「再拿一次吧，這是你應得的。」'));doCallout(L('GENESIS FRUIT','創世果實'),'#ffffff');
 for(let i=0;i<6;i++)after(i*.2,()=>ring(P.x,P.y,80+i*50,['#ff6a6a','#ffd23a','#7dff8a','#5ad8ff','#c08aff','#ffffff'][i],.6));gnSpark(P.x,P.y,60,500);try{SFX.quest()}catch(e){}after(1.4,()=>dropFruit(P.x+50,P.y,0,'genesis'))};
/* Chinese */
if(typeof ZH==='function'&&ZH()){const s=ITEMS.genesis;s.name='創世果實';s.desc='⚜️ 神級 · 創造之果，同時操控星辰、重力和所有元素。只有收藏家會把它交給擁有所有劍、槍和格鬥流派的人。對所有敵人 +20% 傷害。';s.m1d='稜光球：每顆球輪流是不同元素：🔥 火會燒傷、❄️ 冰會減速、⚡ 雷會跳到另一個敵人、🌪️ 風會擊退。';
 [['稜光長槍','射出一道巨大的彩虹光束，貫穿一條線上的所有東西。'],['元素風暴','火、冰、雷、風之球繞著你轉，然後飛向最近的敵人。'],['重力崩塌','打開一個黑洞把敵人吸在一起，然後爆炸。'],['創世新星','終極 · 戰場上方誕生一顆新星，然後爆發出巨大的光之衝擊。']].forEach(([n,d],i)=>{s.sk[i].n=n;s.sk[i].desc=d});
 if(FP.genesis)FP.genesis=[['創造','對所有敵人 +20% 傷害'],['四元素','M1 輪流使用火、冰、雷、風']];if(FLY.genesis){FLY.genesis.n='星行';FLY.genesis.desc='乘著星光飛行 40 秒。'}NPC.collector.n='收藏家';
 Object.assign(ZHD,{'PRISM LANCE':'稜光長槍','ELEMENTAL STORM':'元素風暴','GRAVITY COLLAPSE':'重力崩塌','GENESIS NOVA':'創世新星','GENESIS FRUIT':'創世果實','Genesis Fruit':'創世果實','The Collector':'收藏家'})}
/* admin */
CMD.admGen=()=>{CMD.close();dropFruit(P.x+40,P.y,0,'genesis')};
{const _sa=showAdmin;showAdmin=function(){_sa.apply(this,arguments);setTimeout(()=>{try{if(ADM.tester||menu!=='admin')return;const r=document.getElementById('admGodR');if(r&&!pn.querySelector('[data-c="admGen"]'))r.querySelector('.bs').insertAdjacentHTML('beforeend','<button class="btn" data-c="admGen">🌌 Drop Genesis Fruit</button>')}catch(e){}},30)}}
/* ================= v122: flashier Genesis moves ================= */
const GRB=['#ff3b3b','#ff9a1f','#ffe233','#3ddc5a','#3aa8ff','#9a5cff'];
ITEMS.genesis.sk[1].a[0].d=9;
ITEMS.genesis.m1d='Prism Slash: a close slash plus a short-range orb, cycling 🔥 fire (burns), ❄️ ice (slows), ⚡ lightning (jumps to another enemy) and 🌪️ wind (knocks back).';
FX2.gnslash=(o,p,a)=>{g.save();g.globalCompositeOperation='lighter';const r=o.r*(.7+.3*p),s=o.a-1+p*.4;g.strokeStyle=hexA(o.c,a);g.lineWidth=14*a;g.lineCap='round';g.beginPath();g.arc(o.x,o.y,r,s,s+2);g.stroke();g.strokeStyle=hexA(o.c2,a);g.lineWidth=5*a;g.beginPath();g.arc(o.x,o.y,r,s+.2,s+1.8);g.stroke();g.restore()};
FX2.gnbeam2=(o,p,a)=>{const dx=o.x2-o.x,dy=o.y2-o.y,L2=Math.hypot(dx,dy)||1,nx=-dy/L2,ny=dx/L2,w=o.w*(p<.12?p/.12:1)*(p>.7?(1-p)/.3:1)*(1+.12*Math.sin(T*40));g.save();g.lineCap='round';
 const bw=w/6;GRB.forEach((c,i)=>{const off=(i-2.5)*bw+Math.sin(T*12+i)*2;g.strokeStyle=hexA(c,.9);g.lineWidth=bw+1;g.beginPath();g.moveTo(o.x+nx*off,o.y+ny*off);g.lineTo(o.x2+nx*off,o.y2+ny*off);g.stroke()});
 g.globalCompositeOperation='lighter';g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=w*.22;g.beginPath();g.moveTo(o.x,o.y);g.lineTo(o.x2,o.y2);g.stroke();
 const n=9;for(let i=0;i<n;i++){const u=((i/n)+T*.8)%1,cx=o.x+dx*u,cy=o.y+dy*u,ph=T*14+i;g.strokeStyle=hexA(GRB[i%6],.85);g.lineWidth=3;g.beginPath();g.ellipse(cx,cy,w*.75*Math.abs(Math.cos(ph))+3,w*.75,Math.atan2(dy,dx),0,6.28);g.stroke()}
 g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.arc(o.x2,o.y2,w*.7*(.8+.2*Math.sin(T*30)),0,6.28);g.fill();g.restore()};
FX2.gncharge=(o,p,a)=>{g.save();g.globalCompositeOperation='lighter';for(let i=0;i<10;i++){const b=i/10*6.283+T*3,d=(1-p)*80;g.fillStyle=hexA(GRB[i%6],.9);g.beginPath();g.arc(o.x+Math.cos(b)*d,o.y+Math.sin(b)*d,4,0,6.28);g.fill()}const gr=g.createRadialGradient(o.x,o.y,1,o.x,o.y,30*p+8);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.beginPath();g.arc(o.x,o.y,30*p+8,0,6.28);g.fill();g.restore()};
FX2.gnflame=(o,p,a)=>{g.save();g.globalCompositeOperation='lighter';for(let i=0;i<7;i++){const b=i*.9,x=o.x+Math.cos(b)*o.r*.5,y=o.y+Math.sin(b)*o.r*.3,h=18+10*Math.sin(T*12+i);const gr=g.createRadialGradient(x,y-h/2,1,x,y-h/2,h);gr.addColorStop(0,`rgba(255,230,140,${a})`);gr.addColorStop(1,'rgba(255,80,20,0)');g.fillStyle=gr;g.beginPath();g.ellipse(x,y-h/2,h*.5,h,0,0,6.28);g.fill()}g.restore()};
FX2.gntor=(o,p,a)=>{g.save();g.globalCompositeOperation='lighter';for(let i=0;i<9;i++){const u=i/9,y=o.y-u*120,r=14+u*46;g.strokeStyle=`rgba(190,255,215,${a*(.8-u*.4)})`;g.lineWidth=3;g.beginPath();g.ellipse(o.x+Math.sin(T*8+i)*6,y,r,r*.32,0,T*10+i,T*10+i+4.2);g.stroke()}g.restore()};
FX2.gnmet=(o,p,a)=>{const k=Math.min(1,p),x=o.x+o.dx*(1-k),y=o.y-420*(1-k);g.save();g.globalCompositeOperation='lighter';for(let i=0;i<8;i++){const u=i/8,tx=x+o.dx*.25*u,ty=y-90*u;g.fillStyle=`rgba(255,${150-i*12},40,${(1-u)*.8})`;g.beginPath();g.arc(tx,ty,(1-u)*16+3,0,6.28);g.fill()}g.fillStyle='#fff3c0';g.beginPath();g.arc(x,y,9,0,6.28);g.fill();g.restore();
 if(p<1){g.save();g.globalAlpha=.4;g.strokeStyle='#ff8a3a';g.lineWidth=2;g.beginPath();g.ellipse(o.x,o.y,30,12,0,0,6.28);g.stroke();g.restore()}};
FX2.gnlens=(o,p,a)=>{g.save();for(let i=0;i<4;i++){g.strokeStyle=hexA(['#7a5cff','#3aa8ff','#c08aff','#ffffff'][i],.45*a);g.lineWidth=3;g.beginPath();g.ellipse(o.x,o.y,o.r*(1.05+i*.18),o.r*(.4+i*.07),T*(i%2?-1.6:1.2),0,6.28);g.stroke()}g.restore()};
FX2.gnconv=(o,p,a)=>{g.save();g.globalCompositeOperation='lighter';g.lineWidth=3;for(let i=0;i<18;i++){const b=i/18*6.283,d0=420*(1-p)+40,d1=d0+90;g.strokeStyle=hexA(GRB[i%6],.85*a);g.beginPath();g.moveTo(o.x+Math.cos(b)*d1,o.y+Math.sin(b)*d1*.7);g.lineTo(o.x+Math.cos(b)*d0,o.y+Math.sin(b)*d0*.7);g.stroke()}g.restore()};
FX2.gnstar2=(o,p,a)=>{const k=Math.min(1,p/.7),r=24+k*150,x=o.x,y=o.y-280;g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(x,y,2,x,y,r*2.4);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.25,'rgba(255,245,215,.9)');gr.addColorStop(.6,'rgba(170,150,255,.45)');gr.addColorStop(1,'rgba(120,80,255,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r*2.4,0,6.28);g.fill();
 for(let i=0;i<6;i++){g.strokeStyle=hexA(GRB[i],.8);g.lineWidth=4;g.beginPath();g.ellipse(x,y,r*(1.15+i*.14),r*(.35+i*.05),T*(.6+i*.25)*(i%2?-1:1),0,6.28);g.stroke()}
 for(let i=0;i<24;i++){const b=i/24*6.283+T*1.2;g.strokeStyle=hexA(GRB[i%6],.55*a);g.lineWidth=2.5;g.beginPath();g.moveTo(x+Math.cos(b)*r*.9,y+Math.sin(b)*r*.9);g.lineTo(x+Math.cos(b)*r*(2.1+Math.sin(T*7+i)*.4),y+Math.sin(b)*r*(2.1+Math.sin(T*7+i)*.4));g.stroke()}g.restore()};
FX2.gnshoot=(o,p,a)=>{const k=Math.min(1,p/.8),x=o.x+o.dx*(1-k),y=o.y-500*(1-k);g.save();g.globalCompositeOperation='lighter';g.lineCap='round';GRB.forEach((c,i)=>{g.strokeStyle=hexA(c,.7*(1-k*.3));g.lineWidth=4;g.beginPath();g.moveTo(x+(i-2.5)*3,y);g.lineTo(x+o.dx*.35+(i-2.5)*3,y-170);g.stroke()});g.fillStyle='#fff';g.beginPath();g.arc(x,y,8,0,6.28);g.fill();g.restore()};
FX2.gnpil=(o,p,a)=>{g.save();g.globalCompositeOperation='lighter';const w=(o.w||50)*Math.sin(Math.min(1,p*1.4)*Math.PI),h=600*Math.min(1,p*2);const gr=g.createLinearGradient(o.x,o.y-h,o.x,o.y);gr.addColorStop(0,hexA(o.c,0));gr.addColorStop(1,hexA(o.c,.8*a));g.fillStyle=gr;g.fillRect(o.x-w/2,o.y-h,w,h);g.restore()};
const GNS=[];
function gnBoom(x,y,k,dmg,src){const E=GNE[k];ring(x,y,70,E.c,.3);ring(x,y,40,E.c2,.25);gnSpark(x,y,16,320,[E.c,E.c2,'#ffffff']);
 if(E.k==='fire'){circHit(x,y,110,dmg*.4,200,{burn:4},src);addFx({k:'gnflame',x,y,r:90,dur:2});for(let t=0;t<4;t++)after(.4+t*.4,()=>circHit(x,y,80,dmg*.06,0,{burn:2},src))}
 else if(E.k==='ice'){circHit(x,y,100,dmg*.4,120,{frz:1.2,slow:2},src);for(let i=0;i<10;i++){const b=R(0,6.28);part(x,y,Math.cos(b)*R(150,320),Math.sin(b)*R(100,250),.6,pick(['#e8fbff','#8fe0ff','#ffffff']),R(4,8))}}
 else if(E.k==='bolt'){circHit(x,y,90,dmg*.3,80,{stun:.4},src);let fx0=x,fy0=y;const hit=new Set();for(let j=0;j<3;j++){const o=targets().filter(m=>!m.dead&&!hit.has(m)&&D(m.x,m.y,fx0,fy0)<300&&D(m.x,m.y,fx0,fy0)>10).sort((a,b)=>D(a.x,a.y,fx0,fy0)-D(b.x,b.y,fx0,fy0))[0];if(!o)break;hit.add(o);const a0=fx0,b0=fy0;after(j*.08,()=>{addFx({k:'gnbolt',x:a0,y:b0,x2:o.x,y2:o.y-10,dur:.3});dealDmg(o,dmg*.35,0,60,{stun:.3},src)});fx0=o.x;fy0=o.y}}
 else{addFx({k:'gntor',x,y,dur:1.3});for(let t=0;t<6;t++)after(t*.2,()=>{for(const m of targets()){if(m.dead||m.pvp)continue;const d=D(m.x,m.y,x,y);if(d<200&&d>15){m.x+=(x-m.x)/d*18*(m.boss?.3:1);m.y+=(y-m.y)/d*18*(m.boss?.3:1)}}circHit(x,y,90,dmg*.05,0,{},src)})}}
{const _r=runAct2;runAct2=function(a,id,dmgBase,src,face){if(!a||!/^(gorb|gnlance|gnstorm|gngrav|gnnova)$/.test(a.k))return _r.apply(this,arguments);const dmg=(a.d||0)*dmgBase,fx=Math.cos(face),fy=Math.sin(face);
 if(a.k==='gorb'){const k=P.gnk=((P.gnk===undefined?-1:P.gnk)+1)%4,E=GNE[k];arcHit(P.x,P.y,face,100,1.3,dmg*.6,k===3?420:160,E.eff,src);addFx({k:'gnslash',x:P.x,y:P.y-10,a:face,r:70,c:E.c,c2:E.c2,dur:.22});gnSpark(P.x+fx*55,P.y+fy*40,6,200,[E.c,E.c2]);
  gnOrb(P.x+fx*24,P.y-8+fy*18,face,900,dmg*.6,src,k,{life:.37,l0:.37});return true}
 if(a.k==='gnlance'){doCallout(L('PRISM LANCE','稜光長槍'),'#ffffff');const sx=P.x+fx*24,sy=P.y-12+fy*18;addFx({k:'gncharge',x:sx,y:sy,dur:.18});P.di=Math.max(P.di||0,.6);
  after(.16,()=>{const f=P.face,ax=Math.cos(f),ay=Math.sin(f),x0=P.x+ax*24,y0=P.y-12+ay*18,x1=P.x+ax*700,y1=P.y+ay*700*.72-12;addFx({k:'gnbeam2',x:x0,y:y0,x2:x1,y2:y1,w:54,dur:.65});
   for(let i=0;i<3;i++)after(i*.12,()=>sbHitLine(P.x,P.y,x1,y1+12,50,dmg/3,src,{burn:1}));for(let i=0;i<16;i++)after(i*.03,()=>{const u=R(0,1),px=x0+(x1-x0)*u,py=y0+(y1-y0)*u,s=R(150,320),sd=pick([-1,1]);part(px,py,-ay*s*sd,ax*s*sd*.7,.45,pick(GRB),R(3,7))});
   after(.1,()=>{ring(x1,y1+12,90,'#ffffff',.35);gnSpark(x1,y1,26,380)});shake=Math.max(shake,12);flash=Math.max(flash,.2)});return true}
 if(a.k==='gnstorm'){doCallout(L('ELEMENTAL STORM','元素風暴'),'#9ff0c0');const orbs=[];for(let i=0;i<8;i++)orbs.push({k:i%4,b:i/8*6.283});P.gnSt={t:0,orbs};
  after(1.05,()=>{const tg=targets().filter(m=>!m.dead&&D(m.x,m.y,P.x,P.y)<520).sort((a,b)=>D(a.x,a.y,P.x,P.y)-D(b.x,b.y,P.x,P.y));P.gnSt=null;
   orbs.forEach((o,i)=>{const x=P.x+Math.cos(o.b+T*6)*70,y=P.y-8+Math.sin(o.b+T*6)*50,m=tg.length?tg[i%tg.length]:null,an=m?Math.atan2(m.y-y,m.x-x):face+(i-3.5)*.2;const p=gnOrb(x,y,an,820,dmg/12,src,o.k,{r:22,life:.9,l0:.9,home:m,st:1});GNOR.splice(GNOR.indexOf(p),1);GNS.push(p)});shake=Math.max(shake,8)});
  after(1.75,()=>{if(P.dead)return;const x=P.x,y=P.y;circHit(x,y,270,dmg*.22,520,{burn:2,slow:1.5},src);for(let k=0;k<4;k++)after(k*.07,()=>{ring(x,y,90+k*55,GNE[k].c,.45)});gnSpark(x,y,40,520);shake=Math.max(shake,14);flash=Math.max(flash,.2)});return true}
 if(a.k==='gngrav'){const c=aimPt(380),x=c.x,y=c.y,r=a.r||270;doCallout(L('GRAVITY COLLAPSE','重力崩塌'),'#c08aff');addFx({k:'gnhole',x,y,r,dur:1.5});addFx({k:'gnlens',x,y,r:r*.45,dur:1.5});
  for(let i=0;i<12;i++)after(i*.1,()=>{for(const m of targets()){if(m.dead||m.pvp)continue;const d=D(m.x,m.y,x,y);if(d<r*1.6&&d>20){const s=Math.min(d-18,60);m.x+=(x-m.x)/d*s*(m.boss?.3:1);m.y+=(y-m.y)/d*s*(m.boss?.3:1)}}if(i%3===0)circHit(x,y,r,dmg*.03,0,{slow:1},src)});
  for(let i=0;i<8;i++){const mx=x+R(-60,60),my=y+R(-35,35),dx=R(-220,220);after(.1+i*.13,()=>addFx({k:'gnmet',x:mx,y:my,dx,dur:.4}));after(.5+i*.13,()=>{circHit(mx,my,110,dmg*.035,180,{burn:2},src);ring(mx,my,70,'#ff8a3a',.3);gnSpark(mx,my,10,260,['#ff8a3a','#ffd23a','#ffffff']);if(typeof hfRocks==='function')hfRocks(mx,my,5);shake=Math.max(shake,6)})}
  after(1.3,()=>{circHit(x,y,r*1.1,dmg*.66,750,{stun:.9},src);addFx({k:'shock',x,y,r:r*1.2,dur:.7});addFx({k:'sbring',x,y,r:r*1.2,c:'#9a5cff',c2:'#ffffff',dur:.6});for(let k=0;k<5;k++)after(k*.06,()=>ring(x,y,r*(.3+k*.22),['#7a5cff','#ffffff','#3aa8ff','#ff8aff','#c08aff'][k],.45));gnSpark(x,y,70,640);if(typeof hfRocks==='function')hfRocks(x,y,26);shake=Math.max(shake,22);flash=Math.max(flash,.4);try{SND3.boom()}catch(e){}});return true}
 if(a.k==='gnnova'){const x=P.x,y=P.y,r=a.r||640;doCallout(L('GENESIS NOVA','創世新星'),'#ffffff');GSKY.t=3.6;P.di=Math.max(P.di||0,2);addFx({k:'gnconv',x,y:y-20,dur:.9});addFx({k:'gnstar2',x,y,dur:2});
  for(let i=0;i<16;i++)after(.3+i*.08,()=>{const b=R(0,6.28),d=R(80,r*.85),sx=x+Math.cos(b)*d,sy=y+Math.sin(b)*d*.7,dx=R(-260,260);addFx({k:'gnshoot',x:sx,y:sy,dx,dur:.4});after(.32,()=>{circHit(sx,sy,90,dmg*.008,150,{},src);ring(sx,sy,60,pick(GRB),.3);gnSpark(sx,sy,10,240)})});
  after(2,()=>{circHit(x,y,r,dmg*.86,950,{stun:1.2,burn:3},src);addFx({k:'sbring',x,y,r,c:'#ffffff',c2:'#c0d0ff',dur:.9});addFx({k:'shock',x,y,r,dur:.8});
   for(let k=0;k<6;k++)after(k*.1,()=>{ring(x,y,r*(.25+k*.15),GRB[k],.55);addFx({k:'sbring',x,y,r:r*(.25+k*.15),c:GRB[k],c2:'#ffffff',dur:.45})});
   for(let k=0;k<8;k++){const b=k/8*6.283;after(.1+k*.05,()=>addFx({k:'gnpil',x:x+Math.cos(b)*r*.55,y:y+Math.sin(b)*r*.4,c:GRB[k%6],w:60,dur:1.2}))}
   for(let k=0;k<60;k++)after(.3+Math.random()*1.4,()=>part(x+R(-r,r),y+R(-r*.7,r*.4)-200,R(-20,20),R(60,140),1.2,pick(GRB.concat(['#ffffff'])),R(2,5)));
   gnSpark(x,y,100,900);shake=34;flash=.85;if(typeof HSTOP!=='undefined')HSTOP=Math.max(HSTOP,.12);try{SND3.boom();SND4.roar()}catch(e){}});return true}}}
/* storm orbs: homing, rainbow trails, element explosions */
{const _uf=upFx;upFx=function(dt){_uf.apply(this,arguments);try{for(let i=GNS.length-1;i>=0;i--){const p=GNS[i];if(proj.includes(p)){if(p.home&&!p.home.dead){const w=Math.atan2(p.home.y-p.y,p.home.x-p.x);let d=w-p.a;d=Math.atan2(Math.sin(d),Math.cos(d));p.a+=Math.max(-8*dt,Math.min(8*dt,d));const s=Math.hypot(p.vx,p.vy);p.vx=Math.cos(p.a)*s;p.vy=Math.sin(p.a)*s}
   p.lx=p.x;p.ly=p.y;part(p.x,p.y,R(-20,20),R(-20,20),.35,pick(GRB),R(3,6));continue}
  GNS.splice(i,1);if(p.hit&&p.hit.size)gnBoom(p.lx||p.x,p.ly||p.y,p.gne,p.dmg*12/8,p.src)}
 if(P.gnSt&&Math.random()<.8){const o=pick(P.gnSt.orbs);part(P.x+Math.cos(o.b+T*6)*70,P.y-8+Math.sin(o.b+T*6)*50,0,0,.3,pick(GRB),R(3,6))}}catch(e){}}}
/* galaxy sky: swirling rainbow arms and twinkling stars */
{const _dw=drawWeather;drawWeather=function(dt){_dw.apply(this,arguments);try{if(GSKY.t<=0)return;const a=Math.min(1,(3.6-GSKY.t)*2,GSKY.t*2);g.save();g.setTransform(DPR,0,0,DPR,0,0);g.globalCompositeOperation='lighter';g.translate(W/2,H*.38);g.rotate(T*.35);
 for(let i=0;i<6;i++){g.rotate(1.047);const gg=g.createRadialGradient(W*.12,0,4,W*.12,0,W*.25);gg.addColorStop(0,hexA(GRB[i],.22*a));gg.addColorStop(1,hexA(GRB[i],0));g.fillStyle=gg;g.beginPath();g.ellipse(W*.12,0,W*.26,H*.06,.3,0,6.28);g.fill()}g.setTransform(DPR,0,0,DPR,0,0);
 for(let i=0;i<50;i++){const tw=.5+.5*Math.sin(T*6+i*1.7);g.fillStyle=`rgba(255,255,255,${a*tw})`;g.fillRect((i*233)%W,(i*131)%H,2,2)}g.restore()}catch(e){}}}
/* v123: Starborne flight — faster, with rainbow star wings, a takeoff burst and a star trail */
if(FLY.genesis){FLY.genesis.spd=3.1;FLY.genesis.desc=L('Fly very fast on rainbow star wings for 40 seconds.','乘著彩虹星翼高速飛行 40 秒。')}
{const _db=drawFlyBack;drawFlyBack=function(x,y){if(!P.fly||P.fly.id!=='genesis')return _db.apply(this,arguments);g.save();g.globalCompositeOperation='lighter';const fl=Math.sin(T*7)*.25;
 for(const s of[-1,1]){for(let i=0;i<6;i++){const a=-Math.PI/2+s*(1.05+i*.16+fl*(i%2?1:.6)),len=46+i*7;g.strokeStyle=hexA(GRB[i],.85);g.lineWidth=6-i*.5;g.lineCap='round';g.beginPath();g.moveTo(x+s*6,y-30);g.quadraticCurveTo(x+s*20+Math.cos(a)*len*.5,y-36+Math.sin(a)*len*.5,x+s*6+Math.cos(a)*len,y-30+Math.sin(a)*len);g.stroke()}
  const tx=x+s*6+Math.cos(-Math.PI/2+s*1.3)*60,ty=y-30+Math.sin(-Math.PI/2+s*1.3)*60;g.fillStyle='#ffffff';g.beginPath();for(let k=0;k<10;k++){const r=k%2?3:8,b=k/10*6.283+T*4;g.lineTo(tx+Math.cos(b)*r,ty+Math.sin(b)*r)}g.closePath();g.fill()}
 g.strokeStyle=`rgba(255,255,255,${.5+.3*Math.sin(T*6)})`;g.lineWidth=2;g.beginPath();g.ellipse(x,y-54,14,5,0,0,6.28);g.stroke();
 for(let i=0;i<6;i++){const b=i/6*6.283+T*3;g.fillStyle=hexA(GRB[i],.9);g.beginPath();g.arc(x+Math.cos(b)*26,y-22+Math.sin(b)*10,3,0,6.28);g.fill()}g.restore()}}
{const _tf=toggleFly;toggleFly=function(){const was=!!P.fly;const r=_tf.apply(this,arguments);try{if(!was&&P.fly&&P.fly.id==='genesis'){doCallout(L('STARBORNE','星行'),'#ffffff');for(let k=0;k<6;k++)after(k*.06,()=>ring(P.x,P.y,50+k*35,GRB[k],.4));gnSpark(P.x,P.y,50,520);addFx({k:'gnconv',x:P.x,y:P.y-20,dur:.5});if(!(typeof MP!=='undefined'&&MP.duel)){flash=Math.max(flash,.25);shake=Math.max(shake,8)}try{SFX.dash()}catch(e){}}}catch(e){}return r}}
{let lx=0,ly=0,boomT=0;const _u=update;update=function(dt){_u(dt);try{if(!P.fly||P.fly.id!=='genesis'){lx=P.x;ly=P.y;return}const sp=Math.hypot(P.x-lx,P.y-ly)/Math.max(dt,.001);lx=P.x;ly=P.y;
 if(sp>60){for(let i=0;i<2;i++)part(P.x+R(-10,10),P.y-30+R(-8,8),R(-30,30),R(-30,30),R(.4,.8),pick(GRB.concat(['#ffffff'])),R(2,5));if(Math.random()<.25)part(P.x,P.y-30,0,0,.5,'#ffffff',R(5,8))}
 boomT-=dt;if(sp>500&&boomT<=0){boomT=1.2;ring(P.x,P.y-20,70,'#ffffff',.35);ring(P.x,P.y-20,45,pick(GRB),.3)}}catch(e){}}}
if(typeof ZH==='function'&&ZH())Object.assign(ZHD,{'STARBORNE':'星行'});
/* fix: flight speed boosts never worked unless you had been stunned once (P.stun started empty) */
{const _u=update;update=function(dt){if(P.stun===undefined||P.stun===null)P.stun=0;if(P.root===undefined||P.root===null)P.root=0;return _u.apply(this,arguments)}}
/* v124: different moves while flying with Starborne */
const gnFlying=()=>!!(P.fly&&P.fly.id==='genesis');
const GNFN=[[L('Sky Lance','天空長槍'),L('A rainbow beam fires down from the sky onto your aim, then sweeps forward.','彩虹光束從天空射向你瞄準的地方，然後向前掃過。')],[L('Comet Storm','彗星風暴'),L('Eight element comets fall from the sky onto the nearest enemies.','八顆元素彗星從天而降，砸向最近的敵人。')],[L('Falling Singularity','墜落奇點'),L('A black hole forms below you and meteors fall into it.','黑洞在你下方形成，流星墜入其中。')],[L('Supernova Dive','超新星俯衝'),L('Dive down like a falling star onto your aim and explode. Ends your flight.','像流星一樣俯衝到你瞄準的地方並爆炸。會結束飛行。')]];
let GNGN=null;
{const _u=update;update=function(dt){_u(dt);try{const it=ITEMS.genesis;if(!GNGN)GNGN=it.sk.map(s=>[s.n,s.desc]);const f=gnFlying();if(f!==it._fl){it._fl=f;it.sk.forEach((s,i)=>{const v=f?GNFN[i]:GNGN[i];s.n=v[0];s.desc=v[1]})}}catch(e){}}}
function gnNovaBoom(x,y,r,dmg,src){circHit(x,y,r,dmg*.86,950,{stun:1.2,burn:3},src);addFx({k:'sbring',x,y,r,c:'#ffffff',c2:'#c0d0ff',dur:.9});addFx({k:'shock',x,y,r,dur:.8});
 for(let k=0;k<6;k++)after(k*.1,()=>{ring(x,y,r*(.25+k*.15),GRB[k],.55);addFx({k:'sbring',x,y,r:r*(.25+k*.15),c:GRB[k],c2:'#ffffff',dur:.45})});
 for(let k=0;k<8;k++){const b=k/8*6.283;after(.1+k*.05,()=>addFx({k:'gnpil',x:x+Math.cos(b)*r*.55,y:y+Math.sin(b)*r*.4,c:GRB[k%6],w:60,dur:1.2}))}
 for(let k=0;k<50;k++)after(.3+Math.random()*1.4,()=>part(x+R(-r,r),y+R(-r*.7,r*.4)-200,R(-20,20),R(60,140),1.2,pick(GRB.concat(['#ffffff'])),R(2,5)));
 gnSpark(x,y,100,900);if(typeof hfRocks==='function')hfRocks(x,y,30);shake=34;flash=.85;if(typeof HSTOP!=='undefined')HSTOP=Math.max(HSTOP,.12);try{SND3.boom();SND4.roar()}catch(e){}}
{const _r=runAct2;runAct2=function(a,id,dmgBase,src,face){if(!a||!gnFlying()||!/^(gorb|gnlance|gnstorm|gngrav|gnnova)$/.test(a.k))return _r.apply(this,arguments);const dmg=(a.d||0)*dmgBase,fx=Math.cos(face),fy=Math.sin(face);
 if(a.k==='gorb'){const k=P.gnk=((P.gnk===undefined?-1:P.gnk)+1)%4;for(const s of[-1,1])gnOrb(P.x+fx*20,P.y-30+fy*16,face+s*.12,950,dmg*.6,src,k,{life:.55,l0:.55});ring(P.x+fx*20,P.y-30+fy*16,26,GNE[k].c,.15);return true}
 if(a.k==='gnlance'){doCallout(L('SKY LANCE','天空長槍'),'#ffffff');const c=aimPt(420);
  for(let i=0;i<6;i++)after(.12+i*.08,()=>{const x=c.x+fx*i*34,y=c.y+fy*i*24;addFx({k:"gnbeam2",x:x-60,y:y-720,x2:x,y2:y,w:56,dur:.24});circHit(x,y,135,dmg/3.5,240,{burn:1},src);gnSpark(x,y,10,300);ring(x,y,70,GRB[i],.25)});
  addFx({k:'gncharge',x:P.x,y:P.y-40,dur:.14});after(.6,()=>{shake=Math.max(shake,10)});return true}
 if(a.k==='gnstorm'){doCallout(L('COMET STORM','彗星風暴'),'#9ff0c0');const c=aimPt(380);const tg=targets().filter(m=>!m.dead&&D(m.x,m.y,c.x,c.y)<520).sort((a,b)=>D(a.x,a.y,c.x,c.y)-D(b.x,b.y,c.x,c.y));
  for(let i=0;i<8;i++){const m=tg.length?tg[i%tg.length]:null,k=i%4;after(.1+i*.11,()=>{const x=m&&!m.dead?m.x:c.x+R(-120,120),y=m&&!m.dead?m.y:c.y+R(-80,80),dx=R(-200,200);addFx({k:'gnshoot',x,y,dx,dur:.35});
   after(.3,()=>{circHit(x,y,95,dmg/12,200,GNE[k].eff,src);gnBoom(x,y,k,dmg/8,src);shake=Math.max(shake,5)})})}
  after(1.4,()=>{circHit(c.x,c.y,280,dmg*.22,520,{burn:2,slow:1.5},src);for(let k=0;k<4;k++)after(k*.07,()=>ring(c.x,c.y,90+k*55,GNE[k].c,.45));gnSpark(c.x,c.y,40,520);shake=Math.max(shake,14)});return true}
 if(a.k==='gngrav'){doCallout(L('FALLING SINGULARITY','墜落奇點'),'#c08aff');const _ap=aimPt;const x=P.x,y=P.y+10;aimPt=()=>({x,y});try{const fl=P.fly;P.fly=null;try{_r.call(this,a,id,dmgBase,src,face)}finally{P.fly=fl}}finally{aimPt=_ap}return true}
 if(a.k==='gnnova'){const c=aimPt(440),r=a.r||640,sx=P.x,sy=P.y;doCallout(L('SUPERNOVA DIVE','超新星俯衝'),'#ffffff');try{landFly()}catch(e){P.fly=null}GSKY.t=2.6;P.di=Math.max(P.di||0,1.3);
  addFx({k:'gnconv',x:sx,y:sy-30,dur:.6});addFx({k:'hfstar',sx,sy,x:c.x,y:c.y,r:r*.5,dur:1});for(let i=0;i<10;i++)after(i*.06,()=>part(sx+(c.x-sx)*i/10,sy+(c.y-sy)*i/10-120,0,0,.6,pick(GRB),R(5,9)));
  P.leap={sx,sy,tx:c.x,ty:c.y,t:0,dur:.9,a:{r:140,kb:300,eff:{}},dmg:dmg*.05,col:'#ffffff',src,el:'light'};after(.9,()=>gnNovaBoom(c.x,c.y,r,dmg,src));return true}
 return _r.apply(this,arguments)}}
if(typeof ZH==='function'&&ZH())Object.assign(ZHD,{'SKY LANCE':'天空長槍','COMET STORM':'彗星風暴','FALLING SINGULARITY':'墜落奇點','SUPERNOVA DIVE':'超新星俯衝'});
/* v125: the Genesis Nova star sits in the top corner of the screen instead of over the fight */
const GSTAR={seen:0,p:0,a:0};
FX2.gnstar2=(o,p,a)=>{GSTAR.seen=performance.now();GSTAR.p=p;GSTAR.a=a};
{const _dw=drawWeather;drawWeather=function(dt){_dw.apply(this,arguments);try{if(performance.now()-GSTAR.seen>120)return;const p=GSTAR.p,a=GSTAR.a,k=Math.min(1,p/.7),r=(touch?8:10)+k*(touch?28:46),x=W-(touch?250:300),y=touch?70:96;g.save();g.setTransform(DPR,0,0,DPR,0,0);g.globalCompositeOperation='lighter';
 g.strokeStyle=`rgba(255,255,255,${.35*a*k})`;g.lineWidth=6*k;g.beginPath();g.moveTo(x,y);g.lineTo(W/2,H/2);g.stroke();
 const gr=g.createRadialGradient(x,y,1,x,y,r*2.2);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.3,'rgba(255,245,215,.85)');gr.addColorStop(.65,'rgba(170,150,255,.35)');gr.addColorStop(1,'rgba(120,80,255,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r*2.2,0,6.28);g.fill();
 for(let i=0;i<6;i++){g.strokeStyle=hexA(GRB[i],.85);g.lineWidth=2.5;g.beginPath();g.ellipse(x,y,r*(1.15+i*.14),r*(.35+i*.05),T*(.6+i*.25)*(i%2?-1:1),0,6.28);g.stroke()}
 for(let i=0;i<16;i++){const b=i/16*6.283+T*1.2;g.strokeStyle=hexA(GRB[i%6],.5*a);g.lineWidth=2;g.beginPath();g.moveTo(x+Math.cos(b)*r*.9,y+Math.sin(b)*r*.9);g.lineTo(x+Math.cos(b)*r*(1.9+Math.sin(T*7+i)*.3),y+Math.sin(b)*r*(1.9+Math.sin(T*7+i)*.3));g.stroke()}g.restore()}catch(e){}}}
