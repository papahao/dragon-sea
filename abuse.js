/* Dragon Sea — v60: Admin abuse events (shared with everyone in your multiplayer world) + smoother moves */
const AB={x2:0,spd:0,spdM:1,money:0,party:0,wx:null};const COINR=[],CONF=[];
const abNow=()=>performance.now();
const AB_NAMES={money:'💰 Money Rain',fruit:'🍎 Fruit Rain',x2:'⭐ Double XP & Drops',boss:'🐉 Giant Boss',blood:'🌕 Blood Moon',meteor:'☄️ Meteor Storm',invasion:'🏴‍☠️ Pirate Invasion',night:'🌙 Night',day:'☀️ Day',wx:'⛈️ Weather',speed:'⚡ Speed Frenzy',party:'🎉 Party Time',say:'📢 Announcement'};
function abRun(k,o,from){o=o||{};const nm=(typeof mpClean==='function'?mpClean(o.by,20):String(o.by||'').slice(0,20))||(from?(from===MPS.code&&typeof mpName==='function'?mpName():(fName(from)!==from?fName(from):'Pirate-'+String(from).slice(0,3))):'')||'?',role=o.role==='Tester'?'Tester':'Admin',who=role+' '+nm;AB.by=who;
 if(k==='say'){const t=typeof mpClean==='function'?mpClean(o.t,90):String(o.t||'').slice(0,90);if(!t)return;banner('📢 '+t,'— '+who);if(typeof mpLine==='function'&&typeof MP!=='undefined'&&MP.on)mpLine('<b style="color:#ffd23a">📢 '+esc(who)+':</b> '+esc(t),'');tone(660,.3,'triangle',.05,200);return}
 if(k!=='party')banner('👑 ADMIN ABUSE!',AB_NAMES[k]+' · started by '+who);else banner('🎉 PARTY TIME!','started by '+who);if(typeof mpLine==='function'&&typeof MP!=='undefined'&&MP.on)mpLine('<b style="color:#ffd23a">'+AB_NAMES[k]+'</b> started by <b>'+esc(who)+'</b>','');
 SFX.quest&&SFX.quest();flash=Math.max(flash,.25);
 if(k==='money'){AB.money=abNow()+30000}
 else if(k==='fruit'){const n=Math.max(1,Math.min(5,o.n|0||3));for(let i=0;i<n;i++)setTimeout(()=>{let x=P.x,y=P.y;for(let t=0;t<30;t++){x=P.x+R(-260,260);y=P.y+R(-200,200);if(walk(x,y))break}if(walk(x,y))dropFruit(x,y,1);else if(typeof dropFruitSea==='function')dropFruitSea({x:P.x,y:P.y})},400*i)}
 else if(k==='x2'){AB.x2=abNow()+300000}
 else if(k==='boss'){const pool=Object.keys(EN).filter(t=>EN[t].boss&&!EN[t].sea&&!EN[t].world&&EN[t].lv<=save.lv+10).sort((a,b)=>EN[b].lv-EN[a].lv);const t=pool[0]||Object.keys(EN).find(t=>EN[t].boss&&!EN[t].sea);if(!t)return;
  let x=P.x+160,y=P.y;for(let i=0;i<30;i++){const a=R(0,6.28);x=P.x+Math.cos(a)*220;y=P.y+Math.sin(a)*160;if(walk(x,y))break}if(!walk(x,y)){notify('⚠️','The giant boss needs land — stand on an island','#ff8a7a');return}
  const I=landAt(x,y);const m=mk(t,x,y,I?I.id:0,0);m.lv=Math.max(m.lv,save.lv);m.hp=m.max=Math.round(m.max*3.5*Math.max(1,ehp(m.lv)/ehp(EN[t].lv)));m.r=Math.round(m.r*1.7);m.giant=1;m.temp=1;m.n='GIANT '+m.n;m.aggro=1;m.hx=x;m.hy=y;m.ar=m.ar||700;mobs.push(m);startArena(m);burst(x,y,'#ffd23a',40,1.5);shake=Math.max(shake,12)}
 else if(k==='blood'||k==='meteor'||k==='invasion'){if(typeof EV!=='undefined'&&EV)evEnd(0);if(typeof evStart==='function'&&!evStart(k))notify('⚠️',"That event can't start where you are",'#ff8a7a')}
 else if(k==='night'||k==='day'){const tg=k==='night'?640:60;ADM.tOff=(((ADM.tOff||0)+tg-dayT())%DAYLEN+DAYLEN)%DAYLEN}
 else if(k==='wx'){const w=['rain','fog','storm','clear'].includes(o.w)?o.w:'storm';AB.wx={k:w,until:abNow()+240000}}
 else if(k==='speed'){AB.spd=abNow()+60000;AB.spdM=2}
 else if(k==='party'){const act=AB.spd>abNow()&&AB.spdM>1.3;AB.party=abNow()+30000;AB.spd=Math.max(AB.spd,abNow()+30000);if(!act)AB.spdM=1.3}}
