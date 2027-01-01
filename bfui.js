/* Dragon Sea — v144: Blox Fruits–style layout and controls: energy, Q dash, armor aura (J), sense aura (E) */
/* ---------- layout (v145): a tidy column of rectangular buttons on the left, like Blox Fruits ---------- */
{const st=document.createElement('style');st.textContent=`
html body #menu{position:absolute!important;right:auto!important;bottom:auto!important;left:12px!important;top:var(--bfmt,150px)!important;transform:none!important;display:flex!important;flex-direction:column!important;align-items:stretch!important;gap:6px!important;z-index:4}
html body #menu button{width:128px!important;min-width:0!important;height:34px!important;border-radius:6px!important;justify-content:flex-start!important;padding:0 10px!important;gap:8px!important;font:800 13px Nunito,sans-serif!important;margin:0!important;position:relative;background:#061a29e6!important;border:1.5px solid #f2c14e88!important;color:#f6ead0!important;box-shadow:none!important}
html body #menu button:hover{border-color:#f2c14e!important;background:#0c2a40f0!important}
html body #menu.cmp{gap:4px!important}html body #menu.cmp button{height:28px!important;font-size:12px!important}
#menu .bfb{position:absolute;right:6px;top:50%;transform:translateY(-50%);min-width:18px;height:18px;border-radius:9px;background:#ff4b3a;color:#fff;font:900 11px Nunito,sans-serif;display:none;align-items:center;justify-content:center;padding:0 4px}
html body #helpB{display:none!important}
#bfMB{display:none;position:absolute;left:12px;bottom:76px;z-index:4;height:34px;padding:0 14px;border-radius:6px;border:2px solid #2e1c0f;background:#f2c14e;color:#2e1c0f;font:900 14px Nunito,sans-serif;cursor:pointer}
#bfMB .dot{position:absolute;right:-6px;top:-6px;min-width:16px;height:16px;border-radius:8px;background:#ff4b3a;color:#fff;font:900 10px Nunito,sans-serif;display:none;align-items:center;justify-content:center}
html body.touch #bfMB{display:none!important}
html body.touch #menu{display:flex!important;flex-direction:row!important;flex-wrap:nowrap!important;top:7px!important;z-index:30!important;bottom:auto!important;left:190px!important;right:auto!important;max-width:calc(100vw - 330px);gap:4px!important}
html body.touch #menu button{width:auto!important;min-width:0!important;height:28px!important;padding:0 7px!important;font-size:11px!important;gap:3px!important;flex:0 1 auto;white-space:nowrap}
html body.touch #menu button span:first-child{font-size:11px}
html body.touch #menu .bfb{position:absolute;top:-6px!important;right:-6px!important;transform:none!important;min-width:15px;height:15px;font-size:9px}
body.cin #bfMB,body.cin #menu{display:none!important}
html body #helpB{left:auto!important;right:160px!important;top:14px!important}
#tJ,#tK{width:48px;height:48px;font-size:11px}
html body #tJ{right:238px;bottom:120px;border-color:#9a8aa8}html body #tK{right:200px;bottom:176px;border-color:#9fdcff}
#tJ.on{background:#2a1a3ae0;border-color:#c8a8ff;box-shadow:0 0 10px #b89aff}#tK.on{background:#10304ae0;border-color:#bfe8ff;box-shadow:0 0 10px #9fdcff}
`;document.head.appendChild(st)}
function bfMenuBuild(){const m=document.getElementById('menu');if(!m||m.dataset.bf)return;m.dataset.bf=1;const by=c=>m.querySelector(`[data-c="${c}"]`);
 const mk2=(c,ic,t)=>{let b=by(c);if(!b){b=document.createElement('button');b.dataset.c=c;b.innerHTML=`<span>${ic}</span>${t}`;m.appendChild(b)}return b};
 const IC={inv:'🎒',stats:'📊',perks:'⭐',quests:'📜',map:'🗺️',settings:'⚙️',social:'👥',mpChat:'💬'};const lab=(b,en,zh)=>{if(!b)return;b.innerHTML=`<span>${IC[b.dataset.c]||''}</span>`+L(en,zh)};
 lab(by('inv'),'Items','物品');lab(by('stats'),'Stats','能力值');lab(by('perks'),'Perks','天賦');lab(by('quests'),'Quests','任務');lab(by('map'),'Map','地圖');lab(by('settings'),'Settings','設定');lab(by('social'),'Friends','好友');lab(by('mpChat'),'Chat','聊天');
 mk2('shopOpen','🛒',L('Shop','商店'));mk2('help','❓',L('Help','說明'));
 for(const c of['inv','stats','perks','quests','shopOpen','map','social','mpChat','settings','help']){const b=by(c);if(b)m.appendChild(b)}
 for(const c of['stats','perks']){const b=by(c);if(b&&!b.querySelector('.bfb')){const d=document.createElement('span');d.className='bfb';b.appendChild(d)}}}
{const w=document.getElementById('wrap'),b=document.createElement('button');b.id='bfMB';b.innerHTML=L('Menu','選單')+'<span class="dot"></span>';b.addEventListener('click',e=>{e.stopPropagation();document.body.classList.toggle('bfm');try{SFX.click()}catch(e){}});w.appendChild(b);
 document.getElementById('menu').addEventListener('click',()=>setTimeout(()=>document.body.classList.remove('bfm'),50))}
