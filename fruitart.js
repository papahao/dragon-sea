/* Dragon Sea v19 — detailed fruit models (world drops, hotbar, menus) */
const FART={
 flame:{c1:'#ff5a1f',c2:'#ffd23a',sh:'round',pat:'swirl',lf:'flame'},
 frost:{c1:'#8fd8ff',c2:'#ffffff',sh:'round',pat:'crystal',lf:'ice'},
 gale:{c1:'#a8f0c8',c2:'#ffffff',sh:'pear',pat:'swirl',lf:'leaf'},
 venom:{c1:'#7ac943',c2:'#3a1a4a',sh:'drop',pat:'dots',lf:'vine'},
 quake:{c1:'#d8a050',c2:'#7a5020',sh:'round',pat:'cracks',lf:'leaf'},
 storm:{c1:'#8a6bd8',c2:'#ffe14a',sh:'round',pat:'bolts',lf:'leaf'},
 shadow:{c1:'#3a2a5a',c2:'#c99bff',sh:'crescent',pat:'swirl',lf:'horn'},
 magma:{c1:'#ff3d1f',c2:'#3a1a10',sh:'round',pat:'lava',lf:'flame'},
 bubble:{c1:'#8fd8ff',c2:'#ffc8ec',sh:'round',pat:'bubbles',lf:'none'},
 bloom:{c1:'#ff8ac8',c2:'#9be15d',sh:'flower',pat:'none',lf:'leaf'},
 echo:{c1:'#b8a8e8',c2:'#ffffff',sh:'round',pat:'rings',lf:'leaf'},
 dune:{c1:'#e0c070',c2:'#a87a3a',sh:'pear',pat:'stripes',lf:'leaf'},
 prism:{c1:'#ffffff',c2:'rainbow',sh:'gem',pat:'facets',lf:'none'},
 orbit:{c1:'#5a4a9a',c2:'#b8a8ff',sh:'round',pat:'orbit',lf:'none'},
 chrono:{c1:'#e8d8a8',c2:'#2a3a5a',sh:'round',pat:'clock',lf:'leaf'},
 celestial:{c1:'#1a1a4a',c2:'#ffe14a',sh:'star',pat:'stars',lf:'none'},
 abyss:{c1:'#1a2a5a',c2:'#4fc3f7',sh:'drop',pat:'swirl',lf:'tent'},
 wolf:{c1:'#a89878',c2:'#e8dcc0',sh:'round',pat:'fur',lf:'ears'},
 dragon:{c1:'#d8302a',c2:'#ffd23a',sh:'dragon',pat:'scales',lf:'horn'}};
