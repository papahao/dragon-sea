/* Dragon Sea — v139: the Elemental Rift — raids that awaken elemental fruits */
const EFR=['flame','frost','gale','storm','magma','shadow','dune','prism'];
const isEF=id=>EFR.includes(id);
const ERI=(()=>{const I={id:IS.length,name:'Elemental Rift',min:1,lv:'Raid',secret:1,world:0,c:[22500,11000],sea:'#140e2a',sand:'#3a3050',grass:'#4a3a70',grass2:'#3a2a60',deco:'none',npc:[],spawn:[],chest:[],dig:[],land:[],sh:[[0,0,640,440]]};
 I.S=I.sh.map(s=>[I.c[0]+s[0],I.c[1]+s[1],s[2],s[3]]);const s=I.S[0];I.bb=[s[0]-s[2],s[1]-s[3],s[0]+s[2],s[1]+s[3]];IS.push(I);return I})();
const ERX=ERI.c[0],ERY=ERI.c[1],inER=()=>Math.abs(P.x-ERX)<760&&Math.abs(P.y-ERY)<560;
/* ---------- the 8 rifts: 2 element quests, then the guardians, then the boss ---------- */
const ERD={
 flame:{r:['Ember Rift','餘燼裂隙'],b:['Ignaros the Living Pyre','活焰之軀伊格納洛斯'],q:[
  {k:'lightall',n:5,stand:1.2,decay:22,o:'brazier',t:['Relight the braziers','重新點燃火盆'],d:['Stand next to a brazier to light it. Keep all 5 burning at the same time!','站在火盆旁邊點燃它。讓 5 個火盆同時燒著！']},
  {k:'break',n:6,o:'totem',t:['Melt the ice totems','融化冰圖騰'],d:['Hit the ice totems until they melt.','攻擊冰圖騰直到它們融化。']}]},
 frost:{r:['Frozen Rift','冰封裂隙'],b:['Glacira, Queen of Winter','冬之女王葛拉西拉'],q:[
  {k:'break',n:6,o:'crystal',cold:1,t:['Break the ice crystals','打碎冰晶'],d:['A blizzard is blowing. Warm up near the campfires so you don\u2019t freeze!','暴風雪來了。靠近營火取暖，不然會凍僵！']},
  {k:'standeach',n:4,stand:2.5,pulse:3,o:'geyser',t:['Freeze the geysers','冰封間歇泉'],d:['Stand on each geyser to freeze it. Watch out when it erupts!','站在每個間歇泉上把它冰封。小心它噴發！']}]},
 gale:{r:['Sky Rift','天空裂隙'],b:['Zephyros the Sky Tyrant','天空暴君賽菲羅斯'],q:[
  {k:'collect',n:12,wind:1,t:['Collect the sky orbs','收集天空寶珠'],d:['Ride the wind currents (the moving arrows) to go faster.','乘著風流（移動的箭頭）可以跑得更快。']},
  {k:'break',n:4,o:'tornado',move:1,t:['Calm the tornadoes','平息龍捲風'],d:['Chase the tornadoes and hit them. They pull you in!','追上龍捲風並攻擊它們。它們會把你吸過去！']}]},
 storm:{r:['Thunder Rift','雷霆裂隙'],b:['Voltaris the Storm King','風暴之王沃爾塔里斯'],q:[
  {k:'tower',n:4,t:['Charge the lightning towers','為避雷塔充電'],d:['Lightning strikes where you stand. Lure it onto the towers!','閃電會打在你站的地方。把它引到塔上！']},
  {k:'collect',n:8,move:1,strikes:1,t:['Catch the runaway sparks','抓住逃跑的火花'],d:['Dodge the lightning while you catch them.','一邊躲閃電一邊抓它們。']}]},
 magma:{r:['Molten Rift','熔岩裂隙'],b:['Vulkhan the Molten Titan','熔岩巨人沃坎'],q:[
  {k:'chain',n:5,t:['Cross the lava','穿越熔岩'],d:['The lava burns! Run from one cooling rock to the next.','熔岩會燙傷你！從一塊冷卻的石頭跑到下一塊。']},
  {k:'standeach',n:4,stand:2.5,pulse:2.6,o:'vent',t:['Cool the lava vents','冷卻熔岩噴口'],d:['Stand on each vent to cool it. Step back when it bursts!','站在每個噴口上冷卻它。爆發時往後退！']}]},
 shadow:{r:['Void Rift','虛空裂隙'],b:['Umbrael the Void Shade','虛空之影烏姆布雷爾'],q:[
  {k:'hunt',n:6,dark:1,t:['Hunt the shadow clones','獵殺影子分身'],d:['It\u2019s dark. The clones only show up when you get close.','這裡很暗。分身只有在你靠近時才會出現。']},
  {k:'lightall',n:3,stand:1.5,decay:16,o:'lantern',t:['Keep the lanterns lit','讓燈籠保持點亮'],d:['Light all 3 lanterns and keep them lit at the same time.','點亮 3 個燈籠，並讓它們同時亮著。']}]},
 dune:{r:['Desert Rift','沙漠裂隙'],b:['Sahrak the Sand Pharaoh','沙之法老薩赫拉克'],q:[
  {k:'standeach',n:5,stand:2,hidden:1,sand:1,o:'dig',t:['Dig up the buried relics','挖出埋藏的遺物'],d:['A sandstorm hides them. They sparkle when you get close. Stand on one to dig.','沙塵暴把它們藏起來了。靠近時會發光。站在上面就能挖。']},
  {k:'break',n:3,o:'nest',spawn:6,t:['Destroy the scarab nests','摧毀聖甲蟲巢穴'],d:['The nests keep hatching scarabs. Break them fast!','巢穴會一直孵出聖甲蟲。快點打碎它們！']}]},
 prism:{r:['Prism Rift','稜鏡裂隙'],b:['Lumis the Prism Warden','稜鏡守衛盧米斯'],q:[
  {k:'mirror',n:4,t:['Aim the mirrors','對準鏡子'],d:['Stand on a mirror to turn it. Point every beam at the crystal in the middle.','站在鏡子上就會轉動它。把每道光都對準中間的水晶。']},
  {k:'collect',n:10,move:1,t:['Gather the light motes','收集光之微粒'],d:['Catch the floating motes of light.','抓住飄浮的光之微粒。']}]}};
