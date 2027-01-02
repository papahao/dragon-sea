/* Dragon Sea — v148: menus in combat, phone button grid, held-fruit slot, PvP, unique NPC looks */
/* ---------- Stats, Perks and Items open during fights ---------- */
for(const nm of['showInv','showStats','showPerks']){const f=window[nm]||(typeof eval(nm)==='function'?eval(nm):null);if(!f)continue;
 const w=function(){const c=P.combatT;P.combatT=0;try{return f.apply(this,arguments)}finally{P.combatT=Math.max(P.combatT,c)}};
 if(nm==='showInv')showInv=w;else if(nm==='showStats')showStats=w;else showPerks=w}
CMD.inv=function(){return showInv.apply(this,arguments)};CMD.stats=function(){return showStats.apply(this,arguments)};CMD.perks=function(){return showPerks.apply(this,arguments)};
/* the Shop button opens the fruit stall */
CMD.shopOpen=()=>{const c=P.combatT;P.combatT=0;try{showStall()}finally{P.combatT=Math.max(P.combatT,c)}};
setTimeout(()=>{try{const m=document.getElementById('menu'),b=m&&m.querySelector('[data-c="fStore"]');if(b)b.dataset.c='shopOpen'}catch(e){}},900);
/* ---------- phones: buttons in a 2-column grid right under the player panel ---------- */
{const st=document.createElement('style');st.textContent=`
html body.touch #menu{display:grid!important;grid-template-columns:repeat(2,auto);flex-direction:unset!important;top:var(--bfmt,120px)!important;left:8px!important;bottom:auto!important;right:auto!important;max-width:none!important;gap:4px!important;z-index:5!important}
html body.touch #menu > button{width:86px!important;height:26px!important;min-height:0!important;font-size:11px!important;padding:0 6px!important;justify-content:flex-start!important;opacity:1!important;filter:none!important;line-height:1!important}
html body #menu > button{opacity:1!important;filter:none!important;text-decoration:none!important}html body #menu > button *{text-decoration:none!important}
html body.touch #emoB{left:auto!important;right:12px!important;top:166px!important;bottom:auto!important}
#pvpB{position:absolute;z-index:5;left:12px;bottom:128px;height:26px;padding:0 10px;border-radius:6px;border:1.5px solid #9a8aa8;background:#061a29e6;color:#cfd6dc;font:800 12px Nunito,sans-serif;cursor:pointer;display:none}
#pvpB.on{border-color:#ff5a4a;background:#5a1010e6;color:#fff;box-shadow:0 0 10px #ff5a4a88}
body.mp #pvpB{display:block}body.cin #pvpB{display:none!important}
html body.touch #pvpB{bottom:auto;top:8px;left:auto;right:168px}
`;document.head.appendChild(st)}
setInterval(()=>{try{if(!touch)return;const m=document.getElementById('menu'),cvr=document.getElementById('cv').getBoundingClientRect(),k=typeof HUS==='number'&&HUS>0?HUS:1,wr=document.getElementById('wrap').getBoundingClientRect();m.style.setProperty('--bfmt',Math.round(cvr.top-wr.top+HUDQY*k+6)+'px')}catch(e){}},300);
/* ---------- bigger mastery bar ---------- */
drawMastBar=function(cx,y,id,w){const it=ITEMS[id];if(!it)return;const ms=Math.min(100,save.mast[id]||0),c=(RAR[it.rar]||{}).c||'#f2c14e',Lx=typeof L==='function'?L:a=>a;
 g.fillStyle='rgba(6,26,41,.88)';rr(cx-w/2,y-4,w,34,8);g.fill();g.strokeStyle='rgba(242,193,78,.3)';g.lineWidth=1;g.stroke();g.fillStyle='#0008';rr(cx-w/2+8,y+18,w-16,8,4);g.fill();g.fillStyle=c;rr(cx-w/2+8,y+18,(w-16)*ms/100,8,4);g.fill();
 g.font='800 13px Nunito,sans-serif';g.textAlign='center';g.fillStyle='#f6ead0';let t=`${it.name} · ${Lx('Mastery','熟練度')} ${Math.floor(ms)}/100${ms>=100?' · MAX':''}`;while(t.length>6&&g.measureText(t).width>w-16)t=t.slice(0,-2);g.fillText(t,cx,y+12);g.textAlign='left'};
