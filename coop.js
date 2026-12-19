/* Dragon Sea — v51: co-op bosses, shared world events, trading (friends only), crews */
const inParty=()=>typeof MP!=='undefined'&&MP.on&&(MP.host||Object.keys(MP.members).length>0);
function mpParty(m){if(!inParty())return;if(isHost())mpBroadcast({t:'pb',fr:MPS.code,m});else mpSend(MP.host,{t:'pb',fr:MPS.code,m})}
const nearMates=(x,y,r)=>{let n=0;if(!inParty())return 0;for(const c in MP.remote){const q=MP.remote[c];if(!q.d&&D(x,y,q.rx,q.ry)<r)n++}return n};

/* ================= CO-OP BOSSES ================= */
const bKey=m=>m.isDragon?'dragon':m.t;
const bFind=k=>k==='dragon'?(typeof dragon!=='undefined'&&dragon&&!dragon.dead?dragon:null):mobs.find(m=>m.boss&&m.t===k&&!m.dead);
function coopScale(m){const n=1+nearMates(m.x,m.y,1600);if(!m.baseMax)m.baseMax=m.max;if(n>(m.coopN||1)){const f=m.hp/m.max;m.max=Math.round(m.baseMax*(1+.6*(n-1)));m.hp=f*m.max;if((m.coopN||1)===1)notify('🤝','Co-op boss! '+(n-1)+' friend'+(n>2?'s':'')+' fighting with you','#7dff8a');m.coopN=n}}
{const _dd=dealDmg;dealDmg=function(m){if(!m||m.pvp||!m.boss&&!m.isDragon||!inParty())return _dd.apply(this,arguments);
 const h0=m.hp;const r=_dd.apply(this,arguments);const dd=h0-Math.max(0,m.hp);if(dd>0&&(m.coopN||1)>1)mpParty({t:'bd',k:bKey(m),d:Math.round(dd)});return r}}
let coopT=0;function coopTick(dt){if(!inParty())return;coopT-=dt;const a=arena&&arena.m&&arena.m.boss?arena.m:(typeof dragon!=='undefined'&&dragon&&!dragon.dead&&dragon.awake&&D(P.x,P.y,dragon.x,dragon.y)<1600?dragon:null);
 if(a&&!a.dead){coopScale(a);if(coopT<=0&&(a.coopN||1)>1){coopT=1;mpParty({t:'bh',k:bKey(a),f:a.hp/a.max})}}}
function coopRecvBoss(fr,d){const m=bFind(d.k);if(!m||D(P.x,P.y,m.x,m.y)>1600)return;if(!(m.aggro||(arena&&arena.m===m)||m.awake))return;coopScale(m);
 if(d.t==='bd'){m.hp-=+d.d||0;m.flash=.08;if(m.hp<=0){m.hp=0;kill(m)}}
 else if(d.t==='bh'){const f=Math.max(0,Math.min(1,+d.f||0));if(m.hp/m.max>f+.02)m.hp=f*m.max;if(m.hp<=0){m.hp=0;kill(m)}}}

