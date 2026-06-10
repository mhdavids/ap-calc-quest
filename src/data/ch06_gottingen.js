// CHAPTER VI — Göttingen, 1854. AP Unit 6: integration, accumulation, and the FTC.

export const ch06 = {
  id: 'ch06', n: 6,
  title: 'The Sum of All Slivers',
  place: 'Göttingen', date: '1854',
  units: ['6'],
  accent: '#9fb4c7',
  palette: {
    void: '#0d1014',
    floor: '#c2bcae', floorAlt: '#b4ada0', floorSpeck: '#948e80',
    wall: '#7d8388', wallFace: '#6e7478', wallDark: '#4d5256',
    grass: '#7a945c', grassSpeck: '#647c4a',
    water: '#4a7a96', waterHi: '#9cc6dc',
    tree: '#4f7040', treeDark: '#3c5832', trunk: '#5e4226',
    hedge: '#3c5832', hedgeHi: '#4f7040',
    wood: '#7a5a36', woodDark: '#54412e',
    rug: '#33506b', rugBorder: '#caa84f',
    floorUnder: '#c2bcae',
  },

  intro: {
    body: [
      'Göttingen: a small town wrapped around a large university, where the directory of professors reads like the index of a mathematics textbook because it *is becoming one*. On June 10, 1854, a shy 27-year-old named **Bernhard Riemann** must deliver the lecture that decides his career — topic chosen, with malice of forethought, by old **Gauss** himself.',
      'Riemann’s other gift to your exam happens at the chalkboard: to say what the area under a curve *is*, slice it into slivers — rectangles, honest and countable — add them up, and **take the limit as the slivers vanish**. Archimedes’ exhaustion, industrialized. The sum bears his name now: the **Riemann sum**.',
      'And here, at last, the two halves of the shattered Theorem hang in the same air: the **slope-half** you carried from the orchard, the **area-half** waiting in the slivers. Bring them within arm’s reach of each other and see what happens.',
    ],
  },

  scenes: [{
    id: 'university',
    confettiOnFlag: 'c6.ftc',
    map: [
      '##########################',
      '#........................#',
      '#........................#',
      '#........................#',
      '#....pppppppppppppp......#',
      '#....pppppppppppppp......#',
      '#....pppppppppppppp.......',
      '#....pppppppppppppp......#',
      '#........................#',
      '#........................#',
      '#,,,,,,,,........,,,,,,,,#',
      '#,,T,,,,,........,,,,T,,,#',
      '#,,,,,,,,........,,,,,,,,#',
      '#........................#',
      '##########################',
    ],
    decors: [
      { type: 'hall', x: 4, y: 0 },
      { type: 'blackboard', x: 6, y: 4, draw: 'riemann' },
      { type: 'blackboard', x: 14, y: 4, draw: 'ftc' },
      { type: 'lectern', x: 12, y: 5 },
      { type: 'statue', x: 21, y: 2 },
    ],
    playerStart: [12, 12],
    portal: { x: 23, y: 6 },
    portalLabel: 'Step through the Echo portal',
    objectives: [
      { flag: 'c6.riemann', label: 'Steady Riemann’s nerves (and his slivers)' },
      { flag: 'c6.vogel', label: 'Survey the meadow with Herr Vogel' },
      { flag: 'c6.dedekind', label: 'Run the rules backward with Dedekind' },
      { flag: 'c6.ftc', label: 'Bring the two halves before Gauss' },
      { flag: 'c6.slate', label: 'Read the lecture slate' },
      { flag: 'c6.ledger', label: 'Examine the waterworks ledger' },
      { flag: 'c6.spark', label: 'Clear the Lightning Round' },
      { flag: 'c6.forge', label: 'Forge a u-substitution' },
    ],

    npcs: [
      {
        id: 'riemann', name: 'Bernhard Riemann', x: 9, y: 6,
        spec: { skin: '#e3c096', hair: '#2b1d10', hairStyle: 'short', beard: 'short', robe: '#1c1813', robe2: '#101014', trim: '#9fb4c7', hat: 'none', item: 'notebook' },
        dialogue: [
          {
            when: '!c6.riemann', sets: 'c6.riemann',
            steps: [
              { say: '*(quietly, to a blackboard)* ...and in the third section I— oh! Forgive me. I rehearse. The Herr Geheimrat Gauss will attend in person, and one does not... one *rehearses*.' },
              { say: 'My calmer work, while my pulse recovers: the area beneath a curve. Slice the interval [a, b] into n strips. On each strip raise a rectangle to the curve’s height — at the strip’s **left** edge, or its **right**, or its **middle**, as you please. Sum the slivers.' },
              { ask: 'The rectangles are wrong, of course — they overshoot and undershoot the curve. Why is the method right anyway?', options: [
                { label: 'Because the error dies in the limit: as n → ∞ the sums converge to one value — the definite integral.', correct: true, insight: 3, response: 'Yes — *exactly* the consolation I rehearse to myself. The sum of slivers is an estimate; **the limit of the sums is exact**: ∫_{a}^{b} f(x) dx, the definite integral, defined as that limit. Archimedes squeezed a circle; we squeeze everything. The “dx” is the ghost of the sliver’s width Δx.' },
                { label: 'Because with enough rectangles the errors happen to cancel out.', response: 'Cancellation is luck; we do not build on luck. The truth is sterner: each refinement traps the area tighter, and **the limit as n → ∞ exists and is exact** — that limit is the very definition of ∫_{a}^{b} f dx. Not a fortunate accident: a manufactured certainty, Archimedes’ squeeze with n as the screw.' },
                { label: 'It isn’t right — areas under curves stay approximate forever.', response: 'Then my lecture would be short and my career shorter! The estimates err, yes — but the **limit** of the estimates as the slivers vanish is a single exact number. We *define* ∫_{a}^{b} f(x) dx as that limit, and the definition holds for every continuous f. Approximation is the scaffolding; the limit is the building.' },
              ]},
              { codex: 'riemann-sums' },
              { codex: 'definite-integral' },
              { say: 'And do mark the bookkeeping; examiners adore it. If f **increases**, left-edge rectangles all undershoot and right-edge all overshoot — and the inequality flips when f decreases. The midpoint splits the difference more gracefully than either.' },
              { codex: 'over-under' },
              { say: 'The integral also keeps honest ledgers: ∫_{a}^{b} + ∫_{b}^{c} = ∫_{a}^{c}; constants factor out; sums split; swap the bounds and the sign flips. And where f runs **below** the axis, the integral counts that area as *negative* — it is a sum of signed slivers, not a surveyor’s tape.' },
              { codex: 'integral-properties' },
            ],
          },
          { steps: [{ say: 'The lecture went— will go— *is going* well, I am told. By myself. I tell myself that.' }] },
        ],
      },

      {
        id: 'vogel', name: 'Herr Vogel, surveyor', x: 20, y: 10,
        spec: { skin: '#d9a87c', hair: '#9a8c66', hairStyle: 'short', beard: 'mustache', robe: '#5b6b35', robe2: '#46542a', trim: '#caa84f', hat: 'tophat', hatColor2: '#caa84f', item: 'cane' },
        dialogue: [
          {
            when: '!c6.vogel', sets: 'c6.vogel',
            steps: [
              { say: 'Stand clear of the sight-line! ...There. The town wants the area of the river meadow, and the river declines to be a polygon. So I do what surveyors have always done: measure the meadow’s width every twenty paces and let arithmetic do the wading.' },
              { say: 'My widths, in paces, at stations 0 through 80: **30, 42, 50, 44, 36**. The young Herr Doktor would build rectangles. We of the trade prefer **trapezoids** — join the measured tops with straight lines and average each pair of ends.' },
              { ask: 'With stations 20 paces apart, the trapezoidal estimate is 20·[(30+42)/2 + (42+50)/2 + (50+44)/2 + (44+36)/2]. Total?', options: [
                { label: '3,380 square paces', correct: true, insight: 3, response: 'A surveyor’s handshake: 36 + 46 + 47 + 40 = 169, times 20 = **3,380**. The trapezoid sum is the average of the left and right sums — and on a stretch where the meadow bulges (concave down), my straight-line tops cut the corner and **underestimate**. The bend tells you the bias.' },
                { label: '4,040 square paces', response: 'You’ve summed all five widths and multiplied — that double-counts the ends! The trapezoid averages each *pair*: (30+42)/2 + (42+50)/2 + (50+44)/2 + (44+36)/2 = 169, times 20 = **3,380**. Ends count once, interior stations twice — the trade’s oldest bookkeeping rule.' },
                { label: '3,320 square paces', response: 'That’s the *left-edge* rectangle sum — 20·(30+42+50+44) — the Herr Doktor’s slivers with the tops unjoined. Join them: 20·[(30+42)/2 + (42+50)/2 + (50+44)/2 + (44+36)/2] = **3,380**. Trapezoids split the difference between left and right by construction.' },
              ]},
              { codex: 'trapezoid' },
              { say: 'From a *table*, mind — no formula in sight. Your examiners love handing you a table of readings and the word “approximate.” Count the stations, mind the widths of unequal intervals, and say *which way* the estimate errs and why. That last sentence is where the money is.' },
            ],
          },
          { steps: [{ say: 'The river moved last spring. The mathematics, fortunately, travels.' }] },
        ],
      },

      {
        id: 'dedekind', name: 'Richard Dedekind', x: 15, y: 8,
        spec: { skin: '#e3c096', hair: '#4a2f1d', hairStyle: 'short', robe: '#33506b', robe2: '#28405a', trim: '#9fb4c7', hat: 'none', item: 'book' },
        dialogue: [
          {
            when: '!c6.dedekind', sets: 'c6.dedekind',
            steps: [
              { say: 'You’re here for Bernhard’s lecture? He’ll be brilliant and then apologize for it. I’m Dedekind — I take Gauss’s seminars alongside him. While he rehearses, someone must mind the *other* half of the craft: running derivatives **backward**.' },
              { say: 'An **antiderivative** of f is any F with F′ = f. Differentiate x³ and get 3x²; so to integrate 3x², climb back up: x³. But x³ + 5 also works, and x³ − π — the constant dies in differentiation, so it must be *resurrected* in integration: always **+ C**.' },
              { ask: 'Now the cunning part. ∫ 2x·(x² + 1)³ dx — multiply it out, or is there a shortcut hiding?', options: [
                { label: 'Substitute u = x² + 1: then du = 2x dx, and it collapses to ∫ u³ du = u⁴/4 + C.', correct: true, insight: 3, response: 'There it is: **(x² + 1)⁴/4 + C** — check by differentiating: the chain rule spits out the 2x exactly. u-substitution is the chain rule played in reverse: spot a function *and its derivative* sharing the integrand, rename, integrate, restore. On definite integrals, convert the **bounds** too and never look back.' },
                { label: 'Multiply out the cube — there are no shortcuts in integration.', response: 'Eight terms of drudgery when one substitution would do! Notice the integrand carries u = x² + 1 *and* its derivative 2x: rename, and ∫ u³ du = u⁴/4 + C = **(x²+1)⁴/4 + C**. Integration has fewer rules than differentiation, so pattern-spotting *is* the method. The pattern here is the chain rule, reversed.' },
                { label: 'It’s (x²+1)⁴ + C — raise the power, done.', response: 'Close — but differentiate your answer: out comes 4·(x²+1)³·2x, eight times too large! The reverse power rule needs dividing by the new power: u⁴/**4**. With u = x²+1, du = 2x dx: **(x²+1)⁴/4 + C**. Always check an antiderivative by differentiating; it never lies.' },
              ]},
              { codex: 'antiderivative' },
              { codex: 'u-sub' },
              { say: 'Keep the standard ladder by heart: xⁿ → xⁿ⁺¹/(n+1) (n ≠ −1!), 1/x → ln|x|, eˣ → eˣ, cos → sin, sin → −cos, sec²→ tan, 1/(1+x²) → arctan. And that lonely exception n = −1 is no accident — it is where the logarithm *lives*.' },
              { codex: 'antiderivative-table' },
              { give: 'Dedekind’s drill sheet' },
            ],
          },
          { steps: [{ say: 'Someday I want to build the real numbers themselves from scratch. Bernhard says “after lunch, surely.”' }] },
        ],
      },

      {
        id: 'gauss', name: 'Carl Friedrich Gauss', x: 12, y: 4,
        spec: { skin: '#d9a87c', hair: '#cfc8bb', hairStyle: 'short', beard: 'none', robe: '#2b2118', robe2: '#1c1813', trim: '#caa84f', hat: 'cap', hatColor: '#1c1813', item: 'cane' },
        dialogue: [
          {
            when: '!c6.ftc', sets: 'c6.ftc',
            steps: [
              { say: 'So. The traveler with the satchel full of Echoes. Sit. At seventy-seven one skips preambles: you carry the **slope-half** from the orchard and the **area-half** from the slivers, and you have walked twenty-two centuries without asking why they belong in one Tome.' },
              { say: 'Watch the lectern. Let A(x) be the area accumulated under a curve f from a to x. Nudge x by a whisker h: the area gains one sliver — width h, height *f(x)*. So the area’s **rate of growth** is the curve’s height: **A′(x) = f(x)**.' },
              { ask: 'Say it plainly, apprentice. What have the two halves been all along?', options: [
                { label: 'Inverse operations — differentiation undoes accumulation, and accumulation undoes differentiation.', correct: true, insight: 4, response: '**And the Theorem is whole.** d/dx ∫_{a}^{x} f(t) dt = f(x) — that is the first part. And its working twin: ∫_{a}^{b} f(x) dx = F(b) − F(a) for any antiderivative F — evaluate at the ends, subtract, and twenty-two centuries of slivers collapse into two arithmetic operations. The **Fundamental Theorem of Calculus**. Newton knew it. Leibniz knew it. Barrow all but said it. Now *you* know why the Tome shattered into exactly these pieces.' },
                { label: 'Two unrelated tools that happen to share a textbook.', response: 'Unrelated! *(the cane taps, once)* Watch again: the accumulated area A(x) grows at rate — what? The height f(x). **A′ = f.** Slope-finding and area-finding are one machine run in two directions: d/dx ∫_{a}^{x} f(t)dt = f(x), and ∫_{a}^{b} f = F(b) − F(a). It is the Fundamental Theorem, and it is the reason your satchel hums.' },
                { label: 'Both are kinds of limits, and that’s the whole kinship.', response: 'Both *are* limits — necessary, but thin. The kinship is total: accumulation’s rate is the integrand itself, **A′(x) = f(x)**, so integration and differentiation undo one another. Hence the working rule: ∫_{a}^{b} f dx = F(b) − F(a). One theorem, two faces — *Fundamental* is not a courtesy title.' },
              ]},
              { codex: 'ftc1' },
              { codex: 'ftc2' },
              { say: 'Mind the fine print like a notary: in part one, the **upper bound is the variable** — if it is x², the chain rule collects its toll: d/dx ∫_{a}^{x²} f(t)dt = f(x²)·2x. In part two, F must be an antiderivative of the *integrand as given* — and the bounds go in **upper minus lower**. Order is not a suggestion.' },
              { codex: 'accumulation' },
              { say: 'Young Riemann lectures within the hour — on the foundations of geometry itself, a topic *I* chose, to see how far he could leap. Between us: further than any of us. Stay for it. One should witness the future while one still holds a ticket.', tone: 'somber' },
              { codex: 'habilitation' },
            ],
          },
          { steps: [{ say: 'I computed the orbit of Ceres at twenty-four. I mention this to exactly every visitor. At my age, repetition is a *property*, not a flaw.' }] },
        ],
      },
    ],

    objects: [
      {
        id: 'slate', kind: 'sign', name: 'the lecture slate', x: 7, y: 8,
        lines: [
          '“HABILITATION LECTURE, 10 JUNE 1854 — *Über die Hypothesen, welche der Geometrie zu Grunde liegen* (On the Hypotheses which Lie at the Foundations of Geometry). B. Riemann. Faculty and the Herr Geheimrat Gauss attending.”',
          'A later annotation, in another century’s handwriting: *Gauss walked home “in the highest astonishment.” The geometry sketched on this slate — curved spaces, measured intrinsically — waits sixty-one years for a patent clerk to need it. General relativity is written in Riemann’s grammar.*',
        ],
        insight: 1, set: 'c6.slate',
      },
      {
        id: 'ledger', kind: 'artifact', icon: 'book', name: 'the waterworks ledger', x: 18, y: 5,
        lines: [
          'The town cistern’s ledger. The left page records the **inflow rate** R(t), in barrels per hour, hour by hour. The right page records the cistern’s **contents** — and the clerk has discovered, with visible delight, that the right page is the *running area* under the left page’s curve.',
          'His marginal note: *“Contents at noon = contents at dawn + ∫ of the rate from dawn to noon. The accumulation function A(x) = ∫_{a}^{x} R(t) dt turns a rate-history into an amount-history. Where R > 0 the cistern rises; where R dips below zero (the leak of the 14th), it falls; A grows fastest at R’s peak.”*',
          'Final entry: *“The auditors asked for proof. I differentiated the right page and recovered the left. They stopped asking.”*',
        ],
        codex: 'accumulation-context', insight: 2, set: 'c6.ledger',
      },
      {
        id: 'spark6', kind: 'station', icon: 'bolt', name: 'the Lightning Round', x: 20, y: 12,
        set: 'c6.spark', codex: 'integral-geometry',
        station: {
          type: 'lightning', seconds: 45,
          facts: [
            { q: '∫₁⁴ 2x dx = 15', t: true },
            { q: 'A left Riemann sum underestimates the integral of any increasing function', t: true },
            { q: 'd/dx ∫₀ˣ f(t) dt = f(x)', t: true },
            { q: '∫ₐᵇ f(x) dx = F(a) − F(b)', t: false },
            { q: 'Area below the x-axis counts as negative in a definite integral', t: true },
            { q: '∫ (1/x) dx = x⁰/0 + C', t: false },
            { q: 'The trapezoid sum is the average of the left and right sums', t: true },
            { q: 'A function has exactly one antiderivative', t: false },
            { q: '∫₂⁵ f = ∫₀⁵ f − ∫₀² f', t: true },
            { q: 'u-substitution is the product rule run in reverse', t: false },
          ],
        },
      },
      {
        id: 'forge6', kind: 'station', icon: 'puzzle', name: 'the Step Forge', x: 6, y: 9,
        set: 'c6.forge',
        station: {
          type: 'forge',
          title: 'u-substitution',
          prompt: 'Evaluate ∫ 2x(x² + 1)³ dx by substitution:',
          steps: [
            'Spot a function and its derivative living together: x² + 1, and its 2x',
            'Set u = x² + 1, so that du = 2x dx',
            'Rewrite the integral entirely in u: ∫ u³ du',
            'Integrate in u: u⁴/4 + C',
            'Back-substitute: (x² + 1)⁴/4 + C — and check by differentiating',
          ],
        },
      },
      {
        id: 'gradient', kind: 'artifact', icon: 'star', name: 'the two Echo halves', x: 12, y: 9,
        lines: [
          'Your satchel has been warm all chapter, and here, on the parquet where the lectern’s shadow falls at noon, it finally opens itself: the **slope-half** and the **area-half** drift out, circling each other like binary stars.',
          'They have been one shape all along — a tangent line laid against an accumulation curve, teeth of the same gear. When Gauss speaks the theorem aloud, they will fuse. Stand close. You will want to have been here.',
        ],
        insight: 2, set: 'c6.halves',
      },
    ],
  }],

  outro: {
    title: 'The Echo gathers: rigor, and the doors it opens',
    pages: [
      'The halves fuse with a sound like a struck bell finally allowed to ring. The Theorem is whole — and Göttingen goes on changing mathematics around you. Gauss dies the next winter; Dirichlet takes his chair; Riemann, after him, reshapes geometry, number theory (one Hypothesis still unpaid), and the integral that bears his name. He dies at thirty-nine, having spent the century’s best ideas in fifteen years.',
      'The ghosts get their exorcism too: **Cauchy** had already chained limits to inequalities (1820s); **Weierstrass** finishes the job with ε and δ, and calculus becomes *analysis* — every step provable, every infinitesimal pensioned off. The Tome’s margins stop smoldering.',
      'And the doors open wider: **Maria Gaetana Agnesi** had already written the first complete calculus textbook spanning differential and integral (Milan, 1748); **Sofia Kovalevskaya**, barred from lectures for being a woman, takes a doctorate summa cum laude in 1874 with Weierstrass as her champion, and wins the Paris Academy’s prize outright in 1888. The calculus, it turns out, belongs to whoever can wield it. The Echoes pull you backward one last century — to a frozen river, and the busiest man who ever computed.',
    ],
  },

  recap: [
    '**Riemann sums**: left/right/midpoint rectangles estimate area; the **definite integral ∫_{a}^{b} f dx is the limit** of these sums as the slivers vanish. Below the axis counts negative.',
    '**Over/under**: f increasing ⇒ left sum under, right sum over (flip for decreasing). **Trapezoid** = average of left and right; concavity decides its bias. Expect table-based questions.',
    '**Properties**: ∫_{a}^{b} + ∫_{b}^{c} = ∫_{a}^{c}; reversed bounds flip the sign; constants and sums factor and split.',
    '**Antiderivatives**: F′ = f, always **+ C**; know the table (xⁿ → xⁿ⁺¹/(n+1), 1/x → ln|x|, eˣ, sin/cos, sec² → tan, 1/(1+x²) → arctan).',
    '**FTC part 2**: ∫_{a}^{b} f(x) dx = F(b) − F(a). **FTC part 1**: d/dx ∫_{a}^{x} f(t) dt = f(x) — and chain rule on a variable upper bound like x².',
    '**u-substitution** reverses the chain rule: spot g and g′ together, set u = g(x), du = g′(x)dx — and convert the bounds on definite integrals.',
  ],

  codex: {
    'riemann-sums': { term: 'Riemann sums', def: 'Partition [a,b] into subintervals; on each, a rectangle’s height comes from f at the left endpoint, right endpoint, or midpoint; the sum Σ f(xᵢ*)Δx estimates the area. Named for Bernhard Riemann, who made “the limit of such sums” the very definition of the integral (1854).', unit: '6' },
    'over-under': { term: 'Overestimates & underestimates', def: 'f increasing: left sum ≤ true ≤ right sum (decreasing flips it). Midpoint and trapezoid biases come from concavity: concave up ⇒ trapezoid over, midpoint under (and vice versa). State the function’s behavior *and* the direction of the error — that pairing is the rubric line.', unit: '6' },
    'trapezoid': { term: 'Trapezoidal sums', def: 'Join sampled points with straight tops: each piece contributes (width)·(average of end heights). Equals the average of the left and right sums. The AP staple: approximate ∫ from a *table* (watch for unequal widths — handle each subinterval separately).', unit: '6' },
    'definite-integral': { term: 'The definite integral', def: '∫_{a}^{b} f(x) dx = the limit of Riemann sums as the partition refines — the signed area between curve and axis from a to b (area below the axis counts negative). The dx is the vanished Δx; the ∫ is a stretched S, for sum. Exists for every function continuous on [a,b].', unit: '6' },
    'integral-properties': { term: 'Properties of definite integrals', def: 'Additivity: ∫_{a}^{b} + ∫_{b}^{c} = ∫_{a}^{c} (any order of a,b,c). Reversal: ∫_{b}^{a} = −∫_{a}^{b}. Linearity: constants pull out, sums split. ∫_{a}^{a} = 0. Combine these to solve “given two integrals, find a third” puzzles without ever finding f.', unit: '6' },
    'antiderivative': { term: 'Antiderivatives & +C', def: 'F is an antiderivative of f when F′ = f. Any two antiderivatives differ by a constant, so the general antiderivative is F(x) + C — omit the +C on an indefinite integral and the point vanishes with it. Check every antiderivative by differentiating; it’s free and infallible.', unit: '6' },
    'antiderivative-table': { term: 'The basic antiderivative table', def: '∫xⁿdx = xⁿ⁺¹/(n+1) + C (n ≠ −1); ∫(1/x)dx = ln|x| + C; ∫eˣdx = eˣ + C; ∫cos = sin + C; ∫sin = −cos + C; ∫sec²x dx = tan x + C; ∫dx/(1+x²) = arctan x + C; ∫dx/√(1−x²) = arcsin x + C. The n = −1 exception is where the logarithm lives.', unit: '6' },
    'ftc2': { term: 'FTC, part 2 (evaluation)', def: '∫_{a}^{b} f(x) dx = F(b) − F(a), where F is any antiderivative of f. The limit-of-sums collapses to two evaluations and a subtraction. Order: upper minus lower. Example: ∫₁⁴ 2x dx = 16 − 1 = 15. The single most-used equation in the course.', unit: '6' },
    'ftc1': { term: 'FTC, part 1 (the derivative of accumulation)', def: 'If A(x) = ∫_{a}^{x} f(t) dt, then A′(x) = f(x): accumulation’s rate of growth is the integrand’s current height. With a variable upper bound g(x), chain rule applies: d/dx ∫_{a}^{g(x)} f(t)dt = f(g(x))·g′(x). Differentiation and integration are inverse operations — the theorem that earns the name Fundamental.', unit: '6' },
    'accumulation': { term: 'Accumulation functions', def: 'A(x) = ∫_{a}^{x} f(t) dt accumulates signed area from a fixed start to a moving edge. A increases where f > 0, decreases where f < 0; A has extrema where f changes sign; A is concave up where f increases (A″ = f′). Reading A’s behavior straight off f’s graph is a guaranteed exam genre.', unit: '6' },
    'accumulation-context': { term: 'Accumulation in context (net change)', def: 'Integrate a rate, get net change: amount(b) = amount(a) + ∫_{a}^{b} (rate) dt. Water from inflow rates, people from entry rates, position from velocity. Units multiply: (barrels/hour)·(hours) = barrels. The “+ amount(a)” is the most-forgotten term on free response.', unit: '6' },
    'u-sub': { term: 'u-substitution', def: 'The chain rule in reverse: if the integrand contains g(x) and g′(x) as a factor, set u = g(x), du = g′(x)dx and integrate in u. ∫2x(x²+1)³dx = ∫u³du = (x²+1)⁴/4 + C. Definite integrals: convert the bounds to u-values and finish without returning to x. Constants can be patched (du off by a factor); missing *functions* cannot.', unit: '6' },
    'habilitation': { term: 'Riemann’s 1854 habilitation', def: 'To qualify as a Göttingen lecturer, Riemann offered three topics; Gauss — uncharacteristically curious — chose the hardest: the foundations of geometry. The June 10, 1854 lecture invented Riemannian geometry (curved space measured from within), the eventual mathematical language of general relativity. Gauss, hardest of graders, walked home astonished.', unit: '6' },
    'integral-geometry': { term: 'Integrals from graphs (geometry)', def: 'When f is made of line segments and circular arcs, evaluate ∫ₐᵇ f by AREA FORMULAS, not antiderivatives: triangles (½bh), rectangles, trapezoids, semicircles (½πr²) — counting regions below the axis as negative. A graph-of-f′ problem usually wants exactly this: accumulate signed areas piece by piece.', unit: '6' },
  },

  trial: {
    questions: [
      {
        q: 'v(t) (m/s) is recorded as: t = 0, 2, 4, 6, 8 → v = 5, 7, 8, 6, 4. Using a left Riemann sum with the four equal subintervals, the distance traveled ≈',
        a: ['52 m', '50 m', '60 m', '26 m'],
        c: 0,
        why: 'Left endpoints use v = 5, 7, 8, 6 (drop the final reading), each over width 2: 2(5+7+8+6) = 52. A right sum would use 7, 8, 6, 4 → 50. Which endpoints you read is the entire difference between the two.',
      },
      {
        q: 'f is increasing on [a, b]. A left Riemann sum for ∫_{a}^{b} f dx is necessarily:',
        a: ['An underestimate — each rectangle’s top sits below the rising curve', 'An overestimate', 'Exact', 'Cannot be determined without concavity'],
        c: 0,
        why: 'On each strip of an increasing function, the left-edge height is the strip’s minimum, so every rectangle undershoots: left sum ≤ true value. (Concavity refines *midpoint/trapezoid* biases — for left/right sums, monotonicity alone decides.)',
      },
      {
        q: '∫₁⁴ 2x dx = ?',
        a: ['15', '16', '8', '30'],
        c: 0,
        why: 'Antiderivative x²; FTC part 2: x² evaluated 4 then 1, upper minus lower: 16 − 1 = 15. Forgetting the lower evaluation (answer 16) is the classic slip — the bounds travel in pairs.',
      },
      {
        q: 'g(x) = ∫₂^{x} cos(t) dt. Then g′(x) = ?',
        a: ['cos x', 'sin x − sin 2', '−sin x', 'cos x − cos 2'],
        c: 0,
        why: 'FTC part 1: differentiating an accumulation function returns the integrand at the upper bound — g′(x) = cos x, full stop. (sin x − sin 2 is g(x) itself, not its derivative; the fixed lower bound contributes nothing to the rate.)',
      },
      {
        q: '∫ 2x (x² + 1)³ dx = ?',
        a: ['(x² + 1)⁴/4 + C', '(x² + 1)⁴ + C', 'x²(x²+1)³ + C', '2(x² + 1)³ + C'],
        c: 0,
        why: 'u = x² + 1 makes du = 2x dx — present exactly: ∫u³ du = u⁴/4 + C. Differentiate to check: (4/4)(x²+1)³·2x ✓. The version without the /4 fails its own derivative check by a factor of 4.',
      },
      {
        q: '∫₀⁵ f(x) dx = 10 and ∫₀² f(x) dx = 4. Then ∫₂⁵ f(x) dx = ?',
        a: ['6', '14', '−6', 'Cannot be determined'],
        c: 0,
        why: 'Additivity: ∫₀² + ∫₂⁵ = ∫₀⁵, so ∫₂⁵ = 10 − 4 = 6. No formula for f required — the interval bookkeeping is the whole question.',
      },
      {
        q: 'The general antiderivative of f(x) = 3x² − 4 is:',
        a: ['x³ − 4x + C', '6x + C', 'x³ − 4 + C', '3x³ − 4x + C'],
        c: 0,
        why: 'Reverse power rule term by term: 3x² climbs to x³; −4 climbs to −4x; add C. (6x is the *derivative* — the wrong direction entirely.) Differentiate the answer to confirm: 3x² − 4. ✓',
      },
      {
        q: 'Water enters a tank at R(t) liters/min. Which expression gives the amount added during the first 10 minutes?',
        a: ['∫₀¹⁰ R(t) dt', 'R(10) − R(0)', 'R′(10)', 'R(10)·10'],
        c: 0,
        why: 'Integrate a rate to accumulate an amount: ∫₀¹⁰ R dt has units (L/min)(min) = liters. R(10) − R(0) is the change in the *rate*; R(10)·10 pretends the final rate ran the whole time. Rates integrate; they don’t subtract.',
      },
    ],
  },
};
