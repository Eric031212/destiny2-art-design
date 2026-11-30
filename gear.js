/* Armour, rides, emblems and element icons.
   Names (en / zh-chs), flavor text and images come from Bungie's Destiny 2 manifest (DestinyInventoryItemDefinition,
   DestinyDamageTypeDefinition). Every image was looked at before it was described. */
window.SHOTS = "https://www.bungie.net/common/destiny2_content/screenshots/";
window.BICONS = "https://www.bungie.net/common/destiny2_content/icons/";

/* ---------- armour ---------- */
window.CLASSES = [
  { id: 0, c: "#e08a4a", n: { en: "Titan", zh: "泰坦" },
    intro: { en: "Titan armour is built from plates: big chest pieces, thick pauldrons, helmets like closed boxes. The silhouette gets wider at the shoulders, so even a quiet Titan reads as a wall.", zh: "泰坦护甲由板块构成：巨大的胸甲、厚重的护肩、像封闭盒子一样的头盔。剪影在肩部变宽，所以即使是安静的泰坦，读起来也像一堵墙。" } },
  { id: 1, c: "#7fd3ff", n: { en: "Hunter", zh: "猎人" },
    intro: { en: "Hunter armour is fitted and light: hoods, masks, wraps and straps, with a cloak as the class item. The body stays narrow, and the interest moves to the face, which is why so many Hunter exotics are helmets.", zh: "猎人护甲贴身而轻：兜帽、面罩、裹布与绑带，职业物品是一件斗篷。身体保持窄瘦，视觉重点移到了脸上，所以猎人的异域装备里有那么多头盔。" } },
  { id: 2, c: "#c9a7ff", n: { en: "Warlock", zh: "术士" },
    intro: { en: "Warlock armour hangs: long robes, coats that reach the ground, sleeves and gauntlets that glow with whatever power they channel. The shape is a tall vertical, and the hands are where the magic shows.", zh: "术士护甲是垂坠的：长袍、垂到地面的外套，以及随所引导的力量而发光的袖子与臂铠。形状是一个高高的竖直体，而双手是魔法显现的地方。" } }
];
window.ARMOUR = [
  { cls: 0, n: "Heart of Inmost Light", zh: "至纯光能护心甲", s: "502173648.jpg", f: { en: "On the cusp between life and light, between death and destruction.", zh: "置身生命与光能、死亡与毁灭的交叉点。" },
    read: { en: "A gold chest plate cracked with glowing blue lines. The power is drawn as if it is leaking through the armour, so the plate looks barely able to hold it.", zh: "一块金色胸甲，上面裂开发光的蓝色纹路。力量被画成仿佛正从护甲里渗出来，于是这块甲板看起来勉强才能压住它。" } },
  { cls: 0, n: "Hallowfire Heart", zh: "圣火护心甲", s: "458095282.jpg", f: { en: "\"You who seek the Forge: your journey will be long, but your destination is closer than you think.\" —Ouros", zh: "“寻找锻炉的人：你的旅程很长，但终点比想象的近。”——奥罗斯" },
    read: { en: "A steel chest piece shaped like a downward chevron, with a round medallion at its centre and a fire burning in a vent at the bottom. The Titan's body becomes a forge.", zh: "一块形如向下 V 字的钢制胸甲，中央是一枚圆形徽章，底部的通风口里燃着火。泰坦的身体变成了一座锻炉。" } },
  { cls: 0, n: "Cuirass of the Falling Star", zh: "陨星胸甲", s: "2321120637.jpg", f: { en: "The lightning from the farthest cloud strikes the hardest.", zh: "来自最远处云中的闪电的威力最为强大。" },
    read: { en: "An ivory breastplate with two brass discs like gauges on the chest. It looks like a piece of machinery as much as armour, built to be launched from the sky.", zh: "一块象牙色胸甲，胸前有两枚像仪表一样的黄铜圆盘。它看起来既是护甲，也是一台机器，生来就是要从天而降的。" } },
  { cls: 0, n: "Doom Fang Pauldron", zh: "毁灭之牙肩甲", s: "241462141.jpg", f: { en: "Nobody calls it that.", zh: "没人那么叫它。" },
    read: { en: "A dark purple shoulder and arm with two curved pink fangs rising from the pauldron. One asymmetric piece makes the whole Titan lopsided and aggressive.", zh: "一只深紫色的肩甲与手臂，护肩上翘起两根弯曲的粉色獠牙。一件不对称的装备，就让整个泰坦变得歪斜而具有攻击性。" } },
  { cls: 0, n: "One-Eyed Mask", zh: "独眼面具", s: "1249787553.jpg", f: { en: "An eye for an eye.", zh: "以眼还眼。" },
    read: { en: "A pale skull face under a red crest. The most readable helmet in the game: you know it is a threat from across a map.", zh: "红色顶冠下一张苍白的骷髅脸。这是游戏里最好认的头盔之一：隔着整张地图你都知道它是个威胁。" } },
  { cls: 0, n: "Precious Scars", zh: "珍贵伤痕", s: "1978467312.jpg", f: { en: "\"The Traveler has shown us that what was broken can be reformed, becoming better than it was before.\" —Commander Zavala", zh: "“旅行者告诉我们，哪怕是被破坏的东西，依然可以通过重铸变得比曾经还要完善。”——指挥官萨瓦拉" },
    read: { en: "A white helmet covered in cracks that have been filled with gold, like Japanese kintsugi. The flavor text explains the image: the repair is the beauty.", zh: "一顶布满裂纹的白色头盔，裂缝被金色填满，就像日本的金缮。风味文字解释了这个画面：修补本身就是美。" } },
  { cls: 0, n: "Helm of Saint-14", zh: "圣人14号的头盔", s: "106575079.jpg", f: { en: "\"He walked out into the demon light. But at the end he was brighter.\" —Paean to Saint-14", zh: "“他走进恶魔之光。但他最终变得更加明亮。”——圣14号的赞美诗" },
    read: { en: "A dark, smooth dome with a single thin line of light down the middle. Wearing it, you look like the legend himself; the simple shape is what makes it recognisable.", zh: "一个深色、光滑的圆顶，中间只有一道细细的光线。戴上它，你看起来就像那位传奇本人；正是这个简单的形状让它一眼可认。" } },
  { cls: 0, n: "Lion Rampant", zh: "猖獗雄狮", s: "53126581.jpg", f: { en: "All expect that you should rouse yourself, as did the former lions of your blood.", zh: "望你同祖上的英雄一般，唤醒内心的雄狮。" },
    read: { en: "Blue and white leg armour with heraldic colours, built around thrusters for longer flight. Heavy plates that are designed to leave the ground.", zh: "带有纹章色彩的蓝白腿甲，围绕推进器打造，让飞行更持久。这是一套被设计来离开地面的厚重板甲。" } },

  { cls: 1, n: "Celestial Nighthawk", zh: "星界夜鹰", s: "1321354573.jpg", f: { en: "Starlight is your guide. No vacuum will contain you.", zh: "星光指引着你。真空亦难将你吞噬。" },
    read: { en: "A gold mask shaped like a bird's face over a dark hood. One bright, symmetrical shape on the face turns the whole Hunter into a hunting bird.", zh: "深色兜帽上一张鸟脸形状的金色面具。脸上一个明亮而对称的形状，就把整个猎人变成了一只猎鸟。" } },
  { cls: 1, n: "Wormhusk Crown", zh: "虫骸头冠", s: "2600992433.jpg", f: { en: "We strive to know infinity, and sharpen our minds on the whetstone of the impossible.", zh: "我们力图了解无限，用不可能的磨刀石砥砺我们的思维。" },
    read: { en: "A gold helmet built from ridged, segmented plates, like a husk. It borrows the Hive's language of shells and chitin and turns it into a trophy.", zh: "一顶由带棱的分节甲片构成的金色头盔，像一层外壳。它借用了邪魔的外壳与甲壳语言，并把它变成了一件战利品。" } },
  { cls: 1, n: "Graviton Forfeit", zh: "失重引力子", s: "407148246.jpg", f: { en: "\"Doesn't matter how good you are—you stay out there too long, you're not coming back. Not the same way you left, anyway.\" —Tevis", zh: "“不管你多么出色，你在外面待太久就回不来了。即便回来了也不会再像你离开时那样了。”——泰维斯" },
    read: { en: "A black helmet whose face is a glowing magenta flame of Void light. The face is replaced by the power, so the Hunter reads as someone who has gone too far into the Void.", zh: "一顶黑色头盔，面部是一团发光的品红色虚空之焰。脸被力量取代，于是这个猎人读起来像是在虚空里走得太远的人。" } },
  { cls: 1, n: "Assassin's Cowl", zh: "刺客风帽", s: "2203146422.jpg", f: { en: "Now you see me. Now you don't.", zh: "吾入尔眼，汝命消散。" },
    read: { en: "A head covered by a glowing white lattice, like a net of light. It is almost not there: a helmet made of lines, which suits an exotic about vanishing.", zh: "头部被一层发光的白色网格覆盖，像一张光织成的网。它几乎不存在：一顶由线条构成的头盔，正适合一件关于消失的异域装备。" } },
  { cls: 1, n: "Mask of Bakris", zh: "巴克里斯面具", s: "508515818.jpg", f: { en: "\"I cast off my carapace to be reborn, just like our glorious Riis.\" —Atraks-1, Fallen Exo", zh: "“我褪去我的外壳，追求重生，正如我们荣耀的里斯。”——阿特拉克斯-1，堕落者Exo" },
    read: { en: "A pale mask with glowing blue eyes and a breathing apparatus, shaped like an Eliksni face. A Hunter wearing the face of the people they fight.", zh: "一张有发光蓝眼和呼吸装置的苍白面具，形状像埃里克斯尼人的脸。一个猎人戴着他们所对抗之民族的面孔。" } },
  { cls: 1, n: "Gyrfalcon's Hauberk", zh: "矛隼胸甲", s: "461841403.jpg", f: { en: "The higher your flight, the faster your dive.", zh: "飞得越高，俯冲得就越快。" },
    read: { en: "A teal fitted vest with a purple strap across the chest. No plates at all: Hunter chest armour is closer to clothing than to armour.", zh: "一件贴身的青绿色背心，胸前斜挎一条紫色绑带。完全没有甲板：猎人的胸甲更像衣服，而不是护甲。" } },
  { cls: 1, n: "Liar's Handshake", zh: "骗徒的握手", s: "2749457084.jpg", f: { en: "Look 'em in the eye.", zh: "直视他们的眼睛。" },
    read: { en: "One white armoured arm and glove, worn on a single side. Like a gunslinger's holster, the asymmetry is the attitude.", zh: "只戴在一侧的一只白色装甲手臂与手套。就像枪手的枪套，不对称本身就是一种态度。" } },
  { cls: 1, n: "Star-Eater Scales", zh: "噬星者之鳞", s: "1001356380.jpg", f: { en: "Feast on the sky. Gorge yourself until all starlight has been gnawed to black—then the cosmos will tremble with your roar.", zh: "空中的盛宴。大快朵颐，直到所有星光都黯淡下去——届时宇宙将随着你的怒吼而颤抖。" },
    read: { en: "Pale blue leg armour covered in scale-like plates, with spiky fins at the side. The armour of a dragon-hunter that has started to look like the dragon.", zh: "覆满鳞片状甲片的淡蓝色腿甲，侧面带着尖刺状的鳍。一个屠龙者的护甲，开始长得像龙本身。" } },

  { cls: 2, n: "Starfire Protocol", zh: "星火协议", s: "599049453.jpg", f: { en: "13.4 billion years ago, the first stars kindled out of darkness, seeding the future of all life.", zh: "134亿年前，第一批星辰在黑暗中被点燃，孕育着万物的未来。" },
    read: { en: "A long teal robe falling to the knees, with rows of gold chains across the chest. The classic Warlock silhouette: a tall, ceremonial vertical.", zh: "一件垂至膝下的青绿色长袍，胸前横着一排排金色链饰。经典的术士剪影：一个高高的、仪式感的竖直体。" } },
  { cls: 2, n: "Phoenix Protocol", zh: "凤凰法则", s: "3488362707.jpg", f: { en: "Do not grieve the dying star. Its death kindles newer life, and thus the wheel turns again.", zh: "莫为濒死的恒星悲伤，它的死会点燃新的生命，于是循环之轮再次起转。" },
    read: { en: "A red and gold robe with a long tail hanging down the front like feathers. The colours and the tail together say phoenix before you read the name.", zh: "一件红金相间的长袍，前方垂下一条像羽毛一样的长尾。颜色与长尾加在一起，在你读到名字之前就说出了“凤凰”。" } },
  { cls: 2, n: "Sunbracers", zh: "炎阳护腕", s: "950745251.jpg", f: { en: "\"When one can wield the fire of stars, what use is flesh and bone?\"", zh: "“当你能够挥舞星辰之火时，骨肉之躯又有何用呢？”" },
    read: { en: "A forearm that glows white-hot and orange from inside. The light is the design: the gauntlet is shown as a vessel for Solar fire.", zh: "一只从内部发出白热与橙色光芒的前臂。光就是设计：这只臂铠被呈现为盛装烈日之火的容器。" } },
  { cls: 2, n: "Ophidian Aspect", zh: "毒蛇面貌", s: "68357813.jpg", f: { en: "\"Have I the aspic in my lips?\"", zh: "“我的唇间是否有毒蛇？”" },
    read: { en: "Dark gauntlets with teal glowing coils wrapped around the arm like snakes. The name, the shape and the speed it gives all point the same way.", zh: "深色臂铠，青绿色的发光线圈像蛇一样缠绕手臂。名字、形状和它带来的速度，全都指向同一个方向。" } },
  { cls: 2, n: "Nezarec's Sin", zh: "奈扎雷克原罪", s: "925466716.jpg", f: { en: "\"He is that which is an end. And he shall rise again.\" —passage from Of Hated Nezarec, a pre-Golden Age text.", zh: "“他就是终结的化身。他终将再次降临。”——前黄金时代文字记录《被憎者奈扎雷克》选段。" },
    read: { en: "A dark helmet with two horns curving up and outward and a cold light at the brow. Horns on a Warlock push the class toward the dark and forbidden.", zh: "一顶深色头盔，两只角向上向外弯曲，眉心有一道冷光。长在术士头上的角，把这个职业推向黑暗与禁忌。" } },
  { cls: 2, n: "Skull of Dire Ahamkara", zh: "阿罕卡拉之颅", s: "1030017949.jpg", f: { en: "Reality is the finest flesh, oh bearer mine. And are you not…hungry?", zh: "我的宿主啊，现实是最美味的血肉。你是否感到……饥饿？" },
    read: { en: "A real dragon's skull worn as a helmet, bone-coloured with open jaws around the face. A trophy that might still be talking to you.", zh: "一颗真正的龙颅被当作头盔戴上，骨色，张开的上下颚包围着面部。一件可能仍在对你说话的战利品。" } },
  { cls: 2, n: "Crown of Tempests", zh: "风暴头冠", s: "925466718.jpg", f: { en: "Mighty are they of the stormcloud thrones, and quick to anger, but bounteous to those whom they love.", zh: "他们在暴风云的王座上是那么的雄伟而易怒，但对至爱之人却又慷慨大方。" },
    read: { en: "A dark cloth over the face and a crown of tall spikes standing up from the head. The face disappears; the crown alone says storm-king.", zh: "面部被深色布料遮住，头顶立起一圈高高的尖刺冠冕。脸消失了；单是冠冕就在说“风暴之王”。" } },
  { cls: 2, n: "Speaker's Sight", zh: "先知之视", s: "50291571.jpg", f: { en: "To its Speakers, the Traveler gives dreams, and little more.", zh: "旅行者将梦托给它的先知们，仅此而已。" },
    read: { en: "A smooth white mask with a red band across the eyes, the look of the Speaker who once led the City. A face with no expression, which is what a priest's mask is for.", zh: "一张光滑的白色面具，眼部横着一道红色，正是曾经领导城市的先知的样子。一张没有表情的脸，这正是祭司面具的用途。" } }
];

