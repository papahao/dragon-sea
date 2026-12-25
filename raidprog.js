/* Dragon Sea v39 — raid progression: one awakened-form move per clear; raid tiers & random modifiers */

/* ---------- awakened-form move unlocks ---------- */
const awkN=f=>{if(f==='dragon'){if(!save.dawk)return 0;if(save.dawkN===undefined)save.dawkN=4;return save.dawkN}if(f==='kitsune'){if(!save.kawk)return 0;if(save.kawkN===undefined)save.kawkN=4;return save.kawkN}return 0};
const AWK_RAID_NAME={dragon:'Sky Dragon raid',kitsune:'Kitsune raid'};
function awkSet(){const f=save.eq.fruit;if(f==='dragon'&&P.form&&P.form.id==='dragon'&&P.form.awk)return{f,sk:AWK_FORM_SK};if(f==='kitsune'&&P.form&&P.form.id==='kitsune'&&P.form.awk)return{f,sk:KC_SK};return null}
function awkLocked(f,i){return !(typeof ADM!=='undefined'&&ADM.moves)&&i>=awkN(f)}
{const _us=useSkill;useSkill=function(i){const A=awkSet();if(A&&A.sk[i]&&awkLocked(A.f,i)){text(P.x,P.y-44,`🔒 Clear the ${AWK_RAID_NAME[A.f]} ${i+1} times to unlock`,'#ffb0a0',14);return}return _us(i)}}
/* existing awakened players keep everything */
{const _b=boot;boot=function(){_b();if(save.dawk&&save.dawkN===undefined)save.dawkN=4;if(save.kawk&&save.kawkN===undefined)save.kawkN=4}}

/* ---------- raid tiers & modifiers ---------- */
const RMODS={blood:['🌙 Blood Moon','Enemies hit 25% harder'],storm:['⚡ Thunderstorm','Lightning strikes around you'],swarm:['🐝 Swarm','3 extra enemies in every wave'],elite:['👑 Elite Guard','Some enemies become elites'],lava:['🌋 Lava Cracks','Burning patches open in the floor'],haste:['💨 Haste','Enemies move 25% faster'],fog:['🌫️ Fog','You can see much less']};
const rTier=k=>(save[RDEF[k].clr]||0)+1;
function rollMods(k){const keys=Object.keys(RMODS),n=rTier(k)>=5?2:1,out=[];while(out.length<n){const m=pick(keys);if(!out.includes(m))out.push(m)}return out}
function nextMods(k){save.rmods=save.rmods||{};if(!save.rmods[k])save.rmods[k]=rollMods(k);return save.rmods[k]}
const rMult=t=>Math.min(3,1+.15*(t-1));
let RPEND=null;
{const _rs=raidStart;raidStart=function(force,k='sky'){if(RAID)return;const tier=rTier(k),mods=nextMods(k);RPEND={tier,mods};_rs(force,k);RPEND=null;
 if(RAID&&RAID.d.k===k){RAID.tier=tier;RAID.mods=mods;RAID.rt=0;save.rmods[k]=null;store();after(.1,()=>{if(RAID)banner(`${RAID.d.name} · Tier ${tier}`,mods.map(m=>RMODS[m][0]).join('  ·  '))})}}}
const raidCtx=()=>RAID&&RAID.tier?RAID:RPEND;
{const _mk=mk;mk=function(t,x,y,isl,elite){const m=_mk(t,x,y,isl,elite),c=raidCtx();if(!c||!m.e||!m.e.raid)return m;const f=rMult(c.tier),md=c.mods||[];
 m.hp=Math.round(m.hp*f);m.dmg=Math.round(m.dmg*f*(md.includes('blood')?1.25:1));if(md.includes('haste'))m.spd=(m.spd||m.e.spd)*1.25;
 if(md.includes('elite')&&!m.e.boss&&Math.random()<.4){m.elite=1;m.hp=Math.round(m.hp*1.6);m.dmg=Math.round(m.dmg*1.2)}m.max=m.hp;return m}}
{const _rwv=raidWave;raidWave=function(w){_rwv(w);const c=raidCtx();if(!RAID||!c)return;const d=RAID.d,extra=((c.mods||[]).includes('swarm')?3:0)+Math.floor((c.tier-1)/2);
 for(let i=0;i<extra;i++){const t=pick(d.waves[w])[0],b=R(-2.6,-.5),r=R(180,330),m=mk(t,d.c.x+Math.cos(b)*r,d.c.y+Math.sin(b)*r*.7,d.I.id,0);m.temp=1;m.aggro=1;mobs.push(m);RAID.list.push(m);burst(m.x,m.y,'#ffd23a',14)}
 if(RAID.dummy){RAID.dummy.hp=RAID.list.length;RAID.dummy.max=RAID.list.length}}}
