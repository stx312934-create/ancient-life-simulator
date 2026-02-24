// ============================
// 古代人生 - 游戏数据 v2
// ============================

// ---------- 姓名数据 ----------
export const SURNAMES = [
    '李', '王', '张', '刘', '陈', '杨', '赵', '黄', '周', '吴',
    '徐', '孙', '胡', '朱', '高', '林', '何', '郭', '马', '罗',
    '梁', '宋', '郑', '谢', '韩', '唐', '冯', '于', '董', '萧',
    '程', '曹', '袁', '邓', '许', '傅', '沈', '曾', '彭', '吕',
    '苏', '卢', '蒋', '蔡', '贾', '丁', '魏', '薛', '叶', '阎',
    '余', '潘', '杜', '戴', '夏', '钟', '汪', '田', '任', '姜',
    '范', '方', '石', '姚', '谭', '廖', '邹', '熊', '金', '陆'
];

export const MALE_NAMES = [
    '文远', '子安', '明德', '思远', '天佑', '伯仁', '仲卿', '叔宝',
    '元亮', '子瞻', '长卿', '敬之', '怀瑾', '润之', '逸飞', '鹏举',
    '志远', '建功', '安邦', '子龙', '翼德', '云长', '伯约', '公瑾',
    '景明', '承恩', '继先', '德华', '宝林', '国栋', '永昌', '兆祥',
    '文彬', '修远', '致远', '自清', '浩然', '正则', '灵均', '少游'
];

export const FEMALE_NAMES = [
    '若兰', '婉儿', '如玉', '素琴', '雪梅', '秋菊', '春桃', '夏荷',
    '紫烟', '碧云', '芷若', '幽兰', '慧娘', '淑芳', '玉环', '昭君',
    '文君', '明珠', '翠微', '丹凤', '锦绣', '诗韵', '墨兰', '静姝',
    '凝香', '映雪', '清照', '道韫', '盼儿', '念卿', '语嫣', '灵犀',
    '小蛮', '双儿', '彩云', '翠翘', '金钏', '银瓶', '凤仙', '巧儿'
];

// ---------- 朝代数据 ----------
export const DYNASTIES = [
    { name: '唐朝', period: '贞观年间', year: 627, desc: '大唐盛世，万邦来朝' },
    { name: '宋朝', period: '仁宗年间', year: 1023, desc: '文治鼎盛，商业繁华' },
    { name: '明朝', period: '永乐年间', year: 1403, desc: '大明王朝，开疆拓土' },
    { name: '唐朝', period: '开元年间', year: 713, desc: '开元盛世，诗歌辉煌' },
    { name: '宋朝', period: '神宗年间', year: 1068, desc: '王安石变法，改革图强' },
    { name: '明朝', period: '嘉靖年间', year: 1522, desc: '海禁开放，倭寇横行' },
    { name: '清朝', period: '康熙年间', year: 1662, desc: '康乾盛世之始' },
    { name: '清朝', period: '乾隆年间', year: 1736, desc: '国力鼎盛，百业兴旺' }
];

// ---------- 家庭背景 ----------
export const FAMILY_BACKGROUNDS = [
    { name: '贫农之家', desc: '家徒四壁，勉强糊口', wealth: 5, reputation: 5, intelligence: 10, emoji: '🌾', startMoney: 10 },
    { name: '普通农家', desc: '有田数亩，温饱无忧', wealth: 15, reputation: 10, intelligence: 15, emoji: '🏡', startMoney: 50 },
    { name: '商贾之家', desc: '家有薄产，经商为生', wealth: 40, reputation: 20, intelligence: 25, emoji: '🏪', startMoney: 200 },
    { name: '书香门第', desc: '诗书传家，知礼好学', wealth: 25, reputation: 35, intelligence: 40, emoji: '📚', startMoney: 100 },
    { name: '武将世家', desc: '世代从军，武艺传家', wealth: 30, reputation: 30, intelligence: 15, emoji: '⚔️', startMoney: 150 },
    { name: '官宦之家', desc: '父辈为官，家世显赫', wealth: 50, reputation: 50, intelligence: 35, emoji: '🏯', startMoney: 500 },
    { name: '皇亲国戚', desc: '龙凤之后，天潢贵胄', wealth: 70, reputation: 70, intelligence: 30, emoji: '👑', startMoney: 2000 }
];

