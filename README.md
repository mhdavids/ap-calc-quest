# Echoes of Europa 📜

**A time-travel adventure game that teaches the essentials of AP® European History.**

The Grand Chronicle of Europe — five centuries of memory — has shattered into ten **Echoes**, each stranded in its own era. You're the apprentice sent to recover them: walk each era, talk to the people living it (Lorenzo de' Medici, Luther's editor, a Huguenot weaver, Olympe de Gouges, Bismarck, a WAAF radar plotter, the border guard on the night of November 9th...), collect artifacts, and pass each era's **Timeline Trial** to move on. Finish all ten and sit the 20-question **Final Exam** for an AP-style 1–5 score.

Zero dependencies. Vanilla JS + canvas. One `index.html`.

## Run it

Any static server works:

```bash
cd ap-euro-quest
python3 -m http.server 8780
# → http://localhost:8780
```

(ES modules require a server — opening `index.html` via `file://` won't work.)

Deploys as-is to Vercel/Netlify/GitHub Pages — no build step.

## Controls

| Key | Action |
|---|---|
| WASD / Arrows | Move |
| E / Enter / Space | Talk · Examine · Advance dialogue |
| 1–4 | Pick dialogue & quiz answers |
| C | Codex (everything you've learned, searchable) |
| J | Objectives |
| R | Re-read the era briefing |
| M | Mute |
| Esc | Back to the Atlas |

Basic touch controls appear on touchscreen devices.

## The ten chapters ↔ the nine AP units

| Ch | Era | AP Unit |
|---|---|---|
| I | Florence, 1490 — *The Painter's Republic* | 1 Renaissance |
| II | Wittenberg, 1521 — *Ninety-Five Hammer Blows* | 2 Reformation |
| III | Seville, 1522 — *The Sea Swallows the Map* | 1–2 Exploration & Columbian Exchange |
| IV | Versailles, 1685 — *The Sun King's Stage* | 3 Absolutism & Constitutionalism |
| V | Paris salon, 1763 — *The Republic of Letters* | 4 Scientific Revolution & Enlightenment |
| VI | Paris, 1789–94 — *The World Turned Upside Down* (two playable phases) | 5 French Revolution & Napoleon |
| VII | Manchester, 1844 — *The Engine and the Smoke* | 6 Industrialization |
| VIII | Berlin, 1885 — *Blood, Iron, and Maps* | 7 Nationalism & Imperialism |
| IX | London, 1940 — *Their Finest Hour* (night, under the Blitz) | 8 20th-Century Conflicts |
| X | Berlin, Nov 9 1989 — *The Wall Must Fall* | 9 Cold War & Contemporary Europe |

## How the teaching works

- **Everything testable is taught in character.** NPC dialogue carries the content; knowledge-check choices pay **Insight ✦** for thinking, with gentle corrections (and the facts anyway) when you miss.
- **The Codex** records every concept as you learn it — 173 entries with AP-unit tags, searchable, written as exam-ready definitions. Completing a chapter seals in any entries you missed.
- **Echo Visions** bridge the gaps between playable eras (Wars of Religion, Napoleon's arc, 1848, the World Wars' course, 1989's aftermath) so the timeline has no holes.
- **Timeline Trials**: 5 questions per era (drawn from a 77-question bank), explanation after *every* answer, pass at 4/5, retries draw fresh questions. Completed chapters offer **drills** for review.
- **Recap cards** after each trial list exactly what that era asks of you on the exam.
- **Final Exam**: 20 questions across all eras, deferred feedback, review of misses, AP 1–5 scale (18+ = 5).
- Sensitive history (the Holocaust, the Middle Passage, the Terror, Srebrenica) is presented factually and soberly — no points fanfare, no gamification on those beats.

## Project layout

```
index.html            DOM shell + overlays
styles.css            parchment-and-ink UI theme
src/engine/           canvas, input, audio synth, procedural sprites, tiles/decor painters
src/game/             world sim, dialogue runner, trials, codex, HUD, atlas, screens, exam
src/data/ch01–ch10    all content: maps (ASCII), NPCs + dialogue, artifacts, codex, questions
tools/validate.mjs    node tools/validate.mjs — checks maps, walkability, flag reachability,
                      codex refs, and question integrity across all chapters
```

Add a chapter by copying any `src/data/chXX_*.js`, registering it in `src/data/index.js`, and running the validator.

Debug mode: append `?debug` and use `window.__APEQ` (`.warp(n)`, `.completeObjectives()`, `.unlockAll()`, `.validate()`).

---

*A study companion, not a substitute for your textbook. AP® is a trademark of the College Board, which was not involved in and does not endorse this game.*
