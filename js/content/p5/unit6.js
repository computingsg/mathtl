// P5 Unit 6 · Draw a Diagram — original content, set in Timor-Leste.
import { fig, T, INK, svg } from './draw.js';
import { frac } from '../../format.js';
import { tree, kid } from '../../art.js';
const C = ['#ffb81c', '#ff9c85', '#7fd4cf', '#dba9e4', '#9ad58b', '#a9d8ee', '#ffe08a'];

// a square split in half, then the remaining half split in half, ... n pieces, labelled
function halving(n, { s = 220, shadeAll = true } = {}) {
  let x = 0, y = 0, w = s, h = s, g = '';
  for (let k = 1; k <= n; k++) {
    const vertical = k % 2 === 1;
    const pw = vertical ? w / 2 : w, ph = vertical ? h : h / 2;
    g += `<rect x="${10 + x}" y="${10 + y}" width="${pw}" height="${ph}" fill="${shadeAll ? C[(k - 1) % C.length] : '#fff'}" stroke="${INK}" stroke-width="2"/>`;
    const lab = `1/${2 ** k}`;
    if (pw > 18 && ph > 14) g += T(10 + x + pw / 2, 10 + y + ph / 2 + 5, lab, { size: Math.max(10, Math.min(18, pw / 4)) });
    if (vertical) { x += pw; w -= pw; } else { y += ph; h -= ph; }
  }
  g += `<rect x="${10 + x}" y="${10 + y}" width="${w}" height="${h}" fill="#fff" stroke="${INK}" stroke-width="2"/>`;
  g += `<rect x="10" y="10" width="${s}" height="${s}" fill="none" stroke="${INK}" stroke-width="3"/>`;
  return svg(`0 0 ${s + 20} ${s + 20}`, g, `A square cut in half again and again, ${n} pieces shaded`, `style="max-width:${s + 30}px"`);
}
// odd numbers as L-shaped layers of coffee seedlings making an n by n square
const sprout = (x, y) => `<path d="M${x} ${y} v-7 M${x} ${y - 6} q-6 0 -6 -6 q6 0 6 6 q0 -6 6 -6 q0 6 -6 6" fill="#357a2c" stroke="#235c1d" stroke-width="1.2" stroke-linejoin="round"/>`;
function oddSquare(n) {
  const s = 26; let g = '';
  for (let k = 0; k < n; k++) for (let i = 0; i <= k; i++) for (const [a, b] of i === k ? [[k, k]] : [[i, k], [k, i]]) g += `<rect x="${8 + a * s}" y="${8 + b * s}" width="${s - 3}" height="${s - 3}" rx="4" fill="${C[k % C.length]}" stroke="${INK}" stroke-width="1.5"/>` + sprout(8 + a * s + 11.5, 8 + b * s + 19);
  return svg(`0 0 ${n * s + 16} ${n * s + 16}`, g, `Seedlings in ${n} L-shaped layers making a ${n} by ${n} square`, `style="max-width:${n * s + 30}px"`);
}
// area model for (a)(b) split into parts: rows/cols of [length, label]
function areaModel(cols, rows, { k = 3, fills } = {}) {
  const W = cols.reduce((a, c) => a + c[0], 0) * k, H = rows.reduce((a, r) => a + r[0], 0) * k;
  let g = '', y = 0;
  rows.forEach(([rh, rl], i) => { let x = 0; cols.forEach(([cw, cl], j) => { g += `<rect x="${40 + x}" y="${30 + y}" width="${cw * k}" height="${rh * k}" fill="${(fills && fills[i][j]) || C[(i * 2 + j) % C.length]}" stroke="${INK}" stroke-width="2"/>`; x += cw * k; }); y += rh * k; });
  let x = 0; cols.forEach(([cw, cl]) => { g += T(40 + x + cw * k / 2, 22, cl, { size: 13 }); x += cw * k; });
  y = 0; rows.forEach(([rh, rl]) => { g += T(34, 30 + y + rh * k / 2 + 5, rl, { size: 13, anchor: 'end' }); y += rh * k; });
  return svg(`0 0 ${W + 60} ${H + 44}`, g, 'Area model', `style="max-width:${W + 80}px"`);
}

