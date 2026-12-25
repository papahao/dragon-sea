/* Dragon Sea — v119: the tutorial happens in a quiet Training Room, then teaches you to get a quest */
const TRI=(()=>{const I={id:IS.length,name:'Training Room',min:1,lv:'Tutorial',secret:1,world:0,c:[22500,18500],sea:'#0e1a2e',sand:'#c8b890',grass:'#8aa070',grass2:'#7a9060',deco:'none',npc:[],spawn:[],chest:[],dig:[],land:[],sh:[[0,0,400,290]]};
 I.S=I.sh.map(s=>[I.c[0]+s[0],I.c[1]+s[1],s[2],s[3]]);const s=I.S[0];I.bb=[s[0]-s[2],s[1]-s[3],s[0]+s[2],s[1]+s[3]];IS.push(I);return I})();
const inTR=()=>D(P.x,P.y,TRI.c[0],TRI.c[1])<700;
/* drawing: a calm stone platform with a glowing edge */
{const _di=drawIsland;drawIsland=function(I){if(I!==TRI)return _di.apply(this,arguments);const[x,y,rx,ry]=I.S[0];if(!vis(x,y,rx+60))return;g.save();
 g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(x,y+26,rx+10,ry+10,0,0,6.28);g.fill();
 g.fillStyle='#5a5a66';g.beginPath();g.ellipse(x,y+14,rx,ry,0,0,6.28);g.fill();
 const gr=g.createRadialGradient(x,y,20,x,y,rx);gr.addColorStop(0,'#d8d2c0');gr.addColorStop(1,'#a8a290');g.fillStyle=gr;g.beginPath();g.ellipse(x,y,rx,ry,0,0,6.28);g.fill();
 g.strokeStyle='rgba(120,110,90,.35)';g.lineWidth=2;for(let i=1;i<4;i++){g.beginPath();g.ellipse(x,y,rx*i/4,ry*i/4,0,0,6.28);g.stroke()}
 for(let i=0;i<8;i++){const b=i/8*6.283;g.beginPath();g.moveTo(x+Math.cos(b)*rx*.25,y+Math.sin(b)*ry*.25);g.lineTo(x+Math.cos(b)*rx,y+Math.sin(b)*ry);g.stroke()}
 g.strokeStyle=`rgba(120,220,255,${.45+.25*Math.sin(T*2)})`;g.lineWidth=5;g.beginPath();g.ellipse(x,y,rx-6,ry-6,0,0,6.28);g.stroke();
 g.font='900 30px Nunito,sans-serif';g.textAlign='center';g.fillStyle='rgba(90,80,60,.25)';g.fillText(L('TRAINING ROOM','訓練室'),x,y+ry*.62);g.restore()}}
{const _dw=drawWx;drawWx=function(){if(inTR())return;return _dw.apply(this,arguments)}}
/* quiet: no pop-ups while you're in the room */
{const _n=notify;notify=function(){if(TUT&&inTR())return;return _n.apply(this,arguments)}}
{const _t=mpToast;mpToast=function(){if(TUT&&inTR())return;return _t.apply(this,arguments)}}
const trBanner=banner;
{const _sl=showLogin;showLogin=function(){if(TUT){setTimeout(()=>{try{showLogin()}catch(e){}},5000);return}return _sl.apply(this,arguments)}}
/* teleport in and out */
function trGo(){save.vx=save.vx||{};save.vx['i'+TRI.id]=1;save.tutHome=save.tutHome||{x:P.x,y:P.y};store();tpTo(TRI.c[0],TRI.c[1]+60);P.face=-Math.PI/2;trBanner(L('🏫 Training Room','🏫 訓練室'),L('A quiet place to learn the basics','安靜學習基本操作的地方'))}
function trBack(){const h=save.tutHome;delete save.tutHome;store();if(inTR()){if(h&&!(D(h.x,h.y,TRI.c[0],TRI.c[1])<700))tpTo(h.x,h.y);else{const I=IS[0];tpTo(I.D?I.D[0]:I.c[0],I.D?I.D[1]-60:I.c[1])}}}
{const _tb=tutBegin;tutBegin=function(){if(TUT)return;trGo();return _tb.apply(this,arguments)}}
{const _te=tutEnd;tutEnd=function(){const r=_te.apply(this,arguments);trBack();return r}}
/* reloaded in the middle of the tutorial: go back home */
setTimeout(()=>{try{if(!TUT&&save&&save.tutHome)trBack()}catch(e){}},3000);
/* new step: get your first quest (back on Palm Cove) */
const trQGivers=()=>npcs.filter(n=>!n.I.secret&&Q.some(q=>q.g===n.id&&qStatus(q)==='avail'));
function trQTarget(){const l=trQGivers();let b=null;for(const n of l){const d=D(P.x,P.y,n.x,n.y);if(!b||d<b.d)b={n,d}}return b&&b.n}
{const i=TUT_STEPS.findIndex(s=>s.id==='idea');TUT_STEPS.splice(i<0?TUT_STEPS.length:i,0,{id:'quest',t:()=>L('Get your first quest','接你的第一個任務'),
 d:()=>L('Quests give you coins, XP and items. People with a bouncing ❗ above their head have quests for you. Follow the gold arrow, walk up to them and '+(touch?'tap Talk':'press E')+', then accept the quest.','任務會給你金幣、經驗和物品。頭上有跳動 ❗ 的人有任務給你。跟著金色箭頭走到他們旁邊，'+(touch?'點「交談」':'按 E')+'，然後接受任務。'),
 start:()=>{trBack();TUT.qa=Q.filter(q=>save.q[q.id]==='act').map(q=>q.id);TUT.qt=0;if(!trQGivers().length)setTimeout(()=>{if(TUT&&TUT_STEPS[TUT.i]&&TUT_STEPS[TUT.i].id==='quest'){TUT.i++;tutShow()}},1500)},
 ok:()=>{const n=Q.find(q=>save.q[q.id]==='act'&&!(TUT.qa||[]).includes(q.id));if(n){trBanner(L('✅ Quest accepted!','✅ 已接受任務！'),L('It shows on the left of your screen. Finish it, then go back to them for your reward.','任務會顯示在畫面左邊。完成後回去找他們領獎勵。'));return true}return false}})}
{const _ng=nextGoal;nextGoal=function(){try{if(TUT&&inTR())return null;const st=TUT&&TUT_STEPS[TUT.i];if(st&&st.id==='quest'){const n=trQTarget();if(n)return{I:n.I,x:n.x,y:n.y,what:L('Talk to ','去找 ')+n.n+L(' for a quest',' 接任務'),low:0,here:0,blv:0,t1:L('❗ Get a quest · {d}','❗ 接任務 · {d}')}}}catch(e){}return _ng.apply(this,arguments)}}
{const _dw=drawWorld;drawWorld=function(){_dw.apply(this,arguments);try{const st=TUT&&TUT_STEPS[TUT.i];if(!st||st.id!=='quest')return;const n=trQTarget();if(!n)return;
 g.save();g.strokeStyle='rgba(255,210,60,.8)';g.lineWidth=4;g.setLineDash([10,12]);g.lineDashOffset=-T*40;g.beginPath();g.moveTo(P.x,P.y);g.lineTo(n.x,n.y);g.stroke();g.setLineDash([]);
 const b=Math.abs(Math.sin(T*4))*14;g.strokeStyle=`rgba(255,210,60,${.5+.3*Math.sin(T*5)})`;g.lineWidth=4;g.beginPath();g.ellipse(n.x,n.y+6,34,14,0,0,6.28);g.stroke();g.restore();label(n.x,n.y-64-b,'❗','#ffd23a',34)}catch(e){}}}
