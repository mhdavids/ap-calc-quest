// Boot, game loop, mode router, and chapter flow.

import { G, qs, TILE, VIEW_W, VIEW_H } from './engine/g.js';
import { Input } from './engine/input.js';
import { Sfx } from './engine/audio.js';
import { State } from './game/state.js';
import { World, PLAYER_SPEC } from './game/world.js';
import { Dialogue } from './game/dialogue.js';
import { Trial } from './game/trial.js';
import { Codex } from './game/codex.js';
import { Hud } from './game/hud.js';
import { Atlas } from './game/atlas.js';
import { Screens } from './game/screens.js';
import { Exam } from './game/exam.js';
import { Minigames } from './game/minigames.js';
import { CHAPTERS } from './data/index.js';
import { validateAll } from './game/validate.js';

G.playerSpec = PLAYER_SPEC;

// ---- chapter flow ----
const Flow = {
  enterChapter(chapter) {
    G.flags = new Set();
    Screens.letter(chapter, chapter.scenes[0], {
      onBegin: () => this.loadScene(chapter, 0),
    });
  },

  loadScene(chapter, idx) {
    World.loadScene(chapter, idx);
    G.mode = 'world';
    Hud.show();
    Hud.refreshObjectives();
  },

  onPortal() {
    const ch = G.chapter;
    const isLast = G.sceneIdx >= ch.scenes.length - 1;
    Sfx.portal();
    if (!isLast) {
      const nextIdx = G.sceneIdx + 1;
      const next = ch.scenes[nextIdx];
      const go = () => {
        if (next.intro) Screens.letter(ch, next, { onBegin: () => this.loadScene(ch, nextIdx) });
        else this.loadScene(ch, nextIdx);
      };
      if (G.scene.outro) Screens.vision(G.scene.outro, go);
      else go();
    } else {
      const startTrial = () => Trial.start(ch);
      if (ch.outro) Screens.vision(ch.outro, startTrial);
      else startTrial();
    }
  },
};
G.flow = Flow;
World.onPortal = () => Flow.onPortal();

// ---- canvas ----
function setupCanvas() {
  const canvas = qs('#game');
  canvas.width = VIEW_W * TILE;
  canvas.height = VIEW_H * TILE;
  G.canvas = canvas;
  G.ctx = canvas.getContext('2d');
  const fit = () => {
    const scale = Math.min(window.innerWidth / canvas.width, window.innerHeight / canvas.height);
    canvas.style.width = `${canvas.width * scale}px`;
    canvas.style.height = `${canvas.height * scale}px`;
  };
  window.addEventListener('resize', fit);
  fit();
}

// ---- ambient backdrop for title/atlas ----
const orbs = CHAPTERS.map((c, i) => ({
  color: c.accent,
  x: Math.random(), y: Math.random(),
  vx: (Math.random() - 0.5) * 0.012, vy: (Math.random() - 0.5) * 0.012,
  r: 30 + i * 3,
}));

function drawAmbient(ctx, t) {
  const W = ctx.canvas.width, H = ctx.canvas.height;
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#171420');
  g.addColorStop(1, '#0e0c14');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (const o of orbs) {
    o.x = (o.x + o.vx * G.dt + 1) % 1;
    o.y = (o.y + o.vy * G.dt + 1) % 1;
    const rad = ctx.createRadialGradient(o.x * W, o.y * H, 2, o.x * W, o.y * H, o.r);
    rad.addColorStop(0, o.color + '55');
    rad.addColorStop(1, o.color + '00');
    ctx.fillStyle = rad;
    ctx.fillRect(o.x * W - o.r, o.y * H - o.r, o.r * 2, o.r * 2);
  }
  ctx.restore();
}

