/* Dragon Sea v24 — voyage update: boat unstick, course compass, boats & shipyard, sea quests, fake dragon fruit, exploration cutscenes */

/* ---------- boats ---------- */
const BOATS={
dinghy:{n:'Dinghy',sp:1,c:0,lv:1,hull:'#6b3f1f',deck:'#8a5530',sail:'#f6ead0',stripe:'#e0413a',sc:1,ic:'🛶',d:'Your trusty starter boat.'},
sloop:{n:'Swift Sloop',sp:1.25,c:6000,lv:8,hull:'#2f5f8a',deck:'#c9a36a',sail:'#ffffff',stripe:'#4fc3f7',sc:1.08,ic:'⛵',d:'Light and quick · 1.25× speed'},
brig:{n:'Ironclad Brigantine',sp:1.5,c:25000,lv:16,arm:.8,hull:'#4a4f56',deck:'#7a5a3a',sail:'#d8d0c0',stripe:'#9aa7b1',sc:1.22,masts:2,guns:1,ic:'🚢',d:'1.5× speed · 20% less damage at sea'},
cutter:{n:'Storm Cutter',sp:1.8,c:80000,lv:26,hull:'#1c2a44',deck:'#3a4a66',sail:'#ffe14a',stripe:'#7ad8ff',sc:1.15,bolt:1,ic:'⚡',d:'Lightning-fast · 1.8× speed'},
galleon:{n:'Dragon Galleon',sp:2.1,c:200000,lv:35,arm:.75,hull:'#5a1410',deck:'#8a2a1a',sail:'#1a0a08',stripe:'#ffb347',sc:1.35,masts:2,guns:1,dragon:1,ic:'🐉',d:'2.1× speed · 25% less damage at sea · dragon figurehead'}};
const BOAT_ORDER=Object.keys(BOATS);
function curBoat(){return(save&&BOATS[save.boatK])||BOATS.dinghy}
function ownsBoat(k){return k==='dinghy'||((save.boats||[]).includes(k))}
function giveBoat(k){save.boats=save.boats||[];if(!save.boats.includes(k))save.boats.push(k)}
{const _in24=inMul;inMul=function(e){const B=curBoat();return _in24(e)*(P.sail&&B.arm?B.arm:1)}}

drawBoat=function(){if(!vis(boat.x,boat.y,140))return;const B=curBoat(),s=B.sc,x=boat.x,y=boat.y+Math.sin(T*2)*2,sp=Math.hypot(boat.vx,boat.vy);
 g.save();g.translate(x,y);g.rotate(boat.a+1.5708);g.scale(s,s);
 E(4,6,24,38,'rgba(0,0,0,.2)');
 if(sp>150&&typeof WAKE2==='undefined'){g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=3;for(const sd of[-1,1]){g.beginPath();g.moveTo(sd*14,-30);g.quadraticCurveTo(sd*30,10,sd*(34+sp*.02),48);g.stroke()}}
 g.fillStyle=B.hull;g.beginPath();g.moveTo(0,-44);g.quadraticCurveTo(26,-18,22,26);g.quadraticCurveTo(0,40,-22,26);g.quadraticCurveTo(-26,-18,0,-44);g.fill();
 g.strokeStyle=B.stripe;g.lineWidth=2.5;g.beginPath();g.moveTo(-19,22);g.quadraticCurveTo(-23,-16,0,-40);g.quadraticCurveTo(23,-16,19,22);g.stroke();
 E(0,0,16,28,B.deck);g.strokeStyle='rgba(0,0,0,.18)';g.lineWidth=1;for(let i=-20;i<=20;i+=8){g.beginPath();g.moveTo(-13,i);g.lineTo(13,i);g.stroke()}
 if(B.guns)for(const sd of[-1,1])for(let i=0;i<3;i++){C(sd*21,-8+i*10,2.6,'#1a1a1a');C(sd*21,-8+i*10,1.2,'#555')}
 if(B.bolt){g.fillStyle='#7ad8ff';g.beginPath();g.moveTo(-3,-34);g.lineTo(4,-26);g.lineTo(0,-24);g.lineTo(5,-14);g.lineTo(-4,-23);g.lineTo(0,-25);g.closePath();g.fill()}
 if(B.dragon){g.fillStyle='#c9932a';g.beginPath();g.moveTo(0,-66);g.lineTo(9,-46);g.lineTo(-9,-46);g.closePath();g.fill();C(0,-56,6,'#e0b040');
  g.fillStyle='#8a5a1a';for(const sd of[-1,1]){g.beginPath();g.moveTo(sd*4,-60);g.lineTo(sd*11,-68);g.lineTo(sd*6,-56);g.fill()}C(-2.4,-58,1.4,'#ff3a1a');C(2.4,-58,1.4,'#ff3a1a')}
 g.restore();
 if(P.sail&&!P.dead)drawPBody(x,y-6,0);
 const mast=(mx,h,w)=>{g.fillStyle='#4a2a14';g.fillRect(mx-2,y-h*s,4,(h-6)*s);g.fillStyle=B.sail;g.beginPath();g.moveTo(mx+2,y-(h-2)*s);g.quadraticCurveTo(mx+w*s*1.15,y-(h*.55)*s,mx+w*s,y-20*s);g.lineTo(mx+2,y-14*s);g.fill();g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=1;g.stroke();return{mx,h,w}};
 const m1=mast(x,56,32);if(B.masts===2)mast(x-16*s,44,22);
 g.fillStyle=B.stripe;g.fillRect(x+2,y-34*s,18*s,4*s);
 if(B.bolt){g.fillStyle='#1c2a44';g.beginPath();g.moveTo(x+14*s,y-48*s);g.lineTo(x+8*s,y-34*s);g.lineTo(x+14*s,y-34*s);g.lineTo(x+9*s,y-22*s);g.lineTo(x+20*s,y-38*s);g.lineTo(x+14*s,y-38*s);g.closePath();g.fill()}
 if(B.dragon){C(x+14*s,y-38*s,6*s,'#ffb347');C(x+14*s,y-38*s,3.4*s,'#1a0a08');g.fillStyle='#e0413a';g.beginPath();g.moveTo(x,y-58*s);g.lineTo(x+12*s,y-63*s);g.lineTo(x,y-66*s);g.fill()}
 if(P.sail&&sp>220&&Math.random()<.4){const bx=boat.x-Math.cos(boat.a)*34*s,by=boat.y-Math.sin(boat.a)*34*s;if(B.bolt)part(bx+R(-8,8),by+R(-8,8),R(-30,30),R(-30,30),.4,pick(['#7ad8ff','#ffe14a']),R(2,4));if(B.dragon)part(bx+R(-8,8),by+R(-8,8),R(-20,20),R(-40,0),.5,pick(['#ff7a2a','#ffb347']),R(3,6))}};