function fruitModel(x,y,r,id,t,X){X=X||g;const C=(x,y,r,c)=>{X.fillStyle=c;X.beginPath();X.arc(x,y,Math.max(0,r),0,6.28);X.fill()},E=(x,y,a,b,c,rot)=>{X.fillStyle=c;X.beginPath();X.ellipse(x,y,Math.max(0,a),Math.max(0,b),rot||0,0,6.28);X.fill()},star=(x,y,r,c)=>{X.fillStyle=c;X.beginPath();for(let i=0;i<10;i++){const b=-1.57+i*.628,q=i%2?r*.45:r;X.lineTo(x+Math.cos(b)*q,y+Math.sin(b)*q)}X.closePath();X.fill()};const A=FART[id]||{c1:ITEMS[id].col,c2:'#ffffff',sh:'round',pat:'swirl',lf:'leaf'},c1=A.c1,c2=A.c2==='rainbow'?'#ff8ac8':A.c2;X.save();
 const body=()=>{X.beginPath();if(A.sh==='pear'){X.ellipse(x,y+r*.15,r,r*.9,0,0,6.28)}else if(A.sh==='drop'){X.moveTo(x,y-r*1.15);X.bezierCurveTo(x+r*1.1,y-r*.2,x+r,y+r,x,y+r);X.bezierCurveTo(x-r,y+r,x-r*1.1,y-r*.2,x,y-r*1.15)}
  else if(A.sh==='star'){for(let i=0;i<10;i++){const b=-1.57+i*.628,rr2=i%2?r*.62:r*1.08;X.lineTo(x+Math.cos(b)*rr2,y+Math.sin(b)*rr2)}X.closePath()}else if(A.sh==='crescent'){X.arc(x,y,r,0,6.28)}else if(A.sh==='gem'){for(let i=0;i<6;i++){const b=i/6*6.28+.52;X.lineTo(x+Math.cos(b)*r,y+Math.sin(b)*r)}X.closePath()}
  else if(A.sh==='flower'){for(let i=0;i<6;i++){const b=i/6*6.28+t*.5;X.moveTo(x,y);X.arc(x+Math.cos(b)*r*.45,y+Math.sin(b)*r*.45,r*.58,0,6.28)}}else if(A.sh==='dragon'){X.ellipse(x,y,r,r*1.02,0,0,6.28)}else X.arc(x,y,r,0,6.28)};
 const gr=X.createRadialGradient(x-r*.4,y-r*.4,r*.1,x,y,r*1.15);gr.addColorStop(0,c1);gr.addColorStop(.75,c1);gr.addColorStop(1,'rgba(0,0,0,.55)');X.fillStyle=gr;body();X.fill();
 X.save();body();X.clip();X.strokeStyle=c2;X.fillStyle=c2;X.lineCap='round';const lw=Math.max(1.2,r*.13);X.lineWidth=lw;
 switch(A.pat){
 case'swirl':for(let k=0;k<3;k++){const b=k*2.1+t*.6,cx=x+Math.cos(b)*r*.45,cy=y+Math.sin(b)*r*.45;X.beginPath();for(let i=0;i<=14;i++){const a2=i*.5+b,rr2=i/14*r*.42;X.lineTo(cx+Math.cos(a2)*rr2,cy+Math.sin(a2)*rr2)}X.stroke()}break;
 case'crystal':for(let i=0;i<5;i++){const b=i/5*6.28+.3;X.beginPath();X.moveTo(x,y);X.lineTo(x+Math.cos(b)*r,y+Math.sin(b)*r);X.stroke()}X.globalAlpha=.4;C(x,y,r*.35,'#ffffff');X.globalAlpha=1;break;
 case'dots':for(let i=0;i<7;i++){const b=i*2.4,d=(i%3+1)*r*.25;C(x+Math.cos(b)*d,y+Math.sin(b)*d,r*.11,c2)}break;
 case'cracks':for(let i=0;i<4;i++){const b=i*1.6+.4;X.beginPath();X.moveTo(x,y);X.lineTo(x+Math.cos(b)*r*.5,y+Math.sin(b)*r*.5+r*.1);X.lineTo(x+Math.cos(b+.3)*r,y+Math.sin(b+.3)*r);X.stroke()}break;
 case'bolts':for(let i=0;i<3;i++){const ox=x-r*.5+i*r*.5;X.beginPath();X.moveTo(ox,y-r);X.lineTo(ox-r*.15,y-r*.1);X.lineTo(ox+r*.12,y);X.lineTo(ox-r*.05,y+r);X.stroke()}break;
 case'lava':for(let i=0;i<5;i++){const b=i*1.3;X.beginPath();X.moveTo(x+Math.cos(b)*r*.2,y+Math.sin(b)*r*.2);X.quadraticCurveTo(x+Math.cos(b+.6)*r*.6,y+Math.sin(b+.6)*r*.6,x+Math.cos(b)*r,y+Math.sin(b)*r);X.stroke()}X.globalAlpha=.6+.3*Math.sin(t*4);C(x,y,r*.25,'#ffd23a');X.globalAlpha=1;break;
 case'bubbles':for(let i=0;i<5;i++){const b=i*1.9+t,d=r*(.2+i*.13);X.lineWidth=lw*.7;X.beginPath();X.arc(x+Math.cos(b)*d,y+Math.sin(b)*d,r*.18,0,6.28);X.stroke()}break;
 case'rings':for(let i=1;i<4;i++){X.globalAlpha=1-i*.22;X.beginPath();X.arc(x,y,r*i*.3*(1+.1*Math.sin(t*3)),0,6.28);X.stroke()}X.globalAlpha=1;break;
 case'stripes':for(let i=-2;i<=2;i++){X.beginPath();X.moveTo(x-r,y+i*r*.38);X.quadraticCurveTo(x,y+i*r*.38-r*.25,x+r,y+i*r*.38);X.stroke()}break;
 case'facets':RAINBOW.forEach((c,i)=>{X.fillStyle=c;X.globalAlpha=.55;X.beginPath();X.moveTo(x,y);const b=i/RAINBOW.length*6.28+t*.4;X.arc(x,y,r,b,b+6.28/RAINBOW.length);X.fill()});X.globalAlpha=1;X.strokeStyle='#ffffff';for(let i=0;i<6;i++){const b=i/6*6.28+.52;X.beginPath();X.moveTo(x,y);X.lineTo(x+Math.cos(b)*r,y+Math.sin(b)*r);X.stroke()}break;
 case'orbit':X.lineWidth=lw*.8;X.beginPath();X.ellipse(x,y,r*.85,r*.3,.5,0,6.28);X.stroke();C(x+Math.cos(t*2)*r*.7,y+Math.sin(t*2)*r*.25+Math.cos(t*2)*r*.3,r*.16,c2);C(x,y,r*.25,'#2a1a4a');break;
 case'clock':X.lineWidth=lw*.7;X.beginPath();X.arc(x,y,r*.72,0,6.28);X.stroke();for(let i=0;i<12;i++){const b=i/12*6.28;X.beginPath();X.moveTo(x+Math.cos(b)*r*.6,y+Math.sin(b)*r*.6);X.lineTo(x+Math.cos(b)*r*.7,y+Math.sin(b)*r*.7);X.stroke()}X.lineWidth=lw;X.beginPath();X.moveTo(x,y);X.lineTo(x+Math.cos(t)*r*.55,y+Math.sin(t)*r*.55);X.moveTo(x,y);X.lineTo(x+Math.cos(t/12)*r*.35,y+Math.sin(t/12)*r*.35);X.stroke();break;
 case'stars':for(let i=0;i<6;i++){const b=i*1.7,d=r*(.15+(i%3)*.22);star(x+Math.cos(b)*d,y+Math.sin(b)*d,r*(.13+.05*Math.sin(t*4+i)),c2)}break;
 case'fur':X.lineWidth=lw*.6;for(let i=0;i<16;i++){const b=i*.9,d=r*(.3+(i%4)*.18);X.beginPath();X.moveTo(x+Math.cos(b)*d,y+Math.sin(b)*d);X.lineTo(x+Math.cos(b+.15)*(d+r*.18),y+Math.sin(b+.15)*(d+r*.18)+r*.05);X.stroke()}C(x-r*.25,y-r*.05,r*.12,'#ffe14a');C(x+r*.25,y-r*.05,r*.12,'#ffe14a');break;
 case'scales':for(let row=-3;row<=3;row++)for(let i=-3;i<=3;i++){const sx=x+i*r*.36+(row%2)*r*.18,sy=y+row*r*.28;X.globalAlpha=.8;X.beginPath();X.arc(sx,sy,r*.2,Math.PI*.1,Math.PI*.9);X.stroke()}X.globalAlpha=1;X.fillStyle='#ffd23a';C(x+r*.3,y-r*.25,r*.14,'#ffe14a');E(x+r*.3,y-r*.25,r*.04,r*.11,'#200');break}
 X.restore();
 if(A.sh==='crescent'){X.fillStyle='rgba(10,0,20,.55)';X.beginPath();X.arc(x+r*.45,y-r*.2,r*.75,0,6.28);X.fill()}
 X.fillStyle='rgba(255,255,255,.5)';X.beginPath();X.ellipse(x-r*.38,y-r*.42,r*.3,r*.18,-.6,0,6.28);X.fill();C(x-r*.18,y-r*.6,r*.07,'rgba(255,255,255,.8)');
 X.lineWidth=Math.max(1,r*.08);X.strokeStyle='rgba(0,0,0,.35)';body();X.stroke();
 const top=y-r*(A.sh==='drop'?1.15:A.sh==='star'?1.08:1);
 switch(A.lf){
 case'leaf':X.fillStyle='#5a3a1a';X.fillRect(x-r*.06,top-r*.3,r*.12,r*.35);X.fillStyle='#4caf50';X.beginPath();X.ellipse(x+r*.3,top-r*.25,r*.38,r*.15,-.5,0,6.28);X.fill();X.strokeStyle='#2e7d32';X.lineWidth=1;X.beginPath();X.moveTo(x+r*.02,top-r*.1);X.lineTo(x+r*.6,top-r*.42);X.stroke();break;
 case'flame':for(let i=0;i<3;i++){X.fillStyle=['#ff5a1f','#ffb347','#fff3b0'][i];const s=1-i*.28;X.beginPath();X.moveTo(x-r*.3*s,top+r*.05);X.quadraticCurveTo(x-r*.25*s+Math.sin(t*9)*r*.08,top-r*.6*s,x+Math.sin(t*7)*r*.1,top-r*.75*s);X.quadraticCurveTo(x+r*.3*s,top-r*.4*s,x+r*.3*s,top+r*.05);X.fill()}break;
 case'ice':for(const[dx,h]of[[-.22,.5],[0,.75],[.22,.45]]){X.fillStyle='#e8f8ff';X.beginPath();X.moveTo(x+dx*r-r*.1,top+r*.05);X.lineTo(x+dx*r,top-h*r);X.lineTo(x+dx*r+r*.1,top+r*.05);X.fill()}break;
 case'vine':X.strokeStyle='#4f9a36';X.lineWidth=Math.max(1.5,r*.1);X.beginPath();X.moveTo(x,top);X.bezierCurveTo(x+r*.4,top-r*.4,x-r*.3,top-r*.5,x+r*.2,top-r*.75);X.stroke();break;
 case'horn':X.fillStyle=A.sh==='dragon'?'#ffd23a':'#c99bff';for(const s of[-1,1]){X.beginPath();X.moveTo(x+s*r*.25,top+r*.15);X.quadraticCurveTo(x+s*r*.45,top-r*.35,x+s*r*.7,top-r*.55);X.lineTo(x+s*r*.35,top+r*.15);X.fill()}break;
 case'tent':X.strokeStyle='#4fc3f7';X.lineWidth=Math.max(1.5,r*.1);for(const s of[-1,0,1]){X.beginPath();X.moveTo(x+s*r*.15,top+r*.1);X.quadraticCurveTo(x+s*r*.5+Math.sin(t*3+s)*r*.1,top-r*.3,x+s*r*.3,top-r*.65);X.stroke()}break;
 case'ears':X.fillStyle='#8a7a62';for(const s of[-1,1]){X.beginPath();X.moveTo(x+s*r*.2,top+r*.2);X.lineTo(x+s*r*.55,top-r*.45);X.lineTo(x+s*r*.7,top+r*.3);X.fill()}break}
 X.restore()}
