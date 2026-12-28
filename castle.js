/* Dragon Sea — v94: 🏯 The Endless Castle (boss rush, Lv 50+) and the Spirit Blade (5 switchable elements) */

/* ================= the castle island ================= */
const CSL_LV=50;
const CSL=(()=>{const I={id:IS.length,name:'The Endless Castle',min:CSL_LV,lv:'Lv 50+ · Boss rush',secret:1,world:0,castle:1,c:[17500,11000],sea:'#0b0614',sand:'#3a2a20',grass:'#2a1c18',grass2:'#241612',deco:'none',npc:[],spawn:[],chest:[],dig:[],land:[],sh:[[0,0,760,520]]};
 I.S=I.sh.map(s=>[I.c[0]+s[0],I.c[1]+s[1],s[2],s[3]]);I.bb=[I.c[0]-760,I.c[1]-520,I.c[0]+760,I.c[1]+520];IS.push(I);return I})();
const CSC={x:CSL.c[0],y:CSL.c[1]};
/* castle floor: wooden boards, tatami and paper doors that slide and flip */
{const _di=drawIsland;drawIsland=function(I){if(!I.castle)return _di.apply(this,arguments);const[x0,y0,x1,y1]=I.bb;if(x1<VX0-120||x0>VX1+120||y1<VY0-120||y0>VY1+120)return;
 const cx=I.c[0],cy=I.c[1];g.save();g.fillStyle='#120a14';g.beginPath();g.ellipse(cx,cy,820,580,0,0,6.28);g.fill();
 g.beginPath();g.ellipse(cx,cy,760,520,0,0,6.28);g.clip();g.fillStyle='#4a3020';g.fillRect(x0,y0,x1-x0,y1-y0);
 const sh=(CR?CR.round:0)*0.6+T*.05;for(let i=-12;i<=12;i++){const yy=cy+i*44+((Math.sin(sh+i)*10)|0);g.fillStyle=i%2?'#563826':'#4e3222';g.fillRect(x0,yy,x1-x0,44);g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=2;g.beginPath();g.moveTo(x0,yy);g.lineTo(x1,yy);g.stroke()}
 for(let i=-3;i<=3;i++)for(let j=-2;j<=2;j++){const tx=cx+i*190+Math.sin(sh*1.3+j)*20,ty=cy+j*170;g.fillStyle='rgba(180,170,110,.35)';g.fillRect(tx-70,ty-40,140,80);g.strokeStyle='rgba(60,40,20,.6)';g.lineWidth=3;g.strokeRect(tx-70,ty-40,140,80)}
 for(let k=0;k<14;k++){const a=k/14*6.283+sh*.2,dx=cx+Math.cos(a)*700,dy=cy+Math.sin(a)*470;g.save();g.translate(dx,dy);g.rotate(a+Math.PI/2);const open=Math.max(0,Math.sin(T*.8+k))*30;g.fillStyle='#e8dcc0';g.fillRect(-60-open,-40,60,80);g.fillRect(open,-40,60,80);g.strokeStyle='#3a2414';g.lineWidth=4;g.strokeRect(-60-open,-40,60,80);g.strokeRect(open,-40,60,80);g.lineWidth=1.5;for(let q=1;q<3;q++){g.beginPath();g.moveTo(-60-open,-40+q*27);g.lineTo(-open,-40+q*27);g.moveTo(open,-40+q*27);g.lineTo(open+60,-40+q*27);g.stroke()}g.restore()}
 g.restore();g.strokeStyle='#d24a5a';g.lineWidth=6;g.beginPath();g.ellipse(cx,cy,760,520,0,0,6.28);g.stroke()}}

/* ================= the gate NPC on Palm Cove ================= */
Object.assign(NPC,{csgate:{n:'Castle Gatekeeper',col:'#3a1a3a',line:'A castle that floats where no sea can reach… eight demons wait inside. Clear them all and the Spirit Blade is yours.'}});
addNpc('csgate',IS[13]||IS[0],210,-120);
const CS_BOSS=['yeti','sandking','warden','nerissa','paleking','seraphon','lantern','oni'];
const CS_NAMES={lantern:'Lantern Wraith',oni:'Moonblade Oni'};
function showGate(){const best=save.csBest||0,lv=save.lv;
 open(`<h2>🏯 ${esc(NPC.csgate.n)}</h2><p>${esc(NPC.csgate.line)}</p>
 <div class="row"><div><b>The Endless Castle</b><small>8 bosses in a row · 3 potions per run · no leaving mid-run · best: ${best} / 8${save.csClear?' · ✅ cleared':''}</small></div>${lv>=CSL_LV?'<button class="btn" data-c="csGo">Enter the castle</button>':`<b class="gold">Lv ${CSL_LV}+</b>`}</div>
 <div class="row"><div><b>Rewards</b><small>Coins and Dragon Scales for every room · a fruit after rooms 4 and 8 · first full clear: the ⚔️ Spirit Blade and the title “Castle Breaker”</small></div></div>
 <div class="acts"><button class="btn alt" data-c="close">Close</button></div>`,'csgate')}
{const _on=openNpc;openNpc=function(n){if(n&&n.id==='csgate'){curNpc=n;return showGate()}return _on(n)}}

