/* Dragon Sea — boss gear, sounds, poses, ultimate cutscene */
Object.assign(ITEMS,{
hook:{type:'sword',name:'Barnacle Hook',rar:'rare',col:'#8a9aa6',b:15,cd:.38,len:50,boss:'barnacle',desc:"Captain Barnacle's hook. Drags enemies to you.",
 m1:{k:'melee',rg:80,w:1.1,d:1,kb:200},
 sk:[{n:'Hook Throw',cd:6,m:0,desc:'Hurl the hook and drag an enemy in.',a:[{k:'proj',spd:720,r:10,d:2.2,life:.6,vis:'harpoon',hook:1,eff:{stun:.6},col:'#8a9aa6'}]},
     {n:'Anchor Spin',cd:8,m:10,desc:'Whirl the hook on its chain around you.',a:[{k:'multi',times:4,gap:.15,act:{k:'aoe',at:'self',r:115,d:.8,kb:220,col:'#8a9aa6'}}]}]},
briar:{type:'style',name:'Briar Knuckles',rar:'rare',col:'#6fa046',b:13,cd:.3,boss:'thorn',desc:'Thorned fists torn from the Thornback Golem.',
 m1:{k:'melee',rg:62,w:1,d:1,kb:180,combo:1,eff:{poison:1.5}},
 sk:[{n:'Thorn Jab',cd:6,m:0,desc:'Thorns burst from the ground in a line.',a:[{k:'line',n:5,step:62,r:50,d:2,gap:.06,eff:{poison:3},col:'#6fa046'}]},
     {n:'Root Trap',cd:10,m:10,desc:'Roots grab everything at a spot.',a:[{k:'aoe',at:'aim',max:340,r:120,d:1.8,eff:{root:2.5,poison:3},col:'#6fa046'}]}]},
frostfang:{type:'sword',name:'Frostfang',rar:'legendary',col:'#9fe0ff',b:21,cd:.34,len:56,boss:'yeti',desc:"Carved from Frostmaw's fang. It never thaws.",
 m1:{k:'melee',rg:86,w:1.15,d:1,kb:220,eff:{slow:.8}},
 sk:[{n:'Glacial Slash',cd:5,m:0,desc:'A freezing crescent that pierces.',a:[{k:'proj',spd:600,r:30,d:3,pierce:1,life:.75,vis:'crescent',eff:{frz:1.2},col:'#bfe9ff'}]},
     {n:'Avalanche',cd:8,m:10,desc:'A line of ice spikes that freezes.',a:[{k:'line',n:6,step:62,r:52,d:2.2,gap:.05,eff:{frz:1.5},col:'#bfe9ff'}]},
     {n:'Blizzard Ring',cd:14,m:25,desc:'An exploding ring of blizzard.',a:[{k:'aoe',at:'self',r:210,d:4.2,kb:300,eff:{frz:2},col:'#bfe9ff'}]}]},
scepter:{type:'gun',name:'Sun Scepter',rar:'legendary',col:'#f2c14e',b:24,cd:.6,boss:'sandking',desc:"Ozrah's scepter. Fires captured sunlight.",
 m1:{k:'proj',spd:900,r:8,d:1,pierce:1,life:.6,vis:'bolt',col:'#ffe9a0'},
 sk:[{n:'Sun Beam',cd:7,m:0,desc:'Charge, then fire a burning beam.',a:[{k:'beam',len:620,w:32,d:4.2,charge:.35,eff:{burn:3},col:'#ffd23a'}]},
     {n:'Solar Flare',cd:10,m:10,desc:'A blinding flare that stuns.',a:[{k:'aoe',at:'aim',max:360,r:140,d:4,delay:.6,eff:{stun:1.2,burn:2},col:'#ffd23a'}]}]},
gauntlet:{type:'style',name:"Warden's Gauntlet",rar:'legendary',col:'#ff5a1f',b:17,cd:.3,boss:'warden',desc:"The Magma Warden's molten fists.",
 m1:{k:'melee',rg:66,w:1,d:1,kb:220,combo:1,eff:{burn:2}},
 sk:[{n:'Lava Punch',cd:5,m:0,desc:'A huge molten punch.',a:[{k:'melee',rg:92,w:.8,d:3.8,kb:620,delay:.22}]},
     {n:'Magma Rush',cd:8,m:10,desc:'Dash forward, leaving lava behind.',a:[{k:'dash',dist:260,d:2.8,w:46,trail:1,eff:{burn:3}}]},
     {n:'Eruption Fist',cd:13,m:25,desc:'Leap and punch the ground into an eruption.',a:[{k:'leap',max:300,r:170,d:5.5,kb:450,eff:{burn:4}}]}]}});
