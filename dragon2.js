/* Dragon Sea v17 — cooler western Dragon Form, flashier dragon moves, Awakened (eastern) Dragon */
/* ---------- awakening state ---------- */
const dAwk=()=>!!(save.dawk&&save.dmode!=='norm');
const AWK_SK=[
 {n:'Heavenly Flame',cd:7,m:0,desc:'A wider, longer stream of white-gold fire for 1.8 seconds.',a:[{k:'breath',rg:350,w:.55,dur:1.8,tick:.1,d:.5,eff:{burn:3},hits:14,awk:1}]},
 {n:'Storm Wings',cd:9,m:10,desc:'Beat your wings: wind blades blast enemies away and lightning strikes each one.',a:[{k:'gust',rg:280,w:1,d:2.6,kb:1050,eff:{slow:2,stun:.4},storm:1}]},
 {n:'Awakened Dragon Form',cd:40,m:25,desc:'Cutscene, then become the Awakened eastern dragon for 25s with 4 awakened moves. You take 30% less damage.',a:[{k:'form',form:'dragon',dur:25}]},
 {n:'Dragon Rush',cd:8,m:40,desc:'Charge forward wrapped in fire and lightning, clawing everything in your path.',a:[{k:'drush',dist:560,w:80,d:4.2,kb:600,eff:{burn:3,stun:.3},storm:1}]}];
const AWK_FORM_SK=[
 {n:'Coil Crush',cd:5,m:0,desc:'Your long body coils around up to 4 enemies and crushes them.',a:[{k:'coil',rg:300,n:4,d:.95,eff:{root:1.6},hits:6}]},
 {n:'Thunder Pearl',cd:8,m:0,desc:'Throw your pearl. It bounces between up to 8 enemies, zapping each one.',a:[{k:'pearl',rg:420,n:8,d:1.9,eff:{stun:.35},hits:8}]},
 {n:'Sky Dive',cd:8,m:0,desc:'Shoot into the clouds, then plunge down in fire and lightning, leaving a huge crater.',a:[{k:'ddive',max:460,r:215,d:6.5,kb:800,eff:{burn:4,stun:.6},storm:1}]},
 {n:'Celestial Inferno',cd:14,m:0,desc:'Meteors and lightning bolts rain down all around you for 3.5 seconds.',a:[{k:'inferno',r:360,dur:3.5,d:1.9,eff:{burn:3},hits:18,storm:1}]}];
const AWK_FORM_M1={k:'twin',spd:660,r:14,d:.85,life:.75,eff:{burn:2}};
const DBASE={sk:ITEMS.dragon.sk,m1:ITEMS.dragon.m1,cd:ITEMS.dragon.cd,desc:ITEMS.dragon.desc};
let dModeApplied=null;
function applyDragonMode(){const k=dAwk()?'awk':'norm';if(dModeApplied===k||P.form&&P.form.id==='dragon')return;dModeApplied=k;const it=ITEMS.dragon;
 if(k==='awk'){it.sk=AWK_SK;it.desc='✦ AWAKENED. The power of the Sky Dragon. Awakened Dragon Form moves: Coil Crush, Thunder Pearl, Sky Dive, Celestial Inferno; M1 becomes twin spiralling fireballs.'}else{it.sk=DBASE.sk;it.desc=DBASE.desc+(save.dawk?' (Awakening available: switch in your Bag.)':'')}
 it.m1=DBASE.m1;it.cd=DBASE.cd;it._sk=it.sk;it._m1=it.m1;it._cd=it.cd;it.moves=it.sk.length}
const _startForm2=startForm;startForm=function(id,dur){const it=ITEMS[id];it._sk=it.sk;it._m1=it.m1;it._cd=it.cd;_startForm2(id,dur);if(id==='dragon'&&dAwk()){it.sk=AWK_FORM_SK;it.m1=AWK_FORM_M1;it.cd=.42;P.form.awk=1}};

/* ---------- heavier sounds ---------- */
Object.assign(SND4,{
 roar:()=>{tone(55,1.6,'sawtooth',.12,-25);tone(82,1.4,'square',.06,-40,.05);tone(160,.9,'sawtooth',.04,-90,.1);noise(1.5,.14,'lowpass',900,120)},
 breath:()=>{noise(1.6,.11,'bandpass',600,1500);tone(70,1.4,'sawtooth',.05,20);noise(1.4,.05,'highpass',3000,5000)},
 gust:()=>{noise(.7,.13,'lowpass',1100,140);tone(48,.6,'sine',.1,-18);noise(.5,.06,'bandpass',1800,600,.1)},
 boom:()=>{tone(38,1.1,'sine',.16,-18);tone(60,.8,'square',.06,-30);noise(1.1,.16,'lowpass',800,70)},
 thunder:()=>{noise(.9,.13,'lowpass',2400,180);tone(1800,.08,'square',.05,-1500);tone(50,.8,'sine',.1,-20,.05)},
 pearl:()=>{tone(1400,.15,'sine',.05,-800);tone(2100,.1,'sine',.03,-1200,.04)}});
const SKYC=['#fff3b0','#ffd23a','#ff9a2a','#ff5a1f','#ff3d1f'];
let roarT=0,darkT=0;

/* ---------- smoothed facing ---------- */
let dFace=0,dTurn=1;
function upDFace(dt){const d=AD(P.face,dFace);dFace+=d*Math.min(1,dt*8);const want=Math.cos(P.face)>=0?1:-1;dTurn+=(want-dTurn)*Math.min(1,dt*7)}

