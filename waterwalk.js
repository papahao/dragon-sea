/* Dragon Sea v26 — Frost and Magma users can walk on water */
const WW=[];let wwLast=null;
const wwFruit=()=>fp('frost')?'frost':fp('magma')?'magma':fp('kitsune')?(typeof kAwk==='function'&&kAwk()?'cosmic':'fox'):null;
{const _w26=walk;walk=function(x,y,isP){if(_w26(x,y,isP))return true;
 if(isP&&!P.sail&&wwFruit()&&!landAt(x,y)&&x>WORLD.x0+60&&x<WORLD.x1-60&&y>WORLD.y0+60&&y<WORLD.y1-60){if(arena&&D(x,y,arena.x,arena.y)>arena.r)return false;return true}return false}}
function upWW(dt){for(const t of WW)t.l-=dt;while(WW.length&&WW[0].l<=0)WW.shift();
 const k=wwFruit();if(!k||P.sail||P.dead||P.fly||landAt(P.x,P.y)||onDock(P.x,P.y)){wwLast=null;return}
 if(!wwLast||D(wwLast.x,wwLast.y,P.x,P.y)>26){const t={x:P.x+R(-3,3),y:P.y+8,l:3.2,m:3.2,k,a:R(0,6.28),s:R(.85,1.15)};WW.push(t);if(WW.length>160)WW.shift();wwLast={x:P.x,y:P.y};
  if(k==='magma'){if(Math.random()<.5)part(P.x+R(-14,14),P.y+6,R(-10,10),-50,.9,'rgba(230,230,230,.55)',R(5,9));if(Math.random()<.08)tone(1400,.08,'sine',.012,-900)}
  else if(k==='frost'&&Math.random()<.08)tone(2400,.05,'triangle',.012,400);else if(k!=='frost'&&Math.random()<.3)part(P.x+R(-14,14),P.y+4,R(-20,20),-40,.7,k==='cosmic'?pick(['#ff7ad8','#7ad8ff','#fff6d0']):pick(['#9a8aff','#7ad8ff']),R(2,4))}}
function drawWW(){for(const t of WW){if(!vis(t.x,t.y,60))continue;const a=Math.min(1,t.l/.8),r=30*t.s*(t.l<.8?.7+.3*a:1);g.save();g.globalAlpha=a;g.translate(t.x,t.y);g.rotate(t.a);
 if(t.k==='frost'){g.fillStyle='rgba(220,245,255,.9)';g.beginPath();for(let i=0;i<6;i++){const b=i/6*6.28,rr2=r*(i%2?.82:1);g.lineTo(Math.cos(b)*rr2,Math.sin(b)*rr2*.62)}g.closePath();g.fill();g.strokeStyle='rgba(127,216,255,.9)';g.lineWidth=2;g.stroke();
  g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=1.2;g.beginPath();g.moveTo(-r*.5,-r*.1);g.lineTo(r*.1,r*.15);g.lineTo(r*.45,-r*.2);if(t.l<1.2){g.moveTo(0,-r*.4);g.lineTo(-r*.1,r*.4)}g.stroke()}
 else if(t.k==='fox'||t.k==='cosmic'){const q=1-a,cs=t.k==='cosmic';g.strokeStyle=cs?`rgba(255,122,216,${a})`:`rgba(154,138,255,${a})`;g.lineWidth=3;g.beginPath();g.ellipse(0,0,r*(.6+q*.6),r*.62*(.6+q*.6),0,0,6.28);g.stroke();g.strokeStyle=cs?`rgba(122,216,255,${a*.8})`:`rgba(122,216,255,${a*.7})`;g.lineWidth=2;g.beginPath();g.ellipse(0,0,r*.4,r*.25,0,0,6.28);g.stroke();g.fillStyle=cs?`rgba(255,246,208,${a})`:`rgba(220,230,255,${a*.8})`;for(let i=0;i<(cs?5:3);i++){const b=t.a+i*1.3;g.beginPath();g.arc(Math.cos(b)*r*.7,Math.sin(b)*r*.45,cs?2:2.5,0,6.28);g.fill()}}
 else{const hot=Math.max(0,(t.l-1.6)/1.6);g.fillStyle='#2a201d';g.beginPath();g.ellipse(0,0,r,r*.62,0,0,6.28);g.fill();g.strokeStyle=`rgba(255,${90+100*hot|0},30,${.4+.6*hot})`;g.lineWidth=2.5;g.beginPath();g.moveTo(-r*.6,0);g.lineTo(-r*.1,r*.2);g.lineTo(r*.2,-r*.15);g.lineTo(r*.6,r*.05);g.stroke();
  if(hot>0){g.fillStyle=`rgba(255,120,40,${.35*hot})`;g.beginPath();g.ellipse(0,0,r*1.1,r*.7,0,0,6.28);g.fill()}}
 g.restore()}}
{const _ds26=drawSecrets;drawSecrets=function(){drawWW();_ds26()}}
{const _u26=update;update=function(dt){_u26(dt);if(!cine)upWW(dt)}}
ITEMS.frost.desc+=' Passive: walk on water — each step freezes the sea into ice.';
ITEMS.magma.desc+=' Passive: walk on water — each step cools the sea into lava rock.';
