let HBR=null;
/* Dragon Sea — menus, input, main loop */
const ov=document.getElementById('ov'),pn=document.getElementById('pn');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const isOpen=()=>ov.classList.contains('on');
let menu=null;
function open(h,name){pn.innerHTML=h;ov.classList.add('on');menu=name||'x';for(const k in K)K[k]=0;mouse.l=mouse.r=0;tb.atk=0;joy.on=0;pn.scrollTop=0}
function closeOv(){if(P.dead||menu==='title'||menu==='death')return;ov.classList.remove('on');menu=null;store()}
const ic=(id,sz=34)=>{const it=ITEMS[id];if((it.type==='sword'||it.type==='gun')&&typeof weaponImg==='function'&&(WART[id]||GART[id]))return`<span class="ic ic-${it.type}" style="--c:${it.col};--r:${RAR[it.rar].c};width:${sz}px;height:${sz}px;background:url(${weaponImg(id)}) center/110% no-repeat,radial-gradient(circle,${it.col}44,#061a29 70%)"></span>`;if(it.type==='fruit')return`<span class="ic ic-fruit" style="--c:${it.col};--r:${RAR[it.rar].c};width:${sz}px;height:${sz}px;background:url(${fruitImg(id)}) center/115% no-repeat,radial-gradient(circle,${it.col}55,#061a29 70%)"></span>`;return`<span class="ic ic-${it.type}" style="--c:${it.col};--r:${RAR[it.rar].c};width:${sz}px;height:${sz}px"></span>`};
const rar=id=>{const r=RAR[ITEMS[id].rar];return`<span class="rar" style="color:${r.c}">${r.n}</span>`};
const actDmg=(a,b)=>a.k==='multi'?a.times*actDmg(a.act,b):a.k==='proj'?(a.n||1)*a.d*b:a.k==='zone'?a.d*b*Math.round(a.dur/a.tick):a.k==='chain'?(a.n||1)*a.d*b:(a.d||0)*b*(a.hits||1);
const actEff=a=>{const o=new Set();const go=x=>{if(x.eff)for(const k in x.eff)o.add(ELNAME[k]);if(x.act)go(x.act);if(x.hook)o.add('Pull');if(x.k==='pull')o.add('Pull');if(x.heal)o.add('Lifesteal');if(x.buf)o.add('Armor');if(x.k==='shield')o.add('Shield');if(x.regen)o.add('Heal');if(x.k==='rewind')o.add('Rewind HP');if(x.k==='timestop')o.add('Freeze time');if(x.k==='cone')o.add('Knockback');if(x.vac)o.add('Pull')};go(a);return[...o]};
const skInfo=(id,s)=>{const b=ITEMS[id].b*dmgMul(id);let d=0,ef=[];for(const a of s.a){d+=actDmg(a,b);ef=ef.concat(actEff(a))}const z=s.a.find(a=>a.k==='zone');return`${d>0?`≈ ${Math.round(d).toLocaleString()} dmg${z?` over ${z.dur}s`:''} · `:''}${s.cd}s cooldown${ef.length?' · '+[...new Set(ef)].join(', '):''}`};
const skList=id=>{const it=ITEMS[id],m=save.mast[id]||0,b=it.b*dmgMul(id);const m1=it.m1;const m1d=actDmg(m1,b);return(it.type==='fruit'?fpHtml(id):'')+'<ul class="sk"><li><b>Basic attack</b> '+(it.m1d?esc(it.m1d)+' ':'')+'≈ '+Math.round(m1d)+' dmg every '+it.cd+'s'+(m1.combo?' · every 3rd hit 1.6×':'')+(actEff(m1).length?' · '+actEff(m1).join(', '):'')+'</li>'+it.sk.map((s,i)=>`<li class="${skLocked(id,s)?'lk':''}"><b>${'ZXCV'[i]} · ${esc(s.n)}</b> ${esc(s.desc)}<span class="num">${skInfo(id,s)}</span>${skLocked(id,s)?` <em>${s.qreq&&!qDone(s.qreq)?'Learn it from the Street Brawler quest line':'Unlocks at mastery '+s.m}</em>`:''}</li>`).join('')+(it.type==='fruit'&&FLY[id]?`<li class="${flyLocked(id)?'lk':''}"><b>F · ${esc(FLY[id].n)} ✈</b> ${esc(FLY[id].desc)}<span class="num">${FLY[id].dur?FLY[id].dur+'s of flight · '+FLY[id].cd+'s recharge':'No time limit'} · ${FLY[id].spd}× speed · ground attacks miss you</span>${flyLocked(id)?` <em>Unlocks at mastery ${FLY[id].m}</em>`:''}</li>`:'')+(id==='dragon'&&save.dawk?`<li><b>✦ Awakened</b> You are using the <b>${save.dmode==='norm'?'Normal (western)':'Awakened (eastern)'}</b> Dragon. <button class="btn" style="margin-top:6px" data-c="dMode">${save.dmode==='norm'?'Use Awakened Dragon':'Use Normal Dragon'}</button></li>`:'')+'</ul>'};
const tabs=(cur)=>`<div class="tabs">${(['inv','ach','pets'].includes(cur)?[['inv','🎒 Bag'],['ach','🏆 Awards'],['pets','🐾 Pets']]:[['stats','Stats'],['perks','Perks'],['quests','Quests'],['map','Map']]).map(([k,n])=>`<button class="tab ${cur===k?'on':''}" data-c="${k}">${n}</button>`).join('')}<button class="tab x" data-c="close" aria-label="Close">Close</button></div>`;

