// Full-screen flows: title, chapter letter, Echo visions, chapter complete,
// trial failed, help, and the grand finale.

import { G, qs, el, rich } from '../engine/g.js';
import { Sfx } from '../engine/audio.js';
import { CHAPTERS } from '../data/index.js';
import { roman } from './hud.js';

export const Screens = {
  init() {
    this.titleEl = qs('#title');
    this.letterEl = qs('#letter');
    this.visionEl = qs('#vision');
    this.completeEl = qs('#complete');
    this.helpEl = qs('#help');
    this.finaleEl = qs('#finale');

    qs('#title-start').addEventListener('click', () => this.startGame());
    qs('#title-continue').addEventListener('click', () => { G.state.markStarted(); G.atlas.show(); });
    qs('#title-help').addEventListener('click', () => this.help());
    qs('#help-close').addEventListener('click', () => this.closeHelp());
  },

  // ---- title ----
  showTitle() {
    G.mode = 'title';
    this.titleEl.classList.remove('hidden');
    const hasSave = G.state.hasSave();
    qs('#title-continue').classList.toggle('hidden', !hasSave);
    qs('#title-start').textContent = hasSave ? 'New Journey (erases save)' : 'Begin the Journey';
  },

  startGame() {
    if (G.state.hasSave() && !confirm('Start over? Your current Tome will be erased.')) return;
    G.state.reset();
    G.state.markStarted();
    this.titleEl.classList.add('hidden');
    // Mentor intro, then atlas.
    this.vision({
      title: 'The Shattered Theorem',
      kicker: 'PROF. ADA LEMMA — KEEPER OF THE CONTINUUM',
      pages: [
        'Apprentice. Bad news. The **Fundamental Theorem of Calculus** — the great bridge joining the slope and the sum, the derivative and the integral — has shattered into eight **Echoes**, scattered across twenty-three centuries.',
        'Without it, change cannot be measured: no tangents, no areas, no orbits, no engines. Also, more urgently for you: **no passing the AP exam in May.**',
        'You will travel era to era — Zeno’s racetrack, Newton’s orchard, Kepler’s wine cellar. **Talk to everyone. Examine everything.** The people of each age will teach you what mattered — and at each era’s end, a **Timeline Trial** will test whether you truly listened.',
        'Move with **WASD or arrows**. Press **E** to talk and examine. Press **C** for your Codex, **J** for objectives. Earn **Insight ✦** by knowing things — the mathematician’s only currency.',
        'Begin in Elea, 450 BC, where a philosopher will prove to you that motion is impossible. Do not believe him — but do *listen*. And apprentice — *write things down.*',
      ],
    }, () => G.atlas.show());
  },

  // ---- chapter letter (intro card) ----
  letter(chapter, scene, { recapOnly = false, onBegin = null } = {}) {
    G.mode = 'letter';
    const intro = (scene && scene.intro) || chapter.intro;
    this.letterEl.innerHTML = `
      <div class="letter-card">
        <div class="letter-kicker">CHAPTER ${roman(chapter.n)} · AP UNIT ${chapter.units.join(' & ')}</div>
        <h1>${chapter.title}</h1>
        <div class="letter-place">${chapter.place} — ${chapter.date}</div>
        <div class="letter-body">${intro.body.map((p) => `<p>${rich(p)}</p>`).join('')}</div>
        <button id="letter-begin" class="btn-gold">${recapOnly ? 'Back to the streets ▸' : 'Step into the era ▸'}</button>
      </div>`;
    this.letterEl.classList.remove('hidden');
    qs('#letter-begin').addEventListener('click', () => {
      this.letterEl.classList.add('hidden');
      this.letterEl.innerHTML = '';
      Sfx.click();
      if (recapOnly) { G.mode = 'world'; return; }
      if (onBegin) onBegin();
    });
    qs('#letter-begin').focus();
  },

  // ---- Echo vision (sequential full-screen cards) ----
  vision(v, onDone) {
    G.mode = 'vision';
    let i = 0;
    const render = () => {
      this.visionEl.innerHTML = `
        <div class="vision-card">
          <div class="vision-kicker">${v.kicker || 'ECHO VISION — THE YEARS RUSH PAST'}</div>
          ${v.title ? `<h2>${v.title}</h2>` : ''}
          <div class="vision-text">${rich(v.pages[i])}</div>
          <button id="vision-next" class="btn-gold">${i === v.pages.length - 1 ? 'Return ▸' : 'Onward ▸'}</button>
          <div class="vision-dots">${v.pages.map((_, d) => `<span class="dot ${d === i ? 'cur' : d < i ? 'done' : ''}"></span>`).join('')}</div>
        </div>`;
      this.visionEl.classList.remove('hidden');
      const btn = qs('#vision-next');
      btn.addEventListener('click', () => {
        Sfx.blip();
        i++;
        if (i < v.pages.length) render();
        else {
          this.visionEl.classList.add('hidden');
          this.visionEl.innerHTML = '';   // drop stale buttons + their handlers
          onDone?.();
        }
      });
      btn.focus();
    };
    render();
  },

  // preventDefault stops the browser's native Enter-activation of the focused
  // button, which would otherwise fire alongside our click and double-advance.
  visionKey(e) {
    if (['enter', ' '].includes(e.key.toLowerCase())) { e.preventDefault(); qs('#vision-next')?.click(); }
  },
  letterKey(e) {
    if (['enter', ' '].includes(e.key.toLowerCase())) { e.preventDefault(); qs('#letter-begin')?.click(); }
  },
  completeKey(e) {
    if (['enter', ' '].includes(e.key.toLowerCase())) { e.preventDefault(); qs('#complete-btn')?.click(); }
  },

  // ---- chapter complete ----
  complete(chapter, right, total) {
    G.mode = 'complete';
    const last = chapter.n === CHAPTERS.length;
    this.completeEl.innerHTML = `
      <div class="complete-card">
        <div class="echo-sigil" style="--era:${chapter.accent}">✦</div>
        <div class="letter-kicker">ECHO ${roman(chapter.n)} RESTORED — TRIAL ${right}/${total}</div>
        <h1>${chapter.title}</h1>
        <div class="recap-head">What this era asks of you on the exam:</div>
        <ul class="recap">${chapter.recap.map((r) => `<li>${rich(r)}</li>`).join('')}</ul>
        <button id="complete-btn" class="btn-gold">${last ? 'Witness the Chronicle restored ▸' : 'Return to the Atlas ▸'}</button>
      </div>`;
    this.completeEl.classList.remove('hidden');
    qs('#complete-btn').addEventListener('click', () => {
      this.completeEl.classList.add('hidden');
      if (last) this.finale();
      else G.atlas.show();
    });
    qs('#complete-btn').focus();
  },

  trialFailed(chapter, right, total) {
    G.mode = 'complete';
    this.completeEl.innerHTML = `
      <div class="complete-card">
        <div class="echo-sigil dim">⧗</div>
        <div class="letter-kicker">THE ECHO RESISTS — ${right}/${total}, NEED 4</div>
        <h1>Not yet, Chronicler</h1>
        <p class="fail-note">The era hasn’t finished with you. Re-read your Codex (C), talk again to anyone you rushed past, then face the Trial once more — the questions will differ.</p>
        <button id="complete-btn" class="btn-gold">Back to ${chapter.place} ▸</button>
      </div>`;
    this.completeEl.classList.remove('hidden');
    qs('#complete-btn').addEventListener('click', () => {
      this.completeEl.classList.add('hidden');
      G.mode = 'world';
      G.hud.show();
    });
    qs('#complete-btn').focus();
  },

  // ---- help ----
  help() {
    G.overlay = 'help';
    this.helpEl.classList.remove('hidden');
  },
  closeHelp() {
    G.overlay = null;
    this.helpEl.classList.add('hidden');
  },

  // ---- finale ----
  finale() {
    G.mode = 'finale';
    Sfx.fanfare();
    const sigils = CHAPTERS.map((c) => `<span class="sigil" style="--era:${c.accent}">✦</span>`).join('');
    this.finaleEl.innerHTML = `
      <div class="finale-card">
        <div class="letter-kicker">LINZ, 1615 — THE LAST ECHO SLOTS HOME</div>
        <h1>The Theorem Is Whole</h1>
        <div class="sigil-row">${sigils}</div>
        <div class="finale-body">
          <p>Twenty-three centuries. Zeno’s racetrack, Newton’s orchard, Leibniz’s notation, Riemann’s slivers, Kepler’s barrels — and you walked all of it. The derivative and the integral face each other across the page, and at last they shake hands: <b>∫<sub>a</sub><sup>b</sup> f′(x) dx = f(b) − f(a)</b>.</p>
          <p>Professor Lemma closes the Tome and looks at you over her spectacles. <i>“Now then. There remains one final trial — the one in May. Fortunately, you’ve already lived the syllabus.”</i></p>
          <p><b>The Final Exam is unlocked</b> — twenty questions drawn from every era. Score 18+ for a 5.</p>
        </div>
        <button id="finale-exam" class="btn-gold">Sit the Final Exam ▸</button>
        <button id="finale-atlas" class="btn-plain">Return to the Atlas</button>
      </div>`;
    this.finaleEl.classList.remove('hidden');
    qs('#finale-exam').addEventListener('click', () => {
      this.finaleEl.classList.add('hidden');
      G.exam.start();
    });
    qs('#finale-atlas').addEventListener('click', () => {
      this.finaleEl.classList.add('hidden');
      G.atlas.show();
    });
  },
};

G.screens = Screens;