/* ---------- western dragon (upgraded) ---------- */
function westWing(sx,fl,col,edge){g.save();g.scale(sx,1);const tip=[-120,-110-fl*46];g.fillStyle=col;g.beginPath();g.moveTo(-6,-22);g.lineTo(tip[0]*.45,tip[1]*.6);g.lineTo(tip[0],tip[1]);
 g.quadraticCurveTo(-112,-60-fl*26,-104,-34-fl*14);g.quadraticCurveTo(-90,-40-fl*14,-82,-22-fl*6);g.quadraticCurveTo(-66,-30-fl*8,-56,-8);g.quadraticCurveTo(-40,-18,-24,-2);g.closePath();g.fill();
 g.strokeStyle='#3a0a06';g.lineWidth=3.5;g.lineCap='round';g.beginPath();g.moveTo(-6,-22);g.lineTo(tip[0]*.45,tip[1]*.6);g.lineTo(tip[0],tip[1]);g.moveTo(tip[0]*.45,tip[1]*.6);g.lineTo(-104,-34-fl*14);g.moveTo(tip[0]*.45,tip[1]*.6);g.lineTo(-82,-22-fl*6);g.moveTo(tip[0]*.45,tip[1]*.6);g.lineTo(-56,-8);g.stroke();
 g.strokeStyle=edge;g.lineWidth=2;g.globalAlpha=.6+.4*Math.sin(T*6);g.beginPath();g.moveTo(tip[0],tip[1]);g.quadraticCurveTo(-112,-60-fl*26,-104,-34-fl*14);g.quadraticCurveTo(-90,-40-fl*14,-82,-22-fl*6);g.quadraticCurveTo(-66,-30-fl*8,-56,-8);g.stroke();g.globalAlpha=1;
 g.fillStyle='#fff3d0';g.beginPath();g.moveTo(tip[0]*.45,tip[1]*.6);g.lineTo(tip[0]*.45-6,tip[1]*.6-10);g.lineTo(tip[0]*.45+4,tip[1]*.6-2);g.fill();g.lineCap='butt';g.restore()}
let dHead=0,dTilt=0,dFlapP=0;const eflap=v=>Math.sign(Math.sin(v))*Math.pow(Math.abs(Math.sin(v)),.65);
function drawWestDragon(x,y){const mov=P.moving,fs=mov?11:5;dFlapP+=(mov?11:5)*.016;const fl=eflap(dFlapP),gy=y+(P.z||0),S=1.45,pulse=.5+.5*Math.sin(T*5);
 const gr=g.createRadialGradient(x,gy+10,6,x,gy+10,90);gr.addColorStop(0,'rgba(255,120,40,.45)');gr.addColorStop(1,'rgba(255,60,20,0)');g.fillStyle=gr;g.beginPath();g.ellipse(x,gy+10,95,34,0,0,6.28);g.fill();shd(x,gy+12,62,15);
 g.globalAlpha=.16;for(let i=0;i<3;i++)C(x+Math.sin(T*3+i*2)*12,y-20+Math.cos(T*2.4+i)*8,60+i*12,'#ff8a3a');g.globalAlpha=1;
 g.save();g.translate(x,y);g.rotate(dTilt);g.scale(dTurn*S*(1+Math.sin(T*2.2)*.015),S*(1+Math.sin(T*2.2)*.025));
 westWing(1,fl,'#7a160e','#ffb347');
 /* tail */const tw=Math.sin(T*3);g.lineCap='round';const tp=[[-16,10],[-46,26],[-78,16+tw*8],[-104,0+tw*14]];for(let i=1;i<tp.length;i++){g.strokeStyle='#9a2416';g.lineWidth=18-i*4;g.beginPath();g.moveTo(tp[i-1][0],tp[i-1][1]);g.lineTo(tp[i][0],tp[i][1]);g.stroke()}
 for(let i=1;i<tp.length;i++){const[a1,b1]=tp[i-1],[a2,b2]=tp[i];g.fillStyle='#ffd23a';g.beginPath();g.moveTo((a1+a2)/2-4,(b1+b2)/2-6+i);g.lineTo((a1+a2)/2,(b1+b2)/2-16+i*2);g.lineTo((a1+a2)/2+4,(b1+b2)/2-6+i);g.fill()}
 g.lineCap='butt';const te=tp[3];for(let i=0;i<4;i++){g.fillStyle=SKYC[i+1];g.beginPath();g.moveTo(te[0],te[1]-6);g.quadraticCurveTo(te[0]-14-i*3+Math.sin(T*20+i)*4,te[1]-10-i*4,te[0]-22-i*4,te[1]-2+Math.sin(T*16+i)*5);g.quadraticCurveTo(te[0]-10,te[1]+6,te[0],te[1]+6);g.fill()}
 /* legs */for(const[lx,c]of[[-14,'#8a1f14'],[16,'#8a1f14']]){E(lx,20,8,10,c);for(let k=0;k<3;k++)tri(lx-5+k*4,28,lx-3+k*4,34,lx-1+k*4,28,'#fff3d0')}
 /* body with layered scales */E(0,4,36,22,'#b8301e');g.fillStyle='#d8402a';for(let r=0;r<3;r++)for(let i=0;i<6;i++){const sx=-26+i*10+(r%2)*5,sy=-12+r*7;g.beginPath();g.arc(sx,sy,5.5,0,Math.PI);g.fill()}
 const bg=g.createLinearGradient(0,4,0,24);bg.addColorStop(0,`rgba(255,${180+40*pulse},80,1)`);bg.addColorStop(1,'#ff7a2a');g.fillStyle=bg;g.beginPath();g.ellipse(6,12,24,10,0,0,6.28);g.fill();g.strokeStyle='rgba(120,30,10,.5)';g.lineWidth=1.5;for(let i=0;i<5;i++){g.beginPath();g.moveTo(-12+i*8,4);g.lineTo(-12+i*8,21);g.stroke()}
 for(let i=0;i<6;i++)tri(-24+i*9,-18,-20+i*9,-30-(i%2)*5,-16+i*9,-18,'#ffd23a');
 westWing(.72,eflap(dFlapP+.6),'#a8281a','#ffd23a');
 /* neck S-curve */const nk=[[20,-6],[30,-22],[28,-38],[38,-50]];g.strokeStyle='#b8301e';g.lineWidth=16;g.lineCap='round';g.beginPath();g.moveTo(nk[0][0],nk[0][1]);g.bezierCurveTo(nk[1][0],nk[1][1],nk[2][0],nk[2][1],nk[3][0],nk[3][1]);g.stroke();g.strokeStyle='#ffb347';g.lineWidth=5;g.beginPath();g.moveTo(nk[0][0]+4,nk[0][1]+2);g.bezierCurveTo(nk[1][0]+5,nk[1][1],nk[2][0]+4,nk[2][1],nk[3][0]+3,nk[3][1]+3);g.stroke();g.lineCap='butt';
 for(let i=0;i<4;i++)tri(22+i*4,-12-i*11,16+i*4,-20-i*11,24+i*4,-20-i*11,'#ffd23a');
 /* head */g.save();g.translate(44,-54);g.rotate(Math.sin(T*2)*.05+dHead);E(0,0,18,13,'#c8402a');E(15,4,15,8,'#c8402a');E(17,9,13,3.5,'#ffcf6a');
 for(let i=0;i<4;i++)tri(6+i*6,11,8+i*6,16,10+i*6,11,'#fff3d0');
 g.fillStyle='#fff3d0';for(const[hx,hy,lx,ly]of[[-8,-8,-30,-26],[-2,-10,-18,-32]]){g.beginPath();g.moveTo(hx,hy);g.quadraticCurveTo(hx-8,hy-12,lx,ly);g.lineTo(hx+5,hy-3);g.fill()}
 for(let i=0;i<3;i++)tri(-14+i*2,4+i*3,-24-i*2,8+i*4,-14+i*2,9+i*3,'#ffd23a');
 C(6,-4,5.5,'#ffe14a');E(7,-4,1.6,4.2,'#200');g.globalAlpha=.6;for(let i=1;i<5;i++)C(6-i*5*dTurn*0,-4,5.5-i,`rgba(255,225,74,${.25-i*.05})`);g.globalAlpha=1;C(28,2,2,'#200');g.restore();
 g.restore();
 const ex=x+dTurn*(44+7)*S,ey=y-(54+4)*S;g.globalAlpha=.4;for(let i=1;i<6;i++)C(ex-dTurn*i*5,ey+Math.sin(T*8+i)*1.5,4-i*.6,'#ffe14a');g.globalAlpha=1;
 if(Math.random()<.35)part(x+dTurn*(44+30)*S,y-(54-2)*S,dTurn*R(20,60),R(-50,-15),.6,pick(['rgba(110,110,110,.55)','rgba(255,140,40,.8)']),R(3,6));
 if(mov&&Math.random()<.8)part(x-dTurn*R(40,140),y+R(-20,30),R(-40,40),R(20,80),.6,pick(SKYC),R(2,5))}

