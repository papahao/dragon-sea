/* Dragon Sea v25 — bigger world: islets, late-game islands (Lv 40–70), map pieces, exploration tracker, quest trim, level scaling */

/* ---------- save migration (new islands were inserted at ids 8–14) ---------- */
const NEW_ISL=7,REMOVED_Q=['p2','p5','m2','m5','f2','f5','s3'];
function migrate25(){if(save.mapV>=25)return;const sh=o=>{const r={};for(const i in o){const n=+i;r[n>=8?n+NEW_ISL:n]=o[i]}return r};
 save.disc=sh(save.disc||{});if(save.seenI)save.seenI=sh(save.seenI);if(save.spawnIsl>=8)save.spawnIsl+=NEW_ISL;if(save.cmp>=8)save.cmp+=NEW_ISL;
 if(save.vx)for(const k of Object.keys(save.vx).filter(k=>/^i\d+$/.test(k)).map(k=>+k.slice(1)).sort((a,b)=>b-a))if(k>=8){save.vx['i'+(k+NEW_ISL)]=save.vx['i'+k];delete save.vx['i'+k]}
 if(save.fakeDF&&save.fakeDF.isl>=8)save.fakeDF.isl+=NEW_ISL;
 save.disc[8]=1;save.mapV=25}
function cleanQ(){for(const id of REMOVED_Q){if(save.q[id]&&save.q[id]!=='done')delete save.q[id];if(save.track===id)save.track=null}}
{const _b25=boot;boot=function(){migrate25();cleanQ();_b25()}}

/* ---------- quests: trim, move sea quests, add late-game lines ---------- */
for(const id of REMOVED_Q){const i=Q.findIndex(q=>q.id===id);if(i>=0)Q.splice(i,1);delete QBY[id]}
for(const q of Q){if(q.g==='marlo'||q.g==='nessa')q.g='keeper';else if(q.g==='olaf')q.g='smuggler'}
const LQ=[
{id:'ck1',g:'pearla',name:'Tide Breakers',ty:'kill',t:'merfolk',n:10,lv:40,rew:{xp:60000,c:20000},txt:"Nerissa's merfolk guards raid our reefs. Break 10 of them."},
{id:'ck2',g:'pearla',name:'Living Reef',ty:'kill',t:'cgolem',n:8,lv:42,rew:{xp:70000,c:24000},txt:'The reef itself has turned against us. Smash 8 Coral Golems.'},
{id:'ck3',g:'pearla',name:'The Coral Throne',ty:'explore',t:'coralthrone',isl:12,lv:40,rew:{xp:50000,c:15000},txt:"Find the Queen's empty Coral Throne in the east. Learn what she's planning."},
{id:'ck4',g:'pearla',name:'Eel Hunt',ty:'kill',t:'eelmage',n:8,lv:44,rew:{xp:90000,c:30000,pot:5},txt:'Eel Mages poison the water with their spells. Hunt 8 of them.'},
{id:'ck5',g:'pearla',name:'The Tide Tyrant',ty:'boss',t:'nerissa',lv:47,req:['ck1'],main:1,rew:{xp:400000,c:120000,reveal:13},txt:'Defeat Queen Nerissa and free the Coral Kingdom. Her maps lead to the Phantom Archipelago.'},
{id:'ph1',g:'morrow',name:'Restless Crew',ty:'kill',t:'gpirate',n:10,lv:50,rew:{xp:200000,c:50000},txt:'Send 10 Ghost Pirates back to their graves.'},
{id:'ph2',g:'morrow',name:'Hounds of the Mist',ty:'kill',t:'whound',n:10,lv:52,rew:{xp:230000,c:55000},txt:'Wraith Hounds hunt anything alive. Put down 10.'},
{id:'ph3',g:'morrow',name:'Lantern Graveyard',ty:'explore',t:'lanterns',isl:13,lv:50,rew:{xp:150000,c:40000},txt:'Every lantern in the west graveyard is a trapped soul. Go and see for yourself.'},
{id:'ph4',g:'morrow',name:'Fallen Knights',ty:'kill',t:'cknight',n:8,lv:54,rew:{xp:280000,c:70000,pot:5},txt:'Cursed Knights guard the west isle. Their shields block attacks from the front. Hit them from the side!'},
{id:'ph5',g:'morrow',name:'The Pale King',ty:'boss',t:'paleking',lv:57,req:['ph1'],main:1,rew:{xp:900000,c:250000,reveal:14},txt:'End the Pale King. His crown points the way to the Celestial Spire.'},
{id:'cs1',g:'astra',name:'Sentinels of Light',ty:'kill',t:'ssentinel',n:10,lv:60,rew:{xp:450000,c:100000},txt:'The Sky Sentinels judge every visitor. Prove yourself against 10 of them.'},
{id:'cs2',g:'astra',name:'Storm Angels',ty:'kill',t:'sangel',n:10,lv:62,rew:{xp:500000,c:110000},txt:'Storm Angels blink through the air and rain ice. Defeat 10.'},
{id:'cs3',g:'astra',name:'The Star Well',ty:'explore',t:'starwell',isl:14,lv:60,rew:{xp:350000,c:80000},txt:'Look into the Star Well. They say it shows your future.'},
{id:'cs4',g:'astra',name:'Beasts Among Stars',ty:'kill',t:'sbeast',n:10,lv:64,rew:{xp:600000,c:140000,pot:5},txt:'Star Beasts pounce faster than light. Hunt 10.'},
{id:'cs5',g:'astra',name:'The Star Titan',ty:'boss',t:'seraphon',lv:67,req:['cs1'],main:1,rew:{xp:2000000,c:500000},txt:'Climb to the top of the Spire and defeat Seraphon, the Star Titan. Become the Master of the Seas.'}];
for(const q of LQ){Q.push(q);QBY[q.id]=q}
STORY.push(['nerissa',12],['paleking',13],['seraphon',14]);
SHOP[12]=[];SHOP[13]=[];SHOP[14]=[];