const ERW={k:'wave',n:2,t:['Defeat the guardians','打敗守護者'],d:['The rift\u2019s guardians attack! Defeat both waves.','裂隙的守護者來襲！打敗兩波敵人。']};
const ERB={k:'boss',t:['Defeat the boss','打敗首領'],d:['The ruler of this rift appears!','這個裂隙的主宰出現了！']};
const erL=a=>L(a[0],a[1]);
const erCol=el=>ITEMS[el]&&ITEMS[el].col||'#c99bff';
const erFName=el=>ITEMS[el]?(typeof ZH==='function'&&ZH()&&ITEMS[el].nz?ITEMS[el].nz:ITEMS[el].name):el;
let ER=null;
/* ---------- awakening ---------- */
const AWC=[2,3,4,5,6];
function awkSlots(id){const it=ITEMS[id];if(!it)return 0;return it.sk.length+(typeof FLY==='object'&&FLY[id]?1:0)}
function awkArr(id){save.awk2=save.awk2||{};const n=awkSlots(id);let a=save.awk2[id];if(!Array.isArray(a))a=save.awk2[id]=[];while(a.length<n)a.push(0);return a}
const awkOwn=(id,i)=>isEF(id)&&!!awkArr(id)[i];
const awkHas=(id,i)=>awkOwn(id,i)&&!(save.awkOff&&save.awkOff[id]&&save.awkOff[id][i]);
const eawkN=id=>isEF(id)?awkArr(id).filter(Boolean).length:0;
const awkFull=id=>isEF(id)&&eawkN(id)>=awkSlots(id);
function awkSlotName(id,i){const it=ITEMS[id];if(i<it.sk.length)return it.sk[i].n;return(FLY[id]&&FLY[id].n)||L('Flight','飛行')}
function awkKey(id,i){const it=ITEMS[id];if(i<it.sk.length)return['Z','X','C','V'][i]||'';return'F'}
/* ---------- the island: a floating rune platform that takes the rift's colour ---------- */
{const _di=drawIsland;drawIsland=function(I){if(I!==ERI)return _di.apply(this,arguments);const[x,y,rx,ry]=I.S[0];if(!vis(x,y,rx+80))return;const col=ER?erCol(ER.el):'#b89aff';g.save();
 g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(x,y+34,rx+12,ry+12,0,0,6.28);g.fill();
 g.fillStyle='#241c38';g.beginPath();g.ellipse(x,y+18,rx,ry,0,0,6.28);g.fill();
 const gr=g.createRadialGradient(x,y,30,x,y,rx);gr.addColorStop(0,ER&&ER.el==='magma'&&ER.q&&ER.q.k==='chain'?'#7a2a18':'#4a3e66');gr.addColorStop(1,'#2a2240');g.fillStyle=gr;g.beginPath();g.ellipse(x,y,rx,ry,0,0,6.28);g.fill();
 if(ER&&ER.q&&ER.q.k==='chain'){const a=.35+.15*Math.sin(T*3);g.fillStyle=`rgba(255,90,30,${a})`;g.beginPath();g.ellipse(x,y,rx-8,ry-8,0,0,6.28);g.fill();g.strokeStyle='rgba(255,200,80,.25)';g.lineWidth=3;for(let i=0;i<14;i++){const b=i*.45+T*.2;g.beginPath();g.arc(x+Math.cos(b*1.7)*rx*.6,y+Math.sin(b*2.3)*ry*.6,20+10*Math.sin(T*2+i),0,6.28);g.stroke()}}
 g.strokeStyle=col;g.globalAlpha=.25;g.lineWidth=2;for(let i=1;i<5;i++){g.beginPath();g.ellipse(x,y,rx*i/5,ry*i/5,0,0,6.28);g.stroke()}
 for(let i=0;i<12;i++){const b=i/12*6.283+T*.05;g.beginPath();g.moveTo(x+Math.cos(b)*rx*.2,y+Math.sin(b)*ry*.2);g.lineTo(x+Math.cos(b)*rx*.95,y+Math.sin(b)*ry*.95);g.stroke()}
 g.globalAlpha=.55+.25*Math.sin(T*2);g.lineWidth=6;g.beginPath();g.ellipse(x,y,rx-6,ry-6,0,0,6.28);g.stroke();g.globalAlpha=1;
 if(ER)erDrawObj();else{g.font='900 34px Nunito,sans-serif';g.textAlign='center';g.fillStyle='rgba(200,180,255,.18)';g.fillText(L('ELEMENTAL RIFT','元素裂隙'),x,y+ry*.62)}g.restore()}}
{const _dw=drawWx;drawWx=function(){if(inER())return;return _dw.apply(this,arguments)}}
/* ---------- the Rift Sage on Lighthouse Rock ---------- */
NPC.riftsage={n:'Rift Sage',col:'#b89aff',line:'Elemental fruits sleep. In the rift, they can wake up.'};
addNpc('riftsage',IS[8],110,-30);
{const _on=openNpc;openNpc=function(n){if(n&&n.id==='riftsage'){curNpc=n;return showRift()}return _on.apply(this,arguments)}}
function showRift(){const f=save.eq&&save.eq.fruit,ok=isEF(f),cl=save.erw||{};
 const rows=EFR.map(el=>{const it=ITEMS[el],n=awkSlots(el),a=eawkN(el);return`<div class="row"><div><b style="color:${it.col}">${esc(erFName(el))} · ${esc(erL(ERD[el].r))}</b><small>${L('Boss','首領')}: ${esc(erL(ERD[el].b))} · ${L('Cleared','通關')} ${cl[el]||0}× · ${L('Awakened','已覺醒')} ${a}/${n}${awkFull(el)?' ✦':''}</small></div></div>`}).join('');
 open(`<h2>🌀 ${L('Rift Sage','裂隙賢者')}</h2><p>${L('Elemental fruits sleep. In the Elemental Rift, they can wake up. Bring an elemental fruit — any level is fine, the rift grows with you.','元素果實正在沉睡。在元素裂隙裡，它們可以甦醒。帶著元素果實來 —— 任何等級都可以，裂隙會跟著你變強。')}</p>
 <div class="row"><div><b>${L('Your fruit','你的果實')}: ${f?esc(erFName(f)):L('none','沒有')}</b><small>${ok?L('This fruit can be awakened here.','這顆果實可以在這裡覺醒。'):L('Equip an elemental fruit to enter: Flame, Frost, Gale, Storm, Magma, Shadow, Dune or Prism.','裝備元素果實才能進入：火焰、冰霜、狂風、風暴、熔岩、暗影、沙丘或稜鏡。')}</small></div><div>💠 ${save.ash||0} ${L('shards','碎片')}</div></div>
 ${rows}
 <div class="acts">${ok?`<button class="btn" data-c="erGo">🌀 ${L('Enter the','進入')} ${esc(erL(ERD[f].r))}</button><button class="btn alt" data-c="awkOpen">✦ ${L('Awakening Altar','覺醒祭壇')}</button>`:''}<button class="btn alt" data-c="close">${L('Close','關閉')}</button></div>`,'rift')}
/* ---------- starting and ending ---------- */
function erStart(el,co){if(ER||!isEF(el))return;save.vx=save.vx||{};save.vx["i"+ERI.id]=1;save.erHome=save.erHome||{x:P.x,y:P.y};store();CMD.close();tpTo(ERX,ERY+300);P.face=-Math.PI/2;
 ER={el,co:co||0,stage:-1,lv:Math.max(1,save.lv|0),t:0,kc:0,obj:[],q:null,mobs:[],cold:0,dark:0,sand:0,hud:'',done:0,pt:0};erNext(0);
 banner('🌀 '+erL(ERD[el].r),L('Awaken your ','覺醒你的')+erFName(el));doCallout(erL(ERD[el].r).toUpperCase(),erCol(el));try{SFX.quest()}catch(e){}}
function erClear(){for(const m of mobs)if(m.er)m.dead=1;mobs=mobs.filter(m=>!m.er);if(arena&&arena.m&&arena.m.er)endArena()}
function erEnd(win){if(!ER)return;const el=ER.el;erClear();ER=null;const h=save.erHome;delete save.erHome;store();
 if(!win)banner(L('The rift closed','裂隙關閉了'),L('Come back and try again!','回來再試一次！'));
 setTimeout(()=>{try{if(inER()){if(h&&!(Math.abs(h.x-ERX)<900&&Math.abs(h.y-ERY)<700))tpTo(h.x,h.y);else{const I=IS[8];tpTo(I.c[0],I.c[1]+60)}}}catch(e){}},win?200:50)}
setTimeout(()=>{try{if(!ER&&save&&save.erHome){const h=save.erHome;delete save.erHome;store();if(inER())tpTo(h.x,h.y)}}catch(e){}},3200);
CMD.erGo=()=>{const f=save.eq&&save.eq.fruit;if(!isEF(f)){notify('🌀',L('Equip an elemental fruit first','先裝備元素果實'),'#b89aff');return}if(ER||P.dead||(typeof MP!=='undefined'&&MP.duel)||(typeof HVT!=='undefined'&&HVT)||(typeof TUT!=='undefined'&&TUT))return;
 erStart(f,0);try{if(typeof inParty==='function'&&inParty()){ER.co=1;mpParty({t:'erj',el:f,n:mpName()})}}catch(e){}};
CMD.erLeave=()=>{if(ER)erEnd(false)};
/* ---------- objects for each stage ---------- */
const ERP=(n,rx,ry,off)=>Array.from({length:n},(_,i)=>{const b=i/n*6.283+(off||0)-1.57;return{x:ERX+Math.cos(b)*rx,y:ERY+Math.sin(b)*ry}});
function erMob(base,x,y,o){const m=mk(base,x,y,ERI.id,0),lv=ER.lv;Object.assign(m,{er:1,temp:1,prov:1,lv,hx:x,hy:y,aggro:1},o||{});const hp=Math.round(ehp(lv)*(o&&o.hpx||1));m.hp=m.max=hp;m.dmg=Math.round(edmg(lv)*(o&&o.dmx!=null?o.dmx:1));m.e=Object.assign({},m.e,{n:m.n,drop:null,world:0,raid:0});mobs.push(m);return m}
function erObjMob(type,x,y,name,hpx){return erMob('crab',x,y,{erObj:type,n:name,hpx:hpx||2.4,dmx:0,r:type==='tornado'?40:34,spd:0})}
function erNext(i){if(!ER)return;if(i<=ER.stage)return;ER.stage=i;ER.kc=0;ER.obj=[];ER.cold=0;ER.t=0;ER.pt=0;for(const m of mobs)if(m.er&&!m.erb)m.dead=1;
 const d=ERD[ER.el],q=i<2?d.q[i]:i===2?ERW:ERB;ER.q=q;ER.dark=q.dark?1e9:0;ER.sand=q.sand?1e9:0;
 const col=erCol(ER.el),lv=ER.lv;
 if(q.k==='lightall'||q.k==='standeach'){ER.obj=ERP(q.n,400,270,.3).map(p=>({...p,p:0,on:0,done:0}))}
 else if(q.k==='break'){const ps=ERP(q.n,380,260,.5);const nm={totem:L('Ice Totem','冰圖騰'),crystal:L('Ice Crystal','冰晶'),tornado:L('Tornado','龍捲風'),nest:L('Scarab Nest','聖甲蟲巢穴')}[q.o];for(const p of ps){const m=erObjMob(q.o,p.x,p.y,nm,q.o==='nest'?4:2.4);m.erq=1;m.sp2=R(2,q.spawn||6);if(q.move){m.vx=R(-1,1);m.vy=R(-1,1)}}
  if(q.cold)ER.obj=ERP(3,250,170,1).map(p=>({...p,fire:1}))}
 else if(q.k==='collect'){ER.obj=Array.from({length:q.n},(_,k)=>{const b=R(0,6.283),r=Math.sqrt(R(.15,1));return{x:ERX+Math.cos(b)*540*r,y:ERY+Math.sin(b)*360*r,vx:q.move?R(-90,90):0,vy:q.move?R(-70,70):0,done:0,ph:R(0,6)}});
  if(q.wind)ER.wind=[[-460,-200,460,-200],[460,60,-460,60],[-300,250,300,-280],[300,280,-300,-250]].map(w=>({x0:ERX+w[0],y0:ERY+w[1],x1:ERX+w[2],y1:ERY+w[3]}))}
 else if(q.k==='tower'){ER.obj=ERP(q.n,360,240,.78).map(p=>({...p,done:0}))}
 else if(q.k==='chain'){const pts=[[-420,170],[-180,-120],[60,170],[300,-150],[470,120]];ER.obj=pts.map(p=>({x:ERX+p[0],y:ERY+p[1],done:0}));ER.cur=0;ER.safe=4}
 else if(q.k==='hunt'){for(let k=0;k<q.n;k++){const b=R(0,6.283),r=R(200,520);erMob('hound',ERX+Math.cos(b)*r,ERY+Math.sin(b)*r*.66,{erq:1,erShade:1,n:L('Shadow Clone','影子分身'),hpx:1.4,dmx:.8})}}
 else if(q.k==='mirror'){ER.obj=ERP(q.n,330,230,.78).map(p=>({...p,a:R(0,6.283),lock:0}))}
 else if(q.k==='wave'){ER.wave=0;erWave()}
 else if(q.k==='boss'){erBoss()}
 banner((i<3?`${L('Stage','階段')} ${i+1}/4 · `:'👑 ')+erL(q.t),erL(q.d));try{SFX.quest()}catch(e){}ring(P.x,P.y,140,col,.6)}