/* ================= the run ================= */
let CR=null;
CMD.csGo=()=>{if(CR||P.dead||save.lv<CSL_LV)return;CMD.close();CR={round:0,pots:3,home:{x:P.x,y:P.y},m:null,wait:2,coins:0,scales:0};P.sail=0;P.fly=null;(save.vx&&(save.vx['i'+CSL.id]=1),tpTo(CSC.x,CSC.y+300));banner('🏯 The Endless Castle','8 demons wait inside · 3 potions this run');doCallout('THE ENDLESS CASTLE','#ff6a8a');tone(110,2.5,'sine',.06,-20)};
function csSpawn(){const r=CR.round,key=CS_BOSS[r],lv=Math.max(save.lv,55)+r*2;let base=key;if(!EN[key])base='seraphon';
 const m=mk(base,CSC.x,CSC.y-120,CSL.id,0);const hp=Math.round(ehp(lv)*(16+r*4));Object.assign(m,{boss:1,lv,hp,max:hp,hx:CSC.x,hy:CSC.y,ar:620,temp:1,csb:1});
 if(CS_NAMES[key]){m.n=CS_NAMES[key];m.cdem=key;m.ai={t:2,k:0};m.r=46;m.t='cdem_'+key;m.e=Object.assign({},m.e||{},{n:m.n,title:key==='lantern'?'Keeper of a Thousand Lights':(typeof CS_TITLES!=='undefined'&&CS_TITLES[key])||'Demon of the Upper Floor',drop:null})}
 mobs.push(m);CR.m=m;startArena(m);banner(`🚪 Room ${r+1} / ${CR.r9?9:8}`,m.n);doCallout(m.n.toUpperCase(),'#ff6a8a');flash=.4;shake=10;SND4.roar()}
function csEnd(win){const c=CR;if(!c)return;CR=null;if(c.m&&!c.m.dead)c.m.dead=1;if(arena)endArena();const rooms=c.round;
 save.csBest=Math.max(save.csBest||0,rooms);let txt=`${rooms} / ${c.r9?9:8} rooms · +${c.coins.toLocaleString()} coins · +${c.scales} Dragon Scales`;
 if(win&&!save.csClear){save.csClear=1;if(!save.own.includes('spiritblade'))save.own.push('spiritblade');save.titles=save.titles||{};save.titles['Castle Breaker']=1;txt+=' · ⚔️ Spirit Blade!'}
 store();setTimeout(()=>{if(!P.dead)tpTo(c.home.x,c.home.y);banner(win?'🏯 CASTLE CLEARED!':'🏯 The castle throws you out',txt)},win?2500:1500)}
function csRoomWon(){const r=CR.round,c=Math.round(4000*(r+1)*(1+save.lv/70)),s=r>=3?2:1;save.coins+=c;save.scales=(save.scales||0)+s;CR.coins+=c;CR.scales+=s;CR.round++;
 if(CR.round===4||CR.round===8){const f=pick(FRUITS.filter(id=>['legendary','mythic'].includes(ITEMS[id].rar)));if(f)dropFruit(P.x+40,P.y+20,0,f)}
 store();if(CR.round>=8)return csEnd(1);CR.wait=5;banner(`✅ Room ${r+1} cleared`,`+${c.toLocaleString()} coins · next room in 5 seconds`)}
{const _k=kill;kill=function(m){const was=m&&m.dead;_k.apply(this,arguments);try{if(CR&&m&&m===CR.m&&!was&&m.dead){CR.m=null;if(arena)endArena();csRoomWon()}}catch(e){console.warn(e)}}}
{const _dr=drink;drink=function(){if(CR){if(CR.pots<=0){text(P.x,P.y-50,'No potions left this run!','#ff8a7a',14);return}const p=save.pot;const r=_dr.apply(this,arguments);if(save.pot<p){CR.pots--;text(P.x,P.y-60,CR.pots+' potions left this run','#ffd23a',12)}return r}return _dr.apply(this,arguments)}}
{const _u=update;update=function(dt){_u(dt);try{if(!CR)return;if(P.dead){csEnd(0);return}if(D(P.x,P.y,CSC.x,CSC.y)>1600){csEnd(0);return}
 if(!CR.m&&CR.round<8){CR.wait-=dt;if(CR.wait<=0)csSpawn()}}catch(e){console.warn(e)}}}
{const _dw=drawWeather;drawWeather=function(dt){_dw.apply(this,arguments);try{if(!CR)return;const NR=CR.r9?9:8,t=`🏯 Room ${Math.min(NR,CR.round+(CR.m?1:0))} / ${NR} · 🧪 ${CR.pots} potions`;g.font='bold 13px system-ui';const w=g.measureText(t).width+22,x=W/2-w/2,y=touch?76:92;g.fillStyle='rgba(40,8,24,.8)';g.strokeStyle='#d24a5a';g.lineWidth=1.5;g.beginPath();g.roundRect(x,y,w,24,12);g.fill();g.stroke();g.fillStyle='#ffd0da';g.textAlign='center';g.fillText(t,W/2,y+16);g.textAlign='left'}catch(e){}}}

