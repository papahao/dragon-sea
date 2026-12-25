/* Dragon Sea — v93: 繁體中文 round 1 — items, skills, passives, perks, trinkets (applied only when the player picked 繁體中文) */
const ZH_ITEMS={
combat:['格鬥','赤手空拳的打鬥，每個人都從這裡開始。',0,[['重拳','一記超大拳把一個敵人打飛，像保齡球一樣撞倒其他敵人。'],['上勾拳','把前方的敵人打飛到空中。'],['連打','快速六拳，最後一記上勾拳把敵人打暈。']]],
tidal:['潮汐掌','像海浪般流動的掌擊。',0,[['水推','一道寬闊的海浪，可以穿透並推開敵人。'],['間歇泉踢','踢向地面：前方敵人腳下噴出間歇泉把它打飛。'],['離岸流','把附近所有敵人拉過來並打暈。']]],
iron:['鐵拳','沉重的裝甲拳擊。',0,[['鐵甲架勢','5 秒內受到的傷害減少 60%。'],['鐵壁反擊','防守 1 秒，被打中就擋下並用強力反擊打回去。'],['破城球','揮動沉重鐵臂旋轉 2.6 秒，邊走邊打爛附近一切。']]],
ember:['餘燼踢','沙漠大師的燃燒踢技。',0,[['火焰新月','快到讓火焰新月飛出去，穿過敵人的一踢。'],['烈焰衝刺踢','往前衝刺，燒掉經過的一切。'],['隕石踏','跳到一個點，像隕石一樣砸下來。']]],
thunder:['雷步','風暴島的秘傳武藝。',0,[['閃電衝刺','化成閃電往前瞬移，打暈敵人。'],['連鎖刺拳','一記能連到 5 個敵人的刺拳。'],['雷神','舉起拳頭：6 道雷電接連打在你周圍的敵人身上。']]],
cutlass:['生鏽彎刀','又舊又有缺口，但還夠利。',0,[['迴旋斬','旋轉砍傷周圍所有敵人。'],['突刺','用刺擊衝過敵人。']]],
coral:['珊瑚軍刀','用活珊瑚礁雕成。',0,[['潮汐斬','射出一道切割的水之新月。'],['珊瑚尖刺','珊瑚從地面一路爆出。']]],
twin:['雙匕首','快。非常快。',0,[['亂刺','快速刺六下。'],['影步','瞬移到最近的敵人背後偷襲。']]],
moon:['月刃','在任何天空下都發出淡淡光芒。',0,[['新月波','一道巨大、可穿透的月光新月。'],['月之雨','扇形射出五道新月。'],['日蝕','一圈黑暗凍結你周圍的時間。']]],
anchor:['斷錨大劍','用船錨打造的巨劍。',0,[['地面重擊','重擊你前方的地面。'],['旋風','像暴風一樣旋轉超過一秒。']]],
katana:['餘燼武士刀','在龍的心臟中鍛造，永遠燃燒。',0,[['煉獄斬','一道寬闊的火焰波。'],['龍牙','撕裂敵人的烈焰衝刺。'],['鳳凰環','在你周圍爆發鳳凰之火。']]],
flint:['燧發槍','可靠的單發手槍。',0,[['穿透射擊','能穿過所有敵人的一槍。'],['快速翻滾','往後翻滾並開兩槍。']]],
blunder:['大口徑短槍','射程短、範圍大、聲音超大。',0,[['近距離爆擊','一記巨大的扇形爆擊把敵人轟開。'],['散彈炸彈','丟出一顆過一下就爆炸的炸彈。']]],
harpoon:['魚叉槍','專門對付海怪。',0,[['收線','叉住一個敵人並把它拉過來。'],['網子射擊','射出一張網，把落點的敵人全部定住。']]],
cannon:['海上大砲','扛在肩上的船砲。',0,[['彈幕','五顆砲彈落在你瞄準的地方附近。'],['大貝莎','一顆超巨大的砲彈。退後一點。']]],
rifle:['風暴步槍','發射捕捉來的閃電。',0,[['蓄力射擊','蓄力後射出一道長長的閃電光束。'],['雷霆齊射','三道會連鎖的閃電。']]],
flame:['火焰果實','把身體變成火焰。','噴火器：短距離扇形噴火，會燒傷敵人。',[['火拳','一個巨大的火焰拳頭飛出去爆炸。'],['火柱','瞄準處噴出火柱，把敵人打上天。'],['鳳凰俯衝','乘著燃燒的翅膀升起，再砸向瞄準處並留下一圈火。']]],
frost:['冰霜果實','操控冰與寒冷。被動：可以在水上走——每一步都會把海水凍成冰。','冰碎片：同一個敵人被打中 3 次就會凍住。',[['冰槍','一根長冰槍穿透一整排敵人並凍住它們。'],['暴風雪圓頂','一個暴風雪圓頂跟著你，裡面的敵人會被冷到凍住。'],['冰河時代','前方爆出扇形的巨大冰刺。']]],
gale:['疾風果實','化身為風。','強風：穿透並把敵人吹開。',[['風之迴力鏢','三把旋轉的風刃飛出去再飛回來，去回都會打中。'],['龍捲風','一個會飄動的龍捲風把敵人捲進來。'],['天空打擊','衝上高空，再帶著強烈下沉氣流俯衝到瞄準處。']]],
venom:['毒液果實','能腐蝕盔甲的毒。','毒液吐擊：打中的地方會留下一小攤毒。',[['毒牙','一顆巨大蛇頭往前咬，咬中一整排敵人。'],['酸雨','有毒的雨滴落在一個區域，讓敵人中毒並變弱。'],['九頭蛇','召喚一隻三頭蛇，6 秒內對附近敵人吐毒。']]],
quake:['震動果實','把世界震碎。','地面重擊：一道震波往前擴散。',[['震拳','一拳把空氣打碎，畫面裂開並把敵人轟飛。'],['斷層線','把地面劈開一長條。'],['地震圓頂','一個巨大的圓頂震波從你身上擴散，把一切推開。']]],
storm:['風暴果實','閃電聽從你的召喚。','連鎖電擊：每打 4 下就會打暈敵人。',[['球狀閃電','一顆緩慢的閃電球往前飄，電擊附近的一切。'],['雷擊','召喚一道巨大雷電劈在一個點。'],['閃電步','一閃就瞬移，電到經過的敵人。']]],
shadow:['暗影果實','黑暗聽從你的命令。','暗影爪：回復造成傷害 15% 的生命。',[['暗影之握','黑暗中伸出手抓住敵人。'],['暗影分身','出現一個你的暗影分身 5 秒，會重複你的每一次攻擊。'],['虛空','一個虛空吸取你附近所有的生命並治療你。'],['暗影步','沉入地下，從最近敵人背後冒出來打暈它。']]],
magma:['岩漿果實','來自世界核心的熔岩。被動：可以在水上走——每一步都把海水冷卻成熔岩石。','岩漿球：以拋物線丟出，濺出熔岩。',[['岩漿拳','一個爆炸的巨大岩漿拳頭。'],['噴發','瞄準處周圍爆發三次噴發。'],['火山之神','動畫大招：升上天空，然後讓整個區域噴出熔岩和隕石。'],['熔岩衝浪','乘著熔岩浪往前衝，燒掉經過的一切並留下熔岩。']]],
hook:['藤壺鉤','藤壺船長的鉤子。把敵人拉過來。',0,[['甩鉤','丟出鉤子把一個敵人拉過來。'],['錨鍊旋轉','用鍊子把鉤子在身邊甩圈。']]],
briar:['荊棘拳套','從荊棘背石魔身上扯下的帶刺拳頭。',0,[['荊棘鞭','一條長長的荊棘藤大範圍抽打。'],['根之陷阱','樹根抓住一個點上的所有東西。']]],
frostfang:['霜牙','用霜顎的牙齒雕成，永遠不會融化。',0,[['冰河斬','一道會凍住敵人的穿透新月。'],['雪崩','一排會凍住敵人的冰刺。'],['暴風雪環','一圈爆炸的暴風雪。']]],
scepter:['太陽權杖','奧茲拉的權杖，發射捕捉來的陽光。',0,[['太陽光束','蓄力後射出一道灼熱光束。'],['太陽閃焰','一道刺眼的閃光把敵人打暈。']]],
gauntlet:['守護者拳套','岩漿守護者的熔岩拳頭。',0,[['熔岩彈','打出一團熔岩，劃過空中後濺開。'],['岩漿抓摔','抓住最近的敵人，舉起來砸向地面。'],['熔岩環','重擊地面：熔岩柱在你周圍一根接一根噴出。']]],
bubble:['泡泡果實','滑滑的、彈彈的，卻意外地危險。','彈跳泡泡：還會彈到另外 2 個敵人。',[['泡泡陷阱','射出一個大泡泡把敵人困在裡面。'],['泡泡護盾','你身邊出現一個泡泡，6 秒內吸收傷害（你最大生命的 30%）。'],['泡泡炸彈','吹出一個巨大泡泡把敵人吸進來，然後大爆炸。']]],
bloom:['綻放果實','花、刺與生命本身。','花瓣散射：扇形射出 3 片帶刺花瓣。',[['荊棘叢','長出一道荊棘牆，碰到的敵人會受傷並減速 5 秒。'],['世界之樹','長出一棵巨樹，樹根打向附近敵人，你站在旁邊時會幫你回血。']]],
echo:['回音果實','像牆一樣打人的聲音。','聲波脈衝：打中你周圍一圈的所有東西。',[['共鳴地雷','埋下一個聲音地雷，脈衝三次把敵人震開。'],['震耳尖叫','叫得超大聲，周圍一切都被震暈。']]],
dune:['沙丘果實','沙漠聽你的話。','沙爆：散彈般的沙子讓敵人攻擊變慢。',[['流沙','一個會下陷的沙坑，讓敵人變慢並吸取生命。'],['沙漠之墓','瞄準處升起沙之金字塔，困住裡面的一切再壓碎。']]],
prism:['稜鏡果實','純粹的光，分成每一種顏色。','光針：打中時分裂成 3 道光線。',[['雷射','幾乎瞬間發射的彩虹雷射。'],['光速','衝刺快到在身後留下彩虹。'],['折射牢籠','六個稜鏡繞著你轉，4 秒內發射旋轉雷射。']]],
orbit:['軌道果實','在指尖彎曲重力。','重力拉扯：把目標拉向你。',[['環繞之月','三顆月亮繞著你轉 6 秒，撞爛碰到的敵人。'],['奇異點','一個黑洞把敵人吸進去壓碎。'],['隕石牽引','把天上的隕石拉下來砸在一個點。']]],
chrono:['時間果實','時間本身向你彎曲。','滴答射擊：同一個敵人每打 3 下觸發一次時間爆發。',[['時鐘指針','巨大的時鐘指針繞著你掃過，切開並減速經過的一切。'],['倒轉','讓時間倒流：你的生命回到 3 秒前。'],['時間暫停','凍結所有敵人、攻擊和投射物 3 秒，你還能移動。']]],
celestial:['天體果實','一片夜空。','閃爍之星：打中時爆成 3 顆火花。',[['星落','六顆星星砸在瞄準處周圍。'],['星座','用星線連住附近最多 6 個敵人，定住它們再一起引爆。'],['超新星','動畫大招：聚集星星，然後爆發成超新星。']]],
cursed:['詛咒彎刀','幽靈船長的刀，會吸取被砍中者的生命。',0,[['幽靈斬','一道幽靈新月，穿透並定住敵人。'],['幽靈齊射','幽靈大砲朝瞄準處開火。'],['詛咒印記','用毒和鎖鍊詛咒你周圍的一切。']]],
trident:['海怪三叉戟','從海怪身上拔出來的，大海聽從持有者。',0,[['潮汐突刺','乘著湧浪往前突刺。'],['大漩渦','一個把敵人捲進來的漩渦。'],['海怪呼喚','瞄準處周圍的地面冒出觸手。']]],
titanfist:['泰坦之拳','活冰河做成的拳頭，取自冰霜泰坦。',0,[['冰河拳','一記會凍住敵人的重拳。打凍住的敵人會碎裂造成雙倍傷害。'],['冰山投擲','從地上拔起冰山丟出去，炸成冰碎片。'],['泰坦拍擊','兩道冰牆從瞄準處兩側夾擊。']]],
abyss:['深淵果實','深海的黑暗之心，只有利維坦帶著它。','深淵球：減速並吸取一點生命。',[['深水炸彈','丟下一顆沉入黑水的炸彈，從下方爆炸並把敵人拉下去。'],['海嘯','一道穿透並擊退敵人的巨浪。'],['利維坦升起','動畫大招：利維坦從你身後升起，砸向附近的一切。'],['漩渦','一個巨大漩渦把一切拉到中心壓碎。']]],
wolf:['狼果實','變成半狼。撲擊、嚎叫，變身成爪子更快又能回血的狼人。','爪擊：快速的大範圍抓擊。',[['撲擊','跳到最近的敵人身上撕咬。'],['嚎叫','可怕的嚎叫，打暈並削弱周圍的一切。'],['狼人化','變身成半狼 20 秒：爪子更快又能回血、速度 +30%、撲擊和嚎叫更強。']]],
dragon:['龍果實','最稀有的果實。噴火，並變身成飛越一切的巨龍。龍形態招式：甩尾、龍吼、龍之俯衝、末日煉獄；普通攻擊變成火球。','龍爪：沉重的燃燒抓擊。',[['火焰吐息','在前方噴火 1.4 秒。'],['翼風','拍動翅膀把前方的一切吹得老遠。'],['龍形態','播放動畫，然後變成巨龍 35 秒。可以飛、射火球，並得到 4 個新招式（V 是動畫大招），受到的傷害減少 30%。'],['龍之衝撞','四腳著地往前衝，抓爛路上的一切。']]],
bblaster:['藤壺爆破槍','藤壺船長的貝殼槍，每一槍都會爆炸。',0,[['貝殼爆裂','扇形發射三顆爆炸貝殼。'],['藤壺地雷','埋下一顆會爆三次的藤壺地雷。']]],
thornblade:['荊棘之刃','從荊棘背石魔的心臟長出來，砍過的地方會長出藤蔓。',0,[['藤鞭','大範圍揮出一條帶刺藤蔓。'],['荊棘斬','砍向地面：瞄準處長出一道荊棘牆。']]],
gcannon:['冰河大砲','把霜顎的冰凍吐息裝進大砲裡。',0,[['冰山砲','射出一座會碎成冰片的冰山。'],['冰霜散射','轟出扇形的巨大冰刺。']]],
khopesh:['法老鐮劍','奧茲拉的彎刀，砍中的人會帶著沙之王的詛咒。',0,[['沙之詛咒','瞄準處出現被詛咒的沙暴，削弱並減速裡面的一切。'],['墓穴斬','瞄準處升起沙之金字塔把它壓碎。']]],
gatling:['岩漿加特林','用岩漿守護者的盔甲做成，噴出一串熔岩子彈。',0,[['熔岩噴射','用熔岩掃射前方的一切。'],['熔岩彈幕','拋出五團熔岩，濺出燃燒的熔岩池。']]],
inkcannon:['墨汁大砲','裝滿海怪的墨汁，會讓敵人看不見並變慢。',0,[['墨汁爆擊','一大片墨汁讓敵人減速、變弱並暈眩。'],['觸手爆發','瞄準處周圍的地面冒出觸手。']]],
agreat:['雪崩巨劍','從冰霜泰坦背上砍下來的。巨大、緩慢、壓倒一切。',0,[['雪崩劈砍','一劈讓扇形冰刺往前衝。'],['冰河撞擊','兩道冰牆在瞄準處夾擊。']]],
aharpoon:['深淵魚叉','用鎖鍊連著利維坦牙齒的魚叉，會把東西拉過來。',0,[['錨射','一支沉重魚叉，穿透並把敵人釘在原地。'],['深淵鎖鍊','把附近所有敵人拉向你並打暈。']]],
jrepeater:['翡翠連弩','用翡翠石魔雕成，它的箭從不失手兩次。',0,[['翡翠齊射','扇形射出五支穿透翡翠箭。'],['翡翠彈跳','一支在 6 個敵人之間彈跳的翡翠箭。']]],
hdblade:['天龍之刃','天龍自己的牙鍛造成的刀，每一揮都有龍魂跟隨。',0,[['龍魂斬','甩出一道巨大的龍魂新月，穿透一切。'],['天雷','舉起刀：6 道雷電打在你周圍的敵人。'],['飛龍升天','跳上天空，揮刀砸下來。']]],
sfblade:['風暴羽刃','用風暴鵬的羽毛做成，輕如風、利如閃電。',0,[['羽毛風暴','丟出三根會飛回來的銳利羽毛。'],['雷霆俯衝','飛上去，再帶著強風俯衝到瞄準處。']]],
pflint:['幽靈燧發槍','幽靈提督的手槍，子彈能穿過任何東西。',0,[['幽靈齊射','射出四發穿透一切的幽靈子彈。'],['詛咒砲彈','一顆會爆炸並打暈敵人的幽靈砲彈。']]],
eclipse:['日蝕大砲','從雙子暗影那裡奪來的，發射純粹的黑暗。',0,[['日蝕光束','蓄力後射出一道長長的黑光。'],['黑太陽','一顆小黑太陽把敵人拉進來燒。']]],
voidreaver:['虛空收割者','尼克薩的刀，能在世界上砍出洞。',0,[['虛空斬','甩出一道紫色虛空新月，撕裂敵人。'],['裂隙步','穿過裂隙，出現在最近的敵人背後。'],['事件視界','打開一個把一切吸進去再崩塌的黑洞。']]],
ascended:['昇華之拳','精通所有流派的拳頭。把格鬥、潮汐掌、鐵拳、餘燼踢和雷步都練到熟練度 50 就能得到。','黃金刺拳：閃電般的快拳，每 3 下打出一次黃金衝擊波。',[['千擊','帶著殘影的連續快拳，打前方的一切 12 下。'],['裂天','一記上升的拳頭，向天空射出黃金光柱並把敵人打飛。'],['八門','連續使出八種流派：水、鐵、火、雷、荊棘、熔岩、冰，最後一記黃金拳。'],['昇華一擊','動畫大招：時間停止，你瞬間穿過附近每個敵人，然後它們同時爆炸。']]],
coralblade:['珊瑚暴君之刃','娜瑞莎女王的刀，用活珊瑚長成，每一揮都帶著潮水。',0,[['離岸衝刺','乘著浪往前衝，讓打中的一切變慢。'],['珊瑚爆裂','扇形射出穿透敵人的珊瑚碎片。']]],
palecannon:['蒼白王手砲','小到能拿在手上，卻可怕到讓人害怕的詛咒大砲。子彈能穿過任何東西。',0,[['幽靈彈幕','射出五發穿透一切的幽靈子彈。'],['國王砲彈','一顆巨大的詛咒砲彈，會爆炸並打暈敵人。']]],
starblade:['星鑄巨劍','由瑟拉芬用墜落的星星親手鍛造，海上最強的劍。',0,[['落星','丟出三顆會飛回來的旋轉星星。'],['天降俯衝','跳上天空，再砸向瞄準處。']]],
kitsune:['九尾狐果實','九尾狐的果實。狐火長槍、幻影衝刺與狐靈。戰鬥可以累積尾巴（會顯示在背上），有 3 條以上尾巴時按 T 變成巨大的靈狐。被動：可以在水上走。覺醒後解鎖宇宙九尾狐。','狐火爪（宇宙：星光爪）：3 段連擊，第 3 下爆出狐火（宇宙：小隕石）。',[['狐火長槍','往正前方射出一支穿透的藍色狐火長槍。'],['幻狐衝刺','化成幻影狐狸衝過敵人，路上噴出狐火柱。'],['狐靈連擊','九隻狐靈從你身上螺旋飛出，撞上敵人爆炸。'],['九尾封印','在瞄準處畫出巨大的發光封印，爆發成一座狐火塔。']]],
moonveil:['月紗武士刀','玉藻的刀，用月光鍛造，每一揮都留下星光。',0,[['新月','射出一道巨大的月光新月，切開一切。'],['星落衝刺','衝過敵人，在身後留下落下的星星。']]],
catfang:['天災之牙','從天災巨龍 Ignivar 身上扯下的牙，燃燒著黑色火焰。',0,[['黑焰新月','射出一道巨大的黑色火焰新月，穿過一切。'],['天災俯衝','跳上天空，再帶著爆發砸下來。']]],
phoenix:['鳳凰果實','傳說中的火鳥。燃燒的羽毛、治療的火焰，每 3 分鐘可以從失敗中重生一次。Lv 60 覺醒。','火焰爪：留下火痕的發光抓擊。',[['燃燒之羽','扇形丟出 9 根燃燒羽毛。'],['鳳凰俯衝','飛起來俯衝轟炸瞄準處，留下一片火海。'],['治癒之焰','一道金色火柱治療你和附近的朋友，並燒傷敵人。'],['太陽之翼','揮出一隻巨大火焰之翼，把敵人甩得老遠。']]],
infinity:['無限果實','⚜️ 神級 · 最強的果實。稱號：獵獸者。把空間彎成無盡的迴圈——不需要變身。對野獸傷害 +40%，對其他一切 +15%。','無盡鎖鍊：一條燃燒的金色鎖鍊鞭打敵人。每 3 下，鎖鍊會把目標整圈纏住再拉緊。',[['無盡回音','打開一個一直打擊的傳送門——每次回音只有上次的一半強——並射出把敵人拉進來的鎖鍊。'],['莫比烏斯緞帶','一條扭曲的無盡緞帶繞著你，星之碎片沿著它飛出去，再像迴力鏢一樣飛回來打第二次。'],['鏡之迴廊','打開一條鏡子隧道——8 個倒影丟出鎖鍊同時攻擊，然後鏡子碎成一片玻璃爆炸。'],['永恆之鐘','大招 · 動畫：時間停止，一座巨大的時鐘永遠轉動，無盡的鎖鍊鎖住世界——然後一切粉碎。']]],
limitless:['無限','👑 限管理員 · 沒有極限的格鬥風格。被動：無法觸及——一層閃爍的屏障在半空中擋下 45% 的攻擊，其餘傷害減半。','六眼連擊：令人眼花撩亂的 5 段連擊——第 5 下瞬移到敵人背後給予強力終結一擊。',[['蒼之引力','一顆藍色光球把附近所有敵人拉到同一點碾碎。'],['赫之斥力','在指尖蓄積紅色光球，射出一道往前撕裂的爆擊，把敵人轟過整個畫面。'],['紫之崩塌','動畫：藍色和紅色光球一起旋轉融合成紫色——一道巨大光束抹除一整排的一切，留下燃燒的溝壑。'],['無盡領域','大招 · 動畫：世界變成無盡的星空虛空。所有敵人凍結，然後一擊打掉它們一大截生命。']]]};
const ZH_FP={flame:[['燃燒之軀','近戰打你的敵人會著火'],['火爆脾氣','藥水回復量少 25%']],frost:[['冷血','不會被減速'],['易碎','受到的火焰傷害多 15%']],gale:[['輕盈步伐','移動速度 +12%'],['輕如羽毛','最大生命 −10%']],venom:[['毒血','不會中毒'],['腐蝕','藥水回復量少 25%']],quake:[['穩固','不會被拉動，受到的暈眩時間減半'],['沉重','衝刺冷卻時間長 40%']],storm:[['靜電','近戰打你的敵人有 10% 機率被電暈'],['躁動','脫離戰鬥時不會自動回血']],shadow:[['夜行者','衝刺會讓附近敵人跟丟你'],['怕光','在沉沙島傷害 −15%']],magma:[['熔岩核心','不會被燒傷，在餘燼火山傷害 +20%'],['沉石','你的船速度慢 20%']],bubble:[['彈性','15% 機率完全閃過一次攻擊'],['破掉','傷害 −10%']],bloom:[['光合作用','即使在戰鬥中也會慢慢回血'],['枯萎','受到的火焰傷害多 20%']],echo:[['聲納','菁英怪和埋藏的寶藏會顯示在小地圖上'],['吵鬧','敵人在更遠的地方就會注意到你']],dune:[['沙漠之子','在沉沙島傷害和速度 +20%'],['口渴','藥水回復量少 30%']],prism:[['燦爛','爆擊率 +10%'],['玻璃','最大生命 −15%']],orbit:[['重力井','你附近的敵人移動慢 25%'],['密實','移動速度 −10%']],chrono:[['加速','技能冷卻時間短 15%'],['借來的時間','最大生命 −20%']],celestial:[['星辰','經驗值 +20%'],['脆弱之星','受到的傷害多 10%']],abyss:[['深淵飢餓','回復造成傷害 2% 的生命'],['水壓','最大生命 −10%']],wolf:[['狂野速度','移動速度 +8%'],['狂野飢餓','藥水回復量少 20%']],dragon:[['龍鱗','受到的傷害少 10%'],['沉重之翼','衝刺冷卻時間長 25%']],kitsune:[['狐靈','移動速度 +6%'],['脆弱之靈','受到的傷害多 5%']],phoenix:[['重生','每 3 分鐘一次，被打倒時改成帶著一半生命復活'],['怕水','航海時受到的傷害多 10%']],infinity:[['獵獸者','對龍、狐、鳳凰和其他野獸傷害 +40% · 對其他一切 +15%'],['無需覺醒','無限果實沒有變身——它本來就是完整的']]};
const ZH_FLY={flame:['鳳凰飛行','乘著火焰之翼飛 8 秒，留下燃燒的軌跡。落地後重新充能。'],storm:['雷雲騎乘','騎著雷雲飛 8 秒，電擊下方的敵人。落地後重新充能。'],gale:['乘風滑翔','想飛多久就飛多久，最快的飛行。'],celestial:['星光之翼','乘著星光之翼想飛多久就飛多久。'],phoenix:['火焰之翼','乘著烈焰之翼飛 10 秒，一路落下火星。'],infinity:['星行','踩著星光行走 35 秒。']};
const ZH_PERKS={berserker:['狂戰士','生命低於 30% 時傷害 +25%'],firststrike:['先制攻擊','對沒受傷的敵人第一擊傷害 +50%'],executioner:['處刑者','對生命低於 25% 的敵人傷害 +30%'],combomaster:['連擊大師','每第 3 下普通攻擊傷害 +30%'],elementalist:['元素使','你的燃燒、中毒、冰凍、定身和暈眩持續時間 +30%'],thickskin:['厚皮','最大生命 +12%'],secondwind:['第二口氣','每場戰鬥一次，生命低於 20% 時回復 30%'],dodgemaster:['閃避大師','衝刺冷卻時間短 35%，閃避時間更長'],ironwill:['鋼鐵意志','你身上的燃燒、中毒、減速和暈眩時間減半'],vampire:['吸血鬼','回復造成傷害 3% 的生命'],treasure:['寶藏獵人','從敵人和木桶得到的金幣 +25%'],quicklearner:['快速學習','熟練度成長 +25%'],scholar:['學者','經驗值 +15%'],seadog:['老水手','船速快 15%，木桶給雙倍金幣'],lucky:['幸運','爆擊率 +5%，轉蛋機率更好']};
const ZH_PCAT={Offense:'攻擊',Defense:'防禦',Utility:'輔助'};
const ZH_TRINK={coconut:['黃金椰子','最大生命 +25'],lens:['隱士之鏡','能從更遠的地方看到埋藏寶藏的 X 記號'],scarf:['冰霜圍巾','受到的傷害少 5%'],compass:['沙漠羅盤','移動速度 +10%'],koi:['餘燼錦鯉','所有傷害 +5%'],sailor:['水手護符','你的船速度快 20%'],storm:['風暴護符','技能冷卻時間短 10%'],levscale:['利維坦之鱗','最大生命 +10%'],sharktooth:['鯊齒護符','在海上傷害 +10%'],skytrophy:['天龍獎盃','你通過天龍試煉的證明'],voidtrophy:['虛空裂隙獎盃','你關閉虛空裂隙的證明'],kittrophy:['月光神社獎盃','你勝過玉藻的證明']};
const ZH_MAT={shell:'螃蟹殼',gland:'吐毒腺',pelt:'狼皮',relic:'遺物碎片',obsidian:'黑曜石',letter:'給比約恩的信'};
const ZH_CAT={style:'格鬥風格',sword:'劍',gun:'槍',fruit:'果實'};
const ZH_RAR={common:'普通',rare:'稀有',legendary:'傳說',mythic:'神話',godly:'神級'};
function zhApply(){if(typeof ZH!=='function'||!ZH())return;
 for(const id in ZH_ITEMS){const it=ITEMS[id],z=ZH_ITEMS[id];if(!it)continue;it.name=z[0];it.desc=z[1];if(z[2]&&it.m1d)it.m1d=z[2];(z[3]||[]).forEach((s,i)=>{if(it.sk&&it.sk[i]){it.sk[i].n=s[0];it.sk[i].desc=s[1]}})}
 if(typeof FP!=='undefined')for(const id in ZH_FP)if(FP[id])FP[id]=ZH_FP[id];
 if(typeof FLY!=='undefined')for(const id in ZH_FLY)if(FLY[id]){FLY[id].n=ZH_FLY[id][0];FLY[id].desc=ZH_FLY[id][1]}
 if(typeof PERKS!=='undefined')for(const id in ZH_PERKS)if(PERKS[id]){PERKS[id][1]=ZH_PERKS[id][0];PERKS[id][2]=ZH_PERKS[id][1]}
 if(typeof TRINK!=='undefined')for(const id in ZH_TRINK)if(TRINK[id]){TRINK[id][0]=ZH_TRINK[id][0];TRINK[id][1]=ZH_TRINK[id][1]}
 if(typeof MAT!=='undefined')for(const id in ZH_MAT)if(MAT[id]!==undefined)MAT[id]=ZH_MAT[id];
 if(typeof CAT!=='undefined')for(const id in ZH_CAT)if(CAT[id]!==undefined)CAT[id]=ZH_CAT[id];
 for(const id in ZH_RAR)if(RAR[id])RAR[id].n=ZH_RAR[id];
 for(const k in ZH_PCAT)ZHD[k]=ZH_PCAT[k]}
