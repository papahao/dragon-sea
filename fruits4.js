/* Dragon Sea v15 — Wolf (hybrid) & Dragon (full transformation) fruits, unique fighting-style moves */
ELMAP.wolf='wild';ELMAP.dragon='dragon';ELC.wild='#efe4cc';ELC.dragon='#ffb347';
Object.assign(ITEMS,{
 wolf:{type:'fruit',name:'Wolf Fruit',rar:'legendary',col:'#c9bda5',el:'wild',b:19,cd:.34,desc:'Become half-wolf. Pounce, howl, and turn into a Wolf Hybrid with faster claws that heal you.',
  m1:{k:'melee',rg:64,w:1.1,d:1,kb:90},m1d:'Claw swipe: quick wide slashes.',
  sk:[{n:'Pounce',cd:6,m:0,desc:'Leap onto the nearest enemy and maul it.',a:[{k:'pounce',rg:340,r:75,d:2.6,kb:300,eff:{stun:.4}}]},
      {n:'Howl',cd:11,m:10,desc:'A terrifying howl that stuns and weakens everything around you.',a:[{k:'howl',r:230,d:1.2,eff:{stun:.9,weak:4}}]},
      {n:'Wolf Hybrid',cd:30,m:25,desc:'Transform into a half-wolf for 20s: faster claws that heal you, +30% speed, stronger Pounce and Howl.',a:[{k:'form',form:'wolf',dur:20}]}]},
 dragon:{type:'fruit',name:'Dragon Fruit',rar:'mythic',col:'#ff5a1f',el:'dragon',b:25,cd:.45,desc:'The rarest fruit. Breathe fire, and transform into a full dragon that flies over everything.',
  m1:{k:'melee',rg:72,w:1.2,d:1.1,kb:140,eff:{burn:1}},m1d:'Dragon claw: a heavy burning swipe.',
  sk:[{n:'Fire Breath',cd:7,m:0,desc:'Breathe a stream of fire in front of you for 1.4 seconds.',a:[{k:'breath',rg:270,w:.42,dur:1.4,tick:.1,d:.38,eff:{burn:2},hits:10}]},
      {n:'Wing Gust',cd:9,m:10,desc:'Beat your wings and blast everything in front of you far away.',a:[{k:'gust',rg:250,w:.9,d:2,kb:950,eff:{slow:2}}]},
      {n:'Dragon Form',cd:40,m:25,desc:'Cutscene, then become a full dragon for 15s. You fly, shoot fireballs and get 4 new moves. You take 30% less damage.',a:[{k:'form',form:'dragon',dur:15}]},
      {n:'Dragon Rush',cd:9,m:40,desc:'Charge forward on all fours, clawing everything in your path.',a:[{k:'drush',dist:460,w:70,d:3,kb:500,eff:{burn:3}}]}]}});
FRUITS.push('wolf','dragon');for(const id of['wolf','dragon'])ITEMS[id].moves=ITEMS[id].sk.length;
const WFORM_M1={k:'melee',rg:74,w:1.3,d:1.25,kb:120,eff:{steal:.06}};
const DFORM_M1={k:'proj',spd:640,r:16,d:1.4,life:.7,boom:60,vis:'dfire',eff:{burn:2},col:'#ff7a2a'};
const DFORM_SK=[
 {n:'Tail Sweep',cd:4,m:0,desc:'Swing your huge tail all the way around you.',a:[{k:'tail',r:190,d:3.2,kb:700,eff:{stun:.4}}]},
 {n:'Dragon Roar',cd:9,m:0,desc:'A roar that stuns and weakens everything nearby.',a:[{k:'roar',r:300,d:1.5,eff:{stun:1.4,weak:5}}]},
 {n:'Dragon Dive',cd:8,m:0,desc:'Soar up, then crash down on your aim in a fiery explosion.',a:[{k:'ddive',max:420,r:180,d:5,kb:700,eff:{burn:4}}]},
 {n:'Inferno',cd:14,m:0,desc:'Fireballs rain down all around you for 3 seconds.',a:[{k:'inferno',r:320,dur:3,d:1.6,eff:{burn:3},hits:14}]}];
ITEMS.dragon.desc+=' Dragon Form moves: Tail Sweep, Dragon Roar, Dragon Dive, Inferno; M1 becomes fireballs.';
FP.wolf=[['Wild Speed','+8% movement speed'],['Wild Hunger','Potions heal 20% less']];
FP.dragon=[['Dragon Scales','Take 10% less damage'],['Heavy Wings','Dash cooldown 25% longer']];
const _inMul4=inMul;inMul=function(e){return _inMul4(e)*(fp('dragon')?.9:1)*(P.form&&P.form.id==='dragon'?.7:1)};
SFX2.wild=b=>{noise(.18*b,.07*b,'highpass',2500);tone(180,.15*b,'sawtooth',.04*b,-60)};
SFX2.dragon=b=>{noise(.35*b,.08*b,'lowpass',900,200);tone(90,.3*b,'sawtooth',.05*b,-30)};
BURST2.wild=(x,y,r)=>{for(let i=0;i<3;i++){const o=(i-1)*10;addFx({k:'slash',x:x+o,y,a:-1.2,r:r*.6,w:.6,el:'wild',dur:.22})}burst(x,y,'#efe4cc',8)};
BURST2.dragon=(x,y,r,big)=>{addFx({k:'flames',x,y,r:r*.5,dur:.5,n:big?8:4});for(let i=0;i<(big?18:8);i++)part(x,y,R(-200,200),R(-220,40),.5,pick(['#ffd23a','#ff7a2a','#ff3d1f','#3a1a10']),R(4,9))};
const SND4={howl:()=>{tone(300,1.1,'sine',.07,260);tone(310,1.1,'triangle',.03,250,.05);noise(.6,.03,'bandpass',1200)},
 roar:()=>{tone(70,1.2,'sawtooth',.1,-30);tone(110,1,'square',.05,-50);noise(1.1,.12,'lowpass',700,150)},
 breath:()=>{noise(1.4,.09,'bandpass',700,1400)},gust:()=>{noise(.6,.1,'lowpass',900,150);tone(60,.4,'sine',.07,-20)},
 counter:()=>{tone(900,.08,'square',.05);tone(1400,.1,'square',.04,0,.05)},clang:()=>{tone(1600,.25,'square',.06,-1200);noise(.2,.1,'highpass',3000)},
 whip:()=>{noise(.15,.1,'highpass',3000,6000);tone(1200,.08,'sawtooth',.04,-900,.08)},bergcrack:()=>{noise(.5,.08,'highpass',2000,600);tone(300,.4,'square',.04,-200)},
 clap:()=>{noise(.35,.16,'lowpass',2200,200);tone(50,.5,'square',.09,-20)}};

