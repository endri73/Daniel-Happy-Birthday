/* ══════════════════════════════════════════════════════
   config.js — konfigurimi i faqes
   Ndrysho vetëm këtu për datën, emrin ose ngjyrat.
   ══════════════════════════════════════════════════════ */

const NAME = 'Daniel';
const BIRTHDAY = { month: 12, day: 5 }; // muaj 1–12, ditë

const THEME_COLORS = ['#FFD166', '#FF8FA3', '#7BE0C3', '#A78BFA', '#7CC6FF'];
const CONFETTI_COLORS = [...THEME_COLORS, '#ffffff'];

const MAX_BALLOONS = 6;
const BALLOON_COLORS = ['#FF8FA3', '#FFD166', '#7BE0C3', '#A78BFA', '#7CC6FF', '#FFB38A'];
const STORAGE_KEY = 'danielPopCount';

const REDUCE_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
