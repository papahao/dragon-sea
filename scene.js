/* Dragon Sea — v109: richer maps and more small details */
const SC={};
function scSway(x){return Math.sin(T*1.4+x*.013)*.07+Math.sin(T*2.3+x*.031)*.03}
/* ---------- 1. trees and rocks ---------- */
function scRock(x,y,s,o,moss,snow){shd(x+3*s,y+5*s,18*s,6*s);g.fillStyle='#6f7676';g.beginPath();g.moveTo(x-16*s,y+2*s);g.quadraticCurveTo(x-15*s,y-11*s,x-4*s,y-13*s);g.quadraticCurveTo(x+9*s,y-15*s,x+15*s,y-4*s);g.quadraticCurveTo(x+18*s,y+3*s,x+10*s,y+5*s);g.lineTo(x-10*s,y+5*s);g.closePath();g.fill();
 g.fillStyle='#8f9898';g.beginPath();g.moveTo(x-12*s,y-2*s);g.quadraticCurveTo(x-10*s,y-11*s,x-2*s,y-12*s);g.quadraticCurveTo(x+7*s,y-12*s,x+10*s,y-5*s);g.quadraticCurveTo(x,y-4*s,x-12*s,y-2*s);g.fill();
 g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.ellipse(x-4*s,y-9*s,5*s,2*s,-.3,0,6.283);g.fill();
 if(moss){g.fillStyle='rgba(90,160,70,.85)';g.beginPath();g.ellipse(x-7*s,y-9*s,6*s,3*s,-.4,0,6.283);g.fill();g.fillStyle='rgba(120,190,90,.8)';g.beginPath();g.arc(x-3*s,y-11*s,2.5*s,0,6.283);g.fill()}
 if(snow){g.fillStyle='#f4fbff';g.beginPath();g.moveTo(x-13*s,y-6*s);g.quadraticCurveTo(x-6*s,y-16*s,x+3*s,y-14*s);g.quadraticCurveTo(x+12*s,y-12*s,x+13*s,y-5*s);g.quadraticCurveTo(x,y-8*s,x-13*s,y-6*s);g.fill();
  g.fillStyle='rgba(220,245,255,.9)';for(let i=0;i<4;i++){const ix=x-9*s+i*6*s;g.beginPath();g.moveTo(ix-2*s,y+3*s);g.lineTo(ix,y+(9+(i%2)*4)*s);g.lineTo(ix+2*s,y+3*s);g.fill()}}}
function scPalm(o){const x=o.x,y=o.y,s=o.s,lean=(o.k*7%1-.5)*20*s,sw=scSway(x),tx=x+lean+sw*40*s,ty=y-52*s;
 g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.ellipse(x+18*s+lean*.6,y+5*s,34*s,9*s,0,0,6.283);g.fill();
 g.lineCap='round';g.strokeStyle='#6e4a28';g.lineWidth=8*s;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+lean*.2,y-30*s,tx,ty);g.stroke();
 g.strokeStyle='#9a6c3c';g.lineWidth=5*s;g.beginPath();g.moveTo(x-1*s,y);g.quadraticCurveTo(x+lean*.2-1*s,y-30*s,tx-1*s,ty);g.stroke();
 g.strokeStyle='rgba(60,36,18,.55)';g.lineWidth=1.4*s;for(let i=1;i<7;i++){const k=i/7,px=x+(tx-x)*k+lean*.2*(1-k)*k*2,py=y+(ty-y)*k;g.beginPath();g.moveTo(px-4*s,py+1);g.lineTo(px+4*s,py-1);g.stroke()}
 for(let i=0;i<9;i++){const a=i/9*6.283+o.k*4+sw*1.5,len=(30+(i%3)*6)*s,ex=tx+Math.cos(a)*len,ey=ty+Math.sin(a)*len*.55+12*s,mx=tx+Math.cos(a)*len*.5,my=ty+Math.sin(a)*len*.3-8*s;
  g.fillStyle=i%2?'#3a9a3a':'#4cb44a';g.beginPath();g.moveTo(tx,ty);g.quadraticCurveTo(mx+Math.sin(a)*11*s,my-Math.cos(a)*8*s,ex,ey);g.quadraticCurveTo(mx-Math.sin(a)*11*s,my+Math.cos(a)*8*s,tx,ty);g.fill();
  g.strokeStyle=i%2?'#3a9a3a':'#4cb44a';g.lineWidth=7*s;g.lineCap='round';g.beginPath();g.moveTo(tx,ty);g.quadraticCurveTo(mx,my,(mx+ex)/2+(ex-mx)*.3,(my+ey)/2+(ey-my)*.3);g.stroke();g.strokeStyle='rgba(30,80,30,.6)';g.lineWidth=1.2*s;g.beginPath();g.moveTo(tx,ty);g.quadraticCurveTo(mx,my,ex,ey);g.stroke()}
 for(let i=0;i<3;i++){g.fillStyle=i===1?'#5a3a1a':'#6e4a24';g.beginPath();g.arc(tx-4*s+i*4*s,ty+4*s+(i%2)*2*s,3.4*s,0,6.283);g.fill()}
 g.fillStyle='rgba(255,255,255,.12)';g.beginPath();g.arc(tx-6*s,ty-4*s,9*s,0,6.283);g.fill()}
