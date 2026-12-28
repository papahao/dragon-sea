/* Dragon Sea v22 — settings, title screen, device optimisation, opening cutscene */
const IS_TOUCH=('ontouchstart' in window)||navigator.maxTouchPoints>0;
const SMALLDIM=Math.min(screen.width||innerWidth,screen.height||innerHeight);
const DEVICE=!IS_TOUCH?'pc':SMALLDIM>=700?'tablet':'phone';
const STG=Object.assign({vol:80,amb:1,shake:'full',q:'auto',dmg:1,tbs:DEVICE==='tablet'?'l':DEVICE==='phone'?'s':'m',fps:0,notif:1},(()=>{try{return JSON.parse(localStorage.getItem('dragonSea.settings')||'{}')}catch(e){return{}}})());
let GVOL=STG.vol/100,QF=1;
const qLevel=()=>STG.q==='auto'?(DEVICE==='phone'?'medium':'high'):STG.q;
function QDPR(){const q=qLevel(),d=devicePixelRatio||1;return q==='high'?Math.min(d,3):q==='medium'?Math.min(d,2):Math.min(d,1.5)}
const shkM=()=>({full:1,reduced:.4,off:0})[STG.shake]??1;
function applySettings(){GVOL=STG.vol/100;const q=qLevel();QF=q==='high'?1:q==='medium'?.6:.3;document.documentElement.style.setProperty('--tbs',({s:.85,m:1,l:1.2})[STG.tbs]||1);document.body.dataset.dev=DEVICE;try{localStorage.setItem('dragonSea.settings',JSON.stringify(STG))}catch(e){}try{resize()}catch(e){}}
/* device CSS */
{const st=document.createElement('style');st.textContent=`#tc{transform:scale(var(--tbs,1));transform-origin:100% 100%}
#menu{right:max(12px,env(safe-area-inset-right));top:max(186px,calc(env(safe-area-inset-top) + 150px))}
body[data-dev=phone] #menu button{padding:4px 9px;font-size:12px}
body[data-dev=tablet] #menu button{padding:8px 14px;font-size:15px}body[data-dev=tablet] #pn{max-width:760px}
html,body{overscroll-behavior:none;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}#pn{touch-action:pan-y}
#rot{position:fixed;inset:0;z-index:50;display:none;align-items:center;justify-content:center;flex-direction:column;gap:10px;background:#061a29f2;color:#f6ead0;font:800 20px Nunito,sans-serif;text-align:center;padding:20px}
#rot b{font-size:54px;animation:rotph 1.6s ease-in-out infinite}@keyframes rotph{0%,30%{transform:rotate(0)}60%,100%{transform:rotate(90deg)}}
.stg{display:grid;grid-template-columns:1fr auto;gap:10px 14px;align-items:center;margin:10px 0}.stg label{font-weight:800}.stg small{display:block;opacity:.7;font-weight:600}
.seg{display:inline-flex;border:2px solid #f2c14e77;border-radius:18px;overflow:hidden}.seg button{border:0;background:transparent;color:inherit;font:800 12px Nunito,sans-serif;padding:7px 11px;cursor:pointer}.seg button.on{background:#f2c14e;color:#2e1c0f}
.stg input[type=range]{width:150px;accent-color:#f2c14e}
body.cin #menu,body.cin #tc,body.cin header{display:none!important}
body.touch #menu [data-c=settings]{order:-1}
body[data-dev=phone] #menu{flex-direction:row;top:auto;bottom:calc(env(safe-area-inset-bottom) + 60px);left:max(12px,env(safe-area-inset-left));right:auto}`;document.head.appendChild(st);
 const r=document.createElement('div');r.id='rot';r.innerHTML='<b>📱</b>Rotate your phone sideways<br><small style="font-weight:600;opacity:.75">Dragon Sea plays in landscape</small>';document.body.appendChild(r)}
