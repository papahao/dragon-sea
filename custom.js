/* Dragon Sea — v106: character customization, chest opening animation, smooth weather and day/night, small fixes */
/* ---------- fixes ---------- */
{const _ts=CMD.admTs;if(_ts)CMD.admTs=function(v){if(!isFinite(+v)||+v<=0)return;return _ts.apply(this,arguments)}}
{const _st=CMD.admSecTp;if(_st)CMD.admSecTp=function(v){if(v===undefined||v===null||v==='')return;try{return _st.apply(this,arguments)}catch(e){console.warn(e)}}}
setInterval(()=>{try{const hb=document.getElementById('helpB');if(!hb||typeof gameOn==='undefined'||!save)return;const pa=typeof perkAvail==='function'?perkAvail():0,badge=gameOn&&(save.pts>0||pa>0),k=typeof HUS!=='undefined'&&HUS||1,base=touch?92:146,top=base+(badge?Math.round(30*k):0);
 hb.style.top=top+'px';const tb2=document.getElementById('tstB');if(tb2)tb2.style.setProperty('top',(top+36)+'px','important');const eb=document.getElementById('emoB');if(eb)eb.style.top=top+'px'}catch(e){}},300);
/* ---------- character customization ---------- */
const CU={skin:['#f2c79a','#e8b48a','#d39a6a','#b07a4e','#8a5a38','#5e3c24'],hairS:['Short','Spiky','Long','Ponytail','Bun','Bald'],hairSZ:['短髮','刺蝟頭','長髮','馬尾','包頭','光頭'],
 hairC:['#e0413a','#3a2416','#1a1a1a','#8a5a2a','#e0b04a','#f4f4f4','#5a7aff','#ff6ab0'],hat:['None','Bandana','Pirate hat','Cap','Crown'],hatZ:['無','頭巾','海盜帽','棒球帽','皇冠'],
 out:['#2f6fd1','#a3202a','#2e8a4a','#6a3a9a','#2a2f3a','#e0a020','#eef2f6','#2aa8b8'],eye:['#222222','#2a6ad8','#2a9a4a','#8a5a2a','#9a3ad8','#d83a3a']};