// one mango; dashed = missing
const mango = (x, y, { missing = false, r = 7 } = {}) => `<path d="M${x} ${y - r} q${r * 1.3} 0 ${r} ${r * 1.1} q-${r * .5} ${r * 1.1} -${r * 1.3} ${r * .8} q-${r} -${r * .4} -${r * .8} -${r * 1.1} q${r * .2} -${r * .8} ${r * 1.1} -${r * .8}z" fill="${missing ? '#fff' : '#ffb81c'}" stroke="${missing ? '#d7263d' : INK}" stroke-width="1.6" ${missing ? 'stroke-dasharray="3 2"' : ''}/>`;
// a sharing plan: one column per child with `each` mangoes, then the leftovers; the last `short` mangoes are missing
function sharePlan(n, each, { left = 0, short = 0, title = '', note = '' } = {}) {
  let g = T(8, 16, title, { size: 13, anchor: 'start' });
  for (let i = 0; i < n; i++) {
    const x = 26 + i * 38;
    g += `<circle cx="${x}" cy="40" r="11" fill="#b87d54" stroke="${INK}" stroke-width="2"/><path d="M${x - 11} 38 q1 -11 11 -11 q10 0 11 11 q-11 -7 -22 0z" fill="#1c1512"/><circle cx="${x - 4}" cy="42" r="1.4" fill="${INK}"/><circle cx="${x + 4}" cy="42" r="1.4" fill="${INK}"/>`;
    for (let k = 0; k < each; k++) g += mango(x, 66 + k * 19, { missing: k === each - 1 && i >= n - short });
  }
  const x0 = 26 + n * 38 + 6;
  for (let k = 0; k < left; k++) g += mango(x0 + 10 + k * 20, 66);
  if (note) g += T(x0 + 28, left ? 96 : 66 + (each - 1) * 19 + 4, note, { size: 13, fill: left ? INK : '#d7263d' });
  return svg(`0 0 ${x0 + 70} ${66 + each * 19}`, g, `${title}: ${note}`, `style="max-width:${x0 + 90}px"`);
}
function mangoTree() {
  const fruit = [[96, 62], [118, 40], [142, 58], [166, 38], [186, 60], [132, 78], [172, 80]].map(([x, y]) => mango(x, y, { r: 8 })).join('');
  return svg('0 0 330 170', `<rect width="330" height="170" rx="14" fill="#c9ecf0"/><path d="M0 140 q80 -16 165 -8 t165 0 V170 H0z" fill="#9ad58b"/>
    ${tree(142, 146, 1.35)}${fruit}<path d="M196 128 h58 l-7 26 h-44z" fill="#d9a05b" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><path d="M200 138 h50 M203 146 h44" stroke="#8a4b22" stroke-width="2"/>
    ${[206, 221, 236, 246].map(x => mango(x, 124, { r: 8 })).join('')}${kid('arjun', { x: 42, y: 74, s: .72, pose: 'wave' })}${kid('chloe', { x: 284, y: 74, s: .72, pose: 'cheer' })}`,
    'Tomás and Zélia under a mango tree with a basket of mangoes', 'style="max-width:360px"');
}

