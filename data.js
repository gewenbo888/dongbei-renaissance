// ===== Dongbei Renaissance — original analytical content =====

// ===== Migration & history timeline =====
window.HISTORY = [
  {
    id: "qing-ban", en: "Qing exclusion (1644-1860)", zh: "清初封禁（1644—1860）",
    en_desc: "The Manchu rulers fenced off their ancestral homeland with the willow palisade (柳条边). Han migration was illegal. The Northeast remained sparsely settled for two centuries — a deliberate strategic reserve.",
    zh_desc: "满清以柳条边将其'龙兴之地'圈封。汉人移民为禁。两百年间东北人烟稀少——这是一处刻意保留的战略后方。"
  },
  {
    id: "chuangguandong", en: "Chuǎng Guāndōng 闯关东 (1860-1949)", zh: "闯关东（1860—1949）",
    en_desc: "The largest internal migration in Chinese history. Roughly 30 million Han peasants — overwhelmingly from Shandong and Hebei — pushed north over Shanhaiguan into the empty frontier. Famine, banditry, and Russian railway-building all drove the move. The region's blunt, fast, frontier voice begins here.",
    zh_desc: "中国史上规模最大的内部迁移。约 3000 万山东、河北贫农翻山海关，进入空旷的边疆。饥荒、匪患与俄人筑路皆是推力。该地区直率、迅捷、边疆式的语言风格自此开端。"
  },
  {
    id: "russian-railway", en: "Russian Chinese Eastern Railway (1898-1935)", zh: "中东铁路 / 俄国东清铁路（1898—1935）",
    en_desc: "Russia's lease on the Liaodong Peninsula and its construction of the CER seeded Harbin as a half-Russian city — Orthodox cathedrals, Art Nouveau facades, vodka, rye bread. After the 1917 revolution, 100,000 White Russian refugees gave it a second European layer.",
    zh_desc: "俄国租借辽东并修建中东铁路，使哈尔滨半为俄城——东正教堂、新艺术建筑、伏特加、黑面包。1917 年革命后，十万白俄难民为之添了第二层欧洲色彩。"
  },
  {
    id: "japanese-manchukuo", en: "Japanese Manchukuo (1932-1945)", zh: "日本殖民满洲国（1932—1945）",
    en_desc: "Japan turned the Northeast into a colonial industrial laboratory: steel mills at Anshan, the Showa Steel Works, hydroelectric dams, the South Manchuria Railway, planned cities at Changchun (Xinjing) and Dalian. Brutal occupation, but also the substrate of the post-1949 industrial base.",
    zh_desc: "日本将东北转化为殖民工业实验室：鞍山钢铁、昭和制钢所、水电坝、南满铁道、长春（新京）与大连的规划城市。占领残酷，但也成为 1949 年后工业基地的基底。"
  },
  {
    id: "soviet-aid", en: "Soviet aid · 156 projects (1949-1959)", zh: "苏联援助 · 156 项工程（1949—1959）",
    en_desc: "Half of the early PRC's 156 Soviet-aided industrial projects were sited in the Northeast — leveraging the existing Japanese infrastructure. The First Auto Works, Anshan Iron & Steel, the Daqing oilfield. The region became the proletarian heartland and the engineering template for the rest of China.",
    zh_desc: "新中国 156 项苏援工业项目，半数选址东北——以利用既有日资基础设施。一汽、鞍钢、大庆油田。该地区成为无产阶级核心，并为全国其余地区提供工程范本。"
  },
  {
    id: "danwei-peak", en: "Danwei peak (1960s-1980s)", zh: "单位时代鼎盛（1960—1980 年代）",
    en_desc: "The work-unit (单位) was a city within a city. A factory provided housing, a clinic, a kindergarten, a cinema, sports teams, ash from the boilers in winter. Three generations could grow up inside one compound. This is the world the Renaissance later mourns and parodies.",
    zh_desc: "单位是城中之城。工厂供应住房、医院、幼儿园、电影院、球队，冬天还有锅炉炉灰。一家三代可在一个大院中长大。这是后来'文艺复兴'追念与戏谑的世界。"
  },
  {
    id: "guoqi-gaige", en: "SOE reform & layoffs (1992-2002)", zh: "国企改革与下岗潮（1992—2002）",
    en_desc: "Coastal market reform reached the Northeast last. State-owned enterprises were restructured; an estimated 30 million workers nationwide were laid off (下岗), with the Northeast bearing a disproportionate share. The danwei dissolved within a decade. The wound that the Renaissance keeps re-opening starts here.",
    zh_desc: "沿海市场改革最后波及东北。国企重组；全国约 3000 万工人下岗，东北承担超出比例的份额。单位在十年内瓦解。文艺复兴反复揭开的伤口从此开始。"
  },
  {
    id: "outflow", en: "Population outflow (2000s-)", zh: "人口外流（2000 年代起）",
    en_desc: "Heilongjiang, Jilin and Liaoning are the three Chinese provinces with the steepest demographic decline. Working-age population moved south to Beijing, Tianjin, Yangtze Delta, Pearl River Delta. The cities that remained became older, colder, and quieter — the perfect setting for a cinema of memory.",
    zh_desc: "黑龙江、吉林、辽宁是中国人口下降最陡的三省。劳动适龄人口南迁至京津、长三角、珠三角。剩下的城市更老、更冷、更安静——成为追忆电影的完美场景。"
  },
  {
    id: "renaissance", en: "Renaissance · ~2017+", zh: "文艺复兴 · 约 2017 年起",
    en_desc: "Short-video platforms, livestreaming, indie film festivals, and a wave of working-class novelists turned the Northeast into the most expressive region in Chinese internet culture. The local dialect, the frozen industrial backdrop, the dark humor — all became national vocabulary almost overnight.",
    zh_desc: "短视频平台、直播、独立电影节，以及一波工人阶级出身的小说家，使东北成为中国互联网文化中最具表现力的地区。方言、冰封的工业背景、黑色幽默——几乎一夜之间成为全国词汇。"
  }
];