function scJungle(o){const x=o.x,y=o.y,s=o.s,sw=scSway(x)*20*s;g.fillStyle='rgba(0,0,0,.2)';g.beginPath();g.ellipse(x+8*s,y+8*s,34*s,11*s,0,0,6.283);g.fill();
 g.fillStyle='#4a3220';g.fillRect(x-4*s,y-18*s,8*s,22*s);
 const L=[[-14,-10,18,'#1d5228'],[14,-8,17,'#1f5a2c'],[0,-22,21,'#256a33'],[-8,-28,13,'#2f7a3c'],[9,-26,12,'#348242'],[-2,-34,10,'#3f9049']];for(const[dx,dy,r,c]of L){g.fillStyle=c;g.beginPath();g.arc(x+dx*s+sw*(1+dy/-34),y+dy*s,r*s,0,6.283);g.fill()}
 g.fillStyle='rgba(255,255,255,.1)';g.beginPath();g.arc(x-6*s+sw,y-30*s,8*s,0,6.283);g.fill();
 g.strokeStyle='#2e6a2a';g.lineWidth=1.6*s;for(let i=0;i<3;i++){const vx=x+(-10+i*10)*s+sw*.5;g.beginPath();g.moveTo(vx,y-14*s);g.quadraticCurveTo(vx+3*s,y-4*s,vx-1*s,y+2*s+i*2*s);g.stroke();g.fillStyle='#4caf50';g.beginPath();g.ellipse(vx,y+(i*2)*s,2*s,1.2*s,0,0,6.283);g.fill()}
 if(o.k>.5){g.fillStyle='#ff7ab6';g.beginPath();g.arc(x+12*s+sw,y-14*s,2.6*s,0,6.283);g.fill()}}
function scPine(o){const x=o.x,y=o.y,s=o.s,sw=scSway(x)*10*s;g.fillStyle='rgba(30,60,90,.2)';g.beginPath();g.ellipse(x+6*s,y+5*s,24*s,7*s,0,0,6.283);g.fill();g.fillStyle='#f0f8ff';g.beginPath();g.ellipse(x,y+3*s,16*s,5*s,0,0,6.283);g.fill();
 g.fillStyle='#5a3a2a';g.fillRect(x-3*s,y-8*s,6*s,11*s);
 for(let i=0;i<3;i++){const w=(22-i*5)*s,by=y-(6+i*13)*s,ty=y-(30+i*13)*s,tx=x+sw*(i+1)*.4;
  g.fillStyle='#2b6248';g.beginPath();g.moveTo(x-w,by);g.lineTo(tx,ty);g.lineTo(x+w,by);g.closePath();g.fill();
  g.fillStyle='#3a7a5a';g.beginPath();g.moveTo(x-w,by);g.lineTo(tx,ty);g.lineTo(x-w*.1,by);g.closePath();g.fill();
  g.fillStyle='#ffffff';g.beginPath();g.moveTo(x-w*.55,by-(by-ty)*.45);g.lineTo(tx,ty);g.lineTo(x+w*.55,by-(by-ty)*.45);g.quadraticCurveTo(x+w*.2,by-(by-ty)*.35,x,by-(by-ty)*.48);g.quadraticCurveTo(x-w*.2,by-(by-ty)*.35,x-w*.55,by-(by-ty)*.45);g.fill();
  g.fillStyle='rgba(255,255,255,.85)';g.fillRect(x-w,by-2*s,w*2,2.5*s)}}
