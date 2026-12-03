const boardWrapper = document.getElementById('board-wrapper');
let state = 'PROLOGUE', dialogueQueue = [], selectedPiece = null, kingMoves = 0, pieces = [];

function playDialogue(list, callback) {
    dialogueQueue = list.map(d => ({ ...d, callback }));
    advanceDialogue();
}

function advanceDialogue() {
    if (!dialogueQueue.length) return;
    const cur = dialogueQueue.shift();
    const color = SPEAKER_COLORS[cur.speaker] || '#f0e6d2';
    document.getElementById('speaker-name').innerText = cur.speaker;
    document.getElementById('speaker-name').style.color = color;
    document.getElementById('dialogue-text').innerText = cur.text;
    document.getElementById('dialogue-text').style.color = color;
    document.getElementById('next-indicator').innerText = dialogueQueue.length ? '▼ 點擊繼續' : '● 請依提示操作';
    if (!dialogueQueue.length && cur.callback) cur.callback();
}

function onPieceClick(p) {
    if (p.side === 'obstacle') return;
    if (p.side === 'black') { onCellClick(p.x, p.y); return; }
    if (state === 'CH6_PLAY' && p.side === 'red') { selectedPiece = p; renderPieces(); return; }
    if ((state === 'MOVE_KING' && p.type === 'king') ||
        (state === 'MOVE_ADVISOR' && p.type === 'advisor') ||
        (state === 'MOVE_ELEPHANT' && p.type === 'elephant') ||
        ((state === 'MOVE_PAWN_PRE' || state === 'MOVE_PAWN_POST') && p.type === 'pawn') ||
        (state === 'MOVE_ROOK' && (p.type === 'rook' || p.id === 'demo_pawn')) ||
        (state === 'MOVE_CANNON' && (p.type === 'cannon' || p.id === 'demo_rook')) ||
        (state === 'MOVE_HORSE' && p.type === 'horse')) {
        selectedPiece = p; renderPieces();
    }
}

function countBetween(x1, y1, x2, y2) {
    const sx = Math.sign(x2 - x1), sy = Math.sign(y2 - y1);
    let cx = x1 + sx, cy = y1 + sy, count = 0;
    while (cx !== x2 || cy !== y2) {
        if (pieces.some(p => p.x === cx && p.y === cy)) count++;
        cx += sx; cy += sy;
    }
    return count;
}

function isValidHorse(x1, y1, x2, y2) {
    const dx = x2 - x1, dy = y2 - y1;
    if (Math.abs(dx) === 2 && Math.abs(dy) === 1) return !pieces.some(p => p.x === x1 + Math.sign(dx) && p.y === y1);
    if (Math.abs(dx) === 1 && Math.abs(dy) === 2) return !pieces.some(p => p.x === x1 && p.y === y1 + Math.sign(dy));
    return false;
}

function canCh6Move(p, x, y) {
    const occ = pieces.find(item => item.x === x && item.y === y);
    if (occ && occ.side !== 'black') return false;
    const dx = x - p.x, dy = y - p.y, adx = Math.abs(dx), ady = Math.abs(dy);
    if (p.type === 'rook') return (dx === 0 || dy === 0) && (dx !== 0 || dy !== 0) && countBetween(p.x, p.y, x, y) === 0;
    if (p.type === 'horse') return isValidHorse(p.x, p.y, x, y);
    if (p.type === 'cannon') {
        if ((dx !== 0 && dy !== 0) || (dx === 0 && dy === 0)) return false;
        const cnt = countBetween(p.x, p.y, x, y);
        return (!occ && cnt === 0) || (occ && occ.side === 'black' && cnt === 1);
    }
    if (p.type === 'pawn') return p.y >= 5 ? (dx === 0 && dy === -1) : ((dx === 0 && dy === -1) || (adx === 1 && dy === 0));
    if (p.type === 'advisor') return adx === 1 && ady === 1 && x >= 3 && x <= 5 && y >= 7 && y <= 9;
    if (p.type === 'elephant') return adx === 2 && ady === 2 && y >= 5 && !pieces.some(item => item.x === (x + p.x) / 2 && item.y === (y + p.y) / 2);
    if (p.type === 'king') return adx + ady === 1 && x >= 3 && x <= 5 && y >= 7 && y <= 9;
    return false;
}

