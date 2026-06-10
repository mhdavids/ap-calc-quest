# Echoes of the Infinite ∫

**A time-travel adventure game that teaches the essentials of AP® Calculus AB.**

The **Fundamental Theorem of Calculus** — the bridge joining the derivative and the integral — has shattered into eight **Echoes**, scattered across twenty-three centuries. You're the apprentice sent to recover them: walk each era, learn from the people who actually built calculus (Zeno, Archimedes, Newton in his plague-year orchard, Leibniz, Galileo, Fermat, Riemann with Gauss in the front row, Euler, Kepler at his own wedding), clear each era's challenge stations, and pass its **Timeline Trial** to move on. Finish all eight and sit the 20-question **Final Exam** for an AP-style 1–5 score.

Zero dependencies. Vanilla JS + canvas. One `index.html`.

## Run it

Any static server works:

```bash
cd ap-calc-quest
python3 -m http.server 8781
# → http://localhost:8781
```

(ES modules require a server — opening `index.html` via `file://` won't work.)

Deploys as-is to Vercel/Netlify/GitHub Pages — no build step.

## Controls

| Key | Action |
|---|---|
| WASD / Arrows | Move |
| E / Enter / Space | Talk · Examine · Advance dialogue |
| 1–4 | Pick dialogue & quiz answers |
| ↑/↓ + Enter | Slope Sketcher controls |
| C | Codex (everything you've learned, searchable) |
| J | Objectives |
| R | Re-read the era briefing |
| M | Mute |
| Esc | Back to the Atlas · Abandon a challenge |

Basic touch controls appear on touchscreen devices.

## The eight chapters ↔ the eight AP units

| Ch | Era | AP Unit |
|---|---|---|
| I | Elea & Syracuse, 450–212 BC — *The Race You Cannot Lose* | 1 Limits & Continuity |
| II | Woolsthorpe, 1666 — *The Plague-Year Orchard* | 2 Differentiation: Definition & Basic Rules |
| III | Leipzig, 1684 — *The Notation Machine* | 3 Composite, Implicit & Inverse |
| IV | Padua, 1609 — *All Things Fall* | 4 Contextual Applications |
| V | Toulouse, 1638 — *The Magistrate of Maxima* | 5 Analytical Applications |
| VI | Göttingen, 1854 — *The Sum of All Slivers* | 6 Integration & Accumulation |
| VII | St. Petersburg, 1733 — *The City of Flowing Ink* | 7 Differential Equations |
| VIII | Linz, 1615 — *The Wine-Barrel Wedding* | 8 Applications of Integration |

The chapters run in **pedagogical** order, not historical order — the Echoes are scattered across time, and the mathematics builds the way the course does. The two halves of the shattered Theorem fuse in Chapter VI, when Gauss walks you through the FTC.

## How the teaching works

- **Everything testable is taught in character.** Zeno springs the dichotomy paradox on you; a clockmaker teaches the chain rule with gear trains; a cooper derives the washer method from an actual barrel. Knowledge-check choices pay **Insight ✦**, with gentle corrections (and the right answer anyway) when you miss.
- **Challenge stations** break up the talking — every era has a timed **⚡ Lightning Round** (true/false drill, streak bonuses) and a **🧩 Step Forge** (assemble a worked solution — u-substitution, related rates, the candidates test — in rubric order), and three eras add a **📐 Slope Sketcher**: dial a line against a live curve until it sits tangent. All are required to open the Echo portal.
- **The Codex** records every concept as you learn it — 118 entries with AP-unit tags, searchable, written as exam-ready definitions, with limit notation typeset AP-style (approach stacked under the lim). Completing a chapter seals in any entries you missed.
- **Echo Visions** bridge the story between eras (the Newton–Leibniz priority war, L'Hôpital's purchased rule, Cauchy and Weierstrass bringing rigor, Agnesi and Kovalevskaya opening the doors) so the history has no holes.
- **Timeline Trials**: 5 questions per era (drawn from a 64-question bank), explanation after *every* answer, pass at 4/5, retries draw fresh questions. Completed chapters offer **drills** for review.
- **Recap cards** after each trial list exactly what that era asks of you on the exam.
- **Final Exam**: 20 questions weighted like the real thing (Units 4–6 and 8 draw extra), deferred feedback, review of misses, AP 1–5 scale (18+ = 5).

## For the historically anxious

The mathematics is standard AP Calculus AB. The history sticks to the documented record (Newton's 1665–66 plague years, the 1684 *Nova Methodus*, the L'Hôpital–Bernoulli contract, Kepler's 1613 wedding-barrel grievance and 1615 *Nova stereometria*, Riemann's June 10, 1854 habilitation with Gauss attending); legends are flagged as legends (Galileo's tower drop, the cathedral lamp), and minor NPCs — runners, coopers, harbormasters — are inventions in period costume.

A study companion, not a substitute for your textbook. AP® is a trademark of the College Board, which was not involved in and does not endorse this game.