/* ---------- fighting styles: one-of-a-kind moves ---------- */
const STY={
 combat:[{n:'Haymaker',cd:5,desc:'A huge punch that sends one enemy flying into the others like a bowling ball.',a:[{k:'haymaker',rg:110,d:3.4,eff:{stun:.6}}]},
         {n:'Uppercut',cd:7,desc:'Launch the enemies in front of you high into the air.',a:[{k:'uplaunch',dist:50,r:105,d:2.4,eff:{stun:1}}]},null],
 tidal:[null,{n:'Geyser Kick',cd:8,desc:'Kick the ground: a geyser bursts under the enemy in front and launches it.',a:[{k:'geyser',dist:115,r:78,d:3.2,eff:{stun:.8}}]},null],
 iron:[null,{n:'Iron Counter',cd:8,desc:'Brace for 1 second. If anything hits you, block it and strike back with a huge counter.',a:[{k:'counter',dur:1.1,r:125,d:4.8,kb:650,eff:{stun:1.2}}]},
       {n:'Wrecking Ball',cd:11,desc:'Spin with heavy iron arms for 2.6 seconds while you walk, smashing everything near you.',a:[{k:'wball',dur:2.6,r:95,d:.9,kb:260,hits:10}]}],
 ember:[{n:'Flame Crescent',cd:5,desc:'A kick so fast it sends a crescent of fire flying forward through enemies.',a:[{k:'proj',spd:640,r:26,d:2.6,pierce:1,life:.6,vis:'crescent',eff:{burn:2},col:'#ff7a2a'}]},'old0',null],
 thunder:[null,null,{n:'Thunder God',cd:12,desc:'Raise your fist: 6 bolts strike the enemies around you one after another.',a:[{k:'tgod',n:6,rg:380,r:65,d:1.6,eff:{stun:.4},hits:6}]}],
 briar:[{n:'Thorn Whip',cd:5,desc:'A long thorny vine lashes out in a wide arc.',a:[{k:'whip',rg:215,w:1.4,d:2.6,kb:220,eff:{slow:1.5}}]},null],
 gauntlet:[{n:'Molten Shot',cd:5,desc:'Punch out a glob of lava that arcs through the air and splashes.',a:[{k:'proj',spd:520,r:18,d:2.6,life:.7,boom:80,lob:1,lava:1,vis:'orb',eff:{burn:3},col:'#ff5a1f'}]},
           {n:'Magma Grab',cd:8,desc:'Grab the nearest enemy, lift it up and slam it into the ground.',a:[{k:'grab',rg:180,r:95,d:3.8,eff:{burn:3,stun:.6}}]},
           {n:'Lava Ring',cd:12,desc:'Punch the ground: lava pillars erupt in a ring around you, one after another.',a:[{k:'lring',n:8,r:130,pr:55,d:1.8,eff:{burn:2},hits:3}]}],
 titanfist:[{n:'Glacier Fist',cd:5,desc:'A crushing punch that freezes. Hitting a frozen enemy shatters it for double damage.',a:[{k:'gfist',rg:88,w:.9,d:3,kb:300,eff:{frz:1.4}}]},
            {n:'Iceberg Throw',cd:9,desc:'Rip an iceberg out of the ground and throw it. It explodes into ice shards.',a:[{k:'berg',spd:430,r:34,d:3.6,rg:520,eff:{frz:1}}]},
            {n:'Titan Clap',cd:13,desc:'Two walls of ice slam together from both sides of your aim.',a:[{k:'clap',max:340,len:150,d:5,r:120,eff:{frz:1.6,stun:.6}}]}]};
for(const id in STY){const old=ITEMS[id].sk;ITEMS[id].sk=STY[id].map((s,i)=>typeof s==='string'?{...old[+s.slice(3)],m:old[i].m}:s?{...s,m:old[i]?old[i].m:i*10+(i>1?5:0)}:old[i]).filter(Boolean)}

/* ---------- transformations ---------- */
let formSafe=null;
function startForm(id,dur){const it=ITEMS[id];if(!it._sk){it._sk=it.sk;it._m1=it.m1;it._cd=it.cd}P.form={id,t:dur,dur,fly:id==='dragon'};
 if(id==='dragon'){it.sk=DFORM_SK;it.m1=DFORM_M1;it.cd=.5;P.sail=0;P.fly=null;formSafe={x:P.x,y:P.y,sea:water(P.x,P.y)&&!_walk3(P.x,P.y,1)};for(let i=0;i<4;i++)P.cd[id+i]=0}
 else{it.m1=WFORM_M1;it.cd=.24;P.cd.wolf2=T+dur+it.sk[2].cd*cdMul()}}
function endForm(){if(!P.form)return;const id=P.form.id,it=ITEMS[id],fly=P.form.fly;it.sk=it._sk;it.m1=it._m1;it.cd=it._cd;P.form=null;
 if(id==='dragon'){for(let i=0;i<4;i++)P.cd[id+i]=0;P.cd.dragon2=T+it.sk[2].cd*cdMul();P.z=0;
  if(fly&&!walk(P.x,P.y,1)){if(water(P.x,P.y)){boat.x=P.x;boat.y=P.y;boat.vx=boat.vy=0;P.sail=1}else if(formSafe){P.x=formSafe.x;P.y=formSafe.y;if(formSafe.sea){boat.x=P.x;boat.y=P.y;P.sail=1}}}
  for(let i=0;i<20;i++)part(P.x+R(-40,40),P.y+R(-30,10),R(-100,100),R(-160,-20),.7,pick(['#ff7a2a','#ffd23a','#3a1a10']),R(4,8))}
 text(P.x,P.y-60,'Transformation ended','#f6ead0',14)}
