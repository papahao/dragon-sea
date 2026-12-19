/* Dragon Sea v36 — Ignivar escapes & evolves into the Cataclysm; Ashen Maw rematch at Lv 70; admin cutscenes */
const CAT_LV=70;
/* ---------- side-view dragon painter (evo 0 = Ignivar, 1 = Cataclysm) ---------- */
const mixC=(a,b,k)=>{const p=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),A=p(a),B=p(b);return`rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*k)).join(',')})`};
function drawSideDragon(x,y,s,o){o=o||{};const e=o.evo||0,t=T,fl=o.flap!==undefined?o.flap:Math.sin(t*5),dir=o.dir||1,body=mixC('#c0281a','#1a0a0c',e),belly=mixC('#ffb347','#3a0a0a',e),wing=mixC('#7a160e','#2a0408',e),horn=mixC('#f2d8a0','#ff4a1a',e);
 g.save();g.translate(x,y);g.scale(dir*s,s);
 if(e>0){const a=.25+.25*e+.1*Math.sin(t*6);const gr=g.createRadialGradient(0,0,10,0,0,220);gr.addColorStop(0,`rgba(255,60,20,${a})`);gr.addColorStop(1,'rgba(255,60,20,0)');g.fillStyle=gr;g.beginPath();g.arc(0,0,220,0,6.28);g.fill()}
 const wingP=(back)=>{const lift=fl*(back?50:60);g.fillStyle=back?mixC('#5a100a','#14040a',e):wing;g.beginPath();g.moveTo(-10,-20);g.quadraticCurveTo(-40,-110-lift,-150,-140-lift*1.4);for(let i=0;i<4;i++){g.quadraticCurveTo(-130+i*30,-70-lift*.6+i*6,-110+i*30,-40+i*8)}g.lineTo(20,-14);g.closePath();g.fill();
  g.strokeStyle=mixC('#3a0a06','#ff4a1a',e*.8);g.lineWidth=3;for(let i=0;i<4;i++){g.beginPath();g.moveTo(-10,-20);g.lineTo(-150+i*35,-140-lift*1.4+i*30);g.stroke()}
  if(e>.5&&!back){g.globalAlpha=(e-.5)*1.6;for(let i=0;i<6;i++){const fx=-140+i*22,fy=-120-lift*1.2+i*14;g.fillStyle=pick(['#ff7a2a','#ffd23a','#ff3d1f']);g.beginPath();g.moveTo(fx-6,fy);g.lineTo(fx,fy-20-Math.sin(t*12+i)*8);g.lineTo(fx+6,fy);g.fill()}g.globalAlpha=1}};
 if(!o.curl)wingP(1);
 g.strokeStyle=body;g.lineCap='round';g.lineWidth=26;g.beginPath();g.moveTo(-50,10);g.quadraticCurveTo(-120,40+Math.sin(t*3)*10,-190,10+Math.sin(t*3+1)*20);g.stroke();g.lineWidth=12;g.beginPath();g.moveTo(-190,10+Math.sin(t*3+1)*20);g.lineTo(-230,-5+Math.sin(t*3+2)*24);g.stroke();
 g.fillStyle=horn;g.beginPath();g.moveTo(-232,-5);g.lineTo(-256,-22);g.lineTo(-250,8);g.fill();
 g.fillStyle=body;g.beginPath();g.ellipse(0,0,74,44,0,0,6.28);g.fill();g.fillStyle=belly;g.beginPath();g.ellipse(6,18,58,20,0,0,6.28);g.fill();
 for(const lx of[-40,30])for(const k of[0,1]){g.fillStyle=k?body:mixC('#8a1a10','#0a0406',e);g.beginPath();g.ellipse(lx+k*10,40,12,22,0,0,6.28);g.fill();g.fillStyle=horn;for(let c=0;c<3;c++){g.beginPath();g.moveTo(lx+k*10-8+c*6,58);g.lineTo(lx+k*10-6+c*6,68);g.lineTo(lx+k*10-3+c*6,58);g.fill()}}
 const sp=Math.round(5+e*6);for(let i=0;i<sp;i++){const px=-200+i*(260/sp),py=i<sp*.55?-30+Math.abs(px+60)*.05:-36;g.fillStyle=horn;g.beginPath();g.moveTo(px-8,py+8);g.lineTo(px,py-14-e*16);g.lineTo(px+8,py+8);g.fill()}
 g.strokeStyle=body;g.lineWidth=30;g.beginPath();g.moveTo(50,-10);g.quadraticCurveTo(90,-50,110,-80);g.stroke();
 g.save();g.translate(118,-92);g.rotate(o.roar?-.4:.1);g.fillStyle=body;g.beginPath();g.ellipse(0,0,34,22,0,0,6.28);g.fill();g.beginPath();g.moveTo(20,-12);g.lineTo(66,-4);g.lineTo(64,8);g.lineTo(20,12);g.fill();
 g.fillStyle=belly;g.beginPath();g.moveTo(18,8);g.lineTo(62,o.roar?26:10);g.lineTo(20,16);g.fill();if(o.roar){g.fillStyle='rgba(255,140,40,.8)';g.beginPath();g.moveTo(62,4);g.lineTo(120,-10);g.lineTo(120,30);g.fill()}
 for(const k of[0,1]){const hl=34+e*22;g.fillStyle=horn;g.beginPath();g.moveTo(-10+k*12,-14);g.quadraticCurveTo(-30+k*10,-30-hl*.6,-48+k*14,-26-hl);g.lineTo(-4+k*12,-10);g.fill()}
 if(e>.4){g.fillStyle=horn;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-28+i*6,4);g.lineTo(-44+i*4,14+i*4);g.lineTo(-24+i*6,8);g.fill()}}
 const eo=o.eyes===undefined?1:o.eyes,ec=e>.3?'#ffd23a':'#ffe14a';if(eo>0){g.fillStyle=ec;g.beginPath();g.ellipse(14,-6,7,3.5*eo,0,0,6.28);g.fill();g.fillStyle='#1a0a0a';g.fillRect(13,-8*eo,2,4*eo);C(14,-6,12,`rgba(255,210,80,${.3*eo})`)}
 if(e>.75&&(o.eye3===undefined||o.eye3>0)){const k3=o.eye3===undefined?1:o.eye3;g.fillStyle='#ff2a1a';g.beginPath();g.ellipse(2,-18,4,6*k3,0,0,6.28);g.fill();C(2,-18,14,`rgba(255,40,20,${.4*k3})`)}
 g.restore();
 if(e>0){g.strokeStyle=`rgba(255,${80+80*Math.sin(t*5)|0},30,${.4+.5*e})`;g.lineWidth=2.5;for(const pts of[[[-50,-10],[-20,6],[10,-8],[40,6]],[[-30,22],[0,10],[30,24]],[[80,-40],[100,-60]],[[-140,20],[-110,30],[-80,18]]]){g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke()}}
 if(o.cracks){g.strokeStyle=`rgba(255,230,140,${o.cracks})`;g.lineWidth=3;for(let i=0;i<8;i++){const a=i*.8;g.beginPath();g.moveTo(Math.cos(a)*20,Math.sin(a)*12);g.lineTo(Math.cos(a)*70,Math.sin(a)*42);g.stroke()}}
 if(!o.curl)wingP(0);g.lineCap='butt';g.restore()}

