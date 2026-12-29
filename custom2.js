/* Dragon Sea — v137: a much bigger character creator — 16 hairstyles, hair color patterns, jackets with patterns, scarves, face marks */
CU.hairS.push('Thunder Spikes','Long Bangs','Twin Tails','Messy Hero','Side Swept','High Ponytail','Wild Mane','Undercut','Spiky Long','Curly');
CU.hairSZ.push('雷電刺頭','長瀏海','雙馬尾','凌亂英雄','側分','高馬尾','狂野鬃髮','削邊頭','長刺頭','捲髮');
CU.hairC.push('#c8ccd8','#ffd23a','#ff8a2a','#2ac8c0','#b89aff','#8af0c0','#1e2a5a','#7a1a2a');
CU.eye.push('#ffd23a','#ff8a2a','#2ac8c0','#ff6ab0','#c8ccd8','#1e2a5a');
CU.out.push('#ff6ab0','#ffd23a','#7a1a2a','#8af0c0','#1a1a1a','#c86a2a');
CU.hairP=['Solid','Fade','Tips','Streaks','Two-tone'];CU.hairPZ=['單色','漸層','髮尾','挑染','雙色'];
CU.jack=['None','Jacket','Long coat','Hoodie','Vest','Short cape'];CU.jackZ=['無','夾克','長大衣','連帽衫','背心','短披肩'];
CU.pat=['Plain','Stripes','Checks','Triangles','Waves','Flames','Stars','Camo','Diamonds','Clouds'];CU.patZ=['素色','條紋','格紋','三角','波浪','火焰','星星','迷彩','菱格','雲朵'];
CU.jset=[['#f2c14e','#ffffff'],['#1a1a1a','#d23a3a'],['#1e2a5a','#8fd0ff'],['#2e8a4a','#1a1a1a'],['#6a3a9a','#ff8ad8'],['#ffffff','#2f6fd1'],['#a3202a','#f2c14e'],['#2a2f3a','#c8ccd8'],['#ff8a2a','#1a1a1a'],['#2ac8c0','#ffffff'],['#7a5a3a','#e8c890'],['#ff6ab0','#ffffff']];
CU.jc=['#f2c14e','#ffffff','#1a1a1a','#d23a3a','#1e2a5a','#8fd0ff','#2e8a4a','#6a3a9a','#ff8ad8','#2f6fd1','#ff8a2a','#2ac8c0','#7a5a3a','#c8ccd8'];
CU.scarf=['None','Short scarf','Long scarf'];CU.scarfZ=['無','短圍巾','長圍巾'];
CU.mark=['None','Scar','Cheek marks','Eye paint','Bandage'];CU.markZ=['無','傷疤','臉頰紋','眼妝','繃帶'];
/* look: [skin,hair,hairCol,hat,shirt,eyes,cape, hair2,hairPat, jacket,jacketPat,jacketSet(12 = own colors),jacketCol,jacketCol2, scarf,scarfCol, mark] */
const CU_DEF2=[0,0,0,0,0,0,1, 1,0, 0,0,0,0,1, 0,3, 0];
cuLook=function(src){const l=Array.isArray(src)?src:null,lim=[CU.skin.length,CU.hairS.length,CU.hairC.length,CU.hat.length,CU.out.length,CU.eye.length,2,CU.hairC.length,CU.hairP.length,CU.jack.length,CU.pat.length,CU.jset.length+1,CU.jc.length,CU.jc.length,CU.scarf.length,CU.jc.length,CU.mark.length];
 return CU_DEF2.map((v,i)=>{const n=l&&l[i]!==undefined?l[i]|0:v;return n>=0&&n<lim[i]?n:v})};
