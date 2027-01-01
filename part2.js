/* Dragon Sea — v104: better maps, hit feel, living world, rewards and fun extras */
const P2={};
function p2rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function p2shade(hex,f){const n=parseInt(String(hex).replace('#','').slice(0,6),16);if(isNaN(n))return hex;let r=n>>16&255,gg=n>>8&255,b=n&255;r=Math.max(0,Math.min(255,r*f|0));gg=Math.max(0,Math.min(255,gg*f|0));b=Math.max(0,Math.min(255,b*f|0));return`rgb(${r},${gg},${b})`}
function p2sa(hex,f,a){return p2shade(hex,f).replace('rgb(','rgba(').replace(')',','+a+')')}
function p2lum(hex){const n=parseInt(String(hex).replace('#','').slice(0,6),16);return isNaN(n)?100:((n>>16&255)*.3+(n>>8&255)*.59+(n&255)*.11)}
function p2a(hex,a){const n=parseInt(String(hex).replace('#','').slice(0,6),16);return`rgba(${n>>16&255},${n>>8&255},${n&255},${a})`}
const p2normal=I=>!I.raid&&!I.castle&&I.S&&I.S.length;
/* ================= MAPS ================= */
function p2inG(I,x,y,k){for(const s of I.S)if(inEll(x,y,s,k))return true;return false}
function p2bake(I){if(I.p2)return I.p2;const r=p2rng(I.id*7919+13),G=[],S=[],snow=p2lum(I.grass)>190,dry=p2lum(I.grass)>150&&!snow;
 for(const s of I.S){const area=Math.PI*s[2]*s[3],nG=Math.min(900,area/2600|0),nS=Math.min(500,(s[2]+s[3])*1.1|0);
  for(let i=0;i<nG;i++){const a=r()*6.283,d=Math.sqrt(r())*.84,x=s[0]+Math.cos(a)*s[2]*d,y=s[1]+Math.sin(a)*s[3]*d;if(!p2inG(I,x,y,.83))continue;const q=r();
   G.push(q<.1?{k:'patch',x,y,r:30+r()*50,l:r()<.5}:q<.22&&!snow&&!dry?{k:'flower',x,y,c:['#ffffff','#ffd23a','#ff7ad8','#9a8aff','#ff6a5a'][r()*5|0]}:q<.3&&snow?{k:'spark',x,y}:{k:'tuft',x,y,s:.7+r()*.6,f:r()})}
  for(let i=0;i<nS;i++){const a=r()*6.283,d=.885+r()*.11,x=s[0]+Math.cos(a)*s[2]*d,y=s[1]+Math.sin(a)*s[3]*d;if(p2inG(I,x,y,.86)||!p2inG(I,x,y,.99))continue;const q=r();
   S.push(q<.07?{k:'shell',x,y,a:r()*6.283,c:r()<.5?'#ffe0d0':'#ffd0e8'}:q<.15?{k:'pebble',x,y,s:3+r()*4}:q<.18?{k:'star',x,y,a:r()*6.283}:{k:'dot',x,y,l:r()<.5})}}
 I.p2={G,S,snow,dry,wet:p2shade(I.sand,.82),sandD:p2shade(I.sand,.93),gEdge:p2shade(I.grass,.78),gL:p2sa(I.grass,1.12,.35),gD:p2sa(I.grass,.85,.3),tuft:p2shade(I.grass,.7),tuft2:p2shade(I.grass,1.18)};return I.p2}
