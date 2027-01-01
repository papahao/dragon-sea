/* Dragon Sea — v149: raids have no ocean — their own floor goes on forever, with a glowing border you can't cross */
{const st=document.createElement('style');st.textContent=`html body.touch #menu > button > span{display:inline!important;font-size:12px!important;margin-right:3px}`;document.head.appendChild(st)}
function rfCtx(){try{
 if(typeof ER!=='undefined'&&ER&&typeof inER==='function'&&inER())return{I:ERI,th:'rift',col:erCol(ER.el)};
 if(typeof RAID!=='undefined'&&RAID&&RAID.d&&RAID.d.I&&D(P.x,P.y,RAID.d.I.c[0],RAID.d.I.c[1])<2600)return{I:RAID.d.I,th:RAID.d.k==='kit'?'kit':'sky',col:RAID.d.k==='kit'?'#ff8ad8':'#8fd0ff'};
 if(typeof CR!=='undefined'&&CR){const I=IS.find(I=>I.castle);if(I&&D(P.x,P.y,I.c[0],I.c[1])<2600)return{I,th:'castle',col:'#ff5a6a'}}}catch(e){}return null}
function rfEll(I){if(I._rfe)return I._rfe;const b=I.bb||[I.c[0]-600,I.c[1]-400,I.c[0]+600,I.c[1]+400];return I._rfe={x:(b[0]+b[2])/2,y:(b[1]+b[3])/2,rx:(b[2]-b[0])/2,ry:(b[3]-b[1])/2}}
const RFP={};
function rfPat(th,col){const k=th+col;if(RFP[k])return RFP[k];const s=160,t=document.createElement('canvas');t.width=t.height=s;const x=t.getContext('2d');
 if(th==='sky'){x.fillStyle='#8a97ad';x.fillRect(0,0,s,s);for(let i=0;i<2;i++)for(let j=0;j<2;j++){const gr=x.createLinearGradient(i*80,j*80,i*80+80,j*80+80);gr.addColorStop(0,'#b8c4d8');gr.addColorStop(1,'#95a2ba');x.fillStyle=gr;x.fillRect(i*80+3,j*80+3,74,74)}x.strokeStyle='rgba(143,208,255,.35)';x.lineWidth=2;x.strokeRect(40,40,80,80);x.beginPath();x.arc(80,80,22,0,6.28);x.stroke()}
 else if(th==='kit'){x.fillStyle='#3a1420';x.fillRect(0,0,s,s);for(let i=0;i<4;i++){x.fillStyle=i%2?'#4a1a28':'#42172a';x.fillRect(0,i*40,s,38)}x.strokeStyle='rgba(242,193,78,.35)';x.lineWidth=2;for(let i=0;i<4;i++){x.beginPath();x.moveTo(0,i*40+39);x.lineTo(s,i*40+39);x.stroke()}x.fillStyle='rgba(255,138,216,.25)';x.beginPath();x.arc(80,60,5,0,6.28);x.fill()}
 else if(th==='castle'){x.fillStyle='#2a1a10';x.fillRect(0,0,s,s);for(const[a,b,w,h]of[[2,2,76,156],[82,2,76,76],[82,82,76,76]]){const gr=x.createLinearGradient(a,b,a+w,b+h);gr.addColorStop(0,'#8a8a4a');gr.addColorStop(1,'#6e6e3a');x.fillStyle=gr;x.fillRect(a,b,w,h);x.strokeStyle='rgba(40,20,10,.6)';x.lineWidth=1;for(let i=4;i<(w>h?h:w);i+=5){}x.fillStyle='#3a1a10';x.fillRect(a,b,w,3);x.fillRect(a,b+h-3,w,3)}}
 else{x.fillStyle='#1c1430';x.fillRect(0,0,s,s);x.strokeStyle='rgba(255,255,255,.05)';x.lineWidth=1;for(let i=0;i<=s;i+=40){x.beginPath();x.moveTo(i,0);x.lineTo(i,s);x.moveTo(0,i);x.lineTo(s,i);x.stroke()}x.fillStyle=col;x.globalAlpha=.35;for(const[a,b]of[[40,40],[120,120],[120,40],[40,120]]){x.beginPath();x.arc(a,b,3,0,6.28);x.fill()}x.globalAlpha=.15;x.beginPath();x.arc(80,80,14,0,6.28);x.strokeStyle=col;x.stroke()}
 return RFP[k]=g.createPattern(t,'repeat')}