function abStart(k,o){o=Object.assign({},o||{});o.by=String(typeof mpName==='function'?mpName():(MPS.name||'')).slice(0,20);o.role=(typeof ADM!=='undefined'&&ADM.tester)?'Tester':'Admin';if(typeof inParty==='function'&&inParty())mpParty({t:'ab',k,o});abRun(k,o,MPS.code)}
/* forced weather */
if(typeof wxNow==='function'){const _wx=wxNow;wxNow=function(){if(AB.wx&&abNow()<AB.wx.until)return AB.wx.k;return _wx.apply(this,arguments)}}
/* double xp & drops */
let abKill=0;
{const _k=kill;kill=function(m){const was=m&&m.dead;abKill=1;try{_k.apply(this,arguments)}finally{abKill=0}if(!m||was||!m.dead||m.pvp)return;
 if(abNow()<AB.x2){const c=Math.round(coinMul()*ecoin(m.lv)*(m.boss?16:m.elite?4:1)*(m.temp?.3:1));if(c>0){save.coins+=c;text(m.x,m.y-m.r-62,'×2 +'+c,'#ffd23a',12)}if(Math.random()<(m.boss?.25:m.elite?.03:.003))dropFruit(m.x,m.y,m.boss?1:0)}
 if(m.giant){if(arena&&arena.m===m)endArena();const c=6000*save.lv;save.coins+=c;banner('🐉 Giant boss defeated!','+'+c.toLocaleString()+' coins');for(let i=0;i<40;i++)part(m.x,m.y,R(-300,300),R(-300,100),1,'#ffd23a',R(4,8))}}}
{const _g=gain;gain=function(n){if(abKill&&abNow()<AB.x2)n*=2;return _g.call(this,n)}}
/* tick: money rain, confetti, speed */
let abPx=0,abPy=0,coinT=0,fwT=0;
{const _u=update;update=function(dt){abPx=P.x;abPy=P.y;_u(dt);try{const now=abNow();
 if(now<AB.spd&&!P.sail&&!P.dead&&!P.ride&&!cine){const dx=(P.x-abPx)*(AB.spdM-1),dy=(P.y-abPy)*(AB.spdM-1);if(Math.hypot(dx,dy)<60&&walk(P.x+dx,P.y+dy)){P.x+=dx;P.y+=dy}if(Math.random()<dt*14)part(P.x+R(-8,8),P.y+10,R(-40,40),R(-20,20),.4,'#9fe0ff',4)}
 if(now<AB.money){coinT-=dt;if(coinT<=0){coinT=.12;for(let i=0;i<2;i++){let x=P.x+R(-380,380),y=P.y+R(-280,280);COINR.push({x,y,z:R(260,420),vz:0,t:0,land:walk(x,y)||P.sail})}}}
 for(let i=COINR.length-1;i>=0;i--){const c=COINR[i];c.t+=dt;if(c.z>0){c.vz+=900*dt;c.z=Math.max(0,c.z-c.vz*dt)}const d=D(P.x,P.y,c.x,c.y);if(c.z<30&&d<52&&!P.dead){COINR.splice(i,1);const v=60*save.lv;save.coins+=v;text(c.x,c.y-20,'+'+v,'#ffd23a',12);if(Math.random()<.4)SFX.coin&&SFX.coin();continue}if(c.t>14)COINR.splice(i,1)}
 if(now<AB.party){if(Math.random()<dt*30)CONF.push({x:P.x+R(-420,420),y:P.y-R(200,360),vx:R(-40,40),vy:R(40,120),t:0,c:pick(['#ff4a6a','#ffd23a','#5ab0ff','#7dff8a','#c86bff','#fff']),r:R(0,6.28),s:R(3,6)});fwT-=dt;if(fwT<=0){fwT=R(.5,1.1);const fx2=P.x+R(-350,350),fy=P.y-R(120,260),col=pick(['#ff4a6a','#ffd23a','#5ab0ff','#7dff8a','#c86bff']);for(let i=0;i<26;i++){const b=i/26*6.28;part(fx2,fy,Math.cos(b)*R(160,260),Math.sin(b)*R(160,260),.9,col,4)}tone(R(700,1100),.25,'triangle',.02,-300)}}
 for(let i=CONF.length-1;i>=0;i--){const c=CONF[i];c.t+=dt;c.x+=c.vx*dt;c.y+=c.vy*dt;c.r+=dt*6;if(c.t>4)CONF.splice(i,1)}
 }catch(e){console.warn(e)}}}
{const _dP=drawP;drawP=function(){try{for(const c of COINR){if(!vis(c.x,c.y,40))continue;if(c.z<200)shd(c.x,c.y+6,8*(1-c.z/400),3);const y=c.y-c.z,w=Math.abs(Math.cos(c.t*6))*8+2;g.fillStyle='#f2c14e';g.beginPath();g.ellipse(c.x,y,w,9,0,0,6.28);g.fill();g.strokeStyle='#a8823a';g.lineWidth=1.5;g.stroke()}}catch(e){}_dP.apply(this,arguments);try{for(const c of CONF){g.save();g.translate(c.x,c.y);g.rotate(c.r);g.fillStyle=c.c;g.fillRect(-c.s/2,-c.s/4,c.s,c.s/2);g.restore()}}catch(e){}}}
/* timer pill for x2 / money / speed */
{const _dw=drawWeather;drawWeather=function(dt){_dw.apply(this,arguments);try{if(!gameOn||cine)return;const now=abNow(),L=[];if(now<AB.x2)L.push('⭐ ×2 XP & drops '+Math.ceil((AB.x2-now)/1000)+'s');if(now<AB.money)L.push('💰 Money rain '+Math.ceil((AB.money-now)/1000)+'s');if(now<AB.spd)L.push('⚡ Speed '+Math.ceil((AB.spd-now)/1000)+'s');if(!L.length)return;
 g.font='800 13px Nunito,sans-serif';if(AB.by)L.push('by '+AB.by);const t=L.join('  ·  '),w=g.measureText(t).width+24,x=W/2-w/2,y=H-(touch?236:212);g.fillStyle='rgba(60,30,0,.85)';rr(x,y,w,26,13);g.fill();g.strokeStyle='#ffd23a';g.lineWidth=1.5;rr(x,y,w,26,13);g.stroke();g.fillStyle='#ffd23a';g.textAlign='center';g.fillText(t,W/2,y+17.5);g.textAlign='left'}catch(e){}}}
