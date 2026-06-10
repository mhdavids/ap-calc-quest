// CHAPTER I — Elea, 450 BC & Syracuse, 212 BC. AP Unit 1: Limits & Continuity.

export const ch01 = {
  id: 'ch01', n: 1,
  title: 'The Race You Cannot Lose',
  place: 'Magna Graecia', date: '450–212 BC',
  units: ['1'],
  accent: '#46b1e1',
  palette: {
    void: '#101620',
    floor: '#e3d6ae', floorAlt: '#d6c89c', floorSpeck: '#bfae80',
    wall: '#cfc4a6', wallFace: '#bdb08c', wallDark: '#8d8164',
    grass: '#a8b06a', grassSpeck: '#8e9854',
    water: '#3d7ea6', waterHi: '#9fd0e8',
    tree: '#6a8a4a', treeDark: '#52703a', trunk: '#7a5a32',
    hedge: '#52703a', hedgeHi: '#6a8a4a',
    wood: '#9a6b35', woodDark: '#6b4a2a',
    rug: '#3d6e8f', rugBorder: '#caa84f',
    sand: '#ddca96',
  },

  intro: {
    body: [
      'Before anyone could *calculate* with the infinite, someone had to be properly frightened by it. That someone is **Zeno of Elea**, and he has spent his life building beautiful traps out of pure logic.',
      'His most famous: to cross the stadium you must first cross **half** of it. Then half of what remains. Then half of *that* — forever. Infinitely many steps. So motion is impossible. (You walked here, but never mind.)',
      'The way out of the trap is the single most important idea in this Tome: the **limit** — the value a process closes in on, even if it never quite arrives. Find the Echo. Talk to the philosophers, race the runner — and then leap two centuries to Syracuse, where an old engineer is squeezing a circle between two fences.',
    ],
  },

  scenes: [
    {
      id: 'elea',
      map: [
        '##########################',
        '#,,,,,,T,,,,,,,,,T,,,,,,,#',
        '#,,,,,,,,,,,,,,,,,,,,,,,,#',
        '#,,......................#',
        '#,,......................#',
        '#,........................',
        '#,........................',
        '#,,......................#',
        '#,,..........rrrrrrrrrr..#',
        '#,,..........rrrrrrrrrr..#',
        '#,,......................#',
        '#,,,,T,,..............,,,#',
        '#,,,,,,,,..............,,#',
        '#,,,,,,,,,,,,,,,,,,,,,,,,#',
        '##########################',
      ],
      legend: { 'r': 'rug' },
      decors: [
        { type: 'temple', x: 3, y: 0 },
        { type: 'column', x: 11, y: 2 },
        { type: 'column', x: 14, y: 2, broken: true },
        { type: 'sundial', x: 20, y: 3 },
        { type: 'amphora', x: 9, y: 11 },
        { type: 'amphora', x: 22, y: 11 },
      ],
      playerStart: [4, 12],
      portal: { x: 22, y: 6 },
      portalLabel: 'Step through the Echo portal',
      objectives: [
        { flag: 'c1.zeno', label: 'Fall into Zeno’s trap (and out again)' },
        { flag: 'c1.parmenides', label: 'Hear Parmenides on the unbroken' },
        { flag: 'c1.runner', label: 'Race Lyra from both directions' },
        { flag: 'c1.philon', label: 'Divide Philon’s loaf forever' },
        { flag: 'c1.arrow', label: 'Examine the frozen arrow' },
        { flag: 'c1.track', label: 'Read the halfway stones' },
        { flag: 'c1.spark', label: 'Clear the Lightning Round' },
      ],

      npcs: [
        {
          id: 'zeno', name: 'Zeno of Elea', x: 12, y: 4,
          spec: { skin: '#dba778', hair: '#4a4438', hairStyle: 'short', beard: 'short', robe: '#efe6c8', robe2: '#d9cdb0', trim: '#3d6e8f', hat: 'none', item: 'scroll' },
          dialogue: [
            {
              when: '!c1.zeno', sets: 'c1.zeno',
              steps: [
                { say: 'Stop. Before you take another step, consider what a step *is*. To reach me you must first walk **half** the distance between us. Yes?' },
                { say: 'And then half of what remains. And half of *that*. However close you come, a half always remains. **Infinitely many halves.** No one finishes infinitely many tasks. Therefore—' },
                { ask: 'Therefore motion is impossible. Unless, traveler, you can tell me what the halves 1/2 + 1/4 + 1/8 + ⋯ are closing in on.', options: [
                  { label: 'On 1 — the whole distance. The sum approaches a limit, and the limit is finite.', correct: true, insight: 3, response: 'Hm. *Hmph.* Yes — pile up my halves and the total creeps toward exactly **1**, never beyond. Two thousand years from now they will call that value a **limit**, write it lim, and ruin my paradox with it. I am almost proud.' },
                  { label: 'On infinity — infinitely many pieces must add to something infinite.', response: 'So it *feels* — but watch: 1/2, then 3/4, then 7/8, then 15/16... The totals never pass 1. Infinitely many pieces, each smaller than the last, can close in on a **finite limit**. That single idea will one day unravel me.' },
                  { label: 'They never add to anything definite at all.', response: 'Look closer: 1/2, 3/4, 7/8, 15/16 — the totals march toward **1** as surely as you marched toward me. A process can *approach* a value without ever arriving. The geometers will call it a **limit**, and it is the cure for my trap.' },
                ]},
                { codex: 'limit-idea' },
                { codex: 'zeno-dichotomy' },
                { say: 'Mark the grammar of it, because the geometers will be fussy: the limit is the value **approached**, not necessarily the value *reached*. The journey may never finish; the destination is still perfectly well defined.' },
                { say: 'They will write it like an incantation: **lim_{x→a} f(x) = L** — “as x closes in on a, f(x) closes in on L.” Where x is going matters; whether it ever *gets* there does not.', },
                { codex: 'limit-notation' },
                { say: 'Now go bother Parmenides. He believes nothing moves either, but for much grander reasons.' },
              ],
            },
            { steps: [{ say: 'Achilles still cannot catch the tortoise, by the way. He merely *limits* toward it. ...That was a joke. In twenty-three centuries it will be hilarious.' }] },
          ],
        },

        {
          id: 'parmenides', name: 'Parmenides', x: 5, y: 3,
          spec: { skin: '#d9a87c', hair: '#cfc8bb', hairStyle: 'long', beard: 'long', robe: '#d9cdb0', robe2: '#bdb08c', trim: '#8d8164', hat: 'none', item: 'cane' },
          dialogue: [
            {
              when: '!c1.parmenides', sets: 'c1.parmenides',
              steps: [
                { say: 'My pupil sets traps; I prefer foundations. I teach that true Being is **one, unbroken, without gaps**. Nothing leaps; nothing tears. You may find this mystical. The geometers will find it *useful*.' },
                { say: 'They will say a function f is **continuous at a point a** when three things hold, no more, no less: f(a) **exists**; the **limit** of f as x→a exists; and the two are **equal** — lim_{x→a} f(x) = f(a).' },
                { ask: 'A scribe records a price that jumps at noon: 3 obols all morning, 5 obols from noon on. Is the price a continuous function of time at noon?', options: [
                  { label: 'No — the limit from the left is 3, from the right 5: no single limit, so no continuity.', correct: true, insight: 3, response: 'Just so. Where the two approaches **disagree**, the limit itself does not exist, and the fabric is torn — a **jump discontinuity**. Being abhors it; merchants, evidently, do not.' },
                  { label: 'Yes — the price exists at every moment, including noon.', response: 'Existing everywhere is not enough! Approach noon from the morning: 3. From the afternoon: 5. The approaches disagree, so the **limit does not exist** — a **jump discontinuity**. Continuity demands the limit exist *and* equal the value.' },
                  { label: 'Yes — small gaps are allowed if the function is defined there.', response: 'No gap is small to a geometer. Continuity at a point is exact: value defined, limit exists, value equals limit. A jump from 3 to 5 fails the second test — the sides disagree. **Jump discontinuity.**' },
                ]},
                { codex: 'continuity' },
                { say: 'Tears in the fabric come in kinds, and you should know their names: the **jump** (the sides disagree), the **hole** (both sides agree but the point is missing or misplaced — *removable*), and the **chasm** (the values blow up toward ±∞ — an *infinite* discontinuity, with a vertical asymptote standing in it).' },
                { codex: 'discontinuity-types' },
                { say: 'And one gift of the unbroken, perhaps the most practical: a continuous path that starts below a wall and ends above it must, somewhere, be **exactly at the wall’s height**. Remember that. A runner will prove it to you shortly.' },
              ],
            },
            { steps: [{ say: 'Being is one. Office hours are also one: now.' }] },
          ],
        },

        {
          id: 'lyra', name: 'Lyra, the stadion runner', x: 18, y: 7,
          spec: { skin: '#c98c5a', hair: '#2b1d10', hairStyle: 'bun', robe: '#e8703a', robe2: '#c85a2a', trim: '#efe6c8', hat: 'none', dress: true, item: 'none' },
          dialogue: [
            {
              when: '!c1.runner', sets: 'c1.runner',
              steps: [
                { say: 'The philosophers say I cannot move. The philosophers have never trained at dawn. Here — stand at the finish post and watch me come in. Two ways.' },
                { say: 'If I approach the post from the **west**, the judges write down where I’m headed: that is the **left-hand limit**, lim_{x→a⁻}. From the **east**, the **right-hand limit**, lim_{x→a⁺}. Same post, two approaches.' },
                { ask: 'When does the post have one honest limit, no qualifiers?', options: [
                  { label: 'When both one-sided limits exist and agree — then the limit is that shared value.', correct: true, insight: 3, response: 'Exactly. **Limit exists ⇔ left and right limits exist and are equal.** If they disagree — like a price jumping at noon — the two-sided limit simply **does not exist**. The judges refuse to record it.' },
                  { label: 'When the function is defined at the post itself.', response: 'No — the value *at* the post is a separate matter entirely. Limits only care where I am *headed*. The rule: the limit exists exactly when **left and right approaches agree**. Disagree, and there is no limit at all.' },
                  { label: 'Limits always exist; they just might be infinite.', response: 'Generous, but no. If the left approach says 3 and the right says 5, no single value is approached — the limit **does not exist**, full stop. (And “= ∞” is itself a way of saying DNE, just more descriptively.)' },
                ]},
                { codex: 'one-sided' },
                { codex: 'dne' },
                { say: 'One more, from my best event. At the gun I am at the start line; at the end I am at the finish, one full stadion away. My distance is a **continuous** function of time — I cannot teleport.' },
                { ask: 'Was there an instant when I was at *exactly* half a stadion?', options: [
                  { label: 'Yes — a continuous function takes every value between its start and end values.', correct: true, insight: 3, response: 'Every single one — half, a third, 99 hundredths. That is the **Intermediate Value Theorem**: continuous on [a,b] means f attains **every value between f(a) and f(b)**. It is how you trap solutions: if f(1) < 0 and f(2) > 0, a root hides in between.' },
                  { label: 'Not necessarily — you might skip it if you run fast enough.', response: 'Speed cannot save me from geometry! To get from 0 to 1 continuously I must pass through **every** value between — that is the **Intermediate Value Theorem**. No continuous path skips a height. Only a *discontinuous* one could.' },
                ]},
                { codex: 'ivt' },
                { give: 'Victory ribbon' },
              ],
            },
            { steps: [{ say: 'Zeno timed my last race with his paradox. I finished anyway. He called it “strong evidence, weak argument.”' }] },
          ],
        },

        {
          id: 'philon', name: 'Philon, the baker-geometer', x: 8, y: 10,
          spec: { skin: '#e3c096', hair: '#6b4a2a', hairStyle: 'short', beard: 'mustache', robe: '#9a8c66', robe2: '#7d7253', trim: '#efe6c8', hat: 'cap', hatColor: '#7d7253', item: 'basket' },
          dialogue: [
            {
              when: '!c1.philon', sets: 'c1.philon',
              steps: [
                { say: 'Bread and infinity, friend — my two trades. Watch the loaf. One guest: the whole loaf each. Two guests: half each. Four: a quarter. The share is **1/x** for x guests.' },
                { ask: 'Now invite the whole of Magna Graecia — let x grow without bound. What does the share 1/x approach?', options: [
                  { label: 'Zero — the shares shrink toward nothing, though no share is ever exactly nothing.', correct: true, insight: 3, response: 'Precisely: **lim_{x→∞} 1/x = 0.** On a chart the curve hugs the floor and never touches — the geometers will call that floor a **horizontal asymptote**, the function’s end behavior written as a single number.' },
                  { label: 'It reaches zero, and then the guests get nothing at all.', response: 'Careful — *approaches*, never reaches! Each guest always gets a crumb, however small. The crumbs shrink toward **0**: lim_{x→∞} 1/x = 0, a **horizontal asymptote**. The limit describes the heading, not an arrival.' },
                  { label: 'One — a loaf is always a loaf.', response: 'The *loaf* stays one; the *shares* dwindle. 1/10, 1/100, 1/1000... heading for **0**. We write lim_{x→∞} 1/x = 0 and call the line y = 0 a **horizontal asymptote** — the function’s destiny at the edge of the chart.' },
                ]},
                { codex: 'limits-at-infinity' },
                { say: 'Now run it the other way — fix the loaf, shrink the guest. Divide one loaf by a half-person, a hundredth-person, a crumb of a person: 1/x **explodes** as x → 0⁺. The chart climbs a wall it never touches: a **vertical asymptote**, and we say the limit is ∞ — which is an honest way of saying it does not exist, but spectacularly.' },
                { codex: 'vertical-asymptote' },
                { say: 'For rational functions the whole game at infinity is **degrees**: bottom degree wins → limit 0; degrees tie → ratio of leading coefficients; top degree wins → off to ±∞. Crusts and crumbs, top and bottom.' },
                { give: 'A 1/64th slice of bread' },
              ],
            },
            { steps: [{ say: 'No, you cannot have 1/0 loaves. Some things even a baker won’t divide.' }] },
          ],
        },
      ],

      objects: [
        {
          id: 'arrow', kind: 'artifact', icon: 'star', name: 'Zeno’s frozen arrow', x: 16, y: 3,
          lines: [
            'An arrow, hanging impossibly in mid-flight. Zeno’s second trap: at any single **instant**, the arrow occupies exactly one place — so at every instant it is at rest — so it never moves at all.',
            'The trap hides a treasure. To speak of **motion at an instant**, you need the limit of average motion over windows of time shrinking to nothing. Hold that thought for about two thousand years.',
            'A label, in fresh ink: *To be continued in an English orchard. — A.L.*',
          ],
          codex: 'zeno-arrow', insight: 2, set: 'c1.arrow',
        },
        {
          id: 'spark1', kind: 'station', icon: 'bolt', name: 'the Lightning Round', x: 17, y: 10,
          set: 'c1.spark', codex: 'piecewise-continuity',
          station: {
            type: 'lightning', seconds: 45,
            facts: [
              { q: 'lim_{x→3} (x² − 9)/(x − 3) = 6', t: true },
              { q: 'If f(2) is undefined, then lim_{x→2} f(x) cannot exist', t: false },
              { q: 'A limit can equal a value the function never actually reaches', t: true },
              { q: 'lim_{x→0⁺} 1/x = −∞', t: false },
              { q: 'If the left and right limits both equal 5, the two-sided limit is 5', t: true },
              { q: 'Continuity at x = a requires f(a) to be defined', t: true },
              { q: 'A removable discontinuity can be healed by redefining a single point', t: true },
              { q: 'y = (2x + 1)/(x − 3) has horizontal asymptote y = 2', t: true },
              { q: 'If f is continuous with f(0) = −1 and f(1) = 1, IVT guarantees a root in (0, 1)', t: true },
              { q: 'lim_{x→0} sin(x)/x = 0', t: false },
            ],
          },
        },
        {
          id: 'track', kind: 'sign', name: 'the halfway stones', x: 13, y: 8,
          lines: [
            'A racing lane crossed by marble stones at 1/2, 3/4, 7/8, and 15/16 of its length. Someone has chiseled totals beneath: *“and yet the runner finishes.”*',
            'Beneath that, smaller: *“The sequence of positions has a limit, and the limit is the finish line. Approached is as good as arrived — better, even: it can be calculated.”*',
          ],
          insight: 1, set: 'c1.track',
        },
      ],

      outro: {
        title: 'The Echo stirs: two centuries pass in a heartbeat',
        pages: [
          'Elea fades. You glimpse the limit-idea wandering the Greek world looking for employment — and finding it in **Syracuse**, in the hands of a man who builds war machines for fun and geometry for love: **Archimedes**.',
          'He wants the area of a circle, and no ruler ever drawn can measure a curve. His scheme: trap it. Draw a polygon **inside** (too small) and another **outside** (too big), then double the sides — 6, 12, 24, 48, 96 — squeezing the circle between fences that creep together.',
          'The year you arrive is 212 BC, and a Roman fleet is in the harbor. Work quickly.',
        ],
      },
    },

    {
      id: 'syracuse',
      intro: {
        body: [
          '**Syracuse, 212 BC.** The siege drags into its second year; the harbor bristles with the old man’s cranes and claws. In the courtyards, an engineer who once leapt from his bath shouting **“Eureka!”** is drawing circles in the sand.',
          'Archimedes computes with a method the world will not better for eighteen centuries: **exhaustion** — pinning a curved quantity between two straight-edged ones and squeezing until only one number can survive between them.',
          'Learn the squeeze. Mind the soldiers. Do not step on the circles.',
        ],
      },
      map: [
        '##########################',
        '#~~~~~~~~~~~~~~~~~~~~~~~~#',
        '#~~~~~~~~~~~~~~~~~~~~~~~~#',
        '#kkkkkkkkkkkk~~~~~~~~~~~~#',
        '#............kkkkk.......#',
        '#........................#',
        '#..........ssss..........#',
        '#..........ssss...........',
        '#..........ssss..........#',
        '#........................#',
        '#...c..................c.#',
        '#........................#',
        '#,,,,,,,,,,,,,,,,,,,,,,,,#',
        '##########################',
      ],
      decors: [
        { type: 'ship', x: 3, y: 0 },
        { type: 'ship', x: 17, y: 1 },
        { type: 'column', x: 2, y: 10, broken: true },
        { type: 'sundial', x: 21, y: 4 },
        { type: 'amphora', x: 5, y: 5 },
      ],
      playerStart: [3, 11],
      portal: { x: 23, y: 7 },
      portalLabel: 'Step through the Echo portal',
      objectives: [
        { flag: 'c1b.arch', label: 'Help Archimedes fence the circle' },
        { flag: 'c1b.heron', label: 'Fix Heron’s broken fraction' },
        { flag: 'c1b.lookout', label: 'Decode the lookout’s flags' },
        { flag: 'c1b.sand', label: 'Examine the circles in the sand' },
        { flag: 'c1b.forge', label: 'Forge a 0/0 evaluation' },
      ],

      npcs: [
        {
          id: 'archimedes', name: 'Archimedes', x: 13, y: 6,
          spec: { skin: '#d9a87c', hair: '#cfc8bb', hairStyle: 'bald', beard: 'long', robe: '#efe6c8', robe2: '#d9cdb0', trim: '#3d7ea6', hat: 'none', item: 'cane' },
          dialogue: [
            {
              when: '!c1b.arch', sets: 'c1b.arch',
              steps: [
                { say: 'Mind the circles! ...Ah, you’re the one Zeno warned me about, two hundred years late. Good. Hold this hexagon.' },
                { say: 'No straight ruler measures a curve. So I cheat honestly: a polygon **inside** the circle — area too small. A polygon **outside** — too big. The truth lives between. Now I double the sides: 12, 24, 48, **96**. Watch the fences walk toward each other.' },
                { ask: 'Both fences close in on one number. What must the circle’s area be?', options: [
                  { label: 'That shared number — anything trapped between two quantities with the same limit equals that limit.', correct: true, insight: 3, response: '**Eureka.** If the inner fence rises to L and the outer sinks to L, whatever is pinned between has nowhere else to be: it *is* L. Your geometers will canonize this as the **Squeeze Theorem**, and use it on limits no algebra can crack — like sin(x)/x → 1 as x → 0.' },
                  { label: 'Somewhere between the fences — but it can never be known exactly.', response: 'Too timid! If both fences converge to the **same** L, the gap between them dies, and “between” collapses to a single point: L exactly. That is the **Squeeze Theorem** — certainty manufactured from two inequalities.' },
                  { label: 'The average of the two fences at 96 sides.', response: 'At 96 sides the average is merely *close*. But push the doubling **to the limit** and both fences agree on one L — and the circle, trapped between, must equal it. The **Squeeze Theorem**: exactness, not estimation.' },
                ]},
                { codex: 'squeeze' },
                { codex: 'exhaustion' },
                { say: 'With 96 sides I pinned the circle-ratio you call π between **3 10/71 and 3 1/7**. Tell your century I got the fences within two parts in a thousand, using a stick and some sand.' },
                { say: 'And mark what we really did, because it is the heart of your whole Tome: we computed a curved thing as **the limit of straight things**. Remember that when you meet a German counting rectangles.' },
              ],
            },
            { steps: [{ say: 'The Romans can wait. The circle cannot — it was here first.' }] },
          ],
        },

        {
          id: 'heron', name: 'Heron, apprentice geometer', x: 7, y: 4,
          spec: { skin: '#c98c5a', hair: '#2b1d10', hairStyle: 'short', robe: '#9a8c66', robe2: '#7d7253', trim: '#3d7ea6', hat: 'none', item: 'scroll' },
          dialogue: [
            {
              when: '!c1b.heron', sets: 'c1b.heron',
              steps: [
                { say: 'You look numerate. Settle a fight between me and this scroll. I need the limit of **(x² − 4)/(x − 2)** as x → 2. I substitute x = 2 and get **0/0**, which the master calls “a question wearing a disguise.”' },
                { ask: 'What is the limit, truly?', options: [
                  { label: '4 — factor to (x−2)(x+2)/(x−2), cancel, and you’re left with x + 2 → 4.', correct: true, insight: 3, response: 'There it is! Away from x = 2 the function **equals** x + 2 exactly — the offending factor cancels. So the approach is to 2 + 2 = **4**. The graph is the line y = x + 2 with a single missing point: a **hole**, a *removable* discontinuity.' },
                  { label: '0/0 means the limit is 0.', response: 'The master would rap my knuckles! **0/0 is not a value — it is a question.** Factor: (x−2)(x+2)/(x−2). Cancel the disguise and x + 2 remains, marching to **4**. A hole at x = 2, but a limit all the same.' },
                  { label: 'It does not exist — division by zero is final.', response: 'Division by zero *at* the point is forbidden — but limits never stand at the point, only **near** it. Nearby, the function is exactly x + 2 (factor and cancel!), so the limit is **4**. The point is missing; the destination is not.' },
                ]},
                { codex: 'limit-algebra' },
                { codex: 'removable' },
                { say: 'The master’s drill, in order: try **substitution** first — if a clean number falls out, done. If 0/0, try **factoring**, or **rationalizing** with a conjugate if roots lurk, or combine fractions. The disguise always comes off.' },
                { give: 'Heron’s corrected scroll' },
              ],
            },
            { steps: [{ say: 'I asked the master what 0/0 is. He said “later.” It has been four years of later.' }] },
          ],
        },

        {
          id: 'lookout', name: 'Nikias, harbor lookout', x: 17, y: 4,
          spec: { skin: '#dba778', hair: '#4a2f1d', hairStyle: 'short', beard: 'short', robe: '#3d6e8f', robe2: '#2c5570', trim: '#efe6c8', hat: 'cap', hatColor: '#2c5570', item: 'none' },
          dialogue: [
            {
              when: '!c1b.lookout', sets: 'c1b.lookout',
              steps: [
                { say: 'Flags, friend. Every signal in the fleet is a function of time, and some of them are **badly behaved**.' },
                { say: 'That Roman signalman has lost his wits — flag up, flag down, faster and faster the closer noon comes. Up, down, updown, *updowndupdown* — by noon the flag has no settled position to approach at all.' },
                { ask: 'As a man of limits: what is the limit of his flag’s position as time approaches noon?', options: [
                  { label: 'There is none — values that oscillate forever without settling have no limit.', correct: true, insight: 3, response: 'Right. A limit must be **one** destination. Settling on nothing — oscillating between heights forever, ever faster — is the third way a limit can fail: not a jump, not a blow-up, but pure indecision. The geometers’ specimen is sin(1/x) near 0. We just call it “Roman signaling.”' },
                  { label: 'The average of up and down — halfway up the mast.', response: 'A diplomat’s answer! But limits don’t negotiate. The flag must *approach* one height and stay ever-closer; it refuses. **No limit exists** — oscillation is the third failure, after jumps and infinite blow-ups. See sin(1/x) near 0, someday.' },
                ]},
                { codex: 'dne-oscillation' },
                { say: 'So tally the ways an approach can fail, and you have the whole rogues’ gallery: the sides **disagree** (jump), the values **run off to ±∞** (asymptote), or they **never settle** (oscillation). Everything else, the limit exists — whether or not anyone is standing at the point.' },
              ],
            },
            { steps: [{ say: 'Quiet sea today. Continuous, even. I distrust it.' }] },
          ],
        },
      ],

      objects: [
        {
          id: 'sand', kind: 'artifact', icon: 'map', name: 'circles in the sand', x: 12, y: 7,
          lines: [
            'Polygon within circle within polygon, drawn with terrible precision — 96 sides on each fence. Between the fences, a sliver of sand thin as a hair, and shrinking with every doubling.',
            'In the margin, the bounds themselves: **3 10/71 < π < 3 1/7**. The circle’s number, caught — not by measuring the curve, but by squeezing it between straight lines whose limits agree.',
          ],
          codex: 'pi-bounds', insight: 2, set: 'c1b.sand',
        },
        {
          id: 'forge1', kind: 'station', icon: 'puzzle', name: 'the Step Forge', x: 19, y: 9,
          set: 'c1b.forge', codex: 'limit-tables',
          station: {
            type: 'forge',
            title: 'Evaluate a 0/0 limit',
            prompt: 'Evaluate lim_{x→2} (x² − 4)/(x − 2). Assemble the solution in exam order:',
            steps: [
              'Substitute x = 2 — top and bottom both give 0: the form 0/0',
              '0/0 is **indeterminate** — a question, not an answer',
              'Factor the numerator: x² − 4 = (x − 2)(x + 2)',
              'Cancel the common factor (x − 2) — legal near x = 2, where x ≠ 2',
              'Substitute again into the simplified x + 2',
              'Conclude: the limit is 4',
            ],
          },
        },
        {
          id: 'tideboard', kind: 'sign', name: 'the harbor tide-board', x: 3, y: 4,
          lines: [
            'Depth readings, hour by hour: *2 cubits at dawn, 5 at midday.* A pilot has scrawled: “Drew 3½ cubits at the bar — when do we cross?”',
            'Below, in a geometer’s hand: *“The tide does not skip. Somewhere between dawn and midday it stood at exactly 3½ — and at every depth between 2 and 5. Trust the unbroken.”* The Intermediate Value Theorem, working the docks.',
          ],
          insight: 1,
        },
      ],
    },
  ],

  outro: {
    title: 'The Echo gathers: the long sleep of the infinite',
    pages: [
      'The first Echo settles into your satchel, humming of fences and finish lines. Syracuse falls behind you — and history holds its breath. Rome builds roads; the limit-idea sleeps in scrolls, copied, translated into Arabic in the great houses of Baghdad, argued over in Paris and Oxford by scholars who ask *how fast* a quality can change.',
      'In the 1630s the idea finds its modern stage: **Descartes** and **Fermat** bolt algebra to geometry — every curve becomes an equation, every equation a curve. Now “the slope of a curve” and “the area under a curve” are *calculable questions*, waiting for a method.',
      'You see a farmhouse in Lincolnshire, England. A university shuttered by plague. A young man sent home with nothing but time, a notebook, and an orchard. The year is **1666**, and the method is about to be invented.',
    ],
  },

  recap: [
    'A **limit** is the value a function *approaches* as x approaches a — arrival optional: **lim_{x→a} f(x) = L**.',
    'The limit exists **iff the left and right limits exist and agree**; it can fail by **jump**, by **blow-up (±∞)**, or by **oscillation**.',
    'Evaluate limits by **substitution first**; on 0/0 try **factoring, rationalizing, or combining fractions** — 0/0 is a question, not an answer.',
    '**Continuity at a**: f(a) defined, lim_{x→a} f(x) exists, and they’re equal. Know **removable vs jump vs infinite** discontinuities.',
    '**IVT**: continuous on [a, b] ⇒ f hits **every value between f(a) and f(b)** — the standard tool for trapping roots.',
    '**Limits at infinity** = end behavior (horizontal asymptotes): compare **degrees** top vs bottom. **Squeeze Theorem**: pinned between two functions with the same limit ⇒ same limit (Archimedes’ π).',
  ],

  codex: {
    'limit-idea': { term: 'Limit (the idea)', def: 'The value a function or process approaches as the input approaches some target. The function need never reach the value, or even be defined at the target — the limit describes the *approach*, not the arrival. Zeno’s halves 1/2 + 1/4 + 1/8 + ⋯ approach 1: the resolution of the dichotomy paradox.', unit: '1' },
    'limit-notation': { term: 'Limit notation', def: 'lim_{x→a} f(x) = L means: as x gets arbitrarily close to a (from both sides), f(x) gets arbitrarily close to L. What happens exactly *at* x = a is irrelevant to the limit — f(a) may differ from L or not exist at all.', unit: '1' },
    'one-sided': { term: 'One-sided limits', def: 'lim_{x→a⁻} f(x) approaches a from the left (x < a); lim_{x→a⁺} from the right (x > a). The two-sided limit exists exactly when both one-sided limits exist and are equal — and then equals their common value.', unit: '1' },
    'dne': { term: 'When limits fail to exist', def: 'Three classic failures: (1) jump — left and right limits disagree; (2) unbounded — values run to ±∞ (described with vertical-asymptote language like lim = ∞, still “DNE” as a finite limit); (3) oscillation — values never settle (e.g. sin(1/x) as x→0).', unit: '1' },
    'dne-oscillation': { term: 'Oscillating non-limits', def: 'A function that oscillates faster and faster near a point (the textbook specimen is sin(1/x) as x → 0) approaches no single value, so the limit does not exist — even though the function stays bounded. Settling on *one* destination is the whole job description of a limit.', unit: '1' },
    'limit-algebra': { term: 'Evaluating limits algebraically', def: 'Try direct substitution first — continuity makes it legal for polynomials, and for rational/root/trig functions on their domains. If you hit 0/0 (an *indeterminate form*), rewrite: factor and cancel, rationalize with a conjugate, or combine fractions — then substitute again.', unit: '1' },
    'removable': { term: 'Removable discontinuity (hole)', def: 'A point where the limit exists but the function value is missing or doesn’t match — e.g. (x²−4)/(x−2) equals x+2 except at x = 2, where there’s a hole; the limit there is 4. “Removable” because redefining one point would heal it.', unit: '1' },
    'continuity': { term: 'Continuity at a point', def: 'f is continuous at a iff three conditions hold: (1) f(a) is defined; (2) lim_{x→a} f(x) exists; (3) lim_{x→a} f(x) = f(a). Continuous on an interval = continuous at each point. Polynomials, sin, cos, eˣ are continuous everywhere; rational functions wherever defined.', unit: '1' },
    'discontinuity-types': { term: 'Types of discontinuity', def: 'Removable (hole): limit exists, value missing/mismatched. Jump: one-sided limits exist but disagree. Infinite: function unbounded near the point (vertical asymptote). On the AP exam, classify by interrogating the one-sided limits.', unit: '1' },
    'ivt': { term: 'Intermediate Value Theorem (IVT)', def: 'If f is continuous on [a, b], then f takes every value between f(a) and f(b) on that interval. Standard use: sign change ⇒ root (f(1) < 0 and f(2) > 0 ⇒ some c in (1,2) with f(c) = 0). Requires continuity — a jump can skip values.', unit: '1' },
    'limits-at-infinity': { term: 'Limits at infinity & horizontal asymptotes', def: 'lim_{x→±∞} f(x) describes end behavior; a finite answer L means y = L is a horizontal asymptote. For rational functions compare degrees: bottom bigger → 0; equal → ratio of leading coefficients; top bigger → ±∞ (no horizontal asymptote).', unit: '1' },
    'vertical-asymptote': { term: 'Vertical asymptotes & infinite limits', def: 'Where a function grows without bound (typically a zero of the denominator that doesn’t cancel), the graph climbs a vertical line it never touches: x = a is a vertical asymptote, and we write lim_{x→a⁺} f(x) = ∞ (or −∞) to describe the unbounded behavior.', unit: '1' },
    'squeeze': { term: 'Squeeze Theorem', def: 'If g(x) ≤ f(x) ≤ h(x) near a, and lim g = lim h = L, then lim f = L: trapped between two fences with the same limit, f has nowhere else to go. Powers the classic lim_{x→0} sin(x)/x = 1 and Archimedes’ polygon bounds on π.', unit: '1' },
    'exhaustion': { term: 'Method of exhaustion', def: 'The Greek ancestor of integration: trap a curved area between inscribed and circumscribed polygons, then multiply sides so the fences converge. Archimedes used 96-gons to pin π and found areas of parabolic segments — curved quantities as limits of straight ones.', unit: '1' },
    'pi-bounds': { term: 'Archimedes’ bounds on π', def: 'With 96-sided polygons inside and outside a circle, Archimedes proved 3 10/71 < π < 3 1/7 (≈3.1408 to ≈3.1429) — a squeeze argument executed by hand around 250 BC, accurate to about 0.04%.', unit: '1' },
    'zeno-dichotomy': { term: 'Zeno’s dichotomy paradox', def: 'To cross a distance you must first cross half, then half the remainder, forever — “infinitely many tasks.” Resolved by limits: the partial sums 1/2, 3/4, 7/8, … approach 1. An infinite process can have a finite, exact limit.', unit: '1' },
    'zeno-arrow': { term: 'Zeno’s arrow paradox', def: 'At each instant an arrow occupies one position, so it is “at rest at every instant” — so how does it move? The resolution requires *instantaneous velocity*: the limit of average velocity over shrinking time intervals. The paradox is a 2,100-year-early advertisement for the derivative.', unit: '1' },
    'piecewise-continuity': { term: 'Continuity of piecewise functions', def: 'At a seam x = a of a piecewise function, check the three conditions with the pieces: the left piece’s limit, the right piece’s limit, and the defined value must all agree. AP staple: “find k so f is continuous” — set the two pieces equal at the seam and solve for k. Differentiability at a seam additionally needs the one-sided *derivatives* to match.', unit: '1' },
    'limit-tables': { term: 'Estimating limits from tables', def: 'To estimate lim_{x→a} f(x) numerically, read values approaching a from BOTH sides (x = a ± 0.1, ±0.01, …) and watch what they settle toward — the value f(a) itself is irrelevant and may be absent. If the two sides head to different values, report that the limit does not exist. Tables show trends, not proof: answers are estimates.', unit: '1' },
  },

  trial: {
    questions: [
      {
        q: 'The values of f(x) = (x² − 9)/(x − 3) get arbitrarily close to what number as x approaches 3?',
        a: ['6', '0', '9', 'No single number — the limit does not exist'],
        c: 0,
        why: 'Substitution gives 0/0 — a disguise, not an answer. Factor: (x−3)(x+3)/(x−3) = x + 3 for x ≠ 3, and x + 3 → 6. The graph is a line with a hole at (3, 6); the limit exists even though f(3) doesn’t.',
      },
      {
        q: 'A function g satisfies: lim_{x→2⁻} g(x) = 5 and lim_{x→2⁺} g(x) = 5, but g(2) = 7. Which statement is true?',
        a: ['lim_{x→2} g(x) = 5, and g has a removable discontinuity at x = 2', 'lim_{x→2} g(x) = 7, since the function’s value wins', 'lim_{x→2} g(x) does not exist because g(2) ≠ 5', 'g is continuous at x = 2 since all three quantities exist'],
        c: 0,
        why: 'The two one-sided limits agree at 5, so the limit is 5 — the value g(2) = 7 is irrelevant to the limit. But limit ≠ value means g is *not* continuous there: a removable discontinuity (move the dot down to 5 and it heals).',
      },
      {
        q: 'A function h has lim_{x→1⁻} h(x) = 2 and lim_{x→1⁺} h(x) = 4. What kind of behavior does h have at x = 1?',
        a: ['A jump discontinuity — the two-sided limit does not exist', 'A removable discontinuity — redefine h(1) to fix it', 'A vertical asymptote at x = 1', 'h is continuous at x = 1 provided h(1) = 3'],
        c: 0,
        why: 'Left says 2, right says 4: the approaches disagree, so no two-sided limit exists — the definition of a jump. No single value of h(1) can repair disagreeing approaches (that trick only works on holes, where the limit exists).',
      },
      {
        q: 'f is continuous on [1, 4] with f(1) = −2 and f(4) = 6. Which conclusion is guaranteed?',
        a: ['f(c) = 0 for at least one c in (1, 4)', 'f is increasing on [1, 4]', 'f(c) = 7 for some c in (1, 4)', 'f has exactly one zero in (1, 4)'],
        c: 0,
        why: 'IVT: a continuous function attains every value between −2 and 6, and 0 is between them — so at least one zero exists. It says nothing about monotonicity, values outside [−2, 6] (like 7), or *how many* zeros — only “at least one.”',
      },
      {
        q: 'lim_{x→∞} (3x² + 5x) / (6x² − 1) = ?',
        a: ['1/2', '0', '∞', '3'],
        c: 0,
        why: 'Degrees are equal (both 2), so the limit is the ratio of leading coefficients: 3/6 = 1/2. The lower-order terms 5x and −1 are noise at infinity. y = 1/2 is the horizontal asymptote.',
      },
      {
        q: 'What is lim_{x→0} 1/x²?',
        a: ['∞ — the values grow without bound from both sides', '0', 'It’s 1/0 = 1', '−∞ from the left, +∞ from the right, so DNE'],
        c: 0,
        why: 'Squaring makes both sides positive: x → 0 from either direction gives 1/x² → +∞. (Contrast 1/x, where the *signs* disagree and the two sides flee in opposite directions.) Writing lim = ∞ describes the unbounded behavior at the vertical asymptote x = 0.',
      },
      {
        q: 'Near x = 0, a function f satisfies 1 − x² ≤ f(x) ≤ 1 + x². What is lim_{x→0} f(x)?',
        a: ['1, by the Squeeze Theorem', 'Cannot be determined without a formula for f', '0', '2'],
        c: 0,
        why: 'Both fences have limit 1 as x → 0 (1 − 0 and 1 + 0), so anything pinned between them is dragged to 1 as well. That’s the Squeeze Theorem — Archimedes’ polygon trick in modern dress. No formula for f needed.',
      },
      {
        q: 'g(x) = (x − 5)/(x² − 25). Which best describes g near x = 5 and x = −5?',
        a: ['A hole (removable) at x = 5 with limit 1/10, and a vertical asymptote at x = −5', 'Vertical asymptotes at both x = 5 and x = −5', 'Holes at both x = 5 and x = −5', 'A vertical asymptote at x = 5 and a hole at x = −5'],
        c: 0,
        why: 'Factor: (x−5)/[(x−5)(x+5)] = 1/(x+5) for x ≠ 5. The (x−5) cancels → hole at x = 5 with limit 1/(5+5) = 1/10. The (x+5) does not cancel → genuine blow-up at x = −5: vertical asymptote. Cancel ⇒ hole; survive ⇒ asymptote.',
      },
    ],
  },
};