/* ================= SHARED WORLD EVENTS ================= */
{const _es=evStart;evStart=function(k){const ok=_es.apply(this,arguments);if(ok&&EV&&inParty()&&isHost()){if(EV.ms)EV.ms.forEach((m,i)=>m.evi=i);
 const o={t:'ev',k:EV.k,x:EV.x,y:EV.y,left:EV.left};if(EV.ms)o.ms=EV.ms.map(m=>({t:m.t,x:m.x,y:m.y,el:m.elite?1:0}));EV.shared=1;mpParty(o)}return ok}}
{const _et=evTick;evTick=function(dt){if(!EV&&inParty()&&MP.host)return;return _et.apply(this,arguments)}}
{const _ee=evEnd;evEnd=function(win){const e=EV;_ee.apply(this,arguments);if(e&&(e.shared||e.joined)&&inParty()&&(win||isHost()))mpParty({t:'evx',k:e.k,w:win?1:0})}}
function evJoin(d){if(EV)return;const k=d.k,x=+d.x,y=+d.y,I=landAt(x,y)||nearTown();
 if(k==='invasion'&&Array.isArray(d.ms)){const ms=d.ms.slice(0,12).map((s,i)=>{if(!EN[s.t])return null;const m=mk(s.t,+s.x,+s.y,I?I.id:0,!!s.el);m.temp=1;m.evm=1;m.aggro=1;m.n='Raider '+m.n;m.evi=i;mobs.push(m);return m}).filter(Boolean);EV={k,x,y,left:+d.left||240,ms,I,name:'Pirate invasion',joined:1};banner('🏴‍☠️ Pirate invasion!','Help defend '+(I?I.name:'the town')+'!')}
 else if(k==='meteor'&&I){EV={k,x,y,left:+d.left||45,n:0,I,name:'Meteor shower',dropT:1,joined:1};banner('☄️ Meteor shower!','Grab the glowing rocks')}
 else if(k==='kraken'){EV={k,x,y,left:+d.left||200,name:'Giant Sea Beast',joined:1};banner('🦑 A Giant Sea Beast rises!','Sail to the marker with your friends')}
 else if(k==='goblin'&&I){const ts=evMobs(1);if(!ts.length)return;const m=mk(ts[0],x,y,I.id,0);const hp=Math.round(ehp(save.lv)*2.5);Object.assign(m,{temp:1,evm:1,gob:1,n:'Treasure Goblin',hp,max:hp,dmg:0,spd:0,lv:save.lv,r:18});mobs.push(m);EV={k,x,y,left:+d.left||45,m,I,name:'Treasure Goblin',joined:1};banner('💰 Treasure Goblin!','Catch him together!')}
 else if(k==='blood'){EV={k,x:P.x,y:P.y,left:+d.left||120,name:'Blood Moon',joined:1};banner('🌕 Blood Moon!','Double loot for 2 minutes')}
 else return;notify('🌍',EV.name+' — shared with your world','#ffd23a')}
{const _k=kill;kill=function(m){const was=m&&m.dead;_k.apply(this,arguments);if(!m||was||!m.dead)return;
 if(m.evi!=null&&EV&&EV.ms&&EV.ms.includes(m)&&!m._remote)mpParty({t:'evk',i:m.evi});
 const cr=crewBonus();if(cr>0&&!m.pvp&&!m.isDragon){const c=Math.round(coinMul()*ecoin(m.lv)*(m.boss?16:m.elite?4:1)*(m.temp?.3:1)*cr);if(c>0)save.coins+=c}
 if(m.boss||m.isDragon)crewXp(5)}}
function coopRecvEv(fr,d){if(d.t==='ev'){if(fr===MP.host)evJoin(d);return}
 if(d.t==='evk'){if(EV&&EV.ms){const m=EV.ms.find(q=>q.evi===d.i);if(m&&!m.dead){m._remote=1;m.dead=1;burst(m.x,m.y,'#fff',10,.8)}}return}
 if(d.t==='evx'){if(EV&&EV.k===d.k){EV.shared=0;EV.joined=0;evEnd(d.w?1:0,d.w?'':'The event is over')}}}

