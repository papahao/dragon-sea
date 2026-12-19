/* Dragon Sea — world bosses: Kraken, Frost Titan, Abyssal Leviathan */
Object.assign(EN,{
kraken:{ab:'Tentacle slams sweep the reef, ink clouds blind you, whirlpools drag you in, and it can grab you.',n:'The Kraken',title:'World Boss · Terror of the Deep Reef',lv:18,spd:0,r:62,rg:70,cd:1.2,boss:1,world:1,hpx:22,moves:['tentacle','ink','whirl','grab','tentacle','summon'],summon:'crab'},
titan:{ab:'Rolling avalanches, ice-pillar prisons, ground fissures, shard storms and quaking stomps.',n:'The Frost Titan',title:'World Boss · The Walking Glacier',lv:30,spd:55,r:64,rg:72,cd:1.5,boss:1,world:1,hpx:24,moves:['avalanche','pillars','fissure','shards','stomp']},
leviathan:{ab:'Tidal waves, sweeping abyss beams, lightning storms and ghostly summons. Three phases.',n:'The Abyssal Leviathan',title:'World Boss · Lord of the Abyss',lv:42,spd:130,r:58,rg:70,cd:1.1,boss:1,world:1,hpx:28,moves:['tidal','abyssbeam','lstorm','tidal','summon','charge'],summon:'ghost'}});
Object.assign(BMN,{tentacle:'Tentacle slam!',ink:'Ink cloud!',whirl:'Whirlpool!',grab:'Tentacle grab!',avalanche:'Avalanche!',pillars:'Ice prison!',fissure:'Fissures!',shards:'Shard storm!',tidal:'Tidal wave!',abyssbeam:'Abyss beam!',lstorm:'Lightning storm!'});
Object.assign(BSFX,{tentacle:()=>elSfx('water','ult'),ink:()=>elSfx('shadow','ult'),whirl:()=>elSfx('wind','ult'),grab:()=>elSfx('water','sk'),avalanche:()=>elSfx('quake','ult'),pillars:()=>elSfx('ice','ult'),fissure:()=>elSfx('quake','ult'),shards:()=>elSfx('ice','ult'),tidal:()=>{elSfx('water','ult');SFX.roar()},abyssbeam:()=>elSfx('shadow','ult'),lstorm:()=>elSfx('storm','ult')});

/* ---------- world boss islets ---------- */
const WB_ISL=[
{name:"Kraken's Reef",min:15,lv:'World boss · Lv 18',c:[2750,-3100],sea:'#1a5f80',sand:'#d9c58a',grass:'#5aa0a0',grass2:'#4a8a8a',deco:'palm',sh:[[0,0,470,340]],boss:['kraken',0,-20,470]},
{name:"Titan's Rest",min:26,lv:'World boss · Lv 30',c:[-4550,-7000],sea:'#2a6a8a',sand:'#dfe9ef',grass:'#e6f0f6',grass2:'#d0e2ec',deco:'snow',sh:[[0,0,540,390]],boss:['titan',0,0,480]},
{name:'The Abyss',min:40,lv:'World boss · Lv 42',c:[10640,-10920],sea:'#0f2a40',sand:'#3a4a5a',grass:'#1e2a3a',grass2:'#2a1e40',deco:'storm',sh:[[0,0,600,440]],boss:['leviathan',0,0,500]}];
for(const w of WB_ISL){const I={id:IS.length,secret:0,world:1,npc:[],spawn:[],chest:[],dig:[],land:[],...w};I.S=I.sh.map(s=>[I.c[0]+s[0],I.c[1]+s[1],s[2],s[3]]);const s=I.S[0];I.bb=[s[0]-s[2],s[1]-s[3],s[0]+s[2],s[1]+s[3]];IS.push(I)}