/* ---------- unstick ---------- */
let stuckT=0;
function freeWater(x,y){for(let r=40;r<=3200;r+=35)for(let i=0;i<24;i++){const a=i/24*6.283+r*.013,px=x+Math.cos(a)*r,py=y+Math.sin(a)*r;if(water(px,py)&&!landAt(px,py,1.12)&&water(px+Math.cos(a)*50,py+Math.sin(a)*50))return{x:px,y:py,a}}return null}
function boatUnstick(dt,blocked){if(!water(boat.x,boat.y)||blocked)stuckT+=dt;else stuckT=Math.max(0,stuckT-dt*2);
 if(stuckT>1.5){stuckT=0;const s=freeWater(boat.x,boat.y);if(s){boat.x=s.x;boat.y=s.y;boat.a=s.a;boat.vx=Math.cos(s.a)*140;boat.vy=Math.sin(s.a)*140;P.x=boat.x;P.y=boat.y;burst(boat.x,boat.y,'#bfe9ff',14);text(boat.x,boat.y-44,'Pushed free!','#bfe9ff',14)}}}

/* more barrels for the bigger ocean */
for(let i=0;i<24;i++){const b={};placeBarrel(b);barrels.push(b)}

/* ---------- new NPCs ---------- */
Object.assign(NPC,{
marlo:{n:'Captain Marlo',col:'#2a5a8a',line:'The sea is where the real adventure is. Go find some trouble out there!'},
nessa:{n:'Navigator Nessa',col:'#2fa58a',line:'I chart the open sea. Bring me stories from past the reefs.'},
olaf:{n:'Harpooner Olaf',col:'#7a6a5a',line:'Beasts, whirlpools, ghost ships… the deep is full of them.'},
gus:{n:'Shipwright Gus',col:'#a86a2a',yard:1,line:'Need a faster boat? I build the best on the seas.'}});
function npcSpot(I,dx,dy){const bx=I.c[0]+dx,by=I.c[1]+dy;for(let r=0;r<=260;r+=14)for(let i=0;i<(r?16:1);i++){const a=i/16*6.283,x=bx+Math.cos(a)*r,y=by+Math.sin(a)*r;
 if(walk(x,y)&&!onDock(x,y)&&npcs.every(n=>D(n.x,n.y,x,y)>85)&&D(x,y,STALL.x,STALL.y)>110)return{x,y}}return{x:bx,y:by}}
function addNpc(id,I,dx,dy){const p=npcSpot(I,dx,dy),n={id,...NPC[id],x:p.x,y:p.y,I};npcs.push(n);NPCBY[id]=n;I.npc.push([id,p.x-I.c[0],p.y-I.c[1]])}
addNpc('gus',IS[0],-495,1035);