/* ---------- ships and sparrows ---------- */
window.RIDE_GROUPS = [
  { id: "people", c: "#e8c46a", n: { en: "Signature ships", zh: "人物的飞船" }, intro: { en: "Ships named after characters are portraits in another form. Each one takes a trait of its owner and turns it into a hull.", zh: "以角色命名的飞船是另一种形式的肖像。每一艘都把主人的一个特点变成了船体。" } },
  { id: "culture", c: "#9fbf6a", n: { en: "Ships of the cultures", zh: "各文明的飞船" }, intro: { en: "Like the weapons and the architecture, ships borrow the material of a culture: Awoken tendrils, Hive bone, Vex silver, Cabal bulk, Pyramid black.", zh: "和武器、建筑一样，飞船也借用文明的材质：觉醒者的触须、邪魔的骨、Vex 的银、卡巴尔的体量、金字塔的黑。" } },
  { id: "sparrow", c: "#7fd3ff", n: { en: "Sparrows", zh: "快雀" }, intro: { en: "Sparrows are seen from behind and low, for hours. Their design is all about the long, low line that says speed.", zh: "快雀是从后方、从低处被看几个小时的。它们的设计全在于那条低而长、代表速度的线。" } }
];
window.RIDES = [
  { g: "people", n: "Saint-14's Gray Pigeon", zh: "圣14号的灰鸽", s: "292872937.jpg", f: { en: "\"The name? Pigeons are the only birds left in the City sky. One of the many 'last things' we fight for.\" —Saint-14", zh: "“名字？鸽子是圣城天空中仅存的鸟了，是我们为之奋斗的‘仅存’之一。”——圣14号" },
    read: { en: "A grey and white ship with a checked pattern, named after Saint's beloved pigeons. A warrior's ship, painted in the colours of the City's humblest bird.", zh: "一艘带格纹的灰白飞船，以圣人心爱的鸽子命名。一艘战士的飞船，却漆着城市里最卑微的鸟的颜色。" } },
  { g: "people", n: "Zavala's Authority", zh: "萨瓦拉的权威", s: "806017499.jpg", f: { en: "When it moves, it's a ribbon of violet moonlight.", zh: "动起来时，它好似一缕紫罗兰色的月光。" },
    read: { en: "Clean white and silver panels with a violet engine glow. Orderly and polished, like the commander himself.", zh: "干净的白色与银色面板，配上紫色的引擎光。整齐而光洁，就像指挥官本人。" } },
  { g: "people", n: "Ikora's Resolve", zh: "艾可拉的解决办法", s: "292872940.jpg", f: { en: "\"I'd tell my younger self, 'There will be plenty of time to settle down. For now, enjoy the ride.'\" —Ikora Rey", zh: "“我对年轻的自己说，‘会有足够的时间安顿下来的。现在，享受旅途之乐吧。’”——艾可拉·蕾伊" },
    read: { en: "A weathered bronze hull with a long, thin needle at the nose. A scholar's ship that is all point and direction.", zh: "一个饱经风霜的青铜船体，船头是一根细长的针。一艘学者的飞船，全身都是尖端与方向。" } },
  { g: "people", n: "Sails of Osiris", zh: "奥斯里斯的船帆", s: "292872936.jpg", f: { en: "\"When eyes are clear, justice need not be blind.\" —Fractal Scrolls", zh: "“当你眼明心亮，正义也不会盲目。”——残形卷轴" },
    read: { en: "A flat, dark triangle trimmed in gold, like a sail or a pyramid seen from above. Osiris's Egyptian motifs, turned into a flying shape.", zh: "一个扁平、深色、镶着金边的三角形，像一面帆，或从上方看的金字塔。奥斯里斯的埃及纹样，变成了一个会飞的形状。" } },
  { g: "people", n: "Ada-1's Lone Wolf", zh: "艾达-1的孤狼", s: "2417017737.jpg", f: { en: "\"It's an old-fashioned oxymoron. There is no such thing. But, you must admit, there is something charming about old fashions…\" —Ada-1", zh: "“哪有老派的矛盾这种说法。但你不得不承认，老派也有迷人之处……”——艾达-1" },
    read: { en: "A black, heavy ship clustered with engines. Industrial and self-sufficient, the ride of someone who builds her own tools.", zh: "一艘黑色、厚重、挤满引擎的飞船。工业化而自给自足，是一个自己打造工具的人的座驾。" } },
  { g: "people", n: "Asher Mir's One-Way Ticket", zh: "阿什·米尔的单程票", s: "292872939.jpg", f: { en: "\"It is possible to mathematically predict the cadence of death and resurrection in every firefight, regardless of combatant composition.\" —Asher Mir", zh: "“在不考虑战斗人员组成的情况下，可以量化每场火拼的死亡与复活间隔。”——阿什·米尔" },
    read: { en: "A small, odd craft with round pods hanging from it. It looks like an experiment rather than a vehicle, which suits the cranky scientist who flies it.", zh: "一艘小而古怪的飞行器，下面挂着圆形吊舱。它看起来更像一个实验而不是一台交通工具，正适合驾驶它的那位暴躁科学家。" } },
  { g: "culture", n: "Reefborn Warbird", zh: "暗礁后裔战鸟", s: "2950966011.jpg", f: { en: "\"Fly to the end of existence… and then come back to me.\" —Queen Mara Sov", zh: "“翱翔至现实的尽头…然后再回来找我。”——玛拉·索维女王" },
    read: { en: "A dark hull with blue lights and long trailing tendrils. Awoken design is elegant and slightly alien, never quite mechanical.", zh: "一个带蓝色光点和长长拖曳触须的深色船体。觉醒者的设计优雅而略带异质感，从不完全是机械的。" } },
  { g: "culture", n: "Karve of the Worm", zh: "蠕虫卡夫", s: "3671448995.jpg", f: { en: "\"Is it us who wield paracausal forces… or the other way round?\" —Osiris", zh: "“是我们在利用超因果之力…还是反过来？”——奥斯里斯" },
    read: { en: "A thin black ship of spikes and blades, all points outward. The Hive's grammar of needles, at the size of a ship.", zh: "一艘由尖刺与刀刃构成的纤细黑色飞船，所有尖端都朝外。邪魔的针刺语法，放大到了飞船的尺寸。" } },
  { g: "culture", n: "Critical Vexception", zh: "Vex异常", s: "3897808802.jpg", f: { en: "If good code returns an error, is the code wrong, or has reality changed?", zh: "如果良好的代码出错，是代码有问题，还是现实发生了改变？" },
    read: { en: "Polished silver with sharp, repeated blades. Clean, cold and modular: Vex shapes are copied, not grown.", zh: "抛光的银色，配上锋利而重复的刀片。干净、冰冷、模块化：Vex 的形状是复制出来的，而不是生长出来的。" } },
  { g: "culture", n: "Grand Praetor", zh: "大执政官", s: "949138466.jpg", f: { en: "Compleat the worlds you leave behind.", zh: "完善你所遗存的每一个世界。" },
    read: { en: "A big white crescent with red trim, thick and curved. Cabal design is about mass and imperial ceremony, even in the air.", zh: "一个带红色饰边、厚实弯曲的白色新月。卡巴尔的设计关乎体量与帝国仪式感，即使在空中也是如此。" } },
  { g: "culture", n: "Pyramidic Vessel", zh: "金字塔之舰", s: "1289092817.jpg", f: { en: "\"We are your Salvation.\"", zh: "“我们是你的救赎。”" },
    read: { en: "A flat black wedge, almost featureless. The Pyramid ships' shape at small scale: the less detail, the more it feels like the Darkness.", zh: "一个扁平的黑色楔形，几乎没有任何特征。缩小版的金字塔舰船形状：细节越少，越像暗影。" } },
  { g: "culture", n: "Decollated Dread", zh: "分割恐惧", s: "1305141227.jpg", f: { en: "A terror that holds a marvelous appetite to devour the extraordinary.", zh: "恐怖的氛围渴望着吞食大量的非凡之物。" },
    read: { en: "A rounded purple pod with dark claws, like a creature curled up. The Witness's Dread are organic and wrong, and the ship looks alive.", zh: "一个带深色爪子的圆形紫色吊舱，像一只蜷缩的生物。见证者的恐惧军团是有机而扭曲的，这艘飞船看起来像活的。" } },
  { g: "culture", n: "Daemonflight", zh: "恶魔之翼", s: "48058297.jpg", f: { en: "The most fearsome of screams.", zh: "最可怕的尖叫。" },
    read: { en: "Deep red, with spiked wings flaring out in every direction. Pure threat: red plus points is the oldest recipe for danger.", zh: "深红色，带刺的翅膀向四面八方张开。纯粹的威胁：红色加尖角是最古老的危险配方。" } },
  { g: "culture", n: "Unfinal Shapes", zh: "未终形态", s: "460688465.jpg", f: { en: "\"Mine is not a final shape. She showed me that.\" –Eris Morn", zh: "“我的那个不是最终形态。她为我展示过。”——埃里斯·摩恩" },
    read: { en: "A sleek black jet with sharp wings and small points of light. Darkness technology, but in a shape that still feels like a Guardian's ship.", zh: "一架线条流畅、机翼锋利、点缀着小光点的黑色喷气机。暗影的科技，却仍是一个让人觉得属于守护者的形状。" } },
  { g: "sparrow", n: "Gjallarswift", zh: "加拉尔迅驰", s: "983635618.jpg", f: { en: "Destruction in motion stays in motion.", zh: "运动中的破坏不会停止运动。" },
    read: { en: "Gold, white and grey, with a wolf's head and swept-back wings: the look of the Gjallarhorn rocket launcher, turned into a racer.", zh: "金、白与灰，带着狼头和后掠的翅膀：加拉尔号角火箭筒的造型，被改成了一台赛车。" } },
  { g: "sparrow", n: "Ruination", zh: "毁灭", s: "808779764.jpg", f: { en: "Ride the waves of ruin.", zh: "乘着毁灭的波浪。" },
    read: { en: "A long white blade like a spear, with dark fins at the back. Almost all line: the longest, thinnest shape a sparrow can be.", zh: "一把像长矛一样的白色长刃，尾部是深色的鳍。几乎全是线条：一台快雀所能有的最长、最细的形状。" } },
  { g: "sparrow", n: "BrayTech DREAM9", zh: "布瑞科技梦想9", s: "258623688.jpg", f: { en: "\"Heh, well, I was startin' to get a little stircrazy on Mars… so I figured, hey, why not start a project?\" —Ana Bray", zh: "“好吧，我在火星已经闷到有点快抓狂了……所以我突然想啊，为什么不启动一个项目呢？”——阿娜·布雷" },
    read: { en: "White Braytech panels with round hover discs. Clean, rounded industrial design, the same language as the Braytech labs on Europa.", zh: "白色的布瑞科技面板，配圆形悬浮盘。干净、圆润的工业设计，与木卫二上布瑞科技实验室的语言相同。" } },
  { g: "sparrow", n: "Vexolution", zh: "Vex方案", s: "1862496454.jpg", f: { en: "Compare the data. Choose what to keep, and what to discard.", zh: "比较数据。选择保留与弃置的信息。" },
    read: { en: "Silver and grey with long blades stretching forward and a red Vex eye. A Vex body taken apart and put back together as a vehicle.", zh: "银灰色，长长的刀片向前伸出，还有一只红色的 Vex 眼睛。一个 Vex 的身体被拆开，又重新拼成了一台载具。" } },
  { g: "sparrow", n: "Lucent Seeker", zh: "光明探寻者", s: "1522633037.jpg", f: { en: "Guaranteed not to explode… most of the time.", zh: "大多数时候…保证不会爆炸。" },
    read: { en: "A fat blue-purple body with a glowing eye at the front and fins at the back, a Hive Lucent shape. Rounded rather than spiky, so it reads as playful.", zh: "一个胖乎乎的蓝紫色身体，前端是一只发光的眼睛，后面是鳍，是邪魔光明族的造型。它圆润而不尖锐，所以读起来很俏皮。" } },
  { g: "sparrow", n: "Ossein Earthcarver", zh: "骨胶裂地", s: "528682407.jpg", f: { en: "Carve your path through flesh and steel.", zh: "在血肉和钢铁中开辟你的道路。" },
    read: { en: "A long body of bone with a skull-like front and ragged dark edges. Hive bone, stretched into a racing line.", zh: "一个由骨头构成的长身体，前端像头骨，边缘是参差的深色。邪魔的骨头，被拉成了一条竞速的线。" } },
  { g: "sparrow", n: "Imperial Incubator", zh: "帝国孵化器", s: "1703585228.jpg", f: { en: "The story began long before their arrival.", zh: "故事在他们到来前早已开始。" },
    read: { en: "A white and gold hull with a patterned surface and dark trim. Ornament on a racing shape: luxury that still wants to go fast.", zh: "一个带花纹表面和深色饰边的白金船体。竞速造型上的装饰：一种仍然想要跑得飞快的奢华。" } },
  { g: "sparrow", n: "Hard Light Cycle", zh: "强光循环", s: "1439378678.jpg", f: { en: "Polyphasic inertial manipulation platform. Equipped for myriad traversal applications.", zh: "多相惯性操控平台。配备以用于多种穿行方式。" },
    read: { en: "A grey, minimal body like a motorcycle with its wheels taken off, with small teal lights. The plainest sparrow here, and the most believable as real engineering.", zh: "一个灰色、极简的身体，像拆掉轮子的摩托车，带着小小的青色灯光。这里最朴素的一台快雀，也最像真实的工程设计。" } }
];