/* ================= TRADING ================= */
let TR=null;MPS.tlog=MPS.tlog||[];
const trList=()=>{const eq=Object.values(save.eq);const a=[];for(const id of save.own){const it=ITEMS[id];if(it&&(it.type==='sword'||it.type==='gun')&&!eq.includes(id))a.push({k:'own',id})}(save.stored||[]).forEach(id=>{if(ITEMS[id])a.push({k:'fruit',id})});return a};
const trName=o=>ITEMS[o.id]?ITEMS[o.id].name+(o.k==='fruit'?' (fruit)':''):'?';
const trBad=o=>o.k==='own'&&save.own.includes(o.id);
function trOpen(c){TR={c,me:{it:[],co:0},th:{it:[],co:0},r:0,tr:0,cf:0,tcf:0,cd:0};showTrade()}
function trSend(m){if(TR)mpSendTo(TR.c,m)}
function trReset(){if(!TR)return;TR.r=TR.tr=TR.cf=TR.tcf=0;TR.cd=0}
function trOffer(){trReset();trSend({t:'to',it:TR.me.it,co:TR.me.co});showTrade()}
function showTrade(){if(!TR)return;const n=fName(TR.c),tl=trList().filter(o=>!TR.me.it.some(x=>x.k===o.k&&x.id===o.id)),bad=TR.th.it.some(trBad);
 const side=(o,mine)=>`${o.it.length?o.it.map((x,i)=>`<div class="row"><div><b>${esc(trName(x))}</b>${!mine&&trBad(x)?'<small style="color:#ff8a7a">You already have this</small>':''}</div>${mine&&!TR.cd?`<button class="btn alt" data-c="trRem" data-v="${i}">Remove</button>`:''}</div>`).join(''):'<p class="mut">Nothing yet</p>'}<p><b class="gold">🪙 ${(+o.co||0).toLocaleString()} coins</b></p>`;
 open(`<h2>🤝 Trade with ${esc(n)}</h2>
 <div class="trg"><div><h3>You give ${TR.r?'✅':''}</h3>${side(TR.me,1)}
 ${TR.cd?'':`<div class="bs" style="display:flex;gap:6px;flex-wrap:wrap">${TR.me.it.length<4&&tl.length?`<select class="adin" id="trSel">${tl.map((o,i)=>`<option value="${o.k}:${o.id}">${esc(trName(o))}</option>`).join('')}</select><button class="btn alt" data-c="trAdd">Add</button>`:''}<input class="adin" id="trCo" type="number" min="0" max="${save.coins}" placeholder="Coins" value="${TR.me.co||''}" style="max-width:120px"><button class="btn alt" data-c="trCoin">Set coins</button></div>`}</div>
 <div><h3>${esc(n)} gives ${TR.tr?'✅':''}</h3>${side(TR.th,0)}</div></div>
 <p class="mut">${TR.cd?'Trading in '+Math.ceil(TR.cd)+'…':TR.cf&&TR.tcf?'':TR.cf?'Waiting for '+esc(n)+' to confirm…':TR.r&&TR.tr?'Both ready — press Confirm.':TR.r?'Waiting for '+esc(n)+' to be ready…':'Pick what to give, then press Ready. Changing an offer un-readies both players.'}</p>
 <div class="acts">${TR.cd?'':!TR.r?`<button class="btn" data-c="trReady" ${bad?'disabled title="You already own an item in their offer"':''}>Ready</button>`:TR.r&&TR.tr&&!TR.cf?'<button class="btn" data-c="trConf">Confirm trade</button>':''}<button class="btn alt" data-c="trCancel">Cancel</button></div>`,'trade')}
function trExec(){const t=TR;if(!t)return;const mine=t.me,th=t.th;
 for(const o of mine.it){if(o.k==='own'&&!save.own.includes(o.id)||o.k==='fruit'&&!(save.stored||[]).includes(o.id)){trSend({t:'tx'});TR=null;CMD.close();notify('⚠️','Trade cancelled — an item changed','#ff8a7a');return}}
 if(save.coins<(mine.co||0)){trSend({t:'tx'});TR=null;CMD.close();return}
 for(const o of mine.it){if(o.k==='own')save.own.splice(save.own.indexOf(o.id),1);else save.stored.splice(save.stored.indexOf(o.id),1)}
 save.coins-=mine.co||0;save.coins+=Math.max(0,Math.min(1e9,+th.co||0));
 for(const o of th.it){if(!ITEMS[o.id])continue;if(o.k==='own'){if(!save.own.includes(o.id))save.own.push(o.id)}else{save.stored=save.stored||[];save.stored.push(o.id)}}
 MPS.tlog.unshift({d:Date.now(),w:fName(t.c),g:mine.it.map(trName).concat(mine.co?[mine.co+' coins']:[]),r:th.it.map(trName).concat(th.co?[th.co+' coins']:[])});MPS.tlog.length=Math.min(10,MPS.tlog.length);mpStore();
 TR=null;store();SFX.quest&&SFX.quest();banner('🤝 Trade complete!','with '+fName(t.c));CMD.close()}
