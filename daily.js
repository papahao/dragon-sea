/* Dragon Sea — v49: daily login rewards, daily quests, achievements & titles */
const dayNo=()=>Math.floor((Date.now()+8*3600000)/86400000); /* day changes at midnight Taiwan time */
const potAdd=n=>{save.pot=Math.min(typeof potCap==='function'?potCap():5,(save.pot||0)+n)};
function dlInit(){save.dl=save.dl||{last:0,streak:0,claimed:0,days:0};save.dq=save.dq||{day:0,list:[],bonus:0,sets:0};save.ach=save.ach||{};save.st2=save.st2||{sea:0,ghost:0,barrel:0,duel:0,raid:0}}
/* ---------- login rewards ---------- */
const LOGIN=[
 {ic:'💰',n:'Coins',d:()=>(600*save.lv).toLocaleString()+' coins',give:()=>{save.coins+=600*save.lv}},
 {ic:'🧪',n:'Potions',d:()=>'3 potions',give:()=>potAdd(3)},
 {ic:'✨',n:'XP boost',d:()=>'Half a level of XP',give:()=>gain(Math.round(need(save.lv)*.5))},
 {ic:'🎰',n:'Free spin',d:()=>'Gacha ready + coins for a spin',give:()=>{save.gachaAt=0;save.coins+=gachaCost()}},
 {ic:'💰',n:'Big coins',d:()=>(1500*save.lv).toLocaleString()+' coins',give:()=>{save.coins+=1500*save.lv}},
 {ic:'🐉',n:'Dragon Scales',d:()=>'2 Dragon Scales',give:()=>{save.scales=(save.scales||0)+2}},
 {ic:'🍎',n:'Fruit!',d:()=>'A random fruit',give:()=>dropFruit(P.x+40,P.y+30,1)}];
function dlCheck(){dlInit();const t=dayNo(),L=save.dl;if(L.last===t)return;L.streak=L.last===t-1?L.streak%7+1:1;L.last=t;L.claimed=0;store();setTimeout(showLogin,900)}
function showLogin(){dlInit();const L=save.dl;if(cine||!gameOn||(typeof nickNeeded==='function'&&nickNeeded())){setTimeout(showLogin,1500);return}
 open(`<h2>📅 Daily reward</h2><p>Play every day to build your streak. Day 7 gives a fruit! Miss a day and the streak starts again.</p>
 <div class="dlg">${LOGIN.map((r,i)=>{const d=i+1,st=d<L.streak||(d===L.streak&&L.claimed)?'got':d===L.streak?'now':'';return`<div class="dld ${st}"><small>Day ${d}</small><i>${st==='got'?'✅':r.ic}</i><b>${r.n}</b><small>${r.d()}</small></div>`}).join('')}</div>
 <div class="acts">${L.claimed?'<button class="btn alt" data-c="close">Come back tomorrow!</button>':`<button class="btn" data-c="dlClaim">Claim day ${L.streak}</button>`}</div>`,'login')}
/* ---------- daily quests ---------- */
const DQ_POOL=[
 {t:'kill',n:()=>20+Math.round(save.lv/2),txt:n=>`Defeat ${n} enemies`},
 {t:'elite',n:()=>3,txt:n=>`Defeat ${n} elite enemies`},
 {t:'boss',n:()=>save.lv>=8?2:1,txt:n=>`Beat ${n} boss${n>1?'es':''}`},
 {t:'sea',n:()=>3,txt:n=>`Survive ${n} sea events`,lv:5},
 {t:'barrel',n:()=>5,txt:n=>`Find ${n} floating barrels`,lv:3},
 {t:'quest',n:()=>2,txt:n=>`Finish ${n} quests`},
 {t:'raid',n:()=>1,txt:n=>'Clear a raid',lv:55},
 {t:'duel',n:()=>1,txt:n=>'Win a duel',mp:1}];
function dqRoll(){dlInit();const t=dayNo();if(save.dq.day===t)return;const pool=DQ_POOL.filter(q=>(!q.lv||save.lv>=q.lv)&&(!q.mp||(typeof MPS!=='undefined'&&MPS.mode==='mp'&&Object.keys(MPS.friends).length)));
 const pick3=[];const p=[...pool];while(pick3.length<3&&p.length){const i=Math.floor(Math.random()*p.length);pick3.push(p.splice(i,1)[0])}
 save.dq={day:t,list:pick3.map(q=>({t:q.t,n:q.n(),p:0,done:0})),bonus:0,sets:save.dq.sets||0};store()}
