/* ══════════════════════════════════════════════════════
   bunting.js — flamujt me germa të emrit
   ══════════════════════════════════════════════════════ */

(function buildBunting(){
  const wrap = document.getElementById('bunting');
  if (!wrap) return;

  const letters = (NAME || 'Daniel').toUpperCase().split('');
  const W = 900;
  const margin = 90;
  const top = 54;
  const sag = 70;
  const flagW = 44;
  const flagH = 62;

  const xAt = t => margin + t * (W - margin * 2);
  const yAt = t => top + Math.sin(Math.PI * t) * sag;

  let svg = '<svg viewBox="0 0 900 220" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMin meet" aria-hidden="true">';

  /* Litar i sipërm */
  svg += '<path d="M ' + margin + ',' + top + ' Q ' + (W / 2) + ',' + (top + sag * 2) + ' ' +
         (W - margin) + ',' + top + '" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="2.5"/>';

  letters.forEach((letter, i) => {
    const t = letters.length === 1 ? 0.5 : i / (letters.length - 1);
    const x = xAt(t);
    const y = yAt(t);
    const color = THEME_COLORS[i % THEME_COLORS.length];
    const tilt = (i % 2 === 0 ? -1 : 1) * 5;

    svg += '<g transform="translate(' + x.toFixed(1) + ',' + y.toFixed(1) + ') rotate(' + tilt + ')">';
    svg += '<path d="M ' + (-flagW / 2) + ',0 L ' + (flagW / 2) + ',0 L 0,' + flagH + ' Z" fill="' + color + '"/>';
    svg += '<text x="0" y="' + (flagH * 0.62) + '" text-anchor="middle" ' +
           'font-family="Baloo 2, cursive" font-weight="700" font-size="25" fill="#2A1B3D">' +
           letter + '</text>';
    svg += '</g>';
  });

  svg += '</svg>';
  wrap.innerHTML = svg;
})();
