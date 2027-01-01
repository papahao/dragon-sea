/* Dragon Sea — v145: a short opening (about 16 s) that shows how to play. Replaces the long story and the beast hunter part. */
const OP2=30,OPK=30/16;
{const _si=startIntro;startIntro=function(){const r=_si.apply(this,arguments);try{if(cine&&cine.kind==='opening'){cine.dur=OP2;opSkipShow(1)}}catch(e){}return r}}
function opSkipShow(on){let b=document.getElementById('opSkip');if(!b){b=document.createElement('button');b.id='opSkip';b.className='btn alt';b.style.cssText='position:fixed;right:16px;bottom:16px;z-index:80;padding:8px 16px;font:800 14px Nunito,sans-serif';b.addEventListener('click',e=>{e.stopPropagation();if(cine&&cine.kind==='opening')cine.t=cine.dur});document.body.appendChild(b)}b.textContent=L('Skip ⏭','跳過 ⏭');b.style.display=on?'block':'none'}
const OPS=[ /* [start, end] of each scene */
 [0,2.6],[2.6,4.6],[4.6,6.6],[6.6,8.6],[8.6,10.6],[10.6,12.4],[12.4,14.3],[14.3,16]];
upOpening=function(dt){const c=cine,t=c.t/OPK;
 for(const[bt,f]of[[.2,()=>tone(110,2,'sine',.05,20)],...OPS.slice(1).map(s=>[s[0],()=>{tone(523,.18,'triangle',.05);tone(784,.25,'triangle',.04,0,.08)}]),[3.2,()=>{try{SFX.thud()}catch(e){}}],[3.7,()=>{try{SFX.thud()}catch(e){}}],[5.1,()=>{try{SFX.boom()}catch(e){}}],[11.2,()=>{try{SFX.lvl()}catch(e){}}],[14.5,()=>{tone(392,.3,'triangle',.05);tone(523,.3,'triangle',.05,0,.12);tone(659,.5,'triangle',.05,0,.24)}]])if(at2(c,bt*OPK))f();
 for(const p of INP){p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=dt}INP=INP.filter(p=>p.l>0);
 if(c.t>=c.dur){cine=null;P.di=.5;opSkipShow(0);document.body.classList.remove('cin');if(c.ft)showTitle();else{fade=1;setTimeout(()=>banner(L('Palm Cove','棕櫚灣'),L('Talk to Old Fisher Tam by the dock — he has a job for you','去碼頭找老漁夫譚——他有工作要給你')),600)}}};
function opKey(x,y,k,on,w){w=w||34;g.fillStyle=on?'#f2c14e':'rgba(246,234,208,.12)';rr(x-w/2,y-17,w,34,7);g.fill();g.strokeStyle=on?'#fff6d0':'rgba(246,234,208,.5)';g.lineWidth=2;g.stroke();g.fillStyle=on?'#2e1c0f':'#f6ead0';g.font=`900 ${k.length>2?12:16}px Nunito,sans-serif`;g.textAlign='center';g.fillText(k,x,y+6)}
function opTitle(n,t0,t1,txt,sub){const t=cine.t/OPK;if(t<t0||t>t1)return;const a=Math.min(1,(t-t0)*OPK*1.8,(t1-t)*OPK*2.5),S=Math.min(W,H)/600;g.globalAlpha=a;
 g.fillStyle='#f2c14e';g.font=`900 ${Math.max(11,13*S)}px Nunito,sans-serif`;g.textAlign='center';g.fillText(L('HOW TO PLAY','玩法')+`  ·  ${n}/6`,W/2,H*.14);
 label(W/2,H*.14+34*S,txt,'#f6ead0',Math.min(34,W*.045),"'Pirata One',serif",400);if(sub)label(W/2,H*.14+62*S,sub,'#e8dcc0',Math.min(16,W*.026));g.globalAlpha=1}