const _walk4=walk;walk=function(x,y,isP){if(isP&&P.form&&P.form.fly&&!P.fly){const rz=typeof RDEF!=='undefined'&&Object.values(RDEF).some(d=>D(x,y,d.c.x,d.c.y)<900)||(typeof CAT_I!=='undefined'&&D(x,y,CAT_I.c[0],CAT_I.c[1])<900);if(!rz&&(x<WORLD.x0+60||x>WORLD.x1-60||y<WORLD.y0+60||y>WORLD.y1-60))return false;if(arena&&D(x,y,arena.x,arena.y)>arena.r)return false;const I=landAt(x,y);if(I&&I.G!==undefined&&!save.boss.warden&&y<I.G)return false;return true}return _walk4(x,y,isP)};
function upForm(dt){if(P.spinW){const s=P.spinW;s.t-=dt;s.tt-=dt;s.rot+=dt*16;if(s.tt<=0){s.tt=.22;circHit(P.x,P.y,s.r,s.dmg,s.kb,null,s.src);if(Math.random()<.5)SND4.clang()}if(s.t<=0||P.dead)P.spinW=null}
 if(P.counter>0)P.counter-=dt;
 if(!P.form)return;const f=P.form;if(P.dead||save.eq.fruit!==f.id){endForm();return}f.t-=dt;if(f.t<=0){endForm();return}
 if(f.id==='dragon'){if(!P.leap&&!cine)P.z=34+Math.sin(T*2.5)*6;if(P.moving&&!P.dash&&!P.leap&&P.root<=0&&P.stun<=0&&!cine)mv(P,Math.cos(P.mvA)*235*.45*spdMul()*dt,Math.sin(P.mvA)*235*.45*spdMul()*dt,1);
  if(_walk3(P.x,P.y,1))formSafe={x:P.x,y:P.y,sea:0};else if(water(P.x,P.y))formSafe={x:P.x,y:P.y,sea:1};if(Math.random()<.4)part(P.x+R(-30,30),P.y-P.z+R(-10,10),R(-30,30),R(20,60),.5,pick(['#ffd23a','#ff7a2a']),R(2,5))}
 else if(Math.random()<.15)part(P.x+R(-14,14),P.y+R(-10,10),0,-30,.5,'rgba(239,228,204,.7)',3)}
const _hurtP4=hurtP;hurtP=function(d,eff,soft){if(P.counter>0&&!P.dead&&!soft&&!cine){const c=P.counterA;P.counter=0;P.di=.4;circHit(P.x,P.y,c.r,c.dmg,c.kb,c.eff,c.src);text(P.x,P.y-56,'COUNTER!','#e0e6ea',20);addFx({k:'impact',x:P.x,y:P.y-8,s:70,col:'#e0e6ea',dur:.35});push3({k:'airshatter',x:P.x,y:P.y,ang:P.face,dur:.4});
  for(let i=0;i<12;i++){const b=i/12*6.28;part(P.x,P.y,Math.cos(b)*360,Math.sin(b)*240,.35,'#e0e6ea',4)}shake=Math.max(shake,12);hitStop=Math.max(hitStop,.1);SND4.clang();setPose('lunge',.2);return}_hurtP4(d,eff,soft)};