/* ---------- combat lock ---------- */
function combatDeny(what){text(P.x,P.y-58,`Can't open ${what} in combat`,'#ff8a7a',14);tone(140,.12,'square',.04);if(isOpen()){const n=pn.querySelector('.cwarn');if(n)n.remove();pn.insertAdjacentHTML('afterbegin',`<p class="cwarn">You're in combat — ${what} unlocks a few seconds after the fighting stops.</p>`)}}
/* ---------- inventory ---------- */
let invTab='gear';try{const t=localStorage.getItem('dragonSea.invTab');if(['gear','fruit','items'].includes(t))invTab=t}catch(e){}
const rrank=id=>{const k=Object.keys(RAR);return -k.indexOf((ITEMS[id]||{}).rar)};
function showInv(){if(inCombat()&&menu!=='inv'&&menu!=='fruit'){combatDeny('your bag');return}const own=save.own;let body='';try{localStorage.setItem('dragonSea.invTab',invTab)}catch(e){}
 const slot=(ty,lab)=>{const id=save.eq[ty];return `<div class="eqc">${id&&ITEMS[id]?ic(id):'<span class="ic" style="--c:#3a2a1a;--r:#5a4430"></span>'}<div><small>${lab}</small><b>${id&&ITEMS[id]?esc(ITEMS[id].name):'—'}</b>${id&&ITEMS[id]?rar(id):''}</div></div>`};
 const eqBar=`<div class="eqbar">${slot('style','👊 Style')}${slot('sword','🗡️ Sword')}${slot('gun','🔫 Gun')}${slot('fruit','🍎 Fruit')}</div>`;
 if(invTab==='gear'){for(const ty of['style','sword','gun']){const list=own.filter(id=>ITEMS[id]&&ITEMS[id].type===ty).sort((a,b)=>(save.eq[ty]===b)-(save.eq[ty]===a)||rrank(a)-rrank(b)||ITEMS[a].name.localeCompare(ITEMS[b].name));body+=`<h3 data-ty="${ty}">${CAT[ty]}${typeof ZH==="function"&&ZH()?"":"s"} <small>${list.length} owned</small></h3>`;
   if(!list.length)body+=`<p class="mut">None yet — earn them from quests, shops and chests.</p>`;
   for(const id of list){const it=ITEMS[id],eq=save.eq[ty]===id;body+=`<div class="row${eq?' eqon':''}">${ic(id)}<div><b>${esc(it.name)}</b> ${rar(id)}${eq?' <span class="gold">✔ Equipped</span>':''}<small>${esc(it.desc)} · Base damage ${it.b} · Mastery ${Math.floor(save.mast[id]||0)}/100</small>${skList(id)}</div><button class="btn" data-c="equip" data-v="${id}" ${eq?'disabled':''}>${eq?'Equipped':'Equip'}</button></div>`}}}
 else if(invTab==='fruit'){const f=save.eq.fruit;body+=`<h3>Eaten fruit</h3>`;
  body+=f?`<div class="row eqon">${ic(f)}<div><b>${esc(ITEMS[f].name)}</b> ${rar(f)} <span class="gold">✔ Eaten</span><small>${esc(ITEMS[f].desc)} · Mastery ${Math.floor(save.mast[f]||0)}/100</small>${skList(f)}</div></div>`:`<p class="mut">You haven't eaten a fruit. Fruits spawn under trees, drop from enemies and bosses, and are sold by Fruit Dealers.</p>`;
  body+=`<h3>Stored fruits <small>${save.stored.length} / ${storeCap()}</small></h3>`;if(!save.stored.length)body+=`<p class="mut">Empty.</p>`;
  const groups={};save.stored.forEach((id,i)=>{if(!ITEMS[id])return;(groups[id]=groups[id]||[]).push(i)});
  for(const id of Object.keys(groups).sort((a,b)=>rrank(a)-rrank(b)||ITEMS[a].name.localeCompare(ITEMS[b].name))){const i=groups[id][0],n=groups[id].length;body+=`<div class="row">${ic(id)}<div><b>${esc(ITEMS[id].name)}</b>${n>1?` <b class="gold">×${n}</b>`:''} ${rar(id)}<small>${esc(ITEMS[id].desc)}</small></div><div class="bs"><button class="btn" data-c="eatS" data-v="${i}">Eat</button><button class="btn alt" data-c="dropS" data-v="${i}">Drop</button></div></div>`}}
 else{body+=`<h3>Supplies</h3><div class="row"><span class="ic" style="--c:#e0413a;--r:#f6ead0"></span><div><b>Health potions</b><small>Restore 40% HP. Press F. Carry up to 5.</small></div><b class="gold">${save.pot} / 5</b></div>`;
  const mats=Object.keys(save.mat).filter(k=>save.mat[k]>0);body+=`<h3>Trinkets <small>Secrets found: ${secCount()} / ${SEC_TOTAL}</small></h3>`+(Object.keys(save.trink||{}).length?Object.keys(save.trink).map(k=>`<div class="row"><span class="ic" style="--c:${TRINK[k][2]};--r:#f2c14e"></span><div><b>${esc(TRINK[k][0])}</b><small>${esc(TRINK[k][1])} · always on</small></div></div>`).join(''):'<p class="mut">None yet. Every island hides secrets — look for things that seem a little off.</p>');
  if(save.scale)body+=`<div class="row"><span class="ic" style="--c:#c42a1f;--r:#ff4b5c"></span><div><b>Dragon Scale</b> <span class="rar" style="color:#ff4b5c">Trophy</span><small>Torn from Ignivar. +10% damage with everything, always on.</small></div></div>`;
  body+=`<h3>Quest items</h3>`+(mats.length?mats.map(k=>`<div class="row"><span class="ic" style="--c:#9be15d;--r:#cfd6dc"></span><div><b>${esc(MAT[k])}</b></div><b class="gold">× ${save.mat[k]}</b></div>`).join(''):`<p class="mut">Nothing yet.</p>`)}
 open(`${tabs('inv')}<h2>Bag <small class="gold">💰 ${save.coins.toLocaleString()}</small></h2>${eqBar}<div class="sub">${[['gear','⚔️ Gear'],['fruit','🍎 Fruits'],['items','🧪 Items']].map(([k,n])=>`<button class="tab ${invTab===k?'on':''}" data-c="invTab" data-v="${k}">${n}</button>`).join('')}</div>${body}<p class="mut" style="margin-top:10px">Switch between your equipped items with 1–4.</p>`,'inv')}