const CU_DEF=[0,0,0,0,0,0,1];
function cuLook(src){const l=Array.isArray(src)?src:null,d=CU_DEF,lim=[CU.skin.length,CU.hairS.length,CU.hairC.length,CU.hat.length,CU.out.length,CU.eye.length,2];return d.map((v,i)=>{const n=l?l[i]|0:v;return n>=0&&n<lim[i]?n:v})}
let LKO=null;
function cuDark(h,f){const n=parseInt(h.slice(1),16);return'#'+[n>>16&255,n>>8&255,n&255].map(v=>Math.max(0,Math.min(255,Math.round(v*f))).toString(16).padStart(2,'0')).join('')}
function drawAvatar(c,x,y,z,lk,o){o=o||{};const fx=Math.cos(o.face),fy=Math.sin(o.face),b=o.moving?Math.sin(T*14)*1.6:0;y-=z||0;
 const skin=CU.skin[lk[0]],hs=lk[1],hc=CU.hairC[lk[2]],hat=lk[3],out=CU.out[lk[4]],eye=CU.eye[lk[5]],cape=lk[6];
 const cir=(X,Y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(X,Y,Math.max(.1,r),0,6.283);c.fill()},ell=(X,Y,rx,ry,col)=>{c.fillStyle=col;c.beginPath();c.ellipse(X,Y,rx,ry,0,0,6.283);c.fill()};
 if(cape&&o.cape&&!o.sail){const sw=Math.sin(T*6)*3,ma=o.moving?o.mvA:o.face,bx=-Math.cos(ma)*5,by=-Math.sin(ma)*3;c.fillStyle='#a3202a';c.beginPath();c.moveTo(x-10,y-6);c.lineTo(x+10,y-6);c.lineTo(x+13+bx+sw,y+18+by);c.lineTo(x-13+bx+sw,y+18+by);c.closePath();c.fill();c.fillStyle='#f2c14e';c.fillRect(x-10,y-7,20,3)}
 if(!o.sail){const st=o.moving?Math.sin(T*14)*4:0;ell(x-5,y+12+st*.5,4,3,'#3a2a1a');ell(x+5,y+12-st*.5,4,3,'#3a2a1a')}
 if(o.fruitCol){for(let i=0;i<3;i++){const a=T*3+i*2.09;cir(x+Math.cos(a)*20,y-4+Math.sin(a)*10,2.6,o.fruitCol)}}
 if(fy<0&&o.weapon)o.weapon();
 // ponytail / long hair behind the body
 if(hs===3){c.fillStyle=hc;c.beginPath();c.ellipse(x-fx*11,y-8+b,4,9,fx*.4,0,6.283);c.fill()}
 if(hs===2){c.fillStyle=hc;c.fillRect(x-11,y-16+b,22,14)}
 cir(x,y+2+b*.4,12,out);c.fillStyle=cuDark(out,.62);c.fillRect(x-12,y+3+b*.4,24,4);c.fillStyle='#f2c14e';c.fillRect(x-3,y+3+b*.4,6,4);
 cir(x,y-13+b,10,skin);
 if(hs!==5){c.fillStyle=hc;c.beginPath();c.arc(x,y-14+b,10.5,Math.PI*1.05,Math.PI*1.95);c.fill();if(hs!==1)c.fillRect(x-fx*9-2,y-18+b,5,9)}
 if(hs===1){c.fillStyle=hc;for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(x+i*4-3,y-20+b);c.lineTo(x+i*4.4,y-30+b+Math.abs(i)*2);c.lineTo(x+i*4+3,y-20+b);c.fill()}}
 if(hs===4)cir(x,y-25+b,5,hc);
 if(hs===5){c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.ellipse(x-3,y-19+b,3,1.6,-.4,0,6.283);c.fill()}
 if(hat===1){c.fillStyle='#d23a3a';c.beginPath();c.arc(x,y-15+b,10.8,Math.PI*1.08,Math.PI*1.92);c.lineTo(x+10,y-15+b);c.lineTo(x-10,y-15+b);c.fill();c.fillRect(x-10.5,y-17+b,21,3.5);c.beginPath();c.moveTo(x-fx*10,y-16+b);c.lineTo(x-fx*17,y-12+b);c.lineTo(x-fx*15,y-19+b);c.fill();cir(x+3,y-20+b,1.2,'#fff');cir(x-4,y-21+b,1,'#fff')}
 if(hat===2){c.fillStyle='#1c1c24';c.beginPath();c.ellipse(x,y-20+b,16,5,0,0,6.283);c.fill();c.beginPath();c.moveTo(x-11,y-21+b);c.quadraticCurveTo(x,y-38+b,x+11,y-21+b);c.fill();c.fillStyle='#f2c14e';c.fillRect(x-11,y-23+b,22,2);cir(x,y-28+b,2.6,'#f4f4f4');c.fillStyle='#1c1c24';c.fillRect(x-1.3,y-28+b,1,1);c.fillRect(x+.6,y-28+b,1,1)}
 if(hat===3){c.fillStyle=out;c.beginPath();c.arc(x,y-16+b,10.6,Math.PI,Math.PI*2);c.fill();c.fillStyle=cuDark(out,.7);c.beginPath();c.ellipse(x+fx*9,y-16+b+fy*2,8,3,o.face,0,6.283);c.fill();cir(x,y-26+b,1.6,cuDark(out,.7))}
 if(hat===4){c.fillStyle='#f2c14e';c.beginPath();c.moveTo(x-9,y-20+b);c.lineTo(x-9,y-29+b);c.lineTo(x-4.5,y-24+b);c.lineTo(x,y-31+b);c.lineTo(x+4.5,y-24+b);c.lineTo(x+9,y-29+b);c.lineTo(x+9,y-20+b);c.closePath();c.fill();cir(x,y-24+b,1.7,'#e0413a');cir(x-6,y-23+b,1.2,'#3a8ad8');cir(x+6,y-23+b,1.2,'#3ad88a')}
 if(fy>-.6){cir(x+fx*4-3,y-12+b+fy*2,2,eye);cir(x+fx*4+3,y-12+b+fy*2,2,eye);cir(x+fx*4-3.6,y-12.6+b+fy*2,.7,'#fff');cir(x+fx*4+2.4,y-12.6+b+fy*2,.7,'#fff')}
 if(fy>=0&&o.weapon)o.weapon();
 if(o.armor){c.strokeStyle='rgba(207,214,220,.8)';c.lineWidth=3;c.beginPath();c.arc(x,y-4,22,0,6.28);c.stroke()}}