function scCactus(o){const x=o.x,y=o.y,s=o.s;g.fillStyle='rgba(80,50,10,.22)';g.beginPath();g.ellipse(x+8*s,y+4*s,16*s,5*s,0,0,6.283);g.fill();
 const arm=(ax,ay,h,dir)=>{g.fillStyle='#3f7a30';rr(ax,ay,7*s,h,3.5*s);g.fill();g.fillStyle='#3f7a30';rr(dir<0?ax:ax-1*s,ay+h-6*s,8*s*1.2,6*s,3*s);g.fill()};
 g.fillStyle='#4a8a3a';rr(x-6*s,y-38*s,12*s,40*s,6*s);g.fill();g.fillStyle='rgba(255,255,255,.14)';g.fillRect(x-3*s,y-34*s,2.5*s,32*s);
 arm(x-17*s,y-28*s,14*s,-1);arm(x+10*s,y-32*s,12*s,1);
 g.strokeStyle='rgba(30,60,20,.5)';g.lineWidth=1;for(let i=0;i<4;i++){g.beginPath();g.moveTo(x-6*s+i*4*s,y-36*s);g.lineTo(x-6*s+i*4*s,y);g.stroke()}
 g.fillStyle='#fff3c0';for(let i=0;i<6;i++){g.fillRect(x-7*s+(i%2)*13*s,y-32*s+i*5*s,1.5,1.5)}if(o.k<.15){g.fillStyle='#ff7ab6';g.beginPath();g.arc(x,y-39*s,3*s,0,6.283);g.fill()}}
function scLavaRock(o){const x=o.x,y=o.y,s=o.s;shd(x,y+8,22*s,7*s);g.fillStyle='#1e1818';g.beginPath();g.moveTo(x-22*s,y+6);g.lineTo(x-10*s,y-26*s);g.lineTo(x+2*s,y-18*s);g.lineTo(x+10*s,y-30*s);g.lineTo(x+22*s,y+6);g.closePath();g.fill();
 g.fillStyle='#352a28';g.beginPath();g.moveTo(x-10*s,y-26*s);g.lineTo(x+2*s,y-18*s);g.lineTo(x-2*s,y+4);g.lineTo(x-14*s,y+4);g.closePath();g.fill();
 const p=.6+.4*Math.sin(T*2.4+o.k*30);g.strokeStyle=`rgba(255,${110+70*p|0},40,${.7*p+.2})`;g.lineWidth=2*s;g.beginPath();g.moveTo(x-6*s,y-12*s);g.lineTo(x-2*s,y-4*s);g.lineTo(x+4*s,y-10*s);g.lineTo(x+8*s,y);g.stroke();
 if(Math.random()<.02)part(x+R(-8,8)*s,y-28*s,R(-8,8),R(-40,-20),1.6,'rgba(90,80,80,.5)',R(6,10))}
{const _dd=drawDeco;drawDeco=function(o){if(!STG2.hq)return _dd.apply(this,arguments);const t=o.I.deco;if(!vis(o.x,o.y,80))return;
  if(t==='palm'){if(o.k<.6)return scPalm(o);return scRock(o.x,o.y,o.s,o,o.k>.8,0)}
  if(t==='jungle'){if(o.k<.7)return scJungle(o);return _dd.apply(this,arguments)}
  if(t==='snow'){if(o.k<.6)return scPine(o);return scRock(o.x,o.y,o.s,o,0,1)}
  if(t==='desert'){if(o.k<.4)return scCactus(o);return _dd.apply(this,arguments)}
  if(t==='lava'&&o.k<.45)return scLavaRock(o);
  return _dd.apply(this,arguments)}}
