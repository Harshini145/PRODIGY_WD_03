// ============================================
// Tic Tac Glow
// PvP + Vs Computer (minimax AI), scoreboard, win highlight
// ============================================

const boardEl = document.getElementById('board');
const cells = Array.from(document.querySelectorAll('.cell'));
const turnIndicator = document.getElementById('turnIndicator');
const modeToggle = document.getElementById('modeToggle');
const modeBtns = Array.from(document.querySelectorAll('.mode-btn'));
const playerOLabel = document.getElementById('playerOLabel');
const resetBtn = document.getElementById('resetBtn');
const resetScoreBtn = document.getElementById('resetScoreBtn');

const scoreXEl = document.getElementById('scoreX');
const scoreOEl = document.getElementById('scoreO');
const scoreDrawEl = document.getElementById('scoreDraw');

const WIN_LINES = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6],
];

let board = Array(9).fill(null);
let currentPlayer = 'X';
let gameActive = true;
let mode = 'pvp'; // 'pvp' or 'ai'
let scores = { X: 0, O: 0, draw: 0 };

function updateTurnIndicator() {
  if (!gameActive) return;
  const label = mode === 'ai' && currentPlayer === 'O' ? "Computer's turn 🤖" : `Player ${currentPlayer}'s turn`;
  turnIndicator.textContent = label;
}

function checkWinner() {
  for (const line of WIN_LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line };
    }
  }
  if (board.every(cell => cell)) {
    return { winner: 'draw', line: null };
  }
  return null;
}

function renderCell(index) {
  const cell = cells[index];
  cell.textContent = board[index] || '';
  cell.classList.remove('mark-x', 'mark-o');
  if (board[index] === 'X') cell.classList.add('mark-x');
  if (board[index] === 'O') cell.classList.add('mark-o');
}

function endGame(result) {
  gameActive = false;
  cells.forEach(c => c.disabled = true);

  if (result.winner === 'draw') {
    scores.draw += 1;
    turnIndicator.textContent = "It's a draw! 🤝";
  } else {
    scores[result.winner] += 1;
    result.line.forEach(i => cells[i].classList.add('win'));
    const label = mode === 'ai' && result.winner === 'O' ? 'Computer wins! 🤖' : `Player ${result.winner} wins! 🎉`;
    turnIndicator.textContent = label;
  }

  updateScoreboard();
}

function updateScoreboard() {
  scoreXEl.textContent = scores.X;
  scoreOEl.textContent = scores.O;
  scoreDrawEl.textContent = scores.draw;
}

function makeMove(index) {
  if (!gameActive || board[index]) return;

  board[index] = currentPlayer;
  renderCell(index);

  const result = checkWinner();
  if (result) {
    endGame(result);
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  updateTurnIndicator();

  if (mode === 'ai' && currentPlayer === 'O' && gameActive) {
    setTimeout(aiMove, 400);
  }
}

cells.forEach((cell, index) => {
  cell.addEventListener('click', () => {
    if (mode === 'ai' && currentPlayer === 'O') return;
    makeMove(index);
  });
});

// ---------- Mode toggle ----------
modeBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    mode = btn.dataset.mode;
    modeBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    playerOLabel.textContent = mode === 'ai' ? 'Computer' : 'Player O';
    resetRound();
  });
});

// ---------- Reset ----------
function resetRound() {
  board = Array(9).fill(null);
  currentPlayer = 'X';
  gameActive = true;
  cells.forEach(cell => {
    cell.disabled = false;
    cell.textContent = '';
    cell.classList.remove('mark-x', 'mark-o', 'win');
  });
  updateTurnIndicator();
}

resetBtn.addEventListener('click', resetRound);

resetScoreBtn.addEventListener('click', () => {
  scores = { X: 0, O: 0, draw: 0 };
  updateScoreboard();
  resetRound();
});

// ---------- Minimax AI (unbeatable) ----------
function aiMove() {
  const bestMove = getBestMove();
  if (bestMove !== -1) {
    makeMove(bestMove);
  }
}

function getBestMove() {
  let bestScore = -Infinity;
  let move = -1;

  for (let i = 0; i < 9; i++) {
    if (!board[i]) {
      board[i] = 'O';
      const score = minimax(board, 0, false);
      board[i] = null;
      if (score > bestScore) {
        bestScore = score;
        move = i;
      }
    }
  }
  return move;
}

function minimax(state, depth, isMaximizing) {
  const result = evaluateState(state);
  if (result !== null) {
    if (result === 'O') return 10 - depth;
    if (result === 'X') return depth - 10;
    return 0;
  }

  if (isMaximizing) {
    let best = -Infinity;
    for (let i = 0; i < 9; i++) {
      if (!state[i]) {
        state[i] = 'O';
        best = Math.max(best, minimax(state, depth + 1, false));
        state[i] = null;
      }
    }
    return best;
  } else {
    let best = Infinity;
    for (let i = 0; i < 9; i++) {
      if (!state[i]) {
        state[i] = 'X';
        best = Math.min(best, minimax(state, depth + 1, true));
        state[i] = null;
      }
    }
    return best;
  }
}

function evaluateState(state) {
  for (const line of WIN_LINES) {
    const [a, b, c] = line;
    if (state[a] && state[a] === state[b] && state[a] === state[c]) {
      return state[a];
    }
  }
  if (state.every(cell => cell)) return 'draw';
  return null;
}

// ---------- Init ----------
updateTurnIndicator();