function upRaidMods(dt){if(!RAID||!RAID.tier||RAID.won||P.dead)return;RAID.rt-=dt;const md=RAID.mods,dm=edmg(40)*rMult(RAID.tier);
 if(RAID.tier>=3)for(const m of RAID.list)if(m.boss&&!m.dead&&!m.phase2&&m.hp<m.max*.7){m.phase2=1;text(m.x,m.y-m.r-40,'ENRAGED!','#ff5a3a',18)}
 if(RAID.rt<=0){RAID.rt=2.4;if(md.includes('storm'))for(let i=0;i<2;i++)hz({k:'c',x:P.x+R(-160,160),y:P.y+R(-120,120),r:64,warn:.8,dmg:dm*.8,col:'#bfe9ff',eff:{stun:.4}});
  if(md.includes('lava')){const d=RAID.d,b=R(0,6.28),r=R(60,RAID_R*.8);eZone(d.c.x+Math.cos(b)*r,d.c.y+Math.sin(b)*r*.7,85,6,dm*.12,{burn:1},'#ff5a1f')}}}
{const _u=update;update=function(dt){_u(dt);if(!cine)upRaidMods(dt)}}
{const _h=hud;hud=function(){if(RAID&&RAID.tier&&!cine){const md=RAID.mods;if(md.includes('blood')){g.fillStyle=`rgba(140,10,10,${.14+.04*Math.sin(T*2)})`;g.fillRect(0,0,W,H)}
  if(md.includes('fog')){const sx=W/2+(P.x-cam.x)*Z*cam.z,sy=H/2+(P.y-cam.y)*Z*cam.z,gr=g.createRadialGradient(sx,sy,120,sx,sy,Math.max(W,H)*.55);gr.addColorStop(0,'rgba(200,210,220,0)');gr.addColorStop(1,'rgba(200,210,220,.9)');g.fillStyle=gr;g.fillRect(0,0,W,H)}}
 _h();if(cine)return;
 if(RAID&&RAID.tier){const s=`Tier ${RAID.tier}  ·  ${RAID.mods.map(m=>RMODS[m][0]).join('  ·  ')}`;g.font='800 12px Nunito,sans-serif';const w=g.measureText(s).width+24,bb=bossBarRect(),x=bb.x+bb.w/2-w/2,y=bb.y+(arena?64:0);g.fillStyle='rgba(60,10,10,.85)';rr(x,y,w,22,11);g.fill();g.fillStyle='#ffd0c8';g.textAlign='center';g.fillText(s,x+w/2,y+15);g.textAlign='left'}
 const A=awkSet();if(A&&!touch){const it=ITEMS[save.eq.fruit],sm=W<640,sw=sm?96:118,sz=sm?38:46,hy=H-sz-14,sy=hy-62,fly=(typeof hudF==='function'&&hudF(save.eq.fruit))||null,n=it.sk.length+(fly?1:0),sx=(W-(sw*n+8*(n-1)))/2;
  A.sk.forEach((s,i)=>{if(!awkLocked(A.f,i))return;const x=sx+i*(sw+8);g.fillStyle='rgba(30,10,10,.92)';rr(x,sy,sw,44,10);g.fill();g.strokeStyle='#ff8a7a';g.lineWidth=1.5;g.stroke();g.textAlign='left';g.font='800 12px Nunito,sans-serif';g.fillStyle='#9a8a8a';g.fillText(s.n,x+28,sy+19);g.font='700 11px Nunito,sans-serif';g.fillStyle='#ff9a8a';g.fillText(`🔒 Raid clear ${i+1}`,x+28,sy+35);C(x+15,sy+22,10,'#553');g.fillStyle='#ddd';g.textAlign='center';g.font='800 11px Nunito,sans-serif';g.fillText('ZXCV'[i],x+15,sy+26);g.textAlign='left'})}}}
