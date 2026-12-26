/* Dragon Sea — v112: new sound engine (all sounds are made live, no audio files) */
const SND={bus:null,soft:null,rev:null,nb:null,last:{},amb:null,ambVol:(()=>{try{const v=localStorage.getItem('dragonSea.amb');return v===null?.6:+v}catch(e){return .6}})()};
function sndInit(){if(SND.bus||!AC||SND.ini)return;SND.ini=1;try{const c=AC;
  const comp=c.createDynamicsCompressor();comp._sfx2=1;comp.threshold.value=-14;comp.knee.value=10;comp.ratio.value=4;comp.attack.value=.003;comp.release.value=.2;comp.connect(c.destination);
  const bus=c.createGain();bus.gain.value=1;bus.connect(comp);bus._sfx2=1;
  const len=c.sampleRate*1.6|0,ir=c.createBuffer(2,len,c.sampleRate);for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.6)}
  const rev=c.createConvolver();rev.buffer=ir;const rg=c.createGain();rg.gain.value=.22;rev.connect(rg).connect(comp);rev._sfx2=1;rg._sfx2=1;
  const soft=c.createBiquadFilter();soft.type='lowpass';soft.frequency.value=2400;soft.Q.value=.5;const sg=c.createGain();sg.gain.value=.38;soft.connect(sg).connect(comp);soft._sfx2=1;sg._sfx2=1;
  const nb=c.createBuffer(1,c.sampleRate*2,c.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
  SND.bus=bus;SND.rev=rev;SND.soft=soft;SND.nb=nb;ambStart()}catch(e){console.warn('snd',e)}SND.ini=0}
/* old beeps are softened so they blend in */
{const _c=AudioNode.prototype.connect;AudioNode.prototype.connect=function(d,...a){try{if(AC&&d===AC.destination&&!this._sfx2){sndInit();if(SND.soft)return _c.call(this,SND.soft,...a)}}catch(e){}return _c.call(this,d,...a)}}
const sv=()=>(typeof GVOL==='number'?GVOL:1)*(typeof GHOST!=='undefined'&&GHOST?.45:1);
function gate(k,ms){const n=performance.now();if(SND.last[k]&&n-SND.last[k]<ms)return false;SND.last[k]=n;return true}
function mkOut(vol,wet,t){const c=AC,g=c.createGain();g._sfx2=1;g.gain.value=0;g.connect(SND.bus);if(wet){const w=c.createGain();w._sfx2=1;w.gain.value=wet;g.connect(w);w.connect(SND.rev)}return g}
function envG(g,t,a,peak,d){g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)}
function nz(o){if(!AC||!SND.bus)return;const c=AC,t=c.currentTime+(o.at||0),s=c.createBufferSource();s.buffer=SND.nb;s.loop=true;s.playbackRate.value=o.rate||1;const f=c.createBiquadFilter();f.type=o.type||'bandpass';f.Q.value=o.q||1;f.frequency.setValueAtTime(o.f0||1000,t);if(o.f1)f.frequency.exponentialRampToValueAtTime(Math.max(30,o.f1),t+(o.a||.005)+(o.d||.2));
 const g=mkOut(0,o.wet||0,t);envG(g,t,o.a||.005,(o.v||.3)*sv(),o.d||.2);s.connect(f).connect(g);s.start(t,Math.random()*1.5);s.stop(t+(o.a||.005)+(o.d||.2)+.05)}
function os(o){if(!AC||!SND.bus)return;const c=AC,t=c.currentTime+(o.at||0),x=c.createOscillator();x.type=o.type||'sine';x.frequency.setValueAtTime(o.f0||440,t);if(o.f1)x.frequency.exponentialRampToValueAtTime(Math.max(20,o.f1),t+(o.a||.005)+(o.d||.2));if(o.det)x.detune.value=o.det;
 let node=x;if(o.lp){const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=o.lp;x.connect(f);node=f}const g=mkOut(0,o.wet||0,t);envG(g,t,o.a||.005,(o.v||.2)*sv(),o.d||.2);node.connect(g);x.start(t);x.stop(t+(o.a||.005)+(o.d||.2)+.05)}