// ---------- 职业发展路径 ----------
export const CAREER_PATHS = {
    farmer: {
        name: '农民', emoji: '🌾', desc: '勤劳耕作，靠天吃饭',
        requirement: {},
        levels: [
            { name: '佃农', rank: 1, income: [5, 10], desc: '替地主耕作，勉强糊口', reqYears: 0 },
            { name: '自耕农', rank: 2, income: [10, 20], desc: '有了自己的田地', reqYears: 5, reqWealth: 50 },
            { name: '富农', rank: 3, income: [20, 35], desc: '田产渐丰，日子红火', reqYears: 12, reqWealth: 150 },
            { name: '地主', rank: 4, income: [35, 60], desc: '坐拥良田百亩', reqYears: 20, reqWealth: 400, reqReputation: 30 },
            { name: '乡绅', rank: 5, income: [50, 100], desc: '一方名望，德高望重', reqYears: 30, reqWealth: 800, reqReputation: 55 },
        ],
        events: [
            { text: '今年风调雨顺，庄稼大丰收！', type: 'good', effects: { wealth: 15, happiness: 5 }, minRank: 1 },
            { text: '蝗灾来袭，颗粒无收。', type: 'bad', effects: { wealth: -20, happiness: -8 }, minRank: 1 },
            { text: '你开垦了一片荒地，将来必有回报。', type: 'good', effects: { wealth: -5, reputation: 3 }, minRank: 1 },
            { text: '你学会了新的灌溉技术，产量提升。', type: 'good', effects: { intelligence: 3, wealth: 10 }, minRank: 2 },
            { text: '你雇了几个长工，不用事事亲力亲为了。', type: 'good', effects: { happiness: 5, health: 3 }, minRank: 3 },
            { text: '佃户感念你的仁慈，纷纷愿为你效力。', type: 'good', effects: { reputation: 8 }, minRank: 4 },
            { text: '大旱之年，你开仓放粮救济乡亲。', type: 'important', effects: { wealth: -30, reputation: 20, happiness: 10 }, minRank: 4 },
            { text: '洪水冲毁了部分农田，损失惨重。', type: 'bad', effects: { wealth: -25, happiness: -5 }, minRank: 1 },
        ]
    },
    merchant: {
        name: '商人', emoji: '🏪', desc: '走街串巷，买卖兴隆',
        requirement: { intelligence: 20 },
        levels: [
            { name: '货郎', rank: 1, income: [8, 18], desc: '挑担走街，叫卖货物', reqYears: 0 },
            { name: '小商贩', rank: 2, income: [18, 35], desc: '在集市上有了自己的摊位', reqYears: 4, reqWealth: 80 },
            { name: '掌柜', rank: 3, income: [35, 65], desc: '开了一间铺子，买卖兴隆', reqYears: 10, reqWealth: 300, reqIntelligence: 35 },
            { name: '商号东家', rank: 4, income: [65, 120], desc: '生意越做越大，名号响亮', reqYears: 18, reqWealth: 800, reqReputation: 35 },
            { name: '富商巨贾', rank: 5, income: [100, 200], desc: '家财万贯，富甲一方', reqYears: 28, reqWealth: 2000, reqReputation: 50 },
            { name: '皇商', rank: 6, income: [150, 300], desc: '承办皇家采办，地位尊崇', reqYears: 38, reqWealth: 6000, reqReputation: 70 },
        ],
        events: [
            { text: '你找到了一条新的商路，利润丰厚。', type: 'good', effects: { wealth: 25 }, minRank: 1 },
            { text: '一批货物遭遇劫匪，损失不小。', type: 'bad', effects: { wealth: -20, health: -3 }, minRank: 1 },
            { text: '你和外地商人达成了长期合作。', type: 'good', effects: { wealth: 15, reputation: 5 }, minRank: 2 },
            { text: '你的店铺生意火爆，日进斗金。', type: 'good', effects: { wealth: 40, happiness: 5 }, minRank: 3 },
            { text: '同行恶意竞争，你的生意受到冲击。', type: 'bad', effects: { wealth: -15, happiness: -5 }, minRank: 3 },
            { text: '你投资了一个新产业，前景看好。', type: 'good', effects: { wealth: -20, intelligence: 3 }, minRank: 4 },
            { text: '朝廷征收商税加重，利润大减。', type: 'bad', effects: { wealth: -30 }, minRank: 4 },
            { text: '你的商号在各地开了分号。', type: 'important', effects: { wealth: 50, reputation: 10 }, minRank: 5 },
        ]
    },
    scholar: {
        name: '仕途', emoji: '🎓', desc: '寒窗苦读，金榜题名，为官一方',
        requirement: { intelligence: 30 },
        levels: [
            { name: '童生', rank: 1, income: [3, 8], desc: '初入学堂，苦读诗书', reqYears: 0 },
            { name: '秀才', rank: 2, income: [8, 15], desc: '通过县试，小有功名', reqYears: 5, reqIntelligence: 45 },
            { name: '举人', rank: 3, income: [15, 30], desc: '乡试中举，前途光明', reqYears: 10, reqIntelligence: 60 },
            { name: '进士', rank: 4, income: [30, 50], desc: '金榜题名，光宗耀祖', reqYears: 16, reqIntelligence: 70, reqReputation: 35 },
            { name: '知县', rank: 5, income: [50, 80], desc: '主政一县，爱民如子', reqYears: 22, reqIntelligence: 75, reqReputation: 45 },
            { name: '知府', rank: 6, income: [80, 130], desc: '坐镇一府，手握大权', reqYears: 28, reqReputation: 55, reqIntelligence: 80 },
            { name: '巡抚', rank: 7, income: [130, 220], desc: '巡抚一省，位高权重', reqYears: 35, reqReputation: 70, reqIntelligence: 85 },
            { name: '尚书', rank: 8, income: [220, 360], desc: '六部尚书，一人之下', reqYears: 40, reqReputation: 85, reqIntelligence: 90 },
            { name: '宰相', rank: 9, income: [350, 500], desc: '位极人臣，辅彼天子', reqYears: 48, reqReputation: 95, reqIntelligence: 95 },
        ],
        events: [
            { text: '你挑灯夜读，学问大有进步。', type: 'good', effects: { intelligence: 8, health: -3 }, minRank: 1 },
            { text: '先生对你的文章赞不绝口。', type: 'good', effects: { intelligence: 5, reputation: 3 }, minRank: 1 },
            { text: '你在诗会上崭露头角。', type: 'good', effects: { reputation: 8, charisma: 3 }, minRank: 2 },
            { text: '你的文章被州府传阅，名声大噪。', type: 'important', effects: { reputation: 15, intelligence: 5 }, minRank: 3 },
            { text: '你参加了科举考试，全力以赴。', type: 'important', effects: { intelligence: 3 }, minRank: 2 },
            { text: '你被邀请为官宦子弟授课。', type: 'good', effects: { wealth: 20, reputation: 5 }, minRank: 3 },
            { text: '你秉公断案，百姓称颂。', type: 'good', effects: { reputation: 10, happiness: 5 }, minRank: 5 },
            { text: '上司对你的政绩很满意。', type: 'good', effects: { reputation: 8, wealth: 15 }, minRank: 5 },
            { text: '有人向你行贼，你义正言辞地拒绝了。', type: 'good', effects: { reputation: 12, wealth: -5 }, minRank: 5 },
            { text: '政敌在朝堂上弹劾你。', type: 'bad', effects: { reputation: -10, happiness: -8 }, minRank: 6 },
            { text: '你主持修建了水利工程，百姓受益。', type: 'important', effects: { reputation: 15, wealth: -20, happiness: 8 }, minRank: 6 },
            { text: '你的文章触怒了权贵，遭到打压。', type: 'bad', effects: { reputation: -10, happiness: -8 }, minRank: 3 },
            { text: '皇上读了你的奏折，龙颜大悦。', type: 'important', effects: { reputation: 20, wealth: 30 }, minRank: 8 },
            { text: '皇帝召你进京议事，委以重任。', type: 'important', effects: { reputation: 20, wealth: 30 }, minRank: 7 },
            { text: '你推行了一项利民政策，天下传颂。', type: 'important', effects: { reputation: 25, happiness: 10 }, minRank: 8 },
        ]
    },
    soldier: {
        name: '军人', emoji: '⚔️', desc: '保家卫国，马革裹尸',
        requirement: { martial: 25 },
        levels: [
            { name: '小卒', rank: 1, income: [8, 15], desc: '新兵入伍，操练不止', reqYears: 0 },
            { name: '伍长', rank: 2, income: [15, 25], desc: '统领一伍，初有威望', reqYears: 2, reqMartial: 30 },
            { name: '百户', rank: 3, income: [25, 45], desc: '统领百人，勇猛善战', reqYears: 6, reqMartial: 45 },
            { name: '千户', rank: 4, income: [45, 80], desc: '统领千人，威震一方', reqYears: 12, reqMartial: 60, reqReputation: 30 },
            { name: '将军', rank: 5, income: [80, 150], desc: '独挡一面，声名远播', reqYears: 20, reqMartial: 75, reqReputation: 50 },
            { name: '大将军', rank: 6, income: [150, 280], desc: '统帅三军，功勋卓著', reqYears: 30, reqMartial: 85, reqReputation: 70 },
        ],
        events: [
            { text: '你在操练中表现出色，受到长官表扬。', type: 'good', effects: { martial: 5, reputation: 3 }, minRank: 1 },
            { text: '边关告急，你奉命出征！', type: 'important', effects: { martial: 5, health: -8 }, minRank: 1 },
            { text: '你在战场上身先士卒，斩将夺旗。', type: 'important', effects: { martial: 8, reputation: 12, health: -10 }, minRank: 2 },
            { text: '战争中你受了重伤，好在保住了性命。', type: 'bad', effects: { health: -20, martial: 3 }, minRank: 1 },
            { text: '你训练出一支精锐部队。', type: 'good', effects: { reputation: 10, martial: 5 }, minRank: 3 },
            { text: '你成功击退了外族入侵。', type: 'important', effects: { reputation: 20, martial: 8, wealth: 30 }, minRank: 4 },
            { text: '皇帝亲自为你授勋。', type: 'important', effects: { reputation: 25, wealth: 50, happiness: 15 }, minRank: 5 },
            { text: '军中哗变，你临危不乱平定了叛乱。', type: 'important', effects: { reputation: 15, martial: 5 }, minRank: 4 },
        ]
    },
    craftsman: {
        name: '工匠', emoji: '🔨', desc: '巧夺天工，匠心独运',
        requirement: { intelligence: 15 },
        levels: [
            { name: '学徒', rank: 1, income: [6, 12], desc: '跟随师傅学习手艺', reqYears: 0 },
            { name: '匠人', rank: 2, income: [12, 25], desc: '出师独立，可以接活了', reqYears: 3, reqIntelligence: 25 },
            { name: '师傅', rank: 3, income: [25, 45], desc: '手艺精湛，有了自己的徒弟', reqYears: 8, reqIntelligence: 35 },
            { name: '大师', rank: 4, income: [45, 80], desc: '技艺超群，远近闻名', reqYears: 15, reqIntelligence: 50, reqReputation: 30 },
            { name: '宗师', rank: 5, income: [80, 140], desc: '巧夺天工，一代宗师', reqYears: 25, reqIntelligence: 65, reqReputation: 50 },
        ],
        events: [
            { text: '你掌握了一种新的工艺技术。', type: 'good', effects: { intelligence: 5 }, minRank: 1 },
            { text: '你的作品在市集上大受欢迎。', type: 'good', effects: { wealth: 15, reputation: 3 }, minRank: 2 },
            { text: '一位贵人定制了一件精品。', type: 'good', effects: { wealth: 25, reputation: 8 }, minRank: 2 },
            { text: '你创造了一件独一无二的杰作。', type: 'important', effects: { reputation: 15, intelligence: 5, happiness: 8 }, minRank: 3 },
            { text: '你的手艺被收入当地志书。', type: 'important', effects: { reputation: 20 }, minRank: 4 },
            { text: '工作时不慎受伤。', type: 'bad', effects: { health: -8 }, minRank: 1 },
            { text: '你收了几个得意弟子，手艺后继有人。', type: 'good', effects: { happiness: 8, reputation: 5 }, minRank: 3 },
            { text: '朝廷征召你修建宫殿。', type: 'important', effects: { wealth: 50, reputation: 15 }, minRank: 5 },
        ]
    },
    doctor: {
        name: '医生', emoji: '🏥', desc: '悬壶济世，妙手回春',
        requirement: { intelligence: 40 },
        levels: [
            { name: '药童', rank: 1, income: [5, 12], desc: '在药铺打杂，认识草药', reqYears: 0 },
            { name: '郎中', rank: 2, income: [12, 25], desc: '走街串巷，为人看病', reqYears: 3, reqIntelligence: 45 },
            { name: '大夫', rank: 3, income: [25, 50], desc: '开了医馆，坐堂问诊', reqYears: 8, reqIntelligence: 55 },
            { name: '名医', rank: 4, income: [50, 90], desc: '医术精湛，远近闻名', reqYears: 15, reqIntelligence: 70, reqReputation: 35 },
            { name: '神医', rank: 5, income: [90, 160], desc: '起死回生，誉满天下', reqYears: 25, reqIntelligence: 85, reqReputation: 55 },
        ],
        events: [
            { text: '你成功治愈了一个疑难杂症。', type: 'good', effects: { reputation: 8, intelligence: 3, health: 3 }, minRank: 1 },
            { text: '你发现了一味新的药方。', type: 'good', effects: { intelligence: 8 }, minRank: 2 },
            { text: '你的患者送来锦旗和谢礼。', type: 'good', effects: { wealth: 15, reputation: 5, happiness: 5 }, minRank: 2 },
            { text: '一位富商高价请你出诊。', type: 'good', effects: { wealth: 30 }, minRank: 3 },
            { text: '你写了一本医书，流传甚广。', type: 'important', effects: { reputation: 20, intelligence: 5 }, minRank: 4 },
            { text: '瘟疫肆虐，你挺身而出救治百姓。', type: 'important', effects: { reputation: 25, health: -10, happiness: 8 }, minRank: 3 },
            { text: '误诊了一位病人，你深感自责。', type: 'bad', effects: { reputation: -8, happiness: -10 }, minRank: 1 },
            { text: '你被皇宫召为御医。', type: 'important', effects: { reputation: 20, wealth: 40 }, minRank: 5 },
        ]
    },
    priest: {
        name: '道士', emoji: '☯️', desc: '修身养性，得道成仙',
        requirement: {},
        levels: [
            { name: '道童', rank: 1, income: [2, 6], desc: '初入道门，洒扫修行', reqYears: 0 },
            { name: '道士', rank: 2, income: [6, 12], desc: '正式入门，修炼道法', reqYears: 3 },
            { name: '法师', rank: 3, income: [12, 25], desc: '道法初成，可为人祈福', reqYears: 8, reqIntelligence: 35 },
            { name: '真人', rank: 4, income: [25, 45], desc: '得道真人，世人敬仰', reqYears: 18, reqIntelligence: 50, reqReputation: 30 },
            { name: '天师', rank: 5, income: [45, 80], desc: '天师传承，道门领袖', reqYears: 30, reqIntelligence: 65, reqReputation: 55 },
        ],
        events: [
            { text: '你在山中静修，心境大进。', type: 'good', effects: { health: 8, intelligence: 3, happiness: 5 }, minRank: 1 },
            { text: '你采到了一株珍稀药材。', type: 'good', effects: { wealth: 10, health: 5 }, minRank: 1 },
            { text: '你为善信做法事，获得供奉。', type: 'good', effects: { wealth: 10, reputation: 3 }, minRank: 2 },
            { text: '你参悟了一段经典的深意。', type: 'good', effects: { intelligence: 8, happiness: 5 }, minRank: 2 },
            { text: '你治好了一位疑难病患。', type: 'good', effects: { reputation: 10, happiness: 5 }, minRank: 3 },
            { text: '你被邀请主持一场大型法事。', type: 'important', effects: { reputation: 15, wealth: 20 }, minRank: 4 },
            { text: '你打坐入定七天七夜，悟得大道。', type: 'important', effects: { health: 15, intelligence: 10, happiness: 10 }, minRank: 4 },
            { text: '有人诋毁你是骗子，你不为所动。', type: 'bad', effects: { reputation: -5, happiness: -3 }, minRank: 1 },
        ]
    }
};