/* ---------- gear ---------- */
Object.assign(ITEMS,{
trident:{type:'sword',name:"Kraken's Trident",rar:'legendary',col:'#4fc3f7',b:20,cd:.36,len:58,el:'water',desc:'Pulled from the Kraken. The sea obeys whoever holds it.',
 m1:{k:'melee',rg:92,w:.9,d:1,kb:260},
 sk:[{n:'Tidal Thrust',cd:5,m:0,desc:'Lunge forward on a rushing wave.',a:[{k:'dash',dist:260,d:2.8,w:46,eff:{stun:.4}}]},
     {n:'Maelstrom',cd:10,m:10,desc:'A whirlpool that drags enemies in.',a:[{k:'zone',at:'aim',max:340,r:140,dur:3,tick:.25,d:.45,vac:1}]},
     {n:"Kraken's Call",cd:14,m:25,desc:'Tentacles burst from the ground around your aim.',a:[{k:'multi',times:5,gap:.12,act:{k:'aoe',at:'aim',max:360,jit:120,r:75,d:2,kb:300,delay:.45,eff:{stun:.4}}}]}]},
titanfist:{type:'style',name:'Titan Fists',rar:'mythic',col:'#a9dcf5',b:20,cd:.34,el:'ice',desc:'Fists of living glacier, taken from the Frost Titan.',
 m1:{k:'melee',rg:68,w:1,d:1,kb:300,combo:1,eff:{slow:.8}},
 sk:[{n:'Glacier Fist',cd:6,m:0,desc:'A crushing punch that freezes.',a:[{k:'melee',rg:100,w:.8,d:4,kb:700,delay:.25,eff:{frz:1}}]},
     {n:'Avalanche Rush',cd:8,m:10,desc:'Charge forward like a landslide.',a:[{k:'dash',dist:300,d:3,w:52,eff:{slow:2,stun:.4}}]},
     {n:'Titan Slam',cd:14,m:25,desc:'Leap and shatter the ground.',a:[{k:'leap',max:320,r:200,d:6,kb:600,eff:{stun:1,frz:.8}}]}]},
abyss:{type:'fruit',name:'Abyss Fruit',rar:'mythic',col:'#2a4a8a',b:24,cd:.45,el:'abyss',desc:'The dark heart of the deep sea. Only the Leviathan carries it.',
 m1:{k:'proj',spd:620,r:11,d:1,life:.6,vis:'orb',eff:{slow:1,steal:.05},col:'#3a6ab8'},m1d:'Abyss orb: slows and drains a little life.',
 sk:[{n:'Abyss Grasp',cd:6,m:0,desc:'Dark water grabs everything at a spot.',a:[{k:'aoe',at:'aim',max:350,r:130,d:2.6,eff:{root:1.5}}]},
     {n:'Tidal Wave',cd:9,m:10,desc:'A crushing wave that pierces and knocks back.',a:[{k:'proj',spd:520,r:40,d:3.2,pierce:1,kb:520,life:.8,vis:'wave',col:'#3a6ab8'}]},
     {n:'Leviathan Rising',cd:32,m:25,cine:'leviathan',desc:'Cutscene ultimate: the Leviathan rises behind you and crashes down on everything nearby.',a:[{k:'aoe',at:'self',r:360,d:13,kb:700,eff:{stun:1.2}}]}]}});
ELMAP.trident='water';ELMAP.titanfist='ice';ELMAP.abyss='abyss';ELC.abyss='#8fb0ff';
FP.abyss=[['Abyssal Hunger','Heal 2% of all damage you deal'],['Pressure','−10% max HP']];
TRINK.levscale=['Leviathan Scale','+10% max HP','#3a6ab8'];
BURST2.abyss=(x,y,r)=>{addFx({k:'swirlIn',x,y,r,dur:.5});for(let i=0;i<12;i++)drop(x,y,pick(['#2a4a8a','#3a6ab8','#8fb0ff']));decal({k:'puddle',x,y,r:r*.5,dur:3})};
SFX2.abyss=(b)=>{tone(55,.6*b,'sine',.1*b,-20);noise(.5*b,.08*b,'lowpass',500,120)};
ZONE2.ink=(z)=>{E(z.x,z.y,z.r,z.r*.6,'rgba(20,10,40,.75)');for(let i=0;i<4;i++){const ph=(T+i*.3)%1;C(z.x+Math.cos(i*1.6)*z.r*.5,z.y+Math.sin(i*1.6)*z.r*.3,3+ph*4,`rgba(80,60,120,${1-ph})`)}};
ZONE2.whirl=(z)=>{E(z.x,z.y,z.r,z.r*.6,'rgba(30,90,140,.45)');g.strokeStyle='rgba(200,240,255,.8)';g.lineWidth=3;for(let i=0;i<5;i++){const rr2=z.r*(.2+i*.18);g.beginPath();g.ellipse(z.x,z.y,rr2,rr2*.6,0,T*5+i,T*5+i+3.5);g.stroke()}};
ZONE2.water=ZONE2.whirl;

