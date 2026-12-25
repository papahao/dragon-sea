/* Dragon Sea — v107: Wyrmfang Cannon, the strongest gun */
ITEMS.wyrmfang={type:'gun',name:'Wyrmfang Cannon',rar:'mythic',col:'#ff5a2a',b:36,cd:.42,boss:'cataclysm',el:'fire',
 desc:"Carved from Ignivar's own fang. Its jaws breathe real dragonfire — the strongest gun on the seas.",
 m1:{k:'proj',spd:980,r:12,d:1.15,life:.7,vis:'orb',eff:{burn:1},col:'#ff7a2a',wyrmf:1},
 sk:[{n:'Dragon Breath',cd:7,m:0,desc:'Breathe a sweeping cone of dragonfire for 1.5 seconds. Aim to sweep it across enemies.',a:[{k:'wbreath',d:.42,col:'#ff6a2a'}]},
     {n:'Wyrm Bolt',cd:11,m:10,desc:'Fire a blazing dragon that hunts the nearest enemy and explodes in a huge firestorm.',a:[{k:'wbolt',d:7.5,col:'#ffd23a'}]}]};
GART.wyrmfang={sh:'wyrm',body:'#8a1a12',metal:'#f2c14e',acc:'#ff5a2a',fl:'#ffb347',glow:'#ff5a2a'};
addEventListener('load',()=>{if(typeof ZH==='function'&&ZH()){const w=ITEMS.wyrmfang;w.name='龍牙砲';w.desc='用 Ignivar 自己的龍牙雕成。它的龍口會吐出真正的龍焰 —— 海上最強的槍。';w.sk[0].n='巨龍吐息';w.sk[0].desc='噴出一道橫掃的龍焰，持續 1.5 秒。瞄準就能把火焰掃過敵人。';w.sk[1].n='飛龍彈';w.sk[1].desc='射出一條燃燒的火龍，會追蹤最近的敵人，然後爆炸成巨大的火焰風暴。';w.m1d='🔥 龍焰彈：快速的火球，會燒傷敵人。';
 Object.assign(ZHD,{'DRAGON BREATH':'巨龍吐息','WYRM BOLT':'飛龍彈','Wyrmfang Cannon':'龍牙砲','Wyrmfang Cannon dropped!':'龍牙砲掉落了！'})}});
/* the gun model: a dragon head with glowing jaws */
{const _gm=gunModel;gunModel=function(id,X,t,firing){const A=GART[id];if(!A||A.sh!=='wyrm')return _gm.apply(this,arguments);X=X||g;t=t??T;
  const C=(x,y,r,c)=>{X.fillStyle=c;X.beginPath();X.arc(x,y,Math.max(0,r),0,6.28);X.fill()},open=firing?1:.25+.15*Math.sin(t*4);
  X.save();X.globalAlpha=.28+.14*Math.sin(t*5);X.fillStyle='#ff5a2a';X.beginPath();X.ellipse(20,0,26,11,0,0,6.28);X.fill();X.restore();
  X.fillStyle='#5a1008';X.fillRect(2,0,7,9);X.fillStyle=A.metal;X.fillRect(2,7,7,2);
  X.fillStyle=A.body;X.beginPath();X.moveTo(5,-6);X.lineTo(24,-7);X.lineTo(24,5);X.lineTo(5,5);X.closePath();X.fill();
  for(let i=0;i<4;i++){X.fillStyle=i%2?'#a82a18':'#6a140c';X.beginPath();X.moveTo(8+i*4,-6);X.lineTo(10+i*4,-11-(i%2)*2);X.lineTo(12+i*4,-6);X.fill()}
  X.fillStyle=A.metal;X.fillRect(6,-2,18,2);
  X.save();X.translate(24,-2);X.fillStyle=A.body;X.beginPath();X.moveTo(0,-5);X.lineTo(14,-4-open*3);X.lineTo(16,-1-open*2);X.lineTo(0,0);X.fill();
  X.beginPath();X.moveTo(0,1);X.lineTo(15,2+open*3);X.lineTo(12,5+open*2);X.lineTo(0,5);X.fill();
  X.fillStyle='#fff3d0';for(let i=0;i<3;i++){X.beginPath();X.moveTo(4+i*4,-1-open*1.5);X.lineTo(5.5+i*4,1-open);X.lineTo(7+i*4,-1-open*1.5);X.fill()}
  X.fillStyle=A.metal;X.beginPath();X.moveTo(2,-5);X.lineTo(-3,-11);X.lineTo(5,-6);X.fill();C(6,-3,1.6,'#ffe27a');C(6,-3,.7,'#2a0a04');
  const gl=X.createRadialGradient(14,0.5,0,14,0.5,7+open*5);gl.addColorStop(0,'rgba(255,250,200,.95)');gl.addColorStop(.4,'rgba(255,150,40,.7)');gl.addColorStop(1,'rgba(255,60,20,0)');X.fillStyle=gl;X.beginPath();X.arc(14,.5,7+open*5,0,6.28);X.fill();X.restore();
  if(firing){for(let i=0;i<5;i++){const b=(i-2)*.35;X.strokeStyle=i%2?'#ffd23a':'#ff5a2a';X.lineWidth=2;X.beginPath();X.moveTo(42,-1);X.lineTo(52+Math.cos(b)*6,-1+Math.sin(b)*10);X.stroke()}C(44,-1,6,'rgba(255,240,180,.85)')}
  return true}}