/* ================= two new castle demons ================= */
{const _um=upMob;upMob=function(m,dt){if(!m.cdem)return _um.apply(this,arguments);if(m.dead)return;const ai=m.ai,a0=Math.atan2(P.y-m.y,P.x-m.x),d0=D(P.x,P.y,m.x,m.y),f=m.hp/m.max,ph=f<.5?2:1,dm=edmg(m.lv)*(1.5+.3*ph);m.face=a0;m.flash=Math.max(0,(m.flash||0)-dt);
 if(d0>200){m.x+=Math.cos(a0)*(70+40*ph)*dt;m.y+=Math.sin(a0)*(70+40*ph)*dt}ai.t-=dt;if(ai.t>0)return;ai.t=ph===2?1.4:2;const k=ai.k++%3;
 if(m.cdem==='lantern'){if(k===0){for(let i=0;i<8+ph*4;i++)hz({k:'c',x:P.x+R(-220,220),y:P.y+R(-160,160),r:48,warn:.9,dmg:dm,col:'#ff9a3a',met:'ball'})}
  else if(k===1){for(let i=0;i<16;i++){const b=i/16*6.283;hz({k:'c',x:m.x+Math.cos(b)*220,y:m.y+Math.sin(b)*160,r:50,warn:1,dmg:dm,col:'#ffd23a'})}}
  else{const x=P.x,y=P.y;hz({k:'c',x,y,r:150,warn:1.1,dmg:dm*1.6,col:'#ff5a2a'});after(1.1,()=>{if(!m.dead){m.x=x;m.y=y-20}})}}
 else{if(k===0){for(let j=-2;j<=2;j++){const b=a0+j*.22;for(let q=1;q<=7;q++)hz({k:'c',x:m.x+Math.cos(b)*q*70,y:m.y+Math.sin(b)*q*52,r:34,warn:.5+q*.06,dmg:dm,col:'#b48aff'})}}
  else if(k===1){for(let r=1;r<=3;r++)for(let i=0;i<10*r;i++){const b=i/(10*r)*6.283+r;hz({k:'c',x:m.x+Math.cos(b)*r*110,y:m.y+Math.sin(b)*r*80,r:36,warn:.6+r*.3,dmg:dm,col:'#e0d0ff'})}}
  else{for(let i=0;i<6;i++){const x=P.x+R(-160,160),y=P.y+R(-120,120);hz({k:'c',x,y,r:70,warn:.8+i*.12,dmg:dm*1.2,col:'#8a5aff'})}}}}}
{const _dm=drawMob;drawMob=function(m){if(!m.cdem)return _dm.apply(this,arguments);if(m.dead||!vis(m.x,m.y,200))return;const x=m.x,y=m.y,fl=m.flash>0;shd(x,y+30,50,14);g.save();if(fl)g.globalAlpha=.7;
 if(m.cdem==='lantern'){const gr=g.createRadialGradient(x,y-40,6,x,y-40,90);gr.addColorStop(0,'rgba(255,170,60,.5)');gr.addColorStop(1,'rgba(255,90,30,0)');g.fillStyle=gr;g.fillRect(x-100,y-140,200,200);
  g.fillStyle='#1a0c14';g.beginPath();g.moveTo(x-34,y+20);g.quadraticCurveTo(x-44,y-40,x,y-70);g.quadraticCurveTo(x+44,y-40,x+34,y+20);g.closePath();g.fill();
  for(let i=0;i<5;i++){const a=T*1.5+i*1.26,lx=x+Math.cos(a)*60,ly=y-50+Math.sin(a)*24;g.fillStyle='#ff8a2a';g.beginPath();g.ellipse(lx,ly,9,13,0,0,6.28);g.fill();g.fillStyle='#ffe0a0';g.beginPath();g.ellipse(lx,ly,4,7,0,0,6.28);g.fill()}
  C(x-10,y-46,4,'#ffcc55');C(x+10,y-46,4,'#ffcc55')}
 else{const gr=g.createRadialGradient(x,y-40,6,x,y-40,90);gr.addColorStop(0,'rgba(180,140,255,.45)');gr.addColorStop(1,'rgba(90,40,200,0)');g.fillStyle=gr;g.fillRect(x-100,y-140,200,200);
  g.fillStyle='#2a1a3a';g.beginPath();g.ellipse(x,y-10,30,40,0,0,6.28);g.fill();g.fillStyle='#4a2a5a';g.beginPath();g.arc(x,y-56,18,0,6.28);g.fill();
  g.fillStyle='#e0d0ff';for(const s of[-1,1]){g.beginPath();g.moveTo(x+s*8,y-70);g.lineTo(x+s*16,y-94);g.lineTo(x+s*14,y-68);g.fill()}
  for(const[ex,ey]of[[-7,-60],[7,-60],[-5,-50],[5,-50],[0,-66]])C(x+ex,y+ey,2.6,'#ffd23a');
  g.strokeStyle='#d8c8ff';g.lineWidth=4;g.beginPath();g.moveTo(x+Math.cos(m.face)*20,y-20);g.lineTo(x+Math.cos(m.face)*80,y-20+Math.sin(m.face)*50);g.stroke()}
 g.restore();label(x,y-108,'👹 '+m.n+' · Lv '+m.lv,'#ff8aa0',13)}}

