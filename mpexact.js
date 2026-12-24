/* Dragon Sea — v108: friends see your exact attacks (visual only — they never deal damage on other screens) */
let GHOST=null;
function ghostCtx(fr,fn,o){if(GHOST)return fn();const r=MP.remote&&MP.remote[fr];o=o||{};const x=o.x!==undefined?o.x:r&&r.rx,y=o.y!==undefined?o.y:r&&r.ry,f=o.f!==undefined?o.f:(r&&isFinite(r.f)?r.f:0);if(!isFinite(x+y))return;
 const sP=Object.assign({},P),sv={eq:Object.assign({},save.eq),slot:save.slot,mast:Object.assign({},save.mast),own:save.own.slice(),coins:save.coins,xp:save.xp,pts:save.pts},sm={x:mouse.x,y:mouse.y,l:mouse.l},sz=cam.zk,sl=slowT,c0=cine,n0=later.length,sh=shake,fl=flash;
 const tx=o.tx!==undefined?o.tx:x+Math.cos(f)*220,ty=o.ty!==undefined?o.ty:y+Math.sin(f)*220;
 GHOST={fr,tx,ty};P.x=x;P.y=y;P.face=f;P.mvA=f;P.cd={};P.mana=1e9;P.di=0;P.dead=0;P.form=null;P.atkT=0;P.dash=null;P.sail=0;P.z=0;
 if(o.id&&ITEMS[o.id]){const ty2=ITEMS[o.id].type,sl2=SLOTS.indexOf(ty2);if(sl2>=0){save.eq[ty2]=o.id;save.slot=sl2;save.mast[o.id]=100;if(!save.own.includes(o.id))save.own.push(o.id)}}
 const zz=Z*cam.z;mouse.x=W/2+(tx-cam.x)*zz;mouse.y=H/2+(ty-cam.y)*zz;
 try{fn()}catch(e){console.warn('ghost',e)}finally{
  for(let i=n0;i<later.length;i++){const e=later[i];if(!e.gh){const f0=e.fn;e.gh=1;e.fn=()=>ghostCtx(fr,f0,{tx,ty})}}
  if(cine&&cine!==c0&&!cine.live){const c=cine;cine=c0;if(typeof lcStart==='function'&&((c.k==='kit'&&LIVE_KIT[c.kind])||c.k==='ult')){c.gc=fr;c.gx=P.x;c.gy=P.y;lcStart(c)}}
  for(const k in P)if(!(k in sP))delete P[k];Object.assign(P,sP);Object.assign(save,sv);mouse.x=sm.x;mouse.y=sm.y;mouse.l=sm.l;cam.zk=sz;slowT=sl;
  const far=D(P.x,P.y,x,y)>700;if(far){shake=sh;flash=fl}else{shake=Math.min(shake,Math.max(sh,6));flash=Math.min(flash,Math.max(fl,.15))}
  if(!cine)document.body.classList.remove('cin');GHOST=null}}
/* nothing a copy does can hurt, move, save or send anything */
{const _dd=dealDmg;dealDmg=function(m,dmg,a,kb,eff,src){if(GHOST||(src&&src.ghost))return;return _dd.apply(this,arguments)}}
{const _hp=hurtP;hurtP=function(){if(GHOST)return;return _hp.apply(this,arguments)}}
{const _ap=aimPt;aimPt=function(max){if(!GHOST)return _ap.apply(this,arguments);let x=GHOST.tx,y=GHOST.ty;const d=D(P.x,P.y,x,y);if(max&&d>max){x=P.x+(x-P.x)/d*max;y=P.y+(y-P.y)/d*max}return{x,y}}}
{const _nt=notify;notify=function(){if(GHOST)return;return _nt.apply(this,arguments)}}
{const _mp=mpParty;mpParty=function(){if(GHOST)return;return _mp.apply(this,arguments)}}
{const _ms=mpSend;mpSend=function(){if(GHOST)return;return _ms.apply(this,arguments)}}
{const _af=afSend;afSend=function(){if(GHOST)return;return _af.apply(this,arguments)}}
/* projectiles made by a copy are marked so they can never hit */
{const _ra=runAct;runAct=function(a,id,db,src){if(GHOST){src=Object.assign({},src||{},{ghost:1})}return _ra.call(this,a,id,db,src)}}
{const _r2=runAct2;runAct2=function(a,id,db,src,face,col){if(GHOST){src=Object.assign({},src||{},{ghost:1})}return _r2.call(this,a,id,db,src,face,col)}}
/* live moves started by a copy run as copies too */
{const _ls=lcStep;lcStep=function(c,dt){if(!c.gc)return _ls.apply(this,arguments);if(!MP.remote||!MP.remote[c.gc]){c.dead=1;return}ghostCtx(c.gc,()=>{c.gx=P.x;c.gy=P.y;_ls(c,dt)})}}
/* play the real move */
{const _old=afPlay;afPlay=function(fr,m){const x=+m.x,y=+m.y,a=+m.a||0,tx=+m.tx,ty=+m.ty;if(!isFinite(x+y+tx+ty)||!ITEMS[m.id])return;if(!vis(x,y,900)&&!vis(tx,ty,900))return;
  let ok=0;try{ghostCtx(fr,()=>{if(+m.i<0)useM1();else useSkill(+m.i|0);ok=1},{x,y,f:a,tx,ty,id:m.id})}catch(e){ok=0}if(!ok)try{_old(fr,m)}catch(e){}}}