function dq(t,k){if(!save.dq||save.dq.day!==dayNo())return;let ch=0;for(const q of save.dq.list){if(q.t!==t||q.done)continue;q.p=Math.min(q.n,q.p+(k||1));ch=1;
  if(q.p>=q.n){q.done=1;const c=900*save.lv;save.coins+=c;gain(Math.round(need(save.lv)*.3));notify('📅','Daily quest done! +'+c.toLocaleString()+' coins','#7dff8a');SFX.quest&&SFX.quest()}}
 if(ch&&!save.dq.bonus&&save.dq.list.length&&save.dq.list.every(q=>q.done)){save.dq.bonus=1;save.dq.sets=(save.dq.sets||0)+1;const c=2500*save.lv;save.coins+=c;potAdd(2);save.scales=(save.scales||0)+1;banner('📅 All daily quests done!','Bonus chest: +'+c.toLocaleString()+' coins · 2 potions · 1 Dragon Scale')}}
const dqName=q=>{const d=DQ_POOL.find(x=>x.t===q.t);return d?d.txt(q.n):q.t};
/* ---------- achievements ---------- */
const RCL=()=>(save.raidClears||0)+(save.voidClears||0)+(save.kitClears||0);
const ACH=[
 ['lv10','Getting Started','Reach level 10','⭐',()=>save.lv>=10,{c:5000}],
 ['lv30','Seasoned Pirate','Reach level 30','⭐',()=>save.lv>=30,{c:30000},'Seasoned Pirate'],
 ['lv55','Legend of the Sea','Reach level 55','🌟',()=>save.lv>=55,{c:100000}],
 ['lv70','Max Level','Reach level 70','👑',()=>save.lv>=70,{c:300000},'Sea King'],
 ['k100','Brawler','Defeat 100 enemies','👊',()=>(save.kills||0)>=100,{c:8000}],
 ['k1000','Warrior','Defeat 1,000 enemies','⚔️',()=>(save.kills||0)>=1000,{c:60000},'Warrior'],
 ['k5000','Unstoppable','Defeat 5,000 enemies','💀',()=>(save.kills||0)>=5000,{c:250000},'Unstoppable'],
 ['e50','Elite Hunter','Defeat 50 elite enemies','🎯',()=>(save.elites||0)>=50,{c:40000}],
 ['b1','Boss Breaker','Beat your first boss','🗡️',()=>Object.keys(save.boss||{}).length>=1,{c:5000}],
 ['b10','Boss Collector','Beat 10 different bosses','🏅',()=>Object.keys(save.boss||{}).length>=10,{c:80000},'Boss Collector'],
 ['ign','Dragon Slayer','Defeat Ignivar, the Ember Dragon','🐉',()=>!!save.won,{c:100000},'Dragon Slayer'],
 ['dawk','Dragon Awakened','Awaken the Dragon Fruit','🔥',()=>!!save.dawk,{c:150000},'Awakened Dragon'],
 ['kawk','Kitsune Awakened','Awaken the Kitsune Fruit','🦊',()=>!!save.kawk,{c:150000}],
 ['t9','Nine Tails','Grow all 9 Kitsune tails','🦊',()=>(save.ktails||0)>=9,{c:200000},'Nine-Tailed Master'],
 ['r1','Raider','Clear a raid','🛡️',()=>RCL()>=1,{c:50000}],
 ['r5','Raid Veteran','Clear 5 raids','🛡️',()=>RCL()>=5,{c:150000},'Raid Veteran'],
 ['cat','Cataclysm','Defeat the Cataclysm Dragon','🌋',()=>(save.catWins||0)>=1,{c:250000},'Cataclysm Breaker'],
 ['sea25','Old Salt','Survive 25 sea events','⛵',()=>save.st2.sea>=25,{c:50000},'Old Salt'],
 ['gh10','Ghost Buster','Sink 10 ghost ships','👻',()=>save.st2.ghost>=10,{c:120000},'Ghost Buster'],
 ['bar50','Barrel Diver','Find 50 floating barrels','🛢️',()=>save.st2.barrel>=50,{c:30000}],
 ['sec','Secret Keeper','Find every secret','✦',()=>typeof secCount==='function'&&secCount()>=SEC_TOTAL,{c:200000},'Secret Keeper'],
 ['rich','Millionaire','Hold 1,000,000 coins','💰',()=>save.coins>=1e6,{pot:5},'Millionaire'],
 ['fr1','Best Buds','Make a friend','👥',()=>typeof MPS!=='undefined'&&Object.keys(MPS.friends).length>=1,{c:10000}],
 ['d1','Duelist','Win a duel','⚔️',()=>typeof MPS!=='undefined'&&MPS.w>=1,{c:10000}],
 ['d10','Champion','Win 10 duels','🏆',()=>typeof MPS!=='undefined'&&MPS.w>=10,{c:100000},'Champion'],
 ['dl7','Every Day','Reach a 7-day login streak','📅',()=>save.dl.streak>=7,{c:50000}],
 ['dq10','Daily Grinder','Finish all daily quests on 10 days','📅',()=>(save.dq.sets||0)>=10,{c:80000},'Daily Grinder']].map(([id,n,d,ic,ok,rew,title])=>({id,n,d,ic,ok,rew,title}));
