// P6 Unit 9 · Challenge Zone — original mixed problems, set in Timor-Leste.
import { svg, T, INK } from './draw.js';

// a strip of n units; pattern: list of lengths, or { n: length, c: colour, t: word inside }
function tilePath(pattern, { s = 34, h = 34, label = '', cols = { 1: '#ffffff', 2: '#3fa7d6', 3: '#f0523d' }, marks = true, r = 4 } = {}) {
  let x = 10, g = '';
  pattern.forEach(t => {
    const len = typeof t === 'number' ? t : t.n, col = typeof t === 'number' ? cols[t] : t.c;
    g += `<rect x="${x}" y="10" width="${len * s}" height="${h}" rx="${r}" fill="${col}" stroke="${INK}" stroke-width="2.5"/>`;
    if (t.t) g += T(x + len * s / 2, 10 + h / 2 + 5, t.t, { size: 14 });
    x += len * s;
  });
  const n = pattern.reduce((a, t) => a + (typeof t === 'number' ? t : t.n), 0);
  if (marks) for (let k = 0; k <= n; k++) g += T(10 + k * s, h + 28, String(k), { size: 12, fill: '#4a5670' });
  return svg(`0 0 ${x + 10} ${h + 34}`, g, label, `style="max-width:${Math.min((x + 10) * 1.2, 440)}px"`);
}
// a semicircular garden bed with a fence post every so often; straight edge at the bottom
function halfBed(d) {
  const R = 100, cx = 120, cy = 122;
  let g = `<path d="M${cx - R} ${cy} A${R} ${R} 0 0 1 ${cx + R} ${cy}Z" fill="#c98f5a" stroke="#8a5a22" stroke-width="4" stroke-linejoin="round"/>`;
  [[55, 100], [90, 100], [150, 100], [185, 100], [72, 66], [120, 100], [120, 62], [168, 66]].forEach(([x, y]) => { g += `<path d="M${x} ${y} q-12 -6 -10 -16 q9 2 10 16 q1 -14 10 -16 q2 10 -10 16z" fill="#5ab14a" stroke="${INK}" stroke-width="2"/>`; });
  for (let k = 0; k <= 14; k++) { const a = Math.PI * k / 14; g += `<circle cx="${(cx + R * Math.cos(a)).toFixed(1)}" cy="${(cy - R * Math.sin(a)).toFixed(1)}" r="3.6" fill="${INK}"/>`; }
  for (let k = 1; k < 9; k++) g += `<circle cx="${(cx - R + 2 * R * k / 9).toFixed(1)}" cy="${cy}" r="3.6" fill="${INK}"/>`;
  g += `<path d="M${cx - R} ${cy + 16} h${2 * R} M${cx - R} ${cy + 10} v12 M${cx + R} ${cy + 10} v12" stroke="${INK}" stroke-width="2"/>` + T(cx, cy + 36, `${d} m`, { size: 16 });
  return svg('0 0 240 166', g, `A vegetable bed in the shape of a semicircle. Its straight edge is ${d} m long, and a fence goes all the way round.`, 'style="max-width:260px"');
}