/* ---------- cave & arena ---------- */
const CAVE=(()=>{const I=IS[4],L=I.L;for(const k of[.62,.55,.48,.7])for(let a=-1.57;a<4.7;a+=.3){const x=L[0]+Math.cos(a)*L[2]*k,y=L[1]+Math.sin(a)*L[2]*k*.68;if(walk(x,y)&&y<L[1])return{x,y}}return{x:L[0],y:L[1]-L[2]*.4}})();
const CAT_I=(()=>{const I={id:IS.length,name:'The Ashen Maw',min:CAT_LV,lv:'Lair · Lv 70',secret:1,raid:'cat',world:0,c:[17500,7200],sea:'#1a0604',sand:'#2a1410',grass:'#3a1a12',grass2:'#4a2016',deco:'none',npc:[],spawn:[],chest:[],dig:[],land:[],sh:[[0,0,700,500]]};
 I.S=I.sh.map(s=>[I.c[0]+s[0],I.c[1]+s[1],s[2],s[3]]);const s=I.S[0];I.bb=[s[0]-s[2],s[1]-s[3],s[0]+s[2],s[1]+s[3]];IS.push(I);return I})();
const CATC={x:CAT_I.c[0],y:CAT_I.c[1]};
Object.assign(EN,{cataclysm:{ab:'Black-flame breath, meteor storms, magma waves, eruption pillars, wing hurricanes and sky dives. Three phases.',n:'Ignivar, the Cataclysm',title:'Reborn in the Ashen Maw',lv:70,spd:110,r:72,rg:84,cd:1,boss:1,nb:1,duel:1,raid:1,hpx:40,moves:['bflame','mstorm','magwave','erupt','hurricane','skydive']}});
NEWMOB.cataclysm=1;
Object.assign(BMN,{bflame:'Black flame!',mstorm:'Meteor storm!',magwave:'Magma wave!',erupt:'Eruption!',hurricane:'Wing hurricane!',skydive:'Sky dive!'});
Object.assign(BSFX,{bflame:()=>SND4.breath(),mstorm:()=>SND3.boom(),magwave:()=>SND3.boom(),erupt:()=>SND3.boom(),hurricane:()=>SND4.gust(),skydive:()=>SND4.roar()});
function catMove(m,mv,a){const dm=m.dmg,f=m.phase3?1.35:m.phase2?1.15:1;switch(mv){
 case'bflame':for(let i=0;i<5;i++)after(i*.22,()=>{if(m.dead)return;const b=Math.atan2(P.y-m.y,P.x-m.x);hz({k:'cone',x:m.x,y:m.y,r:420,a:b,w:.55,warn:.4,dmg:dm*.9*f,col:'#3a0a2a',eff:{burn:3}})});m.hold=1.4;return 1;
 case'mstorm':for(let i=0;i<Math.round(14*f);i++)after(i*.1,()=>hz({k:'c',x:P.x+R(-180,180),y:P.y+R(-150,150),r:66,warn:.75,dmg:dm*f,met:'boulder',col:'#ff4a1a',eff:{burn:2}}));m.hold=1.2;return 1;
 case'magwave':{const px=-Math.sin(a),py=Math.cos(a);for(let row=0;row<7;row++)for(let k=-3;k<=3;k++){const x=m.x+Math.cos(a)*(100+row*90)+px*k*64,y=m.y+Math.sin(a)*(100+row*90)+py*k*64;hz({k:'c',x,y,r:46,warn:.55+row*.15,dmg:dm*.9*f,col:'#ff5a1f',eff:{burn:2,push:[m.x,m.y,500]}})}m.hold=1.3;return 1}
 case'erupt':for(let i=0;i<10;i++){const b=i/10*6.28;hz({k:'c',x:P.x+Math.cos(b)*140,y:P.y+Math.sin(b)*100,r:58,warn:.7+i*.04,dmg:dm*f,col:'#ff7a2a',eff:{burn:2}})}after(.9,()=>hz({k:'c',x:P.x,y:P.y,r:90,warn:.6,dmg:dm*1.3*f,col:'#ffd23a',eff:{burn:3},big:1}));m.hold=1.1;return 1;
 case'hurricane':for(let i=0;i<5;i++)hz({k:'cone',x:m.x,y:m.y,r:480,a:a-.6+i*.3,w:.2,warn:.45+i*.12,dmg:dm*.85*f,col:'#ffb347',eff:{push:[m.x,m.y,900]}});m.hold=1.2;return 1;
 case'skydive':{const px=P.x,py=P.y;m.diveT=1.2;hz({k:'c',x:px,y:py,r:150,warn:1.15,dmg:dm*1.7*f,col:'#ff2a1a',eff:{stun:.7,burn:3},big:1});after(1.15,()=>{if(m.dead)return;m.x=px;m.y=py;shake=Math.max(shake,22);SND3.boom();addFx({k:'shock',x:px,y:py,r:220,dur:.5})});m.hold=1.3;return 1}}
 return 0}
{const old=duelMove;duelMove=(m,mv,a)=>catMove(m,mv,a)||old(m,mv,a)}
{const _dn=drawNewMob;drawNewMob=function(m,x,y,f,bb,fx,fy){if(m.t!=='cataclysm')return _dn(m,x,y,f,bb,fx,fy);const z=m.diveT>0?Math.sin(Math.min(1,(1.2-m.diveT)/1.2)*Math.PI)*260:0;
 {const gy=y-60-z,gr=g.createRadialGradient(x,gy,20,x,gy,170);gr.addColorStop(0,'rgba(255,170,60,.55)');gr.addColorStop(.6,'rgba(255,70,20,.25)');gr.addColorStop(1,'rgba(255,40,10,0)');g.fillStyle=gr;g.beginPath();g.ellipse(x,gy,170,120,0,0,6.28);g.fill()}if(m.flash>0)g.globalAlpha=.7;drawSideDragon(x,y-30-z,.72,{evo:1,dir:P.x>=x?1:-1,flap:Math.sin(T*(m.phase3?9:6)),roar:m.hold>0});g.globalAlpha=1;
 if(Math.random()<.4)part(x+R(-80,80),y-40+R(-40,40),R(-20,20),-R(40,90),.8,pick(['#ff4a1a','#ffd23a','#3a0a0a']),R(3,7));return 1}}
