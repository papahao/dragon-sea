/* Dragon Sea v38 — organized UI layout: icon menu, touch arc, compact HUD on short screens, header hidden on touch */
{const st=document.createElement('style');st.textContent=`
html body #menu{top:182px;right:12px;gap:7px}
html body #menu button{display:flex;align-items:center;gap:7px;min-width:104px;justify-content:flex-start;padding:0 14px 0 10px}
html body #menu button i{font-style:normal;font-size:16px;width:20px;text-align:center}
html body #menu button[data-c=settings]{order:6}
html body.touch #menu button{min-width:0;width:42px;height:42px;padding:0;justify-content:center;border-radius:50%}
html body.touch #menu button span{display:none}html body.touch #menu button i{font-size:19px;width:auto}
html body.touch #menu [data-c=settings]{order:6}
@media(max-width:640px){#menu{top:144px;right:10px}}
html body.short #menu{flex-direction:row;top:auto;bottom:auto;right:12px;top:var(--mtop,120px)}
html body.short #menu button{width:36px;height:36px}html body.short #menu button i{font-size:16px}

html body #tc{width:300px;height:300px}
html body #tA{right:0;bottom:0}
html body #tZ{right:126px;bottom:16px}
html body #tX{right:111px;bottom:71px}
html body #tC{right:71px;bottom:111px}
html body #tV{right:16px;bottom:126px}
html body #tP{right:194px;bottom:19px}
html body #tL{right:172px;bottom:84px}
html body #tT{right:141px!important;bottom:141px!important}
html body #tF{right:85px;bottom:181px}
html body #tD{right:19px;bottom:194px}
html body #tE{right:60px;bottom:252px}
html body.short #tc{--tbs2:.82}html body.short #tc{transform:scale(calc(var(--tbs,1)*var(--tbs2,1)))}

html body.short #menu{left:auto!important;right:12px!important;bottom:auto!important}`;document.head.appendChild(st)}
{const IC={inv:'🎒',stats:'📊',perks:'⭐',quests:'📜',map:'🗺️',settings:'⚙️'};for(const b of document.querySelectorAll('#menu button')){const c=b.dataset.c;if(!IC[c])continue;const lab=c==='settings'?'Settings':b.textContent.trim();b.innerHTML=`<i>${IC[c]}</i><span>${lab}</span>`;b.title=lab}}
/* short screens (phones held sideways): whole canvas HUD scales down */
let HUS=1;
function layoutUpd(){const short=H<520;document.body.classList.toggle('short',short&&touch);HUS=short?Math.max(.68,Math.min(1,H/600)):1;
 const mr=(W/HUS<640?52:70)*HUS;document.documentElement.style.setProperty('--mtop',Math.round(12+mr*2+26*HUS)+'px')}
{const _h=hud;hud=function(){layoutUpd();if(HUS>=1)return _h();const W0=W,H0=H,jo=joy.on;W=W0/HUS;H=H0/HUS;joy.on=false;g.save();g.scale(HUS,HUS);try{_h()}finally{g.restore();W=W0;H=H0;joy.on=jo}
 if(joy.on){g.globalAlpha=.5;g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.arc(joy.ox,joy.oy,52,0,6.28);g.stroke();C(joy.ox+joy.dx*52,joy.oy+joy.dy*52,24,'#f6ead0');g.globalAlpha=1}}}
if(typeof cmpHit==='function'){const _ch=cmpHit;cmpHit=function(x,y){if(HUS>=1)return _ch(x,y);const W0=W,H0=H;W=W0/HUS;H=H0/HUS;try{return _ch(x/HUS,y/HUS)}finally{W=W0;H=H0}}}
/* compass hit box follows the new compass position */
if(typeof cmpHit==='function'){const _c2=cmpHit;cmpHit=function(x,y){if(W<640||HUS<1)return _c2(x,y);if(cine||isOpen()||!gameOn||P.dead||!nextGoal())return 0;const w=Math.min(460,W-560),cx=compassX(Math.max(200,w));return y>=10&&y<=60&&x>=cx-10&&x<=cx+Math.max(200,w)+10}}
/* header hidden while playing on touch devices */
{const _b=boot;boot=function(){_b();document.body.classList.add('ingame');setTimeout(resize,30)}}
{const _st=showTitle;showTitle=function(){document.body.classList.remove('ingame');setTimeout(resize,30);return _st.apply(this,arguments)}}
/* fruits on the ground show a red lock ring while you're in combat */
{const _ds=drawSecrets;drawSecrets=function(){_ds();if(!inCombat())return;for(const p of pickups)if(p.k==='fruit'&&!p.gone&&vis(p.x,p.y,60)){g.strokeStyle=`rgba(255,90,70,${.55+.25*Math.sin(T*6)})`;g.lineWidth=3;g.beginPath();g.arc(p.x,p.y-6,24,0,6.28);g.stroke();label(p.x,p.y-36,'🔒','#ff8a7a',12)}}}
