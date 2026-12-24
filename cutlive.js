/* Dragon Sea — v103: no more cutscenes for moves, islands, the sea, boss intros and the Kitsune story.
   Moves that used to stop the game now play live in the fight with their own effects. */
const LIVE_KIT={judg:1,lvio:1,lfus:1,lwrap:1,lnova:1,ldom:1,iclock:1,iult:1,sbult:1,phxult:1,phxawk:1,awk:1};
const LIVE_ULT={supernova:1,leviathan:1,dult:1,dform:1,dawk:1,ascu:1,astrike:1};
const LIVE_DOM={ldom:1,iclock:1};
const LCS=[];
function lcLook(c){const k=c.kind,sb=typeof SB_EL!=='undefined'&&typeof sbEl==='function'?SB_EL[sbEl()]:null;
 const T2={lvio:['VIOLET COLLAPSE','紫之崩塌','#b46bff'],lfus:['VIOLET FUSION','紫之融合','#b46bff'],lnova:['VIOLET NOVA','紫之新星','#c77dff'],lwrap:['RED WRAP','赫之迴環','#ff3a4a'],
  ldom:['ENDLESS DOMAIN','無盡領域','#7a4dff'],iclock:['TIME STOPS','時間停止','#7fd8ff'],iult:['MIRROR INFINITY','無限之鏡','#9fe8ff'],phxult:['ETERNAL PHOENIX','永恆鳳凰','#ff9a2a'],phxawk:['THE PHOENIX AWAKENS','鳳凰覺醒','#ffb347'],
  awk:['KITSUNE FRUIT AWAKENED','九尾狐果實覺醒','#ff7ad8'],supernova:['SUPERNOVA','超新星','#ffe27a'],leviathan:['LEVIATHAN','利維坦','#4fa8ff'],dult:["DRAGON'S WRATH",'巨龍之怒','#3ad6a0'],dform:['DRAGON FORM','巨龍形態','#3ad6a0'],
  dawk:['THE AWAKENED DRAGON','覺醒之龍','#ffd23a'],ascu:['ASCENDED FIST','昇華之拳','#ffd23a'],astrike:['ASCENDED STRIKE','昇華一擊','#ffd23a']};
 if(k==='judg'){const bang=c.title==='BIG BANG'||(c.cos&&c.title!=='HEAVENLY FOXFIRE');return bang?['BIG BANG','大霹靂','#ff7ad8',1]:['HEAVENLY FOXFIRE','天狐之火','#9a8aff']}
 if(k==='sbult'&&sb){const n=(sb.sk&&sb.sk[3]&&sb.sk[3][0])||'SPIRIT BLADE';return[n.toUpperCase(),'',sb.col||'#9fe0ff']}
 if(T2[k])return T2[k];
 const it=c.id&&ITEMS[c.id];return[((c.s&&c.s.n)||(it&&it.name)||'ULTIMATE').toUpperCase(),'',(it&&typeof colEl==='function'&&it.el&&colEl(it.el))||'#ff7a2a']}
function lcStart(c){const look=lcLook(c),dom=LIVE_DOM[c.kind],goal=dom?5:3.2;c.live=1;c.spd=Math.max(1,(c.dur||2.4)/goal);c.look=look;c.rt=0;c.x0=P.x;c.y0=P.y;LCS.push(c);
 doCallout(typeof ZH==='function'&&ZH()&&look[1]?look[1]:look[0],look[2]);try{SFX.skill()}catch(e){}
 if(look[3]){/* big bang: star gathers above you */}
 document.body.classList.remove('cin');if(P.di>.6)P.di=0}
function lcEnd(c){const look=c.look;flash=Math.max(flash,.25);shake=Math.max(shake,14);ring(P.x,P.y,320,look[2],.5);ring(P.x,P.y,180,'#ffffff',.3);burst(P.x,P.y,look[2],30,1.6)}
function lcStep(c,dt){const keep=cine,zk=cam.zk,sl=slowT,pz=P.z,fd=fade;cine=c;const d=dt*c.spd;c.t+=d;c.rt+=dt;
 try{if(c.k==='kit')upKitCine(d);else if(c.kind==='supernova')upSupernova(d);else if(c.kind==='leviathan')upLevUlt(d);else upUlt(d)}catch(e){console.warn(e);c.t=c.dur+1}
 const done=cine!==c||c.t>=c.dur+.05;cine=keep;if(!keep)document.body.classList.remove('cin');if(P.di>.6)P.di=0;
 cam.zk=Math.max(.9,Math.min(1.12,cam.zk));if(fade>fd)fade=fd;if(flash>.4)flash=.4;if(slowT>.25&&slowT>sl)slowT=.25;if(done){c.dead=1;lcEnd(c);P.z=0}}
