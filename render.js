/* Dragon Sea — rendering */
const C=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,Math.max(.1,r),0,6.2832);g.fill()};
const E=(x,y,rx,ry,c,rot=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),rot,0,6.2832);g.fill()};
const shd=(x,y,rx,ry)=>E(x,y,rx,ry,'rgba(0,0,0,.22)');
const ellS=(s,k,add=0)=>{g.beginPath();g.ellipse(s[0],s[1],s[2]*k+add,s[3]*k+add,0,0,6.2832)};
const tri=(a,b,c,d,e,f,col)=>{g.fillStyle=col;g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.lineTo(e,f);g.fill()};
function rr(x,y,w,h,r){g.beginPath();if(g.roundRect)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h)}
function label(x,y,s,c,sz=12,font='Nunito,sans-serif',w=800){g.font=`${w} ${sz}px ${font}`;g.textAlign='center';g.lineWidth=3;g.strokeStyle='rgba(0,0,0,.65)';g.strokeText(s,x,y);g.fillStyle=c;g.fillText(s,x,y)}
let VX0,VY0,VX1,VY1;const vis=(x,y,m=100)=>x>VX0-m&&x<VX1+m&&y>VY0-m&&y<VY1+m;

function drawSea(){g.fillStyle='#1b6188';g.fillRect(VX0-50,VY0-50,VX1-VX0+100,VY1-VY0+100);
 g.strokeStyle='rgba(255,255,255,.12)';g.lineWidth=2;g.beginPath();
 for(let x=Math.floor(VX0/130)*130;x<VX1;x+=130)for(let y=Math.floor(VY0/90)*90;y<VY1;y+=90){const o=((x*13+y*7)%130+130)%130,xx=x+o*.6+Math.sin(T*1.1+y*.05)*10,yy=y+Math.sin(T+x*.03)*4;g.moveTo(xx,yy);g.quadraticCurveTo(xx+12,yy-6,xx+24,yy)}g.stroke()}
function drawIsland(I){const b=I.bb;if(b[2]<VX0-120||b[0]>VX1+120||b[3]<VY0-120||b[1]>VY1+120)return;
 g.fillStyle='rgba(120,220,230,.16)';for(const s of I.S){ellS(s,1,70);g.fill()}
 g.fillStyle='rgba(120,220,230,.26)';for(const s of I.S){ellS(s,1,30);g.fill()}
 g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=3;for(const s of I.S){ellS(s,1,10+Math.sin(T*2)*4);g.stroke()}
 g.fillStyle=I.sand;for(const s of I.S){ellS(s,1);g.fill()}g.fillStyle=I.grass;for(const s of I.S){ellS(s,.86);g.fill()}g.fillStyle=I.grass2;for(const s of I.S){ellS(s,.55);g.fill()}
 if(I.L){const L=I.L,gr=g.createRadialGradient(L[0],L[1],20,L[0],L[1],L[2]);gr.addColorStop(0,'#7a2a18');gr.addColorStop(.6,'#4a2620');gr.addColorStop(1,'rgba(68,55,51,0)');g.fillStyle=gr;g.beginPath();g.ellipse(L[0],L[1],L[2],L[2]*.68,0,0,6.28);g.fill();
  g.strokeStyle=`rgba(255,120,40,${.35+.2*Math.sin(T*3)})`;g.lineWidth=4;for(let i=0;i<7;i++){const a=i/7*6.28+.3;g.beginPath();g.moveTo(L[0]+Math.cos(a)*80,L[1]+Math.sin(a)*55);g.lineTo(L[0]+Math.cos(a+.2)*230,L[1]+Math.sin(a+.2)*150);g.lineTo(L[0]+Math.cos(a)*360,L[1]+Math.sin(a)*230);g.stroke()}
  if(!save.boss.warden){const y=I.G,x0=I.c[0];g.fillStyle=`rgba(255,90,30,${.3+.15*Math.sin(T*4)})`;g.fillRect(x0-520,y-8,1040,16);for(let x=x0-520;x<=x0+520;x+=30){tri(x-18,y+14,x,y-36-((x*7)%13+13)%13,x+18,y+14,'#2a201d');g.fillStyle='#ff7a2a';g.fillRect(x-2,y-6,4,10)}label(x0,y-50,'Sealed by the Magma Warden','#ffb347',13)}}
 if(I.D){const d=I.D;for(const sx of[-24,22])for(let y=d[1];y<d[1]+125;y+=40)C(d[0]+sx+1,y+8,5,'#4a2e18');g.fillStyle='#9a6a3c';g.fillRect(d[0]-22,d[1]-40,44,162);g.strokeStyle='#6e4626';g.lineWidth=2;for(let y=d[1]-36;y<d[1]+122;y+=12){g.beginPath();g.moveTo(d[0]-22,y);g.lineTo(d[0]+22,y);g.stroke()}}}
function drawDeco(o){const x=o.x,y=o.y,s=o.s,t=o.I.deco;if(!vis(x,y))return;
 if(t==='palm'||t==='skull'){if(o.k<.6){shd(x+10*s,y+4,22*s,7*s);g.strokeStyle=t==='skull'?'#6a5a4a':'#8a6038';g.lineWidth=6*s;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+4*s,y-22*s,x-4*s,y-44*s);g.stroke();
   for(let i=0;i<6;i++){const a=i/6*6.28+o.k*3;E(x-4*s+Math.cos(a)*15*s,y-44*s+Math.sin(a)*9*s,17*s,6*s,t==='skull'?(i%2?'#5a5a3a':'#6a6a44'):(i%2?'#3f9b3a':'#4fb046'),a)}}
  else if(t==='skull'&&o.k<.8){C(x,y-6,11*s,'#e8e0cc');C(x-4*s,y-7,3*s,'#222');C(x+4*s,y-7,3*s,'#222')}else{E(x,y,9*s,6*s,'#9aa0a0');E(x-2,y-2,6*s,3*s,'#c5caca')}}
 else if(t==='jungle'){if(o.k<.7){shd(x+6,y+8,30*s,10*s);C(x-12*s,y-8*s,18*s,'#1f5a2c');C(x+12*s,y-6*s,17*s,'#21612f');C(x,y-20*s,20*s,'#2a7338');C(x-4*s,y-24*s,9*s,'#3a8a46')}
  else{g.strokeStyle='#4caf50';g.lineWidth=4*s;for(let i=0;i<5;i++){const a=-1.2+i*.6;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a-1.57)*16*s,y+Math.sin(a-1.57)*16*s);g.stroke()}C(x,y-14*s,4*s,'#ff7ab6')}}
 else if(t==='snow'){if(o.k<.6){shd(x,y+4,20*s,6*s);g.fillStyle='#5a3a2a';g.fillRect(x-3*s,y-8*s,6*s,10*s);for(let i=0;i<3;i++){tri(x-(20-i*5)*s,y-(6+i*14)*s,x,y-(30+i*14)*s,x+(20-i*5)*s,y-(6+i*14)*s,i%2?'#2f6a4a':'#3a7a56');tri(x-(10-i*3)*s,y-(18+i*14)*s,x,y-(30+i*14)*s,x+(10-i*3)*s,y-(18+i*14)*s,'#ffffff')}}
  else{E(x,y,14*s,8*s,'#a9c4d4');E(x-3,y-3,9*s,4*s,'#e8f4fa')}}
 else if(t==='desert'){if(o.k<.4){shd(x,y+4,12*s,5*s);g.fillStyle='#4f8a3a';rr(x-5*s,y-34*s,10*s,36*s,5*s);g.fill();rr(x-15*s,y-24*s,7*s,14*s,3*s);g.fill();rr(x+8*s,y-28*s,7*s,12*s,3*s);g.fill()}
  else if(o.k<.6){shd(x,y+6,16*s,6*s);g.fillStyle='#c9a36a';g.fillRect(x-8*s,y-40*s,16*s,44*s);g.fillStyle='#b08850';g.fillRect(x-11*s,y-44*s,22*s,6*s)}else{E(x,y,24*s,7*s,'#e0c070')}}
 else if(t==='lava'){if(o.k<.45){shd(x,y+8,22*s,7*s);tri(x-20*s,y+6,x-8*s,y-24*s,x+20*s,y+6,'#262020');tri(x-8*s,y-24*s,x+6*s,y-16*s,x,y,'#3a302e')}
  else if(o.k<.75){const p=.6+.4*Math.sin(T*2+o.k*20);E(x,y,26*s,14*s,'#5a1a10');E(x,y,20*s,10*s,`rgb(255,${100+60*p|0},30)`);E(x-5*s,y-2,7*s,3*s,'#ffd23a')}
  else{g.strokeStyle='rgba(255,110,40,.7)';g.lineWidth=3;g.beginPath();g.moveTo(x-30*s,y);g.lineTo(x-10*s,y+6*s);g.lineTo(x+4*s,y-4*s);g.lineTo(x+28*s,y+4*s);g.stroke()}}
 else if(t==='storm'){if(o.k<.5){g.strokeStyle='#3a3a40';g.lineWidth=4*s;g.beginPath();g.moveTo(x,y);g.lineTo(x,y-34*s);g.moveTo(x,y-20*s);g.lineTo(x+12*s,y-30*s);g.moveTo(x,y-26*s);g.lineTo(x-10*s,y-36*s);g.stroke()}else{E(x,y,12*s,7*s,'#7a8792')}}}
function drawLandmark(L){if(!vis(L.x,L.y,200))return;const x=L.x,y=L.y;
 if(L.id==='lighthouse'){shd(x,y+8,30,9);g.fillStyle='#f6ead0';g.beginPath();g.moveTo(x-18,y);g.lineTo(x-11,y-90);g.lineTo(x+11,y-90);g.lineTo(x+18,y);g.fill();g.fillStyle='#e0413a';g.fillRect(x-16,y-30,32,12);g.fillRect(x-13,y-64,26,12);C(x,y-98,12,'#4a3a2a');C(x,y-98,7,`rgba(255,230,120,${.6+.4*Math.sin(T*3)})`)}
 else if(L.id==='shrine'){shd(x,y+8,40,10);g.fillStyle='#8a8a80';g.fillRect(x-34,y-60,12,62);g.fillRect(x+22,y-60,12,62);g.fillRect(x-40,y-70,80,14);C(x,y-30,10,`rgba(140,255,140,${.4+.3*Math.sin(T*2)})`);g.strokeStyle='#3a8a46';g.lineWidth=4;g.beginPath();g.moveTo(x-30,y-50);g.quadraticCurveTo(x-10,y-20,x-28,y);g.stroke()}
 else if(L.id==='shipwreck'){g.save();g.translate(x,y);g.rotate(-.25);g.fillStyle='#5a3a24';g.beginPath();g.moveTo(-70,-10);g.quadraticCurveTo(0,-40,70,-10);g.lineTo(55,25);g.quadraticCurveTo(0,40,-55,25);g.closePath();g.fill();g.fillStyle='#e8f4fa';g.fillRect(-60,-14,120,8);g.fillStyle='#3a2414';g.fillRect(-4,-80,6,70);g.restore()}
 else if(L.id==='sphinx'){shd(x,y+8,60,14);g.fillStyle='#d4b06a';rr(x-55,y-30,110,36,10);g.fill();g.fillStyle='#c9a35a';rr(x+20,y-70,40,50,8);g.fill();g.fillStyle='#3a6aa8';g.fillRect(x+18,y-74,44,10);C(x+34,y-50,3,'#222');C(x+46,y-50,3,'#222')}
 if(D(P.x,P.y,x,y)<400)label(x,y+28,L.n,save.lm[L.id]?'#f6ead0':'#f2c14e',13)}
