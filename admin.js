/* Dragon Sea — hidden admin panel (open with the ` key or 5 quick taps on the title) */
const ADM={on:0,god:0,ohk:0,ts:1,moves:0};
const ADM_H=2480550522417146;
const cyrb53=(str,seed=7)=>{let h1=0xdeadbeef^seed,h2=0x41c6ce57^seed;for(let i=0,ch;i<str.length;i++){ch=str.charCodeAt(i);h1=Math.imul(h1^ch,2654435761);h2=Math.imul(h2^ch,1597334677)}h1=Math.imul(h1^(h1>>>16),2246822507);h1^=Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507);h2^=Math.imul(h1^(h1>>>13),3266489909);return 4294967296*(2097151&h2)+(h1>>>0)};
function openAdmin(){if(menu==='title')return;if(ADM.on)return showAdmin();
 open(`<h2>Locked</h2><p class="mut">Enter passcode.</p><form id="admf"><input id="admpw" type="password" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" class="adin" aria-label="Passcode"><div class="acts"><button class="btn" type="submit">Unlock</button><button class="btn alt" type="button" data-c="close">Cancel</button></div></form>`,'admlogin');
 const f=document.getElementById('admf');f.addEventListener('submit',e=>{e.preventDefault();const v=document.getElementById('admpw').value.replace(/\s+/g,'').toLowerCase();if(cyrb53(v)===ADM_H){ADM.on=1;showAdmin()}else{document.getElementById('admpw').value='';text(P.x,P.y-50,'Wrong passcode','#ff8a7a',14)}});
 setTimeout(()=>{const i=document.getElementById('admpw');if(i)i.focus()},30)}
let admMsg='';
function teleTargets(){const t=[];for(const I of IS)t.push([`isl:${I.id}`,`Island · ${I.name}`]);
 for(const m of mobs)if(m.boss&&!m.temp)t.push([`boss:${m.t}`,`Boss · ${m.n}`]);t.push(['dragon','Boss · Ignivar (lair)']);
 for(const n of npcs)if(!n.shop&&!n.gacha)t.push([`npc:${n.id}`,`NPC · ${n.n}`]);return t}
