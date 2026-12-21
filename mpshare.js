/* Dragon Sea — v75: admin gives fruits / sets levels of other players · dropped fruits are shared in multiplayer */
const FD_TAKEN={};          // host only: sid -> code of whoever got it first
const fdSid=()=>MPS.code+'-'+Date.now().toString(36)+'-'+Math.floor(Math.random()*1e6).toString(36);
const myNick=()=>typeof mpName==='function'?mpName():(MPS.name||'Pirate');
function fdShare(p){if(!inParty()||!p||!ITEMS[p.id])return;p.sid=fdSid();p.by=myNick();p.byMe=1;mpParty({t:'fd',sid:p.sid,id:p.id,x:Math.round(p.x),y:Math.round(p.y),by:p.by})}
function fdRemove(sid){for(const p of pickups)if(p.sid===sid)p.gone=1;pickups=pickups.filter(p=>!p.gone)}
/* host decides who picked it up first */
function fdClaim(sid,code){if(FD_TAKEN[sid])return;FD_TAKEN[sid]=code;const m={t:'ft',sid,to:code};mpParty(m);fdResult(m)}
function fdResult(m){const p=pickups.find(q=>q.sid===m.sid);if(!p)return;
 if(m.to===MPS.code){if(p.pend){p.pend=0;p.won=1;p.cool=0;_fdFound(p)}}
 else{if(curFruit===p){curFruit=null;if(menu==='fruit'){ov.classList.remove('on');menu=null}}p.gone=1;pickups=pickups.filter(q=>!q.gone);if(D(P.x,P.y,p.x,p.y)<300)text(p.x,p.y-40,'Someone else got it first!','#ff8a7a',13)}}
/* dropping from the bag, or pressing Drop on a picked-up fruit, shares it */
{const _ds=CMD.dropS;CMD.dropS=function(i){const n=pickups.length;_ds.apply(this,arguments);const p=pickups[pickups.length-1];if(pickups.length>n&&p&&p.k==='fruit')fdShare(p)}}
{const _fd=fruitDone;fruitDone=function(keep){const p=curFruit;_fd.apply(this,arguments);if(!p)return;if(keep){const q=pickups.includes(p)?p:pickups[pickups.length-1];if(q&&q.k==='fruit')fdShare(q)}}}
/* picking up a shared fruit asks the host first */
let _fdFound=foundFruit;
foundFruit=function(p){if(p&&p.sid&&!p.won&&inParty()){if(p.pend&&performance.now()-p.pend<3000){p.cool=.5;return}p.pend=performance.now();p.cool=3;text(p.x,p.y-40,'Grabbing…','#ffe9a8',12);
  if(isHost())fdClaim(p.sid,MPS.code);else mpSend(MP.host,{t:'fclaim',sid:p.sid});return}
 return _fdFound.apply(this,arguments)};
/* ---------- admin: give fruit / set level for another player ---------- */
const FRUIT_IDS=()=>Object.keys(ITEMS).filter(k=>ITEMS[k].type==='fruit');
function admPlayers(){return Object.keys(MP.remote||{}).filter(c=>MP.remote[c]).map(c=>[c,(MP.remote[c].n||'Pirate')+(MP.remote[c].lv?' · Lv '+MP.remote[c].lv:'')])}
{const _sa=showAdmin;showAdmin=function(){_sa.apply(this,arguments);try{if(ADM.tester)return;const pl=admPlayers();
 const opts=(a)=>a.map(([v,n])=>`<option value="${esc(v)}">${esc(n)}</option>`).join('');
 pn.insertAdjacentHTML('beforeend',`<h3>👥 Players</h3>${pl.length?`<div class="row"><div><b>Player</b><small>Everyone in your party</small></div><select id="admPl" class="adin">${opts(pl)}</select></div>
  <div class="row"><div><b>Give a fruit</b><small>Goes straight into their bag</small></div><div style="display:flex;gap:6px;flex-wrap:wrap"><select id="admPf" class="adin">${opts(FRUIT_IDS().map(k=>[k,ITEMS[k].name+' ('+RAR[ITEMS[k].rar].n+')']))}</select><button class="btn" data-c="admPGive">Give</button></div></div>
  <div class="row"><div><b>Set their level</b><small>1 – ${LVCAP}</small></div><div style="display:flex;gap:6px"><input id="admPlv" type="number" min="1" max="${LVCAP}" value="1" class="adin sm"><button class="btn" data-c="admPLv">Set level</button></div></div>
  <div class="row"><div><b>Tester access</b><small>Gives them the 🧪 tester panel (no god mode)</small></div><div class="bs"><button class="btn" data-c="admPTst" data-v="1">🧪 Make tester</button><button class="btn alt" data-c="admPTst" data-v="0">Remove tester</button></div></div>
  <div class="row"><div><b>Limitless style</b><small>Admin-only fighting style — they keep it</small></div><button class="btn" data-c="admPLim">✨ Give Limitless style</button></div>
  <p class="mut" id="admPmsg"></p>`:'<p class="mut">No other players in your party right now. Join or host a multiplayer game first.</p>'}`)}catch(e){console.warn(e)}}}