/* ---------- sea quests ---------- */
const VQ=[
{id:'v1',g:'marlo',name:'Open Waters',ty:'sea',t:'any',n:1,lv:4,rew:{xp:600,c:400,pot:2},txt:'Sail out past the reefs into the open sea and survive any sea event. Pirates, storms, whatever finds you first!'},
{id:'v2',g:'marlo',name:'Raider Hunter',ty:'sea',t:'pirate',n:2,lv:6,req:['v1'],rew:{xp:1400,c:1200},txt:'Pirate raiders keep hitting our fishing boats. Sink 2 of them out at sea.'},
{id:'v3',g:'marlo',name:'Ride the Storm',ty:'sea',t:'storm',n:1,lv:6,req:['v1'],rew:{xp:1200,c:900,boat:'sloop'},txt:'A real captain has survived a thunderstorm. Do it and my old Swift Sloop is yours.'},
{id:'v4',g:'nessa',name:'Salvage Run',ty:'sea',t:'wreck',n:1,lv:10,rew:{xp:3000,c:2000},txt:'Shipwreck debris drifts around the open sea. Find some and grab the chests before they sink.'},
{id:'v5',g:'nessa',name:'The Wandering Trader',ty:'sea',t:'merchant',n:1,lv:10,rew:{xp:2800,c:1500,pot:3},txt:'A merchant ship roams the open sea. Track it down and trade with it.'},
{id:'v6',g:'nessa',name:'Sea Legend',ty:'sea',t:'any',n:5,lv:12,req:['v4'],rew:{xp:6000,c:5000},txt:'Survive 5 sea events of any kind. Then the whole ocean will know your name.'},
{id:'v7',g:'olaf',name:'Beast of the Deep',ty:'sea',t:'shark',n:2,lv:16,rew:{xp:7000,c:3500},txt:'Drive off 2 Sea Beasts. Their teeth make the best harpoons.'},
{id:'v8',g:'olaf',name:'Whirlpool Diver',ty:'sea',t:'whirl',n:1,lv:16,rew:{xp:6000,c:4000},txt:'Get through a whirlpool, whether you sail out or get sucked under.'},
{id:'v9',g:'olaf',name:'Ghost Hunter',ty:'sea',t:'ghost',n:1,lv:25,req:['v7'],rew:{xp:20000,c:12000,boat:'brig'},txt:'Ghost ships haunt the deep sea past Lv 25. Sink one and I\'ll give you an Ironclad Brigantine.'}];
for(const q of VQ){Q.push(q);QBY[q.id]=q}
const SEA_NOUN={any:'sea events',pirate:'raiders sunk',storm:'storms survived',wreck:'shipwrecks looted',merchant:'merchant ship found',shark:'Sea Beasts driven off',whirl:'whirlpools survived',ghost:'ghost ships sunk'};
{const _qh24=qHint;qHint=function(q){if(q.ty==='sea')return`${qProg(q)} / ${q.n} ${SEA_NOUN[q.t]} · sail into open sea`;return _qh24(q)}}
function seaCredit(k){let any=0;for(const q of VQ){if(save.q[q.id]!=='act')continue;if(q.t===k||q.t==='any'){save.qp[q.id]=(save.qp[q.id]||0)+1;any=1}}if(any){text(P.x,P.y-70,'Sea quest progress!','#7ad8ff',15);checkQuests()}}
{const _es24=endSea;endSea=function(win){const c=SEA.cur;_es24(win);if(c&&win&&!P.dead)seaCredit(c.k)}}
{const _sa24=seaAct;seaAct=function(n){if(n.k==='seamerch'){const c=SEA.cur;if(c&&!c.cred){c.cred=1;seaCredit('merchant')}}return _sa24(n)}}
{const _cq24=completeQ;completeQ=function(q){_cq24(q);if(q.rew&&q.rew.boat){giveBoat(q.rew.boat);const B=BOATS[q.rew.boat];after(3.6,()=>{banner('New boat: '+B.n,'Switch boats at Shipwright Gus on Palm Cove');SFX.lvl()});store()}}}

/* ---------- shipyard ---------- */
{const _on24=openNpc;openNpc=function(n){if(n.yard){curNpc=n;return showYard()}return _on24(n)}}
function showYard(){const cur=save.boatK||'dinghy';
 const rows=BOAT_ORDER.map(k=>{const B=BOATS[k],own=ownsBoat(k);let act;
  if(cur===k)act='<span class="tag done">Sailing</span>';else if(own)act=`<button class="btn" data-c="yardUse" data-v="${k}">Use</button>`;else if(save.lv<B.lv)act=`<span class="tag">Lv ${B.lv}+</span>`;else act=`<button class="btn" data-c="yardBuy" data-v="${k}" ${save.coins<B.c?'disabled':''}>${B.c.toLocaleString()}</button>`;
  return`<div class="row"><span class="ic" style="--c:${B.hull};--r:${B.stripe};display:inline-flex;align-items:center;justify-content:center;font-size:20px">${B.ic}</span><div><b>${esc(B.n)}</b><small>${esc(B.d)}</small>${!own&&B.c?`<small class="gold">${B.c.toLocaleString()} coins · needs Lv ${B.lv}</small>`:''}</div>${act}</div>`}).join('');
 open(`<h2>⚓ Shipwright Gus</h2><p>"Need a faster boat? I build the best on the seas." You have <b class="gold">${save.coins.toLocaleString()} coins</b>.</p><p class="mut">Faster boats make open-sea events easier to reach. Some captains give boats as quest rewards too.</p>${rows}<div class="acts"><button class="btn alt" data-c="close">Leave</button></div>`,'yard')}
