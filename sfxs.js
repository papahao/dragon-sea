/* Dragon Sea — v132: real recorded sound effects (Kenney.nl, CC0 public domain) layered into the sound engine.
   Sounds that the packs don't have (explosions, guns, water, weather, monsters) stay generated, with a real impact layered in. */
const SMPL={files:{punch_medium:4,punch_heavy:4,metal_light:4,metal_heavy:4,plate_heavy:4,soft_medium:4,wood_heavy:4,mining:4,glass_light:4,step_grass:5,step_wood:5,step_snow:5,step_concrete:5,
 coin:2,creak:3,draw:3,door:2,latch:1,mclick:1,slice:2,cloth:4,leather:2,chop:1,page:1,click:5,select:3,confirm:4,error:2,open:1,close:1,drop:2,phaser:3,zap:2,power:4,laser:3,hitj:3,pizz:3,steel:3},buf:{},loading:0,ready:0};
function smpLoad(){if(SMPL.loading||typeof AC==='undefined'||!AC)return;SMPL.loading=1;const list=[];for(const k in SMPL.files)for(let i=0;i<SMPL.files[k];i++)list.push([k,i]);let n=0;
 const next=()=>{const it=list.shift();if(!it){SMPL.ready=1;return}const[k,i]=it;fetch('sfx/'+k+i+'.mp3').then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(a=>new Promise((res,rej)=>AC.decodeAudioData(a,res,rej))).then(b=>{(SMPL.buf[k]=SMPL.buf[k]||[]).push(b)}).catch(()=>{}).finally(()=>{n++;setTimeout(next,n%6?0:30)})};for(let j=0;j<4;j++)next()}
/* play a recorded sound: returns false if it isn't loaded yet (then the old sound plays instead) */
function smp(k,v,rate,at,wet){try{const L2=SMPL.buf[k];if(!L2||!L2.length||!AC||!SND.bus)return false;const b=L2[Math.floor(Math.random()*L2.length)],t=AC.currentTime+(at||0),s=AC.createBufferSource();s.buffer=b;s.playbackRate.value=(rate||1)*(.94+Math.random()*.12);
 const gn=AC.createGain();gn._sfx2=1;const duel=typeof MP!=='undefined'&&MP.duel?.6:1;gn.gain.value=(v||.5)*sv()*duel;s._sfx2=1;s.connect(gn);gn.connect(SND.bus);if(wet&&SND.rev){const w=AC.createGain();w._sfx2=1;w.gain.value=wet;gn.connect(w);w.connect(SND.rev)}s.start(t);return true}catch(e){return false}}
{const _si=sndInit;sndInit=function(){const r=_si.apply(this,arguments);try{smpLoad()}catch(e){}return r}}
['pointerdown','keydown','touchstart'].forEach(ev=>addEventListener(ev,()=>{try{sndInit();smpLoad()}catch(e){}},{once:true,passive:true}));
/* layer real sounds onto the existing ones */
{const O=Object.assign({},S2),has=k=>SMPL.buf[k]&&SMPL.buf[k].length;
 S2.thud=function(k){if(has('punch_medium')){smp((k||1)<.9?'punch_heavy':'punch_medium',.55);return}return O.thud.apply(this,arguments)};
 S2.crunch=function(){if(has('plate_heavy')){smp('plate_heavy',.4,.9);smp('punch_heavy',.35,.8);return}return O.crunch.apply(this,arguments)};
 S2.shing=function(){if(has('metal_light')){smp('metal_light',.32,1.15,0,.15);return}return O.shing.apply(this,arguments)};
 S2.swoosh=function(r){O.swoosh.apply(this,arguments);if(has('cloth')&&Math.random()<.6)smp('cloth',.25,1.3)};
 S2.gun=function(big){O.gun.apply(this,arguments);smp('mclick',.25,big?.8:1.1)};
 S2.boom=function(){O.boom.apply(this,arguments);smp('plate_heavy',.45,.6);smp('wood_heavy',.3,.7,.02)};
 S2.crash=function(){O.crash&&O.crash.apply(this,arguments);smp('wood_heavy',.55,.9)};
 S2.hurt=function(){O.hurt.apply(this,arguments);smp('soft_medium',.45,.9)};
 S2.click=function(){if(has('click')){smp('click',.4);return}return O.click.apply(this,arguments)};
 S2.chest=function(){if(has('creak')){smp('creak',.5);smp('latch',.4,1,.05);return}return O.chest.apply(this,arguments)};
 S2.lvl=function(){if(has('steel')){smp('steel',.5,1,0,.3);return}return O.lvl.apply(this,arguments)};
 S2.quest=function(){if(has('pizz')){smp('pizz',.5,1,0,.25);return}return O.quest.apply(this,arguments)};
 S2.pickup=function(){if(has('leather')){smp('leather',.4,1.1);return}return O.pickup.apply(this,arguments)};
 S2.step=function(grass){const I=typeof landAt==='function'?landAt(P.x,P.y):null,nm=I&&(I.name||''),snow=/frost|snow|ice|glacier|yeti/i.test(nm),k=P.sail?null:snow?'step_snow':/dock|wood|ship|castle|ring/i.test(nm)?'step_wood':grass?'step_grass':'step_concrete';
  if(k&&has(k)){smp(k,.18,1);return}return O.step.apply(this,arguments)};
 S2.magic=function(){O.magic.apply(this,arguments);smp('phaser',.15,1.2)};
 S2.zap=function(){O.zap.apply(this,arguments);smp('zap',.2,1)};
 S2.ice=function(){O.ice.apply(this,arguments);smp('glass_light',.3,1.2)};
 S2.earth=function(){O.earth.apply(this,arguments);smp('mining',.35,.8)};
 S2.dash=function(){O.dash.apply(this,arguments);smp('cloth',.3,1.4)};
 S2.charge=function(){O.charge.apply(this,arguments);smp('power',.2,1)}}
/* SFX names that call S2 by reference keep working; also hook the ones that point at their own beeps */
{const one=(k,f)=>{if(SFX[k]){const o=SFX[k];SFX[k]=function(){if(!f())o.apply(this,arguments)}}};
 one('error',()=>smp('error',.4));one('open',()=>smp('open',.35));one('close',()=>smp('close',.35))}
/* v136: snappy, punchy "pow" when enemies get hit (in the style of classic action-game hit sounds) */
let HITX=0;
function bloxHit(kind,big){const d=typeof MP!=='undefined'&&MP.duel?.6:1;
 if(!smp(big?'punch_heavy':'punch_medium',big?.5:.42,big?1.05:1.28))nz({type:'lowpass',f0:1400,f1:200,d:.08,v:.35*d});
 nz({type:'highpass',f0:2400,d:.04,v:.2*d});os({type:'sine',f0:big?150:190,f1:60,d:big?.12:.07,v:(big?.32:.24)*d});
 if(kind==='sword')smp('metal_light',.16,1.5);else if(kind==='gun')nz({f0:3200,f1:1500,d:.05,v:.12*d,q:2})}
{const O2={thud:S2.thud,shing:S2.shing};S2.thud=function(k){if(HITX){bloxHit(HITX.kind,HITX.big);return}return O2.thud.apply(this,arguments)};S2.shing=function(){if(HITX){bloxHit('sword',HITX.big);return}return O2.shing.apply(this,arguments)}}
{const _dd=dealDmg;dealDmg=function(m,dmg,a,kb,eff,src){const it=src&&src.id&&ITEMS[src.id];HITX={kind:it&&it.type,big:m&&m.max?dmg>=m.max*.06:false};try{return _dd.apply(this,arguments)}finally{HITX=0}}}