const admPmsg=t=>{const e=document.getElementById('admPmsg');if(e)e.textContent=t};
Object.assign(CMD,{
 admPGive:()=>{const c=val('admPl'),f=val('admPf');if(!c||!ITEMS[f])return;mpSendTo(c,{t:'ag',k:'fruit',id:f,by:myNick()});admPmsg('✅ Sent the '+ITEMS[f].name+' to '+((MP.remote[c]&&MP.remote[c].n)||'that player'))},
 admPTst:v=>{const c=val('admPl');if(!c)return;const on=v==='1'||v===1;mpSendTo(c,{t:'ag',k:'tester',v:on?1:0,by:myNick()});admPmsg((on?'✅ Made ':'✅ Removed tester from ')+((MP.remote[c]&&MP.remote[c].n)||'that player')+(on?' a tester':''))},
 admPLim:()=>{const c=val('admPl');if(!c)return;mpSendTo(c,{t:'ag',k:'lim',by:myNick()});admPmsg('✅ Gave the Limitless style to '+((MP.remote[c]&&MP.remote[c].n)||'that player'))},
 admPLv:()=>{const c=val('admPl'),v=Math.round(+val('admPlv')||0);if(!c||!(v>=1))return;mpSendTo(c,{t:'ag',k:'lv',v:Math.min(LVCAP,v),by:myNick()});admPmsg('✅ Set '+((MP.remote[c]&&MP.remote[c].n)||'that player')+'\u2019s level to '+Math.min(LVCAP,v))}});
function agApply(m){const by=(typeof mpClean==='function'?mpClean(m.by,20):String(m.by||'').slice(0,20))||'Admin';
 if(m.k==='fruit'&&ITEMS[m.id]&&ITEMS[m.id].type==='fruit'){if(save.stored.length<storeCap()){save.stored.push(m.id);banner('🎁 Admin '+by+' gave you a fruit!',ITEMS[m.id].name+' — check your bag (I)')}else{pickups.push({k:'fruit',id:m.id,x:P.x+24,y:P.y+24,cool:1});banner('🎁 Admin '+by+' gave you a fruit!',ITEMS[m.id].name+' — your bag is full, it\u2019s at your feet')}
  burst(P.x,P.y,RAR[ITEMS[m.id].rar].c,24,1);SFX.quest();store()}
 else if(m.k==='tester'){save.isTester=m.v?1:0;if(!m.v&&!ADM.on){ADM.tester=0;if(menu==='tester')CMD.close()}if(m.v)ADM.god=ADM.on?ADM.god:0;banner(m.v?'🧪 Admin '+by+' made you a tester!':'🧪 Admin '+by+' removed your tester access',m.v?'Press the 🧪 Tester button on your screen':'');SFX.quest();store()}
 else if(m.k==='lim'){if(!save.own.includes('limitless'))save.own.push('limitless');save.limAdm=1;banner('✨ Admin '+by+' gave you the Limitless fighting style!','Find it in your Bag → Gear');burst(P.x,P.y,'#9fe0ff',30,1);SFX.quest();store()}
 else if(m.k==='lv'){const v=Math.max(1,Math.min(LVCAP,Math.round(+m.v||1))),o=save.lv;save.lv=v;save.xp=0;if(v>o)save.pts+=3*(v-o);P.hp=maxHp();banner('⭐ Admin '+by+' set your level to '+v,'');burst(P.x,P.y,'#ffd23a',24,1);SFX.quest();store()}}
