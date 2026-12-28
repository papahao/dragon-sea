/* Dragon Sea — v111: The Echo Rift — a raid for every level */
const ECHO_LV=5;
const ECHO_I=(()=>{const I={id:IS.length,name:'The Echo Rift',min:ECHO_LV,lv:'Raid · Any level',secret:1,raid:'echo',world:0,c:[17500,14500],sea:'#0a1424',sand:'#1e2a40',grass:'#16203a',grass2:'#1c2848',deco:'none',npc:[],spawn:[],chest:[],dig:[],land:[],sh:[[0,0,640,470]]};
 I.S=I.sh.map(s=>[I.c[0]+s[0],I.c[1]+s[1],s[2],s[3]]);const s=I.S[0];I.bb=[s[0]-s[2],s[1]-s[3],s[0]+s[2],s[1]+s[3]];IS.push(I);return I})();
const EC={x:ECHO_I.c[0],y:ECHO_I.c[1]};
TRINK.echotrophy=['Echo Rift Trophy','Proof you sealed the Echo Rift','#7af0ff'];
NPC.echo={n:'Rift Keeper',col:'#3a4aa8',line:'A rift that shows you your own strength… whatever your level, the echoes inside will match you.'};
addNpc('echo',(typeof RING!=='undefined'&&RING)||IS[25]||IS[0],380,140);
const ECHO_GATE=(()=>{const n=NPCBY.echo;return{x:n.x+60,y:n.y}})();
const ECHO_MINI=['barnacle','thorn','yeti','sandking','warden','nerissa','paleking'],ECHO_FINAL=['seraphon','nerissa','paleking','warden','sandking'];
RDEF.echo={k:'echo',name:'The Echo Rift',I:ECHO_I,c:EC,gate:ECHO_GATE,waves:[[['crab',3]],[['crab',4]]],b1:['barnacle'],b2:['seraphon'],w:'Rift Echoes',cd:'echoCd',clr:'echoClears',trophy:'echotrophy',awk:0,final:'The Rift Echo fades!'};
function echoRoll(){const pool=Object.keys(EN).filter(k=>{const e=EN[k];return e&&!e.boss&&!e.raid&&!e.sea&&!e.world&&!e.duel&&e.lv&&e.lv<=80&&!/dummy|cdem|echo/.test(k)});const pick2=()=>{const a=pool[Math.random()*pool.length|0];let b=pool[Math.random()*pool.length|0];return[a,b]};
 const[a,b]=pick2(),[c,d]=pick2();RDEF.echo.waves=[[[a,3],[b,2]],[[c,4],[d,3]]];RDEF.echo.b1=[ECHO_MINI[Math.random()*ECHO_MINI.length|0]];RDEF.echo.b2=[ECHO_FINAL[Math.random()*ECHO_FINAL.length|0]]}
let ECHO_PRESET=null;
function echoPresetOk(p){try{const ok=t=>typeof t==='string'&&EN[t];return p&&Array.isArray(p.waves)&&p.waves.length===2&&p.waves.every(w=>Array.isArray(w)&&w.length<=3&&w.every(x=>ok(x[0])&&(x[1]|0)>0&&(x[1]|0)<=6))&&Array.isArray(p.b1)&&p.b1.length===1&&ok(p.b1[0])&&Array.isArray(p.b2)&&p.b2.length===1&&ok(p.b2[0])}catch(err){return false}}
/* level matching: every enemy is set to YOUR level */
function echoScale(){if(!RAID||RAID.d.k!=='echo')return;const lv=Math.max(1,save.lv),st=RAID.stage;for(const m of RAID.list){const boss=st>=2,fin=st>=3;m.lv=lv;const mult=fin?18:boss?9:(m.elite?2.2:1);m.max=Math.round(ehp(lv)*mult);m.hp=m.max;m.dmg=Math.round(edmg(lv)*(fin?1.35:boss?1.2:1));m.b3=1;
  if(fin){m.n=L('Rift Echo','裂隙回音');m.echo=1;m.e=Object.assign({},m.e||{},{n:m.n,title:L('Shadow of ','')+(EN[m.t]?EN[m.t].n:'')+L('',' 的影子'),drop:null})}else if(boss){m.e=Object.assign({},m.e||{},{drop:null})}}}
{const _w=raidWave;raidWave=function(){const r=_w.apply(this,arguments);echoScale();return r}}
{const _b=raidBoss;raidBoss=function(){const r=_b.apply(this,arguments);echoScale();if(RAID&&RAID.d.k==='echo'&&RAID.stage>=3){const m=RAID.list[0];if(m)banner(L('🌀 The Rift Echo','🌀 裂隙回音'),m.e.title)}return r}}
{const _s=raidStart;raidStart=function(force,k){if(k!=='echo')return _s.apply(this,arguments);if(RAID)return;if(!force){if(save.lv<ECHO_LV){text(P.x,P.y-50,L('You must be level '+ECHO_LV,'等級 '+ECHO_LV+' 才能進入'),'#ff8a7a',15);return}if(raidCdLeft('echo')>0){text(P.x,P.y-50,L(`Wait ${Math.ceil(raidCdLeft('echo'))}s`,`請等 ${Math.ceil(raidCdLeft('echo'))} 秒`),'#ff8a7a',15);return}}
  if(ECHO_PRESET){const p=ECHO_PRESET;RDEF.echo.waves=p.waves;RDEF.echo.b1=p.b1;RDEF.echo.b2=p.b2}else echoRoll();return _s.call(this,true,'echo')}}
