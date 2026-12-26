/* Dragon Sea — v50: day & night, weather, world events */
/* ---------- clock: real time, so everyone (and every friend's world) shares it ---------- */
const DAYLEN=960;
const dayT=()=>(Date.now()/1000+(ADM&&ADM.tOff||0))%DAYLEN;
function nightAmt(){const t=dayT();if(t<540)return 0;if(t<600)return(t-540)/60;if(t<900)return 1;return 1-(t-900)/60}
const isNight=()=>nightAmt()>.6;
const duskAmt=()=>{const t=dayT();return t>=530&&t<620?Math.sin((t-530)/90*Math.PI):t>=890&&t<960?Math.sin((t-890)/70*Math.PI)*.6:0};
/* ---------- weather: changes every 4 minutes, picked from the clock ---------- */
const WXN={clear:['☀️','Clear'],rain:['🌧️','Rain'],fog:['🌫️','Fog'],storm:['⛈️','Thunderstorm']};
function wxNow(){const slot=Math.floor((Date.now()/1000+(ADM&&ADM.tOff||0))/240)+(ADM&&ADM.wxOff||0);let h=slot*2654435761%4294967296;h=(h^(h>>>13))*1274126177%4294967296;const r=(h>>>0)/4294967296;return r<.5?'clear':r<.72?'rain':r<.86?'fog':'storm'}
let WXC='clear',WXI=0,wlT=6,wlF=0;const WP=[];
const fxOn=()=>!save||!save.fxOff;
/* ---------- world events ---------- */
let EV=null;const WISPS=[],METS=[];let evT=180,wispT=5;
const nearTown=()=>{let best=null,bd=1e9;for(const I of IS){if(I.raid||!I.npc||!I.npc.length||I.min>save.lv+6)continue;const d=D(P.x,P.y,I.c[0],I.c[1]);if(d<bd){bd=d;best=I}}return bd<5000?best:null};
function evMobs(n){const pool=Object.keys(EN).filter(t=>{const e=EN[t];return!e.boss&&!e.sea&&!e.world&&!e.duel&&!e.title&&e.lv<=save.lv+2&&e.lv>=Math.max(1,save.lv-10)});if(!pool.length)return[];return Array.from({length:n},()=>pick(pool))}
function evStart(k){if(EV)evEnd(0);const lv=save.lv;
 if(k==='invasion'){const I=nearTown();if(!I)return false;const n0=npcs.find(n=>n.I===I)||{x:I.c[0],y:I.c[1]};const ts=evMobs(6+Math.min(4,lv/15|0));if(!ts.length)return false;const ms=[];
  for(const t of ts){let x=n0.x,y=n0.y;for(let i=0;i<30;i++){const a=R(0,6.28),r=R(150,420);x=n0.x+Math.cos(a)*r;y=n0.y+Math.sin(a)*r;if(walk(x,y))break}const m=mk(t,x,y,I.id,Math.random()<.25);m.temp=1;m.evm=1;m.aggro=1;m.n='Raider '+m.n;mobs.push(m);ms.push(m)}
  EV={k,x:n0.x,y:n0.y,left:240,ms,I,name:'Pirate invasion'};banner('🏴‍☠️ Pirate invasion!','Raiders are attacking '+I.name+'! Defeat them all');}
 else if(k==='meteor'){const I=landAt(P.x,P.y)||nearTown();if(!I)return false;EV={k,x:I.c[0],y:I.c[1],left:45,n:0,I,name:'Meteor shower',dropT:1};banner('☄️ Meteor shower!','Meteors are falling on '+I.name+' — grab the glowing rocks')}
 else if(k==='kraken'){let s=null;for(let i=0;i<80;i++){const a=R(0,6.28),r=R(1400,2400),x=P.x+Math.cos(a)*r,y=P.y+Math.sin(a)*r;if(water(x,y)&&distLand(x,y)>700){s={x,y};break}}if(!s)return false;EV={k,x:s.x,y:s.y,left:200,name:'Giant Sea Beast'};banner('🦑 A Giant Sea Beast rises!','Sail to the marker on your mini map and defeat it')}
 else if(k==='goblin'){const I=landAt(P.x,P.y)||nearTown();if(!I)return false;const ts=evMobs(1);if(!ts.length)return false;let x=I.c[0],y=I.c[1];for(let i=0;i<40;i++){const a=R(0,6.28),r=R(200,600);x=P.x+Math.cos(a)*r;y=P.y+Math.sin(a)*r;if(walk(x,y)&&landAt(x,y)===I)break}
  const m=mk(ts[0],x,y,I.id,0);const hp=Math.round(ehp(lv)*2.5);Object.assign(m,{temp:1,evm:1,gob:1,n:'Treasure Goblin',hp,max:hp,dmg:0,spd:0,lv,r:18});mobs.push(m);EV={k,x,y,left:45,m,I,name:'Treasure Goblin'};banner('💰 Treasure Goblin!','A thief with a sack of coins is on '+I.name+' — catch him before he escapes!')}
 else if(k==='blood'){EV={k,x:P.x,y:P.y,left:120,name:'Blood Moon'};banner('🌕 Blood Moon!','Enemies hit harder — but drop double loot for 2 minutes');tone(55,2.5,'sawtooth',.06,-10)}
 else return false;SFX.quest&&SFX.quest();notify('🌍',EV.name+' started','#ffd23a');return true}
