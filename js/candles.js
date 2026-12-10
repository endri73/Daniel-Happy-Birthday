/* ══════════════════════════════════════════════════════
   candles.js — fik qirinjtë e tortës
   ══════════════════════════════════════════════════════ */

(function candles(){
  const flames = document.querySelectorAll('.candle');
  const doneMsg = document.getElementById('candles-done');
  if (!flames.length) return;

  let out = 0;

  function smokeAt(x, y){
    for (let i = 0; i < 6; i++) {
      const s = document.createElement('div');
      s.className = 'smoke';
      const size = 10 + Math.random() * 18;
      s.style.width = size + 'px';
      s.style.height = size + 'px';
      s.style.left = (x + (Math.random() - 0.5) * 16) + 'px';
      s.style.top = (y + (Math.random() - 0.5) * 8) + 'px';
      s.style.setProperty('--dx', ((Math.random() - 0.5) * 70) + 'px');
      s.style.setProperty('--dy', (-40 - Math.random() * 70) + 'px');
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 1300);
    }
  }

  flames.forEach(candle => {
    candle.addEventListener('click', e => {
      if (candle.classList.contains('out')) return;
      candle.classList.add('out');
      out++;

      if (window.SoundKit) SoundKit.blow();

      const flame = candle.querySelector('.flame');
      const rect = (flame || candle).getBoundingClientRect();
      smokeAt(rect.left + rect.width / 2, rect.top + rect.height / 2);
      burstConfetti(rect.left + rect.width / 2, rect.top, 14);

      if (out === flames.length) {
        setTimeout(() => {
          if (window.SoundKit) SoundKit.chime();
          if (typeof window.startBirthdayMusic === 'function') window.startBirthdayMusic();
          if (doneMsg) doneMsg.classList.add('show');
          burstConfetti(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, 80);
          celebrateFireworks(20);
        }, 350);
      }
    });
  });
})();
