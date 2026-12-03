const CH5_STORY = {
    intro: [
        { speaker: '劉邦（帥）', text: '「韓元帥，現時遠程武器也足夠了，但是楚軍亦有高人謀士，如果他們兵力分開不在一直線上，戰車和投石車的威力豈不大大下降？」' },
        { speaker: '韓信', text: '「主公有理！所以我已提早和蕭何溝通好，秘密訓練了一支精良騎兵隊伍，專門應付這種情況，他們會成為漢軍的又一支奇兵！」' },
        { speaker: '（旁白）', text: '鏡頭轉向漢軍校場，一隊裝備精良的輕騎兵（馬）整裝待發，馬蹄聲震天！' },
        { speaker: '系統教學', text: '【車、炮、馬的各自優勢】「車」直線無敵、「炮」隔山打牛，但兩者都只能走直橫線；唯有「馬」專走【日字（先直一格、再斜一格）】，專破斜對角的盲區！' },
        { speaker: '系統教學', text: '【訓練 1／4：日字奇襲】看左側的戰車與投石車，面對斜角楚哨完全一擊打不到；請操控右側「輕騎(馬)」走日字 1 步踏破敵陣！' }
    ],
    q1Done: [
        { speaker: '劉邦（帥）', text: '「漂亮！戰車和投石車打不到的斜角死角，正是騎兵最擅長的突襲路線！」' },
        { speaker: '系統教學', text: '【訓練 2／4：八面威風】「馬」在空曠處最多能往八個方向跳躍日字。請連續走「2 步日字」迂迴包抄，吃掉遠方的楚軍傳令兵！' }
    ],
    q2Done: [
        { speaker: '劉邦（帥）', text: '「騎兵如此靈活，豈不是天下無敵了？」' },
        { speaker: '韓信', text: '「主公切莫大意，騎兵最怕『絆馬索』——只要起跳方向緊貼著一顆棋子，戰馬便會被絆住馬腿，無法起跳！」' },
        { speaker: '系統教學', text: '【訓練 3／4：絆馬腳（蹩馬腿）】看！騎兵「正前方」與「右方」都被拒馬樁緊貼擋住，往前的日字跳點全數失效！請改從「左側無阻擋方向」起跳，走 2 步吃掉楚將！' }
    ],
    q3Done: [
        { speaker: '劉邦（帥）', text: '「好！懂得避開絆馬腳，便能讓騎兵在千軍萬馬中來去自如！」' },
        { speaker: '系統教學', text: '【訓練 4／4：臥槽奇襲】最後考驗！前方有友軍擋住正前馬腿，請從右側跳出 1 步日字，直插敵營側翼吃掉楚軍軍師！' }
    ],
    complete: [
        { speaker: '劉邦（帥）', text: '「好！好！好！我漢軍士兵位位出色！看來楚漢決戰的時刻，終於到來了！」' },
        { speaker: '系統提示', text: '🏆 恭喜完成全部【教學關卡】！即將進入第六關・終局之戰！' }
    ]
};

let ch5Step = 0;

function startChapter5() {
    const pImg = document.getElementById('prologue-img');
    const mTitle = document.getElementById('main-game-title');
    if (pImg) pImg.style.display = 'none';
    if (mTitle) mTitle.style.display = 'none';

    const ov = document.getElementById('blackout-overlay');
    ov.style.background = '#000';
    document.getElementById('start-btn').style.display = 'none';
    document.getElementById('blackout-text').innerHTML = '第五關：神出鬼沒・輕騎奇兵<br><span style="color:#f1c40f;">韓信</span>與<span style="color:#1dd1a1;">蕭何</span>練成精銳騎兵，專破斜角陣型！';
    ov.style.display = 'flex'; setTimeout(() => ov.style.opacity = '1', 50);

    setTimeout(() => {
        ch5Step = 1;
        pieces = [
            // 左側對照組：戰車與投石車只能走直橫線，一擊打不到斜對角的楚兵
            { id: 'd_rook', type: 'obstacle', side: 'obstacle', avatar: '🛞', char: '車', name: '戰車(盲)', x: 1, y: 7 },
            { id: 'd_can', type: 'obstacle', side: 'obstacle', avatar: '💣', char: '炮', name: '投石(盲)', x: 2, y: 7 },
            { id: 'd_en', type: 'obstacle', side: 'obstacle', avatar: '🛡️', char: '卒', name: '斜角敵', x: 3, y: 5 },

            // 右側實戰組：輕騎兵(馬)走日字 1 步奇襲 (6,7) -> (7,5)
            { id: 'horse', type: 'horse', side: 'red', avatar: '🐎', char: '馬', name: '輕騎(1步)', x: 6, y: 7 },
            { id: 't1', type: 'pawn', side: 'black', avatar: '⛺', char: '卒', name: '楚哨', x: 7, y: 5 }
        ];
        renderPieces(); ov.style.opacity = '0';
        setTimeout(() => {
            ov.style.display = 'none';
            document.getElementById('chapter-title').innerText = '第五關（訓練 1/4）：專破斜角盲區';
            document.getElementById('quest-hint').innerText = '訓練 1：車與炮打不到斜角；請操控右側「輕騎(馬)」走日字 1 步吃掉楚哨！';
            playDialogue(CH5_STORY.intro, () => {
                state = 'MOVE_HORSE';
                selectedPiece = pieces.find(p => p.id === 'horse');
                renderPieces();
            });
        }, 1000);
    }, 1800);
}

