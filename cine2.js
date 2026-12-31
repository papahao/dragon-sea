/* Dragon Sea — v143: cinematic cutscenes — colour grading, bloom, god rays, speed lines, impacts, title cards */
const CN={on:(()=>{try{return localStorage.getItem('dragonSea.cfx')!=='0'}catch(e){return true}})(),sh0:0,flashT:0,abT:0,slow:0,rings:[],emb:[],c:null,tfDone:0,lastImp:-9,flare:0};
const cnLow=()=>{try{return qLevel()==='low'}catch(e){return false}};
const cnHigh=()=>{try{return qLevel()==='high'||(qLevel()==='medium'&&!touch)}catch(e){return !touch}};
const CN_TF=['dform','dawk','phxawk','ascu','awk','legend'];
function cnEl(c){if(c.k==='ult'&&ITEMS[c.id])return ITEMS[c.id].el||'';if(c.k==='kit')return 'kit';if(c.k==='death')return 'fire';return ''}
function cnCol(c){if(c.k==='ult'){const it=ITEMS[c.id];if(c.kind==='opening')return '#8fd0ff';return it&&it.col||'#ffb347'}if(c.k==='kit')return '#ff8ad8';if(c.k==='intro'||c.k==='death'){const m=c.m;return(m&&m.e&&m.e.col)||(m&&m.col)||'#ff5a3a'}if(c.k==='vx')return '#8fd0ff';if(c.k==='cat')return '#ff4b3a';return '#ffd23a'}
function cnFocus(c){const zz=Z*cam.z,f=(x,y)=>({x:(x-VX0)*zz,y:(y-VY0)*zz});if((c.k==='intro'||c.k==='death')&&c.m)return f(c.m.x,c.m.y-(c.m.r||30)*.6);if(c.k==='vx'||c.kind==='opening')return{x:W/2,y:H/2};return f(P.x,P.y-18)}
const cnScene=()=>{if(cine&&!cine.live)return cine;if(typeof LCS!=='undefined'){for(const c of LCS)if(!c.dead)return c}return null};
const cnEase=t=>t<0?0:t>1?1:1-Math.pow(1-t,3);
/* grain tile */
const CNG=(()=>{const t=document.createElement('canvas');t.width=t.height=128;const x=t.getContext('2d'),d=x.createImageData(128,128);for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=Math.random()<.5?40:0}x.putImageData(d,0,0);return t})();let CNGP=null;
/* impact: flash, colour split, shockwave, lens flare, short slow-motion */
function cnImpact(big){const sc=cnScene();if(!sc||T-CN.lastImp<.18)return;const live=!!sc.live;CN.lastImp=T;CN.flashT=live?(big?.07:0):(big?.16:.1);CN.abT=big?.3:.18;CN.flare=big?.6:.35;CN.slow=live?0:(big?.24:.12);const f=cnFocus(sc);CN.rings.push({x:f.x,y:f.y,t:0,big:!!big})}
/* slow motion on big hits */
{const _u=update;update=function(dt){let s=1;if(CN.on&&cine&&!cine.live&&CN.slow>0){CN.slow-=dt;s=.38}return _u(dt*s)}}
/* spot impacts: any sudden jump in screen shake during a cutscene */
{const _u=update;update=function(dt){_u(dt);try{const sc=cnScene();if(!CN.on||!sc){CN.sh0=shake||0;CN.c=sc;return}
 if(CN.c!==sc){CN.c=sc;CN.tfDone=0;CN.rings=[];CN.emb=[];CN.lastImp=-9}const s=shake||0;if(s-CN.sh0>5)cnImpact(s>13);CN.sh0=s;if(!sc.live&&shake>18)shake=18;
 CN.flashT=Math.max(0,CN.flashT-dt);CN.abT=Math.max(0,CN.abT-dt);CN.flare=Math.max(0,CN.flare-dt);for(const r of CN.rings)r.t+=dt;CN.rings=CN.rings.filter(r=>r.t<.7);
 const el=cnEl(sc),n=cnLow()?10:(sc.live?10:34);while(CN.emb.length<n){const e={x:R(0,W),y:R(0,H),s:R(1.2,3.2),v:R(20,70),ph:R(0,6)};if(el==='ice'){e.y=R(-H,0)}CN.emb.push(e)}
 for(const e of CN.emb){if(el==='ice'){e.y+=e.v*dt;e.x+=Math.sin(T+e.ph)*20*dt;if(e.y>H+10){e.y=-10;e.x=R(0,W)}}else if(el==='wind'){e.x+=e.v*5*dt;if(e.x>W+40){e.x=-40;e.y=R(0,H)}}else{e.y-=e.v*dt;e.x+=Math.sin(T*1.5+e.ph)*14*dt;if(e.y<-10){e.y=H+10;e.x=R(0,W)}}}
 if(CN_TF.includes(sc.kind)&&!CN.tfDone&&sc.t>Math.min(.8,sc.dur*.32)){CN.tfDone=1;cnImpact(1)}}catch(e){}}}