setTimeout(bfMenuBuild,400);
setInterval(()=>{try{bfMenuBuild();const m=document.getElementById('menu');if(!m)return;const pa=typeof perkAvail==='function'?perkAvail():0;
 const sb=m.querySelector('[data-c="stats"] .bfb'),pb=m.querySelector('[data-c="perks"] .bfb');if(sb){sb.textContent=save.pts||'';sb.style.display=save.pts>0?'flex':'none'}if(pb){pb.textContent=pa||'';pb.style.display=pa>0?'flex':'none'}
 const d=document.querySelector('#bfMB .dot');if(d){const n=(save.pts||0)+pa;d.textContent=n||'';d.style.display=n>0?'flex':'none'}
 if(!touch){const hdr=(document.getElementById('cv')||document.querySelector('canvas')).getBoundingClientRect().top,top=hdr+Math.max(60,HUDQY+8),bottom=hdr+HUDPY-(document.body.classList.contains('mp')?42:10),vis=[...m.children].filter(b=>getComputedStyle(b).display!=='none').length,need=Math.ceil(vis/2)*42;
  m.classList.toggle('cmp',bottom-top<need);m.style.setProperty('--bfmt',Math.round(Math.min(top,Math.max(hdr+60,bottom-(bottom-top<need?Math.ceil(vis/2)*36:need))))+'px')}}catch(e){}},250);
/* ---------- energy ---------- */
const enMax=()=>100+Math.min(200,(save.lv|0)*2);
P.en=enMax();let ENT=0;
function enUse(n){if(ADM.god)return true;if((P.en||0)<n){P.enLow=.6;if(T-ENT>.8){ENT=T;text(P.x,P.y-60,L('Not enough energy!','能量不夠！'),'#7fc8ff',14)}return false}P.en-=n;P.enIdle=0;return true}
{const _u=update;update=function(dt){_u(dt);try{const m=enMax();if(!(P.en>=0))P.en=m;P.enIdle=(P.enIdle||0)+dt;P.enLow=Math.max(0,(P.enLow||0)-dt);if(P.dead)P.en=m;else P.en=Math.min(m,P.en+(P.enIdle>.9?m*.16:m*.04)*dt)}catch(e){}}}
const skCost=(id,i)=>{const it=ITEMS[id];if(!it)return 0;return Math.round((8+i*5)*(it.type==='fruit'?1:.8))};
{const _us=useSkill;useSkill=function(i){const id=curItem(),k=id+i,c0=P.cd&&P.cd[k],cost=skCost(id,i);
 if(id&&!(c0>T)&&ITEMS[id]&&ITEMS[id].sk[i]&&!cine&&!isOpen()&&!(typeof skLocked==='function'&&skLocked(id,ITEMS[id].sk[i]))&&(P.en||0)<cost&&!ADM.god){enUse(cost);return}
 const r=_us.apply(this,arguments);try{if(id&&P.cd[k]!==c0&&P.cd[k]>T&&!ADM.god)P.en=Math.max(0,(P.en||0)-cost),P.enIdle=0}catch(e){}return r}}
{const _d=dashP;dashP=function(){if(P.dash||P.dead||cine)return _d.apply(this,arguments);const before=P.dash;if(!ADM.god&&(P.en||0)<16){enUse(16);return}const r=_d.apply(this,arguments);if(P.dash&&P.dash!==before&&!ADM.god){P.en=Math.max(0,P.en-16);P.enIdle=0}return r}}
/* Q dashes, like Blox Fruits */
addEventListener('keydown',e=>{const k=(e.key||'').toLowerCase();if(e.repeat||!gameOn||isOpen()||cine)return;if(document.activeElement&&/input|textarea/i.test(document.activeElement.tagName))return;
 if(k==='q'){dashP();e.preventDefault()}else if(k==='j'){CMD.busoTog()}});
