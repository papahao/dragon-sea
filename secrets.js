/* Dragon Sea — 16 island secrets and trinkets */
const SEC_TOTAL=16;
const TRINK={coconut:['Golden Coconut','+25 max HP','#f2c14e'],lens:["Hermit's Lens",'Buried treasure X marks show from much farther away','#9fe0ff'],scarf:['Frost Scarf','Take 5% less damage','#e0413a'],
 compass:['Desert Compass','+10% movement speed','#e0c070'],koi:['Ember Koi','+5% damage with everything','#ff7a2a'],sailor:["Sailor's Charm",'Your boat sails 20% faster','#4fc3f7'],storm:['Storm Charm','Skill cooldowns 10% shorter','#ffe14a']};
const hasT=k=>!!(save.trink&&save.trink[k]);
const cdMul=()=>(hasT('storm')?.9:1)*(save.eq.fruit==='chrono'?.85:1);
function giveTrinket(k){save.trink=save.trink||{};save.trink[k]=1;if(k==='coconut')P.hp+=25}

/* ---------- new enemies & gear ---------- */
Object.assign(EN,{
frosty:{ab:'A snowman that woke up angry. Throws ice and blinks around.',n:'Frosty',lv:20,spd:80,r:22,rng:300,cd:1.3,sp:'blink',spcd:4,shot:'ice'},
ghostcap:{ab:'Ghostly cannon barrages, charges and a crew of ghost pirates.',n:'The Ghost Captain',title:'Bound to the Cursed Bell',lv:36,spd:95,r:32,rg:38,cd:1.3,boss:1,hpx:6,moves:['charge','cannons','summon','volley'],summon:'ghost'}});
ITEMS.cursed={type:'sword',name:'Cursed Cutlass',rar:'legendary',col:'#7ac8b8',b:22,cd:.34,len:52,el:'shadow',desc:"The Ghost Captain's blade. It drinks the life of whatever it cuts.",
 m1:{k:'melee',rg:84,w:1.15,d:1,kb:220,eff:{steal:.06}},
 sk:[{n:'Ghost Slash',cd:5,m:0,desc:'A spectral crescent that pierces and holds enemies in place.',a:[{k:'proj',spd:600,r:28,d:3,pierce:1,life:.75,vis:'crescent',eff:{root:.6},col:'#9ad8d0'}]},
     {n:'Phantom Volley',cd:9,m:10,desc:'Ghost cannons fire on your aim.',a:[{k:'multi',times:4,gap:.15,act:{k:'aoe',at:'aim',max:360,jit:110,r:80,d:1.8,kb:200,delay:.5,col:'#9ad8d0'}}]},
     {n:'Cursed Mark',cd:14,m:25,desc:'Curse everything around you with poison and chains.',a:[{k:'aoe',at:'self',r:190,d:3.6,eff:{poison:4,root:1},col:'#6b4fa8'}]}]};
ELMAP.cursed='shadow';

/* ---------- secret locations ---------- */
const Ic=(i,x,y)=>({x:IS[i].c[0]+x,y:IS[i].c[1]+y});
const SECS={
 bottle:{isl:0,name:'Message in a Bottle',...ptOn(IS[0],2,3.0,.95)},
 palm:{isl:0,name:'The Golden Palm',...ptOn(IS[0],3,4.2,.5),hits:0},
 fairy:{isl:1,name:'The Fairy Ring',...ptOn(IS[1],1,4.0,.45),t:0},
 hermit:{isl:1,name:'The Hollow-Tree Hermit',...ptOn(IS[1],2,1.0,.5),wait:0},
 icechest:{isl:2,name:'The Frozen Chest',...ptOn(IS[2],2,2.0,.6)},
 snowman:{isl:2,name:'The Suspicious Snowman',...ptOn(IS[2],0,.3,.55)},
 tomb:{isl:3,name:'The Tomb Tiles',x:0,y:0},
 camel:{isl:3,name:'The Lost Camel',...ptOn(IS[3],0,.15,.82),follow:0},
 koi:{isl:4,name:'Lava Fishing',...ptOn(IS[4],0,3.0,.6),catches:0},
 egg:{isl:4,name:'The Dragon Egg',...(walk(Ic(4,-520,-120).x,Ic(4,-520,-120).y)?Ic(4,-520,-120):ptOn(IS[4],0,3.7,.8))},
 nest:{isl:5,name:'The Gull Nest',...ptOn(IS[5],0,2.5,.6)},
 statue:{isl:5,name:'The Sunset Statue',...ptOn(IS[5],0,.6,.6)},
 rod:{isl:6,name:'The Lightning Rod',...ptOn(IS[6],0,3.8,.55)},
 journal:{isl:6,name:"Raiko's Journal",...ptOn(IS[6],0,.9,.6)},
 bell:{isl:7,name:'The Cursed Bell',...ptOn(IS[7],0,3.5,.5)},
 log:{isl:7,name:"The Captain's Log",...ptOn(IS[7],0,1.2,.7)}};