function erWave(){ER.wave++;const n=4+ER.wave+(ER.co?2:0);for(let k=0;k<n;k++){const b=k/n*6.283,base=['brute','spitter','hound'][k%3];erMob(base,ERX+Math.cos(b)*420,ERY+Math.sin(b)*280,{erq:1,n:erFName(ER.el).split(' ')[0]+' '+L('Guardian','守護者'),hpx:2.2,dmx:1.1})}banner(`${L('Wave','第')} ${ER.wave}/2${L('',' 波')}`,L('Defeat the guardians','打敗守護者'))}
function erStageDone(){if(!ER||ER.adv)return;const i=ER.stage;ER.adv=1;ring(P.x,P.y,200,erCol(ER.el),.7);burst(P.x,P.y,erCol(ER.el),30,1.3);text(P.x,P.y-70,L('Stage complete!','階段完成！'),'#ffd23a',20);try{SFX.lvl()}catch(e){}
 try{if(ER.co)mpParty({t:'erc',i:i+1})}catch(e){}after(1.6,()=>{if(ER){ER.adv=0;erNext(i+1)}})}
/* ---------- the stage rules, every frame ---------- */
{const _u=update;update=function(dt){_u(dt);try{erTick(dt)}catch(e){}}}
function erTick(dt){if(!ER)return;if(P.dead){ER.deadT=(ER.deadT||0)+dt;if(ER.deadT>1.2)erEnd(false);return}ER.deadT=0;if(!inER()){erEnd(false);return}
 const q=ER.q,col=erCol(ER.el);ER.t+=dt;if(ER.adv)return;
 const near=(o,r)=>D(P.x,P.y,o.x,o.y)<r;
 if(q.k==='lightall'){let all=1;for(const o of ER.obj){if(near(o,70)){o.p=Math.min(q.stand,o.p+dt);if(o.p>=q.stand&&!o.on){o.on=q.decay;burst(o.x,o.y-20,col,16,1);try{SFX.magic()}catch(e){}}}else if(!o.on)o.p=Math.max(0,o.p-dt*.5);if(o.on){o.on-=dt;if(o.on<=0){o.on=0;o.p=0;text(o.x,o.y-50,L('It went out!','熄滅了！'),'#ff8a7a',14)}}if(!o.on)all=0}ER.kc=ER.obj.filter(o=>o.on).length;if(all)erStageDone()}
 else if(q.k==='standeach'){for(const o of ER.obj){if(o.done)continue;const r=q.hidden?60:75;if(near(o,r)){o.p+=dt;if(o.p>=q.stand){o.done=1;burst(o.x,o.y,col,22,1.1);ring(o.x,o.y,90,col,.5);try{SFX.chest()}catch(e){}text(o.x,o.y-50,q.o==='dig'?L('Relic found!','找到遺物！'):L('Done!','完成！'),'#ffd23a',16)}}else o.p=Math.max(0,o.p-dt*.3)}
  if(q.pulse){ER.pt+=dt;if(ER.pt>=q.pulse){ER.pt=0;for(const o of ER.obj)if(!o.done)cs2W(o.x,o.y,80,.8,edmg(ER.lv)*.7,ER.el==='frost'?'#bfe8ff':'#ff6a2a',ER.el==='frost'?{slow:1.2}:{burn:2})}}
  ER.kc=ER.obj.filter(o=>o.done).length;if(ER.kc>=q.n)erStageDone()}
 else if(q.k==='break'){const left=mobs.filter(m=>m.er&&m.erObj&&!m.dead);ER.kc=q.n-left.length;
  for(const m of left){if(m.erObj==='tornado'){m.x+=m.vx*120*dt;m.y+=m.vy*90*dt;if(Math.abs(m.x-ERX)>520)m.vx=-Math.sign(m.x-ERX)*Math.abs(m.vx);if(Math.abs(m.y-ERY)>330)m.vy=-Math.sign(m.y-ERY)*Math.abs(m.vy);if(Math.random()<dt*.6){m.vx=R(-1,1);m.vy=R(-1,1)}const d=D(P.x,P.y,m.x,m.y);if(d<240&&d>30&&!P.fly){const a=Math.atan2(m.y-P.y,m.x-P.x);mv(P,Math.cos(a)*110*dt,Math.sin(a)*110*dt,1)}}
   if(m.erObj==='nest'){m.sp2-=dt;if(m.sp2<=0){m.sp2=q.spawn;if(mobs.filter(k=>k.er&&k.erScar&&!k.dead).length<8){const s=erMob('scorpion',m.x+R(-40,40),m.y+R(20,50),{erScar:1,n:L('Scarab','聖甲蟲'),hpx:.7,dmx:.7,r:16});burst(s.x,s.y,'#e8c890',10,.8)}}}}
  if(q.cold){let warm=0;for(const o of ER.obj)if(o.fire&&near(o,130))warm=1;ER.cold=Math.max(0,Math.min(1,ER.cold+(warm?-.5:.07)*dt));if(ER.cold>=1){ER.ct=(ER.ct||0)+dt;if(ER.ct>.6){ER.ct=0;hurtP(maxHp()*.06,{slow:1},1);text(P.x,P.y-50,L('Freezing!','凍僵了！'),'#bfe8ff',14)}}}
  if(!left.length)erStageDone()}
 else if(q.k==='collect'){for(const o of ER.obj){if(o.done)continue;if(q.move){o.x+=o.vx*dt;o.y+=o.vy*dt;const d=D(P.x,P.y,o.x,o.y);if(d<160){const a=Math.atan2(o.y-P.y,o.x-P.x);o.x+=Math.cos(a)*60*dt;o.y+=Math.sin(a)*60*dt}erKeep(o)}
   if(near(o,46)){o.done=1;burst(o.x,o.y,col,14,.9);try{SFX.pickup()}catch(e){}}}
  if(q.wind){for(const w of ER.wind){const dx=w.x1-w.x0,dy=w.y1-w.y0,l=Math.hypot(dx,dy),ux=dx/l,uy=dy/l,px=P.x-w.x0,py=P.y-w.y0,t=px*ux+py*uy,off=Math.abs(px*uy-py*ux);if(t>0&&t<l&&off<55){mv(P,ux*330*dt,uy*330*dt,1);if(Math.random()<dt*20)addFx&&burst(P.x,P.y,'#d8fff0',2,.4)}}}
  if(q.strikes){ER.pt+=dt;if(ER.pt>1.1){ER.pt=0;for(let k=0;k<2;k++)cs2W(ERX+R(-520,520),ERY+R(-340,340),70,1,edmg(ER.lv)*.8,'#c99bff',{stun:.4})}}
  ER.kc=ER.obj.filter(o=>o.done).length;if(ER.kc>=q.n)erStageDone()}
 else if(q.k==='tower'){ER.pt+=dt;if(ER.pt>2.4){ER.pt=0;const x=P.x,y=P.y;cs2W(x,y,85,1,edmg(ER.lv)*.9,'#c99bff',{stun:.3});after(1,()=>{if(!ER||ER.q!==q)return;for(const o of ER.obj)if(!o.done&&D(x,y,o.x,o.y)<120){o.done=1;ring(o.x,o.y,130,'#fff59a',.6);burst(o.x,o.y-60,'#fff59a',26,1.4);shake=Math.max(shake,8);text(o.x,o.y-90,L('Tower charged!','塔充電了！'),'#fff59a',16);try{SFX.zap()}catch(e){}}})}
  ER.kc=ER.obj.filter(o=>o.done).length;if(ER.kc>=q.n)erStageDone()}
 else if(q.k==='chain'){const cur=ER.obj[ER.cur];if(cur&&near(cur,70)){cur.done=1;ER.cur++;burst(cur.x,cur.y,'#ffd27a',16,1);try{SFX.pickup()}catch(e){}}
  ER.safe-=dt;let safe=ER.safe>0||P.fly;for(const o of ER.obj)if((o.done||o===ER.obj[ER.cur])&&near(o,80))safe=1;
  if(!safe){ER.ct=(ER.ct||0)+dt;if(ER.ct>.5){ER.ct=0;hurtP(maxHp()*.05,{burn:1},1)}}
  ER.kc=ER.cur;if(ER.cur>=q.n)erStageDone()}
 else if(q.k==='hunt'){ER.kc=q.n-mobs.filter(m=>m.er&&m.erShade&&!m.dead).length;if(ER.kc>=q.n)erStageDone()}
 else if(q.k==='mirror'){for(const o of ER.obj){const want=Math.atan2(ERY-o.y,ERX-o.x),ok=Math.abs(AD(o.a,want))<.2;if(o.lock)continue;if(near(o,60)){o.a+=1.5*dt;o.st=1}else{if(o.st&&ok){o.lock=1;ring(o.x,o.y,80,'#fff',.5);burst(ERX,ERY,'#ffffff',12,1);try{SFX.magic()}catch(e){}}o.st=0}}
  ER.kc=ER.obj.filter(o=>o.lock).length;if(ER.kc>=q.n)erStageDone()}
 else if(q.k==='wave'){if(!mobs.some(m=>m.er&&m.erq&&!m.dead)){if(ER.wave<2)erWave();else erStageDone()}}
 if(ER.dark>0)ER.dark-=dt;if(ER.sand>0)ER.sand-=dt}
