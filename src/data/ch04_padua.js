// CHAPTER IV — Padua, 1609. AP Unit 4: contextual applications of the derivative.

export const ch04 = {
  id: 'ch04', n: 4,
  title: 'All Things Fall',
  place: 'Padua', date: '1609',
  units: ['4'],
  accent: '#e8703a',
  palette: {
    void: '#160e0a',
    floor: '#d4b290', floorAlt: '#c6a37e', floorSpeck: '#a8835e',
    wall: '#b06a48', wallFace: '#9c5a3c', wallDark: '#70402a',
    grass: '#8aa055', grassSpeck: '#728a44',
    water: '#3d6e8f', waterHi: '#9cc6dc',
    tree: '#557a40', treeDark: '#426232', trunk: '#6b4a2a',
    hedge: '#426232', hedgeHi: '#557a40',
    wood: '#8a5a2e', woodDark: '#5a3c22',
    rug: '#9c3b2a', rugBorder: '#caa84f',
  },

  intro: {
    body: [
      'Padua, in the Republic of Venice: the liveliest lecture hall in Europe, and its most underpaid professor. **Galileo Galilei** — 45, sharp-tongued, perpetually in debt — has spent years rolling bronze balls down grooved ramps because *falling is too fast to watch*. Slow the fall, and you can time it with a water clock... or your pulse.',
      'He has found the law everyone missed: distances under constant acceleration grow as the **odd numbers** 1, 3, 5, 7 — total distance as the *square* of time. Speed that changes by the clock-tick. To speak of it properly the world needs derivatives of derivatives: **position, velocity, acceleration**.',
      'This year he has also heard rumor of a Dutch spyglass, and built a better one. The heavens are about to become a measurement problem too. Walk the courtyard: time the pendulum, mind the ladder, help the harbor pull a barge — every rate here is related to another.',
    ],
  },

  scenes: [{
    id: 'courtyard',
    map: [
      '##########################',
      '#........................#',
      '#........................#',
      '#........................#',
      '#........................#',
      '#..............,,,,,,,,,,#',
      '#..............,,,,,,,,,,#',
      '#..............,,,,,,,,,,.',
      '#........................#',
      '#........................#',
      '#~~~~~~~kkkkkkk..........#',
      '#~~~~~~~kkkkkkk..........#',
      '#........................#',
      '#........................#',
      '##########################',
    ],
    decors: [
      { type: 'leaningtower', x: 1, y: 0 },
      { type: 'ramp', x: 5, y: 2 },
      { type: 'pendulum', x: 12, y: 1 },
      { type: 'telescope', x: 20, y: 5 },
      { type: 'blackboard', x: 16, y: 2, draw: 'tangent' },
      { type: 'ship', x: 1, y: 8 },
    ],
    playerStart: [12, 12],
    portal: { x: 23, y: 12 },
    portalLabel: 'Step through the Echo portal',
    objectives: [
      { flag: 'c4.galileo', label: 'Time the fall with Galileo' },
      { flag: 'c4.marco', label: 'Steady Marco’s sliding ladder' },
      { flag: 'c4.bianchi', label: 'Haul the barge with Signora Bianchi' },
      { flag: 'c4.ippolito', label: 'Grind a lens with Maestro Ippolito' },
      { flag: 'c4.pendulum', label: 'Examine the swinging lamp' },
      { flag: 'c4.spyglass', label: 'Examine the spyglass' },
      { flag: 'c4.spark', label: 'Clear the Lightning Round' },
      { flag: 'c4.forge', label: 'Forge a related-rates solution' },
      { flag: 'c4.slope', label: 'Read a velocity at the Slope Station' },
    ],

    npcs: [
      {
        id: 'galileo', name: 'Galileo Galilei', x: 7, y: 4,
        spec: { skin: '#d9a87c', hair: '#5a4a3a', hairStyle: 'short', beard: 'short', robe: '#5b3a2e', robe2: '#462c22', trim: '#caa84f', hat: 'none', item: 'none' },
        dialogue: [
          {
            when: '!c4.galileo', sets: 'c4.galileo',
            steps: [
              { say: 'You there — hold this. *hands you a bronze ball* The university pays me to teach geometry to surgeons. I pay myself by asking the ball questions. Watch it roll: first beat, one unit of distance. Second beat, **three** more. Then five. Then seven.' },
              { say: 'Odd numbers! Which means total distance goes as 1, 4, 9, 16 — **the square of the time**. Falling is not steady; it *gathers*. Write position s(t), and its rate s′(t) is **velocity** — and velocity’s own rate, s″(t), is **acceleration**. My ramp keeps acceleration constant, so velocity climbs like a staircase and distance like a parabola.' },
              { ask: 'The ball passes the second mark with velocity positive and acceleration positive. The cart at the gate rolls with velocity negative, acceleration positive. Which is *speeding up*?', options: [
                { label: 'The ball — speed grows when velocity and acceleration share a sign; the cart is braking.', correct: true, insight: 3, response: 'Exactly. **Same signs: speeding up. Opposite signs: slowing down.** The cart’s acceleration opposes its motion — a brake by any other name. Speed is the *magnitude* |v|; acceleration only tells you whether that magnitude grows or shrinks once you check it against v’s direction.' },
                { label: 'Both — positive acceleration always means speeding up.', response: 'The commonest error in my lecture hall! Acceleration positive while velocity is *negative* fights the motion — the cart slows. **Speeding up requires v and a to share a sign.** Check both signs, every time; the exam-writers of your century certainly will.' },
                { label: 'The cart — negative velocity means it has more room to grow.', response: 'Room to grow toward zero, yes — which is *slowing*! Speed is |v|; if v = −4 and a > 0 pushes v toward −3, −2... speed falls. **Same signs speed up, opposite signs slow down.** The ball, with both positive, is the sprinter here.' },
              ]},
              { codex: 'motion-derivatives' },
              { codex: 'speeding-slowing' },
              { say: 'And mind the words, for they are not synonyms: **velocity** has a sign — direction. **Speed** is its absolute value, the number the horse feels. A particle “at rest” is v = 0; “changes direction” is v changing sign — and only where v *crosses* zero, not merely touches it.' },
              { codex: 'galileo-fall' },
              { who: 'lemma', say: 'Apprentice — the Echo flickers. Someone nine decades downstream is arguing about zero divided by zero, and you should eavesdrop. Hold still; visions itch.' },
              { vision: {
                title: 'Paris, 1696: the Marquis’ shortcut',
                kicker: 'ECHO VISION — A SALON ON THE RUE PLÂTRIÈRE',
                pages: [
                  'A candle-lit salon. The **Marquis de l’Hôpital** — rich, courteous, calculus-mad — has published the world’s first calculus textbook. Its star theorem he bought, by contract, from his tutor **Johann Bernoulli**: a salary in exchange for discoveries. The arrangement was secret; the rule still bears the buyer’s name.',
                  'The rule: a limit of the form **0/0 or ∞/∞** may be traded for the limit of the *derivatives’ ratio*: lim f/g = lim f′/g′ — provided the form is truly indeterminate and the new limit exists. The fine print is the exam’s favorite trap: **verify 0/0 or ∞/∞ first**, or the trade is illegal.',
                  'Bernoulli grumbles to his grave about the credit. The marquis pays his debts with a preface: *“I have made free use of their discoveries”* — which is, at least, undeniably true. The vision dims; Padua returns.',
                ],
              }},
              { codex: 'lhopital' },
            ],
          },
          { steps: [{ say: 'Eppur si muove — “and yet it moves.” I have not said that yet. Give me twenty-four years and a tribunal.' }] },
        ],
      },

      {
        id: 'marco', name: 'Marco, the assistant', x: 18, y: 8,
        spec: { skin: '#c98c5a', hair: '#2b1d10', hairStyle: 'short', robe: '#9a8c66', robe2: '#7d7253', trim: '#b06a48', hat: 'flatcap', hatColor: '#7d7253', item: 'none' },
        dialogue: [
          {
            when: '!c4.marco', sets: 'c4.marco',
            steps: [
              { say: 'Hold the ladder, per favore! Ten braccia long, foot of it on this slick stone. The maestro says even my accidents are instructive. The foot slides *out* — and look, the top slides *down*. Two rates, one ladder.' },
              { say: 'His recipe, which he made me chant: **first the equation that ties the quantities together** — here the wall, the ground, the ladder: x² + y² = 100. *Then* differentiate the whole sentence with respect to time. Only at the very end do you feed in the numbers of the moment.' },
              { ask: 'Foot at x = 6, sliding out at 1 braccio per second. So y = 8. How fast does the top descend?', options: [
                { label: '3/4 braccio per second — from 2x·x′ + 2y·y′ = 0, so y′ = −(6)(1)/8.', correct: true, insight: 3, response: 'Bravo: 2(6)(1) + 2(8)y′ = 0 gives y′ = −3/4 — the sign says *descending*, the 3/4 says how fast **at this instant**. And note the maestro’s law: numbers go in *after* differentiating. Substitute x = 6 too early and the rates freeze into stone.' },
                { label: '1 braccio per second — the ladder moves as one piece.', response: 'One rigid piece, two different rates! Rigidity gives the *equation* x² + y² = 100, not equal rates. Differentiate in time: 2x·x′ + 2y·y′ = 0 ⇒ y′ = −6/8 = **−3/4**. The geometry decides the exchange rate between the two motions.' },
                { label: '4/3 braccio per second — invert the ratio.', response: 'Tempting symmetry, wrong direction! From 2x·x′ + 2y·y′ = 0: y′ = −x·x′/y = −6/8 = **−3/4**. (Your 4/3 would need x and y swapped — the top falls *slower* than the foot slides here, since y > x at this instant.)' },
              ]},
              { codex: 'related-rates' },
              { codex: 'related-rates-method' },
              { say: 'The maestro’s checklist, in full: draw it; name what changes; **relate the variables** (Pythagoras, similar triangles, volume formulas); differentiate in t; substitute the instant’s values; answer with units and a direction. Six steps, zero heroics.' },
            ],
          },
          { steps: [{ say: 'He timed my fall off the ladder once. “Uniform acceleration,” he said. I said “ow.” Both correct.' }] },
        ],
      },

      {
        id: 'bianchi', name: 'Signora Bianchi, harbormaster', x: 10, y: 9,
        spec: { skin: '#dba778', hair: '#2b1d10', hairStyle: 'bun', robe: '#33506b', robe2: '#28405a', trim: '#caa84f', hat: 'headscarf', hatColor: '#9c3b2a', dress: true, item: 'none' },
        dialogue: [
          {
            when: '!c4.bianchi', sets: 'c4.bianchi',
            steps: [
              { say: 'Mind the rope! Barge below, winch up here on the quay, five braccia above the water-ring. We haul in rope; the barge slides toward the wall. The professor loves this winch more than his salary.' },
              { say: 'He chalked it on my quay-stones: rope length z, barge’s distance from the wall x, height fixed at 5. The triangle says **z² = x² + 25**, and time ties the rates: 2z·z′ = 2x·x′.' },
              { ask: 'Rope comes in at z′ = −2 braccia per second when z = 13 — so x = 12. The barge’s speed toward the wall?', options: [
                { label: '13/6 braccia per second — x′ = z·z′/x = (13)(−2)/12, toward the wall.', correct: true, insight: 3, response: 'Sharp eyes: x′ = (13)(−2)/12 = −13/6 ≈ −2.17 — *faster than the rope itself comes in*, because the triangle flattens. Numbers with **units and a direction**, or the answer is only half-docked. The professor says the units are the rigging: lose them and everything luffs.' },
                { label: '2 braccia per second — the barge matches the rope.', response: 'Only if the rope ran flat along the water! The slant steals some of the pull: 2z·z′ = 2x·x′ ⇒ x′ = (13)(−2)/12 = **−13/6 ≈ −2.17** — the barge actually outruns the rope as the triangle flattens. Geometry sets the exchange rate; never assume one-to-one.' },
                { label: '24/13 braccia per second — x over z times the rope rate.', response: 'Upside down! From z² = x² + 25: x′ = (z/x)·z′ = (13/12)(−2) = **−13/6**, about 2.17 toward the wall. The ratio is z/x, and since z > x always, the barge moves *faster* than the rope reels — the flattening triangle’s little miracle.' },
              ]},
              { codex: 'related-rates-pythagoras' },
              { say: 'And when you report to the Arsenale, speak whole sentences: *“At that instant, the barge approaches the wall at 13/6 braccia per second.”* Quantity, units, direction, **at that instant** — the four planks of a seaworthy answer.' },
              { codex: 'derivative-units-context' },
              { give: 'A length of tarred rope' },
            ],
          },
          { steps: [{ say: 'Velocity negative means *toward me*. In this harbor that is the good sign.' }] },
        ],
      },

      {
        id: 'ippolito', name: 'Maestro Ippolito, lens grinder', x: 21, y: 6,
        spec: { skin: '#e3c096', hair: '#9a8c66', hairStyle: 'bald', beard: 'mustache', robe: '#5a4632', robe2: '#46382a', trim: '#9cc6dc', hat: 'none', item: 'none' },
        dialogue: [
          {
            when: '!c4.ippolito', sets: 'c4.ippolito',
            steps: [
              { say: 'Shh — grinding. One wrong breath and the professor’s new spyglass shows two moons too many. You want to know the curve of this lens? So do I, and my calipers only touch a few points of it.' },
              { say: 'The professor’s trick for the in-between: **ride the tangent**. Near a point you know, the curve and its tangent line are twins. He calls the stand-in L(x) = f(a) + f′(a)(x − a) — all the curve’s manners, none of its temperament.' },
              { ask: 'My caliper knows √25 = 5 exactly, and the square-root curve has slope 1/(2√x). Estimate √26 for me.', options: [
                { label: 'About 5.1 — slope 1/10 at x = 25, one step right: 5 + (1/10)(1).', correct: true, insight: 3, response: 'A craftsman’s answer: L(26) = 5 + (1/10)(1) = **5.1** against the true 5.0990... — the tangent overshoots by less than a thousandth. And *why* it overshoots: the root-curve bends **downward** (concave down), so tangents sit above it. The bend tells you the error’s sign before you ever compute it.' },
                { label: 'About 5.5 — half a unit per unit, like the gap from 25 to 36.', response: 'That’s the *average* slope across to 36 — eleven units of x for one of √! At the point itself the slope is 1/(2√25) = 1/10: L(26) = 5 + 0.1 = **5.1**. Tangents are local creatures; feed them local slopes.' },
                { label: 'Exactly 5.099 — the tangent gives perfect answers.', response: 'If tangents were perfect I’d be out of work! The tangent gives **5.1** — close, but a hair high, *because* the curve is concave down and sags beneath its tangents. Linearization is an estimate wearing the curve’s local clothes: L(26) = 5 + (1/10)(1).' },
              ]},
              { codex: 'linearization' },
              { say: 'The professor writes the same idea in small letters: **dy = f′(x)·dx** — the *differential*, the tangent’s tiny budget. Feed in a small dx, out comes the predicted change dy. My whole trade is keeping dx small enough that nobody notices the difference.' },
              { codex: 'differentials' },
              { give: 'A polished lens blank' },
            ],
          },
          { steps: [{ say: 'Concave down, the professor says, like my prospects. But the moons! Wait until you see the moons.' }] },
        ],
      },
    ],

    objects: [
      {
        id: 'pendulum-lamp', kind: 'artifact', icon: 'candle', name: 'the swinging lamp', x: 12, y: 3,
        lines: [
          'A bronze lamp on a long chain, still swinging from being lit. Galileo swears that as a student in the Pisa cathedral he timed such a lamp **against his own pulse** — and found the swing took the same time whether it swept wide or narrow. (He tells the story better every year; historians keep the pulse and shave the rest.)',
          'What the pulse was measuring, says the chalk note below: at each instant the bob has a **position**, the position a **velocity** (zero, for one breathless moment, at the top of each swing — yet the bob is still accelerating there), the velocity an **acceleration**. v = 0 is *rest*, not *equilibrium*: stopping and staying are different verbs.',
        ],
        codex: 'rest-vs-stop', insight: 2, set: 'c4.pendulum',
      },
      {
        id: 'spyglass', kind: 'artifact', icon: 'gear', name: 'the new spyglass', x: 20, y: 7,
        lines: [
          'A leather-bound tube, lenses by Maestro Ippolito: the professor’s improved *perspicillum*, twenty-fold where the Dutch original managed three. This very year he has shown it to the Venetian Senate from a bell tower — they saw ships **two hours** before the harbor watch did, and doubled his salary on the spot.',
          'Two hours’ warning is a derivative dressed as money: the Senate paid for **rate of information**. Within months he will turn the tube upward — mountains on the Moon, moons around Jupiter — and the heavens will join the list of things that change, and can be measured changing.',
        ],
        codex: 'telescope-1609', insight: 2, set: 'c4.spyglass',
      },
      {
        id: 'spark4', kind: 'station', icon: 'bolt', name: 'the Lightning Round', x: 3, y: 9,
        set: 'c4.spark', codex: 'average-rate-applied',
        station: {
          type: 'lightning', seconds: 45,
          facts: [
            { q: 'If velocity and acceleration share a sign, speed is increasing', t: true },
            { q: 'Speed equals |velocity|', t: true },
            { q: 'A particle is “at rest” when its acceleration is zero', t: false },
            { q: 'In related rates, substitute the instant’s values BEFORE differentiating', t: false },
            { q: 'If V = (4/3)πr³, then dV/dt = 4πr²·(dr/dt)', t: true },
            { q: 'L’Hôpital’s rule applies to any limit of a quotient', t: false },
            { q: 'Linearization at a: L(x) = f(a) + f′(a)(x − a)', t: true },
            { q: 'Where f is concave down, a tangent-line estimate is an overestimate', t: true },
            { q: 'lim_{x→0} sin(5x)/x = 5', t: true },
            { q: 'If s is in meters and t in seconds, s″(t) has units m/s', t: false },
          ],
        },
      },
      {
        id: 'forge4', kind: 'station', icon: 'puzzle', name: 'the Step Forge', x: 15, y: 12,
        set: 'c4.forge',
        station: {
          type: 'forge',
          title: 'Related rates, by the book',
          prompt: 'A 10-ft ladder slides: the foot moves out at 1 ft/s. Find the top’s rate when the foot is 6 ft out.',
          steps: [
            'Draw it; name x (foot) and y (top) — both functions of time',
            'Relate the variables: x² + y² = 100',
            'Differentiate in t (chain rule): 2x·x′ + 2y·y′ = 0',
            'NOW substitute the instant: x = 6, y = 8, x′ = 1',
            'Solve: y′ = −3/4 — the top descends at 3/4 ft/s',
          ],
        },
      },
      {
        id: 'slope4', kind: 'station', icon: 'ruler', name: 'the Slope Sketcher', x: 18, y: 3,
        set: 'c4.slope',
        station: {
          type: 'slope',
          title: 'Read the velocity',
          prompt: 'This curve is a *position* graph s(t). Your line’s slope at the dot (t = 4) **is** the velocity there. Find it. (Is the particle moving forward or backward?)',
          f: (t) => -0.5 * t * t + 3 * t,
          x0: 4, range: [0, 6],
        },
      },
      {
        id: 'towerplaque', kind: 'sign', name: 'a student’s tower sketch', x: 3, y: 6,
        lines: [
          'A charcoal sketch of the Pisa tower, two balls falling — one great, one small — striking together. Beneath, in a student’s hand: *“The maestro says whether he truly dropped them from the tower is between him and his biographer. The argument needs no tower: tie the balls together and Aristotle contradicts himself.”',
          'And smaller: *“Distances 1, 3, 5, 7 by the beat — speed gathering evenly — s as t². The law is the same for cannonballs and dust. The tower is theater; the square of time is the truth.”*',
        ],
        insight: 1,
      },
    ],
  }],

  outro: {
    title: 'The Echo gathers: the measurable heavens',
    pages: [
      'The Echo settles, ticking like a pulse. Within the year Galileo aims the tube upward and publishes the *Starry Messenger* (1610): Jupiter has moons, the Moon has mountains, the heavens have **texture**. Venice gives him a raise; Florence gives him a title; Rome, eventually, gives him a trial.',
      '1633: an old man kneels before the Inquisition and abjures the moving Earth. They say he muttered *eppur si muove* — “and yet it moves.” They say. What is documented: under house arrest he writes his greatest book, the *Two New Sciences* (1638), smuggled to a Dutch press — the physics of motion, ramps, pendulums, and projectiles, the very mathematics you walked through today.',
      'That same year, in Toulouse, a magistrate reads the geometry of his era by candlelight after court and mails out theorems that make professional mathematicians weep with envy. He has a method for finding where quantities peak. The Echoes pull you to France — to the **Magistrate of Maxima**.',
    ],
  },

  recap: [
    '**Motion**: v(t) = s′(t), a(t) = v′(t) = s″(t). At rest ⇔ v = 0; changes direction ⇔ v changes **sign**; speed = |v|.',
    '**Speeding up ⇔ v and a share a sign**; slowing down ⇔ opposite signs. Check both signs, always.',
    '**Related rates**: relate the variables first (Pythagoras, similar triangles, volumes), differentiate with respect to t (chain rule everywhere), substitute the instant’s values **last**, answer with units + direction.',
    '**Linearization**: L(x) = f(a) + f′(a)(x − a) approximates f near a; concavity tells you over- vs under-estimate (concave down ⇒ tangent overestimates). Differentials: dy = f′(x)dx.',
    '**Interpret in context**: f′(a) is the instantaneous rate, in (f-units) per (x-unit), “at that instant” — say the whole sentence on free response.',
    '**L’Hôpital’s rule**: only on genuine 0/0 or ∞/∞ — then lim f/g = lim f′/g′. Verify the form first; cite the form when you use it.',
  ],

  codex: {
    'motion-derivatives': { term: 'Position → velocity → acceleration', def: 'For position s(t): velocity v(t) = s′(t) (signed: direction matters), acceleration a(t) = v′(t) = s″(t). “At rest” means v = 0; “changes direction” means v changes sign. Speed is |v(t)| — magnitude only. The single most-tested setup in Unit 4.', unit: '4' },
    'speeding-slowing': { term: 'Speeding up vs slowing down', def: 'Speed |v| increases when v and a have the same sign (acceleration aids motion) and decreases when signs differ (acceleration opposes motion — braking). Positive acceleration with negative velocity is slowing down. Always check the pair of signs at the instant in question.', unit: '4' },
    'galileo-fall': { term: 'Galileo’s law of fall', def: 'Under constant acceleration, successive equal-time distances follow the odd numbers 1, 3, 5, 7, so total distance grows as t² (s = ½gt² in modern dress) — verified with inclined planes to slow the motion. Constant a ⇒ linear v ⇒ quadratic s: the derivative chain in its first starring role.', unit: '4' },
    'rest-vs-stop': { term: 'Instantaneous rest (v = 0)', def: 'v(a) = 0 means the object is momentarily at rest — not necessarily turning around (v must change sign for that) and not without acceleration (a pendulum bob at the top of its swing has v = 0 and a ≠ 0). Distinguish: at rest (v=0), changes direction (v changes sign), constant position (v ≡ 0 on an interval).', unit: '4' },
    'related-rates': { term: 'Related rates', def: 'When several quantities depending on time are tied by an equation, differentiating the equation in t ties their *rates*. The ladder: x² + y² = L² ⇒ 2x·x′ + 2y·y′ = 0 — the foot’s slide and the top’s fall trade at a rate set by the geometry of the moment.', unit: '4' },
    'related-rates-method': { term: 'Related-rates method (the checklist)', def: '1. Diagram; name variables. 2. Write what’s known/wanted as derivatives. 3. Relate the *variables* with an equation. 4. Differentiate implicitly in t. 5. Substitute the instant’s values LAST (substituting early kills the rates). 6. Answer with units and direction.', unit: '4' },
    'related-rates-pythagoras': { term: 'Rope/ladder/shadow setups', def: 'The classic geometries: right triangles (z² = x² + y², 2z·z′ = 2x·x′ + 2y·y′), similar triangles (shadows: tip and post in proportion), and volumes (V = (4/3)πr³ ⇒ V′ = 4πr²·r′; cones with r/h fixed). Recognize the shape, and the equation writes itself.', unit: '4' },
    'derivative-units-context': { term: 'Reporting rates in context', def: 'Full-credit AP sentences name the quantity, the instant, the numeric rate, the units, and the direction: “At t = 4, the barge is approaching the wall at 13/6 m/s.” Units of a derivative are always (output units) per (input unit); a missing “per” is a missing point.', unit: '4' },
    'linearization': { term: 'Linearization (tangent-line approximation)', def: 'Near x = a, f(x) ≈ L(x) = f(a) + f′(a)(x − a). Use a nearby “nice” point: √26 ≈ 5 + (1/10)(1) = 5.1. Concavity gives the error’s sign: concave down ⇒ tangent lies above the curve (overestimate); concave up ⇒ underestimate.', unit: '4' },
    'differentials': { term: 'Differentials', def: 'dy = f′(x)·dx: the tangent line’s predicted change in y for a small change dx in x. Same mathematics as linearization, written incrementally — the language of error estimates: a 0.1 error in a side of a square of side 6 propagates dA = 2(6)(0.1) = 1.2 in area.', unit: '4' },
    'lhopital': { term: 'L’Hôpital’s rule', def: 'If lim f(x)/g(x) is genuinely 0/0 or ∞/∞, then lim f/g = lim f′/g′ (when the latter exists). VERIFY THE FORM FIRST — applying it to a non-indeterminate limit is both wrong and penalized. Differentiate numerator and denominator separately (no quotient rule). Named for the Marquis de l’Hôpital (textbook, 1696); discovered by his paid tutor Johann Bernoulli.', unit: '4' },
    'telescope-1609': { term: 'Galileo’s telescope (1609–10)', def: 'Hearing of a Dutch spyglass, Galileo built his own in Padua and pushed it to ~20×, demonstrating it to the Venetian Senate (ships sighted hours early; salary doubled). Aimed at the sky, it yielded the Starry Messenger (1610): lunar mountains, Jupiter’s four moons — the heavens as measurable, changing things.', unit: '4' },
    'average-rate-applied': { term: 'Average vs instantaneous rate (applied)', def: 'Average rate over [a,b] = [f(b) − f(a)]/(b − a) — a SECANT slope, computed from two values, no calculus needed. Instantaneous rate at a = f′(a) — a TANGENT slope. Exam tells: “average velocity/rate over the interval” ⇒ difference quotient; “at time t = …” or “when x = …” ⇒ derivative. Matching the wrong tool to the phrase is a free point lost.', unit: '4' },
  },

  trial: {
    questions: [
      {
        q: 'A particle moves with position s(t) = t³ − 6t² + 9t. At which times is it at rest?',
        a: ['t = 1 and t = 3', 't = 0 only', 't = 3 only', 't = 2'],
        c: 0,
        why: '“At rest” means v(t) = s′(t) = 0. v = 3t² − 12t + 9 = 3(t − 1)(t − 3), zero at t = 1 and t = 3. (t = 2 is where *acceleration* vanishes — a different question entirely.)',
      },
      {
        q: 'Same particle: v(t) = 3(t − 1)(t − 3), a(t) = 6t − 12. On which intervals is it speeding up?',
        a: ['1 < t < 2 and t > 3', 't > 2 only', '0 < t < 1 and t > 3', 'Whenever a(t) > 0'],
        c: 0,
        why: 'Speeding up needs v and a to share a sign. v < 0 on (1,3); a < 0 for t < 2: both negative on (1,2) ✓. v > 0 and a > 0 for t > 3 ✓. “a > 0 means speeding up” is the trap — with v < 0 it’s braking.',
      },
      {
        q: 'A 10-ft ladder leans on a wall. The foot slides away at 1 ft/s. When the foot is 6 ft out, the top slides down at:',
        a: ['3/4 ft/s', '1 ft/s', '4/3 ft/s', '6/8 ft/s upward'],
        c: 0,
        why: 'x² + y² = 100 with x = 6 gives y = 8. Differentiate: 2x·x′ + 2y·y′ = 0 ⇒ y′ = −x·x′/y = −6/8 = −3/4. Magnitude 3/4 ft/s, downward. Substitute the instant’s numbers only after differentiating.',
      },
      {
        q: 'A spherical balloon inflates with radius growing at 2 cm/s. When r = 3 cm, the volume grows at: (V = (4/3)πr³)',
        a: ['72π cm³/s', '36π cm³/s', '24π cm³/s', '12π cm³/s'],
        c: 0,
        why: 'dV/dt = 4πr²·(dr/dt) — chain rule on V(r(t)). At r = 3: 4π(9)(2) = 72π cm³/s. The exponent drops and the inner rate multiplies; forgetting dr/dt gives the 36π trap.',
      },
      {
        q: 'Using the tangent line to f(x) = √x at x = 25, the estimate for √26 is:',
        a: ['5.1, a slight overestimate since √x is concave down', '5.1, a slight underestimate since the tangent sits below', '5.5', '5.05'],
        c: 0,
        why: 'f′(x) = 1/(2√x) = 1/10 at 25; L(26) = 5 + (1/10)(1) = 5.1 vs true 5.0990… Concave down means tangents lie *above* the curve, so the estimate errs high — the concavity sentence is the part the AP grades.',
      },
      {
        q: 'lim_{x→0} sin(4x)/sin(7x) = ?',
        a: ['4/7', '1', '0', '7/4'],
        c: 0,
        why: 'Form is 0/0 — L’Hôpital applies: lim 4cos(4x)/7cos(7x) = 4/7. (Or: sin(kx) ≈ kx near 0.) State the 0/0 check before differentiating; the rule is illegal without it.',
      },
      {
        q: 'W(t) is the gallons of water in a tank at time t hours. Which sentence correctly interprets W′(5) = −8?',
        a: ['At t = 5 hours, the water is decreasing at 8 gallons per hour', 'The tank lost 8 gallons during the first 5 hours', 'At t = 5 the tank holds 8 fewer gallons than at t = 0', 'The water decreases by exactly 8 gallons every hour'],
        c: 0,
        why: 'W′(5) is an instantaneous rate at t = 5: decreasing (sign), 8 gallons per hour (magnitude + units), at that instant. Totals over intervals are the integral’s job; “every hour” claims a constant rate the derivative doesn’t promise.',
      },
      {
        q: 'A particle has position s(t) = t² − 4t. At t = 1, its velocity and speed are:',
        a: ['velocity −2, speed 2', 'velocity 2, speed 2', 'velocity −2, speed −2', 'velocity −3, speed 3'],
        c: 0,
        why: 'v(t) = 2t − 4, so v(1) = −2 (moving in the negative direction). Speed is the magnitude: |−2| = 2. Speed is never negative — it drops the sign and keeps the hurry.',
      },
    ],
  },
};