Object.assign(ITEMS,{catfang:{type:'sword',name:'Cataclysm Fang',rar:'mythic',col:'#ff2a1a',b:42,cd:.3,len:70,boss:'cataclysm',desc:"A fang torn from Ignivar, the Cataclysm. It burns with black fire.",
 m1:{k:'melee',rg:96,w:1.15,d:1,kb:200,eff:{burn:2}},
 sk:[{n:'Black Flame Crescent',cd:6,m:0,desc:'Fire a huge crescent of black fire through everything.',a:[{k:'proj',spd:720,r:34,d:3.4,pierce:1,life:.6,vis:'crescent',eff:{burn:4},col:'#ff2a1a'}]},
     {n:'Cataclysm Dive',cd:11,m:10,desc:'Leap into the sky and crash down in an eruption.',a:[{k:'dive',style:'sky',max:420,r:200,d:5.5,kb:820,eff:{burn:4,stun:.6}}]}]}});
Object.assign(WART,{catfang:{sh:'serrated',c1:'#3a0a0a',c2:'#ff2a1a',guard:'dragon',hilt:'#140404',gc:'#ffd23a',glow:'#ff4a1a',runes:1}});
RDROP.cataclysm='catfang';

/* ---------- the rematch ---------- */
let CATF=null;
const catCdLeft=()=>Math.max(0,((save.catCd||0)-Date.now())/1000);
function catStart(force){if(CATF)return;if(!force){if(save.lv<CAT_LV){text(P.x,P.y-50,'You must be level '+CAT_LV,'#ff8a7a',15);return}if(catCdLeft()>0){text(P.x,P.y-50,`Ignivar is recovering · ${Math.ceil(catCdLeft())}s`,'#ff8a7a',15);return}}
 closeOv();if(P.form)endForm();if(P.fly){P.fly=null;P.z=0}tpTo(CATC.x,CATC.y+330);P.hp=maxHp();haz=[];proj=proj.filter(p=>p.own);zones=zones.filter(z=>z.own);
 const m=mk('cataclysm',CATC.x,CATC.y-120,CAT_I.id,0);m.temp=1;m.ar=560;m.hx=CATC.x;m.hy=CATC.y;m.aggro=0;mobs.push(m);CATF={m,won:0,leaveT:0};save.seen.cataclysm=1;startCat('wake',6.5)}
