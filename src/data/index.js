// Aggregates all chapter data. CODEX_INDEX maps every codex id to its entry.

import { ch01 } from './ch01_elea.js';
import { ch02 } from './ch02_woolsthorpe.js';
import { ch03 } from './ch03_leipzig.js';
import { ch04 } from './ch04_padua.js';
import { ch05 } from './ch05_toulouse.js';
import { ch06 } from './ch06_gottingen.js';
import { ch07 } from './ch07_petersburg.js';
import { ch08 } from './ch08_linz.js';

export const CHAPTERS = [ch01, ch02, ch03, ch04, ch05, ch06, ch07, ch08];

export const CODEX_INDEX = {};
for (const ch of CHAPTERS) {
  for (const [id, e] of Object.entries(ch.codex || {})) {
    CODEX_INDEX[id] = { ...e, chN: ch.n, chUnits: ch.units.join(' & ') };
  }
}