/* ---------- new kinds ---------- */
const formBoost=()=>P.form&&P.form.id==='wolf'?1.4:1;
const _runAct2_4=runAct2;
runAct2=function(a,id,dmgBase,src,face,col){if(_runAct2_4(a,id,dmgBase,src,face,col))return true;let dmg=(a.d||0)*dmgBase;
 if(P.sail&&['pounce','grab','counter','wball','drush','geyser','clap','lring'].includes(a.k)){text(P.x,P.y-44,'Can\'t use that on a boat','#ccc',13);return true}
 switch(a.k){
 case'form':{if(P.form&&P.form.id!==id)endForm();if(P.form){text(P.x,P.y-44,'Already transformed','#ccc',13);P.cd[id+2]=T+1;return true}
  if(a.form==='dragon'){cine={k:'ult',kind:'dform',t:0,dur:1.9,id,s:{a:[a]}};P.di=2.2;SND4.roar();return true}
  startForm('wolf',a.dur);SND4.howl();push3({k:'howlring',x:P.x,y:P.y,r:200,dur:.7});burst(P.x,P.y,'#efe4cc',24,1);doCallout('WOLF HYBRID','#c9bda5');shake=Math.max(shake,8);return true}
 case'pounce':{dmg*=formBoost();const t=nearT3(P.x,P.y,a.rg);let tx,ty;if(t){const an=Math.atan2(t.y-P.y,t.x-P.x);tx=t.x-Math.cos(an)*(t.r+14);ty=t.y-Math.sin(an)*(t.r+14);P.face=an}else{const c=aimPt(a.rg*.7);tx=c.x;ty=c.y}
  P.leap={sx:P.x,sy:P.y,tx,ty,t:0,dur:.34,a:{r:a.r*(P.form?1.3:1),kb:a.kb,eff:a.eff},dmg,col:'#efe4cc',src,el:'wild'};P.di=.4;SFX2.wild(1.2);after(.34,()=>{for(let i=0;i<3;i++)addFx({k:'slash',x:P.x+Math.cos(P.face)*30,y:P.y+Math.sin(P.face)*30+(i-1)*10,a:P.face+(i-1)*.25,r:60,w:.8,el:'wild',dur:.25})});return true}
 case'howl':{dmg*=formBoost();const r=a.r*(P.form?1.35:1);circHit(P.x,P.y,r,dmg,160,a.eff,src);push3({k:'howlring',x:P.x,y:P.y,r,dur:.9});SND4.howl();setPose('cast',.5);shake=Math.max(shake,6);return true}
 case'breath':{push3({k:'breath',dur:a.dur,rg:a.rg,w:a.w,tick:a.tick,tt:0,dmg,eff:a.eff,src});P.root=Math.max(P.root||0,a.dur*.6);SND4.breath();return true}
 case'gust':{for(const m of targets()){const d=D(P.x,P.y,m.x,m.y),an=Math.atan2(m.y-P.y,m.x-P.x);if(d<a.rg+m.r&&Math.abs(AD(an,face))<a.w)dealDmg(m,dmg,an,a.kb,a.eff,src)}push3({k:'gustfx',ang:face,rg:a.rg,dur:.5});SND4.gust();shake=Math.max(shake,6);return true}
 case'drush':{P.dash={a:face,spd:a.dist/.42,t:.42,dmg,w:a.w,eff:a.eff,hit:new Set(),col:'#ff5a1f',src,kb:a.kb,el:'dragon'};P.di=.5;push3({k:'clawtrail',dur:.5,ang:face});SND4.gust();return true}
 case'tail':{circHit(P.x,P.y,a.r,dmg,a.kb,a.eff,src);push3({k:'tailfx',r:a.r,dur:.45,a0:face});SND4.gust();shake=Math.max(shake,8);return true}
 case'roar':{circHit(P.x,P.y,a.r,dmg,250,a.eff,src);push3({k:'howlring',x:P.x,y:P.y,r:a.r,dur:1,col:'#ff7a2a'});SND4.roar();flash=Math.max(flash,.2);shake=Math.max(shake,14);return true}
 case'ddive':{const c=aimPt(a.max);P.leap={sx:P.x,sy:P.y,tx:c.x,ty:c.y,t:0,dur:.7,a:{r:a.r,kb:a.kb,eff:a.eff},dmg,col:'#ff5a1f',src,el:'dragon',ddive:1};P.di=.8;pfx.push({x:c.x,y:c.y,r:a.r,t:0,dur:.7,col:'#ff5a1f'});SND3.wings();
  after(.7,()=>{push3({k:'firering',x:P.x,y:P.y,r:a.r,dur:.7});burstFx('dragon',P.x,P.y,a.r,1);addFx({k:'shock',x:P.x,y:P.y,r:a.r*1.3,dur:.5});shake=Math.max(shake,16);SND3.boom()});return true}
 case'inferno':{push3({k:'inferno',r:a.r,dur:a.dur,tt:0,dmg,eff:a.eff,src,balls:[]});SND4.roar();return true}
 case'haymaker':{let best=null,bd=a.rg;for(const m of targets()){const d=D(P.x,P.y,m.x,m.y)-m.r,an=Math.atan2(m.y-P.y,m.x-P.x);if(d<bd&&Math.abs(AD(an,face))<1.3){bd=d;best=m}}if(!best){best=nearT3(P.x,P.y,a.rg*.8)}if(best){face=Math.atan2(best.y-P.y,best.x-P.x);P.face=face}setPose('lunge',.25);P.punch=.25;
  addFx({k:'impact',x:P.x+Math.cos(face)*40,y:P.y-6+Math.sin(face)*40,s:40,col:'#ffd98a',dur:.3});SND3.punch();if(!best)return true;dealDmg(best,dmg,face,big(best)?200:0,a.eff,src);if(!big(best))push3({k:'bowl',m:best,ang:face,dur:.45,dmg:dmg*.6,src,hit:new Set([best])});hitStop=Math.max(hitStop,.07);shake=Math.max(shake,8);return true}
 case'uplaunch':{const cx=P.x+Math.cos(face)*a.dist,cy=P.y+Math.sin(face)*a.dist;for(const m of targets())if(D(cx,cy,m.x,m.y)<a.r+m.r){dealDmg(m,dmg,face,40,a.eff,src);if(!big(m))push3({k:'launch',m,dur:1})}setPose('cast',.3);addFx({k:'impact',x:cx,y:cy-30,s:44,col:'#ffd98a',dur:.3});for(let i=0;i<8;i++)part(cx+R(-30,30),cy,0,-R(200,400),.4,'#fff3d0',4);SND3.punch();return true}
 case'geyser':{const cx=P.x+Math.cos(face)*a.dist,cy=P.y+Math.sin(face)*a.dist;setPose('lunge',.2);for(let i=0;i<8;i++)part(cx+R(-30,30),cy+R(-10,10),0,-60,.25,'#a8e6ff',3);
  after(.22,()=>{for(const m of targets())if(D(cx,cy,m.x,m.y)<a.r+m.r){dealDmg(m,dmg,face,40,a.eff,src);if(!big(m))push3({k:'launch',m,dur:.95})}push3({k:'geyser',x:cx,y:cy,r:a.r,dur:.8});for(let i=0;i<16;i++)drop(cx+R(-40,40),cy+R(-20,20),pick(['#a8e6ff','#ffffff','#4fc3f7']));noise(.6,.08,'bandpass',800,2000);shake=Math.max(shake,6)});return true}
 case'counter':{P.counter=a.dur;P.counterA={r:a.r,dmg,kb:a.kb,eff:a.eff,src};push3({k:'brace',dur:a.dur});SND4.counter();return true}
 case'wball':{P.spinW={t:a.dur,tt:0,r:a.r,dmg,kb:a.kb,src,rot:0};SND4.clang();return true}
 case'tgod':{const L=targets().filter(m=>D(P.x,P.y,m.x,m.y)<a.rg).sort(()=>Math.random()-.5);setPose('cast',.9);for(let i=0;i<a.n;i++){after(.12+i*.14,()=>{const live=L.filter(m=>!m.dead);let x,y;if(live.length){const m=live[i%live.length];x=m.x;y=m.y}else{const b=R(0,6.28);x=P.x+Math.cos(b)*R(60,200);y=P.y+Math.sin(b)*R(40,140)}
   bolts.push({pts:[[x+R(-30,30),y-420],[x+R(-20,20),y-200],[x,y]],l:.3,col:'#efe2ff'});circHit(x,y,a.r,dmg,80,a.eff,src);addFx({k:'spark',x,y,dur:.3});decal({k:'scorch',x,y,r:30,dur:3});SFX.zap();shake=Math.max(shake,5);flash=Math.max(flash,.12)})}return true}
 case'whip':{for(const m of targets()){const d=D(P.x,P.y,m.x,m.y),an=Math.atan2(m.y-P.y,m.x-P.x);if(d<a.rg+m.r&&d>20&&Math.abs(AD(an,face))<a.w/2+.15)dealDmg(m,dmg,an,a.kb,a.eff,src)}push3({k:'whipfx',ang:face,rg:a.rg,w:a.w,dur:.35});SND4.whip();return true}
 case'grab':{const t=nearT3(P.x,P.y,a.rg);if(!t){text(P.x,P.y-44,'Nothing to grab','#ccc',13);return true}if(big(t)){dealDmg(t,dmg,0,0,a.eff,src);burstFx('magma',t.x,t.y,a.r,1);return true}
  t.stun=Math.max(t.stun||0,1);push3({k:'grab',m:t,dur:.75,sx:t.x,sy:t.y,dmg,r:a.r,eff:a.eff,src});SFX2.dragon(.8);return true}
 case'lring':{setPose('cast',.4);for(let i=0;i<a.n;i++){const b=face+i/a.n*6.28,x=P.x+Math.cos(b)*a.r,y=P.y+Math.sin(b)*a.r*.8;pfx.push({x,y,r:a.pr,t:0,dur:.2+i*.08,col:'#ff5a1f'});
  after(.2+i*.08,()=>{for(const m of targets())if(D(x,y,m.x,m.y)<a.pr+m.r)dealDmg(m,dmg,Math.atan2(m.y-P.y,m.x-P.x),260,a.eff,src);push3({k:'pillar',x,y,r:a.pr,dur:.7});SND3.fist();shake=Math.max(shake,4)})}return true}
 case'gfist':{let hit=0;for(const m of targets()){const d=D(P.x,P.y,m.x,m.y),an=Math.atan2(m.y-P.y,m.x-P.x);if(d<a.rg+m.r&&Math.abs(AD(an,face))<a.w){const sh=(m.frz||0)>0;dealDmg(m,dmg*(sh?2:1),an,a.kb,sh?{stun:.5}:a.eff,src);hit=1;
   if(sh){text(m.x,m.y-50,'SHATTER!','#bfe9ff',18);for(let i=0;i<12;i++)part(m.x,m.y,R(-260,260),R(-260,120),.5,pick(['#bfe9ff','#ffffff','#7fd8ff']),R(3,7));SND4.bergcrack()}}}
  setPose('lunge',.22);P.punch=.22;addFx({k:'impact',x:P.x+Math.cos(face)*46,y:P.y-6+Math.sin(face)*46,s:44,col:'#bfe9ff',dur:.3});SND3.punch();return true}
 case'berg':{const tx=P.x+Math.cos(face)*a.rg,ty=P.y+Math.sin(face)*a.rg;push3({k:'berg',x:P.x+Math.cos(face)*30,y:P.y+Math.sin(face)*30,ang:face,spd:a.spd,left:a.rg,r:a.r,dmg,eff:a.eff,src,dur:3,z:0});setPose('cast',.4);SND4.bergcrack();debris(P.x,P.y,8,['#bfe9ff','#7a6a5a'],1,5);return true}
 case'clap':{const c=aimPt(a.max);push3({k:'clap',x:c.x,y:c.y,ang:face,len:a.len,dur:.75,dmg,r:a.r,eff:a.eff,src});noise(.4,.05,'highpass',2500,800);return true}
 }return false};

