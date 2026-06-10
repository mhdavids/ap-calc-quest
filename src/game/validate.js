// Data validator — runs in the browser (debug) and under Node (tools/validate.mjs).
// Catches the bugs hand-authored content actually produces: ragged maps, NPCs
// stuck in walls, objectives no flag can ever satisfy, dangling codex ids.

import { CHAPTERS, CODEX_INDEX } from '../data/index.js';
import { SOLID, DEFAULT_LEGEND, DECOR } from '../engine/tiles.js';

const STEP_KEYS = new Set(['who', 'say', 'ask', 'options', 'codex', 'insight', 'set', 'give', 'vision', 'tone', 'somber']);

export function validateAll() {
  const issues = [];
  const warn = (msg) => issues.push(msg);

  for (const ch of CHAPTERS) {
    const tag = `[${ch.id}]`;
    if (!ch.title || !ch.place || !ch.date || !ch.accent) warn(`${tag} missing title/place/date/accent`);
    if (!Array.isArray(ch.units) || !ch.units.length) warn(`${tag} missing units`);
    if (!ch.intro?.body?.length) warn(`${tag} missing intro body`);
    if (!Array.isArray(ch.recap) || ch.recap.length < 4) warn(`${tag} recap needs >= 4 bullets`);
    if (!ch.palette?.floor || !ch.palette?.wall) warn(`${tag} palette missing floor/wall`);

    // codex entries
    for (const [id, e] of Object.entries(ch.codex || {})) {
      if (!e.term || !e.def) warn(`${tag} codex '${id}' missing term/def`);
    }

    // trial
    const qs = ch.trial?.questions || [];
    const minQ = 6;
    if (qs.length < minQ) warn(`${tag} trial has ${qs.length} questions, needs >= ${minQ}`);
    qs.forEach((q, i) => {
      if (!q.q || !q.why) warn(`${tag} trial Q${i} missing q/why`);
      if (!Array.isArray(q.a) || q.a.length !== 4) warn(`${tag} trial Q${i} needs exactly 4 answers`);
      if (!(q.c >= 0 && q.c <= 3)) warn(`${tag} trial Q${i} bad correct index ${q.c}`);
    });

    // scenes
    if (!ch.scenes?.length) { warn(`${tag} no scenes`); continue; }
    ch.scenes.forEach((sc, si) => {
      const stag = `${tag} scene ${si}`;
      const W = sc.map?.[0]?.length || 0, H = sc.map?.length || 0;
      if (!W || !H) { warn(`${stag} empty map`); return; }
      sc.map.forEach((row, ri) => {
        if (row.length !== W) warn(`${stag} row ${ri} length ${row.length} != ${W}`);
        for (const c of row) {
          const kind = (sc.legend && sc.legend[c]) || DEFAULT_LEGEND[c];
          if (!kind) warn(`${stag} unknown map char '${c}'`);
        }
      });
      const kindAt = (x, y) => {
        if (x < 0 || y < 0 || x >= W || y >= H) return 'void';
        const c = sc.map[y][x];
        return (sc.legend && sc.legend[c]) || DEFAULT_LEGEND[c] || 'floor';
      };
      const walkable = (x, y) => !SOLID.has(kindAt(x, y));

      const [px, py] = sc.playerStart || [];
      if (px == null || !walkable(px, py)) warn(`${stag} playerStart ${px},${py} not walkable`);

      if (!sc.portal) warn(`${stag} missing portal`);
      else if (!walkable(sc.portal.x, sc.portal.y)) warn(`${stag} portal ${sc.portal.x},${sc.portal.y} not walkable`);

      for (const d of sc.decors || []) {
        if (!DECOR[d.type]) warn(`${stag} unknown decor '${d.type}'`);
      }

      // gather settable flags + codex refs
      const settable = new Set();
      const codexRefs = [];
      const ids = new Set();

      const scanSteps = (steps, where) => {
        for (const st of steps || []) {
          for (const k of Object.keys(st)) if (!STEP_KEYS.has(k)) warn(`${where} unknown step key '${k}'`);
          if (st.set) settable.add(st.set);
          if (st.codex) codexRefs.push([st.codex, where]);
          if (st.ask && (!st.options || st.options.length < 2 || st.options.length > 4))
            warn(`${where} ask needs 2-4 options`);
          for (const o of st.options || []) {
            if (o.set) settable.add(o.set);
            if (o.codex) codexRefs.push([o.codex, where]);
            if (!o.label) warn(`${where} option missing label`);
          }
          if (st.vision && !st.vision.pages?.length) warn(`${where} vision missing pages`);
        }
      };

      for (const n of sc.npcs || []) {
        const ntag = `${stag} npc '${n.id}'`;
        if (ids.has(n.id)) warn(`${ntag} duplicate id`);
        ids.add(n.id);
        if (!n.spec || (!n.extra && !n.name)) warn(`${ntag} missing name/spec`);
        if (!walkable(n.x, n.y)) warn(`${ntag} at ${n.x},${n.y} not walkable`);
        if (px === n.x && py === n.y) warn(`${ntag} sits on playerStart`);
        if (n.interact !== false) {
          if (!n.dialogue?.length) warn(`${ntag} no dialogue`);
          else {
            const last = n.dialogue[n.dialogue.length - 1];
            if (last.when) warn(`${ntag} last dialogue branch must be unconditional (idle)`);
            n.dialogue.forEach((b, bi) => {
              if (b.sets) settable.add(b.sets);
              scanSteps(b.steps, `${ntag} branch ${bi}`);
            });
          }
        }
      }

      for (const o of sc.objects || []) {
        const otag = `${stag} obj '${o.id}'`;
        if (ids.has(o.id)) warn(`${otag} duplicate id`);
        ids.add(o.id);
        if (o.x == null || o.x < 0 || o.x >= W || o.y < 0 || o.y >= H) warn(`${otag} out of bounds`);
        if (o.kind === 'station') {
          const st = o.station;
          if (!st?.type) warn(`${otag} station missing config`);
          else if (st.type === 'lightning') {
            if (!Array.isArray(st.facts) || st.facts.length < 6) warn(`${otag} lightning needs >= 6 facts`);
            for (const f of st.facts || []) if (!f.q || typeof f.t !== 'boolean') warn(`${otag} lightning fact missing q / boolean t`);
          } else if (st.type === 'forge') {
            if (!st.title || !st.prompt) warn(`${otag} forge missing title/prompt`);
            if (!Array.isArray(st.steps) || st.steps.length < 4 || st.steps.length > 9) warn(`${otag} forge needs 4-9 steps`);
          } else if (st.type === 'slope') {
            if (typeof st.f !== 'function' || st.x0 == null || !Array.isArray(st.range)) warn(`${otag} slope needs f/x0/range`);
            else if (st.x0 <= st.range[0] || st.x0 >= st.range[1]) warn(`${otag} slope x0 outside range`);
            if (!st.title || !st.prompt) warn(`${otag} slope missing title/prompt`);
          } else warn(`${otag} unknown station type '${st.type}'`);
          if (!o.set) warn(`${otag} station has no completion flag (set)`);
          if (!walkable(o.x, o.y)) warn(`${otag} station not on walkable tile`);
        } else if (!o.lines?.length && !o.text) warn(`${otag} has no text/lines`);
        if (o.codex) codexRefs.push([o.codex, otag]);
        if (o.set) settable.add(o.set);
        if (o.kind === 'artifact' && !walkable(o.x, o.y)) warn(`${otag} artifact not on walkable tile`);
      }

      for (const ob of sc.objectives || []) {
        if (!settable.has(ob.flag)) warn(`${stag} objective flag '${ob.flag}' is never set by any npc/object`);
      }
      if (!(sc.objectives || []).length) warn(`${stag} has no objectives`);

      for (const [id, where] of codexRefs) {
        if (!CODEX_INDEX[id]) warn(`${where} references unknown codex id '${id}'`);
      }
    });
  }
  return issues;
}
