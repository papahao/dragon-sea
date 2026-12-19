/* Dragon Sea — element effects, world detail, weather */
const ELMAP={combat:'fist',tidal:'water',iron:'iron',ember:'fire',thunder:'storm',cutlass:'steel',coral:'coral',twin:'twin',moon:'moon',anchor:'anchor',katana:'fire',
 flint:'gun',blunder:'gun',harpoon:'harpoon',cannon:'cannon',rifle:'storm',flame:'fire',frost:'ice',gale:'wind',venom:'venom',quake:'quake',storm:'storm',shadow:'shadow',magma:'magma'};
for(const id in ITEMS)ITEMS[id].el=ELMAP[id];
const ELC={fire:'#ffb347',ice:'#cdefff',wind:'#c8ffe8',venom:'#b6ff6a',quake:'#f0cf8a',storm:'#efe2ff',shadow:'#d0b4ff',magma:'#ff9a6a',water:'#a8e6ff',fist:'#ffffff',iron:'#e0e6ea',steel:'#ffffff',coral:'#ffb8ad',twin:'#c8f5ee',moon:'#eef2ff',anchor:'#e6e9ed',gun:'#ffe9a0',harpoon:'#dfe5ea',cannon:'#ffd08a'};
const colEl=c=>({'#bfe9ff':'ice','#ff7a2a':'fire','#ff5a1f':'magma','#8fd14f':'venom','#9be15d':'venom','#c9a36a':'quake','#b0a48a':'quake','#ffd23a':'storm','#ff4b3a':'fire'})[c]||'fire';
const ELNAME={burn:'Burn',poison:'Poison',frz:'Freeze',slow:'Slow',stun:'Stun',root:'Root'};

let fx=[],decals=[],gp=[],gulls=[],wx=[],callout=null,lightT=4,lflash=0,footT=0,footSide=1;
const addFx=o=>{o.t=0;if(fx.length<260)fx.push(o)};
const decal=o=>{o.t=0;decals.push(o);if(decals.length>140)decals.shift()};
function debris(x,y,n,c,sp=1,s=5){for(let i=0;i<n;i++)if(gp.length<400)gp.push({x,y,z:R(0,10),vx:R(-1,1)*170*sp,vy:R(-1,1)*120*sp,vz:R(180,440)*sp,l:R(.6,1.1),m:1.1,c:typeof c==='string'?c:pick(c),s:R(s*.6,s*1.3)})}
const crackPts=(r)=>{const L=[];const n=4+Math.min(3,Math.floor(r/60));for(let i=0;i<n;i++){let a=i/n*6.283+R(-.3,.3),x=0,y=0;const seg=[[0,0]];const len=r*R(.4,.75);for(let d=0;d<len;d+=r/4){a+=R(-.5,.5);x+=Math.cos(a)*r/4;y+=Math.sin(a)*r/4*.7;seg.push([x,y])}L.push(seg)}return L};

/* --- skill effects by element --- */
function slashFx(el,x,y,a,rg,w){
 if(['fist','iron','water','fire','storm','thorn','magma'].includes(el)){const hx=x+Math.cos(a)*rg*.75,hy=y+Math.sin(a)*rg*.75;
  addFx({k:'impact',x:hx,y:hy-4,s:el==='iron'?22:16,col:ELC[el],dur:.2});
  if(el==='fire'||el==='magma')fireAt(hx,hy,30);if(el==='water')for(let i=0;i<8;i++)drop(hx,hy,'#a8e6ff');if(el==='fire')for(let i=0;i<6;i++)part(hx,hy,R(-80,80),R(-120,-20),.4,pick(['#ffb347','#ff5a1f']),5);
  if(el==='storm')addFx({k:'spark',x:hx,y:hy,dur:.25});if(el==='thorn')addFx({k:'spikes',x:hx,y:hy+6,r:30,el:'thorn',dur:.4,n:3});if(el==='magma'){for(let i=0;i<5;i++)drop(hx,hy,pick(['#ff5a1f','#ffb347']));decal({k:'scorch',x:hx,y:hy,r:18,dur:2})}return}
 addFx({k:'slash',x,y:y-4,a,r:rg,w,el,dur:.22})}