function drawNpc(n){if(!vis(n.x,n.y)||n.id===duelNpc)return;const x=n.x,y=n.y,b=Math.sin(T*2+x)*1.2;shd(x,y+14,14,5);
 if(n.gacha){shd(x,y+16,26,7);g.fillStyle='#6b3fa8';rr(x-22,y-30,44,48,10);g.fill();g.fillStyle='#8a5fd0';rr(x-22,y-30,44,10,6);g.fill();
  C(x,y-46,22,'rgba(255,255,255,.25)');g.strokeStyle='#e8ddff';g.lineWidth=2;g.beginPath();g.arc(x,y-46,22,0,6.28);g.stroke();
  for(let i=0;i<5;i++){const a=T*.8+i*1.26;drawFruit(x+Math.cos(a)*11,y-44+Math.sin(a)*8,5,FRUITS[i])}
  g.fillStyle='#2a1450';rr(x-10,y-4,20,10,3);g.fill();C(x+15,y-14,4,'#f2c14e');
  const rdy=Date.now()>=(save.gachaAt||0);if(D(P.x,P.y,x,y)<380){label(x,y-80,n.n,'#e8ddff',12);label(x,y-96+Math.sin(T*4)*2,rdy?'Spin ready!':'Cooling down',rdy?'#ffd23a':'#cfd6dc',11)}return}
 if(n.shop||n.fruitshop){g.fillStyle='#7a4a26';g.fillRect(x-36,y+2,72,20);for(let i=0;i<4;i++){g.fillStyle=i%2?'#f6ead0':(n.fruitshop?'#8a4fbf':'#e0413a');g.fillRect(x-40+i*20,y-50,20,14)}g.fillStyle='#4a2a14';g.fillRect(x-38,y-36,3,40);g.fillRect(x+35,y-36,3,40);
  if(n.fruitshop){C(x-16,y+8,6,'#ff6a2b');C(x,y+8,6,'#9be15d');C(x+16,y+8,6,'#c99bff')}}
 if(typeof npcBody==='function')npcBody(n,x,y+b);else{C(x,y-2+b,12,n.col);C(x,y-17+b,9,'#e8b88a');E(x,y-23+b,10,4,'#3a2a1a')}if(n.trainer){g.fillStyle='#f6ead0';g.fillRect(x-12,y-2+b,24,3)}
 const qs=Q.filter(q=>q.g===n.id),av=qs.some(q=>qStatus(q)==='avail'),del=Q.some(q=>q.ty==='deliver'&&q.t===n.id&&save.q[q.id]==='act');
 if(av||del)label(x,y-40+Math.sin(T*4)*3,del?'?':'!','#ffd23a',22);
 if(D(P.x,P.y,x,y)<380)label(x,y-(av||del?62:40),n.n,'#f6ead0',12)}
function drawBoat(){if(!vis(boat.x,boat.y))return;const x=boat.x,y=boat.y+Math.sin(T*2)*2;g.save();g.translate(x,y);g.rotate(boat.a+1.5708);
 E(4,6,24,38,'rgba(0,0,0,.2)');g.fillStyle='#6b3f1f';g.beginPath();g.moveTo(0,-44);g.quadraticCurveTo(26,-18,22,26);g.quadraticCurveTo(0,40,-22,26);g.quadraticCurveTo(-26,-18,0,-44);g.fill();E(0,0,16,28,'#8a5530');g.restore();
 if(P.sail&&!P.dead){drawPBody(x,y-6,0)}
 g.fillStyle='#4a2a14';g.fillRect(x-2,y-56,4,50);g.fillStyle='#f6ead0';g.beginPath();g.moveTo(x+2,y-54);g.lineTo(x+34,y-20);g.lineTo(x+2,y-14);g.fill();g.fillStyle='#e0413a';g.fillRect(x+2,y-34,18,5)}
function drawProps(){for(const ch of CHESTS){if(!vis(ch.x,ch.y))continue;const op=save.chest[ch.id];shd(ch.x,ch.y+14,24,7);g.fillStyle='#7a4a1e';g.fillRect(ch.x-20,ch.y-8,40,22);g.fillStyle='#f2c14e';g.fillRect(ch.x-20,ch.y-2,40,4);g.fillRect(ch.x-3,ch.y-4,6,10);
  if(op){g.fillStyle='#5a3414';g.fillRect(ch.x-20,ch.y-24,40,14)}else{g.fillStyle='#8f5a26';g.beginPath();g.moveTo(ch.x-20,ch.y-8);g.quadraticCurveTo(ch.x,ch.y-26,ch.x+20,ch.y-8);g.fill();C(ch.x,ch.y-6,34,`rgba(255,220,90,${.15+.15*Math.sin(T*4)})`)}}
 for(const dg of DIGS){if(save.dug[dg.id]||D(P.x,P.y,dg.x,dg.y)>(hasT('lens')?900:240))continue;g.strokeStyle='#b8402a';g.lineWidth=5;g.beginPath();g.moveTo(dg.x-12,dg.y-12);g.lineTo(dg.x+12,dg.y+12);g.moveTo(dg.x+12,dg.y-12);g.lineTo(dg.x-12,dg.y+12);g.stroke()}
 for(const f of FINDS){const q=Q.find(q=>q.ty==='find'&&q.t===f.id);if(!q||save.q[q.id]!=='act'||save.qp[q.id])continue;C(f.x,f.y,10+Math.sin(T*6)*3,'rgba(255,230,120,.8)');for(let i=0;i<4;i++){const a=T*2+i*1.57;C(f.x+Math.cos(a)*18,f.y+Math.sin(a)*18,2.5,'#fff')}}
 for(const p of pickups){if(!vis(p.x,p.y))continue;if(p.k!=='fruit'){drawLootPickup(p);continue}const it=ITEMS[p.id],bb=Math.sin(T*3)*3;C(p.x,p.y,26,`rgba(255,255,255,${.08+.06*Math.sin(T*4)})`);fruitBeam(p.x,p.y+12,p.id);shd(p.x,p.y+12,12,4);drawFruit(p.x,p.y-6+bb,11,p.id);label(p.x,p.y-26+bb,it.name,RAR[it.rar].c,11)}
 for(const b of barrels){if(!b.on||!vis(b.x,b.y))continue;const y=b.y+Math.sin(T*2+b.x)*3;E(b.x,y,14,11,'#8a5a32');g.strokeStyle='#4a2e18';g.lineWidth=2;g.beginPath();g.ellipse(b.x,y,14,11,0,0,6.28);g.stroke();g.fillStyle='#4a2e18';g.fillRect(b.x-14,y-2,28,3)}}
function drawFruit(x,y,r,id){const it=ITEMS[id];C(x,y,r,it.col);C(x-r*.35,y-r*.35,r*.35,'rgba(255,255,255,.45)');g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=1.5;g.beginPath();g.arc(x,y,r*.6,.5,2.6);g.stroke();
 E(x+r*.35,y-r*1.05,r*.45,r*.2,'#4caf50',-.5);g.fillStyle='#5a3a1a';g.fillRect(x-1,y-r*1.25,2,r*.4)}

const LOOK={combat:['#2f6fd1','#1d4a96','#e0413a'],tidal:['#e8f4fa','#2f8fd1','#2f8fd1'],iron:['#6d7a86','#3a3f45','#9aa7b1'],ember:['#c94a1a','#ffb347','#ff7a2a'],thunder:['#2a2a3a','#ffe14a','#ffe14a']};
function drawPBody(x,y,z){const it=curItem(),ty=SLOTS[save.slot],b=P.moving?Math.sin(T*14)*1.6:0;y-=z||0;const fx=Math.cos(P.face),fy=Math.sin(P.face),L=LOOK[save.eq.style]||LOOK.combat;
 if(save.lv>=20&&!P.sail){const sw=Math.sin(T*6)*3,bx=-Math.cos(P.moving?P.mvA:P.face)*5,by=-Math.sin(P.moving?P.mvA:P.face)*3;g.fillStyle='#a3202a';g.beginPath();g.moveTo(x-10,y-6);g.lineTo(x+10,y-6);g.lineTo(x+13+bx+sw,y+18+by);g.lineTo(x-13+bx+sw,y+18+by);g.closePath();g.fill();g.fillStyle='#f2c14e';g.fillRect(x-10,y-7,20,3)}
 if(!P.sail){const st=P.moving?Math.sin(T*14)*4:0;E(x-5,y+12+st*.5,4,3,'#3a2a1a');E(x+5,y+12-st*.5,4,3,'#3a2a1a')}
 if(save.eq.fruit&&ITEMS[save.eq.fruit]){const c=ITEMS[save.eq.fruit].col;for(let i=0;i<3;i++){const a=T*3+i*2.09;C(x+Math.cos(a)*20,y-4+Math.sin(a)*10,2.6,c)}}
 if(fy<0)drawWeapon(x,y,it,ty);
 C(x,y+2+b*.4,12,L[0]);g.fillStyle=L[1];g.fillRect(x-12,y+3+b*.4,24,4);g.fillStyle='#f2c14e';g.fillRect(x-3,y+3+b*.4,6,4);
 if(save.eq.style==='iron'){C(x-11,y-3+b*.4,5,'#9aa7b1');C(x+11,y-3+b*.4,5,'#9aa7b1')}if(save.eq.style==='tidal'){g.strokeStyle='#2f8fd1';g.lineWidth=2;g.beginPath();g.moveTo(x-7,y-7);g.lineTo(x,y+2);g.lineTo(x+7,y-7);g.stroke()}
 if(save.eq.style==='thunder'&&Math.random()<.08)addFx({k:'spark',x:x+R(-12,12),y:y+R(-16,6),dur:.15});
 C(x,y-13+b,10,'#f2c79a');g.fillStyle=L[2];g.beginPath();g.arc(x,y-14+b,10.5,Math.PI*1.05,Math.PI*1.95);g.fill();g.fillRect(x-fx*9-2,y-18+b,5,9);if(save.eq.style==='ember'){g.fillStyle='rgba(255,179,71,.85)';flameTongue(x-fx*9,y-18+b,10+Math.sin(T*12)*3,4,1)}
 if(fy>-.6){const lim=save.eq.style==='limitless'&&!P.sail;if(lim){C(x+fx*4-3,y-12+b+fy*2,4,'rgba(127,224,255,.35)');C(x+fx*4+3,y-12+b+fy*2,4,'rgba(127,224,255,.35)')}C(x+fx*4-3,y-12+b+fy*2,1.8,lim?'#9ff0ff':'#222');C(x+fx*4+3,y-12+b+fy*2,1.8,lim?'#9ff0ff':'#222')}
 if(fy>=0)drawWeapon(x,y,it,ty);if(P.armor>0){g.strokeStyle='rgba(207,214,220,.8)';g.lineWidth=3;g.beginPath();g.arc(x,y-4,22,0,6.28);g.stroke()}}