/* your look stays the same whatever fighting style you use */
drawPBody=function(x,y,z){const it=curItem(),ty=SLOTS[save.slot],lk=cuLook(LKO||save.look);
 drawAvatar(g,x,y,z,lk,{face:P.face,mvA:P.moving?P.mvA:P.face,moving:P.moving,sail:P.sail,cape:save.lv>=20,fruitCol:save.eq.fruit&&ITEMS[save.eq.fruit]?ITEMS[save.eq.fruit].col:null,armor:P.armor>0,weapon:()=>drawWeapon(x,y-(z||0),it,ty)});
 if(save.eq.style==='thunder'&&Math.random()<.08)addFx({k:'spark',x:x+R(-12,12),y:y+R(-16,6),dur:.15})};
/* multiplayer: send and show everyone's look */
{const _mm=mpMine;mpMine=function(){const s=_mm.apply(this,arguments);s.lk=cuLook(save.look);return s}}
{const _ms=mpState;mpState=function(s,code){const r=_ms.apply(this,arguments);if(r)r.lk=cuLook(s&&s.lk);return r}}
{const _md=mpDrawOne;mpDrawOne=function(r){LKO=r&&r.lk||null;try{return _md.apply(this,arguments)}finally{LKO=null}}}
/* the creator screen */
let CUW=null,CUF=0;
function cuSw(key,i,sel,col,lab){return`<button class="cusw${sel?' on':''}" data-c="cuSet" data-v="${key}:${i}" style="${col?`background:${col}`:''}">${lab||''}</button>`}
function showCustom(first){CUF=first?1:0;if(!CUW)CUW=cuLook(save.look);const w=CUW,ZZ=typeof ZH==='function'&&ZH();
 const row=(t,h)=>`<div class="curow"><b>${t}</b><div class="cubs">${h}</div></div>`;
 open(`<style>.cuwrap{display:flex;gap:14px;flex-wrap:wrap;align-items:flex-start}.cuprev{flex:0 0 170px;text-align:center}#cuCv{width:170px;height:190px;border-radius:14px;background:radial-gradient(#3b6f8a,#1a3a52);border:2px solid rgba(255,210,58,.5)}.curows{flex:1 1 260px}.curow{margin:0 0 8px}.curow b{display:block;font-size:13px;margin-bottom:4px}.cubs{display:flex;flex-wrap:wrap;gap:6px}.cusw{min-width:30px;height:30px;border-radius:10px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#f6ead0;font:700 12px system-ui;padding:0 8px;cursor:pointer}.cusw.on{border-color:#ffd23a;box-shadow:0 0 0 2px rgba(255,210,58,.45)}</style>
 <h2>🏴‍☠️ ${L('Create your pirate','打造你的海盜')}</h2><p>${L('Pick how your character looks. You can change it any time in Settings.','選擇你角色的樣子。之後可以隨時在設定裡更改。')}</p>
 <div class="cuwrap"><div class="cuprev"><canvas id="cuCv" width="340" height="380"></canvas><div class="acts" style="justify-content:center"><button class="btn alt" data-c="cuRand">🎲 ${L('Random','隨機')}</button></div></div>
 <div class="curows">${row(L('Skin','膚色'),CU.skin.map((c,i)=>cuSw('0',i,w[0]===i,c)).join(''))}
 ${row(L('Hair style','髮型'),CU.hairS.map((n,i)=>cuSw('1',i,w[1]===i,null,ZZ?CU.hairSZ[i]:n)).join(''))}
 ${row(L('Hair color','髮色'),CU.hairC.map((c,i)=>cuSw('2',i,w[2]===i,c)).join(''))}
 ${row(L('Hat','帽子'),CU.hat.map((n,i)=>cuSw('3',i,w[3]===i,null,ZZ?CU.hatZ[i]:n)).join(''))}
 ${row(L('Outfit','衣服'),CU.out.map((c,i)=>cuSw('4',i,w[4]===i,c)).join(''))}
 ${row(L('Eyes','眼睛'),CU.eye.map((c,i)=>cuSw('5',i,w[5]===i,c)).join(''))}
 ${row(L('Cape (from level 20)','披風（等級 20 開始）'),cuSw('6',1,w[6]===1,null,L('On','開'))+cuSw('6',0,w[6]===0,null,L('Off','關')))}</div></div>
 <div class="acts"><button class="btn" data-c="cuSave">${first?L('Set sail ▶','出航 ▶'):L('Save','儲存')}</button>${first?'':`<button class="btn alt" data-c="close">${L('Cancel','取消')}</button>`}</div>`,'cust');cuPrev()}