/* ---------- new enemies & bosses ---------- */
{const _bm25=bossMove;bossMove=function(m,a){if(!m.e.nb)return _bm25(m,a);const mv=pick(m.e.moves.filter(k=>k!=='summon'||m.phase2||Math.random()<.4));
 if(duelMove(m,mv,a)){text(m.x,m.y-m.r-44,BMN[mv]||'','#ff9a6a',18);startBossPose(m,mv);m.spT=R(1.6,2.6)*(m.phase2?.7:1);return}
 const mo=m.e.moves;m.e.moves=[mv];try{_bm25(m,a)}finally{m.e.moves=mo}}}
/* raids and world bosses grow with you past Lv 40 */
{const _mk25=mk;mk=function(t,x,y,isl,elite){const m=_mk25(t,x,y,isl,elite),e=m.e;if(e&&(e.world||e.raid)&&save&&save.lv>40&&save.lv>e.lv){const L=Math.min(LVCAP,save.lv);m.hp=Math.round(m.hp*ehp(L)/ehp(e.lv));m.max=m.hp;m.dmg=Math.round(m.dmg*edmg(L)/edmg(e.lv));m.lv=L}return m}}

/* mob art */
function drawNewMob(m,x,y,f,bb,fx,fy){const t=m.t,s=m.r/18;
 if(t==='smug'){C(x,y+2,12,f('#4a3a2a'));C(x,y-12+bb,9,f('#d9a77a'));g.fillStyle=f('#c0281a');g.fillRect(x-9,y-20+bb,18,5);C(x+fx*3,y-12+bb,2,'#222');g.save();g.translate(x,y-2);g.rotate(m.face+.6);g.fillStyle='#c9d1d6';g.fillRect(10,-2,12,3);g.restore();return 1}
 if(t==='merfolk'){g.save();g.translate(x,y);g.rotate(m.face);E(-16*s,0,14*s,7*s,f('#2fa58a'));tri(-28*s,0,-40*s,-10*s,-40*s,10*s,f('#3fd0a8'));g.restore();C(x,y-2+bb,12*s,f('#4fc3a8'));C(x,y-16*s+bb,9*s,f('#a8e6d0'));g.fillStyle=f('#1a6a5a');g.beginPath();g.arc(x,y-18*s+bb,10*s,Math.PI,0);g.fill();
  g.save();g.translate(x,y-4);g.rotate(m.face);g.strokeStyle='#ffd23a';g.lineWidth=3;g.beginPath();g.moveTo(4,6);g.lineTo(38*s,6);g.stroke();for(const o of[-5,0,5]){g.beginPath();g.moveTo(38*s,6);g.lineTo(46*s,6+o);g.stroke()}g.restore();return 1}
 if(t==='cgolem'){for(let i=0;i<6;i++){const a=i/6*6.28+.3;E(x+Math.cos(a)*16*s,y+Math.sin(a)*10*s,10*s,8*s,f(i%2?'#ff7a8a':'#ff9a6a'))}C(x,y-8*s+bb,18*s,f('#f27a8a'));C(x,y-20*s+bb,11*s,f('#ffb0a0'));C(x-4*s,y-21*s+bb,2.5*s,'#2a6aff');C(x+4*s,y-21*s+bb,2.5*s,'#2a6aff');
  g.strokeStyle=f('#ff5a7a');g.lineWidth=3;for(const sd of[-1,1]){g.beginPath();g.moveTo(x+sd*8*s,y-28*s+bb);g.lineTo(x+sd*14*s,y-40*s+bb);g.lineTo(x+sd*20*s,y-36*s+bb);g.stroke()}return 1}
 if(t==='eelmage'){g.strokeStyle=f('#2a8a6a');g.lineWidth=8*s;g.beginPath();g.moveTo(x,y+6);for(let i=1;i<6;i++)g.lineTo(x-i*5*s+Math.sin(T*6+i)*6,y+6+i*3);g.stroke();E(x,y-4+bb,12*s,15*s,f('#1f5a7a'));C(x,y-18*s+bb,8*s,f('#4fe0c8'));C(x-3*s,y-19*s+bb,1.8*s,'#ffd23a');C(x+3*s,y-19*s+bb,1.8*s,'#ffd23a');
  C(x+fx*16,y-6+fy*8,5+Math.sin(T*6),'#7ad8ff');C(x+fx*16,y-6+fy*8,10,'rgba(122,216,255,.35)');return 1}
 if(t==='gpirate'){g.globalAlpha*=.85;C(x,y+2,12,f('#5a7a7a'));C(x,y-12+bb,9,f('#c8f0ea'));E(x,y-18+bb,15,4,f('#1a2a2a'));tri(x-8,y-20+bb,x,y-30+bb,x+8,y-20+bb,f('#1a2a2a'));C(x-3,y-12+bb,2,'#7dffc8');C(x+3,y-12+bb,2,'#7dffc8');
  g.save();g.translate(x,y-2);g.rotate(m.face+.6);g.fillStyle='#9ad8d0';g.fillRect(10,-2,18,4);g.restore();g.globalAlpha=1;return 1}
 if(t==='whound'){g.save();g.translate(x,y);g.rotate(m.face);g.globalAlpha=.85;E(0,0,24*s,11*s,f('#3a4a6a'));C(20*s,0,10*s,f('#4a5a7a'));tri(14*s,-8*s,18*s,-18*s,24*s,-7*s,f('#2a3a5a'));tri(14*s,8*s,18*s,18*s,24*s,7*s,f('#2a3a5a'));C(25*s,-3*s,2,'#7dffc8');C(25*s,3*s,2,'#7dffc8');
  for(let i=0;i<4;i++)C(-24*s-i*7,Math.sin(T*8+i)*4,(6-i)*s,`rgba(125,255,200,${.3-i*.06})`);g.globalAlpha=1;g.restore();return 1}
 if(t==='cknight'){C(x,y+2,15*s,f('#3a3f4a'));C(x,y-14*s+bb,10*s,f('#5a6070'));g.fillStyle='#1a1a20';g.fillRect(x-7*s,y-16*s+bb,14*s,3*s);C(x-3*s,y-15*s+bb,1.5*s,'#b88aff');C(x+3*s,y-15*s+bb,1.5*s,'#b88aff');
  g.save();g.translate(x,y);g.rotate(m.face);g.fillStyle=f('#4a3a6a');rr(12*s,-14*s,7*s,28*s,3);g.fill();g.strokeStyle='#b88aff';g.lineWidth=2;g.stroke();g.restore();
  g.save();g.translate(x,y-2);g.rotate(m.face-.7);g.fillStyle='#8a8aa0';g.fillRect(8,-2,26*s,4);g.restore();return 1}
 if(t==='ssentinel'){const h=Math.sin(T*2+m.bob)*5;shd(x,y+10,18*s,6*s);g.fillStyle=f('#e8e4f4');g.beginPath();g.moveTo(x,y-40*s+h);g.lineTo(x+18*s,y-12*s+h);g.lineTo(x,y+6*s+h);g.lineTo(x-18*s,y-12*s+h);g.closePath();g.fill();
  g.strokeStyle='#ffd23a';g.lineWidth=2;g.stroke();C(x,y-14*s+h,6*s,'#7ad8ff');C(x,y-14*s+h,11*s,'rgba(122,216,255,.3)');for(const sd of[-1,1])E(x+sd*24*s,y-16*s+h,5*s,12*s,f('#c8d4ff'),sd*.4);return 1}
 if(t==='sangel'){const w=Math.sin(T*10)*.3;for(const sd of[-1,1]){g.fillStyle=f('#e8f4ff');g.beginPath();g.moveTo(x,y-10);g.quadraticCurveTo(x+sd*30*s,y-34*s-w*20,x+sd*36*s,y-6*s);g.quadraticCurveTo(x+sd*20*s,y-8*s,x,y-4);g.fill()}
  E(x,y-2+bb,9*s,14*s,f('#9fc8ff'));C(x,y-18*s+bb,7*s,f('#ffffff'));g.strokeStyle='#ffd23a';g.lineWidth=2;g.beginPath();g.ellipse(x,y-28*s+bb,8*s,3*s,0,0,6.28);g.stroke();return 1}
 if(t==='sbeast'){g.save();g.translate(x,y);g.rotate(m.face);E(0,0,24*s,12*s,f('#2a2a6a'));for(let i=0;i<6;i++)C(-14*s+i*6*s,(i%2?-4:3)*s,1.6*s,'#fff');C(20*s,0,11*s,f('#3a3a8a'));tri(14*s,-8*s,20*s,-20*s,24*s,-6*s,f('#8a8aff'));tri(14*s,8*s,20*s,20*s,24*s,6*s,f('#8a8aff'));
  C(26*s,-3*s,2.2,'#ffd23a');C(26*s,3*s,2.2,'#ffd23a');g.strokeStyle=f('#8a8aff');g.lineWidth=5;g.beginPath();g.moveTo(-22*s,0);g.quadraticCurveTo(-36*s,Math.sin(T*8)*8,-44*s,-6*s);g.stroke();g.restore();return 1}
 if(t==='nerissa'){const r=m.r;g.save();g.translate(x,y);g.rotate(m.face);E(-r*.9,0,r*.9,r*.35,f('#1f8a7a'));tri(-r*1.7,0,-r*2.2,-r*.5,-r*2.2,r*.5,f('#3fd0b8'));g.restore();
  C(x,y-r*.2+bb,r*.55,f('#4fc3b0'));C(x,y-r*.75+bb,r*.36,f('#bfe9e0'));g.fillStyle=f('#e07aa8');for(let i=0;i<7;i++){const a=Math.PI+i/6*Math.PI;g.beginPath();g.moveTo(x+Math.cos(a)*r*.3,y-r*.85+bb+Math.sin(a)*r*.3);g.lineTo(x+Math.cos(a)*r*.6,y-r*.85+bb+Math.sin(a)*r*.62);g.lineTo(x+Math.cos(a+.25)*r*.3,y-r*.85+bb+Math.sin(a+.25)*r*.3);g.fill()}
  for(const sd of[-1,1])tri(x+sd*r*.18,y-r*1.05+bb,x+sd*r*.08,y-r*1.4+bb,x+sd*r*.02,y-r*1.05+bb,'#ffd23a');C(x-r*.12,y-r*.78+bb,r*.06,'#ff3a6a');C(x+r*.12,y-r*.78+bb,r*.06,'#ff3a6a');
  g.save();g.translate(x,y-r*.2);g.rotate(m.face);g.strokeStyle='#ffd23a';g.lineWidth=5;g.beginPath();g.moveTo(r*.3,r*.4);g.lineTo(r*1.6,r*.4);g.stroke();for(const o of[-12,0,12]){g.beginPath();g.moveTo(r*1.6,r*.4);g.lineTo(r*1.85,r*.4+o);g.stroke()}g.restore();
  if(Math.random()<.2)part(x+R(-r,r),y+R(-r,r),0,-30,.8,'rgba(191,233,255,.6)',R(3,6));return 1}
 if(t==='paleking'){const r=m.r;g.globalAlpha*=.92;for(let i=0;i<3;i++)C(x+R(-3,3),y+r*.4,r*(.7-i*.15),`rgba(125,255,200,${.08+i*.04})`);g.fillStyle=f('#2a3a3a');g.beginPath();g.moveTo(x-r*.8,y+r*.5);g.quadraticCurveTo(x,y-r*1.2,x+r*.8,y+r*.5);g.quadraticCurveTo(x,y+r*.3,x-r*.8,y+r*.5);g.fill();
  C(x,y-r*.65+bb,r*.38,f('#d8f0ea'));C(x-r*.13,y-r*.68+bb,r*.08,'#0a1a1a');C(x+r*.13,y-r*.68+bb,r*.08,'#0a1a1a');C(x-r*.13,y-r*.68+bb,r*.04,'#7dffc8');C(x+r*.13,y-r*.68+bb,r*.04,'#7dffc8');
  g.fillStyle='#c9d1d6';for(let i=0;i<5;i++){const xx=x-r*.4+i*r*.2;g.beginPath();g.moveTo(xx-r*.08,y-r*.95+bb);g.lineTo(xx,y-r*(1.25+(i%2)*.15)+bb);g.lineTo(xx+r*.08,y-r*.95+bb);g.fill()}g.fillRect(x-r*.45,y-r*1+bb,r*.9,r*.1);
  g.save();g.translate(x,y-r*.2);g.rotate(m.face+.5);g.fillStyle='#9ad8d0';g.fillRect(r*.3,-4,r*1.3,8);g.fillStyle='#4a5a5a';g.fillRect(r*.15,-10,10,20);g.restore();g.globalAlpha=1;
  if(Math.random()<.3)part(x+R(-r,r),y+R(-r*.5,r*.5),0,-40,1,'rgba(125,255,200,.5)',R(3,6));return 1}
 if(t==='seraphon'){const r=m.r,h=Math.sin(T*2)*8,fl=Math.sin(T*4);shd(x,y+r*.6,r*1.2,r*.3);for(const sd of[-1,1])for(let k=0;k<3;k++){g.fillStyle=f(['#fff6d0','#ffe9a0','#ffd23a'][k]);g.beginPath();g.moveTo(x+sd*r*.3,y-r*.6+h);g.quadraticCurveTo(x+sd*r*(1.4+k*.3),y-r*(1.6-k*.3)-fl*r*.2+h,x+sd*r*(2.1-k*.2),y-r*(.4-k*.35)+h);g.quadraticCurveTo(x+sd*r*1.1,y-r*.3+h,x+sd*r*.3,y-r*.2+h);g.fill()}
  E(x,y-r*.3+h,r*.5,r*.75,f('#e8e4f4'));g.strokeStyle='#ffd23a';g.lineWidth=3;g.stroke();C(x,y-r*1.15+h,r*.32,f('#ffffff'));C(x,y-r*1.15+h,r*.14,'#7ad8ff');
  g.strokeStyle='#ffd23a';g.lineWidth=4;g.beginPath();g.ellipse(x,y-r*1.55+h,r*.42,r*.12,0,0,6.28);g.stroke();for(let i=0;i<8;i++){const a=T+i/8*6.28;C(x+Math.cos(a)*r*1.3,y-r*.4+h+Math.sin(a)*r*.5,3,'#fff6d0')}
  if(Math.random()<.35)part(x+R(-r*2,r*2),y+R(-r,r),0,-20,1,pick(['#fff6d0','#7ad8ff','#ffd23a']),R(2,5));return 1}
 return 0}
{const _dd=drawDuelist;drawDuelist=function(m,x,y,f,bb,fx,fy){if(NEWMOB[m.t])return drawNewMob(m,x,y,f,bb,fx,fy);return _dd(m,x,y,f,bb,fx,fy)}}
const NEWMOB={smug:1,merfolk:1,cgolem:1,eelmage:1,gpirate:1,whound:1,cknight:1,ssentinel:1,sangel:1,sbeast:1,nerissa:1,paleking:1,seraphon:1};for(const k in NEWMOB)EN[k].duel=1;

