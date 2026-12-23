/* Dragon Sea — v100: stronger bosses, rage phases and signature moves */
const BIMP=m=>!!(m.cdem||m.t==='seraphon'||m.t==='cataclysm'||(m.e&&(m.e.world||m.e.raid)));
/* 1. stats: more health, more damage, attacks more often */
{const _mk=mk;mk=function(t,x,y,isl,elite){const m=_mk.apply(this,arguments);try{if(m&&m.boss&&!m.b3){const imp=BIMP(m),lv=m.lv||1,h=imp?(lv<=30?1.35:1.5):(lv<=15?1.15:lv<=35?1.25:1.35),d=imp?1.6:1.4;m.max=Math.round(m.max*h);m.hp=m.max;m.dmg=Math.round(m.dmg*d);m.b3=1}}catch(e){}return m}}
{const _bm=bossMove;bossMove=function(m,a){const r=_bm.apply(this,arguments);if(m.spT>0)m.spT*=.85;return r}}
{const _cs=csSpawn;csSpawn=function(){_cs.apply(this,arguments);const m=CR&&CR.m;if(m&&!m.b3c){m.b3c=1;m.max=Math.round(m.max*1.3);m.hp=m.max;m.dmg=Math.round(edmg(m.lv)*1.5);m.sigT=R(3,5)}}}
/* fair: one hit can't take more than about a third of your health in a boss fight */
let B3NEAR=-9;
{const _hp=hurtP;hurtP=function(d,eff,soft){if(T-B3NEAR<.6&&!(MP.duel&&MP.duel.t>0)){const cap=maxHp()*.34;if(d>cap)d=cap}return _hp.call(this,d,eff,soft)}}
/* pulls (tornado, black hole, maelstrom) */
const B3PULL=[];
{const _uh=upHaz;upHaz=function(dt){_uh.apply(this,arguments);for(const p of B3PULL){p.t-=dt;if(p.t<=0||P.dead||P.dash||cine)continue;const d=D(P.x,P.y,p.x,p.y);if(d<p.r&&d>20){const k=Math.min(d-20,p.s*dt),a=Math.atan2(p.y-P.y,p.x-P.x),nx=P.x+Math.cos(a)*k,ny=P.y+Math.sin(a)*k;if(walk(nx,ny,1)){P.x=nx;P.y=ny}}
  if(Math.random()<.5){const aa=R(0,6.283),rr=R(40,p.r);part(p.x+Math.cos(aa)*rr,p.y+Math.sin(aa)*rr,-Math.cos(aa)*rr*1.4,-Math.sin(aa)*rr*1.4,.5,p.col,R(5,10))}}
 for(let i=B3PULL.length-1;i>=0;i--)if(B3PULL[i].t<=0)B3PULL.splice(i,1)}}
