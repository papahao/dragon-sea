/* Dragon Sea — engine: world, player, combat, enemies, bosses */
const cv=document.getElementById('cv'),g=cv.getContext('2d'),wrap=document.getElementById('wrap');
let W=0,H=0,DPR=1,Z=1;
function resize(){DPR=Math.min(typeof QDPR==='function'?QDPR():2,devicePixelRatio||1);W=wrap.clientWidth;H=wrap.clientHeight;cv.width=W*DPR;cv.height=H*DPR;Z=Math.max(.5,Math.min(1,Math.min(W,H)/760))}
addEventListener('resize',resize);resize();
const R=(a,b)=>a+Math.random()*(b-a),D=(a,b,c,d)=>Math.hypot(c-a,d-b),cl=(v,a,b)=>v<a?a:v>b?b:v,pick=a=>a[Math.floor(Math.random()*a.length)];
const AD=(a,b)=>{let d=a-b;while(d>Math.PI)d-=6.2832;while(d<-Math.PI)d+=6.2832;return d};
let seed=1;const rnd=()=>{seed=(seed+0x6D2B79F5)|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};

/* ---------- sound ---------- */
let AC=null;
const au=()=>{try{if(!AC)AC=new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){}};
const tone=(f,dur,type='square',vol=.06,slide=0,delay=0)=>{if(!AC)return;try{const t=AC.currentTime+delay,o=AC.createOscillator(),v=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,f+slide),t+dur);v.gain.setValueAtTime(Math.max(.0001,vol*(typeof GVOL==='number'?GVOL:1)),t);v.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(v).connect(AC.destination);o.start(t);o.stop(t+dur+.03)}catch(e){}};
const SFX={swing:()=>tone(520,.07,'triangle',.04,-300),punch:()=>tone(160,.07,'square',.05,-60),hit:()=>tone(190,.08,'square',.045,-90),hurt:()=>tone(150,.22,'sawtooth',.07,-70),
shot:()=>tone(900,.08,'square',.04,-700),boom:()=>tone(95,.32,'square',.08,-60),skill:()=>tone(330,.2,'sawtooth',.05,300),zap:()=>tone(90,.2,'square',.06,1100),
coin:()=>{tone(880,.06,'square',.03);tone(1320,.08,'square',.03,0,.05)},lvl:()=>[523,659,784,1046].forEach((f,i)=>tone(f,.15,'square',.05,0,i*.09)),
roar:()=>{tone(120,1.2,'sawtooth',.12,-70);tone(85,1.3,'square',.07,-35)},dash:()=>tone(300,.12,'sine',.05,450),buy:()=>tone(660,.12,'triangle',.06,330),drink:()=>tone(400,.25,'sine',.06,500),quest:()=>[392,523,659].forEach((f,i)=>tone(f,.18,'triangle',.06,0,i*.1))};

/* ---------- save ---------- */
const SK='dragonSea.v2';
const fresh=()=>({gachaAt:0,lv:1,xp:0,pts:0,st:{vit:0,melee:0,sword:0,gun:0,fruit:0},coins:0,pot:2,own:['combat'],eq:{style:'combat',sword:null,gun:null,fruit:null},slot:0,mast:{},stored:[],mat:{},q:{},qp:{},boss:{},seen:{},chest:{},dug:{},lm:{},disc:{0:1},found:{},spawnIsl:0,won:0,time:0,kills:0,elites:0,fruitT:150,track:null});
const loadSave=()=>{try{const s=JSON.parse(localStorage.getItem(SK));if(s&&s.lv){const f=fresh();for(const k in f)if(s[k]===undefined)s[k]=f[k];return s}}catch(e){}return null};
const store=()=>{try{save._st=Date.now();const j=JSON.stringify(save);localStorage.setItem(SK,j);if(typeof dsKeep==='function')dsKeep(j)}catch(e){}};
let save=loadSave()||fresh();

/* ---------- world setup ---------- */
for(const I of IS){I.S=I.sh.map(s=>[I.c[0]+s[0],I.c[1]+s[1],s[2],s[3]]);let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const s of I.S){a=Math.min(a,s[0]-s[2]);b=Math.min(b,s[1]-s[3]);c=Math.max(c,s[0]+s[2]);d=Math.max(d,s[1]+s[3])}I.bb=[a,b,c,d];
 if(I.dock)I.D=[I.c[0]+I.dock[0],I.c[1]+I.dock[1]];if(I.gate!==undefined)I.G=I.c[1]+I.gate;if(I.lair)I.L=[I.c[0]+I.lair[0],I.c[1]+I.lair[1],I.lair[2]]}
const inEll=(x,y,s,k=1)=>{const dx=(x-s[0])/(s[2]*k),dy=(y-s[1])/(s[3]*k);return dx*dx+dy*dy<1};
function landAt(x,y,k=.97){for(const I of IS){const b=I.bb;if(x<b[0]-60||x>b[2]+60||y<b[1]-60||y>b[3]+60)continue;for(const s of I.S)if(inEll(x,y,s,k))return I}return null}
const onDock=(x,y)=>{for(const I of IS)if(I.D&&Math.abs(x-I.D[0])<22&&y>I.D[1]-40&&y<I.D[1]+118)return I;return null};
let arena=null;
function walk(x,y,isP){if(onDock(x,y))return true;const I=landAt(x,y);if(!I)return false;if(I.G!==undefined&&!save.boss.warden&&y<I.G)return false;
 if(isP&&arena&&D(x,y,arena.x,arena.y)>arena.r)return false;return true}
const water=(x,y)=>!landAt(x,y,1.04)&&!onDock(x,y)&&x>WORLD.x0&&x<WORLD.x1&&y>WORLD.y0&&y<WORLD.y1;
function mv(e,dx,dy,isP){const nx=e.x+dx,ny=e.y+dy;if(walk(nx,e.y,isP))e.x=nx;if(walk(e.x,ny,isP))e.y=ny}

// decorations
const decos=[];
for(const I of IS){seed=I.id*977+13;let area=0;for(const s of I.S)area+=s[2]*s[3];const n=Math.min(280,Math.round(area/7000));let tries=0,c=0;
 while(c<n&&tries++<n*30){const s=I.S[Math.floor(rnd()*I.S.length)],a=rnd()*6.283,r=Math.sqrt(rnd())*.82,x=s[0]+Math.cos(a)*s[2]*r,y=s[1]+Math.sin(a)*s[3]*r;
  if(I.D&&D(x,y,I.D[0],I.D[1])<260)continue;if(I.L&&D(x,y,I.L[0],I.L[1])<I.L[2]*.9)continue;if(I.G!==undefined&&Math.abs(y-I.G)<60)continue;
  if(I.boss&&D(x,y,I.c[0]+I.boss[1],I.c[1]+I.boss[2])<200)continue;let bad=0;for(const n2 of I.npc)if(D(x,y,I.c[0]+n2[1],I.c[1]+n2[2])<80)bad=1;if(bad)continue;
  decos.push({x,y,s:.75+rnd()*.5,k:rnd(),I});c++}}
decos.sort((a,b)=>a.y-b.y);
const npcs=[];for(const I of IS)for(const[id,x,y]of I.npc)npcs.push({id,...NPC[id],x:I.c[0]+x,y:I.c[1]+y,I});
const NPCBY=Object.fromEntries(npcs.map(n=>[n.id,n]));
const LMS=[];for(const I of IS)for(const[id,n,x,y]of I.land)LMS.push({id,n,x:I.c[0]+x,y:I.c[1]+y,I});
const FINDS=[];for(const I of IS)for(const[id,x,y]of(I.find||[]))FINDS.push({id,x:I.c[0]+x,y:I.c[1]+y,I});
const CHESTS=[];for(const I of IS)for(const[x,y,id]of I.chest)CHESTS.push({id,x:I.c[0]+x,y:I.c[1]+y,I});
const DIGS=[];for(const I of IS)for(const[x,y,id]of I.dig)DIGS.push({id,x:I.c[0]+x,y:I.c[1]+y,I});
const barrels=[];function placeBarrel(b){for(let i=0;i<200;i++){const x=R(WORLD.x0+400,WORLD.x1-400),y=R(WORLD.y0+400,WORLD.y1-400);if(water(x,y)&&!landAt(x,y,1.4)){b.x=x;b.y=y;b.on=1;return}}}
for(let i=0;i<40;i++){const b={};placeBarrel(b);barrels.push(b)}

/* ---------- state ---------- */
const P={combatT:0,x:0,y:0,r:15,hp:100,face:0,mvA:0,moving:0,dead:0,sail:0,inv:0,di:0,dashT:0,dash:null,leap:null,swing:0,swingC:'#fff',punch:0,combo:0,comboT:0,atkT:0,cd:{},armor:0,slow:0,poi:null,burn:null,root:0,near:null,regen:0};
const boat={x:0,y:0,a:-1.57,vx:0,vy:0};
let mobs=[],proj=[],parts=[],texts=[],haz=[],zones=[],later=[],bolts=[],rings=[],beams=[],pfx=[],pickups=[],dragon=null;
const cam={x:0,y:0,z:1};let T=0,shake=0,fade=0,banT=0,banA='',banB='',saveT=0,slowT=0,cine=null,flash=0;
const banner=(a,b)=>{banA=a;banB=b||'';banT=3.4};
const part=(x,y,vx,vy,l,c,s)=>{if(parts.length<(typeof QF==='number'?900*QF:900)&&(typeof QF!=='number'||QF>=1||Math.random()<QF))parts.push({x,y,vx,vy,l,m:l,c,s})};
const burst=(x,y,c,n,sp=1)=>{for(let i=0;i<n;i++){const a=R(0,6.28),v=R(60,260)*sp;part(x,y,Math.cos(a)*v,Math.sin(a)*v,R(.3,.7),c,R(3,7))}};
const text=(x,y,s,c,sz=16)=>{if(typeof STG==='object'&&!STG.dmg&&/^[\d,]+!?$/.test(String(s)))return;if(texts.length<120)texts.push({x,y,s:String(s),c,l:.9,sz})};
const ring=(x,y,r,c,l=.35)=>rings.push({x,y,r:r*.2,max:r,l,m:l,c});
const after=(t,fn)=>later.push({t,fn});

/* ---------- player stats ---------- */
const LVCAP=70;const need=L=>Math.floor(40*L**1.55*(L>15?1+.08*(L-15)**1.33:1)*(L>30?Math.max(.4,1-.03*(L-30)):1));
const maxHp=()=>Math.round((100+12*(save.lv-1)+10*save.st.vit+(save.trink&&save.trink.coconut?25:0))*hpMul());
const dmgMul=(id)=>{const it=ITEMS[id];return(save.scale?1.1:1)*(save.trink&&save.trink.koi?1.05:1)*(1+.025*(save.lv-1))*(1+.035*save.st[STATOF[it.type]])*(1+(save.mast[id]||0)/250)};
const SLOTS=['style','sword','gun','fruit'];
const curItem=()=>save.eq[SLOTS[save.slot]];
function gain(n){if(save.lv>=LVCAP){return}save.xp+=Math.round(n*xpMul());let up=0;while(save.lv<LVCAP&&save.xp>=need(save.lv)){save.xp-=need(save.lv);save.lv++;save.pts+=3;up=1}
 if(up){P.hp=maxHp();banner('Level up! Lv '+save.lv,save.lv%5===0?'+3 stat points and a perk point (U)':'+3 stat points — press P to spend them');SFX.lvl();ring(P.x,P.y,140,'#f2c14e',.6)}if(save.lv>=LVCAP)save.xp=0}