/* ---------- new boss weapons ---------- */
Object.assign(ITEMS,{
coralblade:{type:'sword',name:'Coral Tyrant Blade',rar:'mythic',col:'#ff7ab0',b:30,cd:.3,len:62,boss:'nerissa',desc:"Queen Nerissa's blade, grown from living coral. Every swing carries the tide.",
 m1:{k:'melee',rg:88,w:1,d:1,kb:180,eff:{slow:.6}},
 sk:[{n:'Riptide Rush',cd:6,m:0,desc:'Surf forward on a wave, slowing everything you hit.',a:[{k:'dash',dist:290,d:3,w:50,eff:{slow:1.5}}]},
     {n:'Coral Burst',cd:10,m:10,desc:'Fire a fan of coral shards that pierce enemies.',a:[{k:'multi',times:6,gap:.05,act:{k:'proj',spd:760,r:12,d:1.7,pierce:1,life:.6,vis:'orb',spread:.5,col:'#ff9ac8'}}]}]},
palecannon:{type:'gun',name:"Pale King's Hand Cannon",rar:'mythic',col:'#7dffc8',b:32,cd:.5,boss:'paleking',desc:'A cannon small enough to hold, cursed enough to fear. Its shots pass through anything.',
 m1:{k:'proj',spd:900,r:11,d:1.1,pierce:1,life:.7,vis:'bolt',eff:{weak:1},col:'#9ad8d0'},
 sk:[{n:'Phantom Barrage',cd:6,m:0,desc:'Fire five ghostly shots that pierce everything.',a:[{k:'multi',times:5,gap:.07,act:{k:'proj',spd:900,r:10,d:1.7,pierce:1,life:.7,vis:'bolt',spread:.25,eff:{weak:2},col:'#9ad8d0'}}]},
     {n:"King's Cannonball",cd:10,m:10,desc:'A huge cursed cannonball that explodes and stuns.',a:[{k:'proj',spd:560,r:24,d:5.5,life:.85,boom:160,vis:'orb',eff:{stun:1.2},col:'#7dffc8'}]}]},
starblade:{type:'sword',name:'Starforged Greatsword',rar:'mythic',col:'#ffd23a',b:36,cd:.32,len:68,boss:'seraphon',desc:"Forged from a fallen star by Seraphon itself. The strongest blade on the seas.",
 m1:{k:'melee',rg:96,w:1.1,d:1,kb:200,eff:{stun:.12}},
 sk:[{n:'Falling Stars',cd:6,m:0,desc:'Throw three spinning stars that fly out and come back.',a:[{k:'boomer',n:3,rg:340,spd:700,d:1.9,col:'#fff6d0',hits:6}]},
     {n:'Heaven Dive',cd:11,m:10,desc:'Leap to the sky, then crash down on your aim.',a:[{k:'dive',style:'sky',max:420,r:190,d:5,kb:800,eff:{stun:.6}}]}]}});