const VOY_CMD={
 yardBuy:k=>{const B=BOATS[k];if(!B||ownsBoat(k)||save.lv<B.lv||save.coins<B.c)return;save.coins-=B.c;giveBoat(k);save.boatK=k;SFX.lvl();banner('New boat: '+B.n,B.d);store();showYard()},
 yardUse:k=>{if(!ownsBoat(k))return;save.boatK=k;SFX.buy&&SFX.buy();store();showYard()},
 cmpSet:v=>{const i=+v;save.cmp=i>=0?i:null;closeOv();SFX.quest();text(P.x,P.y-50,i>=0?'Compass → '+IS[i].name:'Compass → story goal','#f2c14e',15);store()},
 admBoats:()=>{for(const k of BOAT_ORDER)if(k!=='dinghy')giveBoat(k);store();text(P.x,P.y-50,'All boats given','#7dff8a',15)},
 admDF:()=>{delete save.fakeDF;closeOv();spawnDF(1)},
 admVx:()=>{save.vx={};save.vxReplay=1;store();text(P.x,P.y-50,'Exploration cutscenes reset (tap to skip)','#7dff8a',15)}};
Object.assign(CMD,VOY_CMD);
{const _sa=showAdmin;showAdmin=function(){_sa.apply(this,arguments);const a=pn.querySelector('.acts');const h=`<h3>Voyage</h3><div class="adr"><button class="btn alt" data-c="admBoats">Give all boats</button><button class="btn alt" data-c="admDF">Trigger Dragon Fruit prank</button><button class="btn alt" data-c="admVx">Replay exploration cutscenes</button></div>`;if(a)a.insertAdjacentHTML('beforebegin',h);else pn.insertAdjacentHTML('beforeend',h)}}

/* ---------- course compass ---------- */
{const _ng24=nextGoal;nextGoal=function(){const f=save.fakeDF;
 if(f&&f.st===1)return{I:{name:'the Dragon Fruit!?',min:1},x:f.x,y:f.y,what:`A Dragon Fruit spawned on ${IS[f.isl].name}!`,low:0,here:0,blv:0,df:1,t1:'🐉 DRAGON FRUIT!? · {d}'};
 const c=save.cmp;if(c!==null&&c!==undefined&&IS[c]){const I=IS[c],on=landAt(P.x,P.y)===I,x=I.D?I.D[0]:I.c[0],y=I.D?I.D[1]+160:I.c[1];
  return{I,x,y,what:on?`You're on ${I.name} · tap compass to change`:(save.lv<I.min?`Lv ${I.min}+ island · you're Lv ${save.lv}`:'Course set · tap compass to change'),low:save.lv<I.min,here:0,blv:0,t1:`Course: ${I.name} · ${I.lv} · {d}`}}
 return _ng24()}}
function cmpIslands(){const NG=_storyGoal();return IS.filter(I=>!I.raid&&(I.id===0||save.disc[I.id]||(NG&&NG.I===I)))}
function _storyGoal(){const c=save.cmp,f=save.fakeDF;save.cmp=null;const st=f&&f.st;if(f)f.st=0;const G=nextGoal();save.cmp=c;if(f)f.st=st;return G}
function showCompass(){const cur=save.cmp,NG=_storyGoal(),f=save.fakeDF&&save.fakeDF.st===1;
 const row=(id,ic,name,sub,col)=>`<div class="row"><span class="ic" style="--c:${col};--r:#f6ead0;display:inline-flex;align-items:center;justify-content:center;font-size:18px">${ic}</span><div><b>${esc(name)}</b><small>${esc(sub)}</small></div>${(id<0?cur==null:cur===id)?'<span class="tag done">Pointing</span>':`<button class="btn" data-c="cmpSet" data-v="${id}">Point here</button>`}</div>`;
 let h=`<h2>🧭 Set your course</h2><p class="mut">Choose where the compass, the sea arrow and the minimap marker point.</p>`;
 if(f)h+=`<p class="gold"><b>Your compass is locked onto the Dragon Fruit!</b> Find it first.</p>`;
 h+=row(-1,'⭐','Story goal',NG?`${NG.I.name} · ${NG.what}`:'Adventure complete','#c9932a');
 for(const I of cmpIslands()){const d=D(P.x,P.y,I.c[0],I.c[1]),ds=d>1000?(d/1000).toFixed(1)+' km':Math.round(d)+' m',lo=save.lv<I.min;
  h+=row(I.id,I.secret?'✦':'🏝️',I.name,`${I.lv} · ${ds}${lo?' · too strong for you yet':''}`,lo?'#a33a2a':I.secret?'#8a5fd0':'#2f8f6a')}
 h+=`<p class="mut">Find secret islets to add them here.</p><div class="acts"><button class="btn alt" data-c="close">Close</button></div>`;open(h,'cmp')}