/* ---------- armor aura (J): more damage, less damage taken ---------- */
CMD.busoTog=()=>{if(!save.aura||!save.aura.buso){notify('🛡️',L('Learn Armor Aura from the Aura Master on Mistwood Isle','到迷霧島向氣場大師學習護甲氣場'),'#b89aff');return}P.buso=!P.buso;if(P.buso){ring(P.x,P.y,70,'#2a1a3a',.4);ring(P.x,P.y,100,'#b89aff',.35);try{SFX.charge()}catch(e){}text(P.x,P.y-60,L('Armor Aura ON','護甲氣場 開'),'#c8a8ff',14)}else text(P.x,P.y-60,L('Armor Aura OFF','護甲氣場 關'),'#9a8aa8',13);bfBtns()};
/* ---------- sense aura (E when nothing to talk to): dodge a few hits ---------- */
const kenMax=()=>3+Math.floor((save.lv|0)/25);
CMD.kenTog=()=>{if(!save.aura||!save.aura.ken){notify('👁️',L('Learn Sense Aura from the Aura Master on Mistwood Isle','到迷霧島向氣場大師學習感知氣場'),'#9fdcff');return}if(P.kenCd>0){text(P.x,P.y-60,L('Sense Aura recharging','感知氣場充能中')+` ${Math.ceil(P.kenCd)}s`,'#9fdcff',13);return}P.ken=!P.ken;if(P.ken){P.kenN=P.kenN>0?P.kenN:kenMax();ring(P.x,P.y,140,'#bfe8ff',.5);try{SFX.magic()}catch(e){}text(P.x,P.y-60,L('Sense Aura ON','感知氣場 開'),'#bfe8ff',14)}bfBtns()};
{const _a=doAct;doAct=function(){if(!P.near&&!P.sail&&save.aura&&save.aura.ken&&!isOpen())return CMD.kenTog();return _a.apply(this,arguments)}}
{const _h=hurtP;hurtP=function(d,eff,soft){if(P.dead||P.di>0||cine||ADM.god)return _h.apply(this,arguments);
 if(!soft&&P.ken&&P.kenN>0&&!(P.inv>0)){P.kenN--;P.inv=.35;text(P.x,P.y-50,L('Dodged!','閃開了！'),'#bfe8ff',15);burst(P.x,P.y,'#bfe8ff',10,.8);P.dg={t:.24,a:(P.face||0)+(Math.random()<.5?1:-1)*Math.PI/2,w:Math.random()<.5?1:-1};if(P.kenN<=0){P.ken=0;P.kenCd=14;text(P.x,P.y-74,L('Sense Aura used up','感知氣場用完了'),'#9fdcff',12);bfBtns()}return}
 if(P.buso&&!soft)d*=.82;return _h.call(this,d,eff,soft)}}
{const _u=update;update=function(dt){_u(dt);try{if(P.kenCd>0){P.kenCd-=dt;if(P.kenCd<=0){P.kenCd=0;P.kenN=kenMax();bfBtns()}}}catch(e){}}}
{const _dd=dealDmg;dealDmg=function(m,dmg,a,kb,eff,src){if(P.buso&&src&&!src.ghost&&!src.remote&&m&&!m.isP)dmg*=1.18;return _dd.call(this,m,dmg,a,kb,eff,src)}}
/* aura looks */
{const _pb=drawPBody;drawPBody=function(x,y,z){const r=_pb.apply(this,arguments);try{if(P.sail)return r;const yy=y-(z||0);g.save();
 if(P.buso){g.globalAlpha=.55+.15*Math.sin(T*9);g.strokeStyle='#1a0f24';g.lineWidth=4;g.beginPath();g.ellipse(x,yy-4,19,23,0,0,6.28);g.stroke();g.strokeStyle='#b89aff';g.lineWidth=1.5;for(let i=0;i<5;i++){const a=T*4+i*1.26;g.beginPath();g.moveTo(x+Math.cos(a)*16,yy-4+Math.sin(a)*20);g.lineTo(x+Math.cos(a+.25)*21,yy-4+Math.sin(a+.25)*25);g.stroke()}}
 if(P.ken){g.globalAlpha=.35+.15*Math.sin(T*5);g.strokeStyle='#bfe8ff';g.lineWidth=1.5;g.setLineDash([4,5]);g.beginPath();g.arc(x,yy-4,30+4*Math.sin(T*3),0,6.28);g.stroke();g.setLineDash([]);for(let i=0;i<(P.kenN||0);i++){g.globalAlpha=.9;g.fillStyle='#bfe8ff';g.beginPath();g.arc(x-((P.kenN-1)*7)/2+i*7,yy-44,2.6,0,6.28);g.fill()}}
 g.restore()}catch(e){}return r}}
{const _dm=drawMob;drawMob=function(m){const r=_dm.apply(this,arguments);try{if(P.ken&&!m.dead&&m.act!==0&&D(m.x,m.y,P.x,P.y)<520){g.save();g.globalAlpha=.55;g.strokeStyle=m.boss?'#ff4b3a':'#ff9a7a';g.lineWidth=2;g.beginPath();g.ellipse(m.x,m.y+(m.r||20)*.6,(m.r||20)*1.1,(m.r||20)*.4,0,0,6.28);g.stroke();g.restore()}}catch(e){}return r}}
/* aura status chips beside the player panel */
{const _h=hud;hud=function(){_h.apply(this,arguments);try{if(cine)return;let x=268,y=96;const chip=(t,c,bg)=>{g.font='800 11px Nunito,sans-serif';const w=g.measureText(t).width+16;g.fillStyle=bg;rr(x,y,w,20,10);g.fill();g.fillStyle=c;g.textAlign='left';g.fillText(t,x+8,y+14);x+=w+6};
 if(!touch){x=HUDPX;y=HUDPY+2}else y=44;if(save.aura&&save.aura.buso)chip('🛡️ '+(touch?'':'J '),P.buso?'#f6ead0':'#9a8aa8',P.buso?'rgba(60,30,90,.9)':'rgba(6,26,41,.7)');
 if(save.aura&&save.aura.ken)chip('👁️ '+(touch?'':'E ')+(P.kenCd>0?Math.ceil(P.kenCd)+'s':(P.ken?P.kenN:kenMax())),P.ken?'#f6ead0':'#9fdcff',P.ken?'rgba(20,70,110,.9)':'rgba(6,26,41,.7)');
 }catch(e){}}}
