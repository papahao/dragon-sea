/* Dragon Sea — v116: ✨ Godly rarity, Godly Spirit Blade, ☀️ Sun element, 🐉 Sovereign Drake Cannon */
RAR.godly={n:'Godly',c:'#ffd84b'};
{const st=document.createElement('style');st.textContent=`@keyframes gdGlow{0%{filter:hue-rotate(0deg) drop-shadow(0 0 3px #ffd84b)}50%{filter:hue-rotate(40deg) drop-shadow(0 0 8px #fff3a0)}100%{filter:hue-rotate(0deg) drop-shadow(0 0 3px #ffd84b)}}
[style*="#ffd84b"]{animation:gdGlow 1.8s ease-in-out infinite;text-shadow:0 0 6px rgba(255,216,75,.8)}`;document.head.appendChild(st)}

/* ================= ⚔️ Godly Spirit Blade ================= */
{const it=ITEMS.spiritblade;it.rar='godly';it.b=44;it.m1=Object.assign({},it.m1,{rg:105,w:1.3,d:1.2,kb:240})}
SB_EL.sun={n:'Sun',ic:'☀️',col:'#ffb020',c2:'#fff3a0',sk:[['Dawn Arc','A huge crescent of sunfire that burns everything in front of you.'],['Solar Wheel','Spin forward inside a ring of burning sunlight.'],['Noon Pillar','A pillar of sunlight crashes down where you aim.'],['Thousand Suns','The sky turns gold and small suns rain down on every enemy around you.']]};
SB_ORDER.push('sun');
const sunOk=()=>!!(save&&save.sunU);
{const _se=sbEl;sbEl=function(){if(typeof GHOST!=='undefined'&&GHOST&&MP.remote&&MP.remote[GHOST.fr]&&SB_EL[MP.remote[GHOST.fr].sbe])return MP.remote[GHOST.fr].sbe;const e=_se();return e==='sun'&&!sunOk()?'water':e}}
{const _ss=sbSetup;sbSetup=function(){_ss.apply(this,arguments);const it=ITEMS.spiritblade;if(sbEl()==='sun')it.el='fire';
 it.desc=L('Won by clearing the Endless Castle. ✨ Godly. Switch between Water, Flame, Thunder, Wind, Mist and Sun in your Bag. Each element has its own moves.','通過無盡城得到。✨ 神級。在背包裡切換水、火、雷、風、霧和太陽屬性，每種屬性都有自己的招式。')}}
function sunProg(){const p=save.csPost||0;return p>=2?L('🔒 Beat the Eclipse Warden (castle room 9)','🔒 打敗蝕日守衛（無盡城第 9 間）'):L(`🔒 Castle clears ${p}/3`,`🔒 無盡城通關 ${p}/3`)}
{const _c=CMD.sbEl;CMD.sbEl=v=>{if(v==='sun'&&!sunOk()){notify('☀️',sunProg(),'#ffb020');return}return _c(v)}}
{const _si=showInv;showInv=function(){_si.apply(this,arguments);try{if(menu!=='inv')return;const b=pn.querySelector('[data-c="sbEl"][data-v="sun"]');if(b&&!sunOk()){b.textContent=sunProg();b.classList.add('alt');b.style.opacity='.75'}}catch(e){}}}
/* M1: bigger slashes and a 4th-hit finisher */
{const _r=runAct2;runAct2=function(a,id,dmgBase,src,face){const r=_r.apply(this,arguments);try{if(id==='spiritblade'&&a&&a.k==='melee'){const E=SB_EL[sbEl()];P.sbc=((P.sbc||0)+1)%4;
  addFx({k:'sbarc',x:P.x,y:P.y-10,a:face,r:95,sp:1.25,w:12,c:E.col,c2:'#ffffff',dur:.22});if(Math.random()<.6)sbParts(P.x+Math.cos(face)*60,P.y+Math.sin(face)*44,6,E,220);
  if(P.sbc===0){arcHit(P.x,P.y,face,150,1.5,dmgBase*1.6,480,sbEl()==='sun'?{burn:2}:{},src);addFx({k:'sbarc',x:P.x,y:P.y-10,a:face,r:150,sp:1.6,w:26,c:E.col,c2:E.c2,dur:.35});addFx({k:'sbring',x:P.x+Math.cos(face)*70,y:P.y+Math.sin(face)*50,r:120,c:E.col,c2:E.c2,dur:.4});sbParts(P.x+Math.cos(face)*90,P.y+Math.sin(face)*66,18,E,380);shake=Math.max(shake,7);if(typeof HSTOP!=='undefined')HSTOP=Math.max(HSTOP,.04)}}}catch(e){}return r}}