/* ================= ⚔️ the Spirit Blade ================= */
const SB_EL={
 water:{n:'Water',ic:'💧',col:'#4fb8ff',c2:'#bfe8ff',sk:[['Flowing Wave','Slash a wide wave of water that flows through enemies.'],['Whirlpool Dance','Spin with the blade for 1.2s, cutting everything around you like a whirlpool.'],['Waterfall Strike','Leap to your aim and crash down like a waterfall.'],['Dragon of the Deep','CUTSCENE: a water dragon coils around you, then crashes onto every enemy nearby.']]},
 flame:{n:'Flame',ic:'🔥',col:'#ff6a2a',c2:'#ffd080',sk:[['Rising Sun Slash','A rising arc of fire that launches enemies.'],['Blazing Wheel','Flip forward in a wheel of fire, burning everything you pass.'],['Flame Tiger','A roaring blast of fire bursts out in front of you.'],['Sun Halo Dragon','CUTSCENE: the blade becomes a ring of sunfire, then an explosion of flame.']]},
 thunder:{n:'Thunder',ic:'⚡',col:'#ffe14a',c2:'#fffbd0',sk:[['Thunderclap Flash','Vanish in a crack of thunder and cut through everything in a straight line.'],['Sixfold Flash','Six lightning-fast dashes between nearby enemies.'],['Heat Lightning','Lightning bolts strike all around you.'],['Thunder God Strike','CUTSCENE: one flash so fast the world stops — then every enemy is struck at once.']]},
 wind:{n:'Wind',ic:'🌪️',col:'#7dffc8',c2:'#e0fff0',sk:[['Gale Slash','Three wind blades fly out in a fan.'],['Dust Whirlwind','A tornado of blade-wind races forward.'],['Purifying Gust','A ring of wind blasts everything away from you.'],['Storm Fang','CUTSCENE: a giant storm gathers on your blade, then tears across the area.']]},
 mist:{n:'Mist',ic:'🌫️',col:'#c8d4ff',c2:'#ffffff',sk:[['Drifting Cut','Fade into mist and cut the nearest enemy from behind.'],['Obscuring Clouds','A cloud of mist hides you for 3s while it slices nearby enemies.'],['Moon Haze','Many fast cuts inside a moonlit haze.'],['Hazy Moon Requiem','CUTSCENE: thick mist and a pale moon, then countless cuts at once.']]}};
const SB_ORDER=['water','flame','thunder','wind','mist'];
ITEMS.spiritblade={type:'sword',name:'Spirit Blade',rar:'mythic',col:'#4fb8ff',b:34,cd:.3,len:70,m1:{k:'melee',rg:90,w:1.2,d:1.1,kb:210,combo:1},desc:'Won by clearing the Endless Castle. Its color changes with your spirit: switch between Water, Flame, Thunder, Wind and Mist in your Bag. Each element has its own moves.',sk:[]};
function sbEl(){return SB_EL[save.sbEl]?save.sbEl:'water'}
function sbSetup(){const e=sbEl(),E=SB_EL[e],it=ITEMS.spiritblade;it.col=E.col;it.el=e==='water'?'water':e==='flame'?'fire':e==='thunder'?'lightning':e==='wind'?'wind':'ice';
 it.sk=[{n:E.sk[0][0],cd:4,m:0,desc:E.sk[0][1],a:[{k:'sb1',d:3.2}]},{n:E.sk[1][0],cd:7,m:10,desc:E.sk[1][1],a:[{k:'sb2',d:4.4}]},{n:E.sk[2][0],cd:10,m:25,desc:E.sk[2][1],a:[{k:'sb3',d:5.8}]},{n:E.sk[3][0],cd:35,m:40,cine:0,desc:E.sk[3][1],a:[{k:'sbult',d:16,r:560}]}];
 it.moves=4;it.m1d=`${E.ic} ${E.n} blade: element-colored slashes that leave a trail.`;if(typeof zhSpirit==='function')zhSpirit()}
