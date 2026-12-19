/* Dragon Sea v19 — Raid 2: The Void Rift */
TRINK.voidtrophy=['Void Rift Trophy','Proof you closed the Void Rift','#b88aff'];
const VOID_I=(()=>{const I={id:IS.length,name:'The Void Rift',min:40,lv:'Raid · Lv 40',secret:1,raid:'void',world:0,c:[17500,-200],sea:'#120820',sand:'#2a1a3a',grass:'#1a0f2a',grass2:'#24143a',deco:'none',npc:[],spawn:[],chest:[],dig:[],land:[],sh:[[0,0,640,470]]};
 I.S=I.sh.map(s=>[I.c[0]+s[0],I.c[1]+s[1],s[2],s[3]]);const s=I.S[0];I.bb=[s[0]-s[2],s[1]-s[3],s[0]+s[2],s[1]+s[3]];IS.push(I);return I})();
RAID_I.raid='sky';
const VC={x:VOID_I.c[0],y:VOID_I.c[1]};const RIFT=ptOn(IS[7],0,2.3,.55);const KEEPER={x:RIFT.x-70,y:RIFT.y+20};
RDEF.sky.gate=GATE;
RDEF.void={k:'void',name:'The Void Rift',I:VOID_I,c:VC,gate:RIFT,waves:[[['vwraith',3],['sknight',2]],[['vwraith',4],['sknight',3]]],b1:['shade1','shade2'],b2:['nyxar'],w:'Void Wraiths & Shadow Knights',cd:'voidCd',clr:'voidClears',trophy:'voidtrophy',awk:0,final:'Nyxar is banished!'};
Object.assign(EN,{
 vwraith:{ab:'Phases out of reach and fires void bolts.',n:'Void Wraith',lv:40,spd:100,r:17,rng:300,cd:1.4,sp:'phase',spcd:5,shot:'spirit',hpx:1.6,world:1,raid:1},
 sknight:{ab:'Its shield blocks most hits from the front. Slams the ground.',n:'Shadow Knight',lv:40,spd:90,r:20,rg:34,cd:1.2,sp:'slam',spcd:6,shield:1,hpx:2,world:1,raid:1},
 shade1:{ab:'Twin of Penumbra. Void bolts, blink strikes and cracks in the ground.',n:'Umbra',title:'Raid Guardians · The Twin Shades',lv:41,spd:120,r:40,rg:50,cd:1.2,boss:1,world:1,raid:1,hpx:11,moves:['vbolts','sblink','fissure','sblink']},
 shade2:{ab:'Twin of Umbra. Void bolts, blink strikes and black holes.',n:'Penumbra',title:'Raid Guardians · The Twin Shades',lv:41,spd:120,r:40,rg:50,cd:1.2,boss:1,world:1,raid:1,hpx:11,moves:['sblink','vbolts','blackhole','vbolts']},
 nyxar:{ab:'Black holes, sweeping void beams, a darkness phase and wraith summons.',n:'Nyxar, the Void King',title:'Raid Boss · Ruler of the Rift',lv:44,spd:110,r:54,rg:64,cd:1.1,boss:1,world:1,raid:1,hpx:34,moves:['blackhole','vbeam','darkness','vbolts','summon','vbeam'],summon:'vwraith'}});
