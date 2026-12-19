/* Dragon Sea v17 — Raid: Trial of the Sky Dragon (Lv 40) and Dragon fruit awakening */
TRINK.skytrophy=['Sky Dragon Trophy','Proof you cleared the Trial of the Sky Dragon','#7dffc8'];
/* ---------- sky arena islet (teleport only, off the sea map) ---------- */
const RAID_I=(()=>{const I={id:IS.length,name:'Sky Sanctum',min:40,lv:'Raid · Lv 40',secret:1,raid:1,world:0,c:[17500,-3600],sea:'#9fc8e8',sand:'#e8eef4',grass:'#f6f2e8',grass2:'#ece4d0',deco:'none',npc:[],spawn:[],chest:[],dig:[],land:[],sh:[[0,0,640,470]]};
 I.S=I.sh.map(s=>[I.c[0]+s[0],I.c[1]+s[1],s[2],s[3]]);const s=I.S[0];I.bb=[s[0]-s[2],s[1]-s[3],s[0]+s[2],s[1]+s[3]];IS.push(I);return I})();
const RC={x:RAID_I.c[0],y:RAID_I.c[1]},RAID_R=440;
const GATE=ptOn(IS[4],0,1.25,.6);GATE.y-=10;const MONK={x:GATE.x+70,y:GATE.y+20};

/* ---------- raid enemies ---------- */
Object.assign(EN,{
 cserpent:{ab:'Fast cloud serpents that pounce on you from the sky.',n:'Cloud Serpent',lv:40,spd:140,r:18,rg:30,cd:1,sp:'pounce',spcd:4,hpx:1.8,world:1,raid:1},
 tmonk:{ab:'Throws lightning bolts and blinks away when you get close.',n:'Thunder Monk',lv:40,spd:85,r:17,rng:300,cd:1.5,sp:'blink',spcd:5,shot:'spirit',hpx:1.5,world:1,raid:1},
 jgolem:{ab:'Throws boulders, cracks the ground, slams jade shockwaves and shields itself.',n:'The Jade Golem',title:'Raid Guardian · Stage 2',lv:41,spd:60,r:52,rg:56,cd:1.5,boss:1,world:1,raid:1,hpx:20,moves:['avalanche','jslam','jshield','fissure','jslam']},
 tianlong:{ab:'Lightning breath, coiling traps, thunder orbs, storms and sky dives. Enrages at half health.',n:'Tianlong, the Sky Dragon',title:'Raid Boss · Lord of the Heavens',lv:44,spd:150,r:56,rg:70,cd:1.1,boss:1,world:1,raid:1,hpx:34,moves:['lbreath','coil','orbs','lstorm','tdive','lbreath']}});