function drop(x,y,c){if(gp.length<400)gp.push({x,y,z:4,vx:R(-1,1)*120,vy:R(-1,1)*80,vz:R(150,300),l:.7,m:.7,c,s:R(2,4)})}
function burstFx(el,x,y,r,big){r=r||80;if(el==='fire'||el==='magma'||el==='sun')fireAt(x,y,r);if(typeof BURST2!=='undefined'&&BURST2[el]){BURST2[el](x,y,r,big);return}
 switch(el){
 case'fire':addFx({k:'flames',x,y,r,dur:.7,n:Math.min(14,4+r/12)});decal({k:'scorch',x,y,r:r*.9,dur:5});for(let i=0;i<12;i++)part(x+R(-r,r)*.6,y+R(-r,r)*.4,R(-30,30),R(-160,-60),R(.5,.9),pick(['#ffd23a','#ff7a2a','#ff5a1f']),R(3,6));break;
 case'magma':addFx({k:'geyser',x,y,r,dur:.8});decal({k:'cooled',x,y,r:r*.8,dur:7,seed:Math.random()*99});debris(x,y,10,['#ff5a1f','#ffb347','#5a1a10'],1,6);break;
 case'ice':addFx({k:'spikes',x,y,r,el,dur:.9,n:Math.min(14,5+r/14),ring:1});decal({k:'frost',x,y,r:r,dur:5});for(let i=0;i<10;i++)part(x+R(-r,r)*.6,y+R(-r,r)*.5,R(-20,20),R(-40,-10),R(.6,1),'#ffffff',R(2,4));break;
 case'coral':case'thorn':addFx({k:'spikes',x,y,r,el,dur:.8,n:el==='thorn'?7:6,ring:0});if(el==='thorn')decal({k:'puddle',x,y,r:r*.4,dur:2});break;
 case'sun':addFx({k:'sunburst',x,y,r,dur:.5});C(x,y,1,'#fff');decal({k:'scorch',x,y,r:r*.6,dur:3});for(let i=0;i<10;i++)part(x,y,R(-200,200),R(-200,200),.5,pick(['#ffe14a','#fff3b0']),4);break;
 case'quake':case'anchor':if(T-(burstFx.ct||0)>.15){burstFx.ct=T;decal({k:'crack',x,y,r:r,dur:3,L:crackPts(r)})}debris(x,y,big?16:9,['#8a6a4a','#a8885a','#6a5040'],big?1.3:1,6);addFx({k:'dust',x,y,r,dur:.6});break;
 case'storm':addFx({k:'sky',x,y,dur:.28,seed:Math.random()*99});addFx({k:'spark',x,y,dur:.35});decal({k:'scorch',x,y,r:r*.5,dur:3});break;
 case'shadow':addFx({k:'hands',x,y,r,dur:.9});for(let i=0;i<10;i++)addFx({k:'puff',x:x+R(-r,r)*.6,y:y+R(-r,r)*.4,s:R(10,20),col:'#2a1a4a',dur:R(.6,1)});break;
 case'wind':addFx({k:'swirl',x,y,r,dur:.5,col:'#d8fff0'});for(let i=0;i<6;i++)part(x+R(-r,r)*.5,y+R(-r,r)*.5,R(-200,200),R(-200,200),.5,pick(['#7ac943','#a8f0c8']),4);break;
 case'water':addFx({k:'wave',x,y,r,dur:.5});for(let i=0;i<16;i++)drop(x+R(-r,r)*.5,y+R(-r,r)*.4,pick(['#a8e6ff','#ffffff','#4fc3f7']));break;
 case'venom':addFx({k:'splat',x,y,r,dur:.5});decal({k:'puddle',x,y,r:r*.6,dur:4});for(let i=0;i<10;i++)drop(x,y,pick(['#9be15d','#7ac943']));break;
 case'cannon':case'gun':addFx({k:'boom',x,y,r,dur:.35});for(let i=0;i<6;i++)addFx({k:'puff',x:x+R(-r,r)*.4,y:y+R(-r,r)*.3,s:R(12,22),col:'#7a7a7a',dur:R(.7,1.1)});debris(x,y,6,['#5a4a3a','#8a6a4a'],1,4);break;
 case'moon':addFx({k:'moonring',x,y,r,dur:.5});break;
 default:addFx({k:'impact',x,y,s:r*.4,col:'#fff',dur:.25});addFx({k:'dust',x,y,r,dur:.5})}}
function muzzle(x,y,a,el){addFx({k:'muzzle',x:x+Math.cos(a)*30,y:y-4+Math.sin(a)*30,a,dur:.08,col:el==='storm'?'#e6d2ff':'#ffe9a0'});addFx({k:'puff',x:x+Math.cos(a)*34,y:y-4+Math.sin(a)*34,s:7,col:'#bbbbbb',dur:.5})}
function afterImg(x,y,col){addFx({k:'after',x,y,col,dur:.3})}
function doCallout(name,col){callout={n:name,col,t:1.4};cam.zk=1.14;flash=Math.max(flash,.18)}