// ---------- 通用事件 ----------
export const EVENTS = {
    baby: [
        { text: '你第一次学会了叫"娘"，母亲喜极而泣。', type: 'good', effects: { happiness: 5 } },
        { text: '你摇摇晃晃地迈出了人生第一步。', type: 'good', effects: { happiness: 3 } },
        { text: '你得了一场风寒，好在有惊无险。', type: 'bad', effects: { health: -5 } },
        { text: '邻居送来了一只小狗，你和它成了好朋友。', type: 'good', effects: { happiness: 5 } },
        { text: '你长得白白胖胖，人见人爱。', type: 'good', effects: { charisma: 3 } },
        { text: '算命先生说你面相富贵。', type: 'good', effects: { happiness: 3 } },
        { text: '你学会了翻身，家人又惊又喜。', type: 'good', effects: { happiness: 2 } },
        { text: '你哭闹不止，父母轮流哄你一整夜。', type: 'neutral', effects: {} },
        { text: '你在院子里追蝴蝶，摔了个跟头。', type: 'neutral', effects: { health: -2 } },
        { text: '一位长辈送了你一枚长命锁。', type: 'good', effects: { happiness: 3 } },
        { text: '你出了一嘴小牙，咬什么都啃。', type: 'neutral', effects: { health: 2 } },
        { text: '你发了高烧，全家人都很担心。', type: 'bad', effects: { health: -8 } },
        { text: '路过的游方道士说你骨骼清奇。', type: 'good', effects: { martial: 2 } },
        { text: '你学会了用手抓饭吃，虽然弄得到处都是。', type: 'neutral', effects: { happiness: 2 } },
        { text: '隔壁家的小孩来和你玩，你们咿咿呀呀聊了半天。', type: 'good', effects: { happiness: 3 } },
        { text: '你第一次叫"爹"，父亲高兴得手舞足蹈。', type: 'good', effects: { happiness: 5 } },
        { text: '你被大公鸡追着跑，哇哇大哭。', type: 'neutral', effects: { martial: 1 } },
        { text: '春天到了，母亲抱你去看桃花。', type: 'good', effects: { happiness: 3, charisma: 1 } },
        { text: '你偷吃了桌上的糕点，被父亲发现。', type: 'neutral', effects: { happiness: 2 } },
        { text: '你睡觉时踢被子，着了凉。', type: 'bad', effects: { health: -3 } },
    ],
    child_early: [
        { text: '你和村里的孩子玩耍捉迷藏。', type: 'good', effects: { happiness: 5 } },
        { text: '父亲开始教你认字，你学得很快。', type: 'good', effects: { intelligence: 5 } },
        { text: '你从树上摔下来，腿受了轻伤。', type: 'bad', effects: { health: -5 } },
        { text: '你在河里抓到一条大鱼，全家加餐。', type: 'good', effects: { happiness: 5, wealth: 1 } },
        { text: '你帮母亲做家务，受到了夸奖。', type: 'good', effects: { intelligence: 2, happiness: 3 } },
        { text: '你对着月亮发呆，开始思考人生。', type: 'neutral', effects: { intelligence: 3 } },
        { text: '你学会了骑自家的小毛驴。', type: 'good', effects: { happiness: 4, martial: 2 } },
        { text: '你偷偷翻看哥哥的书本，似懂非懂。', type: 'neutral', effects: { intelligence: 3 } },
        { text: '你和小伙伴比赛爬树，赢了！', type: 'good', effects: { martial: 3, happiness: 3 } },
        { text: '你在田间看到一只受伤的小鸟，带回家照顾。', type: 'good', effects: { happiness: 3, charisma: 2 } },
        { text: '你在泥地里打滚，被母亲狠狠训了一顿。', type: 'neutral', effects: { happiness: -2 } },
        { text: '你学会了用弹弓打鸟，百发百中。', type: 'good', effects: { martial: 4 } },
        { text: '你生了一场疹子，在家躺了半个月。', type: 'bad', effects: { health: -8 } },
        { text: '你在溪边发现了一块好看的石头，当宝贝藏了起来。', type: 'neutral', effects: { happiness: 2 } },
        { text: '父亲给你讲英雄故事，你听得热血沸腾。', type: 'good', effects: { martial: 2, happiness: 3 } },
        { text: '你学会了自己穿衣服，母亲夸你长大了。', type: 'good', effects: { happiness: 3 } },
        { text: '你和小伙伴在河里摸鱼，弄了一身泥。', type: 'good', effects: { happiness: 4, health: 2 } },
        { text: '你看到邻居家过年贴春联，也学着写了几个字。', type: 'good', effects: { intelligence: 3 } },
        { text: '你第一次帮忙割稻子，虽然割不动但很开心。', type: 'good', effects: { happiness: 3, health: 2 } },
        { text: '你偷吃了供桌上的果子，被奶奶发现了。', type: 'neutral', effects: { happiness: 1 } },
    ],
    child_late: [
        { text: '你进了私塾，开始正式读书。', type: 'good', effects: { intelligence: 8 } },
        { text: '先生夸你聪明伶俐，是块读书的料。', type: 'good', effects: { intelligence: 5, reputation: 3 } },
        { text: '你和同窗打架，被先生罚站。', type: 'bad', effects: { martial: 3, reputation: -3 } },
        { text: '你学会了下棋，经常和人对弈。', type: 'good', effects: { intelligence: 5 } },
        { text: '你开始练武，身体越来越强壮。', type: 'good', effects: { martial: 8, health: 5 } },
        { text: '你背会了《论语》，先生很满意。', type: 'good', effects: { intelligence: 10, reputation: 2 } },
        { text: '一位游方僧人教了你一套养生功法。', type: 'good', effects: { health: 8, martial: 3 } },
        { text: '你在考试中名列前茅。', type: 'good', effects: { intelligence: 5, reputation: 5 } },
        { text: '你偷看了一本闲书，被先生收走了。', type: 'neutral', effects: { intelligence: 2, happiness: -2 } },
        { text: '你在书院结识了一位志同道合的好友。', type: 'good', effects: { happiness: 5, intelligence: 2 } },
        { text: '你帮同窗抄作业，差点被先生发现。', type: 'neutral', effects: { happiness: 2 } },
        { text: '你学会了吹笛子，婉转悠扬。', type: 'good', effects: { charisma: 5, happiness: 3 } },
        { text: '父亲带你去城里赶集，你大开眼界。', type: 'good', effects: { intelligence: 3, happiness: 5 } },
        { text: '你开始对天文历法感兴趣，经常仰望星空。', type: 'good', effects: { intelligence: 5 } },
        { text: '你救了一只被猎人追赶的小兔子。', type: 'good', effects: { charisma: 3, happiness: 3 } },
        { text: '一场大雨冲垮了上学的路，你涉水过河。', type: 'neutral', effects: { martial: 2, health: -2 } },
        { text: '你在田间发现了一株罕见的药草，送给了老郎中。', type: 'good', effects: { reputation: 3, intelligence: 2 } },
        { text: '你开始临摹字帖，写字越来越好看。', type: 'good', effects: { intelligence: 4, charisma: 2 } },
        { text: '你在庙会上看了一场皮影戏，印象深刻。', type: 'good', effects: { happiness: 5 } },
        { text: '你和同窗比试射箭，你箭术不错。', type: 'good', effects: { martial: 5, reputation: 2 } },
        { text: '你读了一本兵书，对排兵布阵很感兴趣。', type: 'good', effects: { martial: 3, intelligence: 5 } },
        { text: '你学会了画画，经常画山水花鸟。', type: 'good', effects: { charisma: 4, intelligence: 3 } },
    ],
    youth: [
        { text: '你和朋友结伴游山玩水。', type: 'good', effects: { happiness: 8 } },
        { text: '你在路上遇到了劫匪，有惊无险。', type: 'bad', effects: { health: -5, wealth: -10 } },
        { text: '你救了一个落水的孩子，受到称赞。', type: 'good', effects: { reputation: 10, happiness: 5 } },
        { text: '你染上了一场重病，卧床数月。', type: 'bad', effects: { health: -15 } },
        { text: '你和一位江湖侠客结交，学了两手功夫。', type: 'good', effects: { martial: 10 } },
        { text: '你开始思考未来何去何从。', type: 'neutral', effects: { intelligence: 3 } },
        { text: '你在酒楼遇到一位才子，两人饮酒赋诗。', type: 'good', effects: { intelligence: 5, happiness: 5 } },
        { text: '你在夜市偶遇一位美人，一见倾心。', type: 'good', effects: { happiness: 8, charisma: 2 } },
        { text: '你参加了一场诗会，技惊四座。', type: 'good', effects: { reputation: 8, intelligence: 5 } },
        { text: '你被人骗了钱，气愤不已。', type: 'bad', effects: { wealth: -15, happiness: -5 } },
        { text: '你学了一门手艺，算是有了傍身之技。', type: 'good', effects: { intelligence: 5, wealth: 5 } },
        { text: '你见义勇为，制服了一个小偷。', type: 'good', effects: { reputation: 5, martial: 3 } },
        { text: '你去了一趟远方，增长了不少见识。', type: 'good', effects: { intelligence: 5, charisma: 3 } },
        { text: '你在赌场赢了一笔小钱。', type: 'good', effects: { wealth: 10 } },
        { text: '你被同龄人嘲笑出身低微，你暗暗立志。', type: 'neutral', effects: { intelligence: 3, happiness: -3 } },
        { text: '你结交了一位大人物的随从，搭上了关系。', type: 'good', effects: { reputation: 5 } },
        { text: '你在林中遇虎，惊出一身冷汗。', type: 'bad', effects: { health: -3, martial: 3 } },
        { text: '你学会了一首新曲子，常常吟唱。', type: 'good', effects: { happiness: 4, charisma: 3 } },
        { text: '你帮人写了一封家书，那人感激涕零。', type: 'good', effects: { reputation: 3, happiness: 3 } },
        { text: '你在街头听说朝廷正在选拔人才。', type: 'neutral', effects: { intelligence: 2 } },
        { text: '一位长辈告诫你做人要踏实。', type: 'neutral', effects: { intelligence: 3, happiness: 2 } },
        { text: '你喝了一回花酒，第二天头疼欲裂。', type: 'neutral', effects: { happiness: 3, health: -3 } },
    ],
    adult: [
        { text: '邻里发生纠纷，你出面调解。', type: 'good', effects: { reputation: 5 } },
        { text: '家里的老人生了病，你四处求医。', type: 'bad', effects: { wealth: -15, happiness: -5 } },
        { text: '今年遭遇旱灾，收成大减。', type: 'bad', effects: { wealth: -15 } },
        { text: '你被小人诬陷，好在真相大白。', type: 'bad', effects: { reputation: -5, happiness: -5 } },
        { text: '朝廷减税，百姓都很高兴。', type: 'good', effects: { wealth: 10, happiness: 5 } },
        { text: '你因操劳过度，身体有些虚弱。', type: 'bad', effects: { health: -8 } },
        { text: '你结交了一位贵人，前途光明。', type: 'good', effects: { reputation: 10 } },
        { text: '你和配偶感情甚笃，生活幸福。', type: 'good', effects: { happiness: 8 } },
        { text: '你教孩子读书识字，其乐融融。', type: 'good', effects: { happiness: 5, intelligence: 2 } },
        { text: '一场暴雨冲毁了几间房屋。', type: 'bad', effects: { wealth: -20 } },
        { text: '你在集市上和人吵了一架。', type: 'bad', effects: { happiness: -5, reputation: -3 } },
        { text: '亲戚来借钱，你慷慨解囊。', type: 'neutral', effects: { wealth: -10, reputation: 5 } },
        { text: '你种了一片果园，果实丰硕。', type: 'good', effects: { wealth: 12, happiness: 5 } },
        { text: '你的好友升了官，为你介绍了不少人脉。', type: 'good', effects: { reputation: 8 } },
        { text: '你在梦中得到高人指点。', type: 'good', effects: { intelligence: 5 } },
        { text: '你开始注意养生，每天早起锻炼。', type: 'good', effects: { health: 5, martial: 2 } },
        { text: '邻居家着火，你奋力帮忙扑救。', type: 'good', effects: { reputation: 8, health: -3 } },
        { text: '你收到了远方亲人的来信，倍感温暖。', type: 'good', effects: { happiness: 5 } },
        { text: '你被蛇咬了一口，好在不是毒蛇。', type: 'bad', effects: { health: -5 } },
        { text: '有人上门提亲，你替子女相看了一番。', type: 'neutral', effects: { happiness: 3 } },
        { text: '你和妻子拌嘴，冷战了三天。', type: 'bad', effects: { happiness: -5 } },
        { text: '你修缮了老宅的屋顶，以免漏雨。', type: 'neutral', effects: { wealth: -5 } },
        { text: '一位老友来访，两人畅叙旧情。', type: 'good', effects: { happiness: 8 } },
        { text: '你在路边捡到了一锭银子。', type: 'good', effects: { wealth: 15 } },
    ],
    middle: [
        { text: '你开始感到力不从心，身体不如前。', type: 'bad', effects: { health: -10 } },
        { text: '你的老朋友去世了，你感到很悲伤。', type: 'bad', effects: { happiness: -10 } },
        { text: '你见到了第一个孙辈。', type: 'good', effects: { happiness: 15 } },
        { text: '瘟疫蔓延，你好在躲过一劫。', type: 'bad', effects: { health: -8 } },
        { text: '你修缮了祖宅，焕然一新。', type: 'good', effects: { wealth: -20, happiness: 5 } },
        { text: '你开始研究养生之道。', type: 'good', effects: { health: 5 } },
        { text: '你头发开始斑白，感叹岁月无情。', type: 'neutral', effects: { happiness: -3 } },
        { text: '子女都已成家立业，你终于放心了。', type: 'good', effects: { happiness: 10 } },
        { text: '你开始回忆年轻时的往事。', type: 'neutral', effects: { happiness: 3 } },
        { text: '你的腰开始时常疼痛。', type: 'bad', effects: { health: -5, happiness: -3 } },
        { text: '你被推举为乡里的长者，备受尊敬。', type: 'good', effects: { reputation: 10, happiness: 5 } },
        { text: '你在后院种了一片菜园，自给自足。', type: 'good', effects: { happiness: 5, wealth: 3 } },
        { text: '老友相聚，一壶老酒尽欢颜。', type: 'good', effects: { happiness: 8 } },
        { text: '你开始整理一生的经历，想写成轶事。', type: 'good', effects: { intelligence: 5, happiness: 3 } },
        { text: '你的一位晚辈来请教人生道理。', type: 'good', effects: { reputation: 5, happiness: 5 } },
        { text: '你的眼睛越来越花了，看书都吃力。', type: 'bad', effects: { health: -5, intelligence: -2 } },
        { text: '孙辈围在你膝前听故事，你很开心。', type: 'good', effects: { happiness: 10 } },
        { text: '你资助了一位贫寒学子，他日后出人头地。', type: 'good', effects: { reputation: 8, wealth: -10 } },
        { text: '你和老伴一起看夕阳，岁月静好。', type: 'good', effects: { happiness: 8 } },
        { text: '一场洪水淹了半个村子，你家也受了灾。', type: 'bad', effects: { wealth: -25, happiness: -8 } },
    ],
    old: [
        { text: '你坐在院子里晒太阳，感到安宁。', type: 'good', effects: { happiness: 5 } },
        { text: '你把毕生所学传授给了后人。', type: 'good', effects: { reputation: 10, happiness: 5 } },
        { text: '你的身体越来越差。', type: 'bad', effects: { health: -12 } },
        { text: '子孙满堂，四世同堂。', type: 'good', effects: { happiness: 15 } },
        { text: '乡亲们为你祝寿，你很高兴。', type: 'good', effects: { happiness: 10, reputation: 5 } },
        { text: '冬天寒冷，关节疼痛难忍。', type: 'bad', effects: { health: -10, happiness: -5 } },
        { text: '你开始写回忆录，记录一生经历。', type: 'good', effects: { intelligence: 3, happiness: 5 } },
        { text: '你每天清晨去公园慢走，身体勉强维持。', type: 'good', effects: { health: 3 } },
        { text: '你梦到了早逝的亲人，醒来泪流满面。', type: 'bad', effects: { happiness: -5 } },
        { text: '你看着曾孙玩耍，仿佛看到了自己小时候。', type: 'good', effects: { happiness: 8 } },
        { text: '老邻居也走了，你越来越孤单。', type: 'bad', effects: { happiness: -8 } },
        { text: '你在祠堂里上了香，祈求家族平安。', type: 'good', effects: { happiness: 5 } },
        { text: '你的耳朵越来越背了。', type: 'bad', effects: { health: -5 } },
        { text: '一位年轻人向你请教人生经验。', type: 'good', effects: { happiness: 5, reputation: 3 } },
        { text: '你把家产都安排好了，心里踏实了。', type: 'good', effects: { happiness: 8 } },
        { text: '你开始相信命运，一切都是天意。', type: 'neutral', effects: { happiness: 3 } },
        { text: '你扶着拐杖在村头走了一圈，看了看这个世界。', type: 'neutral', effects: { happiness: 3 } },
        { text: '你吃了一顿子女们做的大餐，香！', type: 'good', effects: { happiness: 8, health: 2 } },
        { text: '你夜里咳嗽不止，折腾了大半夜。', type: 'bad', effects: { health: -8, happiness: -3 } },
        { text: '你在火炉边给重孙讲你年轻时的故事。', type: 'good', effects: { happiness: 10 } },
    ]
};