Object.assign(ELMAP,{hook:'steel',briar:'thorn',frostfang:'ice',scepter:'sun',gauntlet:'magma'});for(const id in ELMAP)ITEMS[id].el=ELMAP[id];
ELC.thorn='#c6ee8a';ELC.sun='#ffe14a';
const BDROP={barnacle:'hook',thorn:'briar',yeti:'frostfang',sandking:'scepter',warden:'gauntlet'};
ITEMS.magma.sk[2]={n:'Volcano God',cd:30,m:25,cine:'volcano',desc:'Cutscene ultimate: rise into the sky, then erupt the whole area with lava geysers and meteors.',a:[{k:'aoe',at:'self',r:330,d:12,kb:600,eff:{burn:5},col:'#ff3d1f'}]};

/* ---------- sound ---------- */
let NB=null;function nbuf(){if(!NB&&AC){const n=AC.sampleRate;NB=AC.createBuffer(1,n,n);const d=NB.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1}return NB}
function noise(dur,vol,type,f1,f2,delay=0){if(!AC)return;try{const t=AC.currentTime+delay,s=AC.createBufferSource();s.buffer=nbuf();s.loop=true;const fl=AC.createBiquadFilter();fl.type=type;fl.frequency.setValueAtTime(f1,t);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,t+dur);fl.Q.value=type==='bandpass'?2:.7;
 const v=AC.createGain();v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(Math.max(.0002,vol*(typeof GVOL==='number'?GVOL:1)),t+Math.min(.02,dur/4));v.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(fl).connect(v).connect(AC.destination);s.start(t);s.stop(t+dur+.05)}catch(e){}}
const sfxT={};
function elSfx(el,kind){const big=kind==='ult'?1.6:kind==='sk'?1:.5,k=el+kind;if(T-(sfxT[k]??-9)<.06)return;sfxT[k]=T;if(typeof SFX2!=='undefined'&&SFX2[el]){SFX2[el](big);return}
 switch(el){
 case'fire':noise(.35*big,.12*big,'lowpass',2400,400);tone(220,.3,'sawtooth',.03*big,-120);break;
 case'magma':noise(.6*big,.15*big,'lowpass',700,120);tone(55,.6*big,'sawtooth',.06*big,-15);break;
 case'ice':tone(1900,.18,'sine',.05*big);tone(2600,.15,'sine',.04*big,0,.06);noise(.12,.06*big,'highpass',5000);break;
 case'wind':noise(.45*big,.1*big,'bandpass',400,1800);break;
 case'storm':noise(.25*big,.18*big,'highpass',900,300);tone(80,.3,'square',.05*big,200);break;
 case'water':noise(.3*big,.1*big,'bandpass',900,300);tone(520,.2,'sine',.04*big,-320);break;
 case'venom':noise(.35*big,.06*big,'highpass',3500);tone(300,.15,'sine',.03,-150);break;
 case'shadow':tone(140,.35*big,'sawtooth',.05*big,360);noise(.35*big,.06*big,'lowpass',300,1400);break;
 case'quake':case'anchor':tone(48,.5*big,'square',.08*big,-10);noise(.45*big,.14*big,'lowpass',320,80);break;
 case'thorn':noise(.15,.07*big,'bandpass',1500,600);tone(180,.15,'triangle',.04*big,-60);break;
 case'sun':tone(880,.4*big,'sine',.05*big,440);noise(.3*big,.05*big,'highpass',3000);break;
 case'gun':noise(.14,.18*big,'bandpass',1800,500);tone(280,.12,'square',.05*big,-220);break;
 case'harpoon':noise(.12,.1*big,'bandpass',1200,400);tone(600,.15,'triangle',.04,-400);break;
 case'cannon':noise(.55,.22*big,'lowpass',500,80);tone(60,.4,'square',.08,-25);break;
 case'fist':case'iron':noise(.08,.12*big,'lowpass',700);tone(120,.08,'square',.05*big,-50);break;
 default:tone(2100+(el==='moon'?600:el==='coral'?-300:el==='twin'?300:0),.14,'triangle',.04*big,-500);noise(.06,.06*big,'highpass',4000)}}