/* ---------- entity updates ---------- */
Object.assign(UP3,{
 bowl:(e,dt)=>{const m=e.m;if(m.dead){e.t=e.dur;return}const sp=820*(1-e.t/e.dur);const nx=m.x+Math.cos(e.ang)*sp*dt,ny=m.y+Math.sin(e.ang)*sp*dt;if(walk(nx,ny)){m.x=nx;m.y=ny}else e.t=e.dur;m.z=Math.sin(e.t/e.dur*Math.PI)*24;
  for(const o of targets())if(!e.hit.has(o)&&D(m.x,m.y,o.x,o.y)<m.r+o.r+6){e.hit.add(o);dealDmg(o,e.dmg,e.ang,380,{stun:.5},e.src);burst(o.x,o.y,'#ffd98a',8);shake=Math.max(shake,5)}if(e.t>=e.dur)m.z=0;part(m.x,m.y,R(-20,20),R(-20,20),.3,'rgba(255,240,200,.6)',4)},
 howlring:()=>{},
 breath:(e,dt)=>{e.tt-=dt;const f=P.face,ox=P.x+Math.cos(f)*(P.form?40:16),oy=P.y-(P.z||0)-8+Math.sin(f)*(P.form?30:12);if(e.tt<=0){e.tt=e.tick;for(const m of targets()){const d=D(P.x,P.y,m.x,m.y),an=Math.atan2(m.y-P.y,m.x-P.x);if(d<e.rg+m.r&&Math.abs(AD(an,f))<e.w)dealDmg(m,e.dmg,an,40,e.eff,e.src)}fireAt(P.x+Math.cos(f)*e.rg*.6,P.y+Math.sin(f)*e.rg*.6,60)}
  for(let i=0;i<5;i++){const b=f+R(-e.w,e.w)*.8,s=R(300,520);part(ox,oy,Math.cos(b)*s,Math.sin(b)*s*.8,R(.35,.55),pick(['#fff3b0','#ffd23a','#ff7a2a','#ff5a1f','#ff3d1f']),R(6,12))}},
 inferno:(e,dt)=>{e.tt-=dt;if(e.tt<=0&&e.t<e.dur-.4){e.tt=.16;const b=R(0,6.28),r=Math.sqrt(Math.random())*e.r;e.balls.push({x:P.x+Math.cos(b)*r,y:P.y+Math.sin(b)*r*.75,z:R(300,380)})}
  for(const f of e.balls){f.z-=1000*dt;if(f.z<=0&&!f.done){f.done=1;for(const m of targets())if(D(f.x,f.y,m.x,m.y)<62+m.r)dealDmg(m,e.dmg,Math.atan2(m.y-f.y,m.x-f.x),200,e.eff,e.src);BURST2.dragon(f.x,f.y,60);decal({k:'scorch',x:f.x,y:f.y,r:34,dur:4});shake=Math.max(shake,3);if(Math.random()<.5)SND3.fist()}}e.balls=e.balls.filter(f=>!f.done)},
 grab:(e)=>{const m=e.m,k=e.t/e.dur;if(m.dead){e.t=e.dur;return}if(k<.6){const p=k/.6;m.x=e.sx+(P.x+Math.cos(P.face)*34-e.sx)*p;m.y=e.sy+(P.y+Math.sin(P.face)*34-e.sy)*p;m.z=p*70}
  else if(!e.done){e.done=1;m.z=0;dealDmg(m,e.dmg,P.face,0,e.eff,e.src);circHit(m.x,m.y,e.r,e.dmg*.5,320,{burn:2},e.src);burstFx('magma',m.x,m.y,e.r,1);decal({k:'crack',x:m.x,y:m.y,r:50,dur:4,L:crackPts(50)});shake=Math.max(shake,12);hitStop=Math.max(hitStop,.08);SND3.boom()}},
 berg:(e,dt)=>{if(e.done)return;const st=e.spd*dt;e.x+=Math.cos(e.ang)*st;e.y+=Math.sin(e.ang)*st;e.left-=st;e.z=Math.sin(Math.min(1,1-e.left/520)*Math.PI)*40+20;let hit=e.left<=0||(!walk(e.x,e.y)&&!water(e.x,e.y));
  for(const m of targets())if(D(e.x,e.y,m.x,m.y)<e.r+m.r)hit=true;if(hit){e.done=1;e.t=e.dur-.01;circHit(e.x,e.y,120,e.dmg,420,e.eff,e.src);burstFx('ice',e.x,e.y,120,1);SND4.bergcrack();shake=Math.max(shake,9);
   for(let i=0;i<8;i++){const b=i/8*6.28;proj.push({x:e.x,y:e.y,vx:Math.cos(b)*520,vy:Math.sin(b)*520,a:b,r:9,dmg:e.dmg*.3,kb:120,hit:new Set(),life:.45,l0:.45,eff:{chill:1},vis:'shard',col:'#bfe9ff',own:1,src:e.src,el:'ice'})}}},
 clap:(e)=>{const k=Math.min(1,e.t/.38),nx=-Math.sin(e.ang),ny=Math.cos(e.ang),off=170*(1-k*k);for(const s of[-1,1]){const wx=e.x+nx*off*s,wy=e.y+ny*off*s;for(const m of targets())if(Math.abs((m.x-e.x)*Math.cos(e.ang)+(m.y-e.y)*Math.sin(e.ang))<e.len/2&&D(m.x,m.y,wx,wy)<40+m.r&&!big(m)){m.x+=(e.x-m.x)*.15;m.y+=(e.y-m.y)*.15}}
  if(k>=1&&!e.done){e.done=1;for(const m of targets())if(D(e.x,e.y,m.x,m.y)<e.r+m.r)dealDmg(m,e.dmg,0,80,e.eff,e.src);burstFx('ice',e.x,e.y,e.r,1);addFx({k:'shock',x:e.x,y:e.y,r:e.r*1.4,dur:.4});for(let i=0;i<20;i++)part(e.x,e.y,R(-300,300),R(-300,100),.5,pick(['#bfe9ff','#ffffff']),R(3,7));shake=Math.max(shake,15);hitStop=Math.max(hitStop,.1);SND4.clap()}}});
