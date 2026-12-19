/* Dragon Sea v19 — boss-only swords & guns, Storm Roc & Ghost Admiral, drop tables & boss list */
Object.assign(ITEMS,{
 bblaster:{type:'gun',name:'Barnacle Blaster',rar:'rare',col:'#e0a060',b:15,cd:.55,boss:'barnacle',desc:"Captain Barnacle's shell gun. Every shot explodes.",
  m1:{k:'proj',spd:620,r:10,d:1,life:.6,boom:55,vis:'orb',col:'#e0a060'},
  sk:[{n:'Shell Burst',cd:6,m:0,desc:'Fire three exploding shells in a spread.',a:[{k:'proj',n:3,spread:.28,spd:600,r:12,d:1.6,life:.7,boom:70,vis:'orb',col:'#e0a060'}]},
      {n:'Barnacle Mine',cd:9,m:10,desc:'Plant a barnacle mine that blasts three times.',a:[{k:'mine',max:320,r:120,n:3,d:1.8,kb:300,eff:{stun:.3},hits:3}]}]},
 thornblade:{type:'sword',name:'Thornblade',rar:'rare',col:'#7ac943',b:15,cd:.34,len:54,boss:'thorn',desc:"Grown from the Thornback Golem's heart. Its cuts leave vines.",
  m1:{k:'melee',rg:80,w:.9,d:1,kb:120,eff:{slow:.8}},
  sk:[{n:'Vine Lash',cd:5,m:0,desc:'Lash a thorny vine in a wide arc.',a:[{k:'whip',rg:220,w:1.4,d:2.4,kb:220,eff:{slow:1.5}}]},
      {n:'Bramble Cut',cd:9,m:10,desc:'Slash the ground: a wall of thorns grows where you aim.',a:[{k:'bramble',max:300,len:240,dur:5,d:.8,eff:{slow:1,poison:1},hits:8}]}]},
 gcannon:{type:'gun',name:'Glacier Cannon',rar:'legendary',col:'#9fe0ff',b:20,cd:.65,boss:'yeti',desc:"Frostmaw's frozen breath, packed into a cannon.",
  m1:{k:'proj',spd:700,r:11,d:1,life:.6,vis:'shard',eff:{chill:1},col:'#bfe9ff'},
  sk:[{n:'Iceberg Shot',cd:8,m:0,desc:'Fire an iceberg that shatters into shards.',a:[{k:'berg',spd:520,r:30,d:3.2,rg:540,eff:{frz:1}}]},
      {n:'Frost Spread',cd:11,m:10,desc:'Blast a fan of giant ice spikes.',a:[{k:'fan',n:5,w:.9,len:5,step:56,r:36,d:2,eff:{frz:1.2},hits:2}]}]},
 khopesh:{type:'sword',name:"Pharaoh's Khopesh",rar:'legendary',col:'#e0c070',b:21,cd:.36,len:58,boss:'sandking',desc:"Ozrah's curved blade. Its cuts carry the Sand King's curse.",
  m1:{k:'melee',rg:84,w:1,d:1,kb:150,eff:{weak:1}},
  sk:[{n:'Sand Curse',cd:7,m:0,desc:'A cursed sandstorm at your aim weakens and slows everything inside.',a:[{k:'aoe',at:'aim',max:360,r:140,d:2.8,delay:.4,eff:{weak:4,slow:2},col:'#e0c070'}]},
      {n:'Tomb Slash',cd:11,m:10,desc:'A sand pyramid rises over your aim and crushes it.',a:[{k:'tomb',max:340,r:120,d:5.5,eff:{stun:.6}}]}]},
 gatling:{type:'gun',name:'Magma Gatling',rar:'legendary',col:'#ff5a1f',b:12,cd:.14,boss:'warden',desc:"Built from the Magma Warden's armour. A stream of molten bullets.",
  m1:{k:'proj',spd:900,r:6,d:1,life:.45,vis:'orb',spread:.12,eff:{burn:.6},col:'#ff7a2a'},
  sk:[{n:'Lava Spray',cd:7,m:0,desc:'Hose down everything in front of you with lava.',a:[{k:'multi',times:12,gap:.05,act:{k:'proj',spd:820,r:8,d:.9,life:.5,vis:'orb',spread:.35,eff:{burn:1},col:'#ff5a1f'}}]},
      {n:'Molten Barrage',cd:11,m:10,desc:'Lob five lava globs that splash burning puddles.',a:[{k:'proj',n:5,spread:.3,spd:520,r:14,d:2,life:.7,boom:60,lob:1,lava:1,vis:'orb',eff:{burn:2},col:'#ff5a1f'}]}]},
 inkcannon:{type:'gun',name:'Ink Cannon',rar:'legendary',col:'#3a2a5a',b:21,cd:.6,boss:'kraken',desc:"Loaded with the Kraken's ink. Blinds and slows.",
  m1:{k:'proj',spd:720,r:10,d:1,life:.6,vis:'orb',eff:{slow:1},col:'#2a1a40'},
  sk:[{n:'Ink Blast',cd:7,m:0,desc:'A huge ink splash that slows, weakens and dazes.',a:[{k:'aoe',at:'aim',max:360,r:150,d:2.8,delay:.3,eff:{slow:2.5,weak:3,stun:.4},col:'#2a1a40'}]},
      {n:'Tentacle Burst',cd:12,m:10,desc:'Tentacles burst out of the ground around your aim.',a:[{k:'multi',times:5,gap:.12,act:{k:'aoe',at:'aim',max:360,jit:120,r:75,d:2,kb:300,delay:.45,eff:{stun:.4},col:'#a33a5a'}}]}]},
 agreat:{type:'sword',name:'Avalanche Greatsword',rar:'mythic',col:'#bfe9ff',b:26,cd:.5,len:72,boss:'titan',desc:"Hewn from the Frost Titan's back. Huge, slow, crushing.",
  m1:{k:'melee',rg:104,w:1.3,d:1,kb:420,eff:{slow:.8}},
  sk:[{n:'Avalanche Cleave',cd:8,m:0,desc:'A cleave that sends a fan of ice spikes forward.',a:[{k:'fan',n:6,w:1,len:5,step:60,r:38,d:2.4,eff:{frz:1.3},hits:2}]},
      {n:'Glacier Crash',cd:12,m:10,desc:'Two ice walls slam together on your aim.',a:[{k:'clap',max:340,len:150,d:5,r:120,eff:{frz:1.6,stun:.6}}]}]},
 aharpoon:{type:'gun',name:'Abyssal Harpoon',rar:'mythic',col:'#4fc3f7',b:24,cd:.55,boss:'leviathan',desc:"A harpoon chained to the Leviathan's tooth. It drags things in.",
  m1:{k:'proj',spd:900,r:9,d:1,pierce:1,life:.6,vis:'bolt',eff:{slow:1},col:'#8fb0ff'},
  sk:[{n:'Anchor Shot',cd:6,m:0,desc:'A heavy harpoon that pierces and pins enemies in place.',a:[{k:'proj',spd:850,r:14,d:3,pierce:1,life:.7,vis:'bolt',eff:{root:1.5},col:'#4fc3f7'}]},
      {n:'Abyss Chain',cd:11,m:10,desc:'Yank every nearby enemy toward you and stun them.',a:[{k:'pull',r:300,d:2.6,eff:{stun:1.2}}]}]},
 jrepeater:{type:'gun',name:'Jade Repeater',rar:'mythic',col:'#2fbf8f',b:23,cd:.32,boss:'jgolem',desc:'Carved from the Jade Golem. Its bolts never miss twice.',
  m1:{k:'proj',spd:950,r:8,d:1,pierce:1,life:.55,vis:'bolt',col:'#7dffc8'},
  sk:[{n:'Jade Volley',cd:6,m:0,desc:'Five piercing jade bolts in a spread.',a:[{k:'proj',n:5,spread:.16,spd:950,r:9,d:1.4,pierce:1,life:.6,vis:'bolt',col:'#7dffc8'}]},
      {n:'Jade Ricochet',cd:10,m:10,desc:'A jade bolt that jumps between 6 enemies.',a:[{k:'chain',n:6,rg:420,d:2.2,col:'#2fbf8f'}]}]},
 hdblade:{type:'sword',name:'Heavenly Dragon Blade',rar:'mythic',col:'#6aa8ff',b:28,cd:.36,len:66,boss:'tianlong',desc:"Tianlong's own fang, forged into a blade. Dragon spirits follow each swing.",
  m1:{k:'melee',rg:92,w:1.1,d:1,kb:200,eff:{stun:.1}},
  sk:[{n:'Dragon Spirit Slash',cd:5,m:0,desc:'Fling a huge crescent of dragon spirit that pierces everything.',a:[{k:'proj',spd:700,r:34,d:3,pierce:1,life:.7,vis:'crescent',eff:{stun:.3},col:'#6aa8ff'}]},
      {n:'Heavenly Thunder',cd:10,m:10,desc:'Raise the blade: 6 bolts strike enemies around you.',a:[{k:'tgod',n:6,rg:400,r:70,d:2,eff:{stun:.4},hits:6}]},
      {n:'Dragon Ascension',cd:13,m:25,desc:'Leap into the sky and crash down with the blade.',a:[{k:'ddive',max:420,r:180,d:5.5,kb:700,eff:{stun:.8}}]}]},
 sfblade:{type:'sword',name:'Stormfeather Blade',rar:'mythic',col:'#c99bff',b:25,cd:.32,len:60,boss:'roc',desc:"A blade of the Storm Roc's feathers. Light as wind, sharp as lightning.",
  m1:{k:'melee',rg:84,w:1,d:1,kb:140,eff:{stun:.12}},
  sk:[{n:'Feather Storm',cd:6,m:0,desc:'Throw three razor feathers that fly out and come back.',a:[{k:'boomer',n:3,rg:320,spd:660,d:1.6,col:'#e6d2ff',hits:6}]},
      {n:'Thunder Dive',cd:11,m:10,desc:'Soar up, then dive onto your aim with a crushing gust.',a:[{k:'dive',style:'sky',max:400,r:170,d:4,kb:760,eff:{stun:.5}}]}]},
 pflint:{type:'gun',name:'Phantom Flintlock',rar:'mythic',col:'#7dffc8',b:26,cd:.45,boss:'admiral',desc:"The Ghost Admiral's pistol. Its shots pass through anything.",
  m1:{k:'proj',spd:950,r:9,d:1,pierce:1,life:.65,vis:'bolt',eff:{weak:1},col:'#9ad8d0'},
  sk:[{n:'Phantom Volley',cd:6,m:0,desc:'Fire four ghostly shots that pierce everything.',a:[{k:'multi',times:4,gap:.08,act:{k:'proj',spd:900,r:10,d:1.6,pierce:1,life:.7,vis:'bolt',spread:.2,eff:{weak:2},col:'#9ad8d0'}}]},
      {n:'Cursed Cannonball',cd:10,m:10,desc:'A ghostly cannonball that explodes and stuns.',a:[{k:'proj',spd:560,r:20,d:4.5,life:.8,boom:130,vis:'orb',eff:{stun:1},col:'#9ad8d0'}]}]},
 eclipse:{type:'gun',name:'Eclipse Cannon',rar:'mythic',col:'#8a4ad8',b:27,cd:.6,boss:'shades',desc:'Taken from the Twin Shades. It fires pure darkness.',
  m1:{k:'proj',spd:850,r:11,d:1,pierce:1,life:.6,vis:'bolt',eff:{slow:.6},col:'#b88aff'},
  sk:[{n:'Eclipse Beam',cd:7,m:0,desc:'Charge, then fire a long beam of black light.',a:[{k:'beam',len:660,w:34,d:4.6,charge:.35,eff:{weak:3},col:'#8a4ad8'}]},
      {n:'Black Sun',cd:12,m:10,desc:'A small black sun drags enemies in and burns them.',a:[{k:'zone',at:'aim',max:340,r:150,dur:3,tick:.25,d:.6,vac:1,vis:'whirl',eff:{burn:1},col:'#3a1a5a',hits:12}]}]},
 voidreaver:{type:'sword',name:'Voidreaver',rar:'mythic',col:'#b88aff',b:30,cd:.34,len:70,boss:'nyxar',desc:"Nyxar's blade. It cuts holes in the world.",
  m1:{k:'melee',rg:94,w:1.1,d:1,kb:180,eff:{steal:.04}},
  sk:[{n:'Void Slash',cd:5,m:0,desc:'Fling a purple crescent of void that tears through enemies.',a:[{k:'proj',spd:720,r:34,d:3.2,pierce:1,life:.7,vis:'crescent',eff:{weak:2},col:'#8a4ad8'}]},
      {n:'Rift Step',cd:7,m:10,desc:'Step through a rift and appear behind the nearest enemy.',a:[{k:'sstep',rg:440,r:100,d:3.4,kb:320,eff:{stun:.7}}]},
      {n:'Event Horizon',cd:14,m:25,desc:'Open a black hole that pulls everything in, then collapses.',a:[{k:'zone',at:'aim',max:340,r:190,dur:3,tick:.25,d:.55,vac:1,vis:'whirl',eff:{slow:1.5},col:'#2a0a4a',hits:12},{k:'aoe',at:'aim',max:340,r:200,d:5,delay:3,kb:600,eff:{stun:1},col:'#8a4ad8'}]}]}});