/* ---------- 2. ground props, underwater rocks, waves ---------- */
function scBake(I){if(I.p3)return I.p3;const r=p2rng(I.id*104729+7),U=[],G=[],th=I.deco;
 for(const s of I.S){const per=(s[2]+s[3])*2;const nU=Math.min(40,per/160|0);for(let i=0;i<nU;i++){const a=r()*6.283,d=1.02+r()*.08;U.push({x:s[0]+Math.cos(a)*s[2]*d,y:s[1]+Math.sin(a)*s[3]*d,rx:6+r()*14,ry:4+r()*7,a:r()*3})}
  const nS=Math.min(30,per/220|0);for(let i=0;i<nS;i++){const a=r()*6.283,d=.9+r()*.08,x=s[0]+Math.cos(a)*s[2]*d,y=s[1]+Math.sin(a)*s[3]*d;if(p2inG(I,x,y,.86)||!p2inG(I,x,y,.97))continue;const q=r();
   G.push(q<.3?{k:'drift',x,y,a:r()*3,l:16+r()*20}:q<.6||th==='lava'||th==='snow'?{k:'weed',x,y,a:r()*6}:{k:'pool',x,y,r:10+r()*10})}
  const area=Math.PI*s[2]*s[3],nT=Math.min(40,area/40000|0);for(let i=0;i<nT;i++){const a=r()*6.283,d=Math.sqrt(r())*.78,x=s[0]+Math.cos(a)*s[2]*d,y=s[1]+Math.sin(a)*s[3]*d;if(!p2inG(I,x,y,.8))continue;
   if(th==='snow')G.push({k:'ice',x,y,r:14+r()*20});else if(th==='desert')G.push({k:'ripple',x,y,r:30+r()*40});else if(th==='lava')G.push(r()<.6?{k:'crack',x,y,a:r()*6,l:30+r()*40}:{k:'vent',x,y});else if(th==='jungle')G.push(r()<.5?{k:'mush',x,y,c:r()<.5?'#e0413a':'#e8a03a'}:{k:'tall',x,y});else if(th==='palm'&&r()<.3)G.push({k:'mush',x,y,c:'#e0413a'})}}
 if(I.D){const d=I.D;[[-46,-48,'crate'],[-38,-74,'barrel'],[44,-52,'barrel'],[50,-78,'crate'],[-60,-60,'lantern'],[62,-30,'lantern']].forEach(([dx,dy,k])=>{const x=d[0]+dx,y=d[1]+dy;if(p2inG(I,x,y,.97))G.push({k,x,y})})}
 I.p3={U,G};return I.p3}
function scDrawUnder(I){const B=scBake(I);for(const u of B.U){if(!vis(u.x,u.y,30))continue;g.fillStyle='rgba(40,70,80,.45)';g.beginPath();g.ellipse(u.x,u.y,u.rx,u.ry,u.a,0,6.283);g.fill();g.fillStyle='rgba(120,160,150,.35)';g.beginPath();g.ellipse(u.x-u.rx*.2,u.y-u.ry*.3,u.rx*.5,u.ry*.4,u.a,0,6.283);g.fill()}}
function scDrawWash(I){const p=((T*.28+I.id*.37)%1),off=26*(1-p),a=Math.sin(p*Math.PI)*.55;g.strokeStyle=`rgba(255,255,255,${a})`;g.lineWidth=2.6;g.setLineDash([16,8]);g.lineDashOffset=I.id*13;for(const s of I.S){ellS(s,1,off);g.stroke()}g.setLineDash([]);
 g.fillStyle=`rgba(40,30,10,${.06*a})`;for(const s of I.S){ellS(s,1,off*.4);g.fill()}}
