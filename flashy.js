/* Dragon Sea — v63: flashier moves for every fruit, and clearer duel results */
/* ---------- flashy layer for every (non-Phoenix) fruit move ---------- */
FX2.erays=(o,p,a)=>{const n=o.n||12;for(let k=0;k<n;k++){const b=k/n*6.283+o.rot,r0=o.r*.15,r1=o.r*(.35+p*.9);g.strokeStyle=k%2?`rgba(255,255,255,${a*.7})`:o.c;g.globalAlpha=k%2?1:a*.8;g.lineWidth=(k%2?2.5:5)*a+1;g.beginPath();g.moveTo(o.x+Math.cos(b)*r0,o.y+Math.sin(b)*r0*.7);g.lineTo(o.x+Math.cos(b)*r1,o.y+Math.sin(b)*r1*.7);g.stroke()}g.globalAlpha=1};
FX2.ering=(o,p,a)=>{for(let k=0;k<2;k++){const r=o.r*(.3+p)*(1-k*.2);g.strokeStyle=o.c;g.globalAlpha=a*(1-k*.4);g.lineWidth=(9-k*4)*a+1;g.beginPath();g.ellipse(o.x,o.y,r,r*.7,0,0,6.28);g.stroke()}g.globalAlpha=1};
FX2.eaura=(o,p,a)=>{const gr=g.createRadialGradient(o.x,o.y,2,o.x,o.y,o.r);gr.addColorStop(0,'rgba(255,255,255,'+(a*.55)+')');gr.addColorStop(.35,o.c);gr.addColorStop(1,'rgba(0,0,0,0)');g.globalAlpha=a*.6;g.fillStyle=gr;g.fillRect(o.x-o.r,o.y-o.r,o.r*2,o.r*2);g.globalAlpha=1};
let EGLOW=0,EGC='255,200,120';
const hexRgb=h=>{h=String(h||'#ffffff').replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');const n=parseInt(h.slice(0,6),16)||0xffffff;return((n>>16)&255)+','+((n>>8)&255)+','+(n&255)};
function eSpark(x,y,c,n,sp,up){for(let i=0;i<n;i++){const b=R(0,6.28),s=R(sp*.3,sp);part(x,y,Math.cos(b)*s,Math.sin(b)*s*.7-(up||0),R(.4,.9),Math.random()<.35?'#ffffff':c,R(3,7))}}
function eFlash(id,s,big){const it=ITEMS[id];if(!it||id==='phoenix')return;const el=it.el||ELMAP[id]||'fist',c=(ELC&&ELC[el])||it.col||'#fff',c2=it.col||c;const t=aimPt(380),px=P.x,py=P.y,k=big?1.5:1;
 addFx({k:'eaura',x:px,y:py-6,r:90*k,c:c2,dur:.4});addFx({k:'erays',x:px,y:py,r:130*k,n:12,rot:R(0,6),c:c2,dur:.35});eSpark(px,py,c,14*k|0,220*k,40);
 const kinds=(s&&s.a||[]).map(a=>a.k);const far=kinds.some(k=>/aoe|circle|pillar|meteor|dive|leap|nova|quake|strike|rain|bomb|zone|field|pound|slam/.test(k));
 if(far)after(.18,()=>{addFx({k:'ering',x:t.x,y:t.y,r:200*k,c:c2,dur:.55});addFx({k:'erays',x:t.x,y:t.y,r:220*k,n:16,rot:R(0,6),c,dur:.5});eSpark(t.x,t.y,c,24*k|0,360*k,90)});
 EGLOW=Math.max(EGLOW,big?.45:.25);EGC=hexRgb(c2)}
{const _us=useSkill;useSkill=function(i){const id=curItem(),it=id&&ITEMS[id],s=it&&it.sk[i],cd0=JSON.stringify(P.cd);_us.apply(this,arguments);if(s&&it.type==='fruit'&&JSON.stringify(P.cd)!==cd0)try{eFlash(id,s,!!s.cine||i===3)}catch(e){}}}
{const _m1=useM1;useM1=function(){const t0=P.atkT;_m1.apply(this,arguments);const id=curItem(),it=id&&ITEMS[id];if(P.atkT>t0&&it&&it.type==='fruit'&&id!=='phoenix'){const el=it.el||ELMAP[id],c=(ELC&&ELC[el])||it.col||'#fff',f=P.face,x=P.x+Math.cos(f)*46,y=P.y+Math.sin(f)*46;addFx({k:'impact',x,y,s:18,col:c,dur:.2});eSpark(x,y,c,6,180,30)}}}
{const _dw=drawWeather;drawWeather=function(dt){_dw.apply(this,arguments);try{if(EGLOW>0){const gr=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.28,W/2,H/2,Math.max(W,H)*.72);gr.addColorStop(0,`rgba(${EGC},0)`);gr.addColorStop(1,`rgba(${EGC},${Math.min(.45,EGLOW)})`);g.fillStyle=gr;g.fillRect(0,0,W,H);EGLOW=Math.max(0,EGLOW-dt*1.5)}}catch(e){}}}