function showAdmin(){const opt=(a)=>a.map(([v,n])=>`<option value="${esc(v)}">${esc(n)}</option>`).join('');
 const items=Object.keys(ITEMS).map(id=>[id,`${CAT[ITEMS[id].type]} · ${ITEMS[id].name} (${RAR[ITEMS[id].rar].n})`]).sort((a,b)=>a[1].localeCompare(b[1]));
 const bosses=Object.keys(EN).filter(k=>EN[k].boss).map(k=>[k,EN[k].n]).concat([['dragon','Ignivar (teleport to lair)']]);
 const qs=Q.map(q=>[q.id,`${q.id} · ${q.name} [${save.q[q.id]||'—'}]`]);const duels=QL.filter(q=>q.ty==='duel').map(q=>[q.id,EN[q.t].n]);
 open(`<h2>Admin panel</h2>${admMsg?`<p class="cwarn" style="background:#1a4a2a;border-color:#7dff8a">${esc(admMsg)}</p>`:''}
 <h3>Teleport to island</h3><div class="adr" style="flex-wrap:wrap">${IS.filter(I=>!I.raid).map(I=>`<button class="btn ${landAt(P.x,P.y)===I?'':'alt'}" data-c="admTpI" data-v="${I.id}" style="padding:6px 10px;font-size:13px">${esc(I.name)}<span style="opacity:.7;font-weight:600"> · ${esc(I.lv||'Lv '+I.min)}</span></button>`).join('')}</div>
 <h3>Player</h3><div class="adr"><input id="admLv" type="number" min="1" max="70" value="${save.lv}" class="adin sm" aria-label="Level"><button class="btn" data-c="admLv">Set level</button><button class="btn alt" data-c="admLvMax">Max level (70)</button><button class="btn alt" data-c="admCoins" data-v="10000">+10k coins</button><button class="btn alt" data-c="admCoins" data-v="1000000">+1M coins</button><button class="btn alt" data-c="admPts">+10 stat points</button></div>
 <div class="adr"><button class="btn ${ADM.god?'':'alt'}" data-c="admGod">God mode: ${ADM.god?'ON':'off'}</button><button class="btn ${ADM.ohk?'':'alt'}" data-c="admOhk">One-hit kills: ${ADM.ohk?'ON':'off'}</button><button class="btn alt" data-c="admHeal">Full heal</button><button class="btn alt" data-c="admCd">Reset cooldowns</button><button class="btn alt" data-c="admMast">Max all mastery</button><button class="btn ${ADM.moves?'':'alt'}" data-c="admMoves">Unlock all moves: ${ADM.moves?'ON':'off'}</button></div>
 <h3>Items</h3><div class="adr"><select id="admItem" class="adin">${opt(items)}</select><button class="btn" data-c="admGive">Give</button><button class="btn alt" data-c="admAll">Give all gear</button></div>
 <h3>Raid &amp; Dragon</h3><div class="adr"><button class="btn" data-c="admRaid">Start Raid</button><button class="btn alt" data-c="admGate">Teleport to Raid Gate</button><button class="btn alt" data-c="admVoid">Start Void Rift</button><button class="btn alt" data-c="admRift">Teleport to Void Rift</button><button class="btn alt" data-c="admAsc">Unlock Ascended Fist</button><button class="btn alt" data-c="admAwk">${save.dawk?'Un-awaken Dragon':'Awaken Dragon'}</button></div>
 <h3>Fruits</h3><div class="adr"><select id="admFruit" class="adin">${opt(Object.keys(ITEMS).filter(k=>ITEMS[k].type==='fruit').map(id=>[id,`${ITEMS[id].name} (${RAR[ITEMS[id].rar].n})`]).sort((a,b)=>a[1].localeCompare(b[1])))}</select><button class="btn" data-c="admFEat">Eat now</button><button class="btn alt" data-c="admFStore">Store it</button><button class="btn alt" data-c="admFAll">Give all fruits</button></div>
 <div class="adr"><button class="btn alt" data-c="admPerks">All perks + points</button><button class="btn alt" data-c="admTrink">All trinkets</button><button class="btn alt" data-c="admSec">Mark all secrets found</button><button class="btn" data-c="admSecG">Secrets guide</button><button class="btn alt" data-c="admPot">Full potions</button></div>
 <h3>World</h3><div class="adr"><select id="admTp" class="adin">${opt(teleTargets())}</select><button class="btn" data-c="admTp">Teleport</button></div>
 <div class="adr"><select id="admSp" class="adin">${opt(bosses)}</select><button class="btn" data-c="admSpawn">Spawn boss here</button><button class="btn alt" data-c="admRes">Respawn all bosses</button></div>
 <div class="adr"><button class="btn alt" data-c="admMap">Reveal map</button><button class="btn alt" data-c="admGacha">Skip gacha cooldown</button>${[.5,1,2].map(v=>`<button class="btn ${ADM.ts===v?'':'alt'}" data-c="admTs" data-v="${v}">Speed ×${v}</button>`).join('')}</div>
 <h3>Sea events</h3><div class="adr"><select id="admSeaK" class="adin">${opt([['pirate','Pirate raid'],['shark','Sea Beast'],['storm','Thunderstorm'],['whirl','Whirlpool'],['wreck','Shipwreck debris'],['merchant','Merchant ship'],['ghost','Ghost ship']])}</select><button class="btn" data-c="admSea">Start sea event</button></div>
 <h3>Quests</h3><div class="adr"><select id="admQ" class="adin">${opt(qs)}</select><button class="btn" data-c="admQDone">Complete</button><button class="btn alt" data-c="admQAcc">Accept</button><button class="btn alt" data-c="admQReset">Reset</button></div>
 <div class="adr"><select id="admDuel" class="adin">${opt(duels)}</select><button class="btn" data-c="admDuel">Start duel</button></div>
 <h3>Danger zone</h3><div class="adr"><button class="btn alt" data-c="admReset" style="border-color:#ff6b5b;color:#ff8a7a">Reset save…</button><button class="btn alt" data-c="close">Close</button></div>`,'admin');admMsg=''}
