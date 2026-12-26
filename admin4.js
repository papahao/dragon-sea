/* v96: admin can teleport players, give max mastery and awakened fruits */
{const _sa=showAdmin;showAdmin=function(){_sa.apply(this,arguments);try{if(ADM.tester)return;const m=document.getElementById('admPmsg');if(!m)return;
 m.insertAdjacentHTML('beforebegin',`<div class="row"><div><b>Teleport</b><small>Bring them to you, or jump to them</small></div><div class="bs"><button class="btn" data-c="admPBring">📍 Bring here</button><button class="btn alt" data-c="admPGoto">🚀 Go to</button></div></div>
 <div class="row"><div><b>Max mastery</b><small>Mastery 100 on everything they own · all skills unlocked</small></div><button class="btn" data-c="admPMast">⭐ Max mastery</button></div>
 <div class="row"><div><b>Awakened fruits</b><small>Dragon, Kitsune and Phoenix — already awakened</small></div><button class="btn" data-c="admPAwk">🌟 Awaken</button></div>`)}catch(e){console.warn(e)}}}
const admPN=c=>(MP.remote[c]&&MP.remote[c].n)||'that player';
Object.assign(CMD,{
 admPBring:()=>{const c=val('admPl');if(!c)return;mpSendTo(c,{t:'ag',k:'tp',x:Math.round(P.x),y:Math.round(P.y),by:myNick()});admPmsg('✅ Brought '+admPN(c)+' to you')},
 admPGoto:()=>{const c=val('admPl'),r=MP.remote[c];if(!r||!isFinite(r.x+r.y)){admPmsg('⚠️ Can\u2019t find where that player is');return}
  if(typeof CR!=='undefined'&&CR)csEnd(false);CMD.close();tpTo(r.x+40,r.y);banner('🚀 '+L('Teleported to ','傳送到 ')+admPN(c),'');burst(P.x,P.y,'#9fe0ff',24,1)},
 admPMast:()=>{const c=val('admPl');if(!c)return;mpSendTo(c,{t:'ag',k:'mast',by:myNick()});admPmsg('✅ Maxed '+admPN(c)+'\u2019s mastery')},
 admPAwk:()=>{const c=val('admPl');if(!c)return;mpSendTo(c,{t:'ag',k:'awk',by:myNick()});admPmsg('✅ Gave '+admPN(c)+' the awakened Dragon, Kitsune and Phoenix fruits')}});
function agGiveFruit(id){if(save.own.includes(id)||save.stored.includes(id)||save.eq.fruit===id)return;if(save.stored.length<storeCap())save.stored.push(id);else pickups.push({k:'fruit',id,x:P.x+24+Math.random()*30,y:P.y+24,cool:1})}
{const _ag=agApply;agApply=function(m){const by=(typeof mpClean==='function'?mpClean(m.by,20):String(m.by||'').slice(0,20))||'Admin';
 if(m.k==='tp'){const x=+m.x,y=+m.y;if(!isFinite(x+y))return;if(MP.duel&&MP.duel.t>0)return;if(typeof CR!=='undefined'&&CR)csEnd(false);if(menu)CMD.close();tpTo(x+40,y);banner('📍 '+L('Admin '+by+' teleported you','管理員 '+by+' 把你傳送過去了'),'');burst(P.x,P.y,'#9fe0ff',24,1);SFX.quest();return}
 if(m.k==='mast'){const ids=new Set([...save.own,...save.stored,...Object.values(save.eq)].filter(k=>k&&ITEMS[k]));ids.forEach(k=>save.mast[k]=100);
  banner('⭐ '+L('Admin '+by+' maxed your mastery!','管理員 '+by+' 把你的熟練度升到最高！'),L('All your skills are unlocked','你的所有技能都解鎖了'));burst(P.x,P.y,'#ffd23a',30,1);SFX.quest();store();return}
 if(m.k==='awk'){['dragon','kitsune','phoenix'].forEach(agGiveFruit);
  save.dawk=1;save.dmode='awk';save.dawkN=4;if(typeof applyDragonMode==='function'){dModeApplied=null;applyDragonMode()}
  save.kawk=1;save.kmode='cosmic';save.kfruit=1;save.kawkN=4;save.pawk=1;save.pawkN=4;
  banner('🌟 '+L('Admin '+by+' gave you awakened fruits!','管理員 '+by+' 給了你覺醒果實！'),L('Dragon, Kitsune and Phoenix — check your bag (I)','龍、九尾狐和鳳凰 —— 打開背包看看（I）'));burst(P.x,P.y,'#ffe9a8',36,1);SFX.quest();store();return}
 return _ag.apply(this,arguments)}}
/* v116: put stat points back to the normal amount for your level (3 per level) */
function stNormal(){const want=3*(Math.max(1,save.lv)-1);let tot=save.pts;for(const k in save.st)tot+=save.st[k];let ex=tot-want;
 if(ex<=0){save.pts+=-ex;return 0}const a=Math.min(save.pts,ex);save.pts-=a;ex-=a;
 while(ex>0){let big=null;for(const k in save.st)if(save.st[k]>0&&(!big||save.st[k]>save.st[big]))big=k;if(!big)break;const t=Math.min(ex,Math.max(1,Math.ceil(save.st[big]-(save.st[big]*.9))));save.st[big]-=t;ex-=t}
 P.hp=Math.min(P.hp,maxHp());store();return tot-want}