function evEnd(win,why){const e=EV;if(!e)return;EV=null;const lv=save.lv;
 if(e.ms)for(const m of e.ms)if(!m.dead){m.dead=1}if(e.m&&!e.m.dead)e.m.dead=1;METS.length=0;
 if(win){let c=0;if(e.k==='invasion'){c=3000*lv;gain(Math.round(need(lv)*.4));potAdd(1)}else if(e.k==='kraken'){c=4000*lv;gain(Math.round(need(lv)*.5));save.scales=(save.scales||0)+1}else if(e.k==='goblin'){c=5000*lv}
  if(c){save.coins+=c;banner('🎉 '+e.name+' cleared!','+'+c.toLocaleString()+' coins'+(e.k==='invasion'?' · XP · 1 potion':e.k==='kraken'?' · XP · 1 Dragon Scale':''))}dlInit();save.st2.ev=(save.st2.ev||0)+1;dq('event');store()}
 else if(why)notify('🌍',why,'#ff8a7a')}
function evTick(dt){const e=EV;
 if(!e){if(!gameOn||cine||arena||(typeof RAID!=='undefined'&&RAID)||save.lv<3||P.dead||(ADM&&ADM.noEv))return;evT-=dt;if(evT>0)return;evT=R(360,600);
  const opts=isNight()&&Math.random()<.35?['blood']:P.sail?['kraken','kraken','meteor']:['invasion','invasion','meteor','goblin','kraken'];for(const k of opts.sort(()=>Math.random()-.5))if(evStart(k))break;return}
 e.left-=dt;
 if(e.k==='invasion'){if(e.ms.every(m=>m.dead))return evEnd(1);if(e.left<=0)evEnd(0,'The raiders got away with the loot')}
 else if(e.k==='meteor'){e.dropT-=dt;if(e.dropT<=0&&e.left>8&&D(P.x,P.y,e.x,e.y)<3500){e.dropT=R(1.4,2.6);let x=P.x,y=P.y;for(let i=0;i<30;i++){x=P.x+R(-420,420);y=P.y+R(-320,320);if(landAt(x,y)===e.I)break}
   if(landAt(x,y)===e.I){hz({k:'c',x,y,r:70,warn:1.3,dmg:edmg(save.lv)*.5,met:'ball',col:'#ff7a2a'});after(1.35,()=>{if(EV===e){METS.push({x,y,t:0});burst(x,y,'#ff9a2a',18,1.2);shake=Math.max(shake,5)}})}}
  for(let i=METS.length-1;i>=0;i--){const r=METS[i];r.t+=dt;if(D(P.x,P.y,r.x,r.y)<46&&!P.sail){METS.splice(i,1);const c=400*save.lv;save.coins+=c;text(r.x,r.y-30,'+'+c.toLocaleString()+' coins','#f2c14e',15);SFX.coin();if(Math.random()<.15){save.scales=(save.scales||0)+1;text(r.x,r.y-50,'+1 Dragon Scale','#ff9a7a',14)}e.n++}}
  if(e.left<=0)evEnd(0,e.n?'The meteor shower is over ('+e.n+' rocks found)':'The meteor shower is over')}
 else if(e.k==='kraken'){if(!e.on&&P.sail&&!SEA.cur&&D(boat.x,boat.y,e.x,e.y)<550){e.on=1;startSea('shark');const m=mobs.filter(m=>m.t==='shark'&&!m.dead).pop();if(m){m.hp=m.max=Math.round(m.max*3.5);m.n='Giant Sea Beast';m.r*=1.4;m.elite=1;e.m=m}}
  if(e.on&&e.m&&e.m.dead)return evEnd(1);if(e.on&&!SEA.cur&&!(e.m&&e.m.dead))return evEnd(0,'The sea beast escaped');if(!e.on&&e.left<=0)evEnd(0,'The sea beast sank back into the deep')}
 else if(e.k==='goblin'){const m=e.m;if(m.dead)return evEnd(1);m.atkT=9;m.aggro=0;const d=D(P.x,P.y,m.x,m.y);let a=Math.atan2(m.y-P.y,m.x-P.x)+Math.sin(T*1.7)*.9;const sp=(d<520?235:70)*dt;for(let k=0;k<6;k++){const nx=m.x+Math.cos(a)*sp,ny=m.y+Math.sin(a)*sp;if(walk(nx,ny)){m.x=nx;m.y=ny;break}a+=.9}m.face=a;
  if(Math.random()<dt*3)part(m.x,m.y-10,R(-30,30),-40,.6,'#f2c14e',3);e.x=m.x;e.y=m.y;if(e.left<=0){evEnd(0,'The Treasure Goblin escaped!');poof(m)}}
 else if(e.k==='blood'){if(e.left<=0){evEnd(0);banner('The Blood Moon fades','')}}}
