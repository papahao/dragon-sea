/* Dragon Sea — v117: better duels — health bars for both, rules + countdown, best of 3, ring edge warning,
   move names, results screen, clearer requests, spectators, calmer effects */
const DU={oh:1,ohT:0,lastOh:1,mv:null,hurt:0,myLast:0,oob:0,res:null,qf0:null,spT:0};
const duIn=()=>typeof MP!=='undefined'&&MP.on&&!!MP.duel;
/* ---------- start: score, stats ---------- */
{const _ds=mpDuelStart;mpDuelStart=function(opp){_ds.apply(this,arguments);const d=MP.duel;if(!d)return;Object.assign(d,{sc:[0,0],round:1,t0:performance.now(),dmg:0,hits:0,big:0,tk:0});DU.oh=1;DU.lastOh=1;DU.oob=0;DU.mv=null;DU.rules=4.5;
 banner(L('⚔️ Duel vs ','⚔️ 決鬥 vs ')+fName(opp),L('Best of 3 rounds · starts in 3 seconds','三戰兩勝 · 3 秒後開始'))}}
function duPlace(){const side=MPS.code<MP.duel.opp?-1:1;P.sail=0;P.fly=null;P.x=RCX+side*190;P.y=RCY+R(-20,20);P.face=side<0?0:Math.PI;cam.x=P.x;cam.y=P.y;burst(P.x,P.y,'#ffd23a',16,1)}
function duNextRound(){const d=MP.duel;if(!d)return;d.round++;d.t=-3;P.dead=0;P.hp=maxHp();P.burn=null;P.poi=null;P.cd={};duPlace();DU.oob=0;DU.oh=1;DU.lastOh=1;
 banner(L(`Round ${d.round}`,`第 ${d.round} 回合`),L(`Score ${d.sc[0]}–${d.sc[1]} · next round in 3 seconds`,`比分 ${d.sc[0]}–${d.sc[1]} · 3 秒後開始`));try{SFX.quest()}catch(e){}}
/* losing a round only ends the duel when the other player has 2 */
{const _dl=mpDuelLose;mpDuelLose=function(why){const d=MP.duel;if(!d||!d.sc||(why&&why!=='You were defeated'&&why!=='out'))return duFinal(0,()=>_dl.call(this,why==='out'?L('Left the ring','離開了擂台'):why));
 if(d.t<=0)return;d.sc[1]++;mpSendTo(d.opp,{t:'drl',r:d.round});
 if(d.sc[1]>=2)return duFinal(0,()=>_dl.call(this,why==='out'?L('Left the ring','離開了擂台'):why));
 banner(L('You lost the round','你輸了這回合'),why==='out'?L('You stayed outside the ring','你待在擂台外面太久'):fName(d.opp)+L(' wins round ',' 贏了第 ')+d.round+L('',' 回合'));setTimeout(duNextRound,1800);d.t=-99}}
{const _rv=mpRecv;mpRecv=function(code,d){try{const D0=MP.duel;
 if(d&&d.t==='drl'&&D0&&D0.opp===code&&D0.sc&&+d.r===D0.round){D0.sc[0]++;if(D0.sc[0]<2){banner(L('🏆 You won the round!','🏆 你贏了這回合！'),L(`Score ${D0.sc[0]}–${D0.sc[1]}`,`比分 ${D0.sc[0]}–${D0.sc[1]}`));ring(P.x,P.y,140,'#f2c14e',.5);D0.t=-99;setTimeout(duNextRound,1800)}return}
 if(d&&d.t==='dhp'&&D0&&D0.opp===code){const h=Math.max(0,Math.min(1,+d.h||0));if(D0.t>0&&h<DU.lastOh){const lost=(DU.lastOh-h)*DUEL_HP;D0.dmg+=lost;D0.big=Math.max(D0.big,lost)}DU.lastOh=h;DU.oh=h;DU.ow=String(d.w||'');return}
 if(d&&d.t==='dcine'&&D0)return;/* no cutscenes over the fight */
 if(d&&d.t==='dsp'){const a=String(d.a||''),b=String(d.b||'');if(a&&b&&a!==MPS.code&&b!==MPS.code){const n=!SPEC[a];SPEC[a]={b,h:+d.h||0,sc:d.sc||[0,0],t:performance.now()};if(n&&!SPEC[b])banner('⚔️ '+fName(a)+' vs '+fName(b),L('A duel is happening in the Champion\u2019s Ring','冠軍擂台正在進行決鬥'))}return}
 if(d&&d.t==='dq'&&!MP.duel){const busy=(typeof RAID!=='undefined'&&RAID)||(typeof CR!=='undefined'&&CR)||arena||cine&&!cine.live||P.dead;if(busy){mpSendTo(code,{t:'dn',why:'fight'});return}}
 if(d&&d.t==='dn'&&DU.req===code){DU.req=null;notify('⚔️',d.why==='busy'?fName(code)+L(' is already in a duel',' 已經在決鬥中'):d.why==='fight'?fName(code)+L(' is busy fighting right now. Try again soon.',' 正在戰鬥中，等一下再試。'):fName(code)+L(' declined your duel',' 拒絕了你的決鬥'),'#ffb08a')}
 if(d&&d.t==='da'&&DU.req===code){DU.req=null;notify('⚔️',fName(code)+L(' accepted!',' 接受了！'),'#9be15d')}
 }catch(e){console.warn(e)}return _rv.apply(this,arguments)}}
