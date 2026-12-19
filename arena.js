/* Dragon Sea — v52: Champion's Ring PvP arena + ranks */
const RING=(()=>{const I={id:IS.length,name:"Champion's Ring",min:1,lv:'PvP arena',secret:0,world:0,c:[12400,8100],sea:'#1f5a7a',sand:'#e8dcc0',grass:'#b8a888',grass2:'#a89878',deco:'none',npc:[],spawn:[],chest:[],dig:[],land:[],sh:[[0,0,620,470],[-380,240,220,160]]};
 I.S=I.sh.map(s=>[I.c[0]+s[0],I.c[1]+s[1],s[2],s[3]]);I.bb=[I.c[0]-620,I.c[1]-470,I.c[0]+620,I.c[1]+470];IS.push(I);return I})();
const RING_R=380,RCX=RING.c[0],RCY=RING.c[1]-30;
Object.assign(NPC,{arenam:{n:'Arena Master Vex',col:'#8a2a2a',line:'Fight inside the ring and your duels count for rank!'}});
addNpc('arenam',RING,-380,250);
const RANKS=[['Bronze','🥉',0],['Silver','🥈',100],['Gold','🥇',250],['Diamond','💎',450],['Dragon','🐉',700]];
const rankOf=p=>{let i=0;for(let k=0;k<RANKS.length;k++)if((p||0)>=RANKS[k][2])i=k;return i};
const inRing=(x,y)=>D(x,y,RCX,RCY)<RING_R+30;
MPS.rp=MPS.rp||0;
/* ranked detection + fair %-damage */
{const _ds=mpDuelStart;mpDuelStart=function(opp){_ds.apply(this,arguments);const r=MP.remote[opp];if(MP.duel&&r&&inRing(P.x,P.y)&&inRing(r.rx,r.ry)){MP.duel.rk=1;banner('🏟️ Ranked duel vs '+fName(opp),'Starts in 3 seconds · damage is fair for every level')}}}
{const _rv=mpRecv;mpRecv=function(code,d){if(d&&d.t==='dh'&&MP.duel&&MP.duel.rk&&MP.duel.opp===code&&MP.duel.t>0&&!P.dead){const r=MP.remote[code],lv=r?r.lv:save.lv;const rel=Math.max(.3,Math.min(2,(+d.d||0)/(edmg(lv)*3)));const loss=maxHp()*.05*rel;P.hp-=loss;P.combatT=Math.max(P.combatT,3);text(P.x,P.y-50,'-'+Math.round(loss),'#ff6b5b',16);shake=Math.max(shake,3);if(P.hp<=0)mpDuelLose('You were defeated');return}return _rv.apply(this,arguments)}}
function rkResult(won,opp){const p0=MPS.rp,i0=rankOf(p0),r=MP.remote[opp],oi=r&&r.rk!=null?r.rk:i0;let dp;
 if(won)dp=25+Math.max(0,oi-i0)*10;else dp=-15;MPS.rp=Math.max(won?0:RANKS[i0][2],p0+dp);const i1=rankOf(MPS.rp);mpStore();
 setTimeout(()=>{notify('🏟️',(dp>0?'+':'')+(MPS.rp-p0)+' rank points · '+RANKS[i1][1]+' '+RANKS[i1][0]+' ('+MPS.rp+')',dp>0?'#7dff8a':'#ff8a7a');if(i1>i0)banner(RANKS[i1][1]+' Promoted to '+RANKS[i1][0]+'!','Ranked arena');if(typeof achCheck==='function')achCheck(0)},1200)}
{const _de=mpDuelEnd;mpDuelEnd=function(won){const d=MP.duel;_de.apply(this,arguments);if(d&&d.rk)rkResult(!!won,d.opp)}}
{const _dl=mpDuelLose;mpDuelLose=function(){const d=MP.duel;_dl.apply(this,arguments);if(d&&d.rk)rkResult(0,d.opp)}}
/* rank badge travels with you */
{const _mm=mpMine;mpMine=function(){const s=_mm.apply(this,arguments);s.rk=rankOf(MPS.rp);return s}}
{const _mst=mpState;mpState=function(s){const r=_mst.apply(this,arguments);if(r&&s){const k=s.rk|0;r.rk=Math.max(0,Math.min(RANKS.length-1,k));r.rb=RANKS[r.rk][1]}return r}}
/* friends' ranks for the leaderboard */
{const _pf=mpPingFriends;mpPingFriends=function(){_pf.apply(this,arguments);for(const c in MPS.friends){const k=MP.conns[c];if(k&&k.open)k.send({t:'rkp',p:MPS.rp})}}}
{const _rv2=mpRecv;mpRecv=function(code,d){if(d&&d.t==='rkp'){if(MPS.friends[code]){MPS.friends[code].rp=Math.max(0,Math.min(99999,d.p|0));mpStore()}return}return _rv2.apply(this,arguments)}}
/* achievements */
if(typeof ACH!=='undefined')ACH.push({id:'rkG',n:'Gold Fighter',d:'Reach Gold rank in the arena',ic:'🥇',ok:()=>MPS.rp>=250,rew:{c:60000},title:'Gold Fighter'},{id:'rkD',n:'Dragon Rank',d:'Reach Dragon rank in the arena',ic:'🐉',ok:()=>MPS.rp>=700,rew:{c:300000},title:'Arena Dragon'});
/* Arena Master */
function showArena(){const i=rankOf(MPS.rp),nx=RANKS[i+1],wk=weekNo(),got=MPS.rchest===wk,rows=[{n:mpName()+' (you)',p:MPS.rp}].concat(Object.keys(MPS.friends).map(c=>({n:fName(c),p:MPS.friends[c].rp||0}))).sort((a,b)=>b.p-a.p);
 open(`<h2>🏟️ Champion's Ring</h2><p>Duel a player while you're <b>both inside the ring</b> and it counts as a ranked duel. Damage in the ring is fair for every level.</p>
 <div class="row"><div><b>${RANKS[i][1]} ${RANKS[i][0]}</b><small>${MPS.rp} rank points${nx?' · '+nx[0]+' at '+nx[2]:' · top rank!'}</small><div class="qbar"><i style="width:${nx?Math.round((MPS.rp-RANKS[i][2])/(nx[2]-RANKS[i][2])*100):100}%"></i></div></div><b class="gold">${MPS.w} W · ${MPS.l} L</b></div>
 <div class="row"><div><b>Weekly chest</b><small>Better rank, better chest. Resets every week.</small></div>${got?'<span class="mut">Claimed ✅</span>':`<button class="btn" data-c="rkChest">Open</button>`}</div>
 <h3>Friends leaderboard</h3>${rows.map((r,k)=>`<div class="row"><div><b>${k+1}. ${esc(r.n)}</b></div><b>${RANKS[rankOf(r.p)][1]} ${RANKS[rankOf(r.p)][0]} · ${r.p}</b></div>`).join('')}
 <p class="mut">Win: +25 (more if they rank higher) · Loss: −15 · You never drop out of a rank you've reached.</p><div class="acts"><button class="btn" data-c="close">Close</button></div>`,'arena')}
{const _on=openNpc;openNpc=function(n){if(n&&n.id==='arenam'){curNpc=n;return showArena()}return _on(n)}}
Object.assign(CMD,{rkChest:()=>{const wk=weekNo();if(MPS.rchest===wk)return;MPS.rchest=wk;mpStore();const i=rankOf(MPS.rp),c=(1500+1500*i)*save.lv;save.coins+=c;potAdd(1+i);if(i>=2)save.scales=(save.scales||0)+i-1;store();banner('🏟️ Weekly chest!','+'+c.toLocaleString()+' coins · '+(1+i)+' potions'+(i>=2?' · '+(i-1)+' Dragon Scale'+(i>2?'s':''):''));showArena()}});
/* the ring itself */
{const _dP=drawP;drawP=function(){try{if(vis(RCX,RCY,RING_R+60)){g.fillStyle='#9a8a6a';g.beginPath();g.ellipse(RCX,RCY,RING_R+26,RING_R*.78+20,0,0,6.28);g.fill();g.fillStyle='#d8c8a0';g.beginPath();g.ellipse(RCX,RCY,RING_R,RING_R*.78,0,0,6.28);g.fill();
 g.strokeStyle='rgba(140,40,40,.6)';g.lineWidth=6;g.beginPath();g.ellipse(RCX,RCY,RING_R*.55,RING_R*.43,0,0,6.28);g.stroke();
 for(let k=0;k<12;k++){const a=k/12*6.283,x=RCX+Math.cos(a)*(RING_R+14),y=RCY+Math.sin(a)*(RING_R*.78+12);g.fillStyle='#6a5a4a';g.fillRect(x-7,y-22,14,26);g.fillStyle=`rgba(255,${150+60*Math.sin(T*6+k)|0},60,.9)`;C(x,y-26,5,g.fillStyle)}
 label(RCX,RCY-RING_R*.78-40,'🏟️ CHAMPION\'S RING','#ffd23a',15)}}catch(e){}_dP.apply(this,arguments)}}