function bell(f,at,v,d){os({f0:f,v:v,d:d||.5,at,wet:.4});os({f0:f*2.76,v:v*.35,d:(d||.5)*.6,at,wet:.4});os({f0:f*5.4,v:v*.15,d:(d||.5)*.35,at})}
/* ---------- the sound library ---------- */
const S2={
 swoosh:(p=1)=>{nz({type:'bandpass',f0:600*p,f1:3200*p,q:1.4,a:.02,d:.14,v:.32})},
 shing:()=>{nz({type:'highpass',f0:4000,q:.7,d:.08,v:.12});bell(1800+Math.random()*300,0,.06,.25)},
 thud:(p=1)=>{os({f0:140*p,f1:50,d:.16,v:.5});nz({type:'lowpass',f0:900,d:.06,v:.25})},
 crunch:()=>{nz({type:'lowpass',f0:2200,f1:300,d:.12,v:.35});os({f0:90,f1:40,d:.2,v:.45})},
 gun:(big)=>{nz({type:'lowpass',f0:big?2400:5000,f1:big?200:600,d:big?.35:.16,v:big?.6:.45,wet:.25});os({f0:big?90:160,f1:40,d:big?.4:.14,v:big?.6:.35});nz({type:'highpass',f0:5000,d:.03,v:.2})},
 boom:(s=1)=>{nz({type:'lowpass',f0:1800,f1:90,a:.005,d:.9*s,v:.7,wet:.35});os({f0:70,f1:28,d:1*s,v:.75});nz({type:'bandpass',f0:300,q:.6,d:.5*s,v:.3,at:.05})},
 fire:()=>{nz({type:'bandpass',f0:500,f1:1800,q:.6,a:.05,d:.45,v:.4,wet:.2});for(let i=0;i<5;i++)nz({type:'highpass',f0:3000,d:.02,v:.12,at:Math.random()*.4})},
 water:()=>{nz({type:'lowpass',f0:1400,f1:400,a:.01,d:.35,v:.4,wet:.2});for(let i=0;i<4;i++)os({f0:600+Math.random()*900,f1:1400+Math.random()*900,d:.06,v:.06,at:i*.05+Math.random()*.05})},
 ice:()=>{nz({type:'highpass',f0:3500,d:.12,v:.25});bell(2200,0,.07,.3);bell(3100,.04,.05,.25);nz({type:'bandpass',f0:1200,q:4,d:.08,v:.2,at:.02})},
 zap:()=>{nz({type:'highpass',f0:2500,d:.07,v:.45});for(let i=0;i<3;i++)os({type:'sawtooth',f0:1800-i*400,f1:120,d:.08,v:.12,at:i*.03});nz({type:'lowpass',f0:600,f1:80,d:.8,v:.35,at:.08,wet:.4})},
 wind:()=>{nz({type:'bandpass',f0:300,f1:1600,q:2,a:.08,d:.4,v:.35,wet:.2})},
 dark:()=>{os({type:'sawtooth',f0:90,f1:55,a:.05,d:.6,v:.22,lp:500,wet:.4});os({type:'sawtooth',f0:91.5,f1:54,a:.05,d:.6,v:.18,lp:500});nz({type:'lowpass',f0:400,d:.4,v:.2})},
 light:()=>{for(let i=0;i<4;i++)bell(880*[1,1.25,1.5,2][i],i*.04,.06,.6);nz({type:'highpass',f0:6000,a:.05,d:.3,v:.12,wet:.5})},
 space:()=>{os({f0:220,f1:880,a:.05,d:.5,v:.12,wet:.6});os({f0:330,f1:1320,a:.05,d:.5,v:.08,wet:.6});nz({type:'bandpass',f0:2000,q:3,a:.1,d:.4,v:.1,wet:.6})},
 earth:()=>{nz({type:'lowpass',f0:500,f1:80,d:.5,v:.55});os({f0:60,f1:30,d:.5,v:.5});for(let i=0;i<4;i++)nz({type:'bandpass',f0:800,q:2,d:.04,v:.15,at:.05+i*.06})},
 magic:()=>{os({type:'triangle',f0:500,f1:1400,a:.02,d:.3,v:.15,wet:.4});nz({type:'bandpass',f0:2500,q:2,a:.02,d:.25,v:.12,wet:.4})},
 dash:()=>{nz({type:'bandpass',f0:400,f1:2600,q:1,a:.02,d:.18,v:.35});nz({type:'highpass',f0:3000,d:.05,v:.08,at:.12})},
 hurt:()=>{os({type:'sawtooth',f0:260,f1:150,d:.16,v:.12,lp:1200});nz({type:'lowpass',f0:800,d:.1,v:.25})},
 poof:()=>{nz({type:'bandpass',f0:900,f1:300,q:.8,d:.25,v:.3});os({f0:300,f1:120,d:.15,v:.12})},
 crash:()=>{S2.boom(1.4);for(let i=0;i<6;i++)nz({type:'bandpass',f0:1500+Math.random()*2500,q:3,d:.15,v:.18,at:.1+i*.08,wet:.3})},
 roar:()=>{if(!AC||!SND.bus)return;const c=AC,t=c.currentTime;for(const det of[-14,0,11]){const x=c.createOscillator();x.type='sawtooth';x.frequency.setValueAtTime(95,t);x.frequency.linearRampToValueAtTime(120,t+.3);x.frequency.exponentialRampToValueAtTime(60,t+1.2);x.detune.value=det;
   const f=c.createBiquadFilter();f.type='bandpass';f.Q.value=3;f.frequency.setValueAtTime(500,t);f.frequency.linearRampToValueAtTime(900,t+.35);f.frequency.exponentialRampToValueAtTime(300,t+1.2);const lfo=c.createOscillator(),lg=c.createGain();lfo.frequency.value=28;lg.gain.value=18;lfo.connect(lg).connect(x.frequency);
   const g=mkOut(0,.35,t);envG(g,t,.12,.2*sv(),1.1);x.connect(f).connect(g);x.start(t);lfo.start(t);x.stop(t+1.4);lfo.stop(t+1.4)}nz({type:'lowpass',f0:700,f1:200,a:.1,d:1,v:.25})},
 rumble:()=>{os({f0:45,f1:35,a:.3,d:1.4,v:.5});nz({type:'lowpass',f0:200,a:.3,d:1.4,v:.35})},
 charge:()=>{os({type:'sawtooth',f0:120,f1:900,a:.4,d:.4,v:.12,lp:2000,wet:.4});nz({type:'bandpass',f0:300,f1:3000,q:2,a:.6,d:.2,v:.2,wet:.4})},
 coin:()=>{const f=1900+Math.random()*250;bell(f,0,.07,.25);bell(f*1.5,.05,.05,.3)},
 buy:()=>{nz({type:'bandpass',f0:2500,q:3,d:.06,v:.15});bell(1568,.03,.08,.3);bell(2093,.09,.08,.45);bell(2637,.15,.06,.5)},
 lvl:()=>{[523,659,784,1047].forEach((f,i)=>{os({type:'triangle',f0:f,d:.6,v:.12,at:i*.09,wet:.5});os({f0:f*2,d:.4,v:.04,at:i*.09,wet:.5})});nz({type:'highpass',f0:7000,a:.2,d:.6,v:.08,wet:.6,at:.2})},
 quest:()=>{[392,523,659].forEach((f,i)=>os({type:'triangle',f0:f,d:.35,v:.11,at:i*.1,wet:.4}));os({type:'triangle',f0:784,d:.7,v:.12,at:.3,wet:.5})},
 click:()=>{nz({type:'bandpass',f0:2500,q:4,d:.025,v:.12});os({f0:900,f1:600,d:.03,v:.04})},
 drink:()=>{for(let i=0;i<3;i++){os({f0:300+i*40,f1:200,d:.09,v:.1,at:i*.13});nz({type:'lowpass',f0:600,d:.08,v:.12,at:i*.13})}bell(1200,.42,.05,.4)},
 eat:()=>{for(let i=0;i<3;i++)nz({type:'bandpass',f0:1800,q:2,d:.05,v:.2,at:i*.11});[440,554,659,880].forEach((f,i)=>os({type:'triangle',f0:f,d:.3,v:.08,at:.35+i*.06,wet:.5}))},
 pickup:()=>{bell(1320,0,.06,.25);bell(1760,.06,.05,.3)},
 chest:()=>{os({type:'sawtooth',f0:180,f1:120,a:.1,d:.5,v:.06,lp:900});for(let i=0;i<4;i++)nz({type:'bandpass',f0:700,q:6,d:.05,v:.1,at:.1+i*.12});[1047,1319,1568,2093].forEach((f,i)=>bell(f,.95+i*.06,.06,.5))},
 splash:()=>{nz({type:'lowpass',f0:2000,f1:400,d:.3,v:.1})},
 step:(grass)=>{nz({type:grass?'highpass':'bandpass',f0:grass?2500:900,q:grass?.5:1.2,d:.05,v:grass?.03:.04})}};
