/* Dragon Sea — v146: Chinese for island names and the compass box */
const ZHI={'Palm Cove':'棕櫚灣','Mistwood Isle':'迷霧島','Frostbite Reef':'冰封礁岩','Sunken Sands':'沉沙之地','Ember Peak':'餘燼峰','Gull Rock':'海鷗岩','Storm Isle':'風暴島','Skull Atoll':'骷髏環礁','Lighthouse Rock':'燈塔岩','Turtle Shoal':'海龜淺灘','Coral Ring':'珊瑚環','Smuggler\u2019s Cove':'走私者灣',"Smuggler's Cove":'走私者灣','Coral Kingdom':'珊瑚王國','Phantom Archipelago':'幽靈群島','Celestial Spire':'天界尖塔','Kraken\u2019s Reef':'海怪礁',"Kraken's Reef":'海怪礁',"Titan's Rest":'泰坦安息地','The Abyss':'深淵','Sky Sanctum':'天空聖所',"Roc's Peak":'大鵬峰','Phantom Wreck':'幽靈沉船','The Void Rift':'虛空裂隙','Kitsune Shrine':'九尾神社','Moonlit Shrine':'月光神社','The Ashen Maw':'灰燼巨口',"Champion's Ring":'冠軍擂台','Ember Sanctum':'餘燼聖所',"Hunter's Rest":'獵人小屋','The Endless Castle':'無盡城堡','The Echo Rift':'回音裂隙','Training Room':'訓練室','Elemental Rift':'元素裂隙'};
const zhI=n=>ZHI[n]||n;
try{if(typeof ZHD==='object')Object.assign(ZHD,ZHI);
 ZHR.push([/^Next: beat the boss of (.+) \(Lv (\d+)\)\s+·\s+(.+)$/,(m,a,b,c)=>`下一步：打倒${zhI(a)}的頭目（Lv ${b}） · ${c}`],
  [/^Next: sail to (.+) \(Lv (\d+)\+\)\s+·\s+(.+)$/,(m,a,b,c)=>`下一步：航向${zhI(a)}（Lv ${b}+） · ${c}`],
  [/^(.+) · Boss Lv (\d+) · (.+)$/,(m,a,b,c)=>`${zhI(a)} · 頭目 Lv ${b} · ${c}`],
  [/^(.+) · Lv (\d+)\+ · (.+)$/,(m,a,b,c)=>`${zhI(a)} · Lv ${b}+ · ${c}`],
  [/^❗ Get a quest · (.+)$/,'❗ 去接任務 · $1'],
  [/^Discovered: (.+)$/,(m,a)=>`發現：${zhI(a)}`],
  [/^Sailing to (.+)$/,(m,a)=>`航向 ${zhI(a)}`])}catch(e){}
/* island names inside any translated sentence */
try{const ks=Object.keys(ZHI).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));ZHR.push([new RegExp(ks.join('|'),'g'),m=>ZHI[m]||m])}catch(e){}