/* ---------- drawing the stage objects (on the floor) ---------- */
function erDrawObj(){const q=ER.q,col=erCol(ER.el);if(!q)return;
 const glow=(x,y,r,c,a)=>{const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,c);gr.addColorStop(1,'rgba(0,0,0,0)');g.globalAlpha=a;g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,6.28);g.fill();g.globalAlpha=1};
 const prog=(o,f,c)=>{if(f<=0||f>=1)return;g.strokeStyle=c;g.lineWidth=5;g.beginPath();g.arc(o.x,o.y-4,44,-1.57,-1.57+6.283*f);g.stroke()};
 if(q.k==='lightall'){for(const o of ER.obj){shd(o.x,o.y+10,22,7);const lan=q.o==='lantern';g.fillStyle=lan?'#3a3050':'#5a4a3a';g.fillRect(o.x-6,o.y-30,12,36);g.fillStyle=lan?'#6a5a8a':'#8a6a4a';g.beginPath();g.ellipse(o.x,o.y-32,18,7,0,0,6.28);g.fill();
  if(o.on){const k=o.on/q.decay;glow(o.x,o.y-40,70,lan?'#d8c8ff':'#ffb040',.6*k+.2);for(let i=0;i<3;i++){const fl=Math.sin(T*9+i*2)*4;g.fillStyle=i?'#ffd27a':(lan?'#b89aff':'#ff6a2a');g.beginPath();g.ellipse(o.x+fl*.5,o.y-42-i*5,9-i*2.5,15-i*3,0,0,6.28);g.fill()}
   g.fillStyle='rgba(0,0,0,.5)';g.fillRect(o.x-24,o.y+16,48,5);g.fillStyle=k<.3?'#ff6a5a':'#ffd23a';g.fillRect(o.x-24,o.y+16,48*k,5)}
  else{g.fillStyle='rgba(255,255,255,.25)';g.font='700 13px Nunito,sans-serif';g.textAlign='center';g.fillText(L('unlit','未點燃'),o.x,o.y+28)}prog(o,o.p/q.stand,'#ffd23a')}}
 if(q.k==='standeach'){for(const o of ER.obj){if(o.done){g.globalAlpha=.5}
  if(q.o==='dig'){const d=D(P.x,P.y,o.x,o.y);if(o.done){g.fillStyle='#6a5030';g.beginPath();g.ellipse(o.x,o.y,30,12,0,0,6.28);g.fill();g.fillStyle='#ffd23a';g.fillRect(o.x-6,o.y-14,12,10)}else if(d<280){const a=(1-d/280);glow(o.x,o.y,40,'#ffe9a0',a*.8);for(let i=0;i<3;i++){const b=T*3+i*2.1;g.fillStyle=`rgba(255,240,180,${a})`;g.fillRect(o.x+Math.cos(b)*16-2,o.y+Math.sin(b)*8-2,4,4)}}}
  else{const c2=q.o==='geyser'?'#bfe8ff':'#ff6a2a';g.fillStyle=q.o==='geyser'?'#3a5a70':'#4a2418';g.beginPath();g.ellipse(o.x,o.y,40,16,0,0,6.28);g.fill();if(!o.done){glow(o.x,o.y,60,c2,.4+.3*Math.sin(T*5));g.fillStyle=c2;for(let i=0;i<4;i++){const h=(T*60+i*20)%50;g.globalAlpha=1-h/50;g.beginPath();g.arc(o.x+Math.sin(i*3+T*4)*8,o.y-h,5,0,6.28);g.fill()}g.globalAlpha=1}else{g.fillStyle=q.o==='geyser'?'#e8f8ff':'#5a5a60';g.beginPath();g.ellipse(o.x,o.y-4,32,13,0,0,6.28);g.fill()}}
  g.globalAlpha=1;if(!o.done)prog(o,o.p/q.stand,'#ffd23a')}}
 if(q.k==='break'&&q.cold){for(const o of ER.obj){glow(o.x,o.y-10,130,'#ffb040',.28);g.fillStyle='#5a3a20';g.fillRect(o.x-18,o.y-4,36,8);for(let i=0;i<3;i++){g.fillStyle=i?'#ffd27a':'#ff6a2a';g.beginPath();g.ellipse(o.x+Math.sin(T*8+i)*3,o.y-12-i*6,12-i*3,16-i*4,0,0,6.28);g.fill()}}}
 if(q.k==='collect'){if(q.wind)for(const w of ER.wind){g.strokeStyle='rgba(216,255,240,.18)';g.lineWidth=90;g.lineCap='round';g.beginPath();g.moveTo(w.x0,w.y0);g.lineTo(w.x1,w.y1);g.stroke();g.lineCap='butt';const l=D(w.x0,w.y0,w.x1,w.y1),a=Math.atan2(w.y1-w.y0,w.x1-w.x0);for(let s=(T*160)%80;s<l;s+=80){const x=w.x0+Math.cos(a)*s,y=w.y0+Math.sin(a)*s;g.strokeStyle='rgba(216,255,240,.6)';g.lineWidth=3;g.beginPath();g.moveTo(x-Math.cos(a-.6)*14,y-Math.sin(a-.6)*14);g.lineTo(x,y);g.lineTo(x-Math.cos(a+.6)*14,y-Math.sin(a+.6)*14);g.stroke()}}
  for(const o of ER.obj){if(o.done)continue;const y=o.y-14+Math.sin(T*3+o.ph)*5;glow(o.x,y,34,col,.7);g.fillStyle='#fff';g.beginPath();g.arc(o.x,y,7,0,6.28);g.fill();g.fillStyle=col;g.beginPath();g.arc(o.x,y,4,0,6.28);g.fill()}}
 if(q.k==='tower'){for(const o of ER.obj){shd(o.x,o.y+8,24,8);g.fillStyle='#4a4a5a';g.beginPath();g.moveTo(o.x-16,o.y+4);g.lineTo(o.x-6,o.y-80);g.lineTo(o.x+6,o.y-80);g.lineTo(o.x+16,o.y+4);g.fill();g.fillStyle=o.done?'#fff59a':'#7a7a8a';g.beginPath();g.arc(o.x,o.y-86,10,0,6.28);g.fill();if(o.done){glow(o.x,o.y-86,60,'#fff59a',.6+.3*Math.sin(T*10));g.strokeStyle='#fff59a';g.lineWidth=2;g.beginPath();g.moveTo(o.x,o.y-86);for(let i=1;i<5;i++)g.lineTo(o.x+R(-10,10),o.y-86+i*20);g.stroke()}else{g.strokeStyle='rgba(255,245,154,.35)';g.setLineDash([6,6]);g.beginPath();g.arc(o.x,o.y,120,0,6.28);g.stroke();g.setLineDash([])}}}
 if(q.k==='chain'){ER.obj.forEach((o,i)=>{const cur=i===ER.cur;g.fillStyle=o.done?'#4a4a50':cur?'#6a6a70':'#3a2a2a';g.beginPath();g.ellipse(o.x,o.y,70,30,0,0,6.28);g.fill();if(cur){g.strokeStyle=`rgba(140,220,255,${.6+.3*Math.sin(T*6)})`;g.lineWidth=4;g.beginPath();g.ellipse(o.x,o.y,74,33,0,0,6.28);g.stroke();g.fillStyle='#bfe8ff';g.font='900 18px Nunito,sans-serif';g.textAlign='center';g.fillText('▼',o.x,o.y-30-Math.abs(Math.sin(T*4))*8)}if(o.done){g.fillStyle='rgba(140,220,255,.25)';g.beginPath();g.ellipse(o.x,o.y,70,30,0,0,6.28);g.fill()}})}
 if(q.k==='mirror'){const cx=ERX,cy=ERY;glow(cx,cy-20,90,'#ffffff',.5+.2*Math.sin(T*3));g.fillStyle='#e8f0ff';g.beginPath();g.moveTo(cx,cy-60);g.lineTo(cx+18,cy-20);g.lineTo(cx,cy+4);g.lineTo(cx-18,cy-20);g.closePath();g.fill();
  for(const o of ER.obj){const want=Math.atan2(cy-o.y,cx-o.x),ok=o.lock||Math.abs(AD(o.a,want))<.2,hue=['#ff6a8a','#ffd23a','#6af0c0','#8ab0ff'][ER.obj.indexOf(o)%4];
   g.strokeStyle=hue;g.globalAlpha=ok?.9:.35;g.lineWidth=ok?7:3;g.beginPath();g.moveTo(o.x,o.y-20);g.lineTo(o.x+Math.cos(o.a)*(ok?D(o.x,o.y,cx,cy):420),o.y-20+Math.sin(o.a)*(ok?D(o.x,o.y,cx,cy):420));g.stroke();g.globalAlpha=1;
   shd(o.x,o.y+6,24,8);g.save();g.translate(o.x,o.y-20);g.rotate(o.a+1.57);g.fillStyle='#8a8aa0';g.fillRect(-20,-4,40,8);g.fillStyle=o.lock?'#ffffff':'#cfe0ff';g.fillRect(-18,-2,36,3);g.restore();if(o.lock){g.fillStyle='#ffd23a';g.font='900 14px Nunito,sans-serif';g.textAlign='center';g.fillText('✓',o.x,o.y+26)}}}}
