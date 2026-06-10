// Challenge stations: three mini-games beyond walk-and-talk.
//   lightning — timed true/false drill (10 facts, 45s, streak bonus)
//   forge     — assemble a worked solution's steps in order
//   slope     — dial in the tangent slope on a live curve (canvas)
// A station object looks like:
//   { kind:'station', station:{ type:'lightning', facts:[{q, t}] }, set:'flag', codex?, name, icon, x, y }
// The station's flag/codex/insight are awarded on first successful completion.

import { G, qs, el, rich, clamp } from '../engine/g.js';
import { Sfx } from '../engine/audio.js';

export const Minigames = {
  init() {
    this.panel = qs('#minigame');
  },

  start(obj) {
    this.obj = obj;
    this.cfg = obj.station;
    this.done = G.flags.has(obj.set);   // replay: no double rewards
    G.mode = 'minigame';
    G.hud.hidePrompt();
    this.panel.classList.remove('hidden');
    if (this.cfg.type === 'lightning') this.lightningStart();
    else if (this.cfg.type === 'forge') this.forgeStart();
    else if (this.cfg.type === 'slope') this.slopeStart();
  },

  close() {
    clearInterval(this.timer);
    this.timer = null;
    this.panel.classList.add('hidden');
    this.panel.innerHTML = '';
    G.mode = 'world';
  },

  // Award flag/codex/insight on first completion only.
  reward(insight, passed) {
    if (!passed || this.done) return;
    const o = this.obj;
    if (o.set) { G.flags.add(o.set); G.hud.refreshObjectives(); }
    if (o.codex) { if (G.state.addCodex(o.codex)) G.hud.codexToast(o.codex); }
    if (insight > 0) { G.state.addInsight(insight); G.hud.insightToast(insight); }
    Sfx.fanfare();
  },

  frame(title, kicker, bodyHTML) {
    this.panel.innerHTML = `
      <div class="mg-card">
        <div class="letter-kicker">${kicker}</div>
        <h2 class="mg-title">${title}</h2>
        ${bodyHTML}
      </div>`;
  },

  // ---------------- Lightning Round ----------------
  lightningStart() {
    const facts = [...this.cfg.facts];
    // shuffle
    for (let i = facts.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [facts[i], facts[j]] = [facts[j], facts[i]];
    }
    this.lg = { facts, i: 0, right: 0, streak: 0, best: 0, t: this.cfg.seconds || 45, over: false };
    this.lightningShow();
    clearInterval(this.timer);
    this.timer = setInterval(() => {
      if (G.mode !== 'minigame') { clearInterval(this.timer); return; }
      this.lg.t--;
      const bar = qs('#mg-timebar'); const lab = qs('#mg-time');
      if (bar) bar.style.width = `${(this.lg.t / (this.cfg.seconds || 45)) * 100}%`;
      if (lab) lab.textContent = `${this.lg.t}s`;
      if (this.lg.t <= 0) this.lightningEnd();
    }, 1000);
  },

  lightningShow() {
    const lg = this.lg;
    if (lg.i >= lg.facts.length) return this.lightningEnd();
    const f = lg.facts[lg.i];
    this.frame('Lightning Round', `TRUE OR FALSE — ${lg.i + 1} OF ${lg.facts.length} · STREAK ${lg.streak}`, `
      <div class="mg-timer"><div id="mg-timebar"></div></div>
      <div class="mg-timelabel" id="mg-time">${lg.t}s</div>
      <div class="mg-q">${rich(f.q)}</div>
      <div class="mg-answers">
        <button class="answer" data-v="1"><span class="key">1</span> True</button>
        <button class="answer" data-v="0"><span class="key">2</span> False</button>
      </div>
      <div class="mg-foot">Answer fast — streaks pay. Esc to abandon.</div>`);
    this.panel.querySelectorAll('.answer').forEach((b) =>
      b.addEventListener('click', () => this.lightningPick(b.dataset.v === '1')));
  },

  lightningPick(saidTrue) {
    const lg = this.lg, f = lg.facts[lg.i];
    if (saidTrue === !!f.t) { lg.right++; lg.streak++; lg.best = Math.max(lg.best, lg.streak); Sfx.good(); }
    else { lg.streak = 0; Sfx.bad(); }
    lg.i++;
    this.lightningShow();
  },

  lightningEnd() {
    clearInterval(this.timer);
    const lg = this.lg;
    const need = Math.ceil(lg.facts.length * 0.7);
    const passed = lg.right >= need;
    const gained = passed ? clamp(lg.right + (lg.best >= 5 ? 3 : 0), 0, 14) : 0;
    this.frame('Lightning Round', passed ? 'CIRCUIT COMPLETE' : 'SHORT-CIRCUITED', `
      <div class="mg-q">${lg.right} / ${lg.facts.length} correct · best streak ${lg.best}${passed ? '' : ` — need ${need} to pass`}</div>
      <div class="mg-q">${passed ? (this.done ? 'Already mastered — drilled again for keeps.' : `+${gained} Insight ✦${lg.best >= 5 ? ' (streak bonus!)' : ''}`) : 'The facts are all in your Codex. Charge up and re-run it.'}</div>
      <button id="mg-close" class="btn-gold">${passed ? 'Excellent ▸' : 'Retry later ▸'}</button>`);
    this.reward(gained, passed);
    if (passed) this.done = true;
    qs('#mg-close').addEventListener('click', () => this.close());
    qs('#mg-close').focus();
  },

  // ---------------- Step Forge ----------------
  forgeStart() {
    const steps = this.cfg.steps;
    const order = steps.map((_, i) => i);
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    // re-shuffle if it accidentally came out sorted
    if (order.every((v, i) => v === i)) order.reverse();
    this.fg = { order, next: 0, misses: 0 };
    this.forgeShow();
  },

  forgeShow() {
    const fg = this.fg, steps = this.cfg.steps;
    this.frame('Step Forge', `${this.cfg.title.toUpperCase()} — PICK THE STEPS IN ORDER · MISSES: ${fg.misses}`, `
      <div class="mg-q mg-small">${rich(this.cfg.prompt)}</div>
      <div class="mg-steps">
        ${fg.order.map((orig, i) => {
          const placed = orig < fg.next;
          return `<button class="mg-step ${placed ? 'placed' : ''}" data-orig="${orig}" ${placed ? 'disabled' : ''}>
            <span class="key">${placed ? '✓' : i + 1}</span> ${rich(steps[orig])}</button>`;
        }).join('')}
      </div>
      <div class="mg-foot">Next up: step ${fg.next + 1} of ${steps.length}. Press the number of the step that comes next.</div>`);
    this.panel.querySelectorAll('.mg-step:not(.placed)').forEach((b) =>
      b.addEventListener('click', () => this.forgePick(parseInt(b.dataset.orig, 10), b)));
  },

  forgePick(orig, btn) {
    const fg = this.fg;
    if (orig === fg.next) {
      Sfx.blip();
      fg.next++;
      if (fg.next >= this.cfg.steps.length) return this.forgeEnd();
      this.forgeShow();
    } else {
      fg.misses++;
      Sfx.bad();
      btn.classList.add('mg-shake');
      setTimeout(() => btn.classList.remove('mg-shake'), 350);
      const head = this.panel.querySelector('.letter-kicker');
      if (head) head.textContent = `${this.cfg.title.toUpperCase()} — PICK THE STEPS IN ORDER · MISSES: ${fg.misses}`;
    }
  },

  forgeEnd() {
    const fg = this.fg;
    const gained = fg.misses === 0 ? 6 : fg.misses <= 2 ? 4 : 2;
    this.frame('Step Forge', 'SOLUTION ASSEMBLED', `
      <div class="mg-steps">${this.cfg.steps.map((s, i) =>
        `<div class="mg-step placed"><span class="key">${i + 1}</span> ${rich(s)}</div>`).join('')}</div>
      <div class="mg-q">${fg.misses === 0 ? 'Flawless forging.' : `${fg.misses} mis-strike${fg.misses > 1 ? 's' : ''} — the order is what the exam grades.`} ${this.done ? '' : `+${gained} Insight ✦`}</div>
      <button id="mg-close" class="btn-gold">Done ▸</button>`);
    this.reward(gained, true);
    this.done = true;
    qs('#mg-close').addEventListener('click', () => this.close());
    qs('#mg-close').focus();
  },

  // ---------------- Slope Sketcher ----------------
  slopeStart() {
    const c = this.cfg;
    const h = 1e-4;
    this.sl = {
      m: 0, attempts: 0, max: 3,
      truth: (c.f(c.x0 + h) - c.f(c.x0 - h)) / (2 * h),
      tol: c.tol ?? 0.15,
      done: false,
    };
    this.frame('Slope Sketcher', `${this.cfg.title.toUpperCase()} — MATCH THE TANGENT`, `
      <div class="mg-q mg-small">${rich(c.prompt)}</div>
      <canvas id="mg-canvas" width="560" height="300"></canvas>
      <div class="mg-q">Your slope: <b id="mg-slope">0.00</b> &nbsp;·&nbsp; <span id="mg-tries">${this.sl.max} attempts</span></div>
      <div class="mg-answers">
        <button class="answer" id="mg-dec"><span class="key">↓</span> steeper down</button>
        <button class="answer" id="mg-inc"><span class="key">↑</span> steeper up</button>
        <button class="btn-gold" id="mg-lock">Lock it in (Enter)</button>
      </div>
      <div class="mg-foot">↑/↓ adjust by 0.1 — hold Shift for 0.5. The dot marks the point of tangency.</div>`);
    qs('#mg-inc').addEventListener('click', () => this.slopeNudge(0.1));
    qs('#mg-dec').addEventListener('click', () => this.slopeNudge(-0.1));
    qs('#mg-lock').addEventListener('click', () => this.slopeLock());
    this.slopeDraw();
  },

  slopeNudge(d) {
    if (this.sl.done) return;
    this.sl.m = Math.round((this.sl.m + d) * 100) / 100;
    const lab = qs('#mg-slope');
    if (lab) lab.textContent = this.sl.m.toFixed(2);
    Sfx.click();
    this.slopeDraw();
  },

  slopeDraw(showTruth = false) {
    const canvas = qs('#mg-canvas');
    if (!canvas) return;
    const c = this.cfg, sl = this.sl;
    const ctx = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;
    const [xa, xb] = c.range;
    // sample to find y-range
    let ymin = Infinity, ymax = -Infinity;
    for (let i = 0; i <= 60; i++) {
      const y = c.f(xa + (i / 60) * (xb - xa));
      ymin = Math.min(ymin, y); ymax = Math.max(ymax, y);
    }
    const pad = (ymax - ymin) * 0.25 + 0.5;
    ymin -= pad; ymax += pad;
    const px = (x) => ((x - xa) / (xb - xa)) * (W - 40) + 20;
    const py = (y) => H - 24 - ((y - ymin) / (ymax - ymin)) * (H - 48);

    ctx.fillStyle = '#222e28';
    ctx.fillRect(0, 0, W, H);
    // axes
    ctx.strokeStyle = 'rgba(232,228,218,0.25)'; ctx.lineWidth = 1;
    if (ymin < 0 && ymax > 0) { ctx.beginPath(); ctx.moveTo(20, py(0)); ctx.lineTo(W - 20, py(0)); ctx.stroke(); }
    if (xa < 0 && xb > 0) { ctx.beginPath(); ctx.moveTo(px(0), 8); ctx.lineTo(px(0), H - 8); ctx.stroke(); }
    // curve
    ctx.strokeStyle = '#e8e4da'; ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let i = 0; i <= 120; i++) {
      const x = xa + (i / 120) * (xb - xa);
      const X = px(x), Y = py(c.f(x));
      i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y);
    }
    ctx.stroke();
    // player's line through (x0, f(x0))
    const x0 = c.x0, y0 = c.f(x0);
    const drawLine = (m, color, width) => {
      ctx.strokeStyle = color; ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(px(xa), py(y0 + m * (xa - x0)));
      ctx.lineTo(px(xb), py(y0 + m * (xb - x0)));
      ctx.stroke();
    };
    drawLine(sl.m, '#ffd76e', 2);
    if (showTruth) drawLine(sl.truth, '#62c462', 2);
    // tangency point
    ctx.fillStyle = '#e0529c';
    ctx.beginPath(); ctx.arc(px(x0), py(y0), 5, 0, Math.PI * 2); ctx.fill();
  },

  slopeLock() {
    const sl = this.sl;
    if (sl.done) return;
    sl.attempts++;
    const hit = Math.abs(sl.m - sl.truth) <= sl.tol;
    if (hit || sl.attempts >= sl.max) {
      sl.done = true;
      this.slopeDraw(true);
      const gained = hit ? (sl.attempts === 1 ? 6 : sl.attempts === 2 ? 4 : 3) : 0;
      const foot = this.panel.querySelector('.mg-foot');
      const tries = qs('#mg-tries');
      if (tries) tries.textContent = '';
      if (foot) foot.innerHTML = hit
        ? `<b class="good">Tangent!</b> True slope ${sl.truth.toFixed(2)} — you said ${sl.m.toFixed(2)}. ${this.done ? '' : `+${gained} Insight ✦`}`
        : `<b class="poor">Glancing blow.</b> The true slope was ${sl.truth.toFixed(2)} (green). Study the bend and try again later.`;
      this.reward(gained, hit);
      if (hit) this.done = true;
      const lock = qs('#mg-lock');
      if (lock) { lock.textContent = 'Done ▸'; lock.onclick = () => this.close(); lock.focus(); }
      if (hit) Sfx.fanfare(); else Sfx.bad();
    } else {
      Sfx.bad();
      const tries = qs('#mg-tries');
      if (tries) tries.textContent = `${sl.max - sl.attempts} attempt${sl.max - sl.attempts > 1 ? 's' : ''} left — not tangent yet`;
    }
  },

  // ---------------- shared key routing ----------------
  key(e) {
    const k = e.key.toLowerCase();
    if (k === 'escape') { e.preventDefault(); this.close(); return; }
    const type = this.cfg?.type;
    if (type === 'lightning') {
      if (k === '1') this.panel.querySelector('[data-v="1"]')?.click();
      if (k === '2') this.panel.querySelector('[data-v="0"]')?.click();
      if ((k === 'enter' || k === ' ') && qs('#mg-close')) { e.preventDefault(); qs('#mg-close').click(); }
    } else if (type === 'forge') {
      const n = parseInt(k, 10);
      if (n >= 1) {
        const btns = [...this.panel.querySelectorAll('.mg-step:not(.placed)')];
        // visible numbering counts ALL steps; map displayed index to button
        const all = [...this.panel.querySelectorAll('.mg-step')];
        const target = all[n - 1];
        if (target && !target.classList.contains('placed')) target.click();
      }
      if ((k === 'enter' || k === ' ') && qs('#mg-close')) { e.preventDefault(); qs('#mg-close').click(); }
    } else if (type === 'slope') {
      if (k === 'arrowup') { e.preventDefault(); this.slopeNudge(e.shiftKey ? 0.5 : 0.1); }
      if (k === 'arrowdown') { e.preventDefault(); this.slopeNudge(e.shiftKey ? -0.5 : -0.1); }
      if (k === 'enter' || k === ' ') {
        e.preventDefault();
        if (this.sl?.done) this.close(); else this.slopeLock();
      }
    }
  },
};

G.minigames = Minigames;