function drawWeapon(x,y,id,ty){if(!id||P.sail||!ITEMS[id])return;const it=ITEMS[id],f=P.face;
 if(ty==='style'){const ext=P.punch>0?16:0,side=P.combo%2?1:-1;for(const s of[-1,1]){const e=s===side?ext:0,a=f+s*.6;C(x+Math.cos(a)*14+Math.cos(f)*e,y-2+Math.sin(a)*10+Math.sin(f)*e,5,'#f2c79a');if(it.col!=='#f2c79a')C(x+Math.cos(a)*14+Math.cos(f)*e,y-2+Math.sin(a)*10+Math.sin(f)*e,7,it.col+'55')}return}
 if(ty==='sword'){let a=f+.9,L=it.len*.7;if(P.swing>0){const p=1-P.swing/.18;a=f-1.1+2.2*p;L=it.len;g.strokeStyle=P.swingC+'88';g.lineWidth=12;g.beginPath();g.arc(x,y-4,L-4,f-1.1,a);g.stroke()}
  g.save();g.translate(x,y-4);g.rotate(a);if(!(typeof swordModel==='function'&&swordModel(id,L))){g.fillStyle=it.col;g.fillRect(12,-2.5-(it.heavy?2:0),L-14,5+(it.heavy?4:0));g.beginPath();g.moveTo(L-2,-2.5);g.lineTo(L+6,0);g.lineTo(L-2,2.5);g.fill();g.fillStyle='#f2c14e';g.fillRect(9,-6,4,12);g.fillStyle='#4a2a14';g.fillRect(3,-2,6,4)}g.restore();return}
 if(ty==='gun'){g.save();g.translate(x,y-4);g.rotate(f);if(Math.cos(f)<0)g.scale(1,-1);if(!(typeof gunModel==='function'&&gunModel(id,g,T,P.atkT>ITEMS[id].cd-.08))){g.fillStyle=it.col;g.fillRect(8,-3,id==='cannon'?30:22,id==='cannon'?8:5);g.fillStyle='#4a2a14';g.fillRect(6,0,6,8);if(P.atkT>ITEMS[id].cd-.08)C(id==='cannon'?42:34,0,6,'#ffe9a0')}g.restore();return}
 if(ty==='fruit'){C(x+Math.cos(f)*16,y-4+Math.sin(f)*12,11,it.col+'44');fruitModel(x+Math.cos(f)*16,y-4+Math.sin(f)*12,6.5+Math.sin(T*8)*.8,id,T)}}
function drawP(){if(P.dead||P.sail)return;const o=poseOff(),x=P.x+o[0],y=P.y+o[1];g.globalAlpha=P.inv>0&&Math.floor(T*20)%2?.55:1;shd(P.x,P.y+14,15*(1-(P.z||0)/200),5);drawPBody(x,y,P.z);drawCast(x,y-(P.z||0));drawShield(x,y-(P.z||0));drawPStun(x,y-(P.z||0));drawTrinkets(x,y-(P.z||0));g.globalAlpha=1}

function drawMob(m){if(m.under){E(m.x,m.y,m.r,m.r*.4,'rgba(120,90,50,.5)');return}
 const x=m.x,y=m.y-(m.z||0),s=m.r/16,f=c=>m.flash>0?'#fff':c,bb=Math.sin(m.bob)*1.5,fx=Math.cos(m.face),fy=Math.sin(m.face),t=m.t;
 shd(m.x,m.y+m.r*.8,m.r,m.r*.35);
 if(m.phase)g.globalAlpha=.35;
 if(m.elite){C(x,y,m.r+10+Math.sin(T*5)*2,'rgba(255,210,60,.22)')}
 if(m.pre>0){g.save();g.translate(m.x,m.y);g.rotate(m.ca);g.fillStyle='rgba(255,60,40,.22)';g.fillRect(0,-m.r,340,m.r*2);g.restore()}
 const wu=m.wind>0||m.pre>0||m.hold>0;if(wu){g.save();g.translate(x,y);const s2=1.06+.05*Math.sin(T*30);g.scale(s2,s2);g.translate(-x-Math.cos(m.face)*3,-y-Math.sin(m.face)*3)}
 if(m.sea)drawSeaMob(m,x,y,f);
 else if(m.e.world)drawWorldBoss(m,x,y,f,bb,fx,fy);
 else if(m.e.duel)drawDuelist(m,x,y,f,bb,fx,fy);
 else if(t==='frosty')drawSnowman(m,x,y,f,bb);
 else if(t==='ghostcap')drawGhostCap(m,x,y,f,bb,fx,fy);
 else if(t==='crab'||t==='barnacle'){for(const sd of[-1,1]){g.strokeStyle=f('#b8402a');g.lineWidth=2.5*s;for(let i=0;i<3;i++){g.beginPath();g.moveTo(x+sd*8*s,y+(i-1)*4*s);g.lineTo(x+sd*20*s,y+(i-1)*6*s+4*s+bb);g.stroke()}C(x+sd*17*s,y-8*s+bb,7*s,f('#d9452f'));C(x+sd*20*s,y-12*s+bb,3*s,f('#ff8a6a'))}
  E(x,y+bb*.5,16*s,11*s,f('#e8573c'));E(x,y-3*s+bb*.5,10*s,5*s,f('#f27a5a'));for(const sd of[-1,1]){C(x+sd*5*s,y-14*s,3*s,'#fff');C(x+sd*5*s+fx,y-14*s+fy,1.4*s,'#222')}
  if(t==='barnacle'){g.fillStyle=f('#2a1d17');g.beginPath();g.moveTo(x-17*s,y-14*s);g.quadraticCurveTo(x,y-32*s,x+17*s,y-14*s);g.quadraticCurveTo(x,y-20*s,x-17*s,y-14*s);g.fill();C(x,y-22*s,2.2*s,'#f2c14e');g.fillStyle='#222';g.fillRect(x-7*s,y-16*s,6*s,2*s)}}
 else if(t==='bandit'||t==='ghost'){const bc=t==='ghost'?'#9ad8d0':'#7a5a3a';C(x,y+2,12,f(bc));C(x,y-12+bb,9,f(t==='ghost'?'#c8f0ea':'#d9a77a'));E(x,y-17+bb,14,4,f(t==='ghost'?'#3a5a5a':'#5a3a1e'));C(x,y-20+bb,6,f(t==='ghost'?'#3a5a5a':'#5a3a1e'));
  g.fillStyle=t==='ghost'?'#0a2a2a':'#222';g.fillRect(x+fx*3-5,y-13+bb,10,2.5);g.save();g.translate(x,y-2);g.rotate(m.face+.6);g.fillStyle='#c9d1d6';g.fillRect(10,-2,16,4);g.restore()}
 else if(t==='brute'){C(x,y,22,f('#5f8f3a'));E(x,y-6,16,9,f('#6fa046'));C(x,y-18+bb,11,f('#6fa046'));C(x-4,y-19+bb,2,'#ff3b30');C(x+4,y-19+bb,2,'#ff3b30');g.fillStyle='#fff';g.fillRect(x-6,y-13+bb,2,5);g.fillRect(x+4,y-13+bb,2,5);
  g.save();g.translate(x,y);g.rotate(m.face+.8);g.fillStyle=f('#6b4426');g.fillRect(16,-4,26,8);C(44,0,8,f('#7a4a26'));g.restore()}
 else if(t==='spitter'){for(let i=0;i<4;i++){const a=i*1.57+.5;E(x+Math.cos(a)*14,y+6+Math.sin(a)*6,10,4,f('#3a8a46'),a)}const w=m.wind>0?1.2:1;E(x,y-4+bb,15*w,17,f('#8a4fbf'));E(x+fx*8,y-4+bb+fy*5,6,4,f('#2a1040'));C(x+fx*8,y-4+bb+fy*5,2,'#9be15d')}
 else if(t==='wolf'){g.save();g.translate(x,y);g.rotate(m.face);E(0,0,22,11,f('#dfe9ef'));E(-4,-2,14,6,f('#ffffff'));C(20,0,9,f('#e8f0f4'));tri(16,-8,20,-16,24,-7,f('#c8d8e0'));tri(16,8,20,16,24,7,f('#c8d8e0'));C(25,-3,1.8,'#4fc3f7');C(25,3,1.8,'#4fc3f7');
  g.strokeStyle=f('#dfe9ef');g.lineWidth=5;g.beginPath();g.moveTo(-20,0);g.lineTo(-32,Math.sin(T*10)*4);g.stroke();g.restore()}
 else if(t==='icemage'){E(x,y+2,13,14,f('#3a6aa8'));tri(x-13,y+10,x,y-26,x+13,y+10,f('#4a7ab8'));C(x,y-10+bb,7,f('#e8f4fa'));tri(x-9,y-14+bb,x,y-34+bb,x+9,y-14+bb,f('#2a4a88'));
  C(x+fx*16,y-4+fy*8,5+Math.sin(T*6),'#bfe9ff');C(x+fx*16,y-4+fy*8,9,'rgba(191,233,255,.35)')}
 else if(t==='scorpion'){g.save();g.translate(x,y);g.rotate(m.face);for(const sd of[-1,1]){g.strokeStyle=f('#8a5a2a');g.lineWidth=2.5;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-4+i*6,sd*6);g.lineTo(-8+i*6,sd*18);g.stroke()}C(18,sd*10,6,f('#a86a32'))}
  E(0,0,16,10,f('#b8783a'));g.strokeStyle=f('#a86a32');g.lineWidth=6;g.beginPath();g.moveTo(-14,0);g.quadraticCurveTo(-34,0,-26,-16+Math.sin(T*6)*2);g.stroke();C(-24,-18,4,f('#6b2a1a'));g.restore()}
 else if(t==='mummy'){C(x,y,14,f('#d8cfb0'));g.strokeStyle='#b0a888';g.lineWidth=2;for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(x-13,y+i*5);g.lineTo(x+13,y+i*5+2);g.stroke()}C(x,y-14+bb,9,f('#e0d8bc'));C(x-3,y-15+bb,1.8,'#ff4b3a');C(x+3,y-15+bb,1.8,'#ff4b3a');
  g.save();g.translate(x,y);g.rotate(m.face);g.fillStyle=f('#c9932a');rr(14,-14,8,28,3);g.fill();g.fillStyle='#3a6aa8';g.fillRect(16,-6,4,12);g.restore()}
 else if(t==='imp'){const w=Math.sin(T*18)*6;for(const sd of[-1,1])tri(x+sd*6,y-4,x+sd*24,y-16+w,x+sd*18,y+4,f('#7a1a10'));C(x,y-2+bb,14,f('#ff6a2b'));C(x,y-6+bb,8,f('#ffa35a'));for(const sd of[-1,1])tri(x+sd*6,y-12+bb,x+sd*10,y-24+bb,x+sd*11,y-11+bb,'#2a1010');C(x-4+fx*2,y-5+bb,2.2,'#ffe14a');C(x+4+fx*2,y-5+bb,2.2,'#ffe14a')}
 else if(t==='hound'){g.save();g.translate(x,y);g.rotate(m.face);E(0,0,24,13,f('#3b2b2b'));g.strokeStyle='#ff7a2a';g.lineWidth=2;g.beginPath();g.moveTo(-14,-4);g.lineTo(-4,2);g.lineTo(8,-3);g.stroke();C(22,0,10,f('#4a3434'));C(26,-4,2.2,'#ffb347');C(26,4,2.2,'#ffb347');g.restore()}
 else if(t==='thorn'){for(let i=0;i<10;i++){const a=i/10*6.28+T*.3;tri(x+Math.cos(a-.15)*34,y+Math.sin(a-.15)*30,x+Math.cos(a)*52,y+Math.sin(a)*46,x+Math.cos(a+.15)*34,y+Math.sin(a+.15)*30,f('#a7c46a'))}
  C(x,y,40,f('#6b7d4a'));E(x-12,y+6,14,10,f('#7d7d78'));E(x+14,y-6,12,9,f('#8a8a84'));E(x,y-14,22,10,f('#4f7a3a'));C(x-9+fx*3,y-14+bb,4,'#b6ff6a');C(x+9+fx*3,y-14+bb,4,'#b6ff6a')}
 else if(t==='yeti'){C(x,y,42,f('#e8f0f4'));for(let i=0;i<8;i++){const a=i/8*6.28;C(x+Math.cos(a)*34,y+Math.sin(a)*30,12,f('#f6fbfd'))}E(x,y-16+bb,24,18,f('#a9c4d4'));C(x-9+fx*3,y-20+bb,4,'#1a4a8a');C(x+9+fx*3,y-20+bb,4,'#1a4a8a');
  g.fillStyle='#fff';tri(x-8,y-6+bb,x-5,y+2+bb,x-2,y-6+bb,'#fff');tri(x+2,y-6+bb,x+5,y+2+bb,x+8,y-6+bb,'#fff');for(const sd of[-1,1])C(x+sd*44+fx*8,y+4+fy*6,13,f('#dfe9ef'))}
 else if(t==='sandking'){C(x,y,36,f('#c9932a'));C(x,y,26,f('#3a6aa8'));g.fillStyle=f('#f2c14e');for(let i=0;i<5;i++)g.fillRect(x-24+i*10,y-48,6,14);g.fillRect(x-26,y-36,52,8);C(x,y-16+bb,13,f('#d8b070'));C(x-5+fx*2,y-17+bb,2.5,'#ffd23a');C(x+5+fx*2,y-17+bb,2.5,'#ffd23a');
  g.save();g.translate(x,y);g.rotate(m.face);g.fillStyle='#f2c14e';g.fillRect(20,-3,40,6);C(62,0,8,'#3a6aa8');g.restore()}
 else if(t==='warden'){const p=.6+.4*Math.sin(T*5);C(x,y,40,f('#3a2a26'));for(let i=0;i<6;i++){const a=i/6*6.28;E(x+Math.cos(a)*22,y+Math.sin(a)*18,11,8,f('#2a1e1b'),a)}C(x,y+2,13,`rgb(255,${120+80*p|0},40)`);C(x,y+2,6,'#ffe9a0');for(const sd of[-1,1])tri(x+sd*14,y-26,x+sd*30,y-48,x+sd*24,y-22,'#1a1210');C(x-9+fx*3,y-20,3.5,'#ffb347');C(x+9+fx*3,y-20,3.5,'#ffb347')}
 if(m.boss){bossExtra(m,x,y,fx,fy,f,bb);bossPoseFx(m,x,y,fx,fy)}if(wu)g.restore();
 if(m.boss&&m.phase2){g.strokeStyle=`rgba(255,60,40,${.4+.3*Math.sin(T*8)})`;g.lineWidth=4;g.beginPath();g.arc(x,y,m.r+8,0,6.28);g.stroke()}
 g.globalAlpha=1;
 if(m.frz>0){const w=m.r+6,h=m.r+10;g.fillStyle='rgba(180,230,255,.6)';rr(x-w,y-h-6,w*2,h*2,6);g.fill();g.strokeStyle='#ffffff';g.lineWidth=2;g.stroke();g.strokeStyle='rgba(255,255,255,.8)';g.beginPath();g.moveTo(x-w+5,y-h);g.lineTo(x-w+14,y-h+12);g.moveTo(x+w-8,y+4);g.lineTo(x+w-14,y+h-10);g.stroke()}
 if(m.burn&&!(m.frz>0)){g.globalAlpha=.9;drawFlames(x,y+m.r*.4,m.r*.6,3,.55,(x*.1)%3);g.globalAlpha=1}
 if(m.poi){C(x,y,m.r+2,'rgba(122,201,67,.22)')}
 if(m.chill>0)for(let i=0;i<m.chill;i++)star(x-6+i*12,y-m.r-34,5,'#bfe9ff');
 if(m.ticks>0)for(let i=0;i<m.ticks;i++)C(x-6+i*12,y-m.r-34,3,'#7fa8d8');
 if(m.weak>0)C(x,y,m.r+2,'rgba(224,192,112,.22)');
 if(m.bub>0){C(x,y-4,m.r+10,'rgba(170,225,255,.3)');g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=2;g.beginPath();g.arc(x,y-4,m.r+10+Math.sin(T*6)*1.5,0,6.28);g.stroke();C(x-m.r*.4,y-m.r*.6,4,'#fff')}
 if(timeStopT>0)C(x,y,m.r+4,'rgba(150,170,210,.45)');
 if(m.slow>0&&!(m.frz>0)){g.strokeStyle='rgba(127,216,255,.7)';g.lineWidth=2;g.beginPath();g.ellipse(m.x,m.y+m.r*.7,m.r+4,m.r*.35,0,T*5,T*5+4);g.stroke()}
 if(m.stun>0)for(let i=0;i<3;i++){const a=T*6+i*2.09;C(x+Math.cos(a)*12,y-m.r-14+Math.sin(a)*4,3,'#ffe14a')}
 if(m.root>0){g.strokeStyle='#6b4fa8';g.lineWidth=3;g.beginPath();g.ellipse(m.x,m.y+m.r*.6,m.r+6,m.r*.4,0,0,6.28);g.stroke()}
 if(m.wind>0){g.strokeStyle='rgba(255,60,40,.9)';g.lineWidth=3;g.beginPath();g.arc(x,y,m.r+10,0,6.28);g.stroke();label(x,y-m.r-30,'!','#ff4b3a',20)}
 const pd=D(m.x,m.y,P.x,P.y);
 if(!m.boss&&(pd<380||m.hp<m.max)){const c=m.lv>save.lv+3?'#ff6b5b':m.lv>save.lv?'#f2c14e':'#f6ead0';label(x,y-m.r-22,(m.elite?'Elite ':'')+`Lv ${m.lv} ${m.n}`,m.elite?'#ffd23a':c,11);
  if(m.hp<m.max){g.fillStyle='rgba(0,0,0,.6)';g.fillRect(x-22,y-m.r-16,44,5);g.fillStyle='#e0413a';g.fillRect(x-22,y-m.r-16,44*Math.max(0,m.hp/m.max),5)}}
 if(m.boss&&pd<700)label(x,y-m.r-28,`Lv ${m.lv} ${m.n}`,'#f2c14e',13)}

