// The Continuum Atlas: chapter select, progress stats, exam + reset entry points.

import { G, qs, el } from '../engine/g.js';
import { Sfx } from '../engine/audio.js';
import { CHAPTERS } from '../data/index.js';
import { roman } from './hud.js';

export const Atlas = {
  init() {
    this.panel = qs('#atlas');
    this.cardsEl = qs('#atlas-cards');
    this.statsEl = qs('#atlas-stats');
    qs('#atlas-codex').addEventListener('click', () => G.codex.toggle());
    qs('#atlas-exam').addEventListener('click', () => {
      if (G.state.allComplete()) G.exam.start();
      else G.hud.toast('Restore all eight Echoes to sit the Exam.', 'info');
    });
    qs('#atlas-help').addEventListener('click', () => G.screens.help());
    qs('#atlas-reset').addEventListener('click', () => {
      if (confirm('Erase all progress — every Echo, every codex page?')) {
        G.state.reset();
        this.show();
      }
    });
  },

  show() {
    G.mode = 'atlas';
    G.hud.hide();
    qs('#title').classList.add('hidden');
    this.panel.classList.remove('hidden');
    this.render();
  },

  hide() { this.panel.classList.add('hidden'); },

  render() {
    const unlocked = G.state.unlockedCount();
    const done = CHAPTERS.filter((c) => G.state.isCompleted(c.id)).length;
    this.statsEl.innerHTML = `
      <span class="stat">✦ ${G.state.data.insight} Insight</span>
      <span class="stat">📖 ${G.state.codexCount()}/${G.state.codexTotal()} Codex</span>
      <span class="stat">⧗ ${done}/${CHAPTERS.length} Echoes</span>
      <span class="stat title-stat">${G.state.title()}</span>
      ${G.state.data.examBest != null ? `<span class="stat">🎓 Exam best: ${G.state.data.examBest}/20</span>` : ''}`;

    const examBtn = qs('#atlas-exam');
    examBtn.classList.toggle('locked', !G.state.allComplete());
    examBtn.textContent = G.state.allComplete() ? '🎓 Final Exam' : '🔒 Final Exam';

    this.cardsEl.innerHTML = '';
    CHAPTERS.forEach((ch, i) => {
      const isUnlocked = i < unlocked;
      const isDone = G.state.isCompleted(ch.id);
      const card = el('div', `era-card ${isUnlocked ? '' : 'locked'} ${isDone ? 'done' : ''}`);
      card.style.setProperty('--era', ch.accent);
      card.innerHTML = `
        <div class="era-num">${roman(ch.n)}</div>
        <div class="era-title">${ch.title}</div>
        <div class="era-place">${ch.place} · ${ch.date}</div>
        <div class="era-unit">AP Unit ${ch.units.join(' & ')}</div>
        <div class="era-status">${isDone ? '✦ Echo restored' : isUnlocked ? '▸ Enter' : '🔒 Sealed'}</div>
        ${isDone ? '<button class="era-drill">Drill questions</button>' : ''}`;
      if (isUnlocked) {
        card.addEventListener('click', (e) => {
          if (e.target.closest('.era-drill')) { Sfx.click(); this.hide(); G.trial.start(ch, { drill: true }); return; }
          Sfx.portal();
          this.hide();
          G.flow.enterChapter(ch);
        });
      } else {
        card.addEventListener('click', () => G.hud.toast('Restore the previous Echo first.', 'info'));
      }
      this.cardsEl.appendChild(card);
    });
  },
};

G.atlas = Atlas;
