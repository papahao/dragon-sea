/* Dragon Sea — v76: fair duels (same big health, same damage stats, no potions) + each remote dragon keeps its own body */
const DUEL_HP=4000,DUEL_K=3,DUEL_CAP=.12;
const duelOn=()=>typeof MP!=='undefined'&&MP.on&&MP.duel&&MP.duel.t>0&&!!MP.duel.opp;
/* same max health for everyone while dueling */
{const _hm=hpMul;hpMul=function(){if(duelOn()){const base=100+12*(save.lv-1)+10*save.st.vit+(save.trink&&save.trink.coconut?25:0);return DUEL_HP/Math.max(1,base)}return _hm.apply(this,arguments)}}
/* no potions */
{const _dr=drink;drink=function(){if(duelOn()){text(P.x,P.y-50,'No potions in duels!','#ff8a7a',14);return}return _dr.apply(this,arguments)}}
/* same damage stats: strip level, stat points, mastery and other personal boosts before the hit is sent */
{const _dd=dealDmg;dealDmg=function(m,dmg,a,kb,eff,src){if(m&&m.pvp&&duelOn()&&dmg>0){const id=src&&src.id;const mul=id&&ITEMS[id]&&typeof dmgMul==='function'?dmgMul(id):1;arguments[1]=dmg/Math.max(.01,mul);arguments[5]=Object.assign({},src||{},{eq:1})}return _dd.apply(this,arguments)}}
/* receiving a duel hit: everyone takes the same damage for the same move */
{const _rv=mpRecv;mpRecv=function(code,d){if(d&&d.t==='dh'&&duelOn()&&MP.duel.opp===code&&!P.dead){const loss=Math.max(1,Math.min((+d.d||0)*DUEL_K,DUEL_HP*DUEL_CAP));P.hp-=loss;P.combatT=Math.max(P.combatT,3);text(P.x,P.y-50,'-'+Math.round(loss),'#ff6b5b',16);shake=Math.max(shake,3);if(P.hp<=0)mpDuelLose('You were defeated');return}return _rv.apply(this,arguments)}}
/* health fills to the duel pool at the start, and back to normal after */
let duelWas=false;
{const _u=update;update=function(dt){_u(dt);try{const on=duelOn();if(on&&!duelWas){P.hp=maxHp();banner('⚔️ Fair duel!','Same health and damage for both players · no potions')}else if(!on&&duelWas){setTimeout(()=>{if(!P.dead)P.hp=maxHp()},2800);P.hp=Math.min(P.hp,maxHp())}duelWas=on}catch(e){}}}
/* each remote Awakened Dragon keeps its own body trail and facing (they used to share yours) */
{const _do=mpDrawOne;mpDrawOne=function(r){if(!(r&&r.fm==='dragon'&&r.fa&&typeof PTRAIL!=='undefined'))return _do.apply(this,arguments);
 const myTr=PTRAIL.splice(0),myHead=lastHead,myFace=dFace;r._tr=r._tr||[];r._df=r._df===undefined?r.f:r._df;let dd=((r.f-r._df+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;r._df+=dd*.15;
 PTRAIL.push(...r._tr);lastHead=r._lh||null;dFace=r._df;try{return _do.apply(this,arguments)}finally{r._tr=PTRAIL.splice(0);r._lh=lastHead;PTRAIL.push(...myTr);lastHead=myHead;dFace=myFace}}}

/* v80: in a duel, your opponent watches your ultimate cutscene too (spectator copy — it never deals damage on their screen) */
let SPECT_T=0;
{const _us=useSkill;useSkill=function(i){const had=cine;const r=_us.apply(this,arguments);try{if(!had&&cine&&duelOn()&&!cine.spect){const c=cine,id=curItem();mpSendTo(MP.duel.opp,{t:'dcine',k:c.k,kind:String(c.kind||''),dur:+c.dur||3,id,i,sky:c.sky?1:0,n:typeof mpName==='function'?mpName():''})}}catch(e){}return r}}
{const _dd=dealDmg;dealDmg=function(m){if(SPECT_T>0&&m&&!m.pvp)return;return _dd.apply(this,arguments)}}
{const _hp=hurtP;hurtP=function(){if(SPECT_T>0&&cine&&cine.spect)return;return _hp.apply(this,arguments)}}
{const _u=update;update=function(dt){_u(dt);try{if(cine&&cine.spect)SPECT_T=1.2;else if(SPECT_T>0)SPECT_T-=dt}catch(e){}}}
{const _rv=mpRecv;mpRecv=function(code,d){if(d&&d.t==='dcine'){try{if(!duelOn()||MP.duel.opp!==code||P.dead)return;if(cine){if(cine.k==='vx'||cine.kind==='isl'){cine=null;document.body.classList.remove('cin')}else return}const id=String(d.id||''),it=ITEMS[id];if(!it)return;const nm=(typeof mpClean==='function'?mpClean(d.n,20):'')||fName(code);
  if(d.k==='kit'){if(startKitCine(String(d.kind),Math.max(1,Math.min(12,+d.dur||3)),{dmg:0,src:{id},r:0,sky:d.sky?1:0,spect:1}))cine.spect=1}
  else if(d.k==='ult'){const s=it.sk[+d.i];if(s&&s.cine&&typeof startUlt==='function'){startUlt(id,s);cine.base=0;cine.spect=1}}
  if(cine&&cine.spect){SPECT_T=1.2;banner('⚔️ '+nm+' used '+((it.sk[+d.i]||{}).n||'an ultimate')+'!','Watch out…')}}catch(e){console.warn(e)}return}return _rv.apply(this,arguments)}}