/* the floor replaces the sea */
{const _ds=drawSea;drawSea=function(){const c=rfCtx();if(!c)return _ds.apply(this,arguments);try{g.save();g.fillStyle=rfPat(c.th,c.col);g.fillRect(VX0-60,VY0-60,VX1-VX0+120,VY1-VY0+120);
 const e=rfEll(c.I),gr=g.createRadialGradient(e.x,e.y,Math.max(e.rx,e.ry)*.9,e.x,e.y,Math.max(e.rx,e.ry)*2.6);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.55)');g.fillStyle=gr;g.fillRect(VX0-60,VY0-60,VX1-VX0+120,VY1-VY0+120);g.restore()}catch(e){g.restore();_ds.apply(this,arguments)}}}
{const _dw=typeof drawWx==='function'?drawWx:null;if(_dw)drawWx=function(){if(rfCtx())return;return _dw.apply(this,arguments)}}
/* the glowing border */
{const _di=drawIsland;drawIsland=function(I){const r=_di.apply(this,arguments);try{const c=rfCtx();if(!c||c.I!==I)return r;const e=rfEll(I),rx=e.rx*.97,ry=e.ry*.97;g.save();
 g.globalCompositeOperation='lighter';for(const[w,a]of[[18,.12],[8,.3],[3,.8]]){g.strokeStyle=c.col;g.globalAlpha=a*(.75+.25*Math.sin(T*3));g.lineWidth=w;g.beginPath();g.ellipse(e.x,e.y,rx,ry,0,0,6.28);g.stroke()}
 g.globalCompositeOperation='source-over';g.globalAlpha=1;const n=Math.round((rx+ry)/38);for(let i=0;i<n;i++){const b=i/n*6.283,px=e.x+Math.cos(b)*rx,py=e.y+Math.sin(b)*ry;if(!vis(px,py,60))continue;g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(px,py+6,9,4,0,0,6.28);g.fill();const gr=g.createLinearGradient(px-6,0,px+6,0);gr.addColorStop(0,'#2a2438');gr.addColorStop(.5,'#5a5470');gr.addColorStop(1,'#1a1428');g.fillStyle=gr;g.fillRect(px-6,py-34,12,38);g.fillStyle=c.col;g.globalAlpha=.6+.4*Math.sin(T*4+i);g.beginPath();g.arc(px,py-38,5,0,6.28);g.fill();g.globalAlpha=1}
 g.restore()}catch(e){}return r}}
/* nobody gets past it */
{const _w=walk;walk=function(x,y,isP){const c=rfCtx();if(c){const e=rfEll(c.I),k=((x-e.x)/(e.rx*.95))**2+((y-e.y)/(e.ry*.95))**2;if(k>1)return false;if(isP&&(P.fly||P.form||(P.z||0)>0))return true}return _w.apply(this,arguments)}}
{const _u=update;update=function(dt){_u(dt);try{const c=rfCtx();if(!c)return;const e=rfEll(c.I);const keep=(o,f)=>{const k=((o.x-e.x)/(e.rx*f))**2+((o.y-e.y)/(e.ry*f))**2;if(k>1){const s=1/Math.sqrt(k);o.x=e.x+(o.x-e.x)*s;o.y=e.y+(o.y-e.y)*s}};keep(P,.95);for(const m of mobs)if(!m.dead&&!m.pvpx&&D(m.x,m.y,e.x,e.y)<Math.max(e.rx,e.ry)*1.6)keep(m,.93)}catch(e){}}}
/* v150: bigger buttons and a bigger Bag grid */
{const st=document.createElement('style');st.textContent=`
html body:not(.touch) #menu > button{width:156px!important;height:42px!important;font-size:15px!important;padding:0 12px!important;gap:10px!important}
html body:not(.touch) #menu{gap:8px!important}
html body:not(.touch) #menu.cmp > button{height:34px!important;font-size:14px!important}
html body.touch #menu > button{width:108px!important;height:32px!important;font-size:13px!important;padding:0 8px!important}
html body.touch #menu > button > span{font-size:14px!important}
html body.touch #menu{gap:5px!important}
.bfgrid{grid-template-columns:repeat(auto-fill,minmax(108px,1fr))!important;gap:10px!important}
.bft{height:122px!important;font-size:13px!important}.bft b{font-size:13px!important}.bft .bt{font-size:11px!important}
.bft .ic{width:60px!important;height:60px!important}
.bfsub .btn{padding:7px 13px!important;font-size:14px!important}
@media (max-width:720px),(max-height:460px){.bfgrid{grid-template-columns:repeat(auto-fill,minmax(92px,1fr))!important}.bft{height:100px!important}.bft .ic{width:48px!important;height:48px!important}}
`;document.head.appendChild(st)}
/* v151: hide the menu buttons and emoji button during cutscenes */
{const st=document.createElement('style');st.textContent=`html body.cin #menu,html body.cin #emoB,html body.cin #pvpB{display:none!important}`;document.head.appendChild(st)}
/* v154: computer menu buttons a bit smaller, in 2 columns */
{const st=document.createElement('style');st.textContent=`
html body:not(.touch) #menu{display:grid!important;grid-template-columns:repeat(2,124px)!important;grid-auto-rows:auto!important;gap:6px!important;flex-direction:unset!important}
html body:not(.touch) #menu > button{width:124px!important;height:36px!important;font-size:13px!important;padding:0 9px!important;gap:7px!important}
html body:not(.touch) #menu.cmp > button{height:30px!important;font-size:12px!important}`;document.head.appendChild(st)}
/* v154: PvP button sits just above the coins row on computer, never on top of it */
setInterval(()=>{const b=document.getElementById('pvpB');if(!b||typeof touch==='undefined'||touch)return;const w=document.getElementById('wrap'),cv=document.getElementById('cv');if(!w||!cv||!HUDPY)return;
 const off=cv.getBoundingClientRect().top-w.getBoundingClientRect().top;b.style.bottom='auto';b.style.left='12px';b.style.top=Math.round(off+HUDPY-32)+'px'},250);
/* v156: computer emote button sits right of the health panel (not inside the menu), shows its key G */
setInterval(()=>{const b=document.getElementById('emoB');if(!b||typeof touch==='undefined'||touch)return;const cv=document.getElementById('cv');if(!cv||!HUDPY)return;
 const r=cv.getBoundingClientRect(),s=typeof HUS==='number'&&HUS>0?HUS:1;
 b.style.setProperty('left',Math.round(r.left+(12+380+10)*s)+'px','important');b.style.setProperty('top',Math.round(r.top+(HUDPY+32)*s)+'px','important');
 b.style.setProperty('right','auto','important');b.style.setProperty('bottom','auto','important');if(b.textContent!=='😀 G')b.textContent='😀 G'},250);
