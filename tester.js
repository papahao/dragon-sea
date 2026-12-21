/* Dragon Sea — tester panel: a second passcode that opens a small panel with only simple test tools */
/* v90: no tester passcode any more — the admin gives tester access to players (Admin → Players) */
{const _oa=openAdmin;openAdmin=function(){if(ADM.tester&&!ADM.on&&menu!=='title')return showTester();return _oa.apply(this,arguments)}}
let tstMsg='';
function showTester(m){if(m!==undefined)tstMsg=m;const isl=IS.filter(I=>!I.raid&&!I.secret);
 open(`<h2>🧪 Tester panel</h2>${tstMsg?'<p class="gold">'+esc(tstMsg)+'</p>':''}
 <div style="display:flex;flex-wrap:wrap;gap:8px;margin:10px 0">
 <button class="btn" data-c="tsHeal">❤️ Full heal</button>
 <button class="btn" data-c="tsCd">⏱️ Reset cooldowns</button>
 <button class="btn" data-c="tsPot">🧪 Full potions</button>
 <button class="btn" data-c="tsLv">⭐ +1 level</button>
 <button class="btn" data-c="tsCoins">💰 +10,000 coins</button>
 <button class="btn" data-c="tsNight">🌙 Day / night</button>
 <button class="btn" data-c="tsSpin">🎰 Free spin · ${tsSpinsLeft()} / 20 left today</button></div>
 <div class="row"><div><b>Teleport</b><small>Jump to an island.</small></div><div class="bs" style="flex:1 1 240px!important"><select class="adin" id="tsTp">${isl.map(I=>`<option value="${I.id}">${esc(I.name)}</option>`).join('')}</select><button class="btn alt" data-c="tsTp">Go</button></div></div>
 <div class="acts"><button class="btn" data-c="close">Close</button></div>`,'tester')}
Object.assign(CMD,{
 tsHeal:()=>{P.hp=maxHp();P.poi=P.burn=null;P.stun=0;showTester('Healed')},
 tsCd:()=>{P.cd={};showTester('Cooldowns reset')},
 tsPot:()=>{save.pot=typeof potCap==='function'?potCap():5;store();showTester('Potions full')},
 tsLv:()=>{if(save.lv>=LVCAP)return showTester('Already max level');gain(need(save.lv)-save.xp+1);store();showTester('Now level '+save.lv)},
 tsCoins:()=>{save.coins+=10000;store();showTester('+10,000 coins')},
 tsNight:()=>{if(CMD.admNight)CMD.admNight();showTester(isNight()?'It is now night':'It is now day')},
 tsTp:()=>{const I=IS[+document.getElementById('tsTp').value];if(!I)return;CMD.close();let x=I.c[0],y=I.c[1];if(I.D){x=I.D[0];y=I.D[1]-60}else{const s=I.S[0];x=s[0];for(let k=.5;k>0;k-=.1){y=s[1]+s[3]*k;if(walk(x,y))break}}P.sail=0;P.fly=null;tpTo(x,y)},
 tsExit:()=>{ADM.tester=0;ADM.god=0;CMD.close();notify('🧪','Tester panel locked','#9fe0ff')}});

/* free spins: 20 per day, no cooldown, no cost */
const tsDay=()=>new Date().toDateString();
function tsSpinsLeft(){const t=save.tspin||{};return t.d===tsDay()?Math.max(0,20-(t.n||0)):20}
CMD.tsSpin=()=>{if(!ADM.tester&&!ADM.on)return;if(tsSpinsLeft()<=0)return showTester('No free spins left today — come back tomorrow');
 const t=save.tspin&&save.tspin.d===tsDay()?save.tspin:{d:tsDay(),n:0};t.n++;save.tspin=t;const at=save.gachaAt||0,c=gachaCost();save.coins+=c;save.gachaAt=0;showGacha();spinGacha();save.gachaAt=at;store();
 setTimeout(()=>notify('🎰','Free spin used · '+tsSpinsLeft()+' / 20 left today','#ffd23a'),300)};
/* testers: their status is saved, and they get a 🧪 button on screen */
function tsSync(){ADM.tester=!!save.isTester&&!ADM.on?1:(ADM.on?ADM.tester:0);if(save.isTester&&!ADM.on)ADM.god=0;let b=document.getElementById('tstB');
 if(save.isTester&&menu!=='title'){if(!b){b=document.createElement('button');b.id='tstB';b.className='btn';b.textContent='🧪 Tester';b.onclick=()=>{if(!cine)showTester()};document.body.appendChild(b)}b.style.display=document.body.classList.contains('cin')||isOpen()?'none':''}else if(b)b.style.display='none'}
{const _u=update;let k=0;update=function(dt){_u(dt);if((k-=dt)<=0){k=.3;try{tsSync()}catch(e){}}}}
document.head.insertAdjacentHTML('beforeend','<style>#tstB{position:fixed;left:12px;top:132px;z-index:6;padding:6px 12px;font-size:13px}html body.touch #tstB{top:118px;padding:5px 10px;font-size:12px}</style>');