/* jacket patterns are small tiles, cached */
const CUPT={};
function cuPat(c,p,c1,c2){const k=p+c1+c2;if(CUPT[k])return CUPT[k];const s=16,t=document.createElement('canvas');t.width=t.height=s;const x=t.getContext('2d');x.fillStyle=c1;x.fillRect(0,0,s,s);x.fillStyle=c2;x.strokeStyle=c2;x.lineWidth=2.5;
 if(p===1){for(let i=-s;i<s*2;i+=8){x.beginPath();x.moveTo(i,0);x.lineTo(i+s,s);x.stroke()}}
 else if(p===2){x.fillRect(0,0,8,8);x.fillRect(8,8,8,8)}
 else if(p===3){x.beginPath();x.moveTo(0,16);x.lineTo(8,0);x.lineTo(16,16);x.closePath();x.fill()}
 else if(p===4){x.lineWidth=2;for(const yy of[5,13]){x.beginPath();x.moveTo(0,yy);x.quadraticCurveTo(4,yy-4,8,yy);x.quadraticCurveTo(12,yy+4,16,yy);x.stroke()}}
 else if(p===5){x.beginPath();x.moveTo(0,16);x.quadraticCurveTo(3,8,5,10);x.quadraticCurveTo(7,2,9,9);x.quadraticCurveTo(12,4,13,11);x.quadraticCurveTo(15,8,16,16);x.closePath();x.fill()}
 else if(p===6){const st=(cx,cy,r)=>{x.beginPath();for(let i=0;i<10;i++){const rr=i%2?r*.45:r,b=i/10*6.283-1.57;x.lineTo(cx+Math.cos(b)*rr,cy+Math.sin(b)*rr)}x.closePath();x.fill()};st(4,4,3.5);st(12,12,3.5)}
 else if(p===7){x.globalAlpha=.85;for(const[a,b2,r]of[[3,4,4],[11,3,3],[8,11,5],[1,13,3],[14,12,3]]){x.beginPath();x.ellipse(a,b2,r,r*.7,.6,0,6.283);x.fill()}}
 else if(p===8){x.beginPath();x.moveTo(8,0);x.lineTo(16,8);x.lineTo(8,16);x.lineTo(0,8);x.closePath();x.fill()}
 else if(p===9){for(const[a,b2]of[[4,5],[12,12]]){x.beginPath();x.arc(a,b2,2.6,0,6.283);x.arc(a+3,b2-1,3,0,6.283);x.arc(a+6,b2,2.4,0,6.283);x.fill()}}
 return CUPT[k]=c.createPattern(t,'repeat')}
function cuJcols(lk){if(lk[11]<CU.jset.length)return CU.jset[lk[11]];return[CU.jc[lk[12]],CU.jc[lk[13]]]}
function cuHair(c,lk,x,y,b){const h1=CU.hairC[lk[2]],h2=CU.hairC[lk[7]],p=lk[8];if(p===0||p===3)return h1;
 if(p===1){const gr=c.createLinearGradient(0,y-34+b,0,y+2+b);gr.addColorStop(0,h1);gr.addColorStop(1,h2);return gr}
 if(p===2){const gr=c.createRadialGradient(x,y-14+b,4,x,y-14+b,19);gr.addColorStop(0,h1);gr.addColorStop(.6,h1);gr.addColorStop(1,h2);return gr}
 const gr=c.createLinearGradient(x-1,0,x+1,0);gr.addColorStop(0,h1);gr.addColorStop(.5,h1);gr.addColorStop(.5,h2);gr.addColorStop(1,h2);return gr}
