/* Dragon Sea — v116: the castle's own demons after your first clear, and the hidden 9th room */
const CS2=[
 {k:'twins',n:'Paper Lantern Twins',z:'紙燈雙魂',ti:'Two Lights, One Soul',zt:'雙燈一魂',col:'#ffb05a'},
 {k:'drum',n:'The Drum Ogre',z:'太鼓鬼',ti:'Thunder of the Lower Hall',zt:'下層大廳的雷鳴',col:'#e05a3a'},
 {k:'spider',n:'Silk Spider Lady',z:'絹絲蜘蛛姬',ti:'Weaver of the Rafters',zt:'樑上的織網者',col:'#d0c8ff'},
 {k:'monk',n:'Mirror Monk',z:'鏡之僧',ti:'Only One Is Real',zt:'只有一個是真的',col:'#9fe8ff'},
 {k:'serpent',n:'Tatami Serpent',z:'榻榻米大蛇',ti:'It Swims Under the Floor',zt:'在地板下游動',col:'#8fd06a'},
 {k:'bell',n:'Bell Tower Golem',z:'鐘樓石像',ti:'Its Toll Breaks Bones',zt:'鐘聲震碎骨頭',col:'#d8b060'},
 {k:'puppet',n:'Shadow Puppeteer',z:'影之傀儡師',ti:'Pulls Every String',zt:'操控每一條線',col:'#b07aff'},
 {k:'shogun',n:'The Crimson Shogun',z:'赤血將軍',ti:'Lord of the Endless Castle',zt:'無盡城之主',col:'#ff3a4a'}];
const CS_TITLES={};
const CS9={k:'eclipse',n:'The Eclipse Warden',z:'蝕日守衛',ti:'Keeper of the Hidden Sun',zt:'隱藏太陽的守護者',col:'#ffb020'};
/* who fights in each room */
{const _go=CMD.csGo;CMD.csGo=function(){_go.apply(this,arguments);if(CR&&CR.round===0&&CR.cus===undefined){CR.cus=!!save.csClear;CR.r9=!!(save.own.includes('spiritblade')&&!save.sunU&&(save.csPost||0)>=2);if(CR.r9)after(3,()=>{if(CR)banner(L('🌑 Something stirs deeper in the castle…','🌑 城的更深處有東西在動……'),L('A 9th room is waiting this time','這次有第 9 間在等你'))})}}}
{const _cs=csSpawn;csSpawn=function(){if(!CR)return;const r=CR.round,d=r>=8?CS9:CR.cus?CS2[r]:null;if(!d)return _cs.apply(this,arguments);
 const o=CS_BOSS[r],on=CS_NAMES[d.k];CS_BOSS[r]=d.k;CS_NAMES[d.k]=L(d.n,d.z);CS_TITLES[d.k]=L(d.ti,d.zt);try{_cs.apply(this,arguments)}finally{if(r>=8)CS_BOSS.length=8;else CS_BOSS[r]=o;if(on===undefined)delete CS_NAMES[d.k]}
 const m=CR.m;if(!m)return;m.cd2=d.k;m.e.title=L(d.ti,d.zt);m.r=d.k==='bell'||d.k==='drum'||d.k==='shogun'?58:48;m.col2=d.col;m.ai={t:2.2,k:0};if(r>=8){m.hp=Math.round(m.hp*1.25);m.max=m.hp}
 doCallout(m.n.toUpperCase(),d.col)}}
