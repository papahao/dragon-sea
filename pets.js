/* Dragon Sea — v52: pets */
const PETS={
 parrot:{n:'Parrot',e:'🦜',ra:'common',w:35,d:'Spots floating barrels on your mini map and finds extra coins.'},
 turtle:{n:'Turtle',e:'🐢',ra:'common',w:30,d:'Every so often puts a shell shield on you that blocks one hit.'},
 shark:{n:'Shark Pup',e:'🦈',ra:'rare',w:20,d:'Bites nearby enemies and brings extra loot from sea events.'},
 fox:{n:'Fox Spirit',e:'🦊',ra:'legendary',w:11,d:'Shoots foxfire at enemies and slowly heals you.'},
 dragon:{n:'Baby Dragon',e:'🐉',ra:'mythic',w:4,d:'Breathes fire that burns every enemy around its target.'}};
const PRC={common:'#d8d8d8',rare:'#5ab0ff',legendary:'#ffb02e',mythic:'#ff4ad0'};
const eggCost=()=>5000+400*save.lv;
const petNeed=L=>12*L*L;
function pInit(){save.pets=save.pets||{own:{},act:null};return save.pets}
const petAct=()=>{const p=pInit();return p.act&&p.own[p.act]?p.act:null};
const petLv=()=>{const a=petAct();return a?pInit().own[a].lv:0};
const PET={x:0,y:0,cd:1,hcd:4,sh:0,shT:20,fx:[]};
Object.assign(NPC,{petk:{n:'Pet Keeper Lulu',col:'#c86a9a',line:'Every egg is a surprise! Who will hatch for you?'}});
addNpc('petk',IS[0],420,760);
function hatch(){if(save.coins<eggCost()){notify('🥚','Not enough coins','#ff8a7a');return}save.coins-=eggCost();const p=pInit();let r=Math.random()*100,id='parrot';for(const k in PETS){r-=PETS[k].w;if(r<=0){id=k;break}}
 const P0=PETS[id];let msg;if(p.own[id]){const o=p.own[id];const l0=o.lv;o.lv=Math.min(10,o.lv+2);o.xp=0;msg=o.lv>l0?P0.n+' grew to level '+o.lv+'!':P0.n+' is already max level — +'+(eggCost()/2|0).toLocaleString()+' coins back';if(o.lv===l0)save.coins+=eggCost()/2|0}
 else{p.own[id]={lv:1,xp:0,name:P0.n};if(!p.act)p.act=id;msg='A new pet: '+P0.n+'!'}
 store();burst(P.x,P.y-20,PRC[P0.ra],30,1.3);SFX.quest&&SFX.quest();banner('🥚 It hatched! '+P0.e+' '+P0.n,P0.ra[0].toUpperCase()+P0.ra.slice(1)+' · '+msg);showPetShop()}
function showPetShop(){const p=pInit();open(`<h2>🥚 Pet Keeper Lulu</h2><p>Each egg hatches a random pet. Getting one you already have makes it 2 levels stronger.</p>
 <div class="achg">${Object.keys(PETS).map(k=>{const q=PETS[k];return`<div class="ach got" style="opacity:${p.own[k]?1:.75}"><i>${q.e}</i><div><b style="color:${PRC[q.ra]}">${q.n}</b><small>${q.ra} · ${q.w}% chance${p.own[k]?' · you have it (Lv '+p.own[k].lv+')':''}</small><small>${q.d}</small></div></div>`}).join('')}</div>
 <div class="acts"><button class="btn" data-c="petEgg">Buy an egg · ${eggCost().toLocaleString()} coins</button><button class="btn alt" data-c="pets">My pets</button><button class="btn alt" data-c="close">Close</button></div>`,'petshop')}
function showPets(){const p=pInit(),ks=Object.keys(p.own);open(`${tabs('pets')}<h2>🐾 Pets</h2>${ks.length?'':'<p>You have no pets yet. Visit <b>Pet Keeper Lulu</b> in Palm Cove to buy an egg!</p>'}
 ${ks.map(k=>{const o=p.own[k],q=PETS[k],on=p.act===k;return`<div class="row"><div><b>${q.e} ${esc(o.name)}${on?' · following you':''}</b><small style="color:${PRC[q.ra]}">${q.n} · ${q.ra} · Lv ${o.lv}${o.lv<10?' · '+o.xp+' / '+petNeed(o.lv)+' XP':' · MAX'}</small><small>${q.d}</small></div><div class="bs">${on?`<button class="btn alt" data-c="petOff">Rest</button>`:`<button class="btn" data-c="petOn" data-v="${k}">Choose</button>`}<button class="btn alt" data-c="petName" data-v="${k}">Rename</button></div></div>`}).join('')}`,'pets')}