// ---------- 事件链 ----------
export const EVENT_CHAINS = {
    mysterious_elder: {
        name: '神秘老者',
        events: [
            { text: '🧓 你在山中偶遇一位白发老者，他注视了你很久。', type: 'neutral', effects: { intelligence: 2 }, nextDelay: [1, 3] },
            { text: '🧓 那位老者再次出现，送你一本古书，说你有缘。', type: 'good', effects: { intelligence: 8 }, nextDelay: [2, 4] },
            { text: '🧓 你读懂了古书中的奥秘，感悟颇深，仿佛打通了任督二脉！', type: 'important', effects: { intelligence: 15, health: 10, martial: 8 } },
        ],
        minAge: 12, maxAge: 40, chance: 0.03,
    },
    business_venture: {
        name: '商路冒险',
        events: [
            { text: '🐫 你听说西域有一条新商路，利润丰厚。', type: 'neutral', effects: {}, nextDelay: [1, 2] },
            { text: '🐫 你筹集资金，组织商队出发前往西域。', type: 'neutral', effects: { wealth: -30 }, nextDelay: [1, 3] },
            { text: '🐫 商队历经艰险，终于到达目的地！你赚得盆满钵满！', type: 'important', effects: { wealth: 80, reputation: 10, happiness: 10 }, failChance: 0.3, failText: '🐫 商队在途中遭遇沙暴，损失惨重。', failEffects: { wealth: -40, happiness: -10 } },
        ],
        minAge: 20, maxAge: 50, chance: 0.02,
    },
    plague_survival: {
        name: '瘟疫求生',
        events: [
            { text: '😷 远方传来瘟疫的消息，人心惶惶。', type: 'bad', effects: { happiness: -5 }, nextDelay: [1, 1] },
            { text: '😷 瘟疫蔓延到你所在的地方，病倒了许多人。', type: 'bad', effects: { health: -10, happiness: -8 }, nextDelay: [1, 2] },
            { text: '😷 你日夜提防，终于挺过了这场劫难。全村感谢你的坚持。', type: 'important', effects: { health: 5, reputation: 15, happiness: 10 }, failChance: 0.25, failText: '😷 你不幸感染了瘟疫，九死一生。', failEffects: { health: -25, happiness: -10 } },
        ],
        minAge: 10, maxAge: 70, chance: 0.02,
    },
    hidden_treasure: {
        name: '藏宝秘图',
        events: [
            { text: '🗺️ 你在旧书堆中发现了半张发黄的地图。', type: 'neutral', effects: { intelligence: 2 }, nextDelay: [2, 4] },
            { text: '🗺️ 你找到了地图另一半！上面标注了一处藏宝地点。', type: 'good', effects: { happiness: 5 }, nextDelay: [1, 2] },
            { text: '🗺️ 你按图索骥，在古墓中挖出了一箱金银珠宝！', type: 'important', effects: { wealth: 100, happiness: 15 }, failChance: 0.4, failText: '🗺️ 你按图索骥，但那里早已被人捷足先登了。', failEffects: { happiness: -8 } },
        ],
        minAge: 15, maxAge: 55, chance: 0.015,
    },
    martial_master: {
        name: '武林高手',
        events: [
            { text: '⚔️ 你在路上遇到一位受伤的武林高手，你救了他一命。', type: 'good', effects: { reputation: 5 }, nextDelay: [1, 2] },
            { text: '⚔️ 武林高手伤愈后，决定传你一套绝学作为答谢。', type: 'good', effects: { martial: 12 }, nextDelay: [2, 4] },
            { text: '⚔️ 你苦练数年，终于大成！你的武艺已臻化境。', type: 'important', effects: { martial: 20, health: 10, reputation: 8 } },
        ],
        minAge: 14, maxAge: 45, chance: 0.02,
    },
};