function p2drawGround(I){const B=p2bake(I);
 // shallow water and a soft drop shadow
 g.fillStyle='rgba(10,40,70,.18)';for(const s of I.S){g.beginPath();g.ellipse(s[0]+6,s[1]+14,s[2]+10,s[3]+10,0,0,6.283);g.fill()}
 g.fillStyle='rgba(110,225,225,.13)';for(const s of I.S){ellS(s,1,110);g.fill()}
 g.fillStyle='rgba(120,235,230,.2)';for(const s of I.S){ellS(s,1,55);g.fill()}
 g.fillStyle='rgba(150,245,235,.28)';for(const s of I.S){ellS(s,1,22);g.fill()}
 // moving foam
 g.lineCap='round';for(let j=0;j<2;j++){const ph=T*(1.6+j*.5)+j*2;g.strokeStyle=`rgba(255,255,255,${j?.28:.6})`;g.lineWidth=j?2:3.2;g.setLineDash(j?[10,22]:[28,14]);g.lineDashOffset=-T*(j?14:8);for(const s of I.S){ellS(s,1,(j?24:9)+Math.sin(ph)*4);g.stroke()}}g.setLineDash([]);
 // wet sand, sand, sand shading
 g.fillStyle=B.wet;for(const s of I.S){ellS(s,1,3);g.fill()}
 g.fillStyle=I.sand;for(const s of I.S){ellS(s,.975);g.fill()}
 g.fillStyle=B.sandD;for(const s of I.S){ellS(s,.9);g.fill()}
 // grass with a darker edge, then the inner grass
 g.fillStyle=B.gEdge;for(const s of I.S){ellS(s,.875);g.fill()}
 g.fillStyle=I.grass;for(const s of I.S){ellS(s,.855);g.fill()}
 g.fillStyle=I.grass2;for(const s of I.S){ellS(s,.55);g.fill()}
 // details (only what is on screen)
 for(const o of B.S){if(o.x<VX0-20||o.x>VX1+20||o.y<VY0-20||o.y>VY1+20)continue;
  if(o.k==='dot'){g.fillStyle=o.l?'rgba(255,255,255,.35)':'rgba(120,90,50,.22)';g.fillRect(o.x,o.y,2.2,2.2)}
  else if(o.k==='pebble'){g.fillStyle='rgba(0,0,0,.15)';g.beginPath();g.ellipse(o.x+1,o.y+2,o.s,o.s*.6,0,0,6.283);g.fill();g.fillStyle='#a8a29a';g.beginPath();g.ellipse(o.x,o.y,o.s,o.s*.62,0,0,6.283);g.fill();g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.ellipse(o.x-o.s*.3,o.y-o.s*.2,o.s*.35,o.s*.2,0,0,6.283);g.fill()}
  else if(o.k==='shell'){g.save();g.translate(o.x,o.y);g.rotate(o.a);g.fillStyle=o.c;g.beginPath();g.moveTo(0,4);for(let i=0;i<=5;i++){const a=Math.PI+i/5*Math.PI;g.lineTo(Math.cos(a)*6,Math.sin(a)*6+2)}g.closePath();g.fill();g.strokeStyle='rgba(150,90,80,.5)';g.lineWidth=.8;for(let i=1;i<5;i++){const a=Math.PI+i/5*Math.PI;g.beginPath();g.moveTo(0,4);g.lineTo(Math.cos(a)*5.5,Math.sin(a)*5.5+2);g.stroke()}g.restore()}
  else if(o.k==='star'){g.save();g.translate(o.x,o.y);g.rotate(o.a);g.fillStyle='#ff9a6a';g.beginPath();for(let i=0;i<10;i++){const rr=i%2?2.4:6,a=i/10*6.283;g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}g.closePath();g.fill();g.restore()}}
 for(const o of B.G){if(o.x<VX0-60||o.x>VX1+60||o.y<VY0-60||o.y>VY1+60)continue;
  if(o.k==='patch'){g.fillStyle=o.l?B.gL:B.gD;g.beginPath();g.ellipse(o.x,o.y,o.r,o.r*.62,0,0,6.283);g.fill()}}
 const sw=Math.sin(T*1.7);g.lineCap='round';
 for(const o of B.G){if(o.x<VX0-10||o.x>VX1+10||o.y<VY0-10||o.y>VY1+10)continue;
  if(o.k==='tuft'){const s=o.s,w=sw*1.5*s+Math.sin(T*2+o.x*.01)*1.2+(typeof scPush==='function'?scPush(o.x,o.y):0);g.strokeStyle=o.f<.5?B.tuft:B.tuft2;g.lineWidth=1.6;g.beginPath();g.moveTo(o.x-3*s,o.y);g.lineTo(o.x-4*s+w,o.y-7*s);g.moveTo(o.x,o.y);g.lineTo(o.x+w,o.y-9*s);g.moveTo(o.x+3*s,o.y);g.lineTo(o.x+4*s+w,o.y-6*s);g.stroke()}
  else if(o.k==='flower'){g.strokeStyle=B.tuft;g.lineWidth=1.2;g.beginPath();g.moveTo(o.x,o.y);g.lineTo(o.x,o.y-6);g.stroke();g.fillStyle=o.c;for(let i=0;i<5;i++){const a=i/5*6.283;g.beginPath();g.arc(o.x+Math.cos(a)*2.4,o.y-7+Math.sin(a)*2.4,1.7,0,6.283);g.fill()}g.fillStyle='#ffd23a';g.beginPath();g.arc(o.x,o.y-7,1.3,0,6.283);g.fill()}
  else if(o.k==='spark'){const a=.4+.5*Math.sin(T*3+o.x);g.fillStyle=`rgba(255,255,255,${Math.max(0,a)})`;g.fillRect(o.x-1,o.y-1,2,2)}}}
{const _di=drawIsland;drawIsland=function(I){if(!p2normal(I)||!STG2.hq)return _di.apply(this,arguments);const b=I.bb;if(b[2]<VX0-140||b[0]>VX1+140||b[3]<VY0-140||b[1]>VY1+140)return;
  p2drawGround(I);
  if(I.L){const L=I.L,gr=g.createRadialGradient(L[0],L[1],20,L[0],L[1],L[2]);gr.addColorStop(0,'#7a2a18');gr.addColorStop(.6,'#4a2620');gr.addColorStop(1,'rgba(68,55,51,0)');g.fillStyle=gr;g.beginPath();g.ellipse(L[0],L[1],L[2],L[2]*.68,0,0,6.28);g.fill();
   g.strokeStyle=`rgba(255,120,40,${.35+.2*Math.sin(T*3)})`;g.lineWidth=4;for(let i=0;i<7;i++){const a=i/7*6.28+.3;g.beginPath();g.moveTo(L[0]+Math.cos(a)*80,L[1]+Math.sin(a)*55);g.lineTo(L[0]+Math.cos(a+.2)*230,L[1]+Math.sin(a+.2)*150);g.lineTo(L[0]+Math.cos(a)*360,L[1]+Math.sin(a)*230);g.stroke()}
   if(!save.boss.warden){const y=I.G,x0=I.c[0];g.fillStyle=`rgba(255,90,30,${.3+.15*Math.sin(T*4)})`;g.fillRect(x0-520,y-8,1040,16);for(let x=x0-520;x<=x0+520;x+=30){tri(x-18,y+14,x,y-36-((x*7)%13+13)%13,x+18,y+14,'#2a201d');g.fillStyle='#ff7a2a';g.fillRect(x-2,y-6,4,10)}label(x0,y-50,'Sealed by the Magma Warden','#ffb347',13)}}
  if(I.D){const d=I.D;g.fillStyle='rgba(0,0,0,.18)';g.fillRect(d[0]-20,d[1]-30,48,162);for(const sx of[-24,22])for(let y=d[1];y<d[1]+125;y+=40)C(d[0]+sx+1,y+8,5,'#4a2e18');g.fillStyle='#9a6a3c';g.fillRect(d[0]-22,d[1]-40,44,162);g.strokeStyle='#6e4626';g.lineWidth=2;for(let y=d[1]-36;y<d[1]+122;y+=12){g.beginPath();g.moveTo(d[0]-22,y);g.lineTo(d[0]+22,y);g.stroke()}g.fillStyle='rgba(255,255,255,.12)';g.fillRect(d[0]-22,d[1]-40,6,162)}}}
