// The Codex: every concept you've learned, grouped by chapter, searchable.

import { G, qs, el, rich } from '../engine/g.js';
import { CHAPTERS, CODEX_INDEX } from '../data/index.js';
import { roman } from './hud.js';

export const Codex = {
  init() {
    this.panel = qs('#codex');
    this.listEl = qs('#codex-list');
    this.detailEl = qs('#codex-detail');
    this.searchEl = qs('#codex-search');
    this.countEl = qs('#codex-count');
    qs('#codex-close').addEventListener('click', () => this.close());
    this.searchEl.addEventListener('input', () => this.renderList());
  },

  toggle() {
    if (this.panel.classList.contains('hidden')) this.open();
    else this.close();
  },

  open() {
    G.overlay = 'codex';
    this.panel.classList.remove('hidden');
    this.renderList();
    this.detailEl.innerHTML = `<div class="codex-empty">Select an entry. You hold
      <b>${G.state.codexCount()}</b> of <b>${G.state.codexTotal()}</b> pages of the Chronicle.</div>`;
  },

  close() {
    G.overlay = null;
    this.panel.classList.add('hidden');
  },

  renderList() {
    const filter = this.searchEl.value.trim().toLowerCase();
    this.listEl.innerHTML = '';
    this.countEl.textContent = `${G.state.codexCount()} / ${G.state.codexTotal()}`;
    for (const ch of CHAPTERS) {
      const ids = Object.keys(ch.codex).filter((id) => G.state.hasCodex(id));
      const shown = filter
        ? ids.filter((id) => CODEX_INDEX[id].term.toLowerCase().includes(filter) || CODEX_INDEX[id].def.toLowerCase().includes(filter))
        : ids;
      if (!shown.length) continue;
      const head = el('div', 'codex-ch', `${roman(ch.n)} · ${ch.place} ${ch.date}`);
      this.listEl.appendChild(head);
      for (const id of shown) {
        const b = el('button', 'codex-item', rich(CODEX_INDEX[id].term));
        b.addEventListener('click', () => this.showEntry(id, b));
        this.listEl.appendChild(b);
      }
    }
    if (!this.listEl.children.length) {
      this.listEl.appendChild(el('div', 'codex-empty', filter ? 'No matches.' : 'Nothing recorded yet — go talk to history.'));
    }
  },

  showEntry(id, btn) {
    this.listEl.querySelectorAll('.codex-item.sel').forEach((b) => b.classList.remove('sel'));
    btn?.classList.add('sel');
    const e = CODEX_INDEX[id];
    this.detailEl.innerHTML = `
      <div class="codex-unit">AP Unit ${e.unit ?? e.chUnits}</div>
      <h2>${rich(e.term)}</h2>
      <p>${rich(e.def)}</p>`;
  },
};

G.codex = Codex;
