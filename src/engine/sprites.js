// Procedural character + object sprites. Everything is drawn from rects so the
// whole cast shares one cohesive blocky style with zero image assets.
//
// Character spec:
// { skin, hair, hairStyle: short|long|bald|tonsure|bun, beard: none|short|long|mustache|mutton,
//   robe, robe2, trim, hat: none|cap|feathercap|beret|hood|wig|tricorne|bonnet|mobcap|tophat|
//        flatcap|pickelhaube|brodie|peaked|headscarf|sailor|crown,
//   hatColor, hatColor2, dress: bool, item: none|book|scroll|basket|cane|notebook|halberd|lantern|satchel }

const U = 3; // pixels per sprite unit at scale 1 (sprite grid is 12 x 16 units)

function r(ctx, sx, sy, x, y, w, h, color, s) {
  ctx.fillStyle = color;
  ctx.fillRect(sx + x * U * s, sy + y * U * s, w * U * s, h * U * s);
}

export function drawCharacter(ctx, cx, feetY, spec, t, { scale = 1, bobPhase = 0, flip = false } = {}) {
  const s = scale;
  const W = 12 * U * s, H = 16 * U * s;
  const sx0 = cx - W / 2, sy0 = feetY - H;
  const bob = spec.still ? 0 : Math.round(Math.sin(t * 2.6 + bobPhase) + 0.5) * s;

  ctx.save();
  if (flip) { ctx.translate(cx, 0); ctx.scale(-1, 1); ctx.translate(-cx, 0); }

  // shadow
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.beginPath();
  ctx.ellipse(cx, feetY - 1 * s, 5.4 * U * s, 1.6 * U * s, 0, 0, Math.PI * 2);
  ctx.fill();

  const sx = sx0, sy = sy0 + bob;
  const robe2 = spec.robe2 || spec.robe;

  // legs / lower
  if (spec.dress) {
    r(ctx, sx, sy, 3, 10, 6, 5, robe2, s);
    r(ctx, sx, sy, 2.4, 12, 7.2, 3, robe2, s);
  } else {
    r(ctx, sx, sy, 4, 12, 1.7, 3.4, robe2, s);
    r(ctx, sx, sy, 6.3, 12, 1.7, 3.4, robe2, s);
  }
  // boots
  r(ctx, sx, sy, 3.8, 14.8, 2, 1.2, '#2b2118', s);
  r(ctx, sx, sy, 6.2, 14.8, 2, 1.2, '#2b2118', s);

  // torso
  r(ctx, sx, sy, 3, 6, 6, 6.4, spec.robe, s);
  if (spec.trim) {
    r(ctx, sx, sy, 5.6, 6, 0.8, 6.4, spec.trim, s);   // sash
    r(ctx, sx, sy, 3, 6, 6, 0.7, spec.trim, s);       // collar
  }
  // arms
  r(ctx, sx, sy, 1.9, 6.4, 1.2, 4.6, spec.robe, s);
  r(ctx, sx, sy, 8.9, 6.4, 1.2, 4.6, spec.robe, s);
  r(ctx, sx, sy, 1.9, 10.6, 1.2, 1, spec.skin, s);
  r(ctx, sx, sy, 8.9, 10.6, 1.2, 1, spec.skin, s);

  // held item (drawn at right hand)
  drawHeld(ctx, sx, sy, spec, s);

  // head
  r(ctx, sx, sy, 3.6, 1.2, 4.8, 4.8, spec.skin, s);
  // hair behind / styles
  const hair = spec.hair || '#3a2a1a';
  if (spec.hairStyle === 'long') r(ctx, sx, sy, 3.2, 2, 5.6, 4.6, hair, s);
  if (spec.hairStyle === 'bun') r(ctx, sx, sy, 7.9, 0.8, 1.6, 1.6, hair, s);
  if (spec.hairStyle === 'long') r(ctx, sx, sy, 3.6, 1.2, 4.8, 4.4, spec.skin, s); // re-cut face
  // face
  r(ctx, sx, sy, 4.6, 3.2, 0.9, 1, '#241a12', s);
  r(ctx, sx, sy, 6.5, 3.2, 0.9, 1, '#241a12', s);
  if (spec.blush) { r(ctx, sx, sy, 4.2, 4.4, 1, 0.6, 'rgba(200,90,80,0.5)', s); r(ctx, sx, sy, 6.8, 4.4, 1, 0.6, 'rgba(200,90,80,0.5)', s); }
  // fringe
  if (spec.hairStyle !== 'bald' && spec.hairStyle !== 'tonsure') r(ctx, sx, sy, 3.6, 1.2, 4.8, 1.1, hair, s);
  if (spec.hairStyle === 'tonsure') { r(ctx, sx, sy, 3.4, 1.6, 1, 2.6, hair, s); r(ctx, sx, sy, 7.6, 1.6, 1, 2.6, hair, s); }
  // beard
  if (spec.beard === 'short') r(ctx, sx, sy, 4, 5, 4, 1.2, hair, s);
  if (spec.beard === 'long') { r(ctx, sx, sy, 4, 5, 4, 1.1, hair, s); r(ctx, sx, sy, 4.6, 5.8, 2.8, 2.4, hair, s); }
  if (spec.beard === 'mustache') r(ctx, sx, sy, 4.5, 4.7, 3, 0.7, hair, s);
  if (spec.beard === 'mutton') { r(ctx, sx, sy, 3.5, 3.4, 1.2, 2.4, hair, s); r(ctx, sx, sy, 7.3, 3.4, 1.2, 2.4, hair, s); }

  drawHat(ctx, sx, sy, spec, s);
  ctx.restore();
}