/* ---------- world boss moves ---------- */
let inkT=0;
function worldMove(m,mv,a){const dm=m.dmg;
 if(m.e.world&&!m.phase3&&m.hp<m.max*.25){m.phase3=1;slowT=1;cam.zk=1.3;shake=18;SFX.roar();banner(m.n+' is furious!','Final phase — everything gets faster')}
 switch(mv){
 case'tentacle':for(let k=0;k<3;k++){const b=a+(k-1)*.75;for(let i=0;i<8;i++){const x=m.x+Math.cos(b)*(90+i*55),y=m.y+Math.sin(b)*(90+i*55);hz({k:'c',x,y,r:48,warn:.7+k*.25+i*.03,dmg:dm,col:'#4fc3f7',eff:{push:[m.x,m.y,600]}})}}m.hold=1.2;return 1;
 case'ink':inkT=3.5;for(let i=0;i<3;i++)eZone(P.x+R(-160,160),P.y+R(-120,120),80,5,dm*.15,{slow:1},'#1a1030',{el:'ink'});m.hold=.6;return 1;
 case'whirl':eZone(P.x,P.y,150,5,dm*.15,{pull:[P.x,P.y],slow:1},'#2a6a9a',{el:'whirl'});m.hold=.5;return 1;
 case'grab':eShoot(m,a,'vine',520,1,{pull:[m.x,m.y],stun:.6});m.hold=.6;return 1;
 case'avalanche':for(let i=0;i<5;i++)after(i*.25,()=>eShoot(m,Math.atan2(P.y-m.y,P.x-m.x)+R(-.25,.25),'boulder',380,1.1,{stun:.4,push:[m.x,m.y,500]}));m.hold=1.2;return 1;
 case'pillars':{const px=P.x,py=P.y;for(let i=0;i<8;i++){const b=i/8*6.28;hz({k:'c',x:px+Math.cos(b)*120,y:py+Math.sin(b)*90,r:45,warn:.8,dmg:dm*.8,met:'icicle',col:'#bfe9ff'})}hz({k:'c',x:px,y:py,r:62,warn:1.4,dmg:dm*1.4,met:'boulder',col:'#bfe9ff',eff:{stun:.6},big:1});m.hold=1;return 1}
 case'fissure':for(const o of[-.6,0,.6])for(let i=0;i<8;i++){const x=m.x+Math.cos(a+o)*(90+i*60),y=m.y+Math.sin(a+o)*(90+i*60);hz({k:'c',x,y,r:46,warn:.5+i*.07,dmg:dm,col:'#a9dcf5',eff:{slow:1.2}})}m.hold=1.1;return 1;
 case'shards':{const n=16;for(let i=0;i<n;i++)eShoot(m,a+i/n*6.283,'ice',300,.7,{slow:1.2});after(.45,()=>{for(let i=0;i<n;i++)eShoot(m,a+(i+.5)/n*6.283,'ice',300,.7,{slow:1.2})});m.hold=.8;return 1}
 case'tidal':{const px=-Math.sin(a),py=Math.cos(a);for(let row=0;row<6;row++)for(let k=-3;k<=3;k++){const x=m.x+Math.cos(a)*(90+row*90)+px*k*62,y=m.y+Math.sin(a)*(90+row*90)+py*k*62;hz({k:'c',x,y,r:44,warn:.6+row*.16,dmg:dm*.9,col:'#4fc3f7',eff:{push:[m.x,m.y,700]}})}m.hold=1.4;return 1}
 case'abyssbeam':for(let i=0;i<5;i++)hz({k:'cone',x:m.x,y:m.y,r:520,a:a-1+i*.5,w:.18,warn:.5+i*.25,dmg:dm*1.2,col:'#6b4fa8',eff:{slow:1.5}});m.hold=1.8;return 1;
 case'lstorm':for(let i=0;i<10;i++)after(i*.12,()=>hz({k:'c',x:P.x+R(-150,150),y:P.y+R(-150,150),r:58,warn:.65,dmg:dm*.9,col:'#c99bff',eff:{stun:.3}}));m.hold=.7;return 1}
 return 0}
{const oldDuel=duelMove;duelMove=(m,mv,a)=>worldMove(m,mv,a)||oldDuel(m,mv,a)}
function upWorld(dt){if(inkT>0)inkT-=dt}
function drawInk(){if(inkT<=0)return;const a=Math.min(1,inkT)*.85;seed=31;for(let i=0;i<9;i++){const x=rnd()*W,y=rnd()*H,r=80+rnd()*140;g.fillStyle=`rgba(15,8,30,${a})`;g.beginPath();g.arc(x,y,r,0,6.28);g.fill();for(let k=0;k<5;k++){const b=rnd()*6.28;g.beginPath();g.arc(x+Math.cos(b)*r,y+Math.sin(b)*r,r*.3,0,6.28);g.fill()}}}
function worldKill(m){if(!m.e||!m.e.world)return;const first=!save.wb||!save.wb[m.t];save.wb=save.wb||{};save.wb[m.t]=1;doCallout('World boss defeated!','#ffd23a');
 const drop={kraken:'trident',titan:'titanfist',leviathan:'abyss'}[m.t];
 if(drop&&(Math.random()<.25)){if(drop==='abyss')pickups.push({k:'fruit',id:'abyss',x:m.x,y:m.y+40,cool:.6});else if(!save.own.includes(drop))pickups.push({k:'gear',id:drop,x:m.x-50,y:m.y+20,cool:.6});else{save.coins+=20000;text(m.x,m.y-80,'Duplicate drop → +20,000 coins','#f2c14e',14)}}
 if(m.t==='leviathan'&&first){giveTrinket('levscale');banner('Leviathan Scale','+10% max HP, permanent')}}
