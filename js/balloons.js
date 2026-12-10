/* ══════════════════════════════════════════════════════
   balloons.js — tullumbacet dhe numëruesi
   ══════════════════════════════════════════════════════ */

const balloonLayer = document.getElementById('balloon-layer');
const countEl = document.getElementById('balloon-count');
const resetBtn = document.getElementById('balloon-reset');

let activeBalloons = 0;
let popCount = 0;

try {
  popCount = parseInt(localStorage.getItem(STORAGE_KEY), 10) || 0;
} catch (e) {
  popCount = 0;
}

function showCount(){
  if (countEl) countEl.textContent = popCount;
}

function saveCount(){
  try { localStorage.setItem(STORAGE_KEY, String(popCount)); } catch (e) {}
}

showCount();

function balloonSize(){
  /* madhësia varet nga gjërësia e ekranit */
  const base = Math.min(Math.max(window.innerWidth * 0.135, 40), 70);
  const size = base * (0.85 + Math.random() * 0.35);
  return Math.min(Math.round(size), 72);
}

function spawnBalloon(){
  if (!balloonLayer || REDUCE_MOTION) return;
  if (activeBalloons >= MAX_BALLOONS) return;
  activeBalloons++;

  const size = balloonSize();
  const color = BALLOON_COLORS[Math.floor(Math.random() * BALLOON_COLORS.length)];
  const b = document.createElement('div');

  b.className = 'balloon';
  b.style.setProperty('--size', size + 'px');
  b.style.setProperty('--color', color);
  b.style.setProperty('--dur', (10 + Math.random() * 7) + 's');
  b.style.setProperty('--drift', ((Math.random() * 80) - 40) + 'px');
  b.style.left = (4 + Math.random() * 88) + '%';

  b.addEventListener('animationend', () => {
    if (b.isConnected) b.remove();
    activeBalloons--;
    scheduleBalloon();
  });

  b.addEventListener('click', () => {
    if (b.classList.contains('popped')) return;
    b.classList.add('popped');
    if (window.SoundKit) SoundKit.pop();
    popCount++;
    showCount();
    saveCount();

    const rect = b.getBoundingClientRect();
    burstConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, 16);

    activeBalloons--;
    setTimeout(() => b.remove(), 200);
    scheduleBalloon();
  });

  balloonLayer.appendChild(b);
}

function scheduleBalloon(){
  if (REDUCE_MOTION) return;
  setTimeout(spawnBalloon, 500 + Math.random() * 1500);
}

function spawnAllBalloons(){
  if (REDUCE_MOTION || !balloonLayer) return;
  for (let i = 0; i < MAX_BALLOONS; i++) {
    setTimeout(spawnBalloon, i * 700);
  }
}

if (resetBtn) {
  resetBtn.addEventListener('click', () => {
    /* vetëm numëruesi zerohet — tullumbacet në ekran mbeten */
    popCount = 0;
    showCount();
    saveCount();

    /* mbushen vetëm ato që mungojnë */
    const missing = Math.max(0, MAX_BALLOONS - activeBalloons);
    for (let i = 0; i < missing; i++) {
      setTimeout(spawnBalloon, i * 400);
    }
  });
}