// ---------- 选择事件 ----------
export const CHOICE_EVENTS = {
    youth: [
        {
            text: '你发现路边有一个落难的书生。',
            choices: [
                { text: '🤝 出手相助', effects: { reputation: 8, wealth: -5, happiness: 5 } },
                { text: '👋 匆匆走过', effects: {} },
            ]
        },
        {
            text: '你在街上偶遇一位武师，他愿意指点你几招。',
            choices: [
                { text: '🥋 虚心请教', effects: { martial: 8, happiness: 3 } },
                { text: '👋 婉言谢绝', effects: {} },
            ]
        },
    ],
    adult: [
        {
            text: '有人找你合伙做生意，利润丰厚但有风险。',
            choices: [
                { text: '🤝 同意合伙', effects: {}, risk: { success: { wealth: 50 }, fail: { wealth: -30 }, chance: 0.6 } },
                { text: '❌ 拒绝', effects: {} },
            ]
        },
        {
            text: '朝廷征兵，需要你家派人服役。',
            choices: [
                { text: '🗡️ 自己去', effects: { martial: 10, reputation: 10, health: -10 } },
                { text: '💰 花钱请人替代', effects: { wealth: -50 } },
            ]
        },
    ],
    middle: [
        {
            text: '子女想去外地闯荡，你是否同意？',
            choices: [
                { text: '✅ 支持他们', effects: { happiness: 5 } },
                { text: '💰 给盘缠让他们去', effects: { wealth: -20, happiness: 8 } },
            ]
        },
    ]
};

// ---------- 健康状况 ----------
export const HEALTH_CONDITIONS = [
    { name: '风寒', desc: '受了风寒，头疼鼻塞', severity: 1, healthDrain: 3, curable: true, treatCost: 5 },
    { name: '跌打损伤', desc: '不慎摔伤，需要静养', severity: 1, healthDrain: 5, curable: true, treatCost: 8 },
    { name: '肠胃不适', desc: '饮食不当，腹痛不止', severity: 1, healthDrain: 3, curable: true, treatCost: 5 },
    { name: '风湿', desc: '关节疼痛，阴雨天加重', severity: 2, healthDrain: 5, curable: false, treatCost: 15 },
    { name: '咳疾', desc: '久咳不愈，气喘吁吁', severity: 2, healthDrain: 6, curable: true, treatCost: 20 },
    { name: '心悸', desc: '心慌气短，时常发作', severity: 3, healthDrain: 8, curable: false, treatCost: 30 },
    { name: '痨病', desc: '身体日渐消瘦虚弱', severity: 3, healthDrain: 10, curable: true, treatCost: 50 },
];

// ---------- 养生方法 ----------
export const HEALTH_REMEDIES = [
    { name: '食疗养生', desc: '药膳调理，强身健体', cost: 10, healthGain: 5, emoji: '🍲' },
    { name: '太极拳法', desc: '柔中带刚，舒筋活络（每年一次）', cost: 0, healthGain: 4, martialGain: 2, emoji: '🥋', freePerYear: true },
    { name: '针灸推拿', desc: '疏通经络，调理气血', cost: 15, healthGain: 8, emoji: '📍' },
    { name: '温泉沐浴', desc: '温泉洗浴，驱寒祛湿', cost: 20, healthGain: 10, happinessGain: 5, emoji: '♨️' },
    { name: '药材进补', desc: '名贵药材，大补元气', cost: 40, healthGain: 15, emoji: '🧪' },
    { name: '道家吐纳', desc: '吐故纳新，延年益寿', cost: 5, healthGain: 6, intelligenceGain: 2, emoji: '🌬️' },
    { name: '灵丹妙药', desc: '传说中的仙丹（延寿）', cost: 1000, healthGain: 20, happinessGain: 10, emoji: '💊' },
];

// ---------- 资产类型 ----------
export const PROPERTY_TYPES = [
    { name: '茅草屋', value: 10, income: 0, emoji: '🛖', desc: '简陋的住所' },
    { name: '瓦房', value: 50, income: 0, emoji: '🏠', desc: '结实的住宅' },
    { name: '农田', value: 80, income: 8, emoji: '🌾', desc: '一亩良田' },
    { name: '铺面', value: 150, income: 15, emoji: '🏪', desc: '临街的商铺' },
    { name: '宅院', value: 300, income: 5, emoji: '🏡', desc: '宽敞的院落' },
    { name: '庄园', value: 800, income: 30, emoji: '🏰', desc: '大片庄园' },
    { name: '酒楼', value: 500, income: 25, emoji: '🏮', desc: '热闹的酒楼' },
    { name: '当铺', value: 400, income: 20, emoji: '🪙', desc: '信用良好的当铺' },
    { name: '绸缎庄', value: 600, income: 30, emoji: '🧵', desc: '生意兴隆的绸缎庄' },
    { name: '矿山', value: 2000, income: 120, emoji: '⛏️', desc: '日进斗金的矿脉' },
    { name: '船队', value: 5000, income: 350, emoji: '⛵', desc: '远洋贸易船队' },
    { name: '皇家园林', value: 10000, income: 0, emoji: '🏞️', desc: '堪比御花园的私人园林' },
];

// ---------- 社交关系类型 ----------
export const RELATIONSHIP_TYPES = [
    { type: '知己', emoji: '🤝', desc: '知心好友', happinessBonus: 5 },
    { type: '恩师', emoji: '📚', desc: '教导你的老师', intelligenceBonus: 3 },
    { type: '贵人', emoji: '🌟', desc: '赏识你的人', reputationBonus: 5 },
    { type: '仇敌', emoji: '😠', desc: '与你为敌的人', happinessBonus: -3 },
    { type: '邻居', emoji: '🏡', desc: '隔壁邻居', happinessBonus: 2 },
    { type: '同窗', emoji: '🎓', desc: '一起读书的同学', intelligenceBonus: 2 },
    { type: '生意伙伴', emoji: '🤝', desc: '合作伙伴', wealthBonus: 5 },
];

// ---------- 配偶特质 ----------
export const SPOUSE_TRAITS = [
    { trait: '温柔贤惠', effect: { happiness: 5, health: 3 } },
    { trait: '才貌双全', effect: { happiness: 8, reputation: 3 } },
    { trait: '勤俭持家', effect: { wealth: 8, happiness: 3 } },
    { trait: '刚烈果断', effect: { martial: 3, reputation: 3 } },
    { trait: '聪慧过人', effect: { intelligence: 5, happiness: 3 } },
    { trait: '出身名门', effect: { wealth: 10, reputation: 8 } },
    { trait: '美若天仙', effect: { happiness: 10, charisma: 5 } },
    { trait: '善良朴实', effect: { happiness: 5, reputation: 3 } },
];

// ---------- 死亡原因 ----------
export const DEATH_CAUSES = {
    natural: ['你在睡梦中安详地离开了人世。', '你寿终正寝，走完了这一生。', '你含笑而终，子孙围绕在身边。'],
    illness: ['你病入膏肓，药石无灵。', '一场瘟疫夺走了你的生命。', '你的旧疾复发，最终不治。'],
    accident: ['你在一次意外中不幸遇难。', '洪水来袭，你未能幸免。'],
    war: ['你在战场上壮烈牺牲。', '战乱波及家乡，你不幸罹难。'],
};

// ---------- 子女特质 ----------
export const CHILD_TRAITS = {
    spendthrift: { name: '挥霍', emoji: '💸', desc: '视金钱如粪土，每年消耗家族资产', effect: { wealthDrainRate: 0.02 } }, // 2% per year
    diligent: { name: '勤勉', emoji: '✍️', desc: '勤奋好学，职业发展更快', effect: { xpBonus: 1.2 } },
    intelligent: { name: '聪慧', emoji: '💡', desc: '天资聪颖，读书更有成效', effect: { intelligenceBonus: 10 } },
    brave: { name: '勇猛', emoji: '🦁', desc: '胆识过人，适合习武从军', effect: { martialBonus: 10 } },
};