const STG2={hq:true};
{const _ds=drawSea;drawSea=function(){_ds.apply(this,arguments);if(!STG2.hq)return;if(typeof RC!=='undefined'&&D(cam.x,cam.y,RC.x,RC.y)<2600)return;if(typeof VC!=='undefined'&&D(cam.x,cam.y,VC.x,VC.y)<2600)return;
  // second wave layer + light glints
  g.strokeStyle='rgba(255,255,255,.07)';g.lineWidth=3;g.beginPath();for(let x=Math.floor(VX0/210)*210;x<VX1;x+=210)for(let y=Math.floor(VY0/150)*150;y<VY1;y+=150){const o=((x*7+y*13)%210+210)%210,xx=x+o*.5+Math.sin(T*.8+y*.02)*16,yy=y+40+Math.sin(T*.9+x*.02)*6;g.moveTo(xx,yy);g.quadraticCurveTo(xx+20,yy-9,xx+40,yy)}g.stroke();
  for(let x=Math.floor(VX0/90)*90;x<VX1;x+=90)for(let y=Math.floor(VY0/90)*90;y<VY1;y+=90){const h=((x*73856093)^(y*19349663))>>>0,ph=(h%1000)/159;const a=Math.sin(T*2.2+ph);if(a<.86)continue;const xx=x+(h%67),yy=y+((h>>8)%61);g.fillStyle=`rgba(255,255,255,${(a-.86)*5})`;g.beginPath();g.moveTo(xx-6,yy);g.lineTo(xx,yy-1.5);g.lineTo(xx+6,yy);g.lineTo(xx,yy+1.5);g.closePath();g.fill()}}}