function cmpHit(x,y){if(cine||isOpen()||!gameOn||P.dead)return 0;if(!nextGoal())return 0;if(W<640)return x>=10&&x<=W-114&&y>=98&&y<=144;return y>=10&&y<=60&&Math.abs(x-W/2)<=232}
cv.addEventListener('mousedown',e=>{const b=cv.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;if(vxSkip()){e.stopImmediatePropagation();return}if(e.button===0&&cmpHit(x,y)){e.stopImmediatePropagation();showCompass()}},true);
cv.addEventListener('touchstart',e=>{const b=cv.getBoundingClientRect(),t=e.changedTouches[0];if(!t)return;if(vxSkip()){e.stopImmediatePropagation();e.preventDefault();return}if(cmpHit(t.clientX-b.left,t.clientY-b.top)){e.stopImmediatePropagation();e.preventDefault();showCompass()}},{capture:true,passive:false});

/* ---------- fake dragon fruit prank ---------- */
const DF_LV=18;
function spawnDF(force){const here=landAt(P.x,P.y),pool=IS.filter(I=>!I.secret&&!I.raid&&I.min<=save.lv&&(save.disc[I.id]||I.id===0));
 let isl=pool.filter(I=>I!==here);if(!isl.length)isl=pool.length?pool:[IS[0]];const I=pick(isl);
 let pt=null;const trees=decos.filter(o=>o.I===I&&o.k<.6);for(let i=0;i<30&&!pt;i++){const t=pick(trees);if(t&&walk(t.x+14,t.y+10))pt={x:t.x+14,y:t.y+10}}
 if(!pt)pt=ptOn(I,0,R(0,6.28),R(.3,.6));
 save.fakeDF={x:pt.x,y:pt.y,isl:I.id,st:1};store();if(!startVx('dfspawn',{fx:pt.x,fy:pt.y,I}))banner('🐉 A DRAGON FRUIT SPAWNED!',`On ${I.name}. Your compass is pointing to it!`)}
function upDF(dt){if(P.dfBuff>0)P.dfBuff-=dt;const f=save.fakeDF;
 if(!f){if(save.lv>=DF_LV&&!P.dead&&!arena&&!SEA.cur&&!inCombat()&&!RAID)spawnDF();return}
 if(f.st===1&&!P.sail&&!P.dead&&D(P.x,P.y,f.x,f.y)<48)startVx('dfreveal',{fx:f.x,fy:f.y})}
function finishDF(){const f=save.fakeDF;if(!f||f.st!==1)return;f.st=2;P.hp=maxHp();P.dfBuff=60;gain(need(save.lv)*.05);save.funny=save.funny||{};save.funny.dragonfruit=1;store();banner('It was a real dragonfruit!','Crunchy and sweet. Full HP · +10% speed for 60 s')}
function realDragonfruit(x,y,r,cut){g.save();g.translate(x,y);
 if(!cut){const gr=g.createRadialGradient(-r*.3,-r*.3,r*.1,0,0,r);gr.addColorStop(0,'#ff7ac8');gr.addColorStop(1,'#c2186b');g.fillStyle=gr;g.beginPath();g.ellipse(0,0,r*.82,r,0,0,6.28);g.fill();
  for(let i=0;i<9;i++){const a=i/9*6.28+.3,sx=Math.cos(a)*r*.72,sy=Math.sin(a)*r*.9;g.fillStyle='#7ad84a';g.beginPath();g.moveTo(sx,sy);g.quadraticCurveTo(sx+Math.cos(a)*r*.5,sy+Math.sin(a)*r*.2-r*.12,sx+Math.cos(a)*r*.38,sy-r*.34);g.lineTo(sx-Math.cos(a+1.57)*r*.12,sy-Math.sin(a+1.57)*r*.12);g.fill()}
  g.fillStyle='#5ab83a';g.beginPath();g.moveTo(-r*.2,-r*.95);g.lineTo(0,-r*1.3);g.lineTo(r*.2,-r*.95);g.fill()}
 else{g.fillStyle='#c2186b';g.beginPath();g.ellipse(0,0,r*.82,r,0,0,6.28);g.fill();g.fillStyle='#fbf6f0';g.beginPath();g.ellipse(0,0,r*.7,r*.88,0,0,6.28);g.fill();
  const rr2=srand(7);for(let i=0;i<60;i++){const a=rr2()*6.28,d=Math.sqrt(rr2())*.8;C(Math.cos(a)*r*.66*d,Math.sin(a)*r*.84*d,Math.max(1,r*.035),'#1a1a1a')}}
 g.restore()}
{const _ds24=drawSecrets;drawSecrets=function(){_ds24();const f=save.fakeDF;
 for(const n of[NPCBY.gus])if(n&&vis(n.x,n.y,160)){const bx=n.x+52,by=n.y+8;g.fillStyle='#5a3a1e';g.fillRect(bx-20,by+8,40,5);g.fillStyle='#2f5f8a';g.beginPath();g.moveTo(bx-22,by);g.quadraticCurveTo(0+bx,by+16,bx+22,by);g.lineTo(bx+16,by+8);g.lineTo(bx-16,by+8);g.fill();g.fillStyle='#4a2a14';g.fillRect(bx-1,by-26,2,26);g.fillStyle='#fff';g.beginPath();g.moveTo(bx+1,by-25);g.lineTo(bx+16,by-6);g.lineTo(bx+1,by-4);g.fill();label(n.x,n.y-64,'⚓ Shipyard','#ffd23a',11)}
 if(f&&f.st===1&&vis(f.x,f.y,700)){const x=f.x,y=f.y,b=Math.sin(T*3)*4;const gr=g.createLinearGradient(0,y-700,0,y);gr.addColorStop(0,'rgba(255,120,60,0)');gr.addColorStop(1,'rgba(255,170,80,.55)');g.fillStyle=gr;g.fillRect(x-16-Math.sin(T*5)*3,y-700,32+Math.sin(T*5)*6,700);
  C(x,y-16+b,30+Math.sin(T*6)*4,'rgba(255,160,60,.25)');fruitModel(x,y-16+b,13,'dragon',T);for(let i=0;i<5;i++){const a=T*2+i*1.256;C(x+Math.cos(a)*26,y-16+b+Math.sin(a)*14,2.4,'#ffe9a0')}label(x,y-48+b,'Dragon Fruit','#ffb347',13)}}}
{const _h24=hud;hud=function(){_h24();if(P.dfBuff>0&&!cine){const s=`🐲 Dragonfruit snack · +10% speed · ${Math.ceil(P.dfBuff)} s`;g.font='800 12px Nunito,sans-serif';const w=g.measureText(s).width+20,x=W<640?10:W-w-12,y=W<640?(touch?160:154):168;g.fillStyle='rgba(194,24,107,.85)';rr(x,y,w,24,12);g.fill();g.fillStyle='#fff';g.textAlign='left';g.fillText(s,x+10,y+16)}}}

