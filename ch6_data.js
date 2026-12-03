const CH6_STORY = {
    intro: [
        { speaker: '劉邦（帥）', text: '「項羽你給我出來！」' },
        { speaker: '項羽（將）', text: '「劉邦你這！！！！」' },
        { speaker: '韓信（帥）', text: '「當日項羽你剛愎自用，沒想到最終被一個當初你放棄的人擊敗吧！」' },
        { speaker: '項羽（將）', text: '「韓信你不要太自信！我西楚霸王仍未輸！楚軍子弟跟我迎擊對手！」' },
        { speaker: '楚軍眾將', text: '「衝啊！！！！」' },
        { speaker: '系統教學', text: '⚔️【終局大考驗・20 連戰】兩軍正式交鋒！部分高難度關卡需要先走位「捉」住敵軍要害，再一擊殲滅！' }
    ],
     complete: [
        { speaker: '項羽（將）', text: '「天亡我也，非戰之罪也……！」' },
        { speaker: '', text: '鏡頭緩緩拉回冰冷的未央宮地牢，牢內地板上縱橫交錯了數十條線...' },
        { speaker: '韓信', text: '「這盤棋，我贏了霸王，卻敗給呂后。算盡了沙場，卻算漏了人心！後世之人，就用這方寸棋盤，繼續演繹這場千古博弈吧。」' },
        { speaker: '系統提示', text: '🏆 恭喜全破《楚漢棋譚》！你已成為真正的象棋大師！' }
    ]
};

// 開場對峙大陣（紅黑兩軍滿編列陣叫陣，非題目）
const CH6_FACEOFF_PCS = [
    {id:'f1',tp:'king',sd:'black',av:'🐎',ch:'將',nm:'項羽',x:4,y:0},{id:'f2',tp:'advisor',sd:'black',av:'🛡️',ch:'士',nm:'楚衛',x:3,y:0},{id:'f3',tp:'advisor',sd:'black',av:'🛡️',ch:'士',nm:'楚衛',x:5,y:0},
    {id:'f4',tp:'rook',sd:'black',av:'🛞',ch:'車',nm:'楚車',x:1,y:1},{id:'f5',tp:'rook',sd:'black',av:'🛞',ch:'車',nm:'楚車',x:7,y:1},{id:'f6',tp:'horse',sd:'black',av:'🐎',ch:'馬',nm:'楚騎',x:2,y:2},{id:'f7',tp:'horse',sd:'black',av:'🐎',ch:'馬',nm:'楚騎',x:6,y:2},
    {id:'f8',tp:'pawn',sd:'black',av:'⚔️',ch:'卒',nm:'楚卒',x:2,y:3},{id:'f9',tp:'pawn',sd:'black',av:'⚔️',ch:'卒',nm:'楚卒',x:4,y:3},{id:'f10',tp:'pawn',sd:'black',av:'⚔️',ch:'卒',nm:'楚卒',x:6,y:3},
    {id:'r1',tp:'king',sd:'red',av:'👑',ch:'帥',nm:'劉邦',x:4,y:9},{id:'r2',tp:'advisor',sd:'red',av:'🪭',ch:'仕',nm:'張良',x:3,y:9},{id:'r3',tp:'advisor',sd:'red',av:'📜',ch:'仕',nm:'蕭何',x:5,y:9},
    {id:'r4',tp:'rook',sd:'red',av:'🛞',ch:'車',nm:'韓信車',x:1,y:8},{id:'r5',tp:'cannon',sd:'red',av:'💣',ch:'炮',nm:'霹靂炮',x:7,y:8},{id:'r6',tp:'horse',sd:'red',av:'🐎',ch:'馬',nm:'奇兵',x:2,y:7},{id:'r7',tp:'elephant',sd:'red',av:'🪓',ch:'相',nm:'樊噲',x:6,y:7},
    {id:'r8',tp:'pawn',sd:'red',av:'🔥',ch:'兵',nm:'漢兵',x:2,y:6},{id:'r9',tp:'pawn',sd:'red',av:'🔥',ch:'兵',nm:'漢兵',x:4,y:6},{id:'r10',tp:'pawn',sd:'red',av:'🔥',ch:'兵',nm:'漢兵',x:6,y:6}
];

