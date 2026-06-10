// CHAPTER II — Woolsthorpe, 1666. AP Unit 2: the derivative, defined and computed.

export const ch02 = {
  id: 'ch02', n: 2,
  title: 'The Plague-Year Orchard',
  place: 'Woolsthorpe', date: '1666',
  units: ['2'],
  accent: '#8fbf6a',
  palette: {
    void: '#0e1410',
    floor: '#cdbd92', floorAlt: '#c0ae82', floorSpeck: '#a39068',
    wall: '#a89a78', wallFace: '#968866', wallDark: '#6e6248',
    grass: '#7fa055', grassSpeck: '#688a44',
    water: '#5d8fb0', waterHi: '#a3cade',
    tree: '#5d8a48', treeDark: '#467038', trunk: '#6b4a2a',
    hedge: '#46703a', hedgeHi: '#5d8a48',
    wood: '#8a5a2e', woodDark: '#5a3c22',
    rug: '#7a5a3a', rugBorder: '#caa84f',
  },

  intro: {
    body: [
      'Cambridge is shut. The **plague** stalks the towns, the colleges have scattered, and a 23-year-old scholar has been sent home to his mother’s farm with nothing to do. For most of England these are the lost years. For **Isaac Newton**, 1665–66 is the *annus mirabilis* — the year of miracles.',
      'Here, in this orchard, he is building a mathematics of **motion and change**. His question sounds innocent: not “how far did it fall?” but “**how fast is it falling right now** — at this very instant?” Average speed needs a time interval. An instant has none. The answer will need a limit.',
      'He calls his method **fluxions**. The world will call it the **derivative**. Talk to the household, watch the apples — and keep clear of the bonfire smoke; it’s 1666, and they burn rags against the plague.',
    ],
  },

  scenes: [{
    id: 'orchard',
    map: [
      '##########################',
      '#,,,,,,,,,,,,,,,,,,,,,,,,#',
      '#,,,,,,,,,,,,,,,,,,,,,,,,#',
      '#,,,,,,,,,,,,,,,,,T,,,,,,#',
      '#,,,,,,,,,,,,,,,,,,,,,,,,#',
      '#,,,,,,,,,,,,,,,,,,,,,,,,#',
      '#,,T,,,,,,,,,,,,,,,,,,,,,#',
      '#,,,,,,,,,,,,,,,,,,,,,,,,#',
      '#,,,,,,,,hhhh,,,,,,,,,,,,#',
      '#,,,,,,,,,,,,,,,,,,T,,,,,#',
      '#,,,,,,,,,,,,,,,,,,,,,,,,#',
      '#....,,,,,,,,,,,,,,,,,,,,#',
      '#....,,,,,,,,,,,,,,,,,,,,#',
      '#,,,,,,,,,,,,,,,,,,,,,,,,#',
      '##########################',
    ],
    decors: [
      { type: 'manor', x: 1, y: 0 },
      { type: 'appletree', x: 11, y: 3 },
      { type: 'appletree', x: 20, y: 6 },
      { type: 'appletree', x: 4, y: 9 },
      { type: 'stall', x: 14, y: 11, c1: '#5b6b35', c2: '#efe6c8', c3: '#c8442e' },
    ],
    playerStart: [13, 13],
    portal: { x: 22, y: 12 },
    portalLabel: 'Step through the Echo portal',
    objectives: [
      { flag: 'c2.newton', label: 'Catch Newton mid-thought under the tree' },
      { flag: 'c2.hannah', label: 'Help Hannah reckon the farm’s rates' },
      { flag: 'c2.tom', label: 'Pace out the square field with Tom' },
      { flag: 'c2.wickins', label: 'Compare notes with Wickins' },
      { flag: 'c2.wastebook', label: 'Read the Waste Book' },
      { flag: 'c2.apple', label: 'Examine the fallen apple' },
      { flag: 'c2.spark', label: 'Clear the Lightning Round' },
      { flag: 'c2.forge', label: 'Forge a derivative from the definition' },
      { flag: 'c2.slope', label: 'Sketch the tangent at the Slope Station' },
    ],

    npcs: [
      {
        id: 'newton', name: 'Isaac Newton, age 23', x: 12, y: 6,
        spec: { skin: '#e3c096', hair: '#6b4a2a', hairStyle: 'long', robe: '#3c3325', robe2: '#2b2118', trim: '#9a8c66', hat: 'none', item: 'notebook' },
        dialogue: [
          {
            when: '!c2.newton', sets: 'c2.newton',
            steps: [
              { say: '...if the time be diminished without end— hm? Oh. You stand in my light. No matter; the problem travels with me. Sit. Watch that apple. Not poetically — *measure* it.' },
              { say: 'In the first second it falls 16 feet. Its **average speed** over those moments is distance over time — easy, ancient, and **wrong** for my question. I do not want its speed over a second. I want its speed **now**.' },
              { ask: 'An instant has no duration. Divide by it and the arithmetic dies: 0/0. How do we take the “now” without dividing by nothing?', options: [
                { label: 'Shrink the interval and take the limit of the average speeds.', correct: true, insight: 3, response: 'Yes! Average over a second, a tenth, a hundredth — the averages settle toward one value as the window closes. That **limit of average rates** is the instantaneous rate. Zeno’s frozen arrow, unfrozen at last.' },
                { label: 'Use the speed over the smallest possible instant of time.', response: 'There is no smallest — halve any window and a smaller one glares back. The trick is not a tiny interval but a **limit**: average speeds over shrinking windows settle toward one value, and *that* is the speed now.' },
                { label: 'Speed only means anything over an interval; “now” is poetry.', response: 'So said every philosopher since Zeno — yet the apple strikes the grass at some definite swiftness! Take averages over shrinking windows: they settle toward one number. That **limit** is instantaneous speed, rigorously.' },
              ]},
              { codex: 'instantaneous-rate' },
              { say: 'Write it as the geometers will: the **derivative** of f at x is **f′(x) = lim_{h→0} [f(x+h) − f(x)] / h** — the difference quotient with the interval h squeezed to nothing.' },
              { codex: 'derivative-def' },
              { say: 'And see what it *is*, on the page: [f(x+h) − f(x)]/h is the slope of a **secant** line through two points. As h → 0 the second point slides into the first and the secant settles into the **tangent**. The derivative is the **slope of the curve at the point** — one number for “steepness now.”' },
              { codex: 'tangent-slope' },
              { say: 'I call the changing quantity a *fluent* and its rate a **fluxion**, and I mark it ẋ. Posterity will spell it otherwise — f′(x), dy/dx, ẏ — a whole wardrobe for one idea. Learn to read them all.' },
              { codex: 'fluxions' },
              { codex: 'derivative-notation' },
            ],
          },
          { steps: [{ say: 'Also gravity, also optics, also a new telescope. It has been a productive plague. *He says this entirely without irony.*' }] },
        ],
      },

      {
        id: 'hannah', name: 'Hannah Ayscough', x: 4, y: 4,
        spec: { skin: '#d9a87c', hair: '#9a8c66', hairStyle: 'bun', robe: '#5b4a5e', robe2: '#46384a', trim: '#cdbd92', hat: 'bonnet', hatColor: '#e8dcb4', dress: true, item: 'basket' },
        dialogue: [
          {
            when: '!c2.hannah', sets: 'c2.hannah',
            steps: [
              { say: 'You’ll be another scholar. Mind the geese. My son watches apples; *somebody* watches the ledgers — and let me tell you, the ledgers also change by the day.' },
              { say: 'The cistern holds 200 gallons and the level falls all this dry week. Isaac would write the water as W(t), gallons at day t, and the *falling* as some W′(t).' },
              { ask: 'He tells me W′(3) = −12. As a sensible person, what have I learned?', options: [
                { label: 'On day 3, the water is dropping at 12 gallons per day.', correct: true, insight: 3, response: 'Just so — and mark each piece: the **sign** says *falling*, the **12** says how fast, and the **units** come ready-made: gallons **per day**, the units of W over the units of t. A derivative is a rate with its units attached, at one instant.' },
                { label: 'The cistern lost 12 gallons in total by day 3.', response: 'That would be W(0) − W(3) — a *total change*. W′(3) is the **rate at the instant** t = 3: dropping 12 gallons *per day*, just then. Rates and totals are cousins, not twins — keep their papers separate.' },
                { label: 'The cistern holds −12 gallons. Your son is mistaken.', response: 'Ha! No — W′ is not W. The **value** W(3) is gallons in the tank; the **derivative** W′(3) is gallons *per day*, the speed of change: negative twelve means *draining* at 12 a day. The minus sign is direction, not despair.' },
              ]},
              { codex: 'derivative-interpretation' },
              { say: 'He swears this one habit prevents half of all errors: **say the units aloud.** If f is sheep and t is weeks, f′ is sheep per week. If the units make no sense, the answer is already wrong.' },
              { give: 'A jar of orchard preserves' },
            ],
          },
          { steps: [{ say: 'Genius is one part inspiration, nine parts somebody keeping the household fed. Write that in your codex.' }] },
        ],
      },

      {
        id: 'tom', name: 'Tom, farmhand', x: 19, y: 10,
        spec: { skin: '#c98c5a', hair: '#4a2f1d', hairStyle: 'short', robe: '#6e5a30', robe2: '#5a4a26', trim: '#8a5a2e', hat: 'flatcap', hatColor: '#5a4a26', item: 'none' },
        dialogue: [
          {
            when: '!c2.tom', sets: 'c2.tom',
            steps: [
              { say: 'Master Isaac had me pacing fields again. Square plots: side s, area s·s. Then he says: *grow the side a whisker h, and tell me what the area does.*' },
              { say: 'Well — new area (s+h)² = s² + 2sh + h². The area *gained* is 2sh + h²: two thin strips along two edges, plus one wee corner square h by h.' },
              { ask: 'Divide the gain by h, then let the whisker vanish. What’s the rate of area per inch of side?', options: [
                { label: '2s — the corner h² dies in the limit, leaving the two strips.', correct: true, insight: 3, response: 'That’s it: (2sh + h²)/h = 2s + h → **2s**. So d/ds(s²) = 2s — and the picture says *why*: grow a square and you gain two strips, each s long. The corner crumb is too small to survive the limit.' },
                { label: '2s + h² — keep everything you computed.', response: 'Nearly — but divide first! (2sh + h²)/h = 2s + h, and then h → 0 leaves **2s** clean. The corner square was h² — “an error of the second order,” Master Isaac says — doomed in the limit.' },
                { label: 's² — area is area.', response: 'That’s the area itself, not its *rate*. The gain per whisker: (2sh + h²)/h = 2s + h → **2s** as the whisker vanishes. Two strips along two edges. The derivative of s² is 2s — pattern worth pocketing.' },
              ]},
              { codex: 'power-rule' },
              { say: 'He’s tabulated the pattern past squares: x³ gives 3x², x⁴ gives 4x³ — **the power falls down front and drops by one**: d/dx xⁿ = n·xⁿ⁻¹. Works for roots and reciprocals too, he says, if you write them as powers: √x = x^{1/2}, 1/x = x^{−1}.' },
              { say: 'And the bookkeeping rules ride along free: constants wait outside, sums split term by term, and a lone constant has derivative **0** — a thing that does not change has no rate worth the name.' },
              { codex: 'basic-rules' },
            ],
          },
          { steps: [{ say: 'Paced out three “infinitesimal whiskers” today. My boots disagree about the infinitesimal part.' }] },
        ],
      },

      {
        id: 'wickins', name: 'John Wickins', x: 8, y: 11,
        spec: { skin: '#e3c096', hair: '#2b1d10', hairStyle: 'short', robe: '#33506b', robe2: '#28405a', trim: '#9a8c66', hat: 'cap', hatColor: '#28405a', item: 'book' },
        dialogue: [
          {
            when: '!c2.wickins', sets: 'c2.wickins',
            steps: [
              { say: 'I share rooms with him at Trinity — rode out to see how the exile fares. He fares *terrifyingly*. Look at this page: rules for differentiating whole **families** of functions at a stroke.' },
              { say: 'Products first, and mind the trap. The derivative of a product is **not** the product of derivatives. Try x·x: derivative-times-derivative says 1·1 = 1, but x·x = x² changes at rate 2x. The shape of the truth: each factor takes a turn changing while the other holds still.' },
              { ask: 'So (fg)′ = ?', options: [
                { label: 'f′g + fg′', correct: true, insight: 3, response: 'The **product rule**. Check on x·x: 1·x + x·1 = 2x. ✓ Two terms, one per factor’s “turn.” He says even the quotient rule is this in disguise.' },
                { label: 'f′g′', response: 'The famous trap! Test it: x·x = x² should give 2x, but f′g′ = 1·1 = 1. ✗ Truth is **f′g + fg′** — each factor changes in turn while the other stands witness. Verify: 1·x + x·1 = 2x. ✓' },
                { label: 'f′ + g′', response: 'That’s the *sum* rule wearing the wrong hat. For products: **f′g + fg′** — try x·x: 1·x + x·1 = 2x, matching d/dx x² exactly. Each factor takes a turn changing.' },
              ]},
              { codex: 'product-rule' },
              { say: 'Quotients: **(f/g)′ = (f′g − fg′)/g²** — “low d-high minus high d-low, over low squared,” as the singsong will go. The minus sign goes with the *denominator’s* change; lose the order and you flip the sign.' },
              { codex: 'quotient-rule' },
              { say: 'And his table of the elements, which you must simply *know*: **sin → cos**, **cos → −sin** (the minus lives on cos!), **eˣ → eˣ** — the self-same function, the one curve whose height *is* its slope — and **ln x → 1/x**.' },
              { codex: 'trig-derivatives' },
              { codex: 'exp-ln-derivatives' },
              { give: 'Wickins’s fair copy of the rules' },
            ],
          },
          { steps: [{ say: 'At Trinity he forgets to eat. Here his mother makes that impossible. Mathematics advances on soup.' }] },
        ],
      },
    ],

    objects: [
      {
        id: 'wastebook', kind: 'artifact', icon: 'book', name: 'the Waste Book', x: 11, y: 7,
        lines: [
          'His grandfather’s old ledger, requisitioned: a thousand blank pages being filled at speed with slopes, series, and resolutions. He calls it the **Waste Book**. History will beg to differ about the “waste.”',
          'One entry, boxed: *“In ye same proportion yt time decreaseth, ye error decreaseth.”* — shrink the interval, kill the error: the difference quotient creeping toward its limit.',
          'Another, underlined twice: *the slope of the tangent is the limit of slopes of secants.* The whole derivative, in one sentence of farm-ledger English.',
        ],
        codex: 'secant-tangent', insight: 2, set: 'c2.wastebook',
      },
      {
        id: 'apple', kind: 'artifact', icon: 'bread', name: 'a fallen apple', x: 13, y: 4,
        lines: [
          'An apple in the grass, bruised on one side. Falling, its height ran **smoothly** — no jumps, no corners — which is exactly what lets a tangent slope exist at every moment.',
          'Compare the orchard wall’s silhouette: it runs level, then **turns a sharp corner** down. At the corner there is no single tangent — approach from the left and the slope says one thing; from the right, another. Continuous, yes. **Differentiable, no.**',
          'Scratched into the wall’s mortar, in a familiar impatient hand: *“differentiable ⇒ continuous. The converse is false. Corners, cusps, vertical tangents, jumps — know thine enemies.”*',
        ],
        codex: 'differentiability', insight: 2, set: 'c2.apple',
      },
      {
        id: 'spark2', kind: 'station', icon: 'bolt', name: 'the Lightning Round', x: 21, y: 3,
        set: 'c2.spark', codex: 'trig-derivatives-all',
        station: {
          type: 'lightning', seconds: 45,
          facts: [
            { q: 'd/dx sin x = cos x', t: true },
            { q: 'd/dx eˣ = x·eˣ⁻¹', t: false },
            { q: 'f′(a) is the slope of the tangent line at x = a', t: true },
            { q: '(fg)′ = f′g′', t: false },
            { q: 'd/dx tan x = sec²x', t: true },
            { q: 'Differentiable at a ⇒ continuous at a', t: true },
            { q: 'Continuous at a ⇒ differentiable at a', t: false },
            { q: 'd/dx √x = 1/(2√x)', t: true },
            { q: 'd/dx [c·f(x)] = c·f′(x)', t: true },
            { q: 'd/dx sec x = sec x · tan x', t: true },
          ],
        },
      },
      {
        id: 'forge2', kind: 'station', icon: 'puzzle', name: 'the Step Forge', x: 3, y: 7,
        set: 'c2.forge',
        station: {
          type: 'forge',
          title: 'Derivative from the definition',
          prompt: 'Compute f′(x) for f(x) = x² straight from the limit definition:',
          steps: [
            'Write the difference quotient: [(x + h)² − x²] / h',
            'Expand the square: (x + h)² = x² + 2xh + h²',
            'Subtract f(x): the numerator collapses to 2xh + h²',
            'Divide through by h: 2x + h',
            'Let h → 0: f′(x) = 2x',
          ],
        },
      },
      {
        id: 'slope2', kind: 'station', icon: 'ruler', name: 'the Slope Sketcher', x: 16, y: 8,
        set: 'c2.slope', codex: 'normal-line',
        station: {
          type: 'slope',
          title: 'Tangent to the parabola',
          prompt: 'The pink dot marks x = 2 on y = x²/4. Dial your gold line until it *kisses* the curve there — tangent, not crossing.',
          f: (x) => 0.25 * x * x,
          x0: 2, range: [-1, 4],
        },
      },
      {
        id: 'plague-notice', kind: 'sign', name: 'the parish plague notice', x: 2, y: 11,
        lines: [
          '“By order: ye colleges of Cambridge stand CLOSED until ye visitation of plague be past. Anno 1665–66.” The paper is sun-bleached; the dread has gone quiet.',
          'Below, a later hand: *In the two years the University stood empty, the boy from this farm invented his fluxions, his gravitation, and half of optics. The plague years took much from England — and were, for mathematics, the most productive sabbatical ever recorded.*',
        ],
        insight: 1,
      },
    ],
  }],

  outro: {
    title: 'The Echo gathers: the method goes to press (slowly)',
    pages: [
      'The Echo settles beside the first, whispering of secants collapsing into tangents. Newton returns to Cambridge in 1667, hoards his fluxions like contraband, and publishes almost nothing of them for decades. The *Principia* (1687) will conquer the heavens — written, maddeningly, mostly in the old geometry.',
      'Meanwhile, in Paris and Mainz, a German diplomat with a legal degree and a dangerous surplus of energy attacks the same problem from the other end. He cares less for orbits than for **notation** — symbols so good they do the thinking for you.',
      'His name is **Gottfried Wilhelm Leibniz**. In 1684 he goes to print *first*, in a Leipzig journal, with six dense pages: rules for d, a calculus of differences. Europe’s mathematicians read them and ignite. The fuse of a forty-year feud is already smoldering — but first: Leipzig, and the machinery of the chain rule.',
    ],
  },

  recap: [
    '**Definition**: f′(x) = lim_{h→0} [f(x+h) − f(x)]/h — the limit of secant slopes; recognize both this and the lim_{x→a} [f(x) − f(a)]/(x−a) form on sight.',
    'The derivative is the **slope of the tangent line** and the **instantaneous rate of change**, with units (units of f) per (unit of x).',
    '**Power rule**: d/dx xⁿ = n·xⁿ⁻¹ (rewrite roots and reciprocals as powers first); constants drop out, sums split, lone constants → 0.',
    '**Product rule**: (fg)′ = f′g + fg′. **Quotient rule**: (f/g)′ = (f′g − fg′)/g². Never the “product of derivatives.”',
    'Memorize: **(sin x)′ = cos x, (cos x)′ = −sin x, (eˣ)′ = eˣ, (ln x)′ = 1/x**.',
    '**Differentiable ⇒ continuous**, never the reverse: corners, cusps, vertical tangents, and discontinuities all kill the derivative.',
  ],

  codex: {
    'instantaneous-rate': { term: 'Instantaneous rate of change', def: 'The limit of average rates of change over shrinking intervals. Average rate = Δf/Δx over an interval (slope of a secant); instantaneous rate = the limit as the interval shrinks to zero — the derivative. Zeno’s arrow paradox dissolves here: motion “at an instant” is a limit, not a quotient.', unit: '2' },
    'derivative-def': { term: 'The derivative (limit definition)', def: 'f′(x) = lim_{h→0} [f(x+h) − f(x)]/h; equivalently f′(a) = lim_{x→a} [f(x) − f(a)]/(x − a). The AP exam loves showing you one of these limits and asking you to recognize it as a derivative — e.g. lim_{h→0} [(2+h)⁵ − 2⁵]/h is f′(2) for f(x) = x⁵.', unit: '2' },
    'tangent-slope': { term: 'Derivative = tangent slope', def: 'The difference quotient is the slope of a secant line through (x, f(x)) and (x+h, f(x+h)); as h → 0 the secant pivots into the tangent. Tangent line at x = a: y = f(a) + f′(a)(x − a) — the single most-used formula in the course.', unit: '2' },
    'secant-tangent': { term: 'Secant vs tangent lines', def: 'Secant: a line through two points of the curve; its slope is the average rate of change. Tangent: the limiting line as the two points merge; its slope is the instantaneous rate. “Slope of the tangent is the limit of slopes of secants” summarizes the whole construction.', unit: '2' },
    'derivative-notation': { term: 'Derivative notations', def: 'All synonyms: f′(x) (Lagrange), dy/dx (Leibniz), y′, and Newton’s dot ẏ (used in physics for time-derivatives). Higher derivatives: f″(x), d²y/dx². On the exam, read dy/dx as “the derivative of y with respect to x” — the notation survives because it tracks variables and units beautifully.', unit: '2' },
    'derivative-interpretation': { term: 'Interpreting f′ in context', def: 'f′(a) = instantaneous rate of change of f at a, in (units of f) per (unit of x). Sign gives direction (increasing/decreasing); magnitude gives how fast. AP free-response wants the full sentence: “At t = 3, the water level is decreasing at 12 gallons per day.”', unit: '2' },
    'power-rule': { term: 'Power rule', def: 'd/dx xⁿ = n·xⁿ⁻¹ for any real n. Rewrite first when needed: √x = x^{1/2} → (1/2)x^{−1/2}; 1/x³ = x^{−3} → −3x^{−4}. Geometric soul: enlarging a square of side s gains two strips of length s, so d/ds s² = 2s.', unit: '2' },
    'basic-rules': { term: 'Linearity (constant, multiple, sum rules)', def: '(c)′ = 0; (c·f)′ = c·f′; (f ± g)′ = f′ ± g′. Differentiation is linear: handle polynomials term by term. These plus the power rule dispatch every polynomial instantly.', unit: '2' },
    'product-rule': { term: 'Product rule', def: '(fg)′ = f′g + fg′ — each factor differentiates “in turn” while the other rides along. NOT f′g′ (test on x·x = x²: rule gives 2x, the impostor gives 1). Extends to evaluating from tables: (fg)′(2) = f′(2)g(2) + f(2)g′(2).', unit: '2' },
    'quotient-rule': { term: 'Quotient rule', def: '(f/g)′ = (f′g − fg′)/g², g ≠ 0. Mnemonic: “low d-high minus high d-low, square the bottom.” Order matters in the numerator — the minus sign belongs to the denominator’s change. Check: d/dx (x/(x+1)) = 1/(x+1)².', unit: '2' },
    'trig-derivatives': { term: 'Derivatives of sin & cos', def: '(sin x)′ = cos x; (cos x)′ = −sin x (the minus sign rides with cos). Both come from the limit definition plus lim_{h→0} sin(h)/h = 1 — the Squeeze Theorem’s most famous customer. Angles in radians, always: the formulas are false in degrees.', unit: '2' },
    'exp-ln-derivatives': { term: 'Derivatives of eˣ and ln x', def: '(eˣ)′ = eˣ — the function equal to its own slope everywhere, which is the very reason e exists. (ln x)′ = 1/x for x > 0. These two anchor exponential models and, later, the integral ∫(1/x)dx = ln|x| + C.', unit: '2' },
    'differentiability': { term: 'Differentiability ⇒ continuity', def: 'If f′(a) exists, f is continuous at a — but continuity does NOT give differentiability. Failure modes at a point: corner (|x| at 0: one-sided slopes disagree), cusp, vertical tangent (slope → ±∞), or any discontinuity. Smooth means no surprises under the magnifying glass.', unit: '2' },
    'fluxions': { term: 'Fluxions (Newton’s calculus)', def: 'Newton’s name for derivatives, developed at Woolsthorpe during the plague years 1665–66: a flowing quantity (a “fluent”) has a rate of flow (its “fluxion,” written ẋ). Same mathematics as Leibniz’s dy/dx, different clothes — and the wardrobe dispute became the priority war of the 1700s.', unit: '2' },
    'annus-mirabilis': { term: 'The annus mirabilis (1665–66)', def: 'With Cambridge closed by plague, Newton — age 22–24, at his mother’s Woolsthorpe farm — laid the foundations of calculus, universal gravitation, and optics in roughly eighteen months. He published almost none of it for decades, with consequences (see: priority dispute).', unit: '2' },
    'trig-derivatives-all': { term: 'All six trig derivatives', def: '(sin)′ = cos; (cos)′ = −sin; (tan)′ = sec²x; (sec)′ = sec x·tan x; (cot)′ = −csc²x; (csc)′ = −csc x·cot x. Pattern: every “co-” function takes a minus sign. Memorize all six cold — tan and sec appear constantly in chain-rule composites.', unit: '2' },
    'normal-line': { term: 'Normal lines', def: 'The normal at x = a is perpendicular to the tangent there: slope = −1/f′(a) (negative reciprocal). Same point-slope recipe: y = f(a) − [1/f′(a)](x − a). If f′(a) = 0 the tangent is horizontal and the normal is the vertical line x = a.', unit: '2' },
  },

  trial: {
    questions: [
      {
        q: 'lim_{h→0} [(3+h)² − 9] / h represents which of the following?',
        a: ['f′(3) for f(x) = x², i.e. the slope of y = x² at x = 3', 'The area under y = x² from 0 to 3', 'f(3) for f(x) = x²', 'The average rate of change of x² over [0, 3]'],
        c: 0,
        why: 'Match the template f′(a) = lim_{h→0}[f(a+h) − f(a)]/h with f(x) = x², a = 3 (note 9 = f(3)). It’s the derivative — the tangent slope at x = 3, which is 6. Recognizing the definition in the wild is a standing AP favorite.',
      },
      {
        q: 'If f(x) = x³ − 4x² + 7, then f′(x) = ?',
        a: ['3x² − 8x', '3x² − 8x + 7', 'x⁴/4 − 4x³/3 + 7x', '3x − 8'],
        c: 0,
        why: 'Term by term with the power rule: (x³)′ = 3x², (−4x²)′ = −8x, and the constant 7 dies — constants have zero rate. (The antiderivative-looking option is integration, the other direction entirely.)',
      },
      {
        q: 'The line tangent to y = x² at the point (3, 9) has equation:',
        a: ['y = 6x − 9', 'y = 6x + 9', 'y = 2x + 3', 'y = 9x − 6'],
        c: 0,
        why: 'Slope: y′ = 2x, so m = 6 at x = 3. Point-slope through (3, 9): y = 9 + 6(x − 3) = 6x − 9. Sanity check: at x = 3 it gives 9. ✓ Tangent line = f(a) + f′(a)(x − a), every time.',
      },
      {
        q: 'd/dx [x² sin x] = ?',
        a: ['2x sin x + x² cos x', '2x cos x', '2x sin x − x² cos x', 'x² sin x + 2x cos x'],
        c: 0,
        why: 'Product rule, each factor taking its turn: (x²)′·sin x + x²·(sin x)′ = 2x sin x + x² cos x. The impostor 2x·cos x is the “product of derivatives” trap.',
      },
      {
        q: 'd/dx [x / (x + 1)] = ?',
        a: ['1/(x + 1)²', '1', '−1/(x + 1)²', 'x/(x + 1)²'],
        c: 0,
        why: 'Quotient rule: [(1)(x+1) − x(1)]/(x+1)² = (x + 1 − x)/(x+1)² = 1/(x+1)². Positive everywhere it’s defined — the function is always increasing, in two separate pieces.',
      },
      {
        q: 'Which list of derivative facts is entirely correct?',
        a: ['(sin x)′ = cos x, (cos x)′ = −sin x, (eˣ)′ = eˣ, (ln x)′ = 1/x', '(sin x)′ = −cos x, (cos x)′ = sin x, (eˣ)′ = eˣ, (ln x)′ = 1/x', '(sin x)′ = cos x, (cos x)′ = sin x, (eˣ)′ = x·eˣ⁻¹, (ln x)′ = 1/x', '(sin x)′ = cos x, (cos x)′ = −sin x, (eˣ)′ = eˣ, (ln x)′ = ln x'],
        c: 0,
        why: 'The four anchors: sin → cos, cos → −sin (minus rides with cos), eˣ is its own derivative (the defining property of e), and ln x → 1/x. The power rule does NOT apply to eˣ — the variable is in the exponent.',
      },
      {
        q: 'f(x) = |x|. At x = 0, f is:',
        a: ['Continuous but not differentiable — the one-sided slopes are −1 and +1', 'Neither continuous nor differentiable', 'Differentiable but not continuous', 'Both continuous and differentiable, with f′(0) = 0'],
        c: 0,
        why: 'The graph is unbroken at 0 (continuous), but it turns a corner: slope −1 approaching from the left, +1 from the right. Disagreeing one-sided slopes ⇒ no derivative. Differentiability is strictly stronger than continuity — corners are the classic counterexample.',
      },
      {
        q: 'A particle’s position is s(t) = t² meters. Its average velocity over [1, 3] and its instantaneous velocity at t = 2 are, respectively:',
        a: ['4 m/s and 4 m/s', '4 m/s and 2 m/s', '8 m/s and 4 m/s', '2 m/s and 4 m/s'],
        c: 0,
        why: 'Average: [s(3) − s(1)]/(3 − 1) = (9 − 1)/2 = 4 m/s (secant slope). Instantaneous: s′(t) = 2t, so s′(2) = 4 m/s (tangent slope). They agree here — a preview of the Mean Value Theorem, which guarantees such a moment always exists.',
      },
    ],
  },
};