// ---- loop ----
let last = 0;
let lastMode = null;
function frame(ms) {
  const t = ms / 1000;
  G.dt = Math.min(0.05, t - last);
  last = t;
  G.time = t;

  // Stamp every entry into world mode. World.update uses this as an interact
  // cooldown so the keypress that closes a dialogue/vision can't instantly
  // re-trigger the NPC or portal you're still standing next to.
  if (G.mode !== lastMode) {
    if (G.mode === 'world') G.worldSince = t;
    lastMode = G.mode;
  }

  const inWorldish = ['world', 'dialogue', 'trial'].includes(G.mode) && G.chapter;
  if (G.mode === 'world' && !G.overlay) World.update(G.dt);

  if (inWorldish || (G.chapter && ['letter', 'vision', 'complete'].includes(G.mode))) {
    World.draw(G.ctx, t);
  } else {
    drawAmbient(G.ctx, t);
  }

  // interact prompt
  if (G.mode === 'world' && !G.overlay) {
    const p = World.promptFor(World.target);
    if (p) Hud.prompt(p); else Hud.hidePrompt();
  }

  Input.endFrame();
  requestAnimationFrame(frame);
}

// ---- key router for overlay/DOM modes ----
window.addEventListener('keydown', (e) => {
  const k = e.key.toLowerCase();
  if (k === 'm') {
    const m = Sfx.toggle();
    qs('#btn-mute').textContent = m ? '🔇' : '🔊';
    return;
  }
  if (G.overlay === 'codex' && (k === 'escape' || k === 'c')) { Codex.close(); return; }
  if (G.overlay === 'help' && (k === 'escape' || k === 'enter')) { Screens.closeHelp(); return; }
  if (G.overlay) return;

  switch (G.mode) {
    case 'dialogue': Dialogue.key(e); break;
    case 'trial': Trial.key(e); break;
    case 'exam': Exam.key(e); break;
    case 'minigame': Minigames.key(e); break;
    case 'vision': Screens.visionKey(e); break;
    case 'letter': Screens.letterKey(e); break;
    case 'complete': Screens.completeKey(e); break;
    case 'world':
      if (k === 'c') Codex.toggle();
      if (k === 'j') Hud.toggleObjectives();
      if (k === 'r') Screens.letter(G.chapter, G.scene, { recapOnly: true });
      if (k === 'escape') Atlas.show();
      break;
    case 'atlas':
      if (k === 'c') Codex.toggle();
      break;
  }
});

// first user gesture unlocks audio
window.addEventListener('pointerdown', () => Sfx.ensure(), { once: true });
window.addEventListener('keydown', () => Sfx.ensure(), { once: true });

// ---- boot ----
setupCanvas();
State.load();
Input.init();
Dialogue.init();
Trial.init();
Codex.init();
Hud.init();
Atlas.init();
Screens.init();
Exam.init();
Minigames.init();
Screens.showTitle();
qs('#loading')?.remove();
requestAnimationFrame((ms) => { last = ms / 1000; requestAnimationFrame(frame); });

// ---- debug API (also used by automated playtesting) ----
window.__APCQ = {
  G, World, State, CHAPTERS,
  validate: () => validateAll(),
  warp(n, scene = 0) {
    const ch = CHAPTERS[n - 1];
    G.flags = new Set();
    ['#title', '#atlas', '#letter', '#vision', '#complete', '#finale', '#exam', '#trial', '#dialogue'].forEach((s) => qs(s)?.classList.add('hidden'));
    Flow.loadScene(ch, scene);
  },
  completeObjectives() {
    (G.scene.objectives || []).forEach((o) => G.flags.add(o.flag));
    Hud.refreshObjectives();
  },
  unlockAll() {
    CHAPTERS.forEach((c) => State.complete(c.id));
    Atlas.show();
  },
  press(key) { window.dispatchEvent(new KeyboardEvent('keydown', { key })); window.dispatchEvent(new KeyboardEvent('keyup', { key })); },
};
if (G.debug) console.log('APCQ debug ready: __APCQ.validate(), .warp(n), .completeObjectives(), .unlockAll()');
