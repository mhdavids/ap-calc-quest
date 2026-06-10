// Persistent progress: completed chapters, codex entries, insight, exam best.
// In-chapter quest flags live in G.flags and reset when a chapter is (re)loaded.

import { G } from '../engine/g.js';
import { CHAPTERS, CODEX_INDEX } from '../data/index.js';

const KEY = 'apcq.save.v1';

export const State = {
  data: null,

  load() {
    try {
      this.data = JSON.parse(localStorage.getItem(KEY)) || null;
    } catch { this.data = null; }
    if (!this.data || this.data.v !== 1) {
      this.data = { v: 1, completed: [], codex: [], insight: 0, examBest: null, started: false };
    }
    return this.data;
  },

  save() { localStorage.setItem(KEY, JSON.stringify(this.data)); },

  reset() { localStorage.removeItem(KEY); this.load(); },

  hasSave() { return this.data.started; },
  markStarted() { this.data.started = true; this.save(); },

  isCompleted(chId) { return this.data.completed.includes(chId); },

  complete(chId) {
    if (!this.isCompleted(chId)) this.data.completed.push(chId);
    this.save();
  },

  unlockedCount() {
    // Chapter n unlocks when chapter n-1 is complete.
    let n = 1;
    for (const ch of CHAPTERS) {
      if (this.isCompleted(ch.id)) n++;
      else break;
    }
    return Math.min(n, CHAPTERS.length);
  },

  allComplete() { return CHAPTERS.every((c) => this.isCompleted(c.id)); },

  addInsight(n) {
    this.data.insight += n;
    this.save();
    return this.data.insight;
  },

  hasCodex(id) { return this.data.codex.includes(id); },

  addCodex(id) {
    if (!CODEX_INDEX[id]) { console.warn('Unknown codex id:', id); return false; }
    if (this.hasCodex(id)) return false;
    this.data.codex.push(id);
    this.save();
    return true;
  },

  codexCount() { return this.data.codex.length; },
  codexTotal() { return Object.keys(CODEX_INDEX).length; },

  setExamBest(score) {
    if (this.data.examBest == null || score > this.data.examBest) {
      this.data.examBest = score;
      this.save();
    }
  },

  title() {
    const i = this.data.insight;
    if (i >= 340) return 'Keeper of the Continuum';
    if (i >= 240) return 'Integrator';
    if (i >= 140) return 'Differentiator';
    if (i >= 60) return 'Limit-Taker';
    return 'Apprentice';
  },
};

G.state = State;