function opEnemy(x,y,s,hit,col){const b=Math.sin(T*5)*2;g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(x,y+18*s,20*s,6*s,0,0,6.28);g.fill();g.fillStyle=hit>0?'#ffffff':(col||'#c94a2a');g.beginPath();g.ellipse(x,y+b,18*s,15*s,0,0,6.28);g.fill();g.fillStyle='#2e1c0f';C(x-6*s,y-3*s+b,2.5*s,'#2e1c0f');C(x+6*s,y-3*s+b,2.5*s,'#2e1c0f');g.strokeStyle='#2e1c0f';g.lineWidth=2;g.beginPath();g.moveTo(x-16*s,y+b);g.lineTo(x-24*s,y-8*s+b);g.moveTo(x+16*s,y+b);g.lineTo(x+24*s,y-8*s+b);g.stroke()}
function opAvatar(x,y,s,o,lk){g.save();g.translate(x,y);g.scale(s,s);try{drawAvatar(g,0,0,0,cuLook(lk||save.look),Object.assign({face:Math.PI/2,moving:false,cape:false},o||{}))}catch(e){}g.restore()}
drawOpening=function(){const c=cine,t=c.t/OPK,cx=W/2,cy=H/2,S=Math.min(W,H)/600,ph=typeof touch!=='undefined'&&touch,sc=OPS.findIndex(s=>t>=s[0]&&t<s[1]);
 const bgs=[['#0a1a3a','#1f5a8a'],['#123a2a','#2f7a4a'],['#2a0a10','#6a1a2a'],['#1a2a3a','#3a6a8a'],['#2a1a3a','#6a3a8a'],['#2a2208','#7a5a1a'],['#0a2a4a','#2a7ab0'],['#0a1a3a','#f2a13a']][Math.max(0,sc)];
 const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,bgs[0]);gr.addColorStop(1,bgs[1]);g.fillStyle=gr;g.fillRect(0,0,W,H);
 for(let i=0;i<40;i++){C((i*137+T*8)%W,(i*89)%H,1+(i%3)*.5,`rgba(255,255,255,${.12+.12*Math.sin(T*2+i)})`)}
 const k=sc>=0?(t-OPS[sc][0])/(OPS[sc][1]-OPS[sc][0]):0;
 if(sc===0){const sea=H*.64;g.fillStyle='#0d4a6e';g.fillRect(0,sea,W,H-sea);g.fillStyle='#1f3a2a';for(let i=0;i<4;i++){const x=W*(.15+i*.24);g.beginPath();g.ellipse(x,sea,W*.09,H*.05,0,Math.PI,0);g.fill()}
  for(let i=0;i<6;i++){const fx=W*(.2+i*.12),fy=sea+12+Math.sin(T*2+i)*4;try{fruitModel(fx,fy-10,9*S,['flame','frost','gale','storm','magma','dragon'][i],T)}catch(e){}}
  const a=Math.min(1,t*1.2,(2.6-t)*2.2);g.globalAlpha=Math.max(0,a);label(cx,H*.3,'DRAGON SEA','#f2c14e',Math.min(64,W*.085),"'Pirata One',serif",400);label(cx,H*.3+Math.min(44,W*.06),L('Long ago, strange fruits washed up on the Sea of Isles…','很久以前，奇異的果實被沖上了群島之海…'),'#e8dcc0',Math.min(18,W*.028));g.globalAlpha=1}
 else if(sc===1){opTitle(1,2.6,4.6,L('Move and attack','移動和攻擊'),ph?L('Left thumb moves · tap Attack','左手拇指移動 · 點「攻擊」'):L('WASD to move · click to attack','WASD 移動 · 點滑鼠攻擊'));
  const ax=cx-70*S,ex=cx+70*S,y=cy+30*S,sw=Math.sin(t*14)>0;opAvatar(ax+Math.sin(t*3)*6*S,y,2.2*S,{face:0,moving:true});opEnemy(ex,y,1.6*S,sw?.1:0);
  if(sw){g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.arc(ax+30*S,y-10*S,36*S,-.9,.9);g.stroke();label(ex,y-40*S-((t*60)%30),String(10+Math.floor(t*7)%9),'#ffd23a',18*S)}
  if(ph){C(W*.16,H*.8,34*S,'rgba(246,234,208,.15)');C(W*.16+Math.sin(t*4)*14*S,H*.8,16*S,'#f6ead0');C(W*.84,H*.8,30*S,'#f2c14e');label(W*.84,H*.8+5,L('Attack','攻擊'),'#2e1c0f',12*S)}
  else{const ky=H*.8;opKey(cx-150*S,ky-36,'W',Math.floor(t*3)%4===0);opKey(cx-188*S,ky,'A',Math.floor(t*3)%4===1);opKey(cx-150*S,ky,'S',Math.floor(t*3)%4===2);opKey(cx-112*S,ky,'D',Math.floor(t*3)%4===3);opKey(cx+120*S,ky,'🖱',sw,48)}}
 else if(sc===2){opTitle(2,4.6,6.6,L('Use your moves','使用招式'),ph?L('Tap Z, X, C and V','點 Z、X、C、V'):L('Press Z, X, C and V — each weapon and fruit has its own','按 Z、X、C、V——每把武器和每顆果實都有自己的招式'));
  const y=cy+20*S,i=Math.floor(k*4)%4,cols=['#ff6a2a','#7fd8ff','#c99bff','#ffd23a'];opAvatar(cx-90*S,y,2*S,{face:0});
  const bx=cx+40*S+i*30*S,r=(20+((k*4)%1)*60)*S;g.globalAlpha=1-((k*4)%1);C(bx,y-10*S,r,cols[i]);g.globalAlpha=1;for(let j=0;j<8;j++){const a=j*.785+T*3;C(bx+Math.cos(a)*r,y-10*S+Math.sin(a)*r*.7,4*S,cols[i])}
  ['Z','X','C','V'].forEach((kk,j)=>opKey(cx-75*S+j*50*S,H*.8,kk,j===i,40))}
 else if(sc===3){opTitle(3,6.6,8.6,L('Get quests from NPCs with ❗','找頭上有 ❗ 的 NPC 接任務'),ph?L('Walk up and tap Talk','走過去點「對話」'):L('Walk up and press E to talk','走過去按 E 對話'));
  const y=cy+30*S;opAvatar(cx-60*S,y,2*S,{face:0,moving:k<.4});opAvatar(cx+60*S,y,2*S,{face:Math.PI},[3,4,6,3,5,1,0]);label(cx+60*S,y-70*S+Math.sin(T*6)*4,'❗','#ffd23a',30*S);
  if(k>.45){const a=Math.min(1,(k-.45)*5),w=Math.min(320,W*.6);g.globalAlpha=a;g.fillStyle='rgba(6,26,41,.9)';rr(cx-w/2,H*.72,w,56,10);g.fill();g.strokeStyle='#f2c14e';g.lineWidth=1.5;g.stroke();g.textAlign='left';g.font='800 14px Nunito,sans-serif';g.fillStyle='#f2c14e';g.fillText(L('QUEST: Defeat 5 Crabs','任務：打敗 5 隻螃蟹'),cx-w/2+14,H*.72+22);g.font='700 12px Nunito,sans-serif';g.fillStyle='#f6ead0';g.fillText(L('Reward: 💰 350 · ⭐ 300 XP','獎勵：💰 350 · ⭐ 300 經驗'),cx-w/2+14,H*.72+42);g.globalAlpha=1}}
 else if(sc===4){opTitle(4,8.6,10.6,L('Find fruits and equip them','找到果實並裝備'),ph?L('Open Menu → Items to equip','打開「選單」→「物品」來裝備'):L('Open Items on the left to equip fruits, swords and guns','點左邊的「物品」來裝備果實、劍和槍'));
  const y=cy+10*S,fx=cx-80*S+Math.min(1,k*1.6)*160*S,fy=y-Math.sin(Math.min(1,k*1.6)*Math.PI)*60*S;g.fillStyle='rgba(6,26,41,.85)';rr(cx+50*S,y-34*S,68*S,68*S,10);g.fill();g.strokeStyle=k>.65?'#f2c14e':'rgba(255,255,255,.3)';g.lineWidth=3;g.stroke();
  try{fruitAura(fx,fy,20*S,'flame',T);fruitModel(fx,fy,20*S,'flame',T)}catch(e){}if(k>.65)label(cx+84*S,y+58*S,L('Equipped!','已裝備！'),'#7dff8a',16*S)}
 else if(sc===5){opTitle(5,10.6,12.4,L('Level up and spend points','升級並分配點數'),L('Open Stats to make yourself stronger','打開「能力值」讓自己變強'));
  const y=cy-10*S;label(cx,y,L('LEVEL UP!','升級了！'),'#ffd23a',Math.min(48,W*.06)*(1+Math.max(0,.3-k)),"'Pirata One',serif",400);
  [[L('Melee','近戰'),'#ff8a5a'],[L('Defense','防禦'),'#7dff8a'],[L('Fruit','果實'),'#c99bff']].forEach(([n,cl],i)=>{const by=y+40*S+i*30*S,w=Math.min(260,W*.5),f=Math.min(1,.3+k*.7*(1+i*.2));g.textAlign='left';g.font='800 13px Nunito,sans-serif';g.fillStyle='#f6ead0';g.fillText(n,cx-w/2,by+10);g.fillStyle='rgba(0,0,0,.4)';rr(cx-w/2+70,by,w-100,12,6);g.fill();g.fillStyle=cl;rr(cx-w/2+70,by,(w-100)*f,12,6);g.fill();opKey(cx+w/2-12,by+6,'+',k*3%1<.5,26)})}
 else if(sc===6){opTitle(6,12.4,14.3,L('Sail to new islands and beat their bosses','航向新島嶼，打敗那裡的首領'),L('Every island is harder — and has better loot','每座島都更難——也有更好的寶物'));
  const sea=H*.55;g.fillStyle='#0d4a6e';g.fillRect(0,sea,W,H-sea);g.fillStyle='#2f7a4a';g.beginPath();g.ellipse(W*.78,sea+6,W*.14,H*.08,0,Math.PI,0);g.fill();
  const bx=W*.15+k*W*.45,by=sea+30*S+Math.sin(T*3)*3;g.fillStyle='#8a5530';g.beginPath();g.moveTo(bx-30*S,by);g.lineTo(bx+30*S,by);g.lineTo(bx+20*S,by+14*S);g.lineTo(bx-20*S,by+14*S);g.fill();g.fillStyle='#f6ead0';g.beginPath();g.moveTo(bx,by-40*S);g.lineTo(bx+22*S,by-6*S);g.lineTo(bx,by-6*S);g.fill();g.fillStyle='#d23a3a';g.fillRect(bx-1,by-44*S,3,40*S);
  g.globalAlpha=.5+.5*Math.sin(T*4);opEnemy(W*.78,sea-40*S,2.4*S,0,'#5a1004');label(W*.78,sea-80*S,'👑','#ffd23a',22*S);g.globalAlpha=1}
 else if(sc===7){const a=Math.min(1,k*4);g.globalAlpha=a;label(cx,cy-10*S,L('SET SAIL!','出航吧！'),'#f2c14e',Math.min(70,W*.09),"'Pirata One',serif",400);label(cx,cy+40*S,L('Your adventure starts on Palm Cove','你的冒險從棕櫚灣開始'),'#f6ead0',Math.min(18,W*.028));g.globalAlpha=1;for(let i=0;i<3;i++)if(Math.random()<.4)ip(R(0,W),H,R(-30,30),R(-260,-120),1.2,['#f2c14e','#ff6a2a','#7fd8ff'][i],R(2,4))}
 for(const p of INP){g.globalAlpha=Math.max(0,p.l/p.m);C(p.x,p.y,p.s||3,p.col)}g.globalAlpha=1;
 const bh=H*.06;g.fillStyle='#000';g.fillRect(0,0,W,bh);g.fillRect(0,H-bh,W,bh);
 for(let i=1;i<=6;i++)C(cx-49+i*14,H-bh/2,sc===i?5:3,sc===i?'#f2c14e':'rgba(246,234,208,.4)')};