const SPEC={};
{const _dd=dealDmg;dealDmg=function(m,dmg){const r=_dd.apply(this,arguments);try{if(m&&m.pvp&&MP.duel&&MP.duel.t>0&&dmg>0)MP.duel.hits++}catch(e){}return r}}
/* ---------- the end: results screen ---------- */
function duFinal(won,fn){const d=MP.duel;const st=d&&d.sc?{opp:d.opp,sc:won?[Math.max(2,d.sc[0]),d.sc[1]]:[d.sc[0],Math.max(2,d.sc[1])],dmg:d.dmg,hits:d.hits,big:d.big,tk:d.tk,sec:(performance.now()-d.t0)/1000,won}:null;fn();if(st){DU.res=st;setTimeout(duResults,2200)}}
{const _de=mpDuelEnd;mpDuelEnd=function(won,why){if(!MP.duel)return;const self=this,args=arguments;duFinal(won?1:0,()=>_de.apply(self,args));if(DU.res)DU.res.why=why||''}}
function duResults(){const s=DU.res;if(!s||MP.duel)return;const m=Math.floor(s.sec/60),sec=Math.round(s.sec%60);const row=(a,b)=>`<div class="row"><div><b>${a}</b></div><b class="gold">${b}</b></div>`;
 open(`<h2>${s.won?L('🏆 Victory!','🏆 勝利！'):L('Defeated','落敗')}</h2><p>${L('vs ','對手 ')}<b>${esc(fName(s.opp))}</b>${s.why?' · '+esc(s.why):''}</p>
 ${row(L('Rounds','回合'),s.sc[0]+' – '+s.sc[1])}${row(L('Damage dealt','造成傷害'),Math.round(s.dmg).toLocaleString())}${row(L('Damage taken','受到傷害'),Math.round(s.tk).toLocaleString())}${row(L('Hits landed','命中次數'),s.hits)}${row(L('Biggest hit','最大一擊'),Math.round(s.big).toLocaleString())}${row(L('Time','時間'),m+':'+String(sec).padStart(2,'0'))}
 <div class="acts">${MP.remote[s.opp]?`<button class="btn" data-c="mpDuel" data-v="${s.opp}">⚔️ ${L('Rematch','再戰')}</button>`:''}<button class="btn alt" data-c="close">${L('Close','關閉')}</button></div>`,'duelres');DU.res=null}