/* ================= HIT FEEL ================= */
let HSTOP=0;const COMBO={n:0,t:0,pop:0,best:0};
{const _up=update;update=function(dt){if(HSTOP>0){HSTOP-=dt;dt*=.12}return _up.call(this,dt)}}
{const _dd=dealDmg;dealDmg=function(m,dmg,a,kb,eff,src){const h0=m&&m.hp;const r=_dd.apply(this,arguments);try{if(m&&h0>m.hp&&!(src&&src.remote)){const d=h0-m.hp;COMBO.n++;COMBO.t=2.2;COMBO.pop=1;
   const big=d>=m.max*.06||d>=maxHp()*.5;if(big){HSTOP=Math.max(HSTOP,.05);for(let i=0;i<10;i++){const aa=R(0,6.283);part(m.x,m.y-m.r*.4,Math.cos(aa)*R(160,320),Math.sin(aa)*R(160,320),.32,i%2?'#fff3b0':'#ffffff',R(3,6))}ring(m.x,m.y-m.r*.4,m.r+26,'#fff3b0',.22)}
   if(m.dead&&(m.boss||m.cdem))p2petCheer()}}catch(e){}return r}}
{const _uf=upFx;upFx=function(dt){_uf.apply(this,arguments);if(COMBO.t>0){COMBO.t-=dt;if(COMBO.t<=0){COMBO.best=Math.max(COMBO.best,COMBO.n);COMBO.n=0}}COMBO.pop=Math.max(0,COMBO.pop-dt*5);
  for(const t of texts){if(t.p2===undefined){t.p2=/^[\d,]+!?$/.test(t.s)?1:0;if(t.p2){t.vy=-90;t.vx=R(-18,18);t.sz0=t.sz;t.age=0}}if(t.p2){t.age+=dt;t.vy+=380*dt;t.y+=t.vy*dt;t.x+=t.vx*dt;t.sz=t.sz0*(1+.22*Math.max(0,1-t.age/.14))}}
  p2world(dt);p2reward(dt);p2extras(dt)}}
