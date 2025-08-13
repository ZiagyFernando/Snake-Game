const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const gridSize = 20; // Ukuran grid
const tileCount = canvas.width / gridSize; // Jumlah grid

let snake = [{ x: 10, y: 10 }]; // Posisi awal ular
let direction = { x: 0, y: 0 }; // Arah awal ular
let food = { x: 5, y: 5 }; // Posisi makanan
let score = 0;

// Fungsi untuk menggambar game
function drawGame() {
  moveSnake();

  if (checkGameOver()) {
    alert("Game Over! Score: " + score);
    resetGame();
    return;
  }

  clearScreen();
  drawSnake();
  drawFood();
  drawScore();

  setTimeout(drawGame, 100); // Kecepatan game
}

// Fungsi untuk membersihkan layar
function clearScreen() {
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

// Fungsi untuk menggambar ular
function drawSnake() {
  ctx.fillStyle = "lime";
  snake.forEach((segment) => {
    ctx.fillRect(
      segment.x * gridSize,
      segment.y * gridSize,
      gridSize,
      gridSize
    );
  });
}

// Fungsi untuk menggambar makanan
function drawFood() {
  ctx.fillStyle = "red";
  ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize, gridSize);
}

// Fungsi untuk menggambar skor
function drawScore() {
  ctx.fillStyle = "white";
  ctx.font = "20px Arial";
  ctx.fillText("Score: " + score, 10, 30);
}

// Fungsi untuk menggerakkan ular
function moveSnake() {
  const head = { x: snake[0].x + direction.x, y: snake[0].y + direction.y };

  // Cek jika ular makan makanan
  if (head.x === food.x && head.y === food.y) {
    score++;
    generateFood();
  } else {
    snake.pop(); // Hapus ekor ular
  }

  snake.unshift(head); // Tambahkan kepala baru
}

// Fungsi untuk menghasilkan makanan baru
function generateFood() {
  food = {
    x: Math.floor(Math.random() * tileCount),
    y: Math.floor(Math.random() * tileCount),
  };

  // Pastikan makanan tidak muncul di tubuh ular
  snake.forEach((segment) => {
    if (segment.x === food.x && segment.y === food.y) {
      generateFood();
    }
  });
}

// Fungsi untuk mengecek game over
function checkGameOver() {
  const head = snake[0];

  // Cek tabrakan dengan dinding
  if (head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount) {
    return true;
  }

  // Cek tabrakan dengan tubuh sendiri
  for (let i = 1; i < snake.length; i++) {
    if (head.x === snake[i].x && head.y === snake[i].y) {
      return true;
    }
  }

  return false;
}

// Fungsi untuk mereset game
function resetGame() {
  snake = [{ x: 10, y: 10 }];
  direction = { x: 0, y: 0 };
  score = 0;
  generateFood();
}

// Kontrol arah ular
document.addEventListener("keydown", (event) => {
  switch (event.key) {
    case "ArrowUp":
      if (direction.y === 0) direction = { x: 0, y: -1 };
      break;
    case "ArrowDown":
      if (direction.y === 0) direction = { x: 0, y: 1 };
      break;
    case "ArrowLeft":
      if (direction.x === 0) direction = { x: -1, y: 0 };
      break;
    case "ArrowRight":
      if (direction.x === 0) direction = { x: 1, y: 0 };
      break;
  }
});

// Mulai game
generateFood();
drawGame();
