/* Dragon Sea — v134: a cleaner, calmer game */
/* 1 · the header hint line is gone (the compass and ❓ Help explain it) */
{const _h=typeof hdrText==='function'?hdrText:null;if(_h)hdrText=function(){const hp=document.querySelector('header p');if(hp)hp.textContent=''};try{hdrText()}catch(e){}}
/* 2 · a small dot on Stats / Perks instead of the "+6 perk (U)" badge */
{const st=document.createElement('style');st.textContent='.hasDot{position:relative}.hasDot::after{content:"";position:absolute;top:4px;right:6px;width:9px;height:9px;border-radius:50%;background:#ff5a4a;box-shadow:0 0 6px #ff5a4a}';document.head.appendChild(st);
 setInterval(()=>{try{const pa=typeof perkAvail==='function'?perkAvail():0;for(const b of document.querySelectorAll('button,.btn')){const t=b.textContent.trim();if(/Stats$|屬性$/.test(t))b.classList.toggle('hasDot',save.pts>0);if(/Perks$|天賦$/.test(t))b.classList.toggle('hasDot',pa>0)}}catch(e){}},1000)}
/* 3 · no random NPC speech bubbles */
{const _u=update;update=function(dt){_u(dt);if(typeof NPCB!=='undefined'&&NPCB.length)NPCB.length=0}}
/* 4 · the hit counter becomes a damage counter, off unless turned on in Settings */
const DMGC={on:(()=>{try{return localStorage.getItem('dragonSea.dmgc')==='1'}catch(e){return false}})(),n:0,t:0,pop:0};
{const _dd=dealDmg;dealDmg=function(m,dmg,a,kb,eff,src){const h0=m&&m.hp;const r=_dd.apply(this,arguments);try{if(m&&h0>m.hp&&!(src&&(src.remote||src.ghost))&&!(typeof GHOST!=='undefined'&&GHOST)){DMGC.n+=h0-m.hp;DMGC.t=3;DMGC.pop=1}}catch(e){}return r}}
p2drawCombo=function(){if(!DMGC.on||DMGC.n<=0||cine)return;const k=typeof HUS!=='undefined'&&HUS||1,s=1+DMGC.pop*.2,x=W-200*k,y=H*.34;g.save();g.translate(x,y);g.scale(s*k,s*k);g.textAlign='center';g.font='900 26px system-ui,sans-serif';g.lineWidth=5;g.strokeStyle='rgba(20,10,30,.7)';const t='💥 '+Math.round(DMGC.n).toLocaleString();g.strokeText(t,0,0);g.fillStyle='#ffd23a';g.fillText(t,0,0);g.font='700 11px system-ui';g.fillStyle='#fff';g.fillText(L('damage','傷害'),0,16);g.restore()};
{const _uf=upFx;upFx=function(dt){_uf.apply(this,arguments);if(DMGC.t>0){DMGC.t-=dt;if(DMGC.t<=0)DMGC.n=0}DMGC.pop=Math.max(0,DMGC.pop-dt*5)}}
CMD.dmgcTog=()=>{DMGC.on=!DMGC.on;try{localStorage.setItem('dragonSea.dmgc',DMGC.on?'1':'0')}catch(e){}showSettings()};
{const _ss=showSettings;showSettings=function(){_ss.apply(this,arguments);try{if(pn.querySelector('[data-c="dmgcTog"]'))return;const a=pn.querySelector('.acts');const h=`<div class="row"><div><b>💥 ${L('Damage counter','傷害計數器')}</b><small>${L('Shows the total damage of your current fight','顯示這場戰鬥的總傷害')}</small></div><button class="btn ${DMGC.on?'':'alt'}" data-c="dmgcTog">${DMGC.on?L('On','開'):L('Off','關')}</button></div>`;if(a)a.insertAdjacentHTML('beforebegin',h);else pn.insertAdjacentHTML('beforeend',h)}catch(e){}}}
/* 5 · no toasts for weather and day/night changes */
{const _n=notify;notify=function(ic,txt){if(ic==='🌦️'||ic==='🌙'||ic==='☀️'&&/day|night|天|夜/i.test(String(txt)))return;return _n.apply(this,arguments)}}
/* 8–14 · living-world effects kept, but about half as many */
{const lens=new Map();const arrs=()=>{const o={};for(const n of['BIRDS','FISH','PRINTS','LEAVES','CRAB','GULL','BFLY','FFLY','WETP','CFLY']){try{const a=eval(n);if(Array.isArray(a))o[n]=a}catch(e){}}return o};let A=null;
 const _u=update;update=function(dt){_u(dt);try{A=A||arrs();for(const n in A){const a=A[n],l0=lens.get(n)||0;if(a.length>l0){const add=a.length-l0;let drop=Math.floor(add/2)+((add%2)&&Math.random()<.5?1:0);if(n==='BIRDS')drop=add>2?Math.floor(add/2):0;for(let i=0;i<drop;i++)a.pop()}lens.set(n,a.length)}}catch(e){}}}