function trRecv(fr,d){if(d.t==='tq'){if(!MPS.friends[fr])return mpSendTo(fr,{t:'tn',why:'friends'});if(TR)return mpSendTo(fr,{t:'tn',why:'busy'});mpToast(`🤝 <b>${esc(fName(fr))}</b> wants to trade.<div class="acts"><button class="btn" data-c="trYes" data-v="${fr}">Open trade</button><button class="btn alt" data-c="trNo" data-v="${fr}">No thanks</button></div>`,20000,'t'+fr);return}
 if(d.t==='tn'){notify('🤝',d.why==='busy'?fName(fr)+' is busy':d.why==='friends'?'You can only trade with friends':fName(fr)+' said no','#ff8a7a');return}
 if(!TR||TR.c!==fr){if(d.t==='ta'&&!TR)trOpen(fr);else return}
 if(d.t==='ta')return;
 if(d.t==='to'){TR.th={it:(Array.isArray(d.it)?d.it:[]).slice(0,4).filter(o=>o&&ITEMS[o.id]&&(o.k==='own'||o.k==='fruit')),co:Math.max(0,Math.floor(+d.co||0))};trReset()}
 else if(d.t==='tr')TR.tr=1;else if(d.t==='tc'){TR.tcf=1;if(TR.cf)TR.cd=3}
 else if(d.t==='tx'){TR=null;CMD.close();notify('🤝','Trade cancelled','#ff8a7a');return}
 if(menu==='trade')showTrade()}
let trT=0;function trTick(dt){if(TR&&TR.cd>0){TR.cd-=dt;trT-=dt;if(trT<=0){trT=.5;if(menu==='trade')showTrade()}if(TR.cd<=0)trExec()}}

/* ================= CREWS ================= */
const CREW_FLAGS=['🏴‍☠️','🐉','🦊','⚓','🔥','⚡','🌊','💀','👑','🌙','⭐','🦈'];
const CREW_COLS=['#e0413a','#f2c14e','#4fe0c8','#6aa8ff','#b46bff','#7dff8a'];
const CRL=[0,150,500,1200,2500];
const crew=()=>MPS.crew||null;
const crMem=c=>{const out=[];for(const k in c.mem){const m=c.mem[k];if(m.ts>((c.gone||{})[k]||0))out.push(k)}return out};
const crXpTot=c=>crMem(c).reduce((s,k)=>s+(c.mem[k].xp||0),0);
const crLv=c=>{const x=crXpTot(c);let l=1;for(let i=1;i<CRL.length;i++)if(x>=CRL[i])l=i+1;return l};
const crCap=c=>{const ms=crMem(c);if(ms.includes(c.cap))return c.cap;return ms.sort((a,b)=>c.mem[a].ts-c.mem[b].ts)[0]};
const crewBonus=()=>{const c=crew();return c?.02*crLv(c):0};
const crewTag=()=>{const c=crew();return c?c.flag+' ['+c.tag+']':''};
function crewXp(n){const c=crew();if(!c)return;const me=c.mem[MPS.code];if(!me)return;const l0=crLv(c);me.xp=(me.xp||0)+n;mpStore();const l1=crLv(c);if(l1>l0){banner('⚓ Crew level '+l1+'!',c.name+' · everyone gets +'+(l1*2)+'% coins');crSync()}}
function crMerge(a,b){if(!a||!b||a.id!==b.id)return a;if((b.v||0)>(a.v||0)){a.name=b.name;a.tag=b.tag;a.flag=b.flag;a.col=b.col;a.cap=b.cap;a.v=b.v}
 a.gone=a.gone||{};for(const k in b.gone||{})a.gone[k]=Math.max(a.gone[k]||0,+b.gone[k]||0);
 for(const k in b.mem||{}){const x=b.mem[k],y=a.mem[k];if(!y)a.mem[k]={n:mpClean(x.n,14),xp:+x.xp||0,ts:+x.ts||0};else{y.ts=Math.max(y.ts,+x.ts||0);y.xp=Math.max(y.xp||0,+x.xp||0);if(x.n)y.n=mpClean(x.n,14)}}return a}