function addMast(id,n){const o=save.mast[id]||0,v=Math.min(100,o+n*(hasP('quicklearner')?1.25:1));save.mast[id]=v;const it=ITEMS[id];
 for(const s of it.sk)if(o<s.m&&v>=s.m){banner('New skill unlocked!',`${it.name}: ${s.n}`);SFX.quest()}}

/* ---------- aim ---------- */
const mouse={x:0,y:0,l:0,r:0};let touch=matchMedia('(pointer:coarse)').matches;
function aimPt(max){let x,y;
 if(touch){const t=nearestT(520);if(t){x=t.x;y=t.y}else{x=P.x+Math.cos(P.face)*220;y=P.y+Math.sin(P.face)*220}}
 else{x=cam.x+(mouse.x-W/2)/(Z*cam.z);y=cam.y+(mouse.y-H/2)/(Z*cam.z)}
 const d=D(P.x,P.y,x,y);if(max&&d>max){x=P.x+(x-P.x)/d*max;y=P.y+(y-P.y)/d*max}return{x,y}}
const targets=()=>{const t=[];for(const m of mobs)if(!m.dead&&!m.under&&!m.phase&&m.act)t.push(m);if(dragon&&!dragon.dead&&dragon.fly<.3)t.push(dragon);if(window.PVPG&&!window.PVPG.dead)t.push(window.PVPG);return t};
function nearestT(r){let b=null,bd=r;for(const m of targets()){const d=D(P.x,P.y,m.x,m.y)-m.r;if(d<bd){bd=d;b=m}}return b}

/* ---------- combat state ---------- */
const COMBAT_TIME=6;const inCombat=()=>P.combatT>0;
function enterCombat(){if(P.dead)return;if(P.combatT<=0){P.fight={kills:0,pot:0};P.swUsed=0;text(P.x,P.y-58,'In combat','#ff6b5b',14)}P.combatT=COMBAT_TIME}
/* ---------- damage to enemies ---------- */
function dealDmg(m,dmg,a,kb,eff,src){
 if(m.dead)return;
 if(m.isDragon){if(!m.awake)wakeDragon();if(m.inv>0||m.fly>.3){if(Math.random()<.2)text(m.x,m.y-90,'Immune','#ccc',13);return}}
 if(m.e&&m.e.shield&&!m.frz&&!m.stun){const from=Math.atan2(P.y-m.y,P.x-m.x);if(Math.abs(AD(from,m.face))<.9){dmg*=.3;if(Math.random()<.3)text(m.x,m.y-m.r-26,'Blocked','#cfd6dc',12)}}
 if(m.e&&m.e.dodge&&!m.boss&&Math.random()<m.e.dodge&&m.hp>m.max*.2&&!m.frz&&!m.stun){const s=a+(Math.random()<.5?1.57:-1.57);m.kx=Math.cos(s)*620;m.ky=Math.sin(s)*620;burst(m.x,m.y,'#9a9a9a',10,.6);text(m.x,m.y-m.r-20,'Dodge','#cfd6dc',12);return}
 enterCombat();if(m.armorT>0)dmg*=.5;dmg*=outMul(m,src);if(ADM.ohk)dmg=m.hp*3+50;if(src)m.lastSrc=src;const cr=Math.random()<critC();dmg=Math.max(1,Math.round(dmg*(cr?1.75:1)*R(.92,1.08)));m.hp-=dmg;m.flash=.1;if(hasP('vampire')&&!P.dead)P.hp=Math.min(maxHp(),P.hp+dmg*.03);if(fp('abyss')&&!P.dead)P.hp=Math.min(maxHp(),P.hp+dmg*.02);stagger(m,dmg);if(cr)hitStop=Math.max(hitStop,.035);if(src&&src.sk&&dmg>m.max*.12)hitStop=Math.max(hitStop,.05);
 text(m.x+R(-12,12),m.y-m.r-16,dmg+(cr?'!':''),cr?'#ffd23a':(src&&ITEMS[src.id]?ELC[ITEMS[src.id].el]:'#fff'),cr?21:15);
 if(!m.isDragon){const f=m.boss?.08:m.elite?.5:1;m.kx+=Math.cos(a)*kb*f;m.ky+=Math.sin(a)*kb*f;m.aggro=1}
 if(eff){if(hasP('elementalist'))eff=scaleEff(eff,1.3);const b=m.boss||m.isDragon;
  if(eff.burn)m.burn={t:eff.burn,dps:dmg*.22};if(eff.poison)m.poi={t:eff.poison,dps:dmg*.28};
  if(eff.frz){if(b)m.slow=eff.frz*1.5;else m.frz=eff.frz}if(eff.slow)m.slow=Math.max(m.slow||0,eff.slow);
  if(eff.stun)m.stun=Math.max(m.stun||0,b?eff.stun*.25:eff.stun);if(eff.root)m.root=b?eff.root*.3:eff.root;if(eff.bubble){m.root=Math.max(m.root||0,b?eff.bubble*.3:eff.bubble);m.bub=m.root}if(eff.chill){m.chill=(m.chill||0)+1;m.chillT=3;if(m.chill>=3){m.chill=0;if(b)m.slow=2;else m.frz=1.3;burstFx('ice',m.x,m.y,45)}}if(eff.weak)m.weak=eff.weak;if(eff.steal&&!P.dead)P.hp=Math.min(maxHp(),P.hp+dmg*eff.steal);if(eff.tick){m.ticks=(m.ticks||0)+1;if(m.ticks>=3){m.ticks=0;const mm=m;after(.05,()=>{if(!mm.dead){dealDmg(mm,dmg*2,a,120,null,src);BURST2.chrono(mm.x,mm.y,50)}})}}}
 if(src)addMast(src.id,src.sk?.5:.15);
 if(m.hp<=0)kill(m)}
const dotDmg=(m,d)=>{enterCombat();m.hp-=d;if(Math.random()<.25)text(m.x+R(-10,10),m.y-m.r-10,Math.round(d*4),'#ffb36b',12);if(m.hp<=0)kill(m)};

function arcHit(x,y,face,rg,w,dmg,kb,eff,src){let any=0;for(const m of targets()){const d=D(x,y,m.x,m.y),a=Math.atan2(m.y-y,m.x-x);if(d<rg+m.r&&Math.abs(AD(a,face))<w){dealDmg(m,dmg,a,kb,eff,src);any=1}}return any}
function circHit(x,y,r,dmg,kb,eff,src){let any=0;for(const m of targets()){const d=D(x,y,m.x,m.y);if(d<r+m.r){dealDmg(m,dmg,Math.atan2(m.y-y,m.x-x),kb,eff,src);any=1}}return any}