Object.assign(WART,{coralblade:{sh:'wavy',c1:'#ffd0e0',c2:'#ff5aa0',guard:'shell',hilt:'#1a6a5a',gc:'#ffd23a',glow:'#ff7ab0'},
 starblade:{sh:'great',c1:'#fffbe8',c2:'#ffd23a',guard:'wing',hilt:'#2a2a6a',gc:'#7ad8ff',glow:'#ffd23a',runes:1}});
Object.assign(GART,{palecannon:{sh:'blunder',body:'#2a3a3a',metal:'#9ad8d0',acc:'#7dffc8',fl:'#7dffc8',glow:'#7dffc8',ghost:1}});
Object.assign(XDROP,{nerissa:'coralblade',paleking:'palecannon',seraphon:'starblade'});

/* ---------- lost map pieces & coral pearls ---------- */
const MP_ISL=[0,1,2,3,4,12,13,14];
const MAPP=(()=>{const out=[];let n=0;for(const id of MP_ISL){const I=IS[id],r=srand(id*131+7);let got=0,tries=0;
 while(got<3&&tries++<200){const si=Math.floor(r()*I.S.length),pt=ptOn(I,si,r()*6.28,.45+r()*.4);if(!walk(pt.x,pt.y))continue;
  if(npcs.some(q=>D(q.x,q.y,pt.x,pt.y)<160)||(I.D&&D(I.D[0],I.D[1],pt.x,pt.y)<300)||out.some(o=>D(o.x,o.y,pt.x,pt.y)<500))continue;out.push({k:'mp'+(n++),x:pt.x,y:pt.y,isl:id});got++}}return out})();