zhApply();
/* skill names on the sky / ground switch (Infinity) */
if(typeof ZH==='function'&&ZH()){const SKN={'✦ Falling Echo':'✦ 墜落回音','✦ Starfall Ribbon':'✦ 星落緞帶','✦ Sky Mirrors':'✦ 天空之鏡','✦ Midnight Clock':'✦ 午夜之鐘','Endless Echo':'無盡回音','Möbius Ribbon':'莫比烏斯緞帶','Hall of Mirrors':'鏡之迴廊','Eternal Clock':'永恆之鐘'};Object.assign(ZHD,SKN)}
/* round 1: common pop-ups, bag/skill lines, daily reward */
if(typeof ZH==='function'&&ZH()){Object.assign(ZHD,{
 'Quest accepted':'已接取任務','Quest complete!':'任務完成！','Victory!':'勝利！','A fruit dropped!':'掉落了一顆果實！','Boss drop!':'頭目掉落！','New skill unlocked!':'解鎖新技能！','In combat':'戰鬥中','Immune':'免疫','Dodge':'閃避','Dodged!':'閃過了！','Stunned!':'暈眩！','No target':'沒有目標','No targets':'沒有目標','Not enough coins':'金幣不夠','Blocked':'擋住了','Blocked!':'擋住了！','Missed':'沒打中','Only guns and fruits work at sea':'在海上只能用槍和果實','Already transformed':'已經變身了','Potion bag filled':'藥水袋已裝滿','Storage upgraded!':'存放空間升級了！','Daily quest done!':'每日任務完成！','📅 All daily quests done!':'📅 每日任務全部完成！','A fruit has appeared next to you':'你旁邊出現了一顆果實','Open your bag (I) to eat it later':'打開背包（I）之後再吃','Equip it from your bag (I)':'到背包（I）裝備它','Switch to slot 4 and press Z, X, C':'切換到第 4 格並按 Z、X、C','Raid failed':'突襲失敗','RAID CLEARED!':'突襲完成！','Stage clear!':'關卡完成！','Wave 2':'第 2 波','Save code copied':'已複製存檔碼','Could not load the save':'無法讀取存檔','Phase 2 — new attacks incoming':'第 2 階段——新的攻擊來了','Summons minions!':'召喚手下！','Sandstorm!':'沙塵暴！','ENRAGED!':'暴怒！','FIGHT!':'開打！','Defeated!':'被打倒了！','You were defeated':'你被打倒了','Duel over':'決鬥結束','🏆 You won the duel!':'🏆 你贏得了決鬥！','Starts in 3 seconds':'3 秒後開始','Friend request sent':'已送出好友邀請','Already friends':'已經是好友了','Friend codes have 6 letters':'好友代碼是 6 個字','Trade request sent':'已送出交易邀請','Trade cancelled':'交易取消','🤝 Trade complete!':'🤝 交易完成！','Back to your own world':'回到你自己的世界','Your opponent left':'對手離開了','The dragon gate has opened…':'龍之門打開了……','Talk to Old Fisher Tam by the dock — he has a job for you':'去碼頭找老漁夫譚對話——他有工作要給你','Tip: tap the compass':'提示：點一下指南針','Choose which island it points to':'選擇它要指向哪一座島','Compass → story goal':'指南針 → 主線目標',
 'Coins':'金幣','Potions':'藥水','XP boost':'經驗加成','Half a level of XP':'半級的經驗值','Gacha ready + coins for a spin':'轉蛋可用 + 一次轉蛋的金幣','Dragon Scales':'龍鱗','Health':'生命','Damage':'傷害','Speed':'速度','Points':'點數',
 '+3 stat points — press P to spend them':'+3 能力點數——按 P 分配','+3 stat points and a perk point (U)':'+3 能力點數和 1 天賦點數（U）'});
 ZHR.push([/^Level up! Lv (\d+)$/,'升級了！Lv $1'],[/^You ate the (.+)!$/,'你吃下了$1！'],[/^Your (.+) is gone$/,'你的$1消失了'],[/^You rolled the (.+)!?$/,'你抽到了$1！'],[/^You got the (.+)!?$/,'你得到了$1！'],[/^Bought (.+)$/,'買了 $1'],[/^Stored (.+)$/,'存放了 $1'],[/^(.+) equipped$/,'已裝備 $1'],[/^(.+) defeated!$/,'打倒了 $1！'],[/^(.+) is enraged!$/,'$1 暴怒了！'],[/^You must be level (\d+)(.*)$/,'你必須達到等級 $1$2'],[/^Achievement: (.+)$/,'成就：$1'],[/^New friend: (.+)$/,'新好友：$1'],[/^Joined (.+)$/,'加入了 $1'],
  [/ · Base damage (\d+)/g,' · 基礎傷害 $1'],[/ · Mastery (\d+)\/100/g,' · 熟練度 $1/100'],[/ · Stun\b/g,' · 暈眩'],[/ · Freeze\b/g,' · 冰凍'],[/ · Burn\b/g,' · 燃燒'],[/ · Poison\b/g,' · 中毒'],[/ · Slow\b/g,' · 減速'],[/ · Root\b/g,' · 定身'],[/ · Knockback\b/g,' · 擊退'],[/ · Pierce\b/g,' · 穿透'],
  [/^Day (\d+) reward: (.+)$/,'第 $1 天獎勵：$2'],[/^\+?([\d,]+) coins$/,'$1 金幣'],[/^Learn it from the (.+) quest$/,'從「$1」任務學會'],[/^Phoenix Form recharging (.+)$/,'鳳凰形態充能中 $1'],[/^Next spin in (.+)$/,'下次轉蛋：$1'],[/^Mastery (\d+)\/100 · next move at (\d+)$/,'熟練度 $1/100 · 熟練度 $2 解鎖新招'])}
