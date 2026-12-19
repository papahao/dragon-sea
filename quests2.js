/* Dragon Sea — fighting style quest lines, trainer duels, unique fruit M1s */

/* ---------- trainer duelists (boss-style fights) ---------- */
Object.assign(EN,{
bo:{ab:'A street brawler: charges, heavy punches and ground stomps.',n:'Brawler Bo',title:"Tam's old sparring partner",lv:8,spd:100,r:24,rg:30,cd:1.1,boss:1,duel:1,hpx:5,col:'#b84a2a',band:'#2a2a2a',moves:['charge','punch','stomp']},
kai:{ab:'Water pushes, wave rings and a riptide that drags you in.',n:'Master Kai',title:'The Way of Water',lv:14,spd:105,r:22,rg:30,cd:1,boss:1,duel:1,hpx:6,col:'#2f8fd1',band:'#e8f4fa',moves:['waterpush','wavering','riptide','punch']},
hilde:{ab:'Armor stance halves your damage. Seismic cracks and shoulder charges.',n:'Hilde the Iron',title:'Forged in Frost',lv:22,spd:90,r:26,rg:32,cd:1.2,boss:1,duel:1,hpx:6,col:'#6d7a86',band:'#9aa7b1',moves:['armor','seismic','charge','punch']},
rami:{ab:'Flame dash kicks leave fire behind. Fire rings and a meteor stomp.',n:'Master Rami',title:'Trial of the Sun',lv:30,spd:115,r:22,rg:30,cd:1,boss:1,duel:1,hpx:7,col:'#c94a1a',band:'#ffb347',moves:['flamedash','firering','meteorstomp','punch']},
raiko:{ab:'Lightning-fast dashes, chain bolts from the sky and a storm burst.',n:'Master Raiko',title:'Eye of the Storm',lv:36,spd:125,r:22,rg:30,cd:.9,boss:1,duel:1,hpx:7,col:'#2a2a3a',band:'#ffe14a',moves:['ldash','chainbolt','stormburst','punch']}});
Object.assign(BMN,{punch:'Heavy punch!',waterpush:'Water push!',wavering:'Wave ring!',riptide:'Riptide!',armor:'Armor stance!',seismic:'Seismic crack!',flamedash:'Flame dash!',firering:'Fire ring!',meteorstomp:'Meteor stomp!',ldash:'Lightning dash!',chainbolt:'Chain bolts!',stormburst:'Storm burst!'});
Object.assign(BSFX,{punch:()=>elSfx('fist','ult'),waterpush:()=>elSfx('water','ult'),wavering:()=>elSfx('water','ult'),riptide:()=>elSfx('water','sk'),armor:()=>elSfx('iron','ult'),seismic:()=>elSfx('quake','ult'),
 flamedash:()=>elSfx('fire','ult'),firering:()=>elSfx('fire','ult'),meteorstomp:()=>elSfx('magma','ult'),ldash:()=>elSfx('storm','ult'),chainbolt:()=>elSfx('storm','ult'),stormburst:()=>elSfx('storm','ult')});
