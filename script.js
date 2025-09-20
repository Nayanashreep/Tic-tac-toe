const board = document.getElementById("board");
const statusText = document.getElementById("status");
const resetBtn = document.getElementById("reset");
const winList = document.getElementById("winList");
const player1Input = document.getElementById("player1");
const player2Input = document.getElementById("player2");
const modeSelect = document.getElementById("mode");

let currentPlayer = "X";
let cells = [];
let gameActive = true;
let winnerHistory = [];

function createBoard() {
  board.innerHTML = "";
  cells = [];

  for (let i = 0; i < 9; i++) {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    cell.dataset.index = i;
    cell.addEventListener("click", handleClick);
    board.appendChild(cell);
    cells.push("");
  }

  updateStatus();
}

function handleClick(e) {
  const index = e.target.dataset.index;

  if (cells[index] !== "" || !gameActive) return;

  cells[index] = currentPlayer;
  e.target.textContent = currentPlayer;

  if (checkWin()) {
    gameActive = false;
    const winnerName =
      currentPlayer === "X" ? player1Input.value : player2Input.value;
    statusText.textContent = `🎉 ${winnerName} Wins!`;
    addWinner(winnerName);
    return;
  }

  if (cells.every(cell => cell !== "")) {
    gameActive = false;
    statusText.textContent = "🤝 It's a Draw!";
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  updateStatus();

  if (modeSelect.value === "pvc" && currentPlayer === "O" && gameActive) {
    setTimeout(computerMove, 500);
  }
}

function computerMove() {
  const emptyCells = cells
    .map((val, idx) => (val === "" ? idx : null))
    .filter(val => val !== null);

  const randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];

  cells[randomIndex] = "O";
  const cellDiv = board.querySelector(`[data-index='${randomIndex}']`);
  cellDiv.textContent = "O";

  if (checkWin()) {
    gameActive = false;
    const winnerName = player2Input.value || "Computer 🤖";
    statusText.textContent = `🎉 ${winnerName} Wins!`;
    addWinner(winnerName);
    return;
  }

  if (cells.every(cell => cell !== "")) {
    gameActive = false;
    statusText.textContent = "🤝 It's a Draw!";
    return;
  }

  currentPlayer = "X";
  updateStatus();
}

function checkWin() {
  const winPatterns = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  return winPatterns.some(pattern => {
    const [a, b, c] = pattern;
    return cells[a] && cells[a] === cells[b] && cells[a] === cells[c];
  });
}

function updateStatus() {
  const currentName =
    currentPlayer === "X" ? player1Input.value : player2Input.value;
  statusText.textContent = `Turn: ${currentName}`;
}

function resetGame() {
  currentPlayer = "X";
  gameActive = true;
  createBoard();
}

function addWinner(name) {
  winnerHistory.unshift(name);

  winList.innerHTML = "";
  winnerHistory.forEach((winner, index) => {
    let medal = "";
    if (index === 0) medal = "🥇";
    else if (index === 1) medal = "🥈";
    else if (index === 2) medal = "🥉";
    else medal = `#${index+1}`;

    const li = document.createElement("li");
    li.textContent = `${medal} ${winner}`;
    winList.appendChild(li);
  });
}

resetBtn.addEventListener("click", resetGame);

// Change mode → hide Player2 input if vs computer
modeSelect.addEventListener("change", () => {
  if (modeSelect.value === "pvc") {
    player2Input.value = "Computer 🤖";
    player2Input.disabled = true;
  } else {
    player2Input.value = "Player 2";
    player2Input.disabled = false;
  }
  resetGame();
});

createBoard();