function bossExtra(m,x,y,fx,fy,f,bb){const t=m.t;
 if(t==='barnacle'){const s=m.r/16;for(const[a,b]of[[-8,2],[6,4],[-2,-4],[10,-2],[-11,-3]])C(x+a*s,y+b*s,1.8*s,f('#b8b0a0'));g.fillStyle='#2a2a2a';g.fillRect(x-3*s,y+3*s,16*s,5*s);C(x+13*s,y+5.5*s,2.5*s,'#111');g.strokeStyle='#222';g.lineWidth=1.5;g.beginPath();g.moveTo(x-12*s,y-18*s);g.lineTo(x+2*s,y-13*s);g.stroke();C(x+5*s,y-14*s,2.6*s,'#222');if(Math.random()<.02)addFx({k:'puff',x:x+13*s,y:y+5*s,s:5,col:'#999999',dur:.6})}
 else if(t==='thorn'){g.strokeStyle=f('#3a6a2a');g.lineWidth=4;for(let i=0;i<3;i++){g.beginPath();g.arc(x,y,20+i*7,i+T*.4,i+T*.4+2);g.stroke()}const p=.5+.5*Math.sin(T*4);C(x,y+6,9,`rgba(182,255,106,${.5+.4*p})`);C(x,y+6,4,'#f0ffd0');for(let i=0;i<5;i++)E(x+Math.cos(i*1.25)*30,y+Math.sin(i*1.25)*26-6,6,3,f('#5a9a3a'))}
 else if(t==='yeti'){g.strokeStyle=f('#cfc4a8');g.lineWidth=6;g.lineCap='round';for(const sd of[-1,1]){g.beginPath();g.moveTo(x+sd*14,y-28+bb);g.quadraticCurveTo(x+sd*30,y-40+bb,x+sd*26,y-56+bb);g.stroke()}g.lineCap='butt';for(let i=0;i<5;i++)drawSpike(x-24+i*12,y+20,14+(i%2)*8,5,'#a9dcf5','#ffffff');if(Math.random()<.04)addFx({k:'puff',x:x+fx*20,y:y-16+fy*10,s:6,col:'#ffffff',dur:.7})}
 else if(t==='sandking'){for(let i=0;i<8;i++){const b=T*1.5+i*.785;C(x+Math.cos(b)*(m.r+14),y+Math.sin(b)*(m.r*.5)-6,2.5,'#e0c48a')}g.fillStyle=f('#f2c14e');g.beginPath();g.ellipse(x,y-6,22,7,0,0,6.28);g.fill();const p=.5+.5*Math.sin(T*5);C(x+fx*62,y+fy*62,10,`rgba(79,195,247,${.3+.3*p})`)}
 else if(t==='warden'){g.strokeStyle=`rgba(255,${110+80*Math.sin(T*4)|0},40,.9)`;g.lineWidth=2.5;for(let i=0;i<4;i++){const b=i*1.57+.4;g.beginPath();g.moveTo(x+Math.cos(b)*12,y+Math.sin(b)*10);g.lineTo(x+Math.cos(b+.2)*26,y+Math.sin(b+.2)*22);g.lineTo(x+Math.cos(b)*36,y+Math.sin(b)*30);g.stroke()}g.fillStyle='rgba(255,140,40,.85)';for(const sd of[-1,1]){flameTongue(x+sd*30,y-14,18+Math.sin(T*10+sd)*4,6,sd)}}}
function drawDragon(){const d=dragon;if(!d||d.dead&&!(cine&&cine.k==='death'))return;if(!vis(d.x,d.y,300))return;const el=d.fly*130,s=1+d.fly*.2,k=1-d.fly*.45;
 E(d.x,d.y+30,110*k,40*k,'rgba(0,0,0,.3)');if(!d.awake)label(d.x,d.y-120,'z z z','#f6ead0',18);
 g.save();g.translate(d.x,d.y-el);g.scale(s,s);g.rotate(d.face);
 const fl=d.flash>0,body=fl?'#fff':d.phase===3?'#c42a1f':'#a3202a',dark=fl?'#fff':'#5e1018',gold=fl?'#fff':'#e9a23b',fw=Math.sin(d.flap);
 if(d.phase===3){g.globalAlpha=.22+.12*Math.sin(T*8);E(0,0,120,90,'#ff5a1f');g.globalAlpha=1}
 g.strokeStyle=body;g.lineCap='round';let px=-50,py=0;for(let i=1;i<=8;i++){const nx=-50-i*18,ny=Math.sin(d.flap*.6-i*.6)*i*2.4;g.lineWidth=26-i*2.8;g.beginPath();g.moveTo(px,py);g.lineTo(nx,ny);g.stroke();px=nx;py=ny}
 tri(px,py,px-24,py-11,px-24,py+11,dark);
 for(const sd of[-1,1]){const sp=d.awake?.72+.28*fw:.45;g.fillStyle=dark;g.beginPath();g.moveTo(22,sd*18);g.lineTo(-8,sd*172*sp);g.lineTo(-55,sd*150*sp);g.lineTo(-80,sd*112*sp);g.lineTo(-96,sd*62*sp);g.lineTo(-40,sd*24);g.closePath();g.fill();
  g.strokeStyle=body;g.lineWidth=5;g.beginPath();g.moveTo(22,sd*18);g.lineTo(-8,sd*172*sp);g.moveTo(12,sd*26);g.lineTo(-55,sd*150*sp);g.moveTo(2,sd*28);g.lineTo(-80,sd*112*sp);g.stroke()}
 E(0,0,72,42,body);E(-6,0,56,14,dark);g.fillStyle=gold;for(let i=0;i<6;i++){const xx=-56+i*22;g.beginPath();g.moveTo(xx-7,0);g.lineTo(xx,-7);g.lineTo(xx+7,0);g.lineTo(xx,7);g.fill()}
 const hb=d.act&&d.act.k==='breath'&&d.act.t<.85?-22*Math.sin(d.act.t/.85*Math.PI*.5):0;E(72+hb*.4,0,34,22,body);E(112+hb,0,30,23,body);E(136+hb,0,17,14,body);g.strokeStyle=gold;g.lineWidth=6;g.beginPath();g.moveTo(100+hb,-15);g.lineTo(76+hb,-38);g.moveTo(100+hb,15);g.lineTo(76+hb,38);g.stroke();if(hb)C(150+hb,0,10-hb*.4,`rgba(255,${150+Math.random()*80|0},40,.9)`);g.translate(hb,0);
 if(d.awake&&Math.random()<.08)addFx({k:'puff',x:d.x+Math.cos(d.face)*150,y:d.y-el+Math.sin(d.face)*150,s:8,col:'#555555',dur:.8});const ey=d.awake?'#ffd23a':'#5e1018';C(118,-11,5,ey);C(118,11,5,ey);if(d.act&&d.act.k==='breath'||d.phase===3)C(150,0,7,'#ffb347');g.restore();g.lineCap='butt'}