/* ---------- skill executor ---------- */
function runAct(a,id,dmgBase,src){
 const dmg=(a.d||0)*dmgBase,face=P.face,col=a.col||ITEMS[id].col;
 const go=()=>{if(P.sail&&['dash','leap','blink'].includes(a.k))return;if(runAct2(a,id,dmgBase,src,face,col))return;switch(a.k){
 case'melee':{let d2=dmg,kb=a.kb||0,fin=0;if(a.combo){P.combo=(T-P.comboT<.9?P.combo+1:1)%3;P.comboT=T;if(P.combo===0){d2*=1.6;kb*=2.6;fin=1}}
  const it=ITEMS[id];setPose('lunge',.18);elSfx(it.el,src&&src.sk?'sk':'m1');if(it.type==='style'){P.punch=.14}else{P.swing=.18;P.swingC=col;if(it.type==='sword'&&(!src||!src.sk)){P.sc=(P.sc||0)+1;if(P.sc%4===0){d2*=1.4;addFx({k:'spin',x:P.x,y:P.y,r:a.rg,col:ELC[it.el],dur:.3});arcHit(P.x,P.y,P.face,a.rg,Math.PI,d2*.6,kb*2.5+200,{...(a.eff||it.m1.eff||{}),stun:.35},src);elSfx(it.el,'sk')}}}
  slashFx(it.el,P.x,P.y,P.face,a.rg,a.w);if(P.combo===0&&a.combo)addFx({k:'impact',x:P.x+Math.cos(P.face)*a.rg*.8,y:P.y-4+Math.sin(P.face)*a.rg*.8,s:26,col:ELC[it.el],dur:.25});if(arcHit(P.x,P.y,P.face,a.rg,a.w,d2,kb,fin?{...(a.eff||it.m1.eff||{}),stun:.45}:(a.eff||it.m1.eff),src))SFX.hit();break}
 case'proj':{const n=a.n||1,sp=a.spread||0;for(let i=0;i<n;i++){const b=(n===1?face:(sp>=6?face+i/n*6.283:face+(i/(n-1)-.5)*sp))+(a.jit?R(-a.jit,a.jit):0);
   proj.push({x:P.x+Math.cos(b)*18,y:P.y-4+Math.sin(b)*18,vx:Math.cos(b)*a.spd,vy:Math.sin(b)*a.spd,a:b,r:a.r,dmg,kb:a.kb||120,pierce:a.pierce,hit:new Set(),life:a.life,l0:a.life,boom:a.boom,eff:a.eff,vis:a.vis,col,own:1,src,hook:a.hook,el:ITEMS[id].el,puddle:a.puddle,tug:a.tug,split:a.split,bounce:a.bounce,lob:a.lob,lava:a.lava})}
  if(ITEMS[id].type==='gun')muzzle(P.x,P.y,face,ITEMS[id].el);
  elSfx(ITEMS[id].el,src&&src.sk?'sk':'m1');if(ITEMS[id].type==='gun')setPose('recoil',.15);break}
 case'aoe':{let c;if(a.at==='self')c={x:P.x,y:P.y};else if(a.at==='front')c={x:P.x+Math.cos(face)*a.dist,y:P.y+Math.sin(face)*a.dist};else c=aimPt(a.max);
  if(a.jit){c.x+=R(-a.jit,a.jit);c.y+=R(-a.jit,a.jit)}
  const hitIt=()=>{circHit(c.x,c.y,a.r,dmg,a.kb||0,a.eff,src);ring(c.x,c.y,a.r,col);burst(c.x,c.y,col,Math.min(14,a.r/10),a.r/140);burstFx(a.bolt?'storm':ITEMS[id].el,c.x,c.y,a.r,a.r>140);if(a.bolt)burstFx('storm',c.x,c.y,a.r);elSfx(ITEMS[id].el,'sk');shake=Math.max(shake,a.r>140?7:3)};
  if(a.delay){pfx.push({x:c.x,y:c.y,r:a.r,t:0,dur:a.delay,col});if(a.fall)addFx({k:'fall',x:c.x,y:c.y,kind:a.fall,dur:a.delay});after(a.delay,hitIt)}else hitIt();break}
 case'dash':{const back=a.dist<0,ang=back?face+Math.PI:face;P.dash={a:ang,spd:Math.abs(a.dist)/.18,t:.18,dmg,w:a.w||40,eff:a.eff,hit:new Set(),trail:a.trail,col,src,kb:a.kb||200,el:ITEMS[id].el};P.di=.3;SFX.dash();break}
 case'line':{for(let i=0;i<a.n;i++){const x=P.x+Math.cos(face)*(60+i*a.step),y=P.y+Math.sin(face)*(60+i*a.step);after(i*a.gap,()=>{circHit(x,y,a.r,dmg,a.kb||150,a.eff,src);burstFx(ITEMS[id].el,x,y,a.r*1.1)})}SFX.boom();break}
 case'zone':{let c;if(a.at==='self')c={x:P.x,y:P.y};else if(a.at==='front')c={x:P.x+Math.cos(face)*a.dist,y:P.y+Math.sin(face)*a.dist};else c=aimPt(a.max);
  zones.push({el:ITEMS[id].el,x:c.x,y:c.y,r:a.r,dur:a.dur,t:0,tick:a.tick,tt:0,dmg,eff:a.eff,own:1,follow:a.follow,vx:a.move?Math.cos(face)*a.move:0,vy:a.move?Math.sin(face)*a.move:0,vac:a.vac,heal:a.heal,regen:a.regen,col,src});SFX.skill();break}
 case'chain':{let t=null,best=1e9;for(const m of targets()){const d=D(P.x,P.y,m.x,m.y);if(d<a.rg){const s=d+Math.abs(AD(Math.atan2(m.y-P.y,m.x-P.x),face))*220;if(s<best){best=s;t=m}}}
  const pts=[[P.x,P.y-6]],done=new Set();let c=t;
  for(let i=0;i<a.n&&c;i++){pts.push([c.x,c.y]);done.add(c);dealDmg(c,dmg,Math.atan2(c.y-P.y,c.x-P.x),100,a.eff,src);let nx=null,nb=a.rg*.55;for(const m of targets())if(!done.has(m)){const d=D(c.x,c.y,m.x,m.y);if(d<nb){nb=d;nx=m}}c=nx}
  if(!t)pts.push([P.x+Math.cos(face)*260,P.y+Math.sin(face)*260]);bolts.push({pts,l:.3,col});SFX.zap();break}
 case'multi':{for(let i=0;i<a.times;i++)after(i*a.gap,()=>runAct(a.act,id,dmgBase,src));break}
 case'buff':{P.armor=a.dur;addFx({k:'impact',x:P.x,y:P.y-4,s:36,col:'#e0e6ea',dur:.3});for(let i=0;i<10;i++)drop(P.x,P.y,'#cfd6dc');ring(P.x,P.y,60,'#cfd6dc',.5);banner('Armor Stance','60% less damage');SFX.skill();break}
 case'blink':{const t=nearestT(a.rg);if(!t){text(P.x,P.y-40,'No target','#ccc',13);break}const ang=Math.atan2(t.y-P.y,t.x-P.x),bx=t.x+Math.cos(ang)*(t.r+26),by=t.y+Math.sin(ang)*(t.r+26);
  afterImg(P.x,P.y,col);for(let i=0;i<8;i++)addFx({k:'puff',x:P.x+R(-14,14),y:P.y+R(-14,10),s:R(6,12),col:'#1a2a2a',dur:.5});if(walk(bx,by,1)){P.x=bx;P.y=by}addFx({k:'slash',x:t.x,y:t.y,a:ang+Math.PI,r:34,w:.9,el:'twin',dur:.25});P.face=ang+Math.PI;dealDmg(t,dmg,ang,300,a.eff,src);burst(t.x,t.y,col,14);SFX.hit();break}
 case'leap':{const c=aimPt(a.max);P.leap={sx:P.x,sy:P.y,tx:c.x,ty:c.y,t:0,dur:.45,a,dmg,col,src,el:ITEMS[id].el};P.di=.5;pfx.push({x:c.x,y:c.y,r:a.r,t:0,dur:.45,col});SFX.dash();break}
 case'pull':{for(const m of targets()){const d=D(P.x,P.y,m.x,m.y);if(d<a.r&&!m.boss&&!m.isDragon){const an=Math.atan2(P.y-m.y,P.x-m.x);m.kx=Math.cos(an)*d*5;m.ky=Math.sin(an)*d*5}if(d<a.r)dealDmg(m,dmg,Math.atan2(m.y-P.y,m.x-P.x),0,a.eff,src)}
  burstFx('water',P.x,P.y,a.r*.6);ring(P.x,P.y,a.r,col,.5);for(let i=0;i<30;i++){const b=R(0,6.28),rr=R(60,a.r);part(P.x+Math.cos(b)*rr,P.y+Math.sin(b)*rr,-Math.cos(b)*rr*2,-Math.sin(b)*rr*2,.4,col,5)}SFX.skill();break}
 case'beam':{const ang=face;pfx.push({x:P.x,y:P.y,r:40,t:0,dur:a.charge,col});P.root=a.charge;
  after(a.charge,()=>{const x2=P.x+Math.cos(ang)*a.len,y2=P.y+Math.sin(ang)*a.len;beams.push({x1:P.x,y1:P.y,x2,y2,w:a.w,col,l:.35,m:.35,el:ITEMS[id].el});for(let i=0;i<8;i++)addFx({k:'spark',x:P.x+(x2-P.x)*i/8,y:P.y+(y2-P.y)*i/8,dur:.3});
   for(const m of targets()){const t=cl(((m.x-P.x)*Math.cos(ang)+(m.y-P.y)*Math.sin(ang)),0,a.len),px=P.x+Math.cos(ang)*t,py=P.y+Math.sin(ang)*t;if(D(px,py,m.x,m.y)<a.w+m.r)dealDmg(m,dmg,ang,260,a.eff,src)}shake=6;SFX.zap()});break}
 }};
 if(a.delay&&a.k!=='aoe'){P.root=a.delay;pfx.push({x:P.x+Math.cos(face)*40,y:P.y+Math.sin(face)*40,r:30,t:0,dur:a.delay,col});after(a.delay,go)}else go()}

function useM1(){const id=curItem();if(!id||P.atkT>0||P.stun>0||P.dead||P.leap)return;if(P.sail&&!['gun','fruit'].includes(ITEMS[id].type))return;const it=ITEMS[id];P.atkT=it.cd;let m1=it.m1;P.m1n=(P.m1n||0)+1;if(m1.every&&P.m1n%m1.every===0)m1={...m1,...m1.boost};runAct(m1,id,it.b*dmgMul(id),{id,sk:0});secretHit()}
function useSkill(i){const id=curItem();if(!id||P.dead||P.leap||P.stun>0)return;if(P.sail&&!['gun','fruit'].includes(ITEMS[id].type)){text(P.x,P.y-44,'Only guns and fruits work at sea','#ccc',13);return}const it=ITEMS[id],s=it.sk[i];if(!s)return;
 if(skLocked(id,s)){text(P.x,P.y-44,s.qreq&&!qDone(s.qreq)?'Learn it from the Street Brawler quest':`Needs mastery ${s.m}`,'#ccc',13);return}const k=id+i;if((P.cd[k]||0)>T)return;if(s.cine){P.cd[k]=T+s.cd*cdMul();startUlt(id,s);return}
 P.cd[k]=T+s.cd*cdMul();const db=it.b*dmgMul(id);for(const a of s.a)runAct(a,id,db,{id,sk:1});if(i>=2||it.sk.length===2&&i===1)doCallout(s.n,it.col);else text(P.x,P.y-50,s.n,it.col,15);elSfx(it.el,i===2?'ult':'sk');if(it.type==='fruit'||(it.type==='style'&&s.a[0].k!=='melee')){setPose('cast',.3);addFx({k:'castring',x:P.x,y:P.y,col:it.col,dur:.45})}}
function dashP(){if(P.dashT>0||P.dead||P.sail||P.leap||P.root>0||P.stun>0)return;P.dashT=.85*dashMul();if(fp('shadow'))for(const m of mobs)if(!m.boss&&!m.dead&&D(m.x,m.y,P.x,P.y)<420){m.aggro=0;m.lostT=1.5}P.dash={a:P.moving?P.mvA:P.face,spd:740,t:.17,dmg:0,hit:new Set()};P.di=hasP('dodgemaster')?.45:.3;SFX.dash()}
function drink(){if(P.dead||save.pot<=0||P.hp>=maxHp())return;save.pot--;if(P.fight)P.fight.pot=1;P.hp=Math.min(maxHp(),P.hp+Math.round(maxHp()*.4*potMul()));P.poi=P.burn=null;text(P.x,P.y-44,'+HP','#7dff8a',18);SFX.drink();burst(P.x,P.y,'#7dff8a',12,.5)}
function setSlot(i){const id=save.eq[SLOTS[i]];if(!id){text(P.x,P.y-44,'No '+CAT[SLOTS[i]].toLowerCase()+' equipped','#ccc',13);return}save.slot=i}

function hurtP(d,eff,soft){if(P.dead||P.di>0||cine||ADM.god)return;if(!soft&&P.inv>0)return;if(!soft&&fp('bubble')&&Math.random()<.15){text(P.x,P.y-40,'Dodged!','#c8f0ff',14);P.inv=.3;return}eff=adjEff(eff);d*=inMul(eff);if(P.armor>0)d*=.4;if(save.trink&&save.trink.scarf)d*=.95;d=shieldHit(d);if(d<=0)return;d=Math.max(1,Math.round(d));P.hp-=d;enterCombat();secondWind();
 if(!soft){P.inv=.45;SFX.hurt();shake=Math.max(shake,5)}text(P.x+R(-8,8),P.y-40,'-'+d,'#ff6b5b',15);
 if(eff){if(eff.slow)P.slow=Math.max(P.slow,eff.slow);if(eff.poison)P.poi={t:eff.poison,dps:d*.15};if(eff.burn)P.burn={t:eff.burn,dps:d*.15};if(eff.pull){const a=Math.atan2(eff.pull[1]-P.y,eff.pull[0]-P.x),dd=D(P.x,P.y,eff.pull[0],eff.pull[1])-60;P.pullV={vx:Math.cos(a)*dd*4,vy:Math.sin(a)*dd*4}}if(eff.root)P.root=Math.max(P.root,eff.root);if(eff.push){const a=Math.atan2(P.y-eff.push[1],P.x-eff.push[0]);P.pullV={vx:Math.cos(a)*eff.push[2],vy:Math.sin(a)*eff.push[2]}}if(eff.stun){P.stun=Math.max(P.stun||0,eff.stun);text(P.x,P.y-60,'Stunned!','#ffe14a',14)}}
 if(P.hp<=0){P.hp=0;dieP()}}

/* ---------- enemies ---------- */
function mk(t,x,y,isl,elite){const e=EN[t],lv=e.lv,hp=Math.round(ehp(lv)*(e.hpx||1)*(elite?3:1));
 return{t,e,n:e.n,lv,x,y,hx:x,hy:y,isl,r:e.r*(elite?1.15:1),hp,max:hp,dmg:Math.round(edmg(lv)*(e.boss?1.35:1)*(elite?1.35:1)),spd:e.spd*(elite?1.1:1),elite,boss:!!e.boss,
  aggro:0,wt:0,tx:x,ty:y,atkT:R(.4,1.2),spT:R(1,e.spcd||4),wind:0,kx:0,ky:0,slow:0,frz:0,stun:0,root:0,flash:0,dead:0,resp:0,pre:0,charge:0,hold:0,ca:0,face:R(0,6.28),bob:R(0,6),act:1,phase2:0,moveT:2}}
