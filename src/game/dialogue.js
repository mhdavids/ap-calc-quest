// Dialogue runner + DOM panel. Scripts are arrays of steps:
//   { who, say }                                — typewriter line
//   { who, ask, options: [{label, response, correct, insight, set, codex}] }
//   { codex: 'id' } { insight: n } { set: 'flag' } { give: 'Item name' }
//   { vision: { title, pages: [...] } }         — full-screen interlude
// NPC dialogue = [{ when?, sets?, steps }] — first branch whose `when` passes runs.

import { G, qs, el, rich, plainText, hasFlag, shuffle } from '../engine/g.js';
import { Sfx } from '../engine/audio.js';
import { drawPortrait } from '../engine/sprites.js';

export const Dialogue = {
  steps: [], i: -1, npc: null,
  typing: false, typeTimer: null, fullText: '',
  awaitingChoice: false,

  init() {
    this.panel = qs('#dialogue');
    this.nameEl = qs('#dlg-name');
    this.textEl = qs('#dlg-text');
    this.choicesEl = qs('#dlg-choices');
    this.hintEl = qs('#dlg-hint');
    this.portraitEl = qs('#dlg-portrait');
    this.panel.addEventListener('click', (e) => {
      if (e.target.closest('.choice')) return;
      this.advance();
    });
  },

  startNpc(npc) {
    const branch = (npc.dialogue || []).find((b) => hasFlag(b.when));
    if (!branch) return;
    this.npc = npc;
    this.branch = branch;
    this.run(branch.steps, npc);
  },

  startObject(o) {
    const steps = [];
    const lines = o.lines || (o.text ? [o.text] : []);
    for (const ln of lines) steps.push({ who: '_obj', say: ln });
    if (o.codex) steps.push({ codex: o.codex, somber: o.somber });
    if (o.insight) steps.push({ insight: o.insight });
    if (o.set) steps.push({ set: o.set });
    this.objRef = o;
    this.run(steps, null, o);
  },

  run(steps, npc = null, obj = null) {
    G.mode = 'dialogue';
    this.steps = steps;
    this.i = -1;
    this.npc = npc;
    this.obj = obj;
    this.panel.classList.remove('hidden');
    G.hud.hidePrompt();
    this.next();
  },

  speakerInfo(who) {
    if (who === 'you') return { name: 'You', spec: G.playerSpec, accent: '#7fb6d4' };
    if (who === 'lemma') return { name: 'Prof. Ada Lemma', spec: LEMMA_SPEC, accent: '#caa84f' };
    if (who === 'narrator') return { name: '✦', spec: null, accent: '#9a8c66' };
    if (who === '_obj') return { name: this.obj?.name || 'Artifact', spec: null, accent: '#ffd76e', icon: true };
    if (this.npc && (!who || who === this.npc.id)) {
      return { name: this.npc.name, spec: this.npc.spec, accent: G.chapter?.accent || '#caa84f' };
    }
    // another NPC in the scene speaking by id
    const other = G.world.npcs.find((n) => n.id === who);
    if (other) return { name: other.name, spec: other.spec, accent: G.chapter?.accent || '#caa84f' };
    return { name: who || '...', spec: null, accent: '#caa84f' };
  },

  next() {
    this.i++;
    const st = this.steps[this.i];
    if (!st) return this.end();

    // side-effect steps run instantly, no UI pause
    if (st.codex) {
      const added = G.state.addCodex(st.codex);
      if (added) G.hud.codexToast(st.codex, st.somber);
      return this.next();
    }
    if (st.insight != null) {
      G.state.addInsight(st.insight);
      G.hud.insightToast(st.insight);
      return this.next();
    }
    if (st.set) { G.flags.add(st.set); G.hud.refreshObjectives(); return this.next(); }
    if (st.give) { Sfx.item(); G.hud.toast(`Acquired: ${st.give}`, 'item'); return this.next(); }
    if (st.vision) {
      this.panel.classList.add('hidden');
      G.screens.vision(st.vision, () => {
        this.panel.classList.remove('hidden');
        G.mode = 'dialogue';
        this.next();
      });
      return;
    }

    const info = this.speakerInfo(st.who);
    this.nameEl.textContent = info.name;
    this.nameEl.style.color = info.accent;
    this.drawFace(info);

    if (st.say != null) {
      this.awaitingChoice = false;
      this.choicesEl.innerHTML = '';
      this.choicesEl.classList.add('hidden');
      this.hintEl.classList.remove('hidden');
      this.typewrite(st.say, st.tone);
    } else if (st.ask != null) {
      this.awaitingChoice = true;
      this.hintEl.classList.add('hidden');
      this.typewrite(st.ask, st.tone, () => this.showChoices(st));
    } else {
      this.next();
    }
  },

  drawFace(info) {
    const ctx = this.portraitEl.getContext('2d');
    ctx.clearRect(0, 0, this.portraitEl.width, this.portraitEl.height);
    if (info.spec) {
      drawPortrait(this.portraitEl, info.spec, info.accent);
    } else {
      // generic seal for narrator/artifacts
      ctx.fillStyle = '#221a10';
      ctx.beginPath(); ctx.arc(60, 60, 56, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = info.accent; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(60, 60, 53, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = info.accent;
      ctx.font = '44px Georgia';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(info.icon ? '✦' : '❧', 60, 64);
    }
  },

  typewrite(text, tone, onDone) {
    clearInterval(this.typeTimer);
    this.fullText = text;
    this.onTypeDone = onDone || null;
    this.typing = true;
    const plain = plainText(text);
    let i = 0;
    this.textEl.classList.toggle('somber', tone === 'somber');
    this.textEl.textContent = '';
    this.typeTimer = setInterval(() => {
      i += 2;
      this.textEl.textContent = plain.slice(0, i);
      if (i % 14 === 0 && tone !== 'somber') Sfx.click();
      if (i >= plain.length) this.finishType();
    }, 16);
  },

  finishType() {
    clearInterval(this.typeTimer);
    this.typing = false;
    this.textEl.innerHTML = rich(this.fullText);
    if (this.onTypeDone) { const f = this.onTypeDone; this.onTypeDone = null; f(); }
  },

  showChoices(st) {
    this.choicesEl.innerHTML = '';
    this.choicesEl.classList.remove('hidden');
    // Graded checks get their options shuffled so the right answer isn't
    // always sitting in slot 1; narrative choices keep their authored order.
    const graded = st.options.some((o) => o.correct);
    let order = st.options.map((_, i) => i);
    if (graded) order = shuffle(order);
    order.forEach((origIdx, displayIdx) => {
      const opt = st.options[origIdx];
      const b = el('button', 'choice', `<span class="key">${displayIdx + 1}</span> ${rich(opt.label)}`);
      b.addEventListener('click', () => this.pick(st, origIdx));
      this.choicesEl.appendChild(b);
    });
    this.choicesEl.querySelector('button')?.focus();
  },

  pick(st, idx) {
    if (!this.awaitingChoice) return;
    this.awaitingChoice = false;
    const opt = st.options[idx];
    const graded = st.options.some((o) => o.correct);
    if (graded) {
      if (opt.correct) { Sfx.good(); G.state.addInsight(opt.insight ?? 2); G.hud.insightToast(opt.insight ?? 2); }
      else Sfx.bad();
    } else {
      Sfx.blip();
      if (opt.insight) { G.state.addInsight(opt.insight); G.hud.insightToast(opt.insight); }
    }
    if (opt.set) { G.flags.add(opt.set); G.hud.refreshObjectives(); }
    if (opt.codex) {
      const added = G.state.addCodex(opt.codex);
      if (added) G.hud.codexToast(opt.codex);
    }
    this.choicesEl.classList.add('hidden');
    this.choicesEl.innerHTML = '';
    this.hintEl.classList.remove('hidden');
    if (opt.response) {
      const prefix = graded ? (opt.correct ? '✓ ' : '✗ ') : '';
      this.typewrite(prefix + opt.response);
      this.textEl.classList.toggle('good', graded && !!opt.correct);
      this.textEl.classList.toggle('poor', graded && !opt.correct);
    } else {
      this.next();
    }
  },

  advance() {
    if (G.mode !== 'dialogue') return;
    if (this.typing) { this.finishType(); return; }
    if (this.awaitingChoice) return;
    this.textEl.classList.remove('good', 'poor');
    Sfx.blip();
    this.next();
  },

  key(e) {
    const k = e.key.toLowerCase();
    if (k === 'escape') { e.preventDefault(); this.end(); return; }
    if (this.awaitingChoice && !this.typing) {
      const n = parseInt(k, 10);
      const btns = this.choicesEl.querySelectorAll('button');
      if (n >= 1 && n <= btns.length) { btns[n - 1].click(); return; }
      if (k === 'enter' || k === ' ') {
        e.preventDefault(); // suppress native focused-button activation (would double-fire)
        (document.activeElement?.closest('.choice') ? document.activeElement : btns[0])?.click();
        return;
      }
      return;
    }
    if (k === 'enter' || k === ' ' || k === 'e') { e.preventDefault(); this.advance(); }
  },

  end() {
    clearInterval(this.typeTimer);
    this.panel.classList.add('hidden');
    this.textEl.classList.remove('good', 'poor', 'somber');
    if (this.branch?.sets) { G.flags.add(this.branch.sets); G.hud.refreshObjectives(); }
    this.branch = null;
    if (this.obj) {
      const o = this.obj;
      this.obj = null;
      if (o.kind === 'artifact') {
        o.collected = true;
        Sfx.item();
        G.world.spawnSparkle(o.x, o.y);
      }
    }
    G.mode = 'world';
  },
};

const LEMMA_SPEC = {
  skin: '#d9a87c', hair: '#cfc8bb', hairStyle: 'bun',
  robe: '#33506b', robe2: '#28405a', trim: '#caa84f', hat: 'none', item: 'book',
};

G.dialogue = Dialogue;
