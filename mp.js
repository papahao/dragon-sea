/* Dragon Sea — v45 multiplayer: friends (join any time), party worlds, chat, duels. Peer-to-peer via PeerJS. */
const MPK='dragonSea.mp',MP_MAX=8;
let MPS=(()=>{try{return JSON.parse(localStorage.getItem(MPK))||{}}catch(e){return{}}})();
const mpStore=()=>{try{localStorage.setItem(MPK,JSON.stringify(MPS))}catch(e){}};
if(!MPS.code){const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';MPS.code=Array.from({length:6},()=>A[Math.random()*A.length|0]).join('');mpStore()}
MPS.friends=MPS.friends||{};MPS.blocked=MPS.blocked||{};MPS.w=MPS.w||0;MPS.l=MPS.l||0;if(!MPS.mode)MPS.mode='sp';
const MP={on:0,peer:null,conns:{},host:null,members:{},remote:{},status:'off',err:'',fInfo:{},log:[],duel:null,reqs:{},dmTo:null,sendT:0,pingT:0,pend:{}};
window.PVPG=null;
const PID=c=>'dsea5-'+c;

/* ---------- kid-safe text ---------- */
const MP_BAD=['fuck','fuk','shit','bitch','asshole','dick','pussy','cunt','nigger','nigga','faggot','slut','whore','bastard','retard','porn','sexy','kill yourself','kys','penis','vagina','boobs','幹你','幹','靠北','操你','操','屌','雞掰','機掰','婊','智障','白痴','白癡','去死','他媽','你媽','靠杯'];
function mpClean(s,max){s=String(s||'').replace(/[\u0000-\u001f​-‏]/g,'').slice(0,max||80);
 s=s.replace(/https?:\/\/\S+|www\.\S+|\S+@\S+\.\S+/gi,'***').replace(/\d[\d\s\-.]{5,}\d/g,'***');
 for(const w of MP_BAD){const re=new RegExp(w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').split('').join('[\\s._*-]*'),'gi');s=s.replace(re,m=>'*'.repeat(m.length))}return s.trim()}
const mpName=()=>MPS.name||('Pirate-'+MPS.code.slice(0,3));
const fName=c=>(MPS.friends[c]&&MPS.friends[c].n)||(MP.fInfo[c]&&MP.fInfo[c].n)||(MP.remote[c]&&MP.remote[c].n)||(MP.members[c]&&MP.members[c].n)||c;
const fOnline=c=>{const f=MP.fInfo[c];return !!(f&&performance.now()-f.t<25000&&MP.conns[c]&&MP.conns[c].open)};
const isHost=()=>!MP.host;

/* ---------- DOM: chat, toasts, menu buttons, credit ---------- */
document.head.insertAdjacentHTML('beforeend',`<style>
#mpc{position:absolute;left:12px;top:46%;width:min(330px,46vw);z-index:4;pointer-events:none;display:none;font:700 13px/1.35 Nunito,sans-serif}
body.mp #mpc{display:block}body.cin #mpc,body.cin #mpt{display:none!important}
#mpl div{background:#061a29b3;border-radius:8px;padding:3px 8px;margin-top:3px;text-shadow:0 1px 2px #000;transition:opacity .6s;word-wrap:break-word}
#mpl div b{color:var(--gold)}#mpl div.dm b{color:#d9a6ff}#mpl div.sys{color:#9fe0ff;font-style:italic}
#mpf{display:none;margin-top:6px;pointer-events:auto;gap:6px}#mpf.on{display:flex}
#mpi{flex:1;font:700 15px Nunito,sans-serif;min-height:40px;padding:0 10px;border-radius:10px;border:2px solid var(--gold);background:#1a0f08ee;color:#f6ead0;-webkit-user-select:text;user-select:text}
#mpf .btn{min-height:40px}
#mpt{position:absolute;left:50%;top:70px;transform:translateX(-50%);z-index:6;display:flex;flex-direction:column;gap:8px;width:min(420px,92vw)}
#mpt .tst{background:linear-gradient(#4a2e1a,#2e1c0f);border:2px solid var(--gold);border-radius:12px;padding:10px 12px;box-shadow:0 8px 30px #000a;font:700 14px Nunito,sans-serif}
#mpt .tst .acts{margin-top:8px}
html body #menu .mpOnly{display:none;order:5}html body.mp #menu .mpOnly{display:flex}
header h1{flex:none}header .cred{flex:none;font:800 12px Nunito,sans-serif;color:#f6ead0;opacity:.85;white-space:nowrap;padding:3px 10px;border:1px solid #f2c14e66;border-radius:12px}
body.touch header h1{flex:none}header .cred{flex:none;margin-left:auto}
.pn .credit{font:800 15px Nunito,sans-serif;color:#ffd98a;margin:-2px 0 12px}
.fcode{font:800 26px/1 Nunito,sans-serif;letter-spacing:4px;color:var(--gold);background:#0005;border-radius:10px;padding:8px 14px;display:inline-block;-webkit-user-select:all;user-select:all}
.dot{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:6px;background:#777;vertical-align:middle}.dot.on{background:#7dff8a;box-shadow:0 0 6px #7dff8a}
</style>`);
document.getElementById('wrap').insertAdjacentHTML('beforeend','<div id="mpc"><div id="mpl"></div><form id="mpf" autocomplete="off"><input id="mpi" maxlength="80" enterkeyhint="send" placeholder="Say something nice…"><button class="btn" type="submit">Send</button></form></div><div id="mpt"></div>');
document.getElementById('menu').insertAdjacentHTML('beforeend','<button data-c="social" class="mpOnly" title="Friends"><i>👥</i><span>Friends</span></button><button data-c="mpChat" class="mpOnly" title="Chat"><i>💬</i><span>Chat</span></button>');
document.querySelector('header h1').insertAdjacentHTML('afterend','<span class="cred">Made by Ethan from 502</span>');
const mpl=document.getElementById('mpl'),mpf=document.getElementById('mpf'),mpi=document.getElementById('mpi'),mpt=document.getElementById('mpt');
for(const ev of['keydown','keyup','keypress'])mpi.addEventListener(ev,e=>{e.stopPropagation();if(ev==='keydown'&&e.key==='Escape'){mpCloseChat()}});
for(const ev of['touchstart','touchend','mousedown','click'])document.getElementById('mpc').addEventListener(ev,e=>e.stopPropagation());
mpf.addEventListener('submit',e=>{e.preventDefault();const t=mpi.value;mpi.value='';mpSay(t);mpCloseChat()});
function mpOpenChat(to){if(!MP.on)return;if(MPS.chatOff){mpSys('Chat is turned off. Turn it on in 👥 Friends.');return}MP.dmTo=to||null;mpi.placeholder=to?'Message to '+fName(to)+'…':'Say something to your party…';for(const k in K)K[k]=0;mpf.classList.add('on');setTimeout(()=>mpi.focus(),20)}
function mpCloseChat(){mpf.classList.remove('on');mpi.blur();MP.dmTo=null}
addEventListener('keydown',e=>{if(e.key==='Enter'&&MP.on&&gameOn&&!isOpen()&&!cine&&document.activeElement!==mpi){e.preventDefault();mpOpenChat()}},true);
function mpLine(html,cls){const d=document.createElement('div');if(cls)d.className=cls;d.innerHTML=html;mpl.appendChild(d);while(mpl.children.length>7)mpl.firstChild.remove();setTimeout(()=>{d.style.opacity='0';setTimeout(()=>d.remove(),700)},14000)}
function mpSys(t){mpLine(esc(t),'sys')}
function mpToast(html,ttl,key){if(key)for(const o of mpt.querySelectorAll('[data-k="'+key+'"]'))o.remove();const d=document.createElement('div');d.className='tst';if(key)d.dataset.k=key;d.innerHTML=html;mpt.appendChild(d);d.addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(b){e.stopPropagation();CMD[b.dataset.c](b.dataset.v);d.remove()}});if(ttl)setTimeout(()=>d.remove(),ttl);while(mpt.children.length>3)mpt.firstChild.remove();return d}

/* ---------- networking ---------- */
function mpStart(){if(MP.on)return;MP.on=1;document.body.classList.add('mp');MP.status='connecting';MP.err='';
 if(typeof Peer==='undefined'){MP.status='offline';MP.err="The multiplayer service couldn't load here. Use the website version of Dragon Sea to play online.";mpSys(MP.err);return}
 const q=new URLSearchParams(location.search),o={debug:0};if(q.get('pjhost')){o.host=q.get('pjhost');o.port=+q.get('pjport')||9000;o.path='/';o.secure=false}
 let p;try{p=new Peer(PID(MPS.code),o)}catch(e){MP.status='offline';MP.err="Couldn't go online.";return}MP.peer=p;
 p.on('open',()=>{MP.status='online';MP.err='';mpSys('You are online. Friend code: '+MPS.code);mpPingFriends();mpRefresh()});
 p.on('connection',c=>{const code=c.peer.replace(/^dsea5-/,'');if(MPS.blocked[code]){try{if(typeof frBlockedTry==='function')frBlockedTry(code)}catch(e){}c.on('open',()=>c.close());return}mpWire(c,code)});
 p.on('disconnected',()=>{if(!MP.on)return;MP.status='connecting';setTimeout(()=>{try{if(MP.on&&MP.peer&&MP.peer.disconnected)MP.peer.reconnect()}catch(e){}},3000)});
 p.on('error',e=>{const ty=e&&e.type;if(ty==='peer-unavailable'){const m=/dsea5-(\w+)/.exec(e.message||'');if(m){const c=m[1];delete MP.conns[c];if(MP.pend[c]){mpSys(MP.pend[c]);delete MP.pend[c]}mpRefresh()}return}
  if(ty==='unavailable-id'){MP.status='offline';MP.err='Dragon Sea is already online in another tab or window. Close it and try again.';mpSys(MP.err);mpRefresh();return}
  if(ty==='network'||ty==='server-error'||ty==='socket-error'||ty==='socket-closed'||ty==='browser-incompatible'){MP.status='offline';MP.err=/claude/i.test(location.hostname)?"Multiplayer can't go online inside Claude. Play the website version of Dragon Sea to play with friends.":"Can't reach the multiplayer service right now. Retrying…";mpRefresh();setTimeout(()=>{try{if(MP.on&&MP.peer&&!MP.peer.destroyed&&MP.peer.disconnected)MP.peer.reconnect()}catch(_){}} ,8000)}});
}
function mpStop(){if(!MP.on)return;try{for(const c in MP.conns)MP.conns[c].close();MP.peer&&MP.peer.destroy()}catch(e){}
 Object.assign(MP,{on:0,peer:null,conns:{},host:null,members:{},remote:{},status:'off',duel:null,fInfo:{}});window.PVPG=null;document.body.classList.remove('mp');mpCloseChat()}
function mpWire(c,code){MP.conns[code]=c;
 c.on('open',()=>{c.send({t:'hi',n:mpName(),lv:save.lv,h:MP.host});if(MP.pend[code]&&typeof MP.pend[code]==='string')delete MP.pend[code]});
 c.on('data',d=>{if(d&&typeof d==='object')try{mpRecv(code,d)}catch(e){console.warn(e)}});
 const gone=()=>{if(MP.conns[code]===c){delete MP.conns[code];mpGone(code)}};c.on('close',gone);c.on('error',gone)}
function mpConn(code){const c=MP.conns[code];if(c&&(c.open||!c._t||performance.now()-c._t<9000))return c;if(!MP.peer||MP.peer.disconnected)return null;
 const n=MP.peer.connect(PID(code),{reliable:true});n._t=performance.now();mpWire(n,code);return n}
function mpSend(code,m){if(MPS.blocked[code])return;const c=mpConn(code);if(!c)return;if(c.open)c.send(m);else c.on('open',()=>c.send(m))}
function mpSendTo(code,m){const c=MP.conns[code];if(c&&c.open)return c.send(m);if(MP.host)mpSend(MP.host,{t:'rt',to:code,fr:MPS.code,m})}
function mpBroadcast(m,except){for(const c in MP.members)if(c!==except){const k=MP.conns[c];if(k&&k.open)k.send(m)}}
function mpGone(code){if(MP.members[code]){const n=MP.members[code].n;delete MP.members[code];delete MP.remote[code];mpSys(n+' left your world');mpBroadcastRoster()}
 if(MP.host===code){MP.host=null;MP.remote={};mpSys('You left '+fName(code)+"'s world");banner('Back to your own world','')}
 if(MP.duel&&MP.duel.opp===code&&!MP.conns[code]&&!MP.remote[code]){mpDuelEnd(0,'Your opponent left')}
 mpRefresh()}
function mpRecv(code,d){if(MPS.blocked[code])return;
 if(d.t==='rt'){if(d.to===MPS.code)return mpRecv(d.fr,d.m);if(isHost()&&MP.members[d.to]){const k=MP.conns[d.to];if(k&&k.open)k.send(d)}return}
 switch(d.t){
 case'hi':MP.fInfo[code]=Object.assign(MP.fInfo[code]||{},{n:mpClean(d.n,14),lv:d.lv|0,h:d.h||null,t:performance.now()});if(MPS.friends[code])MPS.friends[code].n=MP.fInfo[code].n;mpRefresh();break;
 case'fs':MP.fInfo[code]=Object.assign(MP.fInfo[code]||{},{n:mpClean(d.n,14),lv:d.lv|0,h:d.h||null,pc:d.pc|0,t:performance.now()});mpRefresh();break;
 case'freq':if(MPS.friends[code]){mpSend(code,{t:'facc',n:mpName()});break}MP.reqs[code]=mpClean(d.n,14);mpToast(`👥 <b>${esc(MP.reqs[code])}</b> wants to be your friend.<div class="acts"><button class="btn" data-c="mpAcc" data-v="${code}">Accept</button><button class="btn alt" data-c="mpDec" data-v="${code}">Decline</button></div>`,30000,'f'+code);mpRefresh();break;
 case'facc':MPS.friends[code]={n:mpClean(d.n,14)};mpStore();delete MP.pend[code];mpSys(MPS.friends[code].n+' is now your friend!');notify('👥','New friend: '+MPS.friends[code].n,'#7dff8a');mpRefresh();break;
 case'fdec':delete MP.pend[code];mpSys('Your friend request was declined.');break;
 case'frem':delete MPS.friends[code];mpStore();mpRefresh();break;
 case'join':{if(MP.host){mpSend(code,{t:'goto',h:MP.host});break}
  const ok=MPS.friends[code]||(d.via&&MP.members[d.via]);if(!ok){mpSend(code,{t:'no',why:'You can only join friends.'});break}
  if(Object.keys(MP.members).length>=MP_MAX-1){mpSend(code,{t:'no',why:'That world is full (8 players).'});break}
  if(MP.members[code]){mpSend(code,{t:'wel',x:P.x,y:P.y});break}
  MP.members[code]={n:mpClean(d.n,14)};mpSend(code,{t:'wel',x:P.x,y:P.y});mpSys(MP.members[code].n+' joined your world!');notify('👥',MP.members[code].n+' joined your world','#7dff8a');mpBroadcastRoster();mpRefresh();break}
 case'goto':if(d.h&&d.h!==MPS.code){MP.pend[d.h]="Couldn't reach that world.";mpSend(d.h,{t:'join',n:mpName(),via:code})}break;
 case'no':mpSys(mpClean(d.why,60));break;
 case'wel':{if(MP.host&&MP.host!==code)mpSend(MP.host,{t:'leave'});for(const c in MP.members)mpSend(c,{t:'bye'});MP.members={};MP.host=code;MP.remote={};
  const x=+d.x,y=+d.y;banner('Joined '+fName(code)+"'s world",'Press Enter to chat');if(isFinite(x)&&isFinite(y)&&walk(x+40,y)&&!P.dead)tpTo(x+40,y);else mpSys("Your friend is somewhere you can't reach right now — you'll see them when they're back.");mpRefresh();break}
 case'bye':if(MP.host===code){MP.host=null;MP.remote={};mpSys(fName(code)+' closed their world');mpRefresh()}break;
 case'leave':if(MP.members[code]){mpGone(code)}break;
 case'st':if(isHost()&&MP.members[code]){MP.members[code].st=mpState(d.s,code);mpTake(code,MP.members[code].st)}break;
 case'pt':if(MP.host===code&&Array.isArray(d.ms)){const seen={};for(const s0 of d.ms){const s=mpState(s0);if(!s||s.c===MPS.code)continue;seen[s.c]=1;mpTake(s.c,s)}for(const c in MP.remote)if(!seen[c])delete MP.remote[c]}break;
 case'ch':{if(MPS.chatOff)break;const fr=d.fr&&isHost()?code:(d.fr||code);if(MPS.blocked[fr])break;const txt=mpClean(d.x,80);if(!txt)break;const nm=mpClean(d.n,14)||fName(fr);
  if(d.dm)mpLine(`<b>${esc(nm)} → you:</b> ${esc(txt)}`,'dm');else{mpLine(`<b>${esc(nm)}:</b> ${esc(txt)}`);if(isHost())mpBroadcast({t:'ch',n:nm,x:txt,fr},fr)}
  const r=MP.remote[fr];if(r){r.bub=txt;r.bubT=5}break}
 case'dq':if(MP.duel){mpSendTo(code,{t:'dn',why:'busy'});break}mpToast(`⚔️ <b>${esc(fName(code))}</b> challenges you to a duel!<div class="acts"><button class="btn" data-c="mpDuelYes" data-v="${code}">Accept</button><button class="btn alt" data-c="mpDuelNo" data-v="${code}">Decline</button></div>`,15000,'d'+code);break;
 case'da':if(!MP.duel)mpDuelStart(code);break;
 case'dn':mpSys(fName(code)+(d.why==='busy'?' is already in a duel.':' declined your duel.'));break;
 case'dh':if(MP.duel&&MP.duel.opp===code&&MP.duel.t>0&&!P.dead){const loss=Math.max(1,Math.min((+d.d||0)*.35,maxHp()*.09));P.hp-=loss;P.combatT=Math.max(P.combatT,3);text(P.x,P.y-50,'-'+Math.round(loss),'#ff6b5b',16);shake=Math.max(shake,3);if(P.hp<=0)mpDuelLose('You were defeated')}break;
 case'dk':if(MP.duel&&MP.duel.opp===code)mpDuelEnd(1,d.why);break;
 case'dx':if(MP.duel&&MP.duel.opp===code)mpDuelEnd(0,'Duel cancelled');break;
 }}
function mpState(s,code){if(!s||typeof s!=='object')return null;const c=String(code||s.c||'').slice(0,8);if(!c)return null;
 return{c,n:mpClean(s.n,14),x:+s.x||0,y:+s.y||0,f:+s.f||0,m:s.m?1:0,lv:s.lv|0,hp:+s.hp||0,mx:+s.mx||1,eq:s.eq&&typeof s.eq==='object'?s.eq:{},sl:s.sl|0,s:s.s?1:0,d:s.d?1:0,tt:mpClean(s.tt,24),fm:['dragon','kitsune','phoenix','wolf'].includes(s.fm)?s.fm:'',fa:s.fa?1:0,ft:Math.max(0,Math.min(9,s.ft|0)),fl:typeof FLY!=='undefined'&&FLY[s.fl]?s.fl:'',z:Math.max(0,Math.min(200,+s.z||0))}}
function mpTake(c,s){const r=MP.remote[c];if(!r){MP.remote[c]=Object.assign({rx:s.x,ry:s.y,seen:performance.now()},s);return}Object.assign(r,s);r.seen=performance.now()}
function mpMine(){return{c:MPS.code,n:mpName(),x:Math.round(P.x),y:Math.round(P.y),f:+P.face.toFixed(2),m:P.moving?1:0,lv:save.lv,hp:Math.round(P.hp),mx:maxHp(),eq:save.eq,sl:save.slot,s:P.sail?1:0,d:P.dead?1:0,tt:save.showTitle||'',fm:P.form&&!P.dead?P.form.id:'',fa:P.form&&P.form.awk?1:0,ft:P.form&&P.form.tails||0,fl:P.fly&&P.fly.id||'',z:Math.round(P.z||0)}}
function mpBroadcastRoster(){if(!isHost())return;const ms=[mpMine()];for(const c in MP.members)if(MP.members[c].st)ms.push(MP.members[c].st);mpBroadcast({t:'pt',ms})}
function mpPingFriends(){for(const c in MPS.friends){if(MPS.blocked[c])continue;const k=MP.conns[c];if(k&&k.open)k.send({t:'fs',n:mpName(),lv:save.lv,h:MP.host,pc:Object.keys(MP.members).length});else mpConn(c)}}
function mpSay(t){const x=mpClean(t,80);if(!x||!MP.on)return;
 if(MP.dmTo){const to=MP.dmTo;mpSend(to,{t:'ch',n:mpName(),x,dm:1});mpLine(`<b>You → ${esc(fName(to))}:</b> ${esc(x)}`,'dm');return}
 const any=MP.host||Object.keys(MP.members).length;if(!any){mpSys('Nobody is in your world yet. Invite friends from 👥 Friends.');return}
 mpLine(`<b>You:</b> ${esc(x)}`);if(isHost())mpBroadcast({t:'ch',n:mpName(),x,fr:MPS.code});else mpSend(MP.host,{t:'ch',n:mpName(),x});P.bub=x;P.bubT=5}

/* ---------- duels ---------- */
function mpDuelStart(opp){MP.duel={opp,t:-3,miss:0};P.hp=maxHp();P.dead=0;banner('⚔️ Duel vs '+fName(opp),'Starts in 3 seconds');SFX.lvl&&SFX.lvl()}
function mpDuelEnd(won,why){if(!MP.duel)return;const opp=MP.duel.opp;MP.duel=null;window.PVPG=null;P.hp=maxHp();P.dead=0;
 if(won){MPS.w++;banner('🏆 You won the duel!','vs '+fName(opp)+(why?' · '+why:''));ring(P.x,P.y,160,'#f2c14e',.6)}else banner('Duel over',why||'');mpStore();mpRefresh()}
function mpDuelLose(why){if(!MP.duel)return;const opp=MP.duel.opp;mpSendTo(opp,{t:'dk',why:why==='You were defeated'?'':why});MP.duel=null;window.PVPG=null;MPS.l++;mpStore();P.dead=0;P.hp=maxHp();banner('Defeated!',fName(opp)+' wins the duel'+(why&&why!=='You were defeated'?' · '+why:''));mpRefresh()}
{const _dd=dealDmg;dealDmg=function(m,dmg,a,kb,eff,src){if(m&&m.pvp){if(MP.duel&&MP.duel.t>0&&dmg>0){m.hitCd=m.hitCd||0;mpSendTo(MP.duel.opp,{t:'dh',d:Math.round(dmg)});text(m.x+R(-10,10),m.y-46,Math.round(dmg)+'','#fff3a0',14)}return}return _dd.apply(this,arguments)}}
{const _dp=dieP;dieP=function(){if(MP.duel){mpDuelLose('You were defeated');return}return _dp.apply(this,arguments)}}

/* ---------- tick ---------- */
{const _u=update;update=function(dt){_u(dt);try{mpTick(dt)}catch(e){console.warn(e)}}}
function mpTick(dt){if(!MP.on)return;const now=performance.now();
 for(const c in MP.remote){const r=MP.remote[c];const k=Math.min(1,dt*12);if(Math.hypot(r.x-r.rx,r.y-r.ry)>900){r.rx=r.x;r.ry=r.y}r.rx+=(r.x-r.rx)*k;r.ry+=(r.y-r.ry)*k;if(r.bubT>0)r.bubT-=dt;if(now-r.seen>8000)delete MP.remote[c]}
 if(P.bubT>0)P.bubT-=dt;
 MP.sendT-=dt;if(MP.sendT<=0){MP.sendT=.1;if(isHost()){for(const c in MP.members){const m=MP.members[c];if(m.st)m.st.age=(m.st.age||0)}if(Object.keys(MP.members).length)mpBroadcastRoster()}else mpSend(MP.host,{t:'st',s:mpMine()})}
 MP.pingT-=dt;if(MP.pingT<=0){MP.pingT=10;mpPingFriends()}
 const D0=MP.duel;if(D0){const was=D0.t;D0.t+=dt;if(was<=0&&D0.t>0){banner('FIGHT!','');SFX.boom&&SFX.boom()}
  const r=MP.remote[D0.opp];if(!r){D0.miss+=dt;if(D0.miss>6){mpSendTo(D0.opp,{t:'dx'});mpDuelEnd(0,'Your opponent disappeared')}}else{D0.miss=0;
   if(D0.t>0){if(!window.PVPG)window.PVPG={pvp:1,t:'pvp',r:16,hp:1e9,max:1e9,act:1,dead:0,e:{n:r.n,lv:r.lv},lv:r.lv,x:0,y:0};const G=window.PVPG;G.x=r.rx;G.y=r.ry;G.lv=r.lv;G.e.n=r.n;G.dead=r.d?1:0}
   if(D(P.x,P.y,r.rx,r.ry)>1600&&D0.t>0)mpDuelLose('You left the duel area')}}}
/* ---------- draw other players ---------- */
const MPK2=['face','mvA','moving','sail','z','swing','punch','form','pose','fly','inv','dash','leap','dead','x','y'];
function mpDrawOne(r){if(!vis(r.rx,r.ry,r.fm?320:80))return;const x=r.rx,y=r.ry;
 if(MP.duel&&MP.duel.opp===r.c){g.strokeStyle=`rgba(255,80,60,${.5+.3*Math.sin(T*6)})`;g.lineWidth=3;g.beginPath();g.ellipse(x,y+12,26,10,0,0,6.283);g.stroke()}
 if(r.s){g.fillStyle='#6b4423';g.beginPath();g.ellipse(x,y+8,34,14,0,0,6.283);g.fill();g.fillStyle='#f6ead0';g.beginPath();g.moveTo(x,y-34);g.lineTo(x+18,y-4);g.lineTo(x,y-4);g.fill();if(r.cf){g.font='16px sans-serif';g.textAlign='center';g.fillText(r.cf,x+6,y-38);g.textAlign='left'}}
 else if(!r.d){const sv=save,keep={};for(const k of MPK2)keep[k]=P[k];
  try{save=Object.assign(Object.create(sv),{eq:Object.assign({},sv.eq,r.eq),slot:r.sl,lv:r.lv});Object.assign(P,{face:r.f,mvA:r.f,moving:r.m,sail:0,z:r.z||0,swing:0,punch:0,form:r.fm?{id:r.fm,t:1,dur:1,awk:r.fa,tails:r.ft,fly:1}:null,pose:null,fly:r.fl?{id:r.fl,t:1}:null,inv:0,dash:null,leap:null,dead:0,x,y});const yy=y-(r.z||0);
  if(r.fm==='dragon'&&typeof drawDragonBody==='function')drawDragonBody(x,yy);else if(r.fm==='kitsune'&&typeof drawFoxForm==='function'){shd(x,y+16,46,12);drawFoxForm(x,yy-12,1.45,r.f,r.ft||3,r.fa)}else if(r.fm==='phoenix'&&typeof drawPhoenix==='function'){shd(x,y+14,40,10);drawPhoenix(x,yy-46,1.05,r.f,T,{fast:r.m})}
  else{shd(x,y+14,15,5);if(P.fly&&typeof drawFlyBack==='function')drawFlyBack(x,yy);drawPBody(x,yy,0);if(r.fm==='wolf'&&typeof drawWolf==='function')drawWolf(x,yy)}}
  catch(e){C(x,y,15,'#f2c14e')}finally{save=sv;Object.assign(P,keep)}}
 const ly=y-48-(r.fm==='dragon'||r.fm==='phoenix'?60:r.fm?24:0)-(r.z||0);label(x,ly,(r.rb?r.rb+' ':'')+(r.ct?r.ct+' ':'')+r.n+'  Lv '+r.lv,'#ffffff',12);if(r.tt)label(x,ly-14,'« '+r.tt+' »','#ffd23a',11);const w=36,hp=Math.max(0,Math.min(1,r.hp/r.mx));g.fillStyle='#000a';g.fillRect(x-w/2,ly+6,w,4);g.fillStyle=hp>.35?'#7dff8a':'#ff6b5b';g.fillRect(x-w/2,ly+6,w*hp,4);
 if(r.bubT>0)mpBubble(x,y-(r.tt?76:60),r.bub)}
function mpBubble(x,y,t){g.font='700 12px Nunito,sans-serif';const s=t.length>34?t.slice(0,33)+'…':t,w=g.measureText(s).width+14;g.fillStyle='#fffbeee8';g.beginPath();g.roundRect?g.roundRect(x-w/2,y-18,w,20,8):g.rect(x-w/2,y-18,w,20);g.fill();g.fillStyle='#2e1c0f';g.textAlign='center';g.fillText(s,x,y-4)}
{const _dP=drawP;drawP=function(){if(MP.on)for(const c in MP.remote)mpDrawOne(MP.remote[c]);_dP.apply(this,arguments);if(MP.on&&P.bubT>0&&!P.dead)mpBubble(P.x,P.y-70,P.bub)}}

/* ---------- title: mode choice + credit; start/stop ---------- */
{const _st=showTitle;showTitle=function(){mpStop();_st.apply(this,arguments);const h2=pn.querySelector('h2');if(h2)h2.insertAdjacentHTML('afterend','<p class="credit">Made by Ethan from 502</p>');
 const a=pn.querySelector('.acts');if(a)a.insertAdjacentHTML('beforebegin',`<div class="row"><div><b>Game mode</b><small>${MPS.mode==='mp'?'Friends can join your world any time, chat and duel you.':'Play on your own, offline.'}</small></div><div class="seg"><button data-c="mpMode" data-v="sp" class="${MPS.mode==='sp'?'on':''}">Single player</button><button data-c="mpMode" data-v="mp" class="${MPS.mode==='mp'?'on':''}">Multiplayer</button></div></div>`)}}
{const _b=boot;boot=function(){_b.apply(this,arguments);if(MPS.mode==='mp')setTimeout(mpStart,300);else mpStop()}}

/* ---------- Friends panel ---------- */
function showSocial(){const st=MP.status,cls=st==='online'?'on':'';const fr=Object.keys(MPS.friends);
 const rowF=c=>{const on=fOnline(c),f=MP.fInfo[c]||{},inMy=MP.members[c]||MP.host===c||MP.remote[c];
  const where=!on?'Offline':inMy?'In your world':f.h?'Online · in '+esc(fName(f.h))+"'s world":'Online · Lv '+(f.lv||'?');
  return`<div class="row"><div><b><span class="dot ${on?'on':''}"></span>${esc(fName(c))}</b><small>${where} · code ${c}</small></div><div class="bs">${on&&!inMy?`<button class="btn" data-c="mpJoin" data-v="${c}">Join</button>`:''}${on?`<button class="btn alt" data-c="mpDm" data-v="${c}">Message</button>`:''}<button class="btn alt" data-c="mpRem" data-v="${c}">Remove</button><button class="btn alt" data-c="mpBlock" data-v="${c}">Block</button></div></div>`};
 const party=MP.host?[MP.host,...Object.keys(MP.remote).filter(c=>c!==MP.host)]:Object.keys(MP.members);
 const rowP=c=>{const r=MP.remote[c];return`<div class="row"><div><b>${esc(fName(c))}${c===MP.host?' 👑':''}</b><small>${r?'Lv '+r.lv:'joining…'}</small></div><div class="bs">${MP.duel?'':`<button class="btn" data-c="mpDuel" data-v="${c}">⚔️ Duel</button>`}${!MPS.friends[c]?`<button class="btn alt" data-c="mpAdd2" data-v="${c}">Add friend</button>`:''}<button class="btn alt" data-c="mpBlock" data-v="${c}">Block</button></div></div>`};
 const reqs=Object.keys(MP.reqs);
 open(`<h2>Friends</h2>
 <div class="row"><div><b><span class="dot ${cls}"></span>${st==='online'?'You are online':st==='connecting'?'Connecting…':'Offline'}</b><small>${esc(MP.err||'Friends can join your world any time you are online in Multiplayer.')}</small></div></div>
 <div class="row"><div><b>Your nickname</b><small>Don't use your real name.</small></div><div class="bs" style="flex:1 1 220px!important"><input class="adin" id="mpNm" maxlength="14" value="${esc(mpName())}"><button class="btn alt" data-c="mpSetName">Save</button></div></div>
 <div class="row"><div><b>Your friend code</b><small>Give it to a friend so they can add you.</small></div><span class="fcode">${MPS.code}</span></div>
 <div class="row"><div><b>Add a friend</b><small>Type their 6-letter code. They need to be online to accept.</small></div><div class="bs" style="flex:1 1 220px!important"><input class="adin" id="mpAddC" maxlength="6" placeholder="CODE" style="text-transform:uppercase"><button class="btn" data-c="mpAdd">Add</button></div></div>
 ${reqs.length?'<h3>Friend requests</h3>'+reqs.map(c=>`<div class="row"><div><b>${esc(MP.reqs[c])}</b><small>code ${c}</small></div><div class="bs"><button class="btn" data-c="mpAcc" data-v="${c}">Accept</button><button class="btn alt" data-c="mpDec" data-v="${c}">Decline</button></div></div>`).join(''):''}
 <h3>${MP.host?'In '+esc(fName(MP.host))+"'s world":'Players in your world'} <small>${party.length+1} / ${MP_MAX}</small></h3>
 ${party.length?party.map(rowP).join(''):'<p class="mut">Nobody here yet. Friends who are online can tap Join on you.</p>'}
 ${MP.host?'<div class="acts" style="margin-top:0;margin-bottom:8px"><button class="btn alt" data-c="mpLeave">Leave and go back to my world</button></div>':''}
 <h3>My friends <small>${fr.length}</small></h3>${fr.length?fr.sort((a,b)=>fOnline(b)-fOnline(a)).map(rowF).join(''):'<p class="mut">No friends yet. Add one with their code.</p>'}
 <h3>Duels</h3><div class="row"><div><b>Record</b><small>Challenge a player in your world with ⚔️ Duel. Both players must accept.</small></div><b class="gold">${MPS.w} W · ${MPS.l} L</b></div>
 <h3>Chat</h3><div class="row"><div><b>Chat</b><small>Bad words, links and phone numbers are hidden. Press Enter (or 💬) to chat.</small></div><div class="seg"><button data-c="mpChatOn" data-v="1" class="${MPS.chatOff?'':'on'}">On</button><button data-c="mpChatOn" data-v="0" class="${MPS.chatOff?'on':''}">Off</button></div></div>
 ${Object.keys(MPS.blocked).length?'<h3>Blocked</h3>'+Object.keys(MPS.blocked).map(c=>`<div class="row"><div><b>${esc(MPS.blocked[c]===1?c:MPS.blocked[c])}</b><small>code ${c}</small></div><button class="btn alt" data-c="mpUnblock" data-v="${c}">Unblock</button></div>`).join(''):''}
 <div class="acts"><button class="btn" data-c="close">Close</button></div>`,'social')}
let mpRefT=0;function mpRefresh(){if(menu!=='social'||!isOpen())return;const a=document.activeElement;if(a&&a.tagName==='INPUT'&&pn.contains(a))return;clearTimeout(mpRefT);mpRefT=setTimeout(()=>{if(menu==='social'){const s=pn.scrollTop;showSocial();pn.scrollTop=s}},150)}
Object.assign(CMD,{
 mpMode:v=>{MPS.mode=v==='mp'?'mp':'sp';mpStore();showTitle()},
 social:()=>{if(!MP.on){open('<h2>Friends</h2><p>Friends, chat and duels work in Multiplayer mode. Choose Multiplayer on the title screen.</p><div class="acts"><button class="btn" data-c="close">Close</button></div>','social');return}showSocial()},
 mpChat:()=>mpOpenChat(),
 mpSetName:()=>{const v=mpClean(document.getElementById('mpNm').value,14).replace(/\*+/g,'');if(v.length<2){notify('⚠️','Pick a nickname with at least 2 letters','#ff8a7a');return}MPS.name=v;mpStore();mpPingFriends();notify('✏️','Nickname saved: '+v,'#7dff8a');showSocial()},
 mpAdd:()=>{const c=(document.getElementById('mpAddC').value||'').toUpperCase().replace(/[^A-Z0-9]/g,'');if(c.length!==6){notify('⚠️','Friend codes have 6 letters','#ff8a7a');return}CMD.mpAdd2(c)},
 mpAdd2:c=>{if(c===MPS.code){notify('⚠️',"That's your own code",'#ff8a7a');return}if(MPS.friends[c]){notify('👥','Already friends','#9fe0ff');return}if(MP.status!=='online'){notify('⚠️',"You're not online yet",'#ff8a7a');return}delete MPS.blocked[c];MP.pend[c]="That player isn't online right now. They need to be playing in Multiplayer to accept.";mpSend(c,{t:'freq',n:mpName()});notify('👥','Friend request sent','#9fe0ff')},
 mpAcc:c=>{for(const o of mpt.querySelectorAll('[data-k=f'+c+']'))o.remove();const n=MP.reqs[c]||c;delete MP.reqs[c];MPS.friends[c]={n};mpStore();mpSend(c,{t:'facc',n:mpName()});mpSys(n+' is now your friend!');mpRefresh()},
 mpDec:c=>{for(const o of mpt.querySelectorAll('[data-k=f'+c+']'))o.remove();delete MP.reqs[c];mpSend(c,{t:'fdec'});mpRefresh()},
 mpRem:c=>{delete MPS.friends[c];mpStore();mpSend(c,{t:'frem'});mpRefresh()},
 mpBlock:c=>{const n=fName(c);delete MPS.friends[c];MPS.blocked[c]=n;mpStore();if(MP.members[c]){mpSend(c,{t:'bye'})}if(MP.host===c)CMD.mpLeave();try{MP.conns[c]&&MP.conns[c].close()}catch(e){}delete MP.conns[c];delete MP.remote[c];delete MP.members[c];if(MP.duel&&MP.duel.opp===c)mpDuelEnd(0,'');mpSys(n+' is blocked.');mpRefresh()},
 mpUnblock:c=>{delete MPS.blocked[c];mpStore();mpRefresh()},
 mpJoin:c=>{if(MP.duel){notify('⚠️','Finish your duel first','#ff8a7a');return}if(arena||(typeof RAID!=='undefined'&&RAID)){notify('⚠️','Finish your fight first','#ff8a7a');return}MP.pend[c]="Couldn't reach your friend.";mpSend(c,{t:'join',n:mpName()});CMD.close()},
 mpLeave:()=>{if(MP.host){mpSend(MP.host,{t:'leave'});MP.host=null;MP.remote={};respawn&&respawn();banner('Back to your own world','')}mpRefresh()},
 mpDm:c=>{CMD.close();mpOpenChat(c)},
 mpDuel:c=>{const r=MP.remote[c];if(!r){notify('⚠️','That player is too far away','#ff8a7a');return}mpSendTo(c,{t:'dq'});notify('⚔️','Duel request sent to '+r.n,'#9fe0ff');CMD.close()},
 mpDuelYes:c=>{if(MP.duel)return;if(!MP.remote[c]){mpSys('That player is gone.');return}mpSendTo(c,{t:'da'});mpDuelStart(c)},
 mpDuelNo:c=>mpSendTo(c,{t:'dn'}),
 mpChatOn:v=>{MPS.chatOff=v==='0'?1:0;mpStore();if(MPS.chatOff){mpl.innerHTML='';mpCloseChat()}showSocial()}});
addEventListener('beforeunload',()=>{try{if(MP.host)mpSend(MP.host,{t:'leave'});for(const c in MP.members)mpSend(c,{t:'bye',soft:1});MP.peer&&MP.peer.destroy()}catch(e){}});
if(typeof menu!=='undefined'&&menu==='title')showTitle();
