let ch6Idx = 0;

// 初始化頂部自由切換關卡列（隨時可跳回第 1～6 關）
function initChapterNav() {
    if (document.getElementById('chapter-nav')) return;
    const nav = document.createElement('div');
    nav.id = 'chapter-nav';
    const chapters = [
        { name: '1.帥士相', fn: startChapter1 },
        { name: '2.將與卒', fn: startChapter2 },
        { name: '3.戰車', fn: startChapter3 },
        { name: '4.投石炮', fn: startChapter4 },
        { name: '5.奇兵馬', fn: startChapter5 },
        { name: '6.終局20題', fn: startChapter6 }
    ];
    chapters.forEach(c => {
        const b = document.createElement('button');
        b.className = 'nav-btn'; b.innerText = c.name;
        b.onclick = () => { toggleHintBtn(false); c.fn(); };
        nav.appendChild(b);
    });
    const hdr = document.getElementById('header');
    hdr.insertBefore(nav, hdr.firstChild);
}
window.addEventListener('DOMContentLoaded', initChapterNav);

function toggleHintBtn(show) {
    let btn = document.getElementById('magic-hint-btn');
    if (!btn) {
        btn = document.createElement('button');
        btn.id = 'magic-hint-btn'; btn.innerText = '💡 一鍵提示';
        btn.style.cssText = 'margin-top:4px;padding:3px 12px;background:#f1c40f;color:#111;font-weight:bold;border:none;border-radius:4px;cursor:pointer;font-size:0.82rem;';
        btn.onclick = useCh6Hint;
        document.getElementById('header').appendChild(btn);
    }
    btn.style.display = show ? 'inline-block' : 'none';
}

function useCh6Hint() {
    if (state !== 'CH6_PLAY') return;
    const q = CH6_PUZZLES[ch6Idx];
    const mover = pieces.find(p => p.id.startsWith('p') && p.sd === 'red');
    const target = pieces.find(p => p.sd === 'black');
    if (mover) { selectedPiece = mover; renderPieces(); }
    if (target) {
        const el = document.querySelector(`.piece.black`);
        if (el) el.style.boxShadow = '0 0 18px 6px #f1c40f';
    }
    document.getElementById('dialogue-text').innerText = `💡【錦囊妙計】${q.hint}！（已為你選中對應將領，跟隨綠色落點即可！）`;
}

function startChapter6() {
    const ov = document.getElementById('blackout-overlay');
    document.getElementById('blackout-text').innerHTML = '第六關：垓下十面埋伏・終局之戰<br><span style="color:#f1c40f;">漢軍</span>與<span style="color:#a29bfe;">楚軍</span>全軍列陣對峙！';
    ov.style.display = 'flex'; setTimeout(() => ov.style.opacity = '1', 50);

    setTimeout(() => {
        // 先載入「兩軍對峙大陣」，讓玩家看著滿盤大軍聽雙方叫陣！
        state = 'CH6_TALK';
        selectedPiece = null;
        pieces = CH6_FACEOFF_PCS.map(item => ({
            id: item.id, type: item.tp, side: item.sd,
            avatar: item.av, char: item.ch, name: item.nm, x: item.x, y: item.y
        }));
        renderPieces();
        document.getElementById('chapter-title').innerText = '第六關：垓下對峙・兩軍叫陣';
        document.getElementById('quest-hint').innerText = '點擊下方對話框推進兩軍叫陣劇情...';
        ov.style.opacity = '0';

        setTimeout(() => {
            ov.style.display = 'none';
            // 等楚軍喊完「衝啊！！！！」才切換進入第 1 道題目！
            playDialogue(CH6_STORY.intro, () => {
                ch6Idx = 0;
                state = 'CH6_PLAY';
                toggleHintBtn(true);
                loadCh6Puzzle(0);
            });
        }, 1000);
    }, 1800);
}

function loadCh6Puzzle(idx) {
    const q = CH6_PUZZLES[idx];
    pieces = q.pcs.map(item => ({
        id: item.id, type: item.tp, side: item.sd,
        avatar: item.av, char: item.ch, name: item.nm, x: item.x, y: item.y
    }));
    selectedPiece = pieces.find(p => p.sd === 'red');
    renderPieces();
    document.getElementById('chapter-title').innerText = `終局之戰（${idx + 1}/20）${q.title}`;
    document.getElementById('quest-hint').innerText = `任務：${q.hint}`;
}

function handleCh6Move(x, y) {
    const enemy = pieces.find(p => p.x === x && p.y === y && p.side === 'black');
    selectedPiece.x = x; selectedPiece.y = y;
    if (enemy) {
        pieces = pieces.filter(p => p.id !== enemy.id);
        selectedPiece = null; renderPieces();
        ch6Idx++;
        if (ch6Idx < CH6_PUZZLES.length) {
            setTimeout(() => loadCh6Puzzle(ch6Idx), 380);
        } else {
            state = 'DONE';
            toggleHintBtn(false);
            document.getElementById('chapter-title').innerText = '🏆 終局通關：千古博弈';
            document.getElementById('quest-hint').innerText = '全數 20 題吃子挑戰完成！';
            
            // 先讓項羽說完最後一句，接著畫面全黑拉回未央宮地牢！
            playDialogue([CH6_STORY.complete[0]], () => {
                const ov = document.getElementById('blackout-overlay');
                const txt = document.getElementById('blackout-text');
                const btn = document.getElementById('start-btn');
                
                txt.innerHTML = `
                    <span style="color:#aaa; font-size:1rem;">鏡頭緩緩拉回冰冷的未央宮地牢，牢內地板上縱橫交錯了數十條線……</span><br><br>
                    <span style="color:#f1c40f; font-size:1.2rem; font-weight:bold;">韓信：</span><br>
                    <span style="color:#f0e6d2;">「這盤棋，我贏了霸王，卻敗給呂后。<br>算盡了沙場，卻算漏了人心！<br>後世之人，就用這方寸棋盤，繼續演繹這場千古博弈吧。」</span><br><br>
                    <span style="color:#feca57; font-size:1rem;">🏆 恭喜全破《楚漢棋談》！你已學會了下中國象棋，快來投身這方寸棋盤吧！</span>
                `;
                btn.style.display = 'inline-block';
                btn.innerText = '重新體驗（回到序章）';
                btn.onclick = () => location.reload();

                ov.style.display = 'flex';
                setTimeout(() => { ov.style.opacity = '1'; }, 100);
            });
        }
    } else {
        renderPieces();
        const target = pieces.find(p => p.sd === 'black');
        if (target && canCh6Move(selectedPiece, target.x, target.y)) {
            document.getElementById('dialogue-text').innerText = '🔥【捉！】已成功鎖定敵軍要害，再走一步將其拿下！';
        }
    }
}