if(typeof ZH==='function'&&ZH()){Object.assign(ZHD,{'Eaten':'已吃','✔ Eaten':'✔ 已吃','Chill':'寒冷','every 3rd hit':'每第 3 下'});
 ZHR.push([/≈ (\d+) dmg every ([\d.]+)s/g,'≈ $1 傷害／每 $2 秒'],[/ · every 3rd hit ([\d.]+)×/g,' · 每第 3 下 $1×'],[/≈ (\d+) dmg over ([\d.]+)s/g,'≈ $1 傷害（持續 $2 秒）'],[/ · ([\d.]+)s cooldown/g,' · 冷卻 $1 秒'],[/ · Chill\b/g,' · 寒冷'],
  [/^Learn it from the (.+) quest line$/,'從「$1」任務線學會'],[/^(.+): (\d+) \/ (\d+) styles at mastery (\d+)/,'$1：$2 / $3 種風格熟練度達 $4'],[/^Ascended Fist$/,'昇華之拳'],
  [/^You have $/,'你有 '],[/^\. You earn one every 5 levels and one for each main boss you beat the first time\. Equipped: $/,'。每 5 級得到一點，第一次打倒每個主要頭目也會得到一點。已裝備：'],
  [/^Weather: (\w+)$/,'天氣：$1'],[/^A Dragon Fruit spawned on (.+)!$/,'一顆龍果實出現在 $1！'],[/^Achievement: (.+?) · \+([\d,]+) coins$/,'成就：$1 · +$2 金幣'],[/DRAGON FRUIT!\?/,'龍果實！？'])}