/* rewards grow with your level */
{const _rw=raidWin;raidWin=function(){if(!RAID||RAID.d.k!=='echo')return _rw.apply(this,arguments);const d=RAID.d,lv=save.lv;RAID.won=1;RAID.leaveT=7;arena=null;
  const coins=Math.round(60*Math.pow(lv,1.55)+800);save.coins+=coins;gain(Math.round(need(lv)*.6));save.echoClears=(save.echoClears||0)+1;save.echoCd=Date.now()+300000;
  const first=!save.trink||!save.trink.echotrophy;let extra='';if(first){giveTrinket('echotrophy');save.titles=save.titles||{};save.titles['Rift Walker']=1;extra=' · '+L('Echo Rift Trophy · title "Rift Walker"','裂隙回音獎盃 · 稱號「裂隙行者」')}
  if(Math.random()<.25){const f=rollFruit();if(f&&ITEMS[f]){pickups.push({k:'fruit',id:f,x:P.x+40,y:P.y+30,cool:.6});extra+=' · 🍎 '+ITEMS[f].name}}
  doCallout(L('RIFT SEALED!','裂隙封印！'),'#7af0ff');banner(L('The Echo Rift sealed!','裂隙回音已封印！'),'+'+coins.toLocaleString()+L(' coins',' 金幣')+extra);flash=.5;try{SFX.quest()}catch(e){}if(typeof dq==='function')try{dq('raid')}catch(e){}store()}}
