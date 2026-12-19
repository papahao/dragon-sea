/* Dragon Sea v19 — Ascended Fist (strongest style) and special transformed dashes */
const ASC_REQ=['combat','tidal','iron','ember','thunder'];
ELMAP.ascended='gold';ELC.gold='#ffd23a';LOOK.ascended=['#fff8e8','#ffd23a','#ffd23a'];
ITEMS.ascended={type:'style',name:'Ascended Fist',rar:'mythic',col:'#ffd23a',el:'gold',b:27,cd:.26,desc:'The fist that mastered every style. Earned by reaching mastery 50 on Combat, Tidal Palm, Iron Knuckle, Ember Kick and Thunder Step.',
 m1:{k:'melee',rg:72,w:1.1,d:1,kb:200,combo:1,eff:{stun:.1}},m1d:'Golden Jab: lightning-fast punches, every 3rd hit is a golden shockwave.',
 sk:[{n:'Thousand Strikes',cd:5,m:0,desc:'A blur of punches with afterimages, hitting everything in front of you 12 times.',a:[{k:'thousand',n:12,rg:130,w:.9,d:.5,hits:12}]},
     {n:'Heaven Splitter',cd:8,m:10,desc:'A rising punch that fires a golden pillar into the sky and launches enemies.',a:[{k:'hsplit',dist:90,r:110,d:4,eff:{stun:1}}]},
     {n:'Eight Gates',cd:13,m:25,desc:'Unleash all eight styles in a row: water, iron, fire, lightning, thorns, lava, ice, then a final golden fist.',a:[{k:'gates',d:1.4,fin:4.5,hits:8}]},
     {n:'Ascended Strike',cd:20,m:40,desc:'CUTSCENE ULTIMATE: time stops, you blink through every enemy nearby, then they all explode at once.',a:[{k:'astrike',rg:520,n:10,d:7}]}]};
ITEMS.ascended.moves=4;
const ascProg=()=>ASC_REQ.filter(s=>(save.mast[s]||0)>=50).length;
let ascChk=0;
function upAscend(dt){ascChk-=dt;if(ascChk>0)return;ascChk=1;if(!save.own.includes('ascended')&&ascProg()>=ASC_REQ.length&&!cine&&!P.dead){save.own.push('ascended');cine={k:'ult',kind:'ascu',t:0,dur:3.4,id:'ascended',s:{a:[{}]}};P.di=3.8;store()}}
/* bag progress line */
function patchInv10(){if(typeof showInv!=='function'||showInv._asc)return;const _showInv10=showInv;showInv=function(){_showInv10();if(menu!=='inv'||save.own.includes('ascended'))return;const h=document.querySelector('#pn h2');if(!h)return;const n=ascProg();
 h.insertAdjacentHTML('afterend',`<p class="cwarn" style="background:#3a2a08;border-color:#ffd23a">👊 <b>Ascended Fist</b>: ${n} / ${ASC_REQ.length} styles at mastery 50 · ${ASC_REQ.map(s=>`${(save.mast[s]||0)>=50?'✔':'✘'} ${ITEMS[s].name} ${Math.floor(save.mast[s]||0)}`).join(' · ')}</p>`)};showInv._asc=1}
