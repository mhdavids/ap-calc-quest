// Shared game globals + tiny helpers. Every module imports G and attaches itself,
// which keeps us free of circular-import headaches.

export const G = {
  time: 0,
  dt: 0,
  mode: 'boot',      // title | atlas | letter | world | dialogue | vision | trial | complete | exam | finale
  overlay: null,     // codex | help | objectives | null
  canvas: null,
  ctx: null,
  chapter: null,
  sceneIdx: 0,
  scene: null,
  flags: new Set(),
  debug: typeof location !== 'undefined' && new URLSearchParams(location.search).has('debug'),
};

export const TILE = 48;          // on-canvas pixels per tile
export const VIEW_W = 20;        // tiles across
export const VIEW_H = 13;        // tiles down

export const qs = (s) => document.querySelector(s);

export function el(tag, cls, html) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html != null) e.innerHTML = html;
  return e;
}

export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;

// Deterministic per-cell noise so tile texture doesn't shimmer between frames.
export function hash2(x, y) {
  let h = (x * 374761393 + y * 668265263) ^ (x << 5) ^ (y << 7);
  h = (h ^ (h >> 13)) * 1274126177;
  return ((h ^ (h >> 16)) >>> 0) / 4294967295;
}

export function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function sample(arr, n) {
  return shuffle(arr).slice(0, n);
}

export function hasFlag(flag) {
  if (!flag) return true;
  if (flag.startsWith('!')) return !G.flags.has(flag.slice(1));
  return G.flags.has(flag);
}

// Minimal rich text: **bold**, *italic*, plus math helpers — ^{...} for
// superscripts, _{...} for subscripts (e.g. e^{−2x}, x_{0}), and lim_{x→a},
// which typesets AP-style with the approach stacked BELOW the lim. HTML-escaped first.
export function rich(text) {
  return String(text)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/\*(.+?)\*/g, '<i>$1</i>')
    .replace(/lim_\{(.+?)\}/g, '<span class="lim">lim<span class="lim-under">$1</span></span>')
    .replace(/\^\{(.+?)\}/g, '<sup>$1</sup>')
    .replace(/_\{(.+?)\}/g, '<sub>$1</sub>');
}

// Plain-text companion to rich(): what the typewriter shows mid-type.
export function plainText(text) {
  return String(text)
    .replace(/\*\*?/g, '')
    .replace(/lim_\{(.+?)\}/g, 'lim $1 ')
    .replace(/\^\{(.+?)\}/g, '^$1')
    .replace(/_\{(.+?)\}/g, '$1');
}