// ===== Cities (lat lng style → SVG x,y in 0..600 × 0..520) =====
window.CITIES = [
  { x: 230, y: 410, en: "Dalian", zh: "大连",  en_role: "Port, post-industrial pivot · 6.6m", zh_role: "港口、后工业转型 · 660 万", color: "#e87a3a" },
  { x: 250, y: 360, en: "Shenyang", zh: "沈阳", en_role: "Liaoning capital, heavy industry · 9.1m", zh_role: "辽宁省会，重工业 · 910 万", color: "#c8313b" },
  { x: 280, y: 320, en: "Anshan", zh: "鞍山", en_role: "Steel — Angang complex", zh_role: "钢铁——鞍钢", color: "#e87a3a" },
  { x: 215, y: 295, en: "Fushun", zh: "抚顺", en_role: "Coal · open-pit", zh_role: "煤炭 · 露天矿", color: "#c8313b" },
  { x: 175, y: 320, en: "Benxi", zh: "本溪", en_role: "Steel & coal", zh_role: "钢铁与煤", color: "#c8313b" },
  { x: 305, y: 270, en: "Changchun", zh: "长春", en_role: "Jilin capital · First Auto Works · 9.1m", zh_role: "吉林省会 · 一汽 · 910 万", color: "#3a8aae" },
  { x: 380, y: 285, en: "Jilin", zh: "吉林市", en_role: "Chemical industry", zh_role: "化工", color: "#3a8aae" },
  { x: 360, y: 200, en: "Harbin", zh: "哈尔滨", en_role: "Heilongjiang capital · Russian-Chinese · 9.5m", zh_role: "黑龙江省会 · 俄华混合 · 950 万", color: "#a4c2d4" },
  { x: 440, y: 165, en: "Daqing", zh: "大庆", en_role: "Oilfield since 1959", zh_role: "1959 年起的大庆油田", color: "#e87a3a" },
  { x: 500, y: 140, en: "Qiqihar", zh: "齐齐哈尔", en_role: "Heavy machinery", zh_role: "重型装备", color: "#a4c2d4" },
  { x: 415, y: 120, en: "Yichun", zh: "伊春", en_role: "Forestry frontier", zh_role: "林区", color: "#3a6b4a" },
  { x: 470, y: 235, en: "Mudanjiang", zh: "牡丹江", en_role: "Border with Russia", zh_role: "对俄边境", color: "#a4c2d4" },
  { x: 555, y:  85, en: "Heihe", zh: "黑河", en_role: "Russian frontier · Amur", zh_role: "对俄边境 · 黑龙江畔", color: "#3a6b4a" },
  { x: 365, y: 360, en: "Tieling", zh: "铁岭", en_role: "Coal · birthplace of Liu Laogen", zh_role: "煤 · 刘老根之乡", color: "#e87a3a" },
  { x: 155, y: 405, en: "Yingkou", zh: "营口", en_role: "Port, steel", zh_role: "港口、钢铁", color: "#c8313b" }
];