/* moves */
const _runAct2_10=runAct2;runAct2=function(a,id,dmgBase,src,face,col){const dmg=(a.d||0)*dmgBase;switch(a.k){
 case'thousand':{for(let i=0;i<a.n;i++)after(i*.05,()=>{const b=P.face+R(-a.w,a.w)*.8,d=R(30,a.rg);arcHit(P.x,P.y,P.face,a.rg,a.w,dmg,40,null,src);addFx({k:'impact',x:P.x+Math.cos(b)*d,y:P.y-8+Math.sin(b)*d,s:R(18,30),col:i%2?'#ffd23a':'#ffffff',dur:.18});if(i%3===0)tone(300+i*40,.05,'square',.03)});
  push3({k:'afterimg',dur:.65,ang:face});setPose('lunge',.6);shake=Math.max(shake,6);return true}
 case'hsplit':{const cx=P.x+Math.cos(face)*a.dist,cy=P.y+Math.sin(face)*a.dist;setPose('cast',.35);for(const m of targets())if(D(cx,cy,m.x,m.y)<a.r+m.r){dealDmg(m,dmg,face,40,a.eff,src);if(!big(m))push3({k:'launch',m,dur:1.1})}push3({k:'gpillar',x:cx,y:cy,r:a.r,dur:1});flash=Math.max(flash,.25);shake=Math.max(shake,12);SND3.pillar();SND4.thunder();return true}
 case'gates':{const G=[['water','#4fc3f7',{push:1}],['iron','#9aa7b1',{stun:.5}],['fire','#ff7a2a',{burn:3}],['storm','#e6d2ff',{stun:.4}],['thorn','#7ac943',{root:1}],['magma','#ff3d1f',{burn:3}],['ice','#bfe9ff',{frz:1}],['gold','#ffd23a',{stun:1.2}]];
  G.forEach(([el,c,eff],i)=>after(i*.17,()=>{const f=P.face,cx=P.x+Math.cos(f)*(90+i*12),cy=P.y+Math.sin(f)*(90+i*12),fin=i===7,r=fin?170:105;for(const m of targets())if(D(cx,cy,m.x,m.y)<r+m.r)dealDmg(m,fin?a.fin*dmgBase:dmg,f,fin?700:200,eff.push?null:eff,src);
   if(el==='storm')bolts.push({pts:[[cx,cy-420],[cx,cy]],l:.3,col:c});if(el==='magma')zones.push({el:'magma',x:cx,y:cy,r:60,dur:2.5,t:0,tick:.4,tt:0,dmg:dmg*.2,eff:{burn:1},own:1,col:c,src});
   burstFx(el==='gold'?'quake':el,cx,cy,r,fin);addFx({k:'impact',x:cx,y:cy-10,s:fin?80:44,col:c,dur:.3});text(cx,cy-60,['WATER','IRON','FIRE','LIGHTNING','THORN','LAVA','ICE','GOLDEN FIST'][i],c,fin?22:14);setPose('lunge',.15);shake=Math.max(shake,fin?18:5);if(fin){flash=.4;hitStop=.12;SND3.boom()}else SND3.punch()}));return true}
 case'astrike':{const L=targets().filter(m=>D(P.x,P.y,m.x,m.y)<a.rg).sort((p,q)=>D(P.x,P.y,p.x,p.y)-D(P.x,P.y,q.x,q.y)).slice(0,a.n);cine={k:'ult',kind:'astrike',t:0,dur:2.4,id,L,dmg,src,sx:P.x,sy:P.y,path:[]};P.di=3;tone(1200,.4,'sine',.06,-900);return true}
 }return _runAct2_10(a,id,dmgBase,src,face,col)};
Object.assign(UP3,{afterimg:()=>{},gpillar:(e)=>{if(Math.random()<.9)part(e.x+R(-e.r,e.r)*.4,e.y,R(-20,20),-R(400,700),.5,pick(['#ffd23a','#fff3b0','#ffffff']),R(4,8))}});
Object.assign(DR3,{
 afterimg:(e)=>{const k=e.t/e.dur;for(let i=0;i<5;i++){const b=e.ang+(i-2)*.25,d=30+i%2*20;g.globalAlpha=(1-k)*.35;C(P.x+Math.cos(b)*d,P.y-12+Math.sin(b)*d*.6,10,'#ffd23a');C(P.x+Math.cos(b)*(d+14),P.y-6+Math.sin(b)*(d+14)*.6,6,'#fff3b0')}g.globalAlpha=1},
 gpillar:(e)=>{const k=e.t/e.dur,a=Math.min(1,(1-k)*3),h=420*Math.min(1,e.t*5),w=e.r*.6*(1-k*.4);g.globalAlpha=a;E(e.x,e.y,e.r,e.r*.5,'rgba(255,210,58,.4)');const gr=g.createLinearGradient(0,e.y-h,0,e.y);gr.addColorStop(0,'rgba(255,250,220,0)');gr.addColorStop(.4,'rgba(255,225,120,.85)');gr.addColorStop(1,'rgba(255,210,58,.95)');g.fillStyle=gr;g.fillRect(e.x-w,e.y-h,w*2,h);g.fillStyle='rgba(255,255,255,.8)';g.fillRect(e.x-w*.3,e.y-h,w*.6,h);g.globalAlpha=1}});
