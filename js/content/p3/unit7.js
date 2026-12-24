// P3 Unit 7 · Draw a Diagram — original content, set in Timor-Leste.
// Topics: unknown shapes split into equal parts; sum/difference and times; age problems; repeating patterns; gaps and intervals.
import { svg, T, INK } from './draw.js';
import { palm } from '../../art.js';

const COLS = ['#ffd27a', '#9fd8ff', '#ffb3a8', '#b8e6c4', '#d9ccff'];

// Bar model. rows: [{ name, segs: [{ n, text, fill, dash }], right }]; braces: [{ row, from, to, text, top }] in units.
function bars(rows, { u = 22, braces = [], label = 'bar model', maxw = 440, nameW = 78 } = {}) {
  const rh = 30, gap = 34, x0 = nameW + 10;
  const tops = rows.map((_, i) => 26 + i * (rh + gap));
  let g = '', maxX = 0;
  rows.forEach((r, i) => {
    const y = tops[i];
    g += T(nameW, y + rh / 2 + 5, r.name, { size: 14, anchor: 'end' });
    let x = x0;
    r.segs.forEach((s, k) => {
      const w = s.n * u;
      g += `<rect x="${x}" y="${y}" width="${w}" height="${rh}" fill="${s.fill || COLS[k % 5]}" stroke="${INK}" stroke-width="2" ${s.dash ? 'stroke-dasharray="5 4" fill-opacity="0.35"' : ''}/>`;
      if (s.text) g += T(x + w / 2, y + rh / 2 + 5, s.text, { size: 13 });
      x += w;
    });
    if (r.right) g += T(x + 8, y + rh / 2 + 5, r.right, { size: 13, anchor: 'start', fill: '#4a5670' });
    maxX = Math.max(maxX, x + (r.right ? 8 + r.right.length * 7.4 : 0));
  });
  braces.forEach(b => {
    const a = x0 + b.from * u, c = x0 + b.to * u, y = b.top ? tops[b.row] - 6 : tops[b.row] + rh + 6, d = b.top ? -6 : 6;
    g += `<path d="M${a} ${y} V${y + d} H${c} V${y}" fill="none" stroke="#f0523d" stroke-width="2"/>` + T((a + c) / 2, y + d + (b.top ? -5 : 16), b.text, { size: 13, fill: '#f0523d' });
  });
  const W = Math.max(maxX, ...braces.map(b => x0 + b.to * u)) + 14, H = tops[rows.length - 1] + rh + 36;
  return svg(`0 0 ${W.toFixed(0)} ${H}`, g, label, `style="max-width:${Math.min(maxw, W).toFixed(0)}px"`);
}
const parts = (n, text = '', fill) => Array.from({ length: n }, () => ({ n: 1, text, fill }));

// a row of repeating beads on a string, or (cloth: true) the stripes of a small tais; seq: colours of one group; n: how many to draw
function repeat(seq, n, { label = '', mark = null, cloth = false } = {}) {
  const r = 12, s = 28, W = n * s + 16 + (mark ? 26 : 0), H = cloth ? 84 : 46;
  let g = cloth ? '' : `<line x1="4" y1="22" x2="${W - (mark ? 26 : 4)}" y2="22" stroke="#8a5a34" stroke-width="3"/>`;
  for (let i = 0; i < n; i++) {
    const x = 8 + i * s + s / 2, c = seq[i % seq.length];
    g += cloth ? `<rect x="${x - s / 2}" y="10" width="${s}" height="54" fill="${c}" stroke="${INK}" stroke-width="1.5"/><path d="M${x} 28 l7 9 l-7 9 l-7 -9z" fill="none" stroke="${INK}" stroke-width="1.5"/>` : `<circle cx="${x}" cy="22" r="${r}" fill="${c}" stroke="${INK}" stroke-width="2"/>`;
  }
  if (cloth) for (let i = 0; i <= n * 3; i++) g += `<path d="M${8 + i * s / 3} 64 v11" stroke="${INK}" stroke-width="2"/>`;
  for (let i = seq.length; i < n; i += seq.length) g += `<line x1="${8 + i * s}" y1="2" x2="${8 + i * s}" y2="${H - (cloth ? 8 : 4)}" stroke="${cloth ? '#fff' : '#f0523d'}" stroke-width="${cloth ? 4 : 2}" stroke-dasharray="5 4"/>`;
  if (mark) g += T(W - 16, cloth ? 42 : 27, '…', { size: 20 });
  return svg(`0 0 ${W} ${H}`, g, label, `style="max-width:${Math.min(W, 460)}px"`);
}
// things in a row along a road, with the gap written between them; kind: 'lamp' (solar street lamp) | 'palm' (coconut palm)
function row(n, { gap = '', label = '', kind = 'lamp' } = {}) {
  const s = 62, W = (n - 1) * s + 72, y = 96;
  let g = `<line x1="14" y1="${y}" x2="${W - 14}" y2="${y}" stroke="#b07a45" stroke-width="5" stroke-linecap="round"/>`;
  for (let i = 0; i < n; i++) {
    const x = 36 + i * s;
    g += kind === 'palm' ? palm(x, y, 0.62) : `<path d="M${x} ${y} V24 h12" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><rect x="${x - 13}" y="13" width="26" height="8" rx="2" fill="#1d6fa5" stroke="${INK}" stroke-width="2"/><path d="M${x + 7} 26 h12 l3 8 h-18z" fill="#ffb81c" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`;
    if (i < n - 1 && gap) g += `<path d="M${x + 3} ${y + 12} v4 h${s - 6} v-4" fill="none" stroke="#4a5670" stroke-width="2"/>` + T(x + s / 2, y + 33, gap, { size: 14, fill: '#4a5670' });
  }
  return svg(`0 0 ${W} ${y + 40}`, g, label, `style="max-width:${Math.min(W, 460)}px"`);
}