function drawWorldBoss(m,x,y,f,bb,fx,fy){const t=m.t,s=m.r/60;
 if(t==='kraken'){E(x,y+10,m.r*1.5,m.r*.8,'rgba(10,40,70,.8)');g.strokeStyle='rgba(200,240,255,.5)';g.lineWidth=3;for(let i=0;i<3;i++){g.beginPath();g.ellipse(x,y+10,m.r*(1+i*.2),m.r*(.5+i*.1),0,T*2+i,T*2+i+3);g.stroke()}
  for(let i=0;i<8;i++){const b=i/8*6.28+.2,wave=Math.sin(T*3+i)*18,len=110+Math.sin(T*2+i*1.7)*20;g.strokeStyle=f('#a33a5a');g.lineCap='round';g.lineWidth=16*s;g.beginPath();g.moveTo(x+Math.cos(b)*m.r*.6,y+Math.sin(b)*m.r*.4);
   g.quadraticCurveTo(x+Math.cos(b)*len*.6+wave,y+Math.sin(b)*len*.4-20,x+Math.cos(b+.2)*len,y+Math.sin(b+.2)*len*.65);g.stroke();g.lineWidth=5*s;g.strokeStyle=f('#e08aa0');g.stroke()}g.lineCap='butt';
  E(x,y-20+bb,m.r*.95,m.r*.8,f('#b8405e'));E(x,y-34+bb,m.r*.6,m.r*.4,f('#d0607a'));for(const sd of[-1,1]){C(x+sd*22*s,y-12+bb,11*s,'#ffe14a');E(x+sd*22*s,y-12+bb,3*s,9*s,'#111')}for(let i=0;i<6;i++)C(x-30*s+i*12*s,y-50*s+bb,4*s,f('#e08aa0'))}
 else if(t==='titan'){shd(x,y+m.r*.8,m.r*1.1,m.r*.35);for(const sd of[-1,1]){g.fillStyle=f('#9ac0d8');rr(x+sd*m.r*.9-16,y-10+Math.sin(T*2)*sd*4,32,56,10);g.fill();C(x+sd*m.r*.9,y+46,18,f('#b8d8ec'))}
  g.fillStyle=f('#b8d8ec');rr(x-m.r*.75,y-m.r*.9+bb,m.r*1.5,m.r*1.5,18);g.fill();g.fillStyle=f('#d8ecf6');rr(x-m.r*.5,y-m.r*.7+bb,m.r,m.r*.5,12);g.fill();
  for(let i=0;i<5;i++)drawSpike(x-m.r*.6+i*m.r*.3,y-m.r*.85+bb,22+(i%2)*14,9,'#7fc8ec','#ffffff');C(x-14,y-m.r*.45+bb,6,'#4fe0ff');C(x+14,y-m.r*.45+bb,6,'#4fe0ff');
  if(Math.random()<.15)part(x+R(-m.r,m.r),y-m.r+R(0,20),0,-30,.8,'#ffffff',3)}
 else if(t==='leviathan'){m.trail=m.trail||[];const last=m.trail[0];if(!last||D(last.x,last.y,x,y)>14){m.trail.unshift({x,y});if(m.trail.length>14)m.trail.pop()}
  for(let i=m.trail.length-1;i>=1;i--){const p=m.trail[i],r2=m.r*(1-i/18);E(p.x,p.y+8,r2,r2*.7,f(i%2?'#1e4a5a':'#245a6a'));C(p.x,p.y-r2*.4,r2*.25,`rgba(120,220,255,${.4+.3*Math.sin(T*4+i)})`)}
  g.save();g.translate(x,y);g.rotate(m.face);E(0,0,m.r*1.1,m.r*.7,f('#2a6a7a'));E(m.r*.7,0,m.r*.6,m.r*.45,f('#2f7a8a'));for(const sd of[-1,1]){tri(-m.r*.3,sd*m.r*.5,m.r*.2,sd*m.r*1.1,m.r*.4,sd*m.r*.5,f('#4fc3c7'));C(m.r*.95,sd*m.r*.22,6,'#c8f0ff')}
  g.fillStyle='#fff';for(let i=0;i<4;i++)tri(m.r*1.15,-12+i*8,m.r*1.32,-8+i*8,m.r*1.15,-4+i*8,'#ffffff');g.restore();if(m.phase3)C(x,y,m.r*1.3,`rgba(120,60,200,${.15+.1*Math.sin(T*8)})`)}}

