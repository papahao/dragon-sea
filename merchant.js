/* Dragon Sea v22 — Palm Cove merchant stall: storage upgrades, rotating fruit stock, selling, daily deal */
const ST_CAPS=[3,5,8,12,16],ST_COST=[15000,40000,90000,200000];
function storeCap(){return ST_CAPS[Math.min(ST_CAPS.length-1,save.stUp||0)]}
const STALL=(()=>{const p=ptOn(IS[0],0,-.6,.55);return{x:p.x,y:p.y}})();
const SELL_GEAR={common:400,rare:1500,legendary:6000,mythic:20000},SELL_FRUIT={common:800,rare:3000,legendary:10000,mythic:30000};
const STOCK_MS=15*60*1000;
function srand(seed){let s=seed%2147483647;if(s<=0)s+=2147483646;return()=>(s=s*16807%2147483647)/2147483647}
function stallStock(){const win=Math.floor(Date.now()/STOCK_MS),r=srand(win*97+13),pool=FRUITS.slice(),out=[];while(out.length<3&&pool.length){const i=Math.floor(r()*pool.length),id=pool.splice(i,1)[0];if(ITEMS[id].rar==='mythic'&&r()<.6)continue;out.push(id)}
 return{win,ids:out,left:STOCK_MS-(Date.now()%STOCK_MS)}}
const fruitPrice=id=>Math.round((FRUIT_PRICE[ITEMS[id].rar]||5000)*(ITEMS[id].rar==='mythic'?1.6:1.25)/100)*100;
const DEALS=[{k:'pot',n:'Fill your potion bag, half price',ic:'🧪',cost:100},{k:'spin',n:'Gacha spin, 50% off',ic:'🎰'},{k:'box',n:'Mystery fruit box, 40% off',ic:'🎁'}];
function dailyDeal(){const day=Math.floor((Date.now()+8*3600000)/86400000),d=DEALS[day%DEALS.length];const cost=d.k==='pot'?100:d.k==='spin'?Math.round(gachaCost()/2):Math.round(boxCost()*.6);return{day,...d,cost,used:save.dealDay===day}}
const fmtT=ms=>{const s=Math.ceil(ms/1000);return`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`};
let stallTab='buy';
function showStall(){if(!menu&&inCombat()){combatDeny();return}const st=stallStock(),dl=dailyDeal(),cap=storeCap(),up=save.stUp||0,nextCost=ST_COST[up];
 const tabs=`<div class="tabs">${[['buy','🛒 Buy'],['sell','💰 Sell'],['store','🍎 Storage']].map(([k,n])=>`<button class="tab ${stallTab===k?'on':''}" data-c="stTab" data-v="${k}">${n}</button>`).join('')}</div>`;
 let body='';
 if(stallTab==='buy'){body=`<h3>Fruit stock <small class="mut">new stock in ${fmtT(st.left)}</small></h3>`+st.ids.map(id=>{const it=ITEMS[id],c=fruitPrice(id),bought=(save.stBought||{})[st.win+id];return`<div class="row">${ic(id)}<div><b style="color:${RAR[it.rar].c}">${esc(it.name)}</b><small>${RAR[it.rar].n} fruit${it.moves?` · ${it.moves} moves`:''}</small></div><button class="btn" data-c="stBuy" data-v="${id}" ${bought||save.coins<c?'disabled':''}>${bought?'Sold out':c.toLocaleString()+' coins'}</button></div>`}).join('')+
  `<h3>Daily deal <small class="mut">changes every day</small></h3><div class="row"><span class="ic" style="--c:#ffd23a;--r:#ff8a3a;display:inline-flex;align-items:center;justify-content:center;font-size:18px">${dl.ic}</span><div><b>${dl.n}</b><small>One per day.</small></div><button class="btn" data-c="stDeal" ${dl.used||save.coins<dl.cost?'disabled':''}>${dl.used?'Claimed today':dl.cost.toLocaleString()+' coins'}</button></div>`}
 else if(stallTab==='sell'){const gear=save.own.filter(id=>ITEMS[id]&&!['style','sword','gun'].includes(ITEMS[id].type)&&!Object.values(save.eq).includes(id)),fr=(save.stored||[]).map((id,i)=>[id,i]);
  body=`<p class="mut">${L('Sell fruits you stored. Swords, guns and fighting styles can\'t be sold.','可以賣掉儲存的果實。劍、槍和格鬥流派不能賣。')}</p>`+(gear.length?`<h3>Gear</h3>`+gear.map(id=>{const it=ITEMS[id],c=SELL_GEAR[it.rar]||400;return`<div class="row">${ic(id)}<div><b style="color:${RAR[it.rar].c}">${esc(it.name)}</b><small>${RAR[it.rar].n} ${CAT[it.type]}</small></div><button class="btn alt" data-c="stSellG" data-v="${id}">Sell ${c.toLocaleString()}</button></div>`}).join(''):'')+
  (fr.length?`<h3>Stored fruits</h3>`+fr.map(([id,i])=>{const it=ITEMS[id],c=SELL_FRUIT[it.rar]||800;return`<div class="row">${ic(id)}<div><b style="color:${RAR[it.rar].c}">${esc(it.name)}</b><small>${RAR[it.rar].n} fruit</small></div><button class="btn alt" data-c="stSellF" data-v="${i}">Sell ${c.toLocaleString()}</button></div>`}).join(''):'')+(!gear.length&&!fr.length?'<p>Nothing to sell right now.</p>':'')}
 else{body=`<h3>Fruit storage: ${(save.stored||[]).length} / ${cap}</h3><div style="height:10px;border-radius:5px;background:#0006;overflow:hidden;margin:4px 0 8px"><div style="height:100%;width:${Math.min(100,(save.stored||[]).length/cap*100)}%;background:#7dffc8"></div></div><p class="mut">Upgrade to store more fruits at once.</p>`+
  ST_CAPS.map((c,i)=>`<div class="row"><span class="ic" style="--c:${i<=up?'#7dffc8':'#4a5a6a'};--r:#f6ead0;display:inline-flex;align-items:center;justify-content:center;font-weight:800">${c}</span><div><b>${c} fruit slots</b><small>${i===0?'Starting size':i<=up?'Unlocked':'Upgrade '+i}</small></div>${i===up+1?`<button class="btn" data-c="stUpg" ${save.coins<nextCost?'disabled':''}>${nextCost.toLocaleString()} coins</button>`:i<=up?'<b style="color:#7dffc8">✔</b>':''}</div>`).join('')}
 open(`<h2>🛒 Merchant Mari's Stall</h2><p>"Fresh fruit, fair prices, and I buy junk too!" You have <b class="gold">${save.coins.toLocaleString()} coins</b>.</p>${tabs}${body}<div class="acts"><button class="btn alt" data-c="close">Leave</button></div>`,'stall')}
