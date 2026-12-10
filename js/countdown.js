/* ══════════════════════════════════════════════════════
   countdown.js — sa kohë deri në ditëlindjen tjetër
   ══════════════════════════════════════════════════════ */

(function countdown(){
  const elDays = document.getElementById('cd-days');
  const elHours = document.getElementById('cd-hours');
  const elMins = document.getElementById('cd-mins');
  const elSecs = document.getElementById('cd-secs');
  if (!elDays) return;

  function nextBirthday(){
    const now = new Date();
    let target = new Date(now.getFullYear(), BIRTHDAY.month - 1, BIRTHDAY.day, 0, 0, 0);
    if (target.getTime() <= now.getTime()) {
      target = new Date(now.getFullYear() + 1, BIRTHDAY.month - 1, BIRTHDAY.day, 0, 0, 0);
    }
    return target;
  }

  const target = nextBirthday();

  function pad(n){
    return String(n).padStart(2, '0');
  }

  function tick(){
    let diff = target.getTime() - Date.now();
    if (diff < 0) diff = 0;

    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);

    elDays.textContent = d;
    elHours.textContent = pad(h);
    elMins.textContent = pad(m);
    elSecs.textContent = pad(s);
  }

  tick();
  setInterval(tick, 1000);
})();