/* element of a fruit/weapon → its sound */
const ELS={fire:'fire',flame:'fire',magma:'fire',lava:'fire',sun:'light',water:'water',ice:'ice',frost:'ice',snow:'ice',lightning:'zap',thunder:'zap',storm:'zap',wind:'wind',air:'wind',dark:'dark',shadow:'dark',void:'dark',light:'light',holy:'light',star:'space',space:'space',cosmic:'space',gravity:'space',earth:'earth',sand:'earth',rock:'earth',quake:'earth',poison:'magic',venom:'magic',nature:'magic',bubble:'water',bloom:'magic',echo:'space',dune:'earth',prism:'light',orbit:'space',chrono:'space',celestial:'light',abyss:'dark',wild:'earth',dragon:'fire',kitsune:'magic',phoenix:'fire',infinity:'space'};
function sndFor(it){if(!it)return null;const el=String(it.el||'').toLowerCase();if(ELS[el])return ELS[el];const k=Object.keys(ELS).find(k=>it.name&&it.name.toLowerCase().includes(k));return k?ELS[k]:null}
/* ---------- hook the sounds into the game ---------- */
Object.assign(SFX,{roar:()=>{if(gate('roar',400))S2.roar()},boom:()=>{if(gate('boom',120))S2.boom()},zap:()=>{if(gate('zap',100))S2.zap()},dash:()=>{if(gate('dash',80))S2.dash()},coin:()=>{if(gate('coin',60))S2.coin()},buy:()=>{if(gate('buy',150))S2.buy()},
 lvl:()=>{if(gate('lvl',500))S2.lvl()},quest:()=>{if(gate('quest',300))S2.quest()},drink:()=>{if(gate('drink',300))S2.drink()},hurt:()=>{if(gate('hurt',150))S2.hurt()},hit:()=>{if(gate('hit',50))S2.thud()},swing:()=>{if(gate('sw',60))S2.swoosh()},punch:()=>{if(gate('pu',60))S2.thud()},skill:()=>{if(gate('sk',100))S2.magic()},chest:()=>S2.chest()});
{const _m1=useM1;useM1=function(){const a0=P.atkT;const r=_m1.apply(this,arguments);try{if(P.atkT>(a0||0)||P.atkT>0&&a0<=0){sndInit();const it=ITEMS[curItem()],ty=it&&it.type;if(ty==='fruit'&&typeof FSND!=='undefined'&&FSND[curItem()])return r;
  if(ty==='gun'){if(gate('m1',70))S2.gun(it.b>=24)}else if(ty==='sword'){if(gate('m1',70))S2.swoosh(.9+Math.random()*.25)}else if(ty==='fruit'){const k=sndFor(it);if(gate('m1',90))(k&&S2[k]?()=>{S2.swoosh(.7);if(Math.random()<.5)S2[k]()}:()=>S2.magic())()}else if(gate('m1',70))S2.swoosh(.7)}}catch(e){}return r}}
{const _us=useSkill;useSkill=function(i){const c0=JSON.stringify(P.cd||{});const r=_us.apply(this,arguments);try{if(JSON.stringify(P.cd||{})!==c0&&gate('cast',80)){sndInit();const it=ITEMS[curItem()],k=sndFor(it);if(it&&it.type==='fruit'&&typeof FSND!=='undefined'&&FSND[curItem()])return r;if(it&&it.type==='gun'){S2.gun(1);if(k&&S2[k])S2[k]()}else if(it&&it.type==='sword'){S2.swoosh(1.2);S2.shing();if(k&&S2[k]&&it.rar==='mythic')S2[k]()}else if(it&&it.type==='style'){S2.swoosh(.8);S2.thud(.8);if(k&&S2[k])S2[k]()}else if(k&&S2[k])S2[k]();else if(0){S2.swoosh(.8);S2.thud(.8)}else S2.magic()}}catch(e){}return r}}
{const _dd=dealDmg;dealDmg=function(m,dmg,a,kb,eff,src){const h0=m&&m.hp,alive=m&&!m.dead;const r=_dd.apply(this,arguments);try{if(m&&h0>m.hp&&!(src&&src.co)){const it=src&&src.id&&ITEMS[src.id];const big=(h0-m.hp)>=m.max*.06;
   if(gate('hit',45)){if(it&&it.type==='sword')S2.shing();else if(it&&it.type==='gun')S2.thud(1.3);else S2.thud(big?.8:1)}if(big&&gate('crunch',120))S2.crunch();
   if(alive&&m.dead){if((m.boss||m.cdem)&&gate('crash',500))S2.crash();else if(gate('poof',60))S2.poof()}}}catch(e){}return r}}
{const _hp=hurtP;hurtP=function(){const h0=P.hp;const r=_hp.apply(this,arguments);try{if(P.hp<h0&&gate('hurt',180))S2.hurt()}catch(e){}return r}}
{const _ef=eatFruit;eatFruit=function(){const r=_ef.apply(this,arguments);try{S2.eat()}catch(e){}return r}}
if(typeof lcStart==='function'){const _ls=lcStart;lcStart=function(){try{S2.charge()}catch(e){}return _ls.apply(this,arguments)}}
if(typeof lcEnd==='function'){const _le=lcEnd;lcEnd=function(){try{S2.boom(1.2)}catch(e){}return _le.apply(this,arguments)}}
document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('button,.btn');if(b&&gate('click',40)){au();sndInit();S2.click()}},true);
addEventListener('keydown',()=>{au();sndInit()},{once:true});addEventListener('pointerdown',()=>{au();sndInit()},{once:true});
/* rage phase warning + sea splash + footsteps */
let sndStepT=0,sndSplT=0;
{const _uf=upFx;upFx=function(dt){_uf.apply(this,arguments);if(!SND.bus||!gameOn)return;
  for(const m of mobs){if(m.b3p2&&!m.sndP2){m.sndP2=1;if(vis(m.x,m.y,300))S2.rumble()}}
  if(P.sail){const s=Math.hypot(boat.vx||0,boat.vy||0);sndSplT-=dt;if(s>120&&sndSplT<=0){sndSplT=R(.35,.7);S2.splash()}}
  else if(P.moving&&!P.dash&&!(P.z>0)){sndStepT-=dt;if(sndStepT<=0){sndStepT=.32;const I=landAt(P.x,P.y);if(I){const grass=typeof p2inG==='function'&&I.S&&p2inG(I,P.x,P.y,.86);S2.step(grass)}}}
  ambUpdate(dt)}}