/* crescent vis tint for swords (VIS4.crescent uses fire colours; add tint) */
{const base=VIS3.crescent;VIS3.crescent=(p,a)=>{if(!p.col||p.col==='#ff7a2a'){base(p,a);return}g.save();g.translate(p.x,p.y-8);g.rotate(a);for(let i=0;i<3;i++){g.strokeStyle=i?p.col:'#ffffff';g.globalAlpha=1-i*.25;g.lineWidth=12-i*3;g.beginPath();g.arc(-10-i*7,0,p.r,-1.2,1.2);g.stroke()}g.restore();g.globalAlpha=1;if(Math.random()<.6)part(p.x,p.y-8,R(-40,40),R(-40,40),.35,p.col,R(3,6))}}

/* ---------- drop tables (for loot + display) ---------- */
const XDROP={barnacle:'bblaster',thorn:'thornblade',yeti:'gcannon',sandking:'khopesh',warden:'gatling',kraken:'inkcannon',titan:'agreat',leviathan:'aharpoon',roc:'sfblade',admiral:'pflint'};
const RDROP={jgolem:'jrepeater',tianlong:'hdblade',nyxar:'voidreaver'};
const WDROP={kraken:'trident',titan:'titanfist',leviathan:'abyss'};
function bossDrops(t){const L=[];if(BDROP[t])L.push([BDROP[t],20]);if(WDROP[t])L.push([WDROP[t],25]);if(XDROP[t])L.push([XDROP[t],20]);if(RDROP[t])L.push([RDROP[t],100]);if(t==='shade1'||t==='shade2')L.push(['eclipse',100]);if(t==='dragon')L.push(['katana',100]);return L}
const dropIcon=id=>({sword:'⚔️',gun:'🔫',fruit:'🍎',style:'👊'})[ITEMS[id].type]||'✦';
function dropLine(m){const L=bossDrops(m.t||'');if(!L.length)return'';return'Drops: '+L.map(([id,p])=>`${dropIcon(id)} ${ITEMS[id].name} ${p}%${(save.own.includes(id)||save.eq.fruit===id)?' ✔':''}`).join(' · ')+(m.t==='shade1'||m.t==='shade2'?' (when both fall)':'')}
const _bossLoot8=bossLoot;bossLoot=function(m){_bossLoot8(m);const id=XDROP[m.t]||RDROP[m.t]||((m.t==='shade1'||m.t==='shade2')&&mobs.every(o=>!(o.t==='shade1'||o.t==='shade2')||o.dead)?'eclipse':null);if(!id)return;const pct=RDROP[m.t]||id==='eclipse'?1:.2;
 if(Math.random()<pct){if(!save.own.includes(id)){pickups.push({k:'gear',id,x:m.x+R(-40,40),y:m.y+50,cool:.6});banner(`${ITEMS[id].name} dropped!`,RAR[ITEMS[id].rar].n+' '+CAT[ITEMS[id].type])}else{const c=Math.round(ecoin(m.lv)*12);save.coins+=c;text(m.x,m.y-100,`Duplicate ${ITEMS[id].name} → +${c} coins`,'#f2c14e',14)}}};