/* ---------- eastern dragon ---------- */
function eastDragon(hx,hy,dir,S,c,opt){opt=opt||{};const N=opt.n||24,seg=11*S,wav=opt.idle?22:14;g.lineCap='round';
 const pts=[];if(opt.trail&&opt.trail.length>1){let tr=opt.trail,acc=0,j=tr.length-1,px=hx,py=hy;pts.push([hx,hy]);for(let i=1;i<=N;i++){let need=seg;while(j>=0&&need>0){const[qx,qy]=tr[j],dd=Math.hypot(qx-px,qy-py);if(dd>=need){px+=(qx-px)*need/dd;py+=(qy-py)*need/dd;need=0}else{need-=dd;px=qx;py=qy;j--}}if(need>0){px-=Math.cos(dir)*need;py-=Math.sin(dir)*need*.75}const w=Math.sin(T*3-i*.5)*4*S*(i/N);pts.push([px-Math.sin(dir)*w,py+Math.cos(dir)*w+(opt.rise?-Math.sin(i/N*Math.PI)*opt.rise*S:0)])}}else for(let i=0;i<=N;i++){const d=i*seg,w=Math.sin(T*4-i*.55)*wav*S*(.25+i/N),bx=hx-Math.cos(dir)*d+(-Math.sin(dir))*w,by=hy-Math.sin(dir)*d*.75+Math.cos(dir)*w+i*1.4*S-(opt.rise?Math.sin(i/N*Math.PI)*opt.rise*S:0);pts.push([bx,by])}
 g.globalAlpha=.25;for(const[x,y]of pts)E(x,(opt.gy??hy)+14*S,9*S,3*S,'#000');g.globalAlpha=1;
 for(let i=N;i>=1;i--){const[x,y]=pts[i],r=(10.5-i/N*6)*S;C(x,y,r+1.5*S,c.dark);C(x,y,r,c.body);{const sh=Math.max(0,Math.sin(T*5-i*.45));if(sh>.6){g.globalAlpha=(sh-.6)*1.6;C(x-r*.2,y-r*.35,r*.45,'#ffffff');g.globalAlpha=1}}g.fillStyle=c.scale;g.beginPath();g.arc(x,y-r*.2,r*.7,Math.PI,0);g.fill();E(x,y+r*.45,r*.7,r*.35,c.belly);
  if(i%2===0){const m2=Math.sin(T*6+i)*3*S;g.fillStyle=c.mane;g.beginPath();g.moveTo(x-r*.6,y-r*.6);g.quadraticCurveTo(x-r*.2+m2,y-r*2.2,x+r*.5,y-r*.7);g.fill()}
  if(i===5||i===14){for(const s of[-1,1]){g.strokeStyle=c.dark;g.lineWidth=3*S;g.beginPath();g.moveTo(x,y+r*.5);g.lineTo(x+s*r*.9,y+r*1.5);g.stroke();for(let k=0;k<3;k++)tri(x+s*r*.9-3*S+k*3*S,y+r*1.5,x+s*r*.9-2*S+k*3*S,y+r*1.9,x+s*r*.9-1*S+k*3*S,y+r*1.5,c.claw)}}}
 const[tx,ty]=pts[N];for(let i=0;i<5;i++){g.fillStyle=i%2?c.mane:c.tail;g.beginPath();g.moveTo(tx,ty);g.quadraticCurveTo(tx-Math.cos(dir)*14*S+Math.sin(T*5+i)*8*S,ty-12*S+i*5*S,tx-Math.cos(dir)*26*S,ty-6*S+i*6*S+Math.sin(T*4+i)*5*S);g.lineTo(tx,ty+4*S);g.fill()}
 /* head */const fx=Math.cos(dir)>=0?1:-1;g.save();g.translate(hx,hy);g.scale(fx*S,S);
 for(let i=0;i<5;i++){const m2=Math.sin(T*5+i)*4;g.fillStyle=i%2?c.mane:c.mane2;g.beginPath();g.moveTo(-8,-6+i*3);g.quadraticCurveTo(-24+m2,-14+i*6,-36+m2*1.5,-4+i*7);g.lineTo(-6,2+i*2);g.fill()}
 E(0,0,15,11,c.body);E(14,3,15,7,c.body);E(16,7,12,3,c.belly);g.fillStyle=c.dark;g.fillRect(4,5,22,1.5);for(let i=0;i<4;i++)tri(8+i*5,7,10+i*5,11,12+i*5,7,'#ffffff');
 g.strokeStyle=c.horn;g.lineWidth=3;for(const s of[0,4]){g.beginPath();g.moveTo(-2+s,-8);g.quadraticCurveTo(-10+s,-24,-22+s,-28);g.moveTo(-8+s,-19);g.lineTo(-2+s,-26);g.moveTo(-14+s,-24);g.lineTo(-12+s,-32);g.stroke()}
 g.strokeStyle=c.whisk;g.lineWidth=1.8;for(const s of[-1,1]){g.beginPath();g.moveTo(24,3+s*2);for(let k=1;k<=10;k++)g.lineTo(24+k*3.6,3+s*2+Math.sin(T*6-k*.7)*k*.8+k*1.2);g.stroke()}
 C(6,-4,4.4,c.eye);E(7,-4,1.3,3.4,'#200');C(25,-1,1.5,'#200');g.fillStyle=c.mane;g.beginPath();g.moveTo(2,-10);g.lineTo(10,-13);g.lineTo(8,-8);g.fill();g.restore();
 if(opt.pearl){const px=hx+fx*22*S+Math.cos(T*2.4)*12*S,py=hy+18*S+Math.sin(T*2.4)*7*S;const gp=g.createRadialGradient(px,py,1,px,py,16*S);gp.addColorStop(0,'#ffffff');gp.addColorStop(.4,c.pearl);gp.addColorStop(1,'rgba(160,220,255,0)');g.fillStyle=gp;g.beginPath();g.arc(px,py,16*S,0,6.28);g.fill();C(px,py,6*S,'#f4fbff');if(Math.random()<.2)part(px,py,R(-30,30),R(-30,30),.4,'#e6f6ff',2)}
 g.lineCap='butt';return pts}