const cz = {
  id: 'p6CZ',
  title: 'Mixed Challenge Problems',
  intro: 'You have a full Grade 6 toolbox now: clever calculation, numbers below zero, circles and solids, counting arrangements, work and clock problems, letters for unknowns, equations and extremes. These problems don\'t tell you which tool to use. Choose wisely!',
  skills: ['Choosing a strategy', 'Build up from small cases', 'Checking'],
  explore: {
    title: 'Build Up from Small Cases',
    setup: 'In the wet season, the way to the school garden in Same gets muddy. So the class lays a path of cement blocks, <b>5 squares long</b>. They have <b>white</b> blocks of 1 × 1, and blocks of 1 × 2 that they have painted in <b>two colours</b>: blue and red. In how many different ways can they lay the path?',
    art: () => tilePath([1, 2, { n: 2, c: '#f0523d' }], { label: 'One way to lay a path 5 squares long: a white 1 by 1 block, a blue 1 by 2 block, then a red 1 by 2 block' }),
    steps: [
      { who: 'leo', text: '<b>1. Understand.</b> The order matters, and so do the colours. "Blue then red" is different from "red then blue".' },
      { who: 'arjun', mood: 'think', text: '<b>2. Plan.</b> If we list everything for length 5, we may miss some. Let\'s count short paths first and look for a rule.' },
      { who: 'chloe', text: '<b>3. Do it.</b> Length 1: just white, 1 way. Length 2: white-white, blue, red: 3 ways.' },
      { who: 'weiming', mood: 'think', text: 'Think about the <b>last block</b>. If it is white, the rest is a path one square shorter. If it is a 1 × 2 block (2 colours), the rest is two squares shorter. So ways(n) = ways(n − 1) + 2 × ways(n − 2).' },
      { who: 'aisyah', text: 'Length 3: 3 + 2 × 1 = 5. Length 4: 5 + 2 × 3 = 11. Length 5: 11 + 2 × 5 = <b>21</b> ways.' },
      { who: 'leo', mood: 'happy', text: '<b>4. Check.</b> List length 3: white-white-white, white-blue, white-red, blue-white, red-white. That is 5 ✓. Building up from small cases turns a long list into a few additions.' },
    ],
  },
  keys: [
    { title: 'Understand', text: 'Read twice. What is given? What is asked? Does the order or the colour matter?' },
    { title: 'Plan', text: 'Which tool fits? Try smaller cases, draw a diagram, let a part be a letter, write an equation, or think about the extremes.' },
    { title: 'Last step', text: 'For counting, look at the <b>last</b> move or the last block. The count splits into smaller problems you have already solved.' },
    { title: 'Check', text: 'Test small cases by listing, and put your answer back into the story.' },
  ],
  practice: [
    { id: 'a', level: 2, type: 'blanks', prompt: 'Rosa\'s grandmother plans the stripes for a band of tais <b>6 fingers wide</b>. A <b>black</b> stripe is 1 finger wide. A <b>coloured</b> stripe is 2 fingers wide and comes in <b>4 colours</b>. The stripes fill the band from left to right, and the order matters. How many different plans are there?',
      art: tilePath([1, { n: 2, c: '#d7263d' }, 1, { n: 2, c: '#ffb81c' }], { s: 40, h: 78, r: 0, cols: { 1: '#1d1a2b' }, label: 'One plan for a band 6 fingers wide: black 1, red 2, black 1, yellow 2' }),
      template: '{0} plans', blanks: [{ answer: 181 }],
      hint: 'plans(n) = plans(n − 1) + 4 × plans(n − 2). Start: width 1 → 1 plan, width 2 → 5 plans.',
      solution: ['Width 1: 1. Width 2: 1 + 4 = 5.', 'Width 3: 5 + 4 × 1 = 9. Width 4: 9 + 4 × 5 = 29.', 'Width 5: 29 + 4 × 9 = 65. Width 6: 65 + 4 × 29 = <b>181</b>'] },
    { id: 'b', level: 2, type: 'blanks', prompt: 'Zélia waters the chilli plants. She plans the next <b>8 days</b>: on some days she waters, but <b>never on two days in a row</b>, because the soil would stay too wet. A plan with no watering at all is allowed too, because it may rain. How many different plans are there?',
      template: '{0} plans', blanks: [{ answer: 55 }],
      hint: 'Look at day 8. Either she does not water (then plan days 1–7 freely), or she waters (then not on day 7, so plan days 1–6).',
      solution: ['Let p(n) = the number of plans for n days. Then p(n) = p(n − 1) + p(n − 2).', 'p(1) = 2 (water or no water); p(2) = 3 (no water, only day 1, only day 2).', 'p(3) = 5, p(4) = 8, p(5) = 13, p(6) = 21, p(7) = 34, p(8) = <b>55</b>'] },
    { id: 'c', level: 3, type: 'blanks', prompt: 'A Grade 6 class makes up its own dance, <b>8 counts</b> long. A <b>step</b> takes 2 counts. A <b>clap</b> takes 3 counts, and a <b>jump</b> takes 3 counts too. The moves follow each other until the 8 counts are full. How many different dances can the class make?',
      art: tilePath([{ n: 2, c: '#ffffff', t: 'step' }, { n: 3, c: '#f9a08f', t: 'clap' }, { n: 3, c: '#9ad4ee', t: 'jump' }], { label: 'One dance 8 counts long: a step for 2 counts, a clap for 3 counts, then a jump for 3 counts' }),
      template: '{0} dances', blanks: [{ answer: 13 }],
      hint: 'ways(n) = ways(n − 2) + 2 × ways(n − 3). Length 0 counts as 1 way (nothing to do); length 1 is impossible (0 ways).',
      solution: ['w(n) means the number of ways to fill n counts. w(0) = 1, w(1) = 0, w(2) = 1, w(3) = 2', 'w(4) = w(2) + 2 × w(1) = 1; w(5) = w(3) + 2 × w(2) = 4', 'w(6) = w(4) + 2 × w(3) = 5; w(7) = w(5) + 2 × w(4) = 6', 'w(8) = w(6) + 2 × w(5) = 5 + 8 = <b>13</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Calculate cleverly:<br>(1 + 0.2 + 0.3) × (0.2 + 0.3 + 0.4) − (1 + 0.2 + 0.3 + 0.4) × (0.2 + 0.3)',
      template: '{0}', blanks: [{ answer: 0.4 }],
      hint: 'Let x = 0.2 + 0.3. Almost everything cancels.',
      solution: ['Let x = 0.2 + 0.3. The question becomes (1 + x) × (x + 0.4) − (1 + x + 0.4) × x', '= x + 0.4 + x² + 0.4x − x − x² − 0.4x = <b>0.4</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A school in Viqueque has a vegetable bed in the shape of a <b>semicircle</b>. Its straight edge is <b>14 m</b> long. A low bamboo fence goes <b>all the way round</b> the bed to keep the chickens out. How long is the fence? Take π = [[f:22/7]].',
      art: halfBed(14),
      template: '{0} m', blanks: [{ answer: 36 }],
      hint: 'Half the circumference, plus the straight edge.',
      solution: ['Curved edge: [[f:1/2]] × [[f:22/7]] × 14 = 22 m', 'Fence: 22 + 14 = <b>36 m</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: '<b>5</b> cousins sit in a <b>circle</b> on a mat to eat. Zito and Bui play and forget to eat when they sit together, so Avó says they may <b>not sit next to each other</b>. How many seating plans are there? (If everyone moves round the circle together, it is still the same plan.)',
      template: '{0} plans', blanks: [{ answer: 12 }],
      hint: 'All plans minus the plans where Zito and Bui sit together.',
      solution: ['All: fix one person, 4 × 3 × 2 × 1 = 24', 'Together: count Zito and Bui as one, so 4 "people" sit in the circle: 3 × 2 × 1 = 6. They can swap places: 6 × 2 = 12', 'Apart: 24 − 12 = <b>12</b>'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Two pipes bring spring water to a village tank near Ainaro. Pipes A and B <b>together</b> fill the empty tank in <b>12 hours</b>. Pipe A <b>alone</b> takes <b>20 hours</b>. How long does pipe B take alone?',
      template: '{0} hours', blanks: [{ answer: 30 }],
      hint: 'What part of the tank does each fill in one hour? For pipe B: [[f:1/12]] − [[f:1/20]].',
      solution: ['In one hour, pipe B fills [[f:1/12]] − [[f:1/20]] = [[f:5/60]] − [[f:3/60]] = [[f:1/30]] of the tank.', 'Pipe B alone: <b>30 hours</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'At what time <b>between 4 and 5 o\'clock</b> are the two hands of a clock in a <b>straight line</b>, pointing in opposite directions?',
      template: '4 : {m:0,1,2}', blanks: [{ answer: 54, label: 'whole minutes' }, { answer: 6, label: 'numerator' }, { answer: 11, label: 'denominator' }],
      hint: 'At 4:00 the minute hand is 120° behind the hour hand. It must catch up 120° and then get 180° ahead.',
      solution: ['Angle to gain: 120 + 180 = 300°', 'The minute hand needs [[f:2/11]] of a minute to gain 1°. So 300 × [[f:2/11]] = [[f:600/11]] = [[m:54 6/11]] minutes', 'Time: <b>4:[[m:54 6/11]]</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A shop in Dili raised the price of a fridge by <b>25%</b>. At Christmas it gave <b>20% off</b> the new price, and a family paid <b>$360</b>. What was the price <b>before</b> the increase?',
      template: '${0}', blanks: [{ answer: 360 }],
      hint: 'Let the first price be x. Then the family paid x × 1.25 × 0.8. What is 1.25 × 0.8?',
      solution: ['x × 1.25 × 0.8 = x × 1 = x', 'So x = <b>$360</b>. A 25% rise followed by a 20% cut brings the price exactly back!'] },
  ],
  adult: '<b>Curriculum link:</b> Extra challenge: goes beyond what most Grade 6 classes do. It mixes the tools of all the Grade 6 units on this site: circles, work, clock hands, percentages, counting arrangements and letters for unknowns. It builds the skill the national curriculum asks for by the end of siklu 2: pupils who question, form hypotheses and solve harder problems. In questions a to c, each count is built from smaller counts. Mathematicians call this <b>recursion</b>.<br><b>Common mistakes:</b> forgetting that a different colour or a different order makes a different plan; starting the build-up with wrong small cases (check them by listing); in question i, thinking that +25% and −20% must leave a change.<br><b>Tip:</b> make small strips with maize grains (length 1) and beans (length 2), and list all the strips of length 3 together. Then ask your child which tool they chose for each question, and why. Explaining the choice is worth as much as the answer.',
};

export default { p6CZ: cz };
