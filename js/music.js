/* ══════════════════════════════════════════════════════
   music.js — muzika e ditëlindjes
   ══════════════════════════════════════════════════════ */

(function musicPlayer(){
  const music = document.getElementById('bg-music');
  const btn = document.getElementById('music-toggle');
  if (!music || !btn) return;

  let playing = false;

  function updateIcon(){
    btn.textContent = playing ? '🔊' : '🔇';
  }

  function play(){
    music.play().then(() => {
      playing = true;
      updateIcon();
    }).catch(() => {
      playing = false;
      updateIcon();
    });
  }

  function stop(){
    music.pause();
    playing = false;
    updateIcon();
  }

  btn.addEventListener('click', () => {
    if (playing) stop();
    else play();
  });

  music.addEventListener('error', () => {
    playing = false;
    updateIcon();
  });

  window.startBirthdayMusic = play;
})();