/* helpers */
const b3c=(x,y,r,warn,dmg,col,o)=>hz(Object.assign({k:'c',x,y,r,warn,dmg,col},o||{}));
const b3l=(x,y,a,len,warn,dmg,col,o)=>hz(Object.assign({k:'cone',x,y,r:len,a,w:.07,warn,dmg,col},o||{}));
function b3call(m,name,col){doCallout(name,col||'#ff6a3a');shake=Math.max(shake,12);try{SFX.roar()}catch(e){}ring(m.x,m.y,m.r+120,col||'#ff6a3a',.5);burst(m.x,m.y,col||'#ff6a3a',26,1.4)}
function b3near(x,y,r){const a=R(0,6.283),d=R(0,r);return[x+Math.cos(a)*d,y+Math.sin(a)*d]}
/* 2-4. signature moves (u = ultimate version) */
const B3SIG={
 barnacle:{n:'FULL BROADSIDE',col:'#ff7a2a',f(m,a,dm,u){const pa=a+1.5708,waves=u?4:3;for(let w=0;w<waves;w++)after(w*.55,()=>{const gap=Math.floor(R(1,7)),bx=P.x,by=P.y;for(let i=0;i<8;i++){if(i===gap)continue;const o=(i-3.5)*95;b3c(bx+Math.cos(pa)*o,by+Math.sin(pa)*o,62,.9,dm*1.1,'#ff7a2a',{met:'ball'})}})}},
 thorn:{n:'THORN FIELD',col:'#8fd14f',f(m,a,dm,u){for(let i=0;i<(u?26:18);i++){const[x,y]=b3near(P.x,P.y,300);b3c(x,y,55,.8+Math.random()*.7,dm*.9,'#8fd14f',{done:h=>eZone(h.x,h.y,50,2,dm*.1,{slow:1},'#5a9a2a')})}}},
 yeti:{n:'BLIZZARD',col:'#bfe9ff',f(m,a,dm,u){const n=u?7:5;for(let j=0;j<n;j++){const aa=a+(j-(n-1)/2)*.32;for(let i=0;i<7;i++)b3c(m.x+Math.cos(aa)*(90+i*75),m.y+Math.sin(aa)*(90+i*75),50,.55+i*.09,dm*.9,'#bfe9ff',{met:'icicle',eff:{slow:1.5}})}}},
 sandking:{n:'SAND TORNADO',col:'#e0c48a',f(m,a,dm,u){const x=P.x+R(-60,60),y=P.y+R(-60,60);B3PULL.push({x,y,r:420,s:150,t:3,col:'#e0c48a'});eZone(x,y,120,3,dm*.25,{slow:1},'#e0c48a');b3c(x,y,170,3,dm*1.5,'#e0c48a',{big:1,eff:{push:[x,y,800]}})}},
 warden:{n:'ERUPTION',col:'#ff5a1f',f(m,a,dm,u){for(let w=0;w<(u?4:3);w++)after(w*.7,()=>{for(let i=0;i<6;i++){const[x,y]=b3near(P.x,P.y,230);b3c(x,y,66,.85,dm,'#ff5a1f',{done:h=>eZone(h.x,h.y,60,2.5,dm*.18,{burn:2},'#ff5a1f')})}});after(2.4,()=>b3c(m.x,m.y,m.r+200,.9,dm*1.3,'#ff5a1f',{big:1}))}},
 nerissa:{n:'TIDAL PRISON',col:'#4fc3ff',f(m,a,dm,u){const cx=P.x,cy=P.y,R0=250;for(let i=0;i<16;i++){const aa=i/16*6.283;hz({k:'c',x:cx+Math.cos(aa)*R0,y:cy+Math.sin(aa)*R0,r:46,warn:.6,live:3.4,tick:.3,dmg:dm*.35,col:'#4fc3ff',eff:{push:[cx,cy,-500]}})}
  for(let i=0;i<(u?5:3);i++)after(1+i*.8,()=>b3c(P.x,P.y,85,.75,dm*1.1,'#4fc3ff',{met:'ball'}))}},
 paleking:{n:'GHOST ARMY',col:'#c8b8ff',f(m,a,dm,u){const n=u?9:6;for(let i=0;i<n;i++){const aa=i/n*6.283+R(0,.5),ox=P.x+Math.cos(aa)*430,oy=P.y+Math.sin(aa)*430;after(i*.16,()=>{burst(ox,oy,'#c8b8ff',14,1);b3l(ox,oy,Math.atan2(P.y-oy,P.x-ox),860,.75,dm*1.1,'#c8b8ff')})}}},
 seraphon:{n:'STARFALL',col:'#ffe27a',f(m,a,dm,u){for(let i=0;i<(u?20:14);i++)after(i*.16,()=>{const[x,y]=b3near(P.x,P.y,200);b3c(x,y,70,.9,dm*1.1,'#ffe27a',{met:'ball'})})},
  ult:{n:"HEAVEN'S JUDGMENT",f(m,a,dm){for(let k=0;k<2;k++)for(let i=0;i<4;i++)b3l(m.x,m.y,a+i*1.5708+k*.785,950,1.1+k*.8,dm*1.6,'#fff3b0',{w:.11,big:1,eff:{stun:.5}});after(2.4,()=>b3c(m.x,m.y,m.r+160,.8,dm*1.4,'#ffe27a',{big:1}))}}},
 cataclysm:{n:'METEOR RAIN',col:'#ff4b1f',f(m,a,dm,u){for(let i=0;i<(u?22:16);i++)after(i*.14,()=>{const[x,y]=b3near(P.x,P.y,240);b3c(x,y,74,.9,dm*1.1,'#ff4b1f',{met:'ball',done:h=>eZone(h.x,h.y,55,2,dm*.15,{burn:2},'#ff5a1f')})})},
  ult:{n:'RING OF RUIN',f(m,a,dm){const cx=P.x,cy=P.y;[[380,.8],[290,1.3],[200,1.8],[110,2.3]].forEach(([rr,w],j)=>{const n=Math.round(rr/22),gap=Math.floor(R(0,n));for(let i=0;i<n;i++){if(Math.abs(i-gap)<=1)continue;const aa=i/n*6.283;b3c(cx+Math.cos(aa)*rr,cy+Math.sin(aa)*rr,44,w,dm*1.2,'#ff4b1f')}});after(2.8,()=>b3c(cx,cy,90,.6,dm*1.6,'#ff4b1f',{big:1}))}}},
 kraken:{n:'MAELSTROM',col:'#3aa0c8',f(m,a,dm,u){B3PULL.push({x:m.x,y:m.y,r:620,s:130,t:2.8,col:'#3aa0c8'});for(let i=0;i<8;i++)b3l(m.x,m.y,a+i*.785,560,1+i%2*.5,dm*1.2,'#3aa0c8',{w:.12});after(2.6,()=>b3c(m.x,m.y,m.r+150,.7,dm*1.4,'#3aa0c8',{big:1}))}},
 titan:{n:'GLACIER CRASH',col:'#bfe9ff',f(m,a,dm,u){const x=P.x,y=P.y;b3c(x,y,230,1.4,dm*1.7,'#bfe9ff',{big:1,met:'boulder',eff:{stun:.8,slow:2}});after(1.4,()=>{for(let i=0;i<10;i++){const aa=i/10*6.283;for(let s=1;s<=3;s++)b3c(x+Math.cos(aa)*(230+s*70),y+Math.sin(aa)*(230+s*70),40,.3+s*.12,dm*.7,'#bfe9ff',{met:'icicle'})}})}},
 leviathan:{n:'ABYSSAL TIDE',col:'#5a4fff',f(m,a,dm,u){const pa=a+1.5708;for(let w=0;w<(u?5:4);w++)after(w*.45,()=>{const gap=Math.floor(R(1,8));for(let i=0;i<10;i++){if(Math.abs(i-gap)<1)continue;const o=(i-4.5)*80;b3c(P.x+Math.cos(pa)*o,P.y+Math.sin(pa)*o,52,.85,dm*1.1,'#5a4fff')}})}},
 roc:{n:'THUNDER DIVE',col:'#ffe27a',f(m,a,dm,u){for(let i=0;i<(u?6:4);i++)after(i*.55,()=>b3c(P.x,P.y,110,.75,dm*1.3,'#ffe27a',{big:1,eff:{stun:.4}}))}},
 admiral:{n:'GHOST FLEET',col:'#8ad0c0',f(m,a,dm,u){B3SIG.barnacle.f(m,a,dm,u);after(1.2,()=>B3SIG.paleking.f(m,a,dm*.8,0))}},
 tianlong:{n:"HEAVEN'S STORM",col:'#ffe27a',f(m,a,dm,u){for(let i=0;i<(u?28:20);i++)after(i*.1,()=>{const[x,y]=b3near(P.x,P.y,260);b3c(x,y,50,.6,dm*.9,'#fff3b0',{eff:{stun:.3}})})}},
 nyxar:{n:'EVENT COLLAPSE',col:'#9a5aff',f(m,a,dm,u){B3PULL.push({x:m.x,y:m.y,r:700,s:170,t:2.4,col:'#9a5aff'});b3c(m.x,m.y,m.r+260,2.4,dm*1.7,'#9a5aff',{big:1,eff:{push:[m.x,m.y,900]}})}},
 tamamo:{n:'NINE-TAIL COMET',col:'#ff7ad8',f(m,a,dm,u){for(let i=0;i<9;i++)b3l(m.x,m.y,a+(i-4)*.36,820,.8+i*.08,dm*1.1,'#ff7ad8');after(1.6,()=>{for(let i=0;i<9;i++)after(i*.12,()=>{const[x,y]=b3near(P.x,P.y,150);b3c(x,y,60,.7,dm,'#ffd23a',{met:'ball'})})})}},
 cdem_lantern:{n:'THOUSAND LIGHTS',col:'#ff9a3a',f(m,a,dm,u){for(let i=0;i<(u?30:22);i++){const aa=i*.55,rr=80+i*22;after(i*.07,()=>b3c(m.x+Math.cos(aa)*rr,m.y+Math.sin(aa)*rr,48,.8,dm,'#ff9a3a',{met:'ball'}))}}},
 cdem_oni:{n:'CRESCENT MOON SLASH',col:'#c8d8ff',f(m,a,dm,u){for(let i=0;i<3;i++)after(i*.6,()=>{const aa=Math.atan2(P.y-m.y,P.x-m.x);hz({k:'cone',x:m.x,y:m.y,r:520,a:aa,w:.6,warn:.6,dmg:dm*1.2,col:'#c8d8ff'})});after(2,()=>{for(let i=0;i<4;i++)b3l(m.x,m.y,a+i*1.5708+.785,700,.8,dm*1.3,'#c8d8ff',{w:.1})})}},
 _gen:{n:'RAGE BURST',col:'#ff4b3a',f(m,a,dm,u){b3c(m.x,m.y,m.r+200,.9,dm*1.2,'#ff4b3a',{big:1,eff:{push:[m.x,m.y,700]}});for(let i=0;i<(u?9:6);i++)after(.3+i*.12,()=>{const[x,y]=b3near(P.x,P.y,180);b3c(x,y,58,.8,dm,'#ff4b3a')})}}};
