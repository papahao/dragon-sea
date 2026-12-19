/* Dragon Sea — v56: ride on a friend's boat in multiplayer */
const SEATS=[[-28,8],[26,10],[0,-20],[-12,24],[14,-12]];
let brdT=0;
{const _mm=mpMine;mpMine=function(){const s=_mm.apply(this,arguments);if(P.sail){s.ba=+boat.a.toFixed(2);s.bk=save.boatK||'dinghy';s.bv=Math.round(Math.hypot(boat.vx,boat.vy))}if(P.ride)s.ri=P.ride.c;return s}}
{const _ms=mpState;mpState=function(s){const r=_ms.apply(this,arguments);if(r&&s){r.ba=+s.ba||0;r.bk=typeof BOATS!=='undefined'&&BOATS[s.bk]?s.bk:'dinghy';r.bv=Math.max(0,Math.min(2000,+s.bv||0));r.ri=typeof s.ri==='string'?s.ri.slice(0,8):''}return r}}
{const _d1=mpDrawOne;mpDrawOne=function(r){if(!r.s)return _d1.apply(this,arguments);if(!vis(r.rx,r.ry,120))return;
 const b0={x:boat.x,y:boat.y,a:boat.a,vx:boat.vx,vy:boat.vy},cr=MPS.crew,bk=save.boatK;try{boat.x=r.rx;boat.y=r.ry;boat.a=r.ba||0;boat.vx=Math.cos(boat.a)*(r.bv||0);boat.vy=Math.sin(boat.a)*(r.bv||0);MPS.crew=null;save.boatK=r.bk;drawBoat()}catch(e){}finally{Object.assign(boat,b0);MPS.crew=cr;save.boatK=bk}
 if(r.cf){g.font='18px sans-serif';g.textAlign='center';g.fillText(r.cf,r.rx,r.ry-34+Math.sin(T*2)*2);g.textAlign='left'}
 _d1.call(this,Object.assign({},r,{s:0}))}}
/* riding */
function seatOf(c){let h=0;for(const ch of MPS.code)h=(h*31+ch.charCodeAt(0))>>>0;return SEATS[h%SEATS.length]}
function brdStart(c){const r=MP.remote[c];if(!r||!r.s||P.dead)return;if(P.form)endForm();if(P.fly&&typeof landFly==='function')landFly();P.sail=0;P.ride={c,seat:seatOf(c)};mpSendTo(c,{t:'brd',on:1});banner('⛵ Aboard '+fName(c)+"'s boat",'You can still attack · press B or tap Leave to get off');SFX.coin&&SFX.coin()}
function brdEnd(why){const c=P.ride&&P.ride.c;P.ride=null;if(c)mpSendTo(c,{t:'brd',on:0});
 if(water(P.x,P.y)){boat.x=P.x;boat.y=P.y;boat.vx=boat.vy=0;P.sail=1}else if(!walk(P.x,P.y)){const r=c&&MP.remote[c];if(r){P.x=r.rx;P.y=r.ry}}if(why)notify('⛵',why,'#9fe0ff')}
function brdTick(){if(!MP.on){if(P.ride)P.ride=null;brdUi(null);return}
 if(P.ride){const r=MP.remote[P.ride.c];if(!r){brdEnd('The captain left');return}if(!r.s){let px=r.x,py=r.y;for(let i=0;i<24;i++){const a=i/24*6.28,x=r.x+Math.cos(a)*30,y=r.y+Math.sin(a)*30;if(walk(x,y)){px=x;py=y;break}}P.x=px;P.y=py;P.ride=null;mpSendTo(r.c,{t:'brd',on:0});notify('⛵',fName(r.c)+' docked — you hopped off','#9fe0ff');return}
  const a=(r.ba||0)+1.5708,[sx,sy]=P.ride.seat;P.x=r.rx+Math.cos(a)*sx-Math.sin(a)*sy;P.y=r.ry+Math.sin(a)*sx+Math.cos(a)*sy;P.moving=0;P.sail=0;if(P.fly)P.fly=null;brdUi('leave');return}
 if(P.dead||cine||P.form&&P.form.fly){brdUi(null);return}let best=null,bd=170;for(const c in MP.remote){const r=MP.remote[c];if(!r.s||r.d)continue;const d=D(P.x,P.y,r.rx,r.ry);if(d<bd){bd=d;best=r}}brdUi(best?best.c:null)}
const brdB=document.createElement('button');brdB.id='brdB';brdB.className='btn';brdB.style.cssText='position:absolute;left:50%;bottom:118px;transform:translateX(-50%);z-index:5;display:none;font-weight:800;box-shadow:0 6px 20px #0008';document.getElementById('wrap').appendChild(brdB);
let brdCur=undefined;function brdUi(v){if(v===brdCur)return;brdCur=v;if(!v){brdB.style.display='none';return}brdB.style.display='';brdB.textContent=v==='leave'?'⛵ Leave boat (B)':'⛵ Board '+fName(v)+"'s boat (B)"}
const brdGo=()=>{if(brdCur==='leave')brdEnd();else if(brdCur)brdStart(brdCur)};
for(const ev of['touchstart','mousedown'])brdB.addEventListener(ev,e=>{e.stopPropagation();e.preventDefault();brdGo()},{passive:false});
addEventListener('keydown',e=>{if((e.key==='b'||e.key==='B')&&gameOn&&!isOpen()&&!cine&&document.activeElement&&document.activeElement.tagName!=='INPUT'&&brdCur)brdGo()});
{const _rv=mpRecv;mpRecv=function(code,d){if(d&&d.t==='brd'){notify('⛵',fName(code)+(d.on?' jumped aboard your boat!':' left your boat'),'#9fe0ff');return}if(d&&d.t==='rt'&&d.to===MPS.code&&d.m&&d.m.t==='brd')return mpRecv(d.fr,d.m);return _rv.apply(this,arguments)}}
{const _u=update;update=function(dt){_u(dt);try{brdTick()}catch(e){console.warn(e)}}}
{const _ss=showTitle;showTitle=function(){P.ride=null;brdUi(null);return _ss.apply(this,arguments)}}
document.head.insertAdjacentHTML('beforeend','<style>body.cin #brdB{display:none!important}body.touch #brdB{bottom:auto;top:96px}</style>');