/* ---------- emblems: a 474 × 96 pixel canvas ---------- */
window.EMBLEMS = [
  { n: "The Pyramidion", zh: "金字塔", s: "7fc1208b03c439eef305a0ad31fb63de.jpg", read: { en: "A grey grid of rectangles and one white Vex ring. Quiet in the middle, so a name sits on it easily.", zh: "灰色的矩形网格与一枚白色的 Vex 圆环。中段很安静，名字很容易放上去。" } },
  { n: "A Broken Throne", zh: "破裂王座", s: "377259f6013280ab6b278fa67b039e12.jpg", read: { en: "A white splintered crown on black, with sickly green growth on the right. All the colour is pushed away from the text.", zh: "黑底上一顶白色碎裂的王冠，右侧是病态的绿色生长物。所有颜色都被推离了文字区域。" } },
  { n: "Spectral Carapace", zh: "鬼灵甲壳", s: "7e47867ab65a9967cc20f29c2aabe4ed.jpg", read: { en: "One violet field with a web-like icon. A single colour and almost no detail: the calmest kind of emblem.", zh: "一片紫色的底，配一个蛛网状的图标。单一颜色、几乎没有细节：最安静的一类徽章。" } },
  { n: "Vermillion Defender", zh: "朱红卫士", s: "30d15fbfe936f5f3bf5c8edcf76f5baf.jpg", read: { en: "A red shield on the left and a big red phoenix wing on the right, with a dark band between them for the name.", zh: "左边一面红色盾牌，右边一只巨大的红色凤凰翅膀，中间留出一条深色带子放名字。" } },
  { n: "Paracausal Path", zh: "超因果之道", s: "b65919feacc0bd4816645f81d3797f27.jpg", read: { en: "Triangles and lines across a starfield, warm on the left and cool on the right. It reads left to right, like a journey.", zh: "星空上的三角形与线条，左暖右冷。它从左往右读，像一段旅程。" } },
  { n: "Twisted Space", zh: "扭曲空间", s: "c96a0a1285594660d72265b502940e87.jpg", read: { en: "A maze-like icon and big soft teal and dark curves. Large flat shapes, almost a poster.", zh: "迷宫般的图标，配上大片柔和的青色与深色曲线。大块平面形状，几乎像一张海报。" } },
  { n: "Golden Relief", zh: "黄金浮雕", s: "19a716d952458ee32265ee88c42a1c5e.jpg", read: { en: "Gold spirals on grey stone. Metal and stone instead of a picture: the emblem as a material sample.", zh: "灰色石头上的金色螺旋。用金属与石头代替图画：把徽章当作一块材质样本。" } },
  { n: "Ergosphere", zh: "能层", s: "f4db2825bf1c3d2afd3fe3436533e377.jpg", read: { en: "A black hole drawn as a white diagram on black, with a grid bending around it. A science illustration as decoration.", zh: "黑底上用白色图解画出的黑洞，周围是弯曲的网格。把科学插图当作装饰。" } },
  { n: "Gnarled Tendrils", zh: "扭曲触须", s: "0f8eeacb8a75c59040b41a0391d6aa8a.jpg", read: { en: "A round compass-like icon, then one black tendril curling across a dusky pink sky. One line carries the whole banner.", zh: "一个圆形罗盘状图标，然后一条黑色触须横穿暮粉色的天空。一条线撑起了整条横幅。" } },
  { n: "Knights of Old", zh: "老派骑士", s: "2d9adcdc7a11aa884701f8c73617f368.jpg", read: { en: "A pink-mauve field with radiating lines and a raised sword figure on the right, like an old engraving.", zh: "淡紫粉色的底，放射状的线条，右侧是一个举剑的人像，像一幅老版画。" } },
  { n: "Savathûn's Song", zh: "萨瓦图恩之歌", s: "175d9dca4e2a347c671f83ab5d20e3af.jpg", read: { en: "A teal icon on dark blue, and a huge blue-violet flower blooming on the right. Beautiful and slightly unsettling, like the Witch Queen.", zh: "深蓝底上的青色图标，右侧盛开着一朵巨大的蓝紫色花。美丽而略带不安，就像邪姬本人。" } },
  { n: "Feral Heart", zh: "野性之心", s: "2c86c80762802e1e029f67cd50912b81.jpg", read: { en: "Purple with gold candles and a skyline of melting wax. Warm points of light on a dark field pull the eye to the right.", zh: "紫色的底，金色的蜡烛和一排融化蜡烛般的天际线。暗底上温暖的光点，把视线拉向右边。" } },
  { n: "Brass Motif", zh: "黄铜纹样", s: "a50c77e719357deedb9cd403f70c1b45.jpg", read: { en: "A brass sun and a sine wave running across dark stripes. Rhythm instead of an image: the emblem as a line of music.", zh: "一个黄铜色的太阳，一条正弦波穿过深色条纹。用节奏代替图像：把徽章当作一行音乐。" } },
  { n: "Golden Age", zh: "黄金时代", s: "09c1bd7177b1c035739e30ba206f8b75.jpg", read: { en: "Gold lines and an angular logo on black, art-deco style. Pure graphic design, the optimism of the Golden Age as a brand.", zh: "黑底上的金色线条与棱角分明的标志，装饰艺术风格。纯粹的平面设计，把黄金时代的乐观变成了一个品牌。" } },
  { n: "Planetaria", zh: "群星天象", s: "6b3bd5c4d57f0ad57064efd0e5d2670a.jpg", read: { en: "A purple-to-dark burst of light lines converging on a small white ship at the right. Strong perspective makes the banner move.", zh: "从紫色到暗色的光线爆发，汇聚到右侧一艘小小的白色飞船上。强烈的透视让横幅动了起来。" } },
  { n: "Praetorian", zh: "禁卫军", s: "3feb73a5a2b25650b44cb4ba078f2de8.jpg", read: { en: "A pale crest on dark blue-green, with thin orbital lines and a faint planet. Restrained and technical.", zh: "深蓝绿底上一个浅色徽记，配上细细的轨道线和一颗模糊的星球。克制而技术化。" } },
  { n: "Colosseum Blaze", zh: "斗兽烈焰", s: "fc4a19b3ce08a80a12c10f193a32df9b.jpg", read: { en: "An orange sunset with a warrior silhouette against a huge sun. The one emblem here with a full scene, read like a film still.", zh: "橙色的日落，一个战士的剪影映在巨大的太阳前。这里唯一画了完整场景的徽章，读起来像一帧电影画面。" } },
  { n: "Lunar Memoriam", zh: "月球纪念碑", s: "e9338350d2f66b4a4a81271d56a17fa6.jpg", read: { en: "A striped moon on the left, then a colour gradient from warm to deep blue. The whole banner is a sunset with no landscape.", zh: "左边一轮条纹状的月亮，然后是从暖色到深蓝的渐变。整条横幅就是一场没有风景的日落。" } },
  { n: "A Sibyl's Dreams", zh: "魔女之梦", s: "e7f00ab9bf2a5275dcd2d9b1e9efe84c.jpg", read: { en: "A white four-petalled icon, then dark blue smoke. Soft, blurred forms that feel like a dream.", zh: "一个白色的四瓣图标，然后是深蓝色的烟雾。柔和、模糊的形体，像一场梦。" } },
  { n: "Wish-Granter", zh: "满愿者", s: "379b5ffb07b84d7530e1c6e344c71d3d.jpg", read: { en: "One bright star on a deep blue sky with faint constellation lines. As simple as an emblem gets, and it still tells a story.", zh: "深蓝天空中一颗明亮的星，配上淡淡的星座连线。简单到了极点，却仍然在讲一个故事。" } }
];

