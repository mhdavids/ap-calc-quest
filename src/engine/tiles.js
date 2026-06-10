// Tile + decor painters. Tiles are flat-shaded with deterministic speckle noise;
// decors are larger set-pieces (facades, ships, factories...) anchored to a tile.

import { hash2 } from './g.js';

export const SOLID = new Set([
  'void', 'wall', 'water', 'tree', 'hedge', 'door', 'table', 'counter',
  'crate', 'lamp', 'sandbag', 'rubble', 'wallg', 'shelf',
]);

export const DEFAULT_LEGEND = {
  '#': 'wall', '.': 'cobble', ',': 'grass', '~': 'water', 'T': 'tree',
  'h': 'hedge', 'd': 'door', '=': 'table', 'C': 'counter', 'r': 'rug',
  'f': 'flower', 'k': 'dock', 'x': 'rail', 's': 'sand', 'c': 'crate',
  'L': 'lamp', 'b': 'sandbag', 'o': 'crater', 'u': 'rubble', 'W': 'wallg',
  'p': 'parquet', 'm': 'marble', 'S': 'shelf', ' ': 'void', '_': 'floor',
};

export function drawTile(ctx, kind, x, y, px, py, T, pal, t) {
  const h = hash2(x, y);
  switch (kind) {
    case 'void':
      ctx.fillStyle = pal.void || '#14110c'; ctx.fillRect(px, py, T, T); break;

    case 'floor': case 'cobble': {
      ctx.fillStyle = pal.floor; ctx.fillRect(px, py, T, T);
      if (kind === 'cobble') {
        ctx.fillStyle = pal.floorAlt;
        const o = h > 0.5 ? 0 : T / 2;
        ctx.fillRect(px + o / 2, py + (h > 0.7 ? T / 2 : 0), T / 2 - 2, T / 2 - 2);
      }
      ctx.fillStyle = pal.floorSpeck;
      for (let i = 0; i < 3; i++) {
        const hx = hash2(x * 3 + i, y * 7 + i);
        ctx.fillRect(px + hx * (T - 4), py + hash2(y * 5 + i, x * 11) * (T - 4), 3, 3);
      }
      break;
    }

    case 'marble': {
      ctx.fillStyle = (x + y) % 2 ? pal.floor : pal.floorAlt;
      ctx.fillRect(px, py, T, T);
      ctx.fillStyle = 'rgba(255,255,255,0.07)';
      ctx.fillRect(px, py, T, 3);
      break;
    }

    case 'parquet': {
      ctx.fillStyle = pal.floor; ctx.fillRect(px, py, T, T);
      ctx.strokeStyle = pal.floorSpeck; ctx.lineWidth = 1.5;
      ctx.beginPath();
      if ((x + y) % 2) { ctx.moveTo(px, py + T); ctx.lineTo(px + T, py); }
      else { ctx.moveTo(px, py); ctx.lineTo(px + T, py + T); }
      ctx.stroke();
      break;
    }

    case 'grass': {
      ctx.fillStyle = pal.grass; ctx.fillRect(px, py, T, T);
      ctx.fillStyle = pal.grassSpeck;
      for (let i = 0; i < 4; i++) {
        const hx = hash2(x * 13 + i, y * 3 + i);
        ctx.fillRect(px + hx * (T - 3), py + hash2(x * 5, y * 17 + i) * (T - 6), 2, 5);
      }
      break;
    }

    case 'flower': {
      drawTile(ctx, 'grass', x, y, px, py, T, pal, t);
      const cols = ['#e0529c', '#f2d24b', '#e8e4da'];
      for (let i = 0; i < 3; i++) {
        ctx.fillStyle = cols[Math.floor(hash2(x + i, y * 2 + i) * 3)];
        ctx.beginPath();
        ctx.arc(px + 8 + hash2(x * 7 + i, y + i) * (T - 16), py + 8 + hash2(y * 9 + i, x + i) * (T - 16), 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'water': {
      ctx.fillStyle = pal.water; ctx.fillRect(px, py, T, T);
      ctx.fillStyle = pal.waterHi;
      const ph = h * Math.PI * 2;
      const yy = py + 10 + Math.sin(t * 1.6 + ph) * 5;
      ctx.fillRect(px + 4, yy, T - 14, 2.5);
      ctx.fillRect(px + 14, yy + 16, T - 22, 2.5);
      break;
    }

    case 'wall': {
      ctx.fillStyle = pal.wallFace; ctx.fillRect(px, py, T, T);
      ctx.fillStyle = pal.wall; ctx.fillRect(px, py, T, 12);
      ctx.fillStyle = pal.wallDark; ctx.fillRect(px, py + T - 5, T, 5);
      ctx.fillStyle = 'rgba(0,0,0,0.10)';
      if (h > 0.45) ctx.fillRect(px + (h * 30) % (T - 12), py + 16, 10, 6);
      break;
    }

    case 'door': {
      drawTile(ctx, 'wall', x, y, px, py, T, pal, t);
      ctx.fillStyle = '#3a2a16';
      ctx.beginPath();
      ctx.moveTo(px + 10, py + T); ctx.lineTo(px + 10, py + 22);
      ctx.arc(px + T / 2, py + 22, T / 2 - 10, Math.PI, 0);
      ctx.lineTo(px + T - 10, py + T); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#caa84f'; ctx.fillRect(px + T - 18, py + 32, 3, 3);
      break;
    }

    case 'tree': {
      ctx.fillStyle = pal.grass; ctx.fillRect(px, py, T, T);
      ctx.fillStyle = pal.trunk || '#5a3c22'; ctx.fillRect(px + T / 2 - 4, py + 22, 8, T - 22);
      ctx.fillStyle = pal.treeDark || '#2c5530';
      ctx.beginPath(); ctx.arc(px + T / 2, py + 16, 17, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = pal.tree || '#3e7a44';
      ctx.beginPath(); ctx.arc(px + T / 2 - 4, py + 12, 12, 0, Math.PI * 2); ctx.fill();
      break;
    }

    case 'hedge': {
      ctx.fillStyle = pal.hedge || '#2c5530';
      ctx.fillRect(px + 1, py + 4, T - 2, T - 6);
      ctx.fillStyle = pal.hedgeHi || '#3e7a44';
      ctx.fillRect(px + 1, py + 4, T - 2, 10);
      break;
    }

    case 'table': case 'counter': {
      ctx.fillStyle = pal.floorUnder || pal.floor; ctx.fillRect(px, py, T, T);
      ctx.fillStyle = pal.woodDark || '#5a3c22'; ctx.fillRect(px + 2, py + 8, T - 4, T - 10);
      ctx.fillStyle = pal.wood || '#8a5a2e'; ctx.fillRect(px + 2, py + 4, T - 4, T - 18);
      ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(px + 6, py + 8, T - 12, 2);
      break;
    }

    case 'shelf': {
      ctx.fillStyle = pal.wood || '#8a5a2e'; ctx.fillRect(px, py, T, T);
      ctx.fillStyle = pal.woodDark || '#5a3c22'; ctx.fillRect(px, py, T, 6);
      const cols = ['#7a2c1e', '#33506b', '#5b6b35', '#8a5a2e', '#7d5a86'];
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = cols[Math.floor(hash2(x * 3 + i, y * 5 + i) * cols.length)];
        ctx.fillRect(px + 5 + i * 10, py + 12, 8, 26);
      }
      break;
    }

    case 'rug': {
      ctx.fillStyle = pal.rug || '#7a2c1e'; ctx.fillRect(px, py, T, T);
      ctx.fillStyle = pal.rugBorder || '#caa84f';
      ctx.fillRect(px + 4, py + 4, T - 8, 2); ctx.fillRect(px + 4, py + T - 6, T - 8, 2);
      if (h > 0.6) ctx.fillRect(px + T / 2 - 2, py + T / 2 - 2, 4, 4);
      break;
    }

    case 'dock': {
      ctx.fillStyle = pal.wood || '#8a5a2e'; ctx.fillRect(px, py, T, T);
      ctx.strokeStyle = pal.woodDark || '#5a3c22'; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(px, py + 12); ctx.lineTo(px + T, py + 12);
      ctx.moveTo(px, py + 30); ctx.lineTo(px + T, py + 30);
      ctx.stroke();
      break;
    }

    case 'rail': {
      ctx.fillStyle = pal.floor; ctx.fillRect(px, py, T, T);
      ctx.fillStyle = '#5a4632';
      for (let i = 0; i < 3; i++) ctx.fillRect(px + 4 + i * 15, py + 6, 8, T - 12);
      ctx.fillStyle = '#7d8388';
      ctx.fillRect(px, py + 12, T, 4); ctx.fillRect(px, py + T - 16, T, 4);
      break;
    }

    case 'sand': {
      ctx.fillStyle = pal.sand || '#d9c089'; ctx.fillRect(px, py, T, T);
      ctx.fillStyle = 'rgba(120,90,40,0.25)';
      for (let i = 0; i < 3; i++) ctx.fillRect(px + hash2(x + i, y - i) * (T - 4), py + hash2(y + i, x + i) * (T - 4), 3, 2);
      break;
    }

    case 'crate': {
      ctx.fillStyle = pal.floorUnder || pal.floor; ctx.fillRect(px, py, T, T);
      ctx.fillStyle = '#8a5a2e'; ctx.fillRect(px + 4, py + 4, T - 8, T - 8);
      ctx.strokeStyle = '#5a3c22'; ctx.lineWidth = 3;
      ctx.strokeRect(px + 4, py + 4, T - 8, T - 8);
      ctx.beginPath(); ctx.moveTo(px + 4, py + 4); ctx.lineTo(px + T - 4, py + T - 4);
      ctx.moveTo(px + T - 4, py + 4); ctx.lineTo(px + 4, py + T - 4); ctx.stroke();
      break;
    }

    case 'lamp': {
      ctx.fillStyle = pal.floor; ctx.fillRect(px, py, T, T);
      ctx.fillStyle = '#2e2a24'; ctx.fillRect(px + T / 2 - 3, py + 8, 6, T - 8);
      ctx.fillStyle = '#1c1813'; ctx.fillRect(px + T / 2 - 8, py + 2, 16, 10);
      ctx.fillStyle = pal.night ? '#ffd76e' : '#e8e4da';
      ctx.fillRect(px + T / 2 - 5, py + 4, 10, 6);
      break;
    }

    case 'sandbag': {
      ctx.fillStyle = pal.floor; ctx.fillRect(px, py, T, T);
      ctx.fillStyle = '#9d8d63';
      for (let row = 0; row < 3; row++)
        for (let c = 0; c < 2; c++) {
          ctx.beginPath();
          ctx.ellipse(px + 12 + c * 22 + (row % 2) * 6, py + 12 + row * 13, 11, 6, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      ctx.strokeStyle = 'rgba(60,48,20,0.4)'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.ellipse(px + 18, py + 25, 11, 6, 0, 0, Math.PI * 2); ctx.stroke();
      break;
    }

    case 'crater': {
      ctx.fillStyle = pal.floor; ctx.fillRect(px, py, T, T);
      ctx.fillStyle = 'rgba(20,16,10,0.8)';
      ctx.beginPath(); ctx.ellipse(px + T / 2, py + T / 2, 16, 12, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(70,58,40,0.6)';
      ctx.beginPath(); ctx.ellipse(px + T / 2, py + T / 2, 19, 15, 0, 0, Math.PI); ctx.stroke();
      break;
    }

    case 'rubble': {
      ctx.fillStyle = pal.floor; ctx.fillRect(px, py, T, T);
      ctx.fillStyle = '#6e6258';
      for (let i = 0; i < 5; i++) {
        const hx = hash2(x * 7 + i, y * 3 + i);
        ctx.fillRect(px + hx * (T - 12), py + hash2(y + i, x * 2 + i) * (T - 12), 9 + hx * 6, 7);
      }
      ctx.fillStyle = '#4d443c';
      ctx.fillRect(px + 8, py + 20, 14, 9);
      break;
    }

    case 'wallg': {
      // The Berlin Wall, west face: concrete + graffiti.
      ctx.fillStyle = '#b6b9bd'; ctx.fillRect(px, py, T, T);
      ctx.fillStyle = '#9aa0a6'; ctx.fillRect(px, py, T, 8);
      ctx.fillStyle = '#d4d7da'; ctx.fillRect(px, py + 8, T, 4);
      const cols = ['#e0529c', '#46b1e1', '#f2d24b', '#62c462', '#e8703a'];
      for (let i = 0; i < 4; i++) {
        const hx = hash2(x * 11 + i, y * 13 + i);
        ctx.fillStyle = cols[Math.floor(hx * cols.length)];
        if (hash2(x + i * 3, y + i) > 0.45)
          ctx.fillRect(px + hx * (T - 14), py + 16 + hash2(y * 4 + i, x + i) * (T - 26), 12, 6);
        else {
          ctx.beginPath();
          ctx.arc(px + 8 + hx * (T - 16), py + 22 + hash2(x + i, y * 6) * 14, 5, 0, Math.PI * 2);
          ctx.stroke();
          ctx.strokeStyle = cols[Math.floor(hash2(y + i, x + i * 7) * cols.length)];
        }
      }
      break;
    }

    default:
      ctx.fillStyle = '#f0f'; ctx.fillRect(px, py, T, T);
  }
}

// ---------------------------------------------------------------------------
// Decor set-pieces. Each gets (ctx, px, py, T, pal, t, opts) with px,py = anchor
// tile's top-left pixel. They may paint over multiple tiles.
// ---------------------------------------------------------------------------

export const DECOR = {
  fountain(ctx, px, py, T, pal, t) {
    const w = T * 2;
    // stone base first, covering the full 2x2 footprint (hides square water tiles beneath)
    ctx.fillStyle = pal.floorAlt || pal.floor || '#b8a684';
    ctx.fillRect(px, py, w, w);
    ctx.fillStyle = '#8d8576'; ctx.beginPath(); ctx.ellipse(px + w / 2, py + w / 2 + 2, w / 2, w / 2 - 4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = pal.water || '#3d6e8f'; ctx.beginPath(); ctx.ellipse(px + w / 2, py + w / 2 + 6, w / 2 - 8, w / 3 - 8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#8d8576'; ctx.fillRect(px + w / 2 - 5, py + 10, 10, w / 2);
    ctx.fillStyle = pal.waterHi || '#7fb6d4';
    for (let i = 0; i < 5; i++) {
      const a = t * 2 + (i / 5) * Math.PI * 2;
      ctx.beginPath(); ctx.arc(px + w / 2 + Math.cos(a) * 16, py + w / 2 + Math.sin(a) * 8 + 2, 2.5, 0, Math.PI * 2); ctx.fill();
    }
  },

  statue(ctx, px, py, T, pal, t, opts = {}) {
    ctx.fillStyle = '#8d8576'; ctx.fillRect(px + 8, py + T - 14, T - 16, 12);
    ctx.fillStyle = opts.bronze ? '#6e5a30' : '#b9b1a0';
    ctx.fillRect(px + T / 2 - 6, py - 18, 12, 34);
    ctx.fillRect(px + T / 2 - 12, py - 8, 24, 7);
    ctx.beginPath(); ctx.arc(px + T / 2, py - 22, 7, 0, Math.PI * 2); ctx.fill();
  },

  duomo(ctx, px, py, T, pal) {
    const w = T * 7, h = T * 4;
    ctx.fillStyle = '#ece5d3'; ctx.fillRect(px, py + 18, w, h - 18);
    ctx.fillStyle = '#b0507a';
    ctx.beginPath(); ctx.arc(px + w / 2, py + 24, T * 1.6, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#ece5d3'; ctx.fillRect(px + w / 2 - 7, py - T - 6, 14, 26);
    ctx.fillStyle = '#b0507a'; ctx.beginPath(); ctx.arc(px + w / 2, py - T - 6, 9, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#3f7a52';
    for (let i = 0; i < 6; i++) ctx.fillRect(px + 10 + i * (w - 30) / 5, py + 30, 9, h - 56);
    ctx.fillStyle = '#3a2a16';
    ctx.beginPath(); ctx.moveTo(px + w / 2 - 13, py + h); ctx.lineTo(px + w / 2 - 13, py + h - 26);
    ctx.arc(px + w / 2, py + h - 26, 13, Math.PI, 0); ctx.lineTo(px + w / 2 + 13, py + h); ctx.closePath(); ctx.fill();
  },

  churchdoor(ctx, px, py, T, pal) {
    const w = T * 3, h = T * 3;
    ctx.fillStyle = pal.wallFace; ctx.fillRect(px, py, w, h);
    ctx.fillStyle = pal.wall; ctx.fillRect(px, py, w, 14);
    ctx.fillStyle = '#4a3520';
    ctx.beginPath(); ctx.moveTo(px + w / 2 - 22, py + h); ctx.lineTo(px + w / 2 - 22, py + 40);
    ctx.arc(px + w / 2, py + 40, 22, Math.PI, 0); ctx.lineTo(px + w / 2 + 22, py + h); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#2b1d10'; ctx.fillRect(px + w / 2 - 1.5, py + 30, 3, h - 30);
    // the famous paper
    ctx.fillStyle = '#f1e6c8'; ctx.fillRect(px + w / 2 + 4, py + 52, 13, 17);
    ctx.fillStyle = '#9a8c66';
    for (let i = 0; i < 4; i++) ctx.fillRect(px + w / 2 + 6, py + 55 + i * 3.5, 9, 1.4);
  },

  gate(ctx, px, py, T, pal) {
    const w = T * 5, h = T * 3;
    ctx.fillStyle = '#c8bfa4'; ctx.fillRect(px, py, w, 16);
    ctx.fillStyle = '#b3a88a'; ctx.fillRect(px + 4, py - 12, w - 8, 14);
    ctx.fillStyle = '#6e5a30'; ctx.fillRect(px + w / 2 - 16, py - 26, 32, 14);
    ctx.fillStyle = '#c8bfa4';
    for (let i = 0; i < 5; i++) ctx.fillRect(px + 8 + i * (w - 26) / 4, py + 16, 12, h - 16);
  },

  palace(ctx, px, py, T, pal) {
    const w = T * 9, h = T * 3;
    ctx.fillStyle = '#e3cf9e'; ctx.fillRect(px, py, w, h);
    ctx.fillStyle = '#54585e'; ctx.fillRect(px - 4, py - 14, w + 8, 16);
    ctx.fillStyle = '#caa84f'; ctx.fillRect(px, py + 2, w, 4);
    ctx.fillStyle = '#7fb6d4';
    for (let r = 0; r < 2; r++)
      for (let i = 0; i < 9; i++)
        ctx.fillRect(px + 8 + i * (w - 22) / 8, py + 14 + r * 38, 10, 24);
    ctx.fillStyle = '#caa84f'; ctx.fillRect(px + w / 2 - 12, py + h - 34, 24, 34);
  },

  ship(ctx, px, py, T, pal, t) {
    const sway = Math.sin(t * 1.2) * 2;
    ctx.save(); ctx.translate(0, sway);
    ctx.fillStyle = '#5a3c22';
    ctx.beginPath();
    ctx.moveTo(px, py + T * 2);
    ctx.lineTo(px + T * 5, py + T * 2);
    ctx.lineTo(px + T * 4.4, py + T * 3.1);
    ctx.lineTo(px + T * 0.8, py + T * 3.1);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#8a5a2e'; ctx.fillRect(px + T * 0.4, py + T * 1.7, T * 4.4, 8);
    ctx.fillStyle = '#3a2a16';
    ctx.fillRect(px + T * 1.4, py - T, 6, T * 3);
    ctx.fillRect(px + T * 3.2, py - T * 0.6, 6, T * 2.6);
    ctx.fillStyle = '#efe6c8';
    ctx.beginPath(); ctx.moveTo(px + T * 1.5, py - T * 0.9); ctx.lineTo(px + T * 2.9, py + T * 0.4); ctx.lineTo(px + T * 1.5, py + T * 0.9); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(px + T * 3.3, py - T * 0.5); ctx.lineTo(px + T * 4.4, py + T * 0.5); ctx.lineTo(px + T * 3.3, py + T); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#9c3b2a'; ctx.fillRect(px + T * 1.35, py - T - 8, 14, 8);
    ctx.restore();
  },

  factory(ctx, px, py, T, pal) {
    const w = T * 5, h = T * 3;
    ctx.fillStyle = '#7a4a3a'; ctx.fillRect(px, py, w, h);
    ctx.fillStyle = '#5d382c'; ctx.fillRect(px, py, w, 10);
    ctx.fillStyle = '#f2d24b';
    for (let r = 0; r < 2; r++)
      for (let i = 0; i < 5; i++)
        ctx.fillRect(px + 10 + i * (w - 28) / 4, py + 18 + r * 34, 9, 16);
    ctx.fillStyle = '#4d2e24';
    ctx.fillRect(px + T * 0.7, py - T * 1.4, 16, T * 1.5);
    ctx.fillRect(px + T * 3.6, py - T * 1.8, 16, T * 1.9);
    ctx.fillStyle = '#3a2a16'; ctx.fillRect(px + w / 2 - 11, py + h - 30, 22, 30);
  },

  press(ctx, px, py, T, pal) {
    ctx.fillStyle = '#5a3c22'; ctx.fillRect(px + 6, py + 10, T * 2 - 12, T - 14);
    ctx.fillStyle = '#3a2a16'; ctx.fillRect(px + T - 10, py - 14, 20, 30);
    ctx.fillStyle = '#8d8576'; ctx.fillRect(px + T - 5, py - 22, 10, 12);
    ctx.fillStyle = '#f1e6c8'; ctx.fillRect(px + 12, py + 14, 22, 14);
  },

  guillotine(ctx, px, py, T, pal) {
    ctx.fillStyle = '#4a3520'; ctx.fillRect(px, py + T * 2 - 10, T * 2, 14);
    ctx.fillStyle = '#3a2a16';
    ctx.fillRect(px + 10, py - T, 7, T * 3);
    ctx.fillRect(px + T * 2 - 17, py - T, 7, T * 3);
    ctx.fillRect(px + 10, py - T, T * 2 - 20, 7);
    ctx.fillStyle = '#b9c4cc';
    ctx.beginPath(); ctx.moveTo(px + 20, py - T + 12); ctx.lineTo(px + T * 2 - 20, py - T + 12); ctx.lineTo(px + T * 2 - 20, py - T + 26); ctx.closePath(); ctx.fill();
  },

  bastille(ctx, px, py, T, pal) {
    const w = T * 7, h = T * 3;
    ctx.fillStyle = '#6e6258'; ctx.fillRect(px, py, w, h);
    ctx.fillStyle = '#57493f';
    for (let i = 0; i < 4; i++) {
      const tx = px + i * (w - T) / 3;
      ctx.fillRect(tx, py - 16, T, h + 16);
      ctx.fillStyle = '#473b33';
      for (let m = 0; m < 3; m++) ctx.fillRect(tx + 4 + m * 14, py - 24, 9, 9);
      ctx.fillStyle = '#57493f';
    }
    ctx.fillStyle = '#241d14';
    for (let i = 0; i < 5; i++) ctx.fillRect(px + 14 + i * (w - 36) / 4, py + 20, 8, 14);
    ctx.fillStyle = '#2b1d10'; ctx.fillRect(px + w / 2 - 14, py + h - 36, 28, 36);
  },

  fireplace(ctx, px, py, T, pal, t) {
    ctx.fillStyle = '#8d8576'; ctx.fillRect(px, py, T * 2, T);
    ctx.fillStyle = '#241a12'; ctx.fillRect(px + 12, py + 14, T * 2 - 24, T - 18);
    const flick = Math.sin(t * 8) * 3;
    ctx.fillStyle = '#e8703a';
    ctx.beginPath(); ctx.ellipse(px + T, py + T - 12, 14, 10 + flick, 0, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#ffd76e';
    ctx.beginPath(); ctx.ellipse(px + T, py + T - 10, 7, 6 + flick / 2, 0, Math.PI, 0); ctx.fill();
  },

  cabinet(ctx, px, py, T, pal) {
    ctx.fillStyle = '#5a3c22'; ctx.fillRect(px, py - 10, T * 2, T + 10);
    ctx.fillStyle = '#3a2a16'; ctx.fillRect(px + 4, py - 6, T * 2 - 8, T - 2);
    ctx.fillStyle = '#caa84f';
    ctx.beginPath(); ctx.arc(px + 16, py + 10, 6, 0, Math.PI * 2); ctx.fill();   // orrery sun
    ctx.strokeStyle = '#caa84f'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(px + 16, py + 10, 11, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#9fd0c9'; ctx.fillRect(px + 38, py + 2, 10, 16);            // specimen jar
    ctx.fillStyle = '#e8d9ae'; ctx.fillRect(px + 58, py + 4, 18, 12);            // folio
  },

  watchtower(ctx, px, py, T, pal, t) {
    ctx.fillStyle = '#9aa0a6'; ctx.fillRect(px + 10, py - T * 2, T - 20, T * 3);
    ctx.fillStyle = '#54585e'; ctx.fillRect(px + 2, py - T * 2.6, T - 4, T * 0.8);
    ctx.fillStyle = Math.sin(t * 2) > 0 ? '#ffd76e' : '#d9c089';
    ctx.fillRect(px + 10, py - T * 2.45, T - 20, 9);
  },

  trabant(ctx, px, py, T) {
    ctx.fillStyle = '#bcd3cd';
    ctx.fillRect(px + 4, py + 14, T * 2 - 8, 20);
    ctx.fillRect(px + 16, py + 2, T * 2 - 32, 16);
    ctx.fillStyle = '#46b1e1'; ctx.fillRect(px + 20, py + 5, T * 2 - 40, 10);
    ctx.fillStyle = '#241d14';
    ctx.beginPath(); ctx.arc(px + 16, py + 36, 7, 0, Math.PI * 2); ctx.arc(px + T * 2 - 16, py + 36, 7, 0, Math.PI * 2); ctx.fill();
  },

  balloon(ctx, px, py, T, pal, t) {
    const fy = py + Math.sin(t * 0.9) * 5 - T * 1.4;
    ctx.strokeStyle = 'rgba(180,180,190,0.5)'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(px + T, py + T * 2); ctx.lineTo(px + T * 1.4, fy + 26); ctx.stroke();
    ctx.fillStyle = '#aab4be';
    ctx.beginPath(); ctx.ellipse(px + T * 1.4, fy, T * 1.2, T * 0.62, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#8e99a5';
    ctx.beginPath(); ctx.ellipse(px + T * 2.3, fy + 6, T * 0.4, T * 0.28, 0.6, 0, Math.PI * 2); ctx.fill();
  },

  loco(ctx, px, py, T) {
    ctx.fillStyle = '#27331e'; ctx.fillRect(px + 4, py + 6, T * 2.4, T - 16);
    ctx.fillStyle = '#1c1813'; ctx.fillRect(px + T * 2.1, py - 8, T * 0.8, T - 2);
    ctx.fillStyle = '#3a2a16'; ctx.fillRect(px + 12, py - 12, 12, 20);
    ctx.fillStyle = '#caa84f'; ctx.beginPath(); ctx.arc(px + T * 2.5, py + 18, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#241d14';
    [20, 48, 86].forEach((wx) => { ctx.beginPath(); ctx.arc(px + wx, py + T - 8, 9, 0, Math.PI * 2); ctx.fill(); });
  },

  stall(ctx, px, py, T, pal, t, opts = {}) {
    const c1 = opts.c1 || '#9c3b2a', c2 = opts.c2 || '#efe6c8';
    ctx.fillStyle = '#5a3c22'; ctx.fillRect(px + 4, py + 18, T * 2 - 8, T - 20);
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = i % 2 ? c1 : c2;
      ctx.fillRect(px + 2 + i * (T * 2 - 4) / 6, py - 4, (T * 2 - 4) / 6, 16);
    }
    ctx.fillStyle = opts.c3 || '#e8703a';
    for (let i = 0; i < 4; i++) ctx.beginPath(), ctx.arc(px + 14 + i * 16, py + 26, 5, 0, Math.PI * 2), ctx.fill();
  },

  lectern(ctx, px, py, T) {
    ctx.fillStyle = '#5a3c22'; ctx.fillRect(px + T / 2 - 4, py + 14, 8, T - 16);
    ctx.fillStyle = '#8a5a2e'; ctx.fillRect(px + 8, py + 4, T - 16, 14);
    ctx.fillStyle = '#f1e6c8'; ctx.fillRect(px + 11, py + 6, T - 22, 9);
  },

  checkpoint(ctx, px, py, T, pal, t, opts = {}) {
    ctx.fillStyle = '#d9d2c0'; ctx.fillRect(px, py + 8, 10, T - 8);
    ctx.fillStyle = '#d9d2c0'; ctx.fillRect(px + T * 3 - 10, py + 8, 10, T - 8);
    ctx.save();
    ctx.translate(px + 7, py + 14);
    ctx.rotate(opts.open ? -1.15 : 0);
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = i % 2 ? '#c8442e' : '#efe6c8';
      ctx.fillRect(i * (T * 3 - 18) / 6, 0, (T * 3 - 18) / 6, 8);
    }
    ctx.restore();
  },
};

// ---------------------------------------------------------------------------
// Calculus-era decors (Echoes of the Infinite).
// ---------------------------------------------------------------------------

Object.assign(DECOR, {
  // Greek temple facade: steps, four columns, pediment. ~5x3 tiles, drawn downward.
  temple(ctx, px, py, T, pal) {
    const w = T * 5, h = T * 3;
    ctx.fillStyle = '#cfc4a6'; ctx.fillRect(px - 6, py + h - 14, w + 12, 14);          // stylobate
    ctx.fillStyle = '#ddd2b4';
    for (let i = 0; i < 4; i++) {
      const cx = px + 14 + i * (w - 44) / 3;
      ctx.fillRect(cx, py + 26, 16, h - 40);
      ctx.fillStyle = '#c2b694';
      ctx.fillRect(cx + 3, py + 26, 3, h - 40); ctx.fillRect(cx + 10, py + 26, 3, h - 40);
      ctx.fillStyle = '#ddd2b4';
      ctx.fillRect(cx - 3, py + 22, 22, 6); ctx.fillRect(cx - 3, py + h - 18, 22, 6);
    }
    ctx.fillStyle = '#d6caa9'; ctx.fillRect(px - 4, py + 14, w + 8, 10);               // architrave
    ctx.fillStyle = '#cfc4a6';
    ctx.beginPath(); ctx.moveTo(px - 8, py + 14); ctx.lineTo(px + w / 2, py - 22); ctx.lineTo(px + w + 8, py + 14); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#b5a784';
    ctx.beginPath(); ctx.moveTo(px + 8, py + 12); ctx.lineTo(px + w / 2, py - 14); ctx.lineTo(px + w - 8, py + 12); ctx.closePath(); ctx.fill();
  },

  // Single marble column, optionally broken (opts.broken).
  column(ctx, px, py, T, pal, t, opts = {}) {
    const h = opts.broken ? T * 1.1 : T * 1.8;
    ctx.fillStyle = '#cfc4a6'; ctx.fillRect(px + 8, py + T - 10, T - 16, 8);
    ctx.fillStyle = '#ddd2b4'; ctx.fillRect(px + 14, py + T - h, T - 28, h - 10);
    ctx.fillStyle = '#c2b694';
    ctx.fillRect(px + 17, py + T - h, 3, h - 10); ctx.fillRect(px + T - 22, py + T - h, 3, h - 10);
    if (opts.broken) {
      ctx.fillStyle = '#ddd2b4';
      ctx.beginPath(); ctx.moveTo(px + 14, py + T - h); ctx.lineTo(px + 22, py + T - h - 8); ctx.lineTo(px + T - 20, py + T - h + 2); ctx.lineTo(px + T - 14, py + T - h); ctx.closePath(); ctx.fill();
    } else {
      ctx.fillStyle = '#cfc4a6'; ctx.fillRect(px + 10, py + T - h - 6, T - 20, 8);
    }
  },

  // Sundial on a pedestal — the first rate-of-change instrument.
  sundial(ctx, px, py, T, pal, t) {
    ctx.fillStyle = '#a89a78'; ctx.fillRect(px + T / 2 - 6, py + 14, 12, T - 18);
    ctx.fillStyle = '#cfc4a6';
    ctx.beginPath(); ctx.ellipse(px + T / 2, py + 14, 19, 9, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#8d8164'; ctx.lineWidth = 1.5;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(px + T / 2 + Math.cos(a) * 10, py + 14 + Math.sin(a) * 4.5);
      ctx.lineTo(px + T / 2 + Math.cos(a) * 16, py + 14 + Math.sin(a) * 7.5);
      ctx.stroke();
    }
    ctx.fillStyle = '#6e5a30';
    ctx.beginPath(); ctx.moveTo(px + T / 2, py + 14); ctx.lineTo(px + T / 2 + 10, py + 2); ctx.lineTo(px + T / 2 + 10, py + 14); ctx.closePath(); ctx.fill();
  },

  // Two-handled Greek jar.
  amphora(ctx, px, py, T) {
    ctx.fillStyle = '#9c5a32';
    ctx.beginPath(); ctx.ellipse(px + T / 2, py + T / 2 + 4, 10, 13, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(px + T / 2 - 4, py + T / 2 - 16, 8, 8);
    ctx.fillStyle = '#7a4426'; ctx.fillRect(px + T / 2 - 6, py + T / 2 - 18, 12, 4);
    ctx.strokeStyle = '#7a4426'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(px + T / 2 - 11, py + T / 2 - 6, 5, Math.PI * 0.4, Math.PI * 1.5); ctx.stroke();
    ctx.beginPath(); ctx.arc(px + T / 2 + 11, py + T / 2 - 6, 5, Math.PI * 1.5, Math.PI * 2.6); ctx.stroke();
    ctx.strokeStyle = '#3c2a18'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(px + T / 2 - 8, py + T / 2 + 2); ctx.lineTo(px + T / 2 + 8, py + T / 2 + 2); ctx.stroke();
  },

  // Newton's apple tree: 2x2 canopy, hanging apples, and one that falls on a loop.
  appletree(ctx, px, py, T, pal, t) {
    const cx = px + T, groundY = py + T * 2;
    ctx.fillStyle = pal.trunk || '#6b4a2a';
    ctx.fillRect(cx - 7, py + T * 0.9, 14, T * 1.1);
    ctx.fillRect(cx - 16, py + T * 1.05, 10, 6);
    ctx.fillStyle = pal.treeDark || '#467038';
    ctx.beginPath(); ctx.arc(cx, py + T * 0.62, T * 0.95, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = pal.tree || '#5d8a48';
    ctx.beginPath(); ctx.arc(cx - T * 0.42, py + T * 0.42, T * 0.62, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx + T * 0.45, py + T * 0.5, T * 0.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#c8442e';
    [[-0.55, 0.35], [0.1, 0.18], [0.55, 0.55], [-0.15, 0.72], [0.38, 0.86]].forEach(([ax, ay]) => {
      ctx.beginPath(); ctx.arc(cx + ax * T, py + ay * T, 3.4, 0, Math.PI * 2); ctx.fill();
    });
    // the famous falling apple: drop, bounce, vanish, regrow — gravity is a rate of change
    const cycle = (t % 3.2) / 3.2;
    if (cycle > 0.55) {
      const u = (cycle - 0.55) / 0.45;
      const fallY = py + T * 0.9 + u * u * (groundY - py - T * 0.98);
      ctx.beginPath(); ctx.arc(cx + T * 0.62, Math.min(fallY, groundY - 4), 3.4, 0, Math.PI * 2); ctx.fill();
    }
  },

  // Woolsthorpe-style limestone farmhouse, ~5x2.5 tiles.
  manor(ctx, px, py, T, pal) {
    const w = T * 5, h = T * 2.5;
    ctx.fillStyle = '#b9ac8c'; ctx.fillRect(px, py, w, h);
    ctx.fillStyle = '#9d9072'; ctx.fillRect(px, py, w, 8);
    ctx.fillStyle = '#4d443c'; ctx.fillRect(px - 5, py - 16, w + 10, 20);
    ctx.fillStyle = '#8d8164';
    ctx.fillRect(px + 14, py - 32, 11, 18); ctx.fillRect(px + w - 28, py - 32, 11, 18);
    ctx.fillStyle = '#5b4a32';
    for (let i = 0; i < 4; i++) {
      const wx = px + 14 + i * (w - 40) / 3;
      ctx.fillRect(wx, py + 18, 14, 20);
      ctx.fillStyle = '#e8dcb4'; ctx.fillRect(wx + 2, py + 20, 4, 7); ctx.fillRect(wx + 8, py + 20, 4, 7);
      ctx.fillRect(wx + 2, py + 29, 4, 7); ctx.fillRect(wx + 8, py + 29, 4, 7);
      ctx.fillStyle = '#5b4a32';
    }
    ctx.fillStyle = '#3a2a16'; ctx.fillRect(px + w / 2 - 10, py + h - 32, 20, 32);
    ctx.fillStyle = '#caa84f'; ctx.fillRect(px + w / 2 + 4, py + h - 18, 3, 3);
  },

  // Slate blackboard on legs with a chalk figure. opts.draw picks the figure:
  // 'tangent' | 'riemann' | 'slope' | 'area' | 'ftc' | default axes+curve.
  blackboard(ctx, px, py, T, pal, t, opts = {}) {
    const w = T * 2.4, h = T * 1.55;
    ctx.fillStyle = '#5a3c22';
    ctx.fillRect(px + 6, py + h, 6, T * 0.6); ctx.fillRect(px + w - 12, py + h, 6, T * 0.6);
    ctx.fillStyle = '#6b4a2a'; ctx.fillRect(px - 3, py - 3, w + 6, h + 6);
    ctx.fillStyle = '#222e28'; ctx.fillRect(px + 3, py + 3, w - 6, h - 12);
    ctx.fillStyle = '#8a5a2e'; ctx.fillRect(px + 3, py + h - 9, w - 6, 6);
    ctx.fillStyle = '#e8e4da'; ctx.fillRect(px + 8, py + h - 8, 9, 3);   // chalk stub
    const chalk = 'rgba(232,228,218,0.9)';
    ctx.strokeStyle = chalk; ctx.fillStyle = chalk; ctx.lineWidth = 1.6;
    const x0 = px + 12, y0 = py + h - 20, ww = w - 30, hh = h - 34;
    const fy = (u) => y0 - hh * (0.15 + 0.75 * u * u);                   // a chalk parabola
    switch (opts.draw) {
      case 'tangent': {
        ctx.beginPath();
        for (let i = 0; i <= 20; i++) { const u = i / 20; const X = x0 + u * ww; (i ? ctx.lineTo : ctx.moveTo).call(ctx, X, fy(u)); }
        ctx.stroke();
        const ut = 0.55, Xt = x0 + ut * ww, Yt = fy(ut), m = (fy(0.6) - fy(0.5)) / (0.1 * ww);
        ctx.beginPath(); ctx.moveTo(Xt - ww * 0.3, Yt - m * ww * -0.3); ctx.lineTo(Xt + ww * 0.34, Yt + m * ww * 0.34); ctx.stroke();
        ctx.beginPath(); ctx.arc(Xt, Yt, 2.4, 0, Math.PI * 2); ctx.fill();
        break;
      }
      case 'riemann': {
        for (let i = 0; i < 6; i++) {
          const u = i / 6, X = x0 + u * ww, bw = ww / 6;
          ctx.strokeRect(X, fy(u + 1 / 12), bw, y0 - fy(u + 1 / 12));
        }
        ctx.beginPath();
        for (let i = 0; i <= 20; i++) { const u = i / 20; (i ? ctx.lineTo : ctx.moveTo).call(ctx, x0 + u * ww, fy(u)); }
        ctx.stroke();
        break;
      }
      case 'slope': {
        for (let r = 0; r < 3; r++)
          for (let c = 0; c < 5; c++) {
            const X = x0 + 6 + c * (ww - 12) / 4, Y = y0 - 6 - r * (hh - 6) / 2;
            const ang = Math.atan((c - 2) * 0.55);
            ctx.beginPath();
            ctx.moveTo(X - Math.cos(ang) * 5, Y + Math.sin(ang) * 5);
            ctx.lineTo(X + Math.cos(ang) * 5, Y - Math.sin(ang) * 5);
            ctx.stroke();
          }
        break;
      }
      case 'area': {
        ctx.beginPath();
        for (let i = 0; i <= 20; i++) { const u = i / 20; (i ? ctx.lineTo : ctx.moveTo).call(ctx, x0 + u * ww, fy(u)); }
        ctx.stroke();
        ctx.beginPath();
        for (let i = 0; i <= 20; i++) { const u = i / 20; const Y = y0 - hh * (0.55 - 0.35 * (u - 0.5) * (u - 0.5) * 4); (i ? ctx.lineTo : ctx.moveTo).call(ctx, x0 + u * ww, Y); }
        ctx.stroke();
        ctx.lineWidth = 1;
        for (let i = 1; i < 8; i++) {
          const u = 0.15 + i * 0.09, X = x0 + u * ww;
          const yTop = y0 - hh * (0.55 - 0.35 * (u - 0.5) * (u - 0.5) * 4);
          ctx.beginPath(); ctx.moveTo(X, fy(u)); ctx.lineTo(X, yTop); ctx.stroke();
        }
        break;
      }
      case 'ftc': {
        ctx.font = `${Math.round(T * 0.5)}px Georgia`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('∫ f′ = Δf', px + w / 2, py + h / 2 - 6);
        break;
      }
      default: {
        ctx.beginPath(); ctx.moveTo(x0, y0 - hh); ctx.lineTo(x0, y0); ctx.lineTo(x0 + ww, y0); ctx.stroke();
        ctx.beginPath();
        for (let i = 0; i <= 20; i++) { const u = i / 20; (i ? ctx.lineTo : ctx.moveTo).call(ctx, x0 + u * ww, fy(u)); }
        ctx.stroke();
      }
    }
  },

  // Brass telescope on a tripod, aimed at the heavens.
  telescope(ctx, px, py, T) {
    ctx.strokeStyle = '#5a3c22'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(px + T / 2, py + T * 0.55); ctx.lineTo(px + 10, py + T * 1.4); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(px + T / 2, py + T * 0.55); ctx.lineTo(px + T - 10, py + T * 1.4); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(px + T / 2, py + T * 0.55); ctx.lineTo(px + T / 2, py + T * 1.45); ctx.stroke();
    ctx.save();
    ctx.translate(px + T / 2, py + T * 0.5); ctx.rotate(-0.62);
    ctx.fillStyle = '#8a6b2e'; ctx.fillRect(-8, -7, T * 1.15, 14);
    ctx.fillStyle = '#caa84f'; ctx.fillRect(T * 0.78, -8, 10, 16); ctx.fillRect(-12, -5, 8, 10);
    ctx.restore();
  },

  // The Leaning Tower, ~1.5x4 tiles, tilted as advertised.
  leaningtower(ctx, px, py, T) {
    ctx.save();
    ctx.translate(px + T * 0.75, py + T * 4);
    ctx.rotate(-0.09);
    const w = T * 1.5;
    ctx.fillStyle = '#e3dac2';
    ctx.fillRect(-w / 2, -T * 4, w, T * 4);
    ctx.fillStyle = '#cfc4a6';
    for (let r = 0; r < 6; r++) {
      ctx.fillRect(-w / 2, -T * 4 + 10 + r * (T * 4 - 20) / 6, w, 5);
      ctx.fillStyle = '#b5a784';
      for (let c = 0; c < 4; c++) ctx.fillRect(-w / 2 + 6 + c * (w - 16) / 4, -T * 4 + 18 + r * (T * 4 - 20) / 6, 5, 9);
      ctx.fillStyle = '#cfc4a6';
    }
    ctx.fillStyle = '#e3dac2'; ctx.fillRect(-w / 2 + 6, -T * 4 - 14, w - 12, 16);
    ctx.restore();
  },

  // Swinging pendulum on a bracket — Galileo timed one with his pulse.
  pendulum(ctx, px, py, T, pal, t) {
    const ox = px + T / 2, oy = py + 6;
    ctx.fillStyle = '#5a3c22'; ctx.fillRect(px + T / 2 - 3, py, 26, 5); ctx.fillRect(px + T / 2 + 20, py, 4, 10);
    const a = Math.sin(t * 1.9) * 0.52;
    const L = T * 1.5;
    const bx = ox + Math.sin(a) * L, by = oy + Math.cos(a) * L;
    ctx.strokeStyle = '#d9c089'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(bx, by); ctx.stroke();
    ctx.fillStyle = '#caa84f';
    ctx.beginPath(); ctx.arc(bx, by, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.beginPath(); ctx.arc(bx - 2, by - 2, 2.4, 0, Math.PI * 2); ctx.fill();
  },

  // Galileo's inclined plane with a ball accelerating down it (s ∝ t²).
  ramp(ctx, px, py, T, pal, t) {
    const w = T * 3, h = T * 1.3;
    ctx.fillStyle = '#8a5a2e';
    ctx.beginPath(); ctx.moveTo(px, py + 6); ctx.lineTo(px + w, py + h); ctx.lineTo(px, py + h); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#6b4a2a'; ctx.fillRect(px, py + h - 3, w, 6);
    ctx.strokeStyle = '#e8dcb4'; ctx.lineWidth = 1.2;
    for (let i = 1; i < 5; i++) {
      const u = (i * i) / 25;   // Galileo's odd-number spacing
      const X = px + u * (w - 14), Y = py + 6 + u * (h - 14);
      ctx.beginPath(); ctx.moveTo(X, Y + 6); ctx.lineTo(X + 4, Y + 12); ctx.stroke();
    }
    const u = ((t % 2.6) / 2.6) ** 2;
    const bx = px + 8 + u * (w - 22), by = py + 8 + u * (h - 20);
    ctx.fillStyle = '#54585e';
    ctx.beginPath(); ctx.arc(bx, by, 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.3)';
    ctx.beginPath(); ctx.arc(bx - 2, by - 2, 2, 0, Math.PI * 2); ctx.fill();
  },

  // Meshed clockwork gears, counter-rotating — composition made brass.
  gearworks(ctx, px, py, T, pal, t) {
    const drawGear = (cx, cy, r, ang, color) => {
      ctx.fillStyle = color;
      for (let i = 0; i < 8; i++) {
        const a = ang + (i / 8) * Math.PI * 2;
        ctx.save(); ctx.translate(cx + Math.cos(a) * r, cy + Math.sin(a) * r); ctx.rotate(a);
        ctx.fillRect(-3, -4, 7, 8); ctx.restore();
      }
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#3a2a16'; ctx.beginPath(); ctx.arc(cx, cy, r * 0.32, 0, Math.PI * 2); ctx.fill();
    };
    const r1 = T * 0.42, r2 = T * 0.3;
    drawGear(px + T * 0.55, py + T * 0.6, r1, t * 0.9, '#caa84f');
    drawGear(px + T * 0.55 + r1 + r2 + 5, py + T * 0.6, r2, -t * 0.9 * (r1 / r2) + 0.25, '#a8842e');
  },

  // Stacked wine barrels — Kepler's favorite solids of revolution.
  barrels(ctx, px, py, T, pal) {
    const barrel = (bx, by, rx, ry) => {
      ctx.fillStyle = '#8a5a2e';
      ctx.beginPath(); ctx.ellipse(bx, by, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#a8743a';
      ctx.beginPath(); ctx.ellipse(bx, by, rx * 0.72, ry * 0.72, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#6b4a2a';
      ctx.beginPath(); ctx.ellipse(bx, by, rx * 0.3, ry * 0.3, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#54585e'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(bx, by, rx * 0.88, ry * 0.88, 0, 0, Math.PI * 2); ctx.stroke();
    };
    barrel(px + 14, py + T - 14, 13, 13);
    barrel(px + 41, py + T - 14, 13, 13);
    barrel(px + 27, py + T - 36, 13, 13);
    // one standing barrel beside the stack
    ctx.fillStyle = '#8a5a2e'; ctx.fillRect(px + T + 8, py + T - 34, 24, 34);
    ctx.fillStyle = '#a8743a'; ctx.beginPath(); ctx.ellipse(px + T + 20, py + T - 34, 12, 5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#54585e'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(px + T + 8, py + T - 22); ctx.lineTo(px + T + 32, py + T - 22); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(px + T + 8, py + T - 12); ctx.lineTo(px + T + 32, py + T - 12); ctx.stroke();
  },

  // Little stone bridge arching over a canal, ~3 tiles wide.
  bridge(ctx, px, py, T, pal) {
    const w = T * 3;
    ctx.fillStyle = '#8d8576';
    ctx.beginPath(); ctx.moveTo(px, py + T); ctx.quadraticCurveTo(px + w / 2, py - T * 0.55, px + w, py + T); ctx.lineTo(px + w, py + T - 8); ctx.quadraticCurveTo(px + w / 2, py - T * 0.75, px, py + T - 8); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#a39b8a';
    ctx.beginPath(); ctx.moveTo(px, py + T - 8); ctx.quadraticCurveTo(px + w / 2, py - T * 0.75, px + w, py + T - 8); ctx.lineTo(px + w, py + T - 20); ctx.quadraticCurveTo(px + w / 2, py - T * 1.0, px, py + T - 20); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#6e6258'; ctx.lineWidth = 2;
    for (let i = 1; i < 6; i++) {
      const u = i / 6, X = px + u * w, Y = py + T - 20 - Math.sin(u * Math.PI) * T * 0.62;
      ctx.beginPath(); ctx.moveTo(X, Y); ctx.lineTo(X, Y + 10); ctx.stroke();
    }
  },

  // Academic hall: pale stone, arched door, clock gable. ~7x3 tiles.
  hall(ctx, px, py, T, pal, t, opts = {}) {
    const w = T * 7, h = T * 3;
    ctx.fillStyle = opts.tint || '#d9cdb0'; ctx.fillRect(px, py, w, h);
    ctx.fillStyle = '#54585e'; ctx.fillRect(px - 4, py - 12, w + 8, 16);
    ctx.fillStyle = '#b9ac8c'; ctx.fillRect(px, py + 6, w, 4);
    ctx.fillStyle = '#5b4a32';
    for (let r = 0; r < 2; r++)
      for (let i = 0; i < 7; i++) {
        const wx = px + 10 + i * (w - 30) / 6;
        ctx.fillRect(wx, py + 16 + r * 36, 12, 22);
        ctx.fillStyle = '#e8dcb4'; ctx.fillRect(wx + 2, py + 18 + r * 36, 8, 8);
        ctx.fillStyle = '#5b4a32';
      }
    // gable + clock
    ctx.fillStyle = opts.tint || '#d9cdb0';
    ctx.beginPath(); ctx.moveTo(px + w / 2 - 30, py - 12); ctx.lineTo(px + w / 2, py - 40); ctx.lineTo(px + w / 2 + 30, py - 12); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#f1e6c8'; ctx.beginPath(); ctx.arc(px + w / 2, py - 18, 9, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#3a2a16'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(px + w / 2, py - 18); ctx.lineTo(px + w / 2, py - 25); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(px + w / 2, py - 18); ctx.lineTo(px + w / 2 + 5, py - 16); ctx.stroke();
    // arched door
    ctx.fillStyle = '#3a2a16';
    ctx.beginPath(); ctx.moveTo(px + w / 2 - 13, py + h); ctx.lineTo(px + w / 2 - 13, py + h - 26);
    ctx.arc(px + w / 2, py + h - 26, 13, Math.PI, 0); ctx.lineTo(px + w / 2 + 13, py + h); ctx.closePath(); ctx.fill();
  },

  // A patch of current arrows on water — a slope field you can skate on.
  flowarrows(ctx, px, py, T, pal, t) {
    ctx.strokeStyle = pal.waterHi || '#a3cade'; ctx.lineWidth = 1.8;
    for (let r = 0; r < 2; r++)
      for (let c = 0; c < 3; c++) {
        const X = px + 10 + c * T * 0.85, Y = py + 14 + r * T * 0.6;
        const ang = Math.atan((c - 1) * 0.5) - 0.12 * (r ? -1 : 1);
        const dx = Math.cos(ang) * 9, dy = Math.sin(ang) * 9;
        ctx.beginPath(); ctx.moveTo(X - dx, Y - dy); ctx.lineTo(X + dx, Y + dy); ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(X + dx, Y + dy);
        ctx.lineTo(X + dx - Math.cos(ang - 0.5) * 4.5, Y + dy - Math.sin(ang - 0.5) * 4.5);
        ctx.moveTo(X + dx, Y + dy);
        ctx.lineTo(X + dx - Math.cos(ang + 0.5) * 4.5, Y + dy - Math.sin(ang + 0.5) * 4.5);
        ctx.stroke();
      }
  },
});

export function drawDecor(ctx, d, px, py, T, pal, t) {
  const fn = DECOR[d.type];
  if (fn) fn(ctx, px, py, T, pal, t, d);
}