SECS.tomb.x=SPHINX.x;SECS.tomb.y=SPHINX.y+120;
const TILES=['sun','moon','star','eye','wave'].map((s,i)=>({s,x:SPHINX.x-120+i*60,y:SPHINX.y+130}));const TORDER=['star','sun','moon'];let tileSeq=[],tileFlash=0,lastTile=null;
let lavaT=0;
const secFound=id=>!!(save.sec&&save.sec[id]);
const secCount=()=>save.sec?Object.keys(save.sec).length:0;
function findSecret(id,sub){save.sec=save.sec||{};if(save.sec[id])return;save.sec[id]=1;const s=SECS[id];banner('✦ Secret found: '+s.name,`${sub} · ${secCount()} / ${SEC_TOTAL} secrets`);SFX.quest();burst(s.x,s.y,'#f2c14e',30,1.2);store()}
function lore(title,body){open(`<h2>${esc(title)}</h2>${body.map(p=>`<p>${esc(p)}</p>`).join('')}<div class="acts"><button class="btn" data-c="close">Close</button></div>`,'lore')}

/* ---------- interactions ---------- */
function secretNear(c){if(P.sail||P.dead)return;const near2=(id,r)=>!secFound(id)&&D(P.x,P.y,SECS[id].x,SECS[id].y)<(r||60);
 if(near2('bottle'))c.unshift({k:'sec',id:'bottle',label:'Pick up the bottle',s:'Look'});
 if(near2('palm',90))c.unshift({k:'sec',id:'palm',label:'Shake the strange palm tree',s:'Shake'});
 if(near2('hermit',70))c.unshift({k:'sec',id:'hermit',label:'Knock on the hollow tree',s:'Knock'});
 if(near2('icechest'))c.unshift({k:'sec',id:'icechest',label:'Look at the frozen chest',s:'Look'});
 if(near2('camel',80)&&!SECS.camel.follow)c.unshift({k:'sec',id:'camel',label:'Lead the camel',s:'Lead'});
 if(near2('koi',90))c.unshift({k:'sec',id:'koi',label:'Fish in the lava',s:'Fish'});
 for(const id of['egg','nest','statue','journal','log'])if(near2(id,70))c.unshift({k:'sec',id,label:{egg:'Examine the shell fragments',nest:'Search the nest',statue:'Touch the statue',journal:'Pick up the journal',log:'Read the log'}[id],s:'Look'});
 if(D(P.x,P.y,SECS.bell.x,SECS.bell.y)<70&&!mobs.some(m=>m.t==='ghostcap'&&!m.dead))c.unshift({k:'sec',id:'bell',label:'Ring the cursed bell',s:'Ring'})}