/* --- draw effects --- */
function flameTongue(x,y,h,w,ph){const f=Math.sin(T*18+ph)*w*.3;g.beginPath();g.moveTo(x-w,y);g.quadraticCurveTo(x-w*.8,y-h*.5,x+f,y-h);g.quadraticCurveTo(x+w*.8,y-h*.5,x+w,y);g.closePath();g.fill()}
function drawFlames(x,y,r,n,k,seed){for(let i=0;i<n;i++){const a=(i*2.4+seed)%6.283,d=((i*.37+seed)%1)*r*.8,fx2=x+Math.cos(a)*d,fy=y+Math.sin(a)*d*.6,h=(26+((i*13)%20))*k*(r/90+.5),w=8+((i*7)%6);
 g.fillStyle='rgba(255,90,31,.85)';flameTongue(fx2,fy,h,w,i);g.fillStyle='rgba(255,179,71,.9)';flameTongue(fx2,fy,h*.65,w*.6,i+1);g.fillStyle='rgba(255,240,180,.9)';flameTongue(fx2,fy,h*.3,w*.3,i+2)}}
function drawSpike(x,y,h,w,c1,c2){g.fillStyle=c1;g.beginPath();g.moveTo(x-w,y);g.lineTo(x,y-h);g.lineTo(x+w,y);g.closePath();g.fill();g.fillStyle=c2;g.beginPath();g.moveTo(x-w*.2,y);g.lineTo(x,y-h);g.lineTo(x+w*.5,y);g.closePath();g.fill()}
function drawDecal(d){if(!vis(d.x,d.y,d.r+40))return;const a=Math.min(1,(d.dur-d.t)/1.2);g.globalAlpha=a;
 if(d.k==='scorch'){const gr=g.createRadialGradient(d.x,d.y,0,d.x,d.y,d.r);gr.addColorStop(0,'rgba(20,10,5,.55)');gr.addColorStop(1,'rgba(20,10,5,0)');g.fillStyle=gr;g.beginPath();g.ellipse(d.x,d.y,d.r,d.r*.65,0,0,6.28);g.fill()}
 else if(d.k==='frost'){g.fillStyle='rgba(220,245,255,.35)';g.beginPath();g.ellipse(d.x,d.y,d.r,d.r*.65,0,0,6.28);g.fill();g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=1.5;for(let i=0;i<8;i++){const a=i/8*6.28;g.beginPath();g.moveTo(d.x,d.y);g.lineTo(d.x+Math.cos(a)*d.r*.9,d.y+Math.sin(a)*d.r*.58);g.stroke()}}
 else if(d.k==='crack'){g.strokeStyle='rgba(40,25,15,.45)';g.lineWidth=2;for(const s of d.L){g.beginPath();g.moveTo(d.x+s[0][0],d.y+s[0][1]);for(const p of s)g.lineTo(d.x+p[0],d.y+p[1]);g.stroke()}}
 else if(d.k==='puddle'){E(d.x,d.y,d.r,d.r*.55,'rgba(122,201,67,.45)');C(d.x+d.r*.3,d.y-2,3+Math.sin(T*5+d.x)*1.5,'rgba(190,255,140,.7)')}
 else if(d.k==='cooled'){for(let i=0;i<5;i++){const a=i*1.3+d.seed,r=d.r*(.3+((i*.29+d.seed)%1)*.6);E(d.x+Math.cos(a)*r,d.y+Math.sin(a)*r*.6,d.r*.22,d.r*.13,'rgba(50,35,30,.8)');E(d.x+Math.cos(a)*r,d.y+Math.sin(a)*r*.6,d.r*.12,d.r*.05,`rgba(255,${90+60*Math.sin(T*3+i)|0},30,.6)`)}}
 else if(d.k==='foot'){E(d.x,d.y,3,2,'rgba(0,0,0,.18)')}
 g.globalAlpha=1}