/* ---------- exploration cutscenes ---------- */
const VXC=document.createElement('canvas');const VXD={sea:7,isl:7.5,ev:4.6,drag:7.5,dfspawn:6.5,dfreveal:9.5};
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
function startVx(kind,o){if(cine||isOpen()||P.dead)return 0;save.vx=save.vx||{};document.body.classList.add('cin');
 cine=Object.assign({k:'vx',kind,t:0,dur:VXD[kind],m:{x:P.x,y:P.y},sx:P.x,sy:P.y,fr:{}},o||{});for(const k in K)K[k]=0;mouse.l=mouse.r=0;tb.atk=0;joy.on=0;joy.dx=joy.dy=0;if(P.sail){boat.vx*=.3;boat.vy*=.3}return 1}
function vxSkip(){if(cine&&cine.k==='vx'&&save.vxReplay&&cine.t>.8){cine.t=cine.dur;return 1}return 0}
function vxOnce(k,t){if(cine.t>=t&&!cine.fr[k]){cine.fr[k]=1;return 1}return 0}
function vxPath(tx,ty,a,b,back){const c=cine,t=c.t;let k;if(t<a)k=ease(t/a);else if(!back||t<b)k=1;else k=1-ease(Math.min(1,(t-b)/(c.dur-b)));c.m.x=c.sx+(tx-c.sx)*k;c.m.y=c.sy+(ty-c.sy)*k}
function upVx(dt){const c=cine,t=c.t;
 if(c.kind==='sea'){c.m.x=c.sx+Math.cos(boat.a)*t*80;c.m.y=c.sy+Math.sin(boat.a)*t*80;cam.zk=1-.45*ease(Math.min(1,t/3));
  if(vxOnce('a',.2))tone(130,2.5,'sine',.05,10);if(vxOnce('b',1.1)){tone(262,.9,'triangle',.04);tone(330,.9,'triangle',.035,0,.15);tone(392,1.2,'triangle',.035,0,.3)}if(vxOnce('c',3.4)){tone(349,.9,'triangle',.035);tone(440,.9,'triangle',.03,0,.15);tone(523,1.4,'triangle',.03,0,.3)}}
 else if(c.kind==='isl'){const I=c.I;vxPath(I.c[0],I.c[1],2.4,5.4,1);cam.zk=1-.42*Math.min(1,t/1.5,(c.dur-t)/1.2);
  if(vxOnce('a',.3))tone(196,1.5,'sine',.04,20);if(vxOnce('b',2.3)){const n=I.secret?[659,784,988,1319]:[392,494,587,784];n.forEach((f,i)=>tone(f,.5,'triangle',.035,0,i*.14))}}
 else if(c.kind==='ev'){const S=SEA.cur,tx=S?(S.m?S.m.x:S.x!==undefined?S.x:P.x):P.x,ty=S?(S.m?S.m.y:S.y!==undefined?S.y:P.y):P.y;vxPath(tx,ty,1.2,3.4,1);cam.zk=.85;
  if(vxOnce('a',.1)){SFX.roar();tone(98,.8,'sawtooth',.05,-20)}if(vxOnce('b',1.2)){shake=10;SFX.boom()}}
 else if(c.kind==='drag'){c.m.x=c.sx;c.m.y=c.sy;cam.zk=.8;if(t>1.6&&t<5.2)shake=Math.max(shake,6);
  if(vxOnce('a',.2))tone(55,3,'sawtooth',.045,-10);if(vxOnce('b',2.3)){SFX.roar();if(typeof SND4!=='undefined')SND4.roar()}if(vxOnce('c',4)){SFX.roar();SFX.boom()}}
 else if(c.kind==='dfspawn'){vxPath(c.fx,c.fy,2,4.6,1);cam.zk=.75;
  if(vxOnce('a',.1)){SFX.roar();flash=.4}for(let i=0;i<5;i++)if(vxOnce('s'+i,1.9+i*.18))tone(880+i*120,.12,'sine',.04);if(vxOnce('b',2.2)){shake=8;SFX.boom()}}
 else if(c.kind==='dfreveal'){c.m.x=c.fx;c.m.y=c.fy;cam.zk=1+.35*ease(Math.min(1,t/2.5));
  if(vxOnce('a',.1))tone(220,2.8,'sine',.04,440);if(vxOnce('b',3.1)){flash=.9;tone(660,.12,'square',.05,-200);tone(330,.7,'sawtooth',.035,-200,.15)}
  for(let i=0;i<3;i++)if(vxOnce('m'+i,5+i*.45)){tone(140,.07,'square',.05,-60);noise(.08,.05,'lowpass',1200,400)}if(vxOnce('y',6.6)){tone(523,.2,'triangle',.04);tone(784,.35,'triangle',.04,0,.12)}}
 if(t>=c.dur)endVx()}
