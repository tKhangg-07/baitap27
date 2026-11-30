const STORAGE_KEY = 'baitap26_top5_players';

const LEVELS = [
    {
        level: 1,
        name: 'Level 1 (Tốc độ chậm)',
        moveInterval: 1200,
        targetSize: 48,
        cssClass: 'level-1'
    },
    {
        level: 2,
        name: 'Level 2 (Tốc độ trung bình)',
        moveInterval: 850,
        targetSize: 42,
        cssClass: 'level-2'
    },
    {
        level: 3,
        name: 'Level 3 (Tốc độ nhanh)',
        moveInterval: 550,
        targetSize: 36,
        cssClass: 'level-3'
    }
];

const BG_THEMES = [
    { page: '#0f172a', arena: 'radial-gradient(circle at top left, #1e293b, #090d16)' },
    { page: '#1e1b4b', arena: 'radial-gradient(circle at top left, #312e81, #0f0c29)' },
    { page: '#042f2e', arena: 'radial-gradient(circle at top left, #115e59, #022c22)' },
    { page: '#3b0764', arena: 'radial-gradient(circle at top left, #581c87, #1e0536)' },
    { page: '#3f1d1d', arena: 'radial-gradient(circle at top left, #7f1d1d, #1f0909)' },
    { page: '#172554', arena: 'radial-gradient(circle at top left, #1d4ed8, #0a1128)' }
];

const arenaEl = document.getElementById('arena');
const targetEl = document.getElementById('target');
const levelDisplayEl = document.getElementById('level-display');
const scoreEl = document.getElementById('score');
const levelProgressEl = document.getElementById('level-progress');
const timeEl = document.getElementById('time');
const startBtn = document.getElementById('start-btn');
const resultEl = document.getElementById('result');
const levelToastEl = document.getElementById('level-toast');

const bgBtn = document.getElementById('bg-btn');
const playerBtn = document.getElementById('player-btn');
const playerInfoEl = document.getElementById('player-info');
const playerNameInput = document.getElementById('player-name-input');
const durationSelect = document.getElementById('duration-select');
const leaderboardBody = document.getElementById('leaderboard-body');
const clearHistoryBtn = document.getElementById('clear-history-btn');

let totalScore = 0;
let levelScore = 0;
let currentLevelIndex = 0;
let totalDuration = Number(durationSelect.value);
let levelTimeLeft = 0;
let isPlaying = false;
let countdownId = null;
let moveTargetId = null;
let toastTimeoutId = null;
let lastThemeIndex = 0;

function changeRandomBackground() {
    let randomIndex;
    do {
        randomIndex = Math.floor(Math.random() * BG_THEMES.length);
    } while (randomIndex === lastThemeIndex && BG_THEMES.length > 1);

    lastThemeIndex = randomIndex;
    const theme = BG_THEMES[randomIndex];
    document.body.style.backgroundColor = theme.page;
    arenaEl.style.background = theme.arena;
}

function togglePlayerInfo() {
    playerInfoEl.classList.toggle('hidden');
}

durationSelect.addEventListener('change', () => {
    if (!isPlaying) {
        totalDuration = Number(durationSelect.value);
        timeEl.textContent = totalDuration;
    }
});

function getLevelMetrics(levelIndex) {
    const levelCfg = LEVELS[levelIndex];
    const levelDuration = totalDuration / LEVELS.length; 
    const maxPoints = Math.max(1, Math.floor((levelDuration * 1000) / levelCfg.moveInterval));
    const passThreshold = Math.floor((2 * maxPoints) / 3) + 1;
    return { levelDuration, maxPoints, passThreshold };
}

function showLevelToast(message) {
    clearTimeout(toastTimeoutId);
    levelToastEl.textContent = message;
    levelToastEl.classList.remove('hidden');
    toastTimeoutId = setTimeout(() => {
        levelToastEl.classList.add('hidden');
    }, 1800);
}

function updateHud() {
    const levelCfg = LEVELS[currentLevelIndex];
    const { maxPoints, passThreshold } = getLevelMetrics(currentLevelIndex);

    levelDisplayEl.textContent = `${levelCfg.level} / ${LEVELS.length}`;
    scoreEl.textContent = totalScore;
    timeEl.textContent = levelTimeLeft;

    if (currentLevelIndex < LEVELS.length - 1) {
        levelProgressEl.textContent = `${levelScore}/${passThreshold} (Max ${maxPoints})`;
    } else {
        levelProgressEl.textContent = `${levelScore} (Max ${maxPoints})`;
    }
}

function applyLevelStyle(levelIndex) {
    const levelCfg = LEVELS[levelIndex];
    targetEl.style.width = `${levelCfg.targetSize}px`;
    targetEl.style.height = `${levelCfg.targetSize}px`;
    targetEl.classList.remove('level-1', 'level-2', 'level-3');
    targetEl.classList.add(levelCfg.cssClass);
}

function getRandomPosition() {
    const targetSize = LEVELS[currentLevelIndex].targetSize;
    const maxLeft = Math.max(0, arenaEl.clientWidth - targetSize);
    const maxTop = Math.max(0, arenaEl.clientHeight - targetSize);

    const left = Math.floor(Math.random() * (maxLeft + 1));
    const top = Math.floor(Math.random() * (maxTop + 1));

    return { left, top };
}

function moveTarget() {
    if (!isPlaying) return;
    const { left, top } = getRandomPosition();
    targetEl.style.left = `${left}px`;
    targetEl.style.top = `${top}px`;
    targetEl.style.display = 'block';
}