function drawHeld(ctx, sx, sy, spec, s) {
  const hx = 9.4, hy = 9.6;
  switch (spec.item) {
    case 'book':    r(ctx, sx, sy, hx - 0.4, hy, 2, 1.6, '#7a2c1e', s); r(ctx, sx, sy, hx - 0.2, hy + 0.2, 1.6, 1.2, '#e8dcbc', s); break;
    case 'notebook':r(ctx, sx, sy, hx - 0.4, hy, 1.8, 1.5, '#33506b', s); break;
    case 'scroll':  r(ctx, sx, sy, hx - 0.6, hy + 0.2, 2.4, 1, '#e8dcbc', s); r(ctx, sx, sy, hx - 0.6, hy + 0.2, 0.5, 1, '#c9b88a', s); break;
    case 'basket':  r(ctx, sx, sy, hx - 0.4, hy + 0.4, 2.2, 1.4, '#9a6b35', s); r(ctx, sx, sy, hx - 0.1, hy + 0.7, 1.6, 0.5, '#c2a25c', s); break;
    case 'cane':    r(ctx, sx, sy, hx + 0.4, hy - 1.6, 0.5, 5.6, '#5a3c22', s); break;
    case 'halberd': r(ctx, sx, sy, hx + 0.5, hy - 7.5, 0.5, 12, '#6b4a2a', s); r(ctx, sx, sy, hx - 0.1, hy - 8.4, 1.8, 1.6, '#b9c4cc', s); break;
    case 'lantern': r(ctx, sx, sy, hx, hy + 0.2, 1.4, 1.7, '#3c3325', s); r(ctx, sx, sy, hx + 0.3, hy + 0.6, 0.8, 0.9, '#ffd76e', s); break;
    case 'candle':  r(ctx, sx, sy, hx + 0.2, hy - 0.4, 0.7, 1.8, '#efe6c8', s); r(ctx, sx, sy, hx + 0.25, hy - 1.1, 0.6, 0.7, '#ffb94e', s); break;
    case 'satchel':
      ctx.save();
      ctx.strokeStyle = '#6b4a2a'; ctx.lineWidth = 0.8 * U * s;
      ctx.beginPath();
      ctx.moveTo(sx + 3.4 * U * s, sy + 6.4 * U * s);
      ctx.lineTo(sx + 8.8 * U * s, sy + 11 * U * s);
      ctx.stroke(); ctx.restore();
      r(ctx, sx, sy, 8, 10.6, 2.6, 2.2, '#8a5a2e', s);
      r(ctx, sx, sy, 8, 10.6, 2.6, 0.8, '#6b4a2a', s);
      break;
  }
}

