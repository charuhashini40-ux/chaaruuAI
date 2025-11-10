const boardEl = document.getElementById("board");
const statusEl = document.getElementById("status");
const resetBtn = document.getElementById("reset");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X"; // human
let gameOver = false;

// Create board UI
function createBoard() {
  boardEl.innerHTML = "";
  board.forEach((cell, index) => {
    const cellEl = document.createElement("div");
    cellEl.classList.add("cell");
    cellEl.textContent = cell;
    cellEl.addEventListener("click", () => handleMove(index));
    boardEl.appendChild(cellEl);
  });
}

function handleMove(index) {
  if (board[index] !== "" || gameOver) return;
  board[index] = currentPlayer;
  createBoard();
  if (checkWinner(board, currentPlayer)) {
    statusEl.textContent = `${currentPlayer} Wins! 🎉`;
    gameOver = true;
    return;
  }
  if (board.every((cell) => cell !== "")) {
    statusEl.textContent = "It's a Draw!";
    gameOver = true;
    return;
  }
  currentPlayer = "O";
  statusEl.textContent = "AI's Turn (O)";
  setTimeout(aiMove, 500);
}

function aiMove() {
  const bestMove = getBestMove(board);
  board[bestMove] = "O";
  createBoard();
  if (checkWinner(board, "O")) {
    statusEl.textContent = "AI Wins! 🤖";
    gameOver = true;
    return;
  }
  if (board.every((cell) => cell !== "")) {
    statusEl.textContent = "It's a Draw!";
    gameOver = true;
    return;
  }
  currentPlayer = "X";
  statusEl.textContent = "Your Turn (X)";
}

function getBestMove(board) {
  let bestScore = -Infinity;
  let move;
  for (let i = 0; i < 9; i++) {
    if (board[i] === "") {
      board[i] = "O";
      let score = minimax(board, 0, false);
      board[i] = "";
      if (score > bestScore) {
        bestScore = score;
        move = i;
      }
    }
  }
  return move;
}

function minimax(board, depth, isMaximizing) {
  if (checkWinner(board, "O")) return 10 - depth;
  if (checkWinner(board, "X")) return depth - 10;
  if (board.every((cell) => cell !== "")) return 0;

  if (isMaximizing) {
    let bestScore = -Infinity;
    for (let i = 0; i < 9; i++) {
      if (board[i] === "") {
        board[i] = "O";
        let score = minimax(board, depth + 1, false);
        board[i] = "";
        bestScore = Math.max(score, bestScore);
      }
    }
    return bestScore;
  } else {
    let bestScore = Infinity;
    for (let i = 0; i < 9; i++) {
      if (board[i] === "") {
        board[i] = "X";
        let score = minimax(board, depth + 1, true);
        board[i] = "";
        bestScore = Math.min(score, bestScore);
      }
    }
    return bestScore;
  }
}

function checkWinner(b, player) {
  const winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
  ];
  return winPatterns.some(pattern => pattern.every(index => b[index] === player));
}

resetBtn.addEventListener("click", () => {
  board = ["", "", "", "", "", "", "", "", ""];
  gameOver = false;
  currentPlayer = "X";
  statusEl.textContent = "Your Turn (X)";
  createBoard();
});

// Initialize game
createBoard();