/* ---------- raid creatures ---------- */
{const _um=upMob;upMob=function(m,dt){if(m.erObj){if(m.dead)return;m.kx=m.ky=0;m.flash=Math.max(0,(m.flash||0)-dt);m.x=Math.max(ERX-560,Math.min(ERX+560,m.x));return}if(m.erb)return erBossAI(m,dt);return _um.apply(this,arguments)}}
{const _dm=drawMob;drawMob=function(m){if(!m.er)return _dm.apply(this,arguments);if(m.dead||!ER)return;const col=erCol(ER.el);
 if(m.erShade&&D(P.x,P.y,m.x,m.y)>240)return;
 if(m.erObj)erDrawThing(m,col);else if(m.erb)erDrawBoss(m,col);else erDrawCreature(m,m.erScar?'#e8c890':col);
 if(!m.erb&&m.hp<m.max){const w=Math.max(40,m.r*1.6);g.fillStyle='rgba(0,0,0,.55)';g.fillRect(m.x-w/2,m.y-m.r-26,w,6);g.fillStyle=m.erObj?'#ffd23a':'#ff5a4a';g.fillRect(m.x-w/2,m.y-m.r-26,w*m.hp/m.max,6)}}}
function erDrawCreature(m,col){const x=m.x,y=m.y,r=m.r||22,b=Math.sin(T*6+m.x)*2;shd(x,y+r*.8,r*.9,r*.3);g.save();if(m.flash>0)g.globalAlpha=.6;
 const gr=g.createRadialGradient(x,y-r*.3+b,2,x,y+b,r*1.1);gr.addColorStop(0,m.erShade?'#3a2a5a':'#ffffff');gr.addColorStop(.35,m.erShade?'#1a1028':col);gr.addColorStop(1,m.erShade?'#05020a':cuDark(col,.45));g.fillStyle=gr;g.beginPath();g.ellipse(x,y+b,r*.85,r,0,0,6.28);g.fill();
 g.fillStyle=col;for(let i=0;i<5;i++){const a=-1.57+(i-2)*.45,h=r*(.6+.25*Math.sin(T*8+i));g.beginPath();g.moveTo(x+Math.cos(a)*r*.6-5,y+b+Math.sin(a)*r*.7);g.lineTo(x+Math.cos(a)*(r*.6+h),y+b+Math.sin(a)*(r*.7+h));g.lineTo(x+Math.cos(a)*r*.6+5,y+b+Math.sin(a)*r*.7);g.fill()}
 const fx=Math.cos(m.face||1.57)*r*.2;g.fillStyle=m.erShade?'#ff3a6a':'#fff';g.beginPath();g.arc(x-r*.28+fx,y-r*.2+b,r*.13,0,6.28);g.arc(x+r*.28+fx,y-r*.2+b,r*.13,0,6.28);g.fill();g.restore()}
function erDrawThing(m,col){const x=m.x,y=m.y,t=m.erObj;g.save();if(m.flash>0)g.globalAlpha=.6;
 if(t==='tornado'){for(let i=0;i<7;i++){const k=i/7,w=14+k*34,yy=y-k*90;g.strokeStyle=`rgba(216,255,240,${.75-k*.4})`;g.lineWidth=5;g.beginPath();g.ellipse(x+Math.sin(T*5+i)*8,yy,w,w*.3,0,T*6+i,T*6+i+4.5);g.stroke()}}
 else if(t==='nest'){shd(x,y+18,44,12);g.fillStyle='#7a5a3a';g.beginPath();g.ellipse(x,y,44,30,0,0,6.28);g.fill();g.fillStyle='#4a3420';for(let i=0;i<5;i++){g.beginPath();g.arc(x+Math.cos(i*1.3)*22,y+Math.sin(i*1.3)*12-4,6,0,6.28);g.fill()}g.fillStyle='#e8c890';g.beginPath();g.arc(x,y-6+Math.sin(T*6)*2,7,0,6.28);g.fill()}
 else{const ice=t!=='totem';shd(x,y+16,30,9);g.fillStyle=ice?'#bfe8ff':'#9ad0f0';g.strokeStyle='#ffffff';g.lineWidth=2;g.beginPath();g.moveTo(x,y-70);g.lineTo(x+22,y-20);g.lineTo(x+14,y+12);g.lineTo(x-14,y+12);g.lineTo(x-22,y-20);g.closePath();g.fill();g.stroke();g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.moveTo(x-4,y-56);g.lineTo(x+6,y-30);g.lineTo(x-8,y-10);g.closePath();g.fill();if(!ice){g.fillStyle='#2a4a6a';g.fillRect(x-10,y-34,6,6);g.fillRect(x+4,y-34,6,6)}}
 g.restore()}
/* ---------- the bosses ---------- */
function erBoss(){const el=ER.el,lv=ER.lv,m=mk('crab',ERX,ERY-120,ERI.id,0),hp=Math.round(ehp(lv)*28*(ER.co?1.6:1));
 Object.assign(m,{t:'er_'+el,er:1,erb:1,boss:1,temp:1,prov:1,lv,hp,max:hp,dmg:edmg(lv),hx:ERX,hy:ERY,ar:700,r:46,spd:0,aggro:1,ai:{t:2.2,k:0},n:erL(ERD[el].b)});
 m.e=Object.assign({},m.e,{n:m.n,title:erL(ERD[el].r),drop:null,world:0,raid:0,boss:1});mobs.push(m);ER.boss=m;startArena(m);doCallout(m.n.toUpperCase(),erCol(el));shake=Math.max(shake,10);ring(m.x,m.y,260,erCol(el),.8)}
const ERBM={
 flame:[['Flame Pillars','火焰柱'],['Fire Wave','烈焰波'],['Meteor Rain','流星雨']],frost:[['Ice Spikes','冰刺'],['Frozen Ring','冰封之環'],['Blizzard','暴風雪']],
 gale:[['Cyclone','氣旋'],['Wind Blades','風刃'],['Sky Dive','天空俯衝']],storm:[['Chain Lightning','連鎖閃電'],['Thunder Ring','雷霆之環'],['Storm Call','風暴召喚']],
 magma:[['Eruption','火山爆發'],['Lava Slam','熔岩重擊'],['Magma Rivers','熔岩河']],shadow:[['Shadow Clones','暗影分身'],['Void Darkness','虛空黑暗'],['Blink Strike','瞬影突襲']],
 dune:[['Quicksand','流沙'],['Sand Spears','沙之長矛'],['Sandstorm','沙塵暴']],prism:[['Prism Beam','稜鏡光束'],['Refraction','折射'],['Blinding Flash','致盲閃光']]};
function erBossAI(m,dt){if(m.dead||!ER)return;const ai=m.ai,el=ER.el,col=erCol(el),a0=Math.atan2(P.y-m.y,P.x-m.x),d0=D(P.x,P.y,m.x,m.y),f=m.hp/m.max,ph=f<.5?2:1,dm=edmg(m.lv)*(1.25+.25*ph);m.face=a0;m.flash=Math.max(0,(m.flash||0)-dt);
 if(m.stun>0){m.stun-=dt;return}if(m.frz>0){m.frz-=dt;return}if(ph!==m.ph2){if(m.ph2){banner(m.n,L('is getting angry!','生氣了！'));ring(m.x,m.y,260,col,.6);shake=Math.max(shake,12)}m.ph2=ph}
 if(m.jump>0){m.jump-=dt;return}
 if(d0>140){const sp=80+30*ph,nx=m.x+Math.cos(a0)*sp*dt,ny=m.y+Math.sin(a0)*sp*dt;if(Math.abs(nx-ERX)<580&&Math.abs(ny-ERY)<380){m.x=nx;m.y=ny}}
 m.mt=(m.mt||0)-dt;ai.t-=dt;if(ai.t>0)return;ai.t=Math.max(1.1,2.3-.5*ph);const k=ai.k++%4;
 if(k===3){hz({k:'cone',x:m.x,y:m.y,r:170,a:a0,w:.9,warn:.6,dmg:dm*.8,col});return}
 const nm=ERBM[el][k];m.mn=erL(nm);m.mt=1.4;erBossMove(m,el,k,dm,ph,col,a0)}
