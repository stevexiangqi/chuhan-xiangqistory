const CH3_STORY = {
    intro: [
        { speaker: '劉邦（帥）', text: '「韓元帥！步兵推進雖穩，但要奇襲楚軍，是否仍未足夠？」' },
        { speaker: '韓信', text: '「主公說得對！所謂『兵貴神速』，我已命工匠連夜趕製出一批重裝戰車，只要前方沒有阻礙，便能日行千里、橫掃千軍！」' },
        { speaker: '系統教學', text: '【速度對比體驗】看棋盤上：左側「步兵」與右側「戰車」距離敵營同樣有 7 格之遙。請先點擊移動一次左側的「步兵(兵)」，感受步兵的行軍速度！' }
    ],
    q1Done: [
        { speaker: '劉邦（帥）', text: '「好快的戰車！步兵要走七回合的路程，戰車一回合便已直搗黃龍！」' },
        { speaker: '系統教學', text: '【練習 2／3：橫掃千軍】「車」不能斜走，遇到不在同一條線上的敵人，需要分兩步走（先直走對齊橫線，再橫向衝鋒）。請分兩步吃掉左上方的楚軍糧官！' }
    ],
    q2Done: [
        { speaker: '韓信', text: '「不錯！戰車直來直往，縱橫馳騁無人能擋！」' },
        { speaker: '系統教學', text: '【練習 3／3：不可越子】注意！「車」雖然走得遠，但「不能跳過任何棋子」。正前方有己方步兵擋路，請繞從右側空路迂迴，吃掉後方的楚軍精銳！' }
    ],
    complete: [
        { speaker: '韓信', text: '「雖然戰車看似神勇，但仍有其不足之處...來人！快請張司徒共謀上策！」' },
        { speaker: '系統提示', text: '🎉 恭喜完成【第三關：兵貴神速・戰車奇襲】！接下來進入第四關研發投石車！' }
    ]
};

let ch3Step = 0;

function startChapter3() {
    const pImg = document.getElementById('prologue-img');
    const mTitle = document.getElementById('main-game-title');
    if (pImg) pImg.style.display = 'none';
    if (mTitle) mTitle.style.display = 'none';

    const ov = document.getElementById('blackout-overlay');
    ov.style.background = '#000';
    document.getElementById('start-btn').style.display = 'none';
    document.getElementById('blackout-text').innerHTML = '第三關：兵貴神速・戰車奇襲<br><span style="color:#f1c40f;">韓信</span> 親造重裝戰車，橫掃千軍！';
    ov.style.display = 'flex'; setTimeout(() => ov.style.opacity = '1', 50);

    setTimeout(() => {
        ch3Step = 1;
        pieces = [
            // 左側縱線：步兵（起點 y=8，目標 y=1）
            { id: 'demo_pawn', type: 'pawn', side: 'red', avatar: '⚔️', char: '兵', name: '步兵(1格)', x: 2, y: 8 },
            { id: 'demo_target', type: 'obstacle', side: 'obstacle', avatar: '⛺', char: '卒', name: '楚營', x: 2, y: 1 },

            // 右側縱線：戰車（起點 y=8，目標 y=1）
            { id: 'car', type: 'rook', side: 'red', avatar: '🛞', char: '車', name: '戰車(任意)', x: 6, y: 8 },
            { id: 't1', type: 'pawn', side: 'black', avatar: '🗼', char: '卒', name: '哨塔', x: 6, y: 1 }
        ];
        renderPieces(); ov.style.opacity = '0';
        setTimeout(() => {
            ov.style.display = 'none';
            document.getElementById('chapter-title').innerText = '第三關（練習 1/3）：步兵 vs 戰車速度對比';
            document.getElementById('quest-hint').innerText = '步驟一：先點擊移動左側「步兵」（只能走1格），再點右側「戰車」一飛沖天！';
            playDialogue(CH3_STORY.intro, () => {
                state = 'MOVE_ROOK';
                // 預設先選中「步兵」，讓玩家看到只有 1 個綠點！
                selectedPiece = pieces.find(p => p.id === 'demo_pawn');
                renderPieces();
            });
        }, 1000);
    }, 1800);
}

function handleRookMove(x, y) {
    const enemy = pieces.find(p => p.x === x && p.y === y && p.side === 'black');
    selectedPiece.x = x; selectedPiece.y = y;
    if (enemy) pieces = pieces.filter(p => p.id !== enemy.id);
    renderPieces();

    if (ch3Step === 1 && enemy) {
        ch3Step = 2; selectedPiece = null;
        pieces = [
            { id: 'car', type: 'rook', side: 'red', avatar: '🛞', char: '車', name: '戰車', x: x, y: y },
            { id: 't2', type: 'pawn', side: 'black', avatar: '💰', char: '卒', name: '糧官', x: 1, y: 3 }
        ];
        renderPieces();
        document.getElementById('chapter-title').innerText = '第三關（練習 2/3）：橫掃千軍';
        document.getElementById('quest-hint').innerText = '練習 2：分兩步走直線（先直走再橫移），吃掉左上方的楚軍糧官！';
        playDialogue(CH3_STORY.q1Done, () => { selectedPiece = pieces[0]; renderPieces(); });
    } else if (ch3Step === 2 && enemy) {
        ch3Step = 3; selectedPiece = null;
        pieces.push(
            { id: 'blk', type: 'obstacle', side: 'obstacle', avatar: '🛡️', char: '兵', name: '友軍', x: 1, y: 1 },
            { id: 't3', type: 'pawn', side: 'black', avatar: '⚔️', char: '卒', name: '精銳', x: 1, y: 0 }
        );
        renderPieces();
        document.getElementById('chapter-title').innerText = '第三關（練習 3/3）：避開阻擋';
        document.getElementById('quest-hint').innerText = '練習 3：戰車不能越過友軍！請從右側空路繞道吃掉敵軍精銳！';
        playDialogue(CH3_STORY.q2Done, () => { selectedPiece = pieces[0]; renderPieces(); });
    } else if (ch3Step === 3 && enemy) {
        selectedPiece = null; state = 'DONE'; renderPieces();
        document.getElementById('quest-hint').innerText = '✅ 第三關通關！已精通戰車走法！';
        playDialogue(CH3_STORY.complete, startChapter4);
    }
}