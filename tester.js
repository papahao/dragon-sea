/* Dragon Sea — tester panel: a second passcode that opens a small panel with only simple test tools */
const TST_H=4895942568747876;
document.addEventListener('submit',e=>{if(!e.target||e.target.id!=='admf')return;const v=(document.getElementById('admpw')||{}).value||'';if(cyrb53(v.replace(/\s+/g,'').toLowerCase())!==TST_H)return;e.preventDefault();e.stopImmediatePropagation();ADM.tester=1;showTester()},true);
{const _oa=openAdmin;openAdmin=function(){if(ADM.tester&&!ADM.on&&menu!=='title')return showTester();return _oa.apply(this,arguments)}}
let tstMsg='';
function showTester(m){if(m!==undefined)tstMsg=m;const isl=IS.filter(I=>!I.raid&&!I.secret);
 open(`<h2>🧪 Tester panel</h2>${tstMsg?'<p class="gold">'+esc(tstMsg)+'</p>':''}
 <div style="display:flex;flex-wrap:wrap;gap:8px;margin:10px 0">
 <button class="btn" data-c="tsHeal">❤️ Full heal</button>
 <button class="btn" data-c="tsGod">🛡️ God mode: ${ADM.god?'ON':'off'}</button>
 <button class="btn" data-c="tsCd">⏱️ Reset cooldowns</button>
 <button class="btn" data-c="tsPot">🧪 Full potions</button>
 <button class="btn" data-c="tsLv">⭐ +1 level</button>
 <button class="btn" data-c="tsCoins">💰 +10,000 coins</button>
 <button class="btn" data-c="tsNight">🌙 Day / night</button></div>
 <div class="row"><div><b>Teleport</b><small>Jump to an island.</small></div><div class="bs" style="flex:1 1 240px!important"><select class="adin" id="tsTp">${isl.map(I=>`<option value="${I.id}">${esc(I.name)}</option>`).join('')}</select><button class="btn alt" data-c="tsTp">Go</button></div></div>
 <div class="acts"><button class="btn alt" data-c="tsExit">Lock tester panel</button><button class="btn" data-c="close">Close</button></div>`,'tester')}
Object.assign(CMD,{
 tsHeal:()=>{P.hp=maxHp();P.poi=P.burn=null;P.stun=0;showTester('Healed')},
 tsGod:()=>{ADM.god=!ADM.god;showTester('God mode '+(ADM.god?'on':'off'))},
 tsCd:()=>{P.cd={};showTester('Cooldowns reset')},
 tsPot:()=>{save.pot=typeof potCap==='function'?potCap():5;store();showTester('Potions full')},
 tsLv:()=>{if(save.lv>=LVCAP)return showTester('Already max level');gain(need(save.lv)-save.xp+1);store();showTester('Now level '+save.lv)},
 tsCoins:()=>{save.coins+=10000;store();showTester('+10,000 coins')},
 tsNight:()=>{if(CMD.admNight)CMD.admNight();showTester(isNight()?'It is now night':'It is now day')},
 tsTp:()=>{const I=IS[+document.getElementById('tsTp').value];if(!I)return;CMD.close();let x=I.c[0],y=I.c[1];if(I.D){x=I.D[0];y=I.D[1]-60}else{const s=I.S[0];x=s[0];for(let k=.5;k>0;k-=.1){y=s[1]+s[3]*k;if(walk(x,y))break}}P.sail=0;P.fly=null;tpTo(x,y)},
 tsExit:()=>{ADM.tester=0;ADM.god=0;CMD.close();notify('🧪','Tester panel locked','#9fe0ff')}});