const rollElite=t=>!EN[t].boss&&Math.random()<.08;
function spawnAll(){mobs=[];for(const I of IS){for(const[t,n,x,y,r]of I.spawn)for(let k=0;k<n;k++){let px=I.c[0]+x,py=I.c[1]+y;for(let i=0;i<60;i++){const a=R(0,6.28),d=Math.sqrt(Math.random())*r,qx=I.c[0]+x+Math.cos(a)*d,qy=I.c[1]+y+Math.sin(a)*d;if(walk(qx,qy)){px=qx;py=qy;break}}mobs.push(mk(t,px,py,I.id,rollElite(t)))}
 if(I.boss){const b=mk(I.boss[0],I.c[0]+I.boss[1],I.c[1]+I.boss[2],I.id,0);b.ar=I.boss[3];if(save.boss[b.t]){b.dead=1;b.resp=40}mobs.push(b)}}
 dragon=null;const E=IS[4];dragon=mkDragon(E)}
function mkDragon(E){const hp=Math.round(ehp(40)*25);return{isDragon:1,n:'Ignivar the Ember Dragon',title:'The Last Flame',x:E.L[0],y:E.L[1],hx:E.L[0],hy:E.L[1],r:72,hp,max:hp,dmg:edmg(40),awake:0,phase:1,face:Math.PI/2,act:null,cd:2,fly:0,flash:0,flap:0,inv:0,dead:0,lv:40}}

function kill(m){if(m.dead)return;m.dead=1;secretKill(m);worldKill(m);m.resp=m.e&&m.e.world?300:m.boss?90:12;save.kills++;{const ks=m.lastSrc;if(ks&&ITEMS[ks.id]&&ITEMS[ks.id].type==='style'&&qAct('c1'))save.qp.c1=(save.qp.c1||0)+1;if(P.fight)P.fight.kills++}
 if(m.isDragon){killDragon();return}
 burst(m.x,m.y,m.boss?'#f2c14e':m.elite?'#ffd23a':'#fff',m.boss?50:m.elite?24:12,m.boss?1.6:1);
 const xp=exp(m.lv)*(m.boss?m.e.hpx*1.3:m.elite?4:1)*(m.temp?.3:1),c=Math.round(coinMul()*ecoin(m.lv)*(m.boss?16:m.elite?4:1)*R(.85,1.15)*(m.temp?.3:1));
 save.coins+=c;text(m.x,m.y-m.r-34,'+'+c+' coins','#f2c14e',13);SFX.coin();gain(xp);
 if(m.elite)save.elites++;
 for(const q of Q){if(save.q[q.id]!=='act')continue;if(q.ty==='kill'&&q.t===m.t)save.qp[q.id]=(save.qp[q.id]||0)+1;if(q.ty==='elite'&&m.elite)save.qp[q.id]=(save.qp[q.id]||0)+1;if(q.ty==='boss'&&q.t===m.t)save.qp[q.id]=1;if(q.ty==='duel'&&q.t===m.t)save.qp[q.id]=1}
 if(m.e.drop){const q=Q.find(q=>save.q[q.id]==='act'&&q.ty==='collect'&&q.t===m.e.drop);if(q&&Math.random()<.55){save.mat[m.e.drop]=(save.mat[m.e.drop]||0)+1;text(m.x,m.y-m.r-52,'+1 '+MAT[m.e.drop],'#9be15d',13)}}
 const fc=m.boss?.12:m.elite?.015:.0012;if(Math.random()<fc)dropFruit(m.x,m.y,m.boss?1:0);
 if(m.boss){bossLoot(m);hitStop=.25;const first=!save.boss[m.t];save.boss[m.t]=1;endArena(1);slowT=1.4;flash=.6;shake=16;banner(m.n+' defeated!',first&&m.t==='warden'?'The dragon gate has opened…':'Victory!');if(m.t==='warden')burst(IS[4].c[0],IS[4].G,'#ff7a2a',40,2)}
 checkQuests();store()}

function rollFruit(boost){const w={common:60,rare:28,legendary:10,mythic:2};if(boost){w.common=30;w.rare=40;w.legendary=22;w.mythic=8}
 let tot=0;for(const k in w)tot+=w[k];let r=Math.random()*tot,rar='common';for(const k in w){r-=w[k];if(r<=0){rar=k;break}}return pick(FRUITS.filter(f=>ITEMS[f].rar===rar))}
function dropFruit(x,y,boost,id){id=id||rollFruit(boost);pickups.push({k:'fruit',id,x:x+R(-20,20),y:y+R(-10,10),cool:0});banner('A fruit dropped!',ITEMS[id].name+' — '+RAR[ITEMS[id].rar].n)}

function eShoot(m,a,kind,spd=320,dmgm=1,eff){proj.push({x:m.x,y:m.y-6,vx:Math.cos(a)*spd,vy:Math.sin(a)*spd,a,r:kind==='boulder'?16:9,dmg:m.dmg*dmgm,vis:kind,own:0,life:2,eff,src:m})}
function hz(o){o.t=0;haz.push(o);return o}
function eZone(x,y,r,dur,dmg,eff,col,extra){zones.push(Object.assign({x,y,r,dur,t:0,tick:.4,tt:0,dmg,eff,own:0,col,el:{'#7ac943':'venom','#ff5a1f':'magma','#b08850':'sand','#e0c48a':'sandstorm'}[col]||'fire'},extra||{}))}

const SPN={burrow:'Burrow!',knives:'Knife throw!',slam:'Ground slam!',puddle:'Poison lob!',pounce:'Pounce!',blink:'Blink!',bandage:'Bandage grab!',teleport:'Teleport!',phase:'Ghost phase!'};
const BMN={charge:'Charge!',claw:'Claw swipe!',cannons:'Cannon barrage!',summon:'Summon!',ring:'Nova!',volley:'Spike volley!',vine:'Vine lash!',roots:'Root eruption!',boulder:'Boulder toss!',frostbreath:'Frost breath!',icicles:'Icicle rain!',stomp:'Freeze stomp!',beam:'Sun beam!',quicksand:'Quicksand!',sandstorm:'Sandstorm!',lava:'Lava pools!'};
function special(m,a,d){const e=m.e;text(m.x,m.y-m.r-38,SPN[e.sp]||'','#ffb36b',13);
 switch(e.sp){
 case'burrow':m.under=1.3;burst(m.x,m.y,'#c9a36a',14,.6);hz({k:'c',x:P.x,y:P.y,r:58,warn:1.1,dmg:m.dmg*1.2,eff:e.poison?{poison:3}:null,col:'#c9a36a',done:h=>{m.x=h.x;m.y=h.y;m.under=0;burst(m.x,m.y,'#c9a36a',16)}});break;
 case'knives':for(const o of[-.25,0,.25])eShoot(m,a+o,'knife',400,.7);m.hold=.4;break;
 case'slam':m.hold=.9;hz({k:'c',x:m.x,y:m.y,r:130,warn:.8,dmg:m.dmg*1.3,col:'#b0a48a',big:1,eff:{push:[m.x,m.y,650]}});break;
 case'puddle':hz({k:'c',x:P.x,y:P.y,r:75,warn:.8,dmg:m.dmg*.6,col:'#9be15d',lob:1,done:h=>eZone(h.x,h.y,75,3.5,m.dmg*.25,{poison:2,slow:.8},'#7ac943')});m.hold=.5;break;
 case'pounce':{const tx=P.x,ty=P.y;hz({k:'c',x:tx,y:ty,r:56,warn:.55,dmg:m.dmg*1.2,col:'#ff4b3a'});m.leap={sx:m.x,sy:m.y,tx,ty,t:0,dur:.55};
  if(e.trail)after(.6,()=>{for(let i=0;i<3;i++)eZone(tx+R(-40,40),ty+R(-40,40),40,3,m.dmg*.2,{burn:2},'#ff5a1f')});break}
 case'blink':{for(let i=0;i<30;i++){const b=R(0,6.28),r=R(200,300),x=P.x+Math.cos(b)*r,y=P.y+Math.sin(b)*r;if(walk(x,y)){burst(m.x,m.y,'#bfe9ff',12);m.x=x;m.y=y;burst(x,y,'#bfe9ff',12);break}}
  for(let i=0;i<6;i++)eShoot(m,i/6*6.28,'ice',260,.7,{slow:1.5});break}
 case'bandage':eShoot(m,a,'bandage',420,.6,{pull:[m.x,m.y],root:.4});m.hold=.4;break;
 case'teleport':{const bx=P.x-Math.cos(P.face)*70,by=P.y-Math.sin(P.face)*70;if(walk(bx,by)){burst(m.x,m.y,'#ff7a2a',12);m.x=bx;m.y=by;burst(bx,by,'#ff7a2a',12);m.wind=.35;m.melee=1}break}
 case'phase':m.phase=1.6;m.act=1;break}}

