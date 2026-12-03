const CH4_STORY = {
    intro: [
        { speaker: '韓信', text: '「戰車在平原作戰雖然所向披靡，但也有致命弱點——一旦前方有障礙物擋路，便無法越過！」' },
        { speaker: '張良（仕）', text: '「韓將軍不必操心，臣有一計！若在戰車上加裝巨石與槓桿投擲器，便可借力發射、隔空打擊！」' },
        { speaker: '（旁白）', text: '於是兩位漢軍奇才聯手改良戰車，研發出威力驚人的『投石車（大炮雛形）』！' },
        { speaker: '系統教學', text: '【車與炮的實戰對比】看棋盤上：上方「戰車」被巨石擋住，繞路要走整整 3 步才能吃到楚營；而下方「投石車(炮)」卻能【借巨石為炮台】，只需 1 步隔山打牛！' },
        { speaker: '系統教學', text: '【練習 1／4】你可以先點上方「戰車」感受繞路之苦，再點擊下方「投石車(炮)」一擊隔石轟炸楚營！' }
    ],
    q1Done: [
        { speaker: '韓信', text: '「妙哉！戰車要繞三步的障礙，投石車一發便已命中，且無論敵我棋子皆可當炮台！」' },
        { speaker: '系統教學', text: '【練習 2／4：移形換位】「炮」平時走直線不吃子時，與「車」一樣不能越過棋子。請先將投石車「橫向移動」到左側友軍後方，借友軍作炮台，再轟掉遠方的敵軍哨塔！' }
    ],
    q2Done: [
        { speaker: '韓信', text: '「好精準的拋物線！那若敵人面前同時堆了兩層障礙呢？」' },
        { speaker: '張良（仕）', text: '「阻礙太多會遮蔽視線、不易瞄準，必須剛好『只隔一顆』才能發射！」' },
        { speaker: '系統教學', text: '【練習 3／4：阻礙太多難瞄準】前方中路有「兩個」阻礙物，無法直接開炮！請將投石車橫移到右側，借用只有「單一巨石」的路線擊毀敵軍！' }
    ],
    q3Done: [
        { speaker: '張良（仕）', text: '「還有一點切記：投石車沒有基準點便無法測距，若前方完全空曠（0個阻礙），反而是打不到敵人的！」' },
        { speaker: '系統教學', text: '【練習 4／4：無架不打】左側敵兵面前空無一物，直接對準也打不到！請橫移投石車，借用中央巨石作炮台，將其一舉殲滅！' }
    ],
    complete: [
        { speaker: '韓信', text: '「有戰車衝鋒陷陣，又有投石車隔山打牛，楚軍防線已形同虛設！」' },
        { speaker: '系統提示', text: '🎉 恭喜完成【第四關：霹靂神機・投石車】！你已徹底掌握「炮」的移動與隔山打牛規則！' }
    ]
};

let ch4Step = 0;

function startChapter4() {
    const pImg = document.getElementById('prologue-img');
    const mTitle = document.getElementById('main-game-title');
    if (pImg) pImg.style.display = 'none';
    if (mTitle) mTitle.style.display = 'none';

    const ov = document.getElementById('blackout-overlay');
    ov.style.background = '#000';
    document.getElementById('start-btn').style.display = 'none';
    document.getElementById('blackout-text').innerHTML = '第四關：霹靂神機・投石車<br><span style="color:#48dbfb;">張良</span>獻計改良戰車，隔山打牛！';
    ov.style.display = 'flex'; setTimeout(() => ov.style.opacity = '1', 50);

    setTimeout(() => {
        ch4Step = 1;
        pieces = [
            // 上方橫線對照組：可點擊的「戰車」，被巨石擋住（繞路要走 3 步）
            { id: 'demo_rook', type: 'rook', side: 'red', avatar: '🛞', char: '車', name: '戰車(3步)', x: 1, y: 2 },
            { id: 'demo_stone', type: 'obstacle', side: 'obstacle', avatar: '🪨', char: '石', name: '巨石', x: 4, y: 2 },
            { id: 'demo_camp', type: 'obstacle', side: 'obstacle', avatar: '⛺', char: '卒', name: '楚營', x: 7, y: 2 },

            // 下方橫線實戰組：「炮」借巨石當炮台（只需 1 步隔山打牛）
            { id: 'cannon', type: 'cannon', side: 'red', avatar: '💣', char: '炮', name: '投石車(1步)', x: 1, y: 7 },
            { id: 'shield', type: 'obstacle', side: 'obstacle', avatar: '🪨', char: '石', name: '巨石', x: 4, y: 7 },
            { id: 't1', type: 'pawn', side: 'black', avatar: '⛺', char: '卒', name: '楚營', x: 7, y: 7 }
        ];
        renderPieces(); ov.style.opacity = '0';
        setTimeout(() => {
            ov.style.display = 'none';
            document.getElementById('chapter-title').innerText = '第四關（練習 1/4）：戰車(3步) vs 投石車(1步)';
            document.getElementById('quest-hint').innerText = '練習 1：先點上方「戰車」看它被巨石卡住，再點下方「投石車(炮)」一擊轟炸楚營！';
            playDialogue(CH4_STORY.intro, () => {
                state = 'MOVE_CANNON';
                // 預設先選中「戰車」，讓玩家親眼看到前方被巨石擋住、必須走3步繞路！
                selectedPiece = pieces.find(p => p.id === 'demo_rook');
                renderPieces();
            });
        }, 1000);
    }, 1800);
}

