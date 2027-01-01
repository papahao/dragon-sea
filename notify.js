/* Dragon Sea v27 — abandon quests, reward notifications, mastery bar, dragon scales, gacha luck meter */

/* ---------- abandon quests ---------- */
let abandonArm=null,abandonT=0;
{const _sq27=showQuests;showQuests=function(){_sq27.apply(this,arguments);
 for(const b of pn.querySelectorAll('[data-c=track]')){const id=b.dataset.v,q=QBY[id];if(!q)continue;const armed=abandonArm===id&&Date.now()-abandonT<4000;
  b.insertAdjacentHTML('afterend',`<button class="btn ${armed?'':'alt'}" style="${armed?'background:#e0413a;border-color:#ff8a7a;color:#fff':''}margin-left:6px" data-c="qAbandon" data-v="${id}">${armed?'Sure? Tap again':'Abandon'}</button>`)}}}
function abandonQ(id){const q=QBY[id];if(!q||save.q[id]!=='act')return;delete save.q[id];delete save.qp[id];if(save.gp)delete save.gp[id];if(q.ty==='deliver')delete save.mat.letter;if(save.track===id)save.track=null;
 notify('🗑️','Quest abandoned: '+q.name,'#ff8a7a');store()}

/* ---------- notifications ---------- */
const NT=[];
function notify(ic,txt,col,key,amt){if(typeof STG!=='undefined'&&STG.notif===0)return;const now=T;
 if(key){const o=NT.find(n=>n.key===key&&n.l>.6);if(o){o.amt+=amt;o.txt=o.fmt(o.amt);o.l=3;o.pop=.25;return}}
 const n={ic,txt,col:col||'#f6ead0',key,amt:amt||0,l:3,pop:.25,fmt:null};if(key)n.fmt=v=>txt.replace('{n}',Math.round(v).toLocaleString()),n.txt=n.fmt(n.amt);NT.unshift(n);if(NT.length>3)NT.length=3}
function upNotify(dt){for(const n of NT){n.l-=dt;if(n.pop>0)n.pop-=dt}for(let i=NT.length-1;i>=0;i--)if(NT[i].l<=0)NT.splice(i,1)}
function drawNotify(){const ncx=W<640?W/2:(bossBarRect().x+bossBarRect().w/2);if(cine||!NT.length)return;const sm=W<640;let y=sm?(touch?152:150):66+(nextGoal()?0:-50);if(!sm&&typeof save!=='undefined')y=64;if((typeof dragon!=='undefined'&&dragon&&dragon.awake&&!dragon.dead)||(arena&&arena.m&&!arena.m.dead))y=bossBarRect().y+66+(typeof RAID!=='undefined'&&RAID&&RAID.tier?28:0);
 g.font='800 12px Nunito,sans-serif';for(let i=0;i<NT.length;i++){const n=NT[i],a=Math.min(1,n.l*2,(3.2-n.l)*6),s=`${n.ic} ${n.txt}`,w=g.measureText(s).width+26,x=W/2-w/2,yy=y+i*26,sc=1+Math.max(0,n.pop)*.6;
  g.save();g.globalAlpha=Math.max(0,a);g.translate(W/2,yy+12);g.scale(sc,sc);g.translate(-W/2,-yy-12);g.fillStyle='rgba(6,26,41,.88)';rr(x,yy,w,23,11);g.fill();g.strokeStyle=n.col;g.lineWidth=1.5;g.stroke();g.fillStyle=n.col;g.textAlign='center';g.fillText(s,W/2,yy+16);g.restore()}g.textAlign='left'}
/* hooks */
{const _g27=gain;gain=function(n){const lv=save.lv,xp=save.xp,cap=save.lv>=LVCAP;_g27(n);if(!cap&&n>0)notify('⭐','+{n} XP','#f2c14e','xp',Math.round(n*xpMul()))}}
let ntCoins=null,ntPot=null,ntMat={},ntOwn=null;
function pollNotify(){if(!save)return;if(ntCoins===null){ntCoins=save.coins;ntPot=save.pot;ntMat={...save.mat};ntOwn=new Set(save.own);return}
 if(save.coins>ntCoins)notify('🪙','+{n} coins','#ffd23a','coin',save.coins-ntCoins);ntCoins=save.coins;
 if((save.pot||0)>ntPot)notify('🧪','+{n} potions','#ff8a7a','pot',save.pot-ntPot);ntPot=save.pot||0;
 for(const k in save.mat){const d=(save.mat[k]||0)-(ntMat[k]||0);if(d>0&&MAT[k])notify('📦','+{n} '+MAT[k],'#9be15d','mat'+k,d)}ntMat={...save.mat};
 for(const id of save.own)if(!ntOwn.has(id)&&ITEMS[id]){ntOwn.add(id);notify(ITEMS[id].type==='style'?'👊':'⚔️','New: '+ITEMS[id].name,RAR[ITEMS[id].rar]?RAR[ITEMS[id].rar].c:'#fff')}}
{const _ff27=foundFruit;foundFruit=function(p){if(p&&ITEMS[p.id])notify('🍎','Fruit: '+ITEMS[p.id].name,RAR[ITEMS[p.id].rar].c);return _ff27.apply(this,arguments)}}
{const _am27=addMast;addMast=function(id,n){const o=Math.floor(save.mast[id]||0);_am27(id,n);const v=Math.floor(save.mast[id]||0);
 if(v>o&&ITEMS[id]){const it=ITEMS[id],un=it.sk.find(s=>s.m>o&&s.m<=v)||(typeof FLY!=='undefined'&&FLY[id]&&FLY[id].m>o&&FLY[id].m<=v?FLY[id]:null);
  if(un)notify('✨',`${it.name} ${v}: new move unlocked!`,'#ffd23a');else notify('📈',`${it.name} mastery ${o} → ${v}`,'#7ad8ff','mast'+id+v,0)}}}
{const _b27=boot;boot=function(){_b27();ntCoins=null;NT.length=0}}