const _upF3=upFruits3;upFruits3=function(dt){upForm(dt);_upF3(dt)};
/* skytrail-like height for Dragon Dive */
const _upNew4=upNew;upNew=function(dt){_upNew4(dt);if(P.leap&&P.leap.ddive){const k=P.leap.t/P.leap.dur;P.z=34+Math.sin(k*Math.PI)*150}};

/* ---------- cutscene: Dragon Form ---------- */
function upDForm(dt){const c=cine,t=c.t;if(t<1.25){P.z=Math.min(1,t/1.1)*60;shake=Math.min(12,t*9);for(let i=0;i<5;i++){const b=T*7+i*1.26,r=90*(1-t/1.3)+20;part(P.x+Math.cos(b)*r,P.y-P.z+Math.sin(b)*r*.6,-Math.sin(b)*160,Math.cos(b)*100,.4,pick(['#ff3d1f','#ffb347','#ffd23a','#3a1a10']),R(4,9))}}
 if(!c.go&&t>=1.25){c.go=1;startForm('dragon',c.s.a[0].dur);flash=.9;shake=26;hitStop=.12;SND4.roar();addFx({k:'shock',x:P.x,y:P.y,r:360,dur:.6});for(let i=0;i<8;i++){const b=i/8*6.28;BURST2.dragon(P.x+Math.cos(b)*150,P.y+Math.sin(b)*110,60,1)}circHit(P.x,P.y,220,c.base*2,600,{burn:3},{id:'dragon',sk:1})}
 if(t>=c.dur){cine=null;P.di=.6}}
function drawDFormCine(){const t=cine.t,k=Math.min(1,t*3,(cine.dur-t)*3),bh=H*.13*k;const gr=g.createRadialGradient(W/2,H/2,H*.15,W/2,H/2,H*.9);gr.addColorStop(0,'rgba(255,90,20,0)');gr.addColorStop(1,`rgba(110,20,0,${.6*k})`);g.fillStyle=gr;g.fillRect(0,0,W,H);
 if(t<1.25){g.globalAlpha=.5*k;const s=H*.5*(t/1.25);g.fillStyle='#200800';g.beginPath();g.moveTo(W/2,H/2-s*.2);g.quadraticCurveTo(W/2-s*1.4,H/2-s*.9,W/2-s*1.6,H/2+s*.1);g.quadraticCurveTo(W/2-s*.6,H/2-s*.1,W/2,H/2+s*.2);g.quadraticCurveTo(W/2+s*.6,H/2-s*.1,W/2+s*1.6,H/2+s*.1);g.quadraticCurveTo(W/2+s*1.4,H/2-s*.9,W/2,H/2-s*.2);g.fill();g.globalAlpha=1}
 g.fillStyle='#000';g.fillRect(0,0,W,bh);g.fillRect(0,H-bh,W,bh);
 if(t>.4){const a=Math.min(1,(t-.4)*4,(cine.dur-t)*5),y=H-bh-40;g.globalAlpha=a;g.fillStyle='rgba(40,8,0,.8)';g.fillRect(0,y-50,W,74);label(W/2,y,'DRAGON FORM','#ffb347',W<600?36:58,"'Pirata One',serif",400);label(W/2,y+20,'Dragon Fruit · Transformation','#f6ead0',14);g.globalAlpha=1}}
const _upUltDispatch=upUlt;upUlt=function(dt){if(cine&&cine.kind==='dform'){if(!cine.base)cine.base=ITEMS.dragon.b*dmgMul('dragon');cine.t+=0;upDForm(dt);return}_upUltDispatch(dt)};
const _drawUltCine4=drawUltCine;drawUltCine=function(){if(cine&&cine.kind==='dform'){drawDFormCine();return}_drawUltCine4()};

/* ---------- drawing ---------- */
const VIS4={crescent:(p,a)=>{g.save();g.translate(p.x,p.y-8);g.rotate(a);for(let i=0;i<3;i++){g.strokeStyle=['#fff3b0','#ffb347','#ff5a1f'][i];g.lineWidth=10-i*3;g.beginPath();g.arc(-10-i*6,0,p.r,-1.2,1.2);g.stroke()}g.restore();if(Math.random()<.7)part(p.x,p.y-8,R(-40,40),R(-60,0),.35,pick(['#ffd23a','#ff7a2a']),R(3,6))},
 dfire:(p,a)=>{for(let i=1;i<5;i++)C(p.x-Math.cos(a)*i*10,p.y-Math.sin(a)*i*10,p.r-i*2.5,`rgba(255,${130-i*20},40,${.5-i*.1})`);C(p.x,p.y,p.r,'#ff5a1f');C(p.x,p.y,p.r*.6,'#ffd23a');C(p.x+2,p.y-2,p.r*.3,'#fff3b0')}};