Object.assign(BMN,{jshield:'Jade shield!',jslam:'Jade shockwave!',lbreath:'Lightning breath!',coil:'Coiling trap!',orbs:'Thunder orbs!',tdive:'Sky dive!'});
Object.assign(BSFX,{jshield:()=>elSfx('quake','sk'),jslam:()=>elSfx('quake','ult'),lbreath:()=>{SND4.thunder();SND4.roar()},coil:()=>elSfx('storm','ult'),orbs:()=>elSfx('storm','sk'),tdive:()=>{SND4.roar()}});
function raidMove(m,mv,a){const dm=m.dmg;switch(mv){
 case'jshield':m.shieldT=3.5;text(m.x,m.y-m.r-60,'Shielded! Hits do 15%','#7dffc8',15);m.hold=.6;return 1;
 case'jslam':for(let r2=0;r2<3;r2++)for(let i=0;i<10+r2*4;i++){const b=i/(10+r2*4)*6.28+r2*.2,d=110+r2*95;hz({k:'c',x:m.x+Math.cos(b)*d,y:m.y+Math.sin(b)*d*.75,r:44,warn:.55+r2*.3,dmg:dm*.9,col:'#2fbf8f',eff:{push:[m.x,m.y,550]}})}m.hold=1.3;return 1;
 case'lbreath':for(let i=0;i<5;i++)hz({k:'cone',x:m.x,y:m.y,r:500,a:a-.7+i*.35,w:.2,warn:.5+i*.17,dmg:dm*1.1,col:'#bfe9ff',eff:{stun:.3}});m.hold=1.5;return 1;
 case'coil':{const px=P.x,py=P.y;for(let i=0;i<16;i++){const b=i/16*6.28;hz({k:'c',x:px+Math.cos(b)*230,y:py+Math.sin(b)*170,r:48,warn:.8,dmg:dm*.8,col:'#3a7ad8',eff:{slow:1}})}after(.45,()=>{for(let i=0;i<10;i++){const b=i/10*6.28;hz({k:'c',x:px+Math.cos(b)*110,y:py+Math.sin(b)*80,r:46,warn:.8,dmg:dm*.9,col:'#3a7ad8',eff:{stun:.4}})}});m.hold=1.2;return 1}
 case'orbs':{const n=m.phase2?16:12;for(let i=0;i<n;i++)eShoot(m,a+i/n*6.283,'spirit',280,.7,{slow:1});after(.5,()=>{if(!m.dead)for(let i=0;i<n;i++)eShoot(m,a+(i+.5)/n*6.283,'spirit',280,.7,{slow:1})});m.hold=.9;return 1}
 case'tdive':{const px=P.x,py=P.y;m.diveT=1.15;hz({k:'c',x:px,y:py,r:130,warn:1.1,dmg:dm*1.6,col:'#3a7ad8',eff:{stun:.6},big:1});after(1.1,()=>{if(m.dead)return;m.x=px;m.y=py;shake=Math.max(shake,16);for(let i=0;i<8;i++){const b=i/8*6.28;bolts.push({pts:[[px+Math.cos(b)*120,py+Math.sin(b)*90-420],[px+Math.cos(b)*120,py+Math.sin(b)*90]],l:.3,col:'#e6d2ff'})}SND4.thunder()});m.hold=1.4;return 1}}
 return 0}
{const old=duelMove;duelMove=(m,mv,a)=>raidMove(m,mv,a)||old(m,mv,a)}
const _dealDmg6=dealDmg;dealDmg=function(m,dmg,a,kb,eff,src){if(m&&m.shieldT>0){dmg*=.15;kb=0;if(Math.random()<.25)text(m.x,m.y-m.r-30,'Shielded','#7dffc8',12)}return _dealDmg6(m,dmg,a,kb,eff,src)};

/* ---------- raid state (generic: sky + void) ---------- */
let RAID=null;
const RDEF={sky:{k:'sky',name:'Trial of the Sky Dragon',I:RAID_I,c:RC,waves:[[['cserpent',3],['tmonk',2]],[['cserpent',4],['tmonk',3]]],b1:['jgolem'],b2:['tianlong'],w:'Storm Guardians',cd:'raidCd',clr:'raidClears',trophy:'skytrophy',awk:1,final:'Tianlong falls!'}};
const raidCdLeft=(k='sky')=>Math.max(0,((save[RDEF[k].cd]||0)-Date.now())/1000);
function raidStart(force,k='sky'){if(RAID)return;const d=RDEF[k];if(!force){if(save.lv<40){text(P.x,P.y-50,'You must be level 40','#ff8a7a',15);return}if(raidCdLeft(k)>0){text(P.x,P.y-50,`Wait ${Math.ceil(raidCdLeft(k))}s`,'#ff8a7a',15);return}}
 closeOv();if(P.fly){P.fly=null;P.z=0}RAID={d,stage:0,t:0,list:[],next:0,awk:d.awk&&save.eq.fruit==='dragon',won:0,leaveT:0};
 tpTo(d.c.x,d.c.y+300);P.hp=maxHp();haz=[];proj=proj.filter(p=>p.own);zones=zones.filter(z=>z.own);fade=1;banner(d.name,RAID.awk?'Clear all 3 stages to awaken your Dragon fruit':'Clear all 3 stages');SFX.roar();raidWave(0)}
function raidWave(w){const d=RAID.d,L=[];for(const[t,n]of d.waves[w])for(let i=0;i<n;i++){const b=R(-2.6,-.5),r=R(180,330);const m=mk(t,d.c.x+Math.cos(b)*r,d.c.y+Math.sin(b)*r*.7,d.I.id,w===1&&i===0);m.temp=1;m.aggro=1;mobs.push(m);L.push(m);burst(m.x,m.y,d.k==='void'?'#b88aff':'#ffffff',16);for(let k=0;k<6;k++)part(m.x+R(-30,30),m.y,0,-120,.6,d.k==='void'?'#3a1a5a':'#e8f4ff',6)}
 RAID.list=L;RAID.dummy={n:`Stage 1 · ${d.w} (wave ${w+1}/2) · enemies left`,hp:L.length,max:L.length,dead:0};arena={x:d.c.x,y:d.c.y,r:RAID_R,m:RAID.dummy};SND4.thunder()}