function erBossMove(m,el,k,dm,ph,col,a0){const px=P.x,py=P.y,W2=(x,y,r,w,d,eff,c)=>cs2W(x,y,r,w,d,c||col,eff);
 if(el==='flame'){if(k===0){for(let i=0;i<4+ph;i++){const b=i/(4+ph)*6.283;W2(px+Math.cos(b)*90,py+Math.sin(b)*60,70,.8+i*.08,dm,{burn:2})}W2(px,py,70,1.2,dm,{burn:2})}
  else if(k===1)hz({k:'cone',x:m.x,y:m.y,r:340,a:a0,w:.8,warn:.8,dmg:dm*1.2,col,eff:{burn:3}});
  else for(let i=0;i<6+ph*2;i++)W2(px+R(-220,220),py+R(-150,150),85,1+i*.12,dm,{burn:2},'#ff9a3a')}
 else if(el==='frost'){if(k===0){for(let j=-1;j<=1;j++)cs2Line(m.x,m.y,a0+j*.35,7,58,34,.6,.05,dm,'#bfe8ff',{slow:1.5})}
  else if(k===1){cs2Ring(m.x,m.y,170,12,48,.9,dm,'#bfe8ff',0,{root:1});if(ph>1)cs2Ring(m.x,m.y,300,16,48,1.3,dm,'#bfe8ff',.2,{root:1})}
  else for(let i=0;i<12;i++)W2(px+R(-260,260),py+R(-170,170),55,.8+i*.1,dm*.7,{slow:2},'#e8f8ff')}
 else if(el==='gale'){if(k===0)W2(m.x,m.y,280,1.1,dm,{pull:[m.x,m.y]},'#d8fff0');
  else if(k===1){for(let j=-ph;j<=ph;j++)cs2Line(m.x,m.y,a0+j*.4,8,56,30,.5,.04,dm,'#a8f0c8')}
  else{W2(px,py,120,1.1,dm*1.4,{push:[px,py,700]},'#a8f0c8');m.jump=1.1;after(1.1,()=>{if(m.dead)return;m.x=px;m.y=py-10;shake=Math.max(shake,10);ring(px,py,160,'#d8fff0',.4)})}}
 else if(el==='storm'){if(k===0){for(let i=0;i<4+ph;i++)after(i*.35,()=>{if(!m.dead)W2(P.x,P.y,70,.7,dm*.8,{stun:.3},'#fff59a')})}
  else if(k===1){cs2Ring(m.x,m.y,150,10,46,.8,dm,'#c99bff');cs2Ring(m.x,m.y,280,14,46,1.2,dm,'#c99bff',.2)}
  else for(let i=0;i<10+ph*3;i++)W2(ERX+R(-540,540),ERY+R(-350,350),70,1+R(0,.8),dm,{stun:.4},'#fff59a')}
 else if(el==='magma'){if(k===0){cs2Ring(m.x,m.y,140,9,55,.8,dm,'#ff3d1f',0,{burn:2});cs2Ring(m.x,m.y,270,13,55,1.2,dm,'#ff6a2a',.2,{burn:2})}
  else if(k===1){W2(px,py,170,1.3,dm*1.6,{burn:3},'#ff3d1f');m.jump=1.3;after(1.3,()=>{if(m.dead)return;m.x=px;m.y=py-10;shake=Math.max(shake,16);burst(px,py,'#ff6a2a',30,1.4)})}
  else{for(let i=0;i<4;i++)cs2Line(m.x,m.y,i*1.571+(ph>1?.785:0),9,60,34,.6,.05,dm,'#ff6a2a',{burn:2})}}
 else if(el==='shadow'){if(k===0){for(let i=0;i<1+ph;i++){const s=erMob('hound',m.x+R(-80,80),m.y+R(-60,60),{erShade2:1,n:L('Shadow Clone','影子分身'),hpx:1,dmx:.7});burst(s.x,s.y,'#6b4fa8',14,1)}}
  else if(k===1){ER.dark=4.5;for(let i=0;i<8;i++)W2(px+R(-200,200),py+R(-140,140),70,1+i*.15,dm,null,'#6b4fa8')}
  else{after(.5,()=>{if(m.dead)return;const b=P.face+Math.PI;m.x=P.x+Math.cos(b)*90;m.y=P.y+Math.sin(b)*70;burst(m.x,m.y,'#6b4fa8',20,1);hz({k:'cone',x:m.x,y:m.y,r:200,a:Math.atan2(P.y-m.y,P.x-m.x),w:.8,warn:.45,dmg:dm*1.3,col:'#9a7ad8'})})}}
 else if(el==='dune'){if(k===0)W2(px,py,180,1.2,dm*.6,{slow:2.5,pull:[px,py]},'#c8a060');
  else if(k===1){for(let i=0;i<6+ph*2;i++)cs2Line(m.x,m.y,i/(6+ph*2)*6.283,7,56,30,.6,.05,dm,'#e8c890')}
  else{ER.sand=Math.max(ER.sand,5);for(let i=0;i<10;i++)W2(px+R(-260,260),py+R(-170,170),60,1+i*.12,dm*.8,null,'#e8c890')}}
 else if(el==='prism'){if(k===0){const s=R(0,6.283);for(let i=0;i<10;i++)after(i*.09,()=>{if(!m.dead)cs2Line(m.x,m.y,s+i*.22*(ph>1?1.4:1),8,58,28,.45,.03,dm*.6,['#ff6a8a','#ffd23a','#6af0c0','#8ab0ff'][i%4])})}
  else if(k===1){for(let i=0;i<6;i++)cs2Line(m.x,m.y,i*1.047+R(0,.5),8,60,30,.6,.05,dm,['#ff6a8a','#ffd23a','#6af0c0','#8ab0ff','#d89aff','#ffffff'][i])}
  else{ER.flashT=.8;after(.3,()=>{flash=Math.max(flash||0,.55)});for(let i=0;i<6;i++)W2(px+R(-120,120),py+R(-90,90),80,.9+i*.1,dm,null,'#ffffff')}}}
function erDrawBoss(m,col){const x=m.x,y=m.y-(m.jump>0?Math.sin(Math.min(1,(1.2-m.jump)/1.2)*Math.PI)*140:0),r=m.r,b=Math.sin(T*3)*3,el=ER.el;shd(m.x,m.y+r*.8,r*1.1,r*.35);g.save();if(m.flash>0)g.globalAlpha=.7;
 const gr0=g.createRadialGradient(x,y,0,x,y,r*2.4);gr0.addColorStop(0,col);gr0.addColorStop(1,'rgba(0,0,0,0)');g.globalAlpha=.35;g.fillStyle=gr0;g.beginPath();g.arc(x,y,r*2.4,0,6.28);g.fill();g.globalAlpha=m.flash>0?.7:1;
 for(let i=0;i<6;i++){const a=T*1.5+i*1.047;g.fillStyle=col;g.globalAlpha=.7;g.beginPath();g.arc(x+Math.cos(a)*r*1.4,y-r*.2+Math.sin(a)*r*.5,6,0,6.28);g.fill()}g.globalAlpha=m.flash>0?.7:1;
 const gr=g.createRadialGradient(x,y-r*.4+b,4,x,y+b,r*1.2);gr.addColorStop(0,'#ffffff');gr.addColorStop(.3,col);gr.addColorStop(1,cuDark(col,.35));g.fillStyle=gr;g.beginPath();g.ellipse(x,y+b,r*.9,r*1.05,0,0,6.28);g.fill();
 g.fillStyle=cuDark(col,.5);g.beginPath();g.ellipse(x-r*.95,y+r*.1+b,r*.32,r*.5,.3,0,6.28);g.ellipse(x+r*.95,y+r*.1+b,r*.32,r*.5,-.3,0,6.28);g.fill();
 g.fillStyle=el==='shadow'?'#1a1028':'#ffd23a';g.beginPath();g.moveTo(x-r*.5,y-r*.8+b);for(let i=0;i<=4;i++)g.lineTo(x-r*.5+i*r*.25,y-r*(i%2?.95:1.35)+b);g.lineTo(x+r*.5,y-r*.8+b);g.closePath();g.fill();
 const fx=Math.cos(m.face||1.57)*r*.15;g.fillStyle=el==='shadow'?'#ff3a6a':'#ffffff';g.shadowColor=g.fillStyle;g.shadowBlur=10;g.beginPath();g.ellipse(x-r*.3+fx,y-r*.25+b,r*.14,r*.09,0,0,6.28);g.ellipse(x+r*.3+fx,y-r*.25+b,r*.14,r*.09,0,0,6.28);g.fill();g.shadowBlur=0;
 if(m.mt>0&&m.mn){g.globalAlpha=Math.min(1,m.mt*2);g.font='900 12px Nunito,sans-serif';g.textAlign='center';g.fillStyle='#ffd23a';g.strokeStyle='rgba(0,0,0,.7)';g.lineWidth=3;const s='⚠️ '+m.mn;g.strokeText(s,x,y-r*1.6);g.fillText(s,x,y-r*1.6)}g.restore()}