const EAST_PLAYER={body:'#d8402a',dark:'#7a160e',scale:'#ff7a3a',belly:'#ffd98a',mane:'#2fbf8f',mane2:'#7dffc8',tail:'#ffd23a',horn:'#ffd23a',whisk:'#ffd23a',eye:'#7dffc8',claw:'#ffd23a',pearl:'#bfe9ff'};
const EAST_BOSS={body:'#3a7ad8',dark:'#14305a',scale:'#6aa8ff',belly:'#f4f0e0',mane:'#ffffff',mane2:'#bfe9ff',tail:'#ffd23a',horn:'#ffd23a',whisk:'#ffe14a',eye:'#ffe14a',claw:'#ffd23a',pearl:'#ffe9a8'};
const EAST_SERP={body:'#2fbf8f',dark:'#0f5a40',scale:'#7dffc8',belly:'#e8fff4',mane:'#ffffff',mane2:'#bfe9ff',tail:'#bfe9ff',horn:'#e8fff4',whisk:'#ffffff',eye:'#ffe14a',claw:'#ffffff',pearl:'#ffffff'};
function drawAwkPlayer(x,y){const gy=y+(P.z||0);const gr=g.createRadialGradient(x,gy,6,x,gy,120);gr.addColorStop(0,'rgba(255,210,90,.35)');gr.addColorStop(.6,'rgba(47,191,143,.15)');gr.addColorStop(1,'rgba(47,191,143,0)');g.fillStyle=gr;g.beginPath();g.ellipse(x,gy,130,50,0,0,6.28);g.fill();
 eastDragon(x,y-14,dFace,1.35,EAST_PLAYER,{pearl:1,idle:!P.moving,gy:gy-14,n:26});if(Math.random()<.5)part(x+R(-80,80),y+R(-40,30),R(-20,20),R(-40,-10),.8,pick(['#ffd23a','#7dffc8','#ffffff']),R(2,4))}
drawDragonBody=function(x,y){if(P.form&&P.form.awk)drawAwkPlayer(x,y);else drawWestDragon(x,y)};

/* ---------- flashier moves ---------- */
Object.assign(UP3,{
 breath:(e,dt)=>{e.tt-=dt;const f=P.face,big=P.form?1:0,ox=P.x+Math.cos(f)*(big?70:16),oy=P.y-(P.z||0)-(big?60:8)+Math.sin(f)*(big?40:12);e.ox=ox;e.oy=oy;
  if(e.tt<=0){e.tt=e.tick;for(const m of targets()){const d=D(P.x,P.y,m.x,m.y),an=Math.atan2(m.y-P.y,m.x-P.x);if(d<e.rg+m.r&&Math.abs(AD(an,f))<e.w)dealDmg(m,e.dmg,an,40,e.eff,e.src)}const sx=P.x+Math.cos(f)*e.rg*R(.4,.9),sy=P.y+Math.sin(f)*e.rg*R(.4,.9);fireAt(sx,sy,60);if(Math.random()<.5)decal({k:'scorch',x:sx+R(-30,30),y:sy+R(-20,20),r:R(18,30),dur:5})}
  for(let i=0;i<9;i++){const b=f+R(-e.w,e.w)*.75,s=R(380,620)*(e.rg/270);part(ox,oy,Math.cos(b)*s,Math.sin(b)*s*.8+(P.z||0)*1.4,R(.3,.5),pick(e.awk?['#ffffff','#fff3b0','#ffd23a','#7dffc8']:SKYC),R(7,15))}}});
