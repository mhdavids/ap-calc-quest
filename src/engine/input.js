// Keyboard + touch input. World movement polls Input.down / Input.consume();
// overlay UIs (dialogue, trial, ...) get routed key events from main.js instead.

import { qs } from './g.js';

const KEYMAP = {
  arrowup: 'up', w: 'up',
  arrowdown: 'down', s: 'down',
  arrowleft: 'left', a: 'left',
  arrowright: 'right', d: 'right',
  e: 'action', enter: 'action', ' ': 'action',
};

const PREVENT = new Set(['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' ']);

export const Input = {
  down: new Set(),
  hit: new Set(),

  init() {
    window.addEventListener('keydown', (e) => {
      const raw = e.key.toLowerCase();
      if (PREVENT.has(raw)) e.preventDefault();
      const k = KEYMAP[raw];
      if (!k) return;
      if (!this.down.has(k)) this.hit.add(k);
      this.down.add(k);
    });
    window.addEventListener('keyup', (e) => {
      const k = KEYMAP[e.key.toLowerCase()];
      if (k) this.down.delete(k);
    });
    window.addEventListener('blur', () => { this.down.clear(); this.hit.clear(); });
    this.initTouch();
  },

  consume(k) {
    if (this.hit.has(k)) { this.hit.delete(k); return true; }
    return false;
  },

  endFrame() { this.hit.clear(); },

  axis() {
    let x = 0, y = 0;
    if (this.down.has('left')) x -= 1;
    if (this.down.has('right')) x += 1;
    if (this.down.has('up')) y -= 1;
    if (this.down.has('down')) y += 1;
    return [x, y];
  },

  initTouch() {
    const pad = qs('#touch');
    if (!pad) return;
    if (!('ontouchstart' in window) && navigator.maxTouchPoints === 0) return;
    pad.classList.add('touch-on');
    const bind = (id, key) => {
      const b = qs(id);
      const on = (e) => { e.preventDefault(); if (!this.down.has(key)) this.hit.add(key); this.down.add(key); };
      const off = (e) => { e.preventDefault(); this.down.delete(key); };
      b.addEventListener('touchstart', on, { passive: false });
      b.addEventListener('touchend', off, { passive: false });
      b.addEventListener('touchcancel', off, { passive: false });
    };
    bind('#t-up', 'up'); bind('#t-down', 'down'); bind('#t-left', 'left'); bind('#t-right', 'right');
    const act = qs('#t-act');
    act.addEventListener('touchstart', (e) => {
      e.preventDefault();
      // Touch "A" doubles as dialogue-advance: synthesize an Enter keydown for the router.
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    }, { passive: false });
  },
};