/* the last step mentions quests too */
{const st=TUT_STEPS.find(s=>s.id==='compass');if(st)st.d=()=>L('The gold compass at the top always points to your next goal. Keep doing quests from people with ❗ to level up. Press ❓ Help any time to see the controls again.','上方的金色指南針會一直指向你的下一個目標。持續找頭上有 ❗ 的人接任務來升級。隨時按 ❓ 說明可以再看一次操作方式。')}
/* no crabs or critters on the training floor */
{const _s=p2onSand;p2onSand=function(x,y){if(D(x,y,TRI.c[0],TRI.c[1])<700)return false;return _s.apply(this,arguments)}}
/* on phones, move the box out of the way during the quest step so you can see who to talk to */
{const _ts=tutShow;tutShow=function(){const r=_ts.apply(this,arguments);try{const b=document.getElementById('tutBox'),st=TUT&&TUT_STEPS[TUT.i];if(b){if(touch&&st&&st.id==='quest'){b.style.cssText='top:auto;bottom:70px;left:6px;right:auto;transform:none;width:min(34vw,300px);max-width:min(34vw,300px);padding:6px 9px';b.classList.add('trSm')}else{b.style.cssText='';b.classList.remove('trSm')}}}catch(e){}return r}}
{const st=document.createElement('style');st.textContent='#tutBox.trSm h3{font-size:14px;margin:2px 0}#tutBox.trSm p{font-size:11px;line-height:1.3;margin:2px 0}#tutBox.trSm .btn{padding:4px 8px;font-size:11px}';document.head.appendChild(st)}