/* ================= LIVING WORLD ================= */
const BIRDS=[],FISH=[],PRINTS=[],LEAVES=[];let p2bT=6,p2fT=3,p2pT=0,p2pS=0;
function p2onSand(x,y){const I=landAt(x,y);if(!I||!p2normal(I))return false;return!p2inG(I,x,y,.86)}
function p2world(dt){if(!gameOn||cine)return;
 p2bT-=dt;if(p2bT<=0&&BIRDS.length<2){p2bT=R(9,18);const dir=Math.random()<.5?1:-1,n=3+(Math.random()*4|0),y=R(VY0+60,VY1-120),x=dir>0?VX0-120:VX1+120;for(let i=0;i<n;i++)BIRDS.push({x:x-dir*Math.abs(i-n/2)*36,y:y+i*14-n*7,vx:dir*R(150,190),ph:R(0,6),t:0})}
 for(const b of BIRDS){b.t+=dt;b.x+=b.vx*dt;b.y+=Math.sin(b.t*1.3+b.ph)*12*dt}for(let i=BIRDS.length-1;i>=0;i--){const b=BIRDS[i];if(b.t>3&&(b.x<VX0-300||b.x>VX1+300))BIRDS.splice(i,1)}
 p2fT-=dt;if(p2fT<=0){p2fT=R(2.5,6);for(let k=0;k<8;k++){const x=R(VX0+40,VX1-40),y=R(VY0+40,VY1-40);if(!landAt(x,y,1.25)&&landAt(x,y,2.6)){const dir=Math.random()<.5?1:-1;FISH.push({x,y,dir,t:0,dur:.9,c:pick(['#ff9a3a','#7fd8ff','#c8d8e8','#ffd23a'])});ring(x,y,14,'#ffffff',.35);break}}}
 for(const f of FISH){f.t+=dt;if(f.t>=f.dur&&!f.sp){f.sp=1;ring(f.x+f.dir*70,f.y,16,'#ffffff',.4);for(let i=0;i<6;i++)part(f.x+f.dir*70,f.y,R(-60,60),R(-120,-40),.4,'#e8fbff',R(2,4))}}for(let i=FISH.length-1;i>=0;i--)if(FISH[i].t>f2max)FISH.splice(i,1);
 if(!P.sail&&!P.dead&&P.moving&&!P.dash&&!(P.z>0)){p2pT-=dt;if(p2pT<=0){p2pT=.2;if(p2onSand(P.x,P.y)){p2pS^=1;const a=P.mvA||0,o=p2pS?5:-5;PRINTS.push({x:P.x-Math.sin(a)*o,y:P.y+12+Math.cos(a)*o*.5,a,t:0});if(PRINTS.length>90)PRINTS.shift()}}}
 for(const p of PRINTS)p.t+=dt;while(PRINTS.length&&PRINTS[0].t>5)PRINTS.shift();
 const I=landAt(P.x,P.y);if(I&&p2normal(I)&&!p2bake(I).snow&&LEAVES.length<10&&Math.random()<dt*1.6)LEAVES.push({x:R(VX0,VX1),y:VY0-10,vx:R(30,70),vy:R(30,55),r:R(0,6),vr:R(-3,3),t:0,c:pick(['#7cc85a','#a8d860','#e0c048','#5aa848'])});
 if(I&&p2bake(I).snow&&LEAVES.length<26&&Math.random()<dt*6)LEAVES.push({x:R(VX0,VX1),y:VY0-10,vx:R(-15,25),vy:R(40,70),r:0,vr:0,t:0,c:'#ffffff',snow:1});
 for(const l of LEAVES){l.t+=dt;l.x+=(l.vx+Math.sin(l.t*2)*30)*dt;l.y+=l.vy*dt;l.r+=l.vr*dt}for(let i=LEAVES.length-1;i>=0;i--)if(LEAVES[i].y>VY1+20||LEAVES[i].t>14)LEAVES.splice(i,1)}
const f2max=1.4;
function p2drawUnder(){for(const p of PRINTS){if(!vis(p.x,p.y,20))continue;const a=.22*(1-p.t/5);g.fillStyle=`rgba(90,60,30,${a})`;g.save();g.translate(p.x,p.y);g.rotate(p.a+1.5708);g.beginPath();g.ellipse(0,0,2.6,4.4,0,0,6.283);g.fill();g.restore()}
 for(const f of FISH){if(f.t>f.dur)continue;const k=f.t/f.dur,x=f.x+f.dir*70*k,y=f.y-Math.sin(k*Math.PI)*60;g.save();g.translate(x,y);g.rotate(f.dir*(k-.5)*2.4);g.scale(f.dir,1);g.fillStyle=f.c;g.beginPath();g.ellipse(0,0,10,5,0,0,6.283);g.fill();g.beginPath();g.moveTo(-8,0);g.lineTo(-15,-5);g.lineTo(-15,5);g.closePath();g.fill();g.fillStyle='#10202a';g.beginPath();g.arc(5,-1,1.3,0,6.283);g.fill();g.restore()}}
function p2drawOver(){for(const b of BIRDS){if(!vis(b.x,b.y,80))continue;g.fillStyle='rgba(0,0,0,.12)';g.beginPath();g.ellipse(b.x+30,b.y+90,6,2.4,0,0,6.283);g.fill();const w=Math.sin(b.t*10+b.ph)*6,d=Math.sign(b.vx);g.strokeStyle='#2a3440';g.lineWidth=2.2;g.lineCap='round';g.beginPath();g.moveTo(b.x-9,b.y-w);g.quadraticCurveTo(b.x-4,b.y-3-w*.3,b.x,b.y);g.quadraticCurveTo(b.x+4,b.y-3-w*.3,b.x+9,b.y-w);g.stroke()}
 for(const l of LEAVES){if(l.snow){g.fillStyle='rgba(255,255,255,.85)';g.beginPath();g.arc(l.x,l.y,2.2,0,6.283);g.fill();continue}g.save();g.translate(l.x,l.y);g.rotate(l.r);g.fillStyle=l.c;g.beginPath();g.ellipse(0,0,4.5,2.2,0,0,6.283);g.fill();g.restore()}}