function bossMove(m,a){const mv=pick(m.e.moves.filter(k=>k!=='summon'||m.phase2||Math.random()<.4)),dm=m.dmg;text(m.x,m.y-m.r-44,BMN[mv]||'','#ff9a6a',18);if((m.e.duel||m.e.world)&&duelMove(m,mv,a)){startBossPose(m,mv);m.spT=R(1.8,2.8)*(m.phase2?.7:1)*(m.phase3?.7:1);return}
 switch(mv){
 case'charge':m.pre=.75;m.ca=a;break;
 case'claw':m.hold=1;hz({k:'cone',x:m.x,y:m.y,r:170,a,w:.75,warn:.65,dmg:dm*1.3,col:'#ff4b3a',eff:{push:[m.x,m.y,700]}});break;
 case'cannons':for(let i=0;i<5;i++)after(i*.15,()=>hz({k:'c',x:P.x+R(-90,90),y:P.y+R(-90,90),r:70,warn:1,dmg:dm,met:'ball',col:'#ff7a2a'}));m.hold=.8;break;
 case'summon':{const n=m.phase2?3:2;for(let i=0;i<n;i++){const s=mk(m.e.summon,m.x+R(-90,90),m.y+R(-90,90),m.isl,0);s.temp=1;s.aggro=1;mobs.push(s);burst(s.x,s.y,'#cfd6dc',12)}text(m.x,m.y-m.r-30,'Summons minions!','#ffd23a',14);m.hold=.8;break}
 case'ring':m.hold=1.1;hz({k:'c',x:m.x,y:m.y,r:m.r+170,warn:.9,dmg:dm*1.2,col:m.t==='warden'?'#ff7a2a':'#8fd14f',big:1,eff:{push:[m.x,m.y,750]}});break;
 case'volley':{const n=m.phase2?14:10;for(let i=0;i<n;i++)eShoot(m,a+i/n*6.283,m.t==='warden'?'dfire':'thorn',260,.7);if(m.phase2)after(.5,()=>{for(let i=0;i<n;i++)eShoot(m,a+(i+.5)/n*6.283,m.t==='warden'?'dfire':'thorn',260,.7)});m.hold=.6;break}
 case'vine':eShoot(m,a,'vine',460,.8,{pull:[m.x,m.y],slow:1.5});m.hold=.5;break;
 case'roots':for(let i=0;i<7;i++){const x=m.x+Math.cos(a)*(80+i*70),y=m.y+Math.sin(a)*(80+i*70);hz({k:'c',x,y,r:55,warn:.5+i*.09,dmg:dm,col:'#8fd14f'})}m.hold=1;break;
 case'boulder':m.hold=1;hz({k:'c',x:P.x,y:P.y,r:115,warn:1.15,dmg:dm*1.5,met:'boulder',col:'#bfe9ff',big:1,eff:{slow:1.5,stun:.6}});break;
 case'frostbreath':m.hold=2;hz({k:'cone',x:m.x,y:m.y,r:380,a,w:.45,warn:.7,live:1.2,tick:.2,dmg:dm*.3,eff:{slow:1.5},col:'#bfe9ff',fx:'frost'});break;
 case'icicles':for(let i=0;i<8;i++)after(i*.12,()=>hz({k:'c',x:P.x+R(-140,140),y:P.y+R(-140,140),r:58,warn:.9,dmg:dm*.9,met:'icicle',col:'#bfe9ff'}));m.hold=.6;break;
 case'stomp':m.hold=1;hz({k:'c',x:m.x,y:m.y,r:210,warn:.85,dmg:dm*1.1,eff:{slow:2,stun:.7,push:[m.x,m.y,700]},col:'#bfe9ff',big:1});break;
 case'beam':m.hold=1.6;for(let i=0;i<3;i++)hz({k:'cone',x:m.x,y:m.y,r:440,a:a+(i-1)*.55*(m.phase2?1:1),w:.22,warn:.6+i*.3,dmg:dm*1.2,col:'#ffd23a',eff:{stun:.5}});break;
 case'quicksand':for(let i=0;i<3;i++){const x=P.x+R(-160,160),y=P.y+R(-160,160);hz({k:'c',x,y,r:90,warn:.8,dmg:dm*.6,col:'#c9a36a',done:h=>eZone(h.x,h.y,90,4,dm*.2,{slow:1},'#b08850')})}m.hold=.6;break;
 case'sandstorm':eZone(m.x,m.y,130,5,dm*.25,{slow:.8},'#e0c48a',{chase:110});text(m.x,m.y-m.r-30,'Sandstorm!','#ffd23a',14);m.hold=.5;break;
 case'lava':for(let i=0;i<4;i++){const x=P.x+R(-180,180),y=P.y+R(-180,180);hz({k:'c',x,y,r:80,warn:.9,dmg:dm*.7,col:'#ff5a1f',done:h=>eZone(h.x,h.y,80,4,dm*.22,{burn:2},'#ff5a1f')})}m.hold=.7;break}
 startBossPose(m,mv);m.spT=R(2.2,3.4)*(m.phase2?.7:1)}

function upMob(m,dt){if(m.sea){if(!m.dead)upSeaMob(m,dt);return}
 if(m.dead){if(m.temp)return;m.resp-=dt;if(m.resp<=0&&D(P.x,P.y,m.hx,m.hy)>700&&!(arena&&arena.m===m)){Object.assign(m,mk(m.t,m.hx,m.hy,m.isl,rollElite(m.t)),m.boss?{ar:m.ar}:{})}return}
 m.bub=(m.bub||0)-dt;m.armorT=(m.armorT||0)-dt;m.weak=(m.weak||0)-dt;if(m.chill&&(m.chillT=(m.chillT||0)-dt)<=0)m.chill=0;m.flash-=dt;m.atkT-=dt*(m.weak>0?.5:1);m.bob+=dt*6;if(m.boss)upBossPose(m,dt);m.slow-=dt;m.frz-=dt;m.stun-=dt;m.root-=dt;
 if(m.burn){m.burn.t-=dt;dotDmg(m,m.burn.dps*dt);if(Math.random()<.3)part(m.x+R(-10,10),m.y-10,0,-60,.4,'#ff9a3c',5);if(m.burn.t<=0)m.burn=null;if(m.dead)return}
 if(m.poi){m.poi.t-=dt;dotDmg(m,m.poi.dps*dt);if(Math.random()<.25)part(m.x+R(-10,10),m.y-8,0,-40,.4,'#9be15d',4);if(m.poi.t<=0)m.poi=null;if(m.dead)return}
 if(m.under){m.under-=dt;return}
 if(m.leap){const L=m.leap;L.t+=dt;const k=Math.min(1,L.t/L.dur);m.x=L.sx+(L.tx-L.sx)*k;m.y=L.sy+(L.ty-L.sy)*k;m.z=Math.sin(k*Math.PI)*40;if(k>=1){m.leap=null;m.z=0}return}
 if(Math.abs(m.kx)+Math.abs(m.ky)>5){mv(m,m.kx*dt,m.ky*dt);const k=Math.exp(-8*dt);m.kx*=k;m.ky*=k}
 if(m.frz>0||m.stun>0)return;
 const d=D(m.x,m.y,P.x,P.y),a=Math.atan2(P.y-m.y,P.x-m.x),sp=m.spd*(m.slow>0?.45:1)*(fp('orbit')&&d<160?.75:1)*(m.root>0?0:1)*(m.phase?1.5:1);
 if(m.phase){m.phase-=dt;mv(m,Math.cos(a)*sp*dt,Math.sin(a)*sp*dt);if(m.phase<=0){m.phase=0;for(let i=0;i<5;i++)eShoot(m,a+(i-2)*.25,'spirit',300,.7)}return}
 if(m.charge>0){m.charge-=dt;if(m.trailFire&&Math.random()<.35)eZone(m.x,m.y,40,2.5,m.dmg*.2,{burn:2},'#ff5a1f');mv(m,Math.cos(m.ca)*600*dt,Math.sin(m.ca)*600*dt);if(Math.random()<.6)part(m.x,m.y+m.r*.6,0,0,.4,'#d9c7a0',8);if(!m.chHit&&d<m.r+P.r+4){hurtP(m.dmg*1.3,{push:[m.x,m.y,900],stun:m.t==='hilde'?.6:0});onMeleeHit(m);m.chHit=1}if(m.charge<=0)m.trailFire=0;return}
 if(m.pre>0){m.pre-=dt;if(m.pre<=0){m.charge=.55;m.chHit=0}return}
 if(m.hold>0){m.hold-=dt;return}
 if(m.wind>0){m.wind-=dt;if(m.wind<=0){if(m.e.rng&&!m.melee)eShoot(m,a,m.e.shot||'spit',m.e.shot==='ice'?340:300,1,m.e.shot==='ice'?{slow:1.2}:m.e.shot==='fire'?{burn:2}:null);else if(d<(m.e.rg||30)+m.r+P.r+12){hurtP(m.dmg,m.e.poison?{poison:3}:null);onMeleeHit(m)};m.melee=0}return}
 m.lostT=(m.lostT||0)-dt;if(P.dead||P.sail||m.lostT>0)m.aggro=0;else if(d<(m.boss?0:aggroR())||(m.aggro&&d<650))m.aggro=1;
 if(m.boss&&arena&&arena.m===m)m.aggro=1;
 if(m.aggro&&d>700&&!m.boss){m.aggro=0}
 if(m.aggro){m.face=a;m.spT-=dt;
  if(m.boss){if(!m.phase2&&m.hp<m.max*.5){m.phase2=1;m.spd*=1.15;slowT=1.1;cam.zk=1.25;shake=14;SFX.roar();banner(m.n+' is enraged!','Phase 2 — new attacks incoming');ring(m.x,m.y,220,'#ff4b3a',.6)}
   if(m.spT<=0){bossMove(m,a);return}}
  else if(m.e.sp&&m.spT<=0&&d<420){special(m,a,d);m.spT=m.e.spcd*R(.8,1.2)*(m.elite?.7:1);return}
  if(m.e.rng){if(d<m.e.rng&&m.atkT<=0){m.wind=.5;m.atkT=m.e.cd}else if(d>m.e.rng*.75)mv(m,Math.cos(a)*sp*dt,Math.sin(a)*sp*dt);else if(d<170)mv(m,-Math.cos(a)*sp*.7*dt,-Math.sin(a)*sp*.7*dt)}
  else{const rg=m.e.rg+m.r+P.r;if(d<rg&&m.atkT<=0){m.wind=m.boss?.45:.38;m.atkT=m.e.cd}else if(d>rg-8)mv(m,Math.cos(a)*sp*dt,Math.sin(a)*sp*dt)}}
 else{if(m.boss&&D(m.x,m.y,m.hx,m.hy)>30){const b=Math.atan2(m.hy-m.y,m.hx-m.x);mv(m,Math.cos(b)*sp*dt,Math.sin(b)*sp*dt);if(m.hp<m.max)m.hp=Math.min(m.max,m.hp+m.max*.2*dt);return}
  m.wt-=dt;if(m.wt<=0){m.wt=R(2,4);const r=R(0,140),b=R(0,6.28);m.tx=m.hx+Math.cos(b)*r;m.ty=m.hy+Math.sin(b)*r}
  if(D(m.x,m.y,m.tx,m.ty)>6){const b=Math.atan2(m.ty-m.y,m.tx-m.x);m.face=b;mv(m,Math.cos(b)*sp*.35*dt,Math.sin(b)*sp*.35*dt)}}}
function sep(list){for(let i=0;i<list.length;i++)for(let j=i+1;j<list.length;j++){const p=list[i],q=list[j],d=D(p.x,p.y,q.x,q.y),o=p.r+q.r-d;if(o>0&&d>.01){const ux=(q.x-p.x)/d*o*.5,uy=(q.y-p.y)/d*o*.5;mv(p,-ux,-uy);mv(q,ux,uy)}}}

/* ---------- arenas & cinematics ---------- */
function startArena(m){arena={x:m.hx,y:m.hy,r:m.ar,m};m.aggro=1;m.spT=2.5;
 if(!save.seen[m.t]){save.seen[m.t]=1;cine={k:'intro',t:0,dur:3.4,m,title:m.n,sub:m.e.title}}else{banner(m.n,m.e.title);SFX.roar()}}
function endArena(){arena=null}
function wakeDragon(){const d=dragon;if(d.awake)return;d.awake=1;d.cd=2;arena={x:d.hx,y:d.hy,r:IS[4].L[2]*.95,m:d};
 if(!save.seen.dragon){save.seen.dragon=1;cine={k:'intro',t:0,dur:4,m:d,title:d.n,sub:d.title}}else{banner(d.n,d.title);SFX.roar();shake=14}}
function killDragon(){const d=dragon;d.dead=1;haz=[];proj=proj.filter(p=>p.own);zones=zones.filter(z=>z.own);endArena();cine={k:'death',t:0,dur:4.2,m:d};
 const first=!save.won;save.won=1;save.coins+=20000;gain(exp(40)*40);
 if(!save.own.includes('katana')){save.own.push('katana')}if(!save.scale){save.scale=1}hitStop=.3;
 if(save.q.e5==='act'){save.qp.e5=1}checkQuests();dropFruit(d.x,d.y+60,1);store();d.first=first}