function upCatFight(dt){if(!CATF)return;const m=CATF.m;
 if(CATF.won){CATF.leaveT-=dt;if(CATF.leaveT<=0&&!cine){CATF=null;tpTo(CAVE.x,CAVE.y+90);banner('Back on Ember Peak','The Ashen Maw falls silent… for now')}return}
 if(P.dead){CATF=null;save.catCd=Date.now()+120000;banner('Defeated by the Cataclysm','Try again in 2 minutes');store();return}
 if(D(P.x,P.y,CATC.x,CATC.y)>1600){m.dead=1;CATF=null;arena=null;banner('You fled the Ashen Maw','');return}
 if(!m.dead){if(!m.phase2&&m.hp<m.max*.66){m.phase2=1;m.spd=m.e.spd*1.25;banner('Ignivar grows furious!','He is getting faster');SND4.roar();shake=18}
  if(!m.phase3&&m.hp<m.max*.33){m.phase3=1;m.spd=m.e.spd*1.5;flash=1;slowT=1.2;banner('CATACLYSM MODE','The sky burns red. Every attack is stronger!');SND4.roar();SND3.boom();shake=26}}
 else{CATF.won=1;CATF.leaveT=8;arena=null;save.catWins=(save.catWins||0)+1;save.catCd=Date.now()+300000;save.coins+=150000;gain(need(save.lv)*1.5);save.scales=(save.scales||0)+2;save.title='Dragonslayer Supreme';
  doCallout('CATACLYSM DEFEATED','#ff4a1a');banner('Ignivar, the Cataclysm has fallen!','+150,000 coins · 3 Dragon Scales · title: Dragonslayer Supreme');flash=1;shake=30;SFX.quest();store()}}
{const _u=update;update=function(dt){if(cine&&cine.k==='cat'){cine.t+=dt;upFx(dt);upCatCine(dt);return}_u(dt);if(!cine){upCatFight(dt);if(gameOn&&save.won&&!save.dcave&&!isOpen()&&!arena&&!RAID&&!P.dead){save.dcave=1;startCat('escape',25)}}}}
const _showWinOrig=showWin;showWin=function(){if(!save.dcave){save.dcave=1;startCat('escape',25,{win:1});return}_showWinOrig()};
{const _sn=secretNear;secretNear=function(c){_sn(c);if(P.sail||P.dead||!save.dcave)return;if(D(P.x,P.y,CAVE.x,CAVE.y)<110)c.unshift({k:'catcave',label:'Enter the Ashen Maw',s:'Enter'})}}
{const _sa=secretAct;secretAct=function(n){if(n.k==='catcave'){catGate();return 1}return _sa(n)}}
function catGate(){const lv=save.lv>=CAT_LV,cd=catCdLeft(),ok=lv&&!cd;
 open(`<h2>🌋 The Ashen Maw</h2><p><i>${lv?'"The heat is unbearable. Something enormous breathes in the dark."':'"A heat beyond anything you have felt. Return at level 70."'}</i></p>
 <p>${lv?'✔':'✘'} Level ${CAT_LV} <span style="opacity:.7">(you are ${save.lv})</span>${cd?`<br>✘ Ignivar is recovering: ${Math.ceil(cd)}s`:''}</p>
 <p style="opacity:.85"><b>Ignivar, the Cataclysm</b> · Lv 70 · three phases. Guaranteed drop: ⚔️ <b>Cataclysm Fang</b>. Plus 150,000 coins, 3 Dragon Scales and the title <b>Dragonslayer Supreme</b>. Defeated ${save.catWins||0} times.</p>
 <div class="acts"><button class="btn ${ok?'':'alt'}" data-c="catEnter" ${ok?'':'disabled'}>${lv?(cd?'Not ready':'Enter the Maw'):'Level 70 required'}</button><button class="btn alt" data-c="close">Leave</button></div>`,'catcave')}