/* ---------- picked-up fruits go into a 5th slot next to the hotbar ---------- */
/* ---------- fruits in hand: up to 3 picked-up fruits, slots 5 6 7 ---------- */
const HCAP=3;
function hands(){if(!Array.isArray(save.hands))save.hands=[];if(save.hand){if(ITEMS[save.hand]&&save.hands.length<HCAP)save.hands.push(save.hand);save.hand=null}
 save.hands=save.hands.filter(id=>ITEMS[id]).slice(0,HCAP);return save.hands}
function heldObj(i){const h=hands();if(!h[i])return null;return{k:'fruit',id:h[i],x:P.x,y:P.y,cool:9e9,held:1,hi:i}}
let HFULLT=0;
{const _ff=foundFruit;foundFruit=function(p){if(!p||!ITEMS[p.id]||p.held||FH_OPEN)return _ff.apply(this,arguments);
 const h=hands();
 /* hands full: leave it on the ground */
 if(h.length>=HCAP){p.cool=3;if(T-HFULLT>2.5){HFULLT=T;notify('✋',L('Your hands are full — eat, store or drop a fruit first','手上已滿——先吃掉、收藏或丟掉一顆果實'),'#ff8a7a');try{SFX.click()}catch(e){}}return}
 /* put it in your hand: removes it from the ground the normal way */
 curFruit=p;const i=pickups.indexOf(p);if(i>=0)pickups.splice(i,1);try{fruitDone(0)}catch(e){}curFruit=null;
 h.push(p.id);store();const it=ITEMS[p.id],key=String(4+h.length);
 notify('🍎',(touch?L(`Picked up ${it.name} — tap its slot`,`撿到 ${it.name}——點它的格子`):L(`Picked up ${it.name} — press ${key} to eat or store it`,`撿到 ${it.name}——按 ${key} 吃掉或收藏`))+` (${h.length}/${HCAP})`,(RAR[it.rar]||{}).c);
 banner('🍎 '+it.name,(touch?L('Tap the glowing slot next to your hotbar','點快捷列旁邊發光的格子'):L(`Press ${key} (or click the glowing slot) to eat or store it`,`按 ${key}（或點發光的格子）來吃掉或收藏`))+` · ${L('Hands','手上')} ${h.length}/${HCAP}`);try{SFX.pickup()}catch(e){}}}