function clampL(x,y){const L=IS[4].L;let dx=x-L[0],dy=y-L[1];const l=Math.hypot(dx,dy),mx=L[2]*.7;if(l>mx){dx*=mx/l;dy*=mx/l}return[L[0]+dx,L[1]+dy]}
function fireV(d){const n=d.phase===3?9:5,a=Math.atan2(P.y-d.y,P.x-d.x),hx=d.x+Math.cos(d.face)*120,hy=d.y+Math.sin(d.face)*120;
 for(let i=0;i<n;i++){const b=a+(i/(n-1)-.5)*1;proj.push({x:hx,y:hy,vx:Math.cos(b)*350,vy:Math.sin(b)*350,a:b,r:15,dmg:d.dmg*.55,vis:'dfire',own:0,life:2.6,eff:{burn:2}})}elSfx('fire','ult')}
function startD(d,k,a){d.act={k,t:0,a};if(k==='breath'){tone(90,.8,'sawtooth',.08,60);after(.85,()=>{elSfx('fire','ult');noise(1.4,.12,'lowpass',1600,500)})}else if(k==='dive'){elSfx('wind','ult');SFX.roar()}else if(k==='meteor'){elSfx('magma','ult');SFX.roar()}else if(k==='summon')elSfx('shadow','ult');
 if(k==='breath'){d.face=a;hz({k:'cone',x:d.x+Math.cos(a)*120,y:d.y+Math.sin(a)*120,a,w:.42,r:430,warn:.85,live:1.4,tick:.18,dmg:d.dmg*.22,eff:{burn:2},fx:'fire'});d.act.end=2.5}
 else if(k==='volley')d.act.end=1.3;else if(k==='dive')d.act.end=2.6;else if(k==='meteor'){d.act.end=2.6;d.act.q=0}else{d.act.end=1.4;const n=d.phase===3?3:2;for(let i=0;i<n;i++){const s=mk('imp',d.x+R(-150,150),d.y+R(60,180),4,0);s.temp=1;s.aggro=1;mobs.push(s);burst(s.x,s.y,'#ff7a2a',14)}text(d.x,d.y-100,'Ignivar calls its imps!','#ffd23a',15)}}
function actD(d,dt){const A=d.act,t0=A.t;A.t+=dt;const at=x=>t0<x&&A.t>=x;
 if(A.k==='volley'){d.face+=AD(Math.atan2(P.y-d.y,P.x-d.x),d.face)*Math.min(1,dt*4);if(at(.2)||(d.phase===3&&at(.7)))fireV(d)}
 else if(A.k==='dive'){if(A.t<.7)d.fly=A.t/.7;
  if(at(.7)){const c=clampL(P.x,P.y);A.tx=c[0];A.ty=c[1];hz({k:'c',x:A.tx,y:A.ty,r:130,warn:1.1,dmg:d.dmg*1.1,big:1,col:'#ff7a2a',eff:{stun:.7,push:[A.tx,A.ty,800]}})}
  if(A.t>.7&&A.t<1.8){d.fly=1;const k=Math.min(1,dt*3);d.x+=(A.tx-d.x)*k;d.y+=(A.ty-d.y)*k}
  if(at(1.8)){d.fly=0;d.x=A.tx;d.y=A.ty;if(d.phase===3)for(let i=0;i<10;i++){const b=i/10*6.283;proj.push({x:d.x,y:d.y,vx:Math.cos(b)*260,vy:Math.sin(b)*260,a:b,r:13,dmg:d.dmg*.45,vis:'dfire',own:0,life:2})}}}
 else if(A.k==='meteor'){while(A.q<11&&A.t>=A.q*.18){const r=A.q===0?0:R(40,220),b=R(0,6.28);hz({k:'c',x:P.x+Math.cos(b)*r,y:P.y+Math.sin(b)*r,r:72,warn:1,dmg:d.dmg*.7,met:'meteor',col:'#ff7a2a'});A.q++}}
 if(A.t>=A.end){d.act=null;d.fly=0;d.cd=R(1,1.9)}}
function upDragon(dt){const d=dragon;if(!d||d.dead)return;if(d.stun>0){d.stun-=dt;d.flap+=dt;return}d.flap+=dt*(d.fly>0?10:3.5);d.flash-=dt;d.inv-=dt;
 if(d.burn){d.burn.t-=dt;dotDmg(d,d.burn.dps*dt);if(d.burn.t<=0)d.burn=null;if(d.dead)return}if(d.poi){d.poi.t-=dt;dotDmg(d,d.poi.dps*dt);if(d.poi.t<=0)d.poi=null;if(d.dead)return}
 const dist=D(d.x,d.y,P.x,P.y),a=Math.atan2(P.y-d.y,P.x-d.x);
 if(!d.awake){if(dist<500&&!P.dead&&!P.sail)wakeDragon();return}
 if(P.dead)return;
 const ph=d.hp>d.max*.66?1:d.hp>d.max*.33?2:3;
 if(ph>d.phase){d.phase=ph;d.inv=1.6;d.act=null;d.fly=0;d.cd=1.8;SFX.roar();shake=18;slowT=1.3;cam.zk=1.3;flash=.35;banner(ph===2?'Ignivar takes flight!':'Ignivar is enraged!',ph===2?'Watch the ground for dive attacks':'Meteors are falling — keep moving')}
 const ddt=dt*(d.phase===3?1.3:1);
 if(d.act){actD(d,ddt);return}
 d.face+=AD(a,d.face)*Math.min(1,dt*3);
 if(dist>230){const nx=d.x+Math.cos(a)*70*ddt,ny=d.y+Math.sin(a)*70*ddt,c=clampL(nx,ny);d.x=c[0];d.y=c[1]}
 if(dist<d.r+P.r)hurtP(d.dmg*.4);
 d.cd-=ddt;if(d.cd<=0){const o=['breath','volley'];if(d.phase>=2)o.push('dive','dive','summon');if(d.phase>=3)o.push('meteor','meteor');startD(d,pick(o),a)}}

/* ---------- quests ---------- */
const qDone=id=>save.q[id]==='done';
function qStatus(q){if(save.q[q.id]==='done')return'done';if(save.q[q.id]==='act')return'act';if((q.req||[]).every(qDone)&&save.lv>=(q.lv||1))return'avail';return'locked'}
function qProg(q){if(q.ty==='collect')return Math.min(q.n,save.mat[q.t]||0);return Math.min(q.n||1,save.qp[q.id]||0)}
function acceptQ(q){save.q[q.id]='act';save.qp[q.id]=0;if(q.ty==='deliver')save.mat.letter=1;if(q.ty==='explore'&&save.lm[q.t])save.qp[q.id]=1;if(!save.track)save.track=q.id;SFX.quest();banner('Quest accepted',q.name);checkQuests();store()}
function completeQ(q){save.q[q.id]='done';const r=q.rew;if(q.ty==='collect')save.mat[q.t]=Math.max(0,(save.mat[q.t]||0)-q.n);if(q.ty==='deliver')delete save.mat.letter;
 save.coins+=r.c||0;if(r.pot)save.pot=Math.min(5,save.pot+r.pot);gain(r.xp||0);let sub=`+${r.xp||0} XP · +${r.c||0} coins`;if(r.skill)sub=`New Combat skill: ${r.skill}! Switch to Combat and press C`;
 if(r.item&&!save.own.includes(r.item)){save.own.push(r.item);const it=ITEMS[r.item];const auto=!save.eq[it.type];if(auto)save.eq[it.type]=r.item;sub=`New ${CAT[it.type].toLowerCase()}: ${it.name}! `+(auto?`Press ${SLOTS.indexOf(it.type)+1} to use it`:'Equip it from your bag (I)')}
 if(r.reveal!==undefined){save.disc[r.reveal]=1;sub+=` · ${IS[r.reveal].name} marked on your map`}
 if(save.track===q.id)save.track=null;banner('Quest complete: '+q.name,sub);SFX.quest();store()}
function checkQuests(){for(const q of Q){if(save.q[q.id]!=='act'||q.ty==='deliver')continue;const ok=q.ty==='collect'?(save.mat[q.t]||0)>=q.n:(save.qp[q.id]||0)>=(q.n||1);if(ok)completeQ(q)}}
function trackedQ(){let id=save.track;if(!id||save.q[id]!=='act'){id=(Q.find(q=>save.q[q.id]==='act')||{}).id||null;save.track=id}return id?QBY[id]:null}
function qTarget(q){if(!q)return null;{const t2=qTarget2(q);if(t2!==undefined)return t2}
 if(q.ty==='kill'||q.ty==='collect'){const t=q.ty==='kill'?q.t:Object.keys(EN).find(k=>EN[k].drop===q.t);let b=null,bd=1e12;for(const m of mobs)if(!m.dead&&m.t===t){const d=D(P.x,P.y,m.x,m.y);if(d<bd){bd=d;b=m}}return b?{x:b.x,y:b.y}:null}
 if(q.ty==='elite'){let b=null,bd=1e12;for(const m of mobs)if(!m.dead&&m.elite){const d=D(P.x,P.y,m.x,m.y);if(d<bd){bd=d;b=m}}return b?{x:b.x,y:b.y}:null}
 if(q.ty==='explore'){const l=LMS.find(l=>l.id===q.t);return l}
 if(q.ty==='find'){return FINDS.find(f=>f.id===q.t)}
 if(q.ty==='deliver')return NPCBY[q.t];
 if(q.ty==='boss'){if(q.t==='dragon')return{x:IS[4].L[0],y:IS[4].L[1]};const m=mobs.find(m=>m.t===q.t);return m?{x:m.hx,y:m.hy}:null}return null}

/* ---------- compass ---------- */
function nextGoal(){let i=-1,boss=null;for(const[t,isl]of STORY)if(!save.boss[t]){i=isl;boss=t;break}
 if(i<0){if(save.won)return null;i=4;boss='dragon'}const I=IS[i],here=landAt(P.x,P.y)===I;
 let x,y,what;const blv=boss==='dragon'?40:EN[boss].lv;if(here){if(boss==='dragon'){x=I.L[0];y=I.L[1];what='Slay Ignivar the dragon'}else{const m=mobs.find(m=>m.t===boss);x=m?m.hx:I.c[0];y=m?m.hy:I.c[1];what=`Boss: ${EN[boss].n}`+(save.lv<blv-2?` — train to Lv ${blv-2} first`:'')}}
 else{x=I.D[0];y=I.D[1]+160;what=save.lv<I.min?`Reach Lv ${I.min} first — you're Lv ${save.lv}`:'Sail here next'}
 return{I,x,y,what,low:save.lv<I.min||(here&&save.lv<blv-2),here,blv}}
function warnIslands(){for(const I of IS){const b=I.bb,near=P.x>b[0]-700&&P.x<b[2]+700&&P.y>b[1]-700&&P.y<b[3]+700;
 if(near&&!I.warned&&save.lv<I.min&&P.sail){I.warned=1;banner('Danger: '+I.name,`This island is for Lv ${I.min}+. You are Lv ${save.lv}.`);SFX.hurt()}if(!near)I.warned=0}}