/* v56: every duel teleports both players into the Champion's Ring stadium, and back afterwards */
let DRET=null;
{const _ds2=mpDuelStart;mpDuelStart=function(opp){if(P.ride&&typeof brdEnd==='function'){P.ride=null}DRET={x:P.x,y:P.y,sail:P.sail,bx:boat.x,by:boat.y};if(P.fly&&typeof landFly==='function')landFly();P.sail=0;const side=MPS.code<opp?-1:1;P.x=RCX+side*190;P.y=RCY+R(-20,20);P.face=side<0?0:Math.PI;
 burst(P.x,P.y,'#ffd23a',24,1.2);flash=Math.max(flash,.5);_ds2.apply(this,arguments);if(MP.duel){MP.duel.rk=1;banner('🏟️ Ranked duel vs '+fName(opp),"Welcome to the Champion's Ring · starts in 3 seconds")}}}
function duelHome(){const r=DRET;DRET=null;if(!r)return;setTimeout(()=>{if(MP.duel)return;P.dead=0;if(r.sail){boat.x=r.bx;boat.y=r.by;boat.vx=boat.vy=0;P.x=r.bx;P.y=r.by;P.sail=1}else{P.x=r.x;P.y=r.y}burst(P.x,P.y,'#ffd23a',20,1)},2600)}
{const _de2=mpDuelEnd;mpDuelEnd=function(){const had=!!MP.duel;_de2.apply(this,arguments);if(had)duelHome()}}
{const _dl2=mpDuelLose;mpDuelLose=function(){const had=!!MP.duel;_dl2.apply(this,arguments);if(had)duelHome()}}
