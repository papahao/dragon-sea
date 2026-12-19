/* Dragon Sea v23 — potion merchant: potion types, tonics, bigger bag, daily freebie, loyalty card */
const POTS={hp:{n:'Health Potion',key:'pot',heal:.4,cost:50,col:'#e0413a',desc:'Heals 40% of your HP.'},
 gp:{n:'Greater Potion',key:'gpot',heal:.7,cost:250,col:'#c03ae0',desc:'Heals 70% and clears burn and poison.'},
 el:{n:'Dragon Elixir',key:'epot',heal:1,cost:800,col:'#ffd23a',regen:5,desc:'Heals 100%, then regenerates HP for 5 seconds.'}};
const TONICS={spd:{n:'Swift Tonic',ic:'💨',cost:300,dur:90,col:'#7dffc8',desc:'+25% movement speed for 90s.'},
 pow:{n:'Power Tonic',ic:'💪',cost:600,dur:90,col:'#ff7a2a',desc:'+20% damage for 90s.'},
 iron:{n:'Iron Tonic',ic:'🛡️',cost:600,dur:90,col:'#9aa7b1',desc:'Take 25% less damage for 90s.'},
 mast:{n:'Mastery Tonic',ic:'📈',cost:1000,dur:180,col:'#8fd8ff',desc:'Double mastery gain for 3 minutes.'},
 luck:{n:'Lucky Tonic',ic:'🍀',cost:1500,dur:180,col:'#9be15d',desc:'Better fruit drops and gacha odds for 3 minutes.'}};
const BAG_CAPS=[5,7,10],BAG_COST=[5000,20000];
const potCap=()=>BAG_CAPS[Math.min(2,save.potUp||0)];
const potN=k=>save[POTS[k].key]||0;
const potSel=()=>POTS[save.potSel]&&potN(save.potSel)>0?save.potSel:['hp','gp','el'].find(k=>potN(k)>0)||save.potSel||'hp';
const potCount=()=>potN(potSel());
const tonicOn=k=>P.tonic&&P.tonic[k]>0;
const today=()=>Math.floor((Date.now()+8*3600000)/86400000);
/* drinking */
drink=function(){const k=potSel(),p=POTS[k];if(P.dead||potN(k)<=0||(P.hp>=maxHp()&&!p.regen))return;save[p.key]--;if(P.fight)P.fight.pot=1;
 P.hp=Math.min(maxHp(),P.hp+Math.round(maxHp()*p.heal*potMul()));P.poi=P.burn=null;if(p.regen)P.regenT=p.regen;
 text(P.x,P.y-44,k==='el'?'+FULL HP':'+HP',p.col,18);SFX.drink();burst(P.x,P.y,p.col,k==='hp'?12:22,.5);if(k==='el'){addFx({k:'shock',x:P.x,y:P.y,r:90,dur:.4});for(let i=0;i<10;i++)part(P.x+R(-16,16),P.y,0,-R(60,120),.8,'#ffd23a',3)}};
/* tonic effects */
const _outMul23=outMul;outMul=function(m,src){return _outMul23(m,src)*(tonicOn('pow')?1.2:1)};
const _inMul23=inMul;inMul=function(e){return _inMul23(e)*(tonicOn('iron')?.75:1)};
const _addMast23=addMast;addMast=function(id,n){_addMast23(id,n*(tonicOn('mast')?2:1))};
const _rollFruit23=rollFruit;rollFruit=function(boost){return _rollFruit23(boost||(tonicOn('luck')?1:0))};
const _upNew23=upNew;upNew=function(dt){_upNew23(dt);if(P.tonic)for(const k in P.tonic)if(P.tonic[k]>0){P.tonic[k]-=dt;if(P.tonic[k]<=0)text(P.x,P.y-50,TONICS[k].n+' wore off','#ccc',13)}
 if(P.regenT>0&&!P.dead){P.regenT-=dt;P.hp=Math.min(maxHp(),P.hp+maxHp()*.06*dt);if(Math.random()<.2)part(P.x+R(-12,12),P.y,0,-50,.6,'#ffd23a',3)}};
