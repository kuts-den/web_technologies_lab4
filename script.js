const DIFFICULTIES = {
    easy: { timeLimit: 3, squareSize: 'easy' },
    medium: { timeLimit: 2, squareSize: 'medium' },
    hard: { timeLimit: 1, squareSize: 'hard' }
};

let gameState = {
    score: 0,
    currentDifficulty: null,
    timeRemaining: 0,
    timerInterval: null,
    currentSquare: null
};

const menu = document.getElementById('menu');
const game = document.getElementById('game');
const gameOver = document.getElementById('game-over');
const gameArea = document.getElementById('game-area');
const gameWin = document.getElementById('win');
const scoreDisplay = document.getElementById('score');
const timerDisplay = document.getElementById('timer');
const finalScoreDisplay = document.getElementById('final-score');

document.querySelectorAll('.difficulty-btn').forEach(btn => {
    btn.addEventListener('click', () => startGame(btn.getAttribute('data-difficulty')));
});

// Use event delegation for buttons that appear in multiple screens
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('restart-btn')) {
        startGame(gameState.currentDifficulty);
    } else if (e.target.classList.contains('menu-btn')) {
        resetGame();
        showMenu();
    }
});

function startGame(difficulty) {
    gameState.currentDifficulty = difficulty;
    gameState.score = 0;
    gameState.timeRemaining = DIFFICULTIES[difficulty].timeLimit;
    updateScore();
    updateTimer();
    showGame();
    spawnSquare();
    startTimer();
}

function spawnSquare() {
    if (gameState.currentSquare) gameState.currentSquare.remove();
    
    const square = document.createElement('div');
    square.className = `clickable-square ${DIFFICULTIES[gameState.currentDifficulty].squareSize}`;
    square.addEventListener('click', handleSquareClick);
    gameArea.appendChild(square);
    
    const padding = 20;
    const squareSize = square.offsetWidth;
    const maxX = gameArea.offsetWidth - squareSize - padding;
    const maxY = gameArea.offsetHeight - squareSize - padding;
    
    square.style.left = `${Math.random() * maxX + padding}px`;
    square.style.top = `${Math.random() * maxY + padding}px`;
    
    gameState.currentSquare = square;
    gameState.timeRemaining = DIFFICULTIES[gameState.currentDifficulty].timeLimit;
    updateTimer();
}

function handleSquareClick() {
    gameState.score++;
    updateScore();
    if (gameState.score >= 100) return; // Don't spawn new square if game is won
    if (gameState.currentSquare) {
        gameState.currentSquare.remove();
        gameState.currentSquare = null;
    }
    setTimeout(() => spawnSquare(), 100);
}

function startTimer() {
    if (gameState.timerInterval) clearInterval(gameState.timerInterval);
    
    gameState.timerInterval = setInterval(() => {
        if (gameState.score >= 100) return; // Don't update timer if game is won
        gameState.timeRemaining -= 0.1;
        if (gameState.timeRemaining <= 0) {
            endGame();
        } else {
            updateTimer();
        }
    }, 100);
}

function updateTimer() {
    const time = Math.max(0, Math.ceil(gameState.timeRemaining * 10) / 10);
    timerDisplay.textContent = time.toFixed(1);
    
    timerDisplay.classList.remove('warning', 'danger');
    const limit = DIFFICULTIES[gameState.currentDifficulty].timeLimit;
    if (time <= limit * 0.3) timerDisplay.classList.add('danger');
    else if (time <= limit * 0.6) timerDisplay.classList.add('warning');
}

function updateScore() {
    scoreDisplay.textContent = gameState.score;
    if (gameState.score >= 100) {
        winGame();
    }
}

function endGame() {
    clearInterval(gameState.timerInterval);
    if (gameState.currentSquare) {
        gameState.currentSquare.remove();
        gameState.currentSquare = null;
    }
    finalScoreDisplay.textContent = gameState.score;
    showGameOver();
}

function winGame() {
    clearInterval(gameState.timerInterval);
    if (gameState.currentSquare) {
        gameState.currentSquare.remove();
        gameState.currentSquare = null;
    }
    finalScoreDisplay.textContent = gameState.score;
    let winmusic = new Audio('dune.mp3');
    winmusic.play();
    winmusic.volume = 0.3;
    showWin();
}

function resetGame() {
    clearInterval(gameState.timerInterval);
    if (gameState.currentSquare) gameState.currentSquare.remove();
    gameState.score = 0;
    gameState.timeRemaining = 0;
    gameState.currentSquare = null;
}

function showMenu() {
    menu.classList.remove('hidden');
    game.classList.add('hidden');
    gameOver.classList.add('hidden');
    gameWin.classList.add('hidden');
}

function showGame() {
    menu.classList.add('hidden');
    game.classList.remove('hidden');
    gameOver.classList.add('hidden');
    gameWin.classList.add('hidden');
}

function showGameOver() {
    game.classList.add('hidden');
    gameOver.classList.remove('hidden');
    gameWin.classList.add('hidden');
}

function showWin() {
    game.classList.add('hidden');
    gameOver.classList.add('hidden');
    gameWin.classList.remove('hidden');
}