const poof=m=>{burst(m.x,m.y,'#f2c14e',20,1)};
/* ---------- night spirits ---------- */
function wispTick(dt){for(let i=WISPS.length-1;i>=0;i--){const w=WISPS[i];w.t+=dt;if(!isNight()||w.t>120){WISPS.splice(i,1);continue}if(!P.sail&&D(P.x,P.y,w.x,w.y+Math.sin(w.t*2)*8)<42){WISPS.splice(i,1);const c=250*save.lv;save.coins+=c;gain(Math.round(need(save.lv)*.04));text(w.x,w.y-30,'+'+c.toLocaleString()+' coins','#bfe6ff',14);tone(880,.3,'sine',.03,0);tone(1320,.3,'sine',.025,0,.08);burst(w.x,w.y,'#bfe6ff',12,.8)}}
 if(!isNight()||P.sail)return;wispT-=dt;if(wispT>0||WISPS.length>=5)return;wispT=R(12,25);const I=landAt(P.x,P.y);if(!I)return;for(let i=0;i<20;i++){const a=R(0,6.28),r=R(250,700),x=P.x+Math.cos(a)*r,y=P.y+Math.sin(a)*r;if(walk(x,y)&&landAt(x,y)===I){WISPS.push({x,y,t:0});break}}}
/* ---------- hooks: gameplay ---------- */
let wKill=0;
{const _k=kill;kill=function(m){const was=m&&m.dead;wKill=1;try{_k.apply(this,arguments)}finally{wKill=0}if(!m||was||!m.dead||m.pvp)return;
 if(EV&&EV.k==='blood'&&!m.gob){const c=Math.round(coinMul()*ecoin(m.lv)*(m.boss?16:m.elite?4:1));save.coins+=c;text(m.x,m.y-m.r-50,'Blood Moon +'+c,'#ff6b6b',12);if(Math.random()<(m.boss?.12:m.elite?.015:.0012))dropFruit(m.x,m.y,m.boss?1:0)}
 if(isNight()&&!m.temp&&Math.random()<(m.boss?.06:m.elite?.008:.0006))dropFruit(m.x,m.y,0)}}
{const _g=gain;gain=function(n){if(wKill&&isNight())n*=1.2;return _g.call(this,n)}}
{const _h=hurtP;hurtP=function(d){if(EV&&EV.k==='blood')arguments[0]=d*1.25;return _h.apply(this,arguments)}}
{const _f=upFruitSpawn;upFruitSpawn=function(dt){return _f.call(this,isNight()?dt*1.5:dt)}}
{const _u=update;update=function(dt){_u(dt);if(!gameOn||!save)return;try{
 const w=wxNow();if(w!==WXC){WXC=w;if(w==='fog')wxBarrels(1);else wxBarrels(0);if(fxOn()&&w!=='clear')notify(WXN[w][0],'Weather: '+WXN[w][1],'#bfe6ff')}WXI=Math.min(1,WXI+dt*.25);
 if(WXC==='storm'&&P.sail&&!SEA.cur)SEA.next-=dt*.6;
 evTick(dt);wispTick(dt)}catch(e){console.warn(e)}}}