function eatFruit(id){const old=save.eq.fruit;save.eq.fruit=id;save.slot=3;banner('You ate the '+ITEMS[id].name+'!',old?`Your ${ITEMS[old].name} is gone`:'Switch to slot 4 and press Z, X, C');SFX.drink();burst(P.x,P.y,ITEMS[id].col,24)}

/* ---------- found fruit ---------- */
let curFruit=null;
function foundFruit(p){curFruit=p;const id=p.id,it=ITEMS[id],old=save.eq.fruit,full=save.stored.length>=storeCap();
 open(`<h2>${esc(it.name)}</h2><p>${rar(id)} · ${esc(it.desc)}</p><div class="row">${ic(id,48)}<div>${skList(id)}</div></div>
 <p class="mut">${old?`Eating it will <b>replace your ${esc(ITEMS[old].name)}</b> — it will be lost.`:'You have no fruit yet. Eating it gives you its powers.'}</p>
 <div class="acts"><button class="btn" data-c="fEat">Eat</button><button class="btn alt" data-c="fStore" ${full?'disabled':''}>Store (${save.stored.length}/${storeCap()})</button><button class="btn alt" data-c="fDrop">Drop</button></div>`,'fruit')}
function fruitDone(keep){const p=curFruit;curFruit=null;const i=pickups.indexOf(p);if(keep){if(i<0)pickups.push({k:'fruit',id:p.id,x:P.x+20,y:P.y+20,cool:3});else p.cool=3}else if(i>=0)pickups.splice(i,1);ov.classList.remove('on');menu=null;store()}

/* ---------- stats ---------- */
const STATS=[['vit','Vitality','+10 max HP per point'],['melee','Melee','Fighting style damage +3.5%'],['sword','Sword','Sword damage +3.5%'],['gun','Gun','Gun damage +3.5%'],['fruit','Fruit','Fruit damage +3.5%']];
function showStats(){if(inCombat()&&menu!=='stats'){combatDeny('stats');return}open(`${tabs('stats')}<h2>Stats</h2><p>You have <b class="gold">${save.pts} points</b> to spend. You earn 3 every level.</p>
 ${STATS.map(([k,n,d])=>`<div class="row"><div><b>${n} <span class="gold">${save.st[k]}</span></b><small>${d}</small></div><div class="bs"><button class="btn" data-c="stat" data-v="${k}:1" ${save.pts<1?'disabled':''}>+1</button><button class="btn alt" data-c="stat" data-v="${k}:5" ${save.pts<5?'disabled':''}>+5</button><button class="btn alt" data-c="stat" data-v="${k}:99" ${save.pts<1?'disabled':''}>All</button></div></div>`).join('')}
 <p class="mut">Max HP ${maxHp()} · Level ${save.lv} · Merchants can reset your stats for coins.</p>`,'stats')}

/* ---------- quests ---------- */
function showQuests(){const act=Q.filter(q=>save.q[q.id]==='act'),av=Q.filter(q=>qStatus(q)==='avail'),done=Q.filter(q=>save.q[q.id]==='done').length;
 const where=q=>{const n=NPCBY[q.g];return n?`${n.n} · ${n.I.name}`:''};
 const rw=q=>{const r=q.rew,a=[];if(r.xp)a.push(r.xp.toLocaleString()+' XP');if(r.c)a.push(r.c.toLocaleString()+' coins');if(r.item)a.push(ITEMS[r.item].name);if(r.pot)a.push(r.pot+' potions');if(r.reveal!==undefined)a.push('Map: '+IS[r.reveal].name);return a.join(' · ')};
 open(`${tabs('quests')}<h2>Quests</h2><p class="mut">${done} of ${Q.length} complete. Quests finish automatically when you reach the goal.</p>
 <h3>Active</h3>${act.length?act.map(q=>`<div class="row"><div><b>${q.main?'★ ':''}${esc(q.name)}</b><small>${esc(q.txt)}</small><small class="gold">${esc(qHint(q))} · Reward: ${esc(rw(q))}</small></div><button class="btn ${save.track===q.id?'':'alt'}" data-c="track" data-v="${q.id}" ${save.track===q.id?'disabled':''}>${save.track===q.id?'Tracking':'Track'}</button></div>`).join(''):'<p class="mut">No active quests. Look for NPCs with a gold ! above them.</p>'}
 <h3>Available</h3>${av.length?av.map(q=>`<div class="row"><div><b>${q.main?'★ ':''}${esc(q.name)}</b><small>Talk to ${esc(where(q))}</small></div></div>`).join(''):'<p class="mut">Nothing new right now — level up or finish other quests.</p>'}`,'quests')}