function scDrawProps(I){const B=scBake(I),night=nightAmt();for(const o of B.G){if(!vis(o.x,o.y,60))continue;const x=o.x,y=o.y;
 switch(o.k){
  case'drift':g.save();g.translate(x,y);g.rotate(o.a);g.fillStyle='rgba(0,0,0,.15)';g.fillRect(-o.l/2+2,2,o.l,5);g.fillStyle='#b8a080';g.fillRect(-o.l/2,-2,o.l,5);g.fillStyle='#d8c8a8';g.fillRect(-o.l/2,-2,o.l,1.5);g.fillStyle='#8a7050';g.beginPath();g.arc(o.l/2,0.5,2.5,0,6.283);g.fill();g.restore();break;
  case'weed':g.strokeStyle='#2f7a4a';g.lineWidth=2;for(let i=0;i<4;i++){const a=o.a+i*1.4;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+Math.cos(a)*8,y+Math.sin(a)*4,x+Math.cos(a+.4)*13,y+Math.sin(a+.4)*6);g.stroke()}break;
  case'pool':{g.fillStyle='#8a8070';g.beginPath();g.ellipse(x,y,o.r+4,o.r*.6+3,0,0,6.283);g.fill();g.fillStyle='#2a8aa8';g.beginPath();g.ellipse(x,y,o.r,o.r*.6,0,0,6.283);g.fill();g.fillStyle=`rgba(255,255,255,${.25+.15*Math.sin(T*2+x)})`;g.beginPath();g.ellipse(x-o.r*.3,y-o.r*.2,o.r*.35,o.r*.12,0,0,6.283);g.fill();g.fillStyle='#ff9a6a';g.beginPath();g.arc(x+o.r*.3,y+o.r*.1,2,0,6.283);g.fill();break}
  case'ice':{g.fillStyle='rgba(170,220,245,.8)';g.beginPath();g.ellipse(x,y,o.r,o.r*.55,0,0,6.283);g.fill();g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=1.5;g.beginPath();g.moveTo(x-o.r*.5,y-o.r*.1);g.lineTo(x+o.r*.2,y+o.r*.15);g.stroke();g.fillStyle=`rgba(255,255,255,${.5+.4*Math.sin(T*3+x)})`;g.fillRect(x-o.r*.4,y-o.r*.25,3,2);break}
  case'ripple':g.strokeStyle='rgba(150,110,50,.25)';g.lineWidth=2;for(let i=0;i<3;i++){g.beginPath();g.moveTo(x-o.r,y+i*8);g.quadraticCurveTo(x,y-6+i*8,x+o.r,y+i*8);g.stroke()}break;
  case'crack':{const p=.5+.5*Math.sin(T*2+x*.01);g.strokeStyle=`rgba(255,${100+60*p|0},30,${.4+.4*p})`;g.lineWidth=3;g.beginPath();g.moveTo(x,y);for(let i=1;i<=4;i++){const a=o.a+Math.sin(i*1.7)*.6;g.lineTo(x+Math.cos(o.a)*o.l*i/4+Math.cos(a+1.57)*5,y+Math.sin(o.a)*o.l*i/4*.6+Math.sin(a+1.57)*4)}g.stroke();break}
  case'vent':g.fillStyle='#2a201e';g.beginPath();g.ellipse(x,y,9,5,0,0,6.283);g.fill();g.fillStyle=`rgba(255,120,40,${.5+.3*Math.sin(T*5+x)})`;g.beginPath();g.ellipse(x,y,5,2.5,0,0,6.283);g.fill();if(Math.random()<.06)part(x+R(-3,3),y-4,R(-6,6),R(-50,-30),1.4,'rgba(100,90,90,.45)',R(6,12));if(Math.random()<.03)part(x,y-2,R(-20,20),R(-90,-50),.7,'#ffb347',R(2,3));break;
  case'mush':g.fillStyle='#f4ead8';g.fillRect(x-1.5,y-6,3,6);g.fillStyle=o.c;g.beginPath();g.arc(x,y-6,5,Math.PI,0);g.fill();g.fillStyle='#fff';g.fillRect(x-3,y-9,1.5,1.5);g.fillRect(x+1,y-8,1.5,1.5);break;
  case'tall':{const sw=Math.sin(T*1.8+x*.02)*3;g.strokeStyle='#3a8a3a';g.lineWidth=2;for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(x+i*3,y);g.quadraticCurveTo(x+i*4+sw*.5,y-10,x+i*5+sw,y-20+Math.abs(i)*3);g.stroke()}break}
  case'crate':shd(x,y+8,14,4);g.fillStyle='#9a6a3c';g.fillRect(x-11,y-14,22,20);g.strokeStyle='#6e4626';g.lineWidth=2;g.strokeRect(x-11,y-14,22,20);g.beginPath();g.moveTo(x-11,y-14);g.lineTo(x+11,y+6);g.moveTo(x+11,y-14);g.lineTo(x-11,y+6);g.stroke();g.fillStyle='rgba(255,255,255,.15)';g.fillRect(x-11,y-14,22,3);break;
  case'barrel':shd(x,y+8,11,4);g.fillStyle='#8a5a30';g.beginPath();g.ellipse(x,y-4,10,13,0,0,6.283);g.fill();g.fillStyle='#4a4a50';g.fillRect(x-10,y-11,20,2.5);g.fillRect(x-10,y+1,20,2.5);g.fillStyle='#a87040';g.beginPath();g.ellipse(x,y-15,8,3,0,0,6.283);g.fill();break;
  case'lantern':{shd(x,y+4,6,2);g.fillStyle='#3a2a1a';g.fillRect(x-1.5,y-34,3,36);g.fillRect(x-1.5,y-34,10,2.5);const on=night>.15,fl=.8+.2*Math.sin(T*9+x);g.fillStyle=on?`rgba(255,${200*fl|0},90,1)`:'#c8a060';g.fillRect(x+5,y-31,7,9);g.strokeStyle='#2a1a0a';g.lineWidth=1;g.strokeRect(x+5,y-31,7,9);
   if(on){g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(x+8,y-27,1,x+8,y-27,40);gr.addColorStop(0,`rgba(255,190,90,${.5*night*fl})`);gr.addColorStop(1,'rgba(255,150,60,0)');g.fillStyle=gr;g.beginPath();g.arc(x+8,y-27,40,0,6.283);g.fill();g.restore()}break}}}}
{const _di=drawIsland;drawIsland=function(I){if(!STG2.hq||!p2normal(I))return _di.apply(this,arguments);const b=I.bb;if(b[2]<VX0-140||b[0]>VX1+140||b[3]<VY0-140||b[1]>VY1+140)return;scDrawUnder(I);_di.apply(this,arguments);scDrawWash(I);if(!STG2.lite)scDrawProps(I)}}
/* ---------- 3. light: sunbeams, lanterns at night, sunset and moonlight on the water ---------- */
{const _ds=drawSea;drawSea=function(){_ds.apply(this,arguments);if(!STG2.hq)return;const du=typeof duskAmt==='function'?duskAmt():0,n=nightAmt();if(du<.05&&n<.25)return;
  const zz=Z*cam.z,cx=cam.x+(W*.28)/zz,col=n>.5?'200,220,255':'255,170,90',a=n>.5?.35*n:.45*du;g.fillStyle=`rgba(${col},${a})`;for(let y=Math.floor(VY0/26)*26;y<VY1;y+=26){const k=Math.sin(y*.11+T*2)*.5+.5,w=(20+40*k)*(.6+.4*Math.sin(y*.07-T)),x=cx+Math.sin(y*.05+T*1.3)*14;g.globalAlpha=.4+.6*k;g.fillRect(x-w/2,y,w,2.2)}g.globalAlpha=1}}
{const _dw=drawWeather;drawWeather=function(dt){_dw.apply(this,arguments);if(!STG2.hq||STG2.lite||!gameOn||cine||!fxOn())return;const n=nightAmt();if(n>.3||P.sail)return;const I=landAt(P.x,P.y);if(!I||!p2normal(I)||I.deco==='snow'&&typeof WXC!=='undefined'&&WXC!=='clear')return;
  g.save();g.globalCompositeOperation='lighter';for(let i=0;i<4;i++){const x=((i*0.31+T*.006)%1)*W*1.4-W*.2,w=60+i*30;const gr=g.createLinearGradient(x,0,x+w,0);gr.addColorStop(0,'rgba(255,245,200,0)');gr.addColorStop(.5,`rgba(255,245,200,${.045*(1-n*3)})`);gr.addColorStop(1,'rgba(255,245,200,0)');g.fillStyle=gr;g.beginPath();g.moveTo(x,0);g.lineTo(x+w,0);g.lineTo(x+w-H*.5,H);g.lineTo(x-H*.5,H);g.closePath();g.fill()}g.restore()}}