function wxBarrels(on){for(let i=barrels.length-1;i>=0;i--)if(barrels[i].fog)barrels.splice(i,1);if(on)for(let i=0;i<10;i++){const b={fog:1};placeBarrel(b);barrels.push(b)}}
/* daily quests can ask for events */
if(typeof DQ_POOL!=='undefined')DQ_POOL.push({t:'event',n:()=>1,txt:()=>'Clear a world event',lv:5});
/* the kill filter in daily.js skips temp mobs; count event raiders too */
{const _k2=kill;kill=function(m){const was=m&&m.dead;_k2.apply(this,arguments);if(m&&!was&&m.dead&&m.evm){dq('kill');if(m.elite)dq('elite')}}}
/* ---------- drawing: world space (event markers, goblin sack, meteors, spirits) ---------- */
{const _dP=drawP;drawP=function(){try{
 for(const r of METS){if(!vis(r.x,r.y,60))continue;const p=.6+.4*Math.sin(T*5+r.x);const gr=g.createRadialGradient(r.x,r.y,2,r.x,r.y,34);gr.addColorStop(0,`rgba(255,180,80,${.7*p})`);gr.addColorStop(1,'rgba(255,120,40,0)');g.fillStyle=gr;g.fillRect(r.x-36,r.y-36,72,72);E(r.x,r.y,15,11,'#4a3a3a');E(r.x-3,r.y-3,8,6,'#ff9a2a')}
 for(const w of WISPS){const y=w.y+Math.sin(w.t*2)*8;if(!vis(w.x,y,40))continue;const gr=g.createRadialGradient(w.x,y,1,w.x,y,26);gr.addColorStop(0,'rgba(230,248,255,.95)');gr.addColorStop(.4,'rgba(150,210,255,.5)');gr.addColorStop(1,'rgba(150,210,255,0)');g.fillStyle=gr;g.fillRect(w.x-28,y-28,56,56)}
 if(EV&&EV.k==='goblin'&&EV.m&&!EV.m.dead){const m=EV.m;C(m.x+10,m.y-28,10,'#a8823a');C(m.x+10,m.y-38,4,'#7a5a2a');label(m.x,m.y-52,'💰 Treasure Goblin · '+Math.ceil(EV.left)+'s','#ffd23a',12)}
 if(EV&&EV.k==='kraken'&&!EV.on&&vis(EV.x,EV.y,200)){g.strokeStyle=`rgba(120,220,255,${.5+.3*Math.sin(T*4)})`;g.lineWidth=4;g.beginPath();g.arc(EV.x,EV.y,90+10*Math.sin(T*3),0,6.28);g.stroke();label(EV.x,EV.y-110,'🦑 Giant Sea Beast','#bfe6ff',14)}
 }catch(e){}_dP.apply(this,arguments)}}