Object.assign(DR3,{
 breath:(e)=>{if(e.ox===undefined)return;const f=P.face,k=Math.min(1,e.t*6,(e.dur-e.t)*5),L=e.rg*k,ex=P.x+Math.cos(f)*e.rg,ey=P.y+Math.sin(f)*e.rg;g.save();g.globalAlpha=.55*k;const gr=g.createLinearGradient(e.ox,e.oy,ex,ey);gr.addColorStop(0,'#ffffff');gr.addColorStop(.25,e.awk?'#fff3b0':'#ffd23a');gr.addColorStop(.7,e.awk?'rgba(125,255,200,.6)':'rgba(255,90,31,.7)');gr.addColorStop(1,'rgba(255,60,20,0)');g.fillStyle=gr;
  const w1=Math.tan(e.w)*e.rg;g.beginPath();g.moveTo(e.ox,e.oy);g.lineTo(ex-Math.sin(f)*w1*.8,ey+Math.cos(f)*w1*.6);g.lineTo(ex+Math.sin(f)*w1*.8,ey-Math.cos(f)*w1*.6);g.closePath();g.fill();
  g.globalAlpha=.9*k;g.strokeStyle='#ffffff';g.lineWidth=7;g.lineCap='round';g.beginPath();g.moveTo(e.ox,e.oy);g.lineTo(e.ox+(ex-e.ox)*.55+R(-4,4),e.oy+(ey-e.oy)*.55+R(-4,4));g.stroke();g.lineCap='butt';g.restore()},
 gustfx:(e)=>{const k=e.t/e.dur;for(let i=0;i<5;i++){const b=e.ang+(i/4-.5)*1.5,d=30+k*e.rg;g.save();g.translate(P.x+Math.cos(b)*d,P.y-10+Math.sin(b)*d*.8);g.rotate(b);g.globalAlpha=1-k;g.fillStyle='rgba(255,243,208,.9)';g.beginPath();g.moveTo(-14,-26);g.quadraticCurveTo(14,0,-14,26);g.quadraticCurveTo(2,0,-14,-26);g.fill();g.strokeStyle='#ffffff';g.lineWidth=2;g.stroke();g.restore()}
  g.globalAlpha=1;if(Math.random()<.9)for(let i=0;i<2;i++){const b=e.ang+R(-.7,.7);part(P.x+Math.cos(b)*k*e.rg,P.y+Math.sin(b)*k*e.rg,Math.cos(b)*300,Math.sin(b)*200-40,.5,pick(['#4f9a36','#7ac943','#c9a36a','#e8e0d0']),R(3,6))}},
 clawtrail:(e)=>{const k=e.t/e.dur,a=e.ang;g.globalAlpha=Math.max(0,1-k*.8);for(let i=1;i<9;i++){const d=i*16;C(P.x-Math.cos(a)*d,P.y-6-Math.sin(a)*d,22-i*2,`rgba(255,${150-i*12},40,${.5-i*.05})`)}
  g.save();g.translate(P.x+Math.cos(a)*18,P.y-8+Math.sin(a)*18);g.rotate(a);g.fillStyle='rgba(255,90,31,.85)';g.beginPath();g.moveTo(34,0);g.lineTo(-6,-20);g.lineTo(-18,-28);g.lineTo(-10,-8);g.lineTo(-18,0);g.lineTo(-10,8);g.lineTo(-18,28);g.lineTo(-6,20);g.closePath();g.fill();C(6,-8,3,'#fff3b0');g.restore();g.globalAlpha=1},
 tailfx:(e)=>{const k=e.t/e.dur,b=e.a0+Math.PI+k*6.6;g.globalAlpha=1-k*.5;g.lineCap='round';for(let i=0;i<4;i++){g.strokeStyle=['#7a160e','#c8402a','#ff7a2a','#ffd23a'][i];g.lineWidth=26-i*6;g.beginPath();g.arc(P.x,P.y-10,e.r*.82,b-1.5+i*.15,b);g.stroke()}g.lineCap='butt';
  for(let i=0;i<14;i++){const bb=b-i*.1;part(P.x+Math.cos(bb)*e.r*.82,P.y-10+Math.sin(bb)*e.r*.82,R(-40,40),R(-80,-10),.4,pick(SKYC),R(4,8))}
  g.globalAlpha=(1-k)*.8;g.strokeStyle='#ff7a2a';g.lineWidth=8*(1-k);g.beginPath();g.ellipse(P.x,P.y,e.r*(.4+k*.9),e.r*(.25+k*.55),0,0,6.28);g.stroke();for(let i=0;i<12;i++){const bb=i/12*6.28;flameWing(P.x+Math.cos(bb)*e.r*(.4+k*.9),P.y+Math.sin(bb)*e.r*(.25+k*.55),.35,Math.sin(T*12+i))}g.globalAlpha=1},
 howlring:(e)=>{const k=e.t/e.dur,c=e.col||'#efe4cc';g.globalAlpha=1-k;g.strokeStyle=c;for(let i=0;i<(e.col?5:3);i++){const kk=Math.min(1,k*1.4+i*.1);g.lineWidth=(e.col?10:6)-i*1.5;g.beginPath();g.ellipse(e.x,e.y,e.r*kk,e.r*kk*.6,0,0,6.28);g.stroke()}
  if(e.col){g.fillStyle='rgba(255,60,20,.12)';g.beginPath();g.ellipse(e.x,e.y,e.r*Math.min(1,k*1.4),e.r*Math.min(1,k*1.4)*.6,0,0,6.28);g.fill()}g.globalAlpha=1},
 inferno:(e)=>{for(const f of e.balls){const fy=f.y-f.z,tx=f.dx||0;g.globalAlpha=.35;E(f.x,f.y,34*(1-f.z/400)+10,13,'#ff3d1f');g.globalAlpha=1;for(let i=1;i<9;i++)C(f.x-tx*i*.06,fy-i*14,16-i*1.6,`rgba(255,${200-i*18},60,${.55-i*.06})`);
  if(f.bolt){g.strokeStyle='#e6d2ff';g.lineWidth=3;g.beginPath();g.moveTo(f.x+R(-10,10),fy-60);g.lineTo(f.x+R(-8,8),fy-30);g.lineTo(f.x,fy);g.stroke()}C(f.x,fy,17,'#ff5a1f');C(f.x,fy,10,'#ffd23a');C(f.x-3,fy-3,5,'#fff3b0')}},
 mushroom:(e)=>{const k=e.t/e.dur,a=1-k,h=40+k*150;g.globalAlpha=a*.9;const gr=g.createLinearGradient(0,e.y-h,0,e.y);gr.addColorStop(0,'rgba(255,240,180,.9)');gr.addColorStop(.5,'rgba(255,122,42,.8)');gr.addColorStop(1,'rgba(90,20,10,.6)');g.fillStyle=gr;
  g.beginPath();g.moveTo(e.x-18-k*10,e.y);g.lineTo(e.x-10,e.y-h*.75);g.lineTo(e.x+10,e.y-h*.75);g.lineTo(e.x+18+k*10,e.y);g.fill();for(let i=0;i<7;i++){const b=i/7*6.28+k;C(e.x+Math.cos(b)*(30+k*40),e.y-h+Math.sin(b)*(14+k*14),26+k*16,i%2?'rgba(255,122,42,.85)':'rgba(255,90,31,.85)')}C(e.x,e.y-h,30+k*20,'rgba(255,220,120,.9)');g.globalAlpha=1},
 coil:(e)=>{for(const m of e.L){if(m.dead)continue;const r=m.r+18,k=Math.min(1,e.t*4);g.lineCap='round';for(let i=0;i<3;i++){g.strokeStyle=i%2?'#d8402a':'#ff7a3a';g.lineWidth=12;g.beginPath();g.ellipse(m.x,m.y-6-i*12+Math.sin(T*10+i)*2,r,r*.45,0,0,6.28*k);g.stroke();g.strokeStyle='#ffd98a';g.lineWidth=3;g.stroke()}g.lineCap='butt'}
  g.strokeStyle='rgba(216,64,42,.5)';g.lineWidth=10;g.beginPath();g.moveTo(P.x,P.y-30);for(const m of e.L)if(!m.dead)g.lineTo(m.x,m.y-20);g.stroke()},
 pearl:(e)=>{const gp=g.createRadialGradient(e.x,e.y-20,1,e.x,e.y-20,24);gp.addColorStop(0,'#ffffff');gp.addColorStop(.4,'#bfe9ff');gp.addColorStop(1,'rgba(160,220,255,0)');g.fillStyle=gp;g.beginPath();g.arc(e.x,e.y-20,24,0,6.28);g.fill();C(e.x,e.y-20,8,'#f4fbff');
  for(let i=0;i<3;i++){const b=R(0,6.28);g.strokeStyle='#e6d2ff';g.lineWidth=2;g.beginPath();g.moveTo(e.x,e.y-20);g.lineTo(e.x+Math.cos(b)*22,e.y-20+Math.sin(b)*22);g.stroke()}}});