const BSFX={charge:()=>{SFX.roar();noise(.6,.1,'lowpass',400,100)},claw:()=>elSfx('fist','ult'),cannons:()=>elSfx('cannon','sk'),summon:()=>elSfx('shadow','ult'),ring:()=>elSfx('quake','ult'),volley:()=>elSfx('thorn','ult'),
 vine:()=>elSfx('thorn','sk'),roots:()=>elSfx('quake','sk'),boulder:()=>{elSfx('ice','sk');elSfx('quake','sk')},frostbreath:()=>{elSfx('wind','ult');elSfx('ice','sk')},icicles:()=>elSfx('ice','ult'),stomp:()=>elSfx('quake','ult'),
 beam:()=>elSfx('sun','ult'),quicksand:()=>elSfx('wind','sk'),sandstorm:()=>elSfx('wind','ult'),lava:()=>elSfx('magma','sk')};

/* ---------- poses, hit-stop ---------- */
let hitStop=0;
const setPose=(k,dur)=>{P.pose={k,t:0,dur}};
function poseOff(){const q=P.pose;if(!q)return[0,0];const p=q.t/q.dur,f=P.face;
 if(q.k==='lunge'){const s=Math.sin(p*Math.PI)*9;return[Math.cos(f)*s,Math.sin(f)*s]}
 if(q.k==='recoil'){const s=-(1-p)*6;return[Math.cos(f)*s,Math.sin(f)*s]}return[0,0]}
function drawCast(x,y){const q=P.pose;if(!q||q.k!=='cast')return;const p=q.t/q.dur,id=curItem(),c=id?ITEMS[id].col:'#fff';
 g.globalAlpha=1-p*.5;for(const sd of[-1,1])C(x+sd*10,y-30-Math.sin(p*Math.PI)*6,5,c);C(x,y-34,10*(1-p)+4,c+'55');g.globalAlpha=1}
const FX2={
 castring:(o,p,a)=>{g.strokeStyle=o.col;g.globalAlpha=a;g.lineWidth=3;g.beginPath();g.ellipse(o.x,o.y+8,20+p*70,(20+p*70)*.45,0,0,6.28);g.stroke();for(let i=0;i<8;i++){const b=i/8*6.28+p;g.beginPath();g.moveTo(o.x+Math.cos(b)*(16+p*40),o.y-10+Math.sin(b)*(16+p*40)*.6);g.lineTo(o.x+Math.cos(b)*(26+p*60),o.y-10+Math.sin(b)*(26+p*60)*.6);g.stroke()}g.globalAlpha=1},
 spin:(o,p,a)=>{g.strokeStyle=o.col;g.globalAlpha=a;g.lineWidth=10;g.beginPath();g.arc(o.x,o.y-4,o.r,P.face+p*6.28,P.face+p*6.28+4.5);g.stroke();g.lineWidth=3;g.strokeStyle='#fff';g.beginPath();g.arc(o.x,o.y-4,o.r+8,P.face+p*6.28,P.face+p*6.28+3.5);g.stroke();g.globalAlpha=1},
 sunburst:(o,p,a)=>{g.globalAlpha=a;for(let i=0;i<12;i++){const b=i/12*6.28+p;g.strokeStyle=i%2?'#ffe14a':'#fff3b0';g.lineWidth=4;g.beginPath();g.moveTo(o.x+Math.cos(b)*o.r*.2,o.y+Math.sin(b)*o.r*.14);g.lineTo(o.x+Math.cos(b)*o.r*(.6+p*.6),o.y+Math.sin(b)*o.r*(.4+p*.4));g.stroke()}C(o.x,o.y,o.r*.4*(1-p),'rgba(255,240,180,.7)');g.globalAlpha=1},
 shock:(o,p,a)=>{g.strokeStyle=`rgba(255,255,255,${a*.8})`;g.lineWidth=4;g.beginPath();g.ellipse(o.x,o.y,o.r*p,o.r*p*.55,0,0,6.28);g.stroke()},
 magic:(o,p,a)=>{g.strokeStyle=o.col;g.globalAlpha=a;g.lineWidth=3;g.setLineDash([10,8]);g.lineDashOffset=-T*60;g.beginPath();g.ellipse(o.x,o.y,o.r,o.r*.5,0,0,6.28);g.stroke();g.beginPath();g.ellipse(o.x,o.y,o.r*.7,o.r*.35,0,0,6.28);g.stroke();g.setLineDash([]);g.globalAlpha=1}};

