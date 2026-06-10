// HUD: chapter banner, insight counter, toasts, objectives drawer, interact prompt.

import { G, qs, el, rich } from '../engine/g.js';
import { Sfx } from '../engine/audio.js';
import { CODEX_INDEX } from '../data/index.js';

export const Hud = {
  init() {
    this.root = qs('#hud');
    this.chapterEl = qs('#hud-chapter');
    this.placeEl = qs('#hud-place');
    this.insightEl = qs('#hud-insight');
    this.promptEl = qs('#prompt');
    this.toastsEl = qs('#toasts');
    this.objPanel = qs('#objectives-panel');

    qs('#btn-codex').addEventListener('click', () => G.codex.toggle());
    qs('#btn-objectives').addEventListener('click', () => this.toggleObjectives());
    qs('#btn-recap').addEventListener('click', () => {
      if (G.mode === 'world') G.screens.letter(G.chapter, G.scene, { recapOnly: true });
    });
    qs('#btn-exit').addEventListener('click', () => {
      if (G.mode === 'world') G.atlas.show();
    });
    this.muteBtn = qs('#btn-mute');
    this.muteBtn.addEventListener('click', () => {
      const m = Sfx.toggle();
      this.muteBtn.textContent = m ? '🔇' : '🔊';
    });
    this.muteBtn.textContent = Sfx.muted ? '🔇' : '🔊';
  },

  show() {
    this.root.classList.remove('hidden');
    this.chapterEl.textContent = `${roman(G.chapter.n)} · ${G.chapter.title}`;
    this.placeEl.textContent = `${G.chapter.place}, ${G.chapter.date} — AP Unit ${G.chapter.units.join(' & ')}`;
    this.refreshInsight();
    this.refreshObjectives();
  },

  hide() {
    this.root.classList.add('hidden');
    this.hidePrompt();
    this.objPanel.classList.add('hidden');
  },

  refreshInsight() {
    this.insightEl.textContent = `✦ ${G.state.data.insight}`;
  },

  prompt(text) {
    this.promptEl.innerHTML = `<span class="pkey">E</span> ${text}`;
    this.promptEl.classList.remove('hidden');
  },

  hidePrompt() { this.promptEl.classList.add('hidden'); },

  toast(text, kind = 'info') {
    const t = el('div', `toast ${kind}`, text);
    this.toastsEl.appendChild(t);
    requestAnimationFrame(() => t.classList.add('in'));
    setTimeout(() => {
      t.classList.remove('in');
      setTimeout(() => t.remove(), 400);
    }, kind === 'somber' ? 5200 : 3400);
  },

  insightToast(n) {
    this.refreshInsight();
    this.insightEl.classList.remove('pulse');
    void this.insightEl.offsetWidth;
    this.insightEl.classList.add('pulse');
    this.toast(`+${n} Insight ✦`, 'insight');
  },

  codexToast(id, somber = false) {
    const entry = CODEX_INDEX[id];
    if (!entry) return;
    if (somber) Sfx.somber(); else Sfx.item();
    this.toast(`${somber ? '' : '📖 '}Codex: <b>${rich(entry.term)}</b>`, somber ? 'somber' : 'codex');
  },

  toggleObjectives() {
    this.objPanel.classList.toggle('hidden');
    this.refreshObjectives();
  },

  refreshObjectives() {
    if (!G.scene) return;
    const obs = G.scene.objectives || [];
    const items = obs.map((o) => {
      const done = G.flags.has(o.flag);
      return `<li class="${done ? 'done' : ''}">${done ? '✦' : '○'} ${o.label}</li>`;
    }).join('');
    this.objPanel.innerHTML = `<h3>Objectives</h3><ul>${items}</ul>
      <div class="obj-hint">${G.world.portalActive ? 'The portal is open — step through!' : 'Complete these to open the Echo portal.'}</div>`;
  },
};

export function roman(n) {
  return ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'][n - 1] || n;
}

G.hud = Hud;