function drawHaz(h){if(!vis(h.x,h.y,h.r))return;const p=Math.min(1,h.t/h.warn),c=h.col||'#ff4b3a';
 if(h.k==='c'){if(h.met&&p<1){const yy=h.y-(1-p)*340,xx=h.x+(1-p)*90,col=h.met==='boulder'||h.met==='icicle'?'#bfe9ff':h.met==='ball'?'#2a2a2a':'#5a2a1a';C(xx,yy,h.met==='boulder'?24:13,col);if(h.met==='meteor')C(xx,yy,8,'#ff9a3c')}
  if(h.lob&&p<1){C(h.x+(1-p)*-120,h.y-Math.sin(p*Math.PI)*120,9,'#9be15d')}
  g.fillStyle='rgba(255,60,40,.14)';g.beginPath();g.arc(h.x,h.y,h.r,0,6.28);g.fill();g.fillStyle='rgba(255,60,40,.26)';g.beginPath();g.arc(h.x,h.y,h.r*p,0,6.28);g.fill();g.strokeStyle=c;g.lineWidth=3;g.beginPath();g.arc(h.x,h.y,h.r,0,6.28);g.stroke()}
 else{g.beginPath();g.moveTo(h.x,h.y);g.arc(h.x,h.y,h.r,h.a-h.w,h.a+h.w);g.closePath();if(h.t<h.warn){g.fillStyle=`rgba(255,60,40,${.12+.2*p})`;g.fill();g.strokeStyle='#ff4b3a';g.lineWidth=3;g.stroke()}else{g.fillStyle=h.fx==='frost'?'rgba(190,230,255,.35)':'rgba(255,150,40,.35)';g.fill()}}}
function drawZone(z){if(!vis(z.x,z.y,z.r))return;const a=Math.min(1,z.t*4,(z.dur-z.t)*2),x=z.x,y=z.y,R0=z.r;g.globalAlpha=a;if(ZONE2[z.el]){ZONE2[z.el](z,a);g.globalAlpha=1;return}
 switch(z.el){
 case'fire':E(x,y,R0,R0*.65,'rgba(255,90,31,.22)');drawFlames(x,y,R0,R0>60?8:4,.75+.25*Math.sin(T*8),(x*.01)%5);break;
 case'ice':E(x,y,R0,R0*.65,'rgba(200,240,255,.32)');g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=2;g.beginPath();g.ellipse(x,y,R0,R0*.65,0,0,6.28);g.stroke();
  for(let i=0;i<10;i++){const b=i/10*6.28;drawSpike(x+Math.cos(b)*R0*.92,y+Math.sin(b)*R0*.6,14+(i%3)*6,5,'#a9dcf5','#ffffff')}for(let i=0;i<5;i++){const b=T*.6+i*1.26;star(x+Math.cos(b)*R0*.5,y+Math.sin(b)*R0*.3,4,'#ffffff')}break;
 case'wind':case'sandstorm':{const c=z.el==='wind'?'rgba(216,255,240,.85)':'rgba(224,196,138,.9)';E(x,y,R0*.6,R0*.25,'rgba(0,0,0,.15)');g.strokeStyle=c;g.lineWidth=3;
  for(let i=0;i<7;i++){const rx=R0*(.25+i*.11),yy=y-i*16;g.beginPath();g.ellipse(x+Math.sin(T*6+i)*6,yy,rx,rx*.32,0,T*9+i,T*9+i+4.2);g.stroke()}
  for(let i=0;i<4;i++){const b=T*7+i*1.57;C(x+Math.cos(b)*R0*.6,y-40+Math.sin(b)*R0*.2,3,z.el==='wind'?'#7ac943':'#c9a36a')}break}
 case'venom':E(x,y,R0,R0*.6,'rgba(90,160,46,.45)');g.strokeStyle='rgba(60,110,30,.7)';g.lineWidth=3;g.beginPath();g.ellipse(x,y,R0,R0*.6,0,0,6.28);g.stroke();
  for(let i=0;i<6;i++){const ph=(T*1.4+i*.37)%1;C(x+Math.cos(i*2.1)*R0*.55,y+Math.sin(i*2.1)*R0*.32,3+ph*6,`rgba(190,255,140,${1-ph})`)}break;
 case'shadow':E(x,y,R0,R0*.62,'rgba(20,8,40,.45)');g.strokeStyle='rgba(138,107,216,.8)';g.lineWidth=3;for(let i=0;i<4;i++){const rr2=R0*(.3+i*.2);g.beginPath();g.ellipse(x,y,rr2,rr2*.62,0,-T*4+i,-T*4+i+3.2);g.stroke()}E(x,y,R0*.2,R0*.12,'#000');break;
 case'magma':{const gr=g.createRadialGradient(x,y,0,x,y,R0);gr.addColorStop(0,'rgba(255,210,80,.75)');gr.addColorStop(.6,'rgba(255,90,31,.6)');gr.addColorStop(1,'rgba(120,20,10,0)');g.fillStyle=gr;g.beginPath();g.ellipse(x,y,R0,R0*.65,0,0,6.28);g.fill();
  for(let i=0;i<5;i++){const b=i*1.3;E(x+Math.cos(b)*R0*.5,y+Math.sin(b)*R0*.3,R0*.14,R0*.07,'rgba(60,20,10,.7)')}for(let i=0;i<4;i++){const ph=(T*1.2+i*.31)%1;C(x+Math.cos(i*1.7)*R0*.4,y+Math.sin(i*1.7)*R0*.25-ph*10,3+ph*4,`rgba(255,220,120,${1-ph})`)}break}
 case'sand':E(x,y,R0,R0*.6,'rgba(176,136,80,.5)');g.strokeStyle='rgba(120,90,50,.7)';g.lineWidth=2;g.beginPath();for(let i=0;i<60;i++){const b=i*.35+T*3,rr2=R0*i/60;g.lineTo(x+Math.cos(b)*rr2,y+Math.sin(b)*rr2*.6)}g.stroke();break;
 default:C(x,y,R0,z.col);}
 g.globalAlpha=1}
function drawProj(p){if(!vis(p.x,p.y))return;const c=p.col||'#fff',a=p.a||Math.atan2(p.vy,p.vx),vx=Math.cos(a),vy=Math.sin(a);if(p.own&&PROJ2[p.el]){PROJ2[p.el](p,a,vx,vy);return}
 if(p.own&&p.el&&!['bullet','harpoon','crescent','shard'].includes(p.vis)||p.el==='cannon'){switch(p.el){
  case'fire':for(let i=4;i>=0;i--)C(p.x-vx*i*7,p.y-vy*i*7,p.r*(1-i*.15),['#fff0b4','#ffd23a','#ffb347','#ff7a2a','#ff5a1f'][i]);return;
  case'magma':C(p.x,p.y,p.r+6,'rgba(255,90,31,.35)');C(p.x,p.y,p.r,'#5a1a10');g.strokeStyle='#ff9a3c';g.lineWidth=2;g.beginPath();g.moveTo(p.x-p.r*.5,p.y);g.lineTo(p.x,p.y-p.r*.3);g.lineTo(p.x+p.r*.4,p.y+p.r*.2);g.stroke();return;
  case'venom':C(p.x,p.y,p.r,'#7ac943');C(p.x-vx*p.r,p.y-vy*p.r,p.r*.6,'#9be15d');C(p.x-p.r*.3,p.y-p.r*.3,p.r*.3,'#e0ffc0');return;
  case'shadow':C(p.x,p.y,p.r+5+Math.sin(T*20)*2,'rgba(138,107,216,.45)');C(p.x,p.y,p.r,'#120626');C(p.x,p.y,p.r*.35,'#c9a8ff');return;
  case'water':g.save();g.translate(p.x,p.y);g.rotate(a);g.strokeStyle='#4fc3f7';g.lineWidth=10;g.beginPath();g.arc(-p.r*.6,0,p.r,-1.1,1.1);g.stroke();g.strokeStyle='#ffffff';g.lineWidth=3;g.beginPath();g.arc(-p.r*.3,0,p.r,-1,1);g.stroke();g.restore();if(Math.random()<.4)drop(p.x,p.y,'#a8e6ff');return;
  case'wind':g.strokeStyle='rgba(216,255,240,.9)';g.lineWidth=2.5;for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(p.x+vy*i*6,p.y-vx*i*6);g.lineTo(p.x-vx*22+vy*i*6,p.y-vy*22-vx*i*6);g.stroke()}C(p.x,p.y,p.r*.6,'#d8fff0');return;
  case'storm':g.strokeStyle='#e6d2ff';g.lineWidth=3;g.beginPath();g.moveTo(p.x,p.y);for(let i=1;i<=4;i++)g.lineTo(p.x-vx*i*8+(Math.random()-.5)*8,p.y-vy*i*8+(Math.random()-.5)*8);g.stroke();C(p.x,p.y,4,'#fff');return;
  case'cannon':{const pr=1-p.life/(p.l0||1),z=Math.sin(pr*Math.PI)*60;E(p.x,p.y+4,p.r,p.r*.4,'rgba(0,0,0,.25)');C(p.x,p.y-z,p.r,'#2a2a2a');C(p.x-3,p.y-z-3,3,'#777');return}}}
 switch(p.vis){
 case'bullet':C(p.x,p.y,p.r*.7,c);break;
 case'ball':C(p.x,p.y,p.r,'#2a2a2a');C(p.x-3,p.y-3,3,'#666');break;
 case'bolt':g.strokeStyle=c;g.lineWidth=4;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x-Math.cos(a)*26,p.y-Math.sin(a)*26);g.stroke();break;
 case'harpoon':g.save();g.translate(p.x,p.y);g.rotate(a);g.fillStyle='#8a8a8a';g.fillRect(-22,-2,24,4);tri(2,-6,12,0,2,6,'#cfd6dc');g.restore();break;
 case'wave':case'crescent':case'wind':if(p.el==='moon'&&Math.random()<.5)star(p.x+R(-10,10),p.y+R(-10,10),4,'#fff');if(p.el==='fire'&&Math.random()<.6)part(p.x,p.y,R(-30,30),R(-60,0),.35,'#ffb347',5);g.save();g.translate(p.x,p.y);g.rotate(a);g.strokeStyle=c;g.lineWidth=p.vis==='wave'?10:6;g.globalAlpha=.85;g.beginPath();g.arc(-p.r*.6,0,p.r,-1.1,1.1);g.stroke();g.globalAlpha=1;g.restore();break;
 case'shard':case'ice':g.save();g.translate(p.x,p.y);g.rotate(a);tri(14,0,-10,-6,-10,6,'#bfe9ff');g.restore();break;
 case'knife':g.save();g.translate(p.x,p.y);g.rotate(a);g.fillStyle='#cfd6dc';g.fillRect(-8,-1.5,14,3);g.restore();break;
 case'spit':C(p.x,p.y,p.r,'#9be15d');C(p.x-3,p.y-3,3,'#e0ffc0');break;
 case'fire':case'dfire':C(p.x,p.y,p.r+6,'rgba(255,60,30,.35)');C(p.x,p.y,p.r,'#e0412a');C(p.x,p.y,p.r*.5,'#ffd23a');break;
 case'spirit':C(p.x,p.y,p.r+5,'rgba(154,216,208,.3)');C(p.x,p.y,p.r,'#c8f0ea');break;
 case'bandage':case'vine':{const s=p.src;g.strokeStyle=p.vis==='vine'?'#4f7a3a':'#d8cfb0';g.lineWidth=4;g.beginPath();g.moveTo(s.x,s.y);g.lineTo(p.x,p.y);g.stroke();C(p.x,p.y,7,g.strokeStyle);break}
 case'thorn':C(p.x,p.y,p.r,'#a7c46a');C(p.x,p.y,p.r*.4,'#4f7a3a');break;
 case'boulder':C(p.x,p.y,p.r,'#bfe9ff');break;
 default:C(p.x,p.y,p.r+4,c+'55');C(p.x,p.y,p.r,c);C(p.x-p.r*.3,p.y-p.r*.3,p.r*.35,'rgba(255,255,255,.6)')}}