/* phone buttons for the auras */
function bfBtns(){try{const tc=document.getElementById('tc');if(!tc)return;for(const[id,cmd,lab,key]of[['tJ','busoTog','🛡️','buso'],['tK','kenTog','👁️','ken']]){let b=document.getElementById(id);const has=save.aura&&save.aura[key];if(!b&&has){b=document.createElement('button');b.className='tb';b.id=id;b.textContent=lab;b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();CMD[cmd]()});tc.appendChild(b)}if(b){b.style.display=has?'':'none';b.classList.toggle('on',key==='buso'?!!P.buso:!!P.ken)}}}catch(e){}}
setTimeout(bfBtns,2500);setInterval(bfBtns,1500);
/* ---------- the Aura Master teaches both auras ---------- */
NPC.auramaster={n:'Aura Master',col:'#b89aff',line:'Your spirit can become armor. Your eyes can see the future.'};
addNpc('auramaster',IS[1],-120,60);
{const _on=openNpc;openNpc=function(n){if(n&&n.id==='auramaster'){curNpc=n;return showAura()}return _on.apply(this,arguments)}}
const AURQ={buso:{lv:10,n:30,boss:0,t:['Armor Aura','護甲氣場'],k:'J',d:['Defeat 30 enemies to learn it. While on: +18% damage dealt and 18% less damage taken.','打敗 30 個敵人來學會。開啟時：傷害 +18%，受到的傷害 -18%。']},
 ken:{lv:25,n:2,boss:1,t:['Sense Aura','感知氣場'],k:'E',d:['Defeat 2 bosses to learn it. While on: dodge the next few hits automatically.','打敗 2 個首領來學會。開啟時：自動閃開接下來的幾次攻擊。']}};