/* ---------- world sounds: waves, wind, rain, birds, crickets ---------- */
function ambLoop(type,f,q){const c=AC,s=c.createBufferSource();s.buffer=SND.nb;s.loop=true;const fl=c.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;const g=c.createGain();g.gain.value=0;g._sfx2=1;s.connect(fl).connect(g).connect(SND.bus);s.start();return{g,fl}}
function ambStart(){if(SND.amb||!AC)return;try{SND.amb={sea:ambLoop('lowpass',500,.7),wind:ambLoop('bandpass',600,1.5),rain:ambLoop('highpass',2500,.4),birdT:3,crT:1}}catch(e){}}
function ambSet(n,v,f){const A=SND.amb[n];if(!A)return;const t=AC.currentTime;A.g.gain.setTargetAtTime(Math.max(0,v),t,.8);if(f)A.fl.frequency.setTargetAtTime(f,t,.8)}
function ambUpdate(dt){if(!SND.amb||!AC)return;const k=SND.ambVol*(typeof GVOL==='number'?GVOL:1),T2=T;const onLand=landAt(P.x,P.y),nearShore=!onLand||landAt(P.x,P.y)&&!landAt(P.x,P.y,.8);
 const swell=.5+.5*Math.sin(T2*.45)+.2*Math.sin(T2*1.3);ambSet('sea',k*(P.sail?.06:nearShore?.035:.014)*(.6+.4*swell),300+swell*500);
 ambSet('wind',k*(P.sail?.025:.008)*(.7+.3*Math.sin(T2*.3)),500+300*Math.sin(T2*.2));
 const wx=typeof WXC!=='undefined'?WXC:'clear',rr=(wx==='rain'?.014:wx==='storm'?.024:0)*k;ambSet('rain',rr,2600);
 const night=nightAmt();SND.amb.birdT-=dt;if(SND.amb.birdT<=0){SND.amb.birdT=R(3,8);if(onLand&&night<.35&&k>0){const b=Math.random();if(b<.6){const f=2600+Math.random()*1400;for(let i=0;i<3;i++)os({f0:f,f1:f*1.3,d:.06,v:.018*k,at:i*.09})}else{os({type:'triangle',f0:900,f1:1400,d:.18,v:.018*k});os({type:'triangle',f0:1400,f1:900,d:.22,v:.018*k,at:.2})}}}
 SND.amb.crT-=dt;if(SND.amb.crT<=0){SND.amb.crT=R(.8,2);if(onLand&&night>.5&&k>0){for(let i=0;i<4;i++)os({f0:4200,d:.025,v:.009*k,at:i*.05})}}}
/* settings: world sounds slider */
{const _ss=showSettings;showSettings=function(){_ss.apply(this,arguments);try{const v=Math.round(SND.ambVol*100);const h=`<div class="row"><div><b>${L('World sounds','環境音效')}</b><small>${L('Waves, wind, rain, birds and crickets','海浪、風、雨、鳥和蟋蟀')}</small></div><input type="range" min="0" max="100" value="${v}" id="ambR" style="width:140px"></div>`;
  const a=pn.querySelector('.acts');if(a)a.insertAdjacentHTML('beforebegin',h);else pn.insertAdjacentHTML('beforeend',h);const r=document.getElementById('ambR');if(r)r.addEventListener('input',()=>{SND.ambVol=r.value/100;try{localStorage.setItem('dragonSea.amb',SND.ambVol)}catch(e){}})}catch(e){}}}
