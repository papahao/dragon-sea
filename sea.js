/* Dragon Sea — open-sea events and boat combat */
Object.assign(EN,{
pirateship:{ab:'A raiding ship. Fires cannon volleys at you. Sink it!',n:'Pirate Raider',lv:5,spd:150,r:50,rg:0,cd:2,hpx:6,sea:1},
shark:{ab:'A giant shark. Circles your boat, then lunges. Hurt it enough and it flees.',n:'Sea Beast',lv:5,spd:170,r:40,rg:0,cd:2,hpx:8,sea:1},
ghostship:{ab:'A spectral ship. Spirit volleys and ghostly cannons.',n:'Ghost Ship',lv:25,spd:140,r:54,rg:0,cd:2,hpx:10,sea:1}});
TRINK.sharktooth=['Sharktooth Charm','+10% damage while at sea','#cfd6dc'];
const SEA={cur:null,next:25};
const seaLv=()=>cl(save.lv,3,40);
function distLand(x,y){let best=1e9;for(const I of IS){const b=I.bb,dx=Math.max(b[0]-x,0,x-b[2]),dy=Math.max(b[1]-y,0,y-b[3]);best=Math.min(best,Math.hypot(dx,dy))}return best}
function seaSpot(r){for(let i=0;i<40;i++){const a=R(0,6.28),x=boat.x+Math.cos(a)*r,y=boat.y+Math.sin(a)*r;if(water(x,y))return{x,y,a}}return{x:boat.x+r,y:boat.y,a:0}}
function seaMob(t,r){EN[t].lv=t==='ghostship'?Math.max(25,seaLv()):seaLv();const s=seaSpot(r);const m=mk(t,s.x,s.y,-1,0);m.sea=1;m.temp=1;m.orb=s.a;m.spT=2;mobs.push(m);return m}
const SEA_INFO={pirate:['Pirate raid!','Sink the raider before it sinks you'],shark:['Sea Beast!','A giant shark is circling your boat'],storm:['Thunderstorm!','Survive the storm for 30 seconds'],
 whirl:['Whirlpool!','Sail out against the pull — or let it take you down'],wreck:['Shipwreck debris!','Grab the floating chests before they sink'],merchant:['Merchant ship','A wandering trader pulls up beside you'],ghost:['Ghost ship!','A spectral ship emerges from the fog']};
function startSea(k){if(SEA.cur)endSea();const lc=ecoin(seaLv());let c={k,t:0};
 if(k==='pirate')c.m=seaMob('pirateship',430);else if(k==='shark')c.m=seaMob('shark',320);else if(k==='ghost')c.m=seaMob('ghostship',460);
 else if(k==='storm'){c.left=30;c.strike=1}
 else if(k==='whirl'){const s=seaSpot(260);c.x=s.x;c.y=s.y;c.left=15}
 else if(k==='wreck'){c.left=20;c.chests=[];for(let i=0;i<6;i++){const s=seaSpot(R(180,460));const p={k:'loot',x:s.x,y:s.y,c:lc*5,cool:.3,seaChest:1};pickups.push(p);c.chests.push(p)}}
 else if(k==='merchant'){const s=seaSpot(150);c.x=s.x;c.y=s.y;c.left=60}
 SEA.cur=c;banner(SEA_INFO[k][0],SEA_INFO[k][1]);SFX.roar();if(k==='merchant'||k==='wreck')SFX.quest()}
function endSea(win){const c=SEA.cur;if(!c)return;SEA.cur=null;SEA.next=R(15,30)/((hasP('seadog')?1.25:1)*(hasT('sailor')?1.15:1));
 if(c.chests)for(const p of c.chests)p.gone=1;if(c.m&&!c.m.dead&&!win){c.m.dead=1}}
