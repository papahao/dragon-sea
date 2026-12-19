/* Dragon Sea — v46: save keeper. Instant saves, backups (latest + 7 daily + IndexedDB), auto-restore, save codes. Loaded before engine.js. */
const DS_MAIN='dragonSea.v2',DS_BK='dragonSea.bk',DS_DAY='dragonSea.day.',DS_MP='dragonSea.mp';
const dsValid=str=>{try{const s=JSON.parse(str);return s&&s.lv?s:null}catch(e){return null}};
const dsDay=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
let DS_RESTORED=0;
/* 1) before the game reads its save: if the main save is missing or broken, bring back the newest backup */
(function(){try{const cur=localStorage.getItem(DS_MAIN);if(cur&&dsValid(cur))return;const c=[localStorage.getItem(DS_BK)];
 for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith(DS_DAY))c.push(localStorage.getItem(k))}
 let best=null,bt=-1;for(const j of c){const s=j&&dsValid(j);if(s&&(s._st||0)>=bt){best=j;bt=s._st||0}}
 if(best){localStorage.setItem(DS_MAIN,best);DS_RESTORED=1}}catch(e){}})();
try{if(localStorage.getItem('dragonSea.restored')){DS_RESTORED=1;localStorage.removeItem('dragonSea.restored')}}catch(e){}
/* 2) IndexedDB mirror (survives some storage clean-ups that localStorage doesn't) */
const dsIDB=(()=>{let p=null;const db=()=>p||(p=new Promise((ok,no)=>{try{const r=indexedDB.open('dragonSea',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}catch(e){no(e)}}));
 return{put:(k,v)=>db().then(d=>new Promise(ok=>{const t=d.transaction('kv','readwrite');t.objectStore('kv').put(v,k);t.oncomplete=ok;t.onerror=ok})).catch(()=>{}),
  get:k=>db().then(d=>new Promise(ok=>{const r=d.transaction('kv').objectStore('kv').get(k);r.onsuccess=()=>ok(r.result);r.onerror=()=>ok(null)})).catch(()=>null)}})();
/* 3) called by store() after every save */
let dsDayT=0,dsIdbT=0,dsShowT=0;
function dsKeep(j,force){const now=Date.now();try{localStorage.setItem(DS_BK,j)}catch(e){dsPrune(3)}
 if(force||now-dsDayT>60000){dsDayT=now;try{localStorage.setItem(DS_DAY+dsDay(),j)}catch(e){dsPrune(3)}dsPrune(7)}
 if(force||now-dsIdbT>30000){dsIdbT=now;dsIDB.put('save',j);dsIDB.put('mp',localStorage.getItem(DS_MP))}
 if(now-dsShowT>2500){dsShowT=now;dsSaved()}}
function dsPrune(keep){try{const ks=[];for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith(DS_DAY))ks.push(k)}ks.sort().reverse();for(const k of ks.slice(keep))localStorage.removeItem(k)}catch(e){}}
function dsSaved(){const e=document.getElementById('svd');if(!e||typeof gameOn==='undefined'||!gameOn||cine)return;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),1400)}
/* ask the browser to keep our data permanently */
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persisted().then(p=>{if(!p)navigator.storage.persist()})}catch(e){}
/* save codes */
const dsB64=u=>{let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(s)};
const dsUnB64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function dsMakeCode(){const j=JSON.stringify({v:1,s:save,m:dsValidMp(localStorage.getItem(DS_MP))});
 if(window.CompressionStream){const b=await new Response(new Blob([j]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer();return'DS1:'+dsB64(new Uint8Array(b))}
 return'DS0:'+dsB64(new TextEncoder().encode(j))}
function dsValidMp(s){try{const o=JSON.parse(s);return o&&o.code?o:null}catch(e){return null}}
async function dsReadCode(code){const m=/^DS([01]):([A-Za-z0-9+/=]+)$/.exec(String(code||'').replace(/\s+/g,''));if(!m)throw new Error('bad');let u=dsUnB64(m[2]);
 if(m[1]==='1'){if(!window.DecompressionStream)throw new Error('old');u=new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())}
 const o=JSON.parse(new TextDecoder().decode(u));if(!o||!o.s||!o.s.lv)throw new Error('bad');return o}

/* 4) game hooks and screens (after every script has loaded) */
addEventListener('DOMContentLoaded',()=>{
 document.head.insertAdjacentHTML('beforeend','<style>#svd{position:absolute;left:14px;bottom:12px;z-index:4;pointer-events:none;font:800 12px Nunito,sans-serif;color:#9be15d;background:#061a29c0;border-radius:10px;padding:3px 9px;opacity:0;transition:opacity .4s}#svd.on{opacity:1}body.touch #svd{bottom:auto;top:150px;left:12px}body.cin #svd{display:none}.dsta{width:100%;min-height:96px;font:600 12px/1.3 ui-monospace,monospace;border-radius:10px;border:2px solid #f2c14e88;background:#1a0f08;color:#f6ead0;padding:8px;word-break:break-all;-webkit-user-select:text;user-select:text}</style>');
 document.getElementById('wrap').insertAdjacentHTML('beforeend','<div id="svd">Saved ✓</div>');
 /* instant saves */
 {const _g=gain;gain=function(n){const lv=save.lv;_g.apply(this,arguments);if(save.lv!==lv)store()}}
 const now=()=>{try{if(typeof gameOn!=='undefined'&&gameOn){store();dsKeep(localStorage.getItem(DS_MAIN),1)}}catch(e){}};
 document.addEventListener('visibilitychange',()=>{if(document.hidden)now()});addEventListener('pagehide',now);addEventListener('beforeunload',now);
 /* restore from IndexedDB if the browser wiped localStorage */
 if(!localStorage.getItem(DS_MAIN))dsIDB.get('save').then(j=>{if(j&&dsValid(j)&&!localStorage.getItem(DS_MAIN)){try{localStorage.setItem(DS_MAIN,j)}catch(e){}dsIDB.get('mp').then(m=>{if(m&&dsValidMp(m)){try{localStorage.setItem(DS_MP,m)}catch(e){}}try{localStorage.setItem('dragonSea.restored','1')}catch(e){}if(menu==='title')location.reload()})}});
 /* title: load button + restored note */
 {const _st=showTitle;showTitle=function(){_st.apply(this,arguments);const a=pn.querySelector('.acts');if(a)a.insertAdjacentHTML('beforeend','<button class="btn alt" data-c="dsLoad">📥 Load a save</button>');
  if(DS_RESTORED&&a)a.insertAdjacentHTML('beforebegin','<p class="mut" style="color:#9be15d">✓ Your progress was brought back from an automatic backup.</p>')}}
 /* settings: back-up rows */
 {const _rs=renderSettings;renderSettings=function(){_rs.apply(this,arguments);const b=pn.querySelector('[data-c=stgIntro]');const r=b&&b.closest('.row');const h=`<div class="row"><div><b>Back up my progress</b><small>The game saves by itself. Get a save code to move to another device or recover if the browser is cleared.</small></div><button class="btn" data-c="dsBackup">Back up</button></div><div class="row"><div><b>Load a save</b><small>Paste a save code or open a save file.</small></div><button class="btn alt" data-c="dsLoad">Load</button></div>`;if(r)r.insertAdjacentHTML('beforebegin',h)}}
 Object.assign(CMD,{
  dsBackup:async()=>{if(typeof gameOn!=='undefined'&&gameOn)store();open(`<h2>Back up my progress</h2><p>Your game already saves by itself every few seconds, with 7 days of automatic backups. This code is an extra copy you can keep somewhere safe, like a note or an email to yourself.</p><textarea class="dsta" id="dsC" readonly>Making your code…</textarea><p class="mut">Level ${save.lv} · ${save.coins.toLocaleString()} coins. Anyone with this code can copy your progress.</p><div class="acts"><button class="btn" data-c="dsCopy">Copy code</button><button class="btn alt" data-c="dsFile">Download save file</button><button class="btn alt" data-c="dsBack">Back</button></div>`,'dsb');
   try{document.getElementById('dsC').value=await dsMakeCode()}catch(e){document.getElementById('dsC').value='Sorry, the code could not be made on this browser.'}},
  dsCopy:async()=>{const t=document.getElementById('dsC');if(!t)return;try{await navigator.clipboard.writeText(t.value);notify('📋','Save code copied','#7dff8a')}catch(e){t.focus();t.select();try{document.execCommand('copy');notify('📋','Save code copied','#7dff8a')}catch(_){notify('📋','Select the code and copy it','#ffd23a')}}},
  dsFile:()=>{const t=document.getElementById('dsC');if(!t)return;try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t.value],{type:'text/plain'}));a.download='DragonSea-save-'+dsDay()+'.txt';document.body.appendChild(a);a.click();a.remove()}catch(e){notify('⚠️','Download blocked here — use Copy code','#ff8a7a')}},
  dsBack:()=>{if(typeof gameOn!=='undefined'&&gameOn)showSettings(0);else showTitle()},
  dsLoad:()=>{open(`<h2>Load a save</h2><p>Paste your save code, or open a save file you downloaded.</p><textarea class="dsta" id="dsIn" placeholder="DS1:…"></textarea><div class="acts"><label class="btn alt" style="display:inline-flex;align-items:center">Open save file<input type="file" id="dsF" accept=".txt,text/plain" hidden></label><button class="btn" data-c="dsCheck">Load</button><button class="btn alt" data-c="dsBack">Back</button></div><p class="mut" id="dsMsg"></p>`,'dsl');
   const f=document.getElementById('dsF');f.addEventListener('change',async()=>{const x=f.files&&f.files[0];if(x)document.getElementById('dsIn').value=(await x.text()).trim()});
   const ta=document.getElementById('dsIn');for(const ev of['keydown','keyup'])ta.addEventListener(ev,e=>e.stopPropagation())},
  dsCheck:async()=>{const v=document.getElementById('dsIn').value,msg=document.getElementById('dsMsg');let o;try{o=await dsReadCode(v)}catch(e){msg.textContent=e.message==='old'?'This browser is too old to read that code.':"That doesn't look like a Dragon Sea save code.";msg.style.color='#ff8a7a';return}
   window.dsPending=o;open(`<h2>Load this save?</h2><div class="row"><div><b>Save code</b><small>Level ${o.s.lv|0} · ${(o.s.coins|0).toLocaleString()} coins</small></div></div>${save&&save.lv?`<div class="row"><div><b>Progress on this device now</b><small>Level ${save.lv} · ${save.coins.toLocaleString()} coins — kept as a backup</small></div></div>`:''}<div class="acts"><button class="btn" data-c="dsApply">Yes, load it</button><button class="btn alt" data-c="dsBack">Cancel</button></div>`,'dsl')},
  dsApply:()=>{const o=window.dsPending;if(!o)return;try{const cur=localStorage.getItem(DS_MAIN);if(cur)localStorage.setItem('dragonSea.preload',cur);if(typeof MP!=='undefined'&&MP.on&&typeof mpStop==='function')mpStop();o.s._st=Date.now();const j=JSON.stringify(o.s);localStorage.setItem(DS_MAIN,j);localStorage.setItem(DS_BK,j);if(o.m&&o.m.code)localStorage.setItem(DS_MP,JSON.stringify(o.m));dsIDB.put('save',j).then(()=>{if(o.m)return dsIDB.put('mp',JSON.stringify(o.m))}).then(()=>location.reload())}catch(e){notify('⚠️','Could not load the save','#ff8a7a')}}});
 if(menu==='title')showTitle();
});