const val=id=>{const e=document.getElementById(id);return e?e.value:''};
const done=(m)=>{admMsg=m;store();showAdmin()};
function tpTo(x,y){P.sail=0;P.dead=0;arena=null;P.x=x;P.y=y;cam.x=x;cam.y=y;fade=.6;let b=null;for(const I of IS)if(I.D){const d=D(x,y,I.D[0],I.D[1]);if(!b||d<b.d)b={d,I}}if(b){boat.x=b.I.D[0];boat.y=b.I.D[1]+165}}
Object.assign(CMD,SEA_CMD,RAID_CMD);
Object.assign(CMD,{
 admSea:()=>{const k=val('admSeaK');if(!P.sail){const I=IS[save.spawnIsl]||IS[0];boat.x=I.D[0];boat.y=I.D[1]+700;P.sail=1;P.x=boat.x;P.y=boat.y;cam.x=P.x;cam.y=P.y}ov.classList.remove('on');menu=null;startSea(k)},
 admLvMax:()=>{const o=save.lv;save.lv=LVCAP;save.xp=0;if(LVCAP>o)save.pts+=3*(LVCAP-o);P.hp=maxHp();done('Level set to '+LVCAP)},admLv:()=>{const v=cl(Math.round(+val('admLv')||1),1,LVCAP),o=save.lv;save.lv=v;save.xp=0;if(v>o)save.pts+=3*(v-o);P.hp=maxHp();done('Level set to '+v)},
 admCoins:v=>{save.coins+=+v;done(`+${(+v).toLocaleString()} coins`)},admPts:()=>{save.pts+=10;done('+10 stat points')},
 admGod:()=>{ADM.god=!ADM.god;done('God mode '+(ADM.god?'on':'off'))},admOhk:()=>{ADM.ohk=!ADM.ohk;done('One-hit kills '+(ADM.ohk?'on':'off'))},
 admHeal:()=>{P.hp=maxHp();P.poi=P.burn=null;P.stun=0;done('Healed')},admCd:()=>{P.cd={};P.dashT=0;done('Cooldowns reset')},
 admMast:()=>{for(const id in ITEMS)save.mast[id]=100;done('Mastery maxed for every item in the game')},admFEat:()=>{const id=val('admFruit');if(!ITEMS[id])return;if(P.form)endForm();eatFruit(id);done('You ate the '+ITEMS[id].name)},admFStore:()=>{const id=val('admFruit');if(!ITEMS[id])return;save.stored=save.stored||[];save.stored.push(id);done(ITEMS[id].name+' stored'+(save.stored.length>3?` (${save.stored.length} stored, over the normal limit of 3)`:''))},admFAll:()=>{save.stored=save.stored||[];for(const id in ITEMS)if(ITEMS[id].type==='fruit')save.stored.push(id);done('Every fruit added to storage ('+save.stored.length+' stored)')},admTpI:v=>{const el=document.getElementById('admTp');if(!el)return;el.value='isl:'+v;CMD.admTp()},admVoid:()=>{if(RAID){done('A raid is already running');return}closeOv();raidStart(true,'void')},admRift:()=>{tpTo(RIFT.x,RIFT.y+70);closeOv()},admAsc:()=>{if(!save.own.includes('ascended'))save.own.push('ascended');save.eq.style='ascended';save.mast.ascended=save.mast.ascended||0;done('Ascended Fist unlocked and equipped')},admRaid:()=>{if(typeof RAID!=='undefined'&&RAID){done('A raid is already running');return}closeOv();raidStart(true)},admGate:()=>{tpTo(GATE.x,GATE.y+70);closeOv()},admAwk:()=>{if(P.form&&P.form.id==='dragon')endForm();if(save.dawk){save.dawk=0;save.dmode='norm'}else{save.dawk=1;save.dmode='awk'}dModeApplied=null;applyDragonMode();done(save.dawk?'Dragon fruit awakened':'Dragon fruit back to normal (not awakened)')},admMoves:()=>{ADM.moves=ADM.moves?0:1;done(ADM.moves?'Every move and flight unlocked':'Moves back to normal unlocking')},admSecG:()=>showSecGuide(),admSecTp:v=>secTp(v),
 admGive:()=>{const id=val('admItem'),it=ITEMS[id];if(!it)return;if(it.type==='fruit'){foundFruit({k:'fruit',id,x:P.x,y:P.y,cool:0});return}if(!save.own.includes(id))save.own.push(id);save.eq[it.type]=id;save.slot=SLOTS.indexOf(it.type);done('Gave and equipped '+it.name)},
 admAll:()=>{for(const id in ITEMS)if(ITEMS[id].type!=='fruit'&&!save.own.includes(id))save.own.push(id);done('All styles, swords and guns added')},
 admPerks:()=>{const p=pk();for(const k in PERKS)p.learned[k]=1;done('All perks learned (equip up to 4 in Perks)')},
 admTrink:()=>{for(const k in TRINK)giveTrinket(k);done('All trinkets given')},admSec:()=>{save.sec=save.sec||{};for(const id in SECS)save.sec[id]=1;done('All secrets marked found')},
 admPot:()=>{save.pot=5;done('Potions full')},
 admTp:()=>{const v=val('admTp'),[k,id]=v.split(':');if(k==='isl'){const I=IS[+id];if(I.D)tpTo(I.D[0],I.D[1]-60);else{const s=I.S[0];let x=s[0],y=s[1]+s[3]*.5;for(let kk=.5;kk>0;kk-=.1){y=s[1]+s[3]*kk;if(walk(x,y))break}tpTo(x,y)}}
  else if(k==='boss'){const m=mobs.find(m=>m.t===id&&!m.temp);tpTo(m.hx-(m.ar||300)*.9,m.hy)}else if(k==='dragon'){save.boss.warden=1;const L=IS[4].L;tpTo(L[0],L[1]+L[2]*.85)}else if(k==='npc'){const n=NPCBY[id];tpTo(n.x,n.y+60)}
  admMsg='Teleported';store();ov.classList.remove('on');menu=null},
 admSpawn:()=>{const t=val('admSp');if(t==='dragon'){save.boss.warden=1;const L=IS[4].L;tpTo(L[0],L[1]+L[2]*.85);ov.classList.remove('on');menu=null;return}endArena();let x=P.x+170,y=P.y;if(!walk(x,y)){x=P.x;y=P.y-170}const m=mk(t,x,y,0,0);m.temp=1;m.ar=420;mobs.push(m);startArena(m);ov.classList.remove('on');menu=null},
 admRes:()=>{for(const m of mobs)if(m.boss&&!m.temp&&m.dead){Object.assign(m,mk(m.t,m.hx,m.hy,m.isl,0),{ar:m.ar})}if(dragon&&dragon.dead)Object.assign(dragon,mkDragon(IS[4]));done('All bosses respawned')},
 admMap:()=>{for(const I of IS){save.disc[I.id]=1;save.seenI=save.seenI||{};save.seenI[I.id]=1}done('Map revealed')},admGacha:()=>{save.gachaAt=0;done('Gacha ready')},
 admTs:v=>{ADM.ts=+v;done('Game speed ×'+v)},
 admQDone:()=>{const q=QBY[val('admQ')];if(!q)return;if(save.q[q.id]==='done')return done('Already complete');save.q[q.id]='act';completeQ(q);done('Completed '+q.name)},
 admQAcc:()=>{const q=QBY[val('admQ')];if(q){acceptQ(q);done('Accepted '+q.name)}},
 admQReset:()=>{const id=val('admQ');delete save.q[id];delete save.qp[id];if(save.gp)delete save.gp[id];done('Reset '+id)},
 admDuel:()=>{const q=QBY[val('admDuel')];if(!q)return;ov.classList.remove('on');menu=null;startDuel(q)},
 admReset:()=>open(`<h2>Reset save?</h2><p>This wipes everything: level, items, fruits, quests, secrets and perks. It can't be undone.</p><div class="acts"><button class="btn" data-c="admResetYes" style="background:#ff6b5b">Yes, wipe my save</button><button class="btn alt" data-c="admBack">Cancel</button></div>`,'admin'),
 admResetYes:()=>{try{localStorage.removeItem(SK)}catch(e){}save=fresh();menu=null;ov.classList.remove('on');boot();showTitle()},admBack:showAdmin});
{let taps=[];document.querySelector('header h1').addEventListener('click',()=>{const n=performance.now();taps=taps.filter(t=>n-t<1500);taps.push(n);if(taps.length>=5){taps=[];au();openAdmin()}})}