function drawHat(ctx, sx, sy, spec, s) {
  const hc = spec.hatColor || '#7a1f1f';
  const hc2 = spec.hatColor2 || '#caa84f';
  switch (spec.hat) {
    case 'cap':        r(ctx, sx, sy, 3.3, 0.4, 5.4, 1.6, hc, s); break;
    case 'feathercap': r(ctx, sx, sy, 3.3, 0.4, 5.4, 1.6, hc, s); r(ctx, sx, sy, 8.2, -1.2, 0.8, 2.2, hc2, s); break;
    case 'beret':      r(ctx, sx, sy, 2.9, 0.3, 5.4, 1.5, hc, s); r(ctx, sx, sy, 5.4, -0.3, 1, 0.8, hc, s); break;
    case 'hood': {
      r(ctx, sx, sy, 3, 0.2, 6, 2.2, hc, s);
      r(ctx, sx, sy, 2.8, 0.6, 1.2, 5.4, hc, s);
      r(ctx, sx, sy, 8, 0.6, 1.2, 5.4, hc, s);
      break;
    }
    case 'wig': {
      r(ctx, sx, sy, 2.6, 0.2, 6.8, 1.8, '#ece7df', s);
      r(ctx, sx, sy, 2.4, 1, 1.5, 5.8, '#ece7df', s);
      r(ctx, sx, sy, 8.1, 1, 1.5, 5.8, '#ece7df', s);
      break;
    }
    case 'tricorne': {
      r(ctx, sx, sy, 2.5, 1, 7, 0.9, '#241d14', s);
      r(ctx, sx, sy, 3.7, 0.1, 4.6, 1.2, '#241d14', s);
      break;
    }
    case 'bonnet': {
      r(ctx, sx, sy, 3.1, -0.2, 5.8, 2.4, hc, s);
      r(ctx, sx, sy, 3.1, 1.9, 0.9, 2.6, hc, s);
      r(ctx, sx, sy, 8, 1.9, 0.9, 2.6, hc, s);
      break;
    }
    case 'mobcap':     r(ctx, sx, sy, 3.1, -0.3, 5.8, 2, '#f2ecdc', s); r(ctx, sx, sy, 3.1, 1.4, 5.8, 0.5, hc, s); break;
    case 'tophat': {
      r(ctx, sx, sy, 2.9, 1.1, 6.2, 0.7, '#1c1813', s);
      r(ctx, sx, sy, 3.9, -2.2, 4.2, 3.4, '#1c1813', s);
      r(ctx, sx, sy, 3.9, 0.4, 4.2, 0.6, hc2, s);
      break;
    }
    case 'flatcap':    r(ctx, sx, sy, 3.2, 0.5, 5.6, 1.2, hc, s); r(ctx, sx, sy, 7.6, 1.4, 1.6, 0.5, hc, s); break;
    case 'pickelhaube':r(ctx, sx, sy, 3.4, 0.2, 5.2, 1.8, '#2e2a24', s); r(ctx, sx, sy, 5.7, -1.4, 0.6, 1.7, hc2, s); break;
    case 'brodie':     r(ctx, sx, sy, 2.7, 0.8, 6.6, 0.8, '#5d6353', s); r(ctx, sx, sy, 3.7, -0.2, 4.6, 1.3, '#5d6353', s); break;
    case 'peaked':     r(ctx, sx, sy, 3.3, 0.3, 5.4, 1.4, hc, s); r(ctx, sx, sy, 3.3, 1.5, 5.8, 0.5, '#1c1813', s); break;
    case 'headscarf':  r(ctx, sx, sy, 3.2, 0.2, 5.6, 1.8, hc, s); r(ctx, sx, sy, 7.9, 1.6, 1, 1.6, hc, s); break;
    case 'sailor':     r(ctx, sx, sy, 3.3, 0.5, 5.4, 1.3, hc, s); break;
    case 'crown': {
      r(ctx, sx, sy, 3.6, 0.2, 4.8, 1.2, hc2, s);
      [4, 5.7, 7.4].forEach((x) => r(ctx, sx, sy, x, -0.8, 0.8, 1.2, hc2, s));
      break;
    }
  }
}

// Portrait for the dialogue panel: medallion + zoomed head/torso.
export function drawPortrait(canvas, spec, accent = '#caa84f') {
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#221a10';
  ctx.beginPath(); ctx.arc(w / 2, h / 2, w / 2 - 2, 0, Math.PI * 2); ctx.fill();
  ctx.save();
  ctx.beginPath(); ctx.arc(w / 2, h / 2, w / 2 - 5, 0, Math.PI * 2); ctx.clip();
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, '#4a3b22'); grad.addColorStop(1, '#221a10');
  ctx.fillStyle = grad; ctx.fillRect(0, 0, w, h);
  drawCharacter(ctx, w / 2, h + 46, { ...spec, still: true }, 0, { scale: 2.6 });
  ctx.restore();
  ctx.strokeStyle = accent; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(w / 2, h / 2, w / 2 - 3.5, 0, Math.PI * 2); ctx.stroke();
}