function crSync(){const c=crew();if(!c||!MP.on)return;c.mem[MPS.code].n=mpName();for(const k of crMem(c))if(k!==MPS.code)mpSend(k,{t:'cr',c})}
function crRecv(fr,d){const c=crew();
 if(d.t==='ci'){if(!d.c||!d.c.id)return;const n=fName(fr);if(c&&c.id===d.c.id)return;mpToast(`⚓ <b>${esc(n)}</b> invites you to the crew <b>${esc(d.c.flag+' ['+mpClean(d.c.tag,4)+'] '+mpClean(d.c.name,16))}</b>.${c?'<br><small>You have to leave your crew first.</small>':''}<div class="acts">${c?'':`<button class="btn" data-c="crYes" data-v="${fr}">Join crew</button>`}<button class="btn alt" data-c="crNo" data-v="${fr}">No thanks</button></div>`,30000,'c'+fr);window.crInv=window.crInv||{};window.crInv[fr]=d.c;return}
 if(!c||!d.c||d.c.id!==c.id)return;
 if(d.t==='cr'){if(!c.mem[fr]&&!(d.c.mem||{})[fr])return;crMerge(c,d.c);const g=(c.gone||{})[MPS.code]||0;if(g>(c.mem[MPS.code]||{}).ts){MPS.crew=null;mpStore();banner('You were removed from the crew','');mpRefresh();return}mpStore();mpRefresh();return}
 if(d.t==='cc'){if(!crMem(c).includes(fr)||MPS.chatOff||MPS.blocked[fr])return;const txt=mpClean(d.x,80);if(txt)mpLine(`<b style="color:#7dff8a">[Crew] ${esc(mpClean(d.n,14)||fName(fr))}:</b> ${esc(txt)}`,'');return}}
{const _ms=mpSay;mpSay=function(t){if(MP.dmTo==='@crew'){const c=crew(),x=mpClean(t,80);if(!c||!x)return;for(const k of crMem(c))if(k!==MPS.code)mpSend(k,{t:'cc',n:mpName(),x,c:{id:c.id}});mpLine(`<b style="color:#7dff8a">[Crew] You:</b> ${esc(x)}`,'');return}return _ms.apply(this,arguments)}}
{const _mm=mpMine;mpMine=function(){const s=_mm.apply(this,arguments);const c=crew();if(c){s.ct='['+c.tag+']';s.cf=c.flag}return s}}
{const _mst=mpState;mpState=function(s){const r=_mst.apply(this,arguments);if(r&&s){r.ct=s.ct?mpClean(s.ct,8):'';r.cf=CREW_FLAGS.includes(s.cf)?s.cf:''}return r}}
{const _db=drawBoat;drawBoat=function(){_db.apply(this,arguments);const c=crew();if(c&&vis(boat.x,boat.y)){g.font='18px sans-serif';g.textAlign='center';g.fillText(c.flag,boat.x,boat.y-34+Math.sin(T*2)*2);g.textAlign='left'}}}

/* ================= message routing ================= */
{const _rv=mpRecv;mpRecv=function(code,d){if(!d||MPS.blocked[code])return;
 if(d.t==='pb'){const fr=String(d.fr||code).slice(0,8);if(isHost()&&MP.members[code]){mpBroadcast({t:'pb',fr:code,m:d.m},code)}else if(MP.host!==code)return;const m=d.m||{};
  if(m.t==='bd'||m.t==='bh')coopRecvBoss(fr,m);else if(m.t==='ev'||m.t==='evk'||m.t==='evx')coopRecvEv(fr,m);return}
 if(d.t==='rt'&&d.to===MPS.code&&d.m&&/^t[qnartcxo]$/.test(d.m.t))return trRecv(d.fr,d.m);
 if(/^t[qnartcxo]$/.test(d.t))return trRecv(code,d);
 if(d.t==='ci'||d.t==='cr'||d.t==='cc')return crRecv(code,d);
 return _rv.apply(this,arguments)}}
{const _u=update;update=function(dt){_u(dt);try{if(typeof MP!=='undefined'&&MP.on){coopTick(dt);crT-=dt;if(crT<=0){crT=15;const c=crew();if(c)for(const k of crMem(c))if(k!==MPS.code&&!(MP.conns[k]&&MP.conns[k].open))mpConn(k);crSync()}}}catch(e){console.warn(e)}}}
let crT=5;
/* crew XP from quests, daily quests and events */
{const _cq=completeQ;completeQ=function(q){const was=save.q[q.id];_cq.apply(this,arguments);if(was!=='done'&&save.q[q.id]==='done')crewXp(20)}}
{const _dq=dq;dq=function(){const b=save.dq&&save.dq.list?save.dq.list.filter(q=>q.done).length:0;const r=_dq.apply(this,arguments);const a=save.dq&&save.dq.list?save.dq.list.filter(q=>q.done).length:0;if(a>b)crewXp(10*(a-b));return r}}
{const _ee2=evEnd;evEnd=function(win){const e=EV;_ee2.apply(this,arguments);if(e&&win)crewXp(15)}}