const PEARLS=(()=>{const I=IS[10];return[0,1,2,3,4].map(i=>{const a=i/5*6.28+.3;return{x:I.c[0]+Math.cos(a)*I.sh[0][2]*.68,y:I.c[1]+Math.sin(a)*I.sh[0][3]*.68}})})();
function mpCount(){return MAPP.filter(p=>(save.mp||{})[p.k]).length}
function upExplore(dt){if(P.dead||P.sail)return;
 for(const p of MAPP){if((save.mp||{})[p.k]||D(P.x,P.y,p.x,p.y)>44)continue;save.mp=save.mp||{};save.mp[p.k]=1;const n=mpCount();gain(need(save.lv)*.08);const c=ecoin(save.lv)*60;save.coins+=c;SFX.quest();burst(p.x,p.y,'#f2d890',16);
  if(n>=MAPP.length){save.coins+=250000;const pool=FRUITS.filter(f=>ITEMS[f].rar==='mythic');const id=pick(pool);save.title='Master Explorer';banner('MASTER EXPLORER!','All 24 Lost Map Pieces found · +250,000 coins and a mythic fruit');after(1.5,()=>foundFruit({k:'fruit',id,x:P.x,y:P.y,cool:0}))}
  else banner(`Lost Map Piece ${n} / ${MAPP.length}`,`+${c.toLocaleString()} coins · find all ${MAPP.length} for a big reward`);store()}
 PEARLS.forEach((p,i)=>{if((save.pearl||{})[i]||D(P.x,P.y,p.x,p.y)>40)return;save.pearl=save.pearl||{};save.pearl[i]=1;const c=ecoin(save.lv)*45;save.coins+=c;gain(need(save.lv)*.05);SFX.coin();burst(p.x,p.y,'#fff6f0',14);
  const n=Object.keys(save.pearl).length;banner(n>=5?'All 5 Giant Pearls found!':`Giant Pearl ${n} / 5`,`+${c.toLocaleString()} coins`);store()});
 if(save.won&&!save.disc[12]){save.disc[12]=1;after(2,()=>banner('A new land rises!','The Coral Kingdom (Lv 40–50) has appeared far to the southeast'))}}
{const _up25=update;update=function(dt){_up25(dt);if(!cine&&gameOn)upExplore(dt)}}

/* ---------- story goal continues after the dragon ---------- */
{const _ng25=nextGoal;nextGoal=function(){const G=_ng25();if(G||!save.won)return G;
 for(const[t,i]of[['nerissa',12],['paleking',13],['seraphon',14]]){if(save.boss[t])continue;const I=IS[i],here=landAt(P.x,P.y)===I,blv=EN[t].lv;let x,y,what;
  if(here){const m=mobs.find(m=>m.t===t);x=m?m.hx:I.c[0];y=m?m.hy:I.c[1];what=`Boss: ${EN[t].n}`+(save.lv<blv-3?` · train to Lv ${blv-3} first`:'')}else{x=I.D[0];y=I.D[1]+160;what=save.lv<I.min?`Reach Lv ${I.min} first · you're Lv ${save.lv}`:'Sail here next'}
  return{I,x,y,what,low:save.lv<I.min||(here&&save.lv<blv-3),here,blv}}return null}}
{const _cq25=completeQ;completeQ=function(q){_cq25(q);if(q.id==='cs5')after(4,()=>{flash=1;shake=20;SFX.roar();banner('MASTER OF THE SEAS','Seraphon has fallen. Every island bows to you, captain.')})}}