function duelMove(m,mv,a){const dm=m.dmg;
 switch(mv){
 case'punch':m.hold=.9;hz({k:'cone',x:m.x,y:m.y,r:140,a,w:.6,warn:.45,dmg:dm*1.2,col:'#ff4b3a',eff:{push:[m.x,m.y,650]}});return 1;
 case'waterpush':for(const o of[-.3,0,.3])eShoot(m,a+o,'wave',360,.8,{slow:1.2});m.hold=.5;return 1;
 case'wavering':m.hold=1;hz({k:'c',x:m.x,y:m.y,r:m.r+150,warn:.8,dmg:dm*1.2,col:'#4fc3f7',big:1,eff:{push:[m.x,m.y,700],slow:1}});return 1;
 case'riptide':eShoot(m,a,'vine',480,.7,{pull:[m.x,m.y],slow:1});m.hold=.5;return 1;
 case'armor':m.armorT=4;m.hold=.5;text(m.x,m.y-m.r-56,'Damage halved!','#cfd6dc',14);return 1;
 case'seismic':for(let i=0;i<7;i++){const x=m.x+Math.cos(a)*(70+i*65),y=m.y+Math.sin(a)*(70+i*65);hz({k:'c',x,y,r:52,warn:.45+i*.08,dmg:dm,col:'#b0a48a'})}m.hold=.9;return 1;
 case'flamedash':m.pre=.6;m.ca=a;m.trailFire=1;return 1;
 case'firering':m.hold=1;hz({k:'c',x:m.x,y:m.y,r:m.r+170,warn:.8,dmg:dm*1.2,col:'#ff7a2a',big:1,eff:{push:[m.x,m.y,700],burn:2}});return 1;
 case'meteorstomp':m.hold=1.1;hz({k:'c',x:P.x,y:P.y,r:115,warn:1.05,dmg:dm*1.5,met:'meteor',col:'#ff7a2a',big:1});return 1;
 case'ldash':m.pre=.35;m.ca=a;return 1;
 case'chainbolt':for(let i=0;i<7;i++)after(i*.1,()=>hz({k:'c',x:P.x+R(-120,120),y:P.y+R(-120,120),r:55,warn:.6,dmg:dm*.9,col:'#ffd23a'}));m.hold=.6;return 1;
 case'stormburst':m.hold=1.1;hz({k:'c',x:m.x,y:m.y,r:m.r+190,warn:.85,dmg:dm*1.2,eff:{slow:1.5,stun:.5,push:[m.x,m.y,700]},col:'#ffd23a',big:1});return 1}
 return 0}
function drawDuelist(m,x,y,f,bb,fx,fy){const e=m.e,s=m.r/16;
 E(x,y+4*s,13*s,12*s,f(e.col));g.fillStyle=f('#2a1a10');g.fillRect(x-13*s,y+5*s,26*s,4*s);
 for(const sd of[-1,1]){const a2=m.face+sd*.7,pk=m.wind>0||m.pose?6*s:0;C(x+Math.cos(a2)*14*s+Math.cos(m.face)*pk,y-2*s+Math.sin(a2)*10*s+Math.sin(m.face)*pk,4.5*s,f('#e8b88a'))}
 C(x,y-12*s+bb,9*s,f('#e8b88a'));g.fillStyle=f(e.band);g.beginPath();g.arc(x,y-13*s+bb,9.5*s,Math.PI*1.05,Math.PI*1.95);g.fill();g.fillRect(x-fx*8*s-2,y-17*s+bb,5,8*s);
 if(fy>-.6){C(x+fx*4*s-3*s,y-11*s+bb+fy*2,1.6*s,'#222');C(x+fx*4*s+3*s,y-11*s+bb+fy*2,1.6*s,'#222')}
 if(m.t==='hilde'&&m.armorT>0){g.strokeStyle='rgba(207,214,220,.85)';g.lineWidth=4;g.beginPath();g.arc(x,y-4,m.r+8,0,6.28);g.stroke()}
 if(m.t==='rami'&&Math.random()<.4)part(x+R(-10,10),y+10,0,-50,.4,'#ffb347',4);if(m.t==='raiko'&&Math.random()<.15)addFx({k:'spark',x:x+R(-14,14),y:y+R(-16,8),dur:.15});
 if(m.t==='kai'&&Math.random()<.2)drop(x,y,'#a8e6ff')}

/* ---------- Combat's quest-locked 3rd skill ---------- */
ITEMS.combat.sk[2]={n:'Rush Combo',cd:9,m:0,qreq:'c3',desc:'Six rapid punches, then a launching uppercut that stuns.',a:[{k:'multi',times:6,gap:.07,act:{k:'melee',rg:70,w:.9,d:.9,kb:60}},{k:'aoe',at:'front',dist:50,r:85,d:3,kb:500,delay:.5,eff:{stun:.8},col:'#ffd98a'}]};
const skLocked=(id,s)=>!(typeof ADM!=='undefined'&&ADM.moves)&&((save.mast[id]||0)<s.m||(s.qreq&&!qDone(s.qreq)));
const lockText=s=>s.qreq&&!qDone(s.qreq)?'Quest: Street Brawler':`Mastery ${s.m}`;