/* ================= Friends panel: trade buttons + crew section ================= */
{const _ss=showSocial;showSocial=function(){_ss.apply(this,arguments);try{
 for(const b of pn.querySelectorAll('[data-c=mpDuel]')){const c=b.dataset.v;if(MPS.friends[c])b.insertAdjacentHTML('afterend',`<button class="btn alt" data-c="trAsk" data-v="${c}">🤝 Trade</button>`)}
 const h=[...pn.querySelectorAll('h3')].find(x=>x.textContent.startsWith('Duels'));if(!h)return;const c=crew();let html='';
 if(!c){html=`<h3>⚓ Crew</h3><div class="row"><div><b>Start a crew</b><small>Team up with friends. Crews level up together and get bonus coins.</small></div></div>
  <div class="row" style="flex-wrap:wrap;gap:8px"><input class="adin" id="crN" maxlength="16" placeholder="Crew name" style="flex:1 1 160px"><input class="adin" id="crT" maxlength="4" placeholder="TAG" style="max-width:80px;text-transform:uppercase"><select class="adin" id="crF" style="max-width:80px">${CREW_FLAGS.map(f=>`<option>${f}</option>`).join('')}</select><button class="btn" data-c="crMake">Create crew</button></div>`}
 else{const ms=crMem(c),cap=crCap(c),lv=crLv(c),x=crXpTot(c),nx=CRL[lv]||null,amCap=cap===MPS.code;
  const fr=Object.keys(MPS.friends).filter(k=>!ms.includes(k)&&fOnline(k));
  html=`<h3>⚓ Crew</h3><div class="row"><div><b style="color:${c.col}">${c.flag} [${esc(c.tag)}] ${esc(c.name)}</b><small>Crew level ${lv} · +${lv*2}% coins for everyone · ${x.toLocaleString()} crew XP${nx?' (next level at '+nx.toLocaleString()+')':' (max level)'}</small><div class="qbar"><i style="width:${nx?Math.round((x-CRL[lv-1])/(nx-CRL[lv-1])*100):100}%"></i></div></div><button class="btn alt" data-c="crChat">💬 Crew chat</button></div>
  ${ms.map(k=>{const m=c.mem[k],on=k===MPS.code||fOnline(k)||MP.conns[k]&&MP.conns[k].open;return`<div class="row"><div><b><span class="dot ${on?'on':''}"></span>${esc(k===MPS.code?mpName()+' (you)':m.n||k)}${k===cap?' 👑 Captain':''}</b><small>${(m.xp||0).toLocaleString()} crew XP</small></div>${amCap&&k!==MPS.code?`<button class="btn alt" data-c="crKick" data-v="${k}">Kick</button>`:''}</div>`}).join('')}
  ${fr.length?'<div class="row"><div><b>Invite a friend</b><small>Friends who are online right now.</small></div><div class="bs">'+fr.map(k=>`<button class="btn alt" data-c="crInvite" data-v="${k}">${esc(fName(k))}</button>`).join('')+'</div></div>':''}
  <div class="acts" style="margin-top:0"><button class="btn alt" data-c="crLeave">Leave crew</button></div>`}
 if(MPS.tlog.length)html+='<h3>🤝 Recent trades</h3>'+MPS.tlog.map(t=>`<div class="row"><div><b>with ${esc(t.w)}</b><small>Gave: ${esc(t.g.join(', ')||'nothing')} · Got: ${esc(t.r.join(', ')||'nothing')}</small></div></div>`).join('');
 h.insertAdjacentHTML('beforebegin',html)}catch(e){console.warn(e)}}}