/* ---------- drawing: decos, landmarks, map pieces, pearls, turtle ---------- */
{const _dd25=drawDeco;drawDeco=function(o){const t=o.I.deco;if(t!=='coral'&&t!=='phantom'&&t!=='celestial')return _dd25(o);const x=o.x,y=o.y,s=o.s;if(!vis(x,y))return;
 if(t==='coral'){if(o.k<.5){shd(x,y+4,18*s,6*s);const c=o.k<.25?'#ff6a8a':'#ff9a5a';g.strokeStyle=c;g.lineCap='round';g.lineWidth=6*s;g.beginPath();g.moveTo(x,y);g.lineTo(x,y-26*s);g.moveTo(x,y-14*s);g.lineTo(x-12*s,y-30*s);g.moveTo(x,y-18*s);g.lineTo(x+12*s,y-34*s);g.moveTo(x-12*s,y-30*s);g.lineTo(x-16*s,y-40*s);g.stroke();g.lineCap='butt';C(x+12*s,y-34*s,4*s,c)}
  else if(o.k<.75){E(x,y,13*s,8*s,'#7a4ac8');for(let i=0;i<7;i++){const a=-2.8+i*.45;g.strokeStyle='#c89aff';g.lineWidth=3*s;g.beginPath();g.moveTo(x,y-4*s);g.lineTo(x+Math.cos(a)*16*s,y-4*s+Math.sin(a)*12*s+Math.sin(T*3+i)*2);g.stroke()}}
  else{E(x,y,10*s,7*s,'#fff0e0');g.strokeStyle='#e8c0a0';g.lineWidth=1.5;for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(x,y+6*s);g.lineTo(x+i*4*s,y-6*s);g.stroke()}}}
 else if(t==='phantom'){if(o.k<.45){shd(x,y+4,16*s,5*s);g.strokeStyle='#2a2a30';g.lineWidth=5*s;g.beginPath();g.moveTo(x,y);g.lineTo(x+2*s,y-38*s);g.moveTo(x+1*s,y-22*s);g.lineTo(x+14*s,y-34*s);g.moveTo(x+2*s,y-30*s);g.lineTo(x-12*s,y-42*s);g.stroke()}
  else if(o.k<.72){shd(x,y+3,12*s,4*s);g.fillStyle='#6a707a';rr(x-9*s,y-24*s,18*s,26*s,8*s);g.fill();g.fillStyle='#4a505a';g.fillRect(x-2*s,y-18*s,4*s,12*s);g.fillRect(x-6*s,y-14*s,12*s,3*s)}
  else{g.fillStyle='#2a2a30';g.fillRect(x-1.5,y-30*s,3,30*s);const p=.6+.4*Math.sin(T*3+o.k*30);C(x,y-34*s,7*s,`rgba(125,255,200,${.25*p})`);C(x,y-34*s,3.5*s,`rgba(200,255,230,${.8*p})`)}}
 else{if(o.k<.4){shd(x,y+4,14*s,5*s);tri(x-8*s,y,x,y-44*s,x+8*s,y,'#a8c8ff');tri(x,y-44*s,x+8*s,y,x+3*s,y,'#d8e8ff');C(x,y-30*s,3*s,`rgba(255,255,255,${.5+.4*Math.sin(T*4+o.k*20)})`)}
  else if(o.k<.7){const h=Math.sin(T*2+o.k*20)*5;C(x,y-22*s+h,7*s,'rgba(255,246,208,.35)');C(x,y-22*s+h,3.5*s,'#fff6d0');E(x,y+2,8*s,3*s,'rgba(0,0,0,.12)')}
  else{for(let i=0;i<3;i++)C(x-10*s+i*10*s,y-4*s-(i%2)*4*s,9*s,'rgba(255,255,255,.75)')}}}}