// ---------- 传世家训 ----------
export const FAMILY_LEGACIES = [
    { id: 'farming_study', name: '耕读传家', emoji: '📖', cost: 50000, reputationCost: 1000, desc: '后代出生智力+10，科举成功率提升', effects: { intelligence: 10 } },
    { id: 'kindness', name: '积善之家', emoji: '🙏', cost: 50000, reputationCost: 2000, desc: '后代出生声望+10，灾难概率降低', effects: { reputation: 10 } },
    { id: 'commercial', name: '陶朱遗风', emoji: '💰', cost: 80000, reputationCost: 1000, desc: '后代出生携带第一桶金，经商收入提升', effects: { startMoney: 500 } },
    { id: 'martial_arts', name: '武穆遗书', emoji: '⚔️', cost: 60000, reputationCost: 1500, desc: '后代出生武力+10，从军起步职位提升', effects: { martial: 10 } },
];

// ---------- 商业帝国 (Phase 11) ----------
export const BUSINESS_TYPES = [
    { id: 'stall', name: '小摊贩', emoji: '摊', cost: 100, baseIncome: 20, risk: 0.1, volatility: 0.2, desc: '街边小摊，小本经营，风险低。' },
    { id: 'tea_shop', name: '茶馆', emoji: '🍵', cost: 800, baseIncome: 150, risk: 0.15, volatility: 0.3, desc: '谈天说地的好去处，收入稳定。' },
    { id: 'restaurant', name: '酒楼', emoji: '🍶', cost: 3000, baseIncome: 600, risk: 0.2, volatility: 0.4, desc: '客似云来，但易受时局影响。' },
    { id: 'silk_store', name: '绸缎庄', emoji: '👗', cost: 8000, baseIncome: 1800, risk: 0.25, volatility: 0.5, desc: '经营绫罗绸缎，利润丰厚但库存积压风险大。' },
    { id: 'jewelry_store', name: '珍宝阁', emoji: '💎', cost: 20000, baseIncome: 5000, risk: 0.3, volatility: 0.6, desc: '金银玉器，三年不开张，开张吃三年。' },
    { id: 'shipping_fleet', name: '远洋船队', emoji: '🚢', cost: 50000, baseIncome: 15000, risk: 0.4, volatility: 0.8, desc: '出海贸易，一本万利，但也可能葬身鱼腹。' },
];

// ---------- 成就系统 ----------
export const ACHIEVEMENTS = [
    { id: 'long_life', name: '长命百岁', desc: '活到100岁', condition: c => c.age >= 100, rarity: 'gold' },
    { id: 'big_family', name: '儿孙满堂', desc: '拥有至少10个子女', condition: c => c.children.length >= 10, rarity: 'purple' },
    { id: 'wealthy', name: '家财万贯', desc: '拥有10000两银子', condition: c => c.money >= 10000, rarity: 'gold' },
    { id: 'high_official', name: '位极人臣', desc: '官职达到一品（宰相/大将军）', condition: c => c.career && c.career.rank >= 6 && ['scholar', 'soldier'].includes(c.career.type), rarity: 'purple' },
    { id: 'master_craftsman', name: '一代宗师', desc: '成为工匠宗师', condition: c => c.career && c.career.type === 'craftsman' && c.career.rank >= 5, rarity: 'blue' },
    { id: 'business_tycoon', name: '富甲一方', desc: '成为皇商', condition: c => c.career && c.career.type === 'merchant' && c.career.rank >= 6, rarity: 'blue' },
    { id: 'many_wives', name: '三妻四妾', desc: '拥有至少5位妻妾', condition: c => c.spouses && c.spouses.length >= 5, rarity: 'blue' },
    { id: 'scholar_family', name: '书香门第', desc: '连续三代有人做官', condition: c => false, rarity: 'purple' }, // 需要特殊逻辑判断
    { id: 'perfect_stats', name: '六边形战士', desc: '所有属性都超过90', condition: c => c.health >= 90 && c.happiness >= 90 && c.intelligence >= 90 && c.martial >= 90 && c.charisma >= 90 && c.reputation >= 90, rarity: 'gold' },
    { id: 'landlord', name: '大地主', desc: '拥有至少500亩良田', condition: c => (c.property && c.property['2'] || 0) >= 500, rarity: 'blue' }, // 假设ID 2 是农田
];

// ---------- 子女培养 ----------
export const CHILD_TRAINING_METHODS = [
    { id: 'play', name: '放养玩耍', cost: 0, desc: '快乐成长（心情++，属性随机）', effects: { happiness: 5, randomStat: 2 } },
    { id: 'school', name: '私塾念书', cost: 20, desc: '学习圣贤书（才学++）', effects: { intelligence: 5, happiness: -1 } },
    { id: 'martial', name: '武馆习武', cost: 20, desc: '强身健体（武力++，健康++）', effects: { martial: 5, health: 3, happiness: -2 } },
    { id: 'business', name: '店铺学徒', cost: 10, desc: '学习经商（智力+，见识+）', effects: { intelligence: 2, charisma: 3 } },
    { id: 'art', name: '琴棋书画', cost: 30, desc: '陶冶情操（魅力++，心情+）', effects: { charisma: 6, happiness: 2 } },
    { id: 'medicine', name: '医馆学徒', cost: 15, desc: '悬壶济世（智力+，健康+）', effects: { intelligence: 3, health: 2 } },
];


// ---------- 职业专属选择事件 ----------
export const CAREER_CHOICE_EVENTS = {
    scholar: [
        {
            text: '📝 科举在即，有人出高价请你代笔。', minRank: 2, choices: [
                { text: '✍️ 代笔赚钱', effects: { wealth: 40 }, risk: { chance: 0.35, fail: { reputation: -30, career_demote: 2, intelligence: -5 }, failText: '被考官识破！你被取消功名！' } },
                { text: '❌ 严词拒绝', effects: { reputation: 8 } },
            ]
        },
        {
            text: '💰 一位富商深夜拜访，送上千两白银求你网开一面。', minRank: 5, choices: [
                { text: '🤑 收下贿赂', effects: { wealth: 80 }, risk: { chance: 0.4, fail: { reputation: -40, happiness: -20, career_demote: 2 }, failText: '⚠️ 东窗事发！你被御史弹劾，连降两级！' } },
                { text: '😤 义正言辞拒绝', effects: { reputation: 15, happiness: 5 } },
                { text: '🔍 暗中调查此人', effects: { reputation: 10, intelligence: 3 } },
            ]
        },
        {
            text: '⚖️ 一桩命案摆在你面前，被告是当地豪绅之子。', minRank: 5, choices: [
                { text: '⚖️ 秉公执法，依律判决', effects: { reputation: 20, happiness: 5 }, risk: { chance: 0.25, fail: { reputation: -10, happiness: -8 }, failText: '豪绅暗中报复，你处境艰难。' } },
                { text: '💰 收受好处，从轻发落', effects: { wealth: 50, reputation: -15 }, risk: { chance: 0.35, fail: { reputation: -35, career_demote: 1 }, failText: '百姓联名上告，你被查办降职！' } },
                { text: '🤔 拖延不判，等待上意', effects: { happiness: -5 } },
            ]
        },
        {
            text: '🏣️ 朝堂之上两派争斗，你必须选边站。', minRank: 6, choices: [
                { text: '👑 站在皇帝一方', effects: { reputation: 10 }, risk: { chance: 0.5, success: { reputation: 20, wealth: 30 }, fail: { reputation: -15 }, failText: '你选错了边，被冷落了。' } },
                { text: '🦊 两边都不得罪', effects: { intelligence: 5 }, risk: { chance: 0.3, fail: { reputation: -10 }, failText: '两边都不待见你。' } },
            ]
        },
        {
            text: '📜 有人密告同僚贪腐，证据确凿。', minRank: 5, choices: [
                { text: '📢 如实上报朝廷', effects: { reputation: 15 }, risk: { chance: 0.3, fail: { happiness: -10 }, failText: '同僚的党羽暗中给你使绦子。' } },
                { text: '🤫 私下警告他收敛', effects: { happiness: 3 } },
                { text: '🤝 与他同流合污', effects: { wealth: 40 }, risk: { chance: 0.5, fail: { reputation: -30, career_demote: 2 }, failText: '你被一起查办了！' } },
            ]
        },
    ],
    merchant: [
        {
            text: '🚢 有人找你走私禁品，利润惊人但风险极大。', minRank: 2, choices: [
                { text: '💰 铤而走险', effects: {}, risk: { chance: 0.45, success: { wealth: 100 }, fail: { wealth: -80, reputation: -25, career_demote: 1 }, failText: '官府查获！你的货物被没收，名声大损！' } },
                { text: '❌ 安分守己', effects: { happiness: 3 } },
            ]
        },
        {
            text: '🏪 同行联合打压你，要你退出这个行当。', minRank: 3, choices: [
                { text: '💪 针锋相对，打价格战', effects: { wealth: -30 }, risk: { chance: 0.55, success: { wealth: 50, reputation: 10 }, fail: { wealth: -40 }, failText: '价格战两败俱伤。' } },
                { text: '🤝 谈判合作，化敌为友', effects: { reputation: 5, intelligence: 3 } },
                { text: '🏃 暂避锋芒，另寻商机', effects: { intelligence: 5 } },
            ]
        },
        {
            text: '💎 你发现了一批来路不明的珍宝，价格极低。', minRank: 2, choices: [
                { text: '💰 低价收购转卖', effects: {}, risk: { chance: 0.4, success: { wealth: 60 }, fail: { wealth: -30, reputation: -15 }, failText: '原来是赃物！官府找上门来。' } },
                { text: '🚳 不碰来路不明的东西', effects: { reputation: 5 } },
            ]
        },
    ],
    soldier: [
        {
            text: '⚔️ 上级命令你屠杀战俸。', minRank: 2, choices: [
                { text: '😈 执行命令', effects: { martial: 5 }, risk: { chance: 0.4, fail: { reputation: -20, happiness: -15 }, failText: '此事传开，你背上了残暴之名。' } },
                { text: '🙅 抗命不从', effects: { reputation: 15, happiness: 5 }, risk: { chance: 0.3, fail: { career_demote: 1 }, failText: '你因抗命被降职。' } },
            ]
        },
        {
            text: '🗡️ 军中有人暗中哗变，拉拢你一起。', minRank: 3, choices: [
                { text: '🔔 立刻告发', effects: { reputation: 15, martial: 3 } },
                { text: '🤔 静观其变', effects: {}, risk: { chance: 0.5, fail: { reputation: -10, health: -10 }, failText: '哗变波及到你，差点丢了性命。' } },
                { text: '⚔️ 加入叛军', effects: {}, risk: { chance: 0.7, fail: { health: -30, reputation: -40, career_demote: 3 }, failText: '叛乱失败，你被捕入狱！', success: { wealth: 80, martial: 10 } } },
            ]
        },
    ],
    doctor: [
        {
            text: '💊 一位权贵请你开药，但他要的药方有害。', minRank: 2, choices: [
                { text: '💊 照办开药', effects: { wealth: 30 }, risk: { chance: 0.5, fail: { reputation: -25, happiness: -15 }, failText: '药害了人，你名声扫地。' } },
                { text: '🙅 拒绝并劝说', effects: { reputation: 10, happiness: 5 } },
            ]
        },
        {
            text: '🏥 瘟疫爆发，你可以趁机高价卖药。', minRank: 3, choices: [
                { text: '💰 趁机涨价', effects: { wealth: 50 }, risk: { chance: 0.4, fail: { reputation: -30 }, failText: '百姓怨声载道。' } },
                { text: '❤️ 义诊施药', effects: { reputation: 25, wealth: -20, health: -8, happiness: 10 } },
            ]
        },
    ],
    craftsman: [
        {
            text: '🔨 有人要你仿制名家作品，冒充真品出售。', minRank: 2, choices: [
                { text: '🎨 答应仿制', effects: { wealth: 35 }, risk: { chance: 0.4, fail: { reputation: -20 }, failText: '仿品被识破，你的名声受损。' } },
                { text: '❌ 坚持原创', effects: { reputation: 10, intelligence: 3 } },
            ]
        },
    ],
    farmer: [
        {
            text: '🌾 地主要涨租，你和佃农们商量对策。', minRank: 1, choices: [
                { text: '✊ 联合抗租', effects: {}, risk: { chance: 0.5, success: { reputation: 10, happiness: 8 }, fail: { wealth: -20, happiness: -10 }, failText: '抗租失败，被加了更多租。' } },
                { text: '😞 忍气吞声', effects: { happiness: -5 } },
            ]
        },
    ],
    priest: [
        {
            text: '☯️ 一位富人请你做法驱邪，但你知道他家并无邪祟。', minRank: 2, choices: [
                { text: '🎭 装模作样做法', effects: { wealth: 25 }, risk: { chance: 0.3, fail: { reputation: -15 }, failText: '被人揭穿，说你是骗子。' } },
                { text: '🙏 如实相告', effects: { reputation: 10, happiness: 5 } },
            ]
        },
    ],
};