function seaReward(k,x,y){const lc=ecoin(seaLv());
 if(k==='pirate'){pickups.push({k:'loot',x,y,c:lc*25,cool:.4});banner('Raider sunk!','Collect the treasure chest')}
 if(k==='shark'){save.teeth=(save.teeth||0)+1;save.coins+=lc*10;text(P.x,P.y-60,`+1 Sea Beast Tooth (${Math.min(5,save.teeth)} / 5)`,'#cfd6dc',15);if(save.teeth>=5&&!hasT('sharktooth')){giveTrinket('sharktooth');banner('Sharktooth Charm','+10% damage while at sea')}}
 if(k==='storm'){pickups.push({k:'loot',x:boat.x+40,y:boat.y,c:lc*15,cool:.4});if(Math.random()<.25)pickups.push({k:'fruit',id:rollFruit(1),x:boat.x-40,y:boat.y,cool:.4});banner('Storm survived!','Grab the storm loot')}
 if(k==='ghost'){pickups.push({k:'loot',x,y,c:lc*40,cool:.4});if(Math.random()<.6){const pool=FRUITS.filter(f=>['legendary','mythic'].includes(ITEMS[f].rar));pickups.push({k:'fruit',id:pick(pool),x:x+50,y,cool:.4})}banner('Ghost ship sunk!','Its cursed cargo floats up')}
 store()}
function upSea(dt){const c=SEA.cur;
 if(!c){if(P.sail&&!P.dead&&distLand(boat.x,boat.y)>800){SEA.next-=dt;if(SEA.next<=0){const o=['pirate','shark','storm','whirl','wreck','merchant'];if(save.lv>=25&&Math.random()<.25)startSea('ghost');else startSea(pick(o))}}return}
 c.t+=dt;if(P.dead){endSea();return}
 if(c.m){if(c.m.dead){seaReward(c.k,c.m.x,c.m.y);endSea(1)}else if(D(c.m.x,c.m.y,boat.x,boat.y)>2200){banner('You got away','');endSea()}return}
 if(c.k==='storm'){c.left-=dt;c.strike-=dt;if(c.strike<=0){c.strike=R(.5,.9);hz({k:'c',x:P.x+R(-200,200),y:P.y+R(-160,160),r:60,warn:.8,dmg:edmg(seaLv())*.9,col:'#c99bff',eff:{stun:.3}})}
  if(P.sail){boat.vx+=Math.cos(T*.7)*160*dt;boat.vy+=Math.sin(T*.9)*160*dt}if(c.left<=0){seaReward('storm');endSea(1)}}
 else if(c.k==='whirl'){c.left-=dt;const d=D(boat.x,boat.y,c.x,c.y),a=Math.atan2(c.y-boat.y,c.x-boat.x);if(P.sail&&d<560){const f=(1-d/560)*520+120;boat.vx+=Math.cos(a)*f*dt;boat.vy+=Math.sin(a)*f*dt}
  if(d<55){const lc=ecoin(seaLv());P.hp-=maxHp()*.2;if(P.hp<=1)P.hp=1;save.coins+=lc*40;banner('Sucked under!',`You found a sunken stash: +${(lc*40).toLocaleString()} coins`);const s=seaSpot(700);boat.x=s.x;boat.y=s.y;boat.vx=boat.vy=0;P.x=boat.x;P.y=boat.y;fade=1;endSea(1)}
  else if(d>620||c.left<=0){const lc=ecoin(seaLv());save.coins+=lc*12;banner('Escaped the whirlpool!',`+${(lc*12).toLocaleString()} coins of driftwood treasure`);endSea(1)}}
 else if(c.k==='wreck'){c.left-=dt;if(c.left<=0||c.chests.every(p=>p.gone)){banner(c.chests.every(p=>p.gone)?'All chests grabbed!':'The rest sank…','');endSea(1)}}
 else if(c.k==='merchant'){c.left-=dt;if(c.left<=0){banner('The merchant sails away','');endSea()}}}
