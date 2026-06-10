// CHAPTER III — Leipzig, 1684. AP Unit 3: chain rule, implicit & inverse differentiation.

export const ch03 = {
  id: 'ch03', n: 3,
  title: 'The Notation Machine',
  place: 'Leipzig', date: '1684',
  units: ['3'],
  accent: '#caa84f',
  palette: {
    void: '#120e08',
    floor: '#cdb990', floorAlt: '#bfa87e', floorSpeck: '#9c8862',
    wall: '#8a6f52', wallFace: '#7a5f44', wallDark: '#54412e',
    grass: '#76904e', grassSpeck: '#5f7a3e',
    water: '#4a7a96', waterHi: '#9cc6dc',
    tree: '#4f7a40', treeDark: '#3c6232', trunk: '#5e4226',
    hedge: '#3c6232', hedgeHi: '#4f7a40',
    wood: '#8a5a2e', woodDark: '#5a3c22',
    rug: '#7a2c1e', rugBorder: '#caa84f',
    floorUnder: '#cdb990',
  },

  intro: {
    body: [
      'Leipzig: fair city, book city, the crossroads where half of Europe’s print changes hands. This year its learned journal, the **Acta Eruditorum**, carries six dense pages by a Hanover diplomat: *Nova Methodus pro Maximis et Minimis* — “a new method for maxima and minima... and a remarkable type of calculus for it.”',
      'The author is **Gottfried Wilhelm Leibniz**: lawyer, librarian, philosopher, engineer of windmills and binary arithmetic, a man who thinks in symbols the way others think in words. His **dy/dx** is not just shorthand — it is machinery. Stack the symbols correctly and they *compute for you*.',
      'Nowhere does the machinery shine brighter than on **chains** — functions inside functions, gears turning gears. Meet the printer, the clockmaker, the keeper of ciphers. By the end you will differentiate things that have no business being differentiable.',
    ],
  },

  scenes: [{
    id: 'press',
    map: [
      '##########################',
      '#........................#',
      '#........................#',
      '#...===..................#',
      '#........................#',
      '#.........pppppppppp.....#',
      '#.........pppppppppp.....#',
      '#.........pppppppppp......',
      '#.........pppppppppp.....#',
      '#........................#',
      '#...===..................#',
      '#........................#',
      '#..........cc............#',
      '#........................#',
      '##########################',
    ],
    decors: [
      { type: 'press', x: 3, y: 2 },
      { type: 'gearworks', x: 19, y: 3 },
      { type: 'gearworks', x: 20, y: 10 },
      { type: 'blackboard', x: 12, y: 1, draw: 'tangent' },
      { type: 'stall', x: 4, y: 11, c1: '#7a2c1e', c2: '#efe6c8', c3: '#f2d24b' },
      { type: 'cabinet', x: 16, y: 12 },
    ],
    playerStart: [13, 11],
    portal: { x: 23, y: 7 },
    portalLabel: 'Step through the Echo portal',
    objectives: [
      { flag: 'c3.leibniz', label: 'Learn the d-machinery from Leibniz' },
      { flag: 'c3.brandt', label: 'Count gear-turns with Master Brandt' },
      { flag: 'c3.keller', label: 'Reverse a cipher with Frau Keller' },
      { flag: 'c3.mencke', label: 'Proof the new tables with Dr. Mencke' },
      { flag: 'c3.circle', label: 'Examine the engraved circle plate' },
      { flag: 'c3.mirror', label: 'Examine the looking glass' },
      { flag: 'c3.spark', label: 'Clear the Lightning Round' },
      { flag: 'c3.forge', label: 'Forge a chain-rule derivative' },
    ],

    npcs: [
      {
        id: 'leibniz', name: 'Gottfried Wilhelm Leibniz', x: 14, y: 6,
        spec: { skin: '#e3c096', hair: '#2b1d10', hairStyle: 'short', robe: '#5d3a66', robe2: '#46294e', trim: '#caa84f', hat: 'wig', item: 'scroll' },
        dialogue: [
          {
            when: '!c3.leibniz', sets: 'c3.leibniz',
            steps: [
              { say: 'Ah! A reader! Possibly *the* reader — the Acta’s print run is optimistic. You have seen my six pages? Symbols, my friend. Get the symbols right and the mind is **freed from the labor of thinking**.' },
              { say: 'I write the derivative as a quotient of whispers: **dy/dx** — an infinitely small change in y per infinitely small change in x. Heresy, say the rigorists. *Useful* heresy, say I, because the notation behaves like the fraction it resembles.' },
              { say: 'Behold the masterpiece. Let y depend on u, and u depend on x — a function inside a function. How does y respond to x? **dy/dx = dy/du · du/dx.** The du’s cancel — or appear to, which the symbols don’t mind. They will call it the **chain rule**.' },
              { ask: 'Test the machine: y = sin(3x²). Outer function sin(u), inner u = 3x². What is dy/dx?', options: [
                { label: 'cos(3x²) · 6x — derivative of the outer at the inner, times derivative of the inner.', correct: true, insight: 3, response: '**The machine sings.** dy/du = cos(u) = cos(3x²); du/dx = 6x; multiply: 6x·cos(3x²). Outside-then-inside, always — peel the onion from the outermost layer, and never forget to multiply by the inner’s rate.' },
                { label: 'cos(6x) — differentiate everything at once.', response: 'The machine jams! You must work in layers: outer sin leaves **cos(3x²)** — inner kept intact! — then the inner 3x² contributes its own rate, **6x**. Product: 6x·cos(3x²). The “times du/dx” is the step the careless skip.' },
                { label: 'cos(3x²) — the inner function is along for the ride.', response: 'Almost — you stopped one gear short! cos(3x²) is only dy/du. The inner wheel is *also* turning: du/dx = 6x. Multiply the rates: **6x·cos(3x²)**. In my notation the omission is impossible: dy/du alone is simply not dy/dx.' },
              ]},
              { codex: 'chain-rule' },
              { codex: 'leibniz-notation' },
              { say: 'The chain rule is not one rule among many — it is the *master gear*. ln(g(x)) gives g′/g. e^{g(x)} gives e^{g(x)}·g′. (g(x))ⁿ gives n(g(x))ⁿ⁻¹·g′. Every formula you know acquires a “times g-prime” the moment its argument grows interesting.' },
              { say: 'And for the towers of your future — aˣ = e^{x·ln a}, so **(aˣ)′ = aˣ·ln a**. The machine never stops paying dividends.' },
              { codex: 'general-exp' },
            ],
          },
          { steps: [{ say: 'Newton has his dots, I hear. Dots! You cannot *cancel* a dot. ...Forgive me. We correspond cordially. For now.' }] },
        ],
      },

      {
        id: 'brandt', name: 'Master Brandt, clockmaker', x: 19, y: 5,
        spec: { skin: '#d9a87c', hair: '#9a8c66', hairStyle: 'short', beard: 'short', robe: '#5a4632', robe2: '#46382a', trim: '#caa84f', hat: 'flatcap', hatColor: '#3a2a16', item: 'none' },
        dialogue: [
          {
            when: '!c3.brandt', sets: 'c3.brandt',
            steps: [
              { say: 'Careful of the train — the gear train. Crank turns the brass wheel, brass turns the steel, steel turns the hands. Herr Leibniz stood where you stand and called it “my rule, made of metal.”' },
              { say: 'Count with me. The brass wheel turns **twice** for each turn of the crank. The steel pinion turns **three times** for each turn of the brass.' },
              { ask: 'So the steel turns how fast, per turn of the crank?', options: [
                { label: 'Six times — the rates multiply through the train.', correct: true, insight: 3, response: 'Six, aye: 3 turns-per-brass × 2 brass-per-crank. Rates **multiply through the chain** — dy/dx = dy/du · du/dx, says the philosopher; “count the train,” says the trade. Same gospel.' },
                { label: 'Five times — the rates add up.', response: 'Adding is for *side-by-side* wheels, not stacked ones! Each brass turn drives 3 steel turns, and the crank makes 2 brass turns — so 3 × 2 = **6**. Stacked dependencies multiply. That is the whole chain rule, in brass.' },
                { label: 'Three times — only the last gear matters.', response: 'Then why fit a crank at all? The steel’s 3 is *per brass turn* — and brass itself spins at 2 per crank. Multiply: **6** steel turns per crank. Inner rates never stop mattering; that is the chain rule’s sermon.' },
              ]},
              { codex: 'chain-gears' },
              { say: 'And mind: a clock’s hand has a *position*; the position has a *speed*; the speed has its own rate — the escapement’s nudge. Rate of a rate. Herr Leibniz writes it **d²y/dx²**, the **second derivative**, and you may differentiate as many times as the mechanism demands: f′, f″, f‴...' },
              { codex: 'higher-derivatives' },
              { give: 'A worn brass gear' },
            ],
          },
          { steps: [{ say: 'Every mechanism is a sentence of rates. Some of my clocks are run-on sentences.' }] },
        ],
      },

      {
        id: 'keller', name: 'Frau Keller, keeper of ciphers', x: 6, y: 7,
        spec: { skin: '#e3c096', hair: '#4a2f1d', hairStyle: 'bun', robe: '#33506b', robe2: '#28405a', trim: '#9cc6dc', hat: 'none', dress: true, item: 'book' },
        dialogue: [
          {
            when: '!c3.keller', sets: 'c3.keller',
            steps: [
              { say: 'The fair brings merchants; merchants bring coded ledgers; coded ledgers bring them to me. Every cipher is a function, traveler — and every *useful* cipher has an **inverse**: encode, then decode, and you stand exactly where you began.' },
              { say: 'Picture the cipher as a curve. The decoder is its **mirror across the line y = x** — inputs and outputs trading places. Now, Herr Leibniz asked me a sly question: if the cipher has slope, what slope has the mirror?' },
              { ask: 'My cipher f sends 2 to 5, and near 2 it stretches: f′(2) = 3. The decoder f⁻¹ sends 5 back to 2. Its slope at 5?', options: [
                { label: '1/3 — the mirror flips rise and run, so slopes become reciprocals.', correct: true, insight: 3, response: 'Precisely. Where the cipher stretches by 3, the decoder must *shrink* by 3 to undo it: **(f⁻¹)′(b) = 1/f′(a)**, where b = f(a). Mind the addresses! — the cipher’s slope is read at **2**, the decoder’s at **5**. Wrong address, wrong ledger.' },
                { label: '−3 — the mirror reverses the sign.', response: 'The mirror across y = x swaps **rise with run** — it doesn’t negate. Stretch by 3 forward means shrink by 3 backward: (f⁻¹)′(5) = **1/3**. Reciprocal, not opposite. And note the address-swap: f′ at 2, (f⁻¹)′ at 5.' },
                { label: '3 — undoing happens at the same rate.', response: 'Then encode-then-decode would stretch by 9, and my clients would riot! To undo a stretch of 3 you must compress by 3: **(f⁻¹)′(5) = 1/f′(2) = 1/3**. Reciprocal slopes, mirrored addresses — that is the inverse rule entire.' },
              ]},
              { codex: 'inverse-derivative' },
              { say: 'The same mirror grinds out the famous arc-derivatives. Reflect sine and tangent, apply the reciprocal rule, and out fall **d/dx arcsin x = 1/√(1−x²)** and **d/dx arctan x = 1/(1+x²)**. Two lines for your tables; the exam adores them both.' },
              { codex: 'inverse-trig-derivatives' },
            ],
          },
          { steps: [{ say: 'I never lose a key. I occasionally mislay an empire’s correspondence, but never a key.' }] },
        ],
      },

      {
        id: 'mencke', name: 'Dr. Otto Mencke, editor of the Acta', x: 7, y: 3,
        spec: { skin: '#d9a87c', hair: '#cfc8bb', hairStyle: 'short', beard: 'mustache', robe: '#3c3325', robe2: '#2b2118', trim: '#9a8c66', hat: 'cap', hatColor: '#2b2118', item: 'book' },
        dialogue: [
          {
            when: '!c3.mencke', sets: 'c3.mencke',
            steps: [
              { say: 'Proof pages everywhere — mind your boots. I founded this journal two years ago so that German lands might have what Paris and London have: a place where discoveries *land*. Herr Leibniz’s six pages may be the loudest landing we ever print.' },
              { say: 'But between us: the typesetters bleed. The man writes equations where y refuses to stand alone — curves like **x² + y² = 25**, a circle, where y is tangled with x and won’t be solved out politely.' },
              { ask: 'Leibniz’s remedy — “differentiate the whole sentence” — gives what for dy/dx on that circle?', options: [
                { label: '−x/y: differentiate both sides, remembering y′ tags along whenever y is touched.', correct: true, insight: 3, response: 'Correct: 2x + 2y·(dy/dx) = 0, so **dy/dx = −x/y**. That tag-along dy/dx is the chain rule wearing work clothes — y is secretly a function of x, so touching y costs a y′. They will call it **implicit differentiation**: no need to solve for y at all.' },
                { label: '−x — differentiate each letter as you find it.', response: 'The typesetter’s error! y is not a constant letter — it *moves* with x. By the chain rule, d/dx(y²) = 2y·**dy/dx**. So 2x + 2y·y′ = 0 ⇒ y′ = **−x/y**. Differentiating “the whole sentence” works only if y pays its chain-rule toll.' },
                { label: 'It cannot be done — y must be isolated first.', response: 'So thought everyone until page four! Differentiate both sides as they stand: 2x + 2y·(dy/dx) = 0 ⇒ dy/dx = **−x/y**. The slope arrives without ever solving for y — *that* is the power move called implicit differentiation.' },
              ]},
              { codex: 'implicit-diff' },
              { say: 'Sensible answer, too: at the circle’s point (3, 4) the slope is −3/4 — perpendicular to the radius, as the old geometers always said. New machine, old truths, better speed.' },
              { codex: 'nova-methodus' },
              { give: 'Proof sheet of the Nova Methodus' },
            ],
          },
          { steps: [{ say: 'Subscriptions are also available. The infinite, conveniently, arrives in monthly installments.' }] },
        ],
      },
    ],

    objects: [
      {
        id: 'circle', kind: 'artifact', icon: 'coin', name: 'an engraved circle plate', x: 12, y: 9,
        lines: [
          'A copper printing plate: a circle x² + y² = 25, with tangent lines etched at several points and, at each, the radius meeting it at a perfect right angle.',
          'In the margin, the computation: 2x + 2y·y′ = 0, hence **y′ = −x/y**. At (3, 4): slope −3/4. At (4, 3): −4/3. At (5, 0) the tangent stands vertical — the formula divides by zero and the geometry agrees, which is the kind of agreement worth framing.',
        ],
        codex: 'implicit-tangent', insight: 2, set: 'c3.circle',
      },
      {
        id: 'mirror', kind: 'artifact', icon: 'key', name: 'a merchant’s looking glass', x: 18, y: 8,
        lines: [
          'A polished glass propped against a ciphering desk, tilted at exactly 45 degrees. A curve sketched on the desk reflects in it as another curve — every point (a, b) trading places with (b, a).',
          'Frau Keller’s note, wax-sealed to the frame: *“The mirror is the line y = x. A function and its inverse are reflections in it; their slopes at mirrored points are reciprocals. Steep forward means shallow backward. Nothing undoes for free.”*',
        ],
        codex: 'inverse-functions', insight: 2, set: 'c3.mirror',
      },
      {
        id: 'spark3', kind: 'station', icon: 'bolt', name: 'the Lightning Round', x: 20, y: 8,
        set: 'c3.spark', codex: 'table-chain-rule',
        station: {
          type: 'lightning', seconds: 45,
          facts: [
            { q: 'd/dx sin(x²) = 2x·cos(x²)', t: true },
            { q: 'd/dx (x² + 1)⁵ = 5(x² + 1)⁴', t: false },
            { q: 'If h(x) = f(g(x)), then h′(2) = f′(g(2))·g′(2)', t: true },
            { q: 'For x² + y² = 25, dy/dx = −x/y', t: true },
            { q: 'If f(3) = 7 and f′(3) = 2, then (f⁻¹)′(7) = 1/2', t: true },
            { q: 'd/dx arctan x = 1/√(1 − x²)', t: false },
            { q: 'd/dx ln(5x) = 1/x', t: true },
            { q: 'The second derivative of x⁵ is 20x³', t: true },
            { q: 'd/dx 2ˣ = x·2ˣ⁻¹', t: false },
            { q: 'Implicit differentiation requires solving for y first', t: false },
          ],
        },
      },
      {
        id: 'forge3', kind: 'station', icon: 'puzzle', name: 'the Step Forge', x: 3, y: 8,
        set: 'c3.forge', codex: 'second-deriv-implicit',
        station: {
          type: 'forge',
          title: 'Chain rule, layer by layer',
          prompt: 'Differentiate y = sin(3x²) the way the machine intends:',
          steps: [
            'Name the layers: outer sin(u), inner u = 3x²',
            'Differentiate the outer at the inner: cos(3x²) — inner kept intact',
            'Differentiate the inner: du/dx = 6x',
            'Multiply the rates: dy/dx = 6x·cos(3x²)',
            'Sanity check: no u left anywhere — the answer lives entirely in x',
          ],
        },
      },
      {
        id: 'acta', kind: 'sign', name: 'the Acta Eruditorum board', x: 2, y: 5,
        lines: [
          '“ACTA ERUDITORUM, Leipzig, October 1684: *Nova Methodus pro Maximis et Minimis, itemque Tangentibus... per G.G.L.* — a new method for maxima, minima, and tangents, by a remarkable kind of calculus.”',
          'Six pages that teach d(x + y) = dx + dy, d(xy) = x·dy + y·dx, and the rest of the machine. The first published calculus — three years before Newton’s Principia, decades after Newton’s private notebooks. Remember both halves of that sentence; Europe will spend forty years failing to.',
        ],
        insight: 1,
      },
    ],
  }],

  outro: {
    title: 'The Echo gathers: the priority war',
    pages: [
      'The Echo hums with meshing gears as Leipzig fades. You glimpse the ugliness ahead: by 1699 the whisper — *did the German take it from Newton’s letters?* — becomes pamphlets, then tribunals. In 1712 the Royal Society convenes a committee to judge the dispute; its president is Newton, and its anonymous final report is written by... Newton. The verdict surprises no one.',
      'History’s cooler verdict: **independent discovery**. Newton was first to the mathematics (1665–66, unpublished); Leibniz first to print (1684), with notation so superior that the Continent, computing in dy/dx, races ahead while England, loyal to dots, idles for a century. Symbols, it turns out, are infrastructure.',
      'The Echoes, indifferent to chronology, now drag you *backward* — to a Padua lecture hall in 1609, where a professor with a salary problem and a genius for measurement is about to time the universe with his pulse. The calculus of motion awaits its motion.',
    ],
  },

  recap: [
    '**Chain rule**: dy/dx = dy/du · du/dx — derivative of the outer **evaluated at the inner**, times the derivative of the inner. Gears in a train: rates multiply.',
    'Chain-rule corollaries to know cold: (g(x))ⁿ → n·g^{n−1}·g′; e^{g} → e^{g}·g′; ln(g) → g′/g; (aˣ)′ = aˣ ln a.',
    '**Implicit differentiation**: differentiate both sides in x; every touch of y costs a factor dy/dx; solve for dy/dx. Circle check: x² + y² = 25 ⇒ y′ = −x/y.',
    '**Inverse functions**: (f⁻¹)′(b) = 1/f′(a) where b = f(a) — reciprocal slopes at mirrored points; read each derivative at the right address.',
    '**Inverse trig**: d/dx arcsin x = 1/√(1−x²); d/dx arctan x = 1/(1+x²).',
    '**Higher derivatives**: differentiate again — f″ = (f′)′, written d²y/dx²; position → velocity → acceleration is the chain of everyday life.',
  ],

  codex: {
    'leibniz-notation': { term: 'Leibniz notation (dy/dx)', def: 'Writes the derivative as a ratio of infinitesimal changes. Its genius: it tracks variables explicitly (dy/dt vs dy/dx), carries units, and makes the chain rule (dy/dx = dy/du · du/dx) and related-rates bookkeeping look like fraction algebra. Introduced in print in the 1684 Nova Methodus.', unit: '3' },
    'chain-rule': { term: 'Chain rule', def: 'For composites y = f(g(x)): dy/dx = f′(g(x)) · g′(x) — derivative of the outer function evaluated at the (untouched) inner function, times the derivative of the inner. The #1 lost point: forgetting the “· g′(x).” Example: (sin(3x²))′ = cos(3x²)·6x.', unit: '3' },
    'chain-gears': { term: 'Chain rule as gear trains', def: 'If steel turns 3× per brass turn and brass turns 2× per crank turn, steel turns 6× per crank: stacked rates multiply. Whenever quantity A depends on B and B on C, dA/dC = dA/dB · dB/dC. Composition is a transmission; the chain rule reads its gear ratio.', unit: '3' },
    'general-exp': { term: 'General exponentials & logs', def: 'aˣ = e^{x ln a}, so d/dx aˣ = aˣ·ln a; combined with the chain rule, d/dx a^{g(x)} = a^{g(x)}·ln a·g′(x). Likewise d/dx ln(g(x)) = g′(x)/g(x). The natural base e is exactly the one whose ln-factor equals 1.', unit: '3' },
    'higher-derivatives': { term: 'Higher-order derivatives', def: 'Differentiate repeatedly: f′, f″ = (f′)′, f‴, written d²y/dx², d³y/dx³. f″ measures how the *rate* changes — concavity and acceleration. Example: f(x) = x⁴ has f′ = 4x³, f″ = 12x². Position–velocity–acceleration is the canonical chain.', unit: '3' },
    'implicit-diff': { term: 'Implicit differentiation', def: 'For curves where y isn’t isolated (x² + y² = 25, x·y = sin y, ...): differentiate both sides with respect to x, treating y as y(x) — so every y-term emits a dy/dx by the chain rule — then solve algebraically for dy/dx. Answers may contain both x and y; that’s expected.', unit: '3' },
    'implicit-tangent': { term: 'Tangents to implicit curves', def: 'On x² + y² = 25: y′ = −x/y, so at (3,4) the tangent slope is −3/4 — perpendicular to the radius, confirming classical geometry. Vertical tangents appear where the formula’s denominator vanishes (y = 0 at (±5, 0)). Plug the *point* (both coordinates) into dy/dx.', unit: '3' },
    'inverse-functions': { term: 'Inverse functions (graphs)', def: 'f⁻¹ undoes f: f⁻¹(f(x)) = x. Graphically, f and f⁻¹ are reflections across the line y = x; the point (a, b) on f corresponds to (b, a) on f⁻¹. Only one-to-one (strictly monotonic) functions have inverses — a fact checkable with f′’s sign.', unit: '3' },
    'inverse-derivative': { term: 'Derivative of an inverse', def: '(f⁻¹)′(b) = 1 / f′(f⁻¹(b)) — i.e. 1/f′(a) where b = f(a). Reflection across y = x swaps rise and run, so slopes invert; the evaluation points swap too (f′ at a, (f⁻¹)′ at b). Exam pattern: “f(2) = 5, f′(2) = 3; find (f⁻¹)′(5).” Answer: 1/3.', unit: '3' },
    'inverse-trig-derivatives': { term: 'Inverse trig derivatives', def: 'd/dx arcsin x = 1/√(1−x²); d/dx arctan x = 1/(1+x²); (arccos x)′ = −1/√(1−x²). Derived by the inverse rule: e.g. y = arcsin x means sin y = x, so cos y · y′ = 1 and y′ = 1/cos y = 1/√(1−x²). With the chain rule: d/dx arctan(g) = g′/(1+g²).', unit: '3' },
    'nova-methodus': { term: 'Nova Methodus (1684)', def: 'Leibniz’s six-page paper in Leipzig’s Acta Eruditorum — the first published account of differential calculus: d-notation, rules for sums, products, quotients, powers, applications to tangents, maxima and minima. Print priority: Leibniz 1684; private priority: Newton’s 1665–66 notebooks.', unit: '3' },
    'priority-dispute': { term: 'The Newton–Leibniz priority dispute', def: 'A nationalist feud (c. 1699–1716) over who invented calculus. The Royal Society’s 1712 “investigation” — chaired by its president, Newton, who drafted the report himself — ruled for Newton. Modern verdict: independent discovery. Lasting damage: Britain kept fluxion notation and fell behind the dy/dx-wielding Continent for a century.', unit: '3' },
    'table-chain-rule': { term: 'Chain rule from tables', def: 'Given a table of f, g, f′, g′ values: for h(x) = f(g(x)), h′(a) = f′(g(a))·g′(a) — read g(a) first, look up f′ AT that inner value (not at a!), multiply by g′(a). Reading f′(a) instead of f′(g(a)) is the planted trap in every version of this question.', unit: '3' },
    'second-deriv-implicit': { term: 'Second derivatives, implicitly', def: 'To get d²y/dx² from an implicit curve: differentiate the dy/dx expression again (quotient/product rule as needed), and wherever dy/dx reappears, substitute the expression you already found. Example: x² + y² = 25 gives y′ = −x/y, then y″ = −(y − x·y′)/y² = −(y² + x²)/y³ = −25/y³ after substituting.', unit: '3' },
  },

  trial: {
    questions: [
      {
        q: 'd/dx [ (2x³ + 1)⁵ ] = ?',
        a: ['30x²(2x³ + 1)⁴', '5(2x³ + 1)⁴', '30x(2x³ + 1)⁴', '(6x²)⁵'],
        c: 0,
        why: 'Chain rule: outer power first — 5(2x³+1)⁴ — then multiply by the inner derivative 6x²: total 30x²(2x³+1)⁴. The option without the 6x² is the classic “forgot the inner derivative” trap.',
      },
      {
        q: 'd/dx [ sin(x²) ] = ?',
        a: ['2x cos(x²)', 'cos(2x)', '2x cos(2x)', '−2x cos(x²)'],
        c: 0,
        why: 'Outer sin → cos, keeping the inner x² intact: cos(x²). Then times the inner derivative 2x. Note cos(2x) ≠ cos(x²) — the inner function must be preserved, not differentiated, inside the outer derivative.',
      },
      {
        q: 'If x² + y² = 25, then dy/dx = ?',
        a: ['−x/y', '−x', '25 − 2x', 'x/y'],
        c: 0,
        why: 'Differentiate both sides in x: 2x + 2y·(dy/dx) = 0 — the y² term emits dy/dx by the chain rule. Solve: dy/dx = −x/y. At (3, 4) that’s −3/4, perpendicular to the radius, as a circle’s tangent should be.',
      },
      {
        q: 'f is one-to-one with f(2) = 5 and f′(2) = 3. If g = f⁻¹, then g′(5) = ?',
        a: ['1/3', '1/5', '3', '−3'],
        c: 0,
        why: 'Inverse rule: g′(b) = 1/f′(a) with b = f(a). Here b = 5 sits over a = 2, so g′(5) = 1/f′(2) = 1/3. Reciprocal slope, mirrored evaluation points — both swaps are mandatory.',
      },
      {
        q: 'd/dx [ ln(x² + 1) ] = ?',
        a: ['2x/(x² + 1)', '1/(x² + 1)', '2x·ln(x² + 1)', 'ln(2x)'],
        c: 0,
        why: 'ln(g) differentiates to g′/g: here g = x² + 1, g′ = 2x, giving 2x/(x²+1). The bare 1/(x²+1) forgets the chain rule’s inner factor.',
      },
      {
        q: 'd/dx [ arctan x ] = ?',
        a: ['1/(1 + x²)', '1/√(1 − x²)', '−1/(1 + x²)', 'sec²x'],
        c: 0,
        why: 'A table fact worth cold storage: (arctan x)′ = 1/(1+x²). Its cousin 1/√(1−x²) belongs to arcsin; sec²x is the derivative of tan (the forward function, not the inverse).',
      },
      {
        q: 'If f(x) = x⁴ − 2x², then f″(x) = ?',
        a: ['12x² − 4', '4x³ − 4x', '12x²', '24x'],
        c: 0,
        why: 'Differentiate twice: f′ = 4x³ − 4x, then f″ = 12x² − 4. (4x³ − 4x is only the first stop; 24x would be f‴.) Each differentiation is just the power rule again.',
      },
      {
        q: 'y = e^{3x}. Which gives dy/dx?',
        a: ['3e^{3x}', 'e^{3x}', '3x·e^{3x−1}', 'e³'],
        c: 0,
        why: 'e^{g} → e^{g}·g′ with g = 3x, g′ = 3: dy/dx = 3e^{3x}. The power rule (3x·e^{3x−1}) is illegal here — the variable lives in the exponent, which is exactly what makes it exponential.',
      },
    ],
  },
};
