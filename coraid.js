/* Dragon Sea — v110: raid together, stay connected, graphics setting covers the new details */
/* ---------- graphics: Low turns off the new map details, Medium keeps the lighter ones ---------- */
setInterval(()=>{try{const q=typeof STG==='object'&&STG.q||'high';STG2.hq=q!=='low';STG2.lite=q==='medium'}catch(e){}},500);
/* ---------- stay connected: try to get back into your friend's world instead of dropping out ---------- */
const NRC={h:null,t0:0,tm:null};let NRC_G=null;
{const _g=mpGone;NRC_G=_g;mpGone=function(code){if(MP.host===code&&MP.on&&!NRC.h){NRC.h=code;NRC.t0=Date.now();MP.status='reconnecting';delete MP.conns[code];banner(L('📶 Connection lost','📶 連線中斷'),L('Reconnecting to '+fName(code)+'\u2019s world…','正在重新連到 '+fName(code)+' 的世界……'));rcTry();return}
  if(NRC.h===code)return;if(MP.members[code])NRC_REC[code]=Date.now();return _g.apply(this,arguments)}}
function rcTry(){clearTimeout(NRC.tm);if(!NRC.h)return;const h=NRC.h;if(Date.now()-NRC.t0>45000){NRC.h=null;MP.status='online';try{NRC_G(h)}catch(e){}mpSys(L('Could not reconnect to '+fName(h)+'\u2019s world','無法重新連到 '+fName(h)+' 的世界'));return}
 try{if(MP.peer&&MP.peer.disconnected)MP.peer.reconnect()}catch(e){}try{delete MP.conns[h];mpSend(h,{t:'join',n:mpName(),re:1})}catch(e){}NRC.tm=setTimeout(rcTry,3000)}
const NRC_REC={};
{const _r=mpRecv;mpRecv=function(code,d){if(d&&d.t==='join'&&d.re&&isHost()&&NRC_REC[code]&&Date.now()-NRC_REC[code]<90000&&!MPS.friends[code]&&!MP.members[code]){MPS.friends[code]={n:mpClean(d.n,14)};try{return _r.apply(this,arguments)}finally{delete MPS.friends[code]}}
  if(d&&d.t==='wel'&&NRC.h===code){clearTimeout(NRC.tm);NRC.h=null;MP.status='online';d=Object.assign({},d);delete d.x;delete d.y;const r=_r.call(this,code,d);banner(L('📶 Reconnected','📶 已重新連線'),L('Back in '+fName(code)+'\u2019s world','回到 '+fName(code)+' 的世界'));return r}
  if(d&&d.t==='bye'&&NRC.h===code){clearTimeout(NRC.tm);NRC.h=null;MP.host=code}
  if(d&&d.t==='png')return;
  return _r.apply(this,arguments)}}
{const _lv=CMD.mpLeave;CMD.mpLeave=function(){clearTimeout(NRC.tm);NRC.h=null;return _lv.apply(this,arguments)}}
/* keep connections awake */
setInterval(()=>{try{if(!MP.on)return;const ping={t:'png'};for(const c in MP.conns){const k=MP.conns[c];if(k&&k.open)k.send(ping)}}catch(e){}},4000);
/* ---------- raid together ---------- */
let COQ=[],COT=0;
const coOn=()=>RAID&&RAID.co&&typeof inParty==='function'&&inParty();
const coScale=n=>1+.6*Math.max(0,n-1);
function coTag(){if(!RAID)return;RAID.list.forEach((m,i)=>{m.rid=RAID.stage+':'+i;m.coBase=m.coBase||m.max;if(RAID.co){const f=coScale(RAID.co.n);m.max=Math.round(m.coBase*f);m.hp=m.max}})}
function coRescale(){if(!RAID)return;const f=coScale(RAID.co.n);for(const m of RAID.list){if(m.dead||!m.coBase)continue;const r=m.hp/m.max;m.max=Math.round(m.coBase*f);m.hp=Math.max(1,Math.round(m.max*r))}}
{const _w=raidWave;raidWave=function(w){const r=_w.apply(this,arguments);try{if(RAID&&inParty()){const base=(RAID.d.waves[w]||[]).reduce((a,x)=>a+(x[1]|0),0);if(RAID.list.length>base){for(const m of RAID.list.slice(base)){m.dead=1;m.resp=999}RAID.list=RAID.list.slice(0,base);if(RAID.dummy&&!RAID.dummy.multi){RAID.dummy.hp=base;RAID.dummy.max=base}}}}catch(e){}coTag();return r}}
{const _b=raidBoss;raidBoss=function(){const r=_b.apply(this,arguments);coTag();if(coOn()&&cine&&cine.k==='intro'){/* no pause in a party raid */}return r}}
{const _s=raidStart;raidStart=function(force,k){const had=!!RAID;const r=_s.apply(this,arguments);if(!had&&RAID&&!RAID.co&&inParty()&&!COJ){const id=MPS.code+'-'+Date.now().toString(36);RAID.co={id,lead:MPS.code,n:1,k:k||'sky'};mpParty({t:'rinv',id,k:k||'sky',n:mpName(),lv:save.lv,echo:k==='echo'?{waves:RDEF.echo.waves,b1:RDEF.echo.b1,b2:RDEF.echo.b2}:undefined});banner(RAID.d.name,L('Your party was invited to join!','已邀請隊友一起加入！'))}return r}}
let COJ=null;
function coJoin(inv){if(RAID||arena||MP.duel){notify('⚠️',L('Finish your fight first','先完成目前的戰鬥'),'#ff8a7a');return}COJ=inv;if(inv.k==='echo'&&typeof echoPresetOk==='function'&&echoPresetOk(inv.echo))ECHO_PRESET=inv.echo;try{raidStart(false,inv.k)}finally{if(typeof ECHO_PRESET!=='undefined')ECHO_PRESET=null}const ok=!!RAID;COJ=null;
 if(!ok)return;RAID.co={id:inv.id,lead:inv.fr,n:inv.n2||2,k:inv.k};coTag();mpParty({t:'racc',id:inv.id,n:mpName()});banner(RAID.d.name,L('Joined '+inv.nm+'\u2019s raid','已加入 '+inv.nm+' 的突襲'))}