/* 13 · screen shake and flashes 40% weaker */
{let ls=0,lf=0;const _u=update;update=function(dt){const s0=shake,f0=flash;_u(dt);try{if(shake>s0&&shake>ls)shake=ls+(shake-ls)*.6;if(flash>f0&&flash>lf)flash=lf+(flash-lf)*.6;ls=shake;lf=flash}catch(e){}}}
/* 21 · about half as much grass, a little smaller */
{const _pb=p2bake;p2bake=function(I){const r=_pb.apply(this,arguments);try{if(r&&r.G&&!r._thin){r._thin=1;let k=0;r.G=r.G.filter(o=>o.k!=='tuft'||(k++%2===0));for(const o of r.G)if(o.k==='tuft')o.s*=.82}}catch(e){}return r}}
/* 18 · enemies spread out · 19 · they only fight back when you attack them */
const pasCtx=()=>(typeof RAID!=='undefined'&&RAID)||(typeof CR!=='undefined'&&CR)||(typeof ECHO_I!=='undefined'&&D(P.x,P.y,ECHO_I.c[0],ECHO_I.c[1])<900);
{const _dd=dealDmg;dealDmg=function(m,dmg,a,kb,eff,src){const r=_dd.apply(this,arguments);try{if(m&&!m.boss&&!m.pvp&&!(src&&(src.ghost||src.remote))&&!(typeof GHOST!=='undefined'&&GHOST)){m.prov=1;for(const q of mobs)if(q!==m&&!q.dead&&!q.boss&&q.t===m.t&&D(q.x,q.y,m.x,m.y)<200)q.prov=1}}catch(e){}return r}}
{const _um=upMob;upMob=function(m,dt){const pas=!m.boss&&!m.temp&&!m.prov&&!m.pvp&&!m.cd2&&!m.hv&&!(m.e&&m.e.world)&&!pasCtx();if(pas){m.lostT=Math.max(m.lostT||0,.05);m.aggro=0;m.wind=0;m.melee=0}
 const r=_um.apply(this,arguments);try{if(m.prov&&!m.aggro&&!m.dead&&D(m.x,m.y,P.x,P.y)>700)m.prov=0;if(m.dead)m.prov=0;
  if(!m.boss&&!m.dead&&!m.aggro){m.sepT=(m.sepT||R(0,.4))-dt;if(m.sepT<=0){m.sepT=.4;for(const q of mobs){if(q===m||q.dead||q.boss||q.isl!==m.isl)continue;const dx=m.x-q.x,dy=m.y-q.y,d=Math.hypot(dx,dy);if(d<90&&d>.1){const nx=m.x+dx/d*(90-d)*.5,ny=m.y+dy/d*(90-d)*.5;if(typeof walk!=='function'||walk(nx,ny,1)){m.x=nx;m.y=ny;if(m.tx!==undefined){m.tx=nx;m.ty=ny}}}}}}}catch(e){}return r}}
/* spread new spawns: if a fresh enemy appears on top of another, move it to a free spot nearby */
{const _mk=mk;mk=function(t,x,y,isl,lv){const m=_mk.apply(this,arguments);try{if(m&&!m.boss){for(let k=0;k<6;k++){if(!mobs.some(q=>!q.dead&&!q.boss&&D(q.x,q.y,m.x,m.y)<85))break;const a=R(0,6.28),d=R(60,140),nx=m.x+Math.cos(a)*d,ny=m.y+Math.sin(a)*d;if(typeof walk!=='function'||walk(nx,ny,1)){m.x=nx;m.y=ny;if(m.hx!==undefined){m.hx=nx;m.hy=ny}if(m.tx!==undefined){m.tx=nx;m.ty=ny}}}}}catch(e){}return m}}
