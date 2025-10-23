// game.js
import { db } from "./firebase-config.js";
import { ref, push, set, onValue } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-database.js";

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const scoreDisplay = document.getElementById("score");
const leaderList = document.getElementById("leaderList");

let score = 0;
let playerName = prompt("Enter your name:") || "Player";

// Ball
const ball = {
  x: 400,
  y: 550,
  radius: 15,
  color: "orange",
  vy: 0,
  gravity: 0.6,
  isShooting: false
};

// Hoop
const hoop = {
  x: 350,
  y: 100,
  width: 100,
  height: 10
};

// 🏀 Draw hoop
function drawHoop() {
  ctx.fillStyle = "red";
  ctx.fillRect(hoop.x, hoop.y, hoop.width, hoop.height);
  ctx.beginPath();
  ctx.arc(hoop.x + hoop.width / 2, hoop.y, 30, 0, Math.PI, true);
  ctx.strokeStyle = "red";
  ctx.lineWidth = 3;
  ctx.stroke();
}

// 🟠 Draw ball
function drawBall() {
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
  ctx.fillStyle = ball.color;
  ctx.fill();
  ctx.closePath();
}

// 🔁 Game loop
function update() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawHoop();
  drawBall();

  if (ball.isShooting) {
    ball.y += ball.vy;
    ball.vy += ball.gravity;

    // Check hit
    if (
      ball.y < hoop.y + hoop.height &&
      ball.x > hoop.x &&
      ball.x < hoop.x + hoop.width
    ) {
      score++;
      scoreDisplay.textContent = score;
      saveScore(playerName, score);
      ball.isShooting = false;
      resetBall();
    }

    // Ground hit
    if (ball.y > canvas.height - ball.radius) {
      ball.isShooting = false;
      resetBall();
    }
  }

  requestAnimationFrame(update);
}

// 🧭 Reset
function resetBall() {
  ball.x = 400;
  ball.y = 550;
  ball.vy = 0;
}

// 🖱️ Shoot
canvas.addEventListener("click", () => {
  if (!ball.isShooting) {
    ball.vy = -15 - Math.random() * 5; // random variation
    ball.isShooting = true;
  }
});

// 💾 Save score to Firebase
function saveScore(name, score) {
  const scoresRef = ref(db, "scores");
  const newScoreRef = push(scoresRef);
  set(newScoreRef, {
    name: name,
    score: score,
    timestamp: Date.now()
  });
}

// 🧾 Live leaderboard
const scoresRef = ref(db, "scores");
onValue(scoresRef, (snapshot) => {
  const data = snapshot.val();
  const scores = data ? Object.values(data) : [];
  const sorted = scores.sort((a, b) => b.score - a.score).slice(0, 10);

  leaderList.innerHTML = "";
  sorted.forEach((entry, i) => {
    const li = document.createElement("li");
    li.textContent = `${i + 1}. ${entry.name} — ${entry.score}`;
    leaderList.appendChild(li);
  });
});

// ▶️ Start loop
update();