/* ---------- cutscenes ---------- */
function startCat(kind,dur,o){if(cine)return 0;document.body.classList.add('cin');cine=Object.assign({k:'cat',kind,t:0,dur,m:{x:P.x,y:P.y},fr:{}},o||{});for(const k in K)K[k]=0;mouse.l=0;tb.atk=0;joy.on=0;P.di=dur+.5;return 1}
const cOnce=k=>{if(!cine.fr[k]){cine.fr[k]=1;return 1}return 0};
function upCatCine(dt){const c=cine,t=c.t;
 if(c.kind==='escape'){const b=[[.2,()=>tone(50,3,'sawtooth',.06,10)],[1.6,()=>{SND4.roar();shake=20}],[4,()=>SND4.gust()],[5.5,()=>SND4.gust()],[9,()=>tone(70,3,'sine',.05,-10)],[12,()=>tone(40,9,'sawtooth',.05,30)],[15,()=>SND3.boom()],[17,()=>SND3.boom()],[18,()=>{SND3.boom();SND4.roar()}],[19.5,()=>tone(1200,.6,'square',.03,-800)],[21,()=>{SND4.roar();SND4.thunder()}]];
  for(const[bt,f]of b)if(t>=bt&&cOnce('b'+bt))f();if(t>12&&t<19)shake=Math.max(shake,(t-12)*1.6);if(t>18&&cOnce('fl'))flash=1}
 if(c.kind==='wake'){if(t>.3&&cOnce('a'))tone(45,4,'sawtooth',.06,10);if(t>1.2&&cOnce('e1'))tone(300,.3,'square',.03,-200);if(t>2.2&&cOnce('e2'))tone(300,.3,'square',.03,-200);if(t>3.2&&cOnce('e3'))tone(500,.4,'square',.04,-300);if(t>4&&cOnce('r')){SND4.roar();SND3.boom();shake=28;flash=.6}}
 if(t>=c.dur){const k=c.kind,win=c.win;cine=null;cam.zk=1;document.body.classList.remove('cin');P.di=.6;
  if(k==='escape'){if(win)_showWinOrig();else banner('Ignivar fled to the Ashen Maw','A cave in his old lair on Ember Peak · Lv 70');store()}
  if(k==='wake'&&CATF&&!CATF.m.dead){startArena(CATF.m);CATF.m.aggro=1;banner(CATF.m.n,CATF.m.e.title)}}}