Object.assign(VIS3,VIS4);
Object.assign(DR3,{
 howlring:(e)=>{const k=e.t/e.dur,c=e.col||'#efe4cc';g.globalAlpha=1-k;g.strokeStyle=c;for(let i=0;i<3;i++){const kk=Math.min(1,k*1.4+i*.12);g.lineWidth=6-i*1.5;g.beginPath();g.ellipse(e.x,e.y,e.r*kk,e.r*kk*.6,0,0,6.28);g.stroke()}g.globalAlpha=1},
 breath:()=>{},
 gustfx:(e)=>{const k=e.t/e.dur;g.globalAlpha=1-k;g.strokeStyle='#fff3d0';for(let i=0;i<7;i++){const b=e.ang+(i/6-.5)*1.6,d=40+k*e.rg;g.lineWidth=4;g.beginPath();g.arc(P.x+Math.cos(b)*d*.3,P.y+Math.sin(b)*d*.3,d*.7,b-.25,b+.25);g.stroke()}g.globalAlpha=1},
 clawtrail:(e)=>{const k=e.t/e.dur;g.globalAlpha=1-k;g.strokeStyle='#ff7a2a';g.lineWidth=5;for(let i=-1;i<=1;i++){const nx=-Math.sin(e.ang)*i*12,ny=Math.cos(e.ang)*i*12;g.beginPath();g.moveTo(P.x+nx-Math.cos(e.ang)*80,P.y+ny-Math.sin(e.ang)*80);g.lineTo(P.x+nx+Math.cos(e.ang)*20,P.y+ny+Math.sin(e.ang)*20);g.stroke()}g.globalAlpha=1},
 tailfx:(e)=>{const k=e.t/e.dur,b=e.a0+Math.PI+k*6.28;g.globalAlpha=1-k*.6;g.strokeStyle='#c8402a';g.lineWidth=18;g.lineCap='round';g.beginPath();g.arc(P.x,P.y-10,e.r*.8,b-1.2,b);g.stroke();g.strokeStyle='#ffd23a';g.lineWidth=5;g.stroke();g.lineCap='butt';g.globalAlpha=(1-k)*.4;g.strokeStyle='#ffb347';g.lineWidth=3;g.beginPath();g.ellipse(P.x,P.y,e.r,e.r*.6,0,0,6.28);g.stroke();g.globalAlpha=1},
 inferno:(e)=>{g.globalAlpha=.8;for(const f of e.balls){g.globalAlpha=.3;E(f.x,f.y,30*(1-f.z/380)+10,12,'#ff3d1f');g.globalAlpha=1;C(f.x,f.y-f.z,14,'#ff5a1f');C(f.x,f.y-f.z,8,'#ffd23a');for(let i=1;i<4;i++)C(f.x,f.y-f.z-i*12,12-i*3,`rgba(255,120,40,${.4-i*.1})`)}g.globalAlpha=1},
 brace:(e)=>{const a=1-e.t/e.dur;g.globalAlpha=.4+a*.4;g.strokeStyle='#e0e6ea';g.lineWidth=4;g.beginPath();g.arc(P.x,P.y-6,30+Math.sin(T*30)*2,0,6.28);g.stroke();g.fillStyle='rgba(224,230,234,.15)';g.fill();g.globalAlpha=1},
 whipfx:(e)=>{const k=e.t/e.dur,sw=e.ang-e.w/2+e.w*Math.min(1,k*2.2),L=e.rg;g.globalAlpha=1-k*.5;g.strokeStyle='#3f6a22';g.lineWidth=7;g.lineCap='round';g.beginPath();g.moveTo(P.x,P.y-8);for(let i=1;i<=10;i++){const t=i/10,b=sw-(1-t)*.5*Math.sign(e.w);g.lineTo(P.x+Math.cos(b)*L*t,P.y-8+Math.sin(b)*L*t)}g.stroke();g.strokeStyle='#7ac943';g.lineWidth=3;g.stroke();g.lineCap='butt';
  g.fillStyle='#d8e0c0';for(let i=2;i<10;i+=2){const t=i/10,b=sw-(1-t)*.5;const x=P.x+Math.cos(b)*L*t,y=P.y-8+Math.sin(b)*L*t;g.beginPath();g.moveTo(x,y);g.lineTo(x+6,y-6);g.lineTo(x+2,y);g.fill()}g.globalAlpha=1},
 grab:(e)=>{if(e.done)return;const m=e.m;g.strokeStyle='#ff5a1f';g.lineWidth=5;g.beginPath();g.moveTo(P.x,P.y-10);g.lineTo(m.x,m.y-(m.z||0));g.stroke();C(m.x,m.y-(m.z||0),14,'rgba(255,90,31,.4)')},
 berg:(e)=>{if(e.done)return;const y=e.y-e.z;shd(e.x,e.y,e.r,e.r*.35);g.save();g.translate(e.x,y);g.rotate(e.t*3);g.fillStyle='#bfe9ff';g.beginPath();g.moveTo(-e.r,6);g.lineTo(-e.r*.5,-e.r*.8);g.lineTo(e.r*.2,-e.r);g.lineTo(e.r,-e.r*.2);g.lineTo(e.r*.7,e.r*.6);g.lineTo(-e.r*.3,e.r*.7);g.closePath();g.fill();
  g.fillStyle='#ffffff';g.beginPath();g.moveTo(-e.r*.5,-e.r*.8);g.lineTo(e.r*.2,-e.r);g.lineTo(0,-e.r*.2);g.fill();g.fillStyle='#7fd8ff';g.beginPath();g.moveTo(e.r,-e.r*.2);g.lineTo(e.r*.7,e.r*.6);g.lineTo(0,0);g.fill();g.fillStyle='#7a6a5a';g.fillRect(-e.r*.6,e.r*.4,e.r*.8,6);g.restore()},
 clap:(e)=>{const k=Math.min(1,e.t/.38),nx=-Math.sin(e.ang),ny=Math.cos(e.ang),off=170*(1-k*k),tx=Math.cos(e.ang),ty=Math.sin(e.ang),a=e.t>.5?1-(e.t-.5)/.25:1;g.globalAlpha=Math.max(0,a);
  for(const s of[-1,1]){const wx=e.x+nx*off*s,wy=e.y+ny*off*s,h=70;g.fillStyle='#bfe9ff';g.beginPath();g.moveTo(wx-tx*e.len/2,wy-ty*e.len/2);g.lineTo(wx+tx*e.len/2,wy+ty*e.len/2);g.lineTo(wx+tx*e.len/2,wy+ty*e.len/2-h);g.lineTo(wx-tx*e.len/2,wy-ty*e.len/2-h*.8);g.closePath();g.fill();
   g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.moveTo(wx-tx*e.len/2,wy-ty*e.len/2-h*.8);g.lineTo(wx+tx*e.len/2,wy+ty*e.len/2-h);g.lineTo(wx+tx*e.len/3,wy+ty*e.len/3-h*.75);g.fill();g.strokeStyle='#7fd8ff';g.lineWidth=2;g.stroke()}g.globalAlpha=1}});