function endVx(){const c=cine;cine=null;cam.zk=1;document.body.classList.remove('cin');fade=.4;if(!c)return;
 if(c.kind==='dfreveal')finishDF();else if(c.kind==='dfspawn')banner('🐉 A DRAGON FRUIT SPAWNED!',`On ${c.I.name}. Your compass is pointing to it!`);else if(c.kind==='isl'&&!c.I.secret)banner(c.I.name,c.I.lv);
 else if(c.kind==='sea'&&!save.cmpTip){save.cmpTip=1;setTimeout(()=>banner('Tip: tap the compass','Choose which island it points to'),400)}store()}
{const _up24=update;update=function(dt){if(cine&&cine.k==='vx'){cine.t+=dt;upFx(dt);upVx(dt);return}_up24(dt);if(!cine&&gameOn)vxCheck(dt)}}
function vxCheck(dt){upDF(dt);if(cine||isOpen()||P.dead||arena||RAID)return;const v=save.vx=save.vx||{};
 if(P.sail&&!v.sea&&distLand(boat.x,boat.y)>900){v.sea=1;startVx('sea');return}
 for(const I of IS){if(I.raid||I.id===0||v['i'+I.id])continue;const b=I.bb;if(P.x>b[0]-300&&P.x<b[2]+300&&P.y>b[1]-300&&P.y<b[3]+300){v['i'+I.id]=1;startVx('isl',{I});return}}
 if(!v.drag&&!save.won&&D(P.x,P.y,IS[4].c[0],IS[4].c[1])<3400){v.drag=1;startVx('drag');return}}
{const _ss24=startSea;startSea=function(k){_ss24(k);save.vx=save.vx||{};if(!save.vx.ev&&P.sail&&SEA.cur){save.vx.ev=1;startVx('ev',{ek:k})}}}
function vxCap(txt,sub,t0,t1,col){const t=cine.t;if(t<t0||t>t1)return;const a=Math.max(0,Math.min(1,(t-t0)*2.5,(t1-t)*2.5)),y=H*.78-H*.04;g.globalAlpha=a;g.fillStyle='rgba(6,26,41,.6)';g.fillRect(0,y-Math.min(46,W*.06),W,Math.min(84,W*.11));
 label(W/2+(1-a)*-40,y,txt,col||'#f2c14e',Math.min(46,W*.06),"'Pirata One',serif",400);if(sub)wrapLabel(W/2,y+Math.min(26,W*.04),sub,'#f6ead0',Math.min(16,W*.03),W-30);g.globalAlpha=1}
{const _dc24=drawCine;drawCine=function(){const c=cine;if(!c||c.k!=='vx')return _dc24();const t=c.t,k=Math.min(1,t*2.5,(c.dur-t)*2.5),bh=H*.11*k,S=Math.min(W,H)/600;
 if(c.kind==='drag'){const p=(t-1.4)/3.8;if(p>0&&p<1){const x=-W*.4+p*W*1.8,y=H*.42+Math.sin(p*3)*H*.06,s=S*2.6;VXC.width=W;VXC.height=H;const X=VXC.getContext('2d');X.save();X.translate(x,y);X.scale(s,s);X.fillStyle='#000';
   X.beginPath();X.ellipse(0,0,120,34,0,0,6.28);X.fill();const fl=Math.sin(T*5)*.18;for(const sd of[-1,1]){const k=sd*(1+fl);X.beginPath();X.moveTo(-30,sd*12);X.lineTo(10,k*60);X.lineTo(60,k*190);X.quadraticCurveTo(30,k*150,20,k*130);X.quadraticCurveTo(-5,k*165,-25,k*160);X.quadraticCurveTo(-30,k*120,-45,k*112);X.quadraticCurveTo(-70,k*130,-85,k*118);X.quadraticCurveTo(-70,k*60,-60,sd*14);X.closePath();X.fill()}
   X.beginPath();X.moveTo(100,-12);X.quadraticCurveTo(150,-16,170,-14);X.lineTo(205,-4);X.lineTo(208,4);X.lineTo(170,14);X.quadraticCurveTo(150,16,100,12);X.fill();for(const sd of[-1,1]){X.beginPath();X.moveTo(172,sd*10);X.lineTo(160,sd*34);X.lineTo(184,sd*12);X.fill()}X.beginPath();X.moveTo(-110,-10);X.quadraticCurveTo(-210,-30,-260,6);X.quadraticCurveTo(-200,0,-110,10);X.fill();X.restore();g.globalAlpha=.55;g.drawImage(VXC,0,0,W,H);g.globalAlpha=1}
  g.fillStyle=`rgba(120,10,0,${.25*k})`;g.fillRect(0,0,W,H);}
 if(c.kind==='isl'&&c.I.secret){const fa=Math.max(0,1-Math.max(0,t-.8)/2.6);if(fa>0){g.fillStyle=`rgba(220,230,240,${fa*.92})`;g.fillRect(0,0,W,H);for(let i=0;i<8;i++){g.fillStyle=`rgba(255,255,255,${fa*.3})`;g.beginPath();g.ellipse((i*W/7+t*60*(i%2?1:-1))%(W+200)-100,H*(.2+i*.09),W*.3,H*.08,0,0,6.28);g.fill()}}}
 if(c.kind==='sea'){for(let i=0;i<5;i++){const gx=(W*.1+i*W*.18+t*40*(1+i*.2))%(W+60)-30,gy=H*.22+Math.sin(t*2+i)*14+i*12;g.strokeStyle='rgba(20,30,40,.7)';g.lineWidth=2;g.beginPath();g.moveTo(gx-9,gy);g.quadraticCurveTo(gx-4,gy-6+Math.sin(t*10+i)*3,gx,gy);g.quadraticCurveTo(gx+4,gy-6+Math.sin(t*10+i)*3,gx+9,gy);g.stroke()}}
 if(c.kind==='dfreveal'){const da=Math.min(.82,t*.6,(c.dur-t)*1.5);g.fillStyle=`rgba(10,6,20,${Math.max(0,da)})`;g.fillRect(0,0,W,H);const cx=W/2,cy=H*.42,r=Math.min(80,W*.12);
  if(t<3.1){const p=t/3.1,gl=r*(1.6+Math.sin(t*12)*.12)*p;const gr=g.createRadialGradient(cx,cy,0,cx,cy,gl*1.4);gr.addColorStop(0,'rgba(255,190,90,.7)');gr.addColorStop(1,'rgba(255,90,30,0)');g.fillStyle=gr;g.fillRect(0,0,W,H);
   g.save();g.translate(cx,cy);g.rotate(Math.sin(t*14)*.05*p);fruitModel(0,0,r*.55*(.4+p*.6),'dragon',T);g.restore()}
  else{const p=Math.min(1,(t-3.1)*2);for(let i=0;i<10;i++){const a=i/10*6.28+t*.6;C(cx+Math.cos(a)*r*1.6,cy+Math.sin(a)*r*1.1,3,`rgba(255,200,230,${.7*p})`)}
   realDragonfruit(cx-r*.75,cy,r*.75*p,0);realDragonfruit(cx+r*.75,cy+4,r*.75*p,1);if(t>5)for(let i=0;i<3;i++)if(t>5+i*.45&&t<5.4+i*.45)label(cx+r*.75+R(-6,6),cy-r*1.1,'nom','#fff',18)}}
 g.fillStyle='#000';g.fillRect(0,0,W,bh);g.fillRect(0,H-bh,W,bh);
 if(c.kind==='sea')vxCap('THE ENDLESS SEA','Storms, pirates and treasure wait past the horizon',1.2,6.5,'#e8fbff');
 if(c.kind==='isl'){if(c.I.secret)vxCap('SECRET ISLET',c.I.name+' · '+c.I.lv,2.6,7,'#c99bff');else vxCap(c.I.name.toUpperCase(),c.I.lv+(save.lv<c.I.min?` · you're only Lv ${save.lv}!`:''),2.2,7)}
 if(c.kind==='ev'){const S=SEA_INFO[c.ek]||['Sea event',''];vxCap(S[0].toUpperCase(),S[1],1,4.3,'#ff8a7a')}
 if(c.kind==='drag')vxCap('Something huge passes overhead…','Ignivar the dragon waits on Ember Peak',4.4,7.3,'#ff8a5a');
 if(c.kind==='dfspawn')vxCap('🐉 A DRAGON FRUIT HAS SPAWNED!',`Somewhere on ${c.I.name}. Your compass is pointing to it!`,1.6,6.2,'#ffb347');
 if(c.kind==='dfreveal'){vxCap('Is this… THE DRAGON FRUIT?!','The rarest fruit in the whole sea…',.4,3,'#ffb347');vxCap('…it\'s a real dragonfruit.','Crunchy, sweet and very pink. Full HP · +10% speed for 60 s',3.6,9.2,'#ff7ac8')}
 if(save.vxReplay&&t>.8)label(W-60,H-bh-12,'tap to skip','rgba(255,255,255,.6)',11)}}