function drawCatCine(){const c=cine,t=c.t,k=Math.min(1,t*3,(c.dur-t)*3),bh=H*.11*k,S=Math.min(W,H)/600;
 if(c.kind==='escape'){
  if(t<9){const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#2a0606');gr.addColorStop(.6,'#6a1a0a');gr.addColorStop(1,'#1a0804');g.fillStyle=gr;g.fillRect(0,0,W,H);
   g.fillStyle='#140604';g.beginPath();g.moveTo(0,H*.8);g.lineTo(W*.3,H*.5);g.lineTo(W*.42,H*.56);g.lineTo(W*.55,H*.38);g.lineTo(W*.7,H*.6);g.lineTo(W,H*.7);g.lineTo(W,H);g.lineTo(0,H);g.fill();C(W*.55,H*.38,30*S,`rgba(255,120,40,${.5+.2*Math.sin(t*5)})`);
   for(let i=0;i<20;i++){const p=((t*.3+i*.05)%1);C((i*131)%W,H-p*H,2,`rgba(255,180,80,${.6*(1-p)})`)}
   let x=W*.45,y=H*.66,s=S*.9,fl=Math.sin(t*4),roar=t>1.4&&t<3;if(t<1.4){y=H*.74;fl=.6}if(t>3.8){const p=Math.min(1,(t-3.8)/5);x=W*.45+p*W*.5;y=H*.66-p*H*.55;s=S*.9*(1-p*.75);fl=Math.sin(t*10)}
   drawSideDragon(x,y,s,{evo:0,flap:fl,roar,eyes:t<1?Math.max(0,t-.2):1});
   if(t>1.6&&t<3)for(let i=0;i<3;i++){g.strokeStyle='rgba(255,220,180,.35)';g.lineWidth=3;g.beginPath();g.arc(x+80*s,y-100*s,(t-1.6)*200*S+i*30,0,6.28);g.stroke()}
   kcap2('Ignivar is not finished…','The wounded dragon rises one last time',3.6,8.6,'#ff8a5a')}
  else if(t<12){const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#0a0608');gr.addColorStop(1,'#2a0a06');g.fillStyle=gr;g.fillRect(0,0,W,H);
   g.fillStyle='#08040a';g.beginPath();g.moveTo(0,H);for(let i=0;i<=10;i++){g.lineTo(i/10*W,H*(.45+((i*53)%9)/30)-(i===5?H*.2:0))}g.lineTo(W,H);g.fill();const mx=W*.5,my=H*.5;g.fillStyle='#000';g.beginPath();g.ellipse(mx,my+12*S,46*S,30*S,0,Math.PI,0);g.fill();C(mx,my+6*S,30*S,`rgba(255,80,20,${.35+.2*Math.sin(t*6)})`);
   const p=(t-9)/3;drawSideDragon(W*.9-p*W*.4,H*.2+p*H*.28,S*.25*(1-p*.5),{evo:0,flap:Math.sin(t*10),dir:-1});kcap2('THE ASHEN MAW','A cave no one has ever returned from',9.3,11.8,'#ffb347')}
  else{const e=Math.max(0,Math.min(1,(t-14)/5.5));g.fillStyle='#0c0404';g.fillRect(0,0,W,H);const lv=g.createRadialGradient(W/2,H*.85,10,W/2,H*.85,W*.7);lv.addColorStop(0,`rgba(255,${120+60*e|0},40,.75)`);lv.addColorStop(1,'rgba(40,6,4,0)');g.fillStyle=lv;g.fillRect(0,0,W,H);
   for(let i=0;i<8;i++){g.fillStyle='#1a0806';g.beginPath();g.moveTo(i*W/7,0);g.lineTo(i*W/7+30*S,H*(.15+(i%3)*.06));g.lineTo(i*W/7+60*S,0);g.fill()}
   const sc=S*(.75+e*.45)*(1+Math.sin(t*20)*.01*(t>15&&t<19?1:0));drawSideDragon(W/2,H*.62,sc,{evo:e,curl:t<17.5,flap:t<17.5?-.8:Math.sin(t*4),cracks:t>14&&t<18.5?Math.min(1,(t-14)/2):0,eyes:t<19?0:1,eye3:t<19.5?0:Math.min(1,(t-19.5)*2),roar:t>21&&t<23});
   if(t>17&&t<19)for(let i=0;i<10;i++){const b=R(0,6.28);g.strokeStyle='rgba(255,230,150,.7)';g.lineWidth=3;g.beginPath();g.moveTo(W/2,H*.6);g.lineTo(W/2+Math.cos(b)*W,H*.6+Math.sin(b)*W);g.stroke()}
   kcap2('Deep in the lava, Ignivar changes…','',12.5,16.5,'#ffb347');kcap2('IGNIVAR, THE CATACLYSM','He awaits your return… at level 70.',21,25,'#ff2a1a')}}
 if(c.kind==='wake'){g.fillStyle=`rgba(8,2,2,${Math.min(.9,t)})`;g.fillRect(0,0,W,H);const e3=Math.max(0,Math.min(1,(t-3.2)*2));
  if(t>1.1){for(const[ex,ey,tt]of[[W*.43,H*.42,1.2],[W*.57,H*.42,2.2]]){const k2=Math.min(1,(t-tt)*3);if(k2>0){g.fillStyle='#ffd23a';g.beginPath();g.ellipse(ex,ey,26*S,10*S*k2,0,0,6.28);g.fill();C(ex,ey,50*S,`rgba(255,210,80,${.25*k2})`);g.fillStyle='#1a0a0a';g.fillRect(ex-2*S,ey-8*S*k2,4*S,16*S*k2)}}}
  if(e3>0){g.fillStyle='#ff2a1a';g.beginPath();g.ellipse(W/2,H*.32,12*S,20*S*e3,0,0,6.28);g.fill();C(W/2,H*.32,60*S,`rgba(255,40,20,${.35*e3})`)}
  if(t>4){g.globalAlpha=Math.min(1,(t-4)*2);drawSideDragon(W/2,H*.62,S*1.05,{evo:1,flap:Math.sin(t*6),roar:1});g.globalAlpha=1}
  kcap2('IGNIVAR, THE CATACLYSM','Reborn in the Ashen Maw',4.4,6.4,'#ff2a1a')}
 g.fillStyle='#000';g.fillRect(0,0,W,bh);g.fillRect(0,H-bh,W,bh)}