/* ---------- map ---------- */
function showMap(){open(`${tabs('map')}<h2>Sea chart <button class="btn alt" style="font-size:13px;padding:4px 10px;vertical-align:middle" data-c="bossList">📜 Bosses &amp; drops</button></h2><p class="mut">✦ marks secrets you've found. Islands appear once you discover them or a quest charts them. Teal ring: your next island. Gold dot: your tracked quest. Red levels: too dangerous for you yet.</p><canvas id="mapc" class="mapc"></canvas>`,'map');
 const c=document.getElementById('mapc'),w=c.clientWidth,h=Math.round(w*.72),dp=Math.min(2,devicePixelRatio||1);c.width=w*dp;c.height=h*dp;c.style.height=h+'px';const m=c.getContext('2d');m.scale(dp,dp);
 const sx=w/(WORLD.x1-WORLD.x0),sy=h/(WORLD.y1-WORLD.y0),X=x=>(x-WORLD.x0)*sx,Y=y=>(y-WORLD.y0)*sy;
 m.fillStyle='#1b6188';m.fillRect(0,0,w,h);m.strokeStyle='rgba(255,255,255,.08)';for(let x=0;x<w;x+=40){m.beginPath();m.moveTo(x,0);m.lineTo(x,h);m.stroke()}for(let y=0;y<h;y+=40){m.beginPath();m.moveTo(0,y);m.lineTo(w,y);m.stroke()}
 m.textAlign='center';m.font='800 12px Nunito,sans-serif';
 const NG=nextGoal();for(const I of IS){if(I.raid||!save.disc[I.id]&&!(NG&&NG.I===I))continue;m.fillStyle=I.sand;for(const s of I.S){m.beginPath();m.ellipse(X(s[0]),Y(s[1]),s[2]*sx,s[3]*sy,0,0,6.28);m.fill()}m.fillStyle=I.grass;for(const s of I.S){m.beginPath();m.ellipse(X(s[0]),Y(s[1]),s[2]*sx*.8,s[3]*sy*.8,0,0,6.28);m.fill()}
  m.fillStyle='#fff';m.strokeStyle='rgba(0,0,0,.6)';m.lineWidth=3;const ly=Y(I.bb[3])+14;m.strokeText(I.name,X(I.c[0]),ly);m.fillText(I.name,X(I.c[0]),ly);m.font='600 10px Nunito,sans-serif';const lt=save.lv<I.min?`${I.lv} · Reach Lv ${I.min}`:I.lv;m.strokeText(lt,X(I.c[0]),ly+12);m.fillStyle=save.lv<I.min?'#ff8a7a':'#f2c14e';m.fillText(lt,X(I.c[0]),ly+12);if(NG&&NG.I===I){m.strokeStyle='#4fe0c8';m.lineWidth=2;m.setLineDash([5,4]);m.beginPath();m.arc(X(I.c[0]),Y(I.c[1]),Math.max(18,(I.bb[2]-I.bb[0])*sx*.6),0,6.28);m.stroke();m.setLineDash([]);m.fillStyle='#4fe0c8';m.fillText('NEXT',X(I.c[0]),Y(I.bb[1])-6)}m.font='800 12px Nunito,sans-serif'}
 for(const id in SECS)if(secFound(id)){m.fillStyle='#ffe14a';m.font='800 13px Nunito,sans-serif';m.fillText('✦',X(SECS[id].x),Y(SECS[id].y)+4)}
 const tg=qTarget(trackedQ());if(tg){m.fillStyle='#f2c14e';m.beginPath();m.arc(X(tg.x),Y(tg.y),6,0,6.28);m.fill()}
 m.fillStyle='#8a5530';m.beginPath();m.arc(X(boat.x),Y(boat.y),4,0,6.28);m.fill();m.fillStyle='#fff';m.strokeStyle='#e0413a';m.lineWidth=2;m.beginPath();m.arc(X(P.x),Y(P.y),5,0,6.28);m.fill();m.stroke()}

/* ---------- NPCs & shops ---------- */
let curNpc=null;
function openNpc(n){curNpc=n;if(n.shop)return showShop(n);if(n.gacha)return showGacha(n);
 const qs=Q.filter(q=>q.g===n.id),dl=Q.filter(q=>q.ty==='deliver'&&q.t===n.id&&save.q[q.id]==='act');
 const card=q=>{const s=qStatus(q),r=q.rew,rw=[r.xp?r.xp.toLocaleString()+' XP':'',r.c?r.c.toLocaleString()+' coins':'',r.item?ITEMS[r.item].name:'',r.pot?r.pot+' potions':'',r.skill?'New skill: '+r.skill:''].filter(Boolean).join(' · ');
  if(s==='locked'){const lv=q.lv&&save.lv<q.lv?`Reach level ${q.lv}`:'Finish earlier quests first';return`<div class="row lkr"><div><b>${q.main?'★ ':''}${esc(q.name)}</b><small>${lv}</small></div></div>`}
  return`<div class="row"><div><b>${q.main?'★ ':''}${esc(q.name)}</b><small>${esc(q.txt)}</small>${q.line?`<small style="color:#c99bff;font-weight:800">${esc(q.line)} quest line</small>`:''}<small class="gold">Reward: ${esc(rw||'Glory')}</small>${s==='act'&&q.n?`<small>Progress ${qProg(q)} / ${q.n}</small>`:''}</div>${s==='avail'?`<button class="btn" data-c="accept" data-v="${q.id}">Accept</button>`:s==='act'?(q.ty==='duel'?`<button class="btn" data-c="duel" data-v="${q.id}">Begin duel</button>`:'<span class="tag">Active</span>'):'<span class="tag done">Done</span>'}</div>`};
 open(`<h2>${esc(n.n)}</h2><p>“${esc(n.line)}”</p>${dl.map(q=>`<div class="row"><div><b>${esc(q.name)}</b><small>Hand over the letter.</small></div><button class="btn" data-c="deliver" data-v="${q.id}">Deliver letter</button></div>`).join('')}${qs.map(card).join('')}<div class="acts"><button class="btn alt" data-c="close">Goodbye</button></div>`,'npc')}