function achGive(a){const r=a.rew;if(r.c)save.coins+=Math.round(r.c);if(r.pot)potAdd(r.pot)}
function achCheck(quiet){dlInit();const got=[];for(const a of ACH){if(save.ach[a.id])continue;let ok=0;try{ok=a.ok()}catch(e){}if(ok){save.ach[a.id]=Date.now();achGive(a);got.push(a)}}
 if(!got.length)return;store();
 if(quiet&&got.length>1){notify('🏆',`You've already earned ${got.length} achievements! Rewards added.`,'#ffd23a');return}
 for(const a of got){notify(a.ic,'Achievement: '+a.n+(a.rew.c?' · +'+a.rew.c.toLocaleString()+' coins':''),'#ffd23a');if(!quiet)banner('🏆 '+a.n,a.d+(a.title?' · New title: '+a.title:''))}}
const myTitles=()=>{const t=ACH.filter(a=>a.title&&save.ach[a.id]).map(a=>a.title);for(const x of['Dragonslayer Supreme','Master Explorer','Beast Hunter','Castle Breaker','Rift Walker'])if(save.title===x||save.titles&&save.titles[x])t.push(x);return[...new Set(t)]};
function showAch(){dlInit();const n=Object.keys(save.ach).length,ts=myTitles();
 open(`${tabs('ach')}<h2>🏆 Achievements <small>${n} / ${ACH.length}</small></h2>
 <div class="row"><div><b>Your title</b><small>Shown above your character in multiplayer.</small></div><select class="adin" id="ttlSel" style="max-width:220px"><option value="">None</option>${ts.map(t=>`<option ${save.showTitle===t?'selected':''}>${esc(t)}</option>`).join('')}</select></div>
 <div class="achg">${ACH.map(a=>{const g=save.ach[a.id];return`<div class="ach ${g?'got':''}"><i>${g?a.ic:'🔒'}</i><div><b>${a.n}</b><small>${a.d}</small><small class="gold">${a.rew.c?'+'+a.rew.c.toLocaleString()+' coins':'+'+a.rew.pot+' potions'}${a.title?' · title “'+a.title+'”':''}</small></div></div>`}).join('')}</div>`,'ach');
 const s=document.getElementById('ttlSel');s.addEventListener('change',()=>{save.showTitle=s.value||null;store();notify('🏷️',s.value?'Title: '+s.value:'Title hidden','#9fe0ff')})}