function resetMoveTimer() {
    clearInterval(moveTargetId);
    const interval = LEVELS[currentLevelIndex].moveInterval;
    moveTargetId = setInterval(moveTarget, interval);
}

function setupLevel(levelIndex) {
    currentLevelIndex = levelIndex;
    levelScore = 0;

    const levelCfg = LEVELS[levelIndex];
    const { levelDuration, maxPoints, passThreshold } = getLevelMetrics(levelIndex);
    levelTimeLeft = levelDuration;

    applyLevelStyle(levelIndex);
    updateHud();

    if (levelIndex < LEVELS.length - 1) {
        resultEl.textContent = `${levelCfg.name}: Đạt ${passThreshold}/${maxPoints} điểm (>2/3 max) để lên Level ${levelCfg.level + 1}!`;
    } else {
        resultEl.textContent = `${levelCfg.name}: Vòng cuối cùng! Hãy ghi tối đa điểm trước khi hết giờ!`;
    }

    showLevelToast(`Bắt đầu ${levelCfg.name}`);
    moveTarget();
    resetMoveTimer();
}

function startGame() {
    clearInterval(countdownId);
    clearInterval(moveTargetId);

    totalDuration = Number(durationSelect.value);
    totalScore = 0;
    isPlaying = true;

    startBtn.disabled = true;
    durationSelect.disabled = true;
    playerNameInput.disabled = true;

    arenaEl.classList.remove('locked');
    targetEl.classList.remove('locked');
    resultEl.classList.remove('finished');

    setupLevel(0);

    countdownId = setInterval(() => {
        levelTimeLeft -= 1;
        timeEl.textContent = levelTimeLeft;

        if (levelTimeLeft <= 0) {
            const { maxPoints, passThreshold } = getLevelMetrics(currentLevelIndex);

            if (currentLevelIndex < LEVELS.length - 1 && levelScore >= passThreshold) {
                setupLevel(currentLevelIndex + 1);
            } else if (currentLevelIndex < LEVELS.length - 1) {
                endGame(
                    `Hết giờ ở Level ${currentLevelIndex + 1}! Bạn đạt ${levelScore}/${maxPoints} điểm (chưa vượt mức >2/3 max để lên cấp). Tổng điểm: ${totalScore}.`
                );
            } else {
                endGame(
                    `Hoàn thành cả 3 Levels! Tổng số điểm bạn đạt được là: ${totalScore} điểm.`
                );
            }
        }
    }, 1000);
}

function loadTopPlayers() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
}

function savePlayerRecord(scoreValue, reachedLevel, durationSec) {
    const rawName = playerNameInput.value.trim();
    const playerName = rawName || 'Nguyễn Vũ Tấn Khang (241A010156)';

    const records = loadTopPlayers();
    records.push({
        name: playerName,
        score: scoreValue,
        level: reachedLevel,
        duration: durationSec,
        timestamp: Date.now()
    });

    records.sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        if (b.level !== a.level) return b.level - a.level;
        return a.timestamp - b.timestamp;
    });

    const top5 = records.slice(0, 5);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(top5));
    renderLeaderboard();
}

function renderLeaderboard() {
    const top5 = loadTopPlayers();

    if (top5.length === 0) {
        leaderboardBody.innerHTML = `
            <tr>
                <td colspan="5" class="empty-row">Chưa có dữ liệu kỷ lục. Hãy chơi lượt đầu tiên!</td>
            </tr>
        `;
        return;
    }

    leaderboardBody.innerHTML = top5
        .map(
            (item, idx) => `
            <tr>
                <td>#${idx + 1}</td>
                <td>${escapeHtml(item.name)}</td>
                <td><strong>${item.score}</strong></td>
                <td>Level ${item.level}</td>
                <td>${item.duration}s</td>
            </tr>
        `
        )
        .join('');
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function endGame(customMessage) {
    isPlaying = false;
    clearInterval(countdownId);
    clearInterval(moveTargetId);
    countdownId = null;
    moveTargetId = null;

    arenaEl.classList.add('locked');
    targetEl.classList.add('locked');

    startBtn.disabled = false;
    startBtn.textContent = 'Chơi lại';
    durationSelect.disabled = false;
    playerNameInput.disabled = false;

    const reachedLevel = currentLevelIndex + 1;
    savePlayerRecord(totalScore, reachedLevel, totalDuration);

    resultEl.classList.add('finished');
    resultEl.textContent =
        customMessage || `Hết giờ! Tổng số điểm đạt được là: ${totalScore} điểm.`;
}

function handleHitTarget() {
    if (!isPlaying) return;

    totalScore += 1;
    levelScore += 1;

    const { passThreshold } = getLevelMetrics(currentLevelIndex);

    if (currentLevelIndex < LEVELS.length - 1 && levelScore >= passThreshold) {
        setupLevel(currentLevelIndex + 1);
        return;
    }

    updateHud();
    moveTarget();
    resetMoveTimer();
}

targetEl.addEventListener('click', (event) => {
    event.stopPropagation();
    handleHitTarget();
});

targetEl.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        handleHitTarget();
    }
});

bgBtn.addEventListener('click', changeRandomBackground);
playerBtn.addEventListener('click', togglePlayerInfo);
startBtn.addEventListener('click', startGame);

clearHistoryBtn.addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEY);
    renderLeaderboard();
});

timeEl.textContent = totalDuration;
renderLeaderboard();