/* ---------- quest lines ---------- */
for(const id of['m3','f4','s4','x1']){const i=Q.findIndex(q=>q.id===id);if(i>=0)Q.splice(i,1);delete QBY[id]}
const QL=[
{id:'c1',g:'tam',line:'Street Brawler',name:'Street Brawler I: Bare Knuckles',ty:'killstyle',n:10,rew:{xp:180,c:80},txt:'Real brawlers fight with their fists. Defeat 10 enemies using only a fighting style — no swords, guns or fruit.'},
{id:'c2',g:'tam',line:'Street Brawler',name:'Street Brawler II: No Potions',ty:'nopot',n:3,req:['c1'],rew:{xp:320,c:150},txt:'Win 3 fights without drinking a single potion. A fight ends when combat ends.'},
{id:'c3',g:'tam',line:'Street Brawler',name:'Street Brawler III: Brawler Bo',ty:'duel',t:'bo',lv:6,req:['c2'],rew:{xp:700,c:300,skill:'Rush Combo'},txt:'My old sparring partner Bo is itching for a fight. Beat him and I\'ll teach you the Rush Combo.'},
{id:'t1',g:'kai',line:'The Way of Water',name:'The Way of Water I: Stillness',ty:'meditate',lv:10,rew:{xp:1500,c:400},txt:'Go to the Shrine of Roots and stand perfectly still for 10 seconds. Spitters will come. Do not move.'},
{id:'t2',g:'kai',line:'The Way of Water',name:'The Way of Water II: Tide Pearls',ty:'gather',t:'pearl',n:3,req:['t1'],rew:{xp:1700,c:500},txt:'Three Tide Pearls wash up on Mistwood\'s beaches. Find them all.'},
{id:'t3',g:'kai',line:'The Way of Water',name:'The Way of Water III: Duel Kai',ty:'duel',t:'kai',req:['t2'],rew:{xp:2600,item:'tidal'},txt:'You are ready. Face me, and flow like water.'},
{id:'i1',g:'hilde',line:'Forged in Frost',name:'Forged in Frost I: Iron Ore',ty:'gather',t:'ore',n:3,lv:18,rew:{xp:3800,c:900},txt:'Iron fists need iron. Mine 3 ore deposits on the reef.'},
{id:'i2',g:'hilde',line:'Forged in Frost',name:'Forged in Frost II: Wolf Gauntlet',ty:'survive',t:'gauntlet',req:['i1'],rew:{xp:4400,c:1100},txt:'Stand in the gauntlet ring south-west of the village and survive 60 seconds of wolves.'},
{id:'i3',g:'hilde',line:'Forged in Frost',name:'Forged in Frost III: Duel Hilde',ty:'duel',t:'hilde',req:['i2'],rew:{xp:5200,item:'iron'},txt:'Now hit me. If you can get through my armor, Iron Knuckle is yours.'},
{id:'r1',g:'rami',line:'Trial of the Sun',name:'Trial of the Sun I: Sun Braziers',ty:'gather',t:'brazier',n:4,lv:26,rew:{xp:7000,c:1800},txt:'Light the 4 sun braziers scattered across the Sunken Sands.'},
{id:'r2',g:'rami',line:'Trial of the Sun',name:'Trial of the Sun II: Desert Run',ty:'race',req:['r1'],rew:{xp:7600,c:2000},txt:'Start at the dock and reach the Sphinx in 45 seconds. Speed is the soul of Ember Kick.'},
{id:'r3',g:'rami',line:'Trial of the Sun',name:'Trial of the Sun III: Duel Rami',ty:'duel',t:'rami',req:['r2'],rew:{xp:9000,item:'ember'},txt:'Show me your fire.'},
{id:'h1',g:'raiko',line:'Eye of the Storm',name:'Eye of the Storm I: Catch Lightning',ty:'lightning',n:5,lv:30,rew:{xp:9000,c:2500},txt:'Lightning will strike near you on this island. Stand inside the marked circle when it lands — catch 5 bolts.'},
{id:'h2',g:'raiko',line:'Eye of the Storm',name:'Eye of the Storm II: Storm Hunters',ty:'elite',n:3,req:['h1'],rew:{xp:10000,c:3000},txt:'Defeat three elite enemies anywhere in the world.'},
{id:'h3',g:'raiko',line:'Eye of the Storm',name:'Eye of the Storm III: Duel Raiko',ty:'duel',t:'raiko',req:['h2'],rew:{xp:13000,item:'thunder'},txt:'Catch me, if you can.'}];
for(const q of QL){Q.push(q);QBY[q.id]=q}