function secretAct(n){if(n.k!=='sec')return 0;const id=n.id,s=SECS[id];
 switch(id){
 case'bottle':save.coins+=300;save.disc[5]=1;findSecret(id,'+300 coins · Gull Rock marked on your map');lore('A soggy note',['"To whoever finds this: the gulls hoard their treasure on a rock far to the southwest of Palm Cove. Sail past the setting sun."','— a very wet sailor']);break;
 case'palm':secretHit();break;
 case'hermit':if(T<s.wait){text(P.x,P.y-50,'"Come back later."','#cfd6dc',14);break}
  open(`<h2>The Hollow-Tree Hermit</h2><p>"Few find me. Fewer answer my riddle. I have cities but no houses, forests but no trees, and water but no fish. What am I?"</p><div class="acts"><button class="btn" data-c="riddle" data-v="0">An island</button><button class="btn" data-c="riddle" data-v="1">A map</button><button class="btn" data-c="riddle" data-v="2">A dream</button></div>`,'hermit');break;
 case'icechest':text(s.x,s.y-50,'Frozen solid. Maybe something hot would help…','#bfe9ff',14);break;
 case'camel':s.follow=1;text(s.x,s.y-50,'The camel follows you. Who could it belong to?','#e0c070',14);break;
 case'koi':{const bub=(lavaT%3)<1;if(bub){s.catches++;burstFx('magma',s.x,s.y,40);text(P.x,P.y-50,`A bite! ${s.catches} / 3`,'#ffb347',15);if(s.catches>=3){giveTrinket('koi');findSecret(id,'Ember Koi: +5% damage, permanent')}}else text(P.x,P.y-50,'Too early… wait for the bubbles','#cfd6dc',14);break}
 case'egg':gain(need(save.lv)*.5);save.coins+=3000;findSecret(id,'+3000 coins and XP');lore('Shell fragments',['Huge curved shards, warm to the touch even now. Scratched into one of them, in an old hand:','"Ignivar hatched here, the last of the ember dragons. When it falls, the mountain will finally sleep."']);break;
 case'nest':save.coins+=1500;save.pot=5;findSecret(id,'+1500 coins and a full potion bag');break;
 case'statue':giveTrinket('sailor');findSecret(id,"Sailor's Charm: your boat sails 20% faster");break;
 case'journal':findSecret(id,'+lore');save.coins+=1000;lore("Raiko's Journal",['"Day 41. The storm never stops here. Good. It keeps my feet fast."','"The old crew who sank near the Skull Atoll still ring their bell at night. Ring it yourself and the captain answers. I would not."']);break;
 case'log':save.coins+=2000;findSecret(id,'+2000 coins');lore("The Captain's Log",['"We found the five islands, each guarded by something terrible. The crab, the golem, the beast of the ice, the sand king, and the warden at the dragon\'s door."','"I rang the bell to call my crew home. I did not expect them to stay this way forever."']);break;
 case'bell':{elSfx('ice','ult');tone(220,1.6,'sine',.08,-40);const m=mk('ghostcap',s.x+80,s.y-60,7,0);m.temp=1;m.ar=400;mobs.push(m);burst(m.x,m.y,'#9ad8d0',40,1.4);startArena(m);break}}
 store();return 1}
function secretHit(){if(!secFound('palm')&&D(P.x,P.y,SECS.palm.x,SECS.palm.y)<90){const s=SECS.palm;s.hits++;s.wob=.3;text(s.x,s.y-70,`${s.hits} / 5`,'#f2c14e',14);if(s.hits>=5){giveTrinket('coconut');findSecret('palm','Golden Coconut: +25 max HP, permanent')}}
 if(!secFound('snowman')&&!SECS.snowman.awake&&D(P.x,P.y,SECS.snowman.x,SECS.snowman.y)<90){const s=SECS.snowman;s.awake=1;const m=mk('frosty',s.x,s.y,2,1);m.temp=1;m.aggro=1;mobs.push(m);burst(s.x,s.y,'#ffffff',30);text(s.x,s.y-60,'It moved!','#bfe9ff',16);SFX.roar()}}
function fireAt(x,y,r){if(!secFound('icechest')&&D(x,y,SECS.icechest.x,SECS.icechest.y)<r+40){const s=SECS.icechest;save.coins+=6000;save.pot=Math.min(5,save.pot+2);burstFx('ice',s.x,s.y,60);findSecret('icechest','The ice melts: +6000 coins and 2 potions')}}
function secretKill(m){if(m.t==='frosty'){SECS.snowman.awake=0;giveTrinket('scarf');findSecret('snowman','Frost Scarf: take 5% less damage')}
 if(m.t==='ghostcap'){if(!save.own.includes('cursed')){save.own.push('cursed');if(!save.eq.sword)save.eq.sword='cursed'}findSecret('bell','Cursed Cutlass: a new legendary sword');doCallout('Cursed Cutlass!','#c56bff')}}
