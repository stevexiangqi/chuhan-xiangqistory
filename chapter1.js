let advStep = 1, eleStep = 1;

function startChapter1() {
    const pImg = document.getElementById('prologue-img');
    const mTitle = document.getElementById('main-game-title');
    if (pImg) pImg.style.display = 'none';
    if (mTitle) mTitle.style.display = 'none';

    const ov = document.getElementById('blackout-overlay');
    ov.style.background = '#000';
    ov.style.opacity = '0'; setTimeout(() => ov.style.display = 'none', 1000);

    boardWrapper.style.opacity = '1'; drawBoard(); initCells();
    pieces = [{ id: 'liu', type: 'king', side: 'red', avatar: '👑', char: '帥', name: '劉邦', x: 4, y: 9 }];
    renderPieces();

    playDialogue(STORY.intro, () => {
        state = 'MOVE_KING'; selectedPiece = pieces[0]; renderPieces();
        document.getElementById('chapter-title').innerText = '第一關（上）：帥帳踱步';
        document.getElementById('quest-hint').innerText = '任務：操控「劉邦(帥)」走動（試著走出九宮格看看？）';
    });
}

function triggerArrowWarning(tx, ty) {
    state = 'WARN';
    const arrow = document.createElement('div');
    arrow.className = 'arrow'; arrow.innerText = '🏹';
    arrow.style.left = (OFF + tx * CELL) + 'px'; arrow.style.top = (OFF + ty * CELL) + 'px';
    gridLayer.appendChild(arrow);
    boardWrapper.classList.add('shake'); setTimeout(() => boardWrapper.classList.remove('shake'), 500);

    playDialogue(STORY.kingOutsideWarn, () => {
        const ov = document.getElementById('blackout-overlay');
        document.getElementById('start-btn').style.display = 'none';
        document.getElementById('blackout-text').innerHTML = '帳簾掀開，黑衣刺客潛入九宮！<br><span style="color:#48dbfb;">張良</span>與<span style="color:#1dd1a1;">蕭何</span>閃身護駕！';
        ov.style.display = 'flex'; setTimeout(() => ov.style.opacity = '1', 50);

        setTimeout(() => {
            document.querySelectorAll('.arrow').forEach(a => a.remove());
            advStep = 1;
            pieces = [
                { id: 'liu', type: 'king', side: 'red', avatar: '👑', char: '帥', name: '劉邦', x: 4, y: 9 },
                { id: 'zhang', type: 'advisor', side: 'red', avatar: '🪭', char: '仕', name: '張良', x: 3, y: 9 },
                { id: 'xiao', type: 'advisor', side: 'red', avatar: '📜', char: '仕', name: '蕭何', x: 5, y: 9 },
                { id: 'assassin1', type: 'pawn', side: 'black', avatar: '🥷', char: '卒', name: '刺客', x: 4, y: 8 }
            ];
            renderPieces(); ov.style.opacity = '0';
            setTimeout(() => {
                ov.style.display = 'none';
                playDialogue(STORY.advisorsIntro, () => {
                    state = 'MOVE_ADVISOR'; selectedPiece = pieces[1]; renderPieces();
                    document.getElementById('chapter-title').innerText = '第一關（中・1/2）：謀士斜線除賊';
                    document.getElementById('quest-hint').innerText = '練習 1：操作「張良」或「蕭何」走斜線吃掉九宮中央的刺客！';
                });
            }, 1000);
        }, 1800);
    });
}

// 處理「士」的兩道練習題
function handleAdvisorStep(x, y, enemy) {
    selectedPiece.x = x; selectedPiece.y = y;
    if (enemy) pieces = pieces.filter(p => p.id !== enemy.id);
    renderPieces();

    if (advStep === 1 && enemy) {
        advStep = 2;
        pieces.push({ id: 'assassin2', type: 'pawn', side: 'black', avatar: '🗡️', char: '卒', name: '死士', x: 3, y: 7 });
        renderPieces();
        document.getElementById('chapter-title').innerText = '第一關（中・2/2）：再斬死士';
        document.getElementById('quest-hint').innerText = '練習 2：操作九宮中心的謀士，再走一步斜線吃掉左上角的死士！';
        playDialogue(STORY.advisorQ1Done);
    } else if (advStep === 2 && enemy) {
        selectedPiece = null; renderPieces();
        playDialogue(STORY.advisorKillSuccess, spawnElephants);
    }
}

function spawnElephants() {
    eleStep = 1;
    pieces.push(
        { id: 'xiahou', type: 'elephant', side: 'red', avatar: '🐎', char: '相', name: '夏侯嬰', x: 2, y: 9 },
        { id: 'fankuai', type: 'elephant', side: 'red', avatar: '🪓', char: '相', name: '樊噲', x: 6, y: 9 },
        { id: 'cart', type: 'obstacle', side: 'obstacle', avatar: '📦', char: '阻', name: '糧草', x: 1, y: 8 },
        { id: 'scout1', type: 'pawn', side: 'black', avatar: '🗡️', char: '卒', name: '斥候', x: 8, y: 7 }
    );
    renderPieces();
    playDialogue(STORY.elephantsIntro, () => {
        state = 'MOVE_ELEPHANT'; selectedPiece = pieces.find(p => p.id === 'fankuai'); renderPieces();
        document.getElementById('chapter-title').innerText = '第一關（下・1/2）：大營田字退敵';
        document.getElementById('quest-hint').innerText = '練習 1：操作「樊噲」走田字吃掉右側的楚軍斥候！';
    });
}

// 處理「相」的兩道練習題
function handleElephantStep(x, y, enemy) {
    selectedPiece.x = x; selectedPiece.y = y;
    if (enemy) pieces = pieces.filter(p => p.id !== enemy.id);
    renderPieces();

    if (eleStep === 1 && enemy) {
        eleStep = 2;
        pieces.push({ id: 'scout2', type: 'pawn', side: 'black', avatar: '⚔️', char: '卒', name: '楚鋒', x: 4, y: 7 });
        selectedPiece = pieces.find(p => p.id === 'xiahou');
        renderPieces();
        document.getElementById('chapter-title').innerText = '第一關（下・2/2）：中路攔截';
        document.getElementById('quest-hint').innerText = '練習 2：操作「夏侯嬰(相)」往中路走田字，吃掉逼近的楚鋒！';
        playDialogue(STORY.elephantQ1Done);
    } else if (eleStep === 2 && enemy) {
        selectedPiece = null; renderPieces();
        playDialogue(STORY.stage1Complete, startChapter2);
    }
}