Object.assign(BMN,{vbolts:'Void bolts!',sblink:'Shadow blink!',blackhole:'Black hole!',vbeam:'Void beam!',darkness:'Darkness falls!'});
Object.assign(BSFX,{vbolts:()=>elSfx('shadow','sk'),sblink:()=>elSfx('shadow','ult'),blackhole:()=>{SFX2.abyss(1.4)},vbeam:()=>elSfx('shadow','ult'),darkness:()=>{SND4.roar()}});
function voidMove(m,mv,a){const dm=m.dmg;switch(mv){
 case'vbolts':{for(let w=0;w<3;w++)after(w*.3,()=>{if(m.dead)return;const b=Math.atan2(P.y-m.y,P.x-m.x);for(let i=-3;i<=3;i++)eShoot(m,b+i*.16,'spirit',360,.65,{weak:2})});m.hold=1;return 1}
 case'sblink':{m.phaseT=.5;after(.45,()=>{if(m.dead)return;const b=R(0,6.28);m.x=P.x+Math.cos(b)*80;m.y=P.y+Math.sin(b)*60;const c=Math.atan2(P.y-m.y,P.x-m.x);hz({k:'cone',x:m.x,y:m.y,r:190,a:c,w:.75,warn:.35,dmg:dm*1.15,col:'#b88aff',eff:{weak:3}})});m.hold=1;return 1}
 case'blackhole':{const px=P.x,py=P.y;eZone(px,py,170,3,dm*.15,{pull:[px,py],slow:1},'#2a0a4a',{el:'whirl'});hz({k:'c',x:px,y:py,r:110,warn:2.6,dmg:dm*1.7,col:'#8a4ad8',eff:{stun:.8},big:1});m.hold=.8;return 1}
 case'vbeam':for(let i=0;i<6;i++)hz({k:'cone',x:m.x,y:m.y,r:540,a:a-1.2+i*.48,w:.18,warn:.45+i*.22,dmg:dm*1.15,col:'#8a4ad8',eff:{slow:1.5}});m.hold=1.9;return 1;
 case'darkness':inkT=3.5;for(let i=0;i<8;i++)after(.4+i*.2,()=>hz({k:'c',x:P.x+R(-140,140),y:P.y+R(-110,110),r:56,warn:.7,dmg:dm*.9,col:'#3a1a5a',eff:{weak:2}}));m.hold=1;return 1}
 return 0}
{const old=duelMove;duelMove=(m,mv,a)=>voidMove(m,mv,a)||old(m,mv,a)}
/* gate keeper interaction */
const _secNear9=secretNear;secretNear=function(c){_secNear9(c);if(!P.sail&&!P.dead&&D(P.x,P.y,KEEPER.x,KEEPER.y)<90)c.unshift({k:'vraid',label:'Talk to the Rift Keeper',s:'Talk'})};
const _secAct9=secretAct;secretAct=function(n){if(n.k==='vraid'){voidGate();return 1}return _secAct9(n)};
function voidGate(){const lv=save.lv>=40,cd=raidCdLeft('void'),ok=lv&&!cd;
 open(`<h2>🌀 The Void Rift</h2><p><i>"The rift is tearing wider. Nyxar, the Void King, waits on the other side. Close it, if you can."</i> — Rift Keeper</p>
 <p>${lv?'✔':'✘'} Level 40 <span style="opacity:.7">(you are ${save.lv})</span>${cd?`<br>✘ Recovering from your last attempt: ${Math.ceil(cd)}s`:''}</p>
 <p style="opacity:.85">3 stages: Void Wraiths &amp; Shadow Knights (2 waves) → The Twin Shades (two bosses at once) → Nyxar, the Void King. If you die, the raid ends.<br>Guaranteed drops: 🔫 <b>Eclipse Cannon</b> from the Twin Shades, ⚔️ <b>Voidreaver</b> from Nyxar. Plus 30,000 coins${save.trink&&save.trink.voidtrophy?'':' and the Void Rift Trophy'}. Cleared ${save.voidClears||0} times.</p>
 <div class="acts"><button class="btn ${ok?'':'alt'}" data-c="voidEnter" ${ok?'':'disabled'}>${lv?(cd?'Not ready':'Enter the Rift'):'Level 40 required'}</button><button class="btn alt" data-c="close">Leave</button></div>`,'vraid')}