function kcap2(a,b,t0,t1,col){if(typeof kcap==='function')kcap(a,b,t0,t1,col)}
{const _dc=drawCine;drawCine=function(){if(cine&&cine.k==='cat')return drawCatCine();_dc()}}
/* red sky in Cataclysm Mode */
{const _h=hud;hud=function(){if(CATF&&CATF.m.phase3&&!CATF.m.dead&&!cine){g.fillStyle=`rgba(180,20,10,${.12+.05*Math.sin(T*3)})`;g.fillRect(0,0,W,H)}_h()}}
/* drawing: cave mouth on Ember Peak + lava cavern arena */
{const _ds=drawSecrets;drawSecrets=function(){_ds();if(save.dcave&&vis(CAVE.x,CAVE.y,300)){const x=CAVE.x,y=CAVE.y;shd(x,y+12,80,16);g.fillStyle='#1a1210';g.beginPath();g.ellipse(x,y,90,60,0,Math.PI,0);g.lineTo(x+90,y+14);g.lineTo(x-90,y+14);g.fill();
 g.fillStyle='#000';g.beginPath();g.ellipse(x,y+6,62,44,0,Math.PI,0);g.fill();C(x,y-8,26+Math.sin(T*4)*4,`rgba(255,80,20,${.35+.15*Math.sin(T*3)})`);for(let i=0;i<5;i++){tri(x-80+i*40,y-50+(i%2)*8,x-70+i*40,y-70-(i%2)*10,x-60+i*40,y-48,'#2a1a16')}
 if(Math.random()<.2)part(x+R(-30,30),y-20,R(-10,10),-R(30,60),1.4,'rgba(80,70,70,.5)',R(6,12));label(x,y-86,'🌋 The Ashen Maw · Lv 70','#ff8a5a',12)}}}
{const _di=drawIsland;drawIsland=function(I){if(I.raid!=='cat')return _di(I);const s=I.S[0],x=s[0],y=s[1];if(!vis(x,y,1000))return;
 const gr=g.createRadialGradient(x,y,s[2]*.5,x,y,s[2]*1.6);gr.addColorStop(0,'rgba(255,90,20,.35)');gr.addColorStop(1,'rgba(30,4,2,0)');g.fillStyle=gr;g.beginPath();g.ellipse(x,y,s[2]*1.6,s[3]*1.6,0,0,6.28);g.fill();
 g.fillStyle='#120604';g.beginPath();g.ellipse(x,y+20,s[2]+20,s[3]+20,0,0,6.28);g.fill();g.fillStyle='#2a1410';g.beginPath();g.ellipse(x,y,s[2],s[3],0,0,6.28);g.fill();
 for(let i=0;i<9;i++){const a=i/9*6.28+.2,px=x+Math.cos(a)*s[2]*.55,py=y+Math.sin(a)*s[3]*.55,p=.6+.4*Math.sin(T*2+i);g.fillStyle=`rgba(255,${100+60*p|0},30,.8)`;g.beginPath();g.ellipse(px,py,40,22,a,0,6.28);g.fill()}
 g.strokeStyle='rgba(255,110,40,.6)';g.lineWidth=3;for(let i=0;i<14;i++){const a=i/14*6.28;g.beginPath();g.moveTo(x+Math.cos(a)*60,y+Math.sin(a)*40);g.lineTo(x+Math.cos(a+.2)*s[2]*.9,y+Math.sin(a+.2)*s[3]*.9);g.stroke()}}}