function drawFx(o){if(!vis(o.x,o.y,200))return;const p=o.t/o.dur,a=1-p;if(FX2[o.k]){FX2[o.k](o,p,a);return}
 switch(o.k){
 case'slash':{const el=o.el,r=o.r,s=o.a-o.w,e=o.a+o.w;g.lineCap='round';
  if(el==='twin'){g.strokeStyle=`rgba(200,245,238,${a})`;g.lineWidth=4;for(const off of[-.45,.45]){g.save();g.translate(o.x+Math.cos(o.a)*r*.55,o.y+Math.sin(o.a)*r*.55);g.rotate(o.a+Math.PI/2+off);g.beginPath();g.moveTo(-r*.4,0);g.lineTo(r*.4,0);g.stroke();g.restore()}}
  else if(el==='fire'){for(const[c,dr,lw]of[['255,90,31',0,14],['255,179,71',-6,9],['255,240,180',-10,4]]){g.strokeStyle=`rgba(${c},${a})`;g.lineWidth=lw;g.beginPath();g.arc(o.x,o.y,r+dr,s,s+(e-s)*Math.min(1,p*3));g.stroke()}if(Math.random()<.5)part(o.x+Math.cos(o.a)*r,o.y+Math.sin(o.a)*r,0,-60,.4,'#ffb347',5)}
  else if(el==='moon'){g.strokeStyle=`rgba(230,236,255,${a})`;g.lineWidth=10;g.beginPath();g.arc(o.x,o.y,r,s,e);g.stroke();g.strokeStyle=`rgba(125,138,216,${a*.6})`;g.lineWidth=4;g.beginPath();g.arc(o.x,o.y,r-9,s,e);g.stroke();for(let i=0;i<4;i++){const b=s+(e-s)*(i+.5)/4;star(o.x+Math.cos(b)*(r+8),o.y+Math.sin(b)*(r+8),5*a,'#ffffff')}}
  else if(el==='coral'){g.strokeStyle=`rgba(255,138,122,${a})`;g.lineWidth=10;g.beginPath();g.arc(o.x,o.y,r,s,e);g.stroke();for(let i=0;i<5;i++){const b=s+(e-s)*i/4;C(o.x+Math.cos(b)*r,o.y+Math.sin(b)*r,4*a,'#ffd0c8')}}
  else if(el==='ice'){g.strokeStyle=`rgba(191,233,255,${a})`;g.lineWidth=11;g.beginPath();g.arc(o.x,o.y,r,s,e);g.stroke();g.strokeStyle=`rgba(255,255,255,${a})`;g.lineWidth=3;g.beginPath();g.arc(o.x,o.y,r+6,s,e);g.stroke();for(let i=0;i<4;i++){const b=s+(e-s)*(i+.5)/4;drawSpike(o.x+Math.cos(b)*r,o.y+Math.sin(b)*r,12*a,4,'#a9dcf5','#fff')}}
  else if(el==='anchor'){g.strokeStyle=`rgba(70,80,90,${a})`;g.lineWidth=18;g.beginPath();g.arc(o.x,o.y,r,s,e);g.stroke();g.strokeStyle=`rgba(255,255,255,${a*.8})`;g.lineWidth=3;g.beginPath();g.arc(o.x,o.y,r+8,s,e);g.stroke()}
  else{g.strokeStyle=`rgba(255,255,255,${a*.9})`;g.lineWidth=8;g.beginPath();g.arc(o.x,o.y,r,s,e);g.stroke();g.strokeStyle=`rgba(180,200,220,${a*.5})`;g.lineWidth=3;g.beginPath();g.arc(o.x,o.y,r-8,s,e);g.stroke()}
  g.lineCap='butt';break}
 case'impact':{const s=o.s*(.6+p*.9);g.fillStyle=o.col;g.globalAlpha=a;g.beginPath();for(let i=0;i<16;i++){const b=i/16*6.283,rr=i%2?s*.45:s;g.lineTo(o.x+Math.cos(b)*rr,o.y+Math.sin(b)*rr)}g.closePath();g.fill();g.globalAlpha=1;break}
 case'flames':g.globalAlpha=Math.min(1,a*1.5);drawFlames(o.x,o.y,o.r,o.n|0,1-p*.6,o.x%7);g.globalAlpha=1;break;
 case'geyser':{const h=o.r*1.6*Math.sin(Math.min(1,p*1.6)*Math.PI*.5)*(1-Math.max(0,p-.6)*2.5);g.globalAlpha=Math.min(1,a*2);for(let i=0;i<7;i++){const yy=o.y-h*i/7,w=o.r*.32*(1-i/9);E(o.x+Math.sin(T*10+i)*4,yy,w,w*.6,i%2?'#ff7a2a':'#ff3d1f')}E(o.x,o.y-h,o.r*.22,o.r*.16,'#ffd23a');E(o.x,o.y,o.r*.6,o.r*.3,'rgba(255,90,31,.6)');g.globalAlpha=1;break}
 case'spikes':{const n=o.n|0,up=Math.min(1,p*6),dn=p>.7?1-(p-.7)/.3:1,c1=o.el==='ice'?'#a9dcf5':o.el==='coral'?'#ff8a7a':o.el==='thorn'?'#4f7a3a':'#8a6a4a',c2=o.el==='ice'?'#ffffff':o.el==='coral'?'#ffd0c8':o.el==='thorn'?'#a7c46a':'#b89a6a';
  for(let i=0;i<n;i++){const b=i/n*6.283+o.x,d=o.ring?o.r*(.55+((i*.37)%1)*.4):((i*.53)%1)*o.r*.8,sx=o.x+Math.cos(b)*d,sy=o.y+Math.sin(b)*d*.6;drawSpike(sx,sy,(22+(i*11)%22)*up*dn*(o.r/90+.4),7+(i%3)*2,c1,c2)}
  if(o.ring)drawSpike(o.x,o.y,48*up*dn*(o.r/90+.3),13,c1,c2);break}
 case'dust':g.globalAlpha=a*.6;for(let i=0;i<8;i++){const b=i/8*6.28,rr=o.r*(.4+p*.8);C(o.x+Math.cos(b)*rr,o.y+Math.sin(b)*rr*.6,10+p*14,'#c9b08a')}g.globalAlpha=1;break;
 case'sky':{seed=Math.floor(o.seed*1000);g.strokeStyle=`rgba(240,230,255,${a})`;g.lineWidth=6;const pts=[[o.x+rnd()*60-30,o.y-520]];for(let i=1;i<=8;i++)pts.push([o.x+(rnd()-.5)*50*(1-i/8),o.y-520+i*65]);g.beginPath();g.moveTo(pts[0][0],pts[0][1]);for(const q of pts)g.lineTo(q[0],q[1]);g.stroke();
  g.lineWidth=2.5;g.strokeStyle='#ffffff';g.stroke();g.lineWidth=2;g.strokeStyle=`rgba(201,155,255,${a})`;for(const bi of[3,5]){g.beginPath();g.moveTo(pts[bi][0],pts[bi][1]);g.lineTo(pts[bi][0]+(rnd()-.5)*90,pts[bi][1]+40);g.lineTo(pts[bi][0]+(rnd()-.5)*120,pts[bi][1]+80);g.stroke()}
  C(o.x,o.y,40*a,'rgba(255,255,255,.35)');break}
 case'spark':for(let i=0;i<6;i++){const b=i*1.05+T*20,l=12+Math.random()*18;g.strokeStyle=`rgba(255,240,150,${a})`;g.lineWidth=2;g.beginPath();g.moveTo(o.x,o.y);g.lineTo(o.x+Math.cos(b)*l,o.y+Math.sin(b)*l);g.stroke()}break;
 case'hands':{const n=6;for(let i=0;i<n;i++){const b=i/n*6.283+.4,d=o.r*.55,hx=o.x+Math.cos(b)*d,hy=o.y+Math.sin(b)*d*.6,up=Math.min(1,p*4)*(p>.75?1-(p-.75)*4:1),H=46*up,curl=Math.min(1,p*2);
  g.fillStyle='rgba(20,8,40,.9)';g.fillRect(hx-5,hy-H,10,H);C(hx,hy-H,8*up,'#1a0a30');g.strokeStyle='#2a1450';g.lineWidth=3;for(let f=0;f<4;f++){const fa=-Math.PI/2+(f-1.5)*.4;g.beginPath();g.moveTo(hx,hy-H);g.quadraticCurveTo(hx+Math.cos(fa)*14,hy-H+Math.sin(fa)*14,hx+Math.cos(fa+curl*1.2)*10,hy-H+Math.sin(fa+curl*1.2)*10);g.stroke()}
  C(hx,hy-H,3,'rgba(201,155,255,.8)')}E(o.x,o.y,o.r*.8,o.r*.45,`rgba(40,20,80,${a*.4})`);break}
 case'puff':C(o.x,o.y-p*30,o.s*(1+p*1.4),o.col.length===7?o.col+Math.floor(a*120).toString(16).padStart(2,'0'):o.col);break;
 case'swirl':g.strokeStyle=o.col;g.lineWidth=4;g.globalAlpha=a;for(let i=0;i<4;i++){const rr=o.r*(.3+i*.2)*(.5+p);g.beginPath();g.ellipse(o.x,o.y,rr,rr*.6,0,T*10+i,T*10+i+2.4);g.stroke()}g.globalAlpha=1;break;
 case'wave':g.strokeStyle=`rgba(255,255,255,${a})`;g.lineWidth=5;g.beginPath();g.ellipse(o.x,o.y,o.r*(.4+p*.7),o.r*(.25+p*.45),0,0,6.28);g.stroke();g.strokeStyle=`rgba(79,195,247,${a})`;g.lineWidth=10;g.beginPath();g.ellipse(o.x,o.y,o.r*(.3+p*.6),o.r*(.2+p*.38),0,0,6.28);g.stroke();break;
 case'splat':for(let i=0;i<7;i++){const b=i*.9,rr=o.r*.5*Math.min(1,p*4);C(o.x+Math.cos(b)*rr,o.y+Math.sin(b)*rr*.6,(8-i%3*2)*a,'#9be15d')}break;
 case'boom':{C(o.x,o.y,o.r*(.4+p*.8),`rgba(255,200,90,${a*.7})`);C(o.x,o.y,o.r*(.25+p*.5),`rgba(255,250,220,${a})`);break}
 case'moonring':g.strokeStyle=`rgba(230,236,255,${a})`;g.lineWidth=6;g.beginPath();g.arc(o.x,o.y,o.r*(.4+p*.7),0,6.28);g.stroke();for(let i=0;i<8;i++){const b=i/8*6.28+p*2;star(o.x+Math.cos(b)*o.r*(.4+p*.7),o.y+Math.sin(b)*o.r*(.4+p*.7),6*a,'#fff')}break;
 case'muzzle':g.globalAlpha=a;star(o.x,o.y,14,o.col);g.globalAlpha=1;break;
 case'after':g.globalAlpha=a*.5;C(o.x,o.y+2,12,o.col);C(o.x,o.y-13,10,o.col);g.globalAlpha=1;break;
 case'fish':{const x=o.x+(o.dx*p),y=o.y-Math.sin(p*Math.PI)*40;g.save();g.translate(x,y);g.rotate(Math.atan2(-Math.cos(p*Math.PI)*40*Math.PI,o.dx)*.6);E(0,0,9,4,'#c8d8e0');tri(-8,0,-14,-5,-14,5,'#a8b8c0');g.restore();if(p<.08||p>.92)C(o.x+(p>.5?o.dx:0),o.y,6,'rgba(255,255,255,.6)');break}}}