const COINV={};
CMD.coJoin=(id)=>{const inv=COINV[id||Object.keys(COINV).pop()];if(!inv||Date.now()-inv.t>20000){notify('⏱️',L('That raid invite expired','突襲邀請已過期'),'#ff8a7a');return}delete COINV[inv.id];coJoin(inv);try{document.querySelectorAll('.coinv').forEach(e=>e.closest('.toast')?e.closest('.toast').remove():e.remove())}catch(e){}};
/* share damage on raid enemies */
{const _dd=dealDmg;dealDmg=function(m,dmg,a,kb,eff,src){const h0=m&&m.hp;const r=_dd.apply(this,arguments);try{if(m&&m.rid&&coOn()&&!(src&&src.co)&&h0>m.hp){COQ.push([m.rid,(h0-Math.max(0,m.hp))/m.max])}}catch(e){}return r}}
{const _uf=upFx;upFx=function(dt){_uf.apply(this,arguments);if(!coOn())return;COT-=dt;
  if(COT<=0){COT=.12;if(COQ.length){const agg={};for(const[k,d]of COQ)agg[k]=(agg[k]||0)+d;COQ=[];mpParty({t:'rdmg',id:RAID.co.id,f:1,h:Object.entries(agg).map(([k,v])=>[k,+v.toFixed(6)])})}
   if(RAID.co.lead===MPS.code&&(RAID.coSyncT=(RAID.coSyncT||0)-.12)<=0){RAID.coSyncT=2;mpParty({t:'rsync',id:RAID.co.id,st:RAID.stage,n:RAID.co.n,hp:RAID.list.map(m=>[m.rid,m.dead?0:+(m.hp/m.max).toFixed(4)])})}}
  if(RAID.coWant>RAID.stage&&!RAID.won&&RAID.next<=0&&!cine){for(const m of RAID.list){m.dead=1;m.resp=999}}}}
function coDamage(h,frac){if(!RAID)return;for(const[rid,d0]of h){const m0=RAID.list.find(x=>x.rid===rid&&!x.dead);const d=frac&&m0?Math.min(1,+d0)*m0.max:+d0;if(!(d>0))continue;const m=RAID.list.find(x=>x.rid===rid&&!x.dead);if(!m)continue;m.aggro=1;if(d>=m.hp-Math.max(1,m.max*.004))dealDmg(m,m.hp*4+50,0,0,{},{id:'combat',co:1,remote:1});else m.hp-=d}}
{const _r=mpRecv;mpRecv=function(code,d){const r=_r.apply(this,arguments);try{if(!d||d.t!=='pb'||!d.m)return r;const m=d.m,fr=String(d.fr||code).slice(0,12);if(fr===MPS.code)return r;
   if(m.t==='rinv'&&RDEF[m.k]&&!RAID){const id=String(m.id).slice(0,40);COINV[id]={id,k:m.k,fr,nm:mpClean(m.n,14),t:Date.now(),echo:m.echo};const nm=esc(COINV[id].nm),rn=esc(RDEF[m.k].name);
    mpToast(`⚔️ <b>${nm}</b> ${L('started','開始了')} <b>${rn}</b>!<div class="acts coinv"><button class="btn" data-c="coJoin" data-v="${esc(id)}">${L('Join raid','加入突襲')}</button><button class="btn alt" data-c="coDecline" data-v="${esc(id)}">${L('Decline','拒絕')}</button></div>`,20000,'rinv');try{SFX.quest()}catch(e){}}
   else if(RAID&&RAID.co&&m.id===RAID.co.id){
    if(m.t==='racc'){RAID.co.n++;coRescale();text(P.x,P.y-70,'+ '+mpClean(m.n,14),'#7dffc8',16);if(RAID.co.lead===MPS.code)mpParty({t:'rsync',id:RAID.co.id,st:RAID.stage,n:RAID.co.n,hp:RAID.list.map(x=>[x.rid,x.dead?0:+(x.hp/x.max).toFixed(4)])})}
    else if(m.t==='rdmg'&&Array.isArray(m.h))coDamage(m.h.slice(0,40),!!m.f);
    else if(m.t==='rsync'){const n=Math.max(1,Math.min(8,m.n|0));if(n!==RAID.co.n){RAID.co.n=n;coRescale()}const st=m.st|0;if(st>RAID.stage)RAID.coWant=st;
     if(st===RAID.stage&&Array.isArray(m.hp))for(const[rid,f]of m.hp.slice(0,40)){const x=RAID.list.find(q=>q.rid===rid&&!q.dead);if(!x)continue;const want=Math.round(+f*x.max);if(+f===0)dealDmg(x,x.hp+5,0,0,{},{id:'combat',co:1,remote:1});else if(want<x.hp)x.hp=Math.max(1,want)}}}}catch(e){console.warn(e)}return r}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-c="coJoin"]');if(b){e.stopPropagation();e.preventDefault();CMD.coJoin(b.dataset.v)}},true);

CMD.coDecline=id=>{delete COINV[id]};
