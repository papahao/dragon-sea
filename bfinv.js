/* Dragon Sea — v145: the Bag becomes a sorted item grid with tabs and a details panel, like Blox Fruits */
let BFT=(()=>{try{return localStorage.getItem('dragonSea.bft')||'all'}catch(e){return 'all'}})(),BFSEL=null,BFSORT=(()=>{try{return localStorage.getItem('dragonSea.bfsort')||'rar'}catch(e){return 'rar'}})();
{const st=document.createElement('style');st.textContent=`
.bfwrap{display:flex;gap:12px;align-items:flex-start}
.bfgrid{flex:1 1 52%;display:grid;grid-template-columns:repeat(auto-fill,minmax(86px,1fr));gap:8px;max-height:50vh;overflow:auto;padding:2px}
.bft{position:relative;height:96px;border-radius:10px;border:2px solid var(--rc,#5a4430);background:linear-gradient(180deg,rgba(255,255,255,.06),rgba(0,0,0,.25));color:#f6ead0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;cursor:pointer;padding:4px;font:800 11px Nunito,sans-serif}
.bft:hover{filter:brightness(1.15)}.bft.sel{box-shadow:0 0 0 3px #f2c14e;background:linear-gradient(180deg,rgba(242,193,78,.18),rgba(0,0,0,.25))}
.bft .ic{width:46px!important;height:46px!important;background-size:cover!important}
.bft b{display:block;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:11px}
.bft .bq{position:absolute;left:5px;top:4px;font-size:10px;color:#7dff8a}.bft .bn{position:absolute;right:6px;top:4px;font-size:11px;color:#f2c14e}
.bft .bt{font-size:9px;opacity:.75;font-weight:700}
.bfdet{flex:1 1 48%;max-height:50vh;overflow:auto}
.bfdet .row{margin:0 0 8px}
.bfsub{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.bfsub .btn{padding:5px 10px;font-size:12px}
.bfsub .bfsort{margin-left:auto}
@media (max-width:720px),(max-height:460px){.bfwrap{flex-direction:column}.bfgrid{max-height:28vh;width:100%}.bfdet{max-height:none;width:100%}.bft{height:82px}.bft .ic{width:38px!important;height:38px!important}}
`;document.head.appendChild(st)}
const BFTABS=[['all','🗂️','All','全部'],['fruit','🍎','Fruits','果實'],['sword','🗡️','Swords','劍'],['gun','🔫','Guns','槍'],['style','👊','Fighting Styles','格鬥風格'],['mat','💎','Materials','材料'],['pot','🧪','Potions','藥水']];
function bfTabsHtml(){return `<div class="sub bfsub">${BFTABS.map(([k,i,e,z])=>`<button class="btn ${BFT===k?'':'alt'}" data-c="bfTab" data-v="${k}">${i} ${L(e,z)}</button>`).join('')}${['mat','pot'].includes(BFT)?'':`<button class="btn alt bfsort" data-c="bfSort">↕ ${BFSORT==='rar'?L('Rarity','稀有度'):BFSORT==='name'?L('Name','名稱'):L('Newest','最新')}</button>`}</div>`}
/* read the rows the old Bag built for one tab, grouped per item */
function bfGroups(kind){const out=[];let sub=pn.querySelector('.sub');if(!sub)return out;let first=true;
 for(let e=sub.nextElementSibling;e;e=e.nextElementSibling){if(!e.classList||!e.classList.contains('row'))continue;
  const eb=e.querySelector('[data-c="equip"]'),es=e.querySelector('[data-c="eatS"]');let id=null,stored=-1;
  if(kind==='gear'&&eb)id=eb.dataset.v;else if(kind==='fruit'&&es){stored=+es.dataset.v;id=save.stored[stored]}else if(kind==='fruit'&&first&&e.classList.contains('eqon'))id=save.eq.fruit;
  if(id&&ITEMS[id]){const n=kind==='fruit'&&stored>=0?save.stored.filter(x=>x===id).length:1;out.push({id,key:(stored>=0?'s':kind==='fruit'?'f':'g')+':'+id,type:ITEMS[id].type,eq:e.classList.contains('eqon'),stored,n,html:[e.outerHTML]});first=false}
  else if(out.length)out[out.length-1].html.push(e.outerHTML)}return out}
{const _si=showInv;showInv=function(){const t0=invTab;
 if(BFT==='mat'||BFT==='pot'){invTab='items';const r=_si.apply(this,arguments);invTab=t0;try{if(menu==='inv')bfItemsView()}catch(e){console.warn(e)}return r}
 invTab='fruit';_si.apply(this,arguments);if(menu!=='inv'){invTab=t0;return}let fr=[];try{fr=bfGroups('fruit')}catch(e){}
 invTab='gear';const r=_si.apply(this,arguments);invTab=t0;if(menu!=='inv')return r;try{bfGridView(fr.concat(bfGroups('gear')))}catch(e){console.warn('bfinv',e)}return r}}