// n rice fields rising like steps, numbered from the bottom; arrows show the climbs between them
function terraces(n) {
  const w = 74, h = 26, W = n * w + 24, H = n * h + 44;
  let g = '';
  for (let i = 0; i < n; i++) {
    const x = 12 + i * w, y = H - 12 - (i + 1) * h;
    g += `<rect x="${x}" y="${y}" width="${W - 12 - x}" height="${H - 12 - y}" fill="${i % 2 ? '#b9dfa0' : '#d7edbf'}" stroke="${INK}" stroke-width="2"/>` + T(x + w / 2, y + 20, String(i + 1), { size: 17, font: 'Lilita One, sans-serif' });
    if (i) g += `<path d="M${x - 14} ${y + h - 5} V${y - 8} H${x + 12} m-6 -5 l6 5 l-6 5" fill="none" stroke="#f0523d" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  return svg(`0 0 ${W} ${H}`, g, `${n} rice fields rising like steps, numbered 1 to ${n} from the bottom, with an arrow for each climb`, `style="max-width:${W}px"`);
}

// ---------- t17 · Draw to solve tricky sums ----------
const t17 = {
  id: 'p3t17',
  title: 'Draw to Solve Tricky Sums',
  intro: 'What if a mystery number is multiplied <b>and</b> divided in the same sum, like □ × 5 − □ ÷ 3 = 42? Draw □ as a bar cut into <b>equal parts</b>, enough parts that every ÷ comes out exactly. Then turn each piece of the sum into "how many parts", and you can find one part.',
  skills: ['Cut □ into equal parts', 'Count parts for × and ÷', 'Find one part, then □'],
  explore: {
    setup: 'Mestra Filomena writes a puzzle on the blackboard: <b>□ × 2 + □ ÷ 3 = 35</b>. What number is □?',
    art: () => bars([{ name: '□', segs: parts(3) }, { name: '□ × 2', segs: parts(6) }, { name: '□ ÷ 3', segs: parts(1) }], { braces: [{ row: 0, from: 0, to: 3, text: '3 parts' }], label: 'A bar for the mystery number cut into 3 equal parts; □ × 2 is 6 parts and □ ÷ 3 is 1 part' }),
    steps: [
      { who: 'chloe', mood: 'think', text: 'I can\'t divide by 3 if I don\'t know the number…' },
      { who: 'leo', mood: 'teach', text: 'Draw □ as a bar cut into <b>3 equal parts</b>, because of the ÷ 3. Then □ ÷ 3 is just <b>1 part</b>.' },
      { who: 'aisyah', text: 'And □ × 2 is two whole bars: <b>6 parts</b>.' },
      { who: 'leo', mood: 'teach', text: 'So 6 parts + 1 part = <b>7 parts = 35</b>. One part is 35 ÷ 7 = 5.' },
      { who: 'chloe', mood: 'happy', text: '□ is 3 parts: 3 × 5 = <b>15</b>. Check: 15 × 2 + 15 ÷ 3 = 30 + 5 = 35 ✓' },
    ],
  },
  keys: [
    { title: 'Choose the parts', text: 'Cut □ into a number of parts that every divisor divides: for ÷ 2 and ÷ 3, use 6 parts.' },
    { title: 'Turn into parts', text: '□ × 4 is 4 bars of parts; □ ÷ 3 is that many parts ÷ 3.' },
    { title: 'Add and take away', text: 'Combine all the parts, then find one part.' },
    { title: 'Check', text: 'Put your answer back into the sum.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Find □.<br>□ + □ ÷ 2 = 24',
      art: bars([{ name: '□', segs: parts(2) }, { name: '□ ÷ 2', segs: parts(1) }], { label: 'A bar for □ cut into 2 parts, and □ ÷ 2 as 1 part' }),
      template: '□ = {0}', blanks: [{ answer: 16 }],
      hint: 'Cut □ into 2 parts. How many parts altogether?', solution: ['□ = 2 parts, □ ÷ 2 = 1 part. Together: 3 parts = 24.', 'One part = 8, so □ = <b>16</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Find □.<br>□ × 3 + □ ÷ 4 = 39',
      template: '□ = {0}', blanks: [{ answer: 12 }],
      hint: 'Cut □ into 4 parts.', solution: ['□ = 4 parts. □ × 3 = 12 parts, □ ÷ 4 = 1 part. 13 parts = 39.', 'One part = 3, so □ = 4 × 3 = <b>12</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Find △.<br>△ × 2 − △ ÷ 5 = 36',
      template: '△ = {0}', blanks: [{ answer: 20 }],
      hint: 'Cut △ into 5 parts.', solution: ['△ = 5 parts. △ × 2 = 10 parts, take away 1 part: 9 parts = 36.', 'One part = 4, so △ = <b>20</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Find ○.<br>○ ÷ 2 + ○ ÷ 3 = 30',
      art: bars([{ name: '○', segs: parts(6) }, { name: '○ ÷ 2', segs: parts(3) }, { name: '○ ÷ 3', segs: parts(2) }], { label: 'A bar for ○ cut into 6 parts; ○ ÷ 2 is 3 parts and ○ ÷ 3 is 2 parts' }),
      template: '○ = {0}', blanks: [{ answer: 36 }],
      hint: 'Both 2 and 3 must divide the number of parts.', solution: ['○ = 6 parts. ○ ÷ 2 = 3 parts, ○ ÷ 3 = 2 parts: 5 parts = 30.', 'One part = 6, so ○ = <b>36</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Find □.<br>□ × 5 − □ ÷ 3 + □ ÷ 6 = 58',
      template: '□ = {0}', blanks: [{ answer: 12 }],
      hint: 'Cut □ into 6 parts.', solution: ['□ = 6 parts. □ × 5 = 30 parts, □ ÷ 3 = 2 parts, □ ÷ 6 = 1 part.', '30 − 2 + 1 = 29 parts = 58, so one part = 2.', '□ = 6 × 2 = <b>12</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Tomás thinks of a number. Half of it plus a quarter of it is <b>27</b>. What is the number?',
      template: '{0}', blanks: [{ answer: 36 }],
      hint: 'Cut the number into 4 parts.', solution: ['Number = 4 parts. Half = 2 parts, quarter = 1 part: 3 parts = 27.', 'One part = 9, so the number is <b>36</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Find ☆.<br>☆ × 4 + ☆ ÷ 5 − ☆ ÷ 10 = 82',
      template: '☆ = {0}', blanks: [{ answer: 20 }],
      hint: 'Cut ☆ into 10 parts.', solution: ['☆ = 10 parts. ☆ × 4 = 40 parts, ☆ ÷ 5 = 2 parts, ☆ ÷ 10 = 1 part.', '40 + 2 − 1 = 41 parts = 82, so one part = 2.', '☆ = <b>20</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Find ○.<br>○ × 4 + ○ ÷ 2 − ○ ÷ 3 − ○ ÷ 4 = 141',
      template: '○ = {0}', blanks: [{ answer: 36 }],
      hint: '2, 3 and 4 all divide 12. Cut ○ into 12 parts.', solution: ['○ = 12 parts. ○ × 4 = 48, ○ ÷ 2 = 6, ○ ÷ 3 = 4, ○ ÷ 4 = 3 parts.', '48 + 6 − 4 − 3 = 47 parts = 141, so one part = 3.', '○ = 12 × 3 = <b>36</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'After the coffee harvest, Tia Lurdes spends a <b>third</b> of her coffee money on a big sack of rice and a <b>sixth</b> of it on school uniforms. She spends <b>$45</b> altogether. How much coffee money did she have?',
      template: '${0}', blanks: [{ answer: 90 }],
      hint: 'Cut the money into 6 parts.', solution: ['Money = 6 parts. A third = 2 parts, a sixth = 1 part: 3 parts = $45.', 'One part = $15, so she had 6 × $15 = <b>$90</b>.'] },
  ],
  adult: '<b>Curriculum link:</b> an extra challenge that needs only multiplication and division. The bar model cuts one unknown into equal parts, so that × and ÷ both turn into counting parts. This is a gentle start to finding unknowns, to fractions of an amount, and later to algebra.<br><b>Common mistakes:</b> choosing too few parts, so a ÷ does not come out whole; forgetting to multiply back to the whole bar at the end.<br><b>Tip:</b> always draw the □ bar first and label the parts. Bean groups work too: put 1 bean for each part.',
};

// ---------- t18 · Sum, difference and times ----------
const t18 = {
  id: 'p3t18',
  title: 'Sum, Difference and Times',
  intro: 'When one amount is a number of <b>times</b> another, draw the smaller amount as <b>1 unit</b> and the bigger one as that many units. If you know the <b>total</b>, divide by the number of units altogether. If you know the <b>difference</b>, divide by the difference in units.',
  skills: ['Smaller = 1 unit', 'Total ÷ units altogether', 'Difference ÷ units more'],
  explore: {
    setup: 'On clean-up day at the beach, Rosa and Nino pick up <b>96</b> plastic bottles altogether. Nino picks up <b>3 times</b> as many as Rosa. How many bottles does each of them pick up?',
    art: () => bars([{ name: 'Rosa', segs: parts(1, '', '#ffd27a') }, { name: 'Nino', segs: parts(3, '', '#9fd8ff') }], { u: 46, braces: [{ row: 1, from: 0, to: 3, text: '96 bottles altogether' }], label: 'Bar model: Rosa has 1 unit and Nino has 3 units; together 96 bottles' }),
    steps: [
      { who: 'aisyah', mood: 'think', text: 'I have the smaller amount, so I\'m <b>1 unit</b>. Nino is 3 units.' },
      { who: 'leo', mood: 'teach', text: 'Altogether that is 1 + 3 = <b>4 units = 96 bottles</b>. One unit = 96 ÷ 4 = 24.' },
      { who: 'weiming', mood: 'happy', text: 'So Rosa has <b>24</b> and I have 3 × 24 = <b>72</b>. 24 + 72 = 96 ✓' },
      { who: 'chloe', mood: 'think', text: 'What if we only knew that Nino has 48 more than Rosa?' },
      { who: 'leo', mood: 'teach', text: 'Then the <b>difference</b> is 3 − 1 = 2 units = 48, so 1 unit = 24 again. Same answer!' },
    ],
  },
  keys: [
    { title: '1 unit first', text: 'The amount that the other is "times" of is 1 unit.' },
    { title: 'Sum and times', text: 'Total ÷ (times + 1) = 1 unit.' },
    { title: 'Difference and times', text: 'Difference ÷ (times − 1) = 1 unit.' },
    { title: 'Something moves', text: 'If some are given away, draw the bars after the change.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Zélia\'s family kiosk sells <b>60</b> bread rolls and banana fritters altogether. It sells <b>4 times</b> as many bread rolls as banana fritters. How many banana fritters does it sell?',
      art: bars([{ name: 'fritters', segs: parts(1) }, { name: 'bread rolls', segs: parts(4) }], { u: 36, braces: [{ row: 1, from: 0, to: 4, text: '60 altogether' }], label: 'Banana fritters 1 unit, bread rolls 4 units, total 60' }),
      template: '{0} banana fritters', blanks: [{ answer: 12 }],
      hint: 'How many units altogether?', solution: ['1 + 4 = 5 units = 60, so 1 unit = <b>12</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'For a game, Delfina collects <b>5 times</b> as many tamarind seeds as Juvinal. She has <b>36</b> more than he does. How many tamarind seeds does Juvinal have?',
      template: '{0}', blanks: [{ answer: 9 }],
      hint: 'The difference is 5 − 1 units.', solution: ['4 units = 36, so 1 unit = <b>9</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'To tie up two coffee sacks, Tomás cuts a rope <b>84 cm</b> long into two pieces. The longer piece is <b>twice</b> as long as the shorter piece. How long is the longer piece?',
      template: '{0} cm', blanks: [{ answer: 56 }],
      hint: '3 units = 84.', solution: ['3 units = 84 cm, 1 unit = 28 cm.', 'Longer piece: 2 × 28 = <b>56 cm</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A school has <b>3 times</b> as many pupils in the choir as in the garden group. The choir has <b>34</b> more pupils than the garden group. How many pupils are in each?',
      template: 'garden: {0} &nbsp;&nbsp; choir: {1}', blanks: [{ answer: 17, label: 'garden' }, { answer: 51, label: 'choir' }],
      hint: '2 units = 34.', solution: ['Difference: 3 − 1 = 2 units = 34, so 1 unit = 17.', 'Garden <b>17</b>, choir 3 × 17 = <b>51</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Basket A has <b>4 times</b> as many mangoes as Basket B. After <b>15</b> mangoes are moved from Basket A to Basket B, the two baskets have the same number. How many mangoes were in Basket B at first?',
      art: bars([{ name: 'Basket A', segs: parts(4) }, { name: 'Basket B', segs: parts(1) }], { u: 36, braces: [{ row: 0, from: 1, to: 4, text: 'difference: 3 units' }], label: 'Basket A 4 units, Basket B 1 unit; the difference is 3 units' }),
      template: '{0}', blanks: [{ answer: 10 }],
      hint: 'Moving 15 makes them equal, so the difference was 2 × 15.', solution: ['Moving 15 closes a gap of 30, so the difference was 30.', '3 units = 30, 1 unit = <b>10</b>.', 'Check: A 40, B 10. After: 25 and 25 ✓'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Tomás and his father stand together on the big scale for coffee sacks. It shows <b>108 kg</b>. His father weighs <b>3 times</b> as much as Tomás. How much more does his father weigh than Tomás?',
      template: '{0} kg', blanks: [{ answer: 54 }],
      hint: '4 units = 108. The difference is 2 units.', solution: ['1 unit = 108 ÷ 4 = 27 kg.', 'Difference: 2 units = <b>54 kg</b>'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'On Saturday, <b>56</b> pupils come to help clean the school. The number of girls is <b>8 more</b> than <b>twice</b> the number of boys. How many boys are there?',
      art: bars([{ name: 'boys', segs: parts(1) }, { name: 'girls', segs: [...parts(2), { n: 0.8, text: '8', fill: '#fff' }] }], { u: 44, braces: [{ row: 1, from: 0, to: 2.8, text: '56 pupils altogether' }], label: 'Boys 1 unit; girls 2 units plus 8; total 56' }),
      template: '{0} boys', blanks: [{ answer: 16 }],
      hint: 'Take away the extra 8 first. Then 3 units are left.', solution: ['56 − 8 = 48 = 3 units, so 1 unit = <b>16</b> boys.', 'Girls: 2 × 16 + 8 = 40. Check: 16 + 40 = 56 ✓'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'At Taibesi market, Tia Olinda has <b>3 times</b> as much money as Tia Agostinha. After Tia Olinda spends <b>$18</b> on a chicken, rice and vegetables, she has the <b>same</b> amount as Tia Agostinha. How much money does Tia Agostinha have?',
      template: '${0}', blanks: [{ answer: 9 }],
      hint: 'The $18 that Tia Olinda spends is the difference.', solution: ['Difference: 2 units = $18, 1 unit = <b>$9</b>.', 'Check: Tia Olinda $27 − $18 = $9 ✓'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A drum has <b>5 times</b> as much water as a jerrycan. After <b>12 L</b> is poured from the drum into the jerrycan, the drum has <b>twice</b> as much water as the jerrycan. How much water was in the jerrycan at first?',
      template: '{0} L', blanks: [{ answer: 12 }],
      hint: 'The total stays the same: 6 units. After pouring, the jerrycan has a third of the total.', solution: ['Total = 5 + 1 = 6 units. After pouring, the jerrycan has 6 ÷ 3 = 2 units.', 'The 12 L turned the jerrycan\'s 1 unit into 2 units, so 1 unit = <b>12 L</b>.', 'Check: jerrycan 12, drum 60. After: drum 48, jerrycan 24, and 48 = 2 × 24 ✓'] },
  ],
  adult: '<b>Curriculum link:</b> multiplication and division in story problems, with a bar model to show the thinking; it builds the reasoning the national curriculum asks for in siklu 1. The questions where something moves from one place to another (e, h, i) are an extra challenge.<br><b>Common mistakes:</b> using "times" as the total number of units (forgetting the + 1); moving 15 and thinking the difference was 15.<br><b>Tip:</b> always say which bar is 1 unit. You can lay the bars with equal rows of maize grains.',
};

// ---------- t19 · Age problems ----------
const t19 = {
  id: 'p3t19',
  title: 'Age Problems',
  intro: 'The big secret of age problems: the <b>difference</b> between two people\'s ages <b>never changes</b>. Every year both get 1 year older. So draw the difference as a fixed gap and slide both bars together.',
  skills: ['The age gap stays the same', 'Both grow by the same years', 'Times + gap together'],
  explore: {
    setup: 'Zélia is <b>9</b>. Her aunt, Tia Ermelinda, laughs: "When you are as old as I am now, I will be <b>51</b>!" How old is her aunt now?',
    art: () => bars([{ name: 'ages', segs: [{ n: 3, text: '9', fill: '#fff' }, { n: 6, text: 'gap', fill: '#ffd27a' }, { n: 6, text: 'gap', fill: '#9fd8ff' }] }], { u: 18, braces: [{ row: 0, from: 0, to: 15, text: '51' }, { row: 0, from: 3, to: 15, text: '2 gaps = 42', top: true }], label: 'A bar from 0 to 51: Zélia\'s age 9, then two equal age gaps' }),
    steps: [
      { who: 'chloe', mood: 'think', text: 'Two different times, two different ages… this is confusing.' },
      { who: 'leo', mood: 'teach', text: 'Line up the ages: <b>9</b> (Zélia now), then her aunt now, then <b>51</b> (her aunt later). To grow from 9 to her aunt\'s age, Zélia grows by the <b>age gap</b>, and her aunt grows by the same gap!' },
      { who: 'aisyah', text: 'From 9 to 51 is 42, and that\'s <b>2 gaps</b>. One gap = 42 ÷ 2 = 21.' },
      { who: 'chloe', mood: 'happy', text: 'So my aunt is 9 + 21 = <b>30</b>!' },
      { who: 'leo', mood: 'teach', text: 'Check: in 21 years Zélia will be 30, which is her aunt\'s age now, and her aunt will be 30 + 21 = 51 ✓' },
    ],
  },
  keys: [
    { title: 'The gap never changes', text: 'If Dad is 30 years older now, he is 30 years older forever.' },
    { title: 'Both grow together', text: 'In 5 years, everyone is 5 years older; a total of two ages grows by 10.' },
    { title: 'Times means units', text: '"Dad is 4 times as old" → child 1 unit, Dad 4 units; the gap is 3 units.' },
    { title: 'Line them up', text: 'Put ages from different times on one line to see equal gaps.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Nino is <b>9</b> and his grandfather is <b>66</b>. How much older than Nino will his grandfather be <b>10 years from now</b>?',
      template: '{0} years', blanks: [{ answer: 57 }],
      hint: 'Does the gap change?', solution: ['The gap is always 66 − 9 = <b>57</b> years.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Rosa is <b>9</b> and her mother is <b>37</b>. In how many years will her mother be <b>3 times</b> as old as Rosa?',
      template: 'in {0} years', blanks: [{ answer: 5 }],
      hint: 'The gap is 28. When her mother is 3 times as old, the gap is 2 units.', solution: ['Gap = 28 = 2 units, so Rosa will be 14.', '14 − 9 = <b>5</b> years from now.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'This year, the ages of Tomás and his sister add up to <b>20</b>. What will their ages add up to in <b>4 years</b>?',
      template: '{0}', blanks: [{ answer: 28 }],
      hint: 'Both of them get 4 years older.', solution: ['20 + 4 + 4 = <b>28</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Tiu Amaro is <b>4 times</b> as old as his son Loi. Tiu Amaro is <b>30</b> years older than Loi. How old is Loi?',
      template: '{0}', blanks: [{ answer: 10, unit: 'years' }],
      hint: 'The gap is 3 units.', solution: ['3 units = 30, so 1 unit = <b>10</b>.', 'Tiu Amaro: 40 ✓'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Anita\'s mother is <b>28</b> years older than Anita. This year their ages add up to <b>46</b>. How old is Anita?',
      art: bars([{ name: 'Anita', segs: [{ n: 4, text: '?' }] }, { name: 'Mother', segs: [{ n: 4, text: '?' }, { n: 7, text: '28', fill: '#ffb3a8' }] }], { u: 18, label: 'Anita\'s bar and her mother\'s bar, which is the same plus 28 more; together 46' }),
      template: '{0}', blanks: [{ answer: 9, unit: 'years' }],
      hint: 'Take away the 28 first, then share equally.', solution: ['46 − 28 = 18, shared by 2: Anita is <b>9</b>.', 'Mother: 37 ✓'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Avó Celeste is <b>59</b> and her grandson Edio is <b>9</b>. How many years ago was Avó Celeste <b>11 times</b> as old as Edio?',
      template: '{0} years ago', blanks: [{ answer: 4 }],
      hint: 'The gap of 50 is 10 units.', solution: ['10 units = 50, so Edio was 5.', '9 − 5 = <b>4</b> years ago (Avó Celeste was 55 = 11 × 5 ✓).'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'In <b>3 years</b>, Tia Manuela will be <b>3 times</b> as old as her daughter Bui. Their ages <b>now</b> add up to <b>42</b>. How old is Bui now?',
      template: '{0}', blanks: [{ answer: 9, unit: 'years' }],
      hint: 'In 3 years their ages add up to 42 + 6 = 48.', solution: ['In 3 years: total 48 = 4 units, so Bui will be 12.', 'Now: 12 − 3 = <b>9</b>. (Tia Manuela is 33; in 3 years 36 = 3 × 12 ✓)'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Juvinal says to his uncle: "When you were my age, I was <b>2</b>." His uncle answers: "When you are my age, I will be <b>44</b>." How old is Juvinal now?',
      template: '{0}', blanks: [{ answer: 16, unit: 'years' }],
      hint: 'From 2 to 44 is three equal gaps.', solution: ['44 − 2 = 42 = 3 gaps, so a gap is 14.', 'Juvinal: 2 + 14 = <b>16</b> (his uncle is 30).'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Mau, Joanico and Maria are cousins. Joanico is <b>2</b> years older than Mau, and Maria is <b>2</b> years older than Joanico. In <b>5 years</b>, their ages will add up to <b>45</b>. How old is Mau, the <b>youngest</b>, now?',
      template: '{0}', blanks: [{ answer: 8, unit: 'years' }],
      hint: 'Their ages now add up to 45 − 15.', solution: ['Now: 45 − 3 × 5 = 30.', 'Youngest + (youngest + 2) + (youngest + 4) = 30, so 3 × youngest = 24.', 'Mau, the youngest: <b>8</b> (8, 10, 12).'] },
  ],
  adult: '<b>Curriculum link:</b> an extra challenge that uses adding, subtracting, multiplying and dividing with a bar model; it builds the logical reasoning the national curriculum asks for. The key idea is the one thing that never changes: the age gap.<br><b>Common mistakes:</b> adding years to only one person; forgetting that a total of two ages grows by 2 each year.<br><b>Tip:</b> ask your child: how old was I when you were born? How old will you be when you are as old as I am now? Draw it on a line on the ground.',
};

// ---------- t20 · Repeating patterns ----------
const RYB = ['#f0523d', '#ffd27a', '#3fa7d6'];
const t20 = {
  id: 'p3t20',
  title: 'Repeating Patterns',
  intro: 'In a pattern that <b>repeats</b>, find one <b>group</b> (one full repeat). Then divide by the size of the group: the <b>remainder</b> tells you where you are inside the next group.',
  skills: ['Find one repeat', 'Divide and look at the remainder', 'Remainder 0 means the end of a group'],
  explore: {
    setup: 'In Lospalos, Rosa and her grandmother plan the stripes of a small tais. The colours go <b>red, yellow, blue, red, yellow, blue, …</b> What colour is the <b>50th</b> stripe?',
    art: () => repeat(RYB, 12, { mark: true, cloth: true, label: 'A small woven cloth with stripes repeating red, yellow, blue, and a dashed line after every group of 3' }),
    steps: [
      { who: 'aisyah', mood: 'think', text: 'Do I have to draw 50 stripes?' },
      { who: 'leo', mood: 'teach', text: 'No! The pattern repeats every <b>3</b> stripes. 50 ÷ 3 = 16 remainder <b>2</b>.' },
      { who: 'arjun', text: '16 full groups take us to stripe 48. The remainder 2 means 2 more stripes into the next group.' },
      { who: 'aisyah', mood: 'happy', text: 'The 2nd stripe of a group is <b>yellow</b>!' },
      { who: 'leo', mood: 'teach', text: 'Careful: if the remainder is <b>0</b>, you are at the <b>end</b> of a group. Stripe 48 is blue.' },
    ],
  },
  keys: [
    { title: 'One repeat', text: 'Count how many items before the pattern starts again.' },
    { title: 'Divide', text: 'Position ÷ group size = full groups, remainder.' },
    { title: 'Read the remainder', text: 'Remainder 1 is the first item of a group; remainder 0 is the last item.' },
    { title: 'Days of the week', text: 'Days repeat every 7: use the same trick for "what day will it be?"' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'For a village feast, small paper flags hang on a string: <b>red, white, red, white, …</b> What colour is the <b>15th</b> flag?',
      options: ['Red', 'White'], answer: [0],
      hint: '15 ÷ 2 = ? remainder ?', solution: ['15 ÷ 2 = 7 remainder 1.', 'Remainder 1: the first in the group, <b>red</b>.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'Bui makes a necklace. The beads repeat <b>red, yellow, blue</b>. What colour is the <b>30th</b> bead?',
      art: repeat(RYB, 9, { mark: true, label: 'Beads repeating red, yellow, blue' }),
      options: ['Red', 'Yellow', 'Blue'], answer: [2],
      hint: '30 ÷ 3 has remainder 0.', solution: ['30 ÷ 3 = 10 remainder 0.', 'Remainder 0: the last in a group, <b>blue</b>.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Today is <b>Monday</b>. Nino\'s cousin is getting married in <b>20 days</b>. What day of the week is the wedding?',
      options: ['Monday', 'Thursday', 'Saturday', 'Sunday'], answer: [3],
      hint: '20 = 2 weeks + ? days.', solution: ['20 ÷ 7 = 2 remainder 6.', 'Monday + 6 days = <b>Sunday</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'At dance practice, the pupils count their steps: <b>1, 2, 3, 4, 1, 2, 3, 4, …</b> What number do they say on the <b>43rd</b> step?',
      template: '{0}', blanks: [{ answer: 3 }],
      hint: '43 ÷ 4 = ? remainder ?', solution: ['43 ÷ 4 = 10 remainder 3.', 'The 3rd number of a group: <b>3</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'In the pattern <b>1, 2, 3, 4, 1, 2, 3, 4, …</b>, what is the <b>total</b> of the first <b>30</b> numbers?',
      template: '{0}', blanks: [{ answer: 73 }],
      hint: 'Each group of 4 adds up to 10.', solution: ['30 ÷ 4 = 7 groups remainder 2.', '7 × 10 + (1 + 2) = 70 + 3 = <b>73</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'In the school garden, a long row of plants goes <b>cabbage, cabbage, chilli, tomato</b>, then repeats. In the first <b>26</b> plants, how many are <b>cabbages</b>?',
      template: '{0} cabbages', blanks: [{ answer: 14 }],
      hint: 'Each group of 4 has 2 cabbages. What about the remainder?', solution: ['26 ÷ 4 = 6 groups remainder 2.', '6 × 2 = 12 cabbages, plus the 2 left over (both cabbages): <b>14</b>'] },
    { id: 'g', level: 3, type: 'mcq', prompt: '1 January is a <b>Thursday</b>. What day of the week is <b>1 March</b>? (It is not a leap year: February has 28 days.)',
      options: ['Wednesday', 'Thursday', 'Saturday', 'Sunday'], answer: [3],
      hint: 'From 1 January to 1 March is 31 + 28 days.', solution: ['31 + 28 = 59 days. 59 ÷ 7 = 8 remainder 3.', 'Thursday + 3 days = <b>Sunday</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'What is the <b>ones digit</b> of 2 × 2 × 2 × … × 2, with <b>21</b> twos?',
      template: '{0}', blanks: [{ answer: 2 }],
      hint: 'Ones digits of 2, 4, 8, 16, 32, 64, … repeat every 4.', solution: ['Ones digits: 2, 4, 8, 6, 2, 4, 8, 6, …', '21 ÷ 4 = 5 remainder 1: the first in the group, <b>2</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'The letters <b>L O S P A L O S</b> are written again and again: LOSPALOSLOSPALOS… What is the <b>100th</b> letter? Type it.',
      template: '{0}', blanks: [{ answer: 'P', kind: 'text', label: 'letter' }],
      hint: 'The group has 8 letters.', solution: ['100 ÷ 8 = 12 remainder 4.', 'Remainder 4 means the 4th letter of the group: <b>P</b>'] },
  ],
  adult: '<b>Curriculum link:</b> number patterns and division with a remainder; repeating patterns show what a remainder is really for. It builds the reasoning the national curriculum asks for in siklu 1. The question about ones digits (h) is an extra challenge.<br><b>Common mistakes:</b> reading remainder 0 as the first item; forgetting to count the leftover items in a total.<br><b>Tip:</b> lay a pattern on the table (stone, bean, bean, stone, bean, bean) and ask, "What is the 30th one?"',
};

// ---------- t21 · Gaps and intervals ----------
const t21 = {
  id: 'p3t21',
  title: 'Gaps and Intervals',
  intro: 'Posts in a fence, lamps along a road, strokes of a church bell: count the <b>gaps</b>, not just the things. In a line with things at <b>both ends</b>, there is <b>one more thing than gaps</b>. In a <b>ring</b>, things and gaps are equal.',
  skills: ['Things = gaps + 1 (both ends)', 'Things = gaps (a ring)', 'Climbs and bell strokes'],
  explore: {
    setup: 'A village puts up solar street lamps along one side of a <b>60 m</b> road between the church and the school. There is a lamp at <b>both ends</b>, and the lamps are <b>10 m</b> apart. How many lamps are there?',
    art: () => row(7, { gap: '10 m', label: '7 street lamps along a road with a 10 m gap between each pair' }),
    steps: [
      { who: 'arjun', mood: 'think', text: '60 ÷ 10 = 6. So 6 lamps?' },
      { who: 'leo', mood: 'teach', text: '60 ÷ 10 = 6 is the number of <b>gaps</b>. Look at the picture: 6 gaps need <b>7</b> lamps, because there is a lamp at both ends.' },
      { who: 'chloe', text: 'Lamps = gaps + 1 = <b>7</b>.' },
      { who: 'leo', mood: 'teach', text: 'If the road went round in a <b>circle</b> 60 m long, the last gap would end at the first lamp: 6 gaps, <b>6</b> lamps.' },
      { who: 'arjun', mood: 'happy', text: 'And if there were no lamps at the ends, there would be only 6 − 1 = 5 lamps.' },
    ],
  },
  keys: [
    { title: 'Count the gaps', text: 'Length ÷ gap = number of gaps.' },
    { title: 'Both ends', text: 'Things = gaps + 1.' },
    { title: 'A ring', text: 'Things = gaps.' },
    { title: 'Climbs and bell strokes', text: 'From step 1 to step 5 is 4 climbs. A bell that rings 4 times has 3 gaps between the rings.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Coconut palms stand along a <b>100 m</b> beach road, <b>20 m</b> apart, with a palm at both ends. How many palms are there?',
      art: row(6, { gap: '20 m', kind: 'palm', label: 'Coconut palms along a road, 20 m apart' }),
      template: '{0} palms', blanks: [{ answer: 6 }],
      hint: 'Gaps = 100 ÷ 20.', solution: ['5 gaps, so 5 + 1 = <b>6</b> palms.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Tiu Abílio, a carpenter, saws a long log into <b>5</b> pieces. Each cut takes <b>3 minutes</b>. How long does the sawing take altogether?',
      template: '{0} minutes', blanks: [{ answer: 12 }],
      hint: '5 pieces need how many cuts?', solution: ['5 pieces need 4 cuts.', '4 × 3 = <b>12 minutes</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'A family builds a round pen for its goats. It is <b>48 m</b> all the way round, with a post every <b>4 m</b>. How many posts are there?',
      template: '{0} posts', blanks: [{ answer: 12 }],
      hint: 'In a ring, things = gaps.', solution: ['48 ÷ 4 = 12 gaps = <b>12</b> posts.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'On a hillside near Baucau, rice fields rise one above the other like big steps. Nino climbs from <b>field 1</b> to <b>field 4</b> in <b>36 seconds</b>. All the climbs are the same. At the same speed, how long does he take from field 1 to <b>field 10</b>?',
      art: terraces(4),
      template: '{0} seconds', blanks: [{ answer: 108 }],
      hint: 'From field 1 to field 4 is 3 climbs.', solution: ['3 climbs take 36 s, so 1 climb takes 12 s.', 'Field 1 to field 10 is 9 climbs: 9 × 12 = <b>108 seconds</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A church bell rings <b>5</b> times at 5 o\'clock. From the first ring to the last takes <b>8 seconds</b>. How long does it take, from the first ring to the last, to ring <b>12</b> times at 12 o\'clock?',
      template: '{0} seconds', blanks: [{ answer: 22 }],
      hint: '5 rings have 4 gaps between them.', solution: ['4 gaps take 8 s, so 1 gap is 2 s.', '12 rings have 11 gaps: 11 × 2 = <b>22 seconds</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Pupils stand in one line for morning exercises, <b>2 m</b> apart. The line is <b>38 m</b> long from the first pupil to the last. How many pupils are in the line?',
      template: '{0} pupils', blanks: [{ answer: 20 }],
      hint: 'Gaps = 38 ÷ 2.', solution: ['19 gaps, so 19 + 1 = <b>20</b> pupils.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'The pupils plant papaya trees along <b>both sides</b> of a <b>90 m</b> path to the school. The trees are <b>9 m</b> apart, with trees at both ends of each side. How many trees do they plant altogether?',
      template: '{0} trees', blanks: [{ answer: 22 }],
      hint: 'One side first.', solution: ['One side: 90 ÷ 9 = 10 gaps, 11 trees.', 'Both sides: 2 × 11 = <b>22</b> trees'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'The fence of a square school garden has <b>5 posts on each side</b>, counting the corner posts. How many posts are there altogether?',
      template: '{0} posts', blanks: [{ answer: 16 }],
      hint: 'Each corner post belongs to two sides.', solution: ['4 × 5 = 20 counts each corner twice.', '20 − 4 = <b>16</b> posts', 'Or: round the square is a ring of 4 × 4 = 16 gaps.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Zélia walks past the lamp posts along the seafront in Dili. The posts are all the same distance apart. From the <b>1st</b> post to the <b>6th</b> post takes her <b>40 seconds</b>. At the same speed, how long does she take from the 1st post to the <b>15th</b>?',
      template: '{0} seconds', blanks: [{ answer: 112 }],
      hint: '1st to 6th is 5 gaps.', solution: ['5 gaps take 40 s, 1 gap takes 8 s.', '1st to 15th is 14 gaps: 14 × 8 = <b>112 seconds</b>'] },
  ],
  adult: '<b>Curriculum link:</b> multiplication and division with lengths and times; counting the gaps builds careful reasoning, which the national curriculum asks for. Farmers, builders and computer programmers all meet this "fence-post" problem.<br><b>Common mistakes:</b> answering with the number of gaps; counting corner posts twice; using 4 climbs from field 1 to field 4.<br><b>Tip:</b> try small cases first: push 2 sticks, then 3 sticks into the ground and count the gaps each time.',
};

export default { p3t17: t17, p3t18: t18, p3t19: t19, p3t20: t20, p3t21: t21 };