/* ---------- new world bosses ---------- */
Object.assign(EN,{
 roc:{ab:'Dive-bombs from the sky, blasts tornado gusts, rains razor feathers and calls lightning.',n:'The Storm Roc',title:'World Boss · Wings of the Tempest',lv:36,spd:170,r:54,rg:62,cd:1.1,boss:1,world:1,hpx:25,moves:['rdive','rgust','feathers','lstorm','rdive']},
 admiral:{ab:'Cannon volleys, phases through you to strike from behind, and calls his ghost crew.',n:'The Ghost Admiral',title:'World Boss · Captain of the Drowned Fleet',lv:40,spd:110,r:48,rg:60,cd:1.2,boss:1,world:1,hpx:27,moves:['cvolley','phase','summon','cvolley','phase'],summon:'ghost'}});
Object.assign(BMN,{rdive:'Dive bomb!',rgust:'Tornado gust!',feathers:'Feather storm!',cvolley:'Cannon volley!',phase:'Phantom strike!'});
Object.assign(BSFX,{rdive:()=>SND4.roar(),rgust:()=>elSfx('wind','ult'),feathers:()=>elSfx('wind','sk'),cvolley:()=>SND3.boom(),phase:()=>elSfx('shadow','ult')});
function bossMove8(m,mv,a){const dm=m.dmg;switch(mv){
 case'rdive':{const px=P.x,py=P.y;m.diveT=1.15;hz({k:'c',x:px,y:py,r:120,warn:1.1,dmg:dm*1.6,col:'#c99bff',eff:{stun:.6,push:[px,py,500]},big:1});after(1.1,()=>{if(m.dead)return;m.x=px;m.y=py;shake=Math.max(shake,14);bolts.push({pts:[[px,py-420],[px,py]],l:.3,col:'#e6d2ff'});SND4.thunder()});m.hold=1.4;return 1}
 case'rgust':for(let i=0;i<4;i++)hz({k:'cone',x:m.x,y:m.y,r:460,a:a-.45+i*.3,w:.22,warn:.5+i*.12,dmg:dm*.9,col:'#d8fff0',eff:{push:[m.x,m.y,800]}});m.hold=1.2;return 1;
 case'feathers':{const n=18;for(let i=0;i<n;i++)eShoot(m,a+i/n*6.283,'ice',340,.65,{slow:.8});after(.35,()=>{if(!m.dead)for(let i=0;i<n;i++)eShoot(m,a+(i+.5)/n*6.283,'ice',340,.65,{slow:.8})});m.hold=.8;return 1}
 case'cvolley':for(let i=0;i<9;i++)after(i*.12,()=>hz({k:'c',x:P.x+R(-130,130),y:P.y+R(-100,100),r:60,warn:.75,dmg:dm*.95,met:'boulder',col:'#9ad8d0',eff:{stun:.25}}));m.hold=1;return 1;
 case'phase':{m.phaseT=.6;const an=Math.atan2(P.y-m.y,P.x-m.x);after(.5,()=>{if(m.dead)return;m.x=P.x+Math.cos(an)*70;m.y=P.y+Math.sin(an)*70;const b=Math.atan2(P.y-m.y,P.x-m.x);hz({k:'cone',x:m.x,y:m.y,r:200,a:b,w:.8,warn:.35,dmg:dm*1.2,col:'#7dffc8',eff:{weak:3}})});m.hold=1;return 1}}
 return 0}
{const old=duelMove;duelMove=(m,mv,a)=>bossMove8(m,mv,a)||old(m,mv,a)}
const WB2=[{name:"Roc's Peak",min:30,lv:'World boss · Lv 36',c:[7420,-7280],sea:'#1f5a88',sand:'#c8c0d8',grass:'#8a8ab0',grass2:'#7a7aa0',deco:'storm',sh:[[0,0,480,350]],boss:['roc',0,-10,470]},
 {name:'Phantom Wreck',min:34,lv:'World boss · Lv 40',c:[-9100,-1400],sea:'#13324a',sand:'#5a6a6a',grass:'#3a4a4a',grass2:'#2a3a3a',deco:'storm',sh:[[0,0,500,360]],boss:['admiral',0,0,470]}];
