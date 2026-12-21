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