/* room 9 and the Sun unlock */
{const _ce=csEnd;csEnd=function(win){const c=CR;if(win&&c&&c.r9&&!c.r9done){c.r9done=1;c.wait=6;banner(L('🌑 A ninth door opens…','🌑 第九道門打開了……'),L('The Eclipse Warden is coming','蝕日守衛要來了'));flash=.5;shake=14;return}
 if(win&&c){if(save.csClear)save.csPost=(save.csPost||0)+1;if(c.r9won)sunUnlock()}return _ce.apply(this,arguments)}}
{const _u=update;update=function(dt){_u(dt);try{if(CR&&CR.r9done&&!CR.m&&!CR.r9sp&&!P.dead){CR.wait-=dt;if(CR.wait<=0){CR.r9sp=1;csSpawn()}}}catch(e){console.warn(e)}}}
{const _k=kill;kill=function(m){const was=m&&m.dead;if(CR&&m&&m===CR.m&&m.cd2==='eclipse'&&!was)CR.r9won=1;_k.apply(this,arguments);try{if(m&&m.cd2&&!was&&m.dead)for(const q of mobs)if(q.pup&&!q.dead){q.dead=1;burst(q.x,q.y,'#b07aff',12,1)}}catch(e){}}}
/* gate: show Sun progress */
{const _sg=showGate;showGate=function(){_sg.apply(this,arguments);try{const a=pn.querySelector('.acts');if(!a)return;const h=[];
 if(save.csClear)h.push(`<div class="row"><div><b>👹 ${L('The castle\u2019s own demons','城中真正的惡魔')}</b><small>${L('After your first clear, every run has 8 new castle demons.','第一次通關後，每次都會遇到 8 個新的城中惡魔。')}</small></div></div>`);
 if(save.own.includes('spiritblade'))h.push(`<div class="row" style="border-color:#ffb020"><div><b>☀️ ${L('Sun element','太陽屬性')}</b><small>${save.sunU?L('✅ Unlocked','✅ 已解鎖'):sunProg()+' · '+L('clear 3 more times; the 3rd run has a hidden 9th room','再通關 3 次；第 3 次會有隱藏的第 9 間')}</small></div></div>`);
 a.insertAdjacentHTML('beforebegin',h.join(''))}catch(e){}}}

