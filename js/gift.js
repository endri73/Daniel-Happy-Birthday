/* ══════════════════════════════════════════════════════
   gift.js — dhurata hap faqen
   ══════════════════════════════════════════════════════ */

(function gift(){
  const overlay = document.getElementById('gift-overlay');
  const box = document.getElementById('gift-box');
  const pips = document.querySelectorAll('#gift-pips span');
  if (!overlay || !box) return;

  const NEEDED = 5;
  let clicks = 0;
  let opened = false;

  function markPips(){
    pips.forEach((pip, i) => pip.classList.toggle('on', i < clicks));
  }

  function openScene(){
    opened = true;

    const rect = box.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    if (window.SoundKit) SoundKit.open();

    overlay.classList.add('hidden');
    document.body.classList.remove('locked');
    document.body.classList.add('ready');

    setTimeout(() => { overlay.style.display = 'none'; }, 700);

    /* një plasje e madhe, jo fishekzjarrë */
    explodeAt(cx, cy, 170);
    burstConfetti(cx, cy, 70);
    confettiRain(120);
    spawnAllBalloons();
  }

  function hit(){
    if (opened) return;

    box.classList.remove('shake');
    void box.offsetWidth;
    box.classList.add('shake');

    clicks++;
    markPips();

    if (window.SoundKit) SoundKit.tap();

    const rect = box.getBoundingClientRect();
    burstConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, 12);

    if (clicks >= NEEDED) openScene();
  }

  box.addEventListener('click', hit);
  box.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      hit();
    }
  });
})();