function raidBoss(ts){const d=RAID.d,L=[];ts.forEach((t,i)=>{const m=mk(t,d.c.x+(ts.length>1?(i?140:-140):0),d.c.y-160,d.I.id,0);m.temp=1;m.ar=RAID_R;m.hx=d.c.x;m.hy=d.c.y;m.aggro=1;m.spT=3+i;mobs.push(m);L.push(m)});RAID.list=L;
 if(L.length>1){RAID.dummy={n:d.twin||'The Twin Shades',hp:1,max:1,dead:0,multi:1};arena={x:d.c.x,y:d.c.y,r:RAID_R,m:RAID.dummy}}else{RAID.dummy=null;arena={x:d.c.x,y:d.c.y,r:RAID_R,m:L[0]}}
 const m=L[0],title=L.length>1?(d.twin||'The Twin Shades'):m.n;if(!save.seen[m.t]){save.seen[m.t]=1;cine={k:'intro',t:0,dur:3.4,m,title,sub:m.e.title}}else{banner(title,m.e.title);SFX.roar()}}
function raidAdvance(){RAID.stage++;const s=RAID.stage,d=RAID.d;if(s===1){banner('Wave 2','More '+d.w+'!');raidWave(1)}else if(s===2)raidBoss(d.b1);else if(s===3)raidBoss(d.b2);else raidWin()}
function raidWin(){const d=RAID.d;RAID.won=1;RAID.leaveT=7;arena=null;save.coins+=30000;gain(exp(40)*20);save[d.clr]=(save[d.clr]||0)+1;const first=!save.trink||!save.trink[d.trophy];giveTrinket(d.trophy);
 doCallout('RAID CLEARED!',d.k==='void'?'#b88aff':'#7dffc8');banner(d.name+' cleared!',`+30,000 coins${first?' · '+TRINK[d.trophy][0]:''}`);flash=.6;SFX.quest();
 if(RAID.awk&&save.eq.fruit==='dragon'&&!save.dawk){if(P.form)endForm();save.dawk=1;save.dmode='awk';cine={k:'ult',kind:'dawk',t:0,dur:4.2,id:'dragon',s:{a:[{}]}};P.di=4.6}store()}
function raidEnd(){for(const m of mobs)if(m.e&&m.e.raid)m.dead=1;RAID=null;arena=null}
function raidFail(why){const d=RAID.d;raidEnd();save[d.cd]=Date.now()+120000;banner('Raid failed',why+' · Try again in 2 minutes');store()}
function upRaid(dt){if(!RAID)return;const d=RAID.d;RAID.t+=dt;
 for(const m of RAID.list){if(m.shieldT>0)m.shieldT-=dt;if(m.diveT>0)m.diveT-=dt;if(m.phaseT>0)m.phaseT-=dt;if(m.t==='tianlong'&&!m.dead&&!m.hold&&m.diveT<=0&&!cine){const an=Math.atan2(m.y-P.y,m.x-P.x)+dt*(m.phase2?1.1:.7),dd=D(m.x,m.y,P.x,P.y),want=Math.min(dd,240);const nx=P.x+Math.cos(an)*want,ny=P.y+Math.sin(an)*want;if(D(nx,ny,d.c.x,d.c.y)<RAID_R-40){m.x+=(nx-m.x)*Math.min(1,dt*2);m.y+=(ny-m.y)*Math.min(1,dt*2)}}}
 if(RAID.won){RAID.leaveT-=dt;if(RAID.leaveT<=0&&!cine){const gt=d.gate||GATE;RAID=null;tpTo(gt.x,gt.y+70);banner('Back at the gate','The keeper bows to you')}return}
 if(D(P.x,P.y,d.c.x,d.c.y)>1600){raidEnd();banner('You left the raid','The trial was cancelled');return}
 if(cine)return;if(RAID.next>0){RAID.next-=dt;if(RAID.next<=0)raidAdvance();return}
 const live=RAID.list.filter(m=>!m.dead),alive=live.length;if(RAID.dummy){if(RAID.dummy.multi){RAID.dummy.hp=RAID.list.reduce((a,m)=>a+(m.dead?0:m.hp),0);RAID.dummy.max=RAID.list.reduce((a,m)=>a+m.max,0)}else RAID.dummy.hp=alive}
 if(!alive){RAID.next=2.2;if(RAID.dummy)RAID.dummy.dead=1;text(P.x,P.y-70,RAID.stage<3?'Stage clear!':d.final,d.k==='void'?'#b88aff':'#7dffc8',20);SFX.quest()}}