/* ================= the demons ================= */
const cs2W=(x,y,r,w,dm,col,eff,o)=>hz(Object.assign({k:'c',x,y,r,warn:w,dmg:dm,col,eff},o||{}));
const cs2Line=(x0,y0,a,n,step,r,w0,dw,dm,col,eff)=>{for(let q=1;q<=n;q++)cs2W(x0+Math.cos(a)*q*step,y0+Math.sin(a)*q*step*.72,r,w0+q*dw,dm,col,eff)};
const cs2Ring=(x,y,rad,n,r,w,dm,col,off,eff)=>{for(let i=0;i<n;i++){const b=i/n*6.283+(off||0);cs2W(x+Math.cos(b)*rad,y+Math.sin(b)*rad*.72,r,w,dm,col,eff)}};
const cs2Blink=(m,x,y)=>{burst(m.x,m.y,m.col2||'#fff',14,1);const[cx,cy]=[CSC.x,CSC.y],d=D(x,y,cx,cy);if(d>520){x=cx+(x-cx)/d*520;y=cy+(y-cy)/d*520}m.x=x;m.y=y;burst(x,y,m.col2||'#fff',14,1)};
const CS2AI={
 twins(m,k,ph,dm){if(k===0){for(let i=0;i<8+ph*3;i++)cs2W(P.x+R(-230,230),P.y+R(-170,170),46,.9,dm,'#ffb05a',0,{met:'ball'})}
  else if(k===1){const a=R(0,6.28);cs2Blink(m,P.x+Math.cos(a)*240,P.y+Math.sin(a)*170);cs2Ring(m.x,m.y,170,14,44,.85,dm,'#ffd27a')}
  else{for(const a of[0,Math.PI/2,Math.PI,Math.PI*1.5])cs2Line(m.x,m.y,a+(ph>1?.4:0),7,70,36,.5,.07,dm,'#ff8a3a');if(ph>2)for(const a of[.78,2.36,3.93,5.5])cs2Line(m.x,m.y,a,6,70,34,.8,.07,dm,'#ff8a3a')}},
 drum(m,k,ph,dm){if(k===0){for(let r=1;r<=3+ph;r++)after(r*.32,()=>{if(!m.dead){cs2Ring(m.x,m.y,r*95,8+r*4,40,.35,dm,'#e05a3a',r*.3);shake=Math.max(shake,5)}})}
  else if(k===1){const x=P.x,y=P.y;cs2W(x,y,150,1.1,dm*1.7,'#ff5a2a');after(1.1,()=>{if(!m.dead){m.x=x;m.y=y-20}})}
  else{for(let i=0;i<3;i++)after(i*.5,()=>{if(!m.dead)cs2Line(m.x,m.y,Math.atan2(P.y-m.y,P.x-m.x),8,64,40,.45,.05,dm,'#ff7a4a')})}},
 spider(m,k,ph,dm){const sl={slow:2.2};if(k===0){const a0=Math.atan2(P.y-m.y,P.x-m.x);for(let j=-2;j<=2;j++)cs2Line(m.x,m.y,a0+j*.3,8,64,30,.55,.05,dm*.8,'#d0c8ff',sl)}
  else if(k===1){cs2Ring(P.x,P.y,170,16,38,1.1,dm,'#e8e0ff',0,sl);cs2W(P.x,P.y,60,1.4,dm*1.2,'#b0a0ff')}
  else{const x=P.x,y=P.y;cs2W(x,y,120,.9,dm*1.5,'#c8b8ff');after(.9,()=>{if(!m.dead)cs2Blink(m,x,y-20)});if(ph>1)after(1.2,()=>{if(!m.dead)cs2Ring(x,y,120,10,36,.6,dm,'#d0c8ff',0,sl)})}},
 monk(m,k,ph,dm){m.clones=[];for(let i=0;i<1+ph;i++){const a=R(0,6.28);m.clones.push({x:CSC.x+Math.cos(a)*R(200,400),y:CSC.y+Math.sin(a)*R(140,300)})}
  if(k===0){for(const c of m.clones.concat([m]))cs2W(P.x+R(-60,60),P.y+R(-50,50),70,.9+Math.random()*.4,dm,'#9fe8ff')}
  else if(k===1){const a0=Math.atan2(P.y-m.y,P.x-m.x);hz({k:'cone',x:m.x,y:m.y,r:340,a:a0,w:.55,warn:.9,dmg:dm*1.4,col:'#9fe8ff'});for(const c of m.clones){const b=Math.atan2(P.y-c.y,P.x-c.x);hz({k:'cone',x:c.x,y:c.y,r:300,a:b,w:.35,warn:1.1,dmg:dm*.8,col:'#cff4ff'})}}
  else{const c=pick(m.clones);if(c){const ox=m.x,oy=m.y;cs2Blink(m,c.x,c.y);c.x=ox;c.y=oy}cs2Ring(m.x,m.y,140,12,42,.8,dm,'#9fe8ff');cs2Ring(m.x,m.y,260,18,40,1.2,dm,'#cff4ff',.2)}},
 serpent(m,k,ph,dm){if(k===0){m.burT=1.2;const x=P.x,y=P.y;cs2W(x,y,130,1.2,dm*1.6,'#8fd06a');after(1.2,()=>{if(!m.dead){m.x=x;m.y=y;m.burT=0;cs2Ring(x,y,190,10,40,.5,dm,'#8fd06a')}})}
  else if(k===1){const n=3+ph;for(let i=0;i<n;i++){const yy=CSC.y-300+i*(600/(n-1))+R(-20,20);for(let q=-7;q<=7;q++)cs2W(CSC.x+q*70,yy,34,.9+i*.25,dm,'#a8e07a')}}
  else{const a0=Math.atan2(P.y-m.y,P.x-m.x);for(let j=0;j<3;j++)after(j*.3,()=>{if(!m.dead)cs2Line(m.x,m.y,a0+(j-1)*.5,9,62,34,.4,.05,dm,'#8fd06a')})}},
 bell(m,k,ph,dm){if(k===0){m.ringT=1.4;for(let r=1;r<=4;r++){const gap=R(0,6.28);for(let i=0;i<10+r*5;i++){const b=i/(10+r*5)*6.283;if(Math.abs(Math.atan2(Math.sin(b-gap),Math.cos(b-gap)))<.45)continue;cs2W(m.x+Math.cos(b)*r*100,m.y+Math.sin(b)*r*72,38,.6+r*.35,dm,'#d8b060')}}}
  else if(k===1){for(let i=0;i<2+ph;i++){const x=P.x+R(-140,140),y=P.y+R(-100,100);cs2W(x,y,110,1+i*.3,dm*1.4,'#f0d080',0,{met:'boulder'})}}
  else{const x=P.x,y=P.y;cs2W(x,y,170,1.3,dm*1.8,'#d8b060');after(1.3,()=>{if(!m.dead){m.x=x;m.y=y;shake=Math.max(shake,14)}})}},
 puppet(m,k,ph,dm){if(k===0){m.pullT=1;after(.2,()=>{if(m.dead||P.dead||P.fly)return;const a=Math.atan2(m.y-P.y,m.x-P.x),d=Math.min(220,D(P.x,P.y,m.x,m.y)-90);if(d>0){const nx=P.x+Math.cos(a)*d,ny=P.y+Math.sin(a)*d;if(walk(nx,ny,1)){P.x=nx;P.y=ny}}text(P.x,P.y-50,L('Pulled!','被拉過去了！'),'#d0a0ff',14);cs2Ring(m.x,m.y,130,12,40,.7,dm,'#b07aff')})}
  else if(k===1){const n=mobs.filter(q=>q.pup&&!q.dead).length;for(let i=n;i<2+ph;i++){const a=R(0,6.28),q=mk('hound',m.x+Math.cos(a)*120,m.y+Math.sin(a)*90,CSL.id,0);q.lv=m.lv;q.hp=q.max=Math.round(ehp(m.lv)*.9);q.dmg=edmg(m.lv)*.7;q.temp=1;q.pup=1;q.aggro=1;q.n=L('Shadow Puppet','影傀儡');q.hx=CSC.x;q.hy=CSC.y;q.ar=620;q.nodrop=1;mobs.push(q);burst(q.x,q.y,'#b07aff',16,1)}}
  else{for(let i=0;i<6+ph*2;i++){const a=R(0,6.28);cs2Line(m.x,m.y,a,6,70,30,.6,.06,dm*.8,'#c8a0ff')}}},
 shogun(m,k,ph,dm){if(ph>2)m.moon=1;if(k===0){const a0=Math.atan2(P.y-m.y,P.x-m.x);for(let j=0;j<1+ph;j++)after(j*.35,()=>{if(!m.dead)hz({k:'cone',x:m.x,y:m.y,r:380,a:a0+(j%2?.35:-.35)*(j?1:0),w:.5,warn:.7,dmg:dm*1.2,col:'#ff3a4a'})})}
  else if(k===1){const x0=m.x,y0=m.y,a=Math.atan2(P.y-y0,P.x-x0);cs2Line(x0,y0,a,10,62,40,.6,.02,dm*1.3,'#ff5a5a');after(.85,()=>{if(!m.dead)cs2Blink(m,x0+Math.cos(a)*560,y0+Math.sin(a)*400)})}
  else{for(let i=0;i<10+ph*4;i++)cs2W(P.x+R(-260,260),P.y+R(-190,190),50,.8+R(0,.5),dm,'#c01a2a',0,{met:'meteor'});if(ph>1)cs2Ring(m.x,m.y,200,16,40,1,dm,'#ff3a4a')}},
 eclipse(m,k,ph,dm){m.moonT=(k%2)?1:0;if(k===0){for(let r=1;r<=3;r++)cs2Ring(m.x,m.y,r*120,8+r*5,40,.5+r*.3,dm,'#ffb020',r*.4,{burn:3})}
  else if(k===1){for(let i=0;i<14+ph*4;i++)cs2W(P.x+R(-280,280),P.y+R(-200,200),48,.8+R(0,.6),dm,'#a8b0ff',0,{met:'icicle'})}
  else if(k===2){for(let i=0;i<4+ph;i++){const a=R(0,6.28);cs2Line(m.x,m.y,a,8,68,40,.7,.03,dm*1.2,'#ffd84b')}}
  else{m.ecl=2.2;banner(L('🌑 ECLIPSE','🌑 日蝕'),L('Get away from the Warden!','快離開守衛！'));cs2W(m.x,m.y,360,2.2,dm*2.6,'#3a2a60');flash=.3}}};
{const _um=upMob;upMob=function(m,dt){if(!m.cd2)return _um.apply(this,arguments);if(m.dead)return;if(m.stun>0){m.stun-=dt;return}const ai=m.ai,a0=Math.atan2(P.y-m.y,P.x-m.x),d0=D(P.x,P.y,m.x,m.y),f=m.hp/m.max,ph=f<.33?3:f<.66?2:1,dm=edmg(m.lv)*(1.4+.3*ph);
 m.face=a0;m.flash=Math.max(0,(m.flash||0)-dt);m.burT=Math.max(0,(m.burT||0)-dt);m.ringT=Math.max(0,(m.ringT||0)-dt);m.pullT=Math.max(0,(m.pullT||0)-dt);m.ecl=Math.max(0,(m.ecl||0)-dt);
 if(ph!==m.ph2){if(m.ph2){banner(m.n,ph===3?L('is enraged!','暴怒了！'):L('grows stronger!','變得更強了！'));shake=Math.max(shake,16);flash=Math.max(flash,.3);ring(m.x,m.y,220,m.col2,.5);try{SND4.roar()}catch(e){}}m.ph2=ph}
 const sp=(m.cd2==='bell'||m.cd2==='drum'?55:m.cd2==='spider'||m.cd2==='shogun'?100:75)+30*ph;if(d0>190&&!m.burT){const nx=m.x+Math.cos(a0)*sp*dt,ny=m.y+Math.sin(a0)*sp*dt;if(D(nx,ny,CSC.x,CSC.y)<560){m.x=nx;m.y=ny}}
 ai.t-=dt;if(ai.t>0)return;ai.t=Math.max(1,2.3-.35*ph);const n=m.cd2==='eclipse'?4:3,k=ai.k++%n;try{CS2AI[m.cd2](m,k,ph,dm)}catch(e){console.warn(e)}}}