/* ---------- hooks ---------- */
{const _k=kill;kill=function(m){const was=m&&m.dead;_k.apply(this,arguments);if(!m||was||!m.dead||m.temp||m.pvp||m.isDragon)return;dq('kill');if(m.elite)dq('elite');if(m.boss)dq('boss')}}
{const _kd=killDragon;killDragon=function(){_kd.apply(this,arguments);dq('boss')}}
{const _cq=completeQ;completeQ=function(q){const was=save.q[q.id];_cq.apply(this,arguments);if(was!=='done'&&save.q[q.id]==='done')dq('quest')}}
{const _es=endSea;endSea=function(win){const c=SEA.cur;_es.apply(this,arguments);if(c&&win){dlInit();save.st2.sea++;dq('sea');if(c.k==='ghost')save.st2.ghost++}}}
if(typeof raidWin==='function'){const _rw=raidWin;raidWin=function(){_rw.apply(this,arguments);dq('raid')}}
if(typeof mpDuelEnd==='function'){const _de=mpDuelEnd;mpDuelEnd=function(won){const a=!!MP.duel;_de.apply(this,arguments);if(a&&won){dlInit();save.st2.duel++;dq('duel')}}}
{let achT=3,bOn=-1;const _u=update;update=function(dt){const on=barrels.reduce((n,b)=>n+(b.on?1:0),0);_u(dt);if(!gameOn||!save||!save.dl)return;const on2=barrels.reduce((n,b)=>n+(b.on?1:0),0);if(on2<on){save.st2.barrel+=on-on2;dq('barrel',on-on2)}
 achT-=dt;if(achT<=0){achT=2;if(!cine)achCheck(0);if(save.dq.day!==dayNo()){dqRoll()}if(save.dl.last!==dayNo())dlCheck()}}}
{const _b=boot;boot=function(){_b.apply(this,arguments);dlInit();dqRoll();achCheck(1);dlCheck()}}
/* quests panel: daily section; tab bar: achievements */
{const _sq=showQuests;showQuests=function(){_sq.apply(this,arguments);dlInit();if(save.dq.day!==dayNo())dqRoll();const h=pn.querySelector('h2');if(!h)return;const L=save.dl,left=Math.max(0,(dayNo()+1)*86400000-8*3600000-Date.now()),hh=Math.floor(left/3600000),mm=Math.floor(left%3600000/60000);
 h.insertAdjacentHTML('afterend',`<div class="dqb"><h3>📅 Daily quests <small>new ones in ${hh} h ${mm} min</small></h3>${save.dq.list.map(q=>`<div class="row"><div><b>${q.done?'✅ ':''}${dqName(q)}</b><div class="qbar"><i style="width:${Math.round(q.p/q.n*100)}%"></i></div></div><b class="gold">${q.p} / ${q.n}</b></div>`).join('')}<p class="mut">Each: +${(900*save.lv).toLocaleString()} coins and XP · All 3: bonus chest ${save.dq.bonus?'✅ claimed':''} · Login streak: day ${L.streak||1} <button class="btn alt" style="font-size:12px;padding:3px 10px;min-height:0" data-c="dlShow">Daily reward</button></p></div>`)}}
Object.assign(CMD,{ach:showAch,dlShow:showLogin,dlClaim:()=>{const L=save.dl;if(L.claimed)return;const r=LOGIN[(L.streak||1)-1];L.claimed=1;L.days=(L.days||0)+1;r.give();store();SFX.quest&&SFX.quest();notify(r.ic,'Day '+L.streak+' reward: '+r.d(),'#7dff8a');CMD.close();if(L.streak===7)banner('🎉 7-day streak!','A fruit has appeared next to you')}});
document.head.insertAdjacentHTML('beforeend',`<style>
.dlg{display:grid;grid-template-columns:repeat(auto-fit,minmax(88px,1fr));gap:8px;margin:10px 0}
.dld{background:#0004;border:2px solid #f2c14e33;border-radius:12px;padding:8px 6px;text-align:center;display:flex;flex-direction:column;gap:2px;align-items:center}
.dld i{font-style:normal;font-size:26px}.dld b{font-size:13px}.dld small{font-size:11px;opacity:.8}
.dld.now{border-color:var(--gold);background:#f2c14e22;box-shadow:0 0 14px #f2c14e55}.dld.got{opacity:.55}
.dqb{background:#0003;border:1px solid #f2c14e44;border-radius:12px;padding:4px 10px 2px;margin-bottom:10px}
.qbar{height:6px;background:#0006;border-radius:4px;margin-top:5px;overflow:hidden;max-width:260px}.qbar i{display:block;height:100%;background:#7dff8a}
.achg{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:8px}
.ach{display:flex;gap:10px;align-items:center;background:#0003;border-radius:12px;padding:8px 10px;opacity:.55}
.ach.got{opacity:1;border:1px solid #f2c14e66;background:#f2c14e14}.ach i{font-style:normal;font-size:24px;width:30px;text-align:center}
.ach small{display:block;font-size:12px}.ach .gold{color:var(--gold)}
</style>`);
