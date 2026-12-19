/* Dragon Sea — perks, fruit passives, stuns & knockback */
const PERKS={
berserker:['Offense','Berserker','+25% damage while below 30% HP'],firststrike:['Offense','First Strike','+50% damage on your first hit against an unhurt enemy'],
executioner:['Offense','Executioner','+30% damage to enemies below 25% HP'],combomaster:['Offense','Combo Master','Every 3rd basic attack deals +30% damage'],
elementalist:['Offense','Elementalist','Your burns, poisons, freezes, roots and stuns last 30% longer'],
thickskin:['Defense','Thick Skin','+12% max HP'],secondwind:['Defense','Second Wind','Once per fight, heal 30% when you drop below 20% HP'],
dodgemaster:['Defense','Dodge Master','Dash cooldown 35% shorter and a longer dodge window'],ironwill:['Defense','Iron Will','Burns, poison, slows and stuns on you last half as long'],
vampire:['Defense','Vampire','Heal 3% of all damage you deal'],
treasure:['Utility','Treasure Hunter','+25% coins from enemies and barrels'],quicklearner:['Utility','Quick Learner','+25% mastery gain'],
scholar:['Utility','Scholar','+15% XP'],seadog:['Utility','Sea Dog','Boat 15% faster and barrels give double coins'],lucky:['Utility','Lucky','+5% crit chance and better gacha odds']};
const PERK_SLOTS=4;
const pk=()=>{save.perk=save.perk||{learned:{},eq:[]};return save.perk};
const hasP=k=>{const p=save.perk;return!!(p&&p.eq&&p.eq.includes(k))};
const perkEarned=()=>Math.floor(save.lv/5)+STORY.filter(([t])=>save.boss[t]).length;
const perkAvail=()=>perkEarned()-Object.keys(pk().learned).length;

const FP={
flame:[['Burning Body','Enemies that hit you in melee catch fire'],['Hot Head','Potions heal 25% less']],
frost:[['Cold Blood','Immune to slows'],['Brittle','Take 15% more damage from fire attacks']],
gale:[['Light Feet','+12% movement speed'],['Featherweight','−10% max HP']],
venom:[['Toxic Blood','Immune to poison'],['Corrosive','Potions heal 25% less']],
quake:[['Steady','Can\'t be pulled, and stuns on you are halved'],['Heavy','Dash cooldown 40% longer']],
storm:[['Static','10% chance to stun enemies that hit you in melee'],['Restless','No HP regeneration out of combat']],
shadow:[['Night Stalker','Dashing makes nearby enemies lose track of you'],['Sun-shy','−15% damage on Sunken Sands']],
magma:[['Molten Core','Immune to burns, +20% damage on Ember Peak'],['Sinking Rock','Your boat sails 20% slower']],
bubble:[['Bouncy','15% chance to dodge a hit completely'],['Popped','−10% damage']],
bloom:[['Photosynthesis','Slowly regenerate HP, even in combat'],['Wilt','Take 20% more damage from fire attacks']],
echo:[['Sonar','Elites and buried treasure show on your minimap'],['Loud','Enemies notice you from much farther away']],
dune:[['Desert Born','+20% damage and speed on Sunken Sands'],['Thirsty','Potions heal 30% less']],
prism:[['Radiant','+10% crit chance'],['Glass','−15% max HP']],
orbit:[['Gravity Well','Enemies near you move 25% slower'],['Dense','−10% movement speed']],
chrono:[['Haste','Skill cooldowns 15% shorter'],['Borrowed Time','−20% max HP']],
celestial:[['Stellar','+20% XP'],['Fragile Star','Take 10% more damage']]};
const fp=id=>save.eq.fruit===id;
const fpHtml=id=>FP[id]?`<p class="fp"><span class="good">✔ ${esc(FP[id][0][0])}: ${esc(FP[id][0][1])}</span><span class="bad">✘ ${esc(FP[id][1][0])}: ${esc(FP[id][1][1])}</span></p>`:'';