drawAvatar=function(c,x,y,z,lk,o){o=o||{};lk=lk.length<17?cuLook(lk):lk;const fx=Math.cos(o.face),fy=Math.sin(o.face),b=o.moving?Math.sin(T*14)*1.6:0;y-=z||0;
 const skin=CU.skin[lk[0]],hs=lk[1],hat=lk[3],out=CU.out[lk[4]],eye=CU.eye[lk[5]],cape=lk[6],jk=lk[9],[j1,j2]=cuJcols(lk),jp=lk[10],sc=lk[14],scc=CU.jc[lk[15]],mk2=lk[16];
 const hc=cuHair(c,lk,x,y,b),h2=CU.hairC[lk[7]];
 const cir=(X,Y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(X,Y,Math.max(.1,r),0,6.283);c.fill()},ell=(X,Y,rx,ry,col,rot)=>{c.fillStyle=col;c.beginPath();c.ellipse(X,Y,rx,ry,rot||0,0,6.283);c.fill()};
 const jf=jp?cuPat(c,jp,j1,j2):j1,sway=Math.sin(T*6)*3,ma=o.moving?o.mvA:o.face,bx=-Math.cos(ma)*5,by=-Math.sin(ma)*3;
 if(cape&&o.cape&&!o.sail){c.fillStyle='#a3202a';c.beginPath();c.moveTo(x-10,y-6);c.lineTo(x+10,y-6);c.lineTo(x+13+bx+sway,y+18+by);c.lineTo(x-13+bx+sway,y+18+by);c.closePath();c.fill();c.fillStyle='#f2c14e';c.fillRect(x-10,y-7,20,3)}
 if(sc===2&&!o.sail){c.fillStyle=scc;c.beginPath();c.moveTo(x-3,y-4+b);c.quadraticCurveTo(x+bx*2+sway,y+6+by,x+bx*3+sway*2,y+16+by);c.lineTo(x+bx*3+sway*2+5,y+14+by);c.quadraticCurveTo(x+bx*2+sway+4,y+4+by,x+4,y-4+b);c.closePath();c.fill()}
 if(jk===2&&!o.sail){c.fillStyle=jf;c.beginPath();c.moveTo(x-12,y+4+b*.4);c.lineTo(x+12,y+4+b*.4);c.lineTo(x+14+sway*.3,y+20);c.lineTo(x-14+sway*.3,y+20);c.closePath();c.fill();c.strokeStyle=cuDark(j1,.6);c.lineWidth=1;c.stroke()}
 if(!o.sail){const st=o.moving?Math.sin(T*14)*4:0;ell(x-5,y+12+st*.5,4,3,'#3a2a1a');ell(x+5,y+12-st*.5,4,3,'#3a2a1a')}
 if(o.fruitCol){for(let i=0;i<3;i++){const a=T*3+i*2.09;cir(x+Math.cos(a)*20,y-4+Math.sin(a)*10,2.6,o.fruitCol)}}
 if(fy<0&&o.weapon)o.weapon();
 /* hair behind the body */
 c.fillStyle=hc;
 if(hs===3){c.beginPath();c.ellipse(x-fx*11,y-8+b,4,9,fx*.4,0,6.283);c.fill()}
 if(hs===2||hs===7||hs===14){c.fillRect(x-11,y-16+b,22,hs===14?17:14);if(hs===14){c.beginPath();c.moveTo(x-11,y+1+b);c.lineTo(x-6,y+5+b);c.lineTo(x-1,y+1+b);c.lineTo(x+4,y+5+b);c.lineTo(x+11,y+1+b);c.fill()}}
 if(hs===8){for(const s of[-1,1]){c.beginPath();c.ellipse(x+s*12,y-6+b+Math.sin(T*5+s)*1,4,10,s*.25,0,6.283);c.fill()}}
 if(hs===11){c.beginPath();c.ellipse(x-fx*9,y-20+b+Math.sin(T*6)*1.5,4.5,10,fx*.6+.3,0,6.283);c.fill()}
 if(hs===12){c.beginPath();c.arc(x,y-14+b,15,0,6.283);c.fill()}
 if(hs===6){c.fillStyle=hc;c.beginPath();c.moveTo(x-12,y-14+b);for(let i=0;i<=8;i++){const a=Math.PI*(.95+i/8*1.1),r=i%2?13:20;c.lineTo(x+Math.cos(a)*r,y-14+b+Math.sin(a)*r)}c.closePath();c.fill()}
 /* hood behind the head */
 if(jk===3){c.fillStyle=jf;c.beginPath();c.arc(x,y-11+b,12.5,0,6.283);c.fill()}
 /* body */
 cir(x,y+2+b*.4,12,out);
 if(jk===1||jk===2||jk===4){c.save();c.beginPath();c.arc(x,y+2+b*.4,12.2,0,6.283);c.clip();c.fillStyle=jf;const w2=jk===4?5:7;c.fillRect(x-13,y-11,w2+(jk===4?0:0),26);c.fillRect(x+13-w2,y-11,w2,26);c.restore();if(jk!==4){ell(x-12,y+3+b*.4,3.6,6,jf,.2);ell(x+12,y+3+b*.4,3.6,6,jf,-.2)}c.strokeStyle=cuDark(j1,.6);c.lineWidth=.8;c.beginPath();c.moveTo(x-12+w2,y-8);c.lineTo(x-12+w2,y+13);c.moveTo(x+12-w2,y-8);c.lineTo(x+12-w2,y+13);c.stroke()}
 else if(jk===3){c.save();c.beginPath();c.arc(x,y+2+b*.4,12.2,0,6.283);c.clip();c.fillStyle=jf;c.fillRect(x-13,y-11,26,26);c.fillStyle=cuDark(j1,.7);c.fillRect(x-5,y+6+b*.4,10,4);c.restore()}
 if(jk===0||jk===5){c.fillStyle=cuDark(out,.62);c.fillRect(x-12,y+3+b*.4,24,4);c.fillStyle='#f2c14e';c.fillRect(x-3,y+3+b*.4,6,4)}
 if(jk===5){c.fillStyle=jf;c.beginPath();c.ellipse(x,y-5+b*.4,14,7,0,0,Math.PI);c.lineTo(x-14,y-5+b*.4);c.fill();c.strokeStyle=cuDark(j1,.6);c.lineWidth=.8;c.stroke()}
 if(sc){c.fillStyle=scc;c.beginPath();c.ellipse(x,y-4+b*.6,8,3.2,0,0,6.283);c.fill();if(sc===1){c.beginPath();c.moveTo(x+3,y-3+b);c.lineTo(x+6+sway*.3,y+5);c.lineTo(x+9+sway*.3,y+4);c.lineTo(x+6,y-3+b);c.fill()}}
 /* head */
 cir(x,y-13+b,10,skin);
 if(hs===13){c.fillStyle=cuDark(skin,.85);c.beginPath();c.arc(x,y-13+b,10,Math.PI*1.02,Math.PI*1.98);c.fill()}
 c.fillStyle=hc;
 if(hs!==5){const top=hs===13?[1.2,1.8]:[1.05,1.95];c.beginPath();c.arc(x,y-14+b,hs===13?10.8:10.5,Math.PI*top[0],Math.PI*top[1]);c.fill();if(hs!==1&&hs!==6&&hs!==9&&hs!==13&&hs!==15)c.fillRect(x-fx*9-2,y-18+b,5,9)}
 if(hs===1){for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(x+i*4-3,y-20+b);c.lineTo(x+i*4.4,y-30+b+Math.abs(i)*2);c.lineTo(x+i*4+3,y-20+b);c.fill()}}
 if(hs===6){for(let i=-3;i<=3;i++){c.beginPath();c.moveTo(x+i*3.4-3,y-19+b);c.lineTo(x+i*4.8+(i%2?2:-2),y-33+b+Math.abs(i)*1.5);c.lineTo(x+i*3.4+3,y-19+b);c.fill()}
  c.beginPath();c.moveTo(x-10,y-17+b);for(let i=0;i<=6;i++)c.lineTo(x-10+i*3.4,y-(i%2?14.5:17.5)+b);c.lineTo(x+10,y-17+b);c.closePath();c.fill()}
 if(hs===14){for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(x+i*4-3,y-20+b);c.lineTo(x+i*4.6,y-31+b+Math.abs(i)*2);c.lineTo(x+i*4+3,y-20+b);c.fill()}}
 if(hs===7){c.beginPath();c.moveTo(x-10,y-18+b);c.quadraticCurveTo(x-2,y-6+b,x+2,y-10+b);c.quadraticCurveTo(x+6,y-6+b,x+10,y-17+b);c.lineTo(x+10,y-20+b);c.lineTo(x-10,y-20+b);c.closePath();c.fill()}
 if(hs===9){for(const[dx,dy,a]of[[-8,-21,-.8],[-4,-25,-.4],[1,-26,.1],[6,-24,.5],[9,-20,.9],[-10,-16,-1.3],[10,-15,1.3]]){c.beginPath();c.ellipse(x+dx,y+dy+b,2.6,5,a,0,6.283);c.fill()}}
 if(hs===10){c.beginPath();c.moveTo(x-10,y-18+b);c.quadraticCurveTo(x+2,y-26+b,x+11,y-15+b);c.quadraticCurveTo(x+6,y-12+b,x-2,y-13+b);c.closePath();c.fill()}
 if(hs===12){for(let i=-3;i<=3;i++){c.beginPath();c.moveTo(x+i*3.5-3,y-20+b);c.lineTo(x+i*5,y-30+b+Math.abs(i)*1.2);c.lineTo(x+i*3.5+3,y-20+b);c.fill()}}
 if(hs===15){for(const[dx,dy]of[[-8,-19],[-4,-23],[1,-24],[6,-22],[9,-18],[-10,-14],[10,-13],[-5,-19],[4,-19]])cir(x+dx,y+dy+b,3.6,hc)}
 if(hs===4)cir(x,y-25+b,5,hc);
 if(lk[8]===3&&hs!==5){c.strokeStyle=h2;c.lineWidth=1.6;for(const dx of[-5,0,5]){c.beginPath();c.moveTo(x+dx,y-23+b);c.quadraticCurveTo(x+dx+1,y-19+b,x+dx-1,y-15+b);c.stroke()}}
 if(hs===5){c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.ellipse(x-3,y-19+b,3,1.6,-.4,0,6.283);c.fill()}
 /* hats (same as before) */
 if(hat===1){c.fillStyle='#d23a3a';c.beginPath();c.arc(x,y-15+b,10.8,Math.PI*1.08,Math.PI*1.92);c.lineTo(x+10,y-15+b);c.lineTo(x-10,y-15+b);c.fill();c.fillRect(x-10.5,y-17+b,21,3.5);c.beginPath();c.moveTo(x-fx*10,y-16+b);c.lineTo(x-fx*17,y-12+b);c.lineTo(x-fx*15,y-19+b);c.fill();cir(x+3,y-20+b,1.2,'#fff');cir(x-4,y-21+b,1,'#fff')}
 if(hat===2){c.fillStyle='#1c1c24';c.beginPath();c.ellipse(x,y-20+b,16,5,0,0,6.283);c.fill();c.beginPath();c.moveTo(x-11,y-21+b);c.quadraticCurveTo(x,y-38+b,x+11,y-21+b);c.fill();c.fillStyle='#f2c14e';c.fillRect(x-11,y-23+b,22,2);cir(x,y-28+b,2.6,'#f4f4f4');c.fillStyle='#1c1c24';c.fillRect(x-1.3,y-28+b,1,1);c.fillRect(x+.6,y-28+b,1,1)}
 if(hat===3){c.fillStyle=out;c.beginPath();c.arc(x,y-16+b,10.6,Math.PI,Math.PI*2);c.fill();c.fillStyle=cuDark(out,.7);c.beginPath();c.ellipse(x+fx*9,y-16+b+fy*2,8,3,o.face,0,6.283);c.fill();cir(x,y-26+b,1.6,cuDark(out,.7))}
 if(hat===4){c.fillStyle='#f2c14e';c.beginPath();c.moveTo(x-9,y-20+b);c.lineTo(x-9,y-29+b);c.lineTo(x-4.5,y-24+b);c.lineTo(x,y-31+b);c.lineTo(x+4.5,y-24+b);c.lineTo(x+9,y-29+b);c.lineTo(x+9,y-20+b);c.closePath();c.fill();cir(x,y-24+b,1.7,'#e0413a');cir(x-6,y-23+b,1.2,'#3a8ad8');cir(x+6,y-23+b,1.2,'#3ad88a')}
 /* face */
 if(fy>-.6){const ex=x+fx*4,ey=y-12+b+fy*2;
  if(mk2===3){c.fillStyle=h2;for(const s of[-1,1]){c.beginPath();c.moveTo(ex+s*3-2,ey+2.2);c.lineTo(ex+s*3+2,ey+2.2);c.lineTo(ex+s*3,ey+5.5);c.closePath();c.fill()}}
  cir(ex-3,ey,2,eye);cir(ex+3,ey,2,eye);cir(ex-3.6,ey-.6,.7,'#fff');cir(ex+2.4,ey-.6,.7,'#fff');
  if(mk2===1){c.strokeStyle='#b0504a';c.lineWidth=1;c.beginPath();c.moveTo(ex+4.5,ey-4);c.lineTo(ex+2,ey+4);c.stroke()}
  if(mk2===2){c.strokeStyle='#c0504a';c.lineWidth=.9;for(const s of[-1,1])for(const d of[0,1.6]){c.beginPath();c.moveTo(ex+s*6,ey+3+d);c.lineTo(ex+s*8.5,ey+3.6+d);c.stroke()}}
  if(mk2===4){c.fillStyle='#f4ecdc';c.fillRect(ex+3,ey+2.5,5,3);c.strokeStyle='#c8b8a0';c.lineWidth=.5;c.strokeRect(ex+3,ey+2.5,5,3)}}
 if(fy>=0&&o.weapon)o.weapon();
 if(o.armor){c.strokeStyle='rgba(207,214,220,.8)';c.lineWidth=3;c.beginPath();c.arc(x,y-4,22,0,6.28);c.stroke()}};