/* ---------- drawing: screen space (night, weather, event pill) ---------- */
const NC=document.createElement('canvas'),nx=NC.getContext('2d');
function drawNight(){const d=nightAmt(),bl=EV&&EV.k==='blood',du=duskAmt();if(du>0.01){g.fillStyle=`rgba(255,120,50,${.13*du})`;g.fillRect(0,0,W,H)}if(d<=.01&&!bl)return;
 const s=4,w=Math.ceil(W/s),h=Math.ceil(H/s);if(NC.width!==w||NC.height!==h){NC.width=w;NC.height=h}
 nx.globalCompositeOperation='source-over';nx.clearRect(0,0,w,h);nx.fillStyle=bl?`rgba(70,0,12,${.32+.28*d})`:`rgba(6,10,38,${(fxOn()?.55:.3)*d})`;nx.fillRect(0,0,w,h);
 nx.globalCompositeOperation='destination-out';const zz=Z*cam.z;
 const hole=(x,y,r,a)=>{const sx=((x-cam.x)*zz+W/2)/s,sy=((y-cam.y)*zz+H/2)/s,rr=r*zz/s;if(sx<-rr||sy<-rr||sx>w+rr||sy>h+rr)return;const gr=nx.createRadialGradient(sx,sy,0,sx,sy,rr);gr.addColorStop(0,`rgba(0,0,0,${a})`);gr.addColorStop(1,'rgba(0,0,0,0)');nx.fillStyle=gr;nx.fillRect(sx-rr,sy-rr,rr*2,rr*2)};
 hole(P.x,P.y,280,.9);for(const n of npcs)hole(n.x,n.y-10,170,.75);for(const r of WISPS)hole(r.x,r.y,110,.85);for(const r of METS)hole(r.x,r.y,90,.7);if(!P.sail)hole(boat.x,boat.y,90,.5);
 if(typeof MP!=='undefined'&&MP.on)for(const c in MP.remote){const r=MP.remote[c];hole(r.rx,r.ry,200,.8)}
 g.drawImage(NC,0,0,W,H);
 if(fxOn()&&!bl){g.globalCompositeOperation='lighter';for(const n of npcs){const sx=(n.x-cam.x)*zz+W/2,sy=(n.y-10-cam.y)*zz+H/2;if(sx<-80||sy<-80||sx>W+80||sy>H+80)continue;const gr=g.createRadialGradient(sx,sy,0,sx,sy,70*zz);gr.addColorStop(0,`rgba(255,170,70,${.22*d})`);gr.addColorStop(1,'rgba(255,170,70,0)');g.fillStyle=gr;g.fillRect(sx-80*zz,sy-80*zz,160*zz,160*zz)}g.globalCompositeOperation='source-over'}}
function drawWx(dt){if(!fxOn())return;const r=region();if(r==='snow'||r==='desert'||r==='lava'||r==='storm'||r==='skull')return;
 const k=WXC,want=k==='rain'?110:k==='storm'?170:0;while(WP.length<want)WP.push({x:R(0,W+120),y:R(-H,H),vy:R(650,850)});if(WP.length>want)WP.length=want;
 if(want){g.strokeStyle='#e4f0fa';g.globalAlpha=.7;g.lineWidth=1.8;g.beginPath();for(const p of WP){p.x-=140*dt;p.y+=p.vy*dt;if(p.y>H+20||p.x<-30){p.x=R(0,W+120);p.y=R(-60,-10)}g.moveTo(p.x,p.y);g.lineTo(p.x-5,p.y+22)}g.stroke();g.globalAlpha=1}
 if(k==='storm'){g.fillStyle='rgba(20,30,50,.2)';g.fillRect(0,0,W,H);wlT-=dt;if(wlT<=0){wlT=R(5,11);wlF=1;tone(60,1.2,'sawtooth',.05,-20,.25)}}
 if(k==='rain'){g.fillStyle='rgba(30,50,70,.13)';g.fillRect(0,0,W,H)}
 if(k==='fog'){const gr=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.18,W/2,H/2,Math.max(W,H)*.62);gr.addColorStop(0,'rgba(225,235,240,0)');gr.addColorStop(1,'rgba(225,235,240,.75)');g.fillStyle=gr;g.fillRect(0,0,W,H)}
 if(wlF>0){g.fillStyle=`rgba(255,255,255,${wlF*.45})`;g.fillRect(0,0,W,H);wlF-=dt*2.5}}