GROUND3.howlring=1;GROUND3.tailfx=0;GROUND3.brace=0;GROUND3.berg=0;GROUND3.clap=0;
/* Wrecking Ball and wolf/dragon looks */
function drawWolf(x,y){const b=P.moving?Math.sin(T*14)*1.6:0,hy=y-13+b,fx=Math.cos(P.face);g.fillStyle='#8a7a62';for(const s of[-1,1]){g.beginPath();g.moveTo(x+s*4,hy-8);g.lineTo(x+s*11,hy-22);g.lineTo(x+s*11,hy-6);g.fill();g.fillStyle='#e8c8b0';g.beginPath();g.moveTo(x+s*7,hy-9);g.lineTo(x+s*10,hy-17);g.lineTo(x+s*10,hy-8);g.fill();g.fillStyle='#8a7a62'}
 g.fillStyle='rgba(138,122,98,.85)';for(let i=0;i<7;i++){const a=-2.6+i*.6;g.beginPath();g.moveTo(x+Math.cos(a)*9,hy+Math.sin(a)*9);g.lineTo(x+Math.cos(a)*14,hy+Math.sin(a)*14+2);g.lineTo(x+Math.cos(a+.3)*9,hy+Math.sin(a+.3)*9);g.fill()}
 E(x+fx*6,hy+3,5,3.5,'#a89878');C(x+fx*10,hy+2,1.8,'#222');C(x+fx*4-3,hy-1,2,'#ffe14a');C(x+fx*4+3,hy-1,2,'#ffe14a');
 g.strokeStyle='#8a7a62';g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(x-fx*8,y+8);g.quadraticCurveTo(x-fx*22,y+2+Math.sin(T*8)*4,x-fx*26,y-10);g.stroke();g.lineCap='butt';
 g.strokeStyle='#fff';g.lineWidth=1.5;for(const s of[-1,1])for(let i=0;i<3;i++){g.beginPath();g.moveTo(x+s*14+(i-1)*2,y-2+b*.4);g.lineTo(x+s*17+(i-1)*3,y+4+b*.4);g.stroke()}}
function drawDragonBody(x,y){const f=P.face,dir=Math.cos(f)>=0?1:-1,fl=Math.sin(T*7),gy=y+(P.z||0);shd(x,gy+10,54,14);g.save();g.translate(x,y);g.scale(dir,1);
 for(const s of[1,.85]){g.fillStyle=s===1?'#8a1f14':'#a8301e';g.beginPath();g.moveTo(-4,-14);g.quadraticCurveTo(-30*s,-70-fl*24,-78*s,-58-fl*30);g.lineTo(-62*s,-40-fl*18);g.lineTo(-70*s,-26-fl*10);g.lineTo(-48*s,-22);g.lineTo(-44*s,-6);g.quadraticCurveTo(-20,-4,-4,-2);g.fill();
  g.strokeStyle='#5a120a';g.lineWidth=2;g.beginPath();g.moveTo(-4,-14);g.lineTo(-78*s,-58-fl*30);g.moveTo(-10,-10);g.lineTo(-62*s,-40-fl*18);g.moveTo(-14,-8);g.lineTo(-70*s,-26-fl*10);g.stroke()}
 g.strokeStyle='#b0301e';g.lineWidth=14;g.lineCap='round';g.beginPath();g.moveTo(-18,8);g.quadraticCurveTo(-50,26,-74,10+Math.sin(T*3)*6);g.stroke();g.lineWidth=7;g.beginPath();g.moveTo(-74,10+Math.sin(T*3)*6);g.lineTo(-92,2+Math.sin(T*3)*8);g.stroke();g.lineCap='butt';
 g.fillStyle='#ffd23a';g.beginPath();g.moveTo(-92,2+Math.sin(T*3)*8);g.lineTo(-104,-6);g.lineTo(-100,10);g.fill();
 E(0,4,30,19,'#c8402a');E(4,10,20,11,'#ffcf6a');for(let i=0;i<4;i++){g.fillStyle='#ffd23a';g.beginPath();g.moveTo(-16+i*9,-13);g.lineTo(-12+i*9,-22);g.lineTo(-8+i*9,-13);g.fill()}
 C(-10,20,6,'#a8301e');C(14,20,6,'#a8301e');
 g.strokeStyle='#c8402a';g.lineWidth=13;g.lineCap='round';g.beginPath();g.moveTo(18,-4);g.quadraticCurveTo(30,-18,34,-30);g.stroke();g.lineCap='butt';
 g.save();g.translate(38,-34);E(0,0,17,12,'#c8402a');E(12,3,10,7,'#c8402a');E(14,6,8,3,'#ffcf6a');C(4,-4,3.6,'#ffe14a');C(5,-4,1.6,'#200');g.fillStyle='#fff3d0';for(const s of[-1,1]){g.beginPath();g.moveTo(-6,-8);g.lineTo(-16,-20+s*2);g.lineTo(-2,-10);g.fill()}
 C(20,2,1.6,'#200');if(Math.random()<.3)part(x+dir*60,y-30,R(-20,20),R(-60,-20),.4,'rgba(120,120,120,.5)',4);g.restore();g.restore()}
const _drawP4=drawP;drawP=function(){if(P.form&&P.form.id==='dragon'&&!P.dead&&!P.sail){const o=poseOff(),x=P.x+o[0],y=P.y+o[1]-(P.z||0);drawDragonBody(x,y);const k=Math.max(0,P.form.t/P.form.dur);g.fillStyle='rgba(0,0,0,.55)';rr(x-30,y-96,60,6,3);g.fill();g.fillStyle='#ff7a2a';rr(x-30,y-96,60*k,6,3);g.fill();return}
 if(P.spinW&&!P.dead&&!P.sail){const s=P.spinW;for(let i=0;i<2;i++){const b=s.rot+i*Math.PI,bx=P.x+Math.cos(b)*s.r*.6,by=P.y-8+Math.sin(b)*s.r*.42;g.strokeStyle='#6a7078';g.lineWidth=3;g.beginPath();g.moveTo(P.x,P.y-8);g.lineTo(bx,by);g.stroke();if(Math.sin(b)<0){C(bx,by,13,'#4a5058');C(bx-4,by-4,4,'#9aa7b1')}}}
 _drawP4();if(P.form&&P.form.id==='wolf'&&!P.dead&&!P.sail&&!(P.hide>0)){const o=poseOff();drawWolf(P.x+o[0],P.y+o[1]-(P.z||0))}
 if(P.spinW&&!P.dead&&!P.sail){const s=P.spinW;for(let i=0;i<2;i++){const b=s.rot+i*Math.PI,bx=P.x+Math.cos(b)*s.r*.6,by=P.y-8+Math.sin(b)*s.r*.42;if(Math.sin(b)>=0){g.strokeStyle='#6a7078';g.lineWidth=3;g.beginPath();g.moveTo(P.x,P.y-8);g.lineTo(bx,by);g.stroke();C(bx,by,13,'#4a5058');C(bx-4,by-4,4,'#9aa7b1')}}
  g.globalAlpha=.25;g.strokeStyle='#9aa7b1';g.lineWidth=3;g.beginPath();g.ellipse(P.x,P.y-8,s.r*.6,s.r*.42,0,0,6.28);g.stroke();g.globalAlpha=1}
 if(P.form&&P.form.id==='wolf'){const k=Math.max(0,P.form.t/P.form.dur),o=poseOff(),x=P.x+o[0],y=P.y+o[1]-(P.z||0);g.fillStyle='rgba(0,0,0,.55)';rr(x-22,y-58,44,5,3);g.fill();g.fillStyle='#c9bda5';rr(x-22,y-58,44*k,5,3);g.fill()}};