/* catch cutscenes as they start and run them live instead */
{const _up=update;update=function(dt){
  if(cine&&!cine.live){const c=cine;
   if((c.k==='kit'&&LIVE_KIT[c.kind])||(c.k==='ult'&&(LIVE_ULT[c.kind]||(c.kind!=='opening'&&c.s&&c.id&&ITEMS[c.id]&&ITEMS[c.id].type==='fruit')))){cine=null;lcStart(c)}
   else if(c.k==='intro'){cine=null;fade=0;banner(c.title||c.m.n,c.sub||'');try{SFX.roar()}catch(e){}shake=12;ring(c.m.x,c.m.y,260,'#ff4b3a',.7)}}
  _up(dt);
  for(const c of LCS)if(!c.dead)lcStep(c,dt);for(let i=LCS.length-1;i>=0;i--)if(LCS[i].dead)LCS.splice(i,1)}}
/* island and sea arrivals: just a banner */
{const _sv=startVx;startVx=function(kind,o){if(kind==='sea'){banner(L('🌊 The open sea','🌊 大海'),L('Watch out for sea monsters and storms','小心海怪和暴風雨'));try{SFX.quest()}catch(e){}return 1}
  if(kind==='isl'&&o&&o.I){banner('🏝️ '+o.I.name,L('New island discovered!','發現新島嶼！'));try{SFX.quest()}catch(e){}ring(P.x,P.y,200,'#ffd23a',.5);return 1}return _sv.apply(this,arguments)}}
/* Kitsune story scenes: skip, keep what they unlock */
{const _sk=startKitCine;startKitCine=function(kind,dur,o){
  if(kind==='legend'||kind==='intro'){if(!save.kcut){save.kcut=1;save.disc[KSH.id]=1;save.cmp=KSH.id;store();banner(L('Kitsune Shrine marked on your map','九尾狐神社已標記在地圖上'),L('Your compass now points to it','指南針現在指向那裡'))}return 1}
  if(kind==='whisper'){save.kwh=1;delete save.kwhP;store();banner(L('"Find my shrine… my power still waits there."','「找到我的神社……我的力量還在那裡等著。」'),L('The Kitsune Shrine · far to the southwest','九尾狐神社 · 遙遠的西南方'));try{SND4.howl()}catch(e){}return 1}
  if(LIVE_KIT[kind]){const k0=Object.assign({},K),j0={on:joy.on,dx:joy.dx,dy:joy.dy},ml=mouse.l,ta=tb.atk;const r=_sk.apply(this,arguments);Object.assign(K,k0);Object.assign(joy,j0);mouse.l=ml;tb.atk=ta;return r}
  return _sk.apply(this,arguments)}}
/* live effects drawn in the world */
function drawLive(){for(const c of LCS){if(c.dead)continue;const col=c.look[2],dom=LIVE_DOM[c.kind],f=Math.min(1,c.t/Math.max(.1,c.dur)),x=c.gc?c.gx:P.x,y=(c.gc?c.gy:P.y)-20;if(c.gc&&!isFinite(x+y))continue;g.save();g.globalCompositeOperation='lighter';
  if(dom){const r=80+Math.min(1,f*2.5)*460,a=.22*Math.min(1,(1-f)*4);const gr=g.createRadialGradient(x,y,r*.2,x,y,r);gr.addColorStop(0,`rgba(40,10,80,${a*.6})`);gr.addColorStop(.85,hexA(col,a));gr.addColorStop(1,hexA(col,0));g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,6.283);g.fill();
   g.strokeStyle=hexA('#ffffff',.5*a/.22);g.lineWidth=3;g.beginPath();g.arc(x,y,r,0,6.283);g.stroke();for(let i=0;i<26;i++){const aa=i/26*6.283+T*.6,rr=r*(.92+.06*Math.sin(T*3+i));lcC(x+Math.cos(aa)*rr,y+Math.sin(aa)*rr,2.5+1.5*Math.sin(T*5+i),hexA(i%3?'#ffffff':col,.8))}}
  else{const big=c.look[3],gp=.45;
   if(f<gp){const k=f/gp,oy=big?-170:-70,r=(big?60:26)*k+8;const gr=g.createRadialGradient(x,y+oy,1,x,y+oy,r*2.4);gr.addColorStop(0,hexA('#ffffff',.9));gr.addColorStop(.35,hexA(col,.7));gr.addColorStop(1,hexA(col,0));g.fillStyle=gr;g.beginPath();g.arc(x,y+oy,r*2.4,0,6.283);g.fill();
    if(Math.random()<.8){const aa=R(0,6.283),rr=R(90,220);part(x+Math.cos(aa)*rr,y+oy+Math.sin(aa)*rr,-Math.cos(aa)*rr*2.2,-Math.sin(aa)*rr*2.2,.4,col,R(4,8))}}
   else{const k=(f-gp)/(1-gp),r=60+k*(big?620:420),a=.5*(1-k);g.strokeStyle=hexA(col,a);g.lineWidth=18*(1-k)+3;g.beginPath();g.arc(x,y,r,0,6.283);g.stroke();g.strokeStyle=hexA('#ffffff',a*.8);g.lineWidth=4;g.beginPath();g.arc(x,y,r*.82,0,6.283);g.stroke();
    const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,hexA(col,a*.5));gr.addColorStop(1,hexA(col,0));g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,6.283);g.fill();
    if(c.kind==='lwrap'||c.kind==='iult'||c.kind==='sbult'){for(let i=0;i<6;i++){const aa=T*9+i*1.047,rr=90+40*Math.sin(T*4+i);g.strokeStyle=hexA(i%2?'#ffffff':col,.7);g.lineWidth=5;g.beginPath();g.arc(x,y,rr,aa,aa+.8);g.stroke()}}}}
  g.restore()}}