/* ================= REWARDS ================= */
let p2coins=null,p2lv=null;const CFLY=[],LVB=[];
function p2reward(dt){if(!gameOn||!save)return;if(p2coins===null)p2coins=save.coins;const dc=save.coins-p2coins;p2coins=save.coins;
 if(dc>0&&dc<5e7&&!cine){const n=Math.min(10,2+Math.floor(Math.log10(dc+1)*1.6));for(let i=0;i<n;i++)CFLY.push({t:-i*.04,dur:.7+R(0,.25),ox:R(-26,26),oy:R(-30,6)})}
 for(const c of CFLY)c.t+=dt;for(let i=CFLY.length-1;i>=0;i--)if(CFLY[i].t>CFLY[i].dur)CFLY.splice(i,1);
 if(p2lv===null)p2lv=save.lv;if(save.lv>p2lv){LVB.push({x:P.x,y:P.y,t:0});ring(P.x,P.y,260,'#ffd23a',.8);ring(P.x,P.y,160,'#ffffff',.5);for(let i=0;i<40;i++){const aa=R(0,6.283),s=R(120,360);part(P.x,P.y-20,Math.cos(aa)*s,Math.sin(aa)*s-80,.9,pick(['#ffd23a','#fff3b0','#ff9a3a','#7fd8ff']),R(4,8))}shake=Math.max(shake,8);p2petCheer()}p2lv=save.lv;
 for(const b of LVB)b.t+=dt;while(LVB.length&&LVB[0].t>1.4)LVB.shift()}
function p2drawBeams(){for(const b of LVB){const k=b.t/1.4,a=(1-k)*.55,w=40+k*30;const gr=g.createLinearGradient(0,P.y-520,0,P.y+10);gr.addColorStop(0,'rgba(255,230,120,0)');gr.addColorStop(.7,`rgba(255,230,120,${a})`);gr.addColorStop(1,`rgba(255,255,255,${a})`);g.fillStyle=gr;g.fillRect(P.x-w/2,P.y-520,w,530)}
 for(const p of pickups){if(p.k!=='fruit'||!ITEMS[p.id]||!vis(p.x,p.y,400))continue;const rr=ITEMS[p.id].rar;if(rr!=='legendary'&&rr!=='mythic')continue;const col=RAR[rr].c||'#ff5a5a',a=.28+.12*Math.sin(T*4),w=26+6*Math.sin(T*3);
  const gr=g.createLinearGradient(0,p.y-460,0,p.y);gr.addColorStop(0,p2a(col.length===7?col:'#ff5a5a',0));gr.addColorStop(1,p2a(col.length===7?col:'#ff5a5a',a));g.save();g.globalCompositeOperation='lighter';g.fillStyle=gr;g.fillRect(p.x-w/2,p.y-460,w,462);g.restore();
  if(Math.random()<.2)part(p.x+R(-10,10),p.y,0,R(-140,-80),.9,col,R(2,4))}}
function p2drawCoinFly(){if(!CFLY.length)return;const zz=Z*cam.z,sx=W/2+(P.x-cam.x)*zz,sy=H/2+(P.y-40-cam.y)*zz,k=typeof HUS!=='undefined'&&HUS||1,tx=82*k,ty=68*k;
 for(const c of CFLY){if(c.t<0)continue;const f=Math.min(1,c.t/c.dur),e=f*f*(3-2*f),x=sx+c.ox+(tx-sx-c.ox)*e,y=sy+c.oy+(ty-sy-c.oy)*e-Math.sin(f*Math.PI)*60;const r=6*(1-.3*f);g.fillStyle='#b8860b';g.beginPath();g.arc(x,y+1,r,0,6.283);g.fill();g.fillStyle='#ffd23a';g.beginPath();g.arc(x,y,r,0,6.283);g.fill();g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.arc(x-r*.3,y-r*.3,r*.35,0,6.283);g.fill()}}