function checkRot(){const r=document.getElementById('rot');if(r)r.style.display=DEVICE==='phone'&&innerHeight>innerWidth*1.1?'flex':'none'}
addEventListener('resize',()=>{checkRot();setTimeout(()=>{try{resize()}catch(e){}},60)});addEventListener('orientationchange',()=>setTimeout(()=>{checkRot();try{resize()}catch(e){}},200));
document.addEventListener('visibilitychange',()=>{if(document.hidden&&typeof isOpen==='function'&&!isOpen()&&!cine&&gameOn)showSettings(1)});
document.addEventListener('gesturestart',e=>e.preventDefault());document.addEventListener('dblclick',e=>e.preventDefault());
let gameOn=0,fpsA=60,fpsT=0,fpsN=0,fpsLast=performance.now();
/* settings panel */
let stgFrom='game',newConfirm=0;
function seg(key,opts){return`<span class="seg">${opts.map(([v,n])=>`<button class="${STG[key]===v?'on':''}" data-c="stgSet" data-v="${key}:${v}">${n}</button>`).join('')}</span>`}
function showSettings(paused){stgFrom=gameOn?'game':'title';newConfirm=0;renderSettings(paused)}
function renderSettings(paused){open(`<h2>⚙️ Settings</h2>${paused?'<p class="mut">Game paused.</p>':''}
 <div class="stg"><label>Sound volume<small>${STG.vol}%</small></label><input type="range" min="0" max="100" step="5" value="${STG.vol}" id="stgVol">
 <label>Boss rumble &amp; ambient sounds</label>${seg('amb',[[1,'On'],[0,'Off']])}
 <label>Screen shake</label>${seg('shake',[['full','Full'],['reduced','Reduced'],['off','Off']])}
 <label>Graphics quality<small>Auto picks ${qLevel()} on this ${DEVICE==='pc'?'PC':DEVICE}</small></label>${seg('q',[['auto','Auto'],['high','High'],['medium','Medium'],['low','Low']])}
 <label>Damage numbers</label>${seg('dmg',[[1,'On'],[0,'Off']])}
 <label>Touch button size</label>${seg('tbs',[['s','Small'],['m','Medium'],['l','Large']])}
 <label>Show FPS</label>${seg('fps',[[1,'On'],[0,'Off']])}
 <label>Reward pop-ups<small>XP, coins, items and mastery at the top</small></label>${seg('notif',[[1,'On'],[0,'Off']])}</div>
 <h3>Adventure</h3><div class="row"><div><b>Watch the intro</b><small>Replay the opening cutscene.</small></div><button class="btn alt" data-c="stgIntro">Watch</button></div>${typeof save!=='undefined'&&save&&save.kwh&&gameOn&&stgFrom!=='title'?'<div class="row"><div><b>Watch: Whispers of the Nine Tails</b><small>Replay the Lv 10 Kitsune teaser.</small></div><button class="btn alt" data-c="kWhisper">Watch</button></div>':''}${typeof save!=='undefined'&&save&&save.kcut&&gameOn&&stgFrom!=='title'?'<div class="row"><div><b>Watch the Legend</b><small>Replay the Clash of Legends cinematic.</small></div><button class="btn alt" data-c="kLegend">Watch</button></div>':''}
 <div class="row"><div><b style="color:#ff8a7a">Start a new adventure</b><small>Erases your save: level, items, fruits and mastery.</small></div><button class="btn alt" data-c="stgNew" style="border-color:#ff8a7a;color:#ff8a7a">${['New adventure','Are you sure?','Yes, erase my save'][newConfirm]}</button></div>
 <div class="acts"><button class="btn" data-c="stgBack">${stgFrom==='title'?'Back':'Resume'}</button></div>`,'settings');
 const v=document.getElementById('stgVol');if(v)v.oninput=()=>{STG.vol=+v.value;applySettings();v.previousElementSibling.querySelector('small').textContent=STG.vol+'%'};v&&(v.onchange=()=>{au();tone(660,.1,'triangle',.06)})}
const STG_CMD={settings:()=>showSettings(0),
 stgSet:v=>{const[k,x]=v.split(':');STG[k]=isNaN(+x)?x:+x;applySettings();renderSettings()},
 stgBack:()=>{if(stgFrom==='title')showTitle();else closeOv()},
 stgIntro:()=>{closeOv();startIntro(stgFrom==='title')},
 stgNew:()=>{newConfirm++;if(newConfirm<3){renderSettings();return}save=fresh();store();menu=null;ov.classList.remove('on');boot();gameOn=1;startIntro(0)},
 play:()=>{au();const s=loadSave();if(s){save=s;menu=null;ov.classList.remove('on');boot();gameOn=1}else{save=fresh();store();menu=null;ov.classList.remove('on');boot();gameOn=1;startIntro(0)}},
 titleIntro:()=>{au();closeOv();startIntro(1)}};