const STALL_CMD={stTab:v=>{stallTab=v;showStall()},
 stBuy:id=>{const st=stallStock();if(!st.ids.includes(id))return showStall();const c=fruitPrice(id);save.stBought=save.stBought||{};if(save.coins<c||save.stBought[st.win+id])return;save.coins-=c;save.stBought[st.win+id]=1;for(const k in save.stBought)if(+k.match(/^\d+/)[0]<st.win)delete save.stBought[k];SFX.quest();closeOv();foundFruit({k:'fruit',id,x:P.x,y:P.y,cool:0});store()},
 stDeal:()=>{const d=dailyDeal();if(d.used||save.coins<d.cost)return;save.coins-=d.cost;save.dealDay=d.day;store();
  if(d.k==='pot'){save.pot=Math.max(save.pot||0,5);text(P.x,P.y-50,'Potion bag filled','#ff8a7a',16);showStall()}else{const id=d.k==='spin'?rollGacha():rollFruit(1);closeOv();SFX.lvl();banner(RAR[ITEMS[id].rar].n+'!','You got the '+ITEMS[id].name);foundFruit({k:'fruit',id,x:P.x,y:P.y,cool:0})}},
 stSellG:id=>{if(!save.own.includes(id)||Object.values(save.eq).includes(id)||!ITEMS[id]||['style','sword','gun'].includes(ITEMS[id].type))return;const c=SELL_GEAR[ITEMS[id].rar]||400;save.own=save.own.filter(x=>x!==id);save.coins+=c;SFX.coin&&SFX.coin();text(P.x,P.y-50,'+'+c.toLocaleString()+' coins','#f2c14e',16);store();showStall()},
 stSellF:v=>{const i=+v,id=(save.stored||[])[i];if(!id)return;const c=SELL_FRUIT[ITEMS[id].rar]||800;save.stored.splice(i,1);save.coins+=c;text(P.x,P.y-50,'+'+c.toLocaleString()+' coins','#f2c14e',16);store();showStall()},
 stUpg:()=>{const up=save.stUp||0,c=ST_COST[up];if(c===undefined||save.coins<c)return;save.coins-=c;save.stUp=up+1;SFX.lvl();banner('Storage upgraded!',`You can now store ${storeCap()} fruits`);store();showStall()}};
/* stall interaction + drawing */
const _secNear22=secretNear;secretNear=function(c){_secNear22(c);if(!P.sail&&!P.dead&&D(P.x,P.y,STALL.x,STALL.y)<90)c.unshift({k:'stall',label:'Shop at Mari\'s Stall',s:'Shop'})};
const _secAct22=secretAct;secretAct=function(n){if(n.k==='stall'){showStall();return 1}return _secAct22(n)};
function drawStall(x,y){shd(x,y+18,56,12);g.fillStyle='#7a5a3a';g.fillRect(x-46,y-6,92,24);g.fillStyle='#5a3a1e';g.fillRect(x-46,y+14,92,5);for(const sx of[-44,40])g.fillRect(x+sx,y-62,5,60);
 for(let i=0;i<6;i++){g.fillStyle=i%2?'#f6ead0':'#e0413a';g.beginPath();g.moveTo(x-52+i*17.4,y-60);g.lineTo(x-52+(i+1)*17.4,y-60);g.lineTo(x-52+(i+1)*17.4,y-48);g.quadraticCurveTo(x-52+(i+.5)*17.4,y-42,x-52+i*17.4,y-48);g.closePath();g.fill()}
 const st=stallStock();st.ids.forEach((id,i)=>{const fx=x-28+i*28,fy=y-14+Math.sin(T*2+i)*1.5;fruitModel(fx,fy,8,id,T)});
 C(x+56,y+2,9,'#f2c79a');g.fillStyle='#3a7ad8';g.beginPath();g.moveTo(x+44,y+20);g.lineTo(x+56,y+8);g.lineTo(x+68,y+20);g.fill();g.fillStyle='#c0281a';g.beginPath();g.arc(x+56,y-3,10,Math.PI,0);g.fill();C(x+53,y+1,1.3,'#222');C(x+59,y+1,1.3,'#222');
 label(x,y-72,"Mari's Stall",'#ffd23a',12);if(!stallStock().ids.every(id=>(save.stBought||{})[st.win+id]))label(x+56,y-24,'$','#ffd23a',16)}
const _drawSec22=drawSecrets;drawSecrets=function(){_drawSec22();if(vis(STALL.x,STALL.y,200))drawStall(STALL.x,STALL.y)};