/* ---------- boss poses ---------- */
function bossPoseFx(m,x,y,fx,fy){const q=m.pose;if(!q)return;const p=Math.min(1,q.t/q.dur),k=q.k,a=1-p*.3;
 switch(k){
 case'claw':for(const sd of[-1,1]){const cx=x+fx*m.r*.9+(-fy)*sd*m.r*.7,cy=y+fy*m.r*.6+fx*sd*m.r*.5-m.r*.6*Math.sin(p*Math.PI);C(cx,cy,m.r*.38,'#d9452f');C(cx,cy-m.r*.2,m.r*.18,'#ff8a6a')}break;
 case'boulder':C(x,y-m.r-30-p*10,14+p*14,'#bfe9ff');C(x-5,y-m.r-36-p*10,6+p*5,'#ffffff');break;
 case'beam':{const sx=x+fx*62,sy=y+fy*62-30*p;C(sx,sy,10+p*14,`rgba(255,225,74,${.4+.4*p})`);for(let i=0;i<6;i++){const b=i/6*6.28+T*4;g.strokeStyle='#ffe14a';g.lineWidth=2;g.beginPath();g.moveTo(sx,sy);g.lineTo(sx+Math.cos(b)*30*p,sy+Math.sin(b)*30*p);g.stroke()}break}
 case'frostbreath':if(Math.random()<.5)addFx({k:'puff',x:x+fx*m.r,y:y-12+fy*m.r*.6,s:8,col:'#ffffff',dur:.6});break;
 case'roots':case'vine':case'ring':case'volley':case'lava':case'stomp':{const c=m.t==='warden'?'#ff7a2a':m.t==='yeti'?'#bfe9ff':'#8fd14f';g.globalAlpha=.5*a;g.strokeStyle=c;g.lineWidth=4;g.beginPath();g.ellipse(x,y+m.r*.7,m.r+10+p*16,(m.r+10+p*16)*.4,0,0,6.28);g.stroke();g.globalAlpha=1;break}
 case'cannons':if(Math.random()<.3)addFx({k:'puff',x:x-fx*m.r,y:y-m.r*.4,s:10,col:'#888888',dur:.7});break}}
function startBossPose(m,mv){const dur=Math.max(.5,m.hold||m.pre||.6);m.pose={k:mv,t:0,dur};(BSFX[mv]||(()=>{}))();
 if(mv==='summon'||mv==='sandstorm'||mv==='quicksand')addFx({k:'magic',x:m.x,y:m.y+m.r*.6,r:m.r+50,col:mv==='summon'?'#c99bff':'#e0c48a',dur:1});
 if(mv==='stomp'||mv==='ring')after(dur*.95,()=>{addFx({k:'shock',x:m.x,y:m.y+m.r*.5,r:m.r+200,dur:.4});burstFx(m.t==='yeti'?'ice':m.t==='warden'?'magma':'quake',m.x,m.y+10,m.r+40,1);hitStop=.06})}
function upBossPose(m,dt){const q=m.pose;if(!q)return;q.t+=dt;const p=q.t/q.dur;if(['stomp','ring'].includes(q.k)&&m.t!=='thorn')m.z=Math.sin(Math.min(1,p)*Math.PI)*34;if(p>=1){m.pose=null;m.z=0}}

/* ---------- boss loot ---------- */
function bossLoot(m){const id=BDROP[m.t];const lc=Math.round(ecoin(m.lv)*12);pickups.push({k:'loot',x:m.x+50,y:m.y+20,c:lc,cool:.6});
 if(id&&Math.random()<.2){if(!save.own.includes(id))pickups.push({k:'gear',id,x:m.x-50,y:m.y+20,cool:.6});else{save.coins+=lc;text(m.x,m.y-80,`Duplicate ${ITEMS[id].name} → +${lc} coins`,'#f2c14e',14)}}}
function collect(p){p.gone=1;
 if(p.k==='loot'){save.coins+=p.c;save.pot=Math.min(5,save.pot+2);text(p.x,p.y-40,`+${p.c.toLocaleString()} coins · +2 potions`,'#f2c14e',16);burst(p.x,p.y,'#f2c14e',30,1.2);SFX.coin();SFX.coin()}
 else if(p.k==='gear'){const it=ITEMS[p.id];if(!save.own.includes(p.id))save.own.push(p.id);if(!save.eq[it.type])save.eq[it.type]=p.id;doCallout('Boss drop!',RAR[it.rar].c);banner(it.name,`${RAR[it.rar].n} ${CAT[it.type].toLowerCase()} — equip it from your bag (I)`);SFX.lvl();burst(p.x,p.y,RAR[it.rar].c,40,1.5)}
 store()}
