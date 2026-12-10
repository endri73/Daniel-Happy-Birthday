/* ══════════════════════════════════════════════════════
   audio.js — zërat e vegjël (pa file të jashtme)
   ══════════════════════════════════════════════════════ */

(function soundKit(){
  let ctx = null;

  function ac(){
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function tone(freq, opts){
    const c = ac();
    if (!c) return;
    const o = Object.assign({ type: 'sine', dur: 0.12, gain: 0.15, when: 0, slideTo: null }, opts);

    const t0 = c.currentTime + o.when;
    const osc = c.createOscillator();
    const g = c.createGain();

    osc.type = o.type;
    osc.frequency.setValueAtTime(freq, t0);
    if (o.slideTo) osc.frequency.exponentialRampToValueAtTime(o.slideTo, t0 + o.dur);

    g.gain.setValueAtTime(Math.max(o.gain, 0.0001), t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + o.dur);

    osc.connect(g);
    g.connect(c.destination);
    osc.start(t0);
    osc.stop(t0 + o.dur + 0.03);
  }

  function noise(opts){
    const c = ac();
    if (!c) return;
    const o = Object.assign({ dur: 0.2, gain: 0.15, freq: 1200, q: 1, when: 0 }, opts);

    const t0 = c.currentTime + o.when;
    const len = Math.max(1, Math.floor(c.sampleRate * o.dur));
    const buffer = c.createBuffer(1, len, c.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    }

    const src = c.createBufferSource();
    src.buffer = buffer;

    const filter = c.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = o.freq;
    filter.Q.value = o.q;

    const g = c.createGain();
    g.gain.value = o.gain;

    src.connect(filter);
    filter.connect(g);
    g.connect(c.destination);
    src.start(t0);
  }

  window.SoundKit = {
    /* klik i vogël te dhurata */
    tap(){
      tone(620, { type: 'triangle', dur: 0.08, gain: 0.12 });
      tone(930, { type: 'sine', dur: 0.09, gain: 0.07, when: 0.03 });
    },

    /* hapja e dhuratës — plasje e fortë, pastaj shkëlqim */
    open(){
      /* kërcitje e shkurtër */
      noise({ dur: 0.16, gain: 0.36, freq: 1500, q: 0.9 });

      /* goditje e ulët */
      tone(140, { type: 'sine', dur: 0.55, gain: 0.4, slideTo: 40 });
      tone(90, { type: 'triangle', dur: 0.45, gain: 0.25, slideTo: 35 });

      /* valë e mbetur */
      noise({ dur: 0.75, gain: 0.16, freq: 320, q: 0.7, when: 0.05 });

      /* shkëlqim i shkurtër pas plasjes */
      [659.25, 880, 1174.66].forEach((f, i) => {
        tone(f, { type: 'triangle', dur: 0.4, gain: 0.1, when: 0.28 + i * 0.09 });
      });
    },

    /* shpërthimi i tullumbaces */
    pop(){
      noise({ dur: 0.08, gain: 0.35, freq: 1900, q: 1.4 });
      tone(540, { type: 'square', dur: 0.09, gain: 0.1, slideTo: 160 });
    },

    /* fikja e qiririt */
    blow(){
      noise({ dur: 0.45, gain: 0.16, freq: 700, q: 0.8 });
    },

    /* të gjithë qirinjtë u fikën */
    chime(){
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        tone(f, { type: 'sine', dur: 0.6, gain: 0.16, when: i * 0.12 });
      });
      noise({ dur: 0.5, gain: 0.06, freq: 2600, q: 0.6, when: 0.04 });
    }
  };
})();
