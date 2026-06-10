// The walkable world: tile grid, player, NPCs, objects, particles, portal.

import { G, TILE, VIEW_W, VIEW_H, clamp, lerp, hasFlag, hash2 } from '../engine/g.js';
import { Input } from '../engine/input.js';
import { Sfx } from '../engine/audio.js';
import { drawTile, drawDecor, SOLID, DEFAULT_LEGEND } from '../engine/tiles.js';
import { drawCharacter, drawObjectIcon } from '../engine/sprites.js';

const PLAYER_SPEC = {
  skin: '#e7b98a', hair: '#4a2f1d', hairStyle: 'short',
  robe: '#3f5d8a', robe2: '#32486b', trim: '#caa84f', hat: 'none', item: 'satchel',
};

export const World = {
  grid: [], W: 0, H: 0,
  npcs: [], objects: [], particles: [],
  player: { x: 2, y: 2, facing: 1, moving: false },
  cam: { x: 0, y: 0 },
  portalActive: false,
  portalAnnounced: false,
  target: null,           // current interactable in range
  onPortal: null,         // callback set by main flow

  loadScene(chapter, idx) {
    G.chapter = chapter;
    G.sceneIdx = idx;
    const sc = chapter.scenes[idx];
    G.scene = sc;
    this.W = sc.map[0].length;
    this.H = sc.map.length;
    this.grid = sc.map.map((row) => row.split('').map((ch) => {
      const kind = (sc.legend && sc.legend[ch]) || DEFAULT_LEGEND[ch];
      return kind || 'floor';
    }));
    this.npcs = (sc.npcs || []).map((n) => ({ ...n, bobPhase: Math.random() * 6 }));
    this.objects = (sc.objects || []).map((o) => ({ ...o }));
    this.particles = [];
    this.player.x = sc.playerStart[0] + 0.5;
    this.player.y = sc.playerStart[1] + 0.5;
    this.player.facing = 1;
    this.portalActive = false;
    this.portalAnnounced = false;
    this._celebrated = false;
    this.cam.x = clamp(this.player.x - VIEW_W / 2, 0, Math.max(0, this.W - VIEW_W));
    this.cam.y = clamp(this.player.y - VIEW_H / 2, 0, Math.max(0, this.H - VIEW_H));
    // smoke emitters from factory decors
    this.smokeStacks = [];
    for (const d of sc.decors || []) {
      if (d.type === 'factory') {
        this.smokeStacks.push([d.x + 0.85, d.y - 1.4], [d.x + 3.75, d.y - 1.8]);
      }
    }
  },

  isSolidTile(tx, ty) {
    if (tx < 0 || ty < 0 || tx >= this.W || ty >= this.H) return true;
    return SOLID.has(this.grid[ty][tx]);
  },

  blocked(x, y) {
    // sample the player's footprint corners (0.56 wide box)
    const r = 0.28;
    for (const [dx, dy] of [[-r, -r], [r, -r], [-r, r], [r, r]]) {
      if (this.isSolidTile(Math.floor(x + dx), Math.floor(y + dy))) return true;
    }
    // NPCs are solid
    for (const n of this.npcs) {
      if (n.extra || !this.npcVisible(n)) continue;
      if (Math.abs(n.x + 0.5 - x) < 0.62 && Math.abs(n.y + 0.5 - y) < 0.62) return true;
    }
    return false;
  },

  npcVisible(n) { return hasFlag(n.when); },

  objectivesDone() {
    return (G.scene.objectives || []).every((o) => G.flags.has(o.flag));
  },

  update(dt) {
    const p = this.player;
    if (G.mode === 'world') {
      let [ax, ay] = Input.axis();
      if (ax && ay) { ax *= 0.707; ay *= 0.707; }
      const sp = 5.4 * dt;
      if (ax) {
        const nx = p.x + ax * sp;
        if (!this.blocked(nx, p.y)) p.x = nx;
        p.facing = ax > 0 ? 1 : -1;
      }
      if (ay) {
        const ny = p.y + ay * sp;
        if (!this.blocked(p.x, ny)) p.y = ny;
      }
      p.moving = !!(ax || ay);

      this.target = this.findTarget();
      const cooledDown = G.time - (G.worldSince ?? 0) > 0.3;
      if (Input.consume('action') && this.target && cooledDown) this.interact(this.target);
    }

    // one-shot celebration when a scene's trigger flag is raised (ch10: the gate opens)
    if (G.scene.confettiOnFlag && !this._celebrated && G.flags.has(G.scene.confettiOnFlag)) {
      this._celebrated = true;
      this.confetti(160);
      Sfx.fanfare();
    }

    // portal activation
    if (!this.portalActive && this.objectivesDone()) {
      this.portalActive = true;
      if (!this.portalAnnounced) {
        this.portalAnnounced = true;
        Sfx.portal();
        G.hud.toast('The Echo stirs — find the shimmering portal!', 'portal');
      }
    }

    // camera
    this.cam.x = lerp(this.cam.x, clamp(p.x - VIEW_W / 2, 0, Math.max(0, this.W - VIEW_W)), Math.min(1, dt * 6));
    this.cam.y = lerp(this.cam.y, clamp(p.y - VIEW_H / 2, 0, Math.max(0, this.H - VIEW_H)), Math.min(1, dt * 6));

    this.updateParticles(dt);
  },

  findTarget() {
    const p = this.player;
    let best = null, bestD = 1.35;
    for (const n of this.npcs) {
      if (n.extra || n.interact === false || !this.npcVisible(n)) continue;
      const d = Math.hypot(n.x + 0.5 - p.x, n.y + 0.5 - p.y);
      if (d < bestD) { best = { type: 'npc', ref: n }; bestD = d; }
    }
    for (const o of this.objects) {
      if (o.collected || !hasFlag(o.when)) continue;
      const d = Math.hypot(o.x + 0.5 - p.x, o.y + 0.5 - p.y);
      if (d < bestD) { best = { type: 'obj', ref: o }; bestD = d; }
    }
    const portal = G.scene.portal;
    if (portal && this.portalActive) {
      const d = Math.hypot(portal.x + 0.5 - p.x, portal.y + 0.5 - p.y);
      if (d < 1.6) { best = { type: 'portal' }; }
    }
    return best;
  },

  promptFor(target) {
    if (!target) return null;
    if (target.type === 'npc') return `Talk to ${target.ref.name}`;
    if (target.type === 'obj') {
      const o = target.ref;
      if (o.kind === 'station') return `${G.flags.has(o.set) ? 'Replay' : 'Challenge'}: ${o.name}`;
      return o.kind === 'artifact' ? `Examine ${o.name}` : `Read ${o.name}`;
    }
    if (target.type === 'portal') return G.scene.portalLabel || 'Step through the Echo portal';
    return null;
  },

  interact(target) {
    if (target.type === 'npc') {
      G.dialogue.startNpc(target.ref);
    } else if (target.type === 'obj') {
      const o = target.ref;
      if (o.kind === 'station') G.minigames.start(o);
      else G.dialogue.startObject(o);
    } else if (target.type === 'portal') {
      if (this.onPortal) this.onPortal();
    }
  },

  spawnSparkle(x, y, n = 10, color = '#ffd76e') {
    for (let i = 0; i < n; i++) {
      this.particles.push({
        kind: 'spark', x: x + 0.5, y: y + 0.3,
        vx: (Math.random() - 0.5) * 1.6, vy: -Math.random() * 1.8 - 0.4,
        life: 0.9 + Math.random() * 0.5, age: 0, color,
      });
    }
  },

  confetti(burst = 140) {
    for (let i = 0; i < burst; i++) {
      this.particles.push({
        kind: 'confetti',
        x: this.cam.x + Math.random() * VIEW_W,
        y: this.cam.y - Math.random() * 3,
        vx: (Math.random() - 0.5) * 1.4, vy: 1.2 + Math.random() * 1.8,
        life: 6, age: Math.random() * 1.5, spin: Math.random() * 6,
        color: ['#e0529c', '#46b1e1', '#f2d24b', '#62c462', '#e8703a'][i % 5],
      });
    }
  },

  updateParticles(dt) {
    // ambient smoke
    if (this.smokeStacks?.length && Math.random() < dt * 6) {
      const [sx, sy] = this.smokeStacks[Math.floor(Math.random() * this.smokeStacks.length)];
      this.particles.push({ kind: 'smoke', x: sx, y: sy, vx: 0.18 + Math.random() * 0.2, vy: -0.55 - Math.random() * 0.3, life: 3.4, age: 0 });
    }
    // portal sparkle
    if (this.portalActive && G.scene.portal && Math.random() < dt * 14) {
      const pt = G.scene.portal;
      this.particles.push({
        kind: 'spark', x: pt.x + 0.2 + Math.random() * 0.6, y: pt.y + Math.random() * 0.8,
        vx: 0, vy: -0.7, life: 1, age: 0, color: '#9fd0ff',
      });
    }
    for (const pt of this.particles) {
      pt.age += dt;
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      if (pt.kind === 'confetti') pt.vy = Math.min(pt.vy, 2.2);
    }
    this.particles = this.particles.filter((pt) => pt.age < pt.life);
  },

  draw(ctx, t) {
    const pal = G.chapter.palette;
    const camX = this.cam.x, camY = this.cam.y;
    const x0 = Math.floor(camX), y0 = Math.floor(camY);
    const offX = (camX - x0) * TILE, offY = (camY - y0) * TILE;

    ctx.save();
    ctx.translate(-offX, -offY);
    for (let ty = 0; ty <= VIEW_H; ty++) {
      for (let tx = 0; tx <= VIEW_W; tx++) {
        const gx = x0 + tx, gy = y0 + ty;
        if (gx >= this.W || gy >= this.H) {
          ctx.fillStyle = pal.void || '#14110c';
          ctx.fillRect(tx * TILE, ty * TILE, TILE, TILE);
          continue;
        }
        drawTile(ctx, this.grid[gy][gx], gx, gy, tx * TILE, ty * TILE, TILE, pal, t);
      }
    }
    ctx.restore();

    const toPx = (wx, wy) => [(wx - camX) * TILE, (wy - camY) * TILE];

    // decors
    for (const d of G.scene.decors || []) {
      const [dx, dy] = toPx(d.x, d.y);
      if (dx < -TILE * 10 || dx > ctx.canvas.width + TILE * 4) continue;
      drawDecor(ctx, d, dx, dy, TILE, pal, t);
    }

    // portal
    const portal = G.scene.portal;
    if (portal) {
      const [px, py] = toPx(portal.x, portal.y);
      this.drawPortal(ctx, px, py, t, this.portalActive);
    }

    // objects
    for (const o of this.objects) {
      if (o.collected || !hasFlag(o.when)) continue;
      const [ox, oy] = toPx(o.x, o.y);
      if (o.kind === 'sign') {
        ctx.fillStyle = '#5a3c22'; ctx.fillRect(ox + TILE / 2 - 3, oy + 16, 6, TILE - 16);
        ctx.fillStyle = '#8a5a2e'; ctx.fillRect(ox + 6, oy + 2, TILE - 12, 20);
        ctx.fillStyle = '#e8d9ae'; ctx.fillRect(ox + 9, oy + 5, TILE - 18, 14);
      } else {
        drawObjectIcon(ctx, o.icon || 'star', ox + TILE / 2, oy + TILE / 2 - 6, t);
      }
    }

    // characters sorted by depth
    const chars = [];
    for (const n of this.npcs) {
      if (!this.npcVisible(n)) continue;
      chars.push({ y: n.y + 1, npc: n });
    }
    chars.push({ y: this.player.y + 0.5, player: true });
    chars.sort((a, b) => a.y - b.y);

    for (const c of chars) {
      if (c.player) {
        const [px, py] = toPx(this.player.x, this.player.y + 0.5);
        const wob = this.player.moving ? Math.sin(t * 14) * 2 : 0;
        drawCharacter(ctx, px, py + wob, PLAYER_SPEC, t, { flip: this.player.facing < 0 });
      } else {
        const n = c.npc;
        const [nx, ny] = toPx(n.x + 0.5, n.y + 1);
        drawCharacter(ctx, nx, ny, n.spec, t, { bobPhase: n.bobPhase });
        if (this.target?.ref === n) this.drawMarker(ctx, nx, ny - TILE * 1.55, t);
      }
    }

    // particles
    for (const pt of this.particles) {
      const [px, py] = toPx(pt.x, pt.y);
      if (pt.kind === 'smoke') {
        const a = Math.max(0, 1 - pt.age / pt.life);
        ctx.fillStyle = `rgba(120,118,112,${a * 0.5})`;
        ctx.beginPath(); ctx.arc(px, py, 4 + pt.age * 7, 0, Math.PI * 2); ctx.fill();
      } else if (pt.kind === 'spark') {
        const a = Math.max(0, 1 - pt.age / pt.life);
        ctx.fillStyle = pt.color;
        ctx.globalAlpha = a;
        ctx.fillRect(px - 2, py - 2, 4, 4);
        ctx.globalAlpha = 1;
      } else if (pt.kind === 'confetti') {
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(pt.spin + pt.age * 4);
        ctx.fillStyle = pt.color;
        ctx.fillRect(-3, -2, 6, 4);
        ctx.restore();
      }
    }

    // night overlay
    if (G.scene.night) this.drawNight(ctx, t, toPx);
  },

  drawPortal(ctx, px, py, t, active) {
    ctx.save();
    ctx.translate(px + TILE / 2, py + TILE / 2);
    // stone arch
    ctx.strokeStyle = '#8d8576';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(0, 4, TILE * 0.72, Math.PI * 0.92, Math.PI * 2.08);
    ctx.stroke();
    if (active) {
      const g = ctx.createRadialGradient(0, 0, 4, 0, 0, TILE * 0.62);
      g.addColorStop(0, 'rgba(190,225,255,0.95)');
      g.addColorStop(0.6, 'rgba(110,160,255,0.65)');
      g.addColorStop(1, 'rgba(80,90,220,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(0, 2, TILE * 0.62, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.8)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.arc(0, 2, 8 + i * 9, t * (1.5 + i * 0.4), t * (1.5 + i * 0.4) + Math.PI * 1.2);
        ctx.stroke();
      }
    } else {
      ctx.fillStyle = 'rgba(30,30,40,0.35)';
      ctx.beginPath(); ctx.arc(0, 2, TILE * 0.55, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  },

  drawMarker(ctx, x, y, t) {
    ctx.fillStyle = '#ffd76e';
    ctx.save();
    ctx.translate(x, y + Math.sin(t * 4) * 3);
    ctx.beginPath();
    ctx.moveTo(0, 8); ctx.lineTo(-6, -2); ctx.lineTo(6, -2);
    ctx.closePath(); ctx.fill();
    ctx.restore();
  },

  drawNight(ctx, t, toPx) {
    const W = ctx.canvas.width, H = ctx.canvas.height;
    ctx.fillStyle = 'rgba(9,12,38,0.55)';
    ctx.fillRect(0, 0, W, H);
    // searchlights
    if (G.scene.searchlights) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 2; i++) {
        const baseX = i === 0 ? W * 0.12 : W * 0.86;
        const ang = -Math.PI / 2 + Math.sin(t * 0.35 + i * 2.4) * 0.55;
        ctx.fillStyle = 'rgba(220,225,180,0.10)';
        ctx.beginPath();
        ctx.moveTo(baseX, H);
        ctx.lineTo(baseX + Math.cos(ang - 0.05) * H * 1.4, H + Math.sin(ang - 0.05) * H * 1.4);
        ctx.lineTo(baseX + Math.cos(ang + 0.05) * H * 1.4, H + Math.sin(ang + 0.05) * H * 1.4);
        ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    }
    // lamp glow
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let gy = 0; gy < this.H; gy++) {
      for (let gx = 0; gx < this.W; gx++) {
        if (this.grid[gy][gx] !== 'lamp') continue;
        const [lx, ly] = toPx(gx + 0.5, gy + 0.2);
        if (lx < -100 || lx > W + 100) continue;
        const g = ctx.createRadialGradient(lx, ly, 4, lx, ly, 85);
        g.addColorStop(0, 'rgba(255,205,110,0.35)');
        g.addColorStop(1, 'rgba(255,205,110,0)');
        ctx.fillStyle = g;
        ctx.fillRect(lx - 85, ly - 85, 170, 170);
      }
    }
    ctx.restore();
  },
};

export { PLAYER_SPEC };
G.world = World;