/* ---------- admin: cutscenes ---------- */
Object.assign(CMD,{catEnter:()=>catStart(false),
 aCatEscape:()=>{closeOv();startCat('escape',25)},aCatWake:()=>{closeOv();startCat('wake',6.5)},aCatFight:()=>{closeOv();save.dcave=1;catStart(true)},aCatTp:()=>{closeOv();save.dcave=1;tpTo(CAVE.x,CAVE.y+90)},
 aCutOpen:()=>{closeOv();startIntro(0)},aCutLegend:()=>{closeOv();startKitCine('legend',32)},aCutDawk:()=>{closeOv();cine={k:'ult',kind:'dawk',t:0,dur:4.2,id:'dragon',s:{a:[{}]}};P.di=4.6},aCutKawk:()=>{closeOv();startKitCine('awk',5)},
 aCutBang:()=>{closeOv();document.body.classList.add('cin');cine={k:'kit',kind:'judg',t:0,dur:3.8,cos:1,title:'BIG BANG',dmg:0,src:{id:'kitsune',sk:1},m:{x:P.x,y:P.y},fr:{}};P.di=4.5},
 aCutHeaven:()=>{closeOv();document.body.classList.add('cin');cine={k:'kit',kind:'judg',t:0,dur:3.2,cos:0,title:'HEAVENLY FOXFIRE',dmg:0,src:{id:'kitsune',sk:1},m:{x:P.x,y:P.y},fr:{}};P.di=4.5}});
{const _sa4=showAdmin;showAdmin=function(){_sa4.apply(this,arguments);const h=`<h3>Cutscenes</h3><div class="adr"><button class="btn alt" data-c="aCatEscape">Ignivar escapes &amp; evolves</button><button class="btn alt" data-c="aCatWake">Cataclysm wakes</button><button class="btn" data-c="aCatFight">Start Cataclysm fight</button><button class="btn alt" data-c="aCatTp">Teleport to the Ashen Maw</button></div>
 <div class="adr"><button class="btn alt" data-c="aCutOpen">Opening intro</button><button class="btn alt" data-c="aCutLegend">Clash of Legends</button><button class="btn alt" data-c="aCutDawk">Dragon awakening</button><button class="btn alt" data-c="aCutKawk">Kitsune awakening</button><button class="btn alt" data-c="aCutBang">Big Bang</button><button class="btn alt" data-c="aCutHeaven">Heavenly Foxfire</button></div>`;
 const a=pn.querySelector('.acts');if(a)a.insertAdjacentHTML('beforebegin',h);else pn.insertAdjacentHTML('beforeend',h)}}