function stoneMon(x,y,w,h,c1,c2){shd(x,y+6,w*.7,8);g.fillStyle=c1;g.fillRect(x-w/2,y-h,w,h);g.fillStyle=c2;g.fillRect(x-w/2-4,y-h-8,w+8,10)}
const LMDRAW={
 rocklight:(x,y)=>{LMDRAW._orig({id:'lighthouse',n:'Old Lighthouse',x,y})},
 coconutking:(x,y)=>{shd(x+14,y+6,40,10);g.strokeStyle='#8a6038';g.lineWidth=14;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+10,y-60,x-6,y-120);g.stroke();for(let i=0;i<8;i++){const a=i/8*6.28;E(x-6+Math.cos(a)*32,y-120+Math.sin(a)*18,36,10,i%2?'#3f9b3a':'#4fb046',a)}for(let i=0;i<4;i++)C(x-14+i*9,y-110,7,'#6b4a26');tri(x-18,y-142,x-6,y-160,x+6,y-142,'#ffd23a')},
 tidepools:(x,y)=>{for(const[a,b,r]of[[0,0,40],[46,12,26],[-40,16,22]]){E(x+a,y+b,r,r*.6,'#9a9a90');E(x+a,y+b,r*.8,r*.45,'#3a9ac8')}C(x+4,y-2,5,'#ff7a5a');C(x+44,y+12,4,'#ffd23a')},
 bogwitch:(x,y)=>{shd(x,y+6,46,10);g.fillStyle='#4a3a2a';g.fillRect(x-34,y-40,68,42);tri(x-44,y-38,x,y-86,x+44,y-38,'#2a4a2a');g.fillStyle='#1a1a1a';g.fillRect(x-8,y-24,16,26);C(x+20,y-24,6,`rgba(150,255,120,${.5+.3*Math.sin(T*3)})`);E(x-50,y+2,16,8,'#2a2a2a');C(x-50,y-4,10,'rgba(120,255,120,.35)')},
 giantroot:(x,y)=>{g.strokeStyle='#5a3a1e';g.lineWidth=22;g.beginPath();g.moveTo(x-80,y+10);g.quadraticCurveTo(x-20,y-80,x+20,y-10);g.quadraticCurveTo(x+60,y-70,x+90,y+10);g.stroke();g.strokeStyle='#3f7a22';g.lineWidth=4;g.beginPath();g.moveTo(x-40,y-46);g.lineTo(x-30,y-60);g.stroke()},
 icecave:(x,y)=>{shd(x,y+8,60,12);tri(x-70,y+6,x-20,y-70,x+30,y+6,'#cfe8f4');tri(x-10,y+6,x+30,y-56,x+70,y+6,'#e8f4fa');E(x,y,26,22,'#14303f');for(let i=0;i<4;i++)tri(x-20+i*13,y-18,x-14+i*13,y-4,x-8+i*13,y-18,'#bfe9ff')},
 frozenwhale:(x,y)=>{E(x,y,100,40,'rgba(191,233,255,.5)');E(x,y,80,26,'#4a6a8a');tri(x+70,y,x+100,y-20,x+100,y+20,'#4a6a8a');C(x-50,y-6,4,'#fff');g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=2;g.beginPath();g.ellipse(x,y,100,40,0,0,6.28);g.stroke()},
 oasis:(x,y)=>{E(x,y,70,40,'#3a9ac8');E(x-10,y-6,40,18,'#6ac0e8');for(const sx of[-80,80]){g.strokeStyle='#8a6038';g.lineWidth=6;g.beginPath();g.moveTo(x+sx,y);g.lineTo(x+sx*.9,y-60);g.stroke();for(let i=0;i<6;i++){const a=i/6*6.28;E(x+sx*.9+Math.cos(a)*16,y-60+Math.sin(a)*9,18,6,'#4fb046',a)}}},
 pyramid:(x,y)=>{shd(x,y+6,80,14);tri(x-90,y+4,x,y-110,x+90,y+4,'#d8b870');tri(x,y-110,x+90,y+4,x+20,y+4,'#b89850');g.fillStyle='#2a1a10';g.fillRect(x-10,y-20,20,24)},
 ashgiant:(x,y)=>{shd(x,y+6,50,12);g.fillStyle='#3a302e';g.fillRect(x-24,y-70,48,72);C(x,y-86,22,'#4a3a36');C(x-8,y-88,4,'#ff7a2a');C(x+8,y-88,4,'#ff7a2a');g.fillRect(x-46,y-64,22,50);g.fillRect(x+24,y-64,22,50)},
 obsidianspire:(x,y)=>{shd(x,y+6,30,8);tri(x-26,y+4,x,y-150,x+26,y+4,'#1a1416');tri(x,y-150,x+26,y+4,x+6,y+4,'#2a2228');g.strokeStyle=`rgba(255,110,40,${.5+.3*Math.sin(T*3)})`;g.lineWidth=2;g.beginPath();g.moveTo(x-6,y-20);g.lineTo(x+2,y-70);g.lineTo(x-2,y-110);g.stroke()},
 coralthrone:(x,y)=>{shd(x,y+6,50,12);g.fillStyle='#ff7a9a';rr(x-40,y-30,80,32,8);g.fill();g.fillStyle='#ff5a7a';rr(x-30,y-100,60,74,14);g.fill();for(let i=0;i<5;i++)tri(x-30+i*15,y-100,x-22+i*15,y-128-(i%2)*14,x-15+i*15,y-100,'#ffd23a');C(x,y-60,8,'#7ad8ff')},
 sunkenbell:(x,y)=>{shd(x,y+8,40,10);g.fillStyle='#4a8a7a';g.beginPath();g.moveTo(x-34,y);g.quadraticCurveTo(x-30,y-70,x,y-74);g.quadraticCurveTo(x+30,y-70,x+34,y);g.closePath();g.fill();C(x,y+2,7,'#2a5a4a');for(let i=0;i<5;i++)C(x-24+i*12,y-20-(i%2)*14,4,'#9ad8c8')},
 lanterns:(x,y)=>{for(let i=0;i<7;i++){const lx=x-90+i*30,ly=y+(i%2)*14,p=.6+.4*Math.sin(T*3+i);g.fillStyle='#2a2a30';g.fillRect(lx-1.5,ly-40,3,40);C(lx,ly-44,10,`rgba(125,255,200,${.25*p})`);C(lx,ly-44,5,`rgba(200,255,230,${.9*p})`)}},
 ghostship:(x,y)=>{g.globalAlpha=.85;drawShip(x,y,-.3,1.2,'#2a3a3a','#9ad8d0',1);g.globalAlpha=1},
 starwell:(x,y)=>{shd(x,y+6,46,12);E(x,y,46,24,'#a8b0d8');E(x,y-2,36,17,'#0a0a2a');for(let i=0;i<9;i++){const a=T*.5+i*.7;C(x+Math.cos(a)*(8+i*3),y-2+Math.sin(a)*(4+i*1.4),1.6,'#fff6d0')}C(x,y-40,12+Math.sin(T*3)*2,'rgba(255,246,208,.3)')},
 skyharp:(x,y)=>{shd(x,y+6,40,10);g.strokeStyle='#ffd23a';g.lineWidth=6;g.beginPath();g.moveTo(x-30,y);g.quadraticCurveTo(x-40,y-90,x+10,y-110);g.lineTo(x+30,y);g.stroke();g.strokeStyle='rgba(255,246,208,.8)';g.lineWidth=1.5;for(let i=0;i<6;i++){g.beginPath();g.moveTo(x-24+i*9,y);g.lineTo(x-24+i*9,y-80+i*10+Math.sin(T*8+i)*2);g.stroke()}},
 turtle:(x,y)=>{const h=Math.sin(T*.8)*3;E(x+290,y+20,60,36,'#6a8a4a');C(x+330,y+12,6,'#1a1a1a');E(x,y,260,170,'#5a7a3a');for(let i=0;i<7;i++){const a=i/7*6.28;E(x+Math.cos(a)*140,y+Math.sin(a)*90,62,40,'#7a9a4a')}E(x,y,80,56,'#8aaa5a');
  for(const[a,b]of[[-200,150],[200,150],[-200,-150],[200,-150]])E(x+a,y+b,50,26,'#6a8a4a');label(x+300,y-40+h,'z z z','rgba(255,255,255,.8)',16)},
 lagoon:(x,y)=>{E(x,y,250,170,'#2a8ac8');E(x,y,200,130,'#3aa8e0');E(x-30,y-20,70,30,'rgba(255,255,255,.18)')},
 smugden:(x,y)=>{shd(x,y+6,50,12);g.fillStyle='#4a3a2a';g.fillRect(x-40,y-36,80,38);g.fillStyle='#2a1a10';g.fillRect(x-10,y-22,20,24);g.fillStyle='#1a1a1a';g.fillRect(x+30,y-80,3,46);g.fillStyle='#1a1a1a';g.fillRect(x+33,y-80,30,18);C(x+48,y-71,5,'#e8e0cc');for(let i=0;i<3;i++){g.fillStyle='#6b4a26';g.fillRect(x-60+i*14,y-12,12,14)}}};
{const _dl25=drawLandmark;LMDRAW._orig=_dl25;drawLandmark=function(L){const f=LMDRAW[L.id];if(!f)return _dl25(L);if(!vis(L.x,L.y,L.id==='turtle'||L.id==='lagoon'?400:220))return;f(L.x,L.y)}}
{const _ds25=drawSecrets;drawSecrets=function(){_ds25();
 for(const p of MAPP){if((save.mp||{})[p.k]||!vis(p.x,p.y,60))continue;const b=Math.sin(T*3+p.x)*2;shd(p.x,p.y+6,12,4);g.save();g.translate(p.x,p.y-8+b);g.rotate(-.3);g.fillStyle='#f2e2b0';g.fillRect(-11,-7,22,14);g.fillStyle='#c9a36a';C(-11,0,7,'#d8c088');C(11,0,7,'#d8c088');g.strokeStyle='#a33a2a';g.lineWidth=1.5;g.beginPath();g.moveTo(-6,-2);g.lineTo(0,3);g.lineTo(5,-3);g.stroke();g.restore();if(Math.random()<.05)part(p.x+R(-10,10),p.y-14,0,-20,.6,'#ffe9a0',2)}
 PEARLS.forEach((p,i)=>{if((save.pearl||{})[i]||!vis(p.x,p.y,40))return;E(p.x,p.y+4,14,6,'#e8c0a0');C(p.x,p.y-2,8,'#fff6f0');C(p.x-2,p.y-4,3,'#ffffff');C(p.x,p.y-2,12+Math.sin(T*3+i)*2,'rgba(255,240,250,.25)')})}}