function handleCannonMove(x, y) {
    const enemy = pieces.find(p => p.x === x && p.y === y && p.side === 'black');
    selectedPiece.x = x; selectedPiece.y = y;
    if (enemy) pieces = pieces.filter(p => p.id !== enemy.id);
    renderPieces();

    if (ch4Step === 1 && enemy) {
        ch4Step = 2; selectedPiece = null;
        pieces = [
            { id: 'cannon', type: 'cannon', side: 'red', avatar: '💣', char: '炮', name: '投石車', x: 4, y: 8 },
            { id: 'ally', type: 'obstacle', side: 'obstacle', avatar: '⚔️', char: '兵', name: '友軍', x: 1, y: 6 },
            { id: 't2', type: 'pawn', side: 'black', avatar: '🗼', char: '卒', name: '箭塔', x: 1, y: 1 }
        ];
        renderPieces();
        document.getElementById('chapter-title').innerText = '第四關（練習 2/4）：借兵為架';
        document.getElementById('quest-hint').innerText = '練習 2：先橫移投石車到左側友軍後方，再隔著友軍轟掉箭塔！';
        playDialogue(CH4_STORY.q1Done, () => { selectedPiece = pieces[0]; renderPieces(); });
    } else if (ch4Step === 2 && enemy) {
        ch4Step = 3; selectedPiece = null;
        pieces = [
            { id: 'cannon', type: 'cannon', side: 'red', avatar: '💣', char: '炮', name: '投石車', x: 4, y: 8 },
            { id: 'obs1', type: 'obstacle', side: 'obstacle', avatar: '🪨', char: '石', name: '巨石', x: 4, y: 6 },
            { id: 'obs2', type: 'obstacle', side: 'obstacle', avatar: '🛡️', char: '盾', name: '楚盾', x: 4, y: 4 },
            { id: 'obs3', type: 'obstacle', side: 'obstacle', avatar: '🪨', char: '石', name: '單石', x: 7, y: 5 },
            { id: 't3', type: 'pawn', side: 'black', avatar: '⚔️', char: '卒', name: '楚將', x: 7, y: 2 }
        ];
        renderPieces();
        document.getElementById('chapter-title').innerText = '第四關（練習 3/4）：阻礙太多難瞄準';
        document.getElementById('quest-hint').innerText = '練習 3：中路有兩個阻礙打不到！橫移到右側借「單石」轟掉楚將！';
        playDialogue(CH4_STORY.q2Done, () => { selectedPiece = pieces[0]; renderPieces(); });
    } else if (ch4Step === 3 && enemy) {
        ch4Step = 4; selectedPiece = null;
        pieces = [
            { id: 'cannon', type: 'cannon', side: 'red', avatar: '💣', char: '炮', name: '投石車', x: 7, y: 8 },
            { id: 'obs4', type: 'obstacle', side: 'obstacle', avatar: '🪨', char: '石', name: '巨石', x: 4, y: 5 },
            { id: 't4', type: 'pawn', side: 'black', avatar: '🏇', char: '卒', name: '楚騎', x: 2, y: 5 }
        ];
        renderPieces();
        document.getElementById('chapter-title').innerText = '第四關（練習 4/4）：無架不打';
        document.getElementById('quest-hint').innerText = '練習 4：炮不能直接吃子！移到右側借巨石當炮台，橫向轟掉楚騎！';
        playDialogue(CH4_STORY.q3Done, () => { selectedPiece = pieces[0]; renderPieces(); });
    } else if (ch4Step === 4 && enemy) {
        selectedPiece = null; state = 'DONE'; renderPieces();
        document.getElementById('quest-hint').innerText = '✅ 第四關通關！已精通投石車（炮）的隔山打牛！';
        playDialogue(CH4_STORY.complete, startChapter5);
    }
}