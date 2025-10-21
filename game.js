const gameArea = document.getElementById('gameArea');
const player = document.getElementById('player');
const scoreDisplay = document.getElementById('score');
const gameOverEl = document.getElementById('gameOver');

let score = 0;
let isJumping = false;
let isSliding = false;
let isFloating = false;
let gameRunning = true;

// Controls
document.addEventListener('keydown', (e) => {
  if (!gameRunning) return;

  if (e.key === 'ArrowUp' && !isJumping) {
    jump();
  } else if (e.key === 'ArrowDown' && !isSliding) {
    slide();
  } else if (e.code === 'Space') {
    float(true);
  }
});

document.addEventListener('keyup', (e) => {
  if (e.code === 'Space') {
    float(false);
  }
});

function jump() {
  isJumping = true;
  player.style.transform = 'translateY(-100px)';
  setTimeout(() => {
    player.style.transform = 'translateY(0)';
    isJumping = false;
  }, 500);
}

function slide() {
  isSliding = true;
  player.style.height = '30px';
  setTimeout(() => {
    player.style.height = '60px';
    isSliding = false;
  }, 500);
}

function float(active) {
  isFloating = active;
  player.style.background = active ? '#0f0' : '#0ff';
}

function spawnBlock() {
  if (!gameRunning) return;

  const block = document.createElement('div');
  block.classList.add('block');

  // Block needs a reaction
  const actions = ['jump', 'slide', 'float'];
  const needAction = actions[Math.floor(Math.random() * actions.length)];
  block.dataset.action = needAction;

  // Add symbol
  block.textContent = {
    jump: '⇧',
    slide: '⇩',
    float: '⎵'
  }[needAction];

  gameArea.appendChild(block);

  // Check collision
  setTimeout(() => {
    if (!gameRunning) return;

    const correct =
      (needAction === 'jump' && isJumping) ||
      (needAction === 'slide' && isSliding) ||
      (needAction === 'float' && isFloating);

    if (correct) {
      score += 10;
      scoreDisplay.textContent = `Score: ${score}`;
      block.style.background = 'lime';
      block.style.boxShadow = '0 0 15px lime';
    } else {
      block.style.background = 'red';
      block.style.boxShadow = '0 0 15px red';
      endGame();
    }
  }, 2700); // slightly before reaching bottom

  // Remove after animation
  block.addEventListener('animationend', () => block.remove());
}

// Spawn blocks every 2s (will speed up later)
let interval = setInterval(spawnBlock, 2000);

function endGame() {
  gameRunning = false;
  clearInterval(interval);
  gameOverEl.style.display = 'block';
}

function restartGame() {
  // Reset everything
  gameRunning = true;
  score = 0;
  scoreDisplay.textContent = 'Score: 0';
  gameOverEl.style.display = 'none';

  // Remove all blocks
  document.querySelectorAll('.block').forEach(b => b.remove());

  // Restart interval
  interval = setInterval(spawnBlock, 2000);
}

