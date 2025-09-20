const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const winnerList = document.getElementById("winnerList");
const player1Input = document.getElementById("player1");
const player2Input = document.getElementById("player2");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X"; // X always starts
let gameActive = true;

const winConditions = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

function handleClick(e) {
  const index = e.target.dataset.index;
  if (board[index] !== "" || !gameActive) return;

  makeMove(index, currentPlayer);
}

function makeMove(index, player) {
  board[index] = player;
  cells[index].textContent = player;

  let playerName = player === "X" ? player1Input.value : player2Input.value;

  if (checkWin(player)) {
    let loserName = player === "X" ? player2Input.value : player1Input.value;
    statusText.textContent = `${playerName} Wins! 🎉`;
    addWinner(playerName, loserName);
    gameActive = false;
    return;
  }

  if (board.every(cell => cell !== "")) {
    statusText.textContent = "It's a Draw! 🤝";
    addWinner("Draw", "");
    gameActive = false;
    return;
  }

  currentPlayer = player === "X" ? "O" : "X";
  let nextPlayerName = currentPlayer === "X" ? player1Input.value : player2Input.value;
  statusText.textContent = `${nextPlayerName}'s turn (${currentPlayer})`;
}

function checkWin(player) {
  return winConditions.some(condition => {
    return condition.every(index => board[index] === player);
  });
}

function addWinner(winner, loser) {
  let li = document.createElement("li");
  if (winner === "Draw") {
    li.textContent = "Match Draw 🤝";
  } else {
    li.textContent = `1st: ${winner} 🏆 | 2nd: ${loser}`;
  }
  winnerList.appendChild(li);
}

function resetGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  gameActive = true;
  currentPlayer = "X";
  cells.forEach(cell => cell.textContent = "");
  statusText.textContent = `${player1Input.value}'s turn (X)`;
}

cells.forEach(cell => cell.addEventListener("click", handleClick));