/* ---------- exploration tracker on the sea chart ---------- */
function exploreStats(I){const lm=LMS.filter(l=>l.I===I),mp=MAPP.filter(p=>p.isl===I.id),ch=CHESTS.filter(c=>c.I===I),dg=DIGS.filter(d=>d.I===I);
 const tot=lm.length+mp.length+ch.length+dg.length,got=lm.filter(l=>save.lm[l.id]).length+mp.filter(p=>(save.mp||{})[p.k]).length+ch.filter(c=>save.chest[c.id]).length+dg.filter(d=>save.dug[d.id]).length;
 return{tot,got,pct:tot?Math.round(got/tot*100):100,lm:[lm.filter(l=>save.lm[l.id]).length,lm.length],mp:[mp.filter(p=>(save.mp||{})[p.k]).length,mp.length]}}
{const _sm25=showMap;showMap=function(){_sm25.apply(this,arguments);if(menu!=='map'&&!pn.innerHTML.includes('Sea chart'))return;
 const list=IS.filter(I=>!I.raid&&!I.world&&save.disc[I.id]);let h=`<h3>Exploration · ${mpCount()} / ${MAPP.length} Lost Map Pieces</h3>`;
 for(const I of list){const s=exploreStats(I);if(!s.tot)continue;h+=`<div class="row"><div style="flex:1"><b>${esc(I.name)}</b> <span class="mut">${esc(I.lv)}</span><small>Landmarks ${s.lm[0]}/${s.lm[1]}${s.mp[1]?` · Map pieces ${s.mp[0]}/${s.mp[1]}`:''}</small><div style="height:8px;border-radius:4px;background:#0006;overflow:hidden;margin-top:4px"><div style="height:100%;width:${s.pct}%;background:${s.pct>=100?'#7dff8a':'#f2c14e'}"></div></div></div><b class="gold" style="margin-left:10px">${s.pct}%</b></div>`}
 const a=pn.querySelector('.acts');if(a)a.insertAdjacentHTML('beforebegin',h);else pn.insertAdjacentHTML('beforeend',h)}}

/* more barrels for the bigger ocean */
for(let i=0;i<30;i++){const b={};placeBarrel(b);barrels.push(b)}