function star(x,y,s,c){g.fillStyle=c;g.beginPath();for(let i=0;i<8;i++){const b=i/8*6.283,rr=i%2?s*.35:s;g.lineTo(x+Math.cos(b)*rr,y+Math.sin(b)*rr)}g.closePath();g.fill()}
function drawGp(){for(const q of gp){if(!vis(q.x,q.y,20))continue;g.globalAlpha=Math.max(0,q.l/q.m);if(q.z>2)E(q.x,q.y,q.s*.8,q.s*.3,'rgba(0,0,0,.15)');C(q.x,q.y-q.z,q.s,q.c)}g.globalAlpha=1}
function upFx2(dt){for(const o of fx)o.t+=dt;fx=fx.filter(o=>o.t<o.dur);for(const d of decals)d.t+=dt;decals=decals.filter(d=>d.t<d.dur);
 for(const q of gp){q.vz-=900*dt;q.z+=q.vz*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.z<0){q.z=0;q.vz*=-.3;q.vx*=.5;q.vy*=.5}q.l-=dt}gp=gp.filter(q=>q.l>0);
 if(callout){callout.t-=dt;if(callout.t<=0)callout=null}
 // footprints
 if(!P.sail&&!P.dead&&P.moving&&landAt(P.x,P.y)){footT-=dt;if(footT<=0){footT=.22;footSide*=-1;const a=P.mvA+Math.PI/2;decal({k:'foot',x:P.x+Math.cos(a)*4*footSide,y:P.y+12+Math.sin(a)*3*footSide,r:4,dur:3})}}
 // gulls
 if(gulls.length<5&&Math.random()<dt*.6){const side=Math.random()<.5?-1:1,y=cam.y+R(-H,H)/Z;gulls.push({x:cam.x-side*(W/Z),y,vx:side*R(90,140),vy:R(-20,20),ph:R(0,6)})}
 for(const b of gulls){b.x+=b.vx*dt;b.y+=b.vy*dt;b.ph+=dt*8}gulls=gulls.filter(b=>Math.abs(b.x-cam.x)<W/Z*1.3);
 // fish
 if(P.sail&&Math.random()<dt*.8){const a=R(0,6.28),r=R(120,320),x=P.x+Math.cos(a)*r,y=P.y+Math.sin(a)*r;if(water(x,y))addFx({k:'fish',x,y,dx:R(-60,60),dur:.9})}
 lightT-=dt;lflash=Math.max(0,lflash-dt*3)}