function upSeaMob(m,dt){m.flash-=dt;m.stun=(m.stun||0)-dt;m.frz=(m.frz||0)-dt;m.slow=(m.slow||0)-dt;m.bob+=dt*3;
 if(m.burn){m.burn.t-=dt;dotDmg(m,m.burn.dps*dt);if(m.burn.t<=0)m.burn=null;if(m.dead)return}if(m.poi){m.poi.t-=dt;dotDmg(m,m.poi.dps*dt);if(m.poi.t<=0)m.poi=null;if(m.dead)return}
 if(m.stun>0||m.frz>0)return;const sp=m.spd*(m.slow>0?.5:1),d=D(m.x,m.y,P.x,P.y),a=Math.atan2(P.y-m.y,P.x-m.x);
 const go=(tx,ty,s)=>{const b=Math.atan2(ty-m.y,tx-m.x),nx=m.x+Math.cos(b)*s*dt,ny=m.y+Math.sin(b)*s*dt;if(water(nx,ny)){m.x=nx;m.y=ny}m.face=b};
 if(m.t==='shark'){if(m.hp<m.max*.35&&!m.fled){m.fled=1;text(m.x,m.y-60,'The Sea Beast flees!','#cfd6dc',16);burstFx('water',m.x,m.y,70);kill(m);return}
  if(m.charge>0){m.charge-=dt;const nx=m.x+Math.cos(m.ca)*720*dt,ny=m.y+Math.sin(m.ca)*720*dt;if(water(nx,ny)){m.x=nx;m.y=ny}if(!m.chHit&&d<m.r+P.r+10){hurtP(m.dmg*1.3,{push:[m.x,m.y,700]});m.chHit=1}if(Math.random()<.7)drop(m.x,m.y,'#ffffff');return}
  if(m.pre>0){m.pre-=dt;if(m.pre<=0){m.charge=.55;m.chHit=0}return}
  m.orb+=dt*.8;go(P.x+Math.cos(m.orb)*260,P.y+Math.sin(m.orb)*260,sp);m.spT-=dt;if(m.spT<=0){m.spT=R(2.2,3.2);m.pre=.7;m.ca=a;text(m.x,m.y-50,'Lunge!','#ffb36b',14);elSfx('water','ult')}return}
 m.orb+=dt*.35;go(P.x+Math.cos(m.orb)*(m.t==='ghostship'?380:340),P.y+Math.sin(m.orb)*(m.t==='ghostship'?380:340),sp);m.spT-=dt;
 if(m.spT<=0){m.spT=m.t==='ghostship'?2.2:2.6;text(m.x,m.y-60,m.t==='ghostship'?'Spirit volley!':'Fire!','#ffb36b',15);elSfx('cannon','ult');
  for(let i=0;i<4;i++)after(i*.15,()=>hz({k:'c',x:P.x+R(-90,90),y:P.y+R(-90,90),r:60,warn:1,dmg:m.dmg,met:'ball',col:'#ff7a2a'}));
  if(m.t==='ghostship'){for(let i=0;i<10;i++)eShoot(m,a+(i-4.5)*.12,'spirit',320,.7)}else{for(const o of[-.15,0,.15])eShoot(m,a+o,'ball',380,.8)}}}

/* ---------- interactions ---------- */
function seaNear(c){const s=SEA.cur;if(s&&s.k==='merchant'&&P.sail&&D(boat.x,boat.y,s.x,s.y)<140)c.unshift({k:'seamerch',label:'Trade with the merchant ship',s:'Trade'})}
function seaAct(n){if(n.k!=='seamerch')return 0;showSeaMerchant();return 1}
const boxCost=()=>3000+save.lv*250;
function showSeaMerchant(){const half=Math.round(gachaCost()/2),pot=Math.max(0,5-save.pot)*40;
 open(`<h2>Wandering Merchant</h2><p>"Rare goods from distant seas. I don't stay long." You have <b class="gold">${save.coins.toLocaleString()} coins</b>.</p>
 <div class="row"><span class="ic ic-fruit" style="--c:#c56bff;--r:#c56bff"></span><div><b>Half-price gacha spin</b><small>One roll at the normal odds. Ignores the gacha cooldown.</small></div><button class="btn" data-c="smSpin" ${save.coins<half?'disabled':''}>${half.toLocaleString()} coins</button></div>
 <div class="row"><span class="ic" style="--c:#e0413a;--r:#f6ead0"></span><div><b>Potion refill</b><small>Fill your potion bag to ${typeof potCap==='function'?potCap():5}.</small></div><button class="btn" data-c="smPot" ${save.pot>=(typeof potCap==='function'?potCap():5)||save.coins<pot?'disabled':''}>${save.pot>=(typeof potCap==='function'?potCap():5)?'Full':pot+' coins'}</button></div>
 <div class="row"><span class="ic ic-fruit" style="--c:#ffd23a;--r:#ff4b5c"></span><div><b>Mystery fruit box</b><small>A random fruit with boosted odds for Legendary and Mythic.</small></div><button class="btn" data-c="smBox" ${save.coins<boxCost()?'disabled':''}>${boxCost().toLocaleString()} coins</button></div>
 <div class="acts"><button class="btn alt" data-c="close">Leave</button></div>`,'seamerch')}