function drawEvPill(){if(!EV||cine||P.dead)return;const e=EV,sm=W<640;let t=e.name;if(e.k==='invasion')t+=' · '+e.ms.filter(m=>!m.dead).length+' left';if(e.k==='meteor')t+=' · '+e.n+' rocks';if(e.k==='kraken'&&!e.on)t+=' · '+Math.round(D(P.x,P.y,e.x,e.y)/100)/10+' km';t+=' · '+Math.ceil(e.left)+'s';
 g.font=`800 ${sm?11:13}px Nunito,sans-serif`;const w=g.measureText(t).width+22,x=12,y=touch?186:sm?170:176;g.fillStyle=e.k==='blood'?'rgba(120,10,20,.85)':'rgba(6,26,41,.85)';rr(x,y,w,24,12);g.fill();g.strokeStyle='#ffd23a';g.lineWidth=1.5;rr(x,y,w,24,12);g.stroke();g.fillStyle='#ffd23a';g.textAlign='left';g.fillText(t,x+11,y+16.5)}
{const _dw=drawWeather;drawWeather=function(dt){_dw.apply(this,arguments);if(!gameOn)return;try{drawWx(dt);drawNight();drawEvPill()}catch(e){console.warn(e)}}}
/* minimap: time & weather icon, event marker */
{const _sm=sonarMap;sonarMap=function(mx,my,mr,sc){_sm.apply(this,arguments);try{
 if(EV&&EV.x!=null){const tx=cl(mx+(EV.x-P.x)*sc,mx-mr+7,mx+mr-7),ty=cl(my+(EV.y-P.y)*sc,my-mr+7,my+mr-7);g.fillStyle=EV.k==='blood'?'#ff4a4a':'#ff9a2a';g.beginPath();g.moveTo(tx,ty-7);g.lineTo(tx+6,ty+5);g.lineTo(tx-6,ty+5);g.closePath();g.fill();g.strokeStyle='#fff';g.lineWidth=1.5;g.stroke()}
 const d=nightAmt();g.font=`${Math.round(mr*.24)}px sans-serif`;g.textAlign='center';g.fillText(EV&&EV.k==='blood'?'🌕':d>.5?'🌙':'☀️',mx-mr*.55,my-mr*.48);if(WXC!=='clear')g.fillText(WXN[WXC][0],mx+mr*.55,my-mr*.48);g.textAlign='left'}catch(e){}}}
/* settings: weather effects toggle; admin: event buttons */
{const _rs=renderSettings;renderSettings=function(){_rs.apply(this,arguments);const b=pn.querySelector('[data-c=stgIntro]');const r=b&&b.closest('.row');if(r)r.insertAdjacentHTML('beforebegin',`<div class="row"><div><b>Weather & night effects</b><small>Turn off if the game feels slow on an older phone.</small></div><div class="seg"><button data-c="wxFx" data-v="1" class="${fxOn()?'on':''}">On</button><button data-c="wxFx" data-v="0" class="${fxOn()?'':'on'}">Off</button></div></div>`)}}
{const _sa=showAdmin;showAdmin=function(){_sa.apply(this,arguments);try{pn.insertAdjacentHTML('beforeend',`<h3>World events</h3><div class="bs" style="flex-wrap:wrap;gap:6px;display:flex">${['invasion','meteor','kraken','goblin','blood'].map(k=>`<button class="btn alt" data-c="admEv" data-v="${k}">${k}</button>`).join('')}<button class="btn alt" data-c="admNight">Toggle night</button><button class="btn alt" data-c="admWx">Next weather</button></div>`)}catch(e){}}}
Object.assign(CMD,{wxFx:v=>{save.fxOff=v==='0'?1:0;store();renderSettings(0)},admEv:k=>{CMD.close();setTimeout(()=>{if(!evStart(k))notify('⚠️',"Can't start that here",'#ff8a7a')},200)},
 admNight:()=>{const tg=isNight()?60:640;ADM.tOff=(((ADM.tOff||0)+tg-dayT())%DAYLEN+DAYLEN)%DAYLEN;notify('🌙',isNight()?'Night':'Day','#bfe6ff')},admWx:()=>{ADM.wxOff=(ADM.wxOff||0)+1;notify('🌦️','Weather: '+WXN[wxNow()][1],'#bfe6ff')}});