function showShop(n){const I=n.I,list=SHOP[I.id]||[];
 open(`<h2>Merchant</h2><p>${esc(I.name)} · You have <b class="gold">${save.coins.toLocaleString()} coins</b>.</p>
 <div class="row"><span class="ic" style="--c:#e0413a;--r:#f6ead0"></span><div><b>Health potion</b><small>Restores 40% HP. Carry up to 5 (you have ${save.pot}).</small></div><button class="btn" data-c="buyPot" ${save.coins<50||save.pot>=5?'disabled':''}>50 coins</button></div>
 ${list.map(id=>{const own=save.own.includes(id);return`<div class="row">${ic(id)}<div><b>${esc(ITEMS[id].name)}</b> ${rar(id)}<small>${esc(ITEMS[id].desc)} · Base damage ${ITEMS[id].b}</small>${skList(id)}</div><button class="btn" data-c="buyItem" data-v="${id}" ${own||save.coins<PRICE[id]?'disabled':''}>${own?'Owned':PRICE[id].toLocaleString()+' coins'}</button></div>`}).join('')}
 <div class="row"><div><b>Reset stats</b><small>Get all your stat points back to spend again.</small></div><button class="btn alt" data-c="resetSt" ${save.coins<resetCost()?'disabled':''}>${resetCost().toLocaleString()} coins</button></div>
 <div class="acts"><button class="btn alt" data-c="close">Close</button></div>`,'shop')}
const resetCost=()=>200+save.lv*50;
const dealerStock=n=>{seed=Math.floor(save.time/300)*31+n.I.id*7;const a=[];while(a.length<3){const f=FRUITS[Math.floor(rnd()*FRUITS.length)];if(!a.includes(f)&&(ITEMS[f].rar!=='mythic'||rnd()<.3))a.push(f)}return a};
function showDealer(n){const st=dealerStock(n),left=300-Math.floor(save.time%300);
 open(`<h2>Fruit Dealer</h2><p>“Fresh fruit, rare fruit, strange fruit.” Stock changes in ${Math.floor(left/60)} min ${left%60} s. You have <b class="gold">${save.coins.toLocaleString()} coins</b>.</p>
 ${st.map(id=>{const p=FRUIT_PRICE[ITEMS[id].rar];return`<div class="row">${ic(id)}<div><b>${esc(ITEMS[id].name)}</b> ${rar(id)}<small>${esc(ITEMS[id].desc)}</small>${skList(id)}</div><button class="btn" data-c="buyFruit" data-v="${id}" ${save.coins<p?'disabled':''}>${p.toLocaleString()} coins</button></div>`}).join('')}
 <div class="acts"><button class="btn alt" data-c="close">Close</button></div>`,'dealer')}

/* ---------- gacha ---------- */
let gachaTimer=null;
function showGacha(n){const cost=gachaCost(),left=Math.max(0,(save.gachaAt||0)-Date.now()),ready=left<=0,mm=Math.floor(left/60000),ss=Math.floor(left%60000/1000);
 const odds=Object.entries(GACHA_ODDS).map(([k,v])=>`<div class="odd"><b style="color:${RAR[k].c}">${RAR[k].n}</b><span>${v}%</span><small>${FRUITS.filter(f=>ITEMS[f].rar===k).map(f=>esc(ITEMS[f].name.replace(' Fruit',''))).join(', ')}</small></div>`).join('');
 open(`<h2>Fruit Gacha</h2><p>Spin for a random fruit. The price grows with your level. You have <b class="gold">${save.coins.toLocaleString()} coins</b>.</p>
 <div class="reelbox"><div class="reel" id="reel">${FRUITS.concat(FRUITS).slice(0,9).map(f=>`<span class="cell">${ic(f,48)}</span>`).join('')}</div><div class="pin"></div></div>
 <div class="odds">${odds}</div>
 <div class="acts"><button class="btn" id="spinB" data-c="spin" ${!ready||save.coins<cost?'disabled':''}>${ready?`Spin · ${cost.toLocaleString()} coins`:`Next spin in ${mm}:${String(ss).padStart(2,'0')}`}</button><button class="btn alt" data-c="close">Leave</button></div>
 ${ready&&save.coins<cost?`<p class="mut">You need ${(cost-save.coins).toLocaleString()} more coins.</p>`:''}<p class="mut">One spin every 2 minutes.</p>`,'gacha');
 clearInterval(gachaTimer);if(!ready)gachaTimer=setInterval(()=>{if(menu!=='gacha'){clearInterval(gachaTimer);return}const l=Math.max(0,(save.gachaAt||0)-Date.now()),b=document.getElementById('spinB');if(!b)return;if(l<=0){clearInterval(gachaTimer);showGacha(n)}else b.textContent=`Next spin in ${Math.floor(l/60000)}:${String(Math.floor(l%60000/1000)).padStart(2,'0')}`},500)}
function rollGacha(){const O=gOdds();let tot=0;for(const k in O)tot+=O[k];let r=Math.random()*tot,rr='common';for(const k in O){r-=O[k];if(r<=0){rr=k;break}}return pick(FRUITS.filter(f=>ITEMS[f].rar===rr))}
function spinGacha(){const cost=gachaCost();if(save.coins<cost||Date.now()<(save.gachaAt||0))return;save.coins-=cost;save.gachaAt=Date.now()+GACHA_CD;store();{const c=pn.querySelector('p b.gold');if(c)c.textContent=save.coins.toLocaleString()+' coins'}
 const win=rollGacha(),cells=[];for(let i=0;i<34;i++)cells.push(i===30?win:pick(FRUITS));const reel=document.getElementById('reel'),b=document.getElementById('spinB');
 b.disabled=true;b.textContent='Spinning…';for(const x of pn.querySelectorAll('[data-c=close]'))x.disabled=true;
 reel.innerHTML=cells.map(f=>`<span class="cell">${ic(f,48)}</span>`).join('');reel.style.transition='none';reel.style.transform='translateX(0)';
 const cw=reel.children[0].offsetWidth,box=reel.parentElement.clientWidth,to=-(30*cw-box/2+cw/2);
 requestAnimationFrame(()=>requestAnimationFrame(()=>{reel.style.transition='transform 2.8s cubic-bezier(.12,.75,.15,1)';reel.style.transform=`translateX(${to}px)`}));
 for(let i=0;i<14;i++)setTimeout(()=>tone(600+i*30,.04,'square',.03),i*i*14);
 setTimeout(()=>{const it=ITEMS[win];reel.children[30].classList.add('win');if(it.rar==='legendary'||it.rar==='mythic')SFX.lvl();else SFX.quest();
  setTimeout(()=>{banner(RAR[it.rar].n+'!','You rolled the '+it.name);foundFruit({k:'fruit',id:win,x:P.x,y:P.y,cool:0})},900)},2900)}