function handleHorseMove(x, y) {
    const enemy = pieces.find(p => p.x === x && p.y === y && p.side === 'black');
    selectedPiece.x = x; selectedPiece.y = y;
    if (enemy) pieces = pieces.filter(p => p.id !== enemy.id);
    renderPieces();

    if (ch5Step === 1 && enemy) {
        ch5Step = 2; selectedPiece = null;
        // 訓練 2：起點 (7,5)，目標 (4,2)，精準 2 步可達：(7,5)->(5,4)->(4,2) 或 (7,5)->(6,3)->(4,2)
        pieces = [
            { id: 'horse', type: 'horse', side: 'red', avatar: '🐎', char: '馬', name: '輕騎', x: 7, y: 5 },
            { id: 't2', type: 'pawn', side: 'black', avatar: '🚩', char: '卒', name: '傳令兵', x: 4, y: 2 }
        ];
        renderPieces();
        document.getElementById('chapter-title').innerText = '第五關（訓練 2/4）：八面威風';
        document.getElementById('quest-hint').innerText = '訓練 2：連續走 2 步日字迂迴包抄，吃掉遠方的楚軍傳令兵！';
        playDialogue(CH5_STORY.q1Done, () => { selectedPiece = pieces[0]; renderPieces(); });
    } else if (ch5Step === 2 && enemy) {
        ch5Step = 3; selectedPiece = null;
        // 訓練 3：起點 (5,6)，前(5,5)與右(6,6)被絆住，從左側起跳 (5,6)->(3,5)->(4,3)，精準 2 步！
        pieces = [
            { id: 'horse', type: 'horse', side: 'red', avatar: '🐎', char: '馬', name: '輕騎', x: 5, y: 6 },
            { id: 'leg1', type: 'obstacle', side: 'obstacle', avatar: '🪵', char: '樁', name: '絆馬索', x: 5, y: 5 },
            { id: 'leg2', type: 'obstacle', side: 'obstacle', avatar: '🪵', char: '樁', name: '絆馬索', x: 6, y: 6 },
            { id: 't3', type: 'pawn', side: 'black', avatar: '⚔️', char: '卒', name: '楚將', x: 4, y: 3 }
        ];
        renderPieces();
        document.getElementById('chapter-title').innerText = '第五關（訓練 3/4）：避開絆馬腳';
        document.getElementById('quest-hint').innerText = '訓練 3：前方與右側馬腿被絆住！從左側起跳，走 2 步吃掉楚將！';
        playDialogue(CH5_STORY.q2Done, () => { selectedPiece = pieces[0]; renderPieces(); });
    } else if (ch5Step === 3 && enemy) {
        ch5Step = 4; selectedPiece = null;
        // 訓練 4：起點 (4,4)，正前(4,3)被友軍絆住，往右跳 (4,4)->(6,3)，精準 1 步！
        pieces = [
            { id: 'horse', type: 'horse', side: 'red', avatar: '🐎', char: '馬', name: '輕騎', x: 4, y: 4 },
            { id: 'ally_leg', type: 'obstacle', side: 'obstacle', avatar: '🛡️', char: '兵', name: '友軍', x: 4, y: 3 },
            { id: 't4', type: 'pawn', side: 'black', avatar: '📜', char: '卒', name: '楚軍師', x: 6, y: 3 }
        ];
        renderPieces();
        document.getElementById('chapter-title').innerText = '第五關（訓練 4/4）：臥槽奇襲';
        document.getElementById('quest-hint').innerText = '訓練 4：己方步兵也會絆住正前馬腿！從右側跳 1 步日字吃掉楚軍師！';
        playDialogue(CH5_STORY.q3Done, () => { selectedPiece = pieces[0]; renderPieces(); });
    } else if (ch5Step === 4 && enemy) {
        selectedPiece = null; state = 'DONE'; renderPieces();
        document.getElementById('quest-hint').innerText = '🏆 全數通關！你已掌握所有中國象棋棋子走法！';
        playDialogue(CH5_STORY.complete, startChapter6);
    }
}