Object.assign(CMD,{pets:showPets,petEgg:hatch,petOn:k=>{pInit().act=k;store();PET.x=P.x;PET.y=P.y;showPets()},petOff:()=>{pInit().act=null;store();showPets()},
 petName:k=>{const o=pInit().own[k];if(!o)return;open(`<h2>Rename ${PETS[k].e}</h2><input class="adin" id="petN" maxlength="14" value="${esc(o.name)}"><div class="acts"><button class="btn" data-c="petNameOk" data-v="${k}">Save</button><button class="btn alt" data-c="pets">Back</button></div>`,'pets');const i=document.getElementById('petN');for(const ev of['keydown','keyup'])i.addEventListener(ev,e=>e.stopPropagation())},
 petNameOk:k=>{const o=pInit().own[k];const v=(typeof mpClean==='function'?mpClean(document.getElementById('petN').value,14):document.getElementById('petN').value.slice(0,14)).replace(/\*+/g,'').trim();if(o&&v.length>=1){o.name=v;store()}showPets()}});
{const _on=openNpc;openNpc=function(n){if(n&&n.id==='petk'){curNpc=n;return showPetShop()}return _on(n)}}
/* abilities */
function petTarget(r){let b=null,bd=r;for(const m of targets()){if(m.dead||m.pvp||m.under)continue;const d=D(PET.x,PET.y,m.x,m.y);if(d<bd){bd=d;b=m}}return b}
const pDmg=(m,k)=>Math.max(1,Math.round(ehp(m.lv||save.lv)*k*(1+.12*petLv())));
function petTick(dt){const a=petAct();if(!a||P.dead){return}const L=petLv();
 const off=P.sail?{x:-40,y:30}:{x:-34*Math.cos(P.face)-14,y:-34*Math.sin(P.face)+10};const tx=P.x+off.x,ty=P.y+off.y;if(D(PET.x,PET.y,tx,ty)>900){PET.x=tx;PET.y=ty}PET.x+=(tx-PET.x)*Math.min(1,dt*5);PET.y+=(ty-PET.y)*Math.min(1,dt*5);
 for(let i=PET.fx.length-1;i>=0;i--){const f=PET.fx[i];f.t+=dt;if(f.t>f.d)PET.fx.splice(i,1)}
 if(cine||P.sail&&a!=='shark'&&a!=='parrot')return;PET.cd-=dt;
 if(a==='turtle'){if(!PET.sh){PET.shT-=dt;if(PET.shT<=0){PET.sh=1;text(P.x,P.y-50,'🐢 Shell shield!','#9be15d',13)}}}
 if(a==='fox'){PET.hcd-=dt;if(PET.hcd<=0){PET.hcd=4;if(P.hp<maxHp()){const h=Math.round(maxHp()*(.01+.002*L));P.hp=Math.min(maxHp(),P.hp+h);text(P.x,P.y-46,'+'+h,'#7dff8a',12)}}}
 if(PET.cd>0)return;
 if(a==='shark'){const m=petTarget(260);if(m){PET.cd=2.5;dealDmg(m,pDmg(m,.04),Math.atan2(m.y-PET.y,m.x-PET.x),40,{},null);PET.fx.push({k:'bite',x:m.x,y:m.y,t:0,d:.3});tone(180,.1,'square',.03,-60)}}
 else if(a==='fox'){const m=petTarget(420);if(m){PET.cd=3;dealDmg(m,pDmg(m,.05),0,20,{},null);PET.fx.push({k:'beam',x:m.x,y:m.y,x0:PET.x,y0:PET.y,t:0,d:.35,c:'#9a8aff'});burst(m.x,m.y,'#b9a8ff',10,.8)}}
 else if(a==='dragon'){const m=petTarget(380);if(m){PET.cd=2.2;for(const q of targets())if(!q.dead&&!q.pvp&&D(q.x,q.y,m.x,m.y)<180)dealDmg(q,pDmg(q,.06),0,30,{burn:2},null);PET.fx.push({k:'beam',x:m.x,y:m.y,x0:PET.x,y0:PET.y,t:0,d:.45,c:'#ff7a2a'});burst(m.x,m.y,'#ff9a2a',22,1.2);tone(90,.4,'sawtooth',.04,-30)}}}
{const _h=hurtP;hurtP=function(d,eff,soft){if(PET.sh&&petAct()==='turtle'&&!P.dead&&!cine&&!soft&&d>0&&!(P.inv>0)){PET.sh=0;PET.shT=Math.max(8,25-petLv());text(P.x,P.y-50,'Blocked!','#9be15d',15);P.inv=.4;return}return _h.apply(this,arguments)}}
{const _k=kill;kill=function(m){const was=m&&m.dead;_k.apply(this,arguments);if(!m||was||!m.dead||m.pvp)return;const a=petAct();if(!a)return;const o=pInit().own[a];
 if(a==='parrot'){const c=Math.round(coinMul()*ecoin(m.lv)*(m.boss?16:m.elite?4:1)*(m.temp?.3:1)*(.05+.005*o.lv));if(c>0)save.coins+=c}
 if(o.lv<10){o.xp+=m.boss?10:m.elite?3:1;if(o.xp>=petNeed(o.lv)){o.xp=0;o.lv++;banner(PETS[a].e+' '+o.name+' reached level '+o.lv+'!','Your pet got stronger')}}}}
{const _es=endSea;endSea=function(win){const c=SEA.cur;_es.apply(this,arguments);if(c&&win&&petAct()==='shark'){const b=Math.round(250*save.lv*(1+.1*petLv()));save.coins+=b;text(P.x,P.y-60,'🦈 +'+b.toLocaleString()+' coins','#5ab0ff',14)}}}
{const _sm=sonarMap;sonarMap=function(mx,my,mr,sc){_sm.apply(this,arguments);if(petAct()!=='parrot')return;for(const b of barrels){if(!b.on)continue;const tx=mx+(b.x-P.x)*sc,ty=my+(b.y-P.y)*sc;if(D(tx,ty,mx,my)<mr-4)C(tx,ty,2.6,'#c8954a')}}}
{const _u=update;update=function(dt){_u(dt);try{if(gameOn)petTick(dt)}catch(e){console.warn(e)}}}
/* drawing */
function drawPetAt(x,y,e,lv,name,mine){const b=Math.sin(T*4+x)*3;shd(x,y+12,10,4);g.font='24px sans-serif';g.textAlign='center';g.fillText(e,x,y+b);if(mine&&PET.sh&&petAct()==='turtle'){g.strokeStyle='rgba(155,225,93,.7)';g.lineWidth=2;g.beginPath();g.arc(P.x,P.y,26,0,6.28);g.stroke()}g.font='700 10px Nunito,sans-serif';g.fillStyle='#fff';if(name)g.fillText(name+' · '+lv,x,y-18);g.textAlign='left'}
{const _dP=drawP;drawP=function(){_dP.apply(this,arguments);try{const a=petAct();if(a&&!P.dead&&!(P.sail&&false)){const o=pInit().own[a];drawPetAt(PET.x,PET.y,PETS[a].e,'Lv '+o.lv,o.name,1);
 for(const f of PET.fx){const k=1-f.t/f.d;if(f.k==='beam'){g.strokeStyle=f.c;g.globalAlpha=k;g.lineWidth=5*k+1;g.beginPath();g.moveTo(f.x0,f.y0);g.lineTo(f.x,f.y);g.stroke();g.globalAlpha=1}else if(f.k==='bite'){g.strokeStyle=`rgba(255,255,255,${k})`;g.lineWidth=3;g.beginPath();g.arc(f.x,f.y,18+10*(1-k),0,6.28);g.stroke()}}}
 if(typeof MP!=='undefined'&&MP.on)for(const c in MP.remote){const r=MP.remote[c];if(r.pe&&!r.d&&vis(r.rx,r.ry,80))drawPetAt(r.rx-30,r.ry+8,r.pe,'',null,0)}}catch(e){}}}
if(typeof mpMine==='function'){const _mm=mpMine;mpMine=function(){const s=_mm.apply(this,arguments);const a=petAct();if(a)s.pe=PETS[a].e;return s}}
if(typeof mpState==='function'){const _ms=mpState;mpState=function(s){const r=_ms.apply(this,arguments);if(r&&s)r.pe=Object.values(PETS).some(p=>p.e===s.pe)?s.pe:'';return r}}
if(typeof ACH!=='undefined')ACH.push({id:'pet1',n:'Pet Pal',d:'Hatch your first pet',ic:'🥚',ok:()=>Object.keys(pInit().own).length>=1,rew:{c:8000}},{id:'pet5',n:'Zookeeper',d:'Own all 5 pets',ic:'🐾',ok:()=>Object.keys(pInit().own).length>=5,rew:{c:150000},title:'Zookeeper'},{id:'petM',n:'Best Friend',d:'Raise a pet to level 10',ic:'💖',ok:()=>Object.values(pInit().own).some(o=>o.lv>=10),rew:{c:100000}});