function drawGulls(){for(const b of gulls){if(!vis(b.x,b.y,40))continue;E(b.x+30,b.y+60,6,2,'rgba(0,0,0,.12)');const f=Math.sin(b.ph)*6;g.strokeStyle='#f6f6f6';g.lineWidth=2.5;g.beginPath();g.moveTo(b.x-10,b.y-f);g.quadraticCurveTo(b.x-4,b.y-4,b.x,b.y);g.quadraticCurveTo(b.x+4,b.y-4,b.x+10,b.y-f);g.stroke()}}

/* --- ground detail --- */
const details=[];
for(const I of IS){seed=I.id*331+7;let area=0;for(const s of I.S)area+=s[2]*s[3];const n=Math.min(420,Math.round(area/3500));
 for(let i=0;i<n;i++){const s=I.S[Math.floor(rnd()*I.S.length)],a=rnd()*6.283,rim=rnd()<.25,r=rim?.88+rnd()*.1:Math.sqrt(rnd())*.84,x=s[0]+Math.cos(a)*s[2]*r,y=s[1]+Math.sin(a)*s[3]*r;
  if(I.L&&Math.hypot(x-I.L[0],y-I.L[1])<I.L[2]*.7)continue;details.push({x,y,k:rnd(),rim,I})}}
function drawDetail(o){if(!vis(o.x,o.y,20))return;const x=o.x,y=o.y,t=o.I.deco,k=o.k;
 if(o.rim){if(t==='snow'){E(x,y,8,3,'#ffffff')}else if(t==='lava'){E(x,y,4,2,'#2a201d')}else if(k<.4){g.fillStyle=pick2(k,['#f6d2c8','#fff2e0','#ffb8ad']);g.beginPath();g.arc(x,y,4,Math.PI,0);g.fill()}else if(k<.7)E(x,y,3,2,'#c8b48a');else{g.strokeStyle='rgba(160,130,80,.4)';g.lineWidth=1.5;g.beginPath();g.arc(x,y,9,3.6,5.8);g.stroke()}return}
 if(t==='palm'){if(k<.5){g.strokeStyle='#4f9a36';g.lineWidth=2;g.beginPath();g.moveTo(x-4,y);g.lineTo(x-6,y-7);g.moveTo(x,y);g.lineTo(x,y-9);g.moveTo(x+4,y);g.lineTo(x+6,y-7);g.stroke()}else if(k<.75){C(x,y-3,2.8,pick2(k,['#ffde59','#ff7ab6','#ffffff','#b48aff']));C(x,y-3,1.2,'#ffb347')}else E(x,y,4,3,'#9aa0a0')}
 else if(t==='jungle'){if(k<.45){g.strokeStyle='#2f7a3c';g.lineWidth=2;for(let i=0;i<4;i++){const b=-2.4+i*.55;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+Math.cos(b)*8,y+Math.sin(b)*8-4,x+Math.cos(b)*13,y+Math.sin(b)*10)}g.stroke()}else if(k<.65){g.fillStyle='#f6ead0';g.fillRect(x-1.5,y-6,3,6);E(x,y-7,6,3.5,'#d9452f');C(x-2,y-8,1,'#fff')}else E(x,y,5,2.5,'#2a6a34')}
 else if(t==='snow'){if(k<.5){E(x,y,10,4,'#ffffff');E(x-2,y-1,6,2,'#e8f4fa')}else if(k<.7){g.strokeStyle='rgba(150,190,210,.6)';g.lineWidth=1.2;g.beginPath();g.moveTo(x-8,y);g.lineTo(x,y+2);g.lineTo(x+6,y-3);g.stroke()}else E(x,y,4,3,'#a9c4d4')}
 else if(t==='desert'){if(k<.45){g.strokeStyle='rgba(180,140,80,.45)';g.lineWidth=2;g.beginPath();g.arc(x,y,14,3.5,5.9);g.stroke()}else if(k<.6){g.strokeStyle='#f6ead0';g.lineWidth=2.5;g.beginPath();g.moveTo(x-6,y);g.lineTo(x+6,y-2);g.stroke();C(x-6,y,2.5,'#f6ead0');C(x+6,y-2,2.5,'#f6ead0')}else E(x,y,4,2.5,'#b8945a')}
 else if(t==='lava'){if(k<.4){g.strokeStyle=`rgba(255,110,40,${.3+.3*Math.sin(T*2+x)})`;g.lineWidth=2;g.beginPath();g.moveTo(x-8,y);g.lineTo(x-2,y+3);g.lineTo(x+7,y-1);g.stroke()}else E(x,y,5,3,'#2a201d')}
 else if(t==='storm'){if(k<.4)E(x,y,10,4,'rgba(120,150,170,.5)');else E(x,y,4,3,'#6a7782')}
 else if(t==='skull'){if(k<.3){g.strokeStyle='#e8e0cc';g.lineWidth=2;g.beginPath();g.moveTo(x-5,y);g.lineTo(x+5,y-1);g.stroke()}else if(k<.6){g.strokeStyle='#7a7a52';g.lineWidth=1.5;g.beginPath();g.moveTo(x,y);g.lineTo(x-3,y-7);g.moveTo(x,y);g.lineTo(x+3,y-6);g.stroke()}}}