for(const w of WB2){const I={id:IS.length,secret:0,world:1,npc:[],spawn:[],chest:[],dig:[],land:[],...w};I.S=I.sh.map(s=>[I.c[0]+s[0],I.c[1]+s[1],s[2],s[3]]);const s=I.S[0];I.bb=[s[0]-s[2],s[1]-s[3],s[0]+s[2],s[1]+s[3]];IS.push(I)}
function drawRoc(m,x,y,f,bb){const z=m.diveT>0?Math.sin(Math.min(1,(1.15-m.diveT)/1.15)*Math.PI)*240:0,fl=Math.sin(T*(m.diveT>0?14:6)),yy=y-40-z+bb;shd(x,y+20,70*(1-z/400),18*(1-z/400));g.globalAlpha=z>180?.5:1;
 for(const s of[-1,1]){g.fillStyle=f('#5a4a9a');g.beginPath();g.moveTo(x,yy);g.quadraticCurveTo(x+s*60,yy-60-fl*40,x+s*150,yy-30-fl*50);for(let i=0;i<5;i++)g.lineTo(x+s*(140-i*22),yy-10-fl*30+i*10+(i%2)*14);g.closePath();g.fill();g.strokeStyle='#e6d2ff';g.lineWidth=2;g.stroke()}
 E(x,yy+10,34,26,f('#6a5aaa'));E(x,yy+18,20,16,f('#e8e0ff'));g.fillStyle=f('#ffd23a');g.beginPath();g.moveTo(x+18*Math.cos(m.face)+8,yy-24);g.lineTo(x+40*Math.cos(m.face),yy-12);g.lineTo(x+18*Math.cos(m.face)+8,yy-8);g.fill();C(x+8*Math.cos(m.face),yy-18,18,f('#7a6ac0'));C(x+14*Math.cos(m.face),yy-22,4,'#ffe14a');
 for(let i=0;i<3;i++)tri(x-6+i*6,yy-34,x-2+i*6,yy-54+i*4,x+2+i*6,yy-34,f('#e6d2ff'));g.globalAlpha=1;if(Math.random()<.25)addFx({k:'spark',x:x+R(-90,90),y:yy+R(-30,30),dur:.2})}