/* ---------- multipliers ---------- */
const onIsl=i=>landAt(P.x,P.y)===IS[i];
function hpMul(){return(hasP('thickskin')?1.12:1)*(fp('gale')?.9:1)*(fp('prism')?.85:1)*(fp('chrono')?.8:1)*(fp('abyss')?.9:1)*(hasT('levscale')?1.1:1)}
function outMul(m,src){let k=1;const pr=m.hp/m.max;
 if(hasP('berserker')&&P.hp<maxHp()*.3)k*=1.25;if(hasP('firststrike')&&m.hp>=m.max)k*=1.5;if(hasP('executioner')&&pr<.25)k*=1.3;
 if(hasP('combomaster')&&src&&!src.sk&&P.m1n%3===0)k*=1.3;
 if(fp('shadow')&&onIsl(3))k*=.85;if(fp('magma')&&onIsl(4))k*=1.2;if(fp('bubble'))k*=.9;if(fp('dune')&&onIsl(3))k*=1.2;if(P.sail&&hasT('sharktooth'))k*=1.1;return k}
const critC=()=>.1+(hasP('lucky')?.05:0)+(fp('prism')?.1:0);
const potMul=()=>fp('flame')||fp('venom')?.75:fp('dune')?.7:fp('wolf')?.8:1;
const spdMul=()=>(fp('gale')?1.12:1)*(fp('orbit')?.9:1)*(fp('dune')&&onIsl(3)?1.2:1)*(fp('wolf')?1.08:1)*(P.form&&P.form.id==='wolf'?1.3:1)*(P.spinW?.75:1)*(P.tonic&&P.tonic.spd>0?1.25:1)*(P.dfBuff>0?1.1:1)*(fp('kitsune')?1.06:1)*(P.form&&P.form.id==='kitsune'?1.2:1);
const boatMul=()=>(hasP('seadog')?1.15:1)*(fp('magma')?.8:1)*(typeof curBoat==='function'?curBoat().sp:1);
const coinMul=()=>hasP('treasure')?1.25:1;
const xpMul=()=>(hasP('scholar')?1.15:1)*(fp('celestial')?1.2:1);
const dashMul=()=>(hasP('dodgemaster')?.65:1)*(fp('quake')?1.4:1)*(fp('dragon')?1.25:1);
const aggroR=()=>fp('echo')?460:290;
const gOdds=()=>hasP('lucky')||(P.tonic&&P.tonic.luck>0)?{common:55,rare:29,legendary:12.5,mythic:3.5}:GACHA_ODDS;
function inMul(eff){let k=fp('celestial')?1.1:1;if(eff&&eff.burn){if(fp('frost'))k*=1.15;if(fp('bloom'))k*=1.2}return k}
function adjEff(eff){if(!eff)return eff;const e={...eff};if(fp('frost'))delete e.slow;if(fp('venom'))delete e.poison;if(fp('magma'))delete e.burn;if(fp('quake')){delete e.pull;if(e.stun)e.stun*=.5}
 if(hasP('ironwill'))for(const k of['slow','poison','burn','root','stun'])if(e[k])e[k]*=.5;return e}
function scaleEff(eff,k){const e={...eff};for(const n of['burn','poison','frz','slow','stun','root','bubble'])if(e[n])e[n]*=k;return e}
function secondWind(){if(hasP('secondwind')&&!P.swUsed&&P.hp>0&&P.hp<maxHp()*.2){P.swUsed=1;P.hp+=maxHp()*.3;text(P.x,P.y-60,'Second Wind!','#7dff8a',18);burst(P.x,P.y,'#7dff8a',24);SFX.drink()}}
function onMeleeHit(m){if(P.dead)return;if(fp('flame')){m.burn={t:3,dps:Math.max(4,ITEMS.flame.b*dmgMul('flame')*.35)};burst(m.x,m.y,'#ff7a2a',8)}
 if(fp('storm')&&Math.random()<.1){m.stun=Math.max(m.stun||0,m.boss?.3:1);addFx({k:'spark',x:m.x,y:m.y,dur:.3});text(m.x,m.y-m.r-30,'Static!','#ffe14a',13)}}
function stagger(m,dmg){if(!(m.boss||m.isDragon)||m.dead)return;if((m.stgCd||0)>T)return;if(!m.stg0||T-m.stg0>3){m.stg0=T;m.stgD=0}m.stgD+=dmg;
 if(m.stgD>m.max*.08){m.stun=1.1;m.stgCd=T+7;m.stgD=0;m.pre=0;m.charge=0;m.hold=0;m.wind=0;m.pose=null;if(m.isDragon&&m.fly<.3){m.act=null}
  text(m.x,m.y-m.r-50,'STAGGERED!','#ffd23a',22);hitStop=Math.max(hitStop,.08);shake=Math.max(shake,8);addFx({k:'impact',x:m.x,y:m.y-10,s:m.r+20,col:'#ffd23a',dur:.3});elSfx('fist','ult')}}