const _upNew6=upNew;upNew=function(dt){_upNew6(dt);upRaid(dt)};
const _dieP6=dieP;dieP=function(){const was=!!RAID&&!RAID.won;_dieP6();if(was)raidFail('You were defeated')};
const _worldKill6=worldKill;worldKill=function(m){if(m.e&&m.e.raid){if(m.boss){burstFx('storm',m.x,m.y,160,1);shake=20;flash=.5}return}_worldKill6(m)};
/* ---------- awakening cutscene ---------- */
function upDAwk(dt){const c=cine,t=c.t;P.z=Math.min(1,t/1.5)*60*(t<3.2?1:Math.max(0,(4.2-t)));shake=t<3?Math.min(10,t*4):0;
 for(let i=0;i<6;i++){const b=T*5+i*1.05,r=140*(1-Math.min(1,t/2.4))+30;part(P.x+Math.cos(b)*r,P.y-P.z+Math.sin(b)*r*.5,-Math.sin(b)*140,Math.cos(b)*80,.5,pick(['#ffd23a','#7dffc8','#ffffff','#ff7a2a']),R(4,8))}
 if(at2(c,.4)||at2(c,1.4)||at2(c,2.2))SND4.thunder();if(!c.go&&t>=2.5){c.go=1;flash=1;shake=28;SND4.roar();addFx({k:'shock',x:P.x,y:P.y,r:500,dur:.8});for(let i=0;i<10;i++){const b=i/10*6.28;bolts.push({pts:[[P.x+Math.cos(b)*200,P.y+Math.sin(b)*140-420],[P.x+Math.cos(b)*200,P.y+Math.sin(b)*140]],l:.4,col:'#e6d2ff'})}}
 if(t>=c.dur){cine=null;P.z=0;P.di=.6;dModeApplied=null;applyDragonMode();open(`<h2>✦ Dragon Fruit Awakened</h2><p>The Sky Dragon's power is yours. Your Dragon fruit now has awakened moves, and Dragon Form turns you into an <b>eastern dragon</b> for 25 seconds.</p><p><b>Awakened moves:</b> Heavenly Flame, Storm Wings, Awakened Dragon Form, Dragon Rush.<br><b>In Awakened Dragon Form:</b> Coil Crush, Thunder Pearl, Sky Dive, Celestial Inferno, twin fireballs.</p><p>You can switch back to the normal Dragon any time from your Bag.</p><div class="acts"><button class="btn" data-c="close">Awesome</button></div>`,'awk')}}
function drawDAwkCine(){const t=cine.t,dur=cine.dur,k=Math.min(1,t*3,(dur-t)*3),bh=H*.13*k;const gr=g.createRadialGradient(W/2,H/2,H*.1,W/2,H/2,H*.9);gr.addColorStop(0,'rgba(255,230,140,0)');gr.addColorStop(1,`rgba(10,50,40,${.65*k})`);g.fillStyle=gr;g.fillRect(0,0,W,H);
 if(t>1&&t<2.6){const a=Math.min(1,(t-1)*2,(2.6-t)*3)*.7,s=Math.min(W,H)*.004;g.globalAlpha=a;eastDragon(W/2+80*s,H/2-40,0,s*2.2,EAST_PLAYER,{pearl:1,n:26,idle:1,gy:H/2});g.globalAlpha=1}
 g.fillStyle='#000';g.fillRect(0,0,W,bh);g.fillRect(0,H-bh,W,bh);
 if(t>2.5){const a=Math.min(1,(t-2.5)*4,(dur-t)*5),y=H-bh-40;g.globalAlpha=a;g.fillStyle='rgba(5,40,28,.85)';g.fillRect(0,y-50,W,74);label(W/2,y,'DRAGON FRUIT AWAKENED',W<600?'#7dffc8':'#7dffc8',W<600?26:50,"'Pirata One',serif",400);label(W/2,y+20,'The eastern dragon answers your call','#f6ead0',14);g.globalAlpha=1}}