GROUND3.mushroom=0;GROUND3.coil=0;GROUND3.pearl=0;
Object.assign(UP3,{
 inferno:(e,dt)=>{e.tt-=dt;if(e.tt<=0&&e.t<e.dur-.4){e.tt=e.storm?.11:.14;const b=R(0,6.28),r=Math.sqrt(Math.random())*e.r;e.balls.push({x:P.x+Math.cos(b)*r,y:P.y+Math.sin(b)*r*.75,z:R(340,420),dx:R(-200,200),bolt:e.storm&&Math.random()<.4})}
  for(const f of e.balls){f.z-=1100*dt;f.x+=f.dx*dt*.15;if(f.z<=0&&!f.done){f.done=1;for(const m of targets())if(D(f.x,f.y,m.x,m.y)<64+m.r)dealDmg(m,e.dmg,Math.atan2(m.y-f.y,m.x-f.x),220,f.bolt?{...e.eff,stun:.3}:e.eff,e.src);
   BURST2.dragon(f.x,f.y,64,1);decal({k:'scorch',x:f.x,y:f.y,r:40,dur:6});if(Math.random()<.35)zones.push({el:'fire',x:f.x,y:f.y,r:34,dur:2,t:0,tick:.4,tt:0,dmg:e.dmg*.15,eff:{burn:1},own:1,col:'#ff5a1f',src:e.src});
   if(f.bolt){bolts.push({pts:[[f.x+R(-30,30),f.y-420],[f.x+R(-20,20),f.y-200],[f.x,f.y]],l:.3,col:'#e6d2ff'});SFX.zap()}shake=Math.max(shake,4);if(Math.random()<.4)SND3.fist()}}e.balls=e.balls.filter(f=>!f.done)},
 coil:(e,dt)=>{e.tt-=dt;if(e.tt<=0){e.tt=.25;for(const m of e.L)if(!m.dead){dealDmg(m,e.dmg,0,0,e.eff,e.src);debris(m.x,m.y,3,['#d8402a','#ffd23a'],.5,4)}tone(90,.08,'square',.04)}},
 pearl:(e,dt)=>{if(!e.tg||e.tg.dead){const t=nearT3(e.x,e.y,e.rg,e.hit);if(!t||e.n<=0){e.t=e.dur;return}e.tg=t}const t=e.tg,an=Math.atan2(t.y-e.y,t.x-e.x),sp=900*dt;
  if(D(e.x,e.y,t.x,t.y)<sp+t.r){e.x=t.x;e.y=t.y;e.hit.add(t);e.n--;dealDmg(t,e.dmg,an,200,e.eff,e.src);bolts.push({pts:[[e.lx,e.ly-20],[t.x,t.y-20]],l:.3,col:'#bfe9ff'});addFx({k:'spark',x:t.x,y:t.y,dur:.3});SND2pearl();e.lx=t.x;e.ly=t.y;e.tg=null;shake=Math.max(shake,3)}
  else{e.x+=Math.cos(an)*sp;e.y+=Math.sin(an)*sp}}});