function drawWorld(){
 const zz=Z*cam.z;VX0=cam.x-W/2/zz;VX1=cam.x+W/2/zz;VY0=cam.y-H/2/zz;VY1=cam.y+H/2/zz;
 drawSea();for(const I of IS)drawIsland(I);for(const o of details)drawDetail(o);for(const d of decals)drawDecal(d);for(const o of decos)drawDeco(o);for(const L of LMS)drawLandmark(L);drawProps();drawQuestProps();drawSecrets();drawSeaWorld();
 if(arena){g.strokeStyle=`rgba(255,80,50,${.5+.25*Math.sin(T*5)})`;g.lineWidth=6;g.setLineDash([18,12]);g.beginPath();g.arc(arena.x,arena.y,arena.r,0,6.28);g.stroke();g.setLineDash([])}
 for(const z of zones)drawZone(z);for(const h of haz)drawHaz(h);for(const p of pfx){const k=p.t/p.dur;g.strokeStyle=p.col;g.lineWidth=3;g.globalAlpha=.7;g.beginPath();g.arc(p.x,p.y,p.r,0,6.28);g.stroke();g.globalAlpha=.2;C(p.x,p.y,p.r*k,p.col);g.globalAlpha=1}
 const L=[];for(const m of mobs)if(!m.dead&&m.act&&vis(m.x,m.y))L.push({y:m.y,f:()=>drawMob(m)});for(const n of npcs)L.push({y:n.y,f:()=>drawNpc(n)});
 L.push({y:P.y,f:drawP});L.push({y:boat.y,f:drawBoat});if(dragon)L.push({y:dragon.fly>.2?1e9:dragon.y,f:drawDragon});L.sort((a,b)=>a.y-b.y);for(const o of L)o.f();
 for(const p of proj)drawProj(p);
 for(const b of bolts){g.strokeStyle=b.col||'#e6d2ff';g.globalAlpha=b.l/.3;g.lineWidth=4;g.beginPath();g.moveTo(b.pts[0][0],b.pts[0][1]);for(let i=1;i<b.pts.length;i++){const[a1,b1]=b.pts[i-1],[a2,b2]=b.pts[i];for(let k=1;k<=4;k++){const t=k/4;g.lineTo(a1+(a2-a1)*t+(k<4?R(-12,12):0),b1+(b2-b1)*t+(k<4?R(-12,12):0))}}g.stroke();g.strokeStyle='#fff';g.lineWidth=1.5;g.stroke();g.globalAlpha=1}
 for(const b of beams){g.globalAlpha=b.l/b.m;if(b.el==='prism'){g.lineCap='round';RAINBOW.forEach((c,i)=>{g.strokeStyle=c;g.lineWidth=Math.max(2,b.w*2-i*b.w*.3);g.beginPath();g.moveTo(b.x1,b.y1);g.lineTo(b.x2,b.y2);g.stroke()});g.strokeStyle='#fff';g.lineWidth=b.w*.4;g.stroke();g.lineCap='butt';g.globalAlpha=1;continue}g.strokeStyle=b.col;g.lineWidth=b.w*2;g.lineCap='round';g.beginPath();g.moveTo(b.x1,b.y1);g.lineTo(b.x2,b.y2);g.stroke();g.strokeStyle='#fff';g.lineWidth=b.w*.6;g.stroke();g.lineWidth=2;g.beginPath();g.moveTo(b.x1,b.y1);for(let i=1;i<=12;i++)g.lineTo(b.x1+(b.x2-b.x1)*i/12+R(-b.w,b.w),b.y1+(b.y2-b.y1)*i/12+R(-b.w,b.w));g.stroke();g.lineCap='butt';g.globalAlpha=1}
 for(const o of fx)drawFx(o);drawGp();
 for(const r of rings){g.strokeStyle=r.c;g.globalAlpha=Math.max(0,r.l/r.m);g.lineWidth=6;g.beginPath();g.arc(r.x,r.y,r.r,0,6.28);g.stroke()}g.globalAlpha=1;
 for(const p of parts){if(!vis(p.x,p.y,20))continue;g.globalAlpha=Math.max(0,p.l/p.m);C(p.x,p.y,p.s*(.4+.6*p.l/p.m),p.c)}g.globalAlpha=1;
 drawGulls();
 for(const t of texts){g.globalAlpha=Math.min(1,t.l*2);label(t.x,t.y,t.s,t.c,t.sz)}g.globalAlpha=1;
 // next-island arrow while sailing
 {const G=nextGoal();if(G&&P.sail&&!cine){const a=Math.atan2(G.y-P.y,G.x-P.x),r=90;g.save();g.translate(P.x+Math.cos(a)*r,P.y+Math.sin(a)*r);g.rotate(a);g.fillStyle=G.low?'#e0413a':'#4fe0c8';g.strokeStyle='#06303a';g.lineWidth=2;g.beginPath();g.moveTo(16,0);g.lineTo(-8,-11);g.lineTo(-3,0);g.lineTo(-8,11);g.closePath();g.fill();g.stroke();g.restore();label(P.x+Math.cos(a)*(r+30),P.y+Math.sin(a)*(r+30),G.I.name,G.low?'#ff8a7a':'#4fe0c8',12)}}
 // quest arrow
 const q=trackedQ(),tg=qTarget(q);if(tg&&!P.dead&&!cine){const d=D(P.x,P.y,tg.x,tg.y);if(d>220){const a=Math.atan2(tg.y-P.y,tg.x-P.x),r=66+Math.sin(T*5)*4;g.save();g.translate(P.x+Math.cos(a)*r,P.y-4+Math.sin(a)*r);g.rotate(a);g.fillStyle='#f2c14e';g.strokeStyle='#2e1c0f';g.lineWidth=2;g.beginPath();g.moveTo(13,0);g.lineTo(-7,-9);g.lineTo(-3,0);g.lineTo(-7,9);g.closePath();g.fill();g.stroke();g.restore();
  if(d>900)label(P.x+Math.cos(a)*(r+26),P.y+Math.sin(a)*(r+26),Math.round(d/10)+' m','#f2c14e',11)}}}

/* ---------- HUD ---------- */
function bar(x,y,w,h,f,c,bg='rgba(0,0,0,.55)'){g.fillStyle=bg;rr(x,y,w,h,h/2);g.fill();if(f>0){g.fillStyle=c;rr(x,y,Math.max(h,w*Math.min(1,f)),h,h/2);g.fill()}}
function iconAt(x,y,r,id){const it=ITEMS[id];if(!it)return;C(x,y,r,'rgba(6,26,41,.9)');g.strokeStyle=RAR[it.rar].c;g.lineWidth=2.5;g.beginPath();g.arc(x,y,r,0,6.28);g.stroke();
 if(it.type==='fruit')drawFruit(x,y+2,r*.5,id);
 else if(it.type==='sword'){g.save();g.translate(x,y);g.rotate(-.8);g.fillStyle=it.col;g.fillRect(-r*.15,-r*.75,r*.3,r*1.1);g.fillStyle='#f2c14e';g.fillRect(-r*.35,r*.3,r*.7,r*.15);g.fillStyle='#4a2a14';g.fillRect(-r*.1,r*.45,r*.2,r*.3);g.restore()}
 else if(it.type==='gun'){g.fillStyle=it.col;g.fillRect(x-r*.55,y-r*.25,r*1.1,r*.3);g.fillStyle='#4a2a14';g.fillRect(x-r*.5,y,r*.3,r*.5)}
 else{C(x,y,r*.45,it.col);for(let i=0;i<4;i++)C(x-r*.33+i*r*.22,y-r*.35,r*.12,it.col);g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=1.5;g.beginPath();g.arc(x,y,r*.45,0,6.28);g.stroke()}}
function compass(sm){const G=nextGoal();if(!G)return 0;const a=Math.atan2(G.y-P.y,G.x-P.x),dist=D(P.x,P.y,G.x,G.y);
 const ds=dist>1000?(dist/1000).toFixed(1)+' km':Math.round(dist/10)*10+' m';let t1=G.here?`Next: beat the boss of ${G.I.name} (Lv ${G.blv})  ·  ${ds}`:`Next: sail to ${G.I.name} (Lv ${G.I.min}+)  ·  ${ds}`;if(sm)t1=G.here?`${G.I.name} · Boss Lv ${G.blv} · ${ds}`:`${G.I.name} · Lv ${G.I.min}+ · ${ds}`;if(G.t1)t1=G.t1.replace('{d}',ds);if(typeof trStr==='function')t1=trStr(t1);
 g.font='800 13px Nunito,sans-serif';const fit=(s,mw)=>{if(g.measureText(s).width<=mw)return s;while(s.length>4&&g.measureText(s+'…').width>mw)s=s.slice(0,-1);return s+'…'};const w=Math.min(sm?W-30-(sm?52:70)*2:300,Math.max(g.measureText(t1).width,g.measureText(G.what).width)+80),x=10,y=touch?98:12,h=46;
 g.fillStyle='rgba(6,26,41,.85)';rr(x,y,w,h,12);g.fill();g.strokeStyle=G.low?'#ff6b5b':'#f2c14e';g.lineWidth=2;g.stroke();
 const cx=x+26,cy=y+23;C(cx,cy,18,'#f6ead0');g.strokeStyle='#2e1c0f';g.lineWidth=1.5;g.beginPath();g.arc(cx,cy,18,0,6.28);g.stroke();
 g.fillStyle='#b8402a';g.font='800 9px Nunito,sans-serif';g.textAlign='center';g.fillText('N',cx,cy-9);g.fillStyle='#2e1c0f';g.fillText('S',cx,cy+15);g.fillText('E',cx+12,cy+3);g.fillText('W',cx-12,cy+3);
 g.save();g.translate(cx,cy);g.rotate(a);g.fillStyle=G.low?'#e0413a':'#c9932a';g.beginPath();g.moveTo(15,0);g.lineTo(-4,-5);g.lineTo(-4,5);g.fill();g.fillStyle='#6b7680';g.beginPath();g.moveTo(-12,0);g.lineTo(-4,-4);g.lineTo(-4,4);g.fill();g.restore();C(cx,cy,2.5,'#2e1c0f');
 g.textAlign='left';g.font='800 13px Nunito,sans-serif';g.fillStyle=G.low?'#ff8a7a':'#f2c14e';g.fillText(fit(t1,w-62),x+54,y+20);g.font='600 12px Nunito,sans-serif';g.fillStyle='#f6ead0';g.fillText(fit(G.what,w-62),x+54,y+37);
 return h+6}