/* ================= FUN EXTRAS ================= */
const EMOS=['😀','😂','😎','👍','❤️','😡','😭','🎉'];const MYEMO={e:null,t:0};const REMO={};
const NPCLN=[['Nice weather for sailing!','航海的好天氣！'],['Have you seen my lost sock?','你有看到我不見的襪子嗎？'],['I fought a crab once. The crab won.','我跟螃蟹打過一次架。螃蟹贏了。'],['Fruits taste weird but they are worth it!','果實很難吃，但很值得！'],['Watch out for the boss, kid!','小心頭目啊，孩子！'],['My boat has a hole. Again.','我的船又破洞了。'],['I heard dragons love gold.','聽說巨龍最愛黃金。'],['Dash! Dash! Then dash again!','衝刺！衝刺！再衝刺！'],['Nap time…','午睡時間……'],['Is that a mythic fruit in your pocket?','你口袋裡是神話果實嗎？']];
let p2nT=5,p2idle=0,p2idleB=null;const PETR={t:0};const NPCB=[];
function p2petCheer(){PETR.t=1.6}
function p2emote(e){MYEMO.e=e;MYEMO.t=2.8;try{if(typeof inParty==='function'&&inParty())mpParty({t:'emo',e})}catch(err){}p2wheel(0)}
function p2extras(dt){if(!gameOn)return;if(MYEMO.t>0)MYEMO.t-=dt;for(const k in REMO){REMO[k].t-=dt;if(REMO[k].t<=0)delete REMO[k]}if(PETR.t>0)PETR.t-=dt;
 const still=!P.moving&&!P.dash&&!P.sail&&!P.dead&&!cine&&!isOpen()&&!(COMBO.t>0);p2idle=still?p2idle+dt:0;
 if(p2idle>6){const ph=Math.floor((p2idle-6)/3)%3;p2idleB=['…','♪','💤'][ph]}else p2idleB=null;
 p2nT-=dt;if(p2nT<=0){p2nT=R(7,13);const near=npcs.filter(n=>D(n.x,n.y,P.x,P.y)<520&&!NPCB.some(b=>b.n===n)&&!/^(gacha|csgate\d*|echo)$/.test(n.id)&&!(NPC[n.id]&&NPC[n.id].mute));if(near.length){const n=pick(near),l=pick(NPCLN);NPCB.push({n,s:L(l[0],l[1]),t:3.6})}}
 for(const b of NPCB)b.t-=dt;for(let i=NPCB.length-1;i>=0;i--)if(NPCB[i].t<=0)NPCB.splice(i,1)}
function p2bubble(x,y,s,big){g.save();g.font=(big?'26px':'bold 12px')+' system-ui,sans-serif';const w=Math.min(260,g.measureText(s).width)+(big?18:16),h=big?38:24;g.fillStyle='rgba(255,255,255,.95)';g.strokeStyle='rgba(20,40,60,.35)';g.lineWidth=1.5;
 const x0=x-w/2,y0=y-h;g.beginPath();g.moveTo(x0+8,y0);g.lineTo(x0+w-8,y0);g.quadraticCurveTo(x0+w,y0,x0+w,y0+8);g.lineTo(x0+w,y0+h-8);g.quadraticCurveTo(x0+w,y0+h,x0+w-8,y0+h);g.lineTo(x+6,y0+h);g.lineTo(x,y0+h+7);g.lineTo(x-6,y0+h);g.lineTo(x0+8,y0+h);g.quadraticCurveTo(x0,y0+h,x0,y0+h-8);g.lineTo(x0,y0+8);g.quadraticCurveTo(x0,y0,x0+8,y0);g.closePath();g.fill();g.stroke();
 g.fillStyle='#1a2a3a';g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y0+h/2+1,250);g.restore()}
function p2drawBubbles(){if(cine)return;
 if(MYEMO.t>0&&!P.dead){const k=Math.min(1,(2.8-MYEMO.t)*6);p2bubble(P.x,P.y-62-(P.z||0)-6*(1-k),MYEMO.e,1)}else if(p2idleB)p2bubble(P.x,P.y-58,p2idleB,0);
 for(const c in REMO){const r=MP.remote&&MP.remote[c];if(r&&vis(r.rx,r.ry,100))p2bubble(r.rx,r.ry-62,REMO[c].e,1)}
 for(const b of NPCB)if(vis(b.n.x,b.n.y,200))p2bubble(b.n.x,b.n.y-58,b.s,0);
 if(PETR.t>0&&typeof PET!=='undefined'&&save.pet){const h=Math.abs(Math.sin(PETR.t*9))*14;p2bubble(PET.x,PET.y-34-h,'❤️',0)}}