const SND2pearl=()=>SND4.pearl();

/* ---------- new/upgraded kinds ---------- */
const _runAct2_5=runAct2;
runAct2=function(a,id,dmgBase,src,face,col){const dmg=(a.d||0)*dmgBase;
 if(id==='dragon'){switch(a.k){
  case'twin':{for(const s of[-1,1])proj.push({x:P.x+Math.cos(face)*30,y:P.y-(P.z||0)*.5+Math.sin(face)*20,vx:Math.cos(face)*a.spd,vy:Math.sin(face)*a.spd,a:face,r:a.r,dmg,kb:140,hit:new Set(),life:a.life,l0:a.life,eff:a.eff,boom:55,vis:'dtwin',ph:s,col:s>0?'#ff7a2a':'#7dffc8',own:1,src,el:'dragon'});SFX2.dragon(.7);return true}
  case'coil':{const L=targets().filter(m=>D(P.x,P.y,m.x,m.y)<a.rg).sort((p,q)=>D(P.x,P.y,p.x,p.y)-D(P.x,P.y,q.x,q.y)).slice(0,a.n);if(!L.length){text(P.x,P.y-60,'Nothing to coil','#ccc',13);P.cd.dragon0=T+1;return true}
   for(const m of L)m.root=Math.max(m.root||0,big(m)?.5:a.eff.root);push3({k:'coil',L,dur:1.5,tt:0,dmg,eff:{burn:1},src});SND4.gust();shake=Math.max(shake,6);return true}
  case'pearl':{push3({k:'pearl',x:P.x,y:P.y,lx:P.x,ly:P.y,rg:a.rg,n:a.n,dmg,eff:a.eff,src,hit:new Set(),dur:4});SND4.thunder();return true}
 }}
 const r=_runAct2_5(a,id,dmgBase,src,face,col);
 if(r&&id==='dragon'){
  if(a.k==='breath'){const e=ents3[ents3.length-1];if(e&&e.k==='breath')e.awk=a.awk;flash=Math.max(flash,.12)}
  if(a.k==='gust'){addFx({k:'shock',x:P.x+Math.cos(face)*60,y:P.y+Math.sin(face)*60,r:a.rg*.8,dur:.4});if(a.storm){for(const m of targets()){const d=D(P.x,P.y,m.x,m.y),an=Math.atan2(m.y-P.y,m.x-P.x);if(d<a.rg+m.r&&Math.abs(AD(an,face))<a.w){const mm=m;after(.2,()=>{if(mm.dead)return;bolts.push({pts:[[mm.x+R(-30,30),mm.y-420],[mm.x,mm.y]],l:.3,col:'#e6d2ff'});dealDmg(mm,dmg*.5,0,0,{stun:.3},src)})}}SND4.thunder()}}
  if(a.k==='drush'){after(.42,()=>{for(let i=0;i<3;i++)addFx({k:'slash',x:P.x+Math.cos(face)*40,y:P.y-8+Math.sin(face)*40+(i-1)*16,a:face+(i-1)*.2,r:90,w:1,el:'fire',dur:.3});circHit(P.x+Math.cos(face)*50,P.y+Math.sin(face)*50,90,dmg*.6,400,a.eff,src);shake=Math.max(shake,9);SND3.punch();if(a.storm){bolts.push({pts:[[P.x,P.y-420],[P.x+Math.cos(face)*50,P.y+Math.sin(face)*50]],l:.3,col:'#e6d2ff'});SND4.thunder()}})}
  if(a.k==='roar'){roarT=1.1;addFx({k:'shock',x:P.x,y:P.y,r:a.r*1.2,dur:.6});for(const m of targets())if(D(P.x,P.y,m.x,m.y)<a.r+m.r&&!big(m)){m.kx+=Math.cos(Math.atan2(m.y-P.y,m.x-P.x))*500;m.ky+=Math.sin(Math.atan2(m.y-P.y,m.x-P.x))*500}}
  if(a.k==='inferno'){darkT=a.dur+.5;const e=ents3[ents3.length-1];if(e&&e.k==='inferno')e.storm=a.storm}
  if(a.k==='ddive'){P.leap.big=1;P.leap.storm=a.storm;after(P.leap.dur,()=>{push3({k:'mushroom',x:P.x,y:P.y,dur:1.2});decal({k:'crack',x:P.x,y:P.y,r:a.r*.6,dur:7,L:crackPts(a.r*.6)});decal({k:'scorch',x:P.x,y:P.y,r:a.r*.5,dur:7});flash=Math.max(flash,.5);hitStop=Math.max(hitStop,.12);
   if(a.storm){for(let i=0;i<8;i++){const b=i/8*6.28,x=P.x+Math.cos(b)*a.r*.7,y=P.y+Math.sin(b)*a.r*.5;bolts.push({pts:[[x+R(-20,20),y-420],[x,y]],l:.35,col:'#e6d2ff'})}SND4.thunder()}SND4.boom()})}}
 return r};
/* Dragon Dive / Sky Dive: shoot high then meteor plunge with a fire trail */
const _upNew5=upNew;upNew=function(dt){_upNew5(dt);upDFace(dt);if(roarT>0)roarT-=dt;if(darkT>0)darkT-=dt;applyDragonMode();
 if(P.leap&&P.leap.ddive&&P.leap.big){const k=P.leap.t/P.leap.dur;P.z=k<.55?34+Math.sin(k/.55*Math.PI/2)*300:34+300*(1-(k-.55)/.45)**2;if(k>.55)for(let i=0;i<4;i++)part(P.x+R(-20,20),P.y-P.z+R(-10,30),R(-40,40),R(-200,-80),.4,pick(P.leap.storm?['#ffffff','#e6d2ff','#ffd23a']:SKYC),R(5,10))}};