/* ---------- Leviathan Rising cutscene ---------- */
function upLevUlt(dt){const c=cine,t=c.t;
 if(t<1.55){P.z=Math.min(1,t/1.2)*40;shake=Math.min(10,t*7);if(Math.random()<.5)drop(P.x+R(-200,200),P.y+R(-150,150),pick(['#2a4a8a','#8fb0ff','#ffffff']));if(at2(c,.4)||at2(c,1))SFX2.abyss(1.3)}
 if(!c.slam&&t>=1.55){c.slam=1;P.z=0;const src={id:c.id,sk:1};runAct(c.s.a[0],c.id,c.base,src);flash=.8;shake=30;hitStop=.16;SFX2.abyss(1.8);elSfx('water','ult');addFx({k:'shock',x:P.x,y:P.y,r:480,dur:.6});
  for(let i=0;i<10;i++){const b=i/10*6.28;BURST2.abyss(P.x+Math.cos(b)*240,P.y+Math.sin(b)*170,70);burstFx('water',P.x+Math.cos(b)*240,P.y+Math.sin(b)*170,70)}}
 c.lt=t;if(t>=c.dur){cine=null;P.di=.6;P.z=0}}
function drawLevCine(){const t=cine.t,k=Math.min(1,t*3,(cine.dur-t)*3),bh=H*.13*k;g.fillStyle=`rgba(5,20,40,${(t<1.55?.6:.25)*k})`;g.fillRect(0,0,W,H);
 if(t<1.6){const p=Math.min(1,t/1.4),cx=W/2,cy=H*.55;g.globalAlpha=.75*k;for(let i=0;i<18;i++){const a2=-1.2+i*.14+p*.6,r=H*.35;E(cx+Math.cos(a2)*r*1.3,cy-Math.sin(a2*1.4)*r*.5*p-i*2,30-i,22-i*.8,i%2?'#1e4a5a':'#245a6a')}E(cx+H*.42,cy-H*.25*p,48,32,'#2f7a8a');C(cx+H*.46,cy-H*.27*p,7,'#c8f0ff');g.globalAlpha=1}
 g.fillStyle='#000';g.fillRect(0,0,W,bh);g.fillRect(0,H-bh,W,bh);
 if(t>.5&&t<1.6){const a=Math.min(1,(t-.5)*4,(1.6-t)*5),y=H-bh-40;g.globalAlpha=a;g.fillStyle='rgba(5,20,40,.8)';g.fillRect(0,y-50,W,74);label(W/2,y,'LEVIATHAN RISING','#8fb0ff',W<600?34:54,"'Pirata One',serif",400);label(W/2,y+20,'Abyss Fruit · Ultimate','#f6ead0',14);g.globalAlpha=1}}