/* ---------- 5. little creatures and details ---------- */
const CRAB=[],GULL=[],BFLY=[],FFLY=[],WETP=[];let scT=0,wetT=0,brT=0,pz0=0,psail0=0;
function scNearSand(){for(let k=0;k<10;k++){const x=R(VX0+30,VX1-30),y=R(VY0+30,VY1-30);if(p2onSand(x,y))return[x,y]}return null}
function scNearGrass(){for(let k=0;k<10;k++){const x=R(VX0+30,VX1-30),y=R(VY0+30,VY1-30);const I=landAt(x,y);if(I&&p2normal(I)&&p2inG(I,x,y,.84))return[x,y,I]}return null}
{const _uf=upFx;upFx=function(dt){_uf.apply(this,arguments);if(!gameOn||!STG2.hq||STG2.lite)return;const night=nightAmt();scT-=dt;
  if(scT<=0){scT=1.2;if(CRAB.length<3){const p=scNearSand();if(p)CRAB.push({x:p[0],y:p[1],t:0,dir:Math.random()<.5?1:-1,run:0})}
   if(GULL.length<2&&Math.random()<.35){const p=scNearSand();if(p)GULL.push({x:p[0],y:p[1],tx:p[0],ty:p[1],st:'in',t:0,fx:p[0]+R(-500,500),fy:p[1]-400})}
   if(night<.3&&BFLY.length<4){const p=scNearGrass();if(p&&!p2bake(p[2]).snow)BFLY.push({x:p[0],y:p[1],t:0,c:pick(['#ffd23a','#ff9ad8','#9ad8ff','#ffffff']),ph:R(0,6)})}
   if(night>.4&&FFLY.length<16){for(let i=0;i<4;i++){const p=scNearGrass();if(p)FFLY.push({x:p[0],y:p[1],t:0,ph:R(0,6)})}}}
  for(const c of CRAB){c.t+=dt;const d=D(c.x,c.y,P.x,P.y);if(d<120){c.run=1;c.dir=c.x<P.x?-1:1}const sp=c.run?120:22*Math.sin(c.t*2);const nx=c.x+c.dir*sp*dt;if(p2onSand(nx,c.y))c.x=nx;else c.dir*=-1}for(let i=CRAB.length-1;i>=0;i--){const c=CRAB[i];if(!vis(c.x,c.y,200)||c.t>40)CRAB.splice(i,1)}
  for(const s of GULL){s.t+=dt;if(s.st==='in'){const k=Math.min(1,s.t/2);s.x=s.fx+(s.tx-s.fx)*k;s.y=s.fy+(s.ty-s.fy)*k;if(k>=1){s.st='sit';s.t=0}}else if(s.st==='sit'){if(D(s.x,s.y,P.x,P.y)<160||s.t>14){s.st='out';s.t=0;s.ox=s.x;s.oy=s.y;s.ex=s.x+R(-400,400);s.ey=s.y-500}}else{const k=Math.min(1,s.t/1.8);s.x=s.ox+(s.ex-s.ox)*k;s.y=s.oy+(s.ey-s.oy)*k}}for(let i=GULL.length-1;i>=0;i--)if(GULL[i].st==='out'&&GULL[i].t>1.8)GULL.splice(i,1);
  for(const b of BFLY){b.t+=dt;b.x+=Math.sin(b.t*1.3+b.ph)*40*dt;b.y+=Math.cos(b.t*1.7+b.ph)*30*dt}for(let i=BFLY.length-1;i>=0;i--)if(BFLY[i].t>18||!vis(BFLY[i].x,BFLY[i].y,200))BFLY.splice(i,1);
  for(const f of FFLY){f.t+=dt;f.x+=Math.sin(f.t*.7+f.ph)*18*dt;f.y+=Math.cos(f.t*.9+f.ph)*14*dt}for(let i=FFLY.length-1;i>=0;i--)if(FFLY[i].t>14||night<.3)FFLY.splice(i,1);
  // wet feet, breath on snow, landing dust
  if(!P.sail&&!P.dead){const inW=!landAt(P.x,P.y,1);if(inW||psail0)wetT=3.5;if(inW&&P.moving&&Math.random()<dt*8)ring(P.x,P.y+10,16,'#ffffff',.3)}psail0=P.sail?1:0;
  if(wetT>0){wetT-=dt;if(P.moving&&!P.sail&&landAt(P.x,P.y)&&Math.random()<dt*5){WETP.push({x:P.x+R(-4,4),y:P.y+12,a:P.mvA||0,t:0,k:Math.min(1,wetT/3.5)});if(WETP.length>60)WETP.shift()}}
  for(const w of WETP)w.t+=dt;while(WETP.length&&WETP[0].t>4)WETP.shift();
  const I=landAt(P.x,P.y);if(I&&I.deco==='snow'&&!P.dead){brT-=dt;if(brT<=0){brT=R(1.4,2.2);const a=P.face;for(let i=0;i<4;i++)part(P.x+Math.cos(a)*10,P.y-14+Math.sin(a)*4,Math.cos(a)*R(20,40)+R(-8,8),R(-14,-4),.9,'rgba(240,248,255,.7)',R(3,6))}}
  const z=P.z||0;if(pz0>6&&z<=.5&&!P.sail){ring(P.x,P.y+10,40,'#d8c8a8',.3);for(let i=0;i<10;i++){const a=R(0,6.283);part(P.x,P.y+10,Math.cos(a)*R(60,130),Math.sin(a)*R(20,50),.4,'#d8c8a8',R(4,8))}}pz0=z}}