VIS3.dfire=(p,a)=>{for(let i=1;i<7;i++){const s=Math.sin(p.life*30+i)*6;C(p.x-Math.cos(a)*i*9-Math.sin(a)*s,p.y-Math.sin(a)*i*9+Math.cos(a)*s,p.r-i*1.8,`rgba(255,${150-i*15},40,${.55-i*.07})`)}C(p.x,p.y,p.r+3,'rgba(255,90,31,.4)');C(p.x,p.y,p.r,'#ff5a1f');C(p.x,p.y,p.r*.62,'#ffd23a');C(p.x+2,p.y-2,p.r*.32,'#fff3b0');if(Math.random()<.5)part(p.x,p.y,R(-60,60),R(-60,60),.3,pick(SKYC),R(3,6))};
VIS3.dtwin=(p,a)=>{const s=Math.sin((p.l0-p.life)*22)*14*p.ph,x=p.x-Math.sin(a)*s,y=p.y+Math.cos(a)*s;for(let i=1;i<6;i++){const s2=Math.sin((p.l0-p.life+i*.02)*22)*14*p.ph;C(p.x-Math.cos(a)*i*9-Math.sin(a)*s2,p.y-Math.sin(a)*i*9+Math.cos(a)*s2,p.r-i*2,p.ph>0?`rgba(255,140,40,${.5-i*.08})`:`rgba(125,255,200,${.5-i*.08})`)}C(x,y,p.r,p.col);C(x,y,p.r*.55,'#fff3b0')};
/* screen tint for Dragon Roar and Inferno */
const _dts5=drawTimeStop;drawTimeStop=function(){_dts5();if(darkT>0){g.fillStyle=`rgba(30,5,0,${Math.min(.45,darkT*.4)})`;g.fillRect(0,0,W,H)}if(roarT>0){g.fillStyle=`rgba(200,30,10,${roarT*.25})`;g.fillRect(0,0,W,H)}};

/* ---------- Dragon Form cutscene: fire tornado ---------- */
upDForm=function(dt){const c=cine,t=c.t,awk=dAwk();c.dur=2.7;if(t<1.9){P.z=Math.min(1,t/1.6)*70;shake=Math.min(14,t*8);for(let i=0;i<9;i++){const h=R(0,180),b=T*9+i*.7+h*.02,r=30+h*.45;part(P.x+Math.cos(b)*r,P.y-h+Math.sin(b)*r*.3,-Math.sin(b)*220,Math.cos(b)*60-60,.35,pick(awk?['#ffd23a','#7dffc8','#ffffff','#ff7a2a']:SKYC),R(5,10))}
  if(at2(c,.3)||at2(c,.9)||at2(c,1.4))noise(.6,.08,'bandpass',600,1600)}
 if(!c.go&&t>=1.9){c.go=1;startForm('dragon',c.s.a[0].dur);flash=1;shake=30;hitStop=.16;SND4.roar();if(awk)SND4.thunder();addFx({k:'shock',x:P.x,y:P.y,r:420,dur:.7});for(let i=0;i<12;i++){const b=i/12*6.28;BURST2.dragon(P.x+Math.cos(b)*180,P.y+Math.sin(b)*130,70,1);if(awk&&i%2)bolts.push({pts:[[P.x+Math.cos(b)*180,P.y+Math.sin(b)*130-420],[P.x+Math.cos(b)*180,P.y+Math.sin(b)*130]],l:.35,col:'#e6d2ff'})}circHit(P.x,P.y,240,c.base*2.2,650,{burn:3},{id:'dragon',sk:1})}
 if(t>=c.dur){cine=null;P.di=.6}};
drawDFormCine=function(){const t=cine.t,dur=cine.dur,k=Math.min(1,t*3,(dur-t)*3),bh=H*.13*k,awk=dAwk();const gr=g.createRadialGradient(W/2,H/2,H*.15,W/2,H/2,H*.9);gr.addColorStop(0,'rgba(255,90,20,0)');gr.addColorStop(1,awk?`rgba(10,60,40,${.6*k})`:`rgba(110,20,0,${.6*k})`);g.fillStyle=gr;g.fillRect(0,0,W,H);
 const cx=W/2,cy=H/2;if(t<1.95){const p=Math.min(1,t/1.8);g.globalAlpha=.55*k;for(let i=0;i<14;i++){const yy=cy+40-i*16*p*1.6,w=(30+i*9)*p;g.strokeStyle=i%2?'#ffb347':'#ff5a1f';g.lineWidth=8;g.beginPath();g.ellipse(cx,yy,w,w*.25,0,-T*10-i,-T*10-i+4.5);g.stroke()}
  if(t>.9){g.globalAlpha=Math.min(.75,(t-.9)*1.2);g.save();g.translate(cx,cy-30);g.scale(2.4,2.4);g.fillStyle='#200800';g.beginPath();g.moveTo(0,-20);g.quadraticCurveTo(-60,-70,-110,-40);g.quadraticCurveTo(-60,-30,-20,0);g.quadraticCurveTo(0,20,20,0);g.quadraticCurveTo(60,-30,110,-40);g.quadraticCurveTo(60,-70,0,-20);g.fill();C(0,-28,12,'#200800');C(4,-30,2.5,awk?'#7dffc8':'#ffe14a');g.restore()}g.globalAlpha=1}
 g.fillStyle='#000';g.fillRect(0,0,W,bh);g.fillRect(0,H-bh,W,bh);
 if(t>.6){const a=Math.min(1,(t-.6)*4,(dur-t)*5),y=H-bh-40;g.globalAlpha=a;g.fillStyle=awk?'rgba(5,40,28,.8)':'rgba(40,8,0,.8)';g.fillRect(0,y-50,W,74);label(W/2,y,awk?'AWAKENED DRAGON':'DRAGON FORM',awk?'#7dffc8':'#ffb347',W<600?34:58,"'Pirata One',serif",400);label(W/2,y+20,awk?'Dragon Fruit · Awakened Transformation':'Dragon Fruit · Transformation','#f6ead0',14);g.globalAlpha=1}};