/* ---------- requests ---------- */
{const _q=CMD.mpDuel;CMD.mpDuel=c=>{if(MP.duel)return;const r=MP.remote[c];_q(c);if(r){DU.req=c;setTimeout(()=>{if(DU.req===c){DU.req=null;notify('⏱️',fName(c)+L(' didn\u2019t answer the duel request',' 沒有回應決鬥邀請'),'#ffb08a')}},16000)}}}
/* ---------- every frame ---------- */
{let sendT=0,lastHp=0;const _u=update;update=function(dt){_u(dt);try{const d=MP.duel;
 if(d){if(DU.qf0===null)DU.qf0=QF;QF=Math.min(DU.qf0,.35);shake=Math.min(shake,2.5);flash=Math.min(flash,.05);if(typeof SUNSKY!=='undefined')SUNSKY.t=0;if(fx.length>70)fx.splice(0,fx.length-70);if(rings.length>40)rings.splice(0,rings.length-40);
  if(DU.rules>0)DU.rules-=dt;if(DU.mv&&(DU.mv.t-=dt)<=0)DU.mv=null;DU.hurt=Math.max(0,DU.hurt-dt);
  if(d.t>0){if(P.hp<lastHp-.5){DU.hurt=.35;d.tk=(d.tk||0)+(lastHp-P.hp)}
   if(!inRing(P.x,P.y)&&!P.dead){DU.oob+=dt;if(DU.oob>3){DU.oob=0;mpDuelLose('out')}}else DU.oob=0}
  lastHp=P.hp;sendT-=dt;if(sendT<=0){sendT=.2;const h=Math.max(0,P.hp/maxHp());mpSendTo(d.opp,{t:'dhp',h:+h.toFixed(3),w:curItem()||''});if((DU.spT-=.2)<=0){DU.spT=.6;mpParty({t:'dsp',a:MPS.code,b:d.opp,h:+h.toFixed(2),sc:d.sc||[0,0]})}}}
 else if(DU.qf0!==null){QF=DU.qf0;DU.qf0=null}
 const now=performance.now();for(const k in SPEC)if(now-SPEC[k].t>3000)delete SPEC[k]}catch(e){}}}
/* in a duel, big move titles become small text over your head */
{const _dc=doCallout;doCallout=function(n,col){if(duIn()&&!(typeof GHOST!=='undefined'&&GHOST)){text(P.x,P.y-70,String(n),col||'#fff',15);return}if(typeof GHOST!=='undefined'&&GHOST&&duIn())return;return _dc.apply(this,arguments)}}
/* your opponent's moves: name over their head + where it is aimed */
{const _ap=afPlay;afPlay=function(fr,m){try{if(MP.duel&&fr===MP.duel.opp&&+m.i>=0){const it=ITEMS[m.id],s=it&&it.sk[+m.i];if(s)DU.mv={n:s.n,t:1.6,tx:+m.tx,ty:+m.ty,col:it.col||'#ff8a7a'}}}catch(e){}return _ap.apply(this,arguments)}}
/* ---------- drawing in the world ---------- */
{const _dw=drawWorld;drawWorld=function(){_dw.apply(this,arguments);try{const d=MP.duel;
 if(d){const a=.35+.25*Math.sin(T*4),warn=!inRing(P.x,P.y);g.save();g.strokeStyle=warn?`rgba(255,70,60,${a+.3})`:`rgba(255,210,80,${a})`;g.lineWidth=warn?8:5;g.setLineDash([18,12]);g.lineDashOffset=-T*30;g.beginPath();g.ellipse(RCX,RCY,RING_R,RING_R*.72,0,0,6.28);g.stroke();g.restore();
  const r=MP.remote[d.opp];if(r){g.save();g.strokeStyle='rgba(255,90,80,.9)';g.lineWidth=3;g.beginPath();g.ellipse(r.rx,r.ry+14,26,11,0,0,6.28);g.stroke();g.restore();
   if(DU.mv){label(r.rx,r.ry-78,'⚠️ '+DU.mv.n+'!',DU.mv.col,16);if(isFinite(DU.mv.tx+DU.mv.ty)){g.save();g.globalAlpha=Math.min(1,DU.mv.t*1.5);g.strokeStyle='#ff5a4a';g.lineWidth=3;g.setLineDash([8,6]);g.beginPath();g.moveTo(r.rx,r.ry);g.lineTo(DU.mv.tx,DU.mv.ty);g.stroke();g.setLineDash([]);g.beginPath();g.ellipse(DU.mv.tx,DU.mv.ty,60,38,0,0,6.28);g.stroke();g.restore()}}}}
 for(const a in SPEC){const s=SPEC[a];for(const[c,h]of[[a,s.h],[s.b,SPEC[s.b]?SPEC[s.b].h:null]]){const r=MP.remote[c];if(!r||h===null||!vis(r.rx,r.ry,80))continue;g.fillStyle='rgba(0,0,0,.6)';g.fillRect(r.rx-30,r.ry-70,60,7);g.fillStyle=h>.25?'#7dff8a':'#ff5a4a';g.fillRect(r.rx-30,r.ry-70,60*h,7);label(r.rx,r.ry-76,'⚔️ '+s.sc[0]+'–'+s.sc[1],'#ffd23a',11)}}}catch(e){}}}
