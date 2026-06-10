// CHAPTER V — Toulouse, 1638. AP Unit 5: analytical applications of the derivative.

export const ch05 = {
  id: 'ch05', n: 5,
  title: 'The Magistrate of Maxima',
  place: 'Toulouse', date: '1638',
  units: ['5'],
  accent: '#c86a5a',
  palette: {
    void: '#140d0a',
    floor: '#d2a88a', floorAlt: '#c39a7c', floorSpeck: '#a07a5c',
    wall: '#b06048', wallFace: '#9c503c', wallDark: '#6e3828',
    grass: '#8aa055', grassSpeck: '#728a44',
    water: '#4a7a96', waterHi: '#9cc6dc',
    tree: '#557a40', treeDark: '#426232', trunk: '#6b4a2a',
    hedge: '#4f6e35', hedgeHi: '#648a44',
    wood: '#8a5a2e', woodDark: '#5a3c22',
    rug: '#7a2c1e', rugBorder: '#caa84f',
  },

  intro: {
    body: [
      'Toulouse, *la ville rose* — a city built of pink brick, on the slow green Garonne. By day, **Pierre de Fermat** hears lawsuits at the Parlement. By candlelight he commits mathematics, mailing theorems to Paris without proofs, like a man tossing lit fireworks over a wall.',
      'Years before Newton is born, Fermat has a method for the question every farmer, merchant, and gunner asks: **where is the most?** His insight: at a peak, a quantity *pauses* — nearby values are nearly equal — the slope, in later language, is **zero**.',
      'This chapter is the heart of Unit 5: critical points, the Mean Value Theorem, concavity, and optimization — the derivative as a **map-maker** of functions. The magistrate is in the courtyard. Court is in session.',
    ],
  },

  scenes: [{
    id: 'parlement',
    map: [
      '##########################',
      '#........................#',
      '#........................#',
      '#........................#',
      '#...........mm...........#',
      '#...........mm...........#',
      '#........................#',
      '#,,,,,,,..................',
      '#,h,h,h,.................#',
      '#,h,h,h,.................#',
      '#,h,h,h,......===........#',
      '#,,,,,,,.................#',
      '#~~~~~~~~~...............#',
      '#~~~~~~~~~...............#',
      '##########################',
    ],
    legend: { 'm': 'marble' },
    decors: [
      { type: 'palace', x: 8, y: 0 },
      { type: 'fountain', x: 12, y: 4 },
      { type: 'blackboard', x: 19, y: 2, draw: 'area' },
      { type: 'stall', x: 14, y: 9, c1: '#7a2c1e', c2: '#efe6c8', c3: '#9c4a6e' },
      { type: 'statue', x: 3, y: 2 },
    ],
    playerStart: [12, 11],
    portal: { x: 22, y: 12 },
    portalLabel: 'Step through the Echo portal',
    objectives: [
      { flag: 'c5.fermat', label: 'Hear Fermat’s ruling on peaks' },
      { flag: 'c5.roux', label: 'Fence Madame Roux’s riverside vineyard' },
      { flag: 'c5.jacques', label: 'Audit the courier’s impossible ride' },
      { flag: 'c5.bernard', label: 'Read the grain of Bernard’s beams' },
      { flag: 'c5.letter', label: 'Read the letter from Descartes' },
      { flag: 'c5.scales', label: 'Examine the scales of the Parlement' },
      { flag: 'c5.spark', label: 'Clear the Lightning Round' },
      { flag: 'c5.forge', label: 'Forge a candidates test' },
      { flag: 'c5.slope', label: 'Find the flat spot at the Slope Station' },
    ],

    npcs: [
      {
        id: 'fermat', name: 'Pierre de Fermat', x: 13, y: 3,
        spec: { skin: '#e3c096', hair: '#2b1d10', hairStyle: 'long', beard: 'mustache', robe: '#1c1813', robe2: '#101010', trim: '#efe6c8', hat: 'none', item: 'scroll' },
        dialogue: [
          {
            when: '!c5.fermat', sets: 'c5.fermat',
            steps: [
              { say: 'Another petitioner? Ah — no. You have the look of someone with a *mathematical* grievance. Excellent; those I settle for free, after dark.' },
              { say: 'My method, since Paris keeps demanding it: to find where a quantity is greatest, I compare its value at x with its value at x + e, a whisker away. **At a summit, the two are all but equal** — adequal, I say. Set them adequal, divide by the whisker, discard what remains of it... and the summit confesses its address.' },
              { ask: 'Render my method in your century’s tongue: where can a function attain a peak or a valley?', options: [
                { label: 'Only where f′ is zero or undefined — the critical points — or at an interval’s endpoints.', correct: true, insight: 3, response: 'The full docket, correctly read. **Interior extremum ⇒ f′ = 0 or f′ undefined** — they will call it *Fermat’s theorem*, which pleases me to a degree I conceal poorly. Critical points are *suspects*, mind — every extremum is one, but not every one is an extremum. Judgment still required.' },
                { label: 'Wherever the function’s value is largest — just look at the values.', response: 'Look *where*, monsieur? There are infinitely many x! The method narrows the search: peaks hide only where **f′ = 0 or f′ fails to exist** (or at the ends of the domain). The slope’s confession turns an infinite docket into a short list of suspects.' },
                { label: 'Where the function crosses zero.', response: 'You confuse the function with its slope — the commonest of all errors, and I shall be hearing appeals on it for four centuries. f = 0 is a *root*; peaks live where **f′ = 0 or f′ is undefined** — where the *change* pauses, whatever the value may be.' },
              ]},
              { codex: 'critical-points' },
              { codex: 'fermat-theorem' },
              { say: 'And a guarantee, before some barrister objects that a maximum might not exist at all: on a **closed interval, a continuous function always attains** a greatest and a least value. Always. The court calls it the **Extreme Value Theorem**; I call it the reason the search is worth conducting.' },
              { codex: 'evt' },
              { say: 'My adequality — the whisker e, used and then discarded — is your difference quotient with its limit taken by instinct. I had the derivative by the tail, twenty years before the men who will be credited with the beast. Do put that in your codex.' },
              { codex: 'adequality' },
            ],
          },
          { steps: [{ say: 'I have also a small conjecture about powers and margins. The margin was too narrow. It will be fine. *(It will take 358 years.)*' }] },
        ],
      },

      {
        id: 'roux', name: 'Madame Roux, vintner', x: 4, y: 7,
        spec: { skin: '#d9a87c', hair: '#4a2f1d', hairStyle: 'bun', robe: '#7a2c1e', robe2: '#5e2218', trim: '#e8dcb4', hat: 'headscarf', hatColor: '#e8dcb4', dress: true, item: 'basket' },
        dialogue: [
          {
            when: '!c5.roux', sets: 'c5.roux',
            steps: [
              { say: 'You’ve come from the magistrate? Good — tell him his mathematics owes me a fence. I have **400 paces of fencing** and the river Garonne for a fourth side, bless its wet economy. A rectangle: how do I pen the *most* vineyard?' },
              { say: 'The magistrate’s setup: depth x on the two sides running from the river, so the riverside length is 400 − 2x. Area A = x(400 − 2x). “Now,” he says, “interrogate the slope.”' },
              { ask: 'A′(x) = 400 − 4x. Where does the maximum area lie?', options: [
                { label: 'x = 100: a pen 100 deep by 200 long — 20,000 square paces.', correct: true, insight: 3, response: 'A′ = 0 at x = 100, and the suspect convicts: A′ > 0 before, A′ < 0 after — rises then falls, a true summit. Depth 100, riverside 200, area **20,000**. Note the river’s lesson: the unfenced side makes the best pen *twice as long as deep*, not square. Constraints bend the answer.' },
                { label: 'x = 200 — use half the fence on each depth.', response: 'Then the two depths eat all 400 paces and the riverside length is 400 − 2(200) = 0: a vineyard of pure geometry, zero grapes! The slope rules: A′ = 400 − 4x = 0 at **x = 100** — pen 100 × 200, area 20,000. Always sanity-check the endpoints: here they give A = 0, the worst possible showing.' },
                { label: 'A square, 100 on each side, as with any fixed fence.', response: 'The square wins only when *all four* sides cost fence! The river pays for one side, so the optimum stretches along it: A′ = 400 − 4x = 0 ⇒ x = 100 deep, **200** along the water, 20,000 square paces — beating the 400/3-sided square handily. Free constraints reshape optima.' },
              ]},
              { codex: 'optimization' },
              { say: 'And when the domain has walls — fence from x = 0 to x = 200 — the magistrate’s full procedure: value the function at **every critical point and both endpoints**, then choose. He calls it the candidates test. I call it tasting all the barrels before the auction.' },
              { codex: 'candidates-test' },
              { give: 'A bottle of last year’s vintage' },
            ],
          },
          { steps: [{ say: 'Twenty thousand square paces of Négrette grapes. The mathematics drinks free at my table, forever.' }] },
        ],
      },

      {
        id: 'jacques', name: 'Jacques, the king’s courier', x: 18, y: 6,
        spec: { skin: '#c98c5a', hair: '#2b1d10', hairStyle: 'short', beard: 'none', robe: '#33506b', robe2: '#28405a', trim: '#caa84f', hat: 'feathercap', hatColor: '#28405a', item: 'satchel' },
        dialogue: [
          {
            when: '!c5.jacques', sets: 'c5.jacques',
            steps: [
              { say: 'You’d think a courier safe from geometry. Yet the magistrate stops me at the gate: “Jacques! Toulouse to Carcassonne, twenty leagues, and your papers stamp you four hours door to door. **Five leagues an hour, somewhere on that road** — swear it or surrender your bonus.”' },
              { ask: 'I averaged five leagues an hour, yes — but must I have ridden at *exactly* that pace at some instant?', options: [
                { label: 'Yes — a smooth journey must, somewhere, run at exactly its average rate.', correct: true, insight: 3, response: 'So ruled the court. If position runs **continuous on [a,b] and differentiable on (a,b)**, some instant c has f′(c) = [f(b) − f(a)]/(b − a) — tangent slope equal to secant slope. The **Mean Value Theorem**: every honest average is achieved. (Your century will use it to write speeding tickets from toll stamps. You’re welcome.)' },
                { label: 'No — I might have alternated trot and gallop, skipping five exactly.', response: 'Skip my average? Then at some moment my pace would have to *jump across* five without passing it — and a horse’s speed does not teleport. Smooth motion takes every pace between trot and gallop; the **Mean Value Theorem** nails the average among them: some c with f′(c) = the trip’s mean rate. The bonus was forfeit.' },
                { label: 'Only if the pace never varied at all.', response: 'A constant pace satisfies it trivially — but the theorem bites precisely when the pace *varies*: continuous on [a,b], differentiable on (a,b) ⇒ **some instant matches the average exactly**. The magistrate calls the hypotheses “the two oaths”; break either (a jump, a corner) and the guarantee is void.' },
              ]},
              { codex: 'mvt' },
              { say: 'His lordship adds a special case for free: leave and return to the *same milestone* — average zero — and somewhere your pace was **exactly zero**. “Rolle’s theorem,” he says: equal endpoints, smooth ride, a flat instant in between. The horse confirms: that was the apple stop.' },
              { codex: 'rolle' },
            ],
          },
          { steps: [{ say: 'Now I note my pace at every milestone, in fear of theorems. The magistrate calls this “progress.”' }] },
        ],
      },

      {
        id: 'bernard', name: 'Old Bernard, master carpenter', x: 16, y: 11,
        spec: { skin: '#d9a87c', hair: '#cfc8bb', hairStyle: 'short', beard: 'short', robe: '#5a4632', robe2: '#46382a', trim: '#8a5a2e', hat: 'flatcap', hatColor: '#3a2a16', item: 'none' },
        dialogue: [
          {
            when: '!c5.bernard', sets: 'c5.bernard',
            steps: [
              { say: 'Feel this beam, friend. Bent like a drawn bow — the carpenter’s whole trade is in *which way* a thing bends. The magistrate says my beams taught him a second alphabet: f′ tells the slope, but **f″ tells the bend**.' },
              { say: 'f″ positive: the beam cups upward, holds water — **concave up**, the slope itself climbing. f″ negative: it sheds water — **concave down**, slope easing. And where the bend trades sides — there, exactly there, is the **inflection point**, the spot every shipwright marks before any geometer did.' },
              { ask: 'The magistrate finds f′(c) = 0 at a point where my beam cups upward — f″(c) > 0. What has he found?', options: [
                { label: 'A local minimum — flat slope at the bottom of an upward cup.', correct: true, insight: 3, response: 'The **second derivative test**, clean as a chalk line: f′ = 0 with f″ > 0 is a valley floor; f″ < 0, a summit. And when f″ = 0 the test holds its tongue — the point could be either, or an inflection in disguise — so you fall back to watching f′ change sign: the first-derivative test never goes mute.' },
                { label: 'A local maximum — the flat spot must be a peak.', response: 'In an upward cup? The flat spot at the bottom of a cup is where the water settles — a **minimum**! f′ = 0 with f″ > 0 ⇒ valley; with f″ < 0 ⇒ peak. Cup holds, dome sheds. Carpentry knew the second derivative before it had a name.' },
                { label: 'An inflection point — flatness means the bend is changing.', response: 'Flatness is the *slope* pausing (f′ = 0); inflection is the *bend* switching (f″ changing sign) — different witnesses entirely. Here f″ > 0 firmly: an upward cup with a flat bottom is a **local minimum**, says the second derivative test. Inflection points need f″ to cross zero, not f′.' },
              ]},
              { codex: 'concavity' },
              { codex: 'second-deriv-test' },
              { codex: 'inflection' },
              { say: 'And the workshop’s daily bread, simpler still: where **f′ > 0 the curve climbs; f′ < 0 it falls** — and where f′ trades sign, you’ve a peak (+ to −) or a valley (− to +). That one is the *first* derivative test, and it never lies, even when the second test shrugs.' },
              { codex: 'first-deriv-test' },
            ],
          },
          { steps: [{ say: 'Concave up holds the rain, concave down sheds it. Roofs and graphs, same trade.' }] },
        ],
      },
    ],

    objects: [
      {
        id: 'descartes-letter', kind: 'artifact', icon: 'scroll', name: 'a letter from Descartes', x: 9, y: 5,
        lines: [
          'A letter in a precise, furious hand, from René Descartes in the Low Countries. The great philosopher has examined the magistrate’s method of maxima and tangents and judges it — the ink presses through the paper — *“groping in the dark.”* Months of correspondence-war follow; Paris keeps score like it’s tennis.',
          'History’s verdict, penciled beneath by some later librarian: *Descartes eventually conceded the method works. Fermat, characteristically, never bothered to publish it. The feud’s residue — coordinates from both men — became the graph paper on which all of this is drawn.*',
          'Folded inside, a study sheet in Fermat’s hand: a curve and its slope-function sketched on shared axes. *Where f crests, f′ crosses zero falling. Where f bottoms, f′ crosses zero rising. Where f inflects, f′ peaks or troughs. Read either graph and the other confesses.*',
        ],
        codex: 'f-fprime-graphs', insight: 2, set: 'c5.letter',
      },
      {
        id: 'scales', kind: 'artifact', icon: 'key', name: 'the scales of the Parlement', x: 13, y: 6,
        lines: [
          'Bronze scales by the fountain, emblem of the court. Tip a weight from one pan to the other and the beam swings through level — it cannot pass from leaning-left to leaning-right without an instant of **perfect balance**.',
          'A clerk’s gloss, engraved on the base: *So with every smooth quantity that rises then falls: between the rising and the falling sits a point of zero slope. The law of the beam is the law of the maximum.* Fermat’s theorem, cast in bronze and used to weigh bread.',
        ],
        codex: 'balance-extremum', insight: 2, set: 'c5.scales',
      },
      {
        id: 'spark5', kind: 'station', icon: 'bolt', name: 'the Lightning Round', x: 19, y: 3,
        set: 'c5.spark', codex: 'justifications',
        station: {
          type: 'lightning', seconds: 45,
          facts: [
            { q: 'Every interior local max of a differentiable function has f′ = 0 there', t: true },
            { q: 'f′(c) = 0 guarantees a local max or min at c', t: false },
            { q: 'MVT requires continuity on [a, b] and differentiability on (a, b)', t: true },
            { q: 'f″ > 0 on an interval means the graph is concave up there', t: true },
            { q: 'An inflection point occurs wherever f″ = 0', t: false },
            { q: 'f′(c) = 0 and f″(c) < 0 means a local maximum at c', t: true },
            { q: 'Absolute extrema on a closed interval can occur at the endpoints', t: true },
            { q: 'If f′ > 0 on an interval, f is increasing on that interval', t: true },
            { q: 'Rolle’s theorem additionally requires f(a) = f(b)', t: true },
            { q: 'The candidates test compares the values of f′ at the candidates', t: false },
          ],
        },
      },
      {
        id: 'forge5', kind: 'station', icon: 'puzzle', name: 'the Step Forge', x: 10, y: 9,
        set: 'c5.forge',
        station: {
          type: 'forge',
          title: 'The candidates test',
          prompt: 'Find the absolute extrema of a continuous f on a closed interval [a, b] — in the order the rubric wants:',
          steps: [
            'Confirm f is continuous on the closed interval [a, b] — EVT now guarantees winners exist',
            'Compute f′ and find the critical points inside (a, b): f′ = 0 or f′ undefined',
            'Evaluate f (not f′!) at every critical point and at both endpoints',
            'Compare the candidate values: largest = absolute max, smallest = absolute min',
            'Answer with the value AND where it occurs — both halves are graded',
          ],
        },
      },
      {
        id: 'slope5', kind: 'station', icon: 'ruler', name: 'the Slope Sketcher', x: 18, y: 11,
        set: 'c5.slope',
        station: {
          type: 'slope',
          title: 'The flat spot',
          prompt: 'The dot sits at a **local minimum** of f. Before touching anything — what must the tangent’s slope be? Now prove it with your hands.',
          f: (x) => (x * x * x - 12 * x) / 12,
          x0: 2, range: [-3.6, 3.6],
        },
      },
      {
        id: 'vineyard-sign', kind: 'sign', name: 'the vineyard boundary stone', x: 2, y: 11,
        lines: [
          '“PLOT OF MME ROUX — 100 BY 200 PACES, RIVERSIDE. Largest enclosure of the 1638 survey.” Someone has chalked the working beneath: A(x) = x(400 − 2x), A′ = 400 − 4x, summit at x = 100. A(0) = A(200) = 0: *the endpoints grow no grapes.*',
          'Smaller, in a child’s hand: *“the river is the cleverest fence”* — and a tally of this year’s barrels: 38.',
        ],
        insight: 1,
      },
    ],
  }],

  outro: {
    title: 'The Echo gathers: the inverse problem',
    pages: [
      'The Echo settles, smelling faintly of ink and crushed grapes. Fermat dies in 1665, his theorems scattered through other men’s mailboxes — including the famous note in a margin that will keep mathematicians awake until 1995. His tangent method becomes everyone’s derivative; his name ends up on the theorem about where maxima hide.',
      'And now the Tome turns the question around. Slopes from curves — solved, by the company you have kept. But curves from slopes? Areas under curves? Isaac Barrow glimpses the secret in 1660s Cambridge: tangent-finding and area-finding are **inverse trades**, each undoing the other. Newton and Leibniz each seize it and build a calculus around it. Proving it airtight is another matter — infinitesimals are useful ghosts, and ghosts make poor witnesses.',
      'Rigor arrives slowly: Cauchy chains limits to inequalities in the 1820s; his heirs finish the exorcism. By 1854, in a lecture hall in Göttingen, a shy genius is required — as a job audition — to say *exactly* what an integral **is**. Gauss himself will choose the topic. The Echoes pull you forward to the sum of all slivers.',
    ],
  },

  recap: [
    '**Critical points**: x in the domain where f′ = 0 or f′ undefined — the only interior candidates for extrema (Fermat’s theorem). **EVT**: continuous on [a,b] ⇒ absolute max and min exist.',
    '**First derivative test**: f′ + → − across c ⇒ local max; − → + ⇒ local min. **Candidates test** on [a,b]: evaluate f at critical points *and* endpoints; biggest/smallest value wins.',
    '**MVT**: continuous on [a,b] + differentiable on (a,b) ⇒ some c with f′(c) = [f(b) − f(a)]/(b − a). **Rolle**: equal endpoints ⇒ some c with f′(c) = 0. Check the hypotheses — they’re half the question.',
    '**Concavity**: f″ > 0 cup up (f′ increasing); f″ < 0 cup down. **Inflection point**: where concavity actually changes (f″ changes sign — not merely f″ = 0).',
    '**Second derivative test**: f′(c) = 0 with f″(c) > 0 ⇒ local min; f″(c) < 0 ⇒ local max; f″(c) = 0 ⇒ inconclusive (use the first-derivative test).',
    '**Optimization**: write the quantity as a one-variable function via the constraint, find critical points, justify with a derivative test or candidates test — and answer the question asked (dimensions? value? units!).',
  ],

  codex: {
    'critical-points': { term: 'Critical points', def: 'Points in the domain of f where f′(x) = 0 or f′(x) does not exist. All interior local extrema occur at critical points — but not all critical points are extrema (f(x) = x³ has f′(0) = 0 and sails straight through). They are suspects, not convictions.', unit: '5' },
    'fermat-theorem': { term: 'Fermat’s theorem (interior extrema)', def: 'If f has a local max or min at an interior point c and f′(c) exists, then f′(c) = 0. Contrapositive use: to hunt extrema, only critical points and endpoints need checking. Fermat’s “adequality” method (1630s) computed exactly this, decades before Newton or Leibniz.', unit: '5' },
    'evt': { term: 'Extreme Value Theorem (EVT)', def: 'A function continuous on a closed interval [a, b] attains an absolute maximum and an absolute minimum on that interval. Continuity and the closed interval are both essential (1/x on (0,1) has neither). EVT is why the candidates test is guaranteed to find winners.', unit: '5' },
    'adequality': { term: 'Fermat’s adequality', def: 'Fermat’s pre-calculus maximization: set f(x) “adequal” to f(x + e), simplify, divide by e, then discard remaining e-terms — operationally identical to setting the limit of the difference quotient to zero. The derivative in all but name, c. 1636.', unit: '5' },
    'mvt': { term: 'Mean Value Theorem (MVT)', def: 'If f is continuous on [a,b] and differentiable on (a,b), there is some c in (a,b) with f′(c) = [f(b) − f(a)]/(b − a): some tangent matches the secant; some instant matches the average rate. Both hypotheses are load-bearing and exam-tested.', unit: '5' },
    'rolle': { term: 'Rolle’s theorem', def: 'MVT’s special case: if additionally f(a) = f(b), then some c in (a,b) has f′(c) = 0. Leave and return to the same milestone and some instant your speed was zero. Historically proved (for polynomials) by Michel Rolle in 1691 — a calculus skeptic, ironically.', unit: '5' },
    'increasing-decreasing': { term: 'Increasing/decreasing & f′', def: 'f′ > 0 on an interval ⇒ f increasing there; f′ < 0 ⇒ decreasing. Build a sign chart of f′ from its zeros and undefined points; the sign changes locate the peaks and valleys. (Justifications on the AP must cite f′’s sign, not “the graph looks like it.”)', unit: '5' },
    'first-deriv-test': { term: 'First derivative test', def: 'At a critical point c: if f′ changes + → −, f has a local max at c; − → +, a local min; no sign change, neither (e.g. x³ at 0). Works even where f″ is useless or absent — the workhorse justification.', unit: '5' },
    'concavity': { term: 'Concavity', def: 'f″ > 0 ⇔ f′ increasing ⇔ graph cups upward (holds water); f″ < 0 ⇔ cups downward. Concave up means tangent lines sit below the curve (linearizations underestimate); concave down, above (overestimate). The bend is the second derivative made visible.', unit: '5' },
    'inflection': { term: 'Inflection point', def: 'A point where the graph’s concavity actually changes — f″ changes sign there. f″(c) = 0 alone is NOT enough (f(x) = x⁴ has f″(0) = 0 but no inflection: the sign doesn’t change). Check the sign of f″ on both sides.', unit: '5' },
    'second-deriv-test': { term: 'Second derivative test', def: 'If f′(c) = 0: f″(c) > 0 ⇒ local min (flat spot in an upward cup); f″(c) < 0 ⇒ local max. If f″(c) = 0, the test is inconclusive — retreat to the first derivative test. Quick when f″ is easy; never mandatory.', unit: '5' },
    'optimization': { term: 'Optimization', def: 'Translate the story into a function of ONE variable using the constraint (fence lengths, fixed volume, etc.), identify the domain, find critical points, and justify the winner (first/second derivative test, or candidates test on a closed interval). Classic: 400 ft of fence, river for the fourth side ⇒ best pen is 100 × 200, twice as long as deep.', unit: '5' },
    'candidates-test': { term: 'Candidates test (closed-interval method)', def: 'To find absolute extrema of a continuous f on [a,b]: evaluate f at every critical point inside and at both endpoints; the largest value is the absolute max, smallest the absolute min. EVT guarantees they exist; the table of candidates is the justification graders want to see.', unit: '5' },
    'f-fprime-graphs': { term: 'Reading f from f′ (and back)', def: 'Where f′ is positive/negative, f rises/falls; where f′ crosses zero downward, f has a peak (upward: a valley); where f′ itself peaks, f has an inflection. Given a graph of f′, every question about f’s shape is a question about f′’s sign and slope. A perennial AP multiple-choice genre.', unit: '5' },
    'balance-extremum': { term: 'Zero slope at the turn', def: 'A smooth quantity that rises then falls must pass through an instant of zero slope at the turn — the scale-beam through level. This is the geometric soul of Fermat’s theorem and the reason “set f′ = 0” finds peaks. (Non-smooth exceptions — corners — are why “or f′ undefined” rides along.)', unit: '5' },
    'descartes-feud': { term: 'The Fermat–Descartes feud (1637–38)', def: 'Descartes, stung that Fermat’s tangent/maxima methods rivaled his own Géométrie, attacked them as “groping in the dark”; months of proxy warfare by post followed. Fermat’s method prevailed (Descartes conceded, gracelessly), and the pair’s coordinate geometry became calculus’s stage.', unit: '5' },
    'justifications': { term: 'Writing justifications (free response)', def: 'Graders accept CALCULUS reasons, not picture reasons. Local min at c: “f′ changes from negative to positive at c.” Increasing: “f′ > 0 on the interval.” Concave up: “f″ > 0” or “f′ is increasing.” Inflection: “f″ changes sign at c.” Absolute extrema: cite the candidates table. Never write “because the graph goes up” — name the derivative fact.', unit: '5' },
  },

  trial: {
    questions: [
      {
        q: 'f(x) = x³ − 3x². Its critical points are:',
        a: ['x = 0 and x = 2', 'x = 0 only', 'x = 3', 'x = 1'],
        c: 0,
        why: 'f′(x) = 3x² − 6x = 3x(x − 2), which is zero at x = 0 and x = 2 (and defined everywhere, so no “undefined” candidates). Critical points come from f′, not from where f itself vanishes (x = 3 is a root of f — different animal).',
      },
      {
        q: 'Same f: f′(x) = 3x(x − 2). On which interval is f decreasing?',
        a: ['(0, 2)', '(−∞, 0)', '(2, ∞)', '(−∞, 0) ∪ (2, ∞)'],
        c: 0,
        why: 'Sign chart: f′ > 0 for x < 0 (both factors negative, product positive), f′ < 0 between 0 and 2, f′ > 0 past 2. Decreasing exactly where f′ < 0: the interval (0, 2). Hence local max at 0, local min at 2.',
      },
      {
        q: 'f is continuous on [1, 5], differentiable on (1, 5), with f(1) = 3 and f(5) = 15. The MVT guarantees some c in (1, 5) with:',
        a: ['f′(c) = 3', 'f(c) = 9', 'f′(c) = 0', 'f″(c) = 3'],
        c: 0,
        why: 'The secant slope is (15 − 3)/(5 − 1) = 3, so some tangent matches it: f′(c) = 3. (f(c) = 9 would be the IVT’s department; f′(c) = 0 needs equal endpoint values — that’s Rolle.)',
      },
      {
        q: 'g″(x) = 6x − 6. The graph of g has an inflection point at:',
        a: ['x = 1, where g″ changes sign', 'x = 0', 'Wherever g′(x) = 0', 'x = 6'],
        c: 0,
        why: 'g″ = 0 at x = 1, and being linear it genuinely changes sign there (− to +): concavity flips from down to up — inflection. The “g′ = 0” option confuses flat slope with changing bend; they are independent events.',
      },
      {
        q: 'With 400 ft of fence and a river as the fourth side, the rectangular pen of greatest area has dimensions:',
        a: ['100 ft deep × 200 ft along the river', '100 ft × 100 ft', '200 ft × 200 ft', '80 ft × 240 ft'],
        c: 0,
        why: 'A(x) = x(400 − 2x) = 400x − 2x²; A′ = 400 − 4x = 0 at x = 100, a max since A′ flips + to − (or A″ = −4 < 0). Riverside length: 400 − 200 = 200. The free side stretches the optimum — the square answer is for four fenced sides.',
      },
      {
        q: 'f(x) = x³ − 3x on the closed interval [0, 2]. Its absolute maximum value is:',
        a: ['2, attained at x = 2', '−2, attained at x = 1', '0, attained at x = 0', '2, attained at x = 1'],
        c: 0,
        why: 'Candidates: f′ = 3x² − 3 = 0 gives x = 1 (x = −1 is outside the interval); evaluate f(0) = 0, f(1) = −2, f(2) = 8 − 6 = 2. Largest is 2 at the endpoint x = 2 — endpoints win often, which is why the candidates test insists on inviting them.',
      },
      {
        q: 'h′(c) = 0 and h″(c) = −5. What does the second derivative test conclude at x = c?',
        a: ['h has a local maximum at c', 'h has a local minimum at c', 'h has an inflection point at c', 'The test is inconclusive'],
        c: 0,
        why: 'Flat slope (h′ = 0) inside a downward cup (h″ < 0): a summit — local max. Positive h″ would mean a valley; h″ = 0 would mute the test and send you back to the first-derivative sign chart.',
      },
      {
        q: 'On (a, b), f′ is positive and decreasing. Then f is:',
        a: ['Increasing and concave down', 'Increasing and concave up', 'Decreasing and concave down', 'Decreasing and concave up'],
        c: 0,
        why: 'f′ > 0 ⇒ f increasing. f′ decreasing ⇒ its derivative f″ < 0 ⇒ concave down. Picture a climb that’s easing off: still rising, but bending over — the graph of approach to a plateau.',
      },
    ],
  },
};