/* skills */
const WYB=[];let wyFl=0;
function wyFlame(x,y,a,s){for(let i=0;i<2;i++){const aa=a+R(-.3,.3),sp=R(.5,1)*s;part(x,y,Math.cos(aa)*sp,Math.sin(aa)*sp-20,.45,pick(['#ff5a2a','#ff9a2a','#ffd23a','#fff3b0']),R(5,11))}}
{const _r2=runAct2;runAct2=function(a,id,dmgBase,src,face,col){if(a.k==='wbreath'){const dmg=(a.d||0)*dmgBase;doCallout(L('DRAGON BREATH','巨龍吐息'),'#ff6a2a');try{SFX.roar()}catch(e){}shake=Math.max(shake,8);flash=Math.max(flash,.12);
   for(let i=0;i<15;i++)after(i*.1,()=>{if(P.dead)return;const f=P.face,x=P.x+Math.cos(f)*30,y=P.y-6+Math.sin(f)*30;arcHit(P.x,P.y,f,290,.75,dmg,70,{burn:2},src);
    for(let k=0;k<7;k++){const d=R(20,280),aa=f+R(-.36,.36);part(P.x+Math.cos(aa)*d*.3,P.y-6+Math.sin(aa)*d*.3,Math.cos(aa)*R(380,620),Math.sin(aa)*R(380,620),.42,pick(['#ff4a1a','#ff8a2a','#ffc83a','#fff0b0']),R(7,15))}
    if(i%3===0)ring(x+Math.cos(f)*150,y+Math.sin(f)*150,60,'#ff8a2a',.25);shake=Math.max(shake,3)});return true}
  if(a.k==='wbolt'){const dmg=(a.d||0)*dmgBase;doCallout(L('WYRM BOLT','飛龍彈'),'#ffd23a');try{SFX.roar()}catch(e){}flash=Math.max(flash,.18);shake=Math.max(shake,10);ring(P.x,P.y,90,'#ffd23a',.3);
   const p={x:P.x+Math.cos(face)*24,y:P.y-6+Math.sin(face)*24,vx:Math.cos(face)*520,vy:Math.sin(face)*520,a:face,r:24,dmg,kb:420,hit:new Set(),life:1.7,l0:1.7,boom:240,eff:{burn:3,stun:.4},vis:'orb',col:'#ffb347',own:1,src,el:'fire',wyrm:1};proj.push(p);WYB.push(p);return true}
  return _r2.apply(this,arguments)}}
/* trails, homing and the big explosion */
{const _uf=upFx;upFx=function(dt){_uf.apply(this,arguments);
  for(const p of proj){if(!p.own||!p.src||p.src.id!=='wyrmfang')continue;if(p.wyrm){const tg=targets().filter(m=>!m.dead).sort((a,b)=>D(a.x,a.y,p.x,p.y)-D(b.x,b.y,p.x,p.y))[0];if(tg&&D(tg.x,tg.y,p.x,p.y)<900){const want=Math.atan2(tg.y-p.y,tg.x-p.x);let d=want-p.a;d=Math.atan2(Math.sin(d),Math.cos(d));p.a+=Math.max(-5*dt,Math.min(5*dt,d));const s=Math.min(900,Math.hypot(p.vx,p.vy)+500*dt);p.vx=Math.cos(p.a)*s;p.vy=Math.sin(p.a)*s}
    p.wx=p.x;p.wy=p.y;for(let i=0;i<4;i++)wyFlame(p.x-p.vx*.02,p.y-p.vy*.02,p.a+Math.PI,R(80,200));if(Math.random()<.35)ring(p.x,p.y,30,'#ffd23a',.15)}
   else if(Math.random()<.7)wyFlame(p.x,p.y,Math.atan2(-p.vy,-p.vx),R(40,110))}
  for(let i=WYB.length-1;i>=0;i--){const p=WYB[i];if(proj.includes(p))continue;WYB.splice(i,1);const x=p.wx||p.x,y=p.wy||p.y;
   shake=Math.max(shake,16);flash=Math.max(flash,.3);ring(x,y,260,'#ff5a2a',.6);ring(x,y,170,'#ffd23a',.45);ring(x,y,80,'#ffffff',.3);HSTOP=Math.max(HSTOP||0,.06);
   for(let k=0;k<46;k++){const aa=R(0,6.283),s=R(160,560);part(x,y,Math.cos(aa)*s,Math.sin(aa)*s-60,R(.5,1),pick(['#ff4a1a','#ff8a2a','#ffc83a','#fff0b0','#ffffff']),R(6,14))}
   for(let k=0;k<6;k++){const aa=k/6*6.283;after(.08+k*.05,()=>{ring(x+Math.cos(aa)*120,y+Math.sin(aa)*120,50,'#ff8a2a',.35)})}
   arcHit(x,y,0,300,Math.PI*2,p.dmg*.35,500,{burn:3},p.src)}}}