/* ---------- the duel screen ---------- */
{const _dw=drawWeather;drawWeather=function(dt){_dw.apply(this,arguments);try{const d=MP.duel;if(!d||!d.sc)return;g.save();g.setTransform(DPR,0,0,DPR,0,0);
 const bw=Math.min(300,W*.32),y=touch?112:128,mh=Math.max(0,Math.min(1,P.hp/maxHp())),oh=DU.oh;
 const bar=(x,h,nm,right,col)=>{g.fillStyle='rgba(10,10,20,.75)';g.beginPath();g.roundRect(x-4,y-4,bw+8,30,8);g.fill();g.fillStyle='#3a1a1a';g.fillRect(x,y+10,bw,12);g.fillStyle=h>.25?col:'#ff3a2a';const w=bw*h;g.fillRect(right?x+bw-w:x,y+10,w,12);
  g.font='bold 12px system-ui';g.fillStyle='#fff';g.textAlign=right?'right':'left';g.fillText(nm,right?x+bw:x,y+7);g.fillText(Math.round(h*100)+'%',right?x:x+bw-0,y+7);g.textAlign='left'};
 const gap=70;bar(W/2-gap/2-bw,mh,L('You','你')+' · '+mpName(),0,'#5ad8ff');bar(W/2+gap/2,oh,fName(d.opp),1,'#ff8a5a');
 g.fillStyle='rgba(10,10,20,.85)';g.beginPath();g.roundRect(W/2-gap/2+4,y-6,gap-8,40,10);g.fill();g.textAlign='center';g.font='bold 18px system-ui';g.fillStyle='#ffd23a';g.fillText(d.sc[0]+' – '+d.sc[1],W/2,y+15);g.font='bold 10px system-ui';g.fillStyle='#ccc';g.fillText(L('ROUND ','第 ')+d.round+L('',' 回合'),W/2,y+29);
 if(DU.ow&&ITEMS[DU.ow]){g.font='11px system-ui';g.fillStyle='#ffd0c0';g.textAlign='right';g.fillText('🗡️ '+ITEMS[DU.ow].name,W/2+gap/2+bw,y+40)}
 g.textAlign='center';let msg='';if(mh>0&&mh<.25&&d.t>0)msg=L('⚠️ You are low on health!','⚠️ 你的血量很低！');else if(oh>0&&oh<.25&&d.t>0)msg=L('💥 Your opponent is almost down!','💥 對手快倒下了！');if(DU.oob>0)msg=L(`⚠️ Get back in the ring! ${Math.ceil(3-DU.oob)}`,`⚠️ 回到擂台裡！${Math.ceil(3-DU.oob)}`);
 if(msg){g.font='bold 15px system-ui';g.fillStyle=DU.oob>0?'#ff5a4a':'#ffd23a';g.fillText(msg,W/2,y+58)}
 if(d.t<=0&&d.t>-4){const n=Math.ceil(-d.t);g.font=`900 ${90-((-d.t)%1)*30}px system-ui`;g.fillStyle='rgba(255,220,80,.95)';g.strokeStyle='rgba(0,0,0,.6)';g.lineWidth=6;g.strokeText(String(n),W/2,H*.45);g.fillText(String(n),W/2,H*.45)}
 else if(d.t>0&&d.t<.9){g.font='900 80px system-ui';g.fillStyle=`rgba(255,90,60,${1-d.t})`;g.fillText(L('FIGHT!','開打！'),W/2,H*.45)}
 if(DU.rules>0&&d.round===1){const a=Math.min(1,DU.rules);g.globalAlpha=a;const cw=Math.min(420,W*.8),ch=128,cx=W/2-cw/2,cy=H*.52;g.fillStyle='rgba(10,10,25,.88)';g.strokeStyle='#ffd23a';g.lineWidth=2;g.beginPath();g.roundRect(cx,cy,cw,ch,12);g.fill();g.stroke();
  g.fillStyle='#ffd23a';g.font='bold 16px system-ui';g.fillText(L('⚔️ Duel rules','⚔️ 決鬥規則'),W/2,cy+24);g.fillStyle='#fff';g.font='13px system-ui';
  [L('Best of 3 rounds — win 2 to win the duel','三戰兩勝 —— 贏 2 回合就獲勝'),L('Same health and same damage for both players','雙方血量和傷害都一樣'),L('No potions · stay inside the gold circle','不能喝藥水 · 待在金色圓圈裡'),L('A ⚠️ name shows when your opponent uses a move','對手使用招式時會顯示 ⚠️ 招式名稱')].forEach((t,i)=>g.fillText(t,W/2,cy+48+i*19));g.globalAlpha=1}
 if(DU.hurt>0){const gr=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.35,W/2,H/2,Math.max(W,H)*.7);gr.addColorStop(0,'rgba(255,0,0,0)');gr.addColorStop(1,`rgba(255,30,20,${DU.hurt*1.2})`);g.fillStyle=gr;g.fillRect(0,0,W,H)}
 g.restore()}catch(e){}}}