/* ---------- quest locations ---------- */
function ptOn(I,si,ang,k){const s=I.S[si];for(let kk=k;kk>.2;kk-=.05){const x=s[0]+Math.cos(ang)*s[2]*kk,y=s[1]+Math.sin(ang)*s[3]*kk;if(walk(x,y)&&!onDock(x,y))return{x,y}}return{x:I.c[0],y:I.c[1]}}
const GPTS={pearl:[ptOn(IS[1],0,.5,.93),ptOn(IS[1],1,3.4,.92),ptOn(IS[1],3,1.3,.9)],ore:[ptOn(IS[2],0,1.2,.6),ptOn(IS[2],2,3.6,.6),ptOn(IS[2],0,5.4,.55)],brazier:[ptOn(IS[3],0,.4,.7),ptOn(IS[3],0,2.2,.65),ptOn(IS[3],1,3.4,.6),ptOn(IS[3],0,4.9,.6)]};
const GVERB={pearl:['Pick up the Tide Pearl','Pearl'],ore:['Mine the iron ore','Mine'],brazier:['Light the sun brazier','Light']};
const GAUNT=ptOn(IS[2],0,2.5,.5);const RACE0={x:IS[3].D[0],y:IS[3].D[1]-70};const SPHINX=LMS.find(l=>l.id==='sphinx');const SHRINE=LMS.find(l=>l.id==='shrine');
let ev=null,ls=null,lsCd=0,medT=0,medSp=0,duelNpc=null,duelMob=null;

const qAct=id=>save.q[id]==='act';
function qHint(q){switch(q.ty){
 case'deliver':return'Deliver to '+NPCBY[q.t].n;case'explore':case'find':return'Find it';case'boss':return'Defeat the boss';
 case'duel':return`Talk to ${NPCBY[q.g].n} to start the duel`;case'meditate':return medT>0?`Meditating ${medT.toFixed(1)} / 10 s`:'Stand still at the Shrine of Roots';
 case'survive':return ev&&ev.k==='survive'?`Survive ${Math.ceil(ev.t)} s`:'Step into the gauntlet ring and press E';case'race':return ev&&ev.k==='race'?`${Math.ceil(ev.t)} s left — reach the Sphinx`:'Start at the Sunken Sands dock';
 case'gather':return`${qProg(q)} / ${q.n} ${q.t==='pearl'?'pearls':q.t==='ore'?'ore':'braziers'}`;case'killstyle':return`${qProg(q)} / ${q.n} fist knockouts`;case'nopot':return`${qProg(q)} / ${q.n} potion-free fights`;
 case'lightning':return`${qProg(q)} / ${q.n} bolts caught`;default:return`${qProg(q)} / ${q.n}`}}
function qTarget2(q){switch(q.ty){
 case'duel':return NPCBY[q.g];case'meditate':return SHRINE;case'survive':return ev&&ev.k==='survive'?null:GAUNT;case'race':return ev&&ev.k==='race'?SPHINX:RACE0;
 case'gather':{const got=save.gp&&save.gp[q.id]||[];let b=null,bd=1e12;GPTS[q.t].forEach((p,i)=>{if(!got.includes(i)){const d=D(P.x,P.y,p.x,p.y);if(d<bd){bd=d;b=p}}});return b}
 case'lightning':return ls||{x:IS[6].c[0],y:IS[6].c[1]};
 case'killstyle':case'nopot':{let b=null,bd=1e12;for(const m of mobs)if(!m.dead&&!m.boss){const d=D(P.x,P.y,m.x,m.y);if(d<bd){bd=d;b=m}}return b}}
 return undefined}
function questNear(c){if(P.sail||P.dead)return;
 for(const q of QL){if(!qAct(q.id))continue;
  if(q.ty==='gather'){const got=(save.gp&&save.gp[q.id])||[];GPTS[q.t].forEach((p,i)=>{if(!got.includes(i)&&D(P.x,P.y,p.x,p.y)<60)c.unshift({k:'gather',q,i,label:GVERB[q.t][0],s:GVERB[q.t][1]})})}
  if(q.ty==='survive'&&!ev&&D(P.x,P.y,GAUNT.x,GAUNT.y)<90)c.unshift({k:'gaunt',q,label:'Begin the wolf gauntlet (60 s)',s:'Start'});
  if(q.ty==='race'&&!ev&&D(P.x,P.y,RACE0.x,RACE0.y)<90)c.unshift({k:'race',q,label:'Start the Desert Run (45 s)',s:'Race'})}}