/* the creator with tabs */
let CUTAB=0;
showCustom=function(first){CUF=first?1:0;if(!CUW||CUW.length<17)CUW=cuLook(CUW||save.look);const w=CUW,ZZ=typeof ZH==='function'&&ZH(),N=(a,az,i)=>ZZ&&az?az[i]:a[i];
 const row=(t,h)=>`<div class="curow"><b>${t}</b><div class="cubs">${h}</div></div>`,cols=(k,arr)=>arr.map((c,i)=>cuSw(k,i,w[k]===i,c)).join(''),names=(k,arr,az)=>arr.map((n,i)=>cuSw(k,i,w[k]===i,null,N(arr,az,i))).join('');
 const tabs=[L('Body','身體'),L('Hair','頭髮'),L('Clothes','衣服'),L('Extras','配件'),'⭐ '+L('Saved','已儲存')];let body='';
 if(CUTAB===0)body=row(L('Skin','膚色'),cols(0,CU.skin))+row(L('Eyes','眼睛'),cols(5,CU.eye))+row(L('Face mark','臉部標記'),names(16,CU.mark,CU.markZ));
 else if(CUTAB===1)body=row(L('Hair style','髮型'),names(1,CU.hairS,CU.hairSZ))+row(L('Hair color','髮色'),cols(2,CU.hairC))+row(L('Color pattern','顏色樣式'),names(8,CU.hairP,CU.hairPZ))+(w[8]?row(L('Second color','第二種顏色'),cols(7,CU.hairC)):'');
 else if(CUTAB===2){body=row(L('Shirt','上衣'),cols(4,CU.out))+row(L('Jacket','外套'),names(9,CU.jack,CU.jackZ));
  if(w[9]){body+=row(L('Pattern','圖案'),names(10,CU.pat,CU.patZ))+row(L('Color set','配色'),CU.jset.map((s,i)=>cuSw(11,i,w[11]===i,`linear-gradient(135deg,${s[0]} 50%,${s[1]} 50%)`)).join('')+cuSw(11,CU.jset.length,w[11]===CU.jset.length,null,L('Own','自訂')));
   if(w[11]===CU.jset.length)body+=row(L('Main color','主色'),cols(12,CU.jc))+row(L('Pattern color','圖案顏色'),cols(13,CU.jc))}}
 else if(CUTAB===4)body=cuSavedHtml();
 else body=row(L('Hat','帽子'),names(3,CU.hat,CU.hatZ))+row(L('Scarf','圍巾'),names(14,CU.scarf,CU.scarfZ))+(w[14]?row(L('Scarf color','圍巾顏色'),cols(15,CU.jc)):'')+row(L('Cape (from level 20)','披風（等級 20 開始）'),cuSw('6',1,w[6]===1,null,L('On','開'))+cuSw('6',0,w[6]===0,null,L('Off','關')));
 open(`<style>.cuwrap{display:flex;gap:14px;flex-wrap:wrap;align-items:flex-start}.cuprev{flex:0 0 170px;text-align:center}#cuCv{width:170px;height:190px;border-radius:14px;background:radial-gradient(#3b6f8a,#1a3a52);border:2px solid rgba(255,210,58,.5)}.curows{flex:1 1 260px;max-height:46vh;overflow:auto}.curow{margin:0 0 8px}.curow b{display:block;font-size:13px;margin-bottom:4px}.cubs{display:flex;flex-wrap:wrap;gap:6px}.cusw{min-width:30px;height:30px;border-radius:10px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#f6ead0;font:700 12px system-ui;padding:0 8px;cursor:pointer}.cusw.on{border-color:#ffd23a;box-shadow:0 0 0 2px rgba(255,210,58,.45)}.cutabs{display:flex;gap:6px;margin:0 0 8px;flex-wrap:wrap}</style>
 <h2>🏴‍☠️ ${L('Create your pirate','打造你的海盜')}</h2><p>${L('Pick how your character looks. You can change it any time in Settings.','選擇你角色的樣子。之後可以隨時在設定裡更改。')}</p>
 <div class="cutabs">${tabs.map((t,i)=>`<button class="btn ${i===CUTAB?'':'alt'}" data-c="cuTab" data-v="${i}">${t}</button>`).join('')}</div>
 <div class="cuwrap"><div class="cuprev"><canvas id="cuCv" width="340" height="380"></canvas><div class="acts" style="justify-content:center"><button class="btn alt" data-c="cuRand">🎲 ${L('Random','隨機')}</button></div></div><div class="curows">${body}</div></div>
 <div class="acts"><button class="btn" data-c="cuSave">${first?L('Set sail ▶','出航 ▶'):L('Save','儲存')}</button>${first?'':`<button class="btn alt" data-c="close">${L('Cancel','取消')}</button>`}</div>`,'cust');cuPrev();cuSavedDraw()};