// ===== Industrial-civilization cards (work-unit life) =====
window.DANWEI = [
  { en: "The compound (大院)", zh: "大院",
    en_desc: "A single fenced perimeter with workshop, dormitories, canteen, clinic, school, cinema, bath-house, basketball court. You did not go to work — you lived at work. Three to four families could be linked by intermarriage within one factory.",
    zh_desc: "一道围墙圈住车间、宿舍、食堂、医院、学校、电影院、澡堂、篮球场。你不是'去上班'——你住在工作里。一座厂内可有三四代人因厂内通婚而结亲。" },
  { en: "Iron rice bowl (铁饭碗)", zh: "铁饭碗",
    en_desc: "Lifetime employment, predictable wage, free housing, eventual pension. Not luxurious — but stable in a way no Chinese generation since has experienced. This is what the Renaissance is mourning.",
    zh_desc: "终身雇佣、可预期工资、免费住房、退休金。不奢华——但其稳定为此后任一代中国人所未见。这正是文艺复兴所追忆者。" },
  { en: "Worker's pride (工人阶级)", zh: "工人阶级",
    en_desc: "Until 1992, the industrial worker was the official ruling class. Wall slogans, model-worker awards, May Day parades. Pride was structural, not boutique. The collapse of the system was therefore a collapse of identity, not just income.",
    zh_desc: "直至 1992 年前，工人是法定的领导阶级。墙上标语、劳模奖、五一游行。骄傲是结构性的，而非装饰性的。因此体制的崩溃同时是身份的崩溃，而非仅收入的失去。" },
  { en: "Aesthetics of soot (烟尘美学)", zh: "烟尘美学",
    en_desc: "Smokestacks against snow. Blue boiler-suits. Tile bath-houses. The visual vocabulary of post-2000 Northeast cinema — Diao Yinan, Geng Jun, the Caochangdi documentary scene — recycles this almost verbatim.",
    zh_desc: "雪中烟囱。蓝色工服。瓷砖澡堂。2000 年后东北电影——刁亦男、耿军、草场地纪录片现场——的视觉语汇几乎逐字回收此一图谱。" },
  { en: "Communal warmth (集体取暖)", zh: "集体取暖",
    en_desc: "Central heating in the Northeast was, and is, district-scale: a single boiler heats a whole neighbourhood. The architecture forced people indoors together for five months a year. Indoor sociality is the cradle of Northeastern verbal art.",
    zh_desc: "东北的供暖是、也仍是区级规模：一座锅炉供整个小区。建筑迫使人们一年五个月共处室内。室内社交是东北口头艺术的摇篮。" },
  { en: "The corner liquor store (小卖部)", zh: "小卖部",
    en_desc: "Cheap baijiu, sunflower seeds, instant noodles, a card game in the back. After 1995, when many factory cinemas closed, the small store became the substitute social organ — and the natural setting for half of post-2010 Northeast literature.",
    zh_desc: "便宜的白酒、瓜子、方便面、后屋的扑克。1995 年后许多厂影院关闭，小卖部成为替代的社交器官——也是 2010 年后半数东北文学的天然场景。" }
];