function onLightning(){if(!secFound('rod')&&landAt(P.x,P.y)===IS[6]&&D(P.x,P.y,SECS.rod.x,SECS.rod.y)<70){burstFx('storm',SECS.rod.x,SECS.rod.y,60);giveTrinket('storm');findSecret('rod','Storm Charm: skill cooldowns 10% shorter')}}
function upSecrets(dt){lavaT+=dt;if(tileFlash>0)tileFlash-=dt;if(SECS.palm.wob>0)SECS.palm.wob-=dt;
 const f=SECS.fairy;if(!secFound('fairy')&&D(P.x,P.y,f.x,f.y)<40&&!P.moving&&!P.sail){f.t+=dt;if(Math.random()<.3)part(f.x+R(-40,40),f.y+R(-30,10),0,-40,.8,pick(['#d8a8ff','#ffffff','#a8f0c8']),3);if(f.t>=5){dropFruit(f.x,f.y+30,1);findSecret('fairy','The fairies leave you a fruit')}}else f.t=0;
 if(!secFound('tomb')&&D(P.x,P.y,SPHINX.x,SPHINX.y)<400){for(const tl of TILES){if(D(P.x,P.y,tl.x,tl.y)<24){if(lastTile!==tl){lastTile=tl;if(tl.s===TORDER[tileSeq.length]){tileSeq.push(tl.s);tone(500+tileSeq.length*150,.15,'triangle',.05);if(tileSeq.length===3){save.coins+=5000;save.pot=Math.min(5,save.pot+2);burstFx('quake',SECS.tomb.x,SECS.tomb.y,60);findSecret('tomb','A hidden tomb opens: +5000 coins and 2 potions')}}else{tileSeq=[];tileFlash=.6;tone(140,.2,'square',.05);text(tl.x,tl.y-30,'The tiles reset','#ff8a7a',13)}}}}if(!TILES.some(tl=>D(P.x,P.y,tl.x,tl.y)<24))lastTile=null}
 const c=SECS.camel;if(c.follow&&!secFound('camel')){if(!P.sail&&D(c.x,c.y,P.x,P.y)>70){const a=Math.atan2(P.y-c.y,P.x-c.x);const nx=c.x+Math.cos(a)*220*dt,ny=c.y+Math.sin(a)*220*dt;if(walk(nx,ny)){c.x=nx;c.y=ny}c.face=a}
  if(D(c.x,c.y,NPCBY.amira.x,NPCBY.amira.y)<140){giveTrinket('compass');findSecret('camel','Amira gives you her Desert Compass: +10% movement speed');text(NPCBY.amira.x,NPCBY.amira.y-60,'"My camel! Thank you!"','#e0c070',15)}}}

/* ---------- drawing ---------- */
function sym(k,x,y,s,c){g.strokeStyle=c;g.fillStyle=c;g.lineWidth=2.5;
 if(k==='sun'){C(x,y,s*.35,c);for(let i=0;i<8;i++){const b=i/8*6.28;g.beginPath();g.moveTo(x+Math.cos(b)*s*.5,y+Math.sin(b)*s*.5);g.lineTo(x+Math.cos(b)*s*.8,y+Math.sin(b)*s*.8);g.stroke()}}
 else if(k==='moon'){g.beginPath();g.arc(x,y,s*.6,.6,5.7);g.arc(x+s*.3,y,s*.45,5.4,.9,true);g.fill()}
 else if(k==='star')star(x,y,s*.75,c);else if(k==='eye'){g.beginPath();g.ellipse(x,y,s*.7,s*.35,0,0,6.28);g.stroke();C(x,y,s*.2,c)}else{g.beginPath();g.moveTo(x-s*.7,y);for(let i=0;i<4;i++)g.quadraticCurveTo(x-s*.7+i*s*.35+s*.17,y-(i%2?-1:1)*s*.35,x-s*.7+(i+1)*s*.35,y);g.stroke()}}