function cuPrev(){const cv=document.getElementById('cuCv');if(!cv||menu!=='cust')return;const c=cv.getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,cv.width,cv.height);c.setTransform(4.2,0,0,4.2,170,215);
 c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(0,14,16,5,0,0,6.283);c.fill();drawAvatar(c,0,0,0,CUW,{face:Math.PI/2+Math.sin(T*.8)*.5,moving:false,cape:true});requestAnimationFrame(cuPrev)}
Object.assign(CMD,{cuSet:(v,el)=>{const b=el||document.activeElement;let s=v;if(!s&&b&&b.dataset)s=b.dataset.v;if(!s)return;const[k,i]=String(s).split(':').map(Number);CUW[k]=i;const keep=pn.scrollTop;showCustom(CUF);pn.scrollTop=keep},
 cuRand:()=>{CUW=[0,1,2,3,4,5].map(i=>Math.floor(Math.random()*[CU.skin,CU.hairS,CU.hairC,CU.hat,CU.out,CU.eye][i].length)).concat([Math.random()<.7?1:0]);const keep=pn.scrollTop;showCustom(CUF);pn.scrollTop=keep},
 cuSave:()=>{save.look=cuLook(CUW);CUW=null;store();CMD.close();burst(P.x,P.y-10,'#ffd23a',24,1.2);ring(P.x,P.y,90,'#ffffff',.4);try{SFX.quest()}catch(e){}},
 custOpen:()=>{CUW=cuLook(save.look);showCustom(0)}});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-c="cuSet"]');if(b){e.stopPropagation();e.preventDefault();CMD.cuSet(b.dataset.v,b)}},true);