// ===== Humor structure =====
window.HUMOR = [
  { en: "Self-deprecation as form", zh: "自嘲为体",
    en_desc: "The Northeastern speaker mocks himself first, loudly, before anyone else gets the chance. The structure pre-empts pity and makes loss usable as material. It is not weakness — it is rhetorical jiu-jitsu.",
    zh_desc: "东北说话人先自嘲，大声而先发，使他人无嘲讽之机。此结构先排除怜悯，将失去转化为可用的素材。非是软弱——是修辞的柔术。" },
  { en: "Exaggeration as truth", zh: "夸张作真",
    en_desc: "A heated room becomes a furnace; a small cold becomes near-death; a polite neighbour becomes the most sincere friend in human history. Hyperbole is not lying — it is a code that signals the speaker is in a high-trust mode.",
    zh_desc: "暖房成炉、小感冒成濒死、有礼的邻居成史上最真诚的朋友。夸张不是谎言——是一种符号，标记说话人处于高信任模式。" },
  { en: "The aside (画外音)", zh: "画外音",
    en_desc: "In livestream and short-video performance, the Northeastern host narrates his own action in third person, often in mock-broadcast voice. The technique mirrors socialist factory loudspeakers — and inverts them by making them ridiculous.",
    zh_desc: "在直播与短视频中，东北主播以第三人称——常以仿播音腔——为自己的动作旁白。此技法摹仿社会主义工厂广播喇叭——再以滑稽反转之。" },
  { en: "Tragedy → punchline (compressed)", zh: "悲剧→笑点",
    en_desc: "A two-sentence move: 'My factory closed. I've been doing the same shift for 20 years anyway, so it's basically a holiday.' Tragedy and punchline arrive in the same breath. The audience laughs first and feels the second clause later.",
    zh_desc: "两句话之内：'我厂倒了。反正我在这个班上干了 20 年——这下算放假了吧。'悲与笑同呼。观众先笑，再后觉。" },
  { en: "Group performance", zh: "众声合作",
    en_desc: "Northeastern humor is overwhelmingly conversational, not monologic. Three people develop a single joke across thirty seconds, each adding one beat. This collective form scales beautifully into the comments section of a short-video.",
    zh_desc: "东北幽默压倒性是对话性的，而非独白。三人在三十秒内合作一个笑点，各加一拍。这种集体形式天然适配短视频评论区。" },
  { en: "The dialect (东北话)", zh: "东北话",
    en_desc: "A Mandarin variant with intonation peaks at the end of phrases, abundant colorful classifiers, and a small set of loaded function words (整, 嗯哪, 寻思, 完犊子). The dialect is comedy-portable: a sentence in 东北话 carries a layer of irony before any joke is made.",
    zh_desc: "东北话是普通话的一个变体：句末调升、丰富生动的量词、若干高负载虚词（整、嗯哪、寻思、完犊子）。该方言天生便携笑——一句东北话还未到笑点就已带反讽。" }
];

// ===== Cold-climate psychology =====
window.COLD = [
  { en: "Five months indoors", zh: "五个月在室内",
    en_desc: "Mid-October through mid-March, outdoor life is rationed. People develop a higher tolerance for one another's noise, eccentricity, and emotional volatility. The 'thick' Northeastern social style is a long-winter adaptation.",
    zh_desc: "十月中至三月中，户外生活被定量配给。人对彼此的喧闹、怪癖、情绪波动具有更高的容忍度。东北的'厚重'社交风格是漫长冬天的适应。" },
  { en: "The bath-house (澡堂)", zh: "澡堂",
    en_desc: "A near-public living room. Naked, warm, leisurely. Conversations there are the closest thing the region has to a salon — and the source of half the comic timing in Northeastern sketch theatre.",
    zh_desc: "一处近公开的客厅。裸身、温热、悠闲。其中的对话是该地区最接近沙龙之物——也是东北小品半数喜剧节奏的来源。" },
  { en: "Drinking as ritual", zh: "饮酒作礼",
    en_desc: "Baijiu (and increasingly beer) is the physical medium that makes a meal a 局. Toasts cycle in formal sequences. The drinking ritual sustains horizontal trust in the absence of confessional religion.",
    zh_desc: "白酒（与日益增多的啤酒）是把饭桌变成'局'的物质媒介。敬酒按既定序循环。在无忏悔宗教的情形下，饮酒之礼维系横向信任。" },
  { en: "Snow as visual default", zh: "雪为视觉本底",
    en_desc: "Half the year, the visual baseline is white. Cinematographers shooting in Heilongjiang find that any colour pops — neon signs, a red coat, a cigarette tip. This is why Northeastern cinema looks the way it does.",
    zh_desc: "一年半数时间，视觉基底是白色。在黑龙江拍片，任何色彩都凸显——霓虹招牌、红外套、香烟头。这是东北电影呈现该面貌的原因。" }
];

