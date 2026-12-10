/* ══════════════════════════════════════════════════════
   effects.js — shkëndija, konfeti dhe fishekzjarrë
   ══════════════════════════════════════════════════════ */

/* ── Shkëndija që ngjiten lart ─────────────────────── */
(function ambientSparkles(){
  const wrap = document.getElementById('ambient');
  if (!wrap || REDUCE_MOTION) return;

  const symbols = ['✨', '⭐', '✦', '·'];
  for (let i = 0; i < 16; i++) {
    const el = document.createElement('div');
    el.className = 'sparkle';
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    el.style.left = (Math.random() * 100) + '%';
    el.style.fontSize = (10 + Math.random() * 12) + 'px';
    el.style.animationDuration = (9 + Math.random() * 10) + 's';
    el.style.animationDelay = (-Math.random() * 16) + 's';
    wrap.appendChild(el);
  }
})();

/* ── Fishekzjarrë ──────────────────────────────────── */
const fwCanvas = document.getElementById('fw-canvas');
const fwCtx = fwCanvas.getContext('2d');
let fwParticles = [];

function resizeCanvas(){
  fwCanvas.width = window.innerWidth;
  fwCanvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function launchFirework(x, y, count = 36, power = 2.6){
  const color = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.2;
    const speed = 1.4 + Math.random() * power;
    fwParticles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1,
      color,
      size: 1.8 + Math.random() * 2
    });
  }
}

(function fireworkLoop(){
  fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);
  for (const p of fwParticles) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.04;
    p.life -= 0.013;
    if (p.life <= 0) continue;
    fwCtx.globalAlpha = Math.max(p.life, 0);
    fwCtx.fillStyle = p.color;
    fwCtx.beginPath();
    fwCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    fwCtx.fill();
  }
  fwCtx.globalAlpha = 1;
  fwParticles = fwParticles.filter(p => p.life > 0);
  requestAnimationFrame(fireworkLoop);
})();

/* Shpërthim i madh me disa fishekzjarrë */
function celebrateFireworks(rounds = 14){
  if (REDUCE_MOTION) return;
  const w = fwCanvas.width;
  const h = fwCanvas.height;
  let n = 0;
  const timer = setInterval(() => {
    launchFirework(w * (0.12 + Math.random() * 0.76), h * (0.15 + Math.random() * 0.45), 46, 3.4);
    if (++n >= rounds) clearInterval(timer);
  }, 210);
}

/* ── Plasje e madhe (jo fishekzjarrë) ─────────────── */
function explodeAt(x, y, count = 150){
  if (REDUCE_MOTION) return;

  /* unazë e shpejtë drite */
  const ring = document.createElement('div');
  ring.style.cssText =
    'position:fixed;left:' + x + 'px;top:' + y + 'px;width:20px;height:20px;' +
    'margin:-10px 0 0 -10px;border-radius:50%;pointer-events:none;z-index:75;' +
    'border:3px solid rgba(255,226,150,.9);box-shadow:0 0 40px 12px rgba(255,190,90,.55);';
  document.body.appendChild(ring);
  ring.animate([
    { transform: 'scale(.3)', opacity: 1 },
    { transform: 'scale(16)', opacity: 0 }
  ], { duration: 700, easing: 'cubic-bezier(.15,.7,.3,1)' });
  setTimeout(() => ring.remove(), 760);

  /* grimca që fluturojnë nga qendra */
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 3 + Math.random() * 8;
    fwParticles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1,
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      size: 2 + Math.random() * 3
    });
  }
}

/* ── Konfeti ───────────────────────────────────────── */
function burstConfetti(x, y, count = 30){
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('div');
    const size = 5 + Math.random() * 6;
    piece.style.cssText =
      'position:fixed;pointer-events:none;z-index:70;border-radius:' +
      (Math.random() > 0.6 ? '50%' : '2px') + ';' +
      'width:' + size + 'px;height:' + (size * 0.55) + 'px;' +
      'background:' + CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)] + ';' +
      'left:' + x + 'px;top:' + y + 'px;';
    document.body.appendChild(piece);

    const angle = Math.random() * Math.PI * 2;
    const dist = 70 + Math.random() * 170;
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist;
    const dur = 1100 + Math.random() * 700;

    piece.animate([
      { transform: 'translate(0,0) rotate(0deg)', opacity: 1 },
      { transform: 'translate(' + dx + 'px,' + (dy + 380) + 'px) rotate(' + (Math.random() * 720 - 360) + 'deg)', opacity: 0 }
    ], { duration: dur, easing: 'cubic-bezier(.25,.46,.45,.94)' });

    setTimeout(() => piece.remove(), dur + 60);
  }
}

/* Konfeti që bien nga maja e faqes */
function confettiRain(count = 180){
  if (REDUCE_MOTION) return;
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      burstConfetti(Math.random() * window.innerWidth, -20, 2);
    }, Math.random() * 1500);
  }
}