/* ===================== Topic 17: Drawing Diagrams to Calculate ===================== */
const t17 = {
  id: 'p5t17',
  title: 'Drawing Diagrams to Calculate',
  intro: 'Long sums can become easy when you <b>draw</b> them! A cake cut in half again and again, seedlings planted in L-shaped layers and a field split into parts turn tricky calculations into pictures you can see.',
  skills: ['Area models', 'Halving a square', 'Number patterns'],
  explore: {
    setup: 'Rosa\'s grandmother has baked a square cassava cake. She gives ' + frac(1, 2) + ' of the cake to the neighbours, then half of what is left (' + frac(1, 4) + ' of the cake) to the cousins, then half of what is left again, and so on. After five gifts she has given away ' + frac(1, 2) + ' + ' + frac(1, 4) + ' + ' + frac(1, 8) + ' + ' + frac(1, 16) + ' + ' + frac(1, 32) + ' of the cake. Can you work that out <b>without</b> finding a common denominator?',
    steps: [
      { who: 'chloe', mood: 'think', text: 'Adding five fractions with different denominators… that will take a long time!' },
      { who: 'leo', text: 'Slow and sure. Draw a square for the whole cake, 1. Colour half of it. Then colour half of what is left, then half of what is left again…', art: () => halving(5) },
      { who: 'arjun', text: 'The coloured pieces are ' + frac(1, 2) + ', ' + frac(1, 4) + ', ' + frac(1, 8) + ', ' + frac(1, 16) + ' and ' + frac(1, 32) + '. Only one small white piece is left, and it is the same size as the last piece: ' + frac(1, 32) + '!' },
      { who: 'weiming', text: 'So the coloured part is the whole cake minus the white piece: 1 − ' + frac(1, 32) + ' = <b>' + frac(31, 32) + '</b>. No common denominators needed!' },
      { who: 'arjun', text: 'Pictures help with whole numbers too. At home we set out coffee seedlings: 1 in the corner, then an L-shaped layer of 3, then 5, then 7. They always make a square: 1 + 3 + 5 + 7 = 4 × 4 = 16.', art: () => oddSquare(4) },
      { who: 'leo', mood: 'think', text: 'And a multiplication is the <b>area</b> of a rectangle, like the area of a field. Cut the rectangle into easy pieces and the multiplication becomes easy too.' },
    ],
  },
  keys: [
    { title: 'Halving a square', text: frac(1, 2) + ' + ' + frac(1, 4) + ' + … + (the last fraction) = 1 − (the last fraction).' },
    { title: 'Odd numbers make squares', text: '1 + 3 + 5 + … (n odd numbers) = n × n. For example, the first 10 odd numbers add up to 100.' },
    { title: 'Area model', text: 'Split a multiplication into parts: 23 × 23 = 20 × 20 + 20 × 3 + 3 × 20 + 3 × 3.' },
    { title: 'Square minus square', text: '51 × 51 − 50 × 50 is the L-shaped strip along two sides of a 50 × 50 square: 50 + 50 + 1 = 101.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Use the square to work out ' + frac(1, 2) + ' + ' + frac(1, 4) + ' + ' + frac(1, 8) + '.',
      art: halving(3, { s: 160 }),
      template: '{f:0,1}', blanks: [{ answer: 7 }, { answer: 8 }],
      hint: 'Only one white piece is left. How big is it?',
      solution: ['The white piece left is ' + frac(1, 8) + ' of the square.', 'So the sum is 1 − ' + frac(1, 8) + ' = <b>' + frac(7, 8) + '</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A water tank is full. ' + frac(1, 2) + ' of a tank is used for washing, ' + frac(1, 4) + ' of a tank for cooking, ' + frac(1, 8) + ' of a tank for the pigs and ' + frac(1, 16) + ' of a tank for the garden. What fraction of the tank is left? Work out 1 − ' + frac(1, 2) + ' − ' + frac(1, 4) + ' − ' + frac(1, 8) + ' − ' + frac(1, 16) + '.',
      template: '{f:0,1}', blanks: [{ answer: 1 }, { answer: 16 }],
      hint: 'Draw a square for the full tank. Colour each part that is used. Only the last white piece is left.',
      solution: ['Taking away ' + frac(1, 2) + ', ' + frac(1, 4) + ', ' + frac(1, 8) + ' and ' + frac(1, 16) + ' leaves the last white piece.', 'It is the same size as the last piece taken: <b>' + frac(1, 16) + '</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Tomás sets out coffee seedlings in L-shaped layers. Use the picture to work out 1 + 3 + 5 + 7 + 9.',
      art: oddSquare(5),
      template: '{0}', blanks: [{ answer: 25 }],
      hint: 'How many odd numbers are there? They build a square of that size.',
      solution: ['5 odd numbers make a 5 by 5 square.', '5 × 5 = <b>25</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Tomás keeps adding layers until the last L-shaped layer has 39 seedlings. How many seedlings are there altogether? Work out 1 + 3 + 5 + 7 + … + 39.',
      template: '{0}', blanks: [{ answer: 400 }],
      hint: 'How many odd numbers are there from 1 to 39? (39 = 2 × 20 − 1.)',
      solution: ['The odd numbers 1 to 39 are the first 20 odd numbers.', 'They make a 20 by 20 square: 20 × 20 = <b>400</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A square rice field in Maliana is 23 m long and 23 m wide. Use the area model to find its area in square metres: 23 × 23.',
      art: areaModel([[20, '20'], [3, '3']], [[20, '20'], [3, '3']], { k: 6 }),
      template: '23 × 23 = 400 + {0} + {1} + 9 = {2}', blanks: [{ answer: 60, size: 'sm' }, { answer: 60, size: 'sm' }, { answer: 529 }],
      hint: 'The two long thin rectangles are each 20 by 3.',
      solution: ['400 + 60 + 60 + 9 = <b>529</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A square school yard is 51 m by 51 m. Pupils want a square football pitch, 50 m by 50 m, in one corner. The strip left over will be a path. How many square metres is the path? Work out 51 × 51 − 50 × 50 with the picture.',
      art: areaModel([[50, '50'], [1, '1']], [[50, '50'], [1, '1']], { k: 4, fills: [['#d9f0d2', '#ffb81c'], ['#ffb81c', '#ffb81c']] }),
      template: '{0}', blanks: [{ answer: 101 }],
      hint: 'Take a 50 by 50 square out of a 51 by 51 square. What is left is a thin L-shape.',
      solution: ['The L-shape is a 50 by 1 strip, another 50 by 1 strip, and a 1 by 1 corner.', '50 + 50 + 1 = <b>101</b>.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Two gardens need fences of the same length. One is 52 m by 48 m. The other is 53 m by 47 m. How many square metres bigger is the first garden? Work out 52 × 48 − 53 × 47.',
      template: '{0}', blanks: [{ answer: 5 }],
      hint: 'Write 52 × 48 = (50 + 2) × (50 − 2) and 53 × 47 = (50 + 3) × (50 − 3). Each is 50 × 50 minus a small square.',
      solution: ['52 × 48 = 2500 − 4 = 2496 (a 50 × 50 square minus a 2 × 2 square).', '53 × 47 = 2500 − 9 = 2491 (minus a 3 × 3 square).', '2496 − 2491 = <b>5</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Work out ' + frac(1, 3) + ' + ' + frac(1, 9) + ' + ' + frac(1, 27) + ' + ' + frac(1, 81) + '.',
      template: '{f:0,1}', blanks: [{ answer: 40 }, { answer: 81 }],
      hint: 'Write out three times the sum, then take away the sum itself. Nearly everything cancels, and only 1 − ' + frac(1, 81) + ' is left.',
      solution: ['Call the sum S. Then 3 × S = 1 + ' + frac(1, 3) + ' + ' + frac(1, 9) + ' + ' + frac(1, 27) + '.', '3 × S − S = 1 − ' + frac(1, 81) + ' = ' + frac(80, 81) + '.', 'So 2 × S = ' + frac(80, 81) + ' and S = <b>' + frac(40, 81) + '</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Work out 2026 × 2026 − 2025 × 2025 in your head.',
      template: '{0}', blanks: [{ answer: 4051 }],
      hint: 'Just like 51 × 51 − 50 × 50: the difference is a thin L-shape.',
      solution: ['The L-shape along two sides of a 2025 × 2025 square is 2025 + 2025 + 1.', '= <b>4051</b>.'] },
  ],
  adult: '<b>Curriculum link:</b> number and calculation, fractions and area. The page needs adding simple fractions and the area of rectangles, and it builds the reasoning and problem-solving the national curriculum asks for by the end of siklu 2. Using pictures to work out long sums is an <b>extra challenge</b>: it goes beyond what most Grade 5 classes do. Pupils meet the same ideas again later as algebra.<br><b>Common mistakes:</b> forgetting the last white piece; counting odd numbers wrongly (1 to 39 is 20 numbers, not 39); missing one of the two thin rectangles in an area model.<br><b>Tip:</b> let children fold a square of paper in half again and again, and lay out stones or maize grains in L-shaped layers. What the hands have made is easy to remember.',
};

/* ===================== Story 2: Sharing the Mangoes ===================== */
const S2 = {
  id: 'p5S2',
  title: 'Sharing the Mangoes',
  intro: 'Avó João\'s mango tree is full of fruit, and all his grandchildren want a share. Some ways of sharing leave mangoes over, others leave someone short. Can you work out how many children and how many mangoes there are?',
  skills: ['Excess and shortage', 'Bar models', 'Comparing two plans'],
  explore: {
    setup: 'Avó João picks a basket of mangoes and sits down on the mat with his grandchildren. "If I give each of you <b>5</b>, there will be <b>3</b> left over. But if I give each of you <b>6</b>, I will be <b>2</b> short!" How many grandchildren and how many mangoes?',
    art: () => mangoTree(),
    steps: [
      { who: 'arjun', mood: 'think', text: 'We don\'t know how many children OR how many mangoes. Two unknowns!' },
      { who: 'leo', text: 'Compare the two plans. Going from 5 each to 6 each, every child gets <b>1 more</b>. That uses up the 3 that were left over <b>and</b> needs 2 more on top.' },
      { who: 'aisyah', text: 'So the extra 1 per child adds up to 3 + 2 = <b>5</b> mangoes. That means there are 5 ÷ 1 = <b>5 grandchildren</b>!', art: () => sharePlan(5, 5, { left: 3, title: 'Plan 1: 5 each', note: '3 left over' }) },
      { who: 'chloe', text: 'Mangoes: 5 children × 5 each + 3 left over = <b>28</b>. Check with the other plan: 5 × 6 = 30, which is 2 more than 28 ✓.', art: () => sharePlan(5, 6, { short: 2, title: 'Plan 2: 6 each', note: '2 short' }) },
      { who: 'leo', mood: 'think', text: 'The rule: <b>number of people = (difference in the totals) ÷ (difference per person)</b>. The difference in the totals can be leftover + shortage, or the difference between two leftovers, or the difference between two shortages. The same reasoning works every time.' },
    ],
  },
  keys: [
    { title: 'Compare the two plans', text: 'Changing each share by the same amount changes the total needed by (change per person) × (number of people).' },
    { title: 'Excess and shortage', text: 'One plan has some left, the other is short: total difference = leftover + shortage.' },
    { title: 'Both left over, or both short', text: 'Both plans leave some: difference = bigger leftover − smaller leftover. Both are short: difference = bigger shortage − smaller shortage.' },
    { title: 'Always check', text: 'Put your answer back into both plans. Both must work.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Another family shares mangoes too. If each grandchild gets <b>4</b> mangoes, <b>6</b> are left over. If each gets <b>6</b>, there are <b>4</b> too few. How many grandchildren and how many mangoes?',
      template: '{0} grandchildren, {1} mangoes', blanks: [{ answer: 5, label: 'grandchildren' }, { answer: 26, label: 'mangoes' }],
      hint: 'Leftover + shortage = 6 + 4. Each child gets 2 more in the second plan.',
      solution: ['Difference in totals: 6 + 4 = 10. Difference per child: 6 − 4 = 2.', 'Grandchildren: 10 ÷ 2 = <b>5</b>.', 'Mangoes: 5 × 4 + 6 = <b>26</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Tia Olinda shares roasted peanuts. If each child gets <b>5</b> peanuts, <b>12</b> are left. If each gets <b>7</b>, <b>2</b> are left. How many children and how many peanuts?',
      template: '{0} children, {1} peanuts', blanks: [{ answer: 5, label: 'children' }, { answer: 37, label: 'peanuts' }],
      hint: 'Both plans leave some over. The extra 2 each uses up 12 − 2 peanuts.',
      solution: ['Difference in what is left: 12 − 2 = 10. Difference per child: 7 − 5 = 2.', 'Children: 10 ÷ 2 = <b>5</b>. Peanuts: 5 × 5 + 12 = <b>37</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'The garden group is planting maize at school. If each pupil gets <b>8</b> seeds, there are <b>10</b> too few. If each gets <b>6</b>, there are still <b>2</b> too few. How many pupils and how many seeds?',
      template: '{0} pupils, {1} seeds', blanks: [{ answer: 4, label: 'pupils' }, { answer: 22, label: 'seeds' }],
      hint: 'Both plans are short. The difference between the shortages is 10 − 2.',
      solution: ['Difference in shortage: 10 − 2 = 8. Difference per pupil: 8 − 6 = 2.', 'Pupils: 8 ÷ 2 = <b>4</b>. Seeds: 4 × 6 − 2 = <b>22</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Zélia\'s family fills small bags of sweets for the guests at a First Communion party. With <b>8</b> sweets in each bag, <b>14</b> sweets are left. With <b>10</b> in each bag, they are <b>6</b> sweets short. How many bags and how many sweets?',
      template: '{0} bags, {1} sweets', blanks: [{ answer: 10, label: 'bags' }, { answer: 94, label: 'sweets' }],
      hint: 'Leftover + shortage, divided by the difference per bag.',
      solution: ['(14 + 6) ÷ (10 − 8) = <b>10</b> bags.', 'Sweets: 10 × 8 + 14 = <b>94</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'People sit down for a village meeting. If <b>4</b> people sit on each bench, <b>3</b> people have to stand. If <b>5</b> sit on each bench, <b>one bench is empty</b> and all the others are full. How many benches and how many people?',
      template: '{0} benches, {1} people', blanks: [{ answer: 8, label: 'benches' }, { answer: 35, label: 'people' }],
      hint: '"One bench is empty" means 5 seats are not used: that is a shortage of 5 people.',
      solution: ['Plan 1: 3 people too many. Plan 2: 5 seats too many (one empty bench).', '(3 + 5) ÷ (5 − 4) = <b>8</b> benches.', 'People: 8 × 4 + 3 = <b>35</b>. Check: 7 benches × 5 = 35 ✓.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Mestra Filomena shares storybooks among reading groups. If each group gets <b>6</b> books, <b>5</b> are left. If she tries to give each group <b>8</b>, the last group gets only <b>3</b>. How many groups and how many books?',
      template: '{0} groups, {1} books', blanks: [{ answer: 5, label: 'groups' }, { answer: 35, label: 'books' }],
      hint: '"The last group gets only 3" means the second plan is 8 − 3 = 5 books short.',
      solution: ['Plan 2 is 5 books short.', '(5 + 5) ÷ (8 − 6) = <b>5</b> groups.', 'Books: 5 × 6 + 5 = <b>35</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A school in Dili hires big buses for a visit to the salt makers of Manatuto. With <b>40</b> pupils on each bus, <b>10</b> pupils have no seat. With <b>45</b> on each bus, one bus has <b>20</b> empty seats and the rest are full. How many buses and how many pupils?',
      template: '{0} buses, {1} pupils', blanks: [{ answer: 6, label: 'buses' }, { answer: 250, label: 'pupils' }],
      hint: 'Plan 1 is 10 pupils over. Plan 2 has 20 seats to spare.',
      solution: ['(10 + 20) ÷ (45 − 40) = <b>6</b> buses.', 'Pupils: 6 × 40 + 10 = <b>250</b>. Check: 6 × 45 − 20 = 250 ✓.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Avó João brings mangoes to the whole school and tells a puzzle: "If every <b>2</b> children share <b>5</b> mangoes, <b>10</b> are left over. If every <b>3</b> children share <b>8</b> mangoes, <b>2</b> are left over." How many children and how many mangoes?',
      template: '{0} children, {1} mangoes', blanks: [{ answer: 48, label: 'children' }, { answer: 130, label: 'mangoes' }],
      hint: 'Think in groups of 6 children. With the first plan, 6 children get 15 mangoes; with the second, 6 children get 16.',
      solution: ['For every 6 children, plan 1 gives 15 and plan 2 gives 16. So plan 2 uses 1 more for each group of 6.', 'Plan 2 uses 10 − 2 = 8 more mangoes in total, so there are 8 groups of 6 = <b>48</b> children.', 'Mangoes: 48 ÷ 2 × 5 + 10 = <b>130</b>. Check: 48 ÷ 3 × 8 + 2 = 130 ✓.'] },
  ],
  adult: '<b>About this story:</b> "too many, too few" puzzles are very old. <i>The Nine Chapters</i>, a Chinese mathematics book about 2000 years old, has a whole chapter on them. The family and the mangoes here are our own.<br><b>Curriculum link:</b> number and calculation; builds the reasoning and problem-solving the national curriculum asks for by the end of siklu 2. The page needs only the four operations and bar models, but comparing two plans is an <b>extra challenge</b>: it goes beyond what most Grade 5 classes do.<br><b>Common mistakes:</b> adding when both plans leave some over (subtract instead); dividing by the share itself instead of the difference between the shares; checking only one plan.<br><b>Tip:</b> act it out with stones or peanuts. Then ask your child to make up a sharing puzzle for a friend, and check that the answer is a whole number of people.',
};

export default { p5t17: t17, p5S2: S2 };