/* stronger effects for every element (not Sun, which has its own) */
{const _r=runAct2;runAct2=function(a,id,dmgBase,src,face){if(id!=='spiritblade'||!a||!/^sb[123]$/.test(a.k)||sbEl()==='sun')return _r.apply(this,arguments);const r=_r.apply(this,arguments);try{const E=SB_EL[sbEl()],x=P.x,y=P.y,dmg=(a.d||0)*dmgBase;
  after(.18,()=>{circHit(x+Math.cos(face)*60,y+Math.sin(face)*44,150,dmg*.25,200,{},src);addFx({k:'sbring',x:x+Math.cos(face)*60,y:y+Math.sin(face)*44,r:170,c:E.col,c2:'#ffffff',dur:.45});sbParts(x+Math.cos(face)*60,y+Math.sin(face)*44,22,E,420);ring(x,y,160,E.c2,.3)});
  shake=Math.max(shake,9);flash=Math.max(flash,.12)}catch(e){}return r}}
/* ☀️ Sun moves */
const SUNSKY={t:0};
FX2.sunpil=(o,p,a)=>{g.save();g.globalCompositeOperation='lighter';const w=(o.w||70)*(p<.3?p/.3:1)*a+4;const gr=g.createLinearGradient(o.x,o.y-700,o.x,o.y);gr.addColorStop(0,'rgba(255,240,160,0)');gr.addColorStop(1,`rgba(255,200,60,${.85*a})`);g.fillStyle=gr;g.fillRect(o.x-w/2,o.y-700,w,700);g.fillStyle=`rgba(255,255,230,${a})`;g.fillRect(o.x-w/6,o.y-700,w/3,700);g.fillStyle=`rgba(255,190,60,${.5*a})`;g.beginPath();g.ellipse(o.x,o.y,w*1.6,w*.9,0,0,6.28);g.fill();g.restore()};
FX2.sunball=(o,p,a)=>{const y=o.y-(1-p)*520,x=o.x-(1-p)*140;g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(x,y,2,x,y,34);gr.addColorStop(0,'rgba(255,255,230,1)');gr.addColorStop(.4,'rgba(255,190,50,.9)');gr.addColorStop(1,'rgba(255,120,20,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,34,0,6.28);g.fill();g.strokeStyle='rgba(255,220,120,.6)';g.lineWidth=6;g.beginPath();g.moveTo(x,y);g.lineTo(x+140*.35,y-180);g.stroke();g.restore()};
function sunBoom(x,y,r){ring(x,y,r,'#ffb020',.4);ring(x,y,r*.6,'#fff3a0',.3);for(let k=0;k<14;k++){const b=R(0,6.28),s=R(120,420);part(x,y,Math.cos(b)*s,Math.sin(b)*s*.7-40,R(.4,.8),pick(['#ffb020','#ffd84b','#fff3a0','#ff7a2a']),R(4,10))}}
{const _r=runAct2;runAct2=function(a,id,dmgBase,src,face){if(id!=='spiritblade'||!a||!/^sb/.test(a.k)||sbEl()!=='sun')return _r.apply(this,arguments);const E=SB_EL.sun,dmg=(a.d||0)*dmgBase,fx=Math.cos(face),fy=Math.sin(face);
 if(a.k==='sb1'){arcHit(P.x,P.y,face,210,1.5,dmg,480,{burn:3},src);addFx({k:'sbarc',x:P.x,y:P.y-10,a:face,r:170,sp:1.6,w:30,c:E.col,c2:E.c2,dur:.45});addFx({k:'sbarc',x:P.x,y:P.y-10,a:face,r:120,sp:1.3,w:14,c:'#ffffff',c2:E.c2,dur:.3});
  proj.push({x:P.x,y:P.y,vx:fx*760,vy:fy*760,a:face,r:50,dmg:dmg*.4,kb:260,hit:new Set(),life:.5,l0:.5,eff:{burn:2},vis:'sbw',col:E.col,own:1,src,el:'fire'});sbParts(P.x+fx*120,P.y+fy*90,30,E,420);shake=Math.max(shake,10);doCallout(L('DAWN ARC','曙光弧'),E.col);return true}
 if(a.k==='sb2'){P.di=Math.max(P.di||0,.9);for(let n=1;n<=9;n++)after(n*.06,()=>{if(P.dead)return;const nx=P.x+fx*38,ny=P.y+fy*28;if(walk(nx,ny,1)){P.x=nx;P.y=ny}circHit(P.x,P.y,110,dmg/8,180,{burn:2},src);addFx({k:'sbring',x:P.x,y:P.y,r:120,c:E.col,c2:E.c2,dur:.35});sbParts(P.x,P.y,8,E,260);if(n===9)sunBoom(P.x,P.y,180)});doCallout(L('SOLAR WHEEL','烈日輪'),E.col);return true}
 if(a.k==='sb3'){const c=aimPt(420),x=c.x,y=c.y;addFx({k:'sbring',x,y,r:170,c:'#ffd84b',c2:'#ffffff',dur:.35});after(.3,()=>{circHit(x,y,170,dmg,520,{burn:4,stun:.5},src);addFx({k:'sunpil',x,y,w:110,dur:.9});sunBoom(x,y,230);shake=Math.max(shake,16);flash=Math.max(flash,.3);try{SND3.boom()}catch(e){}});doCallout(L('NOON PILLAR','正午光柱'),E.col);return true}
 if(a.k==='sbult'){const x=P.x,y=P.y,r=a.r||560;SUNSKY.t=2.6;doCallout(L('THOUSAND SUNS','千陽降臨'),E.col);flash=Math.max(flash,.4);try{SND4.roar()}catch(e){}
  for(let i=0;i<20;i++){const tg=targets().filter(m=>!m.dead&&D(m.x,m.y,x,y)<r);const m=tg.length&&i%2?pick(tg):null;const sx=m?m.x+R(-30,30):x+R(-r*.7,r*.7),sy=m?m.y+R(-20,20):y+R(-r*.5,r*.5);
   after(.25+i*.08,()=>addFx({k:'sunball',x:sx,y:sy,dur:.35}));after(.6+i*.08,()=>{circHit(sx,sy,95,dmg/18,200,{burn:3},src);sunBoom(sx,sy,110);shake=Math.max(shake,8)})}
  after(2.3,()=>{circHit(x,y,r,dmg*.4,700,{burn:4,stun:.8},src);addFx({k:'sbring',x,y,r,c:E.col,c2:E.c2,dur:.8});addFx({k:'sunpil',x,y,w:220,dur:1});sunBoom(x,y,r*.6);shake=24;flash=.6;try{SND3.boom()}catch(e){}});return true}
 return _r.apply(this,arguments)}}
{const _dd=dealDmg;dealDmg=function(m,dmg,a,kb,eff,src){if(m&&m.boss&&src&&src.id==='spiritblade'&&sbEl()==='sun')dmg*=1.15;return _dd.call(this,m,dmg,a,kb,eff,src)}}
{const _dw=drawWeather;drawWeather=function(dt){_dw.apply(this,arguments);try{if(SUNSKY.t>0){SUNSKY.t-=dt;const a=Math.min(1,SUNSKY.t*2,(2.6-SUNSKY.t)*4)*.35;g.save();g.setTransform(DPR,0,0,DPR,0,0);const gr=g.createRadialGradient(W/2,0,20,W/2,0,Math.max(W,H));gr.addColorStop(0,`rgba(255,240,170,${a*1.6})`);gr.addColorStop(1,`rgba(255,150,30,${a})`);g.fillStyle=gr;g.fillRect(0,0,W,H);g.restore()}}catch(e){}}}
/* other players see your element */
{const _mp=mpParty;mpParty=function(m){if(m&&m.t==='af'&&m.id==='spiritblade')m.sbe=sbEl();return _mp.apply(this,arguments)}}
{const _rv=mpRecv;mpRecv=function(code,d){try{if(d&&d.t==='af'&&d.id==='spiritblade'&&SB_EL[d.sbe]){const fr=d.fr&&isHost()?code:(d.fr||code);if(MP.remote[fr])MP.remote[fr].sbe=d.sbe;if(MP.remote[code])MP.remote[code].sbe=d.sbe}}catch(e){}return _rv.apply(this,arguments)}}
function sunUnlock(){if(save.sunU)return;save.sunU=1;save.titles=save.titles||{};save.titles.Dawnbringer=1;SUNSKY.t=2.6;banner(L('☀️ SUN ELEMENT UNLOCKED','☀️ 太陽屬性解鎖'),L('Your Spirit Blade can now use Sun · title: Dawnbringer','靈刃現在可以使用太陽屬性 · 稱號：破曉者'));doCallout(L('DAWNBRINGER','破曉者'),'#ffb020');flash=.7;shake=20;for(let i=0;i<4;i++)after(i*.2,()=>sunBoom(P.x,P.y,140+i*60));try{SFX.quest()}catch(e){}store()}
if(typeof ZH_SB!=='undefined'){ZH_SB.sun=['太陽','曙光弧','烈日輪','正午光柱','千陽降臨',['揮出一道巨大的日焰新月，燒傷前方的一切。','在燃燒的陽光之輪中向前旋轉。','一道陽光之柱落在你瞄準的地方。','天空變成金色，許多小太陽落在你周圍的敵人身上。']];Object.assign(ZHD,{'DAWN ARC':'曙光弧','SOLAR WHEEL':'烈日輪','NOON PILLAR':'正午光柱','THOUSAND SUNS':'千陽降臨','Dawnbringer':'破曉者','Godly':'神級'})}
sbSetup();

/* ================= 🐉 Sovereign Drake Cannon (Godly gun) ================= */
ITEMS.sovdrake={type:'gun',name:'Sovereign Drake Cannon',rar:'godly',col:'#ffcf3a',b:50,cd:.38,el:'fire',
 desc:'Forged by the Drake Forger from the Wyrmfang Cannon and 15 Dragon Scales. ✨ Godly — the strongest gun on the seas.',
 m1:{k:'proj',spd:1100,r:15,d:1.25,life:.75,vis:'orb',eff:{burn:2},col:'#ffcf3a'},
 sk:[{n:"Dragon's Roar",cd:8,m:0,desc:'Roar a huge cone of dragonfire that burns and knocks back everything in front of you.',a:[{k:'sdroar',d:6.5}]},
     {n:'Wyrm Fang Barrage',cd:12,m:15,desc:'Fire 6 homing dragon fangs. Each one explodes when it hits.',a:[{k:'sdfang',d:1.7}]},
     {n:'Skyfall Wyrm',cd:28,m:35,desc:'A giant fire dragon dives from the sky onto your aim and leaves a burning crater.',a:[{k:'sdsky',d:15}]}]};
GART.sovdrake={sh:'wyrm',body:'#5a0a18',metal:'#ffd84b',acc:'#ffcf3a',fl:'#fff3a0',glow:'#ffcf3a'};
const SDF=[];
FX2.sddive=(o,p,a)=>{const k=Math.min(1,p/.85),x=o.x-(1-k)*260,y=o.y-(1-k)*620,an=Math.atan2(620,260);g.save();g.globalCompositeOperation='lighter';g.translate(x,y);g.rotate(an);const s=1.6;
 for(let i=0;i<14;i++){const u=i/14,bx=-u*260*s,by=Math.sin(T*14-u*8)*18*s*(1-u*.4);const r=(26-u*18)*s;const gr=g.createRadialGradient(bx,by,1,bx,by,r);gr.addColorStop(0,'rgba(255,250,210,.95)');gr.addColorStop(.5,'rgba(255,150,40,.8)');gr.addColorStop(1,'rgba(200,30,10,0)');g.fillStyle=gr;g.beginPath();g.arc(bx,by,r,0,6.28);g.fill()}
 g.fillStyle='rgba(255,210,90,.95)';g.beginPath();g.moveTo(52*s,0);g.lineTo(18*s,-20*s);g.lineTo(-4*s,-12*s);g.lineTo(-4*s,12*s);g.lineTo(18*s,20*s);g.closePath();g.fill();
 for(const sd of[-1,1]){g.beginPath();g.moveTo(-40*s,0);g.lineTo(-110*s,sd*120*s*(.7+.3*Math.sin(T*10)));g.lineTo(-150*s,sd*30*s);g.closePath();g.fillStyle='rgba(255,120,30,.55)';g.fill()}
 g.fillStyle='#fff';g.beginPath();g.arc(30*s,-7*s,3*s,0,6.28);g.arc(30*s,7*s,3*s,0,6.28);g.fill();g.restore();
 if(p<.85){g.save();g.globalAlpha=.25+.25*Math.sin(T*20);g.strokeStyle='#ff4a1a';g.lineWidth=4;g.beginPath();g.ellipse(o.x,o.y,o.r,o.r*.62,0,0,6.28);g.stroke();g.restore()}};
FX2.sdcrater=(o,p,a)=>{g.save();g.globalAlpha=Math.min(1,a*1.5);g.fillStyle='rgba(40,10,5,.55)';g.beginPath();g.ellipse(o.x,o.y,o.r,o.r*.62,0,0,6.28);g.fill();g.globalCompositeOperation='lighter';g.strokeStyle=`rgba(255,${120+Math.sin(T*6)*40|0},30,.7)`;g.lineWidth=6;g.stroke();
 for(let i=0;i<10;i++){const b=i*.63+T*.5,rr=o.r*(.3+.6*((i*37)%10)/10);g.fillStyle='rgba(255,140,40,.4)';g.beginPath();g.arc(o.x+Math.cos(b)*rr,o.y+Math.sin(b)*rr*.62,14+6*Math.sin(T*8+i),0,6.28);g.fill()}g.restore()};
{const _r2=runAct2;runAct2=function(a,id,dmgBase,src,face){if(!a||!/^sd(roar|fang|sky)$/.test(a.k))return _r2.apply(this,arguments);const dmg=(a.d||0)*dmgBase;
 if(a.k==='sdroar'){doCallout(L("DRAGON'S ROAR",'巨龍咆哮'),'#ffcf3a');try{SFX.roar()}catch(e){}flash=Math.max(flash,.2);shake=Math.max(shake,14);
  for(let i=0;i<4;i++)after(i*.14,()=>{if(P.dead)return;const f=P.face;arcHit(P.x,P.y,f,360,.62,dmg/4,i===3?800:120,{burn:3},src);
   for(let k=0;k<16;k++){const d=R(20,340),aa=f+R(-.6,.6);part(P.x+Math.cos(aa)*d*.25,P.y-6+Math.sin(aa)*d*.25,Math.cos(aa)*R(420,700),Math.sin(aa)*R(420,700),.45,pick(['#ff4a1a','#ff8a2a','#ffcf3a','#fff3b0']),R(8,17))}
   ring(P.x+Math.cos(f)*200,P.y+Math.sin(f)*150,120,'#ffcf3a',.3);shake=Math.max(shake,6)});return true}
 if(a.k==='sdfang'){doCallout(L('WYRM FANG BARRAGE','龍牙連射'),'#ff8a2a');try{SFX.roar()}catch(e){}ring(P.x,P.y,90,'#ffcf3a',.3);
  for(let i=0;i<6;i++)after(i*.07,()=>{if(P.dead)return;const b=P.face+(i-2.5)*.22;const p={x:P.x+Math.cos(b)*24,y:P.y-6+Math.sin(b)*24,vx:Math.cos(b)*560,vy:Math.sin(b)*560,a:b,r:16,dmg,kb:260,hit:new Set(),life:1.5,l0:1.5,eff:{burn:2},vis:'orb',col:'#ffcf3a',own:1,src,el:'fire',sdf:1};proj.push(p);SDF.push(p)});return true}
 if(a.k==='sdsky'){const c=aimPt(460),x=c.x,y=c.y,r=260;doCallout(L('SKYFALL WYRM','天墜巨龍'),'#ff5a2a');try{SFX.roar()}catch(e){}flash=Math.max(flash,.25);addFx({k:'sddive',x,y,r,dur:1});
  after(.85,()=>{circHit(x,y,r,dmg*.75,850,{burn:4,stun:.6},src);addFx({k:'sdcrater',x,y,r:r*.85,dur:3.6});addFx({k:'shock',x,y,r,dur:.6});ring(x,y,r,'#ff5a2a',.6);ring(x,y,r*.6,'#ffcf3a',.45);for(let k=0;k<50;k++){const b=R(0,6.28),s=R(160,620);part(x,y,Math.cos(b)*s,Math.sin(b)*s*.7-60,R(.5,1),pick(['#ff4a1a','#ff8a2a','#ffcf3a','#fff0b0','#ffffff']),R(6,15))}shake=28;flash=.6;if(typeof HSTOP!=='undefined')HSTOP=Math.max(HSTOP,.08);try{SND3.boom()}catch(e){}});
  for(let k=0;k<6;k++)after(1.35+k*.5,()=>{circHit(x,y,r*.8,dmg*.25/6,60,{burn:3},src);for(let q=0;q<5;q++)part(x+R(-r*.6,r*.6),y+R(-r*.35,r*.35),0,-R(40,120),.6,pick(['#ff8a2a','#ffcf3a']),R(6,12))});return true}}}
{const _uf=upFx;upFx=function(dt){_uf.apply(this,arguments);try{
  for(const p of proj){if(!p.own||!p.src||p.src.id!=='sovdrake')continue;if(p.sdf){const tg=targets().filter(m=>!m.dead).sort((a,b)=>D(a.x,a.y,p.x,p.y)-D(b.x,b.y,p.x,p.y))[0];if(tg&&D(tg.x,tg.y,p.x,p.y)<800){const want=Math.atan2(tg.y-p.y,tg.x-p.x);let d=want-p.a;d=Math.atan2(Math.sin(d),Math.cos(d));p.a+=Math.max(-6*dt,Math.min(6*dt,d));const s=Math.min(1000,Math.hypot(p.vx,p.vy)+600*dt);p.vx=Math.cos(p.a)*s;p.vy=Math.sin(p.a)*s}p.wx=p.x;p.wy=p.y;for(let i=0;i<2;i++)wyFlame(p.x,p.y,p.a+Math.PI,R(80,180))}
   else if(Math.random()<.8)wyFlame(p.x,p.y,Math.atan2(-p.vy,-p.vx),R(50,130))}
  for(let i=SDF.length-1;i>=0;i--){const p=SDF[i];if(proj.includes(p))continue;SDF.splice(i,1);const x=p.wx||p.x,y=p.wy||p.y;ring(x,y,110,'#ff8a2a',.35);ring(x,y,60,'#fff3a0',.25);shake=Math.max(shake,6);
   for(let k=0;k<16;k++){const b=R(0,6.28),s=R(120,360);part(x,y,Math.cos(b)*s,Math.sin(b)*s-40,R(.4,.8),pick(['#ff4a1a','#ff8a2a','#ffcf3a','#fff0b0']),R(5,11))}circHit(x,y,95,p.dmg*.6,220,{burn:2},p.src)}}catch(e){}}}
{const _dw=drawWorld;drawWorld=function(){_dw.apply(this,arguments);for(const p of SDF){if(!vis(p.x,p.y,80))continue;g.save();g.globalCompositeOperation='lighter';g.translate(p.x,p.y);g.rotate(p.a);g.fillStyle='rgba(255,230,150,.95)';g.beginPath();g.moveTo(22,0);g.lineTo(-10,-8);g.lineTo(-4,0);g.lineTo(-10,8);g.closePath();g.fill();const gr=g.createRadialGradient(0,0,2,0,0,26);gr.addColorStop(0,'rgba(255,200,80,.7)');gr.addColorStop(1,'rgba(255,80,20,0)');g.fillStyle=gr;g.beginPath();g.arc(0,0,26,0,6.28);g.fill();g.restore()}}}
/* the Drake Forger on Ember Peak */
NPC.forger={n:'Drake Forger',col:'#7a2a12',line:'Bring me the Wyrmfang Cannon and 15 Dragon Scales, and I will forge a gun fit for a dragon king.'};
addNpc('forger',IS[4],-400,900);
function showForger(){const has=save.own.includes('wyrmfang'),sc=save.scales||0,got=save.own.includes('sovdrake'),ok=has&&sc>=15;
 open(`<h2>🔨 ${esc(L(NPC.forger.n,'屠龍鍛造師'))}</h2><p>${esc(L(NPC.forger.line,'把龍牙砲和 15 片龍鱗帶來，我就為你鍛造一把配得上龍王的槍。'))}</p>
 <div class="row" style="border-color:#ffd84b"><div><b style="color:#ffd84b">🐉 ${esc(L('Sovereign Drake Cannon','龍王砲'))} · ✨ ${L('Godly','神級')}</b><small>${L('50 damage · Dragon\u2019s Roar · Wyrm Fang Barrage · Skyfall Wyrm · you keep your Wyrmfang','50 傷害 · 巨龍咆哮 · 龍牙連射 · 天墜巨龍 · 龍牙砲會保留')}</small>
 <small>${has?'✅':'❌'} ${L('Wyrmfang Cannon','龍牙砲')} · ${sc>=15?'✅':'❌'} ${L('Dragon Scales','龍鱗')} ${Math.min(sc,15)}/15</small></div>${got?`<b class="gold">${L('Forged ✓','已鍛造 ✓')}</b>`:ok?`<button class="btn" data-c="sdForge">${L('Forge','鍛造')}</button>`:''}</div>
 <div class="acts"><button class="btn alt" data-c="close">${L('Close','關閉')}</button></div>`,'forger')}
{const _on=openNpc;openNpc=function(n){if(n&&n.id==='forger'){curNpc=n;return showForger()}return _on.apply(this,arguments)}}
CMD.sdForge=()=>{if(save.own.includes('sovdrake')||!save.own.includes('wyrmfang')||(save.scales||0)<15)return;save.scales-=15;save.own.push('sovdrake');save.eq.gun='sovdrake';try{setSlot(SLOTS.indexOf('gun'))}catch(e){}CMD.close();
 banner(L('🐉 Sovereign Drake Cannon forged!','🐉 龍王砲鍛造完成！'),L('✨ Godly Gun · the strongest gun on the seas','✨ 神級 槍 · 海上最強的槍'));doCallout(L('SOVEREIGN DRAKE','龍王砲'),'#ffd84b');flash=.6;shake=18;for(let i=0;i<4;i++)after(i*.15,()=>ring(P.x,P.y,90+i*50,i%2?'#ffd84b':'#ff5a2a',.5));try{SFX.quest()}catch(e){}store()};
if(typeof ZH==='function'&&ZH()){const s=ITEMS.sovdrake;s.name='龍王砲';s.desc='屠龍鍛造師用龍牙砲和 15 片龍鱗鍛造而成。✨ 神級 —— 海上最強的槍。';s.sk[0].n='巨龍咆哮';s.sk[0].desc='噴出巨大的扇形龍焰，燒傷並擊退前方的一切。';s.sk[1].n='龍牙連射';s.sk[1].desc='射出 6 根會追蹤的龍牙，每根擊中時都會爆炸。';s.sk[2].n='天墜巨龍';s.sk[2].desc='一條巨大的火龍從天而降撲向你瞄準的地方，留下燃燒的坑。';s.m1d='🔥 龍王彈：會燒傷敵人的金色火球。';
 Object.assign(ZHD,{"DRAGON'S ROAR":'巨龍咆哮','WYRM FANG BARRAGE':'龍牙連射','SKYFALL WYRM':'天墜巨龍','SOVEREIGN DRAKE':'龍王砲','Sovereign Drake Cannon':'龍王砲','Drake Forger':'屠龍鍛造師'});NPC.forger.n='屠龍鍛造師'}
/* admin */
Object.assign(CMD,{admSun:()=>{if(!save.own.includes('spiritblade'))save.own.push('spiritblade');sunUnlock();CMD.sbEl('sun')},
 admSov:()=>{if(!save.own.includes('sovdrake'))save.own.push('sovdrake');save.eq.gun='sovdrake';save.mast.sovdrake=Math.max(save.mast.sovdrake||0,40);try{setSlot(SLOTS.indexOf('gun'))}catch(e){}store();notify('🐉',L('Sovereign Drake Cannon equipped','已裝備龍王砲'),'#ffd84b')}});
{const _sa=showAdmin;showAdmin=function(){_sa.apply(this,arguments);setTimeout(()=>{try{if(menu!=='admin'||ADM.tester||document.getElementById('admGodR'))return;const h=[...pn.querySelectorAll('h3')].find(e=>/^Items$/.test(e.textContent.trim()));
 const html=`<div class="row" id="admGodR"><div><b>✨ Godly</b><small>Sun element · Sovereign Drake Cannon</small></div><div class="bs"><button class="btn" data-c="admSun">☀️ Unlock Sun</button><button class="btn" data-c="admSov">🐉 Give Drake Cannon</button></div></div>`;if(h)h.insertAdjacentHTML('afterend',html);else pn.insertAdjacentHTML('beforeend',html)}catch(e){}},0)}}
/* fix: transformed moves stuck on an untransformed fruit.
   A copy of another player's move (multiplayer replay) could run the transform on the shared item,
   and its moves never switched back. Copies can't transform any more, and any leftover is undone each frame. */
{const _sf=startForm;startForm=function(){if(typeof GHOST!=='undefined'&&GHOST)return;return _sf.apply(this,arguments)}}
{const _ef=endForm;endForm=function(){if(typeof GHOST!=='undefined'&&GHOST)return;return _ef.apply(this,arguments)}}
const FORMSK=new Map();
{const _sf2=startForm;startForm=function(id){const r=_sf2.apply(this,arguments);try{if(P.form&&ITEMS[id])FORMSK.set(id,[ITEMS[id].sk,ITEMS[id].m1])}catch(e){}return r}}
{let fxT=0;const _u=update;update=function(dt){_u(dt);if((fxT-=dt)>0)return;fxT=.25;try{if(typeof GHOST!=='undefined'&&GHOST)return;const cur=P.form&&P.form.id;
 for(const id in ITEMS){const it=ITEMS[id];if(it.type!=='fruit'||!it._sk||id===cur)continue;if(id==='kitsune'){if(typeof kitSync==='function'&&(it.sk===KF_SK||it.sk===KC_SK))kitSync();continue}
  const f=FORMSK.get(id),known=(typeof DFORM_SK!=='undefined'&&it.sk===DFORM_SK)||(typeof AWK_FORM_SK!=='undefined'&&it.sk===AWK_FORM_SK)||(typeof PF_SK!=='undefined'&&it.sk===PF_SK)||(f&&it.sk===f[0]);
  if(known&&it.sk!==it._sk){it.sk=it._sk;it.m1=it._m1;it.cd=it._cd}}}catch(e){}}}
