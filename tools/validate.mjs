// Run with: node tools/validate.mjs
import { validateAll } from '../src/game/validate.js';
import { CHAPTERS, CODEX_INDEX } from '../src/data/index.js';

const issues = validateAll();
const nQ = CHAPTERS.reduce((s, c) => s + c.trial.questions.length, 0);
console.log(`Chapters: ${CHAPTERS.length} · Codex entries: ${Object.keys(CODEX_INDEX).length} · Trial questions: ${nQ}`);
if (issues.length) {
  console.log(`\n✗ ${issues.length} issue(s):`);
  for (const i of issues) console.log('  -', i);
  process.exit(1);
} else {
  console.log('✓ All chapter data valid.');
}