CMD.admStNorm=()=>{const n=stNormal();notify('📊',n>0?L(`Stats back to normal for Lv ${save.lv} (${n} extra points removed)`,`屬性已恢復到 Lv ${save.lv} 的正常數量（移除了 ${n} 點）`):L(`Stats are normal for Lv ${save.lv}`,`屬性已是 Lv ${save.lv} 的正常數量`),'#9fe0ff');if(menu==='admin')showAdmin()};
CMD.admPStNorm=()=>{const c=val('admPl');if(!c)return;mpSendTo(c,{t:'ag',k:'stn',by:myNick()});admPmsg('✅ Put '+admPN(c)+'\u2019s stats back to normal')};
{const _ag=agApply;agApply=function(m){if(m&&m.k==='stn'){const by=(typeof mpClean==='function'?mpClean(m.by,20):String(m.by||'').slice(0,20))||'Admin';stNormal();banner('📊 '+L('Admin '+by+' reset your stats to normal','管理員 '+by+' 把你的屬性恢復到正常'),L(`3 points per level · Lv ${save.lv}`,`每級 3 點 · Lv ${save.lv}`));return}return _ag.apply(this,arguments)}}
{const _sa=showAdmin;showAdmin=function(){_sa.apply(this,arguments);try{if(ADM.tester)return;const b=pn.querySelector('[data-c="admPts"]');if(b&&!pn.querySelector('[data-c="admStNorm"]'))b.insertAdjacentHTML('afterend','<button class="btn alt" data-c="admStNorm">📊 Normal stats</button>');
 const m=document.getElementById('admPmsg');if(m&&!pn.querySelector('[data-c="admPStNorm"]'))m.insertAdjacentHTML('beforebegin','<div class="row"><div><b>Normal stats</b><small>Put their stat points back to the normal amount for their level</small></div><button class="btn" data-c="admPStNorm">📊 Normal stats</button></div>')}catch(e){console.warn(e)}}}
/* v128: give another player a chosen sword, gun or fighting style */
CMD.admPGiveW=()=>{const c=val('admPl'),id=val('admPItem');if(!c||!ITEMS[id])return;mpSendTo(c,{t:'ag',k:'gitem',id,by:myNick()});admPmsg('✅ Gave '+ITEMS[id].name+' to '+admPN(c))};
{const _ag=agApply;agApply=function(m){if(m&&m.k==='gitem'){const id=String(m.id||''),it=ITEMS[id];if(!it||!['sword','gun','style'].includes(it.type))return;const by=(typeof mpClean==='function'?mpClean(m.by,20):String(m.by||'').slice(0,20))||'Admin';
 if(!save.own.includes(id))save.own.push(id);store();banner('🎁 '+L('Admin '+by+' gave you','管理員 '+by+' 給了你'),(it.name)+' · '+RAR[it.rar].n);ring(P.x,P.y,90,RAR[it.rar].c,.5);try{SFX.quest()}catch(e){}return}return _ag.apply(this,arguments)}}
{const _sa=showAdmin;showAdmin=function(){_sa.apply(this,arguments);try{if(ADM.tester)return;const m=document.getElementById('admPmsg');if(!m||pn.querySelector('[data-c="admPGiveW"]'))return;
 const nm={sword:'⚔️ Swords',gun:'🔫 Guns',style:'🥋 Fighting styles'};const opts=['sword','gun','style'].map(t=>`<optgroup label="${nm[t]}">`+Object.keys(ITEMS).filter(id=>ITEMS[id].type===t).sort((a,b)=>Object.keys(RAR).indexOf(ITEMS[b].rar)-Object.keys(RAR).indexOf(ITEMS[a].rar)).map(id=>`<option value="${id}">${esc(ITEMS[id].name)} (${RAR[ITEMS[id].rar].n})</option>`).join('')+'</optgroup>').join('');
 m.insertAdjacentHTML('beforebegin',`<div class="row"><div><b>Give a weapon</b><small>A sword, gun or fighting style</small></div><div style="display:flex;gap:6px;flex-wrap:wrap"><select id="admPItem" class="adin">${opts}</select><button class="btn" data-c="admPGiveW">🎁 Give</button></div></div>`)}catch(e){console.warn(e)}}}
/* v130: the player confirms they got the weapon; if no answer, tell the admin why it may have failed */
const AGW={};
{const _g=CMD.admPGiveW;CMD.admPGiveW=function(){const c=val('admPl'),id=val('admPItem');if(!c||!ITEMS[id])return;const k=c+':'+id+':'+Date.now();AGW[c]={id,k};mpSendTo(c,{t:'ag',k:'gitem',id,by:myNick(),ack:k});admPmsg('⏳ Sending '+ITEMS[id].name+' to '+admPN(c)+'…');
 setTimeout(()=>{if(AGW[c]&&AGW[c].k===k){delete AGW[c];admPmsg('⚠️ '+admPN(c)+' didn\u2019t get it. They probably have an old version of the game open: ask them to refresh the page (or reopen the game), then try again.')}},6000)}}
{const _ag=agApply;agApply=function(m){const r=_ag.apply(this,arguments);try{if(m&&m.k==='gitem'&&m.ack&&ITEMS[m.id]&&save.own.includes(m.id)&&m._fr)mpSendTo(m._fr,{t:'agk',ack:String(m.ack).slice(0,80),id:m.id})}catch(e){}return r}}
{const _rv=mpRecv;mpRecv=function(code,d){try{if(d&&d.t==='ag'&&d.k==='gitem'&&!d._fr)d._fr=d.from||code;if(d&&d.t==='agk'){for(const c in AGW)if(AGW[c].k===d.ack){delete AGW[c];admPmsg('✅ '+admPN(c)+' got the '+(ITEMS[d.id]?ITEMS[d.id].name:'item')+'!')}return}}catch(e){}return _rv.apply(this,arguments)}}