/* drawing */
const cs2C=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,Math.max(0,r),0,6.28);g.fill()},cs2E=(x,y,rx,ry,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),0,0,6.28);g.fill()};
function cs2Glow(x,y,r,col){const gr=g.createRadialGradient(x,y,4,x,y,r);gr.addColorStop(0,hexA(col,.45));gr.addColorStop(1,hexA(col,0));g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}
const CS2DR={
 twins(m,x,y){for(const s of[-1,1]){const tx=x+s*36+Math.sin(T*2+s)*8,ty=y-50+Math.cos(T*2.4+s)*10;cs2Glow(tx,ty,70,'#ffb05a');g.fillStyle='#f4e6c8';g.beginPath();g.ellipse(tx,ty,24,32,0,0,6.28);g.fill();g.strokeStyle='#a0502a';g.lineWidth=2;for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(tx-23,ty+i*11);g.lineTo(tx+23,ty+i*11);g.stroke()}cs2C(tx,ty,9,'#ffb05a');cs2C(tx-7,ty-8,3,'#2a0a04');cs2C(tx+7,ty-8,3,'#2a0a04');g.fillStyle='#2a0a04';g.fillRect(tx-6,ty+6,12,3)}
  g.strokeStyle='rgba(255,200,120,.6)';g.lineWidth=2;g.beginPath();g.moveTo(x-36,y-50);g.quadraticCurveTo(x,y-90+Math.sin(T*3)*10,x+36,y-50);g.stroke()},
 drum(m,x,y){cs2Glow(x,y-40,100,'#e05a3a');cs2E(x,y-30,46,52,'#8a2a1a');cs2C(x,y-92,24,'#a8341e');for(const s of[-1,1]){g.fillStyle='#f0e0c0';g.beginPath();g.moveTo(x+s*10,y-108);g.lineTo(x+s*20,y-132);g.lineTo(x+s*22,y-104);g.fill()}cs2C(x-8,y-96,4,'#ffd23a');cs2C(x+8,y-96,4,'#ffd23a');
  const bt=Math.sin(T*8)*4;g.fillStyle='#c08040';g.fillRect(x-30,y-18,60,34);g.fillStyle='#f4e6c8';g.beginPath();g.ellipse(x,y-18+bt*.2,30,10,0,0,6.28);g.fill();g.strokeStyle='#6a2a10';g.lineWidth=5;for(const s of[-1,1]){g.beginPath();g.moveTo(x+s*44,y-50);g.lineTo(x+s*16,y-26+bt*s);g.stroke()}},
 spider(m,x,y){cs2Glow(x,y-30,90,'#d0c8ff');g.strokeStyle='#3a2a4a';g.lineWidth=4;for(let i=0;i<4;i++)for(const s of[-1,1]){const w=Math.sin(T*6+i)*6;g.beginPath();g.moveTo(x,y-10);g.lineTo(x+s*(40+i*6),y-30+i*10+w);g.lineTo(x+s*(56+i*8),y+10+i*6);g.stroke()}
  cs2E(x,y-6,26,20,'#2a1a3a');cs2E(x,y-48,16,22,'#e8e0ff');cs2C(x,y-74,14,'#f4f0ff');g.fillStyle='#1a0a2a';g.fillRect(x-14,y-90,28,10);cs2C(x-5,y-74,2.5,'#c02a4a');cs2C(x+5,y-74,2.5,'#c02a4a');
  g.strokeStyle='rgba(230,225,255,.5)';g.lineWidth=1;g.beginPath();g.moveTo(x,y-90);g.lineTo(x,y-260);g.stroke()},
 monk(m,x,y){const one=(xx,yy,al)=>{g.save();g.globalAlpha=al;cs2Glow(xx,yy-40,80,'#9fe8ff');cs2E(xx,yy-20,28,38,'#e0a040');cs2E(xx,yy-20,12,38,'#c04a2a');cs2C(xx,yy-66,16,'#f0c8a0');g.fillStyle='#ffffff';g.beginPath();g.ellipse(xx,yy-66,12,15,0,0,6.28);g.globalAlpha=al*.6;g.fill();g.globalAlpha=al;
   g.strokeStyle='#9fe8ff';g.lineWidth=3;g.beginPath();g.arc(xx,yy-66,22,0,6.28);g.stroke();cs2C(xx-5,yy-68,2,'#2a4a6a');cs2C(xx+5,yy-68,2,'#2a4a6a');g.restore()};
  for(const c of m.clones||[])one(c.x,c.y,.55+.15*Math.sin(T*5));one(x,y,1)},
 serpent(m,x,y){if(m.burT>0){g.fillStyle='rgba(40,60,20,.4)';g.beginPath();g.ellipse(x,y,60,24,0,0,6.28);g.fill();return 1}cs2Glow(x,y-30,100,'#8fd06a');
  for(let i=8;i>=0;i--){const u=i/8,bx=x-Math.cos(m.face)*u*120+Math.sin(T*4+i)*12,by=y-20-u*10+Math.sin(T*3+i*.7)*8;cs2C(bx,by,24-u*10,i%2?'#4a7a2a':'#5a8a34');g.strokeStyle='rgba(220,200,120,.5)';g.lineWidth=2;g.beginPath();g.moveTo(bx-14,by);g.lineTo(bx+14,by);g.stroke()}
  cs2E(x,y-34,26,20,'#6a9a3a');cs2C(x+Math.cos(m.face)*12-6,y-42,3.5,'#ffe23a');cs2C(x+Math.cos(m.face)*12+6,y-42,3.5,'#ffe23a')},
 bell(m,x,y){cs2Glow(x,y-50,110,'#d8b060');g.fillStyle='#5a5a60';g.fillRect(x-40,y-20,80,30);g.fillRect(x-48,y-120,14,110);g.fillRect(x+34,y-120,14,110);g.fillStyle='#3a3a40';g.fillRect(x-54,y-128,108,14);
  const sw=Math.sin(T*(m.ringT>0?14:2))*(m.ringT>0?.35:.08);g.save();g.translate(x,y-112);g.rotate(sw);g.fillStyle='#b8902a';g.beginPath();g.moveTo(-14,4);g.quadraticCurveTo(-30,60,-36,78);g.lineTo(36,78);g.quadraticCurveTo(30,60,14,4);g.closePath();g.fill();g.fillStyle='#e8c050';g.fillRect(-36,70,72,8);g.restore();
  cs2C(x-14,y-8,4,'#ffd23a');cs2C(x+14,y-8,4,'#ffd23a')},
 puppet(m,x,y){cs2Glow(x,y-50,100,'#b07aff');g.fillStyle='#1a0a26';g.beginPath();g.moveTo(x-30,y+16);g.lineTo(x-14,y-70);g.lineTo(x+14,y-70);g.lineTo(x+30,y+16);g.closePath();g.fill();cs2C(x,y-84,18,'#2a1a3a');g.fillStyle='#f4f0ff';g.beginPath();g.ellipse(x,y-84,10,13,0,0,6.28);g.fill();cs2C(x-4,y-86,2,'#b07aff');cs2C(x+4,y-86,2,'#b07aff');
  g.strokeStyle='rgba(200,170,255,.7)';g.lineWidth=1.5;for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(x+i*14,y-40);g.lineTo(x+i*30,y-200);g.stroke()}
  if(m.pullT>0){g.strokeStyle='rgba(220,180,255,.9)';g.lineWidth=2;g.beginPath();g.moveTo(x,y-50);g.lineTo(P.x,P.y-20);g.stroke()}
  for(const q of mobs)if(q.pup&&!q.dead){g.strokeStyle='rgba(200,170,255,.45)';g.lineWidth=1;g.beginPath();g.moveTo(x,y-60);g.lineTo(q.x,q.y-20);g.stroke()}},
 shogun(m,x,y){cs2Glow(x,y-50,120,'#ff3a4a');cs2E(x,y-24,40,46,'#5a0a14');g.fillStyle='#8a1a24';for(const s of[-1,1]){g.beginPath();g.moveTo(x+s*20,y-60);g.lineTo(x+s*58,y-52);g.lineTo(x+s*50,y-30);g.closePath();g.fill()}
  cs2C(x,y-80,22,'#2a0a10');g.fillStyle='#c8a030';g.beginPath();g.moveTo(x-26,y-92);g.lineTo(x,y-100);g.lineTo(x+26,y-92);g.lineTo(x+34,y-124);g.lineTo(x+10,y-98);g.lineTo(x,y-104);g.lineTo(x-10,y-98);g.lineTo(x-34,y-124);g.closePath();g.fill();
  cs2C(x-8,y-80,3.5,'#ff3a3a');cs2C(x+8,y-80,3.5,'#ff3a3a');g.strokeStyle='#f0f0ff';g.lineWidth=4;g.beginPath();g.moveTo(x+Math.cos(m.face)*24,y-30);g.lineTo(x+Math.cos(m.face)*110,y-30+Math.sin(m.face)*70);g.stroke();g.strokeStyle='#ff3a4a';g.lineWidth=2;g.stroke()},
 eclipse(m,x,y){const moon=m.moonT;cs2Glow(x,y-60,140,moon?'#a8b0ff':'#ffb020');g.save();g.globalCompositeOperation='lighter';for(let i=0;i<12;i++){const b=i/12*6.283+T*.6;g.strokeStyle=hexA(moon?'#c8d0ff':'#ffd84b',.6);g.lineWidth=3;g.beginPath();g.moveTo(x+Math.cos(b)*48,y-90+Math.sin(b)*48);g.lineTo(x+Math.cos(b)*(70+8*Math.sin(T*6+i)),y-90+Math.sin(b)*(70+8*Math.sin(T*6+i)));g.stroke()}g.restore();
  cs2C(x,y-90,40,moon?'#d8e0ff':'#ffd84b');cs2C(x+14,y-96,36,'#120a1a');cs2E(x,y-20,30,44,'#2a1a3a');g.fillStyle='#ffb020';g.fillRect(x-30,y-40,60,6);cs2C(x-8,y-60,3,'#fff3a0');cs2C(x+8,y-60,3,'#fff3a0');
  if(m.ecl>0){g.save();g.globalAlpha=.25+.2*Math.sin(T*10);g.fillStyle='#120a1a';g.beginPath();g.ellipse(x,y,360,260,0,0,6.28);g.fill();g.restore()}}};
{const _dm=drawMob;drawMob=function(m){if(!m.cd2)return _dm.apply(this,arguments);if(m.dead||!vis(m.x,m.y,260))return;const x=m.x,y=m.y;if(m.cd2!=='serpent'||!m.burT)shd(x,y+30,m.r||50,14);g.save();if(m.flash>0)g.globalAlpha=.75;let hide=0;try{hide=CS2DR[m.cd2](m,x,y)}catch(e){}g.restore();if(!hide)label(x,y-(m.cd2==='bell'?140:m.cd2==='eclipse'?150:118),'👹 '+m.n+' · Lv '+m.lv,m.col2||'#ff8aa0',13)}}
/* the shogun's blood moon and the eclipse darken the room */
{const _dw=drawWeather;drawWeather=function(dt){_dw.apply(this,arguments);try{const m=CR&&CR.m;if(!m||!m.cd2)return;let a=0,c='';if(m.cd2==='shogun'&&m.moon){a=.22;c='120,0,20'}else if(m.cd2==='eclipse'&&m.ecl>0){a=.4;c='10,5,25'}if(!a)return;g.save();g.setTransform(DPR,0,0,DPR,0,0);g.fillStyle=`rgba(${c},${a})`;g.fillRect(0,0,W,H);if(m.cd2==='shogun'){g.fillStyle='rgba(255,60,60,.5)';g.beginPath();g.arc(W*.82,H*.16,40,0,6.28);g.fill()}g.restore()}catch(e){}}}
/* admin: jump to a room */
CMD.admCsRoom=v=>{const n=Math.max(1,Math.min(9,+v||1));if(!CR){if(save.lv<CSL_LV)save.lv=CSL_LV;CMD.csGo()}if(!CR)return;if(n===9){CR.r9=1;CR.cus=1}else CR.cus=1;if(CR.m){CR.m.dead=1;if(arena)endArena();CR.m=null}if(n===9){CR.round=8;CR.r9done=1;CR.r9sp=0;CR.wait=.5}else{CR.round=n-1;CR.wait=.5}CMD.close()};
{const _sa=showAdmin;showAdmin=function(){_sa.apply(this,arguments);setTimeout(()=>{try{if(menu!=='admin'||ADM.tester||document.getElementById('admCs2R'))return;const h=[...pn.querySelectorAll('h3')].find(e=>/Endless Castle/.test(e.textContent));const html=`<div class="row" id="admCs2R"><div><b>👹 Castle demons</b><small>Jump to a room (new demons)</small></div><div class="bs" style="flex-wrap:wrap">${[1,2,3,4,5,6,7,8,9].map(i=>`<button class="btn alt" data-c="admCsRoom" data-v="${i}">${i}</button>`).join('')}</div></div>`;if(h)h.insertAdjacentHTML('afterend',html);else pn.insertAdjacentHTML('beforeend',html)}catch(e){}},0)}}
