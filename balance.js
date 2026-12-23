/* v102: fruit spin unlocks at level 15, natural fruit spawns are much rarer */
const GACHA_LV=15;
const gachaLocked=()=>save.lv<GACHA_LV&&!(typeof ADM!=='undefined'&&ADM.on);
{const _sg=spinGacha;spinGacha=function(){if(gachaLocked()){notify('🔒',L(`Fruit spins unlock at level ${GACHA_LV}`,`等級 ${GACHA_LV} 才能抽果實`),'#ff9a3a');return}return _sg.apply(this,arguments)}}
if(typeof CMD.tsSpin==='function'){const _ts=CMD.tsSpin;CMD.tsSpin=function(){if(gachaLocked()){notify('🔒',L(`Fruit spins unlock at level ${GACHA_LV}`,`等級 ${GACHA_LV} 才能抽果實`),'#ff9a3a');return}return _ts.apply(this,arguments)}}
{const _sh=showGacha;showGacha=function(n){_sh.apply(this,arguments);if(!gachaLocked())return;pn.querySelectorAll('[data-c="spin"],[data-c="tsSpin"]').forEach(b=>{b.disabled=true;b.textContent='🔒 '+L('Level '+GACHA_LV,'等級 '+GACHA_LV)});
 const h=pn.querySelector('h2');if(h)h.insertAdjacentHTML('afterend',`<p style="color:#ffb35a"><b>🔒 ${L(`Fruit spins unlock at level ${GACHA_LV}. You are level ${save.lv} — keep training!`,`等級 ${GACHA_LV} 才能抽果實。你現在是等級 ${save.lv} —— 繼續加油！`)}</b></p>`)}}
{const _uf=upFruitSpawn;upFruitSpawn=function(dt){const t0=save.fruitT;_uf.apply(this,arguments);if(save.fruitT>t0)save.fruitT=R(900,1400)}}
if(save&&save.fruitT>0&&save.fruitT<900)save.fruitT+=600;