/* gate panels show tier & next modifiers */
{const _op=open;open=function(h,name){_op(h,name);const k=name==='raid'?'sky':name==='vraid'?'void':name==='kraid'?'kit':null;if(!k||!RDEF[k])return;const t=rTier(k),md=nextMods(k);
 const x=`<div style="margin:8px 0;padding:8px 10px;border-radius:10px;background:#3a0a0a99;border:1px solid #ff8a7a66"><b>Tier ${t}</b> <span class="mut">· enemies ×${rMult(t).toFixed(2)} HP &amp; damage${t>=3?' · bosses enrage early':''}${Math.floor((t-1)/2)?` · +${Math.floor((t-1)/2)} enemies per wave`:''}</span><br>${md.map(m=>`${RMODS[m][0]} <span class="mut">${RMODS[m][1]}</span>`).join('<br>')}<br><span class="gold">Rewards +${(t-1)*10}%</span></div>`;
 const a=pn.querySelector('.acts');if(a)a.insertAdjacentHTML('beforebegin',x);
 const f=k==='sky'?'dragon':k==='kit'?'kitsune':null;if(f&&save.eq.fruit===f&&awkN(f)>0&&awkN(f)<4&&a)a.insertAdjacentHTML('beforebegin',`<p>✦ Awakened moves unlocked: <b>${awkN(f)} / 4</b>. Clearing this raid unlocks the next one.</p>`)}}
/* rewards & awakening progress */
{const _rw=raidWin;raidWin=function(){const d=RAID.d,tier=RAID.tier||1,wasD=save.dawk,wasK=save.kawk;_rw();const bonus=Math.round(30000*.1*(tier-1));if(bonus){save.coins+=bonus;gain(exp(40)*2*(tier-1))}
 let f=null;if(d.k==='sky'&&save.eq.fruit==='dragon')f='dragon';if(d.k==='kit'&&save.eq.fruit==='kitsune')f='kitsune';
 if(f){const key=f==='dragon'?'dawkN':'kawkN',was=f==='dragon'?wasD:wasK;if(!was){save[key]=1;after(6,()=>notify&&notify('✨',`Awakened skill unlocked: ${(f==='dragon'?AWK_FORM_SK:KC_SK)[0].n}`,'#ffd23a'))}
  else if((save[key]||0)<4){save[key]=(save[key]||0)+1;const s=(f==='dragon'?AWK_FORM_SK:KC_SK)[save[key]-1];doCallout('NEW AWAKENED SKILL','#ffd23a');flash=.7;after(1.6,()=>banner(`Awakened skill unlocked: ${s.n}`,`${save[key]} / 4 awakened-form moves · key ${'ZXCV'[save[key]-1]}`))}}
 store()}}
/* admin */
Object.assign(CMD,{admAwkAll:()=>{save.dawkN=4;save.kawkN=4;store();closeOv();text(P.x,P.y-50,'All awakened moves unlocked','#7dff8a',15)},admAwk1:()=>{save.dawkN=1;save.kawkN=1;store();closeOv();text(P.x,P.y-50,'Awakened moves reset to 1','#7dff8a',15)},admTierUp:()=>{for(const k in RDEF)save[RDEF[k].clr]=(save[RDEF[k].clr]||0)+1;save.rmods={};store();closeOv();text(P.x,P.y-50,'All raid tiers +1','#7dff8a',15)},admTier0:()=>{for(const k in RDEF)save[RDEF[k].clr]=0;save.rmods={};store();closeOv();text(P.x,P.y-50,'Raid tiers reset','#7dff8a',15)}});
{const _sa=showAdmin;showAdmin=function(){_sa.apply(this,arguments);const h=`<h3>Raid progression</h3><div class="adr"><button class="btn alt" data-c="admAwkAll">Unlock all awakened moves</button><button class="btn alt" data-c="admAwk1">Awakened moves → 1</button><button class="btn alt" data-c="admTierUp">Raid tiers +1</button><button class="btn alt" data-c="admTier0">Reset raid tiers</button></div>`;const a=pn.querySelector('.acts');if(a)a.insertAdjacentHTML('beforebegin',h);else pn.insertAdjacentHTML('beforeend',h)}}