/* ---------- element icons ---------- */
window.ELEMS = [
  { n: "Kinetic", zh: "动能", i: "kinetic_trans.png", c: "#e8e3d4", read: { en: "A spiky starburst with a dot in the middle: the shape of an impact. No colour, because it is plain force.", zh: "中间带一个点的尖刺星爆：一次撞击的形状。没有颜色，因为它只是单纯的力量。" } },
  { n: "Solar", zh: "烈日", i: "thermal_trans.png", c: "#f2721b", read: { en: "A flame, with a smaller drop of fire inside it. Soft curves rising to a point: warm and alive.", zh: "一团火焰，里面还有一滴更小的火。柔和的曲线升向一个尖端：温暖而有生命。" } },
  { n: "Arc", zh: "电弧", i: "arc_trans.png", c: "#85c5ec", read: { en: "A pinwheel of jagged blades around a small diamond. Irregular, spinning and sharp, like electricity that will not sit still.", zh: "围绕一颗小菱形的参差刀片风车。不规则、旋转而锋利，就像一刻也停不下来的电流。" } },
  { n: "Void", zh: "虚空", i: "void_trans.png", c: "#b184c5", read: { en: "Rings spiralling into a hole at the centre. Everything points inward, which is what the Void does.", zh: "螺旋卷入中心空洞的圆环。一切都指向内部，这正是虚空的作用。" } },
  { n: "Stasis", zh: "冰影", i: "stasis-white-96x96.png", c: "#4d88ff", read: { en: "Two crystal shards, cut flat with hard edges. The first Darkness power is drawn as something frozen and faceted.", zh: "两片晶体碎片，平整切割、边缘坚硬。第一种暗影之力被画成冻结而多面的东西。" } },
  { n: "Strand", zh: "缚丝", i: "strand-white-185x185.png", c: "#35e366", read: { en: "A single thread looped into a knot. It is the only icon drawn as one continuous line, because Strand is about connection.", zh: "一根线绕成一个结。它是唯一用一条连续线条画成的图标，因为缚丝关乎连接。" } }
];