function b3sig(m,ult){const S=B3SIG[m.t]||B3SIG._gen,a=Math.atan2(P.y-m.y,P.x-m.x),dm=m.dmg;
 if(ult&&S.ult){b3call(m,S.ult.n,'#ffffff');S.ult.f(m,a,dm*1.2);m.hold=Math.max(m.hold||0,2.2)}else{b3call(m,S.n,S.col);S.f(m,a,dm*(ult?1.2:1),ult?1:0);m.hold=Math.max(m.hold||0,1.4)}}
/* rage phases + signature timer */
{const _um=upMob;upMob=function(m,dt){const r=_um.apply(this,arguments);try{if(!(m.boss||m.cdem)||m.dead||m.sea||P.dead||!m.aggro)return r;const d=D(m.x,m.y,P.x,P.y);if(d>1000)return r;B3NEAR=T;
  const imp=BIMP(m);if(m.sigT===undefined)m.sigT=R(4,6);
  if(m.hp<m.max*.5&&!m.b3p2){m.b3p2=1;m.phase2=1;if(!imp)m.sigT=.8;if(m.cdem){banner(m.n+' is enraged!','Phase 2 — new attacks incoming');shake=14}}
  if(imp&&m.hp<m.max*.25&&!m.b3p3){m.b3p3=1;if(!m.phase3){m.phase3=1;m.spd*=1.15;slowT=1;cam.zk=1.3;shake=18;try{SFX.roar()}catch(e){}banner(m.n+' is furious!','Final phase — watch out for the ultimate!')}m.sigT=1.2;m.b3ult=1}
  m.sigT-=dt;const ok=imp||m.b3p2;
  if(ok&&m.sigT<=0&&!(m.hold>0)&&!(m.pre>0)&&!(m.charge>0)&&!m.leap&&!cine&&!(m.frz>0)&&!(m.stun>0)){const u=m.b3ult;m.b3ult=0;b3sig(m,u);m.sigT=R(8,11)*(m.b3p3?.6:m.b3p2?.8:1)}}catch(e){console.warn(e)}return r}}
/* rage glow */
{const _dm=drawMob;drawMob=function(m){if((m.boss||m.cdem)&&m.b3p2&&!m.dead&&vis(m.x,m.y,220)){const p=.18+.1*Math.sin(T*7)+(m.b3p3?.12:0),gr=g.createRadialGradient(m.x,m.y-m.r*.4,m.r*.4,m.x,m.y-m.r*.4,m.r*2.1);gr.addColorStop(0,`rgba(255,50,30,${p})`);gr.addColorStop(1,'rgba(255,50,30,0)');g.fillStyle=gr;g.fillRect(m.x-m.r*2.2,m.y-m.r*2.6,m.r*4.4,m.r*4.4)}return _dm.apply(this,arguments)}}
