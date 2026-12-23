/* Dragon Sea — v91: language picker (English / 繁體中文), tutorial, help card, one-time hints */
let LANG=null;try{LANG=localStorage.getItem('dragonSea.lang')}catch(e){}
const ZH=()=>LANG==='zh';
const L=(en,zh)=>ZH()?zh:en;

/* ================= 1. translation of the parts you need to know ================= */
const ZHD={
 'Bag':'背包','🎒 Bag':'🎒 背包','Stats':'能力值','Perks':'天賦','Quests':'任務','Map':'地圖','Settings':'設定','⚙️ Settings':'⚙️ 設定','Friends':'好友','Chat':'聊天','Close':'關閉',
 '🏆 Awards':'🏆 成就','🐾 Pets':'🐾 寵物','🏆 Achievements':'🏆 成就','⚔️ Gear':'⚔️ 裝備','🍎 Fruits':'🍎 果實','🧪 Items':'🧪 道具',
 '👊 Style':'👊 格鬥風格','🗡️ Sword':'🗡️ 劍','🔫 Gun':'🔫 槍','🍎 Fruit':'🍎 果實','Fighting styles':'格鬥風格','Swords':'劍','Guns':'槍','Fruit':'果實','Sword':'劍','Gun':'槍','Melee':'近戰','Defense':'防禦',
 'Equipped':'已裝備','✔ Equipped':'✔ 已裝備','Equip':'裝備','Eat':'吃掉','Drop':'丟掉','Store':'存放','Eaten fruit':'已吃的果實','Stored fruits':'存放的果實','Supplies':'補給品','Health potions':'回復藥水','Trinkets':'飾品','Quest items':'任務道具','Nothing yet.':'還沒有東西。','Empty.':'空的。',
 '▶ Play':'▶ 開始遊戲','Resume':'繼續','Single player':'單人遊戲','Multiplayer':'多人遊戲','Play on your own, offline.':'自己一個人玩（離線）。','New adventure':'新冒險','Start a new adventure':'開始新的冒險','A new adventure awaits.':'新的冒險正在等著你。','📥 Load a save':'📥 讀取存檔','Load a save':'讀取存檔','Back up':'備份','Back up my progress':'備份我的進度','🎬 Watch intro':'🎬 觀看開場','Watch the intro':'觀看開場動畫',
 'Sound volume':'音量','Screen shake':'畫面震動','Damage numbers':'傷害數字','Show FPS':'顯示 FPS','Graphics quality':'畫質','Touch button size':'觸控按鈕大小','Game mode':'遊戲模式','Reward pop-ups':'獎勵提示','Weather & night effects':'天氣與夜晚效果',
 'On':'開','Off':'關','Auto':'自動','Low':'低','Medium':'中','High':'高','Small':'小','Large':'大','Reduced':'減少','Full':'完整',
 'Active':'進行中','Available':'可接取','All':'全部','Offense':'攻擊','Utility':'輔助','Vitality':'生命',
 'Ready':'就緒','Basic attack':'普通攻擊','Learn · 1 point':'學習 · 1 點','Max Level':'最高等級','Your title':'你的稱號',
 'Common':'普通','Rare':'稀有','Legendary':'傳說','Mythic':'神話','Godly':'神級',
 'You haven\'t eaten a fruit.':'你還沒吃果實。',
 'Eat devil fruits, master fighting styles, wield legendary swords and guns, and sail the Sea of Isles to slay':'吃下惡魔果實、精通格鬥風格、揮舞傳說中的劍與槍，航行在群島之海，最後打倒','Ignivar, the Ember Dragon':'餘燼巨龍 Ignivar',
 'WASD move · click attack · Z X C V skills · F fly · Space dash · E talk':'WASD 移動 · 點擊攻擊 · Z X C V 技能 · F 飛行 · 空白鍵 衝刺 · E 對話','Left thumb moves · buttons on the right attack and use skills':'左手拇指移動 · 右邊的按鈕攻擊和使用技能',
 'empty':'空','Attack':'攻擊','Dash':'衝刺','Fly':'飛行','Saved ✓':'已儲存 ✓','Daily reward':'每日獎勵','Coins':'金幣','Potions':'藥水','Free spin':'免費轉蛋','Big coins':'大量金幣','Fruit!':'果實！','A random fruit':'隨機一顆果實',
 'Play every day to build your streak. Day 7 gives a fruit! Miss a day and the streak starts again.':'每天玩就能累積連續天數，第 7 天送一顆果實！漏掉一天就會重新計算。',
 'Fighting style equipped — admin only':'已裝備格鬥風格 — 限管理員'};