/* first time: right after the nickname (and the opening) */
setInterval(()=>{try{if(typeof gameOn!=='undefined'&&gameOn&&save&&!save.look&&!cine&&!isOpen()&&!nickNeeded()&&!P.dead)showCustom(1)}catch(e){}},500);
{const _sl=showLogin;showLogin=function(){if(menu==='cust'||(save&&!save.look&&gameOn)){setTimeout(showLogin,1500);return}return _sl.apply(this,arguments)}}
{const _ss=showSettings;showSettings=function(){_ss.apply(this,arguments);try{const a=pn.querySelector('.acts');const h=`<div class="row"><div><b>${L('Character','角色')}</b><small>${L('Change how your pirate looks','更改你海盜的樣子')}</small></div><button class="btn" data-c="custOpen">🎨 ${L('Customize','自訂角色')}</button></div>`;if(a)a.insertAdjacentHTML('beforebegin',h);else pn.insertAdjacentHTML('beforeend',h)}catch(e){}}}
/* ---------- chest opening animation ---------- */
const CHA=[];
{const _oc=openChest;openChest=function(ch){if(ch.anim)return;ch.anim=1;const i=ch.I.id,col=i<5?'#ffd23a':i<7?'#c56bff':'#ff5a5a',myth=i>=7;CHA.push({ch,t:0,col,myth,done:0});try{(SFX.chest||SFX.dash)()}catch(e){}
  after(1.05,()=>{_oc.call(this,ch);ch.anim=0;const n=i<5?14:20;for(let k=0;k<n;k++){const a=-Math.PI/2+R(-1.1,1.1),s=R(200,380);part(ch.x,ch.y-14,Math.cos(a)*s,Math.sin(a)*s,1,k%3?'#ffd23a':col,R(4,7))}ring(ch.x,ch.y,110,col,.5);ring(ch.x,ch.y,60,'#ffffff',.35);shake=Math.max(shake,6);flash=Math.max(flash,.15)})}}
{const _up=upFx;upFx=function(dt){_up.apply(this,arguments);for(const a of CHA)a.t+=dt;for(let k=CHA.length-1;k>=0;k--)if(CHA[k].t>2.4)CHA.splice(k,1)}}
function drawChestAnim(a){const ch=a.ch,t=a.t,x=ch.x+(t<.9?Math.sin(t*60)*Math.min(3,t*6):0),y=ch.y,open=Math.max(0,Math.min(1,(t-.9)/.25)),lid=open*1.9;
 if(t>.85){const k=Math.min(1,(t-.85)/.2)*Math.max(0,1-(t-1.2)/1.2),rot=T*.8;g.save();g.globalCompositeOperation='lighter';for(let i=0;i<10;i++){const aa=-Math.PI/2+(i-4.5)*.22+Math.sin(rot+i)*.05,L2=150+40*Math.sin(T*3+i),c=a.myth?['#ff5a5a','#ffd23a','#5aff9a','#5ab8ff','#c56bff'][i%5]:a.col;const gr=g.createLinearGradient(x,y-10,x+Math.cos(aa)*L2,y-10+Math.sin(aa)*L2);gr.addColorStop(0,p2a(c,.55*k));gr.addColorStop(1,p2a(c,0));g.fillStyle=gr;g.beginPath();g.moveTo(x,y-10);g.lineTo(x+Math.cos(aa-.05)*L2,y-10+Math.sin(aa-.05)*L2);g.lineTo(x+Math.cos(aa+.05)*L2,y-10+Math.sin(aa+.05)*L2);g.closePath();g.fill()}
  const gl=g.createRadialGradient(x,y-12,2,x,y-12,60);gl.addColorStop(0,p2a('#ffffff',.8*k));gl.addColorStop(1,p2a(a.col,0));g.fillStyle=gl;g.beginPath();g.arc(x,y-12,60,0,6.283);g.fill();g.restore()}
 shd(x,y+14,24,7);g.fillStyle='#7a4a1e';g.fillRect(x-20,y-8,40,22);g.fillStyle='#f2c14e';g.fillRect(x-20,y-2,40,4);
 g.save();g.translate(x-20,y-8);g.rotate(-lid*.62);g.fillStyle='#8a5428';g.fillRect(0,-12,40,12);g.fillStyle='#f2c14e';g.fillRect(0,-3,40,3);g.fillRect(17,-6,6,6);g.restore();
 if(open>0){g.fillStyle='#2a1608';g.fillRect(x-18,y-8,36,5)}}
{const _dp=drawProps;drawProps=function(){const moved=[];for(const a of CHA){if(a.t<2.4&&!a.done){moved.push([a.ch,a.ch.x]);a.ch.x=-1e7}}try{_dp.apply(this,arguments)}finally{for(const[ch,x]of moved)ch.x=x}for(const a of CHA)if(vis(a.ch.x,a.ch.y,200))drawChestAnim(a)}}
/* ---------- smooth day/night and weather ---------- */
let NSM=null;
{const _na=nightAmt;nightAmt=function(){return NSM===null?_na():NSM}
 const raw=_na;let wW={clear:1,rain:0,fog:0,storm:0};
 const _u=update;update=function(dt){_u.apply(this,arguments);const tgt=raw();if(NSM===null)NSM=tgt;else{const d=tgt-NSM,st=dt/25;NSM+=Math.abs(d)<st?d:Math.sign(d)*st}
  for(const k in wW){const tg=(typeof WXC!=='undefined'&&WXC===k)?1:0,d=tg-wW[k],st=dt/10;wW[k]+=Math.abs(d)<st?d:Math.sign(d)*st}};
 drawWx=function(dt){if(!fxOn())return;const r=region();const off=(r==='snow'||r==='desert'||r==='lava'||r==='storm'||r==='skull');const ww=off?{clear:1,rain:0,fog:0,storm:0}:wW;
  const want=Math.round(110*ww.rain+170*ww.storm);while(WP.length<want)WP.push({x:R(0,W+120),y:R(-H,-10),vy:R(650,850)});if(WP.length>want)WP.length=want;
  if(want){g.strokeStyle='#e4f0fa';g.globalAlpha=.7*Math.min(1,ww.rain+ww.storm);g.lineWidth=1.8;g.beginPath();for(const p of WP){p.x-=140*dt;p.y+=p.vy*dt;if(p.y>H+20||p.x<-30){p.x=R(0,W+120);p.y=R(-60,-10)}g.moveTo(p.x,p.y);g.lineTo(p.x-5,p.y+22)}g.stroke();g.globalAlpha=1}
  if(ww.storm>.01){g.fillStyle=`rgba(20,30,50,${.2*ww.storm})`;g.fillRect(0,0,W,H);if(WXC==='storm'&&ww.storm>.6){wlT-=dt;if(wlT<=0){wlT=R(5,11);wlF=1;tone(60,1.2,'sawtooth',.05,-20,.25)}}}
  if(ww.rain>.01){g.fillStyle=`rgba(30,50,70,${.13*ww.rain})`;g.fillRect(0,0,W,H)}
  if(ww.fog>.01){const gr=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.18,W/2,H/2,Math.max(W,H)*.62);gr.addColorStop(0,'rgba(225,235,240,0)');gr.addColorStop(1,`rgba(225,235,240,${.75*ww.fog})`);g.fillStyle=gr;g.fillRect(0,0,W,H)}
  if(wlF>0){g.fillStyle=`rgba(255,255,255,${wlF*.45})`;g.fillRect(0,0,W,H);wlF-=dt*2.5}}}