/* v94: cutscenes fully in 繁體中文 */
const ZH_BOSS={barnacle:['藤壺船長','棕櫚灣的恐怖'],thorn:['荊棘背石魔','迷霧森林之心'],yeti:['霜顎','冰封礁岩的野獸'],sandking:['沙之王奧茲拉','沉沙之主'],warden:['岩漿守護者','龍之門的看守者'],nerissa:['娜瑞莎女王','潮汐暴君 · 珊瑚王國'],paleking:['蒼白之王','幽靈群島之主'],seraphon:['星之泰坦瑟拉芬','最終頭目 · 天界尖塔的守護者'],bo:['拳手波','譚的老對練夥伴'],kai:['凱師父','水之道'],hilde:['鋼鐵希爾德','冰霜中鍛造'],rami:['拉米師父','太陽的試煉'],raiko:['雷光師父','風暴之眼'],ghostcap:['幽靈船長','被詛咒之鐘束縛'],kraken:['海怪克拉肯','世界頭目 · 深礁的恐怖'],titan:['冰霜泰坦','世界頭目 · 行走的冰河'],leviathan:['深淵利維坦','世界頭目 · 深淵之主'],jgolem:['翡翠石魔','突襲守衛 · 第 2 關'],tianlong:['天龍','突襲頭目 · 天空之主'],roc:['風暴鵬','世界頭目 · 暴風之翼'],admiral:['幽靈提督','世界頭目 · 沉沒艦隊的船長'],shade1:['本影','突襲守衛 · 雙子暗影'],shade2:['半影','突襲守衛 · 雙子暗影'],nyxar:['虛空之王尼克薩','突襲頭目 · 裂隙的統治者'],foxg1:['太陽守護者','突襲守衛 · 狐之守護者'],foxg2:['月亮守護者','突襲守衛 · 狐之守護者'],tamamo:['宇宙之狐玉藻','突襲頭目 · 夜空女王'],cataclysm:['天災 Ignivar','在灰燼深淵重生']};
if(typeof ZH==='function'&&ZH()){for(const k in ZH_BOSS)if(EN[k]){EN[k].n=ZH_BOSS[k][0];EN[k].title=ZH_BOSS[k][1]}
 if(typeof CS_NAMES!=='undefined'){CS_NAMES.lantern='燈籠怨靈';CS_NAMES.oni='月刃鬼'}
 Object.assign(ZHD,{
 'DRAGON SEA':'龍之海','Long ago, strange fruits washed up on the Sea of Isles…':'很久以前，奇怪的果實被沖上了群島之海……','Each fruit grants one power. Eat it, and it is yours.':'每顆果實都帶有一種力量。吃下它，力量就是你的。','But one fruit is stronger than all the rest…':'但有一顆果實比其他所有果實都強……','THE DRAGON FRUIT':'龍果實','Mythic · transform into a full dragon':'神話 · 變身成真正的巨龍','Reach level 40 and clear the Trial of the Sky Dragon…':'達到等級 40 並通過天龍試煉……','…to AWAKEN its true power':'……就能覺醒它真正的力量','The jade-and-gold eastern dragon':'翡翠與黃金的東方之龍','Ignivar, the Ember Dragon, rules these seas in fire.':'餘燼巨龍 Ignivar 用火焰統治著這片海。','YOUR GOAL':'你的目標','DEFEAT IGNIVAR':'打倒 Ignivar','But one fruit was made to hunt them all…':'但有一顆果實，生來就是為了獵殺牠們……','THE INFINITY FRUIT':'無限果實','Title · Beast Hunter':'稱號 · 獵獸者',
 '"A fruit sleeps beyond the edge of the map…"':'「有一顆果實，沉睡在地圖的盡頭……」','"Find my shrine, and the power of the Kitsune is yours."':'「找到我的神社，九尾狐的力量就是你的。」','"Find my shrine… my power still waits there."':'「找到我的神社……我的力量還在那裡等著。」','"You have grown strong, little captain."':'「你變強了，小船長。」','…the fruit of the nine-tailed fox.':'……九尾狐的果實。',
 'A cave no one has ever returned from':'一個從來沒有人活著回來的洞穴','A strange light fills the sky…':'奇異的光芒充滿天空……','Old sailors still tell a story…':'老水手們還在流傳一個故事……','whispered on quiet nights at sea':'在海上寧靜的夜裡低聲傳頌','Long before you set sail…':'早在你出航之前……','Lightning against starlight…':'閃電對上星光……','One final blow…':'最後一擊……','From the ashes…':'從灰燼之中……','…a flame that never dies':'……一團永不熄滅的火焰','Deep in the lava, Ignivar changes…':'在熔岩深處，Ignivar 正在改變……','Ignivar is not finished…':'Ignivar 還沒結束……','If it ever wakes… it could shatter the earth.':'如果牠醒來……大地可能會被撕裂。','Its waking would tear the sky apart.':'牠的甦醒會把天空撕成兩半。','He awaits your return… at level 70.':'牠在等你回來……在等級 70。','Reborn in the Ashen Maw':'在灰燼深淵重生','The wounded dragon rises one last time':'受傷的巨龍最後一次站起來','Reach Lv 55 to find it':'達到 Lv 55 去找到它','Kitsune Shrine · far to the southwest':'九尾狐神社 · 遙遠的西南方','The Kitsune Shrine · far to the southwest':'九尾狐神社 · 遙遠的西南方','The Kitsune has been watching you':'九尾狐一直在看著你','The Kitsune Fruit awaits…':'九尾狐果實在等著你……','The Cosmic Kitsune answers your call':'宇宙九尾狐回應了你的呼喚','The Cosmic Kitsune sleeps too.':'宇宙九尾狐也沉睡了。','The Awakened Dragon fell into a deep slumber.':'覺醒之龍陷入了深深的沉睡。','Lord of storm and jade fire':'風暴與翡翠之火的主宰','Queen of the night sky':'夜空女王','Press T (or tap 🔥) to become the Phoenix':'按 T（或點 🔥）變成鳳凰',
 'THE ASHEN MAW':'灰燼深淵','IGNIVAR, THE CATACLYSM':'天災 IGNIVAR','CATACLYSM DEFEATED':'天災被打倒了','THE AWAKENED DRAGON':'覺醒之龍','THE CLASH OF LEGENDS':'傳說之戰','THE COSMIC KITSUNE':'宇宙九尾狐','THE KITSUNE':'九尾狐','THE NINE-TAILED FOX':'九尾之狐','KITSUNE FRUIT AWAKENED':'九尾狐果實覺醒','THE PHOENIX AWAKENS':'鳳凰覺醒','THE PHOENIX IS REBORN!':'鳳凰重生了！','THE ETERNAL PHOENIX':'永恆鳳凰','PHOENIX FORM':'鳳凰形態','PHOENIX FORM UNLOCKED':'解鎖鳳凰形態','REBIRTH!':'重生！','SOLAR BARRAGE':'太陽彈幕','STAR SHOWER':'星之雨','SUPERNOVA':'超新星','THE BEAST KING':'野獸之王','THE ENDLESS CASTLE':'無盡城','TRIAL COMPLETE':'試煉完成','RAID CLEARED!':'突襲完成！','NEW AWAKENED SKILL':'新的覺醒技能','WOLF HYBRID':'狼人化','World boss defeated!':'打倒了世界頭目！','Boss drop!':'頭目掉落！','Cursed Cutlass!':'詛咒彎刀！','Tails':'尾巴',
 'TIME STOPS':'時間停止','ETERNAL CLOCK':'永恆之鐘','forever, and ever, and ever…':'永遠、永遠、永遠……','LOCKED IN TIME':'鎖在時間裡','INFINITY COLLAPSE':'無限崩塌','EVENT HORIZON':'事件視界','INFINITE BARRAGE':'無限彈幕','MIRROR INFINITY':'無限之鏡','ENDLESS ECHO':'無盡回音','MÖBIUS RIBBON':'莫比烏斯緞帶','HALL OF MIRRORS':'鏡之迴廊','✦ SKY · FALLING ECHO':'✦ 天空 · 墜落回音','✦ SKY · STARFALL RIBBON':'✦ 天空 · 星落緞帶','✦ SKY · SKY MIRRORS':'✦ 天空 · 天空之鏡','MIDNIGHT':'午夜',
 'AZURE PULL':'蒼之引力','AZURE SPIN':'蒼之迴旋','CRIMSON REPEL':'赫之斥力','VIOLET COLLAPSE':'紫之崩塌','VIOLET FUSION':'紫之融合','VIOLET FUSION!':'紫之融合！','VIOLET NOVA':'紫之新星','ENDLESS DOMAIN':'無盡領域','Nothing moves.':'一切靜止。','RED WRAP':'赫之迴環','DARK SPARK!':'黑閃！',
 '⚔️ Fair duel!':'⚔️ 公平決鬥！','Same health and damage for both players · no potions':'兩位玩家生命和傷害相同 · 不能喝藥水','No potions in duels!':'決鬥中不能喝藥水！','Watch out…':'小心……'});
 ZHR.push([/^⚔️ (.+) used (.+)!$/,'⚔️ $1 使用了 $2！'],[/^🚪 Room (\d+) \/ (\d+)$/,'🚪 第 $1 / $2 間'],[/^🏯 Room (\d+) \/ (\d+) · 🧪 (\d+) potions$/,'🏯 第 $1 / $2 間 · 🧪 $3 瓶藥水'],[/^✅ Room (\d+) cleared$/,'✅ 第 $1 間完成'],[/^\+([\d,]+) coins · next room in 5 seconds$/,'+$1 金幣 · 5 秒後進入下一間'],[/^(\d+) potions left this run$/,'這次還剩 $1 瓶藥水'],[/^No potions left this run!$/,'這次的藥水用完了！'])}