/* ---------- winning ---------- */
{const _k=kill;kill=function(m){const was=m&&m.dead;_k.apply(this,arguments);try{if(m&&m.erb&&!was&&m.dead&&ER)erWin(1)}catch(e){}}}
function erWin(send){if(!ER||ER.won)return;ER.won=1;const el=ER.el;save.erw=save.erw||{};const first=!save.erw[el];save.erw[el]=(save.erw[el]||0)+1;const sh=3+(first?2:0);save.ash=(save.ash||0)+sh;save.coins=(save.coins||0)+Math.round(ecoin(ER.lv)*25);try{gain(exp(ER.lv)*12)}catch(e){}store();
 try{if(send&&ER.co)mpParty({t:'erw'})}catch(e){}
 setTimeout(()=>{banner(L('🌀 RIFT CLEARED','🌀 裂隙通關'),`+${sh} ${L('Awakening Shards','覺醒碎片')}${first?L(' (first clear bonus!)','（首次通關獎勵！）'):''}`);doCallout(L('RIFT CLEARED','裂隙通關'),erCol(el));for(let i=0;i<5;i++)after(i*.2,()=>ring(P.x,P.y,90+i*60,erCol(el),.5));try{SFX.quest()}catch(e){}},900);
 setTimeout(()=>{try{erEnd(true);setTimeout(()=>{try{if(isEF(save.eq.fruit))CMD.awkOpen()}catch(e){}},900)}catch(e){}},5200)}
/* ---------- co-op: invites, shared stages, shared boss health ---------- */
let ERINV=null;
{const _rv=mpRecv;mpRecv=function(code,d){if(d&&d.t==='pb'&&d.m&&['erj','erc','erd','erw','erq'].includes(d.m.t)){if(isHost()&&MP.members[code])mpBroadcast({t:'pb',fr:code,m:d.m},code);else if(MP.host!==code)return;const m=d.m;
  if(m.t==='erj'&&!ER&&isEF(m.el))erInvite(m);
  else if(m.t==='erq'&&ER)mpParty({t:'erc',i:ER.stage});
  else if(m.t==='erc'&&ER&&+m.i>ER.stage&&+m.i<=3){ER.adv=0;erNext(+m.i)}
  else if(m.t==='erd'&&ER&&ER.boss&&!ER.boss.dead){ER.boss.hp-=Math.max(0,+m.d||0);if(ER.boss.hp<=0){ER.boss.hp=1;ER.rx=1;try{dealDmg(ER.boss,5,0,0,null,null)}finally{if(ER)ER.rx=0}}}
  else if(m.t==='erw'&&ER)erWin(0);return}return _rv.apply(this,arguments)}}
function erInvite(m){ERINV={el:m.el,t:Date.now()};let b=document.getElementById('erInv');if(b)b.remove();b=document.createElement('div');b.id='erInv';b.style.cssText='position:fixed;left:50%;top:150px;transform:translateX(-50%);z-index:60;background:rgba(26,16,46,.95);border:2px solid #b89aff;border-radius:14px;padding:10px 14px;color:#f6ead0;font:700 13px Nunito,system-ui;text-align:center;max-width:90vw';
 b.innerHTML=`🌀 ${esc(String(m.n||'').slice(0,14))} ${L('opened the','打開了')} ${esc(erL(ERD[m.el].r))}<div style="margin-top:8px;display:flex;gap:8px;justify-content:center"><button class="btn" data-c="erJoin">${L('Join','加入')}</button><button class="btn alt" data-c="erNo">${L('Decline','拒絕')}</button></div>`;document.body.appendChild(b);b.querySelectorAll('[data-c]').forEach(e=>e.addEventListener('click',ev=>{ev.stopPropagation();CMD[e.dataset.c]()}));setTimeout(()=>{const e=document.getElementById('erInv');if(e)e.remove()},20000)}
CMD.erNo=()=>{ERINV=null;const e=document.getElementById('erInv');if(e)e.remove()};
CMD.erJoin=()=>{const v=ERINV;CMD.erNo();if(!v||Date.now()-v.t>20000)return;if(!isEF(save.eq.fruit)){notify('🌀',L('Equip an elemental fruit to join','裝備元素果實才能加入'),'#b89aff');return}erStart(v.el,1);try{mpParty({t:'erq'})}catch(e){}};
let ERDD=0;
{const _dd=dealDmg;dealDmg=function(m,dmg,a,kb,eff,src){const h0=m&&m.erb?m.hp:0;
 if(src&&src.ski!=null&&src.id&&awkHas(src.id,src.ski)&&!src.awx)dmg*=1.35;
 ERDD++;let r;try{r=_dd.call(this,m,dmg,a,kb,eff,src)}finally{ERDD--}return r}}
/* ---------- awakened moves: stronger, with an extra elemental blast ---------- */
let AWKI=null;
{const _ra=runAct;runAct=function(a,id,db,src){if(AWKI!=null&&src&&src.sk&&src.ski==null)src.ski=AWKI;return _ra.apply(this,arguments)}}
{const _us=useSkill;useSkill=function(i){const id=curItem(),k=id+i,c0=P.cd&&P.cd[k];AWKI=i;let r;try{r=_us.apply(this,arguments)}finally{AWKI=null}
 try{if(isEF(id)&&awkHas(id,i)&&P.cd[k]!==c0)awkBlast(id,i)}catch(e){}return r}}
function awkBlast(id,i){const it=ITEMS[id],col=it.col,p=aimPt(320),db=it.b*dmgMul(id);
 text(P.x,P.y-74,'✦ '+L('AWAKENED','覺醒'),'#ffd23a',15);ring(P.x,P.y,70,col,.35);ring(P.x,P.y,110,'#ffffff',.3);
 after(.25,()=>{burst(p.x,p.y,col,26,1.4);burst(p.x,p.y,'#ffffff',10,.9);ring(p.x,p.y,120,col,.45);ring(p.x,p.y,70,'#ffd23a',.35);shake=Math.max(shake,5);
  for(const m of mobs)if(!m.dead&&m.act!==0&&D(m.x,m.y,p.x,p.y)<120+(m.r||0))dealDmg(m,db*(.8+i*.35),Math.atan2(m.y-p.y,m.x-p.x),160,null,{id,sk:1,awk:1})})}
{const _u=update;update=function(dt){_u(dt);try{const f=save.eq&&save.eq.fruit;if(P.fly&&isEF(f)&&awkHas(f,ITEMS[f].sk.length)&&P.moving&&!P.dead&&P.stun<=0&&P.root<=0){mv(P,Math.cos(P.mvA)*235*.4*spdMul()*dt,Math.sin(P.mvA)*235*.4*spdMul()*dt,1);if(Math.random()<dt*14)burst(P.x,P.y+10,ITEMS[f].col,2,.5)}}catch(e){}}}
/* aura when your fruit has awakened moves */
{const _pb=drawPBody;drawPBody=function(x,y,z){try{const f=save.eq&&save.eq.fruit,n=eawkN(f);if(n&&!P.sail){const k=n/awkSlots(f),col=ITEMS[f].col,yy=y-(z||0);g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(x,yy-6,4,x,yy-6,34+14*k);gr.addColorStop(0,col);gr.addColorStop(1,'rgba(0,0,0,0)');g.globalAlpha=.18+.22*k+.06*Math.sin(T*4);g.fillStyle=gr;g.beginPath();g.arc(x,yy-6,34+14*k,0,6.28);g.fill();
 g.globalAlpha=.8;g.fillStyle=col;for(let i=0;i<2+n*2;i++){const h=((T*40+i*23)%60);g.globalAlpha=(1-h/60)*.8;g.beginPath();g.arc(x+Math.sin(i*2.3+T)*16,yy+8-h,2+k*1.5,0,6.28);g.fill()}if(awkFull(f)){g.globalAlpha=.5+.2*Math.sin(T*6);g.strokeStyle='#ffd23a';g.lineWidth=2;g.beginPath();g.ellipse(x,yy+12,22,7,0,0,6.28);g.stroke()}g.restore()}}catch(e){}return _pb.apply(this,arguments)}}