/* the Rift Keeper on Palm Cove */
function showEcho(){const cd=raidCdLeft('echo'),lv=save.lv,coins=Math.round(60*Math.pow(lv,1.55)+800);
 open(`<h2>🌀 ${L('The Echo Rift','裂隙回音')}</h2><p>${L(NPC.echo.line,'一道能映照出你自身力量的裂隙……不論你是幾級，裡面的回音都會跟你一樣強。')}</p>
 <div class="row"><div><b>${L('Stages','關卡')}</b><small>${L('2 waves of echoes → an island boss → the Rift Echo (a shadow of a great boss)','2 波回音 → 一個島嶼頭目 → 裂隙回音（強大頭目的影子）')}</small></div></div>
 <div class="row"><div><b>${L('Your level: ','你的等級：')}${lv}</b><small>${L('Every enemy is set to your level. Friends can join — each of you fights at your own level.','每個敵人都會變成你的等級。朋友可以一起加入 —— 每個人都在自己的等級戰鬥。')}</small></div></div>
 <div class="row"><div><b>${L('Rewards','獎勵')}</b><small>+${coins.toLocaleString()} ${L('coins','金幣')} · XP · ${L('25% chance of a fruit','25% 機率得到果實')}${save.trink&&save.trink.echotrophy?'':' · '+L('first clear: trophy and the title "Rift Walker"','第一次通關：獎盃和稱號「裂隙行者」')} · ${L('Cleared','已通關')} ${save.echoClears||0}</small></div></div>
 <div class="acts">${lv<ECHO_LV?`<button class="btn" disabled>🔒 ${L('Level '+ECHO_LV,'等級 '+ECHO_LV)}</button>`:cd>0?`<button class="btn" disabled>⏱️ ${Math.ceil(cd)}s</button>`:`<button class="btn" data-c="echoGo">🌀 ${L('Enter the rift','進入裂隙')}</button>`}<button class="btn alt" data-c="close">${L('Close','關閉')}</button></div>`,'echo')}
{const _on=openNpc;openNpc=function(n){if(n&&n.id==='echo'){curNpc=n;return showEcho()}return _on.apply(this,arguments)}}
Object.assign(CMD,{echoGo:()=>{CMD.close();raidStart(false,'echo')},admEcho:()=>{CMD.close();raidStart(true,'echo')}});
{const _sa=showAdmin;showAdmin=function(){_sa.apply(this,arguments);setTimeout(()=>{try{if(menu!=='admin'||document.getElementById('admEchoR'))return;const h=[...pn.querySelectorAll('h3')].find(e=>/Raid|Boss/i.test(e.textContent));const html=`<div class="row" id="admEchoR"><div><b>🌀 Echo Rift</b><small>Start the level-matched raid now</small></div><button class="btn" data-c="admEcho">Start</button></div>`;if(h)h.insertAdjacentHTML('afterend',html)}catch(e){}},0)}}
/* looks: the rift island, the portal and the shadow boss */
{const _di=drawIsland;drawIsland=function(I){if(I!==ECHO_I)return _di.apply(this,arguments);if(!vis(EC.x,EC.y,900))return;const S=I.S[0];g.save();
  const halo=g.createRadialGradient(EC.x,EC.y,200,EC.x,EC.y,560);halo.addColorStop(0,'rgba(90,60,255,.35)');halo.addColorStop(1,'rgba(40,200,255,0)');g.fillStyle=halo;g.beginPath();g.ellipse(EC.x,EC.y,600,450,0,0,6.283);g.fill();
  g.fillStyle='#0c1226';g.beginPath();g.ellipse(S[0],S[1]+26,S[2],S[3],0,0,6.283);g.fill();
  const fl=g.createRadialGradient(EC.x,EC.y-40,40,EC.x,EC.y,S[2]);fl.addColorStop(0,'#2a3a6a');fl.addColorStop(.7,'#18214a');fl.addColorStop(1,'#10183a');g.fillStyle=fl;g.beginPath();g.ellipse(S[0],S[1],S[2],S[3],0,0,6.283);g.fill();
  g.strokeStyle='rgba(122,240,255,.55)';g.lineWidth=4;g.beginPath();g.ellipse(S[0],S[1],S[2]-4,S[3]-4,0,0,6.283);g.stroke();
  g.strokeStyle='rgba(122,240,255,.18)';g.lineWidth=2;for(let i=0;i<14;i++){const a=i/14*6.283;g.beginPath();g.moveTo(EC.x+Math.cos(a)*60,EC.y+Math.sin(a)*42);g.lineTo(EC.x+Math.cos(a+.15)*(S[2]-30),EC.y+Math.sin(a+.15)*(S[3]-30));g.stroke()}
  g.translate(EC.x,EC.y);for(let k=0;k<3;k++){g.strokeStyle=`rgba(${k%2?'154,138,255':'122,240,255'},${.45-k*.1})`;g.lineWidth=3;g.setLineDash([18,12]);g.lineDashOffset=T*(k%2?-30:30);g.beginPath();g.ellipse(0,0,330-k*80,230-k*56,0,0,6.283);g.stroke()}g.setLineDash([]);
  for(let i=0;i<8;i++){const a=i/8*6.283+T*.2,x=Math.cos(a)*300,y=Math.sin(a)*210,bob=Math.sin(T*2+i)*6;g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(x,y+14,10,4,0,0,6.283);g.fill();
   g.fillStyle=i%2?'#7af0ff':'#9a8aff';g.beginPath();g.moveTo(x,y-26+bob);g.lineTo(x+8,y-10+bob);g.lineTo(x,y+4+bob);g.lineTo(x-8,y-10+bob);g.closePath();g.fill();g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.moveTo(x,y-26+bob);g.lineTo(x+3,y-12+bob);g.lineTo(x,y-6+bob);g.closePath();g.fill()}
  g.restore();if(Math.random()<.3)part(EC.x+R(-300,300),EC.y+R(-200,200),R(-10,10),R(-50,-20),1.2,pick(['#7af0ff','#9a8aff']),R(2,4))}}