/* Spirit Blade + Endless Castle in 繁體中文 */
const ZH_SB={water:['水','流水波','漩渦之舞','瀑布擊','深淵之龍',['斬出一道流過敵人的寬闊水波。','揮刀旋轉 1.2 秒，像漩渦一樣斬開周圍一切。','跳到瞄準處，像瀑布一樣砸下來。','動畫：一條水龍盤繞在你身邊，然後撞向附近所有敵人。']],flame:['火','旭日斬','烈焰車輪','火焰猛虎','日暈之龍',['一道上升的火焰弧線，把敵人打飛。','在火焰車輪中往前翻滾，燒掉經過的一切。','前方爆發一道咆哮的火焰。','動畫：刀身化為日炎之環，然後爆發成一片火海。']],thunder:['雷','霹靂一閃','六連閃','熱雷','雷神一擊',['在雷鳴中消失，直線斬開路上的一切。','在附近敵人之間閃電般衝刺六次。','雷電打在你周圍的每個地方。','動畫：快到讓世界停止的一閃——然後所有敵人同時被擊中。']],wind:['風','疾風斬','塵旋風','淨化之風','風暴之牙',['扇形飛出三道風刃。','一道刀風龍捲往前衝。','一圈強風把一切從你身邊吹走。','動畫：巨大的風暴聚集在刀上，然後橫掃整個區域。']],mist:['霞','飄霞斬','遮蔽之雲','朧月','朧月鎮魂曲',['化為霧氣，從背後斬向最近的敵人。','一團霧氣把你藏起來 3 秒，同時斬向附近的敵人。','在月光霧氣中快速斬擊許多次。','動畫：濃霧與蒼白的月亮，然後無數斬擊同時落下。']]};
function zhSBN(k){return ZH()&&ZH_SB[k]?ZH_SB[k][0]:SB_EL[k].n}
function zhSpirit(){if(typeof ZH!=='function'||!ZH()||typeof sbEl!=='function')return;const e=sbEl(),z=ZH_SB[e],it=ITEMS.spiritblade;if(!z)return;it.name='靈刃';it.desc='通過無盡城得到。刀的顏色會隨著你的靈魂改變：在背包裡切換水、火、雷、風、霞，每種屬性都有自己的招式。';
 it.sk.forEach((s,i)=>{s.n=z[1+i];s.desc=z[5][i]});it.m1d=`${SB_EL[e].ic} ${z[0]}之刃：帶著屬性顏色、會留下軌跡的斬擊。`;for(const k in ZH_SB){const Z=ZH_SB[k];SB_EL[k].sk.forEach((s,i)=>{ZHD[s[0].toUpperCase()]=Z[1+i]})}}