/* ---------- receiving ---------- */
{const _rv=mpRecv;mpRecv=function(code,d){try{
 if(d&&d.t==='pb'&&d.m&&(d.m.t==='fd'||d.m.t==='ft')){if(isHost()&&MP.members[code])mpBroadcast({t:'pb',fr:code,m:d.m},code);else if(!isHost()&&MP.host!==code)return;const m=d.m;
  if(m.t==='fd'){if(!ITEMS[m.id]||ITEMS[m.id].type!=='fruit'||pickups.some(p=>p.sid===m.sid))return;const x=+m.x,y=+m.y;if(!isFinite(x+y))return;pickups.push({k:'fruit',id:m.id,x,y,cool:1,sid:String(m.sid).slice(0,60),by:(typeof mpClean==='function'?mpClean(m.by,20):String(m.by||'').slice(0,20))});if(D(P.x,P.y,x,y)<1200)text(x,y-40,'🍎 Fruit dropped!','#ffe9a8',13)}
  else fdResult(m);return}
 if(d&&d.t==='fclaim'){if(isHost()&&MP.members[code])fdClaim(String(d.sid),code);return}
 if(d&&d.t==='ag'){agApply(d);return}}catch(e){console.warn(e)}return _rv.apply(this,arguments)}}
/* label over shared fruits */
{const _dP=drawP;drawP=function(){_dP.apply(this,arguments);try{for(const p of pickups)if(p.sid&&p.by&&vis(p.x,p.y))label(p.x,p.y-44,(p.byMe?'You dropped this':'Dropped by '+p.by),'#ffe9a8',11)}catch(e){}}}

/* v77: EVERY fruit on the ground is shared in multiplayer (world spawns, boss drops, sea drops…) — first to grab it gets it */
function fdShareNat(p){if(!inParty()||!p||!ITEMS[p.id])return;p.sid=fdSid();p.by=myNick();p.byMe=1;p.nat=1;mpParty({t:'fd',sid:p.sid,id:p.id,x:Math.round(p.x),y:Math.round(p.y),by:p.by,nat:1})}
let fdAnn=0,fdWasParty=false;
{const _u=update;update=function(dt){_u(dt);try{const on=inParty();
 if(on){for(const p of pickups)if(p.k==='fruit'&&!p.sid&&!p.gone&&ITEMS[p.id])fdShareNat(p);
  fdAnn-=dt;if(fdAnn<=0){fdAnn=8;for(const p of pickups)if(p.sid&&p.byMe&&!p.gone&&!p.pend)mpParty({t:'fd',sid:p.sid,id:p.id,x:Math.round(p.x),y:Math.round(p.y),by:p.by,nat:p.nat?1:0})}}
 else if(fdWasParty){pickups=pickups.filter(p=>!p.sid||p.byMe);for(const p of pickups)if(p.sid){delete p.sid;p.byMe=0}}
 fdWasParty=on}catch(e){}}}
/* natural spawns don't get a "Dropped by" label */
{const _rv2=mpRecv;mpRecv=function(code,d){const r=_rv2.apply(this,arguments);try{if(d&&d.t==='pb'&&d.m&&d.m.t==='fd'&&d.m.nat){const p=pickups.find(q=>q.sid===String(d.m.sid).slice(0,60));if(p)p.nat=1}}catch(e){}return r}}
{const _dP2=drawP;drawP=function(){const hold=[];for(const p of pickups)if(p.nat&&p.by){hold.push([p,p.by]);p.by=''}try{_dP2.apply(this,arguments)}finally{for(const[p,b]of hold)p.by=b}}}