function p2drawCombo(){if(COMBO.n<3||cine)return;const k=typeof HUS!=='undefined'&&HUS||1,s=1+COMBO.pop*.35,x=W-270*k,y=H*.34;g.save();g.translate(x,y);g.scale(s*k,s*k);g.textAlign='center';g.font='900 34px system-ui,sans-serif';g.lineWidth=6;g.strokeStyle='rgba(20,10,30,.7)';const col=COMBO.n>=30?'#ff5a8a':COMBO.n>=15?'#ffb347':'#ffd23a';g.strokeText(COMBO.n,0,0);g.fillStyle=col;g.fillText(COMBO.n,0,0);
 g.font='800 13px system-ui,sans-serif';g.lineWidth=4;const lb=L('HIT COMBO','連擊');g.strokeText(lb,0,18);g.fillStyle='#fff';g.fillText(lb,0,18);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(-36,26,72,4);g.fillStyle=col;g.fillRect(-36,26,72*Math.max(0,COMBO.t/2.2),4);g.restore()}
{const _sw=drawSeaWorld;drawSeaWorld=function(){const r=_sw.apply(this,arguments);try{p2drawUnder();p2drawBeams()}catch(e){}return r}}
{const _dw=drawWorld;drawWorld=function(){_dw.apply(this,arguments);try{p2drawOver();p2drawBubbles()}catch(e){}}}
{const _hd=hud;hud=function(){_hd.apply(this,arguments);try{p2drawCombo();p2drawCoinFly()}catch(e){}}}
{const _mr=mpRecv;mpRecv=function(code,d){const r=_mr.apply(this,arguments);try{if(d&&d.t==='pb'&&d.m&&d.m.t==='emo'&&EMOS.includes(d.m.e)){const fr=String(d.fr||code).slice(0,8);if(fr!==MPS.code)REMO[fr]={e:d.m.e,t:2.8}}}catch(e){}return r}}
/* emote wheel: G on PC, 😀 button on phones */
function p2wheel(on){let w=document.getElementById('emoW');if(!w){w=document.createElement('div');w.id='emoW';w.innerHTML=EMOS.map((e,i)=>{const a=i/EMOS.length*6.283-1.5708;return`<button style="left:${50+Math.cos(a)*36}%;top:${50+Math.sin(a)*36}%" data-e="${e}">${e}</button>`}).join('')+`<div class="emoC">${L('Emotes','表情')}<small>G</small></div>`;
  document.body.appendChild(w);w.addEventListener('pointerdown',ev=>{const b=ev.target.closest('button');ev.stopPropagation();ev.preventDefault();if(b)p2emote(b.dataset.e);else p2wheel(0)});
  const st=document.createElement('style');st.textContent=`#emoW{position:fixed;left:50%;top:50%;width:260px;height:260px;margin:-130px 0 0 -130px;border-radius:50%;background:radial-gradient(rgba(10,30,50,.82),rgba(10,30,50,.6));border:2px solid rgba(255,210,58,.6);z-index:60;display:none;touch-action:none}#emoW.on{display:block}#emoW button{position:absolute;width:52px;height:52px;margin:-26px 0 0 -26px;border-radius:50%;border:2px solid rgba(255,255,255,.4);background:rgba(255,255,255,.12);font-size:28px;cursor:pointer;padding:0}#emoW button:hover{background:rgba(255,210,58,.35);transform:scale(1.12)}#emoW .emoC{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);color:#ffd23a;font:700 14px system-ui;text-align:center}#emoW .emoC small{display:block;color:#cfe;opacity:.7}#emoB{position:fixed;z-index:30;top:146px;left:110px;padding:6px 10px;border-radius:14px;border:2px solid #ffd23a;background:rgba(20,40,60,.85);color:#ffd23a;font:700 14px system-ui;display:none}body.touch #emoB,body.istouch #emoB{display:block}body.cin #emoB{display:none}`;document.head.appendChild(st)}
 w.classList.toggle('on',on===undefined?!w.classList.contains('on'):!!on)}
addEventListener('keydown',e=>{if((e.key==='g'||e.key==='G')&&!e.repeat&&gameOn&&!isOpen()&&!cine&&!(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName))){p2wheel();e.preventDefault()}else if(e.key==='Escape')p2wheel(0)});
{const b=document.createElement('button');b.id='emoB';b.textContent='😀';b.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();if(gameOn&&!cine)p2wheel()});document.body.appendChild(b);setInterval(()=>{b.style.display=gameOn&&menu!=='title'&&!cine?'block':'none'},400)}