CMD.cuTab=v=>{CUTAB=Math.max(0,Math.min(4,+v||0));showCustom(CUF)};
CMD.cuRand=()=>{const r=n=>Math.floor(Math.random()*n);CUW=cuLook([r(CU.skin.length),r(CU.hairS.length),r(CU.hairC.length),r(CU.hat.length),r(CU.out.length),r(CU.eye.length),Math.random()<.7?1:0,r(CU.hairC.length),Math.random()<.5?0:r(CU.hairP.length),Math.random()<.4?0:r(CU.jack.length),r(CU.pat.length),r(CU.jset.length),r(CU.jc.length),r(CU.jc.length),Math.random()<.6?0:r(3),r(CU.jc.length),Math.random()<.6?0:r(CU.mark.length)]);showCustom(CUF)};
{const _cs=CMD.cuSave;CMD.cuSave=function(){CUW=cuLook(CUW);return _cs.apply(this,arguments)}}

/* saved avatars: keep up to 8 looks and switch to one any time */
const CUMAX=8;let CUDEL=-1;
function cuSaved(){if(!Array.isArray(save.looks))save.looks=[];return save.looks}
function cuSavedHtml(){const a=cuSaved(),ZZ=typeof ZH==='function'&&ZH(),cur=JSON.stringify(cuLook(save.look));
 let h=`<div class="curow"><b>${L('Your saved looks','你儲存的造型')} (${a.length}/${CUMAX})</b><small style="opacity:.75">${L('Save the look you are making now, then wear any saved look with one tap.','先儲存你正在做的造型，之後點一下就能換上任何已儲存的造型。')}</small></div>
 <div class="acts" style="margin:4px 0 10px"><button class="btn" data-c="cuSlotAdd" ${a.length>=CUMAX?'disabled':''}>💾 ${L('Save this look','儲存這個造型')}</button></div><div class="cuslots">`;
 if(!a.length)h+=`<p style="opacity:.7">${L('No saved looks yet.','還沒有儲存的造型。')}</p>`;
 a.forEach((o,i)=>{const on=JSON.stringify(cuLook(o.lk))===cur;h+=`<div class="cuslot${on?' on':''}"><canvas class="cuoc" data-i="${i}" width="120" height="130"></canvas><b>${o.n||L('Look','造型')+' '+(i+1)}</b>${on?`<small>✓ ${L('Wearing','穿著中')}</small>`:''}
  <div class="cusb"><button class="btn" data-c="cuSlotWear" data-v="${i}">${L('Wear','換上')}</button><button class="btn alt" data-c="cuSlotEdit" data-v="${i}">${L('Edit','編輯')}</button><button class="btn alt" data-c="cuSlotDel" data-v="${i}">${CUDEL===i?L('Sure?','確定？'):'🗑'}</button></div></div>`});
 return h+`</div><style>.cuslots{display:grid;grid-template-columns:repeat(auto-fill,minmax(128px,1fr));gap:8px}.cuslot{background:rgba(255,255,255,.07);border:2px solid rgba(255,255,255,.15);border-radius:12px;padding:6px;text-align:center;font-size:12px}.cuslot.on{border-color:#ffd23a}.cuslot canvas{width:84px;height:91px;display:block;margin:0 auto;border-radius:10px;background:radial-gradient(#3b6f8a,#1a3a52)}.cuslot b,.cuslot small{display:block}.cusb{display:flex;gap:4px;justify-content:center;margin-top:4px}.cusb .btn{padding:4px 7px;font-size:11px;min-width:0}</style>`}