function showHints() {
    document.querySelectorAll('.cell').forEach(c => c.classList.remove('valid-move', 'danger-zone'));
    if (!selectedPiece) return;

    document.querySelectorAll('.cell').forEach(cell => {
        const c = +cell.dataset.x, r = +cell.dataset.y;
        const occupant = pieces.find(p => p.x === c && p.y === r);
        if (occupant && occupant.side !== 'black') return;
        const dx = c - selectedPiece.x, dy = r - selectedPiece.y, adx = Math.abs(dx), ady = Math.abs(dy);

        if (state === 'CH6_PLAY') { if (canCh6Move(selectedPiece, c, r)) cell.classList.add('valid-move'); return; }
        if (state === 'MOVE_KING' && adx + ady === 1) cell.classList.add(c >= 3 && c <= 5 && r >= 7 && r <= 9 ? 'valid-move' : 'danger-zone');
        if (state === 'MOVE_ADVISOR' && adx === 1 && ady === 1 && c >= 3 && c <= 5 && r >= 7 && r <= 9) cell.classList.add('valid-move');
        if (state === 'MOVE_ELEPHANT' && adx === 2 && ady === 2 && !pieces.some(p => p.x === (c + selectedPiece.x) / 2 && p.y === (r + selectedPiece.y) / 2)) cell.classList.add(r >= 5 ? 'valid-move' : 'danger-zone');
        if (state === 'MOVE_PAWN_PRE' && dx === 0 && dy === -1) cell.classList.add('valid-move');
        if (state === 'MOVE_PAWN_POST') { if ((dx === 0 && dy === -1) || (adx === 1 && dy === 0)) cell.classList.add('valid-move'); if (dx === 0 && dy === 1) cell.classList.add('danger-zone'); }
        if (state === 'MOVE_ROOK' && selectedPiece.type === 'rook' && (dx === 0 || dy === 0) && (dx !== 0 || dy !== 0) && countBetween(selectedPiece.x, selectedPiece.y, c, r) === 0) cell.classList.add('valid-move');
        if (state === 'MOVE_ROOK' && selectedPiece.id === 'demo_pawn' && dx === 0 && dy === -1) cell.classList.add('valid-move');
        if (state === 'MOVE_CANNON' && (dx === 0 || dy === 0) && (dx !== 0 || dy !== 0)) {
            const cnt = countBetween(selectedPiece.x, selectedPiece.y, c, r);
            if (selectedPiece.id === 'demo_rook' && !occupant && cnt === 0) cell.classList.add('valid-move');
            if (selectedPiece.type === 'cannon' && ((!occupant && cnt === 0) || (occupant && occupant.side === 'black' && cnt === 1))) cell.classList.add('valid-move');
        }
        if (state === 'MOVE_HORSE' && isValidHorse(selectedPiece.x, selectedPiece.y, c, r)) cell.classList.add('valid-move');
    });
}

function onCellClick(x, y) {
    if (!selectedPiece) return;
    const dx = x - selectedPiece.x, dy = y - selectedPiece.y, adx = Math.abs(dx), ady = Math.abs(dy);

    if (state === 'CH6_PLAY') { if (canCh6Move(selectedPiece, x, y)) handleCh6Move(x, y); return; }
    if (state === 'MOVE_KING' && adx + ady === 1) {
        if (x >= 3 && x <= 5 && y >= 7 && y <= 9) { selectedPiece.x = x; selectedPiece.y = y; kingMoves++; renderPieces(); if (kingMoves >= 2) document.getElementById('dialogue-text').innerText = '「帳內空間狹小……不如試著走出帳篷外看看？」'; }
        else triggerArrowWarning(x, y);
    } else if (state === 'MOVE_ADVISOR' && adx === 1 && ady === 1 && x >= 3 && x <= 5 && y >= 7 && y <= 9) {
        const enemy = pieces.find(p => p.x === x && p.y === y && p.side === 'black');
        handleAdvisorStep(x, y, enemy);
    } else if (state === 'MOVE_ELEPHANT' && adx === 2 && ady === 2) {
        if (pieces.some(p => p.x === (x + selectedPiece.x) / 2 && p.y === (y + selectedPiece.y) / 2)) return;
        if (y < 5) { playDialogue(STORY.elephantRiverWarn); return; }
        const enemy = pieces.find(p => p.x === x && p.y === y && p.side === 'black');
        handleElephantStep(x, y, enemy);
    } else if (state === 'MOVE_PAWN_PRE' || state === 'MOVE_PAWN_POST') {
        handlePawnChapter2(x, y, dx, dy, adx);
    } else if (state === 'MOVE_ROOK' && selectedPiece.id === 'demo_pawn' && dx === 0 && dy === -1) {
        selectedPiece.x = x; selectedPiece.y = y; renderPieces(); document.getElementById('dialogue-text').innerText = '「步兵一次只能走一格，太慢了！快點擊右側的『戰車』體驗神速衝鋒！」';
    } else if (state === 'MOVE_ROOK' && selectedPiece.type === 'rook' && (dx === 0 || dy === 0) && (dx !== 0 || dy !== 0)) {
        if (countBetween(selectedPiece.x, selectedPiece.y, x, y) === 0) handleRookMove(x, y);
    } else if (state === 'MOVE_CANNON' && (dx === 0 || dy === 0) && (dx !== 0 || dy !== 0)) {
        const occupant = pieces.find(p => p.x === x && p.y === y), cnt = countBetween(selectedPiece.x, selectedPiece.y, x, y);
        if (selectedPiece.id === 'demo_rook' && !occupant && cnt === 0) {
            selectedPiece.x = x; selectedPiece.y = y; renderPieces();
            document.getElementById('dialogue-text').innerText = '「戰車被巨石擋住，繞路要走整整三步太慢了！快點擊下方的『投石車(炮)』一發隔石轟炸！」';
        } else if (selectedPiece.type === 'cannon' && ((!occupant && cnt === 0) || (occupant && occupant.side === 'black' && cnt === 1))) {
            handleCannonMove(x, y);
        }
    } else if (state === 'MOVE_HORSE' && isValidHorse(selectedPiece.x, selectedPiece.y, x, y)) {
        handleHorseMove(x, y);
    }
}