/* ---------- interactions ---------- */
function near(){const c=[];if(P.dead){P.near=null;return}
 if(P.sail){if(landAt(boat.x,boat.y,1.25))c.push({k:'land',label:'Go ashore',s:'Land'})}
 else{if(D(P.x,P.y,boat.x,boat.y)<95)c.push({k:'board',label:'Board your boat',s:'Board'});
  for(const n of npcs)if(D(P.x,P.y,n.x,n.y)<75)c.push({k:'npc',n,label:n.gacha?'Spin the Fruit Gacha':'Talk to '+n.n,s:n.gacha?'Spin':'Talk'});
  for(const I of IS)if(I.D&&D(P.x,P.y,I.D[0],I.D[1]+95)<70&&D(boat.x,boat.y,I.D[0],I.D[1]+165)>120)c.push({k:'call',I,label:'Call your boat to this dock',s:'Boat'});
  for(const ch of CHESTS)if(!save.chest[ch.id]&&D(P.x,P.y,ch.x,ch.y)<65)c.push({k:'chest',ch,label:'Open the treasure chest',s:'Open'});
  for(const dg of DIGS)if(!save.dug[dg.id]&&D(P.x,P.y,dg.x,dg.y)<60)c.push({k:'dig',dg,label:'Dig up the buried treasure',s:'Dig'});
  for(const f of FINDS){const q=Q.find(q=>q.ty==='find'&&q.t===f.id);if(q&&save.q[q.id]==='act'&&!save.qp[q.id]&&D(P.x,P.y,f.x,f.y)<60)c.push({k:'find',f,q,label:'Pick up the lost item',s:'Pick up'})}}
 questNear(c);secretNear(c);seaNear(c);P.near=c[0]||null}
function doAct(){const n=P.near;if(!n||P.dead)return;if(questAct(n)||secretAct(n)||seaAct(n))return;
 if(n.k==='board'){P.sail=1;P.x=boat.x;P.y=boat.y;SFX.dash();return}
 if(n.k==='land'){for(let r=50;r<=170;r+=20)for(let i=0;i<20;i++){const a=i/20*6.283,x=boat.x+Math.cos(a)*r,y=boat.y+Math.sin(a)*r;if(walk(x,y)){P.sail=0;P.x=x;P.y=y;boat.vx=boat.vy=0;SFX.dash();return}}text(P.x,P.y-40,'Sail closer to land','#ccc',13);return}
 if(n.k==='call'){boat.x=n.I.D[0];boat.y=n.I.D[1]+165;boat.vx=boat.vy=0;burst(boat.x,boat.y,'#bfe9ff',14);text(boat.x,boat.y-40,'Boat called','#bfe9ff',14);return}
 if(n.k==='npc'){openNpc(n.n);return}
 if(n.k==='chest'){openChest(n.ch);return}
 if(n.k==='dig'){save.dug[n.dg.id]=1;const c=Math.round(200*(n.dg.I.id+1)**2*R(.8,1.2));save.coins+=c;burst(n.dg.x,n.dg.y,'#c9a36a',24);SFX.coin();
  if(Math.random()<.25)dropFruit(n.dg.x,n.dg.y+20,0);else save.pot=Math.min(5,save.pot+2);banner('Buried treasure!','+'+c+' coins');store();return}
 if(n.k==='find'){save.qp[n.q.id]=1;burst(n.f.x,n.f.y,'#f2c14e',20);checkQuests();return}}
function openChest(ch){save.chest[ch.id]=1;burst(ch.x,ch.y,'#f2c14e',30);SFX.lvl();const i=ch.I.id;
 if(i<5){const c=[400,1600,3600,7000,12000][i];save.coins+=c;save.pot=Math.min(5,save.pot+2);banner('Treasure!',`+${c} coins and 2 potions`)}
 else if(i===5){save.coins+=1500;dropFruit(ch.x,ch.y+30,1);banner('Secret treasure!','+1500 coins and a fruit')}
 else if(i===6){save.coins+=8000;if(!save.own.includes('rifle'))save.own.push('rifle');if(!save.eq.gun)save.eq.gun='rifle';banner('Storm Rifle found!','A mythic gun · +8000 coins')}
 else{save.coins+=20000;pickups.push({k:'fruit',id:'magma',x:ch.x,y:ch.y+40,cool:0});banner('The cursed treasure!','+20000 coins and the Magma Fruit')}store()}

/* ---------- player death ---------- */
function dieP(){P.dead=1;evFail();endSea();const lost=Math.floor(save.coins*.08);save.coins-=lost;burst(P.x,P.y,'#e0413a',24);endArena();
 for(const m of mobs)if(m.boss&&!m.dead){m.hp=m.max;m.aggro=0;m.phase2=0;m.spd=m.e.spd;m.x=m.hx;m.y=m.hy}for(const m of mobs)if(m.temp)m.dead=1;
 if(dragon&&!dragon.dead){Object.assign(dragon,mkDragon(IS[4]))}haz=[];zones=zones.filter(z=>z.own);store();
 setTimeout(()=>showDeath(lost),900)}
function respawn(){const I=IS[save.spawnIsl]||IS[0];P.dead=0;P.combatT=0;P.sail=0;P.hp=maxHp();P.x=I.D[0];P.y=I.D[1]-60;P.poi=P.burn=null;P.slow=0;boat.x=I.D[0];boat.y=I.D[1]+165;cam.x=P.x;cam.y=P.y;fade=1}

/* ---------- update ---------- */
const K={},tb={atk:0};let joy={on:0,dx:0,dy:0};
function upP(dt){
 if(P.pose){P.pose.t+=dt;if(P.pose.t>=P.pose.dur)P.pose=null}if(P.combatT>0){P.combatT-=dt;if(P.combatT<=0){if(!P.dead)text(P.x,P.y-58,'Out of combat','#7dff8a',14);onCombatEnd()}}P.atkT-=dt;P.dashT-=dt;P.inv-=dt;P.di-=dt;P.swing-=dt;P.punch-=dt;P.armor-=dt;P.slow-=dt;P.root-=dt;
 if(P.dead)return;
 if(P.poi){P.poi.t-=dt;P.hp-=P.poi.dps*dt;P.combatT=Math.max(P.combatT,.5);if(P.poi.t<=0)P.poi=null}
 if(P.burn){P.burn.t-=dt;P.hp-=P.burn.dps*dt;if(P.burn.t<=0)P.burn=null}
 if(P.hp<=0&&!P.dead){P.hp=0;dieP();return}
 if(!inCombat()&&!arena&&!P.sail&&!fp('storm')){P.hp=Math.min(maxHp(),P.hp+maxHp()*.012*dt)}
 if(P.stun>0){P.stun-=dt;if(P.pullV){mv(P,P.pullV.vx*dt,P.pullV.vy*dt,1);P.pullV.vx*=.85;P.pullV.vy*=.85;if(Math.abs(P.pullV.vx)+Math.abs(P.pullV.vy)<20)P.pullV=null}return}
 let ix=(K.d||K.arrowright?1:0)-(K.a||K.arrowleft?1:0),iy=(K.s||K.arrowdown?1:0)-(K.w||K.arrowup?1:0);
 if(joy.on){ix=joy.dx;iy=joy.dy}
 const l=Math.hypot(ix,iy);if(l>1){ix/=l;iy/=l}P.moving=l>.15;if(P.moving)P.mvA=Math.atan2(iy,ix);
 if(P.sail){const sb=(save.trink&&save.trink.sailor?1.2:1)*boatMul(),acc=900*sb,mx=470*sb;boat.vx+=ix*acc*dt;boat.vy+=iy*acc*dt;const k=Math.exp(-1.6*dt);boat.vx*=k;boat.vy*=k;const s=Math.hypot(boat.vx,boat.vy);if(s>mx){boat.vx*=mx/s;boat.vy*=mx/s}
  if(s>20)boat.a+=AD(Math.atan2(boat.vy,boat.vx),boat.a)*Math.min(1,dt*4);
  const nx=boat.x+boat.vx*dt,ny=boat.y+boat.vy*dt,sp0=Math.hypot(boat.vx,boat.vy)||1,fx=boat.vx/sp0,fy=boat.vy/sp0,okW=(x,y)=>water(x,y)&&water(x+fx*28,y+fy*28);const ox=boat.x,oy=boat.y;if(okW(nx,ny)){boat.x=nx;boat.y=ny}else if(okW(nx,boat.y)){boat.x=nx;boat.vy*=.3}else if(okW(boat.x,ny)){boat.y=ny;boat.vx*=.3}else{boat.vx*=-.2;boat.vy*=-.2}if(typeof boatUnstick==='function')boatUnstick(dt,(ix||iy)&&D(ox,oy,boat.x,boat.y)<.5)
  P.x=boat.x;P.y=boat.y;if(s>120&&typeof WAKE2==='undefined'&&Math.random()<.5)part(boat.x-Math.cos(boat.a)*30+R(-8,8),boat.y-Math.sin(boat.a)*30+R(-8,8),0,0,.8,'rgba(255,255,255,.7)',R(3,6));
  for(const b of barrels)if(b.on&&D(b.x,b.y,boat.x,boat.y)<50){b.on=0;const c=Math.round(R(20,60)*(1+save.lv*.6)*(hasP('seadog')?2:1)*coinMul());save.coins+=c;text(b.x,b.y-30,'+'+c+' coins','#f2c14e',15);SFX.coin();burst(b.x,b.y,'#8a5a32',12);if(Math.random()<.15)dropFruitSea(b);after(60,()=>placeBarrel(b))}
  seaSail(dt);return}
 if(P.leap){const L=P.leap;L.t+=dt;const k=Math.min(1,L.t/L.dur);const nx=L.sx+(L.tx-L.sx)*k,ny=L.sy+(L.ty-L.sy)*k;if(walk(nx,ny,1)){P.x=nx;P.y=ny}P.z=Math.sin(k*Math.PI)*70;
  if(k>=1){P.leap=null;P.z=0;circHit(P.x,P.y,L.a.r,L.dmg,L.a.kb||0,L.a.eff,L.src);ring(P.x,P.y,L.a.r,L.col,.4);burstFx(L.el||'quake',P.x,P.y,L.a.r,1);burstFx('quake',P.x,P.y,L.a.r*.8,1);shake=8;SFX.boom()}return}
 if(P.pullV){mv(P,P.pullV.vx*dt,P.pullV.vy*dt,1);P.pullV.vx*=.85;P.pullV.vy*=.85;if(Math.abs(P.pullV.vx)+Math.abs(P.pullV.vy)<20)P.pullV=null}
 if(P.dash){const q=P.dash;q.t-=dt;mv(P,Math.cos(q.a)*q.spd*dt,Math.sin(q.a)*q.spd*dt,1);part(P.x,P.y+6,0,0,.3,q.col||'#bfe9ff',6);if(Math.random()<.6)afterImg(P.x,P.y,q.el==='prism'?pick(RAINBOW):q.col||'#bfe9ff');if(q.el==='celestial'&&Math.random()<.7)part(P.x,P.y,R(-60,60),R(-60,60),.5,pick(['#ffffff','#ffe14a','#c8d8ff']),3);if(q.el==='storm'&&Math.random()<.5)addFx({k:'spark',x:P.x,y:P.y,dur:.2});if(q.el==='fire'&&Math.random()<.7)part(P.x,P.y,R(-40,40),R(-120,-40),.5,'#ffb347',6);
  if(q.dmg)for(const m of targets())if(!q.hit.has(m)&&D(P.x,P.y,m.x,m.y)<q.w+m.r){q.hit.add(m);dealDmg(m,q.dmg,q.a,q.kb,q.eff,q.src)}
  if(q.trail&&Math.random()<.5)zones.push({el:'fire',x:P.x,y:P.y,r:40,dur:2.5,t:0,tick:.4,tt:0,dmg:q.dmg*.15,eff:q.eff,own:1,col:q.col,src:q.src});if(q.t<=0)P.dash=null}
 else if(P.root<=0){const ms=235*spdMul()*(P.slow>0?.55:1)*(save.trink&&save.trink.compass?1.1:1);mv(P,ix*ms*dt,iy*ms*dt,1)}
 if(touch){const t=nearestT(420);P.face=t?Math.atan2(t.y-P.y,t.x-P.x):(P.moving?P.mvA:P.face)}
 else{const ap=aimPt();P.face=Math.atan2(ap.y-P.y,ap.x-P.x)}
 if(mouse.l||K.j||tb.atk)useM1();
 // land check / discovery
 const I=landAt(P.x,P.y);if(I&&I.D)save.spawnIsl=I.id;
 for(const I2 of IS){if(save.disc[I2.id]&&save.seenI&&save.seenI[I2.id])continue;const b=I2.bb;if(P.x>b[0]-300&&P.x<b[2]+300&&P.y>b[1]-300&&P.y<b[3]+300){save.seenI=save.seenI||{};if(!save.seenI[I2.id]){save.seenI[I2.id]=1;const was=save.disc[I2.id];save.disc[I2.id]=1;if(I2.id>0){banner('Discovered: '+I2.name,I2.lv);gain(need(save.lv)*(I2.secret?.4:.15))}}}}
 for(const L of LMS)if(!save.lm[L.id]&&D(P.x,P.y,L.x,L.y)<130){save.lm[L.id]=1;banner('Landmark found: '+L.n,'+XP for exploring');gain(need(save.lv)*.12);for(const q of Q)if(q.ty==='explore'&&q.t===L.id&&save.q[q.id]==='act')save.qp[q.id]=1;checkQuests()}
 for(const p of pickups){p.cool-=dt;if(p.cool<=0&&D(P.x,P.y,p.x,p.y)<(p.k==='fruit'?34:48)&&!cine){if(p.k==='fruit'&&inCombat()){p.cool=1.2;text(p.x,p.y-34,"Can't pick up fruits in combat",'#ff8a7a',13);continue}p.cool=99;if(p.k==='fruit')foundFruit(p);else collect(p)}}pickups=pickups.filter(p=>!p.gone);
 // arenas
 if(!arena)for(const m of mobs)if(m.boss&&!m.dead&&m.ar&&D(P.x,P.y,m.hx,m.hy)<m.ar*.75){startArena(m);break}}