// ---------- 婚配候选人模板 ----------
export const MARRIAGE_BACKGROUNDS = [
    { bg: '大家闺秀', desc: '名门望族之女', charismaReq: 0, successBase: 0.6, effects: { reputation: 8, wealth: 15 } },
    { bg: '小家碧玉', desc: '温婉可人', charismaReq: 0, successBase: 0.75, effects: { happiness: 8 } },
    { bg: '才女', desc: '饱读诗书', charismaReq: 10, successBase: 0.65, effects: { intelligence: 8, happiness: 5 } },
    { bg: '将门虎女', desc: '英姿飒爽', charismaReq: 15, successBase: 0.55, effects: { martial: 5, reputation: 5 } },
    { bg: '富商千金', desc: '家财万贯', charismaReq: 20, successBase: 0.5, effects: { wealth: 30 } },
    { bg: '青梅竹马', desc: '两小无猜', charismaReq: 0, successBase: 0.85, effects: { happiness: 12 } },
    { bg: '乡间姑娘', desc: '朴实善良', charismaReq: 0, successBase: 0.8, effects: { health: 5, happiness: 5 } },
    { bg: '官家小姐', desc: '知书达理', charismaReq: 25, successBase: 0.4, effects: { reputation: 15, intelligence: 3 } },
    { bg: '异域美人', desc: '风情万种', charismaReq: 30, successBase: 0.35, effects: { charisma: 8, happiness: 10 } },
    { bg: '才子佳人', desc: '才华横溢的公子', charismaReq: 10, successBase: 0.65, effects: { intelligence: 8, happiness: 5 } },
    { bg: '武林俊杰', desc: '一身好武艺', charismaReq: 15, successBase: 0.55, effects: { martial: 8, health: 3 } },
    { bg: '富家公子', desc: '锦衣玉食', charismaReq: 20, successBase: 0.5, effects: { wealth: 25 } },
];

// ---------- 角色外貌数据 ----------
export const AVATAR_DATA = {
    child: { male: '👦', female: '👧' },
    youth: { male: '🧑', female: '👩' },
    adult: { male: '👨', female: '👩' },
    middle: { male: '👨', female: '👩' },
    old: { male: '👴', female: '👵' },
    careerOutfits: {
        farmer: '👨‍🌾', merchant: '🧑‍💼', scholar: '🎓',
        soldier: '⚔️', craftsman: '🔨', doctor: '⚕️', priest: '☯️'
    }
};

// ---------- 头像图片数量 ----------
export const AVATAR_COUNTS = {
    male_high: 14,
    male_avg: 3,
    female_high: 4,
    female_avg: 3
};

// ---------- 出身专属事件 ----------
export const BACKGROUND_EVENTS = {
    '贫农之家': {
        child: [
            { text: '🌾 年幼便随父母下田劳作，手上满是老茧。', effects: { health: -2, martial: 2 } },
            { text: '📖 村里的私塾先生怜你聪明，免费教你识字。', effects: { intelligence: 5, happiness: 3 } },
            { text: '😢 家中断粮，靠野菜充饥度日。', effects: { health: -5, happiness: -5 } },
            { text: '💪 帮邻居干活换口粮，学会了不少手艺。', effects: { martial: 3, reputation: 2 } },
        ],
        youth: [
            { text: '🌧️ 遭遇旱灾，颗粒无收，全家勒紧裤腰带过日子。', effects: { wealth: -20, health: -3, happiness: -5 } },
            { text: '🤝 好心人資助你读书，或许能改变命运。', effects: { intelligence: 5, happiness: 8 } },
            { text: '💼 去镇上打短工，赚了些散碎银两。', effects: { wealth: 15, happiness: 2 } },
        ],
        adult: [
            { text: '🏚️ 茅草屋漏雨，修补了好几回。', effects: { wealth: -10, happiness: -3 } },
            { text: '📈 今年收成不错，总算攒了些银子。', effects: { wealth: 30, happiness: 5 } },
            { text: '🤕 劳累成疾，身体大不如前。', effects: { health: -8, happiness: -3 } },
        ]
    },
    '普通农家': {
        child: [
            { text: '🐄 在田间与牛为伴，无忧无虑。', effects: { happiness: 3, health: 2 } },
            { text: '📖 父亲省吃俭用送你上了私塾。', effects: { intelligence: 4 } },
        ],
        youth: [
            { text: '🌾 学会了父亲的耕种技巧，成了种田好手。', effects: { martial: 3, reputation: 2 } },
            { text: '🏘️ 帮邻里修缮房屋，在村中小有名气。', effects: { reputation: 5, happiness: 3 } },
        ],
        adult: [
            { text: '🏠 攒钱加盖了一间厢房。', effects: { wealth: -40, happiness: 5, reputation: 3 } },
            { text: '🌊 洪水冲毁了几亩田地。', effects: { wealth: -30, happiness: -8 } },
        ]
    },
    '商贾之家': {
        child: [
            { text: '🧮 自小跟在父亲的店铺里学打算盘。', effects: { intelligence: 5 } },
            { text: '💰 偷偷拿了店里的糕点，被父亲教训了一顿。', effects: { happiness: -2 } },
            { text: '📊 跟着掌柜学记账，数学特别好。', effects: { intelligence: 6 } },
        ],
        youth: [
            { text: '🏪 父亲让你独自看店，你做成了第一笔大买卖！', effects: { wealth: 50, happiness: 8, reputation: 3 } },
            { text: '💼 跟着商队走了一趟远路，见了大世面。', effects: { intelligence: 3, reputation: 3, charisma: 2 } },
            { text: '📉 一批货物受潮变质，亏损不少。', effects: { wealth: -60, happiness: -5 } },
        ],
        adult: [
            { text: '🤝 与外地商人结为合伙人，生意蒸蒸日上。', effects: { wealth: 80, reputation: 5 } },
            { text: '💸 被骗子坑了一笔大买卖。', effects: { wealth: -100, happiness: -8, reputation: -3 } },
            { text: '🏬 在城里开了第二间铺子。', effects: { wealth: -150, reputation: 8 }, type: 'important' },
        ]
    },
    '书香门第': {
        child: [
            { text: '📚 三岁开蒙，五岁能诵诗百首。', effects: { intelligence: 8 } },
            { text: '🎨 跟着母亲学琴棋书画，颇有天赋。', effects: { charisma: 5, intelligence: 3 } },
            { text: '✍️ 父亲亲自教你写字，一笔一划，端正做人。', effects: { intelligence: 4, reputation: 2 } },
        ],
        youth: [
            { text: '🎏 参加府试，名列前茅！', effects: { intelligence: 5, reputation: 10, happiness: 8 }, type: 'important' },
            { text: '📝 闭门苦读，为科举做准备。', effects: { intelligence: 6, health: -2 } },
            { text: '🏫 拜入名师门下，学识大进。', effects: { intelligence: 8, reputation: 5 } },
        ],
        adult: [
            { text: '📖 你写的文章在士林中广为传颂。', effects: { reputation: 10, intelligence: 3 }, type: 'important' },
            { text: '🎓 受邀在书院讲学，桃李满天下。', effects: { reputation: 8, happiness: 5, wealth: 20 } },
        ]
    },
    '武将世家': {
        child: [
            { text: '⚔️ 三岁习武，五岁能舞刀弄枪。', effects: { martial: 8 } },
            { text: '🏋️ 父亲每日督促你练武，不敢懈怠。', effects: { martial: 5, health: 3 } },
            { text: '🏇 学会了骑马射箭，英姿飒爽。', effects: { martial: 4, charisma: 3 } },
        ],
        youth: [
            { text: '🗡️ 在武举中崭露头角！', effects: { martial: 6, reputation: 8, happiness: 5 }, type: 'important' },
            { text: '💪 跟着老兵学习行军布阵之法。', effects: { martial: 5, intelligence: 3 } },
            { text: '🤕 练武受伤，休养了数月。', effects: { health: -8, martial: 2 } },
        ],
        adult: [
            { text: '⚔️ 平定匪患，立下军功！', effects: { reputation: 15, wealth: 50, martial: 5 }, type: 'important' },
            { text: '🏰 受命镇守边关，保家卫国。', effects: { reputation: 10, happiness: -3, martial: 3 } },
        ]
    },
    '官宦之家': {
        child: [
            { text: '🏯 在府邸中长大，锦衣玉食，养尊处优。', effects: { charisma: 5, happiness: 5 } },
            { text: '📚 请了最好的先生来教你读书。', effects: { intelligence: 8 } },
            { text: '🎭 跟着父亲出席宴会，学会了官场应酬。', effects: { charisma: 4, intelligence: 3 } },
        ],
        youth: [
            { text: '🏛️ 父亲的关系帮你谋了一个差事。', effects: { reputation: 8, wealth: 30 } },
            { text: '📜 受父亲牵连，家中被弹劾，惊险过关。', effects: { reputation: -10, happiness: -8, wealth: -50 } },
            { text: '🤝 结交了不少官家子弟，人脉广泛。', effects: { reputation: 5, charisma: 3 } },
        ],
        adult: [
            { text: '🏛️ 凭借家族势力在朝中站稳脚跟。', effects: { reputation: 10, wealth: 50 } },
            { text: '⚖️ 有人弹劾你父亲，家族风雨飘摇。', effects: { reputation: -15, happiness: -10, wealth: -80 } },
            { text: '🎉 父亲升迁，家族水涨船高。', effects: { reputation: 12, wealth: 60, happiness: 8 }, type: 'important' },
        ]
    },
    '皇亲国戚': {
        child: [
            { text: '👑 自小在宫中长大，见惯了富贵繁华。', effects: { charisma: 8, happiness: 5 } },
            { text: '📚 由翰林学士亲自教导，学识非凡。', effects: { intelligence: 10 } },
            { text: '🐴 御马监送来了一匹小马驹，你爱不释手。', effects: { happiness: 5, martial: 3 } },
            { text: '🏯 宫中勾心斗角，你被卷入了一场风波。', effects: { happiness: -5, intelligence: 3 } },
        ],
        youth: [
            { text: '👑 皇上赐了你一个爵位，荣耀加身！', effects: { reputation: 20, wealth: 200, happiness: 10 }, type: 'important' },
            { text: '🏰 分府别居，有了自己的府邸和仆从。', effects: { wealth: 100, happiness: 8, reputation: 5 } },
            { text: '⚠️ 卷入宫廷争斗，险些丧命。', effects: { health: -10, happiness: -15, reputation: -5 } },
            { text: '💰 皇帝赏赐黄金千两！', effects: { wealth: 500, happiness: 10 } },
        ],
        adult: [
            { text: '🏛️ 受封一方藩王，威震四方！', effects: { reputation: 25, wealth: 300 }, type: 'important' },
            { text: '⚠️ 被牵连入谋反案，差点满门抄斩！', effects: { reputation: -30, wealth: -500, happiness: -20 } },
            { text: '👑 陪皇帝出巡，风光无限。', effects: { reputation: 15, happiness: 8, wealth: 100 } },
            { text: '🏯 管理封地，百姓称颂。', effects: { reputation: 10, wealth: 80, happiness: 5 } },
        ],
        middle: [
            { text: '⚖️ 朝堂更迭，新皇登基，你的地位不稳了。', effects: { reputation: -10, happiness: -10 } },
            { text: '🏰 子孙众多，家族兴旺，尽享天伦。', effects: { happiness: 10, reputation: 5 } },
        ]
    }
};