/* ---------- under the cutscene's own text: grade, rays, speed lines, spotlights ---------- */
function cnPre(){const c=cnScene();if(!c||!CN.on)return;const live=!!c.live,t=c.t,dur=c.dur||3,k=Math.min(1,t*2.5,(dur-t)*2.5,1)*(live?.6:1),col=cnCol(c),f=cnFocus(c),el=cnEl(c);if(k<=0)return;g.save();
 const soft=c.kind==='opening'?.45:1;
 /* colour grade */
 if(live){g.globalAlpha=.07*k;g.fillStyle=col;g.fillRect(0,0,W,H)}else{g.globalCompositeOperation=cnLow()?'source-over':'soft-light';g.globalAlpha=(cnLow()?.12:.42)*k*soft;g.fillStyle=col;g.fillRect(0,0,W,H)}
 if(c.k==='death'){g.globalCompositeOperation='saturation';g.globalAlpha=.55*k;g.fillStyle='#808080';g.fillRect(0,0,W,H)}
 g.globalCompositeOperation='source-over';g.globalAlpha=1;
 /* boss intro: spotlight on the boss and a rim light behind it */
 if(c.k==='intro'){const r=Math.min(W,H)*.32,gr=g.createRadialGradient(f.x,f.y,r*.3,f.x,f.y,r*2.2);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,`rgba(0,0,0,${.7*k})`);g.fillStyle=gr;g.fillRect(0,0,W,H);
  g.globalCompositeOperation='lighter';const rg=g.createRadialGradient(f.x,f.y,r*.15,f.x,f.y,r*.9);rg.addColorStop(0,'rgba(0,0,0,0)');rg.addColorStop(.55,col);rg.addColorStop(1,'rgba(0,0,0,0)');g.globalAlpha=.32*k*(.8+.2*Math.sin(T*6));g.fillStyle=rg;g.fillRect(0,0,W,H)}
 /* god rays behind big moves */
 if((c.k==='ult'||c.k==='kit'||c.k==='intro')&&c.kind!=='opening'){const ra=c.k==='intro'?Math.min(1,t*.8):Math.min(1,Math.max(0,(t-.35)*2));if(ra>0){g.globalCompositeOperation='lighter';const L2=Math.max(W,H)*1.3;const gr=g.createRadialGradient(f.x,f.y,0,f.x,f.y,L2);gr.addColorStop(0,col);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.globalAlpha=(live?.05:.13)*ra*k;g.beginPath();for(let i=0;i<14;i++){const a=i/14*6.283+T*.25,w=.07+.04*Math.sin(i*3.1+T);g.moveTo(f.x,f.y);g.arc(f.x,f.y,L2,a-w,a+w);g.lineTo(f.x,f.y)}g.fill()}}
 /* speed lines: energy pulling in while the move charges */
 if((c.k==='ult'||c.k==='kit')&&c.kind!=='opening'&&t<Math.min(1.1,dur*.45)){const a0=Math.min(1,t*4)*(1-t/Math.min(1.1,dur*.45));g.globalCompositeOperation='lighter';g.strokeStyle=col;for(let i=0;i<46;i++){const a=i*2.399,r0=Math.max(W,H)*(.75-((T*1.6+i*.137)%1)*.55),r1=r0+40+((i*37)%60);g.globalAlpha=.55*a0;g.lineWidth=1+(i%3);g.beginPath();g.moveTo(f.x+Math.cos(a)*r0,f.y+Math.sin(a)*r0);g.lineTo(f.x+Math.cos(a)*r1,f.y+Math.sin(a)*r1);g.stroke()}
  const gr=g.createRadialGradient(f.x,f.y,0,f.x,f.y,60+40*Math.sin(T*12));gr.addColorStop(0,'#ffffff');gr.addColorStop(.4,col);gr.addColorStop(1,'rgba(0,0,0,0)');g.globalAlpha=.7*a0;g.fillStyle=gr;g.beginPath();g.arc(f.x,f.y,100,0,6.28);g.fill()}
 /* transformations: a glowing shell that cracks open */
 if(CN_TF.includes(c.kind)){const tb=Math.min(.8,dur*.32);if(t<tb){const p=t/tb,r=40+p*60;g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(f.x,f.y,r*.2,f.x,f.y,r);gr.addColorStop(0,'#ffffff');gr.addColorStop(.6,col);gr.addColorStop(1,'rgba(0,0,0,0)');g.globalAlpha=.85;g.fillStyle=gr;g.beginPath();g.arc(f.x,f.y,r,0,6.28);g.fill();
   g.strokeStyle='#ffffff';g.lineWidth=1.5;g.globalAlpha=.5+p*.5;for(let i=0;i<6+p*10;i++){const a=i*2.4+T,l=r*(.4+.5*((i*.37)%1));g.beginPath();g.moveTo(f.x+Math.cos(a)*r*.2,f.y+Math.sin(a)*r*.2);g.lineTo(f.x+Math.cos(a+.3)*l,f.y+Math.sin(a+.3)*l);g.stroke()}}}
 /* floating embers / snow / sparks */
 g.globalCompositeOperation=el==='shadow'?'source-over':'lighter';for(const e of CN.emb){g.globalAlpha=k*(.35+.35*Math.sin(T*3+e.ph));g.fillStyle=el==='ice'?'#ffffff':el==='shadow'?'rgba(20,0,40,.8)':col;if(el==='wind'){g.fillRect(e.x,e.y,e.s*10,1.2)}else{g.beginPath();g.arc(e.x,e.y,e.s,0,6.28);g.fill()}}
 /* vignette */
 g.globalCompositeOperation='source-over';const vg=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.35,W/2,H/2,Math.max(W,H)*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,`rgba(0,0,0,${.55*k})`);g.globalAlpha=1;g.fillStyle=vg;g.fillRect(0,0,W,H);g.restore()}