const _upUlt6=upUlt;upUlt=function(dt){if(cine&&cine.kind==='dawk'){upDAwk(dt);return}_upUlt6(dt)};
const _drawUlt6=drawUltCine;drawUltCine=function(){if(cine&&cine.kind==='dawk'){drawDAwkCine();return}_drawUlt6()};

/* ---------- gate, monk & interactions ---------- */
const _secNear6=secretNear;secretNear=function(c){_secNear6(c);if(!P.sail&&!P.dead&&D(P.x,P.y,MONK.x,MONK.y)<90)c.unshift({k:'raid',label:'Talk to the Dragon Monk',s:'Talk'})};
const _secAct6=secretAct;secretAct=function(n){if(n.k==='raid'){raidGate();return 1}return _secAct6(n)};
function raidGate(){const lv=save.lv>=40,df=save.eq.fruit==='dragon',cd=raidCdLeft(),ok=lv&&!cd;
 open(`<h2>⛩️ Trial of the Sky Dragon</h2><p><i>"Beyond this gate the clouds hold Tianlong, the Sky Dragon. Only the strongest may enter."</i> — Dragon Monk</p>
 <p>${lv?'✔':'✘'} Level 40 <span style="opacity:.7">(you are ${save.lv})</span><br>${df?'✔ Dragon fruit eaten: clearing the raid awakens it':save.dawk?'✔ Your Dragon fruit is already awakened':'✦ Eat the Dragon fruit before entering to awaken it (you can still enter for rewards)'}${save.dawk&&df?'<br>✔ Already awakened. You can still clear it for rewards.':''}${cd?`<br>✘ Recovering from your last attempt: ${Math.ceil(cd)}s`:''}</p>
 <p style="opacity:.8">3 stages: Storm Guardians (2 waves) → The Jade Golem → Tianlong, the Sky Dragon. If you die, the raid ends. Reward: 30,000 coins, XP${save.trink&&save.trink.skytrophy?'':' and the Sky Dragon Trophy'}. Cleared ${save.raidClears||0} times.</p>
 <div class="acts"><button class="btn ${ok?'':'alt'}" data-c="raidEnter" ${ok?'':'disabled'}>${lv?(cd?'Not ready':'Enter the Trial'):'Level 40 required'}</button><button class="btn alt" data-c="close">Leave</button></div>`,'raid')}
const RAID_CMD=({raidEnter:()=>raidStart(false),dMode:()=>{if(!save.dawk)return;if(P.form&&P.form.id==='dragon'){text(P.x,P.y-50,'Switch after your transformation ends','#ccc',13);return}save.dmode=save.dmode==='norm'?'awk':'norm';dModeApplied=null;applyDragonMode();store();CMD.invTab('fruit');banner(save.dmode==='norm'?'Normal Dragon':'Awakened Dragon',save.dmode==='norm'?'Western dragon, normal moves':'Eastern dragon, awakened moves')}});

/* ---------- drawing ---------- */
const _drawSea6=drawSea;drawSea=function(){if(D(cam.x,cam.y,RC.x,RC.y)>2600){_drawSea6();return}const gr=g.createLinearGradient(0,VY0,0,VY1);gr.addColorStop(0,'#5e9ad8');gr.addColorStop(.6,'#a8cef0');gr.addColorStop(1,'#f4dcb8');g.fillStyle=gr;g.fillRect(VX0-50,VY0-50,VX1-VX0+100,VY1-VY0+100);
 seed=77;for(let i=0;i<40;i++){const x=RC.x-1800+rnd()*3600+((T*20*(1+rnd()))%400),y=RC.y-1300+rnd()*2600,r=60+rnd()*120;g.globalAlpha=.55;for(let k=0;k<4;k++)C(x+k*r*.5,y+Math.sin(k)*r*.2,r*(.6+k%2*.2),'#ffffff');g.globalAlpha=1}};