if(typeof ZH==='function'&&ZH())Object.assign(ZHD,{'Rematch':'再戰'});
/* v127 fixes: duel health is 4000 from the moment the duel starts (countdown too), and losing a round
   never triggers the normal death/respawn (which made the loser untouchable for a while) */
{const _hm=hpMul;hpMul=function(){if(typeof MP!=='undefined'&&MP.on&&MP.duel&&MP.duel.opp&&MP.duel.sc){const base=100+12*(save.lv-1)+10*save.st.vit+(save.trink&&save.trink.coconut?25:0);return DUEL_HP/Math.max(1,base)}return _hm.apply(this,arguments)}}
{const _ds=mpDuelStart;mpDuelStart=function(){const r=_ds.apply(this,arguments);try{if(MP.duel){P.hp=maxHp();P.dead=0}}catch(e){}return r}}
{const _dl=mpDuelLose;mpDuelLose=function(why){const d=MP.duel;const r=_dl.apply(this,arguments);try{if(MP.duel&&MP.duel===d){P.dead=0;P.hp=maxHp()}}catch(e){}return r}}
{const _u=update;update=function(dt){_u(dt);try{const d=MP.duel;if(!d||!d.sc)return;if(window.PVPG)window.PVPG.r=24;if(d.t<=0){P.dead=0;if(P.hp<maxHp())P.hp=maxHp()}}catch(e){}}}