function drawSecrets(){const v=(s,m)=>vis(s.x,s.y,m||120);
 let s=SECS.bottle;if(!secFound('bottle')&&v(s)){g.save();g.translate(s.x,s.y+Math.sin(T*2)*1.5);g.rotate(.5);g.fillStyle='rgba(140,220,200,.75)';rr(-12,-5,24,10,4);g.fill();g.fillStyle='#8a5a32';g.fillRect(12,-3,5,6);g.fillStyle='#f6ead0';g.fillRect(-6,-2,10,4);g.restore();if(Math.random()<.02)part(s.x,s.y,0,-20,.6,'#ffffff',2)}
 s=SECS.palm;if(v(s)){const w=(s.wob>0?Math.sin(T*40)*4:0);shd(s.x+10,s.y+4,26,8);g.strokeStyle='#8a6038';g.lineWidth=7;g.beginPath();g.moveTo(s.x,s.y);g.quadraticCurveTo(s.x+4,s.y-26,s.x-4+w,s.y-52);g.stroke();
  for(let i=0;i<7;i++){const a=i/7*6.28;E(s.x-4+w+Math.cos(a)*17,s.y-52+Math.sin(a)*10,19,6,i%2?'#3f9b3a':'#4fb046',a)}if(!secFound('palm')){C(s.x-2+w,s.y-48,5,'#f2c14e');C(s.x-3+w,s.y-50,1.8,'#fff3b0')}else C(s.x-2+w,s.y-48,5,'#7a5a3a')}
 s=SECS.fairy;if(v(s)){for(let i=0;i<9;i++){const a=i/9*6.28,x=s.x+Math.cos(a)*60,y=s.y+Math.sin(a)*38;g.fillStyle='#f6ead0';g.fillRect(x-1.5,y-6,3,6);E(x,y-7,6,3.5,secFound('fairy')?'#b07ad0':'#d8a8ff');C(x,y-8,9,`rgba(216,168,255,${secFound('fairy')?.1:.2+.15*Math.sin(T*3+i)})`)}}
 s=SECS.hermit;if(v(s)){shd(s.x,s.y+14,40,12);C(s.x,s.y-20,40,'#1f5a2c');C(s.x-16,s.y-34,22,'#2a7338');C(s.x+18,s.y-30,20,'#21612f');g.fillStyle='#5a3a24';rr(s.x-20,s.y-30,40,46,10);g.fill();E(s.x,s.y-2,11,15,'#1a1008');if(!secFound('hermit')){C(s.x-3,s.y-6,2,'#ffe14a');C(s.x+3,s.y-6,2,'#ffe14a')}}
 s=SECS.icechest;if(v(s)){shd(s.x,s.y+14,24,7);g.fillStyle='#7a4a1e';g.fillRect(s.x-20,s.y-8,40,22);g.fillStyle='#f2c14e';g.fillRect(s.x-20,s.y-2,40,4);if(!secFound('icechest')){g.fillStyle='rgba(190,235,255,.7)';rr(s.x-28,s.y-28,56,48,6);g.fill();g.strokeStyle='#fff';g.lineWidth=2;g.stroke();g.beginPath();g.moveTo(s.x-20,s.y-20);g.lineTo(s.x-10,s.y-8);g.stroke()}}
 s=SECS.snowman;if(v(s)&&!secFound('snowman')&&!s.awake){shd(s.x,s.y+14,20,6);C(s.x,s.y+2,16,'#ffffff');C(s.x,s.y-18,12,'#ffffff');C(s.x,s.y-34,9,'#ffffff');tri(s.x+2,s.y-35,s.x+14,s.y-33,s.x+2,s.y-31,'#ff7a2a');C(s.x-3,s.y-37,1.6,'#222');C(s.x+4,s.y-37,1.6,'#222');g.fillStyle='#e0413a';g.fillRect(s.x-12,s.y-28,24,5);
  if(Math.sin(T*.7)>.97){C(s.x-3,s.y-37,2.4,'#ff4b3a');C(s.x+4,s.y-37,2.4,'#ff4b3a')}}
 if(vis(SPHINX.x,SPHINX.y,300)){const near3=D(P.x,P.y,SPHINX.x,SPHINX.y)<260;if(near3&&!secFound('tomb'))TORDER.forEach((k,i)=>sym(k,SPHINX.x-30+i*30,SPHINX.y-12,12,'#6b4a26'));
  for(const tl of TILES){const on=tileSeq.includes(tl.s)||secFound('tomb');g.fillStyle=tileFlash>0?'#b8402a':on?'#f2c14e':'#c9a35a';rr(tl.x-22,tl.y-14,44,28,4);g.fill();g.strokeStyle='#8a6a3a';g.lineWidth=2;g.stroke();sym(tl.s,tl.x,tl.y,12,on?'#7a4a1e':'#8a6a3a')}
  if(secFound('tomb')){E(SECS.tomb.x,SECS.tomb.y+40,30,12,'#2a1a10')}}
 s=SECS.camel;if(!secFound('camel')&&v(s)){const x=s.x,y=s.y,fl=Math.cos(s.face||0)<0?-1:1;shd(x,y+14,26,7);E(x,y,24,12,'#c9a36a');C(x-4*fl,y-14,9,'#c9a36a');C(x+4*fl,y-12,8,'#c9a36a');g.strokeStyle='#c9a36a';g.lineWidth=6;g.beginPath();g.moveTo(x+18*fl,y-4);g.lineTo(x+26*fl,y-22);g.stroke();C(x+28*fl,y-24,6,'#c9a36a');C(x+30*fl,y-25,1.5,'#222');for(const lx of[-14,-6,6,14]){g.fillStyle='#a8885a';g.fillRect(x+lx,y+6,3,10)}}
 else if(secFound('camel')){const a=NPCBY.amira;if(vis(a.x,a.y)){E(a.x+50,a.y+4,22,11,'#c9a36a');C(a.x+46,a.y-10,8,'#c9a36a')}}
 s=SECS.koi;if(v(s)){E(s.x,s.y,40,20,'#5a1a10');E(s.x,s.y,34,16,'#ff5a1f');E(s.x-6,s.y-2,14,5,'#ffd23a');if((lavaT%3)<1)for(let i=0;i<3;i++){const ph=((lavaT*2+i*.3)%1);C(s.x+(i-1)*12,s.y-ph*8,3+ph*4,`rgba(255,230,120,${1-ph})`)}}
 s=SECS.egg;if(!secFound('egg')&&v(s)){for(let i=0;i<5;i++){const a=i*1.2;g.fillStyle=i%2?'#c9b08a':'#e0c8a0';g.beginPath();g.ellipse(s.x+Math.cos(a)*22,s.y+Math.sin(a)*12,12,7,a,Math.PI,6.28);g.fill()}if(Math.random()<.03)part(s.x,s.y,0,-30,.6,'#ffb347',3)}
 s=SECS.nest;if(v(s)){E(s.x,s.y,26,13,'#8a6038');E(s.x,s.y-3,20,9,'#5a3a24');if(!secFound('nest')){C(s.x-6,s.y-5,4,'#f2c14e');C(s.x+5,s.y-4,3,'#cfd6dc');C(s.x,s.y-8,3,'#ff8ac8');if(Math.sin(T*3)>.9)star(s.x-6,s.y-8,4,'#fff')}}
 s=SECS.statue;if(v(s)){shd(s.x,s.y+10,16,5);g.fillStyle='#9aa0a0';g.fillRect(s.x-10,s.y-6,20,14);C(s.x,s.y-18,10,'#b0b6b6');g.fillStyle='#8a9090';g.fillRect(s.x-3,s.y-30,6,12);if(!secFound('statue'))C(s.x,s.y-18,16,`rgba(255,180,100,${.1+.08*Math.sin(T*2)})`)}
 s=SECS.rod;if(v(s)){shd(s.x,s.y+6,12,4);g.fillStyle='#6a7782';g.fillRect(s.x-3,s.y-70,6,74);C(s.x,s.y-72,6,'#cfd6dc');if(!secFound('rod')&&Math.random()<.05)addFx({k:'spark',x:s.x,y:s.y-72,dur:.2})}
 s=SECS.journal;if(!secFound('journal')&&v(s)){g.save();g.translate(s.x,s.y);g.rotate(-.3);g.fillStyle='#5a3a24';g.fillRect(-10,-7,20,14);g.fillStyle='#e8dcc0';g.fillRect(-8,-5,16,10);g.restore();E(s.x,s.y+6,16,5,'rgba(60,50,40,.4)')}
 s=SECS.bell;if(v(s)){g.fillStyle='#3a3a2a';g.fillRect(s.x-22,s.y-60,4,64);g.fillRect(s.x+18,s.y-60,4,64);g.fillRect(s.x-24,s.y-62,48,5);g.fillStyle='#6a7a5a';g.beginPath();g.moveTo(s.x-12,s.y-24);g.quadraticCurveTo(s.x-12,s.y-56,s.x,s.y-56);g.quadraticCurveTo(s.x+12,s.y-56,s.x+12,s.y-24);g.closePath();g.fill();C(s.x,s.y-22,3,'#3a3a2a');C(s.x,s.y-40,30,`rgba(154,216,208,${.08+.06*Math.sin(T*2)})`)}
 s=SECS.log;if(!secFound('log')&&v(s)){E(s.x,s.y,22,8,'#e8e0cc');C(s.x-18,s.y-6,7,'#e8e0cc');C(s.x-20,s.y-7,1.6,'#222');g.fillStyle='#5a3a24';g.fillRect(s.x+4,s.y-10,14,10)}}
