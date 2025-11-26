// Get level from URL parameter
const urlParams = new URLSearchParams(window.location.search);
const currentLevel = urlParams.get('level') || '1';

// Update level display
document.getElementById('current-level').textContent = currentLevel;

// Game state
let gameState = {
    isPaused: false,
    score: 0,
    moves: 0,
    timeRemaining: 120, // 2 minutes in seconds
    timerInterval: null
};

// Initialize game
function initGame() {
    startTimer();
    // TODO: Initialize game board based on level
    console.log('Game initialized for level:', currentLevel);
}

// Timer functions
function startTimer() {
    gameState.timerInterval = setInterval(() => {
        if (!gameState.isPaused) {
            gameState.timeRemaining--;
            updateTimerDisplay();
            
            if (gameState.timeRemaining <= 0) {
                gameOver();
            }
        }
    }, 1000);
}

function updateTimerDisplay() {
    const minutes = Math.floor(gameState.timeRemaining / 60);
    const seconds = gameState.timeRemaining % 60;
    document.getElementById('time-remaining').textContent = 
        `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

// Game control functions
function pauseGame() {
    gameState.isPaused = true;
    document.getElementById('pause-overlay').style.display = 'flex';
}

function resumeGame() {
    gameState.isPaused = false;
    document.getElementById('pause-overlay').style.display = 'none';
}

function restartLevel() {
    window.location.reload();
}

function quitGame() {
    window.location.href = 'index.html';
}

function useHint() {
    // TODO: Implement hint logic
    console.log('Hint requested');
    alert('Hint system coming soon!');
}

function nextLevel() {
    const next = parseInt(currentLevel) + 1;
    if (next <= 5) {
        window.location.href = `level-start.html?level=${next}`;
    } else {
        window.location.href = 'index.html';
    }
}

// Win condition
function winLevel() {
    clearInterval(gameState.timerInterval);
    document.getElementById('final-score').textContent = gameState.score;
    document.getElementById('final-moves').textContent = gameState.moves;
    const minutes = Math.floor((120 - gameState.timeRemaining) / 60);
    const seconds = (120 - gameState.timeRemaining) % 60;
    document.getElementById('final-time').textContent = 
        `${minutes}:${seconds.toString().padStart(2, '0')}`;
    document.getElementById('win-overlay').style.display = 'flex';
}

// Game over condition
function gameOver() {
    clearInterval(gameState.timerInterval);
    document.getElementById('gameover-overlay').style.display = 'flex';
}

// Initialize game on page load
window.onload = initGame;