function showAura(){save.aura=save.aura||{};save.auq=save.auq||{};const rows=Object.entries(AURQ).map(([k,q])=>{const has=save.aura[k],act=save.auq[k]!=null,lvOk=save.lv>=q.lv;
 return`<div class="row"><div><b>${has?'✅ ':''}${L(q.t[0],q.t[1])} (${q.k})</b><small>${L(q.d[0],q.d[1])}${act&&!has?`<br>${L('Progress','進度')}: ${save.auq[k]}/${q.n}`:''}${!lvOk?`<br>${L('Needs level','需要等級')} ${q.lv}`:''}</small></div>${has?`<b class="gold">${L('Learned','已學會')}</b>`:act?`<b>${save.auq[k]}/${q.n}</b>`:`<button class="btn" data-c="auraQ" data-v="${k}" ${lvOk?'':'disabled'}>${L('Start training','開始訓練')}</button>`}</div>`}).join('');
 open(`<h2>🧘 ${L('Aura Master','氣場大師')}</h2><p>${L('Your spirit can become armor. Your eyes can see what\u2019s coming. Train with me and you\u2019ll learn both.','你的精神可以化為鎧甲，你的雙眼可以看見即將發生的事。跟我修練，兩種都能學會。')}</p>${rows}<p class="mut">${L('Energy: dashing (Q or Space) and moves use the blue energy bar. It refills fast when you rest for a moment.','能量：衝刺（Q 或空白鍵）和招式會用掉藍色能量條。稍微休息一下就會很快補滿。')}</p><div class="acts"><button class="btn alt" data-c="close">${L('Close','關閉')}</button></div>`,'aura')}
CMD.auraQ=k=>{const q=AURQ[k];if(!q||save.lv<q.lv)return;save.auq=save.auq||{};if(save.auq[k]==null)save.auq[k]=0;store();banner('🧘 '+L(q.t[0],q.t[1]),L(q.boss?`Defeat ${q.n} bosses`:`Defeat ${q.n} enemies`,q.boss?`打敗 ${q.n} 個首領`:`打敗 ${q.n} 個敵人`));showAura()};
{const _k=kill;kill=function(m){const was=m&&m.dead;_k.apply(this,arguments);try{if(!m||was||!m.dead||m.erObj||m.isP)return;save.auq=save.auq||{};save.aura=save.aura||{};for(const[k,q]of Object.entries(AURQ)){if(save.aura[k]||save.auq[k]==null)continue;if(q.boss&&!m.boss)continue;save.auq[k]++;if(save.auq[k]>=q.n){save.aura[k]=1;delete save.auq[k];banner('🧘 '+L(q.t[0],q.t[1])+' '+L('learned!','學會了！'),L(`Press ${q.k} to use it`,`按 ${q.k} 使用`)+(touch?L(' (or its button)','（或它的按鈕）'):''));doCallout(L(q.t[0],q.t[1]).toUpperCase(),'#b89aff');try{SFX.lvl()}catch(e){}bfBtns()}}store()}catch(e){}}}
/* admin */
CMD.admAura=()=>{save.aura={buso:1,ken:1};store();bfBtns();notify('🧘',L('Both auras learned','兩種氣場都學會了'),'#b89aff')};
{const _sa=showAdmin;showAdmin=function(){_sa.apply(this,arguments);setTimeout(()=>{try{if(ADM.tester||menu!=='admin')return;const r=document.getElementById('admGodR');if(r&&!pn.querySelector('[data-c="admAura"]'))r.querySelector('.bs').insertAdjacentHTML('beforeend',`<button class="btn" data-c="admAura">🧘 ${L('Learn both auras','學會兩種氣場')}</button>`)}catch(e){}},80)}}
/* v146: the compass box moved to the top-left — tapping it lets you choose where it points again */
cmpHit=function(x,y){if(cine||isOpen()||!gameOn||P.dead||!nextGoal())return 0;const s=typeof HUS==='number'&&HUS>0?HUS:1;x/=s;y/=s;const y0=touch?98:12;return x>=10&&x<=320&&y>=y0&&y<=y0+46};

/* v147: a dodge is a quick side-step of your own character, not a shadow */
{const _u=update;update=function(dt){_u(dt);try{const d=P.dg;if(d){const k=d.t/.24,sp=520*Math.sin(k*Math.PI)+60;mv(P,Math.cos(d.a)*sp*dt,Math.sin(d.a)*sp*dt,1);d.t-=dt;if(d.t<=0)P.dg=null}}catch(e){P.dg=null}}}
{const _pb=drawPBody;drawPBody=function(x,y,z){const d=P.dg;if(!d||P.sail)return _pb.apply(this,arguments);const k=1-d.t/.24;g.save();g.translate(x,y);g.rotate(Math.sin(k*Math.PI)*.35*d.w*(Math.cos(d.a)>=0?1:-1));g.translate(-x,-y);try{return _pb.apply(this,arguments)}finally{g.restore()}}}
