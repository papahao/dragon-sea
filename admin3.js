/* Dragon Sea — v83: admin panel organised into tabs, with search */
const ADM_TABS=[['me','👤 Me'],['players','👥 Players'],['events','👑 Events'],['items','🎁 Items'],['world','🗺️ World'],['bosses','🐉 Bosses & Raids'],['cut','🎬 Cutscenes'],['danger','⚠️ Danger']];
const ADM_MAP=[[/^Player$/,'me'],[/Limitless/,'me'],[/Players/,'players'],[/Admin abuse/,'events'],[/World events/,'events'],[/^Items$/,'items'],[/^Fruits$/,'items'],[/Kitsune/,'items'],[/Phoenix/,'items'],[/Voyage/,'items'],
 [/Teleport/,'world'],[/^World$/,'world'],[/Sea events/,'world'],[/Quests/,'world'],[/Raid/,'bosses'],[/Infinity|Beast/,'bosses'],[/Cutscenes/,'cut'],[/Danger/,'danger']];
let ADM_TAB='me',ADM_Q='';try{ADM_TAB=localStorage.getItem('dragonSea.admTab')||'me'}catch(e){}
function admTabOf(t){t=t.replace(/\s+/g,' ').trim();for(const[re,k]of ADM_MAP)if(re.test(t))return k;return'world'}
function admOrganise(){if(typeof pn==='undefined'||menu!=='admin'||ADM.tester||pn.querySelector('#admTabs'))return;const h2=pn.querySelector('h2');if(!h2)return;
 const kids=[...pn.children];const secs=[];let cur=null;
 for(const el of kids){if(el===h2)continue;if(el.tagName==='H3'){cur={tab:admTabOf(el.textContent),nodes:[el]};secs.push(cur)}else if(cur)cur.nodes.push(el)}
 /* pull the Close button out so it is on every tab */
 const closeBtn=pn.querySelector('[data-c="close"]');const foot=document.createElement('div');foot.className='acts';foot.id='admFoot';if(closeBtn)foot.appendChild(closeBtn);
 const bar=document.createElement('div');bar.id='admTabs';bar.innerHTML=`<input id="admSearch" class="adin" placeholder="🔎 Search every admin button…" autocomplete="off" spellcheck="false" value="${esc(ADM_Q)}"><div class="admTabRow">${ADM_TABS.map(([k,n])=>`<button class="btn ${k===ADM_TAB?'':'alt'}" data-c="admTab" data-v="${k}">${n}</button>`).join('')}</div>`;
 h2.after(bar);const box=document.createElement('div');box.id='admBox';bar.after(box);
 for(const s of secs){const d=document.createElement('div');d.className='admSec';d.dataset.tab=s.tab;for(const n of s.nodes)d.appendChild(n);box.appendChild(d)}
 box.after(foot);
 const inp=bar.querySelector('#admSearch');inp.addEventListener('keydown',e=>e.stopPropagation());inp.addEventListener('keyup',e=>e.stopPropagation());inp.addEventListener('input',()=>{ADM_Q=inp.value;admFilter()});
 admFilter()}
function admFilter(){const box=document.getElementById('admBox');if(!box)return;const q=ADM_Q.trim().toLowerCase();
 for(const b of document.querySelectorAll('#admTabs .admTabRow .btn')){b.classList.toggle('alt',!!q||b.dataset.v!==ADM_TAB)}
 let any=false;for(const sec of box.querySelectorAll('.admSec')){
  if(!q){sec.style.display=sec.dataset.tab===ADM_TAB?'':'none';for(const e of sec.querySelectorAll('[data-admhid]')){e.style.display='';delete e.dataset.admhid}continue}
  const head=(sec.querySelector('h3')||{}).textContent||'';const headHit=head.toLowerCase().includes(q);let hit=headHit;
  for(const e of sec.querySelectorAll('.row, button, .chip')){if(e.closest('.row')&&!e.classList.contains('row'))continue;const m=headHit||e.textContent.toLowerCase().includes(q);if(e.classList.contains('row')||e.tagName==='BUTTON'){e.style.display=m?'':'none';if(!m)e.dataset.admhid=1}if(m)hit=true}
  sec.style.display=hit?'':'none';if(hit)any=true}
 let em=document.getElementById('admNone');if(q&&!any){if(!em){em=document.createElement('p');em.id='admNone';em.className='mut';box.appendChild(em)}em.textContent='Nothing matches “'+ADM_Q+'”.'}else if(em)em.remove()}
CMD.admTab=v=>{ADM_TAB=v;ADM_Q='';try{localStorage.setItem('dragonSea.admTab',v)}catch(e){}const i=document.getElementById('admSearch');if(i)i.value='';admFilter();const pnl=document.getElementById('pn');if(pnl)pnl.scrollTop=0};
{const _sa=showAdmin;showAdmin=function(){const st=document.getElementById('pn')?document.getElementById('pn').scrollTop:0;_sa.apply(this,arguments);try{admOrganise();const p=document.getElementById('pn');if(p)p.scrollTop=st}catch(e){console.warn(e)}}}
document.head.insertAdjacentHTML('beforeend','<style>#admTabs{position:sticky;top:-17px;z-index:3;background:#3c2615;margin:0 -16px 6px;padding-left:16px;padding-right:16px;padding-top:8px;padding-bottom:8px;border-bottom:1px solid rgba(255,255,255,.12)}#admTabs .adin{width:100%;box-sizing:border-box;margin-bottom:6px}#admTabs .admTabRow{display:flex;flex-wrap:wrap;gap:5px}#admTabs .admTabRow .btn{padding:6px 10px;font-size:13px}#admFoot{margin-top:10px}@media (max-height:520px){#admTabs .admTabRow .btn{padding:3px 7px!important;font-size:11px!important;min-height:0!important}#admTabs .adin{padding:4px 8px!important;font-size:12px!important;margin-bottom:4px}#admTabs{padding-top:4px;padding-bottom:4px}}</style>');

/* v86: bag tidy-up — Ascended Fist progress lives in the Fighting styles section, styles for the equipped bar */
function invMoveAsc(){try{if(menu!=='inv')return;const w=[...pn.querySelectorAll('p.cwarn')].find(p=>/Ascended Fist/.test(p.textContent));if(!w)return;const h=pn.querySelector('h3[data-ty="style"]');if(h&&invTab==='gear')h.after(w);else w.remove()}catch(e){}}
{const _si=showInv;showInv=function(){_si.apply(this,arguments);Promise.resolve().then(invMoveAsc)}}
document.head.insertAdjacentHTML('beforeend','<style>.eqbar{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin:6px 0 10px}.eqc{display:flex;gap:6px;align-items:center;background:rgba(0,0,0,.25);border:1px solid rgba(242,193,78,.35);border-radius:10px;padding:6px;min-width:0}.eqc>div{min-width:0;display:flex;flex-direction:column}.eqc small{opacity:.7;font-size:11px}.eqc b{font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.eqc .rar{font-size:10px}.row.eqon{border-color:#f2c14e!important;box-shadow:0 0 0 1px #f2c14e55 inset}@media (max-width:560px){.eqbar{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (max-height:520px){.eqbar{margin:2px 0 6px;gap:4px}.eqc{padding:3px 5px}.eqc .ic{transform:scale(.75)}.eqc b{font-size:11px}.eqc small{font-size:9px}.eqc .rar{display:none}}</style>');