function drawSnowman(m,x,y,f,bb){C(x,y+4,16,f('#ffffff'));C(x,y-14+bb,12,f('#ffffff'));C(x,y-30+bb,9,f('#ffffff'));tri(x+2,y-31+bb,x+14,y-29+bb,x+2,y-27+bb,'#ff7a2a');C(x-3,y-33+bb,2.2,'#ff4b3a');C(x+4,y-33+bb,2.2,'#ff4b3a');g.fillStyle='#e0413a';g.fillRect(x-12,y-24+bb,24,5);g.strokeStyle=f('#6b4426');g.lineWidth=3;g.beginPath();g.moveTo(x-12,y-14);g.lineTo(x-26,y-24+Math.sin(T*8)*4);g.moveTo(x+12,y-14);g.lineTo(x+26,y-24-Math.sin(T*8)*4);g.stroke()}
function drawGhostCap(m,x,y,f,bb,fx,fy){g.globalAlpha=.85;E(x,y+6,26,30,f('#5a9a8a'));C(x,y-20+bb,15,f('#9ad8d0'));for(let i=0;i<5;i++)E(x-20+i*10,y+34+Math.sin(T*6+i)*3,6,8,f('#5a9a8a'));g.globalAlpha=1;
 g.fillStyle=f('#1a2a2a');g.beginPath();g.moveTo(x-24,y-30+bb);g.quadraticCurveTo(x,y-56+bb,x+24,y-30+bb);g.quadraticCurveTo(x,y-38+bb,x-24,y-30+bb);g.fill();star(x,y-42+bb,5,'#e8e0cc');
 C(x-5+fx*3,y-21+bb,3,'#ccffee');C(x+5+fx*3,y-21+bb,3,'#ccffee');g.save();g.translate(x,y);g.rotate(m.face+.6);g.fillStyle='#9ad8d0';g.fillRect(18,-3,30,6);g.restore();if(Math.random()<.2)part(x+R(-20,20),y+R(-20,30),0,-30,.6,'#9ad8d0',4)}
function drawTrinkets(x,y){if(hasT('scarf')&&!P.sail){g.fillStyle='#e0413a';g.fillRect(x-10,y-6,20,4);g.fillRect(x+4,y-4,4,10)}}