/* v148: pick the language right before the opening, so it plays in the language you chose */
let OPLANG=0;
{const _si2=startIntro;startIntro=function(){const args=arguments,self=this;try{if(sessionStorage.getItem('ds.opLang')){sessionStorage.removeItem('ds.opLang');OPLANG=1}}catch(e){}
 if(OPLANG)return _si2.apply(self,args);OPLANG=1;
 const d=document.createElement('div');d.id='langPick';d.innerHTML=`<div class="lpBox"><h2>🌊 Dragon Sea</h2><p>Choose your language<br>請選擇語言</p><div class="lpBtns"><button class="btn" data-lang="en">English</button><button class="btn" data-lang="zh">繁體中文</button></div><p class="mut" style="font-size:12px">The story will play in this language · 故事會用這個語言播放</p></div>`;
 d.addEventListener('click',e=>{const b=e.target.closest('[data-lang]');if(!b)return;const nl=b.dataset.lang,was=LANG;d.remove();try{localStorage.setItem('dragonSea.lang',nl)}catch(er){}
  if(was!==nl&&was){try{sessionStorage.setItem('ds.opLang','1');sessionStorage.setItem('ds.opAuto','1')}catch(er){}location.reload();return}
  LANG=nl;if(nl==='zh')try{trStart()}catch(er){}try{hdrText()}catch(er){}_si2.apply(self,args)});
 for(const ev of['keydown','pointerdown','mousedown','touchstart'])d.addEventListener(ev,e=>e.stopPropagation());document.body.appendChild(d)}}
/* after switching language the page reloads — carry on into the opening */
setTimeout(()=>{try{if(sessionStorage.getItem('ds.opAuto')){sessionStorage.removeItem('ds.opAuto');if(!gameOn&&typeof CMD.play==='function')CMD.play()}}catch(e){}},1600);