// Floating artifact icons on a little pedestal.
export function drawObjectIcon(ctx, kind, cx, cy, t, accent = '#ffd76e') {
  const bob = Math.sin(t * 2.2 + cx) * 2.5;
  ctx.save();
  // pedestal
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.beginPath(); ctx.ellipse(cx, cy + 14, 12, 4, 0, 0, Math.PI * 2); ctx.fill();
  ctx.translate(cx, cy + bob);
  // glow
  const g = ctx.createRadialGradient(0, 0, 2, 0, 0, 18);
  g.addColorStop(0, 'rgba(255,220,120,0.5)'); g.addColorStop(1, 'rgba(255,220,120,0)');
  ctx.fillStyle = g; ctx.fillRect(-18, -18, 36, 36);
  ctx.fillStyle = accent;
  ctx.strokeStyle = 'rgba(40,28,10,0.85)'; ctx.lineWidth = 1.5;
  switch (kind) {
    case 'book':   ctx.fillStyle = '#9c3b2a'; ctx.fillRect(-8, -6, 16, 12); ctx.fillStyle = '#f1e6c8'; ctx.fillRect(-6, -4, 12, 8); break;
    case 'scroll': ctx.fillStyle = '#f1e6c8'; ctx.fillRect(-9, -5, 18, 10); ctx.fillStyle = '#caa84f'; ctx.fillRect(-9, -5, 3, 10); ctx.fillRect(6, -5, 3, 10); break;
    case 'coin':   ctx.beginPath(); ctx.arc(0, 0, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); break;
    case 'gear': {
      ctx.beginPath(); ctx.arc(0, 0, 7, 0, Math.PI * 2); ctx.fill();
      for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; ctx.fillRect(Math.cos(a) * 8 - 1.5, Math.sin(a) * 8 - 1.5, 3, 3); }
      break;
    }
    case 'star': {
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const rr = i % 2 ? 4 : 10, a = (i / 8) * Math.PI * 2 - Math.PI / 2;
        ctx[i ? 'lineTo' : 'moveTo'](Math.cos(a) * rr, Math.sin(a) * rr);
      }
      ctx.closePath(); ctx.fill();
      break;
    }
    case 'flask':  ctx.fillStyle = '#9fd0c9'; ctx.beginPath(); ctx.moveTo(-3, -8); ctx.lineTo(3, -8); ctx.lineTo(3, -2); ctx.lineTo(8, 8); ctx.lineTo(-8, 8); ctx.lineTo(-3, -2); ctx.closePath(); ctx.fill(); break;
    case 'map':    ctx.fillStyle = '#e8d9ae'; ctx.fillRect(-9, -6, 18, 12); ctx.strokeStyle = '#8a5a2e'; ctx.beginPath(); ctx.moveTo(-6, 3); ctx.lineTo(-1, -3); ctx.lineTo(4, 2); ctx.stroke(); break;
    case 'key':    ctx.beginPath(); ctx.arc(-4, 0, 4, 0, Math.PI * 2); ctx.fill(); ctx.fillRect(-1, -1.5, 10, 3); ctx.fillRect(6, 1, 2, 4); break;
    case 'bread':  ctx.fillStyle = '#c98c4a'; ctx.beginPath(); ctx.ellipse(0, 0, 9, 5.5, 0, 0, Math.PI * 2); ctx.fill(); break;
    case 'candle': ctx.fillStyle = '#efe6c8'; ctx.fillRect(-2.5, -6, 5, 13); ctx.fillStyle = '#ffb94e'; ctx.beginPath(); ctx.ellipse(0, -9, 2.5, 4 + Math.sin(t * 9) * 0.7, 0, 0, Math.PI * 2); ctx.fill(); break;
    case 'wall':   ctx.fillStyle = '#9aa0a6'; ctx.fillRect(-8, -7, 16, 14); ctx.fillStyle = '#e0529c'; ctx.fillRect(-8, -7, 16, 4); ctx.fillStyle = '#46b1e1'; ctx.fillRect(-4, -3, 9, 3); break;
    case 'ticket': ctx.fillStyle = '#e8d9ae'; ctx.fillRect(-10, -5, 20, 10); ctx.strokeStyle = '#8a5a2e'; ctx.strokeRect(-7, -2.5, 14, 5); break;
    case 'bolt':   ctx.fillStyle = '#f2d24b'; ctx.beginPath(); ctx.moveTo(3, -11); ctx.lineTo(-6, 2); ctx.lineTo(-1, 2); ctx.lineTo(-3, 11); ctx.lineTo(6, -2); ctx.lineTo(1, -2); ctx.closePath(); ctx.fill(); ctx.stroke(); break;
    case 'puzzle': ctx.fillStyle = '#7fb6d4'; ctx.fillRect(-9, -7, 9, 9); ctx.fillRect(0, -2, 9, 9); ctx.strokeRect(-9, -7, 9, 9); ctx.strokeRect(0, -2, 9, 9); ctx.fillStyle = '#f2d24b'; ctx.fillRect(-3, -4, 6, 6); break;
    case 'ruler': {
      ctx.strokeStyle = '#e8e4da'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-9, 5); ctx.quadraticCurveTo(0, -12, 9, 2); ctx.stroke();
      ctx.strokeStyle = '#ffd76e';
      ctx.beginPath(); ctx.moveTo(-9, -6); ctx.lineTo(9, 6); ctx.stroke();
      ctx.fillStyle = '#e0529c'; ctx.beginPath(); ctx.arc(0, -1, 3, 0, Math.PI * 2); ctx.fill();
      break;
    }
    default:       ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(7, 0); ctx.lineTo(0, 10); ctx.lineTo(-7, 0); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}