const _drawIsl6=drawIsland;drawIsland=function(I){if(!I.raid){_drawIsl6(I);return}const x=I.c[0],y=I.c[1],s=I.S[0];
 for(let i=0;i<26;i++){const b=i/26*6.28;C(x+Math.cos(b)*s[2]*.98,y+Math.sin(b)*s[3]*.98+10,70+Math.sin(i*3.1)*20,'#f4f8ff')}E(x,y+16,s[2],s[3],'#e6eef8');E(x,y,s[2]*.93,s[3]*.93,'#f8fbff');
 E(x,y+12,RAID_R+20,(RAID_R+20)*.72,'#b8a888');E(x,y,RAID_R+20,(RAID_R+20)*.72,'#e8dcc0');E(x,y,RAID_R,RAID_R*.72,'#d8c8a0');g.strokeStyle='#c9a36a';g.lineWidth=4;for(const k of[.95,.7,.42]){g.beginPath();g.ellipse(x,y,RAID_R*k,RAID_R*k*.72,0,0,6.28);g.stroke()}
 g.strokeStyle='rgba(201,163,106,.6)';g.lineWidth=2;for(let i=0;i<16;i++){const b=i/16*6.28;g.beginPath();g.moveTo(x+Math.cos(b)*RAID_R*.42,y+Math.sin(b)*RAID_R*.42*.72);g.lineTo(x+Math.cos(b)*RAID_R*.95,y+Math.sin(b)*RAID_R*.95*.72);g.stroke()}
 E(x,y,90,65,'#2fbf8f');E(x,y,70,50,'#e8dcc0');g.strokeStyle='#ffd23a';g.lineWidth=3;g.beginPath();g.ellipse(x,y,80,58,T*.2,0,6.28);g.stroke();
 for(let i=0;i<4;i++){const b=i/4*6.28+.785,px=x+Math.cos(b)*RAID_R*.92,py=y+Math.sin(b)*RAID_R*.92*.72;shd(px,py+4,18,6);g.fillStyle='#b8302a';g.fillRect(px-9,py-90,18,92);g.fillStyle='#ffd23a';g.fillRect(px-12,py-96,24,8);C(px,py-108,12,`rgba(255,${150+60*Math.sin(T*3+i)},60,.9)`);C(px,py-108,6,'#fff3b0')}};
function drawTorii(x,y,s){shd(x,y+6,70*s,12*s);g.fillStyle='#b8302a';g.fillRect(x-52*s,y-110*s,12*s,114*s);g.fillRect(x+40*s,y-110*s,12*s,114*s);g.fillStyle='#2a1a14';g.fillRect(x-72*s,y-128*s,144*s,12*s);g.fillStyle='#b8302a';g.fillRect(x-62*s,y-100*s,124*s,9*s);
 g.fillStyle='#2a1a14';g.beginPath();g.moveTo(x-80*s,y-126*s);g.quadraticCurveTo(x,y-120*s,x+80*s,y-126*s);g.lineTo(x+76*s,y-136*s);g.quadraticCurveTo(x,y-130*s,x-76*s,y-136*s);g.fill();
 const gr=g.createRadialGradient(x,y-48*s,4,x,y-48*s,46*s);gr.addColorStop(0,'rgba(255,255,255,.95)');gr.addColorStop(.5,'rgba(125,255,200,.6)');gr.addColorStop(1,'rgba(58,122,216,.15)');g.fillStyle=gr;g.beginPath();g.ellipse(x,y-46*s,38*s,48*s,0,0,6.28);g.fill();
 g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=2;for(let i=0;i<3;i++){g.beginPath();g.ellipse(x,y-46*s,(30-i*8)*s,(40-i*10)*s,0,T*2+i,T*2+i+3.5);g.stroke()}if(Math.random()<.3)part(x+R(-30,30)*s,y-R(10,90)*s,0,-30,.8,pick(['#7dffc8','#ffffff','#ffd23a']),3)}
function drawMonk(x,y){shd(x,y+14,12,4);E(x,y+2,13,15,'#e8a030');g.fillStyle='#c8401e';g.beginPath();g.moveTo(x-12,y-6);g.lineTo(x+8,y+16);g.lineTo(x+12,y+10);g.lineTo(x-6,y-10);g.fill();C(x,y-14,9,'#f2c79a');C(x-3,y-15,1.4,'#222');C(x+3,y-15,1.4,'#222');g.strokeStyle='#ffffff';g.lineWidth=1.5;g.beginPath();g.moveTo(x-4,y-9);g.quadraticCurveTo(x,y,x+4,y-9);g.stroke();
 g.strokeStyle='#6b4a26';g.lineWidth=3;g.beginPath();g.moveTo(x+14,y+16);g.lineTo(x+16,y-30);g.stroke();C(x+16,y-32,5,'#ffd23a');label(x,y-34,'Dragon Monk','#ffd23a',11);if(save.lv>=40&&!RAID)label(x,y-48,'!','#ffd23a',18)}