showTitle=function(){const s=loadSave();open(`<h2 class="big">Dragon Sea</h2><p>Eat devil fruits, master fighting styles, wield legendary swords and guns, and sail the Sea of Isles to slay <b class="gold">Ignivar, the Ember Dragon</b>.</p>
 ${s?`<p class="mut">Your adventure: level ${s.lv} · ${s.coins.toLocaleString()} coins${s.eq&&s.eq.fruit&&ITEMS[s.eq.fruit]?' · '+esc(ITEMS[s.eq.fruit].name):''}</p>`:'<p class="mut">A new adventure awaits.</p>'}
 <div class="acts" style="flex-direction:column;align-items:stretch;max-width:320px;margin:10px auto 0"><button class="btn" data-c="play" style="font-size:20px;padding:14px">▶ Play</button><button class="btn alt" data-c="settings">⚙️ Settings</button><button class="btn alt" data-c="titleIntro">🎬 Watch intro</button></div>
 <p class="mut" style="text-align:center;margin-top:10px">${DEVICE==='pc'?'WASD move · click attack · Z X C V skills · F fly · Space dash · E talk':'Left thumb moves · buttons on the right attack and use skills'}</p>`,'title')};
/* FPS */
const _hud22=hud;hud=function(){_hud22();fpsN++;const now=performance.now();if(now-fpsLast>500){fpsA=Math.round(fpsN*1000/(now-fpsLast));fpsN=0;fpsLast=now}if(STG.fps){g.font='800 12px Nunito,sans-serif';g.textAlign='left';g.fillStyle='rgba(0,0,0,.55)';rr(8,H-26,62,18,6);g.fill();g.fillStyle=fpsA>=50?'#7dffc8':fpsA>=30?'#ffd23a':'#ff6b5b';g.fillText(fpsA+' FPS',14,H-13)}};
applySettings();checkRot();

/* ---------- opening cutscene (unskippable) ---------- */
let INP=[];
function startIntro(fromTitle){document.body.classList.add('cin');P.di=99;cine={k:'ult',kind:'opening',t:0,dur:35,ft:fromTitle,s:{a:[{}]}};INP=[];au()}
const ALLF=['flame','frost','gale','venom','quake','storm','shadow','magma','bubble','bloom','echo','dune','prism','orbit','chrono','celestial','abyss','wolf','dragon'];
function upOpening(dt){const c=cine,t=c.t;
 const beats=[[.3,()=>tone(110,2,'sine',.06,20)],[5,()=>{tone(523,.3,'triangle',.05);tone(659,.3,'triangle',.04,0,.1)}],[13,()=>SND4.roar()],[15.6,()=>{SND4.roar();SND3.boom()}],[19.2,()=>SND4.thunder()],[21.6,()=>{SND4.thunder();SND4.roar()}],[25,()=>tone(55,3,'sawtooth',.06,-10)],[27.5,()=>{SND4.roar();SND3.boom()}],[29.5,()=>{SND3.boom();tone(220,1,'square',.04,110)}]];
 for(const[bt,f]of beats)if(at2(c,bt))f();if(t>5&&t<13){const i=Math.floor((t-5)/.38);if(i<ALLF.length&&at2(c,5+i*.3))tone(700+i*40,.06,'sine',.03)}
 for(const p of INP){p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=dt}INP=INP.filter(p=>p.l>0);
 if(t>=c.dur){cine=null;P.di=.5;document.body.classList.remove('cin');if(c.ft)showTitle();else{fade=1;setTimeout(()=>banner('Palm Cove','Talk to Old Fisher Tam by the dock — he has a job for you'),600)}}}