function questAct(n){
 if(n.k==='gather'){save.gp=save.gp||{};(save.gp[n.q.id]=save.gp[n.q.id]||[]).push(n.i);save.qp[n.q.id]=save.gp[n.q.id].length;const p=GPTS[n.q.t][n.i];
  if(n.q.t==='brazier'){burstFx('fire',p.x,p.y-10,50);elSfx('fire','sk')}else if(n.q.t==='ore'){burstFx('quake',p.x,p.y,40);elSfx('quake','sk')}else{burstFx('water',p.x,p.y,40);SFX.coin()}
  text(p.x,p.y-40,`${save.qp[n.q.id]} / ${n.q.n}`,'#f2c14e',16);checkQuests();store();return 1}
 if(n.k==='gaunt'){ev={k:'survive',t:60,sp:1,q:n.q};arena={x:GAUNT.x,y:GAUNT.y,r:360,m:null};banner('Wolf Gauntlet','Survive for 60 seconds!');SFX.roar();return 1}
 if(n.k==='race'){ev={k:'race',t:45,q:n.q};banner('Desert Run','Reach the Sphinx — go!');SFX.quest();return 1}
 return 0}
function startDuel(q){const n=NPCBY[q.g];let x=n.x,y=n.y-100;if(!walk(x,y)){x=n.x+90;y=n.y}const m=mk(q.t,x,y,n.I.id,0);m.temp=1;m.ar=380;mobs.push(m);duelNpc=n.id;duelMob=m;startArena(m)}
function evFail(){ev=null;ls=null;medT=0}
function upQuests2(dt){
 if(duelNpc&&(!duelMob||duelMob.dead||!mobs.includes(duelMob))){duelNpc=null;duelMob=null}
 if(ev&&ev.k==='survive'){ev.t-=dt;ev.sp-=dt;if(ev.sp<=0){ev.sp=3.2;for(let i=0;i<2;i++){for(let k=0;k<20;k++){const b=R(0,6.28),x=GAUNT.x+Math.cos(b)*300,y=GAUNT.y+Math.sin(b)*300*.8;if(walk(x,y)){const w=mk('wolf',x,y,2,0);w.temp=1;w.aggro=1;mobs.push(w);burst(x,y,'#dfe9ef',10);break}}}}
  if(ev.t<=0){save.qp[ev.q.id]=1;for(const m of mobs)if(m.temp&&m.t==='wolf'&&D(m.x,m.y,GAUNT.x,GAUNT.y)<500){m.dead=1;burst(m.x,m.y,'#dfe9ef',10)}arena=null;ev=null;banner('Gauntlet survived!','');checkQuests()}}
 if(ev&&ev.k==='race'){ev.t-=dt;if(D(P.x,P.y,SPHINX.x,SPHINX.y)<140){save.qp[ev.q.id]=1;ev=null;burst(P.x,P.y,'#ffb347',30);checkQuests()}else if(ev.t<=0){ev=null;banner('Too slow!','Go back to the Sunken Sands dock and try again');SFX.hurt()}}
 if(qAct('t1')&&SHRINE&&D(P.x,P.y,SHRINE.x,SHRINE.y)<160&&!P.dead){if(P.moving||P.dash){if(medT>1)text(P.x,P.y-50,'Focus broken!','#ff8a7a',14);medT=0}else{medT+=dt;medSp-=dt;if(Math.random()<.2)part(P.x+R(-20,20),P.y-10,0,-30,.8,'#a8e6ff',3);
   if(medSp<=0){medSp=3;for(let k=0;k<20;k++){const b=R(0,6.28),x=P.x+Math.cos(b)*260,y=P.y+Math.sin(b)*200;if(walk(x,y)){const s=mk('spitter',x,y,1,0);s.temp=1;s.aggro=1;mobs.push(s);break}}}
   if(medT>=10){save.qp.t1=1;medT=0;checkQuests()}}}else if(medT>0&&!qAct('t1'))medT=0;
 if(qAct('h1')&&landAt(P.x,P.y)===IS[6]&&!P.dead){if(!ls){lsCd-=dt;if(lsCd<=0){for(let k=0;k<30;k++){const b=R(0,6.28),r=R(90,240),x=P.x+Math.cos(b)*r,y=P.y+Math.sin(b)*r;if(walk(x,y)){ls={x,y,r:55,t:0,warn:1.7};break}}}}
  else{ls.t+=dt;if(ls.t>=ls.warn){burstFx('storm',ls.x,ls.y,60);shake=6;if(D(P.x,P.y,ls.x,ls.y)<ls.r+P.r*.5){save.qp.h1=(save.qp.h1||0)+1;text(P.x,P.y-50,`Caught! ${save.qp.h1} / 5`,'#ffe14a',16);checkQuests()}else text(ls.x,ls.y-40,'Missed','#cfd6dc',13);ls=null;lsCd=.8}}}}