function bfSortList(list){const ow=save.own||[];return list.sort((a,b)=>(b.eq-a.eq)||(BFSORT==='name'?ITEMS[a.id].name.localeCompare(ITEMS[b.id].name):BFSORT==='new'?(ow.lastIndexOf(b.id)-ow.lastIndexOf(a.id)):(rrank(a.id)-rrank(b.id)||ITEMS[a.id].name.localeCompare(ITEMS[b.id].name))))}
function bfGridView(all){const sub=pn.querySelector('.sub');if(!sub)return;for(let e=sub.nextElementSibling;e;){const n=e.nextElementSibling;e.remove();e=n}
 let list=all.filter(g=>BFT==='all'||g.type===BFT);bfSortList(list);
 if(!list.find(g=>g.key===BFSEL))BFSEL=list.length?list[0].key:null;const sel=list.find(g=>g.key===BFSEL);
 const TL={fruit:L('Fruit','果實'),sword:L('Sword','劍'),gun:L('Gun','槍'),style:L('Style','風格')};
 const tiles=list.map(gp=>{const it=ITEMS[gp.id],rc=(RAR[it.rar]||{}).c||'#5a4430';return `<button class="bft${gp.key===BFSEL?' sel':''}" style="--rc:${rc}" data-c="bfSel" data-v="${esc(gp.key)}">${gp.eq?`<span class="bq">✔</span>`:''}${gp.n>1?`<span class="bn">×${gp.n}</span>`:''}${ic(gp.id)}<b>${esc(it.name.replace(/ Fruit$/,''))}</b><span class="bt" style="color:${rc}">${TL[gp.type]||''}${gp.stored>=0?' · '+L('stored','收藏'):''}</span></button>`}).join('');
 const empty=`<p class="mut">${L('Nothing here yet — earn items from quests, shops, chests and bosses.','這裡還沒有東西——從任務、商店、寶箱和首領那裡取得物品。')}</p>`;
 sub.outerHTML=bfTabsHtml()+`<div class="bfwrap"><div class="bfgrid">${list.length?tiles:empty}</div><div class="bfdet">${sel?sel.html.join(''):''}</div></div><p class="mut" style="margin-top:8px">${L('Tap an item to see its moves and equip it. Equipped items come first, then rarest first.','點一下物品就能看招式並裝備。已裝備的排在最前面，然後是越稀有越前面。')}</p>`}
function bfItemsView(){const sub=pn.querySelector('.sub');if(!sub)return;let sec=0;const els=[];for(let e=sub.nextElementSibling;e;e=e.nextElementSibling)els.push(e);
 for(const e of els){if(e.tagName==='H3')sec++;const keep=BFT==='pot'?sec<=1:sec>=2;if(!keep)e.style.display='none'}
 sub.outerHTML=bfTabsHtml()}
CMD.bfTab=v=>{BFT=v;BFSEL=null;try{localStorage.setItem('dragonSea.bft',v)}catch(e){}try{SFX.click()}catch(e){}showInv()};
CMD.bfSel=v=>{BFSEL=v;try{SFX.click()}catch(e){}const s=pn.scrollTop;showInv();pn.scrollTop=s};
CMD.bfSort=()=>{BFSORT=BFSORT==='rar'?'name':BFSORT==='name'?'new':'rar';try{localStorage.setItem('dragonSea.bfsort',BFSORT)}catch(e){}showInv()};
/* old sub-tab buttons now map to the new tabs */
{const _it=CMD.invTab;CMD.invTab=function(v){if(v==='gear')BFT='all';else if(v==='fruit')BFT='fruit';else if(v==='items')BFT='pot';return _it?_it.apply(this,arguments):showInv()}}
CMD.inv=function(){return showInv.apply(this,arguments)};