const pick2=(k,a)=>a[Math.floor(k*97)%a.length];

/* --- weather (screen space) --- */
function region(){if(SEA.cur&&SEA.cur.k==='storm')return'storm';if(SEA.cur&&SEA.cur.k==='ghost')return'skull';for(const I of IS){const b=I.bb;if(P.x>b[0]-500&&P.x<b[2]+500&&P.y>b[1]-500&&P.y<b[3]+500)return I.deco}return'sea'}
function drawWeather(dt){const r=region();
 const want={jungle:['fog',8],snow:['snow',110],desert:['sand',60],lava:['ash',80],storm:['rain',140],skull:['fog',8]}[r];
 if(want){while(wx.filter(w=>w.k===want[0]).length<want[1])wx.push(newW(want[0],1))}
 wx=wx.filter(w=>{if(want&&w.k===want[0])return true;w.fade=(w.fade??1)-dt;return w.fade>0});
 for(const w of wx){w.x+=w.vx*dt;w.y+=w.vy*dt;if(w.x<-80||w.x>W+80||w.y<-80||w.y>H+80){Object.assign(w,newW(w.k,0))}
  const al=(w.fade??1);
  if(w.k==='snow'){g.globalAlpha=.85*al;C(w.x,w.y,w.s,'#ffffff')}
  else if(w.k==='rain'){g.globalAlpha=.5*al;g.strokeStyle='#bcd6ea';g.lineWidth=1.5;g.beginPath();g.moveTo(w.x,w.y);g.lineTo(w.x-4,w.y+16);g.stroke()}
  else if(w.k==='sand'){g.globalAlpha=.5*al;g.strokeStyle='#f2d38a';g.lineWidth=2;g.beginPath();g.moveTo(w.x,w.y);g.lineTo(w.x-28,w.y+3);g.stroke()}
  else if(w.k==='ash'){g.globalAlpha=al;if(w.ember){C(w.x,w.y,w.s,`rgba(255,${120+80*Math.sin(T*6+w.x)|0},40,.9)`)}else C(w.x,w.y,w.s,'rgba(90,90,90,.7)')}
  else if(w.k==='fog'){g.globalAlpha=.16*al;const gr=g.createRadialGradient(w.x,w.y,0,w.x,w.y,w.s);gr.addColorStop(0,r==='skull'?'#c8e0b0':'#e8f4f0');gr.addColorStop(1,'rgba(232,244,240,0)');g.fillStyle=gr;g.beginPath();g.arc(w.x,w.y,w.s,0,6.28);g.fill()}}
 g.globalAlpha=1;
 if(r==='desert'){g.fillStyle='rgba(242,211,138,.07)';g.fillRect(0,0,W,H)}if(r==='lava'){g.fillStyle='rgba(120,30,10,.08)';g.fillRect(0,0,W,H)}if(r==='storm'){g.fillStyle='rgba(20,30,50,.18)';g.fillRect(0,0,W,H);if(lightT<=0){lightT=R(4,9);lflash=1;onLightning();tone(60,1.2,'sawtooth',.06,-20,.25)}}
 if(lflash>0){g.fillStyle=`rgba(255,255,255,${lflash*.5})`;g.fillRect(0,0,W,H)}}
function newW(k,init){const x=R(0,W),y=init?R(0,H):-20;switch(k){
 case'snow':return{k,x:init?x:R(-40,W),y,vx:R(-30,10),vy:R(40,90),s:R(1.5,3.5)};
 case'rain':return{k,x:R(0,W+100),y:init?R(0,H):-20,vx:-120,vy:R(600,800)};
 case'sand':return{k,x:init?x:W+40,y:R(0,H),vx:-R(300,500),vy:R(-20,20)};
 case'ash':{const em=Math.random()<.3;return{k,x,y:em?(init?R(0,H):H+10):y,vx:R(-20,20),vy:em?-R(30,70):R(20,50),s:em?R(1.5,3):R(1.5,3),ember:em}}
 default:return{k,x:init?x:-200,y:R(0,H),vx:R(10,25),vy:0,s:R(160,280)}}}