function onCombatEnd(){const f=P.fight;if(f&&f.kills>0&&!f.pot&&qAct('c2')){save.qp.c2=(save.qp.c2||0)+1;text(P.x,P.y-74,`Potion-free win ${save.qp.c2} / 3`,'#f2c14e',14);checkQuests()}P.fight=null}
function drawQuestProps(){
 for(const q of QL){if(q.ty!=='gather')continue;const got=(save.gp&&save.gp[q.id])||[];const act=qAct(q.id);
  GPTS[q.t].forEach((p,i)=>{if(!vis(p.x,p.y))return;const has=got.includes(i);
   if(q.t==='brazier'){shd(p.x,p.y+10,20,6);g.fillStyle='#8a7a5a';g.fillRect(p.x-6,p.y-14,12,24);E(p.x,p.y-16,18,7,'#a89a6a');if(has||qDone(q.id)){g.globalAlpha=.95;drawFlames(p.x,p.y-16,16,3,.8,i)}else if(act)C(p.x,p.y-16,24,`rgba(255,215,90,${.15+.1*Math.sin(T*4)})`);g.globalAlpha=1;return}
   if(has||!act)return;
   if(q.t==='pearl'){E(p.x,p.y,12,6,'#e8d8c8');C(p.x,p.y-3,5,'#ffffff');C(p.x,p.y-3,14+Math.sin(T*4)*2,'rgba(255,255,255,.18)')}
   else{shd(p.x,p.y+8,20,6);E(p.x,p.y,20,13,'#4a4a52');for(let k=0;k<4;k++)C(p.x-10+k*7,p.y-3+(k%2)*5,2.5,'#e8823a');C(p.x,p.y,26,`rgba(232,130,58,${.12+.08*Math.sin(T*4)})`)}})}
 if(qAct('i2')&&!(ev&&ev.k==='survive')&&vis(GAUNT.x,GAUNT.y,200)){g.strokeStyle='rgba(255,90,60,.8)';g.lineWidth=4;g.setLineDash([12,8]);g.beginPath();g.ellipse(GAUNT.x,GAUNT.y,90,55,0,0,6.28);g.stroke();g.setLineDash([]);label(GAUNT.x,GAUNT.y-70,'Wolf Gauntlet','#ff8a7a',13)}
 if(qAct('r2')&&!ev&&vis(RACE0.x,RACE0.y,200)){g.strokeStyle='rgba(255,180,70,.9)';g.lineWidth=4;g.setLineDash([12,8]);g.beginPath();g.ellipse(RACE0.x,RACE0.y,70,40,0,0,6.28);g.stroke();g.setLineDash([]);label(RACE0.x,RACE0.y-50,'Race start','#ffb347',13)}
 if(ev&&ev.k==='race'&&SPHINX){g.strokeStyle='rgba(255,180,70,.9)';g.lineWidth=4;g.beginPath();g.arc(SPHINX.x,SPHINX.y,140,0,6.28);g.stroke()}
 if(qAct('t1')&&SHRINE&&vis(SHRINE.x,SHRINE.y,200)){g.strokeStyle=`rgba(168,230,255,${.5+.3*Math.sin(T*3)})`;g.lineWidth=3;g.beginPath();g.ellipse(SHRINE.x,SHRINE.y+10,160,100,0,0,6.28);g.stroke()}
 if(ls){const p=ls.t/ls.warn;g.fillStyle=`rgba(255,225,74,${.12+.25*p})`;g.beginPath();g.arc(ls.x,ls.y,ls.r,0,6.28);g.fill();g.strokeStyle='#ffe14a';g.lineWidth=3;g.beginPath();g.arc(ls.x,ls.y,ls.r,0,6.28);g.stroke();label(ls.x,ls.y-ls.r-10,'Stand here!','#ffe14a',12)}}