// 20 道吃子題（含 4 題兩步「捉吃」進階題）
const CH6_PUZZLES = [
    // 【車 4題】
    { title: '【車 1/4】長驅直入', hint: '用戰車直線衝鋒吃掉遠方楚兵', pcs: [{id:'p',tp:'rook',sd:'red',av:'🛞',ch:'車',nm:'戰車',x:4,y:8},{id:'e',tp:'pawn',sd:'black',av:'🛡️',ch:'卒',nm:'楚兵',x:4,y:1}] },
    { title: '【車 2/4】橫掃千軍', hint: '戰車橫向移動吃掉側翼敵軍', pcs: [{id:'p',tp:'rook',sd:'red',av:'🛞',ch:'車',nm:'戰車',x:1,y:4},{id:'e',tp:'pawn',sd:'black',av:'🚩',ch:'卒',nm:'旗手',x:7,y:4}] },
    { title: '【車 3/4】避開阻擋', hint: '左路有巨石阻擋，用右側戰車直取敵營', pcs: [{id:'p1',tp:'rook',sd:'red',av:'🛞',ch:'車',nm:'左車',x:2,y:7},{id:'o',tp:'obstacle',sd:'obs',av:'🪨',ch:'石',nm:'巨石',x:2,y:4},{id:'p2',tp:'rook',sd:'red',av:'🛞',ch:'車',nm:'右車',x:6,y:7},{id:'e',tp:'pawn',sd:'black',av:'⛺',ch:'卒',nm:'楚營',x:6,y:2}] },
    { title: '【車 4/4・進階捉吃】轉角捉將', hint: '先橫移戰車對齊敵將直線（捉），第二步直衝吃掉！', pcs: [{id:'p',tp:'rook',sd:'red',av:'🛞',ch:'車',nm:'戰車',x:1,y:6},{id:'e',tp:'pawn',sd:'black',av:'⚔️',ch:'卒',nm:'楚將',x:5,y:1}] },

    // 【馬 4題】
    { title: '【馬 1/4】日字奇襲', hint: '輕騎走日字吃掉斜角楚兵', pcs: [{id:'p',tp:'horse',sd:'red',av:'🐎',ch:'馬',nm:'輕騎',x:4,y:6},{id:'e',tp:'pawn',sd:'black',av:'🛡️',ch:'卒',nm:'楚兵',x:5,y:4}] },
    { title: '【馬 2/4】避開絆馬腳', hint: '前方被絆住，改往右側跳日字吃敵', pcs: [{id:'p',tp:'horse',sd:'red',av:'🐎',ch:'馬',nm:'輕騎',x:4,y:6},{id:'o',tp:'obstacle',sd:'obs',av:'🪵',ch:'樁',nm:'絆馬',x:4,y:5},{id:'e',tp:'pawn',sd:'black',av:'🏹',ch:'卒',nm:'弓兵',x:6,y:5}] },
    { title: '【馬 3/4】臥槽突擊', hint: '跳日字直插九宮旁側吃掉護衛', pcs: [{id:'p',tp:'horse',sd:'red',av:'🐎',ch:'馬',nm:'輕騎',x:2,y:4},{id:'e',tp:'pawn',sd:'black',av:'🥷',ch:'卒',nm:'護衛',x:3,y:2}] },
    { title: '【馬 4/4・進階捉吃】連環馬捉敵', hint: '先跳日字逼近敵軍側翼（捉），第二步再跳日字吃掉！', pcs: [{id:'p',tp:'horse',sd:'red',av:'🐎',ch:'馬',nm:'輕騎',x:2,y:7},{id:'e',tp:'pawn',sd:'black',av:'🗡️',ch:'卒',nm:'刺客',x:5,y:4}] },

    // 【炮 4題】
    { title: '【炮 1/4】借敵為架', hint: '投石車隔著敵盾轟炸後方目標', pcs: [{id:'p',tp:'cannon',sd:'red',av:'💣',ch:'炮',nm:'投石',x:4,y:8},{id:'o',tp:'obstacle',sd:'obs',av:'🛡️',ch:'盾',nm:'楚盾',x:4,y:5},{id:'e',tp:'pawn',sd:'black',av:'🗼',ch:'卒',nm:'箭塔',x:4,y:1}] },
    { title: '【炮 2/4】借兵打牛', hint: '隔著己方友軍橫向轟炸楚騎', pcs: [{id:'p',tp:'cannon',sd:'red',av:'💣',ch:'炮',nm:'投石',x:1,y:5},{id:'o',tp:'obstacle',sd:'obs',av:'⚔️',ch:'兵',nm:'友軍',x:4,y:5},{id:'e',tp:'pawn',sd:'black',av:'🏇',ch:'卒',nm:'楚騎',x:7,y:5}] },
    { title: '【炮 3/4】選對炮台', hint: '左炮隔兩子打不到，用右炮單架轟敵', pcs: [{id:'p1',tp:'cannon',sd:'red',av:'💣',ch:'炮',nm:'左炮',x:2,y:8},{id:'o1',tp:'obstacle',sd:'obs',av:'🪨',ch:'石',nm:'石一',x:2,y:6},{id:'o2',tp:'obstacle',sd:'obs',av:'🪨',ch:'石',nm:'石二',x:2,y:4},{id:'p2',tp:'cannon',sd:'red',av:'💣',ch:'炮',nm:'右炮',x:6,y:8},{id:'o3',tp:'obstacle',sd:'obs',av:'🪨',ch:'石',nm:'單石',x:6,y:4},{id:'e',tp:'pawn',sd:'black',av:'⛺',ch:'卒',nm:'糧倉',x:6,y:1}] },
    { title: '【炮 4/4・進階捉吃】移炮捉架', hint: '先橫移投石車躲到巨石後方（捉），第二步隔石轟掉軍師！', pcs: [{id:'p',tp:'cannon',sd:'red',av:'💣',ch:'炮',nm:'投石',x:2,y:7},{id:'o',tp:'obstacle',sd:'obs',av:'🪨',ch:'石',nm:'巨石',x:5,y:4},{id:'e',tp:'pawn',sd:'black',av:'📜',ch:'卒',nm:'軍師',x:5,y:1}] },

    // 【兵卒 2題（過河前後）】
    { title: '【兵 1/2】未過河前進', hint: '未過河的兵只能直走一步吃敵', pcs: [{id:'p',tp:'pawn',sd:'red',av:'⚔️',ch:'兵',nm:'步兵',x:4,y:6},{id:'e',tp:'pawn',sd:'black',av:'🛡️',ch:'卒',nm:'楚卒',x:4,y:5}] },
    { title: '【兵 2/2・進階捉吃】過河卒追捉', hint: '過河卒先橫移一步逼近（捉），第二步吃掉敵兵！', pcs: [{id:'p',tp:'pawn',sd:'red',av:'🔥',ch:'兵',nm:'過河卒',x:3,y:3},{id:'e',tp:'pawn',sd:'black',av:'🚩',ch:'卒',nm:'楚兵',x:5,y:3}] },

    // 【士 2題】
    { title: '【士 1/2】張良斜刺', hint: '九宮內走斜線吃掉潛入刺客', pcs: [{id:'p',tp:'advisor',sd:'red',av:'🪭',ch:'仕',nm:'張良',x:3,y:9},{id:'e',tp:'pawn',sd:'black',av:'🥷',ch:'卒',nm:'刺客',x:4,y:8}] },
    { title: '【士 2/2】蕭何護主', hint: '從九宮中心走斜線退敵', pcs: [{id:'p',tp:'advisor',sd:'red',av:'📜',ch:'仕',nm:'蕭何',x:4,y:8},{id:'e',tp:'pawn',sd:'black',av:'🗡️',ch:'卒',nm:'死士',x:5,y:7}] },

    // 【象 2題】
    { title: '【相 1/2】樊噲田字斬', hint: '走田字對角線吃掉過河斥候', pcs: [{id:'p',tp:'elephant',sd:'red',av:'🪓',ch:'相',nm:'樊噲',x:6,y:9},{id:'e',tp:'pawn',sd:'black',av:'🗡️',ch:'卒',nm:'斥候',x:8,y:7}] },
    { title: '【相 2/2】避開塞象眼', hint: '左路塞象眼，往右走田字退敵', pcs: [{id:'p',tp:'elephant',sd:'red',av:'🐎',ch:'相',nm:'夏侯嬰',x:4,y:7},{id:'o',tp:'obstacle',sd:'obs',av:'📦',ch:'阻',nm:'糧草',x:3,y:6},{id:'e',tp:'pawn',sd:'black',av:'🛡️',ch:'卒',nm:'楚兵',x:6,y:5}] },

    // 【帥／將 2題】
    { title: '【帥 1/2】御駕親征', hint: '九宮內走直線吃掉逼近的敵卒', pcs: [{id:'p',tp:'king',sd:'red',av:'👑',ch:'帥',nm:'劉邦',x:4,y:9},{id:'e',tp:'pawn',sd:'black',av:'⚔️',ch:'卒',nm:'先鋒',x:4,y:8}] },
    { title: '【帥 2/2】九宮定鼎', hint: '劉邦橫移一格親手拿下最後敵將！', pcs: [{id:'p',tp:'king',sd:'red',av:'👑',ch:'帥',nm:'劉邦',x:4,y:8},{id:'e',tp:'king',sd:'black',av:'🐎',ch:'將',nm:'項羽',x:5,y:8}] }
];