if(typeof sbSetup==='function')sbSetup();
if(typeof ZH==='function'&&ZH()){NPC.csgate.n='城門守衛';NPC.csgate.line='一座漂浮在海水到不了的地方的城……裡面有八個惡鬼在等著。全部打倒，靈刃就是你的。';
 Object.assign(ZHD,{'The Endless Castle':'無盡城','Rewards':'獎勵','Enter the castle':'進入城中','Spirit Blade element':'靈刃屬性','Coins and Dragon Scales for every room · a fruit after rooms 4 and 8 · first full clear: the ⚔️ Spirit Blade and the title “Castle Breaker”':'每一間都給金幣和龍鱗 · 第 4 和第 8 間之後各給一顆果實 · 第一次全部通關：⚔️ 靈刃和稱號「破城者」','🏯 The Endless Castle':'🏯 無盡城','8 demons wait inside · 3 potions this run':'裡面有 8 個惡鬼 · 這次只有 3 瓶藥水','🏯 CASTLE CLEARED!':'🏯 通關無盡城！','🏯 The castle throws you out':'🏯 你被城趕了出去','Your Spirit Blade changed color':'你的靈刃改變了顏色','Keeper of a Thousand Lights':'千燈的守護者','Demon of the Upper Floor':'上層的惡鬼'});
 ZHR.push([/^8 bosses in a row · 3 potions per run · no leaving mid-run · best: (\d+) \/ 8(.*)$/,'連續 8 個頭目 · 每次 3 瓶藥水 · 中途不能離開 · 最佳紀錄：$1 / 8$2'],[/ · ✅ cleared$/,' · ✅ 已通關'],[/^(.) (\w+) element$/,(m,ic,n)=>ic+' '+(({Water:'水',Flame:'火',Thunder:'雷',Wind:'風',Mist:'霞'})[n]||n)+'屬性'],[/^(\d+) \/ (\d+) rooms · \+([\d,]+) coins · \+(\d+) Dragon Scales(.*)$/,'$1 / $2 間 · +$3 金幣 · +$4 龍鱗$5'],[/ · ⚔️ Spirit Blade!$/,' · ⚔️ 靈刃！'])}