/* ---------- secrets guide ---------- */
const SEC_HOW={
 bottle:['On the beach of Palm Cove.','Walk up to the bottle and press E to pick it up.','Reward: 300 coins and Gull Rock appears on your map.'],
 palm:['A palm tree on Palm Cove that looks a little golden.','Stand next to it and hit it 5 times with basic attacks (or press E to shake it).','Reward: Golden Coconut (+25 max HP).'],
 fairy:['A ring of mushrooms on Mistwood Isle.','Stand in the middle of the ring and do not move for 5 seconds.','Reward: a free fruit drops.'],
 hermit:['A hollow tree on Mistwood Isle.','Press E to knock, then answer the riddle: the answer is "A map".','A wrong answer makes him wait 30 seconds. Reward: Hermit\'s Lens.'],
 icechest:['A chest frozen in ice on Frostbite Reef.','Melt it with any fire or magma attack (Flame or Magma fruit, Ember style).','Reward: 6000 coins and 2 potions.'],
 snowman:['A snowman on Frostbite Reef.','Hit it with a basic attack. It comes alive: defeat it.','Reward: Frost Scarf (take 5% less damage).'],
 tomb:['The tiles in front of the Sphinx on Sunken Sands.','Step on the tiles in this order: Star, Sun, Moon. A wrong tile resets it.','Reward: 5000 coins and 2 potions.'],
 camel:['A lost camel on Sunken Sands.','Press E to lead it, then walk to Scholar Amira on the same island. It follows you.','Reward: Desert Compass (+10% movement speed).'],
 koi:['A lava pool on Ember Peak.','Press E to fish only while the lava is bubbling. Get 3 bites.','Reward: Ember Koi (+5% damage).'],
 egg:['Shell fragments on Ember Peak, away from the dragon lair.','Walk up to them and press E to examine.','Reward: 3000 coins and XP.'],
 nest:['A gull nest on Gull Rock (the secret island).','Press E to search it.','Reward: 1500 coins and a full potion bag.'],
 statue:['A statue facing the sunset on Gull Rock.','Press E to touch it.','Reward: Sailor\'s Charm (boat 20% faster).'],
 rod:['A lightning rod on Storm Isle.','Stand right next to it during the thunderstorm and wait for lightning to strike near you.','Reward: Storm Charm (skill cooldowns 10% shorter).'],
 journal:['Raiko\'s journal on Storm Isle.','Press E to pick it up.','Reward: 1000 coins and a clue about the bell.'],
 bell:['A cursed bell on Skull Atoll.','Press E to ring it. The ghost captain appears: defeat him.','Reward: Cursed Cutlass (legendary sword).'],
 log:['The captain\'s log on Skull Atoll.','Press E to read it.','Reward: 2000 coins.']};