sbSetup();
CMD.sbEl=v=>{if(!SB_EL[v])return;save.sbEl=v;sbSetup();store();const E=SB_EL[v];banner(`${E.ic} ${E.n} element`,'Your Spirit Blade changed color');burst(P.x,P.y,E.col,24,1);if(menu==='inv')showInv()};
/* element picker under the blade in the Bag */
{const _si=showInv;showInv=function(){_si.apply(this,arguments);try{if(menu!=='inv'||!save.own.includes('spiritblade'))return;const b=pn.querySelector('[data-c="equip"][data-v="spiritblade"]');if(!b)return;const row=b.closest('.row');const cur=sbEl();
 row.insertAdjacentHTML('afterend',`<div class="row" style="border-color:${SB_EL[cur].col}"><div><b>${L?L('Spirit Blade element','靈刃屬性'):'Spirit Blade element'}</b></div><div class="bs" style="flex-wrap:wrap">${SB_ORDER.map(k=>`<button class="btn ${k===cur?'':'alt'}" data-c="sbEl" data-v="${k}">${SB_EL[k].ic} ${typeof zhSBN==='function'?zhSBN(k):SB_EL[k].n}</button>`).join('')}</div></div>`)}catch(e){}}}
/* effects */
FX2.sbarc=(o,p,a)=>{g.save();g.globalCompositeOperation='lighter';g.translate(o.x,o.y);g.rotate(o.a);const r=o.r*(.8+p*.3);g.strokeStyle=o.c;g.lineWidth=(o.w||14)*a+2;g.lineCap='round';g.beginPath();g.arc(0,0,r,-o.sp*(1-p*.2),o.sp*(1-p*.2));g.stroke();g.strokeStyle=o.c2;g.lineWidth=4*a+1;g.beginPath();g.arc(0,0,r*.96,-o.sp*.8,o.sp*.8);g.stroke();g.restore()};
FX2.sbring=(o,p,a)=>{g.save();g.globalCompositeOperation='lighter';g.strokeStyle=o.c;g.lineWidth=10*a+2;g.beginPath();g.ellipse(o.x,o.y,o.r*(.3+p),o.r*(.3+p)*.72,0,0,6.28);g.stroke();g.strokeStyle=o.c2;g.lineWidth=3;g.beginPath();g.ellipse(o.x,o.y,o.r*(.25+p*.9),o.r*(.25+p*.9)*.72,0,0,6.28);g.stroke();g.restore()};
FX2.sbline=(o,p,a)=>{g.save();g.globalCompositeOperation='lighter';g.strokeStyle=o.c;g.lineWidth=16*a+2;g.lineCap='round';g.beginPath();g.moveTo(o.x,o.y);g.lineTo(o.tx,o.ty);g.stroke();g.strokeStyle=o.c2;g.lineWidth=4;g.stroke();g.restore()};
FX2.sbmist=(o,p,a)=>{g.save();for(let i=0;i<14;i++){const b=i*2.4+p,r=o.r*(.4+.6*((i*37)%10)/10);g.fillStyle=`rgba(220,228,255,${.18*a})`;g.beginPath();g.arc(o.x+Math.cos(b)*r,o.y+Math.sin(b)*r*.7,60,0,6.28);g.fill()}g.restore()};
function sbParts(x,y,n,E,sp){for(let i=0;i<n;i++){const b=R(0,6.28),s=R(sp*.3,sp);part(x,y,Math.cos(b)*s,Math.sin(b)*s*.7,R(.3,.7),pick([E.col,E.c2,'#ffffff']),R(2,6))}}
function sbHitLine(x0,y0,x1,y1,w,dmg,src,eff){const dx=x1-x0,dy=y1-y0,L2=Math.hypot(dx,dy)||1,fx=dx/L2,fy=dy/L2;for(const m of targets()){if(m.dead)continue;const ax=m.x-x0,ay=m.y-y0,al=ax*fx+ay*fy,sd=Math.abs(-ax*fy+ay*fx);if(al>-20&&al<L2+20&&sd<w+(m.r||20))dealDmg(m,dmg,Math.atan2(fy,fx),300,eff||{},src)}}
{const _r=runAct2;runAct2=function(a,id,dmgBase,src,face){if(id!=='spiritblade'||!/^sb/.test(a.k))return _r.apply(this,arguments);const e=sbEl(),E=SB_EL[e],dmg=(a.d||0)*dmgBase,fx=Math.cos(face),fy=Math.sin(face);
 const arc=(r,sp,w)=>addFx({k:'sbarc',x:P.x,y:P.y-10,a:face,r,sp,w,c:E.col,c2:E.c2,dur:.35});
 if(a.k==='sb1'){if(e==='water'){arc(110,1.3,20);proj.push({x:P.x,y:P.y,vx:fx*700,vy:fy*700,a:face,r:44,dmg,kb:260,hit:new Set(),life:.5,l0:.5,eff:{},vis:'sbw',col:E.col,own:1,src,el:'water'})}
  else if(e==='flame'){arc(100,1.6,22);arcHit(P.x,P.y,face,130,1.6,dmg,420,{burn:3},src);sbParts(P.x+fx*80,P.y+fy*60,20,E,300)}
  else if(e==='thunder'){const tx=P.x+fx*360,ty=P.y+fy*270;addFx({k:'sbline',x:P.x,y:P.y-10,tx,ty:ty-10,c:E.col,c2:E.c2,dur:.3});sbHitLine(P.x,P.y,tx,ty,60,dmg,src,{stun:.6});P.x=tx;P.y=ty;P.di=Math.max(P.di||0,.3);tone(1800,.1,'square',.03,-1200)}
  else if(e==='wind'){for(const j of[-.35,0,.35]){const b=face+j;proj.push({x:P.x,y:P.y,vx:Math.cos(b)*760,vy:Math.sin(b)*760,a:b,r:28,dmg:dmg*.55,kb:200,hit:new Set(),life:.55,l0:.55,eff:{},vis:'sbw',col:E.col,own:1,src,el:'wind'})}arc(90,1.2,14)}
  else{const tg=targets().filter(m=>!m.dead&&D(m.x,m.y,P.x,P.y)<380).sort((p,q)=>D(p.x,p.y,P.x,P.y)-D(q.x,q.y,P.x,P.y))[0];if(tg){const an=Math.atan2(tg.y-P.y,tg.x-P.x);addFx({k:'sbmist',x:P.x,y:P.y,r:60,dur:.5});P.x=tg.x+Math.cos(an)*50;P.y=tg.y+Math.sin(an)*36;dealDmg(tg,dmg*1.2,an,250,{stun:.4},src);addFx({k:'sbarc',x:tg.x,y:tg.y-10,a:an+Math.PI,r:70,sp:1.4,c:E.col,c2:E.c2,dur:.3})}else arc(100,1.3,14)}
  doCallout(E.sk[0][0].toUpperCase(),E.col);return true}
 if(a.k==='sb2'){if(e==='water'||e==='mist'){let n=0;const iv=setInterval(()=>{if(n++>=8||P.dead){clearInterval(iv);return}circHit(P.x,P.y,130,dmg/7,120,{},src);addFx({k:e==='mist'?'sbmist':'sbring',x:P.x,y:P.y,r:140,c:E.col,c2:E.c2,dur:.3});sbParts(P.x,P.y,8,E,260)},150);if(e==='mist'){P.inv=Math.max(P.inv||0,3);P.di=Math.max(P.di||0,3)}}
  else if(e==='flame'){const x0=P.x,y0=P.y;P.x+=fx*300;P.y+=fy*220;addFx({k:'sbline',x:x0,y:y0-10,tx:P.x,ty:P.y-10,c:E.col,c2:E.c2,dur:.4});sbHitLine(x0,y0,P.x,P.y,70,dmg,src,{burn:3});for(let k=0;k<6;k++)addFx({k:'sbring',x:x0+(P.x-x0)*k/5,y:y0+(P.y-y0)*k/5,r:60,c:E.col,c2:E.c2,dur:.4})}
  else if(e==='thunder'){const ts=targets().filter(m=>!m.dead&&D(m.x,m.y,P.x,P.y)<420).slice(0,6);let i=0;const go=()=>{if(i>=Math.max(1,ts.length)||P.dead)return;const m=ts[i++];if(m&&!m.dead){const x0=P.x,y0=P.y;P.x=m.x+R(-30,30);P.y=m.y+R(-20,20);addFx({k:'sbline',x:x0,y:y0-10,tx:P.x,ty:P.y-10,c:E.col,c2:E.c2,dur:.25});dealDmg(m,dmg/2.4,0,200,{stun:.4},src);tone(1600+i*80,.06,'square',.03,-900)}after(.09,go)};P.di=Math.max(P.di||0,.8);go()}
  else{let n=0,x=P.x,y=P.y;const iv=setInterval(()=>{if(n++>=10){clearInterval(iv);return}x+=fx*45;y+=fy*34;circHit(x,y,80,dmg/8,160,{},src);addFx({k:'sbring',x,y,r:90,c:E.col,c2:E.c2,dur:.35});sbParts(x,y,6,E,200)},70)}
  doCallout(E.sk[1][0].toUpperCase(),E.col);return true}
 if(a.k==='sb3'){if(e==='water'){const c=aimPt(380);P.x=c.x;P.y=c.y;circHit(c.x,c.y,180,dmg,500,{stun:.6},src);addFx({k:'sbring',x:c.x,y:c.y,r:220,c:E.col,c2:E.c2,dur:.5});addFx({k:'sbline',x:c.x,y:c.y-500,tx:c.x,ty:c.y,c:E.col,c2:E.c2,dur:.4})}
  else if(e==='flame'){arcHit(P.x,P.y,face,240,1.1,dmg,600,{burn:4},src);for(let k=1;k<=5;k++)addFx({k:'sbring',x:P.x+fx*k*45,y:P.y+fy*k*34,r:50+k*14,c:E.col,c2:E.c2,dur:.5});sbParts(P.x+fx*120,P.y+fy*90,30,E,400)}
  else if(e==='thunder'){for(let k=0;k<8;k++){const x=P.x+R(-240,240),y=P.y+R(-170,170);after(k*.06,()=>{circHit(x,y,70,dmg/4,200,{stun:.5},src);addFx({k:'sbline',x:x+R(-30,30),y:y-500,tx:x,ty:y,c:E.col,c2:E.c2,dur:.25})})}}
  else if(e==='wind'){circHit(P.x,P.y,260,dmg,900,{},src);addFx({k:'sbring',x:P.x,y:P.y,r:300,c:E.col,c2:E.c2,dur:.6})}
  else{addFx({k:'sbmist',x:P.x,y:P.y,r:200,dur:1.2});for(let k=0;k<10;k++)after(k*.07,()=>{const b=R(0,6.28);circHit(P.x+Math.cos(b)*80,P.y+Math.sin(b)*60,110,dmg/7,80,{},src);addFx({k:'sbarc',x:P.x+Math.cos(b)*60,y:P.y+Math.sin(b)*45-10,a:b,r:60,sp:1.2,c:E.col,c2:E.c2,dur:.25})})}
  shake=Math.max(shake,10);doCallout(E.sk[2][0].toUpperCase(),E.col);return true}
 if(a.k==='sbult'){if(!startKitCine('sbult',3,{dmg,src,r:a.r,e}))return false;return true}
 return _r.apply(this,arguments)}}
