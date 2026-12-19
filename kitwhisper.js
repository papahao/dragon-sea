/* Dragon Sea — v44: "Whispers of the Nine Tails" — Lv 10 teaser cutscene for the Kitsune Fruit */
const KWH_LV=10,KWH_DUR=15;
/* mark it as pending the moment the player first reaches Lv 10 (saved, so a reload still shows it) */
{const _gw=gain;gain=function(n){const b=save.lv;_gw(n);if(b<KWH_LV&&save.lv>=KWH_LV&&!save.kwh&&!save.kcut){save.kwhP=1;kwhWait=3;store()}}}
let kwhWait=3;
/* play it once things are calm: not in combat, an arena, a raid, a menu or another cutscene */
{const _kc=kitChecks;kitChecks=function(){_kc();if(cine||!save.kwhP||save.kwh||!gameOn||P.dead||isOpen()||arena||RAID||inCombat())return;
 kwhWait-=1/60;if(kwhWait>0)return;startKitCine('whisper',KWH_DUR,{skip:1})}}
const kwhFox=[[0,-1],[.35,-.75],[.55,-.95],[.6,-.55],[.9,-.3],[.7,0],[.95,.35],[.5,.45],[.1,.4],[-.3,.6],[-.75,.4],[-.95,.05],[-.7,-.35],[-.35,-.5]];
function upWhisper(dt){const c=cine,t=c.t;cam.zk=1;c.m.x=P.x;c.m.y=P.y;
 if(t>.2&&kOnce('w0'))tone(70,5,'sine',.05,20);
 if(t>3&&kOnce('w1'))tone(330,1.2,'triangle',.025,0);
 if(t>5.2&&kOnce('w2'))for(let i=0;i<4;i++)tone(520+i*130,.4,'triangle',.022,0,i*.18);
 if(t>8&&kOnce('w3'))for(let i=0;i<9;i++)tone(880+i*60,.25,'sine',.02,0,i*.22);
 if(t>10.2&&kOnce('w4')){SND4.howl();SFX2.kitsune(2)}
 if(t>11.6&&kOnce('w5')){flash=.6;tone(60,2,'sawtooth',.05,10)}
 if(t>12.3&&kOnce('w6'))for(let i=0;i<5;i++)tone(440+i*110,.5,'triangle',.025,0,i*.15)}