function upPerks(dt){if(fp('bloom')&&inCombat()&&!P.dead&&P.hp<maxHp())P.hp=Math.min(maxHp(),P.hp+maxHp()*.005*dt)}
function perkHud(y){const a=perkAvail();if(a<=0)return y;const s=`+${a} perk point${a>1?'s':''} · press U`;g.font='800 12px Nunito,sans-serif';const w=g.measureText(s).width+20;g.fillStyle=`rgba(201,155,255,${.85+.15*Math.sin(T*4)})`;rr(10,y,w,22,11);g.fill();g.fillStyle='#1a0a30';g.textAlign='left';g.fillText(s,20,y+15);return y+28}
function sonarMap(mx,my,mr,sc){if(!fp('echo'))return;for(const m of mobs)if(m.elite&&!m.dead){const tx=mx+(m.x-P.x)*sc,ty=my+(m.y-P.y)*sc;if(D(tx,ty,mx,my)<mr-3)C(tx,ty,3,'#ffd23a')}
 for(const dg of DIGS)if(!save.dug[dg.id]){const tx=mx+(dg.x-P.x)*sc,ty=my+(dg.y-P.y)*sc;if(D(tx,ty,mx,my)<mr-3){g.strokeStyle='#ff6b5b';g.lineWidth=2;g.beginPath();g.moveTo(tx-3,ty-3);g.lineTo(tx+3,ty+3);g.moveTo(tx+3,ty-3);g.lineTo(tx-3,ty+3);g.stroke()}}}
function drawPStun(x,y){if(!(P.stun>0))return;for(let i=0;i<3;i++){const a=T*6+i*2.09;star(x+Math.cos(a)*14,y-34+Math.sin(a)*4,4,'#ffe14a')}}

/* ---------- more stuns & knockback on skills ---------- */
function addEff(id,si,ai,obj){const a=ITEMS[id].sk[si].a[ai],t=a.k==='multi'?a.act:a;for(const k in obj){if(k==='kb')t.kb=obj.kb;else{t.eff=t.eff||{};t.eff[k]=obj[k]}}}
addEff('combat',0,0,{stun:.6});addEff('cutlass',0,0,{kb:420});addEff('cutlass',1,0,{stun:.5});addEff('tidal',1,0,{stun:.5});addEff('iron',1,0,{stun:.4});
addEff('ember',1,0,{stun:.4});addEff('twin',1,0,{stun:.6});addEff('coral',1,0,{stun:.3});addEff('anchor',0,0,{stun:.6});addEff('flint',0,0,{kb:420});
addEff('blunder',0,0,{stun:.6});addEff('cannon',0,0,{stun:.3});addEff('cannon',1,0,{stun:1});addEff('quake',0,0,{stun:.6});addEff('magma',0,0,{stun:.4});
addEff('gale',1,0,{stun:.25});addEff('bubble',2,0,{kb:260});addEff('echo',0,0,{stun:.3});addEff('hook',1,0,{stun:.3});addEff('briar',1,0,{stun:.3});addEff('gauntlet',0,0,{stun:.5});

/* ---------- perks menu ---------- */
function showPerks(){if(inCombat()&&menu!=='perks'){combatDeny('perks');return}const p=pk(),av=perkAvail();
 const groups=['Offense','Defense','Utility'].map(gn=>`<h3>${gn}</h3>`+Object.entries(PERKS).filter(([,v])=>v[0]===gn).map(([k,v])=>{const l=p.learned[k],e=p.eq.includes(k);
  const btn=!l?`<button class="btn" data-c="learnPerk" data-v="${k}" ${av<1?'disabled':''}>Learn · 1 point</button>`:e?`<button class="btn alt" data-c="unPerk" data-v="${k}">Unequip</button>`:`<button class="btn" data-c="eqPerk" data-v="${k}" ${p.eq.length>=PERK_SLOTS?'disabled':''}>Equip</button>`;
  return`<div class="row${e?' on':''}"><div><b>${esc(v[1])}${e?' <span class="tag">Equipped</span>':''}</b><small>${esc(v[2])}</small></div>${btn}</div>`}).join('')).join('');
 open(`${tabs('perks')}<h2>Perks</h2><p>You have <b class="gold">${av} perk point${av===1?'':'s'}</b>. You earn one every 5 levels and one for each main boss you beat the first time. Equipped: <b class="gold">${p.eq.length} / ${PERK_SLOTS}</b>.</p>${groups}`,'perks')}