// ===== Dongbei vs Coastal contrast =====
window.CONTRAST = [
  { en_axis: "Economic foundation", zh_axis: "经济基础",
    en_a: "Heavy state-owned industry (Dongbei)", zh_a: "重工业 / 国企（东北）",
    en_b: "Township & village enterprise → private exporter (Yangtze, Pearl)", zh_b: "乡镇企业 → 私营出口（长三角、珠三角）" },
  { en_axis: "Urban form", zh_axis: "城市形态",
    en_a: "Factory compound + central heating + grid plan", zh_a: "厂区大院 + 集中供暖 + 网格规划",
    en_b: "Lane housing → high-density real-estate → CBD", zh_b: "里弄 → 高密度住宅 → CBD" },
  { en_axis: "Identity anchor", zh_axis: "身份锚点",
    en_a: "Worker / unit (工人 / 单位)", zh_a: "工人 / 单位",
    en_b: "Lineage / shareholder / platform user", zh_b: "宗族 / 股东 / 平台用户" },
  { en_axis: "Stance toward outsiders", zh_axis: "对外姿态",
    en_a: "Loud, fast hospitality (a function of bath-house & 局)", zh_a: "高声、快速的好客（澡堂与酒局之产物）",
    en_b: "Polite distance, then commercial trust", zh_b: "礼貌之距，再及商务之信" },
  { en_axis: "Time orientation", zh_axis: "时间取向",
    en_a: "Backward — the system was better before", zh_a: "向后——那个系统昔日为佳",
    en_b: "Forward — next quarter, next round, next IPO", zh_b: "向前——下一季、下一轮、下一 IPO" },
  { en_axis: "Cultural export", zh_axis: "文化输出",
    en_a: "Sketch comedy, livestream, indie cinema, working-class novel", zh_a: "小品、直播、独立电影、工人阶级小说",
    en_b: "Pop music, e-commerce KOL, lifestyle, design", zh_b: "流行音乐、电商主播、生活方式、设计" }
];

// ===== Internet-era amplification =====
window.INTERNET = [
  { en: "Short-video native", zh: "短视频原生",
    en_desc: "Northeastern speech is naturally rhythmic, episodic, and closes hard on punchlines — exactly the form the 60-second video rewards. The format and the dialect were waiting for each other.",
    zh_desc: "东北语言自然带节奏、分集、并以点睛收束——这正是 60 秒视频所奖励的形式。格式与方言在等待彼此。" },
  { en: "Livestream's rural-urban pipe", zh: "直播的城乡管道",
    en_desc: "Livestream platforms collapsed the distance between a closed-down county-seat factory and a national audience. A laid-off worker with a webcam became a national figure inside two months. The Renaissance's economic engine.",
    zh_desc: "直播平台将一座倒闭的县城工厂与全国观众的距离折叠为零。一个下岗工人加一只摄像头，可在两个月内成为全国人物。这是文艺复兴的经济引擎。" },
  { en: "The dialect goes national", zh: "方言出关",
    en_desc: "Function words like 整 (do, deal with), 嗯哪 (yeah), 寻思 (figure), 完犊子 (it's over) entered Standard Mandarin as ironic markers. A whole vocabulary travelled south, used by people who had never been to Shenyang.",
    zh_desc: "整、嗯哪、寻思、完犊子等虚词作为反讽标记进入普通话。整套词汇南下，被从未到过沈阳的人使用。" },
  { en: "Meme as collective memory", zh: "迷因即集体记忆",
    en_desc: "Each Renaissance meme — a frozen wok-stove, a particular phrase, a snowy-night livestream — is read by Northeastern viewers as a piece of their own past, by everyone else as comedy. The same artefact carries memory and entertainment in one channel.",
    zh_desc: "每一段文艺复兴迷因——冻冰的灶台、某句口头禅、雪夜的直播——在东北观众那里被读作自身往昔；在其他人那里被读作喜剧。同一物件在同一通道中承载记忆与娱乐。" }
];