/* ---------- title / death / win ---------- */
function showTitle(){const s=loadSave();open(`<h2 class="big">Dragon Sea</h2><p>Start with nothing but your fists. Sail five islands, take on quests, master fighting styles, swords, guns and fruits — then slay <b class="gold">Ignivar, the Ember Dragon</b>.</p>
 <div class="keys">${touch?'<b>Left thumb</b><span>Move</span><b>Attack</b><span>Hold to attack (auto-aims)</span><b>Z X C V</b><span>Skills of the item in your hand</span><b>Fly</b><span>Take off if your fruit can fly</span><b>Slot</b><span>Switch between style, sword, gun and fruit</span>':'<b>WASD</b><span>Move / sail</span><b>Left click</b><span>Attack (hold)</span><b>Z X C V</b><span>Skills of the item in your hand</span><b>F</b><span>Fly / land (flying fruits)</span><b>1 2 3 4</b><span>Style · sword · gun · fruit</span><b>Space · R · E</b><span>Dash · potion · talk / board / open</span><b>I P L M</b><span>Bag · stats · quests · map</span>'}</div>
 ${s?`<p class="mut">Saved game: level ${s.lv}, ${s.coins.toLocaleString()} coins.</p>`:''}
 <div class="acts">${s?'<button class="btn" data-c="cont">Continue</button><button class="btn alt" data-c="newg">New adventure</button>':'<button class="btn" data-c="start">Start adventure</button>'}</div>`,'title')}
function showDeath(lost){open(`<h2>Knocked out!</h2><p>You dropped ${lost.toLocaleString()} coins and washed up at the last dock you visited.</p><p class="mut">Tip: spend stat points (P), finish quests for better gear, and dash (Space) through red zones.</p><div class="acts"><button class="btn" data-c="respawn">Get back up</button></div>`,'death')}
function showWin(){const fm=s=>`${Math.floor(s/3600)} h ${Math.floor(s%3600/60)} min`;
 open(`<h2 class="big">Victory!</h2><p>Ignivar the Ember Dragon has fallen. The Ember Katana and the Dragon Scale (+10% damage) are yours, and the Dragon Sea is free.</p>
 <div class="row"><div><b>Level</b></div><b class="gold">${save.lv}</b></div><div class="row"><div><b>Time played</b></div><b class="gold">${fm(save.time)}</b></div><div class="row"><div><b>Enemies defeated</b></div><b class="gold">${save.kills.toLocaleString()}</b></div><div class="row"><div><b>Quests completed</b></div><b class="gold">${Q.filter(q=>save.q[q.id]==='done').length} / ${Q.length}</b></div>
 <p class="mut">Keep exploring: there may still be secret islands, legendary fruits and elites to hunt. Bosses come back for rematches.</p>
 <div class="acts"><button class="btn" data-c="close">Keep exploring</button></div>`,'win')}

const CMD={
 close:()=>{if(menu==='fruit')return fruitDone(1);closeOv()},inv:showInv,stats:showStats,perks:showPerks,
 learnPerk:k=>{if(perkAvail()<1)return;pk().learned[k]=1;if(pk().eq.length<PERK_SLOTS)pk().eq.push(k);SFX.quest();P.hp=Math.min(P.hp,maxHp());showPerks();store()},eqPerk:k=>{const p=pk();if(p.eq.length<PERK_SLOTS&&!p.eq.includes(k))p.eq.push(k);SFX.buy();showPerks();store()},unPerk:k=>{const p=pk();p.eq=p.eq.filter(x=>x!==k);P.hp=Math.min(P.hp,maxHp());showPerks();store()},quests:showQuests,map:showMap,
 invTab:v=>{invTab=v;showInv()},
 equip:id=>{save.eq[ITEMS[id].type]=id;save.slot=SLOTS.indexOf(ITEMS[id].type);SFX.buy();showInv()},
 eatS:i=>{const id=save.stored.splice(+i,1)[0];eatFruit(id);showInv()},dropS:i=>{const id=save.stored.splice(+i,1)[0];pickups.push({k:'fruit',id,x:P.x+24,y:P.y+24,cool:3});showInv()},
 fEat:()=>{eatFruit(curFruit.id);fruitDone(0)},fStore:()=>{save.stored.push(curFruit.id);banner('Stored '+ITEMS[curFruit.id].name,'Open your bag (I) to eat it later');fruitDone(0)},fDrop:()=>fruitDone(1),
 stat:v=>{const[k,n]=v.split(':'),a=Math.min(save.pts,+n);save.st[k]+=a;save.pts-=a;if(k==='vit')P.hp+=10*a;SFX.buy();showStats()},
 track:id=>{save.track=id;showQuests()},
 accept:id=>{acceptQ(QBY[id]);openNpc(curNpc)},deliver:id=>{completeQ(QBY[id]);openNpc(curNpc)},
 buyPot:()=>{if(save.coins>=50&&save.pot<5){save.coins-=50;save.pot++;SFX.buy();showShop(curNpc)}},
 buyItem:id=>{if(save.coins>=PRICE[id]&&!save.own.includes(id)){save.coins-=PRICE[id];save.own.push(id);if(!save.eq[ITEMS[id].type])save.eq[ITEMS[id].type]=id;SFX.buy();banner('Bought '+ITEMS[id].name,'Equip it from your bag (I)');showShop(curNpc)}},
 resetSt:()=>{const c=resetCost();if(save.coins<c)return;save.coins-=c;let t=0;for(const k in save.st){t+=save.st[k];save.st[k]=0}save.pts+=t;P.hp=Math.min(P.hp,maxHp());SFX.buy();showStats()},
 spin:spinGacha,
 riddle:v=>{if(v==='1'){giveTrinket('lens');findSecret('hermit',"Hermit's Lens: buried treasure shows from far away");lore('The Hermit',['"Correct — a map! Take my lens. It sees what lies buried."'])}else{SECS.hermit.wait=T+30;lore('The Hermit',['"Wrong. Think on it, and come back later."'])}store()},
 duel:id=>{menu=null;ov.classList.remove('on');startDuel(QBY[id])},
 buyFruit:id=>{const p=FRUIT_PRICE[ITEMS[id].rar];if(save.coins<p)return;save.coins-=p;SFX.buy();foundFruit({k:'fruit',id,x:P.x,y:P.y,cool:0})},
 cont:()=>{save=loadSave()||fresh();menu=null;ov.classList.remove('on');boot()},
 start:()=>{save=fresh();store();menu=null;ov.classList.remove('on');boot();setTimeout(()=>banner('Palm Cove','Talk to Old Fisher Tam by the dock — he has a job for you'),1200)},
 newg:()=>open(`<h2>Start over?</h2><p>This erases your saved level, items, fruits and quests.</p><div class="acts"><button class="btn" data-c="start">Yes, start over</button><button class="btn alt" data-c="back">Cancel</button></div>`,'title'),
 back:showTitle,respawn:()=>{menu=null;ov.classList.remove('on');respawn()}};