/* ---------- duels: loser vanishes, winner is obvious ---------- */
let DOUT=0,DCROWN=0;
function duelWinFx(x,y){for(let i=0;i<60;i++){const b=R(0,6.28),s=R(120,420);part(x,y-20,Math.cos(b)*s,Math.sin(b)*s*.7-120,1.1,pick(['#ffd23a','#fff6c8','#ff4a6a','#5ab0ff','#7dff8a']),R(4,8))}addFx({k:'ering',x,y,r:260,c:'#ffd23a',dur:.8});addFx({k:'erays',x,y,r:300,n:20,rot:0,c:'#ffd23a',dur:.8});
 if(typeof CONF!=='undefined')for(let i=0;i<70;i++)CONF.push({x:x+R(-300,300),y:y-R(150,320),vx:R(-40,40),vy:R(40,120),t:0,c:pick(['#ff4a6a','#ffd23a','#5ab0ff','#7dff8a','#c86bff','#fff']),r:R(0,6.28),s:R(3,6)})}
function duelLoseFx(x,y){for(let i=0;i<40;i++){const b=R(0,6.28),s=R(80,260);part(x,y-10,Math.cos(b)*s,Math.sin(b)*s*.7-40,.9,pick(['#cccccc','#888888','#ffffff']),R(4,9))}addFx({k:'ering',x,y,r:140,c:'#bbbbbb',dur:.6})}
{const _dl=mpDuelLose;mpDuelLose=function(){const d=MP.duel,opp=d&&d.opp;_dl.apply(this,arguments);if(!d)return;
 duelLoseFx(P.x,P.y);DOUT=performance.now()+2600;tone(220,.6,'sawtooth',.05,-120);
 setTimeout(()=>{banner('💀 DEFEATED','🏆 '+fName(opp)+' WINS THE DUEL!');flash=Math.max(flash,.3)},300);
 mpParty({t:'dres',w:opp,l:MPS.code})}}
{const _de=mpDuelEnd;mpDuelEnd=function(won){const d=MP.duel,opp=d&&d.opp;_de.apply(this,arguments);if(!d||!won)return;
 DCROWN=performance.now()+12000;duelWinFx(P.x,P.y);flash=Math.max(flash,.35);shake=Math.max(shake,8);[523,659,784,1047].forEach((f,i)=>tone(f,.35,'triangle',.05,0,i*.12));
 setTimeout(()=>{banner('🏆 YOU WIN!','You defeated '+fName(opp)+' in the duel')},300)}}
/* others in the world see the result too */
{const _rv=mpRecv;mpRecv=function(code,d){if(d&&d.t==='pb'&&d.m&&d.m.t==='dres'){if(isHost()&&MP.members[code])mpBroadcast({t:'pb',fr:code,m:d.m},code);else if(MP.host!==code)return;const w=String(d.m.w||''),l=String(d.m.l||'');
  if(w!==MPS.code&&l!==MPS.code){banner('🏆 '+fName(w)+' WON THE DUEL','against '+fName(l));const r=MP.remote[w];if(r)duelWinFx(r.rx,r.ry)}return}return _rv.apply(this,arguments)}}
/* send state: loser is hidden, winner wears a crown */
{const _mm=mpMine;mpMine=function(){const s=_mm.apply(this,arguments);const now=performance.now();if(now<DOUT)s.d=1;if(now<DCROWN)s.cw=1;return s}}
{const _ms=mpState;mpState=function(s){const r=_ms.apply(this,arguments);if(r&&s)r.cw=s.cw?1:0;return r}}
function drawCrown(x,y){const b=Math.sin(T*4)*3;const gr=g.createRadialGradient(x,y+b,2,x,y+b,34);gr.addColorStop(0,'rgba(255,215,80,.6)');gr.addColorStop(1,'rgba(255,215,80,0)');g.fillStyle=gr;g.fillRect(x-36,y+b-36,72,72);g.font='26px sans-serif';g.textAlign='center';g.fillText('👑',x,y+b+9);g.textAlign='left'}
{const _d1=mpDrawOne;mpDrawOne=function(r){if(r&&r.d)return;_d1.apply(this,arguments);try{if(r.cw&&!r.d&&vis(r.rx,r.ry,80)){const big=r.fm==='dragon'||r.fm==='phoenix';drawCrown(r.rx,r.ry-(big?130:82)-(r.z||0))}}catch(e){}}}
{const _dP=drawP;drawP=function(){_dP.apply(this,arguments);try{if(performance.now()<DCROWN&&!P.dead&&!(P.hide>0)){const big=P.form&&(P.form.id==='dragon'||P.form.id==='phoenix');drawCrown(P.x,P.y-(big?130:70)-(P.z||0))}}catch(e){}}}
{const _u=update;update=function(dt){_u(dt);if(performance.now()<DOUT)P.hide=Math.max(P.hide||0,.05)}}