Object.assign(CMD,{
 trAsk:c=>{if(TR)return;if(!MP.remote[c]){notify('⚠️','They need to be in your world','#ff8a7a');return}mpSendTo(c,{t:'tq'});notify('🤝','Trade request sent','#9fe0ff')},
 trYes:c=>{if(TR)return;mpSendTo(c,{t:'ta'});trOpen(c)},trNo:c=>mpSendTo(c,{t:'tn'}),
 trAdd:()=>{const v=(document.getElementById('trSel')||{}).value;if(!v||!TR)return;const[k,id]=v.split(':');if(TR.me.it.length<4)TR.me.it.push({k,id});trOffer()},
 trRem:i=>{if(!TR)return;TR.me.it.splice(+i,1);trOffer()},
 trCoin:()=>{if(!TR)return;const v=Math.max(0,Math.min(save.coins,Math.floor(+document.getElementById('trCo').value||0)));TR.me.co=v;trOffer()},
 trReady:()=>{if(!TR||TR.th.it.some(trBad))return;TR.r=1;trSend({t:'tr'});showTrade()},
 trConf:()=>{if(!TR||!TR.r||!TR.tr)return;TR.cf=1;trSend({t:'tc'});if(TR.tcf)TR.cd=3;showTrade()},
 trCancel:()=>{if(TR)trSend({t:'tx'});TR=null;CMD.close()},
 crMake:()=>{const n=mpClean(document.getElementById('crN').value,16).replace(/\*+/g,'').trim();let t=mpClean(document.getElementById('crT').value,4).toUpperCase().replace(/[^A-Z0-9]/g,'');if(n.length<3){notify('⚠️','Pick a crew name with at least 3 letters','#ff8a7a');return}if(t.length<2)t=n.replace(/[^A-Za-z0-9]/g,'').slice(0,4).toUpperCase()||'CREW';
  const f=document.getElementById('crF').value,now=Date.now();MPS.crew={id:MPS.code+'-'+now.toString(36),name:n,tag:t,flag:CREW_FLAGS.includes(f)?f:'🏴‍☠️',col:pick(CREW_COLS),cap:MPS.code,v:now,mem:{[MPS.code]:{n:mpName(),xp:0,ts:now}},gone:{}};mpStore();banner('⚓ Crew created!',MPS.crew.flag+' ['+t+'] '+n);showSocial()},
 crInvite:k=>{const c=crew();if(!c)return;mpSend(k,{t:'ci',c});notify('⚓','Crew invite sent to '+fName(k),'#9fe0ff')},
 crYes:fr=>{const c0=window.crInv&&window.crInv[fr];if(!c0||crew())return;const now=Date.now();const c=JSON.parse(JSON.stringify(c0));c.name=mpClean(c.name,16);c.tag=mpClean(c.tag,4);c.mem=c.mem||{};c.gone=c.gone||{};c.mem[MPS.code]={n:mpName(),xp:0,ts:now};MPS.crew=c;mpStore();banner('⚓ You joined '+c.name+'!','Crew level '+crLv(c)+' · +'+crLv(c)*2+'% coins');crSync();mpRefresh()},
 crNo:()=>{},
 crKick:k=>{const c=crew();if(!c||crCap(c)!==MPS.code)return;c.gone[k]=Date.now();c.v=Date.now();mpStore();mpSend(k,{t:'cr',c});crSync();showSocial()},
 crLeave:()=>{const c=crew();if(!c)return;c.gone[MPS.code]=Date.now();c.v=Date.now();crSync();MPS.crew=null;mpStore();banner('You left the crew','');showSocial()},
 crChat:()=>{CMD.close();mpOpenChat('@crew');mpi.placeholder='Message to your crew…'}});
document.head.insertAdjacentHTML('beforeend','<style>.trg{display:grid;grid-template-columns:1fr 1fr;gap:12px}@media(max-width:640px){.trg{grid-template-columns:1fr}}.btn[disabled]{opacity:.45;pointer-events:none}</style>');
/* keep networking, trade countdowns and crew sync running while a menu is open (the game pauses then) */
setInterval(()=>{try{if(typeof MP==='undefined'||!MP.on||!gameOn)return;trTick(.1);if(typeof isOpen==='function'&&isOpen())mpTick(.1)}catch(e){}},100);