function drawAdmiral(m,x,y,f,bb){const a=m.phaseT>0?.35:.8+.1*Math.sin(T*3);g.globalAlpha=a;shd(x,y+30,40,10);const yy=y-10+Math.sin(T*2)*6+bb;
 g.fillStyle=f('#2a5a5a');g.beginPath();g.moveTo(x-34,yy-10);g.lineTo(x+34,yy-10);g.lineTo(x+26+Math.sin(T*4)*6,yy+40);g.lineTo(x+10,yy+30);g.lineTo(x,yy+44);g.lineTo(x-10,yy+30);g.lineTo(x-26+Math.sin(T*4+1)*6,yy+40);g.closePath();g.fill();
 g.fillStyle=f('#ffd23a');for(let i=0;i<3;i++)C(x-6,yy+i*9,2.5,'#ffd23a');C(x,yy-28,18,f('#9ad8d0'));C(x-6,yy-30,4,'#0a2a2a');C(x+6,yy-30,4,'#0a2a2a');C(x-6,yy-30,1.6,'#7dffc8');C(x+6,yy-30,1.6,'#7dffc8');
 g.fillStyle='#1a2a2a';g.beginPath();g.moveTo(x-34,yy-40);g.quadraticCurveTo(x,yy-70,x+34,yy-40);g.quadraticCurveTo(x,yy-48,x-34,yy-40);g.fill();g.fillStyle='#ffd23a';g.fillRect(x-3,yy-56,6,6);
 g.strokeStyle='#cfe8e8';g.lineWidth=4;g.beginPath();g.moveTo(x+30,yy);g.lineTo(x+30+Math.cos(m.face)*40,yy-30);g.stroke();g.globalAlpha=1;if(Math.random()<.3)part(x+R(-30,30),yy+R(-30,30),0,-30,.8,'rgba(154,216,208,.6)',R(3,6))}