// ---------- 出身职业限制 ----------
export const BACKGROUND_CAREER_ACCESS = {
    '贫农之家': { preferred: ['farmer'], restricted: ['scholar'], bonus: { farmer: 0.1 } },
    '普通农家': { preferred: ['farmer', 'craftsman'], restricted: [], bonus: { farmer: 0.05 } },
    '商贾之家': { preferred: ['merchant'], restricted: [], bonus: { merchant: 0.1 } },
    '书香门第': { preferred: ['scholar', 'doctor'], restricted: [], bonus: { scholar: 0.1 } },
    '武将世家': { preferred: ['soldier'], restricted: [], bonus: { soldier: 0.1 } },
    '官宦之家': { preferred: ['scholar', 'soldier'], restricted: [], bonus: { scholar: 0.08 } },
    '皇亲国戚': { preferred: ['scholar', 'soldier'], restricted: ['farmer'], bonus: { scholar: 0.12 } },
};

// ---------- 花钱事件 ----------
export const SPENDING_EVENTS = {
    education: [
        { text: '📖 聘请名师来家教书，花费{cost}两。', baseCost: [20, 50], req: { minChildren: 1 } },
        { text: '🏫 送孩子去书院读书，缴了{cost}两束脩。', baseCost: [15, 40], req: { minChildren: 1 } },
        { text: '📚 买了一套经史子集，花了{cost}两。', baseCost: [10, 30], bonus: { intelligence: 2 } },
        { text: '🎨 请了位画师教孩子丹青，花费{cost}两。', baseCost: [8, 25], req: { minChildren: 1 }, bonus: { charisma: 1 } },
    ],
    medical: [
        { text: '💊 身体不适，请郎中看病花了{cost}两。', baseCost: [5, 20], bonus: { health: 5 } },
        { text: '🏥 母亲染病，请名医诊治花了{cost}两。', baseCost: [15, 40], req: { parentAlive: true } },
        { text: '💉 配了一副滋补膏方，花了{cost}两。', baseCost: [10, 30], bonus: { health: 3 } },
        { text: '🩺 家中老人需要调养，汤药费用{cost}两。', baseCost: [8, 25], req: { parentAlive: true } },
    ],
    luxury: [
        { text: '💎 买了一件上好的丝绸衣裳，花了{cost}两。', baseCost: [20, 60], bonus: { charisma: 2, happiness: 3 } },
        { text: '🍷 买了几坛好酒宴请宾客，花了{cost}两。', baseCost: [10, 30], bonus: { happiness: 3, reputation: 2 } },
        { text: '🎭 请了戏班子来家唱戏，花了{cost}两。', baseCost: [15, 40], bonus: { happiness: 5 } },
        { text: '🏮 重新装修了宅子，花了{cost}两。', baseCost: [30, 80], bonus: { happiness: 5, charisma: 2 } },
        { text: '💍 给妻子买了一对金镯子，花了{cost}两。', baseCost: [15, 50], req: { hasSpouse: true }, bonus: { happiness: 5 } },
        { text: '🐴 买了一匹好马代步，花了{cost}两。', baseCost: [30, 100], bonus: { charisma: 2 } },
    ],
    festival: [
        { text: '🎆 过年张灯结彩，大摆宴席，花了{cost}两。', baseCost: [10, 30] },
        { text: '🏮 中秋合家团圆，买了不少月饼瓜果，花了{cost}两。', baseCost: [5, 15] },
        { text: '🎏 清明祭祖，修缮祖坟，花了{cost}两。', baseCost: [10, 25] },
        { text: '🎊 大办寿宴，宴请四方宾客，花了{cost}两。', baseCost: [20, 50], bonus: { reputation: 3, happiness: 5 } },
    ],
    disaster: [
        { text: '🔥 家中失火，损失了{cost}两的财物。', baseCost: [30, 100] },
        { text: '🌊 遭遇水灾，田产被毁，损失{cost}两。', baseCost: [20, 80] },
        { text: '🦟 家人染上瘟疫，求医问药花了{cost}两。', baseCost: [20, 60], bonus: { health: -3 } },
        { text: '🕵️ 遭贼偷窃，丢失了{cost}两银子。', baseCost: [15, 50] },
        { text: '⚖️ 惹上官司，打点上下花了{cost}两。', baseCost: [20, 80], bonus: { reputation: -3 } },
    ],
    charity: [
        { text: '🙏 捐资修桥铺路，花了{cost}两，乡邻感恩。', baseCost: [15, 50], bonus: { reputation: 5, happiness: 3 } },
        { text: '🍚 灾年施粥济贫，花了{cost}两。', baseCost: [10, 40], bonus: { reputation: 8, happiness: 5 } },
        { text: '🏛️ 向寺庙捐了{cost}两香火钱。', baseCost: [5, 20], bonus: { happiness: 2, reputation: 2 } },
    ],
    elite_luxury: [
        { text: '🏺 花{cost}两购得前朝古董，爱不释手。', baseCost: [1000, 3000], bonus: { happiness: 10, intelligence: 5 } },
        { text: '🐎 从西域购得汗血宝马，花费{cost}两。', baseCost: [2000, 5000], bonus: { martial: 8, reputation: 5, charisma: 5 } },
        { text: '🏮 举办盛大的游园会，全城轰动，花费{cost}两。', baseCost: [3000, 8000], bonus: { reputation: 15, happiness: 10, charisma: 5 } },
        { text: '🏗️ 扩建家族祠堂，极尽奢华，花费{cost}两。', baseCost: [5000, 10000], bonus: { reputation: 20, happiness: 5 } },
    ],
    grand_charity: [
        { text: '🏫 独资捐建了一所书院，广纳寒门学子，花费{cost}两。', baseCost: [2000, 5000], bonus: { reputation: 25, intelligence: 3 } },
        { text: '🌉 捐修了一座跨江大桥，造福一方，花费{cost}两。', baseCost: [3000, 6000], bonus: { reputation: 30 } },
        { text: '🍚 设立了一座养济院，收留孤寡老人，花费{cost}两。', baseCost: [1000, 3000], bonus: { reputation: 20, happiness: 8 } },
    ]
};