function drawLootPickup(p){const bb=Math.sin(T*3)*3;
 if(p.k==='loot'){shd(p.x,p.y+14,24,7);C(p.x,p.y-4,38,`rgba(255,215,90,${.15+.1*Math.sin(T*4)})`);g.fillStyle='#c9932a';g.fillRect(p.x-20,p.y-8+bb,40,22);g.fillStyle='#f2c14e';g.beginPath();g.moveTo(p.x-20,p.y-8+bb);g.quadraticCurveTo(p.x,p.y-28+bb,p.x+20,p.y-8+bb);g.fill();g.fillStyle='#7a4a1e';g.fillRect(p.x-20,p.y-2+bb,40,4);g.fillRect(p.x-3,p.y-6+bb,6,10);label(p.x,p.y-34+bb,'Boss loot','#f2c14e',12);return}
 const it=ITEMS[p.id],c=RAR[it.rar].c;g.globalAlpha=.35+.15*Math.sin(T*5);g.fillStyle=c;g.fillRect(p.x-8,p.y-160,16,160);g.globalAlpha=1;C(p.x,p.y,30,c+'33');iconAt(p.x,p.y-10+bb,16,p.id);label(p.x,p.y-36+bb,it.name,c,13)}

/* ---------- Volcano God cutscene ---------- */
function startUlt(id,s){cine={k:'ult',kind:s.cine,t:0,dur:2.9,id,s,base:ITEMS[id].b*dmgMul(id)};P.di=3.2;if(s.cine==='supernova'){SFX2.celestial(1);tone(50,2.4,'sine',.07,40)}else if(s.cine==='leviathan'){SFX2.abyss(1.5);tone(45,2.4,'sine',.08,25)}else{elSfx('magma','ult');tone(40,2.4,'sawtooth',.06,30)}}
function upUlt(dt){const c=cine,t=c.t;
 if(t<1.55){P.z=Math.min(1,t/1.2)*80;shake=Math.min(14,t*10);for(let i=0;i<4;i++){const b=T*6+i*1.57+Math.random(),r=40+Math.random()*30;part(P.x+Math.cos(b)*r,P.y-P.z+Math.sin(b)*r*.6,-Math.sin(b)*120,Math.cos(b)*80,.5,pick(['#ff3d1f','#ffb347','#5a1a10']),R(4,8))}
  if(Math.random()<.4)burstFx('magma',P.x+R(-200,200),P.y+R(-140,140),40)}
 if(!c.slam&&t>=1.55){c.slam=1;P.z=0;const src={id:c.id,sk:1};runAct(c.s.a[0],c.id,c.base,src);flash=.9;shake=28;hitStop=.16;elSfx('magma','ult');elSfx('quake','ult');elSfx('cannon','ult');
  addFx({k:'shock',x:P.x,y:P.y,r:420,dur:.6});for(let i=0;i<10;i++){const b=i/10*6.28;burstFx('magma',P.x+Math.cos(b)*230,P.y+Math.sin(b)*160,70)}
  for(let i=0;i<14;i++){const x=P.x+R(-320,320),y=P.y+R(-230,230);after(.25+i*.12,()=>{pfx.push({x,y,r:80,t:0,dur:.5,col:'#ff3d1f'});after(.5,()=>{circHit(x,y,80,c.base*2.2,300,{burn:3},src);burstFx('magma',x,y,80);elSfx('cannon','sk')})})}}
 if(t>=c.dur){cine=null;P.di=.6;P.z=0}}
function drawUltCine(){const t=cine.t,k=Math.min(1,t*3,(cine.dur-t)*3),bh=H*.13*k;
 const gr=g.createRadialGradient(W/2,H/2,H*.2,W/2,H/2,H*.9);gr.addColorStop(0,'rgba(255,60,20,0)');gr.addColorStop(1,`rgba(120,10,0,${.55*k})`);g.fillStyle=gr;g.fillRect(0,0,W,H);
 g.fillStyle='#000';g.fillRect(0,0,W,bh);g.fillRect(0,H-bh,W,bh);
 if(t>.5&&t<1.6){const a=Math.min(1,(t-.5)*4,(1.6-t)*5),y=H-bh-40,sc=1+Math.max(0,.75-t)*.8;g.globalAlpha=a;g.fillStyle='rgba(40,6,0,.75)';g.fillRect(0,y-50,W,74);g.save();g.translate(W/2,y);g.scale(sc,sc);label(0,0,'VOLCANO GOD','#ffb347',W<600?36:58,"'Pirata One',serif",400);g.restore();label(W/2,y+20,'Magma Fruit · Ultimate','#f6ead0',14);g.globalAlpha=1}}