const ip=(x,y,vx,vy,l,col,s)=>{if(INP.length<500)INP.push({x,y,vx,vy,l,m:l,col,s})};
function caption(txt,sub,t0,t1,y,col,size){const t=cine.t;if(t<t0||t>t1)return;const a=Math.min(1,(t-t0)*2.5,(t1-t)*2.5);g.globalAlpha=Math.max(0,a);label(W/2,y,txt,col||'#f6ead0',size||Math.min(34,W*.045),"'Pirata One',serif",400);if(sub)label(W/2,y+Math.min(30,W*.04),sub,'#e8dcc0',Math.min(17,W*.026));g.globalAlpha=1}
function drawOpening(){const c=cine,t=c.t,cx=W/2,cy=H/2,S=Math.min(W,H)/600;
 let bg0,bg1;if(t<13){bg0='#0a2a4a';bg1='#2a7ab0'}else if(t<19){bg0='#2a0800';bg1='#8a2a0a'}else if(t<25){bg0='#0a2a24';bg1='#4fa890'}else{bg0='#140200';bg1='#5a1004'}
 const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,bg0);gr.addColorStop(1,bg1);g.fillStyle=gr;g.fillRect(0,0,W,H);
 if(t<5){g.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<50;i++){const x=(i*137)%W,y=(i*89)%(H*.5);C(x,y,1+(i%3)*.5,'rgba(255,255,255,'+(.3+.3*Math.sin(T*2+i))+')')}
  const sea=H*.62;g.fillStyle='#0d4a6e';g.fillRect(0,sea,W,H-sea);for(let i=0;i<5;i++){const x=W*(.12+i*.19),w=W*.12*(1+(i%2)*.4);g.fillStyle='#1f3a2a';g.beginPath();g.ellipse(x,sea,w,H*.06,0,Math.PI,0);g.fill();g.fillStyle='#e8d29a';g.fillRect(x-w,sea-2,w*2,4)}
  g.strokeStyle='rgba(255,255,255,.25)';for(let i=0;i<12;i++){g.beginPath();g.moveTo((i*97+T*30)%W,sea+20+i*8);g.lineTo((i*97+T*30)%W+40,sea+20+i*8);g.stroke()}
  caption('DRAGON SEA','',0.6,4.8,cy-60*S,'#ffd23a',Math.min(72,W*.1));caption('Long ago, strange fruits washed up on the Sea of Isles…','',2,4.8,cy+10*S,'#f6ead0',Math.min(22,W*.032))}
 else if(t<13){caption('Each fruit grants one power. Eat it, and it is yours.','',5.1,12.8,H*.12);const cols=Math.min(7,Math.max(4,Math.floor(W/110))),rows=Math.ceil(ALLF.length/cols),cw=Math.min(120,W/cols),ch=Math.min(110,(H*.7)/rows),ox=cx-cw*cols/2+cw/2,oy=H*.24+ch*.5;
  ALLF.forEach((id,i)=>{const ti=5.2+i*.3;if(t<ti)return;const k=Math.min(1,(t-ti)*3),it=ITEMS[id],x=ox+(i%cols)*cw,y=oy+Math.floor(i/cols)*ch;g.globalAlpha=k;fruitAura(x,y-8,14*S,id,T);fruitModel(x,y-8-(1-k)*20,14*S,id,T);label(x,y+20*S,it.name.replace(' Fruit',''),RAR[it.rar].c,Math.max(10,12*S));g.globalAlpha=1})}
 else if(t<19){const k=t-13;if(k<2.6){const r=(40+k*12)*S;for(let i=0;i<3;i++)ip(cx+R(-r,r),cy+R(-r,r),R(-40,40),R(-120,-40),.8,pick(['#ff5a1f','#ffd23a']),R(2,5));fruitAura(cx,cy,r*.6,'dragon',T);fruitModel(cx,cy,r*.6,'dragon',T);caption('But one fruit is stronger than all the rest…','',13.1,15.5,H*.15)}
  else{if(k<2.8){g.fillStyle=`rgba(255,240,200,${1-(k-2.6)*5})`;g.fillRect(0,0,W,H)}g.save();g.translate(cx,cy+30*S);g.scale(2.2*S,2.2*S);const oz=P.z;P.z=0;drawWestDragon(0,0);P.z=oz;g.restore();for(let i=0;i<4;i++)ip(cx+R(-200,200)*S,cy+R(-80,120)*S,R(-30,30),R(-160,-60),1,pick(['#ff5a1f','#ffb347','#ffd23a']),R(2,6));
   caption('THE DRAGON FRUIT','Mythic · transform into a full dragon',15.7,18.9,H*.14,'#ff7a2a')}}
 else if(t<25){const k=t-19;if(k<2.6){g.save();g.translate(cx,cy+90*S);drawTorii(0,0,1.6*S);g.restore();caption('Reach level 40 and clear the Trial of the Sky Dragon…','',19.1,21.5,H*.13)}
  else{if(k<2.8){g.fillStyle=`rgba(200,255,230,${1-(k-2.6)*5})`;g.fillRect(0,0,W,H)}eastDragon(cx+120*S,cy-20*S,0,2.4*S,EAST_PLAYER,{pearl:1,n:26,idle:1,gy:cy+90*S});for(let i=0;i<3;i++)ip(R(0,W),cy+R(-150,150)*S,R(-20,20),R(-60,-20),1.2,pick(['#7dffc8','#ffd23a','#ffffff']),R(2,4));
   caption('…to AWAKEN its true power','The jade-and-gold eastern dragon',21.7,24.9,H*.13,'#7dffc8')}}
 else{const k=t-25,rise=Math.min(1,k/3);g.fillStyle='#2a0600';g.beginPath();g.moveTo(cx-W*.5,H);g.lineTo(cx-W*.12,H*.55);g.lineTo(cx+W*.12,H*.55);g.lineTo(cx+W*.5,H);g.fill();g.fillStyle=`rgba(255,${90+40*Math.sin(T*3)},20,.9)`;g.beginPath();g.ellipse(cx,H*.55,W*.12,12*S,0,0,6.28);g.fill();
  for(let i=0;i<4;i++)ip(cx+R(-W*.1,W*.1),H*.55,R(-60,60),R(-260,-120),1.4,pick(['#ff5a1f','#ffb347','#ffd23a','#3a1a10']),R(3,7));
  g.save();g.translate(cx,H*.55+(1-rise)*220*S);g.scale(3.2*S,3.2*S);g.globalAlpha=.97;g.fillStyle='#120302';g.beginPath();g.moveTo(0,-62);g.quadraticCurveTo(-40,-90,-120,-70+Math.sin(T*3)*8);g.quadraticCurveTo(-70,-50,-40,-20);g.quadraticCurveTo(-20,0,0,10);g.quadraticCurveTo(20,0,40,-20);g.quadraticCurveTo(70,-50,120,-70+Math.sin(T*3)*8);g.quadraticCurveTo(40,-90,0,-62);g.fill();
  g.beginPath();g.ellipse(0,-4,26,30,0,0,6.28);g.fill();g.beginPath();g.ellipse(0,-66,16,13,0,0,6.28);g.fill();g.beginPath();g.moveTo(-10,-74);g.lineTo(-22,-96);g.lineTo(-4,-78);g.moveTo(10,-74);g.lineTo(22,-96);g.lineTo(4,-78);g.fill();
  const eg=Math.min(1,k*.8);for(const s of[-1,1]){g.fillStyle=`rgba(255,${60+80*eg},20,${eg})`;g.beginPath();g.ellipse(s*6,-67,3.5,2,s*.3,0,6.28);g.fill()}g.restore();g.globalAlpha=1;
  caption('Ignivar, the Ember Dragon, rules these seas in fire.','',25.3,29,H*.14);if(t>29.3){const a=Math.min(1,(t-29.3)*2,(c.dur-t)*1.5);g.globalAlpha=Math.max(0,a);g.fillStyle='rgba(0,0,0,.55)';g.fillRect(0,cy-60*S,W,120*S);label(cx,cy-34*S,'YOUR GOAL','#f6ead0',Math.min(22,W*.035));label(cx,cy+34*S,'DEFEAT IGNIVAR','#ff4b3a',Math.min(70,W*.09),"'Pirata One',serif",400);g.globalAlpha=1}
  if(t>c.dur-1.2){g.fillStyle=`rgba(0,0,0,${Math.min(1,(t-(c.dur-1.2))/1)})`;g.fillRect(0,0,W,H)}}
 for(const p of INP){g.globalAlpha=Math.max(0,p.l/p.m);C(p.x,p.y,p.s,p.col)}g.globalAlpha=1;
 if(t<.8){g.fillStyle=`rgba(0,0,0,${1-t/.8})`;g.fillRect(0,0,W,H)}
 const bh=H*.07;g.fillStyle='#000';g.fillRect(0,0,W,bh);g.fillRect(0,H-bh,W,bh)}
const _upUlt22=upUlt;upUlt=function(dt){if(cine&&cine.kind==='opening'){upOpening(dt);return}_upUlt22(dt)};
const _drawUlt22=drawUltCine;drawUltCine=function(){if(cine&&cine.kind==='opening'){drawOpening();return}_drawUlt22()};
Object.assign(CMD,STG_CMD,STALL_CMD);
showTitle();
/* cutscene beat timing: remember last frame time so one-shot sounds fire once */
{const _u=upUlt;upUlt=function(dt){_u(dt);if(cine)cine.lt=cine.t}}