function scDrawLife(){const night=nightAmt();
 for(const w of WETP){if(!vis(w.x,w.y,20))continue;g.fillStyle=`rgba(40,60,90,${.25*w.k*(1-w.t/4)})`;g.save();g.translate(w.x,w.y);g.rotate(w.a+1.5708);g.beginPath();g.ellipse(0,0,2.8,4.6,0,0,6.283);g.fill();g.restore()}
 for(const c of CRAB){if(!vis(c.x,c.y,30))continue;const lg=Math.sin(c.t*(c.run?30:10))*2;g.fillStyle='rgba(0,0,0,.15)';g.beginPath();g.ellipse(c.x,c.y+4,7,2.5,0,0,6.283);g.fill();g.strokeStyle='#c8402a';g.lineWidth=1.4;for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(c.x-4,c.y+i*1.5);g.lineTo(c.x-9,c.y+2+i*2+lg*(i%2?1:-1));g.moveTo(c.x+4,c.y+i*1.5);g.lineTo(c.x+9,c.y+2+i*2-lg*(i%2?1:-1));g.stroke()}
  g.fillStyle='#e05a3a';g.beginPath();g.ellipse(c.x,c.y,6,4,0,0,6.283);g.fill();g.beginPath();g.arc(c.x-7,c.y-4,2.6,0,6.283);g.arc(c.x+7,c.y-4,2.6,0,6.283);g.fill();g.fillStyle='#111';g.fillRect(c.x-2.5,c.y-4,1.5,1.5);g.fillRect(c.x+1,c.y-4,1.5,1.5)}
 for(const s of GULL){if(!vis(s.x,s.y,60))continue;if(s.st==='sit'){g.fillStyle='rgba(0,0,0,.15)';g.beginPath();g.ellipse(s.x,s.y+4,7,2.4,0,0,6.283);g.fill();g.fillStyle='#f4f4f4';g.beginPath();g.ellipse(s.x,s.y-3,7,5,0,0,6.283);g.fill();g.fillStyle='#9aa4ac';g.beginPath();g.ellipse(s.x+2,s.y-3,5,3,0,0,6.283);g.fill();g.fillStyle='#f4f4f4';g.beginPath();g.arc(s.x-5,s.y-8,3.4,0,6.283);g.fill();g.fillStyle='#ffb347';g.beginPath();g.moveTo(s.x-8,s.y-8);g.lineTo(s.x-12,s.y-7);g.lineTo(s.x-8,s.y-6.5);g.fill();g.fillStyle='#111';g.fillRect(s.x-6,s.y-9.5,1.4,1.4);const hop=Math.sin(s.t*3)>.95?1:0;g.strokeStyle='#ffb347';g.lineWidth=1.2;g.beginPath();g.moveTo(s.x-1,s.y+1-hop);g.lineTo(s.x-1,s.y+4);g.moveTo(s.x+2,s.y+1-hop);g.lineTo(s.x+2,s.y+4);g.stroke()}
  else{const w=Math.sin(s.t*14)*6;g.strokeStyle='#e8eef2';g.lineWidth=2.4;g.lineCap='round';g.beginPath();g.moveTo(s.x-10,s.y-w);g.quadraticCurveTo(s.x-4,s.y-4,s.x,s.y);g.quadraticCurveTo(s.x+4,s.y-4,s.x+10,s.y-w);g.stroke()}}
 for(const b of BFLY){if(!vis(b.x,b.y,30))continue;const f=Math.abs(Math.sin(T*16+b.ph));g.fillStyle=b.c;g.beginPath();g.ellipse(b.x-3*f,b.y-12,4*f+.5,3,-.4,0,6.283);g.ellipse(b.x+3*f,b.y-12,4*f+.5,3,.4,0,6.283);g.fill();g.fillStyle='#222';g.fillRect(b.x-.5,b.y-15,1,6)}
 if(night>.3){g.save();g.globalCompositeOperation='lighter';for(const f of FFLY){if(!vis(f.x,f.y,30))continue;const a=(.5+.5*Math.sin(T*3+f.ph))*Math.min(1,f.t)*night;const gr=g.createRadialGradient(f.x,f.y-18,0,f.x,f.y-18,10);gr.addColorStop(0,`rgba(220,255,140,${a})`);gr.addColorStop(1,'rgba(200,255,100,0)');g.fillStyle=gr;g.beginPath();g.arc(f.x,f.y-18,10,0,6.283);g.fill()}g.restore()}}
{const _sw=drawSeaWorld;drawSeaWorld=function(){const r=_sw.apply(this,arguments);try{if(STG2.hq&&!STG2.lite)scDrawLife()}catch(e){}return r}}
/* damage numbers show what kind of hit it was */
{const _dd=dealDmg;dealDmg=function(m,dmg,a,kb,eff,src){const n0=texts.length;const r=_dd.apply(this,arguments);try{if(eff&&texts.length>n0){const c=eff.burn?'#ff8a3a':(eff.slow||eff.frz||eff.freeze)?'#9fe0ff':(eff.poison||eff.venom)?'#9aff5a':eff.stun?'#ffe27a':null;if(c)for(let i=n0;i<texts.length;i++)if(/^[\d,]+!?$/.test(texts[i].s))texts[i].c=c}}catch(e){}return r}}
/* grass bends away when you walk through it */
function scPush(x,y){let w=0;const f=(px,py)=>{const dx=x-px,dy=y-(py+10),d=Math.hypot(dx,dy);if(d<34&&d>0)w+=dx/d*7*(1-d/34)};if(!P.sail)f(P.x,P.y);if(typeof MP!=='undefined'&&MP.on)for(const c in MP.remote){const r=MP.remote[c];if(Math.abs(r.rx-x)<40)f(r.rx,r.ry)}return w}