if(typeof drawInk==='function'){const _di=drawInk;drawInk=function(){const r=_di.apply(this,arguments);try{cnPre()}catch(e){}return r}}
/* ---------- the new title card ---------- */
function cnCard(title,sub,col,t,t0,t1){if(t<t0||t>t1)return;const a=Math.min(1,(t-t0)*5,(t1-t)*4),p=(t-t0),sc=p<.16?1.9-5.6*p:p<.26?1+(.26-p)*.6:1,big=W<600?34:60,y=H*.74;g.save();g.globalAlpha=a;
 const band=g.createLinearGradient(0,0,W,0);band.addColorStop(0,'rgba(0,0,0,0)');band.addColorStop(.2,'rgba(0,0,0,.62)');band.addColorStop(.8,'rgba(0,0,0,.62)');band.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=band;g.fillRect(0,y-big*.95,W,big*1.55);
 g.fillStyle=col;g.fillRect(W*.2+(1-cnEase(p*3))*W*.3,y-big*.95,W*.6*cnEase(p*3),2);g.fillRect(W*.2,y+big*.58,W*.6*cnEase(p*3),2);
 g.translate(W/2,y);g.scale(sc,sc);g.font=`400 ${big}px 'Pirata One',serif`;g.textAlign='center';g.textBaseline='middle';
 g.shadowColor=col;g.shadowBlur=24;g.lineWidth=5;g.strokeStyle='rgba(0,0,0,.85)';g.strokeText(title,0,0);
 const tw=g.measureText(title).width,sx=-tw/2+((p*1.4)%1.4)*tw*1.2-tw*.1,gr=g.createLinearGradient(sx-60,0,sx+60,0);gr.addColorStop(0,col);gr.addColorStop(.5,'#ffffff');gr.addColorStop(1,col);
 const base=g.createLinearGradient(0,-big*.5,0,big*.5);base.addColorStop(0,'#ffffff');base.addColorStop(.45,col);base.addColorStop(1,cuDark(col,.55));g.fillStyle=base;g.fillText(title,0,0);g.shadowBlur=0;g.globalCompositeOperation='lighter';g.globalAlpha=a*.8;g.fillStyle=gr;g.fillText(title,0,0);g.restore();
 if(sub){g.save();g.globalAlpha=a*Math.min(1,(t-t0-.15)*4);g.font='700 14px Nunito,sans-serif';g.textAlign='center';g.fillStyle='#f6ead0';g.letterSpacing='3px';g.fillText(sub.toUpperCase(),W/2,y+big*.85);g.restore()}}
function cnBars(c,hk){const t=c.t,dur=c.dur||3,e=cnEase(Math.min(t*2.2,(dur-t)*2.2)),bh=H*(hk||.11)*e;g.fillStyle='#000';g.fillRect(0,0,W,bh);g.fillRect(0,H-bh,W,bh);g.fillStyle=cnCol(c);g.globalAlpha=.6*e;g.fillRect(0,bh-1,W,1);g.fillRect(0,H-bh,W,1);g.globalAlpha=1}
/* the regular fruit ultimate gets the new card */
{const _du=drawUltCine;drawUltCine=function(){if(!CN.on||!cine||cine.kind!=='volcano')return _du.apply(this,arguments);const c=cine,t=c.t,it=ITEMS[c.id]||{},col=cnCol(c);cnBars(c,.12);
 const nm=(c.s&&c.s.n)||'ULTIMATE',fn=it.name||'';cnCard(nm.toUpperCase(),fn+' · '+L('Ultimate','終極技'),col,t,.45,1.75)}}