ov.addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(b&&!b.disabled){au();CMD[b.dataset.c](b.dataset.v)}});
document.getElementById('menu').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b||P.dead||cine)return;au();CMD[b.dataset.c]()});

/* ---------- input ---------- */
const HOT={i:showInv,p:showStats,u:showPerks,l:showQuests,m:showMap};
addEventListener('keydown',e=>{if(e.key==='`'&&menu!=='admlogin'){e.preventDefault();au();openAdmin();return}const k=e.key.toLowerCase();
 if(isOpen()){if(k==='escape'||(HOT[k]&&menu!=='title'&&menu!=='death'&&menu!=='fruit'&&menu===({i:'inv',p:'stats',u:'perks',l:'quests',m:'map'})[k]))CMD.close();else if(HOT[k]&&['inv','stats','perks','quests','map'].includes(menu))HOT[k]();return}
 if(cine)return;au();K[k]=1;
 if(k===' '){dashP();e.preventDefault()}if(k==='r')drink();if(k==='f')toggleFly();if(k==='v')useSkill(3);if(k==='e')doAct();if(k>='1'&&k<='4')setSlot(+k-1);
 if(k==='z')useSkill(0);if(k==='x')useSkill(1);if(k==='c')useSkill(2);if(HOT[k])HOT[k]();if(k.startsWith('arrow'))e.preventDefault()});
addEventListener('keyup',e=>{K[e.key.toLowerCase()]=0});
addEventListener('blur',()=>{for(const k in K)K[k]=0;mouse.l=mouse.r=0});
cv.addEventListener('mousemove',e=>{const b=cv.getBoundingClientRect();mouse.x=e.clientX-b.left;mouse.y=e.clientY-b.top});
cv.addEventListener('mousedown',e=>{au();if(e.button===2)useSkill(0);else mouse.l=1});
addEventListener('mouseup',e=>{if(e.button!==2)mouse.l=0});
cv.addEventListener('contextmenu',e=>e.preventDefault());
const tp=t=>{const b=cv.getBoundingClientRect();return[t.clientX-b.left,t.clientY-b.top]};
function goTouch(){if(!touch){touch=1;document.body.classList.add('touch')}}if(touch)document.body.classList.add('touch');
cv.addEventListener('touchstart',e=>{au();goTouch();for(const t of e.changedTouches){const[x,y]=tp(t);if(x<W*.6&&!joy.on)joy={on:1,id:t.identifier,ox:x,oy:y,dx:0,dy:0}}e.preventDefault()},{passive:false});
cv.addEventListener('touchmove',e=>{for(const t of e.changedTouches)if(joy.on&&t.identifier===joy.id){const[x,y]=tp(t);let dx=(x-joy.ox)/52,dy=(y-joy.oy)/52;const l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l}joy.dx=dx;joy.dy=dy}e.preventDefault()},{passive:false});
const tend=e=>{for(const t of e.changedTouches)if(t.identifier===joy.id){joy.on=0;joy.dx=joy.dy=0}};cv.addEventListener('touchend',tend);
cv.addEventListener('touchstart',e=>{if(!HBR||!HBR.on||isOpen()||cine)return;for(const t of e.changedTouches){let[x,y]=tp(t);x/=HBR.k;y/=HBR.k;if(y<HBR.hy||y>HBR.hy+HBR.sz)continue;const i=Math.floor((x-HBR.hx)/(HBR.sz+HBR.gap));if(i<0||i>3||x-HBR.hx-i*(HBR.sz+HBR.gap)>HBR.sz)continue;setSlot(i);e.stopImmediatePropagation();e.preventDefault();return}},{capture:true,passive:false});cv.addEventListener('touchcancel',tend);
for(const b of document.querySelectorAll('.tb')){const a=b.dataset.t;
 b.addEventListener('pointerdown',e=>{e.preventDefault();au();if(isOpen()||cine)return;if(a==='atk')tb.atk=1;else if(a==='z')useSkill(0);else if(a==='x')useSkill(1);else if(a==='c')useSkill(2);else if(a==='v')useSkill(3);else if(a==='fly')toggleFly();else if(a==='dash')dashP();else if(a==='pot')drink();else if(a==='slot'){for(let i=1;i<=4;i++){const s=(save.slot+i)%4;if(save.eq[SLOTS[s]]){setSlot(s);break}}}else doAct()});
 const up=()=>{if(a==='atk')tb.atk=0};b.addEventListener('pointerup',up);b.addEventListener('pointerleave',up);b.addEventListener('pointercancel',up)}