const ZHR=[
 [/^Talk to (.+?) · (.+)$/,'找 $1 對話 · $2'],[/^Reach level (\d+)$/,'達到等級 $1'],[/^(\d+) owned$/,'擁有 $1 個'],[/^Unlocks at mastery (\d+)$/,'熟練度 $1 解鎖'],
 [/≈ (\d+) dmg · ([\d.]+)s cooldown/,'≈ $1 傷害 · 冷卻 $2 秒'],[/^Store \((\d+)\/(\d+)\)$/,'存放 ($1/$2)'],[/^Secrets found: (.+)$/,'已發現秘密：$1'],
[/^Next: beat the boss of (.+?) \(Lv (\d+)\)(.*)$/,'下一步：打倒 $1 的頭目（Lv $2）$3'],[/^Next: sail to (.+?) \(Lv (\d+)\+\)(.*)$/,'下一步：航行到 $1（Lv $2+）$3'],
 [/^Boss: (.+)$/,'頭目：$1'],[/^(\d+(?:\.\d+)?)s$/,'$1 秒'],[/^Lv (\d+)$/,'Lv $1'],[/^(\d+) perk points?$/,'$1 天賦點數'],[/^\+(\d+) perk \(U\)$/,'+$1 天賦（U）'],
 [/^(.+?)\s*·\s*Mastery (\d+) \/ 100\s*·\s*next move at (\d+)$/,'$1 · 熟練度 $2 / 100 · 熟練度 $3 解鎖新招'],[/^(.+?)\s*·\s*Mastery (\d+) \/ 100$/,'$1 · 熟練度 $2 / 100'],[/^Mastery (\d+)$/,'熟練度 $1'],[/^Quest: (.+)$/,'任務：$1'],[/^Claim day (\d+)$/,'領取第 $1 天'],[/^Day (\d+)$/,'第 $1 天'],[/^(.+) — train to Lv (\d+) first$/,'$1 — 先練到 Lv $2'],[/^Weather: (.+)$/,'天氣：$1'],[/^Potion (\d+)$/,'藥水 $1'],[/^(\d+) coins$/,'$1 金幣'],[/^(\d+) potions$/,'$1 瓶藥水'],
 [/^Mastery (\d+)\/100$/,'熟練度 $1/100'],[/^Your adventure: level (\d+) · (.+) coins$/,'你的冒險：等級 $1 · $2 金幣'],[/Can't open (.+) in combat/,'戰鬥中無法打開 $1']];
const trCache=new Map();
function trStr(s){if(!ZH()||!s)return s;const k=s.trim();if(!k||!/[A-Za-z]/.test(k))return s;if(trCache.has(s))return trCache.get(s);let r=s;
 if(ZHD[k]!==undefined)r=s.replace(k,ZHD[k]);else{let cur=k;for(const[re,to]of ZHR){if(re.test(cur))cur=cur.replace(re,to)}if(cur!==k)r=s.replace(k,cur)}
 if(trCache.size>3000)trCache.clear();trCache.set(s,r);return r}
function trNode(root){if(!ZH()||!root)return;if(root.nodeType===3){const v=root.nodeValue,t=trStr(v);if(t!==v)root.nodeValue=t;return}
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;const list=[];while(n=w.nextNode())list.push(n);for(const x of list){const v=x.nodeValue,t=trStr(v);if(t!==v)x.nodeValue=t}
 if(root.querySelectorAll)for(const e of root.querySelectorAll('[placeholder]')){const v=e.getAttribute('placeholder'),t=trStr(v);if(t!==v)e.setAttribute('placeholder',t)}}
function trStart(){if(!ZH())return;trNode(document.body);new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')trNode(m.target);else for(const a of m.addedNodes)trNode(a)}}).observe(document.body,{subtree:true,childList:true,characterData:true})}
/* canvas text (skill bar, goal box, labels) */
{const P0=CanvasRenderingContext2D.prototype,_ft=P0.fillText,_st=P0.strokeText,_mt=P0.measureText;
 P0.fillText=function(t,...a){return _ft.call(this,ZH()&&typeof t==='string'?trStr(t):t,...a)};P0.strokeText=function(t,...a){return _st.call(this,ZH()&&typeof t==='string'?trStr(t):t,...a)};
 P0.measureText=function(t){return _mt.call(this,ZH()&&typeof t==='string'?trStr(t):t)}}

/* ================= 2. language picker — must choose before playing ================= */
function showLangPick(force){if(document.getElementById('langPick'))return;const d=document.createElement('div');d.id='langPick';
 d.innerHTML=`<div class="lpBox"><h2>🌊 Dragon Sea</h2><p>Choose your language<br>請選擇語言</p><div class="lpBtns"><button class="btn" data-lang="en">English</button><button class="btn" data-lang="zh">繁體中文</button></div>${force?'':'<p class="mut" style="font-size:12px">You can change this later in Settings · 之後可以在設定裡更改</p>'}</div>`;
 d.addEventListener('click',e=>{const b=e.target.closest('[data-lang]');if(!b)return;const was=LANG;LANG=b.dataset.lang;try{localStorage.setItem('dragonSea.lang',LANG)}catch(er){}d.remove();if(was&&was!==LANG)location.reload();else{if(LANG==='zh')trStart();hdrText()}});
 for(const ev of['keydown','pointerdown','mousedown','touchstart'])d.addEventListener(ev,e=>e.stopPropagation());document.body.appendChild(d)}
document.head.insertAdjacentHTML('beforeend',`<style>
#langPick{position:fixed;inset:0;z-index:9999;background:rgba(5,10,25,.92);display:flex;align-items:center;justify-content:center}
#langPick .lpBox{background:linear-gradient(#4a2e1a,#2e1c0f);border:3px solid var(--gold,#f2c14e);border-radius:16px;padding:22px 26px;text-align:center;color:#f6ead0;max-width:90vw}
#langPick h2{margin:0 0 8px}#langPick p{margin:6px 0 14px;font-size:17px;line-height:1.5}#langPick .lpBtns{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}#langPick .lpBtns .btn{font-size:20px;padding:12px 26px;min-width:140px}
#helpB{position:fixed;left:12px;top:146px;z-index:6;padding:5px 11px;font-size:13px}#tstB{top:182px!important}html body.touch #helpB{top:92px;font-size:12px;padding:4px 9px}html body.touch #tstB{top:124px!important}body.cin #helpB{display:none}
#tutBox{position:fixed;left:50%;transform:translateX(-50%);bottom:150px;z-index:8;width:min(560px,92vw);background:rgba(30,18,8,.93);border:2px solid #f2c14e;border-radius:14px;padding:12px 16px;color:#f6ead0;box-shadow:0 10px 30px #000a}
html body.touch #tutBox{bottom:auto;top:8px}#tutBox .tst{font-size:12px;opacity:.75}#tutBox h3{margin:2px 0 4px;color:#f2c14e;font-size:18px}#tutBox p{margin:0 0 8px;font-size:15px;line-height:1.45}#tutBox .ta{display:flex;gap:8px;justify-content:flex-end}#tutBox .ta .btn{padding:6px 12px;font-size:13px}
body.cin #tutBox{display:none}.tutGlow{box-shadow:0 0 0 3px #f2c14e,0 0 18px #f2c14e!important;animation:tutP 1s infinite}@keyframes tutP{50%{box-shadow:0 0 0 3px #fff,0 0 28px #f2c14e!important}}
#hintB{position:fixed;left:50%;transform:translateX(-50%);top:64px;z-index:8;background:rgba(20,40,70,.94);border:2px solid #7fd8ff;color:#eaf6ff;border-radius:12px;padding:8px 14px;font-size:14px;max-width:88vw;text-align:center;box-shadow:0 6px 20px #0008}
</style>`);
/* shorter top bar: controls move into the ❓ Help card */
function hdrText(){const hp=document.querySelector('header p');if(hp)hp.textContent=L('Follow the gold compass arrow to know where to go · press ❓ Help for controls','跟著金色指南針箭頭走就知道要去哪裡 · 按 ❓ 說明 查看操作')}
hdrText();

/* ================= 3. help card ================= */
function showHelp(){const t=typeof touch!=='undefined'&&touch;
 const pc=[[L('Move','移動'),'W A S D'],[L('Attack','攻擊'),L('Left click','滑鼠左鍵')],[L('Dash','衝刺'),L('Space','空白鍵')],[L('Skills','技能'),'Z · X · C'],[L('Ultimate','大招'),'V'],[L('Fly (some fruits)','飛行（部分果實）'),'F'],[L('Potion','喝藥水'),'R'],[L('Switch style / sword / gun / fruit','切換 格鬥 / 劍 / 槍 / 果實'),'1 2 3 4'],[L('Talk / interact','對話 / 互動'),'E'],[L('Bag · Stats · Perks · Quests · Map','背包 · 能力 · 天賦 · 任務 · 地圖'),'I · P · U · L · M']];
 const ph=[[L('Move','移動'),L('Drag on the left side','在左半邊拖曳')],[L('Attack','攻擊'),L('Big attack button','大的攻擊按鈕')],[L('Dash','衝刺'),L('Dash button','衝刺按鈕')],[L('Skills','技能'),L('Z X C V buttons','Z X C V 按鈕')],[L('Switch','切換'),L('Slots 1–4 at the bottom','下方的 1–4 格')],[L('Menus','選單'),L('Buttons on the right','右側的按鈕')]];
 const rows=(t?ph:pc).map(([a,b])=>`<div class="row"><div><b>${a}</b></div><b class="gold">${b}</b></div>`).join('');
 open(`<h2>❓ ${L('How to play','怎麼玩')}</h2>
 <div class="row" style="border-color:#f2c14e"><div><b>🌊 ${L('The main idea','遊戲目標')}</b><small>${L('Sail from island to island. Do quests, beat each island\'s boss, find fruits that give you powers, and level up. Your final goal is to defeat the dragon Ignivar.','在島嶼之間航行。完成任務、打倒每座島的頭目、找到給你能力的果實並升級。最終目標是打倒巨龍 Ignivar。')}</small></div></div>
 <div class="row"><div><b>🧭 ${L('Not sure what to do?','不知道要做什麼？')}</b><small>${L('Follow the gold compass arrow at the top. It always points to your next goal.','跟著畫面上方的金色指南針箭頭走，它永遠指向你的下一個目標。')}</small></div></div>
 <h3>🎮 ${t?L('Phone controls','手機操作'):L('Controls','操作方式')}</h3>${rows}
 <div class="acts"><button class="btn" data-c="tutStart">📘 ${L('Start tutorial','開始教學')}</button><button class="btn alt" data-c="close">${L('Close','關閉')}</button></div>`,'help')}
CMD.help=showHelp;
function helpBtn(){let b=document.getElementById('helpB');if(!b){b=document.createElement('button');b.id='helpB';b.className='btn alt';b.onclick=()=>{if(!cine&&!isOpen())showHelp()};document.body.appendChild(b)}b.textContent=L('❓ Help','❓ 說明');b.style.display=(typeof gameOn!=='undefined'&&gameOn||menu===null)&&menu!=='title'&&!isOpen()?'':'none'}

/* ================= 4. tutorial ================= */
let TUT=null;
const TUT_STEPS=[
 {id:'move',t:()=>L('Move around','移動'),d:()=>touch?L('Drag your thumb on the LEFT side of the screen to walk.','用拇指在螢幕「左半邊」拖曳來走路。'):L('Use W A S D to walk around.','用 W A S D 走路。'),ok:s=>D(P.x,P.y,s.x0,s.y0)>160},
 {id:'dash',t:()=>L('Dash','衝刺'),d:()=>touch?L('Tap the Dash button to zip forward. Dashing dodges attacks!','點「衝刺」按鈕快速往前衝。衝刺可以閃躲攻擊！'):L('Press SPACE to dash forward. Dashing dodges attacks!','按「空白鍵」往前衝刺。衝刺可以閃躲攻擊！'),glow:'[data-t="dash"]',ok:s=>s.dash},
 {id:'atk',t:()=>L('Attack','攻擊'),d:()=>touch?L('Hit the training dummy 3 times with the big Attack button.','用大的攻擊按鈕打訓練假人 3 次。'):L('Click to attack. Hit the training dummy 3 times.','點滑鼠左鍵攻擊。打訓練假人 3 次。'),glow:'[data-t="atk"]',start:()=>tutDummy(),ok:s=>s.atk>=3},
 {id:'skill',t:()=>L('Skills','技能'),d:()=>touch?L('Tap a skill button (Z, X or C). Skills are strong moves with a cooldown. V is your ultimate.','點一個技能按鈕（Z、X 或 C）。技能很強但要等冷卻。V 是大招。'):L('Press Z (then try X and C). Skills are strong moves with a cooldown. V is your ultimate.','按 Z（也試試 X、C）。技能很強但要等冷卻時間。V 是大招。'),glow:'[data-t="z"]',ok:s=>s.skill},
 {id:'slot',t:()=>L('Switch weapons','切換武器'),d:()=>touch?L('Tap the glowing weapon button (it shows your weapon\'s name) to switch to the free sword, gun and Flame Fruit. Each one has its own skills!','點發光的武器按鈕（上面寫著武器名字）切換成免費的劍、槍和火焰果實。每一個都有自己的技能！'):L('Press 2, 3 or 4 to try the free sword, gun and Flame Fruit (1 is your fighting style). Each one has its own skills!','按 2、3、4 試試免費的劍、槍和火焰果實（1 是格鬥風格）。每一個都有自己的技能！'),glow:'[data-t="slot"]',ok:s=>s.slot},
 {id:'pot',t:()=>L('Heal','補血'),d:()=>touch?L('You took some damage. Tap the red potion button to heal.','你受了一點傷。點紅色藥水按鈕補血。'):L('You took some damage. Press R to drink a potion.','你受了一點傷。按 R 喝藥水補血。'),start:()=>{save.pot=Math.max(save.pot||0,1);P.hp=Math.round(maxHp()*.55)},ok:s=>s.pot},
 {id:'idea',t:()=>L('What\'s the goal?','遊戲目標是什麼？'),d:()=>L('Sail from island to island, do quests, beat each island\'s boss, find fruits that give you powers, and level up. Your final goal: defeat the dragon Ignivar!','在島嶼之間航行、完成任務、打倒每座島的頭目、找到給你能力的果實並升級。最終目標：打倒巨龍 Ignivar！'),next:1},
 {id:'compass',t:()=>L('Follow the arrow','跟著箭頭走'),d:()=>L('The gold compass at the top always points to your next goal. Talk to people with a "!" above their head to get quests. Press ❓ Help any time to see the controls again.','上方的金色指南針永遠指向你的下一個目標。頭上有「!」的人可以接任務。隨時按 ❓ 說明 再看一次操作。'),next:1,last:1}];
function tutDummy(){try{const k=Object.keys(EN)[0];const m=mk(k,P.x+Math.cos(P.face||0)*110,P.y+Math.sin(P.face||0)*80,0,0);m.n=L('Training Dummy','訓練假人');m.hp=m.max=99999;m.spd=0;m.temp=1;m.tutD=1;m.dmg=0;m.lv=1;mobs.push(m)}catch(e){}}
function tutLoan(){if(save.tutLoan)return;const L0={prev:{sword:save.eq.sword||null,gun:save.eq.gun||null,fruit:save.eq.fruit||null},add:[],fruit:0};
 for(const[ty,id]of[['sword','cutlass'],['gun','flint']]){if(!ITEMS[id])continue;if(!save.own.includes(id)){save.own.push(id);L0.add.push(id)}if(!save.eq[ty])save.eq[ty]=id}
 if(!save.eq.fruit&&ITEMS.flame){save.eq.fruit='flame';L0.fruit=1}save.tutLoan=L0;store();
 banner(L('🎁 Tutorial gear!','🎁 教學用裝備！'),L('A sword, a gun and a Flame Fruit to try — they go back after the tutorial','一把劍、一把槍和一顆火焰果實讓你試用 — 教學結束後會收回'))}
function tutReturn(){const L0=save.tutLoan;if(!L0)return;for(const id of L0.add){save.own=save.own.filter(x=>x!==id);if(save.mast)delete save.mast[id]}
 for(const ty of['sword','gun']){if(L0.add.includes(save.eq[ty])||(!L0.prev[ty]&&['cutlass','flint'].includes(save.eq[ty])&&L0.add.includes(save.eq[ty])))save.eq[ty]=L0.prev[ty]}
 if(L0.fruit&&save.eq.fruit==='flame'){save.eq.fruit=L0.prev.fruit;if(save.mast)delete save.mast.flame}
 if(!save.eq[SLOTS[save.slot]])save.slot=0;delete save.tutLoan;store()}
function tutBegin(){if(TUT)return;TUT={i:0,s:{x0:P.x,y0:P.y,atk:0}};if(menu)CMD.close();tutLoan();tutShow()}
function tutShow(){const st=TUT_STEPS[TUT.i];if(!st)return tutEnd(1);TUT.s={x0:P.x,y0:P.y,atk:0};if(st.start)st.start();let b=document.getElementById('tutBox');if(!b){b=document.createElement('div');b.id='tutBox';document.body.appendChild(b);for(const ev of['pointerdown','mousedown','touchstart'])b.addEventListener(ev,e=>e.stopPropagation())}
 b.innerHTML=`<div class="tst">📘 ${L('Tutorial','教學')} · ${TUT.i+1} / ${TUT_STEPS.length}</div><h3>${st.t()}</h3><p>${st.d()}</p><div class="ta"><button class="btn alt" id="tutSkip">${L('Skip tutorial','跳過教學')}</button>${st.next?`<button class="btn" id="tutNext">${st.last?L('Let\'s go!','出發吧！'):L('Next','下一步')}</button>`:''}</div>`;
 b.querySelector('#tutSkip').onclick=()=>tutEnd(0);const nx=b.querySelector('#tutNext');if(nx)nx.onclick=()=>{TUT.i++;tutShow()};
 for(const e of document.querySelectorAll('.tutGlow'))e.classList.remove('tutGlow');if(st.glow&&touch){const e=document.querySelector(st.glow);if(e)e.classList.add('tutGlow')}}
function tutEnd(done){TUT=null;tutReturn();const b=document.getElementById('tutBox');if(b)b.remove();for(const e of document.querySelectorAll('.tutGlow'))e.classList.remove('tutGlow');for(const m of mobs)if(m.tutD)m.dead=1;save.tutDone=1;store();if(done){banner(L('Tutorial complete!','教學完成！'),L('Follow the gold arrow to start your adventure','跟著金色箭頭開始你的冒險'));SFX.quest()}}
CMD.tutStart=()=>{CMD.close();TUT=null;tutBegin()};
{const _d=dashP;dashP=function(){const r=_d.apply(this,arguments);if(TUT&&P.dashT>0)TUT.s.dash=1;return r}}
{const _m=useM1;useM1=function(){const a=P.atkT;const r=_m.apply(this,arguments);if(TUT&&P.atkT>a)TUT.s.atk++;return r}}
{const _s=useSkill;useSkill=function(){const c=JSON.stringify(P.cd||{});const r=_s.apply(this,arguments);if(TUT&&JSON.stringify(P.cd||{})!==c)TUT.s.skill=1;return r}}
{const _sl=setSlot;setSlot=function(){if(TUT)TUT.s.slot=1;return _sl.apply(this,arguments)}}
{const _dr=drink;drink=function(){const p=save.pot;const r=_dr.apply(this,arguments);if(TUT&&save.pot<p)TUT.s.pot=1;return r}}

/* ================= 5. one-time hints ================= */
function hint(id,en,zh){save.hints=save.hints||{};if(save.hints[id]||TUT)return;save.hints[id]=1;store();let b=document.getElementById('hintB');if(b)b.remove();b=document.createElement('div');b.id='hintB';b.textContent='💡 '+L(en,zh);document.body.appendChild(b);setTimeout(()=>{if(b.parentNode)b.remove()},7000)}
{const _ff=foundFruit;foundFruit=function(p){const r=_ff.apply(this,arguments);setTimeout(()=>hint('fruit','You found a fruit! Eat it to get new powers, or Store it in your bag for later.','你找到一顆果實！吃掉它可以獲得新能力，或存進背包之後再用。'),400);return r}}
let hintLv=null;
{const _u=update;let k=0;update=function(dt){_u(dt);if((k-=dt)>0)return;k=.4;try{helpBtn();if(typeof gameOn==='undefined'||!gameOn||!save)return;
 if(hintLv===null)hintLv=save.lv;else if(save.lv>hintLv){hintLv=save.lv;hint('lvup','Level up! Press P to spend stat points and make yourself stronger.','升級了！按 P 分配能力點數讓自己變強。')}
 if(save.stored&&typeof storeCap==='function'&&save.stored.length>=storeCap())hint('full','Your fruit storage is full. Eat or drop a fruit in your Bag (I) to make room.','果實存放空間滿了。到背包（I）吃掉或丟掉一顆果實來騰出空間。');
 if(P.dead)hint('dead','You were defeated! You respawn on the island. Use potions (R) and dash (Space) to survive.','你被打倒了！你會在島上復活。用藥水（R）和衝刺（空白鍵）來活下去。');
 if(P.sail)hint('sail','You\'re sailing! Steer with W A S D. Follow the gold arrow to the next island.','你正在航海！用 W A S D 操控。跟著金色箭頭前往下一座島。');
 if(TUT){const st=TUT_STEPS[TUT.i];if(st&&!st.next&&st.ok(TUT.s)){SFX.quest&&SFX.quest();TUT.i++;tutShow()}}
 else if(!save.tutDone&&!save.tutOffered&&save.lv<=3&&!cine&&!isOpen()&&!P.sail&&!(typeof nickNeeded==='function'&&nickNeeded())&&save.look){save.tutOffered=1;setTimeout(()=>{if(!cine&&!isOpen())tutBegin();else save.tutOffered=0},800)}}catch(e){console.warn(e)}}}

/* ================= 6. settings: language + tutorial ================= */
{const _rs=renderSettings;renderSettings=function(){_rs.apply(this,arguments);try{pn.insertAdjacentHTML('beforeend',`<h3>🌐 ${L('Language','語言')}</h3><div class="row"><div><b>${L('Language','語言')}</b><small>English / 繁體中文</small></div><div class="bs"><button class="btn ${LANG==='en'?'':'alt'}" data-c="setLang" data-v="en">English</button><button class="btn ${LANG==='zh'?'':'alt'}" data-c="setLang" data-v="zh">繁體中文</button></div></div>
 <div class="row"><div><b>📘 ${L('Tutorial','教學')}</b><small>${L('Learn the controls and the goal of the game again.','重新學習操作和遊戲目標。')}</small></div><button class="btn" data-c="tutStart">${L('Start','開始')}</button></div>`)}catch(e){}}}
CMD.setLang=v=>{if(v===LANG)return;try{localStorage.setItem('dragonSea.lang',v)}catch(e){}LANG=v;location.reload()};

/* ================= start ================= */
if(!LANG)showLangPick(1);else if(ZH())trStart();
{const _u=update;let once=0;update=function(dt){_u(dt);if(!once&&typeof gameOn!=='undefined'&&gameOn&&save){once=1;try{if(save.tutLoan&&!TUT)tutReturn()}catch(e){}}}}