const _dwb8=drawWorldBoss;drawWorldBoss=function(m,x,y,f,bb,fx,fy){if(m.t==='roc'){drawRoc(m,x,y,f,bb);return}if(m.t==='admiral'){drawAdmiral(m,x,y,f,bb);return}_dwb8(m,x,y,f,bb,fx,fy)};
const _upNew8=upNew;upNew=function(dt){_upNew8(dt);for(const m of mobs)if(m.t==='roc'||m.t==='admiral'){if(m.diveT>0)m.diveT-=dt;if(m.phaseT>0)m.phaseT-=dt}};

/* ---------- boss list (Map → Bosses) ---------- */
const BOSS_LIST=[['barnacle',0],['thorn',1],['yeti',2],['sandking',3],['warden',4],['dragon',4],['kraken','Kraken\'s Reef'],['titan',"Titan's Rest"],['roc',"Roc's Peak"],['admiral','Phantom Wreck'],['leviathan','The Abyss'],['jgolem','Raid · Sky Dragon'],['tianlong','Raid · Sky Dragon'],['shade1','Raid · Void Rift'],['nyxar','Raid · Void Rift']];
function showBosses(){let h=`<h2>📜 Bosses &amp; drops</h2><p class="mut">Hover a boss out of combat to see this in the world too. ✔ = you own it.</p>`;
 for(const[t,isl]of BOSS_LIST){const e=t==='dragon'?{n:'Ignivar, the Ember Dragon',lv:40}:EN[t];if(!e)continue;const name=t==='shade1'?'The Twin Shades':e.n,where=typeof isl==='number'?IS[isl].name:isl,beat=t==='dragon'?save.won:(save.seen&&save.seen[t])||(save.wb&&save.wb[t]);
  const L=bossDrops(t);h+=`<div style="border:1px solid rgba(255,255,255,.12);border-radius:10px;padding:8px 10px;margin:6px 0"><b>${esc(name)}</b> <span style="opacity:.75">· Lv ${e.lv} · ${esc(where)}${beat?' · met':''}</span><br>${L.length?L.map(([id,p])=>`${ic(id,22)} ${esc(ITEMS[id].name)} <b style="color:${p>=100?'#7dffc8':'#f2c14e'}">${p}%</b>${(save.own.includes(id)||save.eq.fruit===id)?' ✔':''}`).join(' &nbsp; '):'<span style="opacity:.7">Coins and potions</span>'}</div>`}
 open(h+`<div class="acts"><button class="btn alt" data-c="map">Back to map</button><button class="btn" data-c="close">Close</button></div>`,'bosses')}