function lcC(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,Math.max(.5,r),0,6.283);g.fill()}
function hexA(h,a){const n=parseInt(h.slice(1),16);return`rgba(${n>>16&255},${n>>8&255},${n&255},${Math.max(0,Math.min(1,a)).toFixed(3)})`}
{const _dw=drawWorld;drawWorld=function(){_dw.apply(this,arguments);if(LCS.length)drawLive()}}
/* better dash: afterimages, speed lines, dust puff and a whoosh ring */
const DGH=[];let dgT=0,dgWas=0;
function dashCol(){const s=save.eq.style;return s==='limitless'?'#7fd8ff':s==='ascended'?'#ffd23a':(P.dash&&P.dash.col)||'#e8f4ff'}
{const _ud=upFx;upFx=function(dt){_ud.apply(this,arguments);const on=!!(P.dash&&!P.sail);
  if(on&&!dgWas){const a=P.dash.a+Math.PI;for(let i=0;i<10;i++){const aa=a+R(-.7,.7);part(P.x+R(-8,8),P.y+12,Math.cos(aa)*R(60,160),Math.sin(aa)*R(30,80)-20,.45,'#d8c8a8',R(5,10))}ring(P.x,P.y+8,40,'#ffffff',.25)}
  if(!on&&dgWas&&!P.sail){ring(P.x,P.y,70,dashCol(),.3);for(let i=0;i<8;i++){const aa=R(0,6.283);part(P.x,P.y,Math.cos(aa)*140,Math.sin(aa)*90,.3,dashCol(),R(3,6))}}
  if(on){dgT-=dt;if(dgT<=0){dgT=.025;DGH.push({x:P.x,y:P.y,z:P.z||0,t:0,a:P.dash.a})}}
  for(const d of DGH)d.t+=dt;while(DGH.length&&DGH[0].t>.28)DGH.shift();dgWas=on}}
{const _dp=drawP;drawP=function(){if(DGH.length&&!P.dead&&!P.sail){const col=dashCol();g.save();
   for(let i=0;i<DGH.length;i++){const d=DGH[i],a=(1-d.t/.28)*.32;if(a<=0)continue;g.globalAlpha=a;try{drawPBody(d.x,d.y,d.z)}catch(e){}g.globalAlpha=a*.9;g.globalCompositeOperation='lighter';lcC(d.x,d.y-14,16,hexA(col,.35));g.globalCompositeOperation='source-over'}
   const h=DGH[0],l=DGH[DGH.length-1];if(h&&l&&D(h.x,h.y,l.x,l.y)>10){g.globalAlpha=1;for(let k=-1;k<=1;k++){const o=k*10,nx=-Math.sin(l.a)*o,ny=Math.cos(l.a)*o;const gr=g.createLinearGradient(h.x,h.y,l.x,l.y);gr.addColorStop(0,hexA(col,0));gr.addColorStop(1,hexA(col,.55-.2*Math.abs(k)));g.strokeStyle=gr;g.lineWidth=k?2:4;g.beginPath();g.moveTo(h.x+nx,h.y-14+ny);g.lineTo(l.x+nx,l.y-14+ny);g.stroke()}}
   g.restore()}return _dp.apply(this,arguments)}}
/* Violet Nova still works: C,C while Violet Collapse is live */
{const _nt=novaTry;novaTry=function(){const lc=LCS.find(c=>c.kind==='lvio'&&!c.dead);if(!lc||cine)return _nt.apply(this,arguments);cine=lc;let r=false;try{r=_nt.apply(this,arguments)}finally{if(cine===lc)cine=null}if(r)lc.dead=1;return r}}
/* duel spectators: no cutscene either */
{const _up2=update;update=function(dt){if(cine&&cine.spect&&!cine.live){cine=null;document.body.classList.remove('cin');if(P.di>.6)P.di=0}return _up2.apply(this,arguments)}}