/* ---------- mastery bar ---------- */
function drawMastBar(cx,y,id,w){const it=ITEMS[id],ms=Math.min(100,save.mast[id]||0),c=RAR[it.rar].c,h=12;
 g.fillStyle='rgba(6,26,41,.85)';rr(cx-w/2,y,w,h+16,8);g.fill();g.fillStyle='#0008';rr(cx-w/2+6,y+18,w-12,6,3);g.fill();g.fillStyle=c;rr(cx-w/2+6,y+18,(w-12)*ms/100,6,3);g.fill();
 const nx=it.sk.find(s=>s.m>ms);g.font='800 11px Nunito,sans-serif';g.textAlign='center';g.fillStyle='#f6ead0';g.fillText(w<300?`${it.name} · ${typeof L==='function'?L('Mastery','熟練度'):'Mastery'} ${Math.floor(ms)}/100${ms>=100?' · MAX':''}`:`${it.name} · Mastery ${Math.floor(ms)} / 100${nx?`  ·  next move at ${nx.m}`:ms>=100?'  ·  MAX':''}`,cx,y+13);g.textAlign='left'}
{const _h27=hud;hud=function(){_h27();if(cine)return;const id=curItem();if(id&&touch){const sm=W<640,sz=sm?46:56,tw=4*sz+24,hy=H-sz-14;drawMastBar(14+tw/2,hy-46,id,Math.max(tw,230))}drawNotify()}}

/* ---------- dragon scales & gacha luck ---------- */
const SCALE_NEED=15,weekNo=()=>Math.floor((Date.now()+8*3600000-4*86400000)/(7*86400000));
{const _k27=kill;kill=function(m){const was=m.dead;_k27(m);if(was||!m)return;const isB=m.isDragon||m.boss;if(!isB)return;const raid=m.e&&m.e.raid,world=m.e&&m.e.world&&!raid;
 const ch=m.isDragon||raid?1:world?.4:.15;if(Math.random()<ch){save.scales=(save.scales||0)+1;notify('🐉',`Dragon Scale (${save.scales} / ${SCALE_NEED})`,'#ff8a5a');store()}}}
{const _on27=openNpc;openNpc=function(n){const r=_on27(n);if(n&&n.id==='brann'){const s=save.scales||0,used=save.scaleWeek===weekNo(),ok=s>=SCALE_NEED&&!used;
 const h=`<h3>🐉 Dragon Scale trade</h3><div class="row"><span class="ic" style="--c:#ff5a1f;--r:#ffd23a;display:inline-flex;align-items:center;justify-content:center;font-size:20px">🐉</span><div><b>Trade ${SCALE_NEED} Dragon Scales for a Dragon Fruit</b><small>You have ${s} / ${SCALE_NEED}. Bosses drop scales: normal 15%, world bosses 40%, raid bosses and Ignivar 100%. Once per week.</small></div><button class="btn" data-c="scaleTrade" ${ok?'':'disabled'}>${used?'Next week':'Trade'}</button></div>`;
 const a=pn.querySelector('.acts');if(a)a.insertAdjacentHTML('beforebegin',h);else pn.insertAdjacentHTML('beforeend',h)}return r}}
const PITY=30;
{const _rg27=rollGacha;rollGacha=function(){save.pity=(save.pity||0)+1;let id=_rg27();if(save.pity>=PITY&&ITEMS[id].rar!=='mythic'){id=pick(FRUITS.filter(f=>ITEMS[f].rar==='mythic'));notify('🍀','Luck meter full: guaranteed mythic!','#7dff8a')}if(ITEMS[id].rar==='mythic')save.pity=0;store();return id}}
{const _sg27=showGacha;showGacha=function(n){_sg27(n);const p=save.pity||0,h=`<div style="margin:6px 0 10px"><b>🍀 Luck meter: ${p} / ${PITY}</b> <span class="mut">· a guaranteed mythic after ${PITY} spins without one</span><div style="height:9px;border-radius:5px;background:#0006;overflow:hidden;margin-top:4px"><div style="height:100%;width:${Math.min(100,p/PITY*100)}%;background:linear-gradient(90deg,#7dff8a,#ffd23a)"></div></div></div>`;
 const a=pn.querySelector('.reelbox');if(a)a.insertAdjacentHTML('beforebegin',h)}}

Object.assign(CMD,{
 qAbandon:id=>{if(abandonArm===id&&Date.now()-abandonT<4000){abandonArm=null;abandonQ(id)}else{abandonArm=id;abandonT=Date.now()}showQuests()},
 scaleTrade:()=>{if((save.scales||0)<SCALE_NEED||save.scaleWeek===weekNo())return;save.scales-=SCALE_NEED;save.scaleWeek=weekNo();store();closeOv();SFX.lvl();banner('Dragon Fruit!','Brann forges your scales into a Dragon Fruit');foundFruit({k:'fruit',id:'dragon',x:P.x,y:P.y,cool:0})}});

{const _u27=update;update=function(dt){_u27(dt);pollNotify();upNotify(dt)}}

/* settings: notification toggle */
if(typeof STG!=='undefined'&&STG.notif===undefined)STG.notif=1;