/* network */
{const _rv=mpRecv;mpRecv=function(code,d){if(d&&d.t==='pb'&&d.m&&d.m.t==='ab'){if(isHost()&&MP.members[code])mpBroadcast({t:'pb',fr:code,m:d.m},code);else if(MP.host!==code)return;const k=String(d.m.k||'');if(AB_NAMES[k])try{abRun(k,d.m.o||{},String(d.fr||code))}catch(e){}return}return _rv.apply(this,arguments)}}
/* admin panel section */
{const _sa=showAdmin;showAdmin=function(){_sa.apply(this,arguments);try{pn.insertAdjacentHTML('beforeend',`<h3>👑 Admin abuse <small>everyone in your world gets it</small></h3>
 <div style="display:flex;flex-wrap:wrap;gap:6px">${['money','x2','boss','speed','blood','meteor','invasion','night','day'].map(k=>`<button class="btn alt" data-c="abGo" data-v="${k}">${AB_NAMES[k]}</button>`).join('')}</div>
 <div class="row"><div><b>🍎 Fruit Rain</b><small>Fruits land next to every player.</small></div><div class="bs"><select class="adin" id="abN" style="max-width:80px">${[1,2,3,4,5].map(n=>`<option ${n===3?'selected':''}>${n}</option>`).join('')}</select><button class="btn alt" data-c="abFruit">Drop</button></div></div>
 <div class="row"><div><b>⛈️ Force weather</b><small>For 4 minutes.</small></div><div class="bs"><select class="adin" id="abW" style="max-width:130px"><option value="storm">Thunderstorm</option><option value="rain">Rain</option><option value="fog">Fog</option><option value="clear">Clear</option></select><button class="btn alt" data-c="abWx">Set</button></div></div>
 <div class="row"><div><b>📢 Announcement</b><small>Big message on everyone's screen.</small></div><div class="bs" style="flex:1 1 240px!important"><input class="adin" id="abSay" maxlength="90" placeholder="Type a message"><button class="btn alt" data-c="abSay">Send</button></div></div>`);
 const i=document.getElementById('abSay');for(const ev of['keydown','keyup'])i.addEventListener(ev,e=>e.stopPropagation())}catch(e){}}}
{const _st=showTester;showTester=function(){_st.apply(this,arguments);try{const b=pn.querySelector('[data-c=tsNight]');if(b)b.insertAdjacentHTML('afterend','<button class="btn" data-c="abParty">🎉 Party Time</button>')}catch(e){}}}
Object.assign(CMD,{abGo:k=>{CMD.close();setTimeout(()=>abStart(k),150)},abFruit:()=>{const n=+document.getElementById('abN').value||3;CMD.close();setTimeout(()=>abStart('fruit',{n}),150)},abWx:()=>{const w=document.getElementById('abW').value;CMD.close();abStart('wx',{w})},
 abSay:()=>{const t=document.getElementById('abSay').value;if(!t.trim())return;CMD.close();abStart('say',{t})},abParty:()=>{CMD.close();setTimeout(()=>abStart('party'),150)}});