function cuSavedDraw(){try{document.querySelectorAll('.cuoc').forEach(cv=>{const o=cuSaved()[+cv.dataset.i];if(!o)return;const c=cv.getContext('2d');c.clearRect(0,0,120,130);c.save();c.setTransform(2.6,0,0,2.6,60,92);drawAvatar(c,0,0,0,cuLook(o.lk),{face:Math.PI/2,moving:false,cape:true});c.restore()})}catch(e){}}
CMD.cuSlotAdd=()=>{const a=cuSaved();if(a.length>=CUMAX)return;CUW=cuLook(CUW||save.look);a.push({n:L('Look','造型')+' '+(a.length+1),lk:CUW.slice()});CUDEL=-1;store();try{SFX.click()}catch(e){}showCustom(CUF)};
CMD.cuSlotWear=v=>{const o=cuSaved()[+v];if(!o)return;save.look=cuLook(o.lk);CUW=save.look.slice();CUDEL=-1;store();try{if(typeof mpState==='function')mpState()}catch(e){}try{burst(P.x,P.y-10,'#ffd23a',18,1);SFX.quest()}catch(e){}showCustom(CUF)};
CMD.cuSlotEdit=v=>{const o=cuSaved()[+v];if(!o)return;CUW=cuLook(o.lk);CUTAB=0;CUDEL=-1;showCustom(CUF)};
CMD.cuSlotDel=v=>{v=+v;if(CUDEL!==v){CUDEL=v;showCustom(CUF);return}cuSaved().splice(v,1);CUDEL=-1;store();showCustom(CUF)};
CMD.cuSlots=()=>{CUW=cuLook(save.look);CUTAB=4;CUDEL=-1;showCustom(0)};
{const _ss=showSettings;showSettings=function(){_ss.apply(this,arguments);try{const r=[...pn.querySelectorAll('.row')].find(e=>e.innerHTML.includes('data-c="custOpen"'));if(r&&!pn.querySelector('[data-c="cuSlots"]')){const b=document.createElement('button');b.className='btn alt';b.dataset.c='cuSlots';b.textContent='⭐ '+L('Saved looks','已儲存造型');r.appendChild(b)}}catch(e){}}}
