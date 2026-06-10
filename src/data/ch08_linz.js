// CHAPTER VIII — Linz, 1615. AP Unit 8: applications of integration.

export const ch08 = {
  id: 'ch08', n: 8,
  title: 'The Wine-Barrel Wedding',
  place: 'Linz', date: '1615',
  units: ['8'],
  accent: '#9c4a6e',
  palette: {
    void: '#120a0e',
    floor: '#c4a884', floorAlt: '#b69a76', floorSpeck: '#94795a',
    wall: '#7a5a4a', wallFace: '#6a4c3e', wallDark: '#48332a',
    grass: '#84985a', grassSpeck: '#6d8048',
    water: '#4a7a96', waterHi: '#9cc6dc',
    tree: '#557a40', treeDark: '#426232', trunk: '#6b4a2a',
    hedge: '#426232', hedgeHi: '#557a40',
    wood: '#8a5a2e', woodDark: '#5a3c22',
    rug: '#6e2a42', rugBorder: '#caa84f',
    floorUnder: '#c4a884',
  },

  intro: {
    body: [
      'Linz, on the Danube. The imperial mathematician **Johannes Kepler** — who found the planets’ orbits to be ellipses and their speeds to obey an equal-areas law — has remarried, and the wedding had a *problem*. The wine merchant gauged every barrel with one diagonal rod, one dip, one price. Kepler, who weighs planets, was not about to be eyeballed on the Riesling.',
      'The result, fresh from the press this year: **Nova stereometria doliorum vinariorum** — *“A New Geometry of Wine Barrels”* — finding volumes by slicing solids into **infinitely thin discs** and summing them. The integral, aimed squarely at a cask.',
      'This is the Tome’s last lesson and the exam’s favorite unit: **areas between curves, volumes of revolution, average values, and motion recovered from velocity**. The cellar is cool, the geometry is honest, and the last Echo is here, humming between the staves.',
    ],
  },

  scenes: [{
    id: 'cellar',
    map: [
      '##########################',
      '#........................#',
      '#........................#',
      '#...cc...................#',
      '#...cc.........rrrr......#',
      '#..............rrrr......#',
      '#........................#',
      '#........................#',
      '#..........====..........#',
      '#.........................',
      '#........................#',
      '#...cc............cc.....#',
      '#........................#',
      '#........................#',
      '##########################',
    ],
    decors: [
      { type: 'barrels', x: 2, y: 1 },
      { type: 'barrels', x: 19, y: 2 },
      { type: 'barrels', x: 20, y: 11 },
      { type: 'blackboard', x: 11, y: 1, draw: 'area' },
      { type: 'fireplace', x: 6, y: 6 },
      { type: 'stall', x: 15, y: 11, c1: '#6e2a42', c2: '#efe6c8', c3: '#caa84f' },
    ],
    playerStart: [12, 12],
    portal: { x: 24, y: 9 },
    portalLabel: 'Restore the final Echo',
    objectives: [
      { flag: 'c8.kepler', label: 'Slice the cask with Kepler' },
      { flag: 'c8.hans', label: 'Hollow a barrel with Meister Hans' },
      { flag: 'c8.gruber', label: 'Settle the merchant’s average' },
      { flag: 'c8.susanna', label: 'Retrace the wedding journey with Susanna' },
      { flag: 'c8.rod', label: 'Examine the gauging rod' },
      { flag: 'c8.halfbarrel', label: 'Examine the sectioned cask' },
      { flag: 'c8.spark', label: 'Clear the Lightning Round' },
      { flag: 'c8.forge', label: 'Forge a washer-volume setup' },
    ],

    npcs: [
      {
        id: 'kepler', name: 'Johannes Kepler', x: 13, y: 6,
        spec: { skin: '#dba778', hair: '#4a2f1d', hairStyle: 'short', beard: 'short', robe: '#1c1813', robe2: '#101014', trim: '#efe6c8', hat: 'none', item: 'book' },
        dialogue: [
          {
            when: '!c8.kepler', sets: 'c8.kepler',
            steps: [
              { say: 'Welcome to the scene of the crime. Two years ago I stood in this cellar a bridegroom, and watched the merchant push one rod diagonally into each cask, read the wet mark, and name a price. One number — for casks squat and casks slender! The astronomer in me *itched*.' },
              { say: 'So: a new geometry. Stand a cask’s profile on a chart — a curve y = r(x) from head to head. Now slice the cask crosswise into discs thin as paper. Each slice is a circle: area **π·r(x)²**, thickness dx. Sum the slices — and you know what summing slivers means by now.' },
              { ask: 'Spin the curve y = √x about the x-axis, from x = 0 to 4. The volume of the horn it sweeps?', options: [
                { label: '8π — V = π∫₀⁴ (√x)² dx = π∫₀⁴ x dx = π·8.', correct: true, insight: 3, response: '**The disc method**, poured cleanly: radius √x, disc area π·x, stack from 0 to 4: π[x²/2]₀⁴ = **8π**. Every solid of revolution is a ledger of circles. The merchant’s rod assumed all casks one shape; the integral honors each cask’s own curve — and my book prices them fairly, stave by stave.' },
                { label: '4π — half the radius, half the trouble.', response: 'The cellar forgives, the integral does not: area of a disc is π·**r²**, and r² = (√x)² = x. Stack: π∫₀⁴x dx = π·(16/2) = **8π**. Square first, then integrate — reverse the order and you price the wine wrong in the other direction, which the merchant would enjoy too much.' },
                { label: '16π — π times radius times length.', response: 'That’s a cylinder’s arithmetic, friend — rod thinking! This horn swells: each station x has its *own* radius √x, so each disc contributes π·x·dx and the stack totals π∫₀⁴x dx = **8π**. The whole point of the new geometry: let the radius be a function, and integrate.' },
              ]},
              { codex: 'disc-method' },
              { codex: 'kepler-barrels' },
              { say: 'And a bridegroom’s footnote, for nothing: among all casks of a fixed diagonal — the rod’s one honest measurement — there is a *best* proportion holding the most wine, and the casks of Austria sit nearly upon it. The coopers found the maximum by thumb generations before the mathematics. I merely audited them. They passed.' },
            ],
          },
          { steps: [{ say: 'Planets by ellipse, wine by disc. A geometer serves where he is needed.' }] },
        ],
      },

      {
        id: 'hans', name: 'Meister Hans, the cooper', x: 5, y: 9,
        spec: { skin: '#d9a87c', hair: '#9a8c66', hairStyle: 'short', beard: 'mutton', robe: '#5a4632', robe2: '#46382a', trim: '#8a5a2e', hat: 'flatcap', hatColor: '#3a2a16', item: 'none' },
        dialogue: [
          {
            when: '!c8.hans', sets: 'c8.hans',
            steps: [
              { say: 'Herr Kepler counts my barrels in circles; I *build* them that way. But here’s the wrinkle his book and my lathe agree on: a barrel is not solid wood, God be thanked. There’s an outside curve and an inside curve — the stave has *thickness*.' },
              { say: 'So when you spin a hollow shape, each slice is no disc — it is a **ring**: a washer, a disc with its heart bored out. Outer radius R, inner radius r.' },
              { ask: 'What does each ring-slice contribute to the volume?', options: [
                { label: 'π(R² − r²)·dx — the full disc minus the bored-out hole.', correct: true, insight: 3, response: 'A cooper’s amen: **π·R² minus π·r², then the thickness** — the washer method, V = π∫(R² − r²)dx. And mind the workshop’s one commandment: **square first, subtract second.** π(R − r)² is a different number and a leaky barrel; the cross-terms are not yours to keep.' },
                { label: 'π(R − r)²·dx — square the gap between the curves.', response: 'So swore my first apprentice, and his barrel held air better than wine! (R − r)² ≠ R² − r² — try R = 2, r = 1: the ring is π(4 − 1) = 3π, not π(1) = π. **Square each radius, then subtract:** π(R² − r²)dx. The hole is removed *after* both circles are honest.' },
                { label: '2πR·dx — the rim is all that matters.', response: 'That prices the *hoop*, not the stave! A ring’s area is the big circle minus the bored hole: **π(R² − r²)**, times the slice’s thickness dx, summed down the barrel: V = π∫(R²−r²)dx. The washer method — my trade, written in Herr Kepler’s grammar.' },
              ]},
              { codex: 'washer-method' },
              { say: 'And not everything round is *revolved*, mind. Some vats we build on a flat base with every cross-board a **square**, or a half-round. Same ledger, different slice: volume = ∫ (area of one cross-section) dx, whatever honest shape the slice may be — square (side)², half-circle (π/8)(width)², triangle as the chisel wills.' },
              { codex: 'cross-sections' },
              { give: 'A perfect oak stave' },
            ],
          },
          { steps: [{ say: 'Square first, subtract second. Tattoo it somewhere you consult often.' }] },
        ],
      },

      {
        id: 'gruber', name: 'Herr Gruber, wine merchant', x: 17, y: 4,
        spec: { skin: '#e3c096', hair: '#2b1d10', hairStyle: 'short', beard: 'mustache', robe: '#6e2a42', robe2: '#581f34', trim: '#caa84f', hat: 'feathercap', hatColor: '#581f34', item: 'none' },
        dialogue: [
          {
            when: '!c8.gruber', sets: 'c8.gruber',
            steps: [
              { say: 'Yes, yes — I am the villain of the famous book. *The merchant with the rod.* Twenty years of fair trade and I shall be remembered as a geometry problem. Well: the geometry cuts both ways, and Herr Kepler showed me how. Now I price by the **average**.' },
              { say: 'The Danube depth-gauge reads h(x) along my mooring; my tax this season runs as f(x) = x² florins per league along the route, x from 0 to 3. What single steady value stands for a whole changing one? Not the endpoints’ average — the **integral’s**: smear the total evenly across the interval.' },
              { ask: 'So: the average value of f(x) = x² on [0, 3]?', options: [
                { label: '3 — average = (1/(3−0))·∫₀³x² dx = (1/3)(9) = 3.', correct: true, insight: 3, response: 'A merchant after my reformed heart: total ∫₀³x²dx = 27/3 = 9, smeared over a width of 3: **3**. Geometrically: the rectangle of height 3 on [0,3] holds exactly the curve’s area. Note the trap I myself once sold: (f(0)+f(3))/2 = 4.5 — the endpoints’ average overcharges; the curve spends most of its journey low.' },
                { label: '4.5 — average the two ends: (0 + 9)/2.', response: 'My old rod, in arithmetic costume! Ends tell you ends; the *journey* runs low and rises late. The honest average weighs every instant: (1/(b−a))∫f = (1/3)(9) = **3**. Endpoint-averaging only works on straight lines, and x² is anything but.' },
                { label: '9 — the total is the average.', response: '∫₀³x² dx = 9 is the *total* — the whole cargo. The average spreads cargo per league: divide by the interval’s width, (1/3)(9) = **3** florins per league. Total and average differ by exactly one division, and so do solvency and bankruptcy.' },
              ]},
              { codex: 'average-value' },
              { say: 'And between two gauges — my buying price p(x) and selling price q(x), q above p — the season’s margin is the **area between the curves**: ∫(top − bottom) dx, sliced wherever the curves cross. Find the crossings first; a margin that goes negative has flipped which curve is on top, and the ledger must flip with it.' },
              { codex: 'area-between' },
              { give: 'A fair-trade receipt, itemized by integral' },
            ],
          },
          { steps: [{ say: 'I still keep the old rod. As a paperweight. On the new geometry.' }] },
        ],
      },

      {
        id: 'susanna', name: 'Susanna Kepler', x: 19, y: 7,
        spec: { skin: '#e3c096', hair: '#6b4a2a', hairStyle: 'bun', robe: '#33506b', robe2: '#28405a', trim: '#caa84f', hat: 'bonnet', hatColor: '#e8dcb4', dress: true, item: 'basket' },
        dialogue: [
          {
            when: '!c8.susanna', sets: 'c8.susanna',
            steps: [
              { say: 'You’ve met my husband, then. Yes — he reformed the wine trade at our own wedding feast. I have made my peace with being married to a man who cannot watch a barrel be priced without founding a science. *(She is, visibly, not displeased.)*' },
              { say: 'His latest parlor trick is on our wedding journey itself. The cart’s **velocity**, he says, tells the whole tale backward: integrate v(t) and you recover the *position* — provided you remember where you began. Position now = position then + ∫ of v between. The Theorem’s own bookkeeping.' },
              { ask: 'He tested me, so I shall test you. The cart runs v(t) = t − 2 leagues/hour for the first four hours — backing out of the yard, then forward. **Displacement** and **total distance**?', options: [
                { label: 'Displacement 0; distance 4 — the signed areas cancel, the odometer’s don’t.', correct: true, insight: 3, response: 'He beamed at me too. ∫₀⁴(t−2)dt = 8 − 8 = **0**: we ended at the gate we left — the wedding party drove in a circle, thank you, Johannes. But the horses worked: ∫₀⁴|v|dt = 2 + 2 = **4 leagues** on the odometer. Displacement is the integral of v; distance is the integral of |v|; split at v = 0 (here t = 2) and mind every sign.' },
                { label: 'Both are 0 — no displacement, no distance.', response: 'Tell that to the horses! The *signed* areas cancel — ∫₀⁴(t−2)dt = 0, back at the gate — but each league was walked: distance = ∫|v| = 2 + 2 = **4**. Velocity’s integral forgives a round trip; the odometer never does. Split the integral where v changes sign.' },
                { label: 'Both are 4 — distance and displacement are synonyms.', response: 'Synonyms only when the cart never reverses! Here v < 0 until t = 2 (backing out), then v > 0. Displacement: ∫₀⁴(t−2)dt = **0** — home again. Distance: ∫₀⁴|t−2|dt = **4**. One word for where you ended, another for what the journey cost; the exam pays for knowing which is which.' },
              ]},
              { codex: 'displacement-distance' },
              { codex: 'position-from-velocity' },
              { say: 'And the rule beneath it all, his favorite sentence in the book — any rate, integrated, yields the **net change**: F(b) = F(a) + ∫_{a}^{b} F′(t)dt. Wine into barrels, leagues into journeys, florins into ledgers. Start where you started; add what the rate accumulated; arrive where you are.' },
              { codex: 'net-change' },
            ],
          },
          { steps: [{ say: 'He calculated our marriage prospects among eleven candidates, you know. Methodically. I won. I remind him of the *methodically* at useful moments.' }] },
        ],
      },
    ],

    objects: [
      {
        id: 'rod', kind: 'artifact', icon: 'cane', name: 'the merchant’s gauging rod', x: 11, y: 9,
        lines: [
          'A brass-tipped oak rod, notched with volume marks — pushed diagonally through a cask’s bunghole to the far rim, read once, trusted absolutely. The Austrian standard for a century, and the spark of the whole affair: one diagonal cannot honor two shapes.',
          'Kepler’s verdict, inked along the shaft by some cellar wit: *“Fast, clever, and right only for the barrel it was calibrated on. For every other cask, see: integration.”* The rod measures one line; the disc method measures the wine.',
        ],
        codex: 'stereometria', insight: 2, set: 'c8.rod',
      },
      {
        id: 'halfbarrel', kind: 'artifact', icon: 'gear', name: 'a sectioned cask', x: 8, y: 4,
        lines: [
          'A demonstration cask sawn clean through, crosswise — Meister Hans’s teaching piece. The cut face is a perfect **ring**: pale oak between two circles, the wine’s room within, the stave’s thickness between.',
          'Chalked on the cut: **A = π(R² − r²)** — and beneath, the whole method in shorthand: *“slice ⇒ area of slice ⇒ ∫ slices. Discs when solid, washers when hollow, squares when the vat is square. The slice is the whole secret.”*',
        ],
        codex: 'slice-philosophy', insight: 2, set: 'c8.halfbarrel',
      },
      {
        id: 'spark8', kind: 'station', icon: 'bolt', name: 'the Lightning Round', x: 4, y: 12,
        set: 'c8.spark', codex: 'area-wrt-y',
        station: {
          type: 'lightning', seconds: 45,
          facts: [
            { q: 'Area between curves = ∫ (top − bottom) dx', t: true },
            { q: 'Disc method: V = π∫ r(x)² dx', t: true },
            { q: 'A washer slice has area π(R − r)²', t: false },
            { q: 'Square cross-sections of side w contribute area w²', t: true },
            { q: 'Average value of f on [a, b] = (f(a) + f(b))/2', t: false },
            { q: 'Displacement can be zero while total distance is positive', t: true },
            { q: 'Total distance traveled = ∫ |v(t)| dt', t: true },
            { q: 'Cross-section volumes always include a factor of π', t: false },
            { q: 's(b) = s(a) + ∫ₐᵇ v(t) dt', t: true },
            { q: 'The average value of x² on [0, 3] is 3', t: true },
          ],
        },
      },
      {
        id: 'forge8', kind: 'station', icon: 'puzzle', name: 'the Step Forge', x: 13, y: 10,
        set: 'c8.forge',
        station: {
          type: 'forge',
          title: 'Washer volume setup',
          prompt: 'The region between y = x and y = x² (0 ≤ x ≤ 1) revolves about the x-axis. Build the volume:',
          steps: [
            'Find the intersections: x = x² at x = 0 and x = 1 — those are the bounds',
            'Measure from the axis: outer radius R = x, inner radius r = x²',
            'One slice’s area: π(R² − r²) = π(x² − x⁴) — square FIRST, subtract second',
            'Assemble the integral: V = π∫₀¹ (x² − x⁴) dx',
            'Evaluate: π(1/3 − 1/5) = 2π/15',
          ],
        },
      },
      {
        id: 'wedding-notice', kind: 'sign', name: 'the wedding ledger, framed', x: 21, y: 5,
        lines: [
          '“ANNO 1613 — KEPLER, Johannes, imperial mathematician, to REUTTINGER, Susanna, of Efferding. Wine for the feast: four casks, gauged by rod.” The figure beside “gauged by rod” has been crossed out — twice, with feeling — and re-totaled in a small, precise astronomer’s hand.',
          'Pinned beneath, a printer’s slip dated 1615: *NOVA STEREOMETRIA DOLIORUM VINARIORUM — Linz. In which the volumes of casks are found by indivisible circles; dedicated, with thanks, to a suspicious bill.* Science advances one grievance at a time.',
        ],
        insight: 1,
      },
    ],
  }],

  outro: {
    title: 'The last Echo: the Theorem entire',
    pages: [
      'The eighth Echo rises from between the barrel staves — and the Tome in your satchel opens itself, pages turning in a wind that smells of orchards, chalk, ink, and Riesling. Slope and sliver, tangent and total, the racing Greek and the counting German: one Theorem, whole at last, holding the derivative and the integral in a single grip: **∫_{a}^{b} f′(x) dx = f(b) − f(a)**.',
      'Kepler will not live to see the grip closed — he dies in 1630, his planet-laws waiting for Newton to explain *why* ellipses. His barrels wait too: Cavalieri sharpens the slicing into a principle (1635), Newton and Leibniz forge the machine, Riemann pours the foundation. Your satchel holds the whole assembly line.',
      'Professor Lemma is waiting on the last page, holding what appears to be — yes. An exam. *“You walked twenty-three centuries for this, apprentice. Twenty questions. Every era. The Continuum grades on the usual scale, and unlike the Continuum, May does not offer retakes. Go and be magnificent.”*',
    ],
  },

  recap: [
    '**Area between curves**: ∫(top − bottom) dx — find intersections first; if the curves cross, split the integral and swap roles.',
    '**Disc method** (solid of revolution, no gap): V = π∫ r(x)² dx. **Washer** (hollow): V = π∫(R² − r²) dx — *square first, subtract second*; radii measured from the axis of revolution.',
    '**Known cross-sections**: V = ∫ A(x) dx — squares (side)², semicircles (π/8)(diameter)², etc. The base curve sets the slice’s width.',
    '**Average value** of f on [a,b]: (1/(b−a))∫_{a}^{b} f dx — the integral’s average, not the endpoints’.',
    '**Motion**: displacement = ∫ v dt (signed); total distance = ∫|v| dt (split where v = 0); position: s(b) = s(a) + ∫_{a}^{b} v dt.',
    '**Net change theorem**: F(b) − F(a) = ∫_{a}^{b} F′(t) dt — integrate any rate to get total change; add the starting value to get the ending value.',
  ],

  codex: {
    'area-between': { term: 'Area between curves', def: 'A = ∫_{a}^{b} (top − bottom) dx, with bounds at the intersection points (solve f = g first). If the curves cross inside the interval, split there and keep (top − bottom) positive on each piece. With sideways regions, integrate (right − left) dy instead.', unit: '8' },
    'disc-method': { term: 'Disc method', def: 'Revolve y = r(x) about the x-axis: each slice is a circle of area π·r(x)², so V = π∫_{a}^{b} r(x)² dx. Square the function *inside* the integral. Example: y = √x on [0,4] about the x-axis gives π∫₀⁴ x dx = 8π. Around other horizontal lines, radius = (curve − axis).', unit: '8' },
    'washer-method': { term: 'Washer method', def: 'A revolved region not touching the axis leaves a hole: each slice is a ring of area π(R² − r²) — outer radius squared minus inner radius squared, each measured from the axis of revolution. V = π∫(R² − r²)dx. NEVER π(R − r)²: square first, subtract second.', unit: '8' },
    'cross-sections': { term: 'Volumes by known cross-sections', def: 'When slices perpendicular to an axis have a known shape on a given base region: V = ∫ A(x) dx. Squares on a base of width w(x): A = w². Semicircles: A = (π/8)w² (w is the diameter). Equilateral triangles: A = (√3/4)w². Geometry sets A; the integral does the stacking.', unit: '8' },
    'average-value': { term: 'Average value of a function', def: 'f_avg = (1/(b−a))∫_{a}^{b} f(x) dx — total accumulation smeared evenly over the interval; the rectangle of height f_avg on [a,b] matches the curve’s area exactly. NOT the average of endpoints (that works only for linear f). Average of x² on [0,3]: (1/3)(9) = 3.', unit: '8' },
    'position-from-velocity': { term: 'Position from velocity', def: 's(b) = s(a) + ∫_{a}^{b} v(t) dt — integrate the velocity, add the starting position (the most-dropped term on free response). Likewise v(b) = v(a) + ∫ a(t)dt. Running positions from a velocity graph = accumulating signed area as you sweep.', unit: '8' },
    'displacement-distance': { term: 'Displacement vs total distance', def: 'Displacement = ∫ v dt (signed — round trips can net zero). Total distance = ∫ |v| dt: find where v = 0, split, and add the pieces’ absolute values. v(t) = t − 2 on [0,4]: displacement 0, distance 4. The odometer-versus-map distinction, worth easy points when respected.', unit: '8' },
    'net-change': { term: 'Net change theorem', def: '∫_{a}^{b} F′(t) dt = F(b) − F(a): the integral of a rate of change is the net change. Water from flow rates, population from growth rates, position from velocity. Units check: (rate units)×(t units) = amount units. “Ending = starting + ∫rate” is the sentence to write.', unit: '8' },
    'kepler-barrels': { term: 'Kepler & the wine barrels (1613–15)', def: 'At his 1613 wedding in Linz, Kepler balked at the merchant’s one-rod diagonal gauging of barrels and worked out cask volumes by summing infinitely thin discs — published as Nova stereometria doliorum vinariorum (1615), a direct ancestor of the definite integral, twenty years before Cavalieri’s principle and seventy before Newton–Leibniz.', unit: '8' },
    'stereometria': { term: 'Nova stereometria (and the best barrel)', def: 'Kepler’s 1615 wine-barrel book computed volumes for dozens of solids of revolution and showed Austrian casks were near-optimal: among barrels measurable by one diagonal rod, theirs maximized volume — an optimization argument (flat maximum ⇒ rod-friendly shape) decades ahead of its tools.', unit: '8' },
    'slice-philosophy': { term: 'The slicing principle', def: 'Every Unit 8 volume is the same three steps: (1) describe one slice’s area A as a function of position; (2) thicken it by dx; (3) integrate. Discs: A = πr². Washers: A = π(R²−r²). Squares: A = side². Kepler sliced casks; Cavalieri made it a principle; Riemann made it rigorous. One idea, three centuries of polish.', unit: '8' },
    'area-wrt-y': { term: 'Integrating with respect to y', def: 'When a region is bounded left-and-right rather than top-and-bottom (or the curves are x = g(y)), slice HORIZONTALLY: A = ∫ (right − left) dy, with y-bounds at the intersections. Rewrite each curve as x in terms of y first (y = √x becomes x = y²). Same idea for volumes about the y-axis: discs π∫(x-radius)² dy.', unit: '8' },
  },

  trial: {
    questions: [
      {
        q: 'The area of the region between y = x and y = x² from x = 0 to 1 is:',
        a: ['1/6', '1/2', '1/3', '5/6'],
        c: 0,
        why: 'On (0,1) the line rides above the parabola: A = ∫₀¹(x − x²)dx = 1/2 − 1/3 = 1/6. Top minus bottom — checking which curve is on top (try x = 1/2: 0.5 vs 0.25) is the step that saves the sign.',
      },
      {
        q: 'The region under y = √x from x = 0 to 4 is revolved about the x-axis. The volume is:',
        a: ['8π', '4π', '16π', '64π/3'],
        c: 0,
        why: 'Discs: V = π∫₀⁴(√x)² dx = π∫₀⁴ x dx = π(16/2) = 8π. The radius gets squared inside the integral — (√x)² = x — before any antidifferentiation happens.',
      },
      {
        q: 'The region between y = x and y = x² (from x = 0 to 1) is revolved about the x-axis. Which integral gives the volume?',
        a: ['π∫₀¹ (x² − x⁴) dx', 'π∫₀¹ (x − x²)² dx', 'π∫₀¹ (x² − x⁴)² dx', '2π∫₀¹ (x − x²) dx'],
        c: 0,
        why: 'Washers: outer radius x (the line, farther from the axis), inner x². V = π∫(R² − r²) = π∫(x² − x⁴)dx. The squared-difference option commits the (R−r)² sin — square each radius separately, then subtract.',
      },
      {
        q: 'A solid has base bounded by y = √x, the x-axis, and x = 4; cross-sections perpendicular to the x-axis are squares. Its volume is:',
        a: ['8', '8π', '16', '4'],
        c: 0,
        why: 'Each slice is a square of side √x, area (√x)² = x: V = ∫₀⁴ x dx = 8. No π — nothing is revolving; the circles only show up when rotation makes them. Cross-section problems are “area of slice, integrated.”',
      },
      {
        q: 'The average value of f(x) = x² on [0, 3] is:',
        a: ['3', '4.5', '9', '27'],
        c: 0,
        why: 'f_avg = (1/(3−0))∫₀³x²dx = (1/3)(27/3) = 3. The endpoint average (0+9)/2 = 4.5 overshoots because x² spends most of the interval below its chord — only linear functions let endpoints speak for the journey.',
      },
      {
        q: 'v(t) = t − 2 m/s on [0, 4]. The particle’s displacement and total distance traveled are:',
        a: ['0 m and 4 m', '4 m and 4 m', '0 m and 0 m', '4 m and 0 m'],
        c: 0,
        why: 'Displacement: ∫₀⁴(t−2)dt = 8 − 8 = 0 (signed areas cancel). Distance: split at v = 0 (t = 2): each half contributes area 2, total ∫|v| = 4. Round trip: zero net, four gross.',
      },
      {
        q: 'v(t) = 3t² and s(0) = 2. Then s(2) = ?',
        a: ['10', '8', '12', '14'],
        c: 0,
        why: 's(2) = s(0) + ∫₀² 3t² dt = 2 + [t³]₀² = 2 + 8 = 10. The starting position rides along — “+ s(a)” is the term the exam watches you forget.',
      },
      {
        q: 'R(t) gives the rate (gal/min) at which a tank drains, with R(t) > 0 meaning water leaves. The tank holds 500 gal at t = 0. The amount at t = 30 is:',
        a: ['500 − ∫₀³⁰ R(t) dt', '500 + R(30)', '∫₀³⁰ R(t) dt', 'R(30) − R(0)'],
        c: 0,
        why: 'Net change: ending = starting + ∫(rate of change). Since R counts water *leaving*, the contents’ rate is −R: 500 − ∫₀³⁰R dt. The bare integral is only the amount drained; subtracting from the start is what answers the question asked.',
      },
    ],
  },
};