/* ---------- the Awakening Altar ---------- */
CMD.awkOpen=()=>{const id=save.eq&&save.eq.fruit;if(!isEF(id)){notify('✦',L('Equip an elemental fruit first','先裝備元素果實'),'#ffd23a');return}const it=ITEMS[id],a=awkArr(id),n=awkSlots(id),sh=save.ash||0;
 const rows=Array.from({length:n},(_,i)=>{const c=AWC[Math.min(i,AWC.length-1)],has=a[i];return`<div class="row"><div><b>${awkKey(id,i)} · ${esc(awkSlotName(id,i))}${has?' <span class="gold">✦ '+L('Awakened','已覺醒')+'</span>':''}</b><small>${has?(i<it.sk.length?L('Deals 35% more damage and fires an extra elemental blast.','傷害提高 35%，還會多放一道元素衝擊。'):L('Flies 40% faster and leaves a glowing trail.','飛行速度快 40%，還會留下發光軌跡。')):`${L('Cost','花費')}: 💠 ${c}`}</small></div>${has?'':`<button class="btn" data-c="awkBuy" data-v="${i}" ${sh<c?'disabled':''}>${L('Awaken','覺醒')}</button>`}</div>`}).join('');
 open(`<h2>✦ ${L('Awakening Altar','覺醒祭壇')}</h2><p>${L('Spend Awakening Shards to wake up the moves of your','花費覺醒碎片來喚醒你的')} <b style="color:${it.col}">${esc(erFName(id))}</b>. ${L('Clear Elemental Rifts to earn more shards.','通關元素裂隙可以拿到更多碎片。')}</p>
 <div class="row"><div><b>💠 ${sh} ${L('Awakening Shards','覺醒碎片')}</b><small>${L('Awakened','已覺醒')} ${eawkN(id)}/${n}${awkFull(id)?' · '+L('Fully awakened!','完全覺醒！'):''}</small></div></div>${rows}
 <div class="acts"><button class="btn alt" data-c="close">${L('Close','關閉')}</button></div>`,'awk')};
CMD.awkBuy=v=>{const id=save.eq&&save.eq.fruit,i=+v;if(!isEF(id))return;const a=awkArr(id),c=AWC[Math.min(i,AWC.length-1)];if(a[i]||(save.ash||0)<c)return;save.ash-=c;a[i]=1;
 if(awkFull(id)){save.titles=save.titles||{};save.titles['Awakened '+ITEMS[id].name.replace(' Fruit','')]=1}store();
 ring(P.x,P.y,120,ITEMS[id].col,.6);ring(P.x,P.y,190,'#ffd23a',.5);burst(P.x,P.y,ITEMS[id].col,30,1.3);try{SFX.lvl()}catch(e){}
 doCallout(awkFull(id)?L('FULLY AWAKENED','完全覺醒'):'✦ '+awkSlotName(id,i),ITEMS[id].col);CMD.awkOpen()};
/* ---------- the raid HUD and the dark / sandstorm overlays ---------- */
{const _dw=drawWeather;drawWeather=function(dt){_dw.apply(this,arguments);try{if(!ER)return;const q=ER.q,col=erCol(ER.el);g.save();g.setTransform(DPR,0,0,DPR,0,0);const zz=Z*cam.z,sx=(P.x-VX0)*zz,sy=(P.y-VY0)*zz;
 if(ER.dark>0){const r0=150*zz,gr=g.createRadialGradient(sx,sy,r0*.3,sx,sy,r0*1.6);gr.addColorStop(0,'rgba(5,0,15,0)');gr.addColorStop(1,'rgba(5,0,15,.94)');g.fillStyle=gr;g.fillRect(0,0,W,H)}
 if(ER.sand>0){g.fillStyle='rgba(200,160,90,.42)';g.fillRect(0,0,W,H);g.strokeStyle='rgba(255,230,180,.35)';g.lineWidth=2;for(let i=0;i<40;i++){const x=((i*97+T*420)%(W+200))-100,y=(i*53)%H;g.beginPath();g.moveTo(x,y);g.lineTo(x+40,y+6);g.stroke()}}
 if(q&&q.cold&&ER.cold>0){g.fillStyle=`rgba(190,230,255,${ER.cold*.35})`;g.fillRect(0,0,W,H)}
 const y0=touch?146:(arena?158:128),lab=q?erL(q.t):'',tot=q?(q.k==='wave'?2:q.k==='boss'?1:q.n):0,cur=q?(q.k==='wave'?ER.wave-1+(mobs.some(m=>m.er&&m.erq&&!m.dead)?0:1):q.k==='boss'?0:ER.kc):0;
 const s1=`🌀 ${erL(ERD[ER.el].r)} · ${L('Stage','階段')} ${Math.min(4,ER.stage+1)}/4`,s2=q&&q.k!=='boss'?`${lab} (${Math.max(0,cur)}/${tot})`:lab;
 const fs=touch?11:13;g.font=`800 ${fs}px Nunito,sans-serif`;const w=Math.max(g.measureText(s1).width,g.measureText(s2).width)+40;g.fillStyle='rgba(20,12,40,.82)';g.strokeStyle=col;g.lineWidth=2;const x0=touch?10:W/2-w/2,xc=x0+w/2;g.beginPath();g.roundRect?g.roundRect(x0,y0,w,(q&&q.cold?58:46)*fs/13,10):g.rect(x0,y0,w,46*fs/13);g.fill();g.stroke();
 g.textAlign='center';g.fillStyle=col;g.fillText(s1,xc,y0+18*fs/13);g.fillStyle='#f6ead0';g.fillText(s2,xc,y0+36*fs/13);
 if(q&&q.cold){g.fillStyle='rgba(0,0,0,.5)';g.fillRect(x0+14,y0+44*fs/13,w-28,6);g.fillStyle=ER.cold>.8?'#ff6a5a':'#9fdcff';g.fillRect(x0+14,y0+44*fs/13,(w-28)*ER.cold,7)}
 g.restore()}catch(e){}}}
/* ---------- admin ---------- */
CMD.admEr=()=>{save.ash=(save.ash||0)+30;store();notify('💠',L('+30 Awakening Shards','+30 覺醒碎片'),'#b89aff')};
CMD.admErGo=()=>{const f=save.eq&&save.eq.fruit;if(!isEF(f)){notify('🌀',L('Equip an elemental fruit first','先裝備元素果實'),'#b89aff');return}CMD.close();erStart(f,0)};
CMD.admErSkip=()=>{if(ER){ER.adv=0;if(ER.stage<3)erNext(ER.stage+1)}};
CMD.admAwkAll=()=>{const f=save.eq&&save.eq.fruit;if(!isEF(f))return;const a=awkArr(f);for(let i=0;i<a.length;i++)a[i]=1;store();notify('✦',L('Fruit fully awakened','果實已完全覺醒'),'#ffd23a')};
CMD.admAwkReset=()=>{const f=save.eq&&save.eq.fruit;if(!isEF(f))return;save.awk2[f]=[];store();notify('✦',L('Awakening reset','覺醒已重設'),'#ffd23a')};
{const _sa=showAdmin;showAdmin=function(){_sa.apply(this,arguments);setTimeout(()=>{try{if(ADM.tester||menu!=='admin')return;const r=document.getElementById('admGodR');if(r&&!pn.querySelector('[data-c="admEr"]'))r.querySelector('.bs').insertAdjacentHTML('beforeend',`<button class="btn" data-c="admEr">💠 +30 ${L('shards','碎片')}</button><button class="btn" data-c="admErGo">🌀 ${L('Start rift','開始裂隙')}</button><button class="btn" data-c="admErSkip">⏭ ${L('Skip rift stage','跳過裂隙階段')}</button><button class="btn" data-c="admAwkAll">✦ ${L('Awaken all','全部覺醒')}</button><button class="btn" data-c="admAwkReset">↺ ${L('Reset awakening','重設覺醒')}</button>`)}catch(e){}},40)}}
/* hazards near the rift bosses use the right element look */
try{Object.assign(BTH,{er_flame:'fire',er_frost:'ice',er_gale:'wind',er_storm:'storm',er_magma:'fire',er_shadow:THC.shadow?'shadow':THC.void?'void':'ghost',er_dune:'sand',er_prism:'star'})}catch(e){}

/* v140: things that move stay on the platform, never in the sea */
function erKeep(o){const rx=500,ry=330,dx=o.x-ERX,dy=o.y-ERY,k=(dx/rx)**2+(dy/ry)**2;if(k<=1)return;const f=1/Math.sqrt(k);o.x=ERX+dx*f;o.y=ERY+dy*f;
 const nx=dx/(rx*rx),ny=dy/(ry*ry),nl=Math.hypot(nx,ny)||1,ux=nx/nl,uy=ny/nl,dot=(o.vx||0)*ux+(o.vy||0)*uy;if(dot>0){o.vx-=2*dot*ux;o.vy-=2*dot*uy}}
setInterval(()=>{try{if(!ER)return;for(const o of ER.obj)if(o.vx!==undefined)erKeep(o);for(const m of mobs)if(m.er&&!m.dead&&!m.erb){const v={x:m.x,y:m.y,vx:m.vx||0,vy:m.vy||0};erKeep(v);m.x=v.x;m.y=v.y;if(m.vx!==undefined){m.vx=v.vx;m.vy=v.vy}}}catch(e){}},100);
/* flying or transformed: you can move around the rift (and the Training Room), but not off the edge */
{const _w=walk;walk=function(x,y,isP){if(isP&&(P.fly||P.form||(P.z||0)>0)){for(const I of [ERI,typeof TRI!=='undefined'?TRI:null]){if(!I)continue;const[cx,cy,rx,ry]=I.S[0],k=((x-cx)/rx)**2+((y-cy)/ry)**2;if(k<.97)return true;if(k<3)return false}}return _w.apply(this,arguments)}}