/* a dragon-shaped glow around the Wyrm Bolt */
{const _dw=drawWorld;drawWorld=function(){_dw.apply(this,arguments);for(const p of WYB){if(!vis(p.x,p.y,120))continue;g.save();g.globalCompositeOperation='lighter';g.translate(p.x,p.y);g.rotate(p.a);
  const gr=g.createRadialGradient(0,0,4,0,0,46);gr.addColorStop(0,'rgba(255,250,210,.95)');gr.addColorStop(.35,'rgba(255,160,40,.75)');gr.addColorStop(1,'rgba(255,60,20,0)');g.fillStyle=gr;g.beginPath();g.arc(0,0,46,0,6.283);g.fill();
  g.fillStyle='rgba(255,200,80,.9)';g.beginPath();g.moveTo(30,0);g.lineTo(10,-14);g.lineTo(-6,-6);g.lineTo(-40,-10+Math.sin(T*20)*6);g.lineTo(-24,0);g.lineTo(-40,10-Math.sin(T*20)*6);g.lineTo(-6,6);g.lineTo(10,14);g.closePath();g.fill();
  g.fillStyle='#fff';g.beginPath();g.arc(16,-4,2.4,0,6.283);g.arc(16,4,2.4,0,6.283);g.fill();g.restore()}}}
/* drop: Ignivar the Cataclysm, 20% — guaranteed by the 5th win */
{const _bl=bossLoot;bossLoot=function(m){_bl.apply(this,arguments);try{if(m.t!=='cataclysm'||save.own.includes('wyrmfang'))return;save.wyrmK=(save.wyrmK||0)+1;
  if(Math.random()<.2||save.wyrmK>=3){wyGive()}else{notify('🐉',L(`Wyrmfang Cannon: ${save.wyrmK}/3 wins (it can drop any time, and it's guaranteed by win 3)`,`龍牙砲：${save.wyrmK}/3 勝（隨時可能掉落，第 3 勝一定會得到）`),'#ff7a2a')}wyDesc();store()}catch(e){console.warn(e)}}}
function wyGive(){if(save.own.includes('wyrmfang'))return;save.own.push('wyrmfang');if(!save.eq.gun)save.eq.gun='wyrmfang';banner(L('🐉 Wyrmfang Cannon!','🐉 龍牙砲！'),L('Mythic Gun · added to your Bag','神話 槍 · 已放進背包'));doCallout(L('WYRMFANG CANNON','龍牙砲'),'#ff7a2a');shake=Math.max(shake,12);try{SFX.quest()}catch(e){}store()}
function wyDesc(){const w=ITEMS.wyrmfang,k=Math.min(3,save.wyrmK||0),own=save.own&&save.own.includes('wyrmfang');w.desc=L("Carved from Ignivar's own fang. Its jaws breathe real dragonfire."+(own?'':` Drops from Ignivar, the Cataclysm (Ember Peak): ${k}/3 wins, guaranteed by win 3.`),'用 Ignivar 自己的龍牙雕成，龍口會吐出真正的龍焰。'+(own?'':`由災厄之龍 Ignivar（熔岩峰）掉落：${k}/3 勝，第 3 勝一定得到。`))}
ITEMS.wyrmfang.b=40;
addEventListener('load',()=>setTimeout(()=>{try{save.wyrmK=Math.max(save.wyrmK||0,save.catWins||0);if((save.catWins||0)>=3&&!save.own.includes('wyrmfang'))wyGive();wyDesc()}catch(e){console.warn(e)}},2500));
/* admin: give it */
CMD.admWyrm=()=>{if(!save.own.includes('wyrmfang'))save.own.push('wyrmfang');save.eq.gun='wyrmfang';save.mast.wyrmfang=Math.max(save.mast.wyrmfang||0,10);setSlot(SLOTS.indexOf('gun'));store();notify('🐉',L('Wyrmfang Cannon equipped','已裝備龍牙砲'),'#ff7a2a')};
{const _sa=showAdmin;showAdmin=function(){_sa.apply(this,arguments);setTimeout(()=>{try{if(menu!=='admin'||document.getElementById('admWyrmR'))return;const h=[...pn.querySelectorAll('h3')].find(e=>/^Items$/.test(e.textContent.trim()));const html=`<div class="row" id="admWyrmR"><div><b>🐉 Wyrmfang Cannon</b><small>Mythic gun, 40 damage</small></div><button class="btn" data-c="admWyrm">Give & equip</button></div>`;if(h)h.insertAdjacentHTML('afterend',html)}catch(e){}},0)}}