function showSecGuide(){let h=`<h2>Secrets guide</h2><p class="sub">${secCount()} / ${SEC_TOTAL} found. Teleport takes you right next to the secret.</p>`;
 for(let i=0;i<IS.length;i++){const L=Object.keys(SECS).filter(k=>SECS[k].isl===i);if(!L.length)continue;h+=`<h3>${esc(IS[i].name)}</h3>`;
  for(const k of L){const s=SECS[k],w=SEC_HOW[k]||['','',''],f=secFound(k);h+=`<div class="adr" style="display:block;border:1px solid rgba(255,255,255,.12);border-radius:10px;padding:8px 10px;margin:6px 0"><b>${f?'✔':'✦'} ${esc(s.name)}</b>${f?' <span style="color:#7dff8a">found</span>':''}<br><span style="opacity:.8">Where: ${esc(w[0])}</span><br>How: ${esc(w[1])}<br><span style="opacity:.8">${esc(w[2])}</span><br><button class="btn" style="margin-top:6px" data-c="admSecTp" data-v="${k}">Teleport</button></div>`}}
 open(h+`<div class="acts"><button class="btn alt" data-c="admBack">Back</button><button class="btn" data-c="close">Close</button></div>`,'admin')}
function secTp(k){const s=SECS[k];let x=s.x,y=s.y;if(k==='tomb'){x=SPHINX.x;y=SPHINX.y+190}else{for(const[dx,dy]of[[0,55],[55,0],[-55,0],[0,-55],[40,40],[-40,40]])if(walk(s.x+dx,s.y+dy)){x=s.x+dx;y=s.y+dy;break}}
 if(k==='camel'&&s.follow){x=s.x;y=s.y+60}tpTo(x,y);closeOv();text(P.x,P.y-60,s.name,'#f2c14e',15)}