function fruitAura(x,y,r,id,t){const it=ITEMS[id],rc=RAR[it.rar].c,lv={common:0,rare:1,legendary:2,mythic:3}[it.rar]||0;const gr=g.createRadialGradient(x,y,r*.5,x,y,r*(2+lv*.4));gr.addColorStop(0,it.col+'88');gr.addColorStop(1,it.col+'00');g.fillStyle=gr;g.beginPath();g.arc(x,y,r*(2+lv*.4),0,6.28);g.fill();
 if(lv>=3){g.strokeStyle=rc;g.globalAlpha=.5+.4*Math.sin(t*4);g.lineWidth=2;g.beginPath();g.arc(x,y,r*(1.6+.15*Math.sin(t*4)),0,6.28);g.stroke();g.globalAlpha=1}
 for(let i=0;i<lv*2+1;i++){const b=t*(1+i*.2)+i*2.1,d=r*(1.3+.3*Math.sin(t*2+i));star(x+Math.cos(b)*d,y+Math.sin(b)*d*.8,r*.12*(1+.5*Math.sin(t*5+i)),i%2?rc:'#ffffff')}}
drawFruit=function(x,y,r,id){const t=T+(x*.01);fruitAura(x,y,r,id,t);fruitModel(x,y,r,id,t)};
/* world drops: light beam + bob + spin */
function fruitBeam(x,y,id){const rc=RAR[ITEMS[id].rar].c;const gr=g.createLinearGradient(0,y-220,0,y);gr.addColorStop(0,rc+'00');gr.addColorStop(1,rc+'66');g.fillStyle=gr;g.fillRect(x-7,y-220,14,220);g.fillStyle=rc+'22';g.fillRect(x-14,y-160,28,160)}
const _iconAt8=iconAt;iconAt=function(x,y,r,id){const it=ITEMS[id];if(!it||it.type!=='fruit'){_iconAt8(x,y,r,id);return}C(x,y,r,'rgba(6,26,41,.9)');g.strokeStyle=RAR[it.rar].c;g.lineWidth=2.5;g.beginPath();g.arc(x,y,r,0,6.28);g.stroke();fruitModel(x,y+r*.12,r*.62,id,T)};
/* menu icons: rendered once per fruit to an image */
const FIMG={};function fruitImg(id){if(FIMG[id])return FIMG[id];const c2=document.createElement('canvas');c2.width=c2.height=96;try{fruitModel(48,54,30,id,1.2,c2.getContext('2d'))}catch(e){}FIMG[id]=c2.toDataURL();return FIMG[id]}