/* HUD: tonic timers */
const _hud23=hud;hud=function(){_hud23();if(cine||!P.tonic)return;let x=14;const y=touch?136:130;for(const k in P.tonic){if(!(P.tonic[k]>0))continue;const T0=TONICS[k];g.fillStyle='rgba(6,26,41,.85)';rr(x,y,56,24,10);g.fill();g.strokeStyle=T0.col;g.lineWidth=2;rr(x,y,56*Math.min(1,P.tonic[k]/T0.dur),24,10);g.stroke();
 g.font='14px sans-serif';g.textAlign='left';g.fillStyle='#fff';g.fillText(T0.ic,x+5,y+17);g.font='800 11px Nunito,sans-serif';g.fillStyle='#f6ead0';g.fillText(Math.ceil(P.tonic[k])+'s',x+26,y+16);x+=62}};
/* shop */
let potTab='pot';
const potIc=(col,label)=>`<span class="ic" style="--c:${col};--r:#f6ead0;display:inline-flex;align-items:center;justify-content:center;font-size:17px">${label||''}</span>`;
function stamp(){save.stamps=(save.stamps||0)+1;if(save.stamps>=10){save.stamps=0;save.epot=Math.min(potCap(),(save.epot||0)+1);banner('Loyalty card full!','Free Dragon Elixir');SFX.lvl()}}
showShop=function(n){if(n)curNpc=n;const I=curNpc.I,list=SHOP[I.id]||[],cap=potCap(),fd=save.freePotDay===today();
 const tabs=`<div class="tabs">${[['pot','🧪 Potions'],['ton','⚡ Tonics'],['gear','⚔️ Gear'],['up','🎒 Upgrades']].map(([k,t])=>`<button class="tab ${potTab===k?'on':''}" data-c="pTab" data-v="${k}">${t}</button>`).join('')}</div>`;
 const card=`<div class="row"><div><b>Loyalty card</b><small>Every purchase = 1 stamp. 10 stamps = a free Dragon Elixir.</small></div><b style="letter-spacing:2px;color:#ffd23a">${'●'.repeat(save.stamps||0)}${'○'.repeat(10-(save.stamps||0))}</b></div>`;
 let b='';if(potTab==='pot'){b=`<div class="row">${potIc('#e0413a','🎁')}<div><b>Free daily potion</b><small>One free Health Potion every day.</small></div><button class="btn" data-c="pFree" ${fd||potN('hp')>=cap?'disabled':''}>${fd?'Claimed today':'Claim'}</button></div>`+
  Object.entries(POTS).map(([k,p])=>{const c=potN(k),sel=potSel()===k;return`<div class="row">${potIc(p.col)}<div><b style="color:${p.col}">${p.n}</b> <span class="mut">× ${c}/${cap}</span><small>${p.desc}</small></div><div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end"><button class="btn" data-c="pBuy" data-v="${k}" ${save.coins<p.cost||c>=cap?'disabled':''}>${p.cost} coins</button><button class="btn alt" data-c="pFill" data-v="${k}" ${save.coins<p.cost||c>=cap?'disabled':''}>Fill (${Math.max(0,Math.min(cap-c,Math.floor(save.coins/p.cost)))})</button><button class="btn ${sel?'':'alt'}" data-c="pSel" data-v="${k}" ${sel?'disabled':''}>${sel?'In use (R)':'Use this one'}</button></div></div>`}).join('')+card}
 else if(potTab==='ton'){b=`<p class="mut">Tonics are drunk right away. A timer shows on your screen.</p>`+Object.entries(TONICS).map(([k,t])=>{const on=tonicOn(k);return`<div class="row">${potIc(t.col,t.ic)}<div><b style="color:${t.col}">${t.n}</b>${on?` <span class="mut">active · ${Math.ceil(P.tonic[k])}s</span>`:''}<small>${t.desc}</small></div><button class="btn" data-c="pTonic" data-v="${k}" ${save.coins<t.cost?'disabled':''}>${on?'Extend · ':''}${t.cost.toLocaleString()} coins</button></div>`}).join('')+card}
 else if(potTab==='gear'){b=(list.length?list.map(id=>{const own=save.own.includes(id);return`<div class="row">${ic(id)}<div><b>${esc(ITEMS[id].name)}</b> ${rar(id)}<small>${esc(ITEMS[id].desc)} · Base damage ${ITEMS[id].b}</small>${skList(id)}</div><button class="btn" data-c="buyItem" data-v="${id}" ${own||save.coins<PRICE[id]?'disabled':''}>${own?'Owned':PRICE[id].toLocaleString()+' coins'}</button></div>`}).join(''):'<p class="mut">No gear for sale on this island.</p>')+
  `<div class="row"><div><b>Reset stats</b><small>Get all your stat points back to spend again.</small></div><button class="btn alt" data-c="resetSt" ${save.coins<resetCost()?'disabled':''}>${resetCost().toLocaleString()} coins</button></div>`}
 else{const up=save.potUp||0;b=BAG_CAPS.map((c,i)=>`<div class="row">${potIc(i<=up?'#7dffc8':'#4a5a6a','🎒')}<div><b>Carry ${c} of each potion</b><small>${i===0?'Starting bag':i<=up?'Unlocked':'Bag upgrade '+i}</small></div>${i===up+1?`<button class="btn" data-c="pBag" ${save.coins<BAG_COST[up]?'disabled':''}>${BAG_COST[up].toLocaleString()} coins</button>`:i<=up?'<b style="color:#7dffc8">✔</b>':''}</div>`).join('')}
 open(`<h2>🧪 Merchant</h2><p>${esc(I.name)} · You have <b class="gold">${save.coins.toLocaleString()} coins</b>.</p>${tabs}${b}<div class="acts"><button class="btn alt" data-c="close">Close</button></div>`,'shop')};