function drawEventHud(){let s=null,c='#f2c14e';
 if(ev&&ev.k==='survive'){s=`WOLF GAUNTLET · survive ${Math.ceil(ev.t)} s`;c='#ff8a7a'}else if(ev&&ev.k==='race'){s=`DESERT RUN · ${ev.t.toFixed(1)} s · ${Math.round(D(P.x,P.y,SPHINX.x,SPHINX.y)/10)} m to the Sphinx`;c=ev.t<10?'#ff6b5b':'#ffb347'}
 else if(medT>0){s=`MEDITATING · ${medT.toFixed(1)} / 10 s · don't move`;c='#a8e6ff'}if(!s)return;
 g.font='800 15px Nunito,sans-serif';const w=g.measureText(s).width+30,y=W<640?H*.55:126;g.fillStyle='rgba(6,26,41,.85)';rr(W/2-w/2,y,w,32,16);g.fill();g.strokeStyle=c;g.lineWidth=2;g.stroke();g.fillStyle=c;g.textAlign='center';g.fillText(s,W/2,y+21);g.textAlign='left'}

/* ---------- unique fruit M1s ---------- */
const M1={
 flame:[{k:'cone',rg:125,w:.38,d:1,kb:60,eff:{burn:1.5}},'Flamethrower: a short cone of fire that burns.'],
 frost:[{k:'proj',spd:680,r:8,d:1,life:.6,vis:'shard',eff:{chill:1},col:'#bfe9ff'},'Chill shard: 3 hits on the same enemy freeze it.'],
 gale:[{k:'proj',spd:760,r:14,d:1,pierce:1,kb:380,life:.5,vis:'wind',col:'#d8fff0'},'Wind gust: pierces and pushes enemies back.'],
 venom:[{k:'proj',spd:600,r:9,d:1,life:.6,vis:'orb',puddle:1,eff:{poison:2},col:'#9be15d'},'Venom spit: leaves a small poison puddle where it hits.'],
 quake:[{k:'line',n:3,step:50,r:42,d:.5,gap:.05,kb:180},'Ground thump: a shockwave ripples forward.'],
 storm:[{k:'chain',n:2,rg:420,d:1,every:4,boost:{eff:{stun:.8},d:1.6}},'Chain zap: every 4th hit stuns.'],
 shadow:[{k:'melee',rg:78,w:.9,d:1.1,kb:120,eff:{steal:.15},col:'#6b4fa8'},'Shadow claw: heals you for 15% of the damage.'],
 magma:[{k:'proj',spd:480,r:11,d:1,life:.65,boom:50,lob:1,lava:1,vis:'orb',eff:{burn:2},col:'#ff5a1f'},'Magma glob: lobbed in an arc, splashes lava.'],
 bubble:[{k:'proj',spd:520,r:10,d:1,life:.6,vis:'bubble',bounce:2,col:'#8fd8ff'},'Bouncing bubble: ricochets to 2 more enemies.'],
 bloom:[{k:'proj',n:3,spread:.5,spd:620,r:7,d:.45,life:.5,vis:'petal',eff:{poison:1},col:'#ff8ac8'},'Petal spread: 3 thorny petals in a fan.'],
 echo:[{k:'aoe',at:'self',r:95,d:1,kb:220},'Sound pulse: hits everything in a ring around you.'],
 dune:[{k:'proj',n:5,spread:.45,spd:640,r:6,d:.32,life:.35,vis:'grain',eff:{weak:2},col:'#e0c070'},'Sand blast: a shotgun of sand that slows enemy attacks.'],
 prism:[{k:'proj',spd:1100,r:7,d:1,life:.5,vis:'prism',split:3,col:'#fff6c8'},'Light needle: splits into 3 rays when it hits.'],
 orbit:[{k:'proj',spd:560,r:11,d:1,life:.7,vis:'orb2',tug:1,col:'#7a6ad0'},'Gravity tug: pulls the target toward you.'],
 chrono:[{k:'proj',spd:720,r:9,d:1,life:.6,vis:'chrono',eff:{tick:1},col:'#7fa8d8'},'Tick shot: every 3rd hit on the same enemy triggers a time burst.'],
 celestial:[{k:'proj',spd:720,r:9,d:1,life:.6,vis:'star',split:3,col:'#c8d8ff'},'Twinkle star: bursts into 3 sparks when it hits.']};
