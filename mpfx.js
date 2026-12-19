/* Dragon Sea — v59: friends see your attacks (visual copies only — they never deal damage on other screens) */
const GPJ=[];let afT=0;
const afDesc=a=>({k:a.k,r:Math.round(a.r||a.rg||a.max||80),w:a.w||1,n:a.n||1,sp:a.spread||0,spd:a.spd||600,vis:a.vis||'',col:a.col||'',life:a.life||.6,max:a.max||0});
function afSend(id,i,acts){if(typeof inParty!=='function'||!inParty()||!id||!ITEMS[id])return;const now=performance.now();if(i<0&&now-afT<120)return;afT=now;const c=aimPt(420);
 mpParty({t:'af',id,i,x:Math.round(P.x),y:Math.round(P.y),a:+P.face.toFixed(2),tx:Math.round(c.x),ty:Math.round(c.y),acts:(acts||[]).slice(0,4).map(afDesc),cine:i>=0&&acts&&acts.cine?1:0})}
{const _m1=useM1;useM1=function(){const t0=P.atkT;_m1.apply(this,arguments);if(P.atkT>t0){const id=curItem();if(id&&ITEMS[id])afSend(id,-1,[ITEMS[id].m1])}}}
{const _us=useSkill;useSkill=function(i){const id=curItem(),it=id&&ITEMS[id],s=it&&it.sk[i],cd0=JSON.stringify(P.cd);_us.apply(this,arguments);if(s&&JSON.stringify(P.cd)!==cd0){const a=(s.a||[]).slice();a.cine=s.cine?1:0;afSend(id,i,a)}}}
function afPlay(fr,m){const it=ITEMS[m.id];if(!it)return;const x=+m.x,y=+m.y,a=+m.a||0,tx=+m.tx,ty=+m.ty;if(!isFinite(x+y+tx+ty))return;if(!vis(x,y,900)&&!vis(tx,ty,900))return;
 const el=it.el||ELMAP[m.id]||'fist',col=it.col||'#fff',near=D(P.x,P.y,x,y)<900;if(near&&typeof elSfx==='function')elSfx(el,m.i<0?'m1':'sk');
 if(m.cine){burstFx(el,x,y,260,1);addFx({k:'shock',x,y,r:420,dur:.8});for(let k=0;k<40;k++){const b=R(0,6.28);part(x,y,Math.cos(b)*R(150,500),Math.sin(b)*R(120,380),.9,col,R(4,9))}return}
 const acts=Array.isArray(m.acts)?m.acts.slice(0,4):[];if(!acts.length)acts.push({k:'aoe',r:90});
 for(const d of acts){const k=String(d.k||''),r=Math.max(20,Math.min(700,+d.r||80));
  if(k==='melee'||k==='pclaw'||k==='combo'||k==='punch'){slashFx(el,x,y,a,r,+d.w||1)}
  else if(k==='proj'||k==='pfeath'||k==='multi'||k==='shot'||k==='spread'||k==='volley'){const n=Math.max(1,Math.min(14,d.n|0)),sp=+d.sp||(n>1?.6:0),spd=Math.max(200,Math.min(1600,+d.spd||600));for(let q=0;q<n;q++){const b=a+(n>1?(q/(n-1)-.5)*sp:0);GPJ.push({x:x+Math.cos(b)*16,y:y-6+Math.sin(b)*16,vx:Math.cos(b)*spd,vy:Math.sin(b)*spd,a:b,r:k==='pfeath'?11:12,vis:d.vis||(k==='pfeath'?'pfeather':''),col:d.col||col,el,own:1,life:Math.min(1.5,+d.life||.6)})}}
  else if(k==='breath'||k==='gust'||k==='pwing'||k==='cone'||k==='wave'||k==='beam'){addFx({k:'slash',x,y:y-4,a,r:Math.min(r,420),w:Math.min(1.4,+d.w||.8),el,dur:.35});burstFx(el,x+Math.cos(a)*r*.6,y+Math.sin(a)*r*.6,r*.4,0)}
  else if(k==='dash'||k==='drush'||k==='blink'){for(let q=0;q<8;q++){const f=q/8;part(x+(tx-x)*f,y+(ty-y)*f,R(-30,30),R(-30,30),.5,col,6)}burstFx(el,tx,ty,60,0)}
  else if(k==='form'||k==='fly'){burstFx(el,x,y,140,1);addFx({k:'shock',x,y,r:220,dur:.5})}
  else{const big=r>180;burstFx(el,tx,ty,Math.min(r,320),big);addFx({k:'shock',x:tx,y:ty,r:Math.min(r*1.2,420),dur:.45})}}}
function gpTick(dt){for(let i=GPJ.length-1;i>=0;i--){const p=GPJ[i];p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt;if(p.life<=0){burstFx(p.el,p.x,p.y,30,0);GPJ.splice(i,1)}}}
{const _dP=drawP;drawP=function(){_dP.apply(this,arguments);try{for(const p of GPJ)drawProj(p)}catch(e){}}}
{const _u=update;update=function(dt){_u(dt);try{if(GPJ.length)gpTick(dt)}catch(e){}}}
{const _rv=mpRecv;mpRecv=function(code,d){if(d&&d.t==='pb'&&d.m&&d.m.t==='af'){if(isHost()&&MP.members[code])mpBroadcast({t:'pb',fr:code,m:d.m},code);else if(MP.host!==code)return;try{afPlay(String(d.fr||code),d.m)}catch(e){}return}return _rv.apply(this,arguments)}}