/* ---------- drawing ---------- */
function drawShip(x,y,a,s,hull,sail,ghost){g.save();g.translate(x,y+Math.sin(T*2+x)*3);g.rotate(a+Math.PI/2);if(ghost)g.globalAlpha=.75;
 E(4,8,34*s,58*s,'rgba(0,0,0,.25)');g.fillStyle=hull;g.beginPath();g.moveTo(0,-62*s);g.quadraticCurveTo(36*s,-24*s,30*s,40*s);g.quadraticCurveTo(0,58*s,-30*s,40*s);g.quadraticCurveTo(-36*s,-24*s,0,-62*s);g.fill();
 E(0,0,22*s,42*s,ghost?'#2a5a5a':'#8a5530');for(const sd of[-1,1])for(let i=0;i<3;i++)C(sd*27*s,(-14+i*16)*s,3.5*s,'#1a1a1a');
 g.fillStyle='#3a2414';g.fillRect(-3*s,-40*s,6*s,70*s);g.fillStyle=sail;g.beginPath();g.ellipse(0,-14*s,34*s,9*s,0,0,6.28);g.fill();g.beginPath();g.ellipse(0,14*s,28*s,8*s,0,0,6.28);g.fill();
 if(!ghost){g.fillStyle='#1a1a1a';g.fillRect(-2*s,-62*s,14*s,9*s);C(5*s,-58*s,2.5*s,'#f6ead0')}g.restore();g.globalAlpha=1}
function drawSeaMob(m,x,y,f){if(m.t==='pirateship')drawShip(x,y,m.face,1,f('#5a3420'),f('#2a2a2a'));
 else if(m.t==='ghostship'){drawShip(x,y,m.face,1.1,f('#3a7a7a'),f('rgba(154,216,208,.85)'),1);if(Math.random()<.3)part(x+R(-40,40),y+R(-40,40),0,-30,.8,'#9ad8d0',4)}
 else{const b=Math.sin(T*6);g.save();g.translate(x,y);g.rotate(m.face);E(0,0,46,20,'rgba(20,50,70,.55)');E(-8,0,36,14,f('#5a6a7a'));tri(-4,-2,8,-34+b*2,14,-2,f('#4a5a6a'));tri(-40,0,-56,-14+b*5,-56,14+b*5,f('#4a5a6a'));
  if(m.pre>0){C(26,0,8,'#ffffff');for(let i=0;i<5;i++)tri(22,-6+i*3,30,-4+i*3,22,-2+i*3,'#ffffff')}g.restore();if(m.pre>0){g.save();g.translate(m.x,m.y);g.rotate(m.ca);g.fillStyle='rgba(255,60,40,.22)';g.fillRect(0,-m.r,460,m.r*2);g.restore()}
  if(Math.random()<.3)drop(x-Math.cos(m.face)*30,y-Math.sin(m.face)*30,'#ffffff')}}
