// Final Exam: 2 questions per chapter (20 total), feedback deferred to a review
// screen, score mapped onto the AP 1–5 scale.

import { G, qs, el, rich, sample, shuffle } from '../engine/g.js';
import { Sfx } from '../engine/audio.js';
import { CHAPTERS } from '../data/index.js';

export const Exam = {
  init() {
    this.panel = qs('#exam');
  },

  start() {
    G.mode = 'exam';
    G.hud.hide();
    G.atlas.hide();
    // 20 questions, weighted like the real exam: the heavyweight units
    // (4 contextual derivatives, 5 analytical, 6 integration, 8 applications) draw 3.
    const DRAW = { ch04: 3, ch05: 3, ch06: 3, ch08: 3 };
    this.qs = CHAPTERS.flatMap((ch) =>
      sample(ch.trial.questions, DRAW[ch.id] || 2).map((q) => {
        const order = shuffle(q.a.map((_, i) => i));
        return { ...q, ch, order, correctAt: order.indexOf(q.c), picked: null };
      })
    );
    this.idx = 0;
    this.panel.classList.remove('hidden');
    this.show();
  },

  show() {
    const q = this.qs[this.idx];
    this.panel.innerHTML = `
      <div class="exam-card">
        <div class="letter-kicker">FINAL EXAM — QUESTION ${this.idx + 1} OF ${this.qs.length} · ${q.ch.place.toUpperCase()}, ${q.ch.date}</div>
        <div class="exam-q">${rich(q.q)}</div>
        <div class="exam-answers">
          ${q.order.map((orig, i) => `<button class="answer" data-i="${i}"><span class="key">${i + 1}</span> ${rich(q.a[orig])}</button>`).join('')}
        </div>
        <div class="exam-progress">${this.qs.map((qq, i) => `<span class="dot ${i < this.idx ? 'done' : i === this.idx ? 'cur' : ''}"></span>`).join('')}</div>
      </div>`;
    this.panel.querySelectorAll('.answer').forEach((b) => {
      b.addEventListener('click', () => this.answer(parseInt(b.dataset.i, 10)));
    });
  },

  answer(i) {
    Sfx.click();
    this.qs[this.idx].picked = i;
    this.idx++;
    if (this.idx < this.qs.length) this.show();
    else this.results();
  },

  results() {
    const right = this.qs.filter((q) => q.picked === q.correctAt).length;
    G.state.setExamBest(right);
    const ap = right >= 18 ? 5 : right >= 15 ? 4 : right >= 12 ? 3 : right >= 9 ? 2 : 1;
    const verdicts = {
      5: 'Extremely well qualified. Your understanding is continuous, differentiable, and increasing without bound.',
      4: 'Well qualified — one removable discontinuity short of perfection.',
      3: 'Qualified. Continuous, if not yet differentiable everywhere.',
      2: 'Possibly qualified. The limit exists — keep approaching it.',
      1: 'Divergent. Return to the eras and accumulate again.',
    };
    if (ap === 5) { Sfx.fanfare(); G.world.confetti?.(); }
    const wrong = this.qs.filter((q) => q.picked !== q.correctAt);
    this.panel.innerHTML = `
      <div class="exam-card results">
        <div class="letter-kicker">SCORE REPORT — THE COLLEGE BOARD OF THE CONTINUUM</div>
        <div class="ap-score">${ap}</div>
        <div class="ap-sub">${right} / ${this.qs.length} correct — ${verdicts[ap]}</div>
        ${wrong.length ? `<div class="recap-head">Review the ones that got away:</div>
          <div class="exam-review">${wrong.map((q) => `
            <div class="review-item">
              <div class="rq">${rich(q.q)}</div>
              <div class="ra">You: <span class="poor">${rich(q.a[q.order[q.picked]])}</span><br>Correct: <span class="good">${rich(q.a[q.c])}</span></div>
              <div class="rw">${rich(q.why)}</div>
            </div>`).join('')}</div>` : '<div class="recap-head">A perfect paper. Frame it.</div>'}
        <button id="exam-again" class="btn-gold">Sit it again ▸</button>
        <button id="exam-atlas" class="btn-plain">Return to the Atlas</button>
      </div>`;
    qs('#exam-again').addEventListener('click', () => this.start());
    qs('#exam-atlas').addEventListener('click', () => {
      this.panel.classList.add('hidden');
      G.atlas.show();
    });
  },

  key(e) {
    const n = parseInt(e.key, 10);
    const btns = this.panel.querySelectorAll('.answer');
    if (n >= 1 && n <= btns.length) btns[n - 1].click();
  },
};

G.exam = Exam;
