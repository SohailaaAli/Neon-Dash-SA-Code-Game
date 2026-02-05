let canvas = document.getElementById("RectCanvas");
let ctx = canvas.getContext("2d");
let rectScore = document.getElementById("RectScore");
let rectCount = 0;
let maxRect = 20;
let maxCircle = 10;
var playerImg = new Image();

playerImg.src = "images/player.png";
let eatImg = new Image();
eatImg.src = "images/eat.png";
let obsImg = new Image();
obsImg.src = "images/bomb.png";
//player
let player = { x: 2, y: 2, w: 40, h: 40, isAlive: true };
function drawPlayer() {
  if (!player.isAlive) return;
  if (player.x < 0) player.x = 0;
  if (player.y < 0) player.y = 0;
  if (player.x + player.w > canvas.width) player.x = canvas.width - player.w;
  if (player.y + player.h > canvas.height) player.y = canvas.height - player.h;

  ctx.save();
  ctx.shadowBlur = 20;
  ctx.shadowColor = "cadetblue";
  ctx.drawImage(playerImg, player.x, player.y, player.w, player.h);

  ctx.restore();
}

//RectObstacle
let rects = [];
for (let i = 0; i < maxRect; i++) {
  rects.push({
    x: Math.random() * (canvas.width - 30),
    y: Math.random() * (canvas.height - 30),
    w: 40,
    h: 30,
  });
}
//Eatings
function drawEatings() {
  for (let i = 0; i < rects.length; i++) {
    ctx.save();

    ctx.shadowBlur = 10;
    ctx.shadowColor = "#48abe0";
    ctx.drawImage(eatImg, rects[i].x, rects[i].y, rects[i].w, rects[i].h);
    ctx.restore();
  }
  ctx.shadowBlur = 0;
}

//Obstacles
let Obs = [];
for (let i = 0; i < maxCircle; i++) {
  Obs.push({
    x: Math.random() * (canvas.width - 30),
    y: Math.random() * (canvas.height - 30),
    r: 15,
    sA: 0,
    eA: 2 * Math.PI,
  });
}
function drawObstacles() {
  if (!player.isAlive) return;

  for (let i = 0; i < Obs.length; i++) {
    ctx.save();

    ctx.shadowBlur = 15;
    ctx.shadowColor = "red";

    if (obsImg.complete) {
      ctx.drawImage(
        obsImg,
        Obs[i].x - Obs[i].r,
        Obs[i].y - Obs[i].r,
        Obs[i].r * 2,
        Obs[i].r * 2,
      );
    }

    ctx.restore();
  }
}
//Movement of player
document.addEventListener("keydown", function (e) {
  if (e.key === "ArrowRight") player.x += 10;
  if (e.key === "ArrowLeft") player.x -= 10;
  if (e.key === "ArrowUp") player.y -= 10;
  if (e.key === "ArrowDown") player.y += 10;
});

function eatingRects() {
  for (let i = 0; i < rects.length; i++) {
    let r = rects[i];

    if (
      player.x < r.x + r.w &&
      player.x + player.w > r.x &&
      player.y < r.y + r.h &&
      player.y + player.h > r.y
    ) {
      rects.splice(i, 1);
      rectCount++;
      i--;
      rectScore.innerText = `Score ${rectCount} / ${maxRect}`;
      if (rectCount === maxRect) {
        showStatus(true);
      }
    }
  }
}
function hitObstacles() {
  for (let i = 0; i < Obs.length; i++) {
    let circle = Obs[i];

    let playerCenterX = player.x + player.w / 2;
    let playerCenterY = player.y + player.h / 2;

    let dx = playerCenterX - circle.x;
    let dy = playerCenterY - circle.y;

    let distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < circle.r + player.w / 2) {
      player.isAlive = false;

      showStatus(false);
    }
  }
}

function showStatus(isSuccess) {
  const overlay = document.getElementById("statusOverlay");
  const statusText = document.getElementById("statusText");

  overlay.style.display = "block";
  if (isSuccess) {
    statusText.innerText = "Level Complete! 🎉";
    statusText.style.color = "#48abe0";
  } else {
    statusText.innerText = "Game Over! 💀";
    statusText.style.color = "#ff416c";
  }
  cancelAnimationFrame(gameId);
}
function gameLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawObstacles();
  drawEatings();
  drawPlayer();
  requestAnimationFrame(gameLoop);
  eatingRects();
  hitObstacles();
}

function startGame() {
    document.getElementById("startScreen").style.display = "none";
    gameLoop(); 
}