VIS3.sbw=(p,a)=>{const E=SB_EL[sbEl()];g.save();g.globalCompositeOperation='lighter';g.translate(p.x,p.y);g.rotate(a);g.strokeStyle=E.col;g.lineWidth=10;g.lineCap='round';g.beginPath();g.arc(-10,0,p.r*.8,-1.1,1.1);g.stroke();g.strokeStyle=E.c2;g.lineWidth=3;g.beginPath();g.arc(-10,0,p.r*.75,-.9,.9);g.stroke();g.restore()};
/* M1 trail in the element's color */
{const _r=runAct2;runAct2=function(a,id,dmgBase,src,face){const r=_r.apply(this,arguments);try{if(id==='spiritblade'&&a&&a.k==='melee'){const E=SB_EL[sbEl()];addFx({k:'sbarc',x:P.x,y:P.y-10,a:face,r:70,sp:1.1,w:10,c:E.col,c2:E.c2,dur:.25})}}catch(e){}return r}}
/* element ultimate cutscene */
function drawSbult(){const c=cine,t=c.t,cx=W/2,cy=H/2,S=Math.min(W,H)/600,E=SB_EL[c.e]||SB_EL.water;g.fillStyle=`rgba(5,5,12,${Math.min(.9,t*3)})`;g.fillRect(0,0,W,H);
 g.save();g.globalCompositeOperation='lighter';const q=Math.min(1,t/1.8);
 if(c.e==='water'||c.e==='flame'||c.e==='wind'){for(let k=0;k<60;k++){const u=k/60,a=u*6.283*2+t*2.4,r=(80+u*220)*S*q;const x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r*.55;g.fillStyle=k%3?E.col:E.c2;g.globalAlpha=.8*(1-u*.5);g.beginPath();g.arc(x,y,(14-u*8)*S,0,6.28);g.fill()}g.globalAlpha=1}
 else if(c.e==='thunder'){for(let k=0;k<6;k++){let x=cx+R(-W*.4,W*.4),y=0;g.strokeStyle=E.col;g.lineWidth=4*S;g.beginPath();g.moveTo(x,y);while(y<H){x+=R(-40,40);y+=R(30,70);g.lineTo(x,y)}g.stroke()}if(t>1.5&&t<1.7){g.fillStyle='#fff';g.fillRect(0,0,W,H)}}
 else{g.fillStyle='rgba(230,235,255,.25)';for(let k=0;k<20;k++){g.beginPath();g.arc(cx+Math.sin(k*3+t)*W*.4,cy+Math.cos(k*2+t)*H*.3,90*S,0,6.28);g.fill()}g.fillStyle='rgba(255,255,255,.85)';g.beginPath();g.arc(cx,cy-120*S,60*S,0,6.28);g.fill()}
 if(t>1.8){const p=(t-1.8)/1.2;for(let k=0;k<14;k++){const b=k/14*6.283+p;g.strokeStyle=E.c2;g.lineWidth=5*S*(1-p)+1;g.beginPath();g.moveTo(cx+Math.cos(b)*40*S,cy+Math.sin(b)*30*S);g.lineTo(cx+Math.cos(b)*W*p,cy+Math.sin(b)*H*.7*p);g.stroke()}}
 g.restore();kcap(E.sk[3][0].toUpperCase(),'',.3,2.2,E.col);if(t>2.6){g.fillStyle=`rgba(255,255,255,${(t-2.6)/.4})`;g.fillRect(0,0,W,H)}
 const bh=H*.1*Math.min(1,t*4,(c.dur-t)*4);g.fillStyle='#000';g.fillRect(0,0,W,bh);g.fillRect(0,H-bh,W,bh)}
{const _uk=upKitCine;upKitCine=function(dt){if(cine&&cine.kind==='sbult'){const c=cine;cam.zk=1;c.m.x=P.x;c.m.y=P.y;if(c.t>.1&&kOnce('s0'))tone(200,1.6,'sine',.05,120);if(c.t>1.8&&kOnce('s1')){SND3.boom();SND4.roar()}
  if(c.t+dt>=c.dur&&kOnce('send')){const cc=c,x=P.x,y=P.y;setTimeout(()=>{if(cc.spect)return;for(const m of targets())if(!m.dead&&D(m.x,m.y,x,y)<cc.r+(m.r||20))dealDmg(m,cc.dmg,Math.atan2(m.y-y,m.x-x),700,{stun:1},cc.src);const E=SB_EL[cc.e];addFx({k:'sbring',x,y,r:cc.r,c:E.col,c2:E.c2,dur:.8});addFx({k:'shock',x,y,r:cc.r,dur:.6});shake=24;flash=.6},30)}}_uk(dt)}}
{const _dk=drawKitCine;drawKitCine=function(){if(cine&&cine.kind==='sbult')return drawSbult();_dk()}}
/* admin: quick test buttons */
{const _sa=showAdmin;showAdmin=function(){_sa.apply(this,arguments);try{if(ADM.tester)return;pn.insertAdjacentHTML('beforeend',`<h3>🏯 Endless Castle</h3><div style="display:flex;flex-wrap:wrap;gap:6px"><button class="btn alt" data-c="admCsGo">Start boss rush</button><button class="btn alt" data-c="admCsSkip">Skip current room</button><button class="btn alt" data-c="admSb">Give Spirit Blade</button><button class="btn alt" data-c="admCsGate">Go to the gate</button></div>`)}catch(e){}}}
Object.assign(CMD,{admCsGo:()=>{CMD.close();if(save.lv<CSL_LV)save.lv=CSL_LV;CMD.csGo()},admCsSkip:()=>{if(CR&&CR.m){CR.m.hp=0;kill(CR.m)}},admSb:()=>{if(!save.own.includes('spiritblade'))save.own.push('spiritblade');save.eq.sword='spiritblade';store();notify('⚔️','Spirit Blade added','#4fb8ff')},admCsGate:()=>{CMD.close();const I=IS[0];P.sail=0;tpTo(I.c[0]+210,I.c[1]-80)}});
if(typeof ADM_MAP!=='undefined')ADM_MAP.unshift([/Castle/,'bosses']);
/* fix: no island-arrival cutscene in the castle, and never leave the game stuck in cutscene mode */
{const _sp=csSpawn;csSpawn=function(){if(save.vx)save.vx['i'+CSL.id]=1;if(cine&&(cine.k==='vx'||cine.k==='intro')){cine=null;document.body.classList.remove('cin');P.di=0}return _sp.apply(this,arguments)}}
setInterval(()=>{if(!cine&&document.body.classList.contains('cin')){document.body.classList.remove('cin');if(P.di>1)P.di=0}},300);
/* v97: a Castle Gatekeeper on every island */
{const free=(x,y)=>!npcs.some(n=>D(n.x,n.y,x,y)<110);
if(0)IS.forEach((I,i)=>{if(i===0||I.secret||I.raid||I.castle||!I.npc)return;const id='csgate'+i;NPC[id]=NPC.csgate;
  let ok=0;for(const [dx,dy] of [[210,-120],[-210,-120],[210,120],[-210,120],[0,-200],[0,200],[300,0],[-300,0]]){const p=npcSpot(I,dx,dy);if(p&&free(p.x,p.y)){addNpc(id,I,dx,dy);ok=1;break}}
  if(!ok)addNpc(id,I,210,-120)})}
{const _on=openNpc;openNpc=function(n){if(n&&/^csgate\d+$/.test(n.id)){curNpc=n;return showGate()}return _on(n)}}