// ===== Music / film / literature =====
window.RENAISSANCE = [
  { en: "Cinema of memory", zh: "记忆电影",
    en_desc: "From the 2010s on, a body of films set in Northeast cities — closing factories, frozen rivers, men in heavy coats — became a recognisable genre. The ambition is not nostalgia but compressed history: every prop carries a date.",
    zh_desc: "2010 年代起，一批以东北城市为背景的电影——关闭的工厂、冰封的江、穿厚衣的男人——形成可辨认的类型。其志非怀旧，而是压缩史：每一件道具都带日期。" },
  { en: "Working-class novelists", zh: "工人作家",
    en_desc: "A new generation of Northeastern novelists writes from inside the factory's afterlife: characters who have already lost the system the system is now nostalgic for. The prose is documentary, fast, and often very funny.",
    zh_desc: "新一代东北小说家自工厂的余生内部写作：人物已先一步失去系统所追忆之物。文字纪录、迅捷，且常颇为风趣。" },
  { en: "Independent music", zh: "独立音乐",
    en_desc: "Local rock, folk and rap scenes turned the industrial backdrop into a sonic identity. The Songhua and Liao rivers, the railway, snow falling on the side of a chimney — these images circulate across genres without quoting any single artist.",
    zh_desc: "本地摇滚、民谣、说唱场景将工业背景化为声音身份。松花江与辽河、铁路、烟囱旁的落雪——这些意象在各类型间流动，并不单引一人之作。" },
  { en: "Documentary aesthetics", zh: "纪录片美学",
    en_desc: "Long takes, ambient sound, no soundtrack manipulation. The Northeast became a favourite shooting region for Chinese independent documentary, which then trained a generation of fiction directors in the same restraint.",
    zh_desc: "长镜头、环境声、不操弄配乐。东北成为中国独立纪录片偏好的取景地，并以同一克制训练了下一代剧情片导演。" },
  { en: "Sketch comedy lineage", zh: "小品传统",
    en_desc: "The annual New Year's Gala lineage of Northeastern xiaopin — short comic sketches based on misunderstandings between social types — built the muscle memory that the short-video era then redeployed at internet scale.",
    zh_desc: "央视春晚一脉相承的东北小品——以社会角色误解为本的短喜剧——铸就了一种肌肉记忆，再被短视频时代以互联网规模重新部署。" },
  { en: "Livestream economy", zh: "直播经济",
    en_desc: "By the early 2020s, livestream commerce employed a substantial share of the region's working-age population. The new factory floor is a ring-light, a phone, and a basement room. The form is industrial in its repetition and pre-industrial in its scale.",
    zh_desc: "至 2020 年代初，直播带货雇用了该地区相当比例的劳动适龄人口。新的车间是环形灯、手机、地下室。其重复是工业的，其规模是前工业的。" }
];

// ===== Future scenarios =====
window.FUTURE = [
  { en: "Cultural tourism economy", zh: "文化旅游经济",
    en_desc: "Harbin's ice festival, Russian-architecture walks, Changchun's cinema studios, Shenyang's industrial-heritage parks. The Renaissance gives the region a recognisable export — not commodities, but atmosphere.",
    zh_desc: "哈尔滨冰雪节、俄式建筑步道、长春电影制片厂、沈阳工业遗产公园。文艺复兴给该地区一项可辨识的出口——不是商品，而是氛围。" },
  { en: "Winter & ice industry", zh: "冰雪产业",
    en_desc: "The 2022 Beijing-Zhangjiakou Olympics seeded a domestic skiing market the Northeast is structurally placed to dominate — climate, terrain, existing labour, low-cost land. A second industrial cycle, but on snow.",
    zh_desc: "2022 年京张冬奥育出一个国内滑雪市场，而东北以气候、地形、既有劳动力、低地价的结构性优势主导——第二个工业周期，但以雪为名。" },
  { en: "Demographic stabilisation", zh: "人口企稳",
    en_desc: "If young workers can be retained — by livestream economies, by remote work, by lower cost of living — population decline can flatten without reversing. A smaller, older, but stable region is realistic in 30 years.",
    zh_desc: "若年轻劳动力可被留住——以直播经济、远程办公、较低生活成本——人口下降可走平而不必逆转。一个更小、更老、但稳定的区域在 30 年后是现实可达的。" },
  { en: "AI-data heartland", zh: "AI 数据腹地",
    en_desc: "Cold climate is energy-cheap for data centres. Heilongjiang's electricity surplus, the existing fibre to Russia, and abundant industrial real estate make the Northeast a structurally favourable region for compute infrastructure.",
    zh_desc: "寒冷气候利于数据中心降低能耗。黑龙江的电力盈余、既有对俄光纤、丰富的工业用地，使东北在结构上利于算力基础设施。" },
  { en: "The cultural canon", zh: "文化经典化",
    en_desc: "The Renaissance is not a moment — it is the early phase of a regional canon. Like American Southern literature after 1940, or British post-industrial cinema after 1980, what looks like a fashion is becoming a genre.",
    zh_desc: "文艺复兴非一瞬——而是一个地区性经典的早期阶段。如同 1940 年后的美南文学、1980 年后的英国后工业电影，看似一时风潮者，正在成为一种类型。" }
];