function echoPortal(x,y,s){g.save();g.translate(x,y);g.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const r=(34-i*6)*s;g.strokeStyle=`rgba(${i%2?'122,240,255':'154,138,255'},${.55-i*.07})`;g.lineWidth=4*s;g.beginPath();g.ellipse(0,-30*s,r*.7,r,0,T*(1.5+i*.4),T*(1.5+i*.4)+4.6);g.stroke()}
 const gr=g.createRadialGradient(0,-30*s,2,0,-30*s,30*s);gr.addColorStop(0,'rgba(220,250,255,.8)');gr.addColorStop(1,'rgba(90,60,255,0)');g.fillStyle=gr;g.beginPath();g.ellipse(0,-30*s,22*s,32*s,0,0,6.283);g.fill();g.restore();if(Math.random()<.15)part(x+R(-16,16)*s,y-30*s+R(-26,26)*s,R(-20,20),R(-40,-10),.8,pick(['#7af0ff','#9a8aff']),R(2,4))}
{const _dw=drawWorld;drawWorld=function(){_dw.apply(this,arguments);if(vis(ECHO_GATE.x,ECHO_GATE.y,120))echoPortal(ECHO_GATE.x+10,ECHO_GATE.y+6,1)}}
{const _dm=drawMob;drawMob=function(m){if(m.echo&&!m.dead&&vis(m.x,m.y,200)){g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(m.x,m.y-m.r*.4,m.r*.3,m.x,m.y-m.r*.4,m.r*2.4);gr.addColorStop(0,`rgba(90,60,255,${.35+.1*Math.sin(T*6)})`);gr.addColorStop(1,'rgba(40,200,255,0)');g.fillStyle=gr;g.beginPath();g.arc(m.x,m.y-m.r*.4,m.r*2.4,0,6.283);g.fill();g.restore();
   if(Math.random()<.4)part(m.x+R(-m.r,m.r),m.y+R(-m.r*1.5,0),R(-20,20),R(-60,-20),.7,pick(['#7af0ff','#9a8aff','#2a1a5a']),R(3,6))}return _dm.apply(this,arguments)}}
/* enemies that bosses summon in the Echo Rift also match your level */
{const _uf=upFx;upFx=function(dt){_uf.apply(this,arguments);if(!RAID||RAID.d.k!=='echo')return;const lv=Math.max(1,save.lv);for(const m of RAID.list)m.echoLv=1;
  for(const m of mobs){if(m.dead||m.echoLv||m.sea)continue;if(Math.abs(m.x-EC.x)>900||Math.abs(m.y-EC.y)>700)continue;m.echoLv=1;const f=m.max>0?m.hp/m.max:1;m.lv=lv;m.max=Math.max(1,Math.round(ehp(lv)*(m.elite?1.4:.6)));m.hp=Math.max(1,Math.round(m.max*f));m.dmg=Math.round(edmg(lv)*.8);if(m.e)m.e=Object.assign({},m.e,{drop:null})}}}
/* flying or transformed in the Echo Rift and the Endless Castle: you can move */
{const _wk=walk;walk=function(x,y,isP){if(isP&&(P.fly||(P.form&&P.form.fly))){for(const I of [ECHO_I,typeof CSL!=='undefined'?CSL:null]){if(!I)continue;const s=I.S[0];if(D(x,y,s[0],s[1])<Math.max(s[2],s[3])+260){if(arena&&D(x,y,arena.x,arena.y)>arena.r)return false;return true}}}return _wk.apply(this,arguments)}}
/* the Echo Rift arena covers the whole platform */
{const _uf2=upFx;upFx=function(dt){_uf2.apply(this,arguments);if(RAID&&RAID.d.k==='echo'&&arena&&D(arena.x,arena.y,EC.x,EC.y)<50&&arena.r<560)arena.r=560}}
