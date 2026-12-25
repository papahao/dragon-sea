/* Dragon Sea — v115: friends list that doesn't lose people, and friend requests that wait for the other player */
const FR2K='dragonSea.fr2';
const FR2=(()=>{try{return JSON.parse(localStorage.getItem(FR2K))||{bk:{},out:{},gone:{}}}catch(e){return{bk:{},out:{},gone:{}}}})();FR2.bk=FR2.bk||{};FR2.out=FR2.out||{};FR2.gone=FR2.gone||{};
const fr2Store=()=>{try{localStorage.setItem(FR2K,JSON.stringify(FR2))}catch(e){}};
/* put back friends that vanished by accident (not ones you removed or blocked) */
function fr2Restore(){let n=0;for(const c in FR2.bk){if(!MPS.friends[c]&&!MPS.blocked[c]&&!FR2.gone[c]){MPS.friends[c]={n:FR2.bk[c].n||c};n++}}
 for(const c in MPS.friends)FR2.bk[c]={n:MPS.friends[c].n};try{save.frBk=Object.assign({},FR2.bk)}catch(e){}if(n){mpStore();try{mpRefresh()}catch(e){}}fr2Store();return n}
try{if(save&&save.frBk)for(const c in save.frBk)if(!FR2.bk[c])FR2.bk[c]=save.frBk[c]}catch(e){}
setTimeout(fr2Restore,500);setInterval(fr2Restore,5000);
{const _r=CMD.mpRem;CMD.mpRem=function(c){FR2.gone[c]=1;delete FR2.bk[c];delete FR2.out[c];fr2Store();return _r.apply(this,arguments)}}
{const _b=CMD.mpBlock;CMD.mpBlock=function(c){FR2.gone[c]=1;delete FR2.bk[c];delete FR2.out[c];fr2Store();return _b.apply(this,arguments)}}
{const _a=CMD.mpAcc;CMD.mpAcc=function(c){delete FR2.gone[c];const r=_a.apply(this,arguments);fr2Restore();return r}}
/* friend requests keep trying until the other player is online */
{const _a2=CMD.mpAdd2;CMD.mpAdd2=function(c){const r=_a2.apply(this,arguments);try{if(c&&c!==MPS.code&&!MPS.friends[c]){delete FR2.gone[c];FR2.out[c]=Date.now();fr2Store()}}catch(e){}return r}}
setInterval(()=>{try{if(!MP.on||MP.status!=='online')return;const now=Date.now();for(const c in FR2.out){if(MPS.friends[c]||now-FR2.out[c]>86400000){delete FR2.out[c];fr2Store();continue}mpSend(c,{t:'freq',n:mpName()})}}catch(e){}},20000);
{const _rv=mpRecv;mpRecv=function(code,d){const r=_rv.apply(this,arguments);try{if(d&&d.t==='facc'){delete FR2.out[code];delete FR2.gone[code];fr2Restore()}
  if(d&&d.t==='frem'){FR2.gone[code]=1;delete FR2.bk[code];fr2Store()}
}catch(e){}return r}}
/* after the page refreshes, put everyone back together */
const SESK='dragonSea.sess';
setInterval(()=>{try{if(!MP.on||MP.status!=='online')return;const host=isHost()?MPS.code:MP.host;if(!host)return;localStorage.setItem(SESK,JSON.stringify({h:host,mem:isHost()?Object.keys(MP.members):[],t:Date.now()}))}catch(e){}},3000);
(()=>{let s=null;try{s=JSON.parse(localStorage.getItem(SESK))}catch(e){}if(!s||!s.t||Date.now()-s.t>180000)return;const t0=Date.now();
 const go=()=>{if(Date.now()-t0>20000)return;if(typeof MP==='undefined'||!MP.on||MP.status!=='online'){setTimeout(go,700);return}
  if(s.h===MPS.code){for(const c of s.mem||[])NRC_REC[c]=Date.now();return}
  if(MP.host||isHost()&&Object.keys(MP.members).length)return;if(MPS.blocked[s.h])return;NRC.h=s.h;NRC.t0=Date.now();banner(L('📶 Rejoining…','📶 重新加入中……'),L('Going back to '+fName(s.h)+'\u2019s world','回到 '+fName(s.h)+' 的世界'));rcTry()};setTimeout(go,1500)})();
/* host closing or refreshing the page: try to reconnect for a while instead of leaving at once */
{const _rv2=mpRecv;mpRecv=function(code,d){if(d&&d.t==='bye'&&d.soft&&MP.host===code&&typeof NRC!=='undefined'&&!NRC.h){try{if(MP.conns[code])MP.conns[code].close()}catch(e){}mpGone(code);return}return _rv2.apply(this,arguments)}}
/* friend requests: say when they really arrive, and warn about blocked players who try to reach you */
const FR3={},FR3B={};
function frBlockedTry(code){FR3B[code]=Date.now();if(menu==='social')mpRefresh()}
{const _a=CMD.mpAdd2;CMD.mpAdd2=function(c){c=String(c||'').trim().toUpperCase();const before=!!MPS.friends[c];const _n=notify;let sent=0;notify=function(i,t){if(/Friend request sent/.test(t)){sent=1;return}return _n.apply(this,arguments)};try{_a.call(this,c)}finally{notify=_n}
 if(!sent||before)return;FR3[c]=Date.now();notify('👥',L('Sending friend request…','正在送出好友邀請……'),'#9fe0ff');
 setTimeout(()=>{if(FR3[c]&&!MPS.friends[c]){delete FR3[c];notify('⚠️',L("Couldn't reach them. They may be offline, in single-player, on a different version of the game (Claude vs the website), or the code may be wrong. We'll keep trying for a day.","聯絡不到對方。對方可能不在線上、在單人模式、用的是不同版本的遊戲（Claude 和網站不同），或代碼打錯了。我們會繼續嘗試一天。"),'#ffb08a')}},10000)}}
{const _rv3=mpRecv;mpRecv=function(code,d){try{if(d&&d.t==='freq'&&!MPS.blocked[code])mpSend(code,{t:'frk'});if(d&&(d.t==='frk'||d.t==='facc')&&FR3[code]){delete FR3[code];if(d.t==='frk')notify('✓',L('Friend request delivered! Waiting for them to accept.','好友邀請已送達！等對方接受。'),'#9be15d')}}catch(e){}return _rv3.apply(this,arguments)}}
{const _ss=showSocial;showSocial=function(){_ss.apply(this,arguments);try{const now=Date.now(),L2=Object.keys(FR3B).filter(c=>MPS.blocked[c]&&now-FR3B[c]<600000);if(!L2.length)return;const h=pn.querySelector('h2');if(!h)return;
 h.insertAdjacentHTML('afterend',`<div class="row" style="border-color:#ffb08a"><div><b>⚠️ ${L('Someone you blocked is trying to reach you','你封鎖的人正在嘗試聯絡你')}</b><small>${L2.map(c=>esc(MPS.blocked[c]===1?c:MPS.blocked[c])+' ('+c+')').join(', ')} · ${L('If that\u2019s a friend, unblock them below so their friend request can get through.','如果是朋友，請在下面解除封鎖，好友邀請才能送到。')}</small></div></div>`)}catch(e){console.warn('frwarn',e)}}}