GROUND3.gpillar=0;GROUND3.afterimg=0;
/* cutscenes: unlock + Ascended Strike */
function upAscCine(dt){const c=cine,t=c.t;
 if(c.kind==='ascu'){P.z=Math.min(1,t/1.4)*50;shake=t<2.4?Math.min(10,t*5):0;for(let i=0;i<5;i++)part(P.x+R(-30,30),P.y-P.z+R(-10,30),R(-40,40),-R(200,400),.6,pick(['#ffd23a','#fff3b0','#ffffff']),R(3,7));if(at2(c,.5)||at2(c,1.5))SND3.punch();
  if(!c.go&&t>=2.2){c.go=1;flash=1;shake=24;SND4.roar();addFx({k:'shock',x:P.x,y:P.y,r:400,dur:.7});push3({k:'gpillar',x:P.x,y:P.y,r:120,dur:1.2})}
  if(t>=c.dur){cine=null;P.z=0;P.di=.6;save.eq.style='ascended';save.slot=0;open(`<h2>👊 Ascended Fist</h2><p>You mastered every style. Your fists now hold all of them at once.</p><p><b>Moves:</b> Golden Jab (M1), Thousand Strikes (Z), Heaven Splitter (X), Eight Gates (C), Ascended Strike (V, a cutscene ultimate).</p><p>It's equipped in slot 1 now.</p><div class="acts"><button class="btn" data-c="close">Let's go</button></div>`,'asc')}}
 else{const L=c.L.filter(m=>!m.dead),n=Math.max(1,L.length),seg=1.6/n,i=Math.min(n-1,Math.floor(t/seg));if(L[i]&&t<1.6){const m=L[i];if(c.last!==i){c.last=i;c.path.push([P.x,P.y]);const an=R(0,6.28);P.x=m.x+Math.cos(an)*36;P.y=m.y+Math.sin(an)*26;P.face=Math.atan2(m.y-P.y,m.x-P.x);addFx({k:'slash',x:m.x,y:m.y,a:R(0,6.28),r:60,w:1.2,el:'gold',dur:.3});tone(900+i*60,.06,'square',.04);c.path.push([P.x,P.y])}}
  if(!c.go&&t>=1.7){c.go=1;P.x=c.sx;P.y=c.sy;flash=1;shake=30;hitStop=.18;slowT=.6;for(const m of L){dealDmg(m,c.dmg,0,500,{stun:1.4},c.src);addFx({k:'shock',x:m.x,y:m.y,r:110,dur:.5});burstFx('quake',m.x,m.y,90,1);for(let k=0;k<10;k++)part(m.x,m.y,R(-260,260),R(-260,120),.5,pick(['#ffd23a','#ffffff']),R(3,7))}SND3.boom();SND4.thunder()}
  if(t>=c.dur){cine=null;P.di=.6}}}
function drawAscCine(){const c=cine,t=c.t,dur=c.dur,k=Math.min(1,t*3,(dur-t)*3),bh=H*.13*k;
 if(c.kind==='astrike'){g.fillStyle=`rgba(20,16,8,${.45*k})`;g.fillRect(0,0,W,H);const zz=Z*cam.z;g.strokeStyle='#ffd23a';g.lineWidth=4;g.globalAlpha=.85;g.beginPath();c.path.forEach(([x,y],i)=>{const sx=W/2+(x-cam.x)*zz,sy=H/2+(y-cam.y)*zz;i?g.lineTo(sx,sy):g.moveTo(sx,sy)});g.stroke();g.strokeStyle='#ffffff';g.lineWidth=1.5;g.stroke();g.globalAlpha=1;
  for(let i=0;i<14;i++){g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=1;const y=(i*53+T*900)%H;g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}}
 else{const gr=g.createRadialGradient(W/2,H/2,H*.1,W/2,H/2,H*.9);gr.addColorStop(0,'rgba(255,230,140,0)');gr.addColorStop(1,`rgba(80,60,10,${.6*k})`);g.fillStyle=gr;g.fillRect(0,0,W,H)}
 g.fillStyle='#000';g.fillRect(0,0,W,bh);g.fillRect(0,H-bh,W,bh);
 const tt=c.kind==='astrike'?(t>1.6?'ASCENDED STRIKE':''):(t>2.2?'ASCENDED FIST':''),sub=c.kind==='astrike'?'Ascended Fist · Ultimate':'New fighting style unlocked';if(tt){const a=Math.min(1,(t-(c.kind==='astrike'?1.6:2.2))*4,(dur-t)*5),y=H-bh-40;g.globalAlpha=a;g.fillStyle='rgba(50,40,5,.85)';g.fillRect(0,y-50,W,74);label(W/2,y,tt,'#ffd23a',W<600?32:56,"'Pirata One',serif",400);label(W/2,y+20,sub,'#f6ead0',14);g.globalAlpha=1}}
const _upUlt10=upUlt;upUlt=function(dt){if(cine&&(cine.kind==='ascu'||cine.kind==='astrike')){upAscCine(dt);return}_upUlt10(dt)};
const _drawUlt10=drawUltCine;drawUltCine=function(){if(cine&&(cine.kind==='ascu'||cine.kind==='astrike')){drawAscCine();return}_drawUlt10()};
/* golden aura while Ascended Fist is in hand */
const _drawP10=drawP;drawP=function(){if(!P.dead&&!P.sail&&curItem()==='ascended'&&!(P.form&&P.form.id==='dragon')){const gr=g.createRadialGradient(P.x,P.y-10,4,P.x,P.y-10,46);gr.addColorStop(0,'rgba(255,225,120,.45)');gr.addColorStop(1,'rgba(255,210,58,0)');g.fillStyle=gr;g.beginPath();g.ellipse(P.x,P.y-10,40,50,0,0,6.28);g.fill();if(Math.random()<.5)part(P.x+R(-16,16),P.y+R(-10,14),R(-10,10),-R(40,90),.6,pick(['#ffd23a','#fff3b0']),R(2,4))}
 _drawP10();if(!P.dead&&!P.sail&&curItem()==='ascended'&&!(P.form&&P.form.id==='dragon')){const o=poseOff(),x=P.x+o[0],y=P.y+o[1]-(P.z||0);for(const s of[-1,1]){C(x+s*14,y-2,6,'#ffd23a');C(x+s*14,y-2,3,'#fffbe0')}}};

