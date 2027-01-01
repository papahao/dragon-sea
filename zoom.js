/* Dragon Sea — v153: zoom in and out (mouse wheel, pinch, + / − buttons) */
const UZMIN=.6,UZMAX=1.8;
let UZ=(()=>{try{const v=+localStorage.getItem('dragonSea.zoom');return v>=UZMIN&&v<=UZMAX?v:1}catch(e){return 1}})();
function uzSet(v){UZ=Math.max(UZMIN,Math.min(UZMAX,Math.round(v*100)/100));try{localStorage.setItem('dragonSea.zoom',String(UZ))}catch(e){}uzUi()}
function uzOk(){return typeof gameOn!=='undefined'&&gameOn&&!isOpen()&&!cine&&menu!=='title'}
/* computer: mouse wheel over the game, 0 to reset, = and - keys */
addEventListener('wheel',e=>{const cv=document.getElementById('cv');if(e.target!==cv||!uzOk())return;e.preventDefault();uzSet(UZ*Math.exp(-e.deltaY*.0015))},{passive:false});
addEventListener('keydown',e=>{if(!uzOk()||e.repeat)return;if(document.activeElement&&/input|textarea/i.test(document.activeElement.tagName))return;
 if(e.key==='0')uzSet(1);else if(e.key==='='||e.key==='+')uzSet(UZ*1.15);else if(e.key==='-'||e.key==='_')uzSet(UZ/1.15)});
/* phone: pinch with two fingers that start close together (so joystick + attack thumbs don't zoom) */
{let pin=null;const cvOf=()=>document.getElementById('cv'),d=(a,b)=>Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);
 addEventListener('touchstart',e=>{const cv=cvOf();if(!uzOk()||e.touches.length!==2)return;const[a,b]=e.touches;if(a.target!==cv||b.target!==cv)return;
  if(d(a,b)>260)return;pin={d0:d(a,b),z0:UZ};try{joy.on=0;joy.dx=joy.dy=0;tb.atk=0}catch(_){}},{capture:true,passive:true});
 addEventListener('touchmove',e=>{if(!pin||e.touches.length!==2)return;const[a,b]=e.touches;uzSet(pin.z0*d(a,b)/Math.max(30,pin.d0));try{joy.on=0;joy.dx=joy.dy=0;tb.atk=0}catch(_){}},{capture:true,passive:true});
 addEventListener('touchend',e=>{if(pin&&e.touches.length<2)pin=null},{capture:true,passive:true})}
/* the small 🔍 control under the mini-map */
function uzUi(){let b=document.getElementById('uzB');if(!b){b=document.createElement('div');b.id='uzB';
  b.innerHTML='<button data-z="-">−</button><span title="Reset zoom"></span><button data-z="+">+</button>';
  b.addEventListener('click',e=>{e.stopPropagation();const z=e.target.closest('[data-z]');if(z)uzSet(UZ*(z.dataset.z==='+'?1.15:1/1.15));else if(e.target.tagName==='SPAN')uzSet(1)});
  ['touchstart','mousedown'].forEach(t=>b.addEventListener(t,e=>e.stopPropagation()));document.body.appendChild(b)}
 b.querySelector('span').textContent='🔍 '+UZ.toFixed(1)+'×'}
{const st=document.createElement('style');st.textContent=`
#uzB{position:fixed;z-index:30;display:flex;align-items:center;gap:4px;background:rgba(6,26,41,.82);border:1.5px solid #f2c14e55;border-radius:16px;padding:3px;font:800 13px Nunito,sans-serif;color:#f6ead0;user-select:none;-webkit-user-select:none}
#uzB button{width:28px;height:26px;border:0;border-radius:12px;background:#f2c14e;color:#2e1c0f;font:900 17px Nunito,sans-serif;line-height:1;cursor:pointer;padding:0}
#uzB span{padding:0 4px;cursor:pointer;min-width:52px;text-align:center}
html body.cin #uzB,html body.touch.cin #uzB{display:none!important}`;document.head.appendChild(st)}
setInterval(()=>{const b=document.getElementById('uzB');if(!b){if(typeof gameOn!=='undefined')uzUi();return}
 const cv=document.getElementById('cv');if(!cv)return;const r=cv.getBoundingClientRect(),s=typeof HUS==='number'&&HUS>0?HUS:1;
 const show=gameOn&&menu!=='title'&&!isOpen()&&!cine;b.style.display=show?'flex':'none';
 /* mini-map is top-right: put the control just under it */
 const mapB=(typeof touch!=='undefined'&&touch)?Math.round(r.top+(W<640?150:200)*s):Math.round(r.top+210*s);
 b.style.right=(innerWidth-r.right+12)+'px';b.style.top=mapB+'px'},250);
/* Settings: reset zoom row */
{const _ss=showSettings;showSettings=function(){_ss.apply(this,arguments);try{if(pn.querySelector('[data-c="uzReset"]'))return;const a=pn.querySelector('.acts');
 const h=`<div class="row"><div><b>🔍 ${L('Zoom','縮放')}</b><small>${L('Mouse wheel or pinch to zoom · now','滑鼠滾輪或雙指縮放 · 目前')} ${UZ.toFixed(1)}×</small></div><div class="bs"><button class="btn alt" data-c="uzReset">${L('Reset zoom','重設縮放')}</button></div></div>`;
 if(a)a.insertAdjacentHTML('beforebegin',h);else pn.insertAdjacentHTML('beforeend',h)}catch(e){}}}
CMD.uzReset=()=>{uzSet(1);showSettings()};
