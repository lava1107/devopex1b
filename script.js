// script.js
// Handles: computer move generation, win/lose/draw logic,
// statistics tracking (wins/losses/draws/streak), and recent games history.

const emojis = {
  rock: "🪨",
  paper: "✋",
  scissors: "✌️",
};

const winConditions = {
  rock: "scissors",
  paper: "rock",
  scissors: "paper",
};

// In-memory state (resets on page reload)
let stats = {
  wins: 0,
  losses: 0,
  draws: 0,
  streak: 0, // positive = win streak, negative = loss streak
};

let recentGames = []; // most recent first, max 5 shown

function getComputerChoice() {
  const options = Object.keys(emojis);
  const randomIndex = Math.floor(Math.random() * options.length);
  return options[randomIndex];
}

function decideResult(playerChoice, computerChoice) {
  if (playerChoice === computerChoice) return "draw";
  return winConditions[playerChoice] === computerChoice ? "win" : "lose";
}

function playGame(playerChoice) {
  const computerChoice = getComputerChoice();
  const result = decideResult(playerChoice, computerChoice);

  updateStats(result);
  recordRecentGame(playerChoice, computerChoice, result);

  renderBattle(playerChoice, computerChoice, result);
  renderStats();
  renderRecentGames();

  // highlight the chosen button
  document.querySelectorAll(".choice-btn").forEach((btn) => {
    btn.classList.toggle("selected", btn.dataset.choice === playerChoice);
  });

  document.getElementById("playAgainBtn").style.display = "inline-block";
}

function updateStats(result) {
  if (result === "win") {
    stats.wins++;
    stats.streak = stats.streak > 0 ? stats.streak + 1 : 1;
  } else if (result === "lose") {
    stats.losses++;
    stats.streak = stats.streak < 0 ? stats.streak - 1 : -1;
  } else {
    stats.draws++;
    stats.streak = 0;
  }
}

function recordRecentGame(playerChoice, computerChoice, result) {
  recentGames.unshift({ playerChoice, computerChoice, result });
  if (recentGames.length > 5) {
    recentGames.pop();
  }
}

function renderBattle(playerChoice, computerChoice, result) {
  document.getElementById("battleArea").style.display = "flex";
  document.getElementById("playerIcon").textContent = emojis[playerChoice];
  document.getElementById("computerIcon").textContent = emojis[computerChoice];

  const resultEl = document.getElementById("resultText");
  resultEl.classList.remove("win", "lose", "draw");

  if (result === "win") {
    resultEl.textContent = "You Win!";
    resultEl.classList.add("win");
  } else if (result === "lose") {
    resultEl.textContent = "You Lose!";
    resultEl.classList.add("lose");
  } else {
    resultEl.textContent = "It's a Draw!";
    resultEl.classList.add("draw");
  }
}

function renderStats() {
  const total = stats.wins + stats.losses + stats.draws;
  const winRate = total === 0 ? 0 : Math.round((stats.wins / total) * 100);

  document.getElementById("totalGames").textContent = total;
  document.getElementById("winsCount").textContent = stats.wins;
  document.getElementById("lossesCount").textContent = stats.losses;
  document.getElementById("drawsCount").textContent = stats.draws;
  document.getElementById("winRate").textContent = ${winRate}%;
  document.getElementById("currentStreak").textContent = Math.abs(stats.streak);
}

function renderRecentGames() {
  const container = document.getElementById("recentGames");

  if (recentGames.length === 0) {
    container.innerHTML = '<p class="empty-state">No games played yet</p>';
    return;
  }

  container.innerHTML = recentGames
    .map((game) => {
      const resultLabel =
        game.result === "win"
          ? "You Win!"
          : game.result === "lose"
            ? "You Lose!"
            : "It's a Draw!";

      return `
      <div class="recent-item">
        <div class="recent-icons">
          <div class="mini-icon player">${emojis[game.playerChoice]}</div>
          <span class="recent-vs">vs</span>
          <div class="mini-icon computer">${emojis[game.computerChoice]}</div>
        </div>
        <span class="recent-result ${game.result}">${resultLabel}</span>
      </div>
    `;
    })
    .join("");
}

function resetRound() {
  document.getElementById("battleArea").style.display = "none";
  document.getElementById("resultText").textContent = "";
  document.getElementById("resultText").classList.remove("win", "lose", "draw");
  document.getElementById("playAgainBtn").style.display = "none";
  document
    .querySelectorAll(".choice-btn")
    .forEach((btn) => btn.classList.remove("selected"));
}

function resetStats() {
  stats = { wins: 0, losses: 0, draws: 0, streak: 0 };
  recentGames = [];
  renderStats();
  renderRecentGames();
  resetRound();
}