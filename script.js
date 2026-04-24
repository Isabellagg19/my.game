const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

// Posición del jugador
let x = 200;
let y = 200;
const speed = 5;

// Teclas presionadas
const keys = {};

document.addEventListener("keydown", (e) => {
  keys[e.key] = true;
});

document.addEventListener("keyup", (e) => {
  keys[e.key] = false;
});

function update() {
  if (keys["ArrowUp"]) y -= speed;
  if (keys["ArrowDown"]) y += speed;
  if (keys["ArrowLeft"]) x -= speed;
  if (keys["ArrowRight"]) x += speed;
}

function draw() {
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, 500, 500);

  ctx.fillStyle = "cyan";
  ctx.fillRect(x, y, 40, 40);
}

function loop() {
  update();
  draw();
  requestAnimationFrame(loop);
}

loop();