function compassX(w){const mr=W<640?52:70,x0=272,x1=W-mr*2-36;return Math.max(x0,Math.min((W-w)/2,x1-w))}
function bossBarRect(){const sm=W<640;if(sm)return{x:10,w:W-20,y:150};const mr=70,x0=272,x1=W-mr*2-36,w=Math.min(460,x1-x0);return{x:Math.max(x0,Math.min((W-w)/2,x1-w)),w,y:66}}
function hud(){g.textAlign='left';const sm=W<640;const cH=cine?0:compass(sm);
 if(touch){
 g.fillStyle='rgba(6,26,41,.82)';rr(10,10,250,80,14);g.fill();g.strokeStyle='#f2c14e66';g.lineWidth=2;g.stroke();
 C(42,48,24,'#f2c14e');g.fillStyle='#2e1c0f';g.textAlign='center';g.font='800 10px Nunito,sans-serif';g.fillText('LV',42,38);g.font='800 19px Nunito,sans-serif';g.fillText(save.lv,42,59);if(save.lv>=LVCAP){g.fillStyle='#e0413a';rr(26,64,32,14,7);g.fill();g.strokeStyle='#ffd23a';g.lineWidth=1.5;g.stroke();g.fillStyle='#fff';g.font='900 9px Nunito,sans-serif';g.fillText('MAX',42,74.5)}
 const mh=maxHp();bar(74,16,176,15,P.hp/mh,P.hp/mh<.3?'#ff4b3a':'#3fcf5a');g.font='800 11px Nunito,sans-serif';g.fillStyle='#fff';g.fillText(`${Math.ceil(P.hp)} / ${mh}`,162,27.5);
 if(typeof enMax==='function'){const em=enMax();bar(74,35,176,9,Math.max(0,P.en||0)/em,(P.enLow>0&&Math.sin(T*30)>0)?'#ff6b5b':'#3aa8ff');g.font='800 8px Nunito,sans-serif';g.fillStyle='#fff';g.fillText(`${Math.floor(P.en||0)} / ${em}`,162,42.5)}
 bar(74,48,176,4,save.lv>=LVCAP?1:Math.min(1,save.xp/need(save.lv)),'#f2c14e');
 C(82,68,7,'#f2c14e');C(82,68,3.5,'#c9932a');g.textAlign='left';g.font='800 14px Nunito,sans-serif';g.fillStyle='#f6ead0';g.fillText(save.coins.toLocaleString(),94,73);
 const px=178,pc=typeof potSel==='function'?POTS[potSel()]:null;g.fillStyle=pc?pc.col:'#e0413a';rr(px-6,61,12,13,4);g.fill();g.fillStyle='#f6ead0';g.fillRect(px-3,56,6,5);g.fillText('× '+(pc?potCount():save.pot),px+12,73);
 if(P.poi||P.burn||P.slow>0||P.armor>0){let sx=268;for(const[on,c,t]of[[P.poi,'#9be15d','Poison'],[P.burn,'#ff7a2a','Burn'],[P.slow>0,'#7fd8ff','Slow'],[P.armor>0,'#cfd6dc','Armor']])if(on){g.fillStyle=c;rr(sx,14,56,18,9);g.fill();g.fillStyle='#14161a';g.font='800 11px Nunito,sans-serif';g.textAlign='center';g.fillText(t,sx+28,27);g.textAlign='left';sx+=60}}
 {const on=inCombat(),ix=240,iy=68;C(ix,iy,11,on?'#a32a1f':'#1f4a36');g.strokeStyle=on?'#ffd0c8':'#7dff8a';g.lineWidth=2.2;g.lineCap='round';g.beginPath();g.moveTo(ix-5,iy-5);g.lineTo(ix+5,iy+5);g.moveTo(ix+5,iy-5);g.lineTo(ix-5,iy+5);g.stroke();g.lineCap='butt';
   if(on){g.strokeStyle='#ff6b5b';g.lineWidth=2.5;g.beginPath();g.arc(ix,iy,13,-1.57,-1.57+6.283*P.combatT/COMBAT_TIME);g.stroke()}}
 }else hudPanelPC();
 let y=(touch?98:12)+cH;if(sm&&!cine&&((dragon&&dragon.awake&&!dragon.dead)||(arena&&arena.m&&!arena.m.dead)))y=Math.max(y,218);
 {const pa=typeof perkAvail==='function'?perkAvail():0;if(false&&(save.pts>0||pa>0)){const s=[save.pts>0?`+${save.pts} stat (P)`:'',pa>0?`+${pa} perk (U)`:''].filter(Boolean).join('  ·  ');g.font='800 12px Nunito,sans-serif';const w=g.measureText(s).width+24;g.fillStyle=`rgba(242,193,78,${.88+.12*Math.sin(T*4)})`;rr(10,y,w,22,11);g.fill();g.fillStyle='#2e1c0f';g.fillText(s,22,y+15);y+=30}}
 // quest tracker
 const acts=(typeof bhActs==='function'?bhActs():[]).concat(Q.filter(q=>save.q[q.id]==='act'));if(acts.length){const tq=trackedQ();const lines=[tq,...acts.filter(q=>q!==tq)].filter(Boolean).slice(0,sm?1:3);
  lines.forEach((q,i)=>{const pr=qHint(q),main=i===0,cw=sm?Math.min(250,W-24):250;g.font=`800 ${main?12:11}px Nunito,sans-serif`;const t1=(q.main?'★ ':'')+q.name,h=main?50:24;
    g.fillStyle=main?'rgba(6,26,41,.85)':'rgba(6,26,41,.6)';rr(10,y,cw,h,10);g.fill();if(main){g.strokeStyle='#f2c14e55';g.lineWidth=1.5;g.stroke()}
    const fit=(t,mw)=>{if(g.measureText(t).width<=mw)return t;while(t.length>3&&g.measureText(t+'…').width>mw)t=t.slice(0,-1);return t+'…'};
    g.fillStyle=main?'#f2c14e':'#cfd6dc';g.fillText(fit(t1,cw-20),20,y+(main?17:16));
    if(main){g.font='600 11px Nunito,sans-serif';g.fillStyle='#f6ead0';g.fillText(fit(pr,cw-20),20,y+32);const n=q.n||1,pg=Math.min(1,(typeof qProg==='function'?qProg(q):0)/n);g.fillStyle='#0008';rr(20,y+38,cw-20,5,3);g.fill();g.fillStyle='#f2c14e';rr(20,y+38,(cw-20)*pg,5,3);g.fill()}
    y+=h+6})}
  HUDQY=y;
  // boss bar
 let B=null;if(dragon&&dragon.awake&&!dragon.dead)B=dragon;else if(arena&&arena.m&&!arena.m.dead)B=arena.m;
 if(B&&!cine){const bb=bossBarRect(),w=bb.w,x=bb.x,by=bb.y;g.fillStyle='rgba(6,26,41,.85)';rr(x,by,w,42,10);g.fill();
  label(x+w/2,by+16,`${B.n}${B.isDragon?' — phase '+B.phase:B.phase2?' — enraged':''}`,'#f2c14e',13);bar(x+10,by+24,w-20,11,B.hp/B.max,B.isDragon?'#ff5a36':'#c94a2a');{const dl=B.isDragon?dropLine({t:'dragon'}):B.multi?dropLine({t:'shade1'}):B.t?dropLine(B):'';if(dl){g.font='700 11px Nunito,sans-serif';const tw=Math.min(W-20,g.measureText(dl).width+20);g.fillStyle='rgba(6,26,41,.8)';rr(x+w/2-tw/2,by+44,tw,18,8);g.fill();label(x+w/2,by+57,dl,'#ffd98a',11)}}}
 // minimap
 const mr=sm?52:70,mx=W-mr-12,my=mr+12,sc=mr/2600;g.save();g.beginPath();g.arc(mx,my,mr,0,6.28);g.fillStyle='rgba(20,80,110,.92)';g.fill();g.clip();
 for(const I of IS){if(I.raid)continue;const kn=save.disc[I.id];if(!kn&&I.secret)continue;if(Math.abs(I.c[0]-P.x)>mr/sc+3000||Math.abs(I.c[1]-P.y)>mr/sc+3000)continue;if(!kn){g.fillStyle='rgba(225,215,180,.45)';for(const s of I.S){g.beginPath();g.ellipse(mx+(s[0]-P.x)*sc,my+(s[1]-P.y)*sc,s[2]*sc,s[3]*sc,0,0,6.28);g.fill()}continue}g.fillStyle=I.grass;for(const s of I.S){g.beginPath();g.ellipse(mx+(s[0]-P.x)*sc,my+(s[1]-P.y)*sc,s[2]*sc,s[3]*sc,0,0,6.28);g.fill()}}
 const tg=qTarget(trackedQ());if(tg){const tx=cl(mx+(tg.x-P.x)*sc,mx-mr+6,mx+mr-6),ty=cl(my+(tg.y-P.y)*sc,my-mr+6,my+mr-6);C(tx,ty,4,'#f2c14e')}
 sonarMap(mx,my,mr,sc);{const G=nextGoal();if(G){const tx=cl(mx+(G.x-P.x)*sc,mx-mr+6,mx+mr-6),ty=cl(my+(G.y-P.y)*sc,my-mr+6,my+mr-6);g.strokeStyle='#fff';g.lineWidth=2;C(tx,ty,5,G.low?'#e0413a':'#4fe0c8');g.beginPath();g.arc(tx,ty,5,0,6.28);g.stroke()}}if(!P.sail)C(mx+(boat.x-P.x)*sc,my+(boat.y-P.y)*sc,3,'#8a5530');g.restore();g.strokeStyle='#f2c14e';g.lineWidth=2;g.beginPath();g.arc(mx,my,mr,0,6.28);g.stroke();
 g.save();g.translate(mx,my);g.rotate(P.sail?boat.a:P.face);g.fillStyle='#fff';g.beginPath();g.moveTo(7,0);g.lineTo(-5,-5);g.lineTo(-5,5);g.fill();g.restore();
 const here=landAt(P.x,P.y);label(mx,my+mr+16,here?here.name:P.sail?'Open sea':'',  '#f6ead0',12);
 // hotbar
 if(!P.sail||['gun','fruit'].includes(SLOTS[save.slot])){const n=4,sz=sm?46:56,gap=8,tw=n*sz+(n-1)*gap,hx=touch?14:(W-tw)/2,hy=touch?H-sz-14:H-sz-14;HBR={hx,hy,sz,gap,on:(!touch||W>500),k:typeof HUS!=="undefined"&&HUS||1};
  if(!touch||W>500)for(let i=0;i<4;i++){const x=hx+i*(sz+gap),id=save.eq[SLOTS[i]];g.fillStyle=i===save.slot?'rgba(242,193,78,.95)':'rgba(6,26,41,.8)';rr(x,hy,sz,sz,10);g.fill();
   if(id)iconAt(x+sz/2,hy+sz/2,sz*.36,id);else{g.fillStyle='#ffffff44';g.font='800 10px Nunito,sans-serif';g.textAlign='center';g.fillText('empty',x+sz/2,hy+sz/2+4)}
   if(!touch){label(x+8,hy+12,String(i+1),'#fff',11);label(x+sz/2,hy-6,(typeof L==='function'?({style:L('Melee','近戰'),fruit:L('Fruit','果實'),sword:L('Sword','劍'),gun:L('Gun','槍')}):{style:'Melee',fruit:'Fruit',sword:'Sword',gun:'Gun'})[SLOTS[i]],i===save.slot?'#f2c14e':'#cfd6dc',9)}}
  const id=curItem();if(id&&!touch){const it=ITEMS[id],sw=sm?190:224,rh=44,gp=6;const fly=(typeof hudF==='function'&&hudF(id))||(FLY[id]&&save.eq.fruit===id&&!(P.form&&P.form.fly)?FLY[id]:null),n=it.sk.length+(fly?1:0),sx=W-sw-16,SY0=H-16-n*(rh+gp)+gp;
   const row=(y,key,name,status,lock,cdf,col,act)=>{g.fillStyle=act?'rgba(60,40,10,.92)':'rgba(6,26,41,.88)';rr(sx,y,sw,rh,8);g.fill();g.strokeStyle=lock?'rgba(255,255,255,.08)':'rgba(242,193,78,.35)';g.lineWidth=1.2;g.stroke();
    g.fillStyle=lock?'#3a3f46':col;rr(sx+7,y+7,30,30,7);g.fill();g.fillStyle=lock?'#8a8a8a':'#14161a';g.textAlign='center';g.font='900 15px Nunito,sans-serif';g.fillText(key,sx+22,y+27);
    g.textAlign='left';g.font='800 14px Nunito,sans-serif';g.fillStyle=lock?'#8a8a8a':'#f6ead0';const fit=(t,mw)=>{if(g.measureText(t).width<=mw)return t;while(t.length>3&&g.measureText(t+'…').width>mw)t=t.slice(0,-1);return t+'…'};g.fillText(fit(name,sw-110),sx+46,y+19);
    g.font='700 11px Nunito,sans-serif';g.fillStyle=lock?'#8a8a8a':cdf>0?'#cfd6dc':'#7dff8a';g.fillText(fit(status,sw-56),sx+46,y+35);
    g.fillStyle='rgba(0,0,0,.45)';rr(sx+sw-58,y+rh/2-4,48,8,4);g.fill();g.fillStyle=lock?'#555':cdf>0?'#f2c14e':'#7dff8a';rr(sx+sw-58,y+rh/2-4,48*(cdf>0?1-cdf:1),8,4);g.fill()};
   it.sk.forEach((s,i)=>{const lock=skLocked(id,s),cd=Math.max(0,(P.cd[id+i]||0)-T);row(SY0+i*(rh+gp),'ZXCV'[i],s.n,lock?lockText(s):cd>0?cd.toFixed(1)+'s':(typeof L==='function'?L('Ready','就緒'):'Ready'),lock,cd>0?cd/s.cd:0,it.col,0)});
   if(fly){const lock=fly.form?false:flyLocked(id),cd=Math.max(0,(P.cd[fly.form?fly.key:'fly'+id]||0)-T);row(SY0+it.sk.length*(rh+gp),'F',fly.n,lock?'Mastery '+fly.m:P.fly?(fly.dur?P.fly.t.toFixed(1)+'s left':'Flying · F to land'):cd>0?cd.toFixed(1)+'s':'Ready ✈',lock,P.fly&&fly.dur?1-Math.max(0,P.fly.t/fly.dur):cd>0?cd/fly.cd:0,'#f6ead0',!!P.fly)}
   if(typeof drawMastBar==='function')drawMastBar(sx+sw/2,SY0-36,id,sw)}}
 // prompt
 if(P.near&&!touch&&!cine){const s='E  ·  '+P.near.label;g.font='800 15px Nunito,sans-serif';const w=g.measureText(s).width+30,py=H-(P.sail?80:190);g.fillStyle='rgba(242,193,78,.95)';rr(W/2-w/2,py,w,34,17);g.fill();g.fillStyle='#2e1c0f';g.textAlign='center';g.fillText(s,W/2,py+22)}
 drawEventHud();drawSeaHud();
 if(banT>0&&!cine){const a=Math.min(1,banT*2,(3.4-banT)*4);g.globalAlpha=a;const by=((dragon&&dragon.awake&&!dragon.dead)||(arena&&arena.m&&!arena.m.dead))?H*.42:H*.3;label(W/2,by,banA,'#f2c14e',sm?28:40,"'Pirata One',serif",400);wrapLabel(W/2,by+28,banB,'#f6ead0',sm?13:15,W-30);g.globalAlpha=1}
 if(callout){const k=callout.t/1.4,a=Math.min(1,callout.t*3,(1.4-callout.t)*8),sc=1+Math.max(0,(k-.8))*2;g.globalAlpha=a;g.save();g.translate(W/2,H*.4);g.scale(sc,sc);label(0,0,callout.n.toUpperCase(),callout.col,W<600?34:52,"'Pirata One',serif",400);g.restore();g.globalAlpha=1}
 hover();
 if(joy.on){g.globalAlpha=.5;g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.arc(joy.ox,joy.oy,52,0,6.28);g.stroke();C(joy.ox+joy.dx*52,joy.oy+joy.dy*52,24,'#f6ead0');g.globalAlpha=1}
 g.textAlign='left'}
function wrapLabel(x,y,s,c,sz,mw){g.font=`800 ${sz}px Nunito,sans-serif`;const words=s.split(' ');let line='',ly=y;for(const w of words){const t=line?line+' '+w:w;if(g.measureText(t).width>mw&&line){label(x,ly,line,c,sz);line=w;ly+=sz+4}else line=t}label(x,ly,line,c,sz)}
function hover(){if(touch||P.sail||cine||isOpen()||inCombat())return;const zz=Z*cam.z,wx2=cam.x+(mouse.x-W/2)/zz,wy2=cam.y+(mouse.y-H/2)/zz;let m=null;for(const q of mobs)if(!q.dead&&q.act&&!q.under&&D(wx2,wy2,q.x,q.y)<q.r+10){m=q;break}
 if(!m&&dragon&&!dragon.dead&&D(wx2,wy2,dragon.x,dragon.y)<dragon.r){m=dragon}if(!m)return;
 const lines=[[`Lv ${m.lv} ${m.elite?'Elite ':''}${m.n}`,m.elite?'#ffd23a':'#f2c14e','800 14px'],[`HP ${Math.ceil(m.hp).toLocaleString()} / ${m.max.toLocaleString()} · hits for ~${m.dmg}`,'#f6ead0','600 12px']];
 const ab=m.isDragon?'Fire breath, fireball volleys, dive bombs, meteor rain. Gets stronger at 66% and 33% HP.':m.e.ab;if(ab)lines.push([ab,'#cfd6dc','600 12px']);{const dl=m.isDragon?dropLine({t:'dragon'}):dropLine(m);if(dl)lines.push([dl,'#ffd98a','700 12px'])}if(m.e&&m.e.drop)lines.push(['Drops: '+MAT[m.e.drop]+' (during its quest)','#9be15d','600 12px']);if(m.elite)lines.push(['Elite: 3× HP, stronger, better loot','#ffd23a','600 12px']);
 let w=0;for(const[s,,f2]of lines){g.font=f2+' Nunito,sans-serif';w=Math.max(w,g.measureText(s).width)}w=Math.min(w+20,360);const h=lines.length*18+12;let x=mouse.x+18,y=mouse.y+18;if(x+w>W-8)x=mouse.x-w-12;if(y+h>H-8)y=mouse.y-h-12;
 g.fillStyle='rgba(6,26,41,.92)';rr(x,y,w,h,8);g.fill();g.strokeStyle='#f2c14e88';g.lineWidth=1.5;g.stroke();g.textAlign='left';lines.forEach(([s,c,f2],i)=>{g.font=f2+' Nunito,sans-serif';g.fillStyle=c;let t=s;while(g.measureText(t).width>w-20&&t.length>4)t=t.slice(0,-2);if(t!==s)t+='…';g.fillText(t,x+10,y+20+i*18)})}
function drawCine(){if(!cine)return;if(cine.k==='ult'){if(cine.kind==='supernova')drawSupernovaCine();else if(cine.kind==='leviathan')drawLevCine();else drawUltCine();return}const t=cine.t,dur=cine.dur,k=Math.min(1,t*3,(dur-t)*3),bh=H*.12*k;g.fillStyle='#000';g.fillRect(0,0,W,bh);g.fillRect(0,H-bh,W,bh);
 if(cine.k==='intro'&&t>1&&t<dur-.3){const a=Math.min(1,(t-1)*3,(dur-.3-t)*4);g.globalAlpha=a;const y=H-bh-40;g.fillStyle='rgba(6,26,41,.7)';g.fillRect(0,y-46,W,70);
  label(W/2+(1-a)*-60,y,cine.title.toUpperCase(),'#f2c14e',W<600?30:46,"'Pirata One',serif",400);label(W/2,y+20,cine.sub,'#f6ead0',14);g.globalAlpha=1}}

/* v145: Blox Fruits–style player panel at the bottom left (computer) */
function hudPanelPC(){const Lx=typeof L==='function'?L:(a)=>a,w=380,h=104,x=12,y=H-h-12,mh=maxHp();
 g.fillStyle='rgba(6,26,41,.86)';rr(x,y,w,h,10);g.fill();g.strokeStyle='#f2c14e55';g.lineWidth=1.5;g.stroke();
 g.textAlign='left';g.font='900 20px Nunito,sans-serif';g.fillStyle='#f2c14e';g.fillText(`${Lx('Lv.','等級')} ${save.lv}${save.lv>=LVCAP?' MAX':''}`,x+12,y+25);
 const xf=save.lv>=LVCAP?1:Math.min(1,save.xp/need(save.lv));g.fillStyle='rgba(0,0,0,.5)';rr(x+118,y+13,w-130,9,4);g.fill();g.fillStyle='#f2c14e';rr(x+118,y+13,(w-130)*xf,9,4);g.fill();
 bar(x+12,y+35,w-24,28,P.hp/mh,P.hp/mh<.3?'#ff4b3a':'#3fcf5a');g.textAlign='center';g.font='900 16px Nunito,sans-serif';g.fillStyle='#fff';g.fillText(`${Math.ceil(P.hp)} / ${mh}`,x+w/2,y+55);
 if(typeof enMax==='function'){const em=enMax();bar(x+12,y+70,w-24,20,Math.max(0,P.en||0)/em,(P.enLow>0&&Math.sin(T*30)>0)?'#ff6b5b':'#3aa8ff');g.font='800 13px Nunito,sans-serif';g.fillStyle='#fff';g.fillText(`${Math.floor(P.en||0)} / ${em}`,x+w/2,y+85)}
 /* money, shards, potions and combat state just above the panel */
 let rx=x,ry=y-32;const pill=(draw,wd)=>{g.fillStyle='rgba(6,26,41,.82)';rr(rx,ry,wd,24,12);g.fill();draw(rx);rx+=wd+6};
 g.font='800 13px Nunito,sans-serif';const ct=save.coins.toLocaleString();pill(px=>{C(px+13,ry+12,7,'#f2c14e');C(px+13,ry+12,3.5,'#c9932a');g.textAlign='left';g.fillStyle='#f6ead0';g.fillText(ct,px+25,ry+17)},g.measureText(ct).width+34);
 if((save.ash||0)>0){const t='💠 '+save.ash;pill(px=>{g.textAlign='left';g.fillStyle='#c8b8ff';g.fillText(t,px+9,ry+17)},g.measureText(t).width+18)}
 {const pc=typeof potSel==='function'?POTS[potSel()]:null,t='× '+(pc?potCount():save.pot);pill(px=>{g.fillStyle=pc?pc.col:'#e0413a';rr(px+8,ry+7,10,12,3);g.fill();g.fillStyle='#f6ead0';g.fillRect(px+10,ry+3,6,4);g.textAlign='left';g.fillText(t,px+23,ry+17)},g.measureText(t).width+32)}
 {const on=inCombat();pill(px=>{const ix=px+12,iy=ry+12;g.strokeStyle=on?'#ff6b5b':'#7dff8a';g.lineWidth=2.2;g.lineCap='round';g.beginPath();g.moveTo(ix-4,iy-4);g.lineTo(ix+4,iy+4);g.moveTo(ix+4,iy-4);g.lineTo(ix-4,iy+4);g.stroke();g.lineCap='butt';if(on){g.lineWidth=2;g.beginPath();g.arc(ix,iy,9,-1.57,-1.57+6.283*P.combatT/COMBAT_TIME);g.stroke()}},24)}
 HUDPX=rx;HUDPY=ry;
 if(P.poi||P.burn||P.slow>0||P.armor>0){let sx=x;for(const[on,c,t]of[[P.poi,'#9be15d','Poison'],[P.burn,'#ff7a2a','Burn'],[P.slow>0,'#7fd8ff','Slow'],[P.armor>0,'#cfd6dc','Armor']])if(on){g.fillStyle=c;rr(sx,ry-24,56,18,9);g.fill();g.fillStyle='#14161a';g.font='800 11px Nunito,sans-serif';g.textAlign='center';g.fillText(t,sx+28,ry-11);g.textAlign='left';sx+=60}}
 g.textAlign='left'}
let HUDPX=0,HUDPY=0,HUDQY=0;
