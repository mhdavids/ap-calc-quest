// CHAPTER VII — St. Petersburg, 1733. AP Unit 7: differential equations.

export const ch07 = {
  id: 'ch07', n: 7,
  title: 'The City of Flowing Ink',
  place: 'St. Petersburg', date: '1733',
  units: ['7'],
  accent: '#7fd0d4',
  palette: {
    void: '#0a0e16',
    floor: '#b9c2cc', floorAlt: '#aab4c0', floorSpeck: '#8794a4',
    wall: '#8a94a0', wallFace: '#78828e', wallDark: '#525a66',
    grass: '#8a9a84', grassSpeck: '#73836e',
    water: '#3a5a7a', waterHi: '#9fd0e8',
    tree: '#4f6e50', treeDark: '#3c5840', trunk: '#5e4a36',
    hedge: '#3c5840', hedgeHi: '#4f6e50',
    wood: '#7a5a36', woodDark: '#54412e',
    rug: '#33506b', rugBorder: '#caa84f',
    night: true,
  },

  intro: {
    body: [
      'St. Petersburg in winter: a city decreed into existence on a frozen marsh, lamps burning at three in the afternoon, the Neva a sheet of ice with a current still muttering beneath. In the Academy of Sciences, one lamp burns latest of all. It belongs to **Leonhard Euler**, twenty-six years old, who will publish more mathematics than any human being before or since.',
      'Euler’s instrument is the **differential equation** — a sentence that states not what a quantity *is*, but the law its **rate of change** obeys: dy/dx = something. Find the unknown curve from the law of its slope. Half of physics is about to be written in this grammar.',
      'His friend Daniel Bernoulli is packing for Basel — you’ve caught the last winter of their collaboration. Walk the embankment: read the river’s arrows, audit the fur ledgers, and learn to solve the sentences that motion writes.',
    ],
  },

  scenes: [{
    id: 'embankment',
    night: true,
    map: [
      '##########################',
      '#~~~~~~~~~~~~~~~~~~~~~~~~#',
      '#~~~~~~~~~~~~~~~~~~~~~~~~#',
      '#~~~~~~~~~~~~~~~~~~~~~~~~#',
      '#........................#',
      '#..L.........L........L..#',
      '#........................#',
      '#........................#',
      '#....===.................#',
      '#........................#',
      '#..L..........L.......L..#',
      '#........................#',
      '#........................,',
      '#........................#',
      '##########################',
    ],
    decors: [
      { type: 'flowarrows', x: 3, y: 1 },
      { type: 'flowarrows', x: 9, y: 2 },
      { type: 'flowarrows', x: 16, y: 1 },
      { type: 'flowarrows', x: 21, y: 2 },
      { type: 'bridge', x: 11, y: 3 },
      { type: 'hall', x: 17, y: 6, tint: '#b9cdd6' },
      { type: 'blackboard', x: 5, y: 6, draw: 'slope' },
      { type: 'fireplace', x: 12, y: 8 },
    ],
    playerStart: [12, 12],
    portal: { x: 24, y: 12 },
    portalLabel: 'Step through the Echo portal',
    objectives: [
      { flag: 'c7.euler', label: 'Audit Euler’s sentences of change' },
      { flag: 'c7.orlov', label: 'Read the river with Kapitan Orlov' },
      { flag: 'c7.volkova', label: 'Balance Volkova’s compounding ledger' },
      { flag: 'c7.daniel', label: 'Help Daniel Bernoulli pack (and separate)' },
      { flag: 'c7.mishka', label: 'Rescue Mishka’s cooling coffee' },
      { flag: 'c7.letters', label: 'Examine the outgoing post' },
      { flag: 'c7.spark', label: 'Clear the Lightning Round' },
      { flag: 'c7.forge', label: 'Forge a separation of variables' },
    ],

    npcs: [
      {
        id: 'euler', name: 'Leonhard Euler', x: 9, y: 7,
        spec: { skin: '#e3c096', hair: '#6b4a2a', hairStyle: 'short', robe: '#5b4a5e', robe2: '#46384a', trim: '#caa84f', hat: 'headscarf', hatColor: '#8a94a0', item: 'notebook' },
        dialogue: [
          {
            when: '!c7.euler', sets: 'c7.euler',
            steps: [
              { say: 'Come in, come in — mind the manuscripts. All forty of them. The Academy pays by the page, and I... cooperate. You’ve brought Echoes; I can hear them humming. Then you know derivatives. Good. Tonight we run the machine **backward from a law**.' },
              { say: 'A **differential equation** is a sentence about slope: dy/dx = x·y says *“wherever you stand, your slope equals your coordinates’ product.”* The unknown is not a number — it is a whole **curve**. To solve is to find every curve that obeys the law.' },
              { ask: 'Quick audit, then. Does y = e^{3x} obey the law dy/dx = 3y?', options: [
                { label: 'Yes — its derivative is 3e^{3x}, which is exactly 3 times itself.', correct: true, insight: 3, response: 'Audit passed: differentiate, substitute, *verify* — y′ = 3e^{3x} = 3y. ✓ And note: y = 5e^{3x}, y = −2e^{3x}... all obey too. The **general solution** y = Ce^{3x} is a whole family; an **initial condition** — one point the curve must pass through — picks the single member. Law plus starting point equals destiny.' },
                  { label: 'No — the derivative of e^{3x} is e^{3x}.', response: 'The chain rule taps your shoulder: d/dx e^{3x} = 3e^{3x} — the inner 3x pays its toll of 3. And 3e^{3x} is precisely 3y. ✓ The audit is always the same: differentiate the candidate, substitute both sides, demand equality *everywhere*. This one passes with honors.' },
                  { label: 'Impossible to check without solving the equation first.', response: 'Backwards, my friend — *checking* is the easy direction and needs no solving at all! Differentiate the candidate: y′ = 3e^{3x}. Substitute: is 3e^{3x} = 3·e^{3x}? It is. ✓ Verification is differentiation plus honesty. Solving is the hard direction; we save it for after supper.' },
              ]},
              { codex: 'diffeq' },
              { codex: 'verify-solution' },
              { codex: 'general-particular' },
              { say: 'Why such sentences rule the world: nature rarely announces *amounts*. She announces **laws of change** — cooling proportional to excess warmth, growth proportional to the crowd, force proportional to stretch. Write the law as an equation of rates; the curve that obeys it is the future.' },
            ],
          },
          { steps: [{ say: 'Later I shall lose an eye, then both, and dictate mathematics faster than ever. The page count must not suffer. *(He says this cheerfully, as a man discussing the weather.)*' }] },
        ],
      },

      {
        id: 'orlov', name: 'Kapitan Orlov, river pilot', x: 6, y: 4,
        spec: { skin: '#d9a87c', hair: '#cfc8bb', hairStyle: 'short', beard: 'mutton', robe: '#33506b', robe2: '#28405a', trim: '#9fd0e8', hat: 'sailor', hatColor: '#28405a', item: 'lantern' },
        dialogue: [
          {
            when: '!c7.orlov', sets: 'c7.orlov',
            steps: [
              { say: 'See the arrows the ice-cutters scratch on the river? Current marks. At every point of the Neva, an arrow: *here the water runs so*. No arrow tells you a whole voyage — but stand anywhere, and you know which way you’d drift.' },
              { say: 'Herr Euler does the same to equations. dy/dx = x + y: at every point (x, y) of the chart, compute the slope, scratch a tiny dash with that tilt. A field of dashes — a **slope field** — the equation’s current, drawn on the page.' },
              { ask: 'For dy/dx = x + y, where do the dashes lie flat — slope zero?', options: [
                { label: 'All along the line y = −x.', correct: true, insight: 3, response: 'A pilot’s eye! Slope zero where x + y = 0 — the whole diagonal y = −x is a line of level dashes. That is the trick of reading fields: find where the formula makes the slopes **zero**, **positive**, **steep**, **identical along a line** — and the field’s portrait paints itself. To sail a solution: start at your initial point and follow the dashes downstream.' },
                { label: 'Only at the origin, where both coordinates vanish.', response: 'The origin qualifies — but so does every point where the *sum* dies: (1, −1), (−3, 3)... the whole line **y = −x** lies flat. A slope field’s zeros are usually *curves*, not lonely points: set the right side to zero and read the equation of the calm water.' },
                { label: 'Along the x-axis, where y = 0.', response: 'On the x-axis the formula says slope = x + 0 = x — flat only at the origin, tilting everywhere else! The calm line is where x + y = 0: the diagonal **y = −x**. Always interrogate the *formula*, not the axes; the axes are merely furniture.' },
              ]},
              { codex: 'slope-fields' },
              { say: 'And when the Academy hands you a *picture* of a field and asks which equation drew it: check whether the dashes change as you move **horizontally** (then x is in the formula), **vertically** (then y is), or both. A field constant along verticals smells of dy/dx = f(x) alone. Elimination, pilot-style.' },
              { codex: 'slope-field-reading' },
            ],
          },
          { steps: [{ say: 'In spring the arrows melt and the equation updates itself. The Neva is a restless author.' }] },
        ],
      },

      {
        id: 'volkova', name: 'Gospozha Volkova, fur merchant', x: 18, y: 9,
        spec: { skin: '#dba778', hair: '#2b1d10', hairStyle: 'bun', robe: '#7a2c1e', robe2: '#5e2218', trim: '#caa84f', hat: 'headscarf', hatColor: '#e8dcb4', dress: true, item: 'basket' },
        dialogue: [
          {
            when: '!c7.volkova', sets: 'c7.volkova',
            steps: [
              { say: 'Sables, silver, and arithmetic — the three pillars of this house. Herr Euler audits my ledgers for amusement. He says my money and his curves obey the same law, and the law is: **growth proportional to the pile**.' },
              { say: 'Interest breeds interest: dP/dt = k·P. The bigger the pile, the faster it grows — and the only curves that obey are the exponentials, **P = P₀·e^{kt}**. Nothing else in mathematics is its own rate, scaled.' },
              { ask: 'My rival’s warehouse of pelts, alas, obeys the same sentence with k negative: dN/dt = −0.2·N, moths. What does the minus sign decree?', options: [
                { label: 'Exponential decay — the stock shrinks at 20% of its current size per unit time, halving on a fixed schedule.', correct: true, insight: 3, response: 'Precisely: N = N₀e^{−0.2t}, each year losing a fifth *of what remains* — fast ruin at first, slow ruin later, never quite zero. The fixed **half-life** is the signature: equal fractions in equal times. Radioactive rocks, cooling embers, my rival’s inventory — one law, many tragedies.' },
                { label: 'The stock loses a fixed 20 pelts every year.', response: 'That would be dN/dt = −20, a *constant* rate — a straight line marching to zero. The moths are proportional creatures: −0.2·**N** eats a fifth of *whatever remains* — exponential decay N₀e^{−0.2t}, with its fixed half-life and its long, asymptotic mercy. Read whether the rate carries the variable: that is the whole diagnosis.' },
                { label: 'Decay so total the warehouse empties in five years.', response: 'Five years takes it to N₀e^{−1} ≈ 37% — wounded, not empty! Exponential decay never reaches zero; it halves on a fixed schedule (here every ln2/0.2 ≈ 3.5 years) and limps on forever. The asymptote is the moths’ one act of restraint.' },
              ]},
              { codex: 'exponential-model' },
              { codex: 'ky-solution' },
              { say: 'Euler’s rule of recognition, stitched into my account book: see **dy/dt = k·y**, write **y = y₀e^{kt}** without further ceremony. Doubling time or half-life fixed by ln 2 / |k|. The exam, he predicts, will reward the reflex.' },
              { give: 'A sable-trimmed glove' },
            ],
          },
          { steps: [{ say: 'Compound interest is the eighth wonder, someone will say. In this house we simply call it Tuesday.' }] },
        ],
      },

      {
        id: 'daniel', name: 'Daniel Bernoulli', x: 21, y: 10,
        spec: { skin: '#e3c096', hair: '#4a2f1d', hairStyle: 'short', robe: '#3c5840', robe2: '#2e4432', trim: '#caa84f', hat: 'tricorne', item: 'none' },
        dialogue: [
          {
            when: '!c7.daniel', sets: 'c7.daniel',
            steps: [
              { say: 'Mind the crate — that one is eight years of hydrodynamics. Yes, I’m leaving: Basel has offered, and my health has voted with it. Leonhard stays. The mathematics, fortunately, posts well.' },
              { say: 'A parting lesson, since you’re here — the workhorse for solving these slope-sentences. When the equation lets you herd **all the y’s to one side and all the x’s to the other**, do it, then integrate both sides. We call it **separation of variables**, and packing has made me excellent at it.' },
              { ask: 'Separate and solve: dy/dx = x/y.', options: [
                { label: 'y dy = x dx, so y²/2 = x²/2 + C — the family y² − x² = C, hyperbolas.', correct: true, insight: 3, response: 'Cleanly crated: integrate both sides, keep **one** C (two constants merge into one — they always do), and the family appears: hyperbolas filling the plane, one through every port. Hand me an initial condition — say y(0) = 2 — and C = 4 picks the single curve y = √(x² + 4). General law, particular voyage.' },
                { label: 'Integrate the right side only: y = x²/2 + C.', response: 'Then dy/dx would be x, not x/y — the audit fails! Both sides must pay: y dy = x dx ⇒ **y²/2 = x²/2 + C**. Separation is bookkeeping: every variable travels with its own differential, and *each side* gets integrated. One C suffices; constants are sociable.' },
                { label: 'It cannot be separated — x and y share a fraction.', response: 'Sharing a fraction is *how* they separate! Multiply by y, by dx: **y dy = x dx** — y’s left, x’s right, perfectly sorted. Integrate: y²/2 = x²/2 + C. Inseparable is dy/dx = x + y (a sum resists herding); products and quotients pack beautifully.' },
              ]},
              { codex: 'separation' },
              { codex: 'initial-condition' },
              { say: 'And when an initial condition rides along: solve **first**, then feed in the point, fix C, and — the courtesy graders demand — solve for y if asked, minding signs and domains. A solution must live on an interval containing its starting point; do not let your curve sail through its own asymptote.' },
              { give: 'Daniel’s forwarding address' },
            ],
          },
          { steps: [{ say: 'Papa Johann taught us calculus and competition. I recommend only the first. *(He looks tired and fond.)*' }] },
        ],
      },

      {
        id: 'mishka', name: 'Mishka, the Academy’s coffee boy', x: 14, y: 9,
        spec: { skin: '#c98c5a', hair: '#2b1d10', hairStyle: 'short', robe: '#5a4632', robe2: '#46382a', trim: '#b9c2cc', hat: 'flatcap', hatColor: '#46382a', item: 'candle' },
        dialogue: [
          {
            when: '!c7.mishka', sets: 'c7.mishka',
            steps: [
              { say: 'Coffee for Herr Euler — third pot tonight — and by the time I cross this courtyard it is *Neva tea*, sir says. He made me an equation about it. An equation! About my coffee!' },
              { say: 'He says the cup loses warmth **in proportion to how much warmer it is than the night**: dT/dt = −k(T − T_{air}). Roaring hot, it cools fast; nearly cold, it dawdles. “Newton’s law of cooling,” though the cup is Russian.' },
              { ask: 'So as I run, the gap between coffee and night air...', options: [
                { label: 'Decays exponentially — big gaps close fast, small gaps linger; the cup approaches air temperature but never quite reaches it.', correct: true, insight: 3, response: 'Just what sir said! Call the gap u = T − T_{air}: then du/dt = −k·u — Volkova’s moths in a teacup — so u = u₀e^{−kt}. Separable, solvable, and the cup’s fate is an asymptote: forever *approaching* the cold, never arriving. Sir says to tell you: “the same equation, wearing different weather.”' },
                { label: 'Closes at a steady rate — equal degrees lost in equal minutes.', response: 'Were it steady, the law would read dT/dt = −k, no gap in sight! But the law charges *proportional* to the gap: scalding loses degrees in gulps, lukewarm in sips. The gap u = T − T_{air} obeys du/dt = −ku — exponential decay, asymptotic to the night. Sir is very firm about this and his coffee is very cold.' },
              ]},
              { codex: 'cooling' },
              { give: 'A (briskly cooling) cup of coffee' },
            ],
          },
          { steps: [{ say: 'Sir drinks the cold coffee anyway. “The limit exists,” he says, “and I am drinking it.”' }] },
        ],
      },
    ],

    objects: [
      {
        id: 'letters', kind: 'artifact', icon: 'scroll', name: 'the outgoing post', x: 4, y: 8,
        lines: [
          'A sledge-load of sealed letters bound for Basel, Berlin, Paris, London — Euler’s correspondence, a postal service with one customer. Estimates of his lifetime output run to **30,000 pages**; a fair fraction departed from this embankment.',
          'One envelope, unsealed, holds a single line for a struggling student: *“An equation of rates is a prophecy: it does not tell you where you are; it tells you where standing anywhere leads. Add where you started, and the prophecy becomes a route.”* — General solution, meet initial condition.',
        ],
        codex: 'euler-petersburg', insight: 2, set: 'c7.letters',
      },
      {
        id: 'spark7', kind: 'station', icon: 'bolt', name: 'the Lightning Round', x: 4, y: 11,
        set: 'c7.spark', codex: 'growth-words',
        station: {
          type: 'lightning', seconds: 45,
          facts: [
            { q: 'y = Ce^{kx} solves dy/dx = ky', t: true },
            { q: 'A slope field draws a segment of slope f(x, y) at each grid point', t: true },
            { q: 'dy/dx = x + y is separable', t: false },
            { q: 'An initial condition selects one curve from the general family', t: true },
            { q: 'If dP/dt = 0.03P, then P grows at 3% of its current size per unit time', t: true },
            { q: 'dy/dt = −5 describes exponential decay', t: false },
            { q: 'Verifying a proposed solution requires solving the equation first', t: false },
            { q: 'For dy/dx = y², separation gives ∫ y⁻² dy = ∫ dx', t: true },
            { q: 'Exponential decay reaches zero in finite time', t: false },
            { q: 'In the slope field for dy/dx = x², every dash in a vertical column has the same tilt', t: true },
          ],
        },
      },
      {
        id: 'forge7', kind: 'station', icon: 'puzzle', name: 'the Step Forge', x: 16, y: 12,
        set: 'c7.forge',
        station: {
          type: 'forge',
          title: 'Separation of variables',
          prompt: 'Solve dy/dt = ky with y(0) = y₀ — the AB classic, in order:',
          steps: [
            'Separate the variables: dy/y = k dt',
            'Integrate both sides: ln|y| = kt + C',
            'Exponentiate to free y: y = Ce^{kt}',
            'Apply the initial condition y(0) = y₀: C = y₀',
            'State the particular solution: y = y₀e^{kt}',
          ],
        },
      },
      {
        id: 'icesign', kind: 'sign', name: 'the ice-cutters’ board', x: 9, y: 4,
        lines: [
          '“CURRENT MARKS, WINTER 1733 — scratched at each station by order of the harbor. Trust the arrow where you STAND, not where you wish to be.” The board diagrams the dashes: level along one diagonal, steepening away from it.',
          'Below, chalked in a precise hand: *A solution curve is a skater who at every instant glides along the local dash. Two skaters from different starts never meet — their paths tile the river. — L.E.*',
        ],
        insight: 1,
      },
      {
        id: 'crate-manifest', kind: 'sign', name: 'Daniel’s crate manifest', x: 22, y: 11,
        lines: [
          '“BERNOULLI, D. — BASEL VIA LÜBECK. Contents: hydrodynamica (manuscript), instruments (brass), separation anxiety (acute).” The customs officer has stamped it twice and underlined nothing.',
          'A postscript in another hand: *Eight St. Petersburg years: the mechanics of flowing water, the mathematics of risk, and one friendship that will outlast the feud his father starts about it. Write often. — L.E.*',
        ],
        insight: 1,
      },
    ],
  }],

  outro: {
    title: 'The Echo gathers: the unstoppable pen',
    pages: [
      'The Echo settles, smelling of ink, sable, and cooling coffee. Euler’s St. Petersburg decades bracket a Berlin interlude; he returns in 1766 to a city he can barely see. A botched cataract operation in 1771 finishes the work the first fever began: near-total blindness. His output — dictated to sons and students around a great table — **increases**. Half of all mathematics published in Europe in his last decades flows through this one diminishing lamp. “Now I will have fewer distractions,” he is reported to have said of the dark.',
      'His grammar conquers everything: e and π and i marshaled into one impossible equation; mechanics rewritten as differential equations; the bridges of Königsberg walked into a new science of networks. When he dies in 1783 — mid-calculation, tea in hand, a grandchild nearby — the eulogy says simply: *he ceased to calculate and to live.*',
      'One Echo remains. The Tome flips backward past all of them — past Göttingen, past the orchard — to **1615**, a wine cellar in Linz, and a wedding where the mathematician-groom is about to be overcharged for a barrel. The last piece of your Theorem is shaped, fittingly, like a cask.',
    ],
  },

  recap: [
    'A **differential equation** states a law for the rate: dy/dx = f(x, y). Its solutions are **curves**; the **general solution** carries a constant C; an **initial condition** selects the particular one.',
    '**Verify** a proposed solution by differentiating and substituting both sides — no solving required.',
    '**Slope fields**: dashes of slope f(x, y) at each point; read zeros/signs/steepness from the formula (e.g. dy/dx = x + y is flat along y = −x); solutions follow the dashes through the initial point.',
    '**Separation of variables**: herd y’s (with dy) one side, x’s (with dx) the other, integrate both sides, ONE constant; apply the initial condition, then solve for y minding signs and domain.',
    '**dy/dt = ky ⇔ y = y₀e^{kt}**: growth/decay proportional to amount; doubling time / half-life = ln 2/|k|. Distinguish from constant-rate (linear) change: does the rate mention y?',
    '**Newton’s cooling** (enrichment): dT/dt = −k(T − T_{env}) — the *gap* decays exponentially; temperature approaches the environment asymptotically.',
  ],

  codex: {
    'diffeq': { term: 'Differential equation', def: 'An equation relating a function to its derivative(s): dy/dx = x·y, dP/dt = kP, dT/dt = −k(T − A). The unknown is a function/curve, not a number. “Solving” means finding all functions that satisfy the law; most of physics states its laws exactly this way.', unit: '7' },
    'verify-solution': { term: 'Verifying solutions', def: 'To check whether y = φ(x) solves a differential equation: differentiate φ, substitute φ and φ′ into the equation, and confirm identity for all x. No solving needed — e.g. y = e^{3x} has y′ = 3e^{3x} = 3y ✓. A guaranteed-points AP skill; the chain rule is the usual stumble.', unit: '7' },
    'general-particular': { term: 'General vs particular solutions', def: 'The general solution carries an arbitrary constant — y = Ce^{kx}, y² = x² + C — one curve per C, a family tiling the plane. An initial condition y(x₀) = y₀ fixes C, selecting the particular solution through that point. Law + starting point = unique forecast.', unit: '7' },
    'slope-fields': { term: 'Slope fields', def: 'At each grid point (x, y), draw a short segment with slope dy/dx = f(x, y): the equation’s “current chart.” Solution curves thread the field, tangent to every dash they pass. Sketching a solution = entering at the initial point and following the flow both directions.', unit: '7' },
    'slope-field-reading': { term: 'Reading & matching slope fields', def: 'Interrogate the formula: Where is the slope 0 (flat dashes)? Positive/negative? Where steep? Does the field change along horizontal moves (x appears), vertical moves (y appears), or both? Fields uniform in the vertical direction come from dy/dx = f(x); uniform horizontally, from f(y). Elimination wins these.', unit: '7' },
    'separation': { term: 'Separation of variables', def: 'For dy/dx = g(x)·h(y): rewrite as dy/h(y) = g(x) dx, integrate both sides, merge constants into one C. The only solving technique AB tests. Sums like x + y do NOT separate. After integrating, apply the initial condition, then isolate y (sign/domain care: the solution lives on an interval around x₀).', unit: '7' },
    'initial-condition': { term: 'Initial conditions & domains', def: 'y(x₀) = y₀ pins down C — apply it after integrating. When isolating y from y² = … take the sign matching y₀. The particular solution’s domain is the largest interval containing x₀ on which it’s defined (a solution may not cross its own asymptote — e.g. y = 1/(1−x) from y(0)=1 lives on x < 1).', unit: '7' },
    'exponential-model': { term: 'Exponential growth & decay', def: 'When a quantity changes at a rate proportional to itself — dy/dt = ky — the solution is y = y₀e^{kt}: growth for k > 0, decay for k < 0. Signatures: equal *fractions* in equal times, fixed doubling time or half-life ln2/|k|, an asymptote at 0 for decay. Constant-rate change (dy/dt = c) is linear, not exponential — check whether the rate mentions y.', unit: '7' },
    'ky-solution': { term: 'The reflex: dy/dt = ky ⇒ y = y₀e^{kt}', def: 'Memorize the equivalence in both directions — AP questions state one side and expect the other instantly. Derivation when demanded: separate (dy/y = k dt), integrate (ln|y| = kt + C), exponentiate (y = ±e^{C}e^{kt} = y₀e^{kt}).', unit: '7' },
    'cooling': { term: 'Newton’s law of cooling (enrichment)', def: 'dT/dt = −k(T − T_{env}): the rate of cooling is proportional to the temperature *gap*. Substitute u = T − T_{env} and it becomes du/dt = −ku — exponential decay of the gap, so T approaches the environment asymptotically. A separable-equations workout with a storyline.', unit: '7' },
    'euler-petersburg': { term: 'Euler in St. Petersburg', def: 'Recruited to the new Russian Academy at 20 (1727), Euler became its mathematical engine: ~30,000 pages over a lifetime, spanning a Berlin period (1741–66) and a return to Petersburg, undiminished — accelerated, even — by near-total blindness from 1771. The most prolific mathematician in history; e, f(x), Σ, and i are all his notation.', unit: '7' },
    'growth-words': { term: 'Translating growth language', def: '“Rate of change proportional to the amount present” ⇒ dy/dt = ky ⇒ y = y₀e^{kt}. “Decreases at a rate proportional to…” ⇒ k < 0. “Grows at a constant rate” ⇒ dy/dt = c (LINEAR, not exponential). “Proportional to the difference between y and A” ⇒ dy/dt = k(y − A). The exam tests the translation more than the solving — underline the rate sentence and transcribe it symbol for symbol.', unit: '7' },
  },

  trial: {
    questions: [
      {
        q: 'Which function is a solution of dy/dx = 3y?',
        a: ['y = 5e^{3x}', 'y = 3x + 5', 'y = e^{x³}', 'y = 5e^{x} + 3'],
        c: 0,
        why: 'Verify by substitution: y = 5e^{3x} gives y′ = 15e^{3x} = 3·(5e^{3x}) = 3y ✓. The linear option has constant slope 3 (not 3y); the others fail their audits similarly. Any Ce^{3x} works — the C survives differentiation untouched.',
      },
      {
        q: 'In the slope field for dy/dx = x + y, the segments are horizontal at exactly the points where:',
        a: ['y = −x', 'x = 0', 'y = 0', 'y = x'],
        c: 0,
        why: 'Horizontal means slope zero: x + y = 0, i.e. the line y = −x. Slope-field zeros are found by setting the formula to zero — they form curves (here a line), not just special points on the axes.',
      },
      {
        q: 'The general solution of dy/dx = x/y is:',
        a: ['y² = x² + C', 'y = x²/2 + C', 'y = Ce^{x}', 'y² = C − x²... only'],
        c: 0,
        why: 'Separate: y dy = x dx; integrate: y²/2 = x²/2 + C₁, i.e. y² = x² + C. (Integrating only one side gives the x²/2 + C impostor — both sides pay.) One merged constant suffices.',
      },
      {
        q: 'dy/dx = 2x with y(1) = 5. The particular solution is:',
        a: ['y = x² + 4', 'y = x² + 5', 'y = 2x + 3', 'y = x² − 4'],
        c: 0,
        why: 'Antidifferentiate: y = x² + C. Feed the initial condition: 5 = 1 + C ⇒ C = 4. The “+5” trap bolts the initial y-value on without checking it at x = 1 — always substitute the point into the *solved* form.',
      },
      {
        q: 'A population satisfies dP/dt = 0.04P, P(0) = 200. Then P(t) = ?',
        a: ['200e^{0.04t}', '200 + 0.04t', '200(1.04)^{t}... exactly', '0.04·200·t'],
        c: 0,
        why: 'Rate proportional to size ⇒ exponential: P = P₀e^{kt} = 200e^{0.04t}. The linear options describe constant-rate growth. (Annual compounding 1.04^t is close but not the solution of the *continuous* law — e^{0.04} ≈ 1.0408.)',
      },
      {
        q: 'For dy/dx = y, which best describes the slope field?',
        a: ['Flat along the x-axis; dashes steepen as |y| grows; identical along any horizontal line', 'Flat along the y-axis; steepens as |x| grows', 'All dashes parallel, slope 1', 'Flat along y = −x'],
        c: 0,
        why: 'Slope = y: zero when y = 0 (the x-axis), bigger as |y| grows, and unchanged as you slide horizontally (x is absent from the formula). “Uniform along horizontals” is the fingerprint of dy/dx = f(y).',
      },
      {
        q: 'dy/dx = y² with y(0) = 1. The particular solution is:',
        a: ['y = 1/(1 − x)', 'y = e^{x²}', 'y = 1/(1 + x)', 'y = x²/2 + 1'],
        c: 0,
        why: 'Separate: y⁻² dy = dx ⇒ −1/y = x + C. At (0, 1): −1 = C. So −1/y = x − 1 ⇒ y = 1/(1 − x), valid on x < 1 (the solution stops at its asymptote). Check: y′ = 1/(1−x)² = y² ✓.',
      },
      {
        q: 'Which differential equation is separable?',
        a: ['dy/dx = x·y', 'dy/dx = x + y', 'dy/dx = sin(x + y)', 'dy/dx = x + y²'],
        c: 0,
        why: 'x·y factors as g(x)·h(y) — herd and integrate: dy/y = x dx. Sums (and functions of x + y) interleave the variables and refuse to factor; AB’s solving tool applies only when the right side is a clean product.',
      },
    ],
  },
};