function drawWhisper(){const c=cine,t=c.t,S=Math.min(W,H)/600,k=Math.min(1,t*3,(c.dur-t)*3),bh=H*.11*k,hz=H*.6;
 /* night sky */
 const gr=g.createLinearGradient(0,0,0,hz);gr.addColorStop(0,'#05040f');gr.addColorStop(1,'#1a1838');g.fillStyle=gr;g.fillRect(0,0,W,hz);
 for(let i=0;i<90;i++){const sx=(i*97+13)%W,sy=(i*53+7)%(hz*.95);C(sx,sy,i%11?1:1.8,`rgba(255,255,255,${.25+.35*Math.sin(t*1.6+i)})`)}
 C(W*.16,H*.17,26*S,'rgba(240,236,255,.85)');C(W*.16,H*.17,55*S,'rgba(200,200,255,.08)');
 /* sea */
 const sg=g.createLinearGradient(0,hz,0,H);sg.addColorStop(0,'#0c1530');sg.addColorStop(1,'#03060f');g.fillStyle=sg;g.fillRect(0,hz,W,H-hz);
 g.strokeStyle='rgba(150,170,255,.12)';g.lineWidth=1.5;for(let j=0;j<9;j++){const y=hz+8+j*j*5*S;g.beginPath();for(let x=0;x<=W;x+=20){const yy=y+Math.sin(x*.02+t*1.4+j)*2*(1+j*.3);x?g.lineTo(x,yy):g.moveTo(x,yy)}g.stroke()}
 /* moon path on the water */
 for(let j=0;j<14;j++){const y=hz+6+j*9*S,w=(10+j*5)*S*(.7+.3*Math.sin(t*2+j));g.fillStyle=`rgba(220,220,255,${.12-j*.007})`;g.fillRect(W*.16-w/2,y,w,2)}
 /* distant foxfire on the horizon */
 if(t>2.5){const a=Math.min(1,(t-2.5)/1.5)*(t>11.6?Math.max(0,1-(t-11.6)*2):1),fx=W*.72,fl=.75+.25*Math.sin(t*7)*Math.sin(t*3.3);
  const fg=g.createRadialGradient(fx,hz-6,1,fx,hz-6,60*S*fl);fg.addColorStop(0,`rgba(200,230,255,${.9*a})`);fg.addColorStop(.25,`rgba(110,150,255,${.55*a})`);fg.addColorStop(1,'rgba(110,90,255,0)');g.fillStyle=fg;g.fillRect(fx-80*S,hz-80*S,160*S,120*S);
  g.fillStyle=`rgba(140,170,255,${.35*a})`;g.fillRect(fx-3*S*fl,hz,6*S*fl,40*S);
  for(let i=0;i<4;i++){const p=(t*.5+i*.25)%1;C(fx+Math.sin(t*2+i)*14*S,hz-10*S-p*70*S,(3-p*2)*S,`rgba(170,200,255,${a*(1-p)})`)}}
 /* our little ship in the foreground */
 const bx=W*.3,by=H*.8+Math.sin(t*1.5)*3*S;g.fillStyle='#04050b';g.beginPath();g.moveTo(bx-70*S,by);g.lineTo(bx+70*S,by);g.lineTo(bx+50*S,by+22*S);g.lineTo(bx-52*S,by+22*S);g.fill();
 g.fillRect(bx-2*S,by-90*S,4*S,90*S);g.beginPath();g.moveTo(bx+4*S,by-84*S);g.quadraticCurveTo(bx+50*S,by-50*S,bx+4*S,by-14*S);g.fill();
 C(bx-40*S,by-8*S,4*S,'rgba(255,190,90,.9)');C(bx-40*S,by-8*S,14*S,'rgba(255,190,90,.15)');
 /* the nine-tailed fox, drawn in the stars */
 const cx=W*.62,cy=H*.3,cr=Math.min(W,H)*.2;
 if(t>8&&t<12.2){const n=Math.min(kwhFox.length,Math.floor((t-8)*7)),fade=t>11.6?Math.max(0,1-(t-11.6)*1.8):1;
  g.strokeStyle=`rgba(170,190,255,${.5*fade})`;g.lineWidth=1.5*S;g.beginPath();for(let i=0;i<n;i++){const p=kwhFox[i],x=cx+p[0]*cr,y=cy+p[1]*cr*.8;i?g.lineTo(x,y):g.moveTo(x,y)}if(n>=kwhFox.length)g.closePath();g.stroke();
  for(let i=0;i<n;i++){const p=kwhFox[i],x=cx+p[0]*cr,y=cy+p[1]*cr*.8;C(x,y,3*S,`rgba(255,255,255,${fade})`);C(x,y,9*S,`rgba(160,180,255,${.25*fade})`)}
  if(t>9.6){const a=Math.min(1,(t-9.6)/1.2)*fade;g.globalAlpha=a*.85;drawFox(cx,cy+cr*.05,S*2.2,-Math.PI/2+Math.sin(t*.7)*.05,KP.norm,{n:Math.min(9,Math.floor((t-9.6)*6)+1)});g.globalAlpha=1;
   const hg=g.createRadialGradient(cx,cy,4,cx,cy,cr*1.3);hg.addColorStop(0,`rgba(150,170,255,${.25*a})`);hg.addColorStop(1,'rgba(150,170,255,0)');g.fillStyle=hg;g.fillRect(cx-cr*1.4,cy-cr*1.4,cr*2.8,cr*2.8)}}
 /* fade in from black */
 if(t<1.5){g.fillStyle=`rgba(0,0,0,${1-t/1.5})`;g.fillRect(0,0,W,H)}
 g.fillStyle='#000';g.fillRect(0,0,W,bh);g.fillRect(0,H-bh,W,bh);
 kcap('Old sailors still tell a story…','whispered on quiet nights at sea',1.2,4.9,'#c8c0ff');
 kcap('"A fruit sleeps beyond the edge of the map…"','"…the fruit of the nine-tailed fox."',5.2,8.4,'#a8c8ff');
 kcap('THE KITSUNE','',9.8,11.6,'#ff9ae0');
 kcap('The Kitsune Fruit awaits…','Reach Lv 55 to find it',12.3,14.9,'#ffd23a');
 if(t>1.2&&t<c.dur-.3){const sz=Math.max(11,12*S);g.font=`700 ${sz}px system-ui,sans-serif`;g.textAlign='right';g.fillStyle='rgba(255,255,255,.45)';g.fillText(touch?'Tap to skip':'Click or Space to skip',W-16,H-bh-12);g.textAlign='left'}}
{const _uw=upKitCine;upKitCine=function(dt){if(cine.kind==='whisper'){upWhisper(dt);if(cine.t>=cine.dur){save.kwh=1;delete save.kwhP;store()}}_uw(dt)}}
{const _dw=drawKitCine;drawKitCine=function(){if(cine.kind==='whisper')return drawWhisper();_dw()}}
/* replay from Settings / admin */
Object.assign(CMD,{kWhisper:()=>{if(!gameOn)return;closeOv();startKitCine('whisper',KWH_DUR,{skip:1})}});
{const _sa5=showAdmin;showAdmin=function(){_sa5.apply(this,arguments);const b=document.querySelector('[data-c=aCutLegend]');if(b&&!document.querySelector('[data-c=kWhisper]'))b.insertAdjacentHTML('beforebegin','<button class="btn alt" data-c="kWhisper">Whispers of the Nine Tails (Lv 10)</button>')}}