/* after the cutscene's own drawing: bars, title cards, impacts, bloom, grain */
{const _dc=drawCine;drawCine=function(){const c=cine;if(!c||c.live){_dc.apply(this,arguments);if(CN.on)try{cnPost()}catch(e){}return}
 if(CN.on&&(c.k==='intro'||c.k==='death')){cnBars(c);if(c.k==='intro')cnCard(String(c.title||'').toUpperCase(),c.sub||'',cnCol(c),c.t,.9,(c.dur||3.4)-.25);else if(c.t>.6&&c.t<(c.dur||4)-.4)cnCard(L('DEFEATED','擊敗'),String(c.m&&c.m.n||''),'#ffd23a',c.t,.9,(c.dur||4)-.3)}else _dc.apply(this,arguments);
 if(!CN.on)return;try{cnPost()}catch(e){}}}
function cnPost(){const c=cnScene();if(!c)return;const live=!!c.live,f=cnFocus(c),col=cnCol(c),cv=g.canvas;g.save();
 if(!live&&cnHigh()&&!cnLow()&&c.kind!=='opening'){g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='lighter';g.globalAlpha=live?.07:.2;g.filter='blur(10px) brightness(1.15)';g.drawImage(cv,0,0);g.filter='none';g.setTransform(DPR,0,0,DPR,0,0)}
 g.globalCompositeOperation='source-over';
 for(const r of CN.rings){const p=r.t/.7,rr=(r.big?60:40)+p*Math.max(W,H)*(r.big?.7:.45);g.globalAlpha=(1-p)*.8;g.strokeStyle='#ffffff';g.lineWidth=(r.big?10:6)*(1-p)+1;g.beginPath();g.ellipse(r.x,r.y,rr,rr*.62,0,0,6.28);g.stroke();g.strokeStyle=col;g.lineWidth=(r.big?22:12)*(1-p);g.globalAlpha=(1-p)*.35;g.beginPath();g.ellipse(r.x,r.y,rr*.94,rr*.58,0,0,6.28);g.stroke()}
 if(CN.flare>0){const a=Math.min(1,CN.flare*2.5);g.globalCompositeOperation='lighter';const gr=g.createLinearGradient(0,0,W,0);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(Math.max(.01,Math.min(.99,f.x/W)),'#ffffff');gr.addColorStop(1,'rgba(0,0,0,0)');g.globalAlpha=.55*a;g.fillStyle=gr;g.fillRect(0,f.y-3,W,6);g.globalAlpha=.25*a;g.fillRect(0,f.y-14,W,28);
  for(const[k2,r,o]of[[.35,26,.18],[.7,14,.25],[1.15,40,.12],[1.5,10,.3]]){const x=f.x+(W/2-f.x)*k2*2,y=f.y+(H/2-f.y)*k2*2;g.globalAlpha=o*a;g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,6.28);g.fill()}}
 if(CN.abT>0&&!cnLow()){const o=CN.abT*18*DPR;g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='screen';g.globalAlpha=.22;g.drawImage(cv,o,0);g.drawImage(cv,-o,0);g.setTransform(DPR,0,0,DPR,0,0)}
 if(CN.flashT>0){g.globalCompositeOperation='source-over';g.globalAlpha=Math.min(.85,CN.flashT*6);g.fillStyle='#ffffff';g.fillRect(0,0,W,H)}
 if(!cnLow()&&!live){CNGP=CNGP||g.createPattern(CNG,'repeat');g.globalCompositeOperation='overlay';g.globalAlpha=.35;g.translate(R(0,128),R(0,128));g.fillStyle=CNGP;g.fillRect(-128,-128,W+256,H+256)}
 g.restore()}
/* settings: turn cutscene effects on or off */
CMD.cfxTog=()=>{CN.on=!CN.on;try{localStorage.setItem('dragonSea.cfx',CN.on?'1':'0')}catch(e){}showSettings()};
{const _ss=showSettings;showSettings=function(){_ss.apply(this,arguments);try{if(pn.querySelector('[data-c="cfxTog"]'))return;const a=pn.querySelector('.acts');const h=`<div class="row"><div><b>🎬 ${L('Cinematic cutscenes','電影級過場動畫')}</b><small>${L('Glow, light rays, impact flashes and film effects in cutscenes. Turn off if your device lags.','過場動畫的光暈、光束、衝擊閃光和電影效果。裝置卡頓時可以關掉。')}</small></div><button class="btn ${CN.on?'':'alt'}" data-c="cfxTog">${CN.on?L('On','開'):L('Off','關')}</button></div>`;if(a)a.insertAdjacentHTML('beforebegin',h);else pn.insertAdjacentHTML('beforeend',h)}catch(e){}}}