if(typeof ZH==='function'&&ZH())for(const n of npcs)if(/^csgate/.test(n.id)){n.n=NPC.csgate.n;n.line=NPC.csgate.line}
/* v100 boss signature moves */
if(typeof ZH==='function'&&ZH()){Object.assign(ZHD,{'FULL BROADSIDE':'全艦齊射','THORN FIELD':'荊棘之原','BLIZZARD':'暴風雪','SAND TORNADO':'沙之龍捲','ERUPTION':'火山爆發','TIDAL PRISON':'潮汐牢籠','GHOST ARMY':'幽靈大軍','STARFALL':'星落','HEAVEN\'S JUDGMENT':'天堂審判','METEOR RAIN':'流星雨','RING OF RUIN':'毀滅之環','MAELSTROM':'大漩渦','GLACIER CRASH':'冰河崩落','ABYSSAL TIDE':'深淵之潮','THUNDER DIVE':'雷霆俯衝','GHOST FLEET':'幽靈艦隊','HEAVEN\'S STORM':'天之風暴','EVENT COLLAPSE':'視界崩塌','NINE-TAIL COMET':'九尾彗星','THOUSAND LIGHTS':'千燈','CRESCENT MOON SLASH':'新月斬','RAGE BURST':'狂怒爆發','Phase 2 — new attacks incoming':'第二階段 —— 新的攻擊要來了','Final phase — watch out for the ultimate!':'最終階段 —— 小心大招！','Final phase — everything gets faster':'最終階段 —— 一切都變快了'});
 ZHR.push([/^(.+) is enraged!$/,'$1 暴怒了！'],[/^(.+) is furious!$/,'$1 狂怒了！'])}
if(typeof ZH==='function'&&ZH())ZHR.push([/^(.+) — enraged$/,'$1 —— 暴怒'],[/^(.+) — furious$/,'$1 —— 狂怒'])