Object.assign(RAID_CMD,{voidEnter:()=>raidStart(false,'void'),bossList:()=>showBosses()});
/* drawing */
const _drawSea9=drawSea;drawSea=function(){if(D(cam.x,cam.y,VC.x,VC.y)>2600){_drawSea9();return}g.fillStyle='#0a0414';g.fillRect(VX0-50,VY0-50,VX1-VX0+100,VY1-VY0+100);seed=91;
 for(let i=0;i<8;i++){const x=VC.x-1600+rnd()*3200,y=VC.y-1200+rnd()*2400,r=300+rnd()*400;const gr=g.createRadialGradient(x,y,10,x,y,r);gr.addColorStop(0,`rgba(${100+rnd()*80},40,${160+rnd()*80},.35)`);gr.addColorStop(1,'rgba(40,10,80,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,6.28);g.fill()}
 for(let i=0;i<140;i++){const x=VC.x-1800+rnd()*3600,y=VC.y-1400+rnd()*2800;g.globalAlpha=.4+.4*Math.sin(T*2+i);C(x,y,1+rnd()*1.6,'#e8e0ff')}g.globalAlpha=1;
 for(let i=0;i<10;i++){const b=T*.1+i*.63,x=VC.x+Math.cos(b)*(800+i*60),y=VC.y+Math.sin(b)*(560+i*40);g.fillStyle='#24143a';g.beginPath();g.moveTo(x-40,y);g.lineTo(x-20,y-24);g.lineTo(x+30,y-18);g.lineTo(x+44,y+6);g.lineTo(x,y+40);g.closePath();g.fill()}};
const _drawIsl9=drawIsland;drawIsland=function(I){if(I.raid!=='void'){_drawIsl9(I);return}const x=I.c[0],y=I.c[1],s=I.S[0];
 g.fillStyle='#1a0f2a';g.beginPath();for(let i=0;i<20;i++){const b=i/20*6.28,r2=1+(i%3)*.04;g.lineTo(x+Math.cos(b)*s[2]*r2,y+Math.sin(b)*s[3]*r2)}g.closePath();g.fill();
 g.fillStyle='#120820';g.beginPath();g.moveTo(x-s[2]*.9,y+s[3]*.4);g.lineTo(x-s[2]*.3,y+s[3]*1.5);g.lineTo(x,y+s[3]*1.9);g.lineTo(x+s[2]*.3,y+s[3]*1.45);g.lineTo(x+s[2]*.9,y+s[3]*.4);g.closePath();g.fill();
 E(x,y,RAID_R+20,(RAID_R+20)*.72,'#2a1a3a');E(x,y,RAID_R,RAID_R*.72,'#24143a');g.strokeStyle=`rgba(184,138,255,${.5+.3*Math.sin(T*2)})`;g.lineWidth=3;for(const k of[.95,.6]){g.beginPath();g.ellipse(x,y,RAID_R*k,RAID_R*k*.72,0,0,6.28);g.stroke()}
 seed=44;g.lineWidth=2;for(let i=0;i<12;i++){let px=x,py=y,b=rnd()*6.28;g.beginPath();g.moveTo(px,py);for(let k=0;k<5;k++){b+=rnd()-.5;px+=Math.cos(b)*70;py+=Math.sin(b)*50;g.lineTo(px,py)}g.stroke()}
 const gr=g.createRadialGradient(x,y,4,x,y,90);gr.addColorStop(0,'rgba(255,255,255,.8)');gr.addColorStop(.3,'rgba(184,138,255,.6)');gr.addColorStop(1,'rgba(60,20,120,0)');g.fillStyle=gr;g.beginPath();g.ellipse(x,y,90,62,0,0,6.28);g.fill();
 for(let i=0;i<6;i++){const b=i/6*6.28+.3,px=x+Math.cos(b)*RAID_R*.92,py=y+Math.sin(b)*RAID_R*.92*.72;shd(px,py+4,14,5);g.fillStyle='#8a4ad8';g.beginPath();g.moveTo(px-12,py);g.lineTo(px-4,py-60-(i%2)*20);g.lineTo(px+6,py-44);g.lineTo(px+12,py);g.closePath();g.fill();g.fillStyle='#d8c0ff';g.beginPath();g.moveTo(px-4,py-60-(i%2)*20);g.lineTo(px+2,py);g.lineTo(px-6,py);g.fill()}};
function drawRiftGate(x,y){shd(x,y+8,60,12);g.save();g.translate(x,y-60);for(let i=0;i<5;i++){g.strokeStyle=['#2a0a4a','#5a2a9a','#8a4ad8','#b88aff','#ffffff'][i];g.lineWidth=10-i*1.5;g.beginPath();g.ellipse(0,0,46-i*7,64-i*9,0,T*(1+i*.4),T*(1+i*.4)+5);g.stroke()}const gr=g.createRadialGradient(0,0,2,0,0,40);gr.addColorStop(0,'#000');gr.addColorStop(1,'rgba(60,20,120,.4)');g.fillStyle=gr;g.beginPath();g.ellipse(0,0,30,44,0,0,6.28);g.fill();g.restore();
 for(let i=0;i<3;i++){const b=T*2+i*2.1;C(x+Math.cos(b)*60,y-60+Math.sin(b)*70,4,'#b88aff')}if(Math.random()<.3)part(x+R(-30,30),y-R(20,110),R(-20,20),-30,.8,pick(['#b88aff','#ffffff','#5a2a9a']),3)}
function drawKeeper(x,y){shd(x,y+14,12,4);g.fillStyle='#2a1a4a';g.beginPath();g.moveTo(x-14,y+16);g.lineTo(x,y-26);g.lineTo(x+14,y+16);g.closePath();g.fill();C(x,y-14,9,'#140a24');C(x-3,y-15,1.8,'#b88aff');C(x+3,y-15,1.8,'#b88aff');g.strokeStyle='#8a4ad8';g.lineWidth=3;g.beginPath();g.moveTo(x-14,y+16);g.lineTo(x-16,y-26);g.stroke();C(x-16,y-30,6,'#b88aff');label(x,y-38,'Rift Keeper','#b88aff',11);if(save.lv>=40&&!RAID)label(x,y-52,'!','#b88aff',18)}
const _drawSec9=drawSecrets;drawSecrets=function(){_drawSec9();if(vis(RIFT.x,RIFT.y,200)){drawRiftGate(RIFT.x,RIFT.y);drawKeeper(KEEPER.x,KEEPER.y);label(RIFT.x,RIFT.y+24,'Void Rift · Lv 40','#b88aff',12)}};
function drawVoidMob(m,x,y,f,bb){const t=m.t,ph=m.phaseT>0?.35:1;g.globalAlpha=ph;
 if(t==='vwraith'){const yy=y-8+Math.sin(T*3+m.bob)*4;g.fillStyle=f('#3a1a5a');g.beginPath();g.moveTo(x-14,yy+16);g.quadraticCurveTo(x-16,yy-20,x,yy-24);g.quadraticCurveTo(x+16,yy-20,x+14,yy+16);for(let i=0;i<4;i++)g.lineTo(x+14-i*9,yy+10+(i%2)*8);g.closePath();g.fill();C(x,yy-12,8,'#0a0414');C(x-3,yy-13,2,'#d8c0ff');C(x+3,yy-13,2,'#d8c0ff')}
 else if(t==='sknight'){shd(x,y+14,14,4);E(x,y+2+bb,14,16,f('#24143a'));C(x,y-14+bb,10,f('#3a2a5a'));g.fillStyle='#b88aff';g.fillRect(x-6,y-16+bb,12,3);const fx=Math.cos(m.face);g.fillStyle=f('#5a2a9a');rr(x+fx*14-6,y-12+bb,12,26,4);g.fill();g.strokeStyle='#d8c0ff';g.lineWidth=2;g.stroke()}
 else if(t==='shade1'||t==='shade2'){const c=t==='shade1'?'#8a4ad8':'#2fbfaf',yy=y-20+bb;shd(x,y+20,36,10);for(let i=3;i>0;i--){g.globalAlpha=ph*.15;E(x-Math.cos(m.face)*i*8,yy,24,36,c)}g.globalAlpha=ph;E(x,yy,22,34,f('#140a24'));g.strokeStyle=c;g.lineWidth=3;g.beginPath();g.ellipse(x,yy,22,34,0,0,6.28);g.stroke();C(x,yy-20,12,'#0a0414');C(x-4,yy-22,2.5,c);C(x+4,yy-22,2.5,c);
  g.strokeStyle=c;g.lineWidth=4;g.beginPath();g.moveTo(x+Math.cos(m.face)*20,yy);g.lineTo(x+Math.cos(m.face)*54,yy-20);g.stroke()}
 else if(t==='nyxar'){const yy=y-30+bb;shd(x,y+30,56,14);g.fillStyle=f('#140a24');g.beginPath();g.moveTo(x-50,yy+50);g.quadraticCurveTo(x-60,yy-10,x-24,yy-30);g.lineTo(x+24,yy-30);g.quadraticCurveTo(x+60,yy-10,x+50,yy+50);for(let i=0;i<6;i++)g.lineTo(x+50-i*20,yy+40+(i%2)*14);g.closePath();g.fill();
  E(x,yy-10,26,30,f('#24143a'));C(x,yy-38,18,f('#0a0414'));C(x,yy-40,6,'#ffffff');C(x,yy-40,3.5,'#b88aff');g.fillStyle='#b88aff';for(let i=0;i<5;i++)tri(x-18+i*9,yy-54,x-14+i*9,yy-70-(i===2?8:0),x-10+i*9,yy-54,'#b88aff');
  for(let i=0;i<4;i++){const b=T*1.5+i*1.57;C(x+Math.cos(b)*70,yy+Math.sin(b)*28,9,'#0a0414');g.strokeStyle='#8a4ad8';g.lineWidth=2;g.beginPath();g.arc(x+Math.cos(b)*70,yy+Math.sin(b)*28,9,0,6.28);g.stroke()}if(m.phase2){g.globalAlpha=.15+.1*Math.sin(T*8);C(x,yy,m.r*1.7,'#8a4ad8')}}
 g.globalAlpha=1}
const _drawRM9=drawRaidMob;drawRaidMob=function(m,x,y,f,bb){if(['vwraith','sknight','shade1','shade2','nyxar'].includes(m.t)){drawVoidMob(m,x,y,f,bb);return}_drawRM9(m,x,y,f,bb)};