/* ---------- special dashes while transformed ---------- */
const _dashP10=dashP;dashP=function(){const before=P.dash;_dashP10();if(!P.dash||P.dash===before||!P.form)return;const d=P.dash,id=P.form.id,db=ITEMS[id].b*dmgMul(id);
 if(id==='wolf'){Object.assign(d,{spd:1000,t:.2,dmg:db*1.2,w:40,eff:{slow:1},col:'#efe4cc',src:{id,sk:1},el:'wild',hit:new Set()});push3({k:'flunge',dur:.45,ang:d.a,trail:[]});SFX2.wild(1.3)}
 else if(id==='dragon'&&P.form.awk){Object.assign(d,{spd:1700,t:.15,dmg:db*1.6,w:60,eff:{stun:.4},col:'#e6d2ff',src:{id,sk:1},el:'storm',hit:new Set()});const sx=P.x,sy=P.y;after(.15,()=>{bolts.push({pts:[[sx,sy-30],[(sx+P.x)/2+R(-30,30),(sy+P.y)/2-50],[P.x,P.y-30]],l:.35,col:'#ffe9a8'});bolts.push({pts:[[sx,sy-10],[P.x,P.y-10]],l:.3,col:'#e6d2ff'});SND4.thunder()});push3({k:'lcoil',dur:.4,sx,sy})}
 else if(id==='dragon'){Object.assign(d,{spd:1200,t:.2,dmg:db*1.3,w:62,kb:500,eff:{burn:2},col:'#ff7a2a',src:{id,sk:1},el:'fire',trail:1,hit:new Set()});push3({k:'wburst',dur:.45,ang:d.a});SND4.gust();shake=Math.max(shake,5)}};
Object.assign(UP3,{flunge:(e)=>{e.trail.push([P.x,P.y]);if(e.trail.length>8)e.trail.shift();if(Math.random()<.7)decal({k:'scorch',x:P.x+R(-10,10),y:P.y+R(-6,6),r:8,dur:3})},wburst:()=>{for(let i=0;i<5;i++)part(P.x+R(-30,30),P.y-(P.z||0)+R(-20,20),R(-80,80),R(-40,80),.45,pick(SKYC),R(5,10))},lcoil:()=>{if(Math.random()<.8)addFx({k:'spark',x:P.x+R(-20,20),y:P.y-30+R(-20,20),dur:.2})}});
Object.assign(DR3,{
 flunge:(e)=>{const k=e.t/e.dur;e.trail.forEach(([x,y],i)=>{g.globalAlpha=(1-k)*(i/e.trail.length)*.5;E(x,y-8,16,10,'#8a7a62');C(x+Math.cos(e.ang)*10,y-14,7,'#a89878')});g.globalAlpha=1-k;g.strokeStyle='#efe4cc';g.lineWidth=3;for(let i=-1;i<=1;i++){const nx=-Math.sin(e.ang)*i*9,ny=Math.cos(e.ang)*i*9;g.beginPath();g.moveTo(P.x+nx-Math.cos(e.ang)*70,P.y+ny-Math.sin(e.ang)*70);g.lineTo(P.x+nx,P.y+ny);g.stroke()}g.globalAlpha=1},
 wburst:(e)=>{const k=e.t/e.dur;g.globalAlpha=1-k;for(const s of[-1,1])flameWing(P.x-Math.cos(e.ang)*30,P.y-(P.z||0)-20,1.4*s,-1+k*2);g.globalAlpha=1},
 lcoil:(e)=>{const k=e.t/e.dur;g.globalAlpha=(1-k)*.7;g.strokeStyle='#ffe9a8';g.lineWidth=10*(1-k);g.lineCap='round';g.beginPath();for(let i=0;i<=12;i++){const t=i/12,x=e.sx+(P.x-e.sx)*t,y=e.sy+(P.y-e.sy)*t-30+Math.sin(t*12)*14;i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();g.lineCap='butt';g.globalAlpha=1}});
GROUND3.flunge=1;GROUND3.lcoil=0;GROUND3.wburst=0;
const _upNew10=upNew;upNew=function(dt){_upNew10(dt);patchInv10();upAscend(dt)};
