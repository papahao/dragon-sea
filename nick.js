/* Dragon Sea — v69: everyone picks a nickname before playing */
function nickNeeded(){return typeof MPS!=='undefined'&&!String(MPS.name||'').trim()}
function showNick(err){open(`<h2>🏴‍☠️ Pick your nickname</h2><p>This is the name other players see. <b>Don't use your real name.</b></p>
 <div class="row"><div><b>Nickname</b><small>2–14 letters</small></div><div class="bs" style="flex:1 1 220px!important"><input class="adin" id="nickIn" maxlength="14" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="e.g. SeaDragon"></div></div>
 ${err?`<p style="color:#ff8a7a"><b>${esc(err)}</b></p>`:''}<div class="acts"><button class="btn" data-c="nickSave">Start playing ▶</button></div>`,'nick');
 setTimeout(()=>{const i=document.getElementById('nickIn');if(i){i.focus();i.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();CMD.nickSave()}e.stopPropagation()})}},50)}
let NICK_AFTER=0;
{const _si=startIntro;startIntro=function(){const r=_si.apply(this,arguments);try{save.introSeen=1}catch(e){}return r}}
{const _pl=CMD.play;CMD.play=function(){if(!nickNeeded())return _pl.apply(this,arguments);
  const s=loadSave(),isNew=!s||(!s.introSeen&&(s.lv||1)<=1&&!(s.xp>0));if(!isNew)return showNick();
  NICK_AFTER=1;_pl.apply(this,arguments);if(!(cine&&cine.kind==='opening'))startIntro(0)};
 setInterval(()=>{if(NICK_AFTER&&!cine&&gameOn&&nickNeeded()&&menu!=='nick'){NICK_AFTER=2;if(menu)CMD.close();showNick()}},250);
 CMD.nickSave=function(){const el=document.getElementById('nickIn');const raw=el?el.value:'';const v=mpClean(raw,14).replace(/\*+/g,'').trim();
  if(v.length<2)return showNick(v!==raw.trim()&&raw.trim().length>=2?'That name isn\u2019t allowed — try another one':'Pick a nickname with at least 2 letters');
  MPS.name=v;mpStore();try{mpPingFriends()}catch(e){}notify('✏️','Nickname saved: '+v,'#7dff8a');CMD.close();if(NICK_AFTER){NICK_AFTER=0;return}_pl()}}
{const _cl=CMD.close;CMD.close=function(){if(menu==='nick'&&nickNeeded())return;return _cl.apply(this,arguments)}}