const _drawSec6=drawSecrets;drawSecrets=function(){_drawSec6();if(vis(GATE.x,GATE.y,200)){drawTorii(GATE.x,GATE.y,1);drawMonk(MONK.x,MONK.y);label(GATE.x,GATE.y+24,'Raid Gate · Lv 40','#7dffc8',12)}};
function drawRaidMob(m,x,y,f,bb){const t=m.t;
 if(t==='cserpent')eastDragon(x,y-14+bb,m.face,.42,EAST_SERP,{n:12,gy:y-4});
 else if(t==='tmonk'){shd(x,y+14,13,4);E(x,y+2+bb,13,15,f('#3a5aa8'));g.fillStyle=f('#ffd23a');g.fillRect(x-12,y+bb,24,4);C(x,y-14+bb,9,f('#f2c79a'));g.fillStyle='#222';g.fillRect(x-5,y-16+bb,10,2);g.strokeStyle='#e6d2ff';g.lineWidth=2;
  for(let i=0;i<3;i++){const b=R(0,6.28);g.beginPath();g.moveTo(x+Math.cos(m.face)*16,y-6);g.lineTo(x+Math.cos(m.face)*16+Math.cos(b)*12,y-6+Math.sin(b)*12);g.stroke()}C(x+Math.cos(m.face)*16,y-6,4,'#ffffff')}
 else if(t==='jgolem'){shd(x,y+m.r*.8,m.r*1.1,m.r*.35);for(const sd of[-1,1]){g.fillStyle=f('#1f8a64');rr(x+sd*m.r*.95-15,y-16+Math.sin(T*2)*sd*4+bb,30,54,9);g.fill();C(x+sd*m.r*.95,y+40+bb,17,f('#2fbf8f'))}
  g.fillStyle=f('#2fbf8f');rr(x-m.r*.78,y-m.r*.95+bb,m.r*1.56,m.r*1.6,16);g.fill();g.fillStyle=f('#7dffc8');rr(x-m.r*.5,y-m.r*.78+bb,m.r,m.r*.5,10);g.fill();
  g.strokeStyle='#ffd23a';g.lineWidth=3;g.beginPath();g.arc(x,y-m.r*.1+bb,16,0,6.28);g.moveTo(x-16,y-m.r*.1+bb);g.lineTo(x+16,y-m.r*.1+bb);g.stroke();C(x-14,y-m.r*.55+bb,6,'#ffe14a');C(x+14,y-m.r*.55+bb,6,'#ffe14a');
  if(m.shieldT>0){g.globalAlpha=.35+.15*Math.sin(T*10);C(x,y-10,m.r*1.5,'#7dffc8');g.globalAlpha=.8;g.strokeStyle='#e8fff4';g.lineWidth=3;g.beginPath();g.arc(x,y-10,m.r*1.5,0,6.28);g.stroke();g.globalAlpha=1}}
 else if(t==='tianlong'){const z=m.diveT>0?Math.sin(Math.min(1,(1.15-m.diveT)/1.15)*Math.PI)*260:0;g.globalAlpha=z>200?.4:1;eastDragon(x,y-34-z+bb,m.face,1.5,EAST_BOSS,{pearl:1,n:28,rise:18,gy:y-20});g.globalAlpha=1;if(m.phase2){g.globalAlpha=.18+.1*Math.sin(T*8);C(x,y-30,m.r*1.6,'#bfe9ff');g.globalAlpha=1}if(Math.random()<.2)addFx({k:'spark',x:x+R(-60,60),y:y-40+R(-40,40),dur:.2})}}
const _dwb6=drawWorldBoss;drawWorldBoss=function(m,x,y,f,bb,fx,fy){if(m.e.raid){drawRaidMob(m,x,y,f,bb);return}_dwb6(m,x,y,f,bb,fx,fy)};
