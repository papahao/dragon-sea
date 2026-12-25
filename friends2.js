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