for(const id in M1){ITEMS[id].m1=M1[id][0];ITEMS[id].m1d=M1[id][1]}
Object.assign(ELNAME,{chill:'Chill',weak:'Weaken',tick:'Time tick',steal:'Lifesteal'});
PROJ2.bloom=((old)=>(p,a,vx,vy)=>{if(p.vis==='petal'){E(p.x,p.y,7,4,'#ff8ac8',a);E(p.x,p.y,3,2,'#ffd1ea',a);return}old(p,a,vx,vy)})(PROJ2.bloom);
PROJ2.dune=((old)=>(p,a,vx,vy)=>{if(p.vis==='grain'){C(p.x,p.y,3,'#e0c070');C(p.x-vx*6,p.y-vy*6,2,'rgba(224,192,112,.6)');return}old(p,a,vx,vy)})(PROJ2.dune);
PROJ2.magma=(p,a,vx,vy)=>{const z=p.lob?Math.sin((1-p.life/(p.l0||1))*Math.PI)*46:0;if(z)E(p.x,p.y+4,p.r,p.r*.4,'rgba(0,0,0,.25)');C(p.x,p.y-z,p.r+5,'rgba(255,90,31,.35)');C(p.x,p.y-z,p.r,'#5a1a10');g.strokeStyle='#ff9a3c';g.lineWidth=2;g.beginPath();g.moveTo(p.x-p.r*.5,p.y-z);g.lineTo(p.x,p.y-z-p.r*.3);g.lineTo(p.x+p.r*.4,p.y-z+p.r*.2);g.stroke();if(Math.random()<.5)part(p.x,p.y-z,R(-20,20),R(-20,20),.3,'#ff7a2a',4)};
/* projectile hit hooks for the new M1 behaviours; returns true if the projectile keeps flying */
function projHit2(p,m){
 if(p.puddle)zones.push({el:'venom',x:p.x,y:p.y,r:45,dur:2.5,t:0,tick:.4,tt:0,dmg:p.dmg*.2,eff:{poison:1},own:1,col:'#7ac943',src:p.src});
 if(p.tug&&!m.boss&&!m.isDragon){const an=Math.atan2(P.y-m.y,P.x-m.x);m.kx+=Math.cos(an)*420;m.ky+=Math.sin(an)*420;addFx({k:'swirlIn',x:m.x,y:m.y,r:40,dur:.35})}
 if(p.split){const n=p.split;for(let i=0;i<n;i++){const b=p.a+(i-(n-1)/2)*.55;proj.push({x:p.x,y:p.y,vx:Math.cos(b)*700,vy:Math.sin(b)*700,a:b,r:p.r*.7,dmg:p.dmg*.4,kb:60,hit:new Set([m]),life:.3,l0:.3,vis:p.vis,col:p.col,own:1,src:p.src,el:p.el})}
  if(p.el==='celestial')BURST2.celestial(p.x,p.y,30);else BURST2.prism(p.x,p.y,30);return false}
 if(p.bounce>0){let t=null,bd=260;for(const q of targets())if(!p.hit.has(q)){const d=D(p.x,p.y,q.x,q.y);if(d<bd){bd=d;t=q}}
  if(t){const an=Math.atan2(t.y-p.y,t.x-p.x),sp=Math.hypot(p.vx,p.vy);p.vx=Math.cos(an)*sp;p.vy=Math.sin(an)*sp;p.a=an;p.bounce--;p.life=.6;addFx({k:'pop',x:p.x,y:p.y,r:20,dur:.25});SFX2.bubble(.6);return true}}
 return false}