/* ================= smoother moves ================= */
/* gentler hit-stops, capped shake and flash so big moves feel punchy without stutter */
{const _u2=update;update=function(dt){if(hitStop>.07)hitStop=.07;if(shake>16)shake=16;if(flash>.7)flash=.7;return _u2.apply(this,arguments)}}
/* soft glowing trails behind your projectiles */
{const _dp=drawProj;drawProj=function(p){if(p&&p.own&&vis(p.x,p.y)){const sp=Math.hypot(p.vx||0,p.vy||0);if(sp>60){const c=p.col||(ELC&&ELC[p.el])||'#fff',ux=(p.vx||0)/sp,uy=(p.vy||0)/sp,L=Math.min(46,sp*.05),r=Math.max(3,(p.r||8)*.8);
 const gr=g.createLinearGradient(p.x,p.y,p.x-ux*L,p.y-uy*L);gr.addColorStop(0,c);gr.addColorStop(1,'rgba(255,255,255,0)');g.globalAlpha=.45;g.strokeStyle=gr;g.lineCap='round';g.lineWidth=r*1.6;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x-ux*L,p.y-uy*L);g.stroke();g.globalAlpha=1}}return _dp.apply(this,arguments)}}
/* afterimages when dashing, leaping or diving */
const GHOSTS=[];let ghT=0;
{const _u3=update;update=function(dt){_u3(dt);try{ghT-=dt;const moving=(P.dash||P.leap||P.dashT>0)&&!P.dead&&!P.sail;if(moving&&ghT<=0){ghT=.035;const c=(curItem()&&ITEMS[curItem()]&&ITEMS[curItem()].col)||'#fff';GHOSTS.push({x:P.x,y:P.y-(P.z||0),t:0,c})}for(let i=GHOSTS.length-1;i>=0;i--){GHOSTS[i].t+=dt;if(GHOSTS[i].t>.28)GHOSTS.splice(i,1)}}catch(e){}}}
{const _dP2=drawP;drawP=function(){try{for(const q of GHOSTS){const a=(1-q.t/.28)*.35;g.globalAlpha=a;g.fillStyle=q.c;g.beginPath();g.ellipse(q.x,q.y-6,13,17,0,0,6.28);g.fill();g.globalAlpha=1}}catch(e){}_dP2.apply(this,arguments)}}