let FH_OPEN=0;
function heldOpen(i){i=i||0;const p=heldObj(i);if(!p)return;if(isOpen()&&menu==='fruit'){CMD.close();return}FH_OPEN=1;const c=P.combatT;P.combatT=0;try{foundFruit(p)}finally{FH_OPEN=0;P.combatT=Math.max(P.combatT,c)}}
CMD.heldOpen=heldOpen;
function handTake(p){const h=hands();let i=p.hi;if(h[i]!==p.id)i=h.indexOf(p.id);if(i>=0)h.splice(i,1);store()}
/* when a held fruit is eaten, stored or dropped, its slot empties; closing the card keeps it in your hand */
{const _fd=fruitDone;fruitDone=function(keep){const p=curFruit;if(p&&p.held){if(keep&&!HELD_DROP){curFruit=null;ov.classList.remove('on');menu=null;return}handTake(p);if(keep){curFruit=null;ov.classList.remove('on');menu=null;pickups.push({k:'fruit',id:p.id,x:P.x+24,y:P.y+20,cool:3});return}return _fd.call(this,0)}return _fd.apply(this,arguments)}}
let HELD_DROP=0;{const _d=CMD.fDrop;CMD.fDrop=function(){HELD_DROP=1;try{return _d.apply(this,arguments)}finally{HELD_DROP=0}}}
/* draw the hand slots after the 4 hotbar squares */
{const _h=hud;hud=function(){_h.apply(this,arguments);try{if(cine||!HBR||!hands().length)return;const kk=HBR.k||1;g.save();g.setTransform(DPR*kk,0,0,DPR*kk,0,0);try{hudHeld()}finally{g.restore()}}catch(e){}}}
let HELDR=[];
function hudHeld(){const h=hands(),sz=HBR.sz;HELDR=[];
 for(let i=0;i<h.length;i++){const x=HBR.hx+(4+i)*(sz+HBR.gap)+6,y=HBR.hy,id=h[i],it=ITEMS[id],rc=(RAR[it.rar]||{}).c||'#f2c14e',pu=.5+.5*Math.sin(T*5+i);
  g.save();g.shadowColor=rc;g.shadowBlur=8+7*pu;g.fillStyle='rgba(6,26,41,.9)';rr(x,y,sz,sz,10);g.fill();g.shadowBlur=0;g.strokeStyle=rc;g.lineWidth=2.2+pu;g.stroke();g.restore();
  try{drawFruit(x+sz/2,y+sz/2-2,sz*.28,id)}catch(e){iconAt(x+sz/2,y+sz/2,sz*.36,id)}
  if(!touch)label(x+8,y+12,String(5+i),'#fff',11);
  g.font='800 10px Nunito,sans-serif';g.textAlign='center';g.fillStyle='#f6ead0';g.fillText(it.name.replace(/ Fruit$/,''),x+sz/2,y+sz+11);g.textAlign='left';HELDR.push({x,y,sz})}
 /* a small "hands 2/3" tag above the first hand slot */
 const x0=HBR.hx+4*(sz+HBR.gap)+6;label(x0+sz/2,HBR.hy-6,`✋ ${h.length}/${HCAP}`,h.length>=HCAP?'#ff8a7a':'#f2c14e',10)}