function dropFruitSea(b){const id=rollFruit(0);for(let i=0;i<40;i++){const a=R(0,6.28),x=b.x+Math.cos(a)*300,y=b.y+Math.sin(a)*300;const I=landAt(x,y,.8);if(I){pickups.push({k:'fruit',id,x,y,cool:0});break}}}
function upProj(dt){for(const p of proj){if(!p.own&&timeStopT>0)continue;p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt;
  if(p.vis==='orb'||p.vis==='dfire')part(p.x,p.y,R(-30,30),R(-30,30),.3,p.col||'#ff5a36',p.r*.6);
  if(p.own){for(const m of targets()){if(p.hit.has(m))continue;if(D(p.x,p.y,m.x,m.y)<m.r+p.r){p.hit.add(m);
     if(p.boom){explodeP(p);p.life=0;break}
     dealDmg(m,p.dmg,p.a,p.kb,p.eff,p.src);if(p.hook&&!m.boss&&!m.isDragon){const an=Math.atan2(P.y-m.y,P.x-m.x),d=D(P.x,P.y,m.x,m.y);m.kx=Math.cos(an)*d*5;m.ky=Math.sin(an)*d*5}
     burst(p.x,p.y,p.col||'#fff',6,.5);if(projHit2(p,m))break;if(!p.pierce){p.life=0;break}}}}
  else if(!P.dead&&D(p.x,p.y,P.x,P.y)<P.r+p.r){hurtP(p.dmg,p.eff&&p.eff.pull?{...p.eff,pull:[p.src.x,p.src.y]}:p.eff);p.life=0;burst(p.x,p.y,'#ff7a2a',8)}
  if(p.life<=0&&p.boom&&!p.done)explodeP(p)}
 proj=proj.filter(p=>p.life>0)}
function explodeP(p){p.done=1;if(p.lava)zones.push({el:'magma',x:p.x,y:p.y,r:50,dur:2.5,t:0,tick:.4,tt:0,dmg:p.dmg*.2,eff:{burn:1},own:1,col:'#ff3d1f',src:p.src});burst(p.x,p.y,p.col,8);burstFx(p.el||'fire',p.x,p.y,p.boom);ring(p.x,p.y,p.boom,p.col,.3);SFX.boom();circHit(p.x,p.y,p.boom,p.dmg,220,p.eff,p.src)}
const inHaz=h=>{if(P.dead||P.fly||P.form&&P.form.fly)return 0;const d=D(h.x,h.y,P.x,P.y);if(h.k==='c')return d<h.r+P.r*.5;return d<h.r&&Math.abs(AD(Math.atan2(P.y-h.y,P.x-h.x),h.a))<h.w+.08};
function upHaz(dt){for(const h of haz){h.t+=dt;if(h.t<h.warn)continue;
  if(!h.live){if(inHaz(h))hurtP(h.dmg,h.eff);burst(h.x,h.y,h.col||'#ff7a2a',h.k==='c'?8:10,h.r/110);if(h.k==='c')burstFx(h.met==='ball'?'cannon':colEl(h.col),h.x,h.y,h.r,h.big);ring(h.x,h.y,h.r,h.col||'#ff7a2a',.3);if(h.big||h.met)SFX.boom();shake=Math.max(shake,h.big?10:3);if(h.done)h.done(h);h.dead=1}
  else{h.lt=(h.lt||0)+dt;h.tt=(h.tt||0)-dt;if(h.tt<=0){h.tt=h.tick;if(inHaz(h))hurtP(h.dmg,h.eff,1)}
   for(let i=0;i<4;i++){const rr=R(10,h.r),aa=h.a+R(-h.w,h.w);part(h.x+Math.cos(aa)*rr,h.y+Math.sin(aa)*rr,Math.cos(aa)*90,Math.sin(aa)*90,.35,h.fx==='frost'?(Math.random()<.5?'#ffffff':'#bfe9ff'):(Math.random()<.5?'#ffd23a':'#ff5a36'),R(9,18))}
   if(h.lt>=h.live)h.dead=1}}
 haz=haz.filter(h=>!h.dead)}
function upZones(dt){for(const z of zones){if(!z.own&&timeStopT>0)continue;z.t+=dt;if(z.follow){z.x=P.x;z.y=P.y}z.x+=(z.vx||0)*dt;z.y+=(z.vy||0)*dt;
  if(z.chase){const a=Math.atan2(P.y-z.y,P.x-z.x);z.x+=Math.cos(a)*z.chase*dt;z.y+=Math.sin(a)*z.chase*dt}
  if(Math.random()<z.r/200)part(z.x+R(-z.r,z.r)*.8,z.y+R(-z.r,z.r)*.6,0,-30,.5,z.col,R(4,8));
  z.tt-=dt;if(z.tt<=0){z.tt=z.tick;
   if(z.own&&z.regen&&D(P.x,P.y,z.x,z.y)<z.r&&!P.dead&&P.hp<maxHp()){const h=maxHp()*z.regen;P.hp=Math.min(maxHp(),P.hp+h);text(P.x+R(-10,10),P.y-40,'+'+Math.round(h),'#7dff8a',13)}
   if(z.own){let hit=0;for(const m of targets()){const d=D(z.x,z.y,m.x,m.y);if(d<z.r+m.r){dealDmg(m,z.dmg,Math.atan2(m.y-z.y,m.x-z.x),z.vac?-200:40,z.eff,z.src);hit=1;if(z.vac&&!m.boss&&!m.isDragon){m.kx+=(z.x-m.x)*3;m.ky+=(z.y-m.y)*3}}}if(hit&&z.heal)P.hp=Math.min(maxHp(),P.hp+maxHp()*z.heal)}
   else if(inHaz({k:'c',x:z.x,y:z.y,r:z.r}))hurtP(z.dmg,z.eff,1)}}
 zones=zones.filter(z=>z.t<z.dur)}
function upFx(dt){for(const p of parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.92;p.vy*=.92;p.l-=dt}parts=parts.filter(p=>p.l>0);
 for(const t of texts){t.y-=40*dt;t.l-=dt}texts=texts.filter(t=>t.l>0);
 for(const b of bolts)b.l-=dt;bolts=bolts.filter(b=>b.l>0);for(const b of beams)b.l-=dt;beams=beams.filter(b=>b.l>0);
 for(const r of rings){r.l-=dt;r.r+=(r.max-r.r)*Math.min(1,dt*12)}rings=rings.filter(r=>r.l>0);
 for(const p of pfx)p.t+=dt;pfx=pfx.filter(p=>p.t<p.dur);upFx2(dt);
 for(const l of later)l.t-=dt;const due=later.filter(l=>l.t<=0);later=later.filter(l=>l.t>0);for(const l of due)l.fn()}
function upFruitSpawn(dt){save.fruitT-=dt;if(save.fruitT>0)return;save.fruitT=R(200,320);const I=landAt(P.x,P.y);const isl=I||IS[save.spawnIsl];
 const trees=decos.filter(o=>o.I===isl&&o.k<.6);if(!trees.length)return;const t=pick(trees),id=rollFruit(0);pickups.push({k:'fruit',id,x:t.x+12,y:t.y+8,cool:0});banner('A fruit spawned!',`Look under the trees on ${isl.name}`)}

function update(dt){
 if(cine){cine.t+=dt;upFx(dt);const m=cine.m;
  if(cine.k==='intro'){if(cine.t>1&&!cine.roared){cine.roared=1;SFX.roar();shake=16;ring(m.x,m.y,260,'#ff4b3a',.7)}if(cine.t>=cine.dur){cine=null;fade=0}}
  else if(cine.k==='ult'){if(cine.kind==='supernova')upSupernova(dt);else if(cine.kind==='leviathan')upLevUlt(dt);else upUlt(dt);return}
  else if(cine.k==='death'){if(Math.random()<.35){const x=m.x+R(-90,90),y=m.y+R(-70,70);burst(x,y,pick(['#ff7a2a','#ffd23a','#ff4b3a']),18,1.4);ring(x,y,R(60,140),'#ffb347',.4);SFX.boom();shake=10}
   if(cine.t>=cine.dur){cine=null;flash=1;showWin()}}
  return}
 upP(dt);upNew(dt);upQuests2(dt);upSecrets(dt);upPerks(dt);upWorld(dt);upSea(dt);
 const act=[];for(const m of mobs){const near=D(P.x,P.y,m.x,m.y)<1500||(arena&&arena.m===m);m.act=near?1:0;if((near||m.dead)&&timeStopT<=0)upMob(m,dt);if(near&&!m.dead)act.push(m)}
 sep(act);mobs=mobs.filter(m=>!(m.temp&&m.dead));if(timeStopT<=0)upDragon(dt);upProj(dt);if(timeStopT<=0)upHaz(dt);upZones(dt);upFx(dt);upFruitSpawn(dt);warnIslands();near()}
