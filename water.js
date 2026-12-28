/* Dragon Sea — v105: smooth realistic water and a smooth boat wake */
const WAKE2=[];
const WTX=(()=>{const N=256,rnd=p2rng(4242),G=new Float32Array(64*64);for(let i=0;i<G.length;i++)G[i]=rnd();
 const vn=(x,y,s)=>{const fx=x/N*s,fy=y/N*s,xi=Math.floor(fx),yi=Math.floor(fy),xf=fx-xi,yf=fy-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf),at=(i,j)=>G[(((i%s)+s)%s)*64+(((j%s)+s)%s)];
  const a=at(xi,yi),b=at(xi+1,yi),c=at(xi,yi+1),d=at(xi+1,yi+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v};
 const noise=(x,y)=>{let t=0,amp=.5,s=4;for(let o=0;o<4;o++){t+=vn(x,y,s)*amp;amp*=.5;s*=2}return t};
 const mk=(fn)=>{const c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d'),im=x.createImageData(N,N);for(let j=0;j<N;j++)for(let i=0;i<N;i++){const[r,gg,b,a]=fn(i,j);const k=(j*N+i)*4;im.data[k]=r;im.data[k+1]=gg;im.data[k+2]=b;im.data[k+3]=a}x.putImageData(im,0,0);return c};
 const ca=mk((i,j)=>{const n=noise(i,j),l=Math.pow(1-Math.abs(Math.sin(n*15)),7);return[235,255,255,Math.min(255,l*200)]});
 const dk=mk((i,j)=>{const n=vn(i,j,2)*.6+vn(i,j,4)*.3+vn(i,j,8)*.1;return[6,40,70,Math.max(0,Math.min(255,(n-.42)*420))]});
 return{ca,dk,pa:null,pb:null,pd:null}})();
function wPat(k){if(!WTX[k]){const src=k==='pd'?WTX.dk:WTX.ca;WTX[k]=g.createPattern(src,'repeat')}return WTX[k]}
const WOC=document.createElement('canvas'),WOX=WOC.getContext('2d');
function wFill(x,p,ox,oy,s,a,op){try{p.setTransform(new DOMMatrix().translate(ox,oy).scale(s))}catch(e){}x.globalAlpha=a;x.globalCompositeOperation=op||'source-over';x.fillStyle=p;x.fillRect(VX0-60,VY0-60,VX1-VX0+120,VY1-VY0+120);x.globalAlpha=1;x.globalCompositeOperation='source-over'}
function wPatX(x,k){const key='_'+k;if(!WTX[key]){WTX[key]=x.createPattern(k==='pd'?WTX.dk:WTX.ca,'repeat')}return WTX[key]}
const wNormal=()=>!((typeof RC!=='undefined'&&D(cam.x,cam.y,RC.x,RC.y)<2600)||(typeof VC!=='undefined'&&D(cam.x,cam.y,VC.x,VC.y)<2600));
{const _ds=drawSea;drawSea=function(){if(!STG2.hq||!wNormal())return _ds.apply(this,arguments);
  const zz=Z*cam.z,q=Math.max(.35,(typeof DPR!=='undefined'?DPR:1)*zz*.65),cw=Math.ceil((VX1-VX0)*q)+2,ch=Math.ceil((VY1-VY0)*q)+2;if(WOC.width!==cw||WOC.height!==ch){WOC.width=cw;WOC.height=ch}
  const x=WOX;x.setTransform(q,0,0,q,-VX0*q,-VY0*q);const gr=x.createLinearGradient(0,VY0,0,VY1);gr.addColorStop(0,'#1d6a92');gr.addColorStop(1,'#175a80');x.fillStyle=gr;x.fillRect(VX0-60,VY0-60,VX1-VX0+120,VY1-VY0+120);
  wFill(x,wPatX(x,'pd'),T*4,T*2.5,6,.55);wFill(x,wPatX(x,'pa'),T*9,T*5,2.6,.28,'lighter');if(!STG2.lite)wFill(x,wPatX(x,'pb'),-T*7,T*6+130,3.7,.2,'lighter');
  g.imageSmoothingEnabled=true;g.drawImage(WOC,0,0,cw,ch,VX0,VY0,cw/q,ch/q);
  // long, gentle swells
  g.lineCap='round';for(let k=0;k<2;k++){g.strokeStyle=`rgba(255,255,255,${k?.05:.08})`;g.lineWidth=k?6:3;const sp=k?260:170;
   for(let y=Math.floor(VY0/sp)*sp;y<VY1+sp;y+=sp){g.beginPath();for(let x=VX0-40;x<=VX1+40;x+=24){const yy=y+Math.sin(x*.006+T*(k?.5:.8)+y*.01)*14+Math.sin(x*.017-T*1.1)*4;x===VX0-40?g.moveTo(x,yy):g.lineTo(x,yy)}g.stroke()}}
  // sun glints
  for(let x=Math.floor(VX0/90)*90;x<VX1;x+=90)for(let y=Math.floor(VY0/90)*90;y<VY1;y+=90){const h=((x*73856093)^(y*19349663))>>>0,a=Math.sin(T*1.8+(h%1000)/159);if(a<.9)continue;const xx=x+(h%67),yy=y+((h>>8)%61),s=(a-.9)*10;g.fillStyle=`rgba(255,255,255,${s*.45})`;g.beginPath();g.ellipse(xx,yy,7*s+2,1.3,0,0,6.283);g.fill()}}}
/* smooth boat wake */
let wkT=0;
{const _uf=upFx;upFx=function(dt){_uf.apply(this,arguments);const sp=Math.hypot(boat.vx||0,boat.vy||0);
  for(const w of WAKE2)w.t+=dt;while(WAKE2.length&&WAKE2[0].t>2.6)WAKE2.shift();
  if(sp>35){wkT-=dt;if(wkT<=0){wkT=.035;const a=boat.a;WAKE2.push({x:boat.x-Math.cos(a)*30,y:boat.y-Math.sin(a)*30,a,sp:Math.min(sp,520),t:0});if(WAKE2.length>90)WAKE2.shift()}}}}
function drawWake(){const n=WAKE2.length;if(n<2||!vis(boat.x,boat.y,1200))return;const L=[],Rr=[],M=[];
 for(const w of WAKE2){const sp=w.sp/400,wd=10+w.t*(22+70*sp),nx=-Math.sin(w.a),ny=Math.cos(w.a),dr=w.t*w.sp*.08;const bx=w.x-Math.cos(w.a)*dr,by=w.y-Math.sin(w.a)*dr;L.push([bx+nx*wd,by+ny*wd,w.t,sp]);Rr.push([bx-nx*wd,by-ny*wd,w.t,sp]);M.push([bx,by,w.t,sp,wd])}
 g.save();g.lineCap='round';g.lineJoin='round';
 // turbulent white water in the middle
 for(let i=1;i<n;i++){const a=M[i-1],b=M[i],f=Math.max(0,1-b[2]/1.6)*Math.min(1,b[3]*1.4);if(f<=0)continue;g.fillStyle=`rgba(225,245,255,${.22*f})`;g.beginPath();g.moveTo(a[0]+(L[i-1][0]-a[0])*.4,a[1]+(L[i-1][1]-a[1])*.4);g.lineTo(b[0]+(L[i][0]-b[0])*.4,b[1]+(L[i][1]-b[1])*.4);g.lineTo(b[0]+(Rr[i][0]-b[0])*.4,b[1]+(Rr[i][1]-b[1])*.4);g.lineTo(a[0]+(Rr[i-1][0]-a[0])*.4,a[1]+(Rr[i-1][1]-a[1])*.4);g.closePath();g.fill()}
 // two smooth foam lines that spread out behind the boat
 for(const E of[L,Rr])for(let pass=0;pass<2;pass++){for(let i=2;i<n;i++){const p0=E[i-2],p1=E[i-1],p2=E[i],f=Math.max(0,1-p2[2]/2.6)*Math.min(1,p2[3]*1.6);if(f<=.02)continue;
   g.strokeStyle=pass?`rgba(255,255,255,${.75*f})`:`rgba(160,220,240,${.3*f})`;g.lineWidth=pass?(1.5+2.5*f):(6+6*f);g.beginPath();g.moveTo((p0[0]+p1[0])/2,(p0[1]+p1[1])/2);g.quadraticCurveTo(p1[0],p1[1],(p1[0]+p2[0])/2,(p1[1]+p2[1])/2);g.stroke()}}
 // bow wave
 const sp=Math.hypot(boat.vx||0,boat.vy||0);if(sp>60&&P.sail){const a=boat.a,k=Math.min(1,sp/400),bx=boat.x+Math.cos(a)*38,by=boat.y+Math.sin(a)*38,nx=-Math.sin(a),ny=Math.cos(a);g.strokeStyle=`rgba(255,255,255,${.55*k})`;g.lineWidth=2.5;
  for(const sd of[-1,1]){g.beginPath();g.moveTo(bx,by);g.quadraticCurveTo(bx+nx*sd*18-Math.cos(a)*6,by+ny*sd*18-Math.sin(a)*6,bx+nx*sd*28-Math.cos(a)*30,by+ny*sd*28-Math.sin(a)*30);g.stroke()}}
 g.restore()}
{const _sw=drawSeaWorld;drawSeaWorld=function(){try{drawWake()}catch(e){}return _sw.apply(this,arguments)}}