function heldHitI(x,y){for(let i=0;i<HELDR.length;i++){const r=HELDR[i];if(x>=r.x&&x<=r.x+r.sz&&y>=r.y&&y<=r.y+r.sz)return i}return -1}
function heldHit(cx,cy){if(!HELDR.length||!hands().length)return -1;const k=HBR&&HBR.k||1;return heldHitI(cx/k,cy/k)}
{const cv=document.getElementById('cv');const pos=e=>{const b=cv.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
 cv.addEventListener('mousedown',e=>{if(isOpen()||cine)return;const[x,y]=pos(e),i=heldHit(x,y);if(i>=0){e.stopImmediatePropagation();e.preventDefault();heldOpen(i)}},true);
 cv.addEventListener('touchstart',e=>{if(isOpen()||cine)return;for(const t of e.changedTouches){const[x,y]=pos(t),i=heldHit(x,y);if(i>=0){e.stopImmediatePropagation();e.preventDefault();heldOpen(i);return}}},{capture:true,passive:false})}
addEventListener('keydown',e=>{if(e.repeat||!/^[567]$/.test(e.key))return;if(document.activeElement&&/input|textarea/i.test(document.activeElement.tagName))return;if(!gameOn||cine)return;const i=+e.key-5;if(hands()[i]){heldOpen(i);e.preventDefault()}});
/* fruits can be picked up during fights now — they just go to your hand */
{const _u=update;update=function(dt){_u(dt);try{if(!inCombat()||P.dead||cine)return;for(const p of pickups){if(p.k!=='fruit'||p.gone||p.held)continue;if(D(P.x,P.y,p.x,p.y)<34&&p.cool<=1.3){p.cool=9;foundFruit(p);break}}}catch(e){}}}
/* ---------- PvP: on/off; you can hit other players who also have it on ---------- */
P.pvp=0;let PVPLOCK=0;const PVPX={};
{const w=document.getElementById('wrap'),b=document.createElement('button');b.id='pvpB';b.addEventListener('click',e=>{e.stopPropagation();CMD.pvpTog()});w.appendChild(b)}
function pvpBtn(){const b=document.getElementById('pvpB');if(!b)return;b.textContent='⚔️ PvP: '+(P.pvp?L('ON','開'):L('OFF','關'))+(P.pvp&&PVPLOCK>0?` (${Math.ceil(PVPLOCK)})`:'');b.classList.toggle('on',!!P.pvp)}
CMD.pvpTog=()=>{if(P.pvp&&PVPLOCK>0){text(P.x,P.y-60,L(`You were just in a PvP fight — wait ${Math.ceil(PVPLOCK)}s`,`你剛打完 PvP——等 ${Math.ceil(PVPLOCK)} 秒`),'#ff8a7a',13);return}P.pvp=P.pvp?0:1;pvpBtn();text(P.x,P.y-60,P.pvp?L('PvP ON — players with PvP on can fight you','PvP 開——開著 PvP 的玩家可以打你'):L('PvP OFF','PvP 關'),P.pvp?'#ff6b5b':'#cfd6dc',14);try{SFX.click()}catch(e){}try{if(typeof mpSendState==='function')mpSendState()}catch(e){}};
setInterval(pvpBtn,500);
{const _mm=mpMine;mpMine=function(){const o=_mm.apply(this,arguments);try{if(o)o.pv=P.pvp?1:0}catch(e){}return o}}
{const _ms=mpState;mpState=function(s){const r=_ms.apply(this,arguments);if(r&&s)r.pv=s.pv?1:0;return r}}
{const _u=update;update=function(dt){_u(dt);try{PVPLOCK=Math.max(0,PVPLOCK-dt);const on=typeof MP!=='undefined'&&MP.on&&P.pvp&&!MP.duel&&!P.dead&&!P.sail;const seen={};
 if(on)for(const[c,r]of Object.entries(MP.remote||{})){if(!r||!r.pv||r.d||r.s||typeof r.rx!=='number'||D(r.rx,r.ry,P.x,P.y)>1400)continue;seen[c]=1;let m=PVPX[c];if(!m){m=PVPX[c]={opvp:1,pvpx:1,code:c,t:'brute',r:18,hp:1e9,max:1e9,act:1,dead:0,lv:r.lv||1,e:{n:r.n||'Player',lv:r.lv||1},x:r.rx,y:r.ry,hx:r.rx,hy:r.ry,temp:1,noXp:1};mobs.push(m)}m.x=r.rx;m.y=r.ry;m.hx=r.rx;m.hy=r.ry;m.dead=0;m.hp=1e9;m.kx=m.ky=0}
 for(const c of Object.keys(PVPX))if(!seen[c]){PVPX[c].dead=1;const i=mobs.indexOf(PVPX[c]);if(i>=0)mobs.splice(i,1);delete PVPX[c]}}catch(e){}}}
{const _um=upMob;upMob=function(m,dt){if(m&&m.pvpx)return;return _um.apply(this,arguments)}}
{const _dm=drawMob;drawMob=function(m){if(m&&m.pvpx)return;return _dm.apply(this,arguments)}}
{const _k=kill;kill=function(m){if(m&&m.pvpx){m.dead=0;m.hp=1e9;return}return _k.apply(this,arguments)}}
{const _dd=dealDmg;dealDmg=function(m,dmg,a,kb,eff,src){if(m&&m.pvpx){if(P.pvp&&dmg>0&&!(src&&(src.ghost||src.remote))){m.hc=m.hc||0;if(T-m.hc>.08){m.hc=T;mpSendTo(m.code,{t:'pvh',d:Math.round(dmg),n:mpName()});text(m.x+R(-10,10),m.y-46,Math.round(dmg)+'','#fff3a0',14);PVPLOCK=10}}return}return _dd.apply(this,arguments)}}
{const _rv=mpRecv;mpRecv=function(code,d){if(d&&d.t==='pvh'){if(P.pvp&&!P.dead&&!MP.duel&&!cine){const r=MP.remote[code];if(r&&r.pv){const loss=Math.max(1,Math.min((+d.d||0)*.35,maxHp()*.09));PVPLOCK=10;P.combatT=Math.max(P.combatT||0,3);const h0=P.hp;hurtP(loss,null,0);if(P.hp<h0)text(P.x,P.y-64,'⚔️ '+String(d.n||'').slice(0,14),'#ff6b5b',12)}}return}return _rv.apply(this,arguments)}}
{const _do=mpDrawOne;mpDrawOne=function(r){const x=_do.apply(this,arguments);try{if(r&&r.pv&&vis(r.rx,r.ry,80)){g.font='900 14px Nunito,sans-serif';g.textAlign='center';g.fillStyle='#ff5a4a';g.fillText('⚔️',r.rx,r.ry-58);g.textAlign='left'}}catch(e){}return x}}
/* ---------- every NPC gets its own look ---------- */
function npcLook(n){let h=2166136261;for(const ch of String(n.id||n.n||''))h=Math.imul(h^ch.charCodeAt(0),16777619)>>>0;const r=k=>{h=Math.imul(h^(h>>>13),1274126177)>>>0;return h%k};
 const nm=String(n.n||'').toLowerCase(),lk=[r(CU.skin.length),r(CU.hairS.length),r(CU.hairC.length),0,r(CU.out.length),r(CU.eye.length),0,r(CU.hairC.length),r(3)?0:r(CU.hairP.length),r(3)?r(CU.jack.length):0,r(CU.pat.length),r(CU.jset.length),r(CU.jc.length),r(CU.jc.length),r(4)?0:1+r(2),r(CU.jc.length),r(5)?0:r(CU.mark.length)];
 if(/captain|pirate|admiral|sailor|fisher/.test(nm))lk[3]=/captain|admiral/.test(nm)?2:r(2)?3:1;else if(/king|queen|prince|royal/.test(nm))lk[3]=4;else if(r(6)===0)lk[3]=1+r(4);
 if(n.shop||n.fruitshop||/merchant|trader|smith|forger|shop/.test(nm)){lk[9]=4;lk[11]=10}
 if(n.trainer||/master|sage|teacher|elder|monk|collector/.test(nm)){lk[9]=2;lk[6]=1}
 if(/old|elder/.test(nm)){lk[2]=8;lk[7]=8}
 return cuLook(lk)}
const NLK={};
function npcBody(n,x,y){const lk=NLK[n.id]||(NLK[n.id]=npcLook(n));try{drawAvatar(g,x,y-2,0,lk,{face:Math.atan2(P.y-y,P.x-x),moving:false,cape:!!lk[6]})}catch(e){C(x,y-2,12,n.col);C(x,y-17,9,'#e8b88a')}}

/* phones: tapping a hotbar square switches to it (the weapon-name button still works too) */
addEventListener('touchstart',e=>{try{const cv=document.getElementById('cv');if(e.target!==cv||!HBR||isOpen()||cine||!gameOn)return;const b=cv.getBoundingClientRect(),k=HBR.k||1;
 for(const t of e.changedTouches){const x=(t.clientX-b.left)/k,y=(t.clientY-b.top)/k;if(y<HBR.hy-4||y>HBR.hy+HBR.sz+4)continue;
  {const hi=HELDR.length?heldHitI(x,y):-1;if(hi>=0){e.stopImmediatePropagation();e.preventDefault();heldOpen(hi);return}}
  const i=Math.floor((x-HBR.hx)/(HBR.sz+HBR.gap));if(i<0||i>3||x-HBR.hx-i*(HBR.sz+HBR.gap)>HBR.sz)continue;e.stopImmediatePropagation();e.preventDefault();setSlot(i);try{SFX.click()}catch(er){}return}}catch(er){}},{capture:true,passive:false});
