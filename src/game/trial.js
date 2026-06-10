// Timeline Trial: 5 questions sampled from the chapter pool, explanations after
// every answer, pass at 4/5. Passing completes the chapter.

import { G, qs, el, rich, sample, shuffle } from '../engine/g.js';
import { Sfx } from '../engine/audio.js';

const PASS_NEED = 4;
const NUM_Q = 5;

export const Trial = {
  init() {
    this.panel = qs('#trial');
    this.qEl = qs('#trial-q');
    this.answersEl = qs('#trial-answers');
    this.explainEl = qs('#trial-explain');
    this.nextBtn = qs('#trial-next');
    this.progEl = qs('#trial-progress');
    this.headEl = qs('#trial-head');
    this.nextBtn.addEventListener('click', () => this.nextQ());
  },

  start(chapter, { drill = false } = {}) {
    G.mode = 'trial';
    this.chapter = chapter;
    this.drill = drill;
    this.qs = sample(chapter.trial.questions, NUM_Q).map((q) => {
      // shuffle answers, track new correct index
      const order = shuffle(q.a.map((_, i) => i));
      return { ...q, order, correctAt: order.indexOf(q.c) };
    });
    this.idx = 0;
    this.right = 0;
    this.answered = false;
    this.headEl.textContent = drill
      ? `Drill — ${chapter.title}`
      : `Timeline Trial — ${chapter.place}, ${chapter.date}`;
    this.panel.classList.remove('hidden');
    this.show();
  },

  show() {
    const q = this.qs[this.idx];
    this.answered = false;
    this.progEl.innerHTML = this.qs.map((_, i) =>
      `<span class="dot ${i < this.idx ? 'done' : ''} ${i === this.idx ? 'cur' : ''}"></span>`).join('');
    this.qEl.innerHTML = rich(q.q);
    this.explainEl.classList.add('hidden');
    this.nextBtn.classList.add('hidden');
    this.answersEl.innerHTML = '';
    q.order.forEach((origIdx, i) => {
      const b = el('button', 'answer', `<span class="key">${i + 1}</span> ${rich(q.a[origIdx])}`);
      b.addEventListener('click', () => this.answer(i));
      this.answersEl.appendChild(b);
    });
  },

  answer(i) {
    if (this.answered) return;
    this.answered = true;
    const q = this.qs[this.idx];
    const btns = this.answersEl.querySelectorAll('button');
    const correct = i === q.correctAt;
    btns.forEach((b, bi) => {
      b.disabled = true;
      if (bi === q.correctAt) b.classList.add('right');
      else if (bi === i) b.classList.add('wrong');
      else b.classList.add('dim');
    });
    if (correct) {
      this.right++;
      Sfx.good();
      if (!this.drill) { G.state.addInsight(2); G.hud.insightToast(2); }
    } else {
      Sfx.bad();
    }
    this.explainEl.innerHTML = `<b>${correct ? 'Correct.' : 'Not quite.'}</b> ${rich(q.why)}`;
    this.explainEl.classList.toggle('poor', !correct);
    this.explainEl.classList.remove('hidden');
    this.nextBtn.textContent = this.idx === this.qs.length - 1 ? 'Finish ▸' : 'Next ▸';
    this.nextBtn.classList.remove('hidden');
    this.nextBtn.focus();
  },

  nextQ() {
    if (this.idx < this.qs.length - 1) {
      this.idx++;
      this.show();
    } else {
      this.finish();
    }
  },

  finish() {
    this.panel.classList.add('hidden');
    const passed = this.right >= PASS_NEED;
    if (this.drill) {
      G.hud.toast(`Drill complete: ${this.right}/${this.qs.length}`, 'info');
      G.atlas.show();
      return;
    }
    if (passed) {
      if (this.right === this.qs.length) {
        G.state.addInsight(5);
        G.hud.refreshInsight();
        G.world.confetti();
      }
      Sfx.fanfare();
      G.state.complete(this.chapter.id);
      // The restored Echo seals every page of this era into the Codex,
      // including entries taught only in visions.
      let sealed = 0;
      for (const id of Object.keys(this.chapter.codex || {})) {
        if (G.state.addCodex(id)) sealed++;
      }
      if (sealed) G.hud.toast(`The Echo seals ${sealed} new page${sealed > 1 ? 's' : ''} into your Codex 📖`, 'codex');
      G.screens.complete(this.chapter, this.right, this.qs.length);
    } else {
      G.screens.trialFailed(this.chapter, this.right, this.qs.length);
    }
  },

  key(e) {
    const k = e.key.toLowerCase();
    if (!this.answered) {
      const n = parseInt(k, 10);
      const btns = this.answersEl.querySelectorAll('button');
      if (n >= 1 && n <= btns.length) btns[n - 1].click();
    } else if (k === 'enter' || k === ' ') {
      e.preventDefault(); // focused Next button would also natively activate — fire once, not twice
      this.nextBtn.click();
    }
  },
};

G.trial = Trial;