function drawSeaWorld(){const c=SEA.cur;if(!c)return;
 if(c.k==='whirl'&&vis(c.x,c.y,600)){for(let i=0;i<7;i++){const r=60+i*75;g.strokeStyle=`rgba(220,245,255,${.55-i*.06})`;g.lineWidth=5;g.beginPath();g.ellipse(c.x,c.y,r,r*.7,0,-T*(2.5-i*.2)+i,-T*(2.5-i*.2)+i+4);g.stroke()}const gr=g.createRadialGradient(c.x,c.y,0,c.x,c.y,90);gr.addColorStop(0,'rgba(0,10,30,.95)');gr.addColorStop(1,'rgba(0,30,60,0)');g.fillStyle=gr;g.beginPath();g.ellipse(c.x,c.y,90,63,0,0,6.28);g.fill()}
 if(c.k==='wreck')for(const p of c.chests){if(p.gone)continue;g.fillStyle='#6b4a2a';g.save();g.translate(p.x+30,p.y+20);g.rotate(p.x%3);g.fillRect(-18,-3,36,6);g.restore()}
 if(c.k==='merchant'&&vis(c.x,c.y,200)){drawShip(c.x,c.y,-.4,.9,'#7a4a26','#f6ead0');label(c.x,c.y-70,'Wandering Merchant','#f2c14e',13)}
 // arrow to event
 const tx=c.m?c.m.x:c.x,ty=c.m?c.m.y:c.y;if(tx!==undefined&&P.sail&&D(P.x,P.y,tx,ty)>260){const a=Math.atan2(ty-P.y,tx-P.x),r=80;g.save();g.translate(P.x+Math.cos(a)*r,P.y+Math.sin(a)*r);g.rotate(a);g.fillStyle='#ff6b5b';g.strokeStyle='#2a0a0a';g.lineWidth=2;g.beginPath();g.moveTo(14,0);g.lineTo(-7,-9);g.lineTo(-3,0);g.lineTo(-7,9);g.closePath();g.fill();g.stroke();g.restore()}}
function drawSeaHud(){const c=SEA.cur;if(!c)return;let s={pirate:'PIRATE RAID · sink the raider',shark:'SEA BEAST · drive it off',ghost:'GHOST SHIP · sink it',storm:`THUNDERSTORM · survive ${Math.ceil(c.left||0)} s`,whirl:`WHIRLPOOL · sail away! ${Math.ceil(c.left||0)} s`,wreck:`SHIPWRECK · ${c.chests?c.chests.filter(p=>p.gone).length:0} / 6 chests · ${Math.ceil(c.left||0)} s`,merchant:`MERCHANT SHIP · leaves in ${Math.ceil(c.left||0)} s`}[c.k];
 g.font='800 15px Nunito,sans-serif';const w=g.measureText(s).width+30,y=W<640?H*.62:162;g.fillStyle='rgba(6,26,41,.85)';rr(W/2-w/2,y,w,32,16);g.fill();g.strokeStyle='#4fc3f7';g.lineWidth=2;g.stroke();g.fillStyle='#a8e6ff';g.textAlign='center';g.fillText(s,W/2,y+21);g.textAlign='left'}
function seaSail(dt){if(touch){const t=nearestT(520);P.face=t?Math.atan2(t.y-P.y,t.x-P.x):(P.moving?P.mvA:P.face)}else{const ap=aimPt();P.face=Math.atan2(ap.y-P.y,ap.x-P.x)}
 if(P.pullV){boat.vx+=P.pullV.vx*.6;boat.vy+=P.pullV.vy*.6;P.pullV=null}if(P.stun>0)P.stun-=dt;else if(mouse.l||K.j||tb.atk)useM1();
 for(const p of pickups){p.cool-=dt;if(p.cool<=0&&D(P.x,P.y,p.x,p.y)<(p.k==='fruit'?40:54)&&!cine){p.cool=99;if(p.k==='fruit')foundFruit(p);else collect(p)}}pickups=pickups.filter(p=>!p.gone)}
const SEA_CMD={
 smSpin:()=>{const c=Math.round(gachaCost()/2);if(save.coins<c)return;save.coins-=c;const id=rollGacha();SFX.quest();banner(RAR[ITEMS[id].rar].n+'!','You rolled the '+ITEMS[id].name);foundFruit({k:'fruit',id,x:P.x,y:P.y,cool:0})},
 smPot:()=>{const c=Math.max(0,5-save.pot)*40;if(save.coins<c)return;save.coins-=c;save.pot=(typeof potCap==='function'?potCap():5);SFX.buy();showSeaMerchant()},
 smBox:()=>{const c=boxCost();if(save.coins<c)return;save.coins-=c;const id=rollFruit(1);SFX.lvl();foundFruit({k:'fruit',id,x:P.x,y:P.y,cool:0})}};