function touchUi(){const e=document.getElementById('tE');if(P.near&&!cine){e.style.display='block';e.textContent=P.near.s}else e.style.display='none';
 const id=curItem();for(let i=0;i<4;i++){const b=document.getElementById('t'+'ZXCV'[i]);const s=id&&(!P.sail||['gun','fruit'].includes(ITEMS[id].type))?ITEMS[id].sk[i]:null;if(!s){b.style.visibility='hidden';continue}b.style.visibility='visible';const lock=skLocked(id,s),cd=Math.max(0,(P.cd[id+i]||0)-T);b.style.setProperty('--p',lock?1:cd/s.cd);b.textContent='ZXCV'[i]}const fb=document.getElementById('tF');const hf=typeof hudF==='function'&&hudF(save.eq.fruit);if(hf){fb.style.visibility='visible';fb.textContent=hf.n.split(' ')[1]||hf.n;const cd2=Math.max(0,(P.cd[hf.key]||0)-T);fb.style.setProperty('--p',cd2/hf.cd)}else if(canFly()){fb.style.visibility='visible';fb.textContent=P.fly?'Land':'Fly';const f=flyOf(),cd=Math.max(0,(P.cd['fly'+f]||0)-T);fb.style.setProperty('--p',P.fly?(FLY[f].dur?1-P.fly.t/FLY[f].dur:0):cd/Math.max(1,FLY[f].cd))}else fb.style.visibility='hidden';
 document.getElementById('tA').style.setProperty('--p',Math.max(0,P.atkT/(id?ITEMS[id].cd:1)));document.getElementById('tD').style.setProperty('--p',Math.max(0,P.dashT/.85));document.getElementById('tP').textContent='Potion '+(typeof potCount==='function'?potCount():save.pot);
 const sl=document.getElementById('tL');sl.textContent=id?ITEMS[id].name.split(' ')[0]:'Slot'}

/* ---------- loop ---------- */
function boot(){spawnAll();pickups=[];haz=[];zones=[];proj=[];arena=null;cine=null;respawn();P.hp=maxHp();fade=1}
let last=performance.now();
let lastCB=null;function combatBtns(){const on=inCombat();if(on===lastCB)return;lastCB=on;for(const b of document.querySelectorAll('#menu [data-c=inv],#menu [data-c=stats],#menu [data-c=perks]')){b.classList.toggle('lock',on);b.title=on?'Locked while in combat':''}}
function loop(now){combatBtns();let dt=Math.min(.05,(now-last)/1000);last=now;
 if(hitStop>0){hitStop-=dt;dt=0}
 if(!isOpen()){const ts=(slowT>0?.3:1)*ADM.ts;if(slowT>0)slowT-=dt;T+=dt*ts;save.time+=dt;update(dt*ts);if(banT>0)banT-=dt;saveT+=dt;if(saveT>6){saveT=0;store()}
  let tx=P.x,ty=P.y,tz=P.sail?.78:1;if(cine){const m=cine.m||P;if(cine.k==='ult'){tz=cine.t<1.55?1.3:1.05;ty=P.y-30}else{if(cine.k==='death'||cine.t<cine.dur-.6){tx=m.x;ty=m.y-(m.isDragon?40:0)}tz=1.15}}
  const k=Math.min(1,dt*(cine?3:8));cam.x+=(tx-cam.x)*k;cam.y+=(ty-cam.y)*k;cam.zk=cam.zk||1;cam.zk+=(1-cam.zk)*Math.min(1,dt*1.5);cam.z+=(tz*cam.zk-cam.z)*Math.min(1,dt*4)}
 shake*=Math.exp(-9*dt);if(shake<.3)shake=0;if(fade>0)fade=Math.max(0,fade-dt*1.6);if(flash>0)flash=Math.max(0,flash-dt*1.5);
 const shm=typeof shkM==='function'?shkM():1,zz=Z*cam.z,sx=(Math.sin(T*53)+Math.sin(T*31.7)*.6)*.55*shake*shm,sy=(Math.cos(T*47)+Math.sin(T*27.3)*.6)*.55*shake*shm;
 g.setTransform(DPR,0,0,DPR,0,0);g.clearRect(0,0,W,H);g.setTransform(DPR*zz,0,0,DPR*zz,DPR*(W/2-cam.x*zz+sx),DPR*(H/2-cam.y*zz+sy));
 drawWorld();g.setTransform(DPR,0,0,DPR,0,0);drawWeather(dt);drawTimeStop();drawInk();if(!cine)hud();drawCine();if(touch)touchUi();
 if(fade>0){g.fillStyle=`rgba(6,26,41,${fade})`;g.fillRect(0,0,W,H)}if(flash>0){g.fillStyle=`rgba(255,255,255,${flash*.8})`;g.fillRect(0,0,W,H)}
 requestAnimationFrame(loop)}
{const _lp=loop;loop=function(n){try{_lp(n)}catch(e){console.error(e);requestAnimationFrame(loop)}}}
boot();showTitle();requestAnimationFrame(loop);