const POT_CMD={pTab:v=>{potTab=v;showShop()},
 pBuy:k=>{const p=POTS[k];if(save.coins<p.cost||potN(k)>=potCap())return;save.coins-=p.cost;save[p.key]=potN(k)+1;stamp();SFX.buy();store();showShop()},
 pFill:k=>{const p=POTS[k],n=Math.min(potCap()-potN(k),Math.floor(save.coins/p.cost));if(n<=0)return;save.coins-=n*p.cost;save[p.key]=potN(k)+n;for(let i=0;i<n;i++)stamp();SFX.buy();store();showShop()},
 pSel:k=>{save.potSel=k;store();showShop()},
 pFree:()=>{if(save.freePotDay===today()||potN('hp')>=potCap())return;save.freePotDay=today();save.pot=potN('hp')+1;SFX.buy();store();showShop()},
 pTonic:k=>{const t=TONICS[k];if(save.coins<t.cost)return;save.coins-=t.cost;P.tonic=P.tonic||{};P.tonic[k]=Math.max(0,P.tonic[k]||0)+t.dur;stamp();SFX.drink();burst(P.x,P.y,t.col,14,.5);store();showShop()},
 pBag:()=>{const up=save.potUp||0,c=BAG_COST[up];if(c===undefined||save.coins<c)return;save.coins-=c;save.potUp=up+1;SFX.lvl();banner('Potion bag upgraded!',`Carry ${potCap()} of each potion`);store();showShop()}};
Object.assign(CMD,POT_CMD);
/* sea merchant: also sells Greater Potions and Dragon Elixirs */
const _ssm23=showSeaMerchant;showSeaMerchant=function(){_ssm23();const pn=document.getElementById('pn'),acts=pn&&pn.querySelector('.acts');if(!acts)return;
 acts.insertAdjacentHTML('beforebegin',['gp','el'].map(k=>{const p=POTS[k],c=Math.round(p.cost*1.3);return`<div class="row">${potIc(p.col)}<div><b style="color:${p.col}">${p.n}</b> <span class="mut">× ${potN(k)}/${potCap()}</span><small>${p.desc}</small></div><button class="btn" data-c="smPot2" data-v="${k}" ${save.coins<c||potN(k)>=potCap()?'disabled':''}>${c} coins</button></div>`}).join(''))};
CMD.smPot2=k=>{const p=POTS[k],c=Math.round(p.cost*1.3);if(save.coins<c||potN(k)>=potCap())return;save.coins-=c;save[p.key]=potN(k)+1;SFX.buy();store();showSeaMerchant()};
