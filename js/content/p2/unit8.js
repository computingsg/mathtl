// P2 Unit 8 · Draw a Diagram — original content, set in Timor-Leste.
// Topics: queue problems; sum and times; difference and times; Maths Story: crossing every bridge once;
// Maths in Life: how many times can you fold paper?
import { svg, T, INK } from './draw.js';

const COLS = ['#ffd27a', '#9fd8ff', '#ffb3a8', '#b8e6c4', '#d9ccff'];
// bar model: rows of { name, segs: [{ n, text, fill, dash }], right }, braces: { row, from, to, text, top }
export function bars(rows, { u = 22, braces = [], label = 'bar model', maxw = 440, nameW = 78, total = '' } = {}) {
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
  // total: words beside a bracket on the right that takes in every row
  let tx = 0;
  if (total) { const a = tops[0], b = tops[rows.length - 1] + rh, bx = maxX + 8; g += `<path d="M${bx} ${a} h7 V${b} h-7 M${bx + 7} ${(a + b) / 2} h7" fill="none" stroke="#f0523d" stroke-width="2"/>` + T(bx + 19, (a + b) / 2 + 5, total, { size: 13, anchor: 'start', fill: '#c23a26' }); tx = bx + 19 + total.length * 8; }
  const W = Math.max(maxX, tx, ...braces.map(b => x0 + b.to * u)) + 14, H = tops[rows.length - 1] + rh + 34;
  return svg(`0 0 ${W.toFixed(0)} ${H}`, g, label, `style="max-width:${Math.min(maxw, W).toFixed(0)}px"`);
}
const units = (n, fill) => Array.from({ length: n }, () => ({ n: 3, fill }));
// a queue of people: n figures with one highlighted (1-based from the front)
export function queue(n, { hl = [], label = '' } = {}) {
  const s = Math.min(30, 380 / n), W = n * s + 40;
  let g = T(14, 20, 'front', { size: 11, anchor: 'start', fill: '#4a5670' });
  for (let i = 0; i < n; i++) {
    const x = 20 + i * s + s / 2, on = hl.includes(i + 1);
    g += `<circle cx="${x}" cy="34" r="${s * 0.22}" fill="#b87d54" stroke="${INK}" stroke-width="1.4"/><path d="M${x - s * 0.22} 33 a${s * 0.22} ${s * 0.22} 0 0 1 ${s * 0.44} 0z" fill="#1c1512"/><rect x="${x - s * 0.25}" y="${34 + s * 0.24}" width="${s * 0.5}" height="${s * 0.7}" rx="4" fill="${on ? '#f0523d' : '#9fd8ff'}" stroke="${INK}" stroke-width="1.4"/>`;
  }
  return svg(`0 0 ${W} ${40 + s}`, g, label || `A queue of ${n} people`, `style="max-width:${Math.min(W, 420)}px"`);
}
// islands and bridges graph: nodes {id: [x,y,label]}, edges [[a,b,bend]]
export function bridges(nodes, edges, { label = '', w = 320, h = 200 } = {}) {
  let g = `<rect x="0" y="0" width="${w}" height="${h}" rx="14" fill="#cdeffd"/>`;
  edges.forEach(([a, b, bend = 0]) => {
    const [x1, y1] = nodes[a], [x2, y2] = nodes[b];
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy);
    const cx = mx - (dy / L) * bend, cy = my + (dx / L) * bend;
    g += `<path d="M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}" fill="none" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/><path d="M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}" fill="none" stroke="#e7b57a" stroke-width="3" stroke-linecap="round"/>`;
  });
  Object.entries(nodes).forEach(([k, [x, y, name]]) => {
    g += `<ellipse cx="${x}" cy="${y}" rx="26" ry="18" fill="#b8e6c4" stroke="${INK}" stroke-width="2"/>` + T(x, y + 5, name || k, { size: 14 });
  });
  return svg(`0 0 ${w} ${h}`, g, label, `style="max-width:${w}px"`);
}
// the seven-bridge river map: North and South banks, the Isle in the middle, East between two arms of the river
// closed: true puts a red cross on one of the two bridges between North and the Isle
function riverMap({ closed = false, label = '' } = {}) {
  const land = d => `<path d="${d}" fill="#b8e6c4" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`;
  let g = `<defs><clipPath id="rm${closed ? 'c' : 'o'}"><rect width="360" height="240" rx="14"/></clipPath></defs><g clip-path="url(#rm${closed ? 'c' : 'o'})"><rect width="360" height="240" fill="#8fd3f0"/>`;
  g += land('M-4 -4 H364 V56 q-60 10 -120 0 q-60 -10 -120 2 q-60 8 -128 -4z') + land('M-4 244 H364 V184 q-60 -10 -120 0 q-60 10 -120 -2 q-60 -8 -128 4z');
  g += land('M52 120 q6 -28 66 -28 q62 0 66 28 q-4 28 -66 28 q-60 0 -66 -28z') + land('M364 88 H284 q-34 8 -34 32 q0 24 34 32 H364z');
  const br = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${INK}" stroke-width="17"/><path d="M${x1} ${y1} L${x2} ${y2}" stroke="#e7b57a" stroke-width="12.5"/><path d="M${x1} ${y1} L${x2} ${y2}" stroke="#8a5a2b" stroke-width="12.5" stroke-dasharray="1.6 5"/>`;
  g += br(92, 48, 92, 102) + br(144, 48, 144, 102) + br(92, 138, 92, 192) + br(144, 138, 144, 192) + br(176, 120, 258, 120) + br(308, 48, 308, 96) + br(308, 144, 308, 192);
  if (closed) g += `<path d="M80 62 l24 24 m0 -24 l-24 24" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="M80 62 l24 24 m0 -24 l-24 24" stroke="#d7263d" stroke-width="5" stroke-linecap="round"/>`;
  g += T(218, 32, 'North') + T(218, 220, 'South') + T(118, 125, 'Isle') + T(312, 125, 'East') + '</g>';
  return svg('0 0 360 240', g, label, 'style="max-width:400px"');
}
// a sheet of paper folded in half again and again: size after each fold (always across the longer side) and number of layers
function folds(n, { label = '' } = {}) {
  let w = 64, h = 88, x = 10, g = '';
  for (let k = 0; k <= n; k++) {
    const y = 104 - h, cw = Math.max(w, 50), px = x + (cw - w) / 2;
    g += `<rect x="${px}" y="${y}" width="${w}" height="${h}" fill="${COLS[k % 5]}" stroke="${INK}" stroke-width="2"/>`;
    if (k < n) g += h >= w ? `<path d="M${px} ${y + h / 2} h${w}" stroke="#f0523d" stroke-width="2" stroke-dasharray="4 3"/>` : `<path d="M${px + w / 2} ${y} v${h}" stroke="#f0523d" stroke-width="2" stroke-dasharray="4 3"/>`;
    g += T(x + cw / 2, 126, String(2 ** k), { size: 18, font: 'Lilita One, sans-serif' });
    x += cw + 14; if (h >= w) h /= 2; else w /= 2;
  }
  return svg(`0 0 ${x - 4} 134`, g, label, `style="max-width:${x}px"`);
}
// ---------- t20 · Queue problems ----------
const t20 = {
  id: 'p2t20',
  title: 'Queue Problems',
  intro: 'In a queue, being <b>5th from the front</b> means 4 people are in front of you. To count everyone, add the people in front, the people behind, and <b>yourself</b>. Drawing the queue stops you from counting someone twice or not at all.',
  skills: ['Draw the queue', 'Count yourself once', 'From the front and from the back'],
  explore: {
    setup: 'It is time for the school meal. Pupils line up with their plates and wait their turn. Zélia is <b>6th from the front</b> and <b>4th from the back</b>. How many pupils are in the queue?',
    art: () => queue(9, { hl: [6], label: 'A queue of 9 pupils; the 6th from the front, who is also 4th from the back, is highlighted' }),
    steps: [
      { who: 'arjun', mood: 'think', text: '6 + 4 = 10 pupils?' },
      { who: 'leo', mood: 'teach', text: 'Let\'s draw it. 6th from the front: 5 people in front of Zélia. 4th from the back: 3 people behind her.' },
      { who: 'aisyah', text: '5 in front + Zélia + 3 behind = 5 + 1 + 3 = <b>9</b>.' },
      { who: 'leo', mood: 'teach', text: 'When you add 6 + 4, Zélia is counted <b>twice</b>. So it\'s 6 + 4 − 1 = <b>9</b>.' },
      { who: 'chloe', mood: 'happy', text: 'Ah, I was in both counts. Count me only once, please!' },
    ],
  },
  keys: [
    { title: 'People in front', text: '5th from the front: 4 people in front.' },
    { title: 'Total', text: 'Front position + back position − 1 = total.' },
    { title: 'Between two people', text: 'Between the 3rd and the 8th: 8 − 3 − 1 = 4 people.' },
    { title: 'Draw it', text: 'A quick row of circles makes these questions easy.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Nino queues for a ferry ticket to Atauro. He is <b>7th</b> from the front. How many people are in front of him?',
      template: '{0}', blanks: [{ answer: 6 }], hint: 'Don\'t count Nino himself.', solution: ['7 − 1 = <b>6</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Rosa waits at the village tap with her water can. There are <b>4</b> people in front of her and <b>5</b> people behind her. How many people are in the queue?',
      template: '{0}', blanks: [{ answer: 10 }], hint: 'Remember to count Rosa.', solution: ['4 + 1 + 5 = <b>10</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Pupils queue to wash their hands. Tomás is <b>3rd</b> from the front and <b>3rd</b> from the back. How many pupils are in the queue?',
      art: queue(5, { hl: [3], label: 'A queue of 5 pupils with the 3rd one highlighted' }), template: '{0}', blanks: [{ answer: 5 }], hint: '3 + 3 − 1.', solution: ['3 + 3 − 1 = <b>5</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: '<b>12</b> children line up to jump over the long skipping rope. Zélia is <b>5th</b> from the front. What is her position from the back?',
      template: '{0}th from the back', blanks: [{ answer: 8 }], hint: 'Front position + back position − 1 = 12.', solution: ['5 + back − 1 = 12, so back = <b>8</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Microlets wait in a line for passengers. How many microlets are between the <b>4th</b> one and the <b>10th</b> one?',
      template: '{0}', blanks: [{ answer: 5 }], hint: 'Count the 5th, 6th, … 9th.', solution: ['10 − 4 − 1 = <b>5</b> microlets (the 5th to the 9th).'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Children stand side by side in one line to dance tebe-tebe. Counting from the left, Nino is <b>8th</b>. Counting from the right, Rosa is <b>8th</b>. There are <b>3</b> children between them, and Nino is to the left of Rosa. How many children are in the line?',
      template: '{0}', blanks: [{ answer: 19 }], hint: 'Draw it: 7 children, Nino, 3 children, Rosa, 7 children.', solution: ['7 + 1 + 3 + 1 + 7 = <b>19</b> children.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'For the next dance, a new line forms. Counting from the left, Nino is <b>8th</b>. Counting from the right, Rosa is <b>8th</b>. There are <b>3</b> children between them, but this time Rosa is to the <b>left</b> of Nino. How many children are in the line?',
      template: '{0}', blanks: [{ answer: 11 }], hint: 'Now the two counts overlap. Find Rosa\'s place from the left first.', solution: ['Nino is 8th from the left. Rosa is to his left with 3 children between them, so she is 8 − 4 = 4th from the left.', 'Rosa is 4th from the left and 8th from the right: 4 + 8 − 1 = <b>11</b> children.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'At the Monday flag-raising, pupils stand in <b>5</b> rows, with the same number in each row. Tomás is <b>3rd</b> from the left and <b>4th</b> from the right in his row. How many pupils are there altogether?',
      template: '{0}', blanks: [{ answer: 30 }], hint: 'First find how many are in one row.', solution: ['One row: 3 + 4 − 1 = 6 pupils.', '5 rows: 5 × 6 = <b>30</b> pupils.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: '<b>15</b> pupils walk in a line in the 30 August parade. Every 3rd pupil (the 3rd, 6th, 9th, …) carries a flag. How many flags are there?',
      art: queue(15, { hl: [3, 6, 9, 12, 15], label: 'A line of 15 pupils with every 3rd pupil highlighted' }),
      template: '{0}', blanks: [{ answer: 5 }], hint: '3, 6, 9, 12, 15.', solution: ['15 ÷ 3 = <b>5</b> flags.'] },
  ],
  adult: '<b>Curriculum link:</b> number: ordinal numbers (1st, 2nd, 3rd …) and small sums. It builds the logical reasoning the national curriculum asks for in siklu 1, with the strategy "draw a diagram".<br><b>Common mistakes:</b> adding the two positions without taking away the person counted twice; counting the end people when the question says "between".<br><b>Tip:</b> line up stones or bottle tops, choose one to be Zélia, and act the questions out.',
};

// ---------- t21 · Sum and times ----------
const t21 = {
  id: 'p2t21',
  title: 'Sum and Times',
  intro: 'If one amount is <b>a few times</b> another, draw the smaller amount as <b>1 unit</b> and the bigger one as several units. The <b>total</b> (sum) is then a number of equal units. Find 1 unit first: <b>1 unit = total ÷ number of units</b>.',
  skills: ['Draw 1 unit', 'Count the units', 'Total ÷ units = 1 unit'],
  explore: {
    setup: 'Tomás and Rosa collect tamarind seeds to use as counters at school. They have <b>24</b> seeds altogether. Tomás has <b>3 times</b> as many as Rosa. How many seeds does each of them have?',
    art: () => bars([{ name: 'Rosa', segs: units(1) }, { name: 'Tomás', segs: units(3) }], { total: '24 altogether', label: 'Bar model: Rosa has 1 unit, Tomás has 3 units; together they have 24' }),
    steps: [
      { who: 'aisyah', mood: 'think', text: 'Tomás has more, but how much more?' },
      { who: 'leo', mood: 'teach', text: 'Draw Rosa\'s seeds as <b>1 unit</b>. Tomás has 3 times as many, so he has <b>3 units</b>.' },
      { who: 'chloe', text: 'Altogether that\'s 1 + 3 = <b>4 units</b>, and 4 units = 24.' },
      { who: 'leo', mood: 'teach', text: '1 unit = 24 ÷ 4 = <b>6</b>. So Rosa has 6 seeds and Tomás has 3 × 6 = <b>18</b>.' },
      { who: 'arjun', mood: 'happy', text: 'Check: 6 + 18 = 24 ✓ and 18 is 3 times 6 ✓' },
    ],
  },
  keys: [
    { title: '1 unit', text: 'The smaller amount is 1 unit.' },
    { title: 'Times', text: '"3 times as many" means 3 units.' },
    { title: 'Units altogether', text: 'Add the units: 1 + 3 = 4 units.' },
    { title: 'Find 1 unit', text: 'Total ÷ units = 1 unit. Then multiply for the bigger amount.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Zélia and Nino have <b>15</b> marbles altogether. Nino has <b>2 times</b> as many as Zélia. How many does Zélia have?',
      art: bars([{ name: 'Zélia', segs: units(1) }, { name: 'Nino', segs: units(2) }], { total: '15 altogether', label: 'Zélia 1 unit, Nino 2 units, 15 altogether' }),
      template: '{0}', blanks: [{ answer: 5 }], hint: '3 units = 15.', solution: ['1 unit = 15 ÷ 3 = <b>5</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Rosa\'s grandmother plans two stripes for a tais, a red one and a black one. Side by side, they are <b>20 cm</b> wide altogether. The black stripe is <b>4 times</b> as wide as the red one. How wide is the black stripe?',
      template: '{0} cm', blanks: [{ answer: 16 }], hint: '5 units = 20 cm.', solution: ['1 unit = 20 ÷ 5 = 4 cm.', 'Black = 4 × 4 = <b>16 cm</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Lurdes\'s family in Manatuto keeps <b>30</b> chickens and ducks. There are <b>5 times</b> as many chickens as ducks. How many ducks are there?',
      template: '{0}', blanks: [{ answer: 5 }], hint: '6 units = 30.', solution: ['1 unit = 30 ÷ 6 = <b>5</b> ducks.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Rosa and her mother pick <b>40</b> mangoes altogether. Her mother picks <b>3 times</b> as many as Rosa. How many <b>more</b> does her mother pick than Rosa?',
      template: '{0}', blanks: [{ answer: 20 }], hint: '4 units = 40. The difference is 2 units.', solution: ['1 unit = 40 ÷ 4 = 10.', 'Mother has 2 units more: 2 × 10 = <b>20</b> more.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'At Taibesi market, a school bag and a cap cost <b>$15</b> together. The bag costs <b>2 times</b> as much as the cap. How much does the bag cost?',
      template: '${0}', blanks: [{ answer: 10 }], hint: '3 units = $15.', solution: ['1 unit = $15 ÷ 3 = $5. Bag = 2 × $5 = <b>$10</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: '<b>80</b> pupils clean the beach in three groups. Group A and Group B have the <b>same</b> number of pupils, and Group C has <b>2 times</b> as many as Group A. How many pupils are in Group C?',
      art: bars([{ name: 'Group A', segs: units(1) }, { name: 'Group B', segs: units(1) }, { name: 'Group C', segs: units(2) }], { total: '80 altogether', label: 'Group A 1 unit, Group B 1 unit, Group C 2 units; together they have 80' }),
      template: '{0}', blanks: [{ answer: 40 }], hint: '1 + 1 + 2 = 4 units.', solution: ['4 units = 80, so 1 unit = 20.', 'Group C = 2 × 20 = <b>40</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Nino saves 25-centavo coins. His sister has <b>4 times</b> as many coins as he has. If his sister gives him <b>6</b> of her coins, they will have the <b>same</b> number. How many coins does Nino have now?',
      template: '{0}', blanks: [{ answer: 4 }], hint: 'The difference is 3 units. Giving 6 coins makes them equal, so the difference is 12.', solution: ['Difference = 4 units − 1 unit = 3 units.', 'Giving 6 makes them equal, so the difference was 6 + 6 = 12.', '3 units = 12, so 1 unit = <b>4</b>. Check: 4 and 16; after giving 6: 10 and 10 ✓'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'At the fish stall in Baucau, one big fish and one bundle of small fish cost <b>$8</b> together. The big fish costs <b>3 times</b> as much as the bundle. Tia Olinda buys <b>2</b> of the big fish. How much does she pay?',
      template: '${0}', blanks: [{ answer: 12 }], hint: 'Find the cost of one big fish first.', solution: ['4 units = $8, so 1 unit = $2.', 'One big fish = 3 × $2 = $6. Two big fish: <b>$12</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Tomás\'s father is <b>4 times</b> as old as Tomás. Their ages add up to <b>40</b>. How old will Tomás be in <b>5</b> years?',
      template: '{0}', blanks: [{ answer: 13, unit: 'years' }], hint: '5 units = 40.', solution: ['1 unit = 8, so Tomás is 8 now.', 'In 5 years: 8 + 5 = <b>13</b>.'] },
  ],
  adult: '<b>Curriculum link:</b> number and calculation: "times as many" with multiplication and division, drawn as a bar model. It builds the problem-solving the national curriculum asks for in siklu 1, and prepares for ratio in siklu 2.<br><b>Common mistakes:</b> dividing the total by the "times" number (24 ÷ 3) instead of by the number of units altogether (24 ÷ 4).<br><b>Tip:</b> put 24 beans on the table and share them into 4 equal heaps: 1 heap for Rosa, 3 heaps for Tomás. Then draw the bars.',
};

// ---------- t22 · Difference and times ----------
const t22 = {
  id: 'p2t22',
  title: 'Difference and Times',
  intro: 'If one amount is a few times another and you know the <b>difference</b>, draw units again. Bigger − smaller is a number of units: for "3 times", the difference is <b>3 − 1 = 2 units</b>. Find 1 unit: <b>difference ÷ (times − 1)</b>.',
  skills: ['Draw units', 'Difference in units', 'Difference ÷ units = 1 unit'],
  explore: {
    setup: 'The class has a reading corner. This term Zélia has read <b>4 times</b> as many books as Nino. She has read <b>9 more</b> than he has. How many books has each of them read?',
    art: () => bars([{ name: 'Nino', segs: units(1) }, { name: 'Zélia', segs: units(4) }], { braces: [{ row: 1, from: 3, to: 12, text: '9 more' }], label: 'Bar model: Nino 1 unit, Zélia 4 units; the extra 3 units are 9' }),
    steps: [
      { who: 'weiming', mood: 'think', text: 'I don\'t know the total this time. I only know the difference.' },
      { who: 'leo', mood: 'teach', text: 'Draw it the same way: Nino 1 unit, Zélia 4 units. Zélia\'s extra part is <b>3 units</b>.' },
      { who: 'aisyah', text: 'And her extra part is 9 books. So 3 units = 9, and 1 unit = <b>3</b>.' },
      { who: 'leo', mood: 'teach', text: 'Nino has read <b>3</b> books and Zélia has read 4 × 3 = <b>12</b>.' },
      { who: 'chloe', mood: 'happy', text: 'Check: 12 − 3 = 9 ✓ Nino, I\'ll show you my favourite one!' },
    ],
  },
  keys: [
    { title: 'Same drawing', text: 'Smaller amount 1 unit, bigger amount several units.' },
    { title: 'Difference', text: '"4 times as many" gives a difference of 3 units.' },
    { title: 'Find 1 unit', text: 'Difference ÷ (times − 1) = 1 unit.' },
    { title: 'Check', text: 'Subtract your two answers. Do you get the difference?' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A watermelon is <b>2 times</b> as heavy as a papaya. It is <b>3 kg</b> heavier. How heavy is the papaya?',
      art: bars([{ name: 'papaya', segs: units(1) }, { name: 'watermelon', segs: units(2) }], { nameW: 92, braces: [{ row: 1, from: 3, to: 6, text: '3 kg more' }], label: 'Papaya 1 unit, watermelon 2 units; the extra unit is 3 kg' }),
      template: '{0} kg', blanks: [{ answer: 3 }], hint: 'The difference is 1 unit.', solution: ['2 − 1 = 1 unit = 3 kg. The papaya is <b>3 kg</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'During the coffee harvest, Tomás\'s father fills <b>4 times</b> as many baskets as Tomás. He fills <b>15</b> more baskets than Tomás. How many baskets does Tomás fill?',
      template: '{0}', blanks: [{ answer: 5 }], hint: 'The difference is 3 units.', solution: ['3 units = 15, so 1 unit = <b>5</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'A coconut palm is <b>5 times</b> as tall as a young banana plant. It is <b>8 m</b> taller. How tall is the palm?',
      template: '{0} m', blanks: [{ answer: 10 }], hint: '4 units = 8 m.', solution: ['1 unit = 2 m.', 'The palm = 5 × 2 = <b>10 m</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A children\'s choir practises for Christmas. It has <b>3 times</b> as many girls as boys. There are <b>16</b> more girls than boys. How many children are in the choir?',
      template: '{0}', blanks: [{ answer: 32 }], hint: '2 units = 16. The choir has 4 units.', solution: ['1 unit = 8.', 'Choir = 4 units = <b>32</b> children.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Zélia\'s mother is <b>4 times</b> as old as Zélia. She is <b>24</b> years older than Zélia. How old is Zélia\'s mother?',
      template: '{0}', blanks: [{ answer: 32, unit: 'years' }], hint: '3 units = 24.', solution: ['1 unit = 8 (Zélia\'s age).', 'Her mother = 4 × 8 = <b>32</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'At a market stall, a pair of sandals costs <b>3 times</b> as much as a hat. The sandals cost <b>$4</b> more than the hat. How much do they cost together?',
      template: '${0}', blanks: [{ answer: 8 }], hint: '2 units = $4.', solution: ['1 unit = $2 (the hat). The sandals are $6.', 'Together: $2 + $6 = <b>$8</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Zélia\'s family has two baskets of eggs to sell at the kiosk. Basket A has <b>2 times</b> as many eggs as Basket B. After <b>10</b> eggs are moved from A to B, the baskets have the <b>same</b> number. How many eggs were in Basket A at first?',
      template: '{0}', blanks: [{ answer: 40 }], hint: 'Moving 10 makes them equal, so the difference was 20.', solution: ['Difference = 10 + 10 = 20 = 1 unit (2 units − 1 unit).', 'Basket A = 2 × 20 = <b>40</b>. Check: 40 and 20; after moving 10: 30 and 30 ✓'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Two aunts are in the same women\'s savings group. Tia Delfina has saved <b>5 times</b> as much as Tia Ermelinda. If Tia Delfina takes out <b>$12</b>, they will have the same amount. How much has Tia Ermelinda saved?',
      template: '${0}', blanks: [{ answer: 3 }], hint: 'The difference is $12 = 4 units.', solution: ['4 units = $12, so 1 unit = <b>$3</b>. Check: $15 − $12 = $3 ✓'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Rosa has red and blue beads for a necklace. There are <b>3 times</b> as many red beads as blue beads. After she adds <b>6</b> blue beads, there are <b>10</b> more red beads than blue beads. How many red beads are there?',
      template: '{0}', blanks: [{ answer: 24 }], hint: 'Before adding, the difference was 10 + 6 = 16.', solution: ['Before: difference = 16 = 2 units, so 1 unit = 8 blue beads.', 'Red = 3 × 8 = <b>24</b>. Check: blue becomes 14, and 24 − 14 = 10 ✓'] },
  ],
  adult: '<b>Curriculum link:</b> number and calculation: comparing with "more than" and "times as many", drawn as a bar model. The harder questions are an extra challenge. It builds the problem-solving asked for in siklu 1 and prepares for ratio in siklu 2.<br><b>Common mistakes:</b> dividing the difference by the "times" number (12 ÷ 3) instead of by times − 1 (12 ÷ 2).<br><b>Tip:</b> lay beans in two rows, 1 group and 4 groups of the same size. Cover the part that matches: what is left is the difference.',
};

// ---------- S3 · Maths Story: crossing every bridge once ----------
const S3 = {
  id: 'p2S3',
  title: 'Crossing Every Bridge Once',
  intro: 'About 300 years ago there was a city in Europe called <b>Königsberg</b>. A river ran through it, and <b>seven bridges</b> joined its parts. People tried to take a walk that crosses every bridge exactly <b>once</b>. Nobody could. The mathematician <b>Leonhard Euler</b> showed why: count how many bridges touch each piece of land. If <b>more than two</b> pieces of land have an <b>odd</b> number of bridges, the walk is impossible.',
  skills: ['Count bridges at each place', 'Odd and even', 'Plan a route'],
  explore: {
    setup: 'Tomás draws a map of a river. The place is not real: he made it up. It has four pieces of land, North, South, the Isle and East, joined by <b>7</b> bridges in the same way as in old Königsberg. Can you walk across every bridge exactly once? (No swimming, and no boat!)',
    art: () => riverMap({ label: 'A map with four pieces of land: North, South, the Isle and East. North and the Isle are joined by 2 bridges, South and the Isle by 2 bridges, and East is joined to the Isle, North and South by 1 bridge each.' }),
    steps: [
      { who: 'arjun', mood: 'think', text: 'I tried three times with my finger, and I always missed a bridge!' },
      { who: 'leo', mood: 'teach', text: 'Count the bridges at each place. The Isle has <b>5</b>. North has <b>3</b>, South has <b>3</b> and East has <b>3</b>.' },
      { who: 'chloe', text: 'They are all odd!' },
      { who: 'leo', mood: 'teach', text: 'Every time you walk <b>through</b> a place, you use 2 bridges: one in, one out. So only the <b>start</b> and the <b>end</b> can have an odd number. Here 4 places are odd, so it\'s <b>impossible</b>.' },
      { who: 'aisyah', mood: 'happy', text: 'Euler explained this in 1736, and it still works on Tomás\'s map!' },
    ],
  },
  keys: [
    { title: 'Count at each place', text: 'Count the bridges touching each piece of land.' },
    { title: 'All even', text: 'You can start anywhere and come back to the start.' },
    { title: 'Exactly two odd', text: 'Start at one odd place and finish at the other.' },
    { title: 'More than two odd', text: 'The walk is impossible.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'On Tomás\'s map, how many bridges touch the Isle?',
      template: '{0}', blanks: [{ answer: 5 }], hint: '2 to North, 2 to South, 1 to East.', solution: ['2 + 2 + 1 = <b>5</b>.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'In a flooded rice field there are three dry places, A, B and C. Bamboo bridges join them in a triangle: one bridge A–B, one bridge B–C and one bridge C–A. Can you cross every bridge exactly once?',
      art: bridges({ A: [70, 150, 'A'], B: [250, 150, 'B'], C: [160, 40, 'C'] }, [['A', 'B'], ['B', 'C'], ['C', 'A']], { label: 'Three dry places, A, B and C, joined in a triangle by three bridges' }),
      options: ['Yes', 'No'], answer: 0, hint: 'Each place has 2 bridges.', solution: ['All three have an even number (2), so <b>yes</b>: A → B → C → A.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'A walk goes <b>through</b> a place (in and out) 3 times. How many bridges at that place does it use?',
      template: '{0}', blanks: [{ answer: 6 }], hint: 'Each time through uses 2 bridges.', solution: ['3 × 2 = <b>6</b> bridges.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'A flood breaks one of the two bridges between North and the Isle on Tomás\'s map, so it is closed. Can you now cross every <b>open</b> bridge exactly once?',
      art: riverMap({ closed: true, label: 'The same map with one of the two bridges between North and the Isle closed by a red cross. Six bridges are open.' }),
      options: ['Yes', 'No'], answer: 0,
      hint: 'Count again: North and the Isle each lose one bridge.', solution: ['Now North has 2, the Isle has 4, South has 3 and East has 3.', 'Only two places are odd (South and East), so <b>yes</b>: start at South and finish at East (or the other way).'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'In question 4, the walk must start at one odd place and end at the other. If it starts at South, where must it end?',
      template: '{0}', blanks: [{ answer: ['east', 'leste', 'lorosa\'e', 'lorosae'], kind: 'text' }], hint: 'The two odd places are South and East.', solution: ['It must end at <b>East</b>.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Four islands each have exactly <b>2</b> bridges. Which is true?',
      options: ['You can cross every bridge once and end where you started.', 'You must start and end at different islands.', 'It is impossible.'], answer: 0,
      hint: 'All the numbers are even.', solution: ['All even: you can start anywhere and <b>come back to the start</b> (if every island is joined up).'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'On Tomás\'s first map, with all 7 bridges open, the walk is impossible. He may draw <b>new</b> bridges. What is the <b>smallest</b> number of new bridges that makes the walk possible?',
      template: '{0}', blanks: [{ answer: 1 }], hint: 'A new bridge changes two places from odd to even.', solution: ['4 places are odd. One new bridge (for example, between North and South) makes both of them even.', 'Then only 2 odd places are left, so the walk is possible: <b>1</b> new bridge.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A map has <b>5</b> places. The numbers of bridges at them are 2, 4, 3, 3 and 2. How many places could the walk <b>start</b> from, if it must cross every bridge exactly once?',
      template: '{0}', blanks: [{ answer: 2 }], hint: 'With exactly two odd places, you must start at one of them.', solution: ['Only the two places with 3 bridges are odd.', 'The walk must start at one of them: <b>2</b> places.'] },
    { id: 'i', level: 3, type: 'mcq', prompt: 'Can a map have exactly <b>one</b> place with an odd number of bridges?',
      options: ['Yes', 'No'], answer: 1,
      hint: 'Every bridge has two ends. Add up all the numbers of bridges at all the places.', solution: ['Every bridge is counted twice (once at each end), so the total is even.', 'If only one number were odd, the total would be odd. So <b>no</b>.'] },
  ],
  adult: '<b>Curriculum link:</b> an extra challenge that goes beyond what most Grade 2 classes do. It needs only odd and even numbers (Topic 1), and builds the logical reasoning asked for in siklu 1.<br><b>Where the idea comes from:</b> Leonhard Euler solved the Seven Bridges of Königsberg problem in 1736; it is often called the start of graph theory. Königsberg is now Kaliningrad, in Russia. Tomás\'s river map is invented.<br><b>Common mistakes:</b> trying random routes instead of counting; thinking it depends on the shape of the land.<br><b>Tip:</b> draw the places as dots in the sand and the bridges as lines. Trace them with a finger without lifting it.',
};

// ---------- L5 · Maths in Life: how many times can you fold paper? ----------
const L5 = {
  id: 'p2L5',
  title: 'How Many Times Can You Fold Paper?',
  intro: 'Fold a sheet of paper in half and it is <b>2</b> layers thick. Fold again: <b>4</b>. Then <b>8</b>, <b>16</b>, <b>32</b>… The thickness <b>doubles</b> every time, so it grows very fast. Most people cannot fold a normal sheet more than about <b>7</b> times!',
  skills: ['Doubling', 'Count the folds', 'Very fast growth'],
  explore: {
    setup: 'Nino and Zélia take turns folding a big sheet of old newspaper in half. After each fold they count the layers. It gets harder each time, but they keep trying. How many layers are there after <b>5</b> folds?',
    steps: [
      { who: 'weiming', text: 'One fold: 2 layers. Two folds: 4 layers.' },
      { who: 'leo', mood: 'teach', text: 'Each fold puts one half on top of the other, so the layers <b>double</b>: 2, 4, 8, 16, <b>32</b>.',
        art: () => folds(5, { label: 'A sheet of paper folded in half 5 times. It gets smaller each time and has 1, 2, 4, 8, 16 and then 32 layers.' }) },
      { who: 'chloe', mood: 'think', text: 'After 6 folds it would be 64 layers, and after 7 folds 128! It\'s getting really hard to fold.' },
      { who: 'leo', mood: 'teach', text: 'And each fold also makes the paper <b>half</b> as big, so it is small and thick. That is why it gets so hard.' },
      { who: 'arjun', mood: 'happy', text: 'In 2002, a student folded a very long, thin strip of paper <b>12</b> times!' },
    ],
  },
  keys: [
    { title: 'Doubling', text: 'Layers after each fold: 2, 4, 8, 16, 32, 64, 128, …' },
    { title: 'Halving', text: 'The folded paper gets half as big each time.' },
    { title: 'Fast growth', text: 'Doubling grows faster than adding the same number each time.' },
    { title: 'Count folds', text: 'To reach 64 layers you need 6 folds.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How many layers after <b>3</b> folds?',
      template: '{0}', blanks: [{ answer: 8 }], hint: '2, 4, …', solution: ['2 → 4 → <b>8</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'How many layers after <b>6</b> folds?',
      template: '{0}', blanks: [{ answer: 64 }], hint: 'Double 32.', solution: ['2, 4, 8, 16, 32, <b>64</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'How many folds give <b>16</b> layers?',
      template: '{0} folds', blanks: [{ answer: 4 }], hint: '2, 4, 8, 16.', solution: ['<b>4</b> folds.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'A stack of <b>10</b> sheets of paper is <b>1 mm</b> thick. A single sheet is folded <b>7</b> times. How many layers is that, and is the folded paper thicker or thinner than <b>1 cm</b> (10 mm)?',
      options: ['14 layers, thinner than 1 cm', '64 layers, thinner than 1 cm', '128 layers, thicker than 1 cm'], answer: 2, hint: 'Double 7 times to count the layers. Then use 10 layers = 1 mm.', solution: ['7 folds: <b>128</b> layers.', '128 layers is about 13 mm: thicker than 1 cm!'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Good news: there will be a football match on Saturday! At first <b>1</b> person knows. Each hour, everyone who knows tells <b>one</b> new person. How many people know after <b>5</b> hours?',
      template: '{0} people', blanks: [{ answer: 32 }], hint: 'The number of people doubles each hour.', solution: ['1 → 2 → 4 → 8 → 16 → <b>32</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'What is the smallest number of folds that makes <b>more than 100</b> layers?',
      template: '{0} folds', blanks: [{ answer: 7 }], hint: '2, 4, 8, 16, 32, 64, …', solution: ['6 folds give 64, which is not enough.', '7 folds give 128: <b>7</b> folds.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Which is bigger: <b>doubling</b> 1 six times (1 → 2 → 4 → …), or <b>adding 10</b> to 1 six times (1 → 11 → 21 → …)? Give the bigger answer.',
      template: '{0}', blanks: [{ answer: 64 }], hint: 'Doubling: 2, 4, 8, 16, 32, 64. Adding 10: 11, 21, 31, 41, 51, 61.', solution: ['Doubling six times gives 64; adding 10 six times gives 61.', 'The bigger answer is <b>64</b>, and doubling pulls further ahead after that.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A square of paper is <b>32 cm</b> wide. Nino folds it in half again and again, always across the longer side. After <b>4</b> folds, what are the length and width of the folded paper?',
      template: '{0} cm by {1} cm', blanks: [{ answer: 8, label: 'length' }, { answer: 8, label: 'width' }],
      hint: 'Each fold halves the longer side: 32 × 32 → 32 × 16 → …', solution: ['32 × 32 → 32 × 16 → 16 × 16 → 16 × 8 → 8 × 8.', 'After 4 folds: <b>8 cm by 8 cm</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'In a puzzle, a patch of water lilies doubles in size every day. On day <b>10</b> it covers the whole pond. On which day did it cover <b>a quarter</b> of the pond?',
      template: 'day {0}', blanks: [{ answer: 8, unit: 'days' }], hint: 'Go backwards: half on day 9.', solution: ['Day 10: whole. Day 9: half. Day 8: a quarter.', 'So <b>day 8</b>.'] },
  ],
  adult: '<b>Curriculum link:</b> number: doubling and halving, which children in siklu 1 can do by adding a number to itself. The very fast growth (powers of 2) is an extra challenge that comes back in secondary school.<br><b>Where the idea comes from:</b> people used to say "you can\'t fold paper more than 7 times". In 2002 a high-school student in the United States folded a strip of paper about 1.2 km long 12 times and worked out a formula for it.<br><b>Common mistakes:</b> adding 2 layers each time (2, 4, 6, 8) instead of doubling (2, 4, 8, 16).<br><b>Tip:</b> try it! Use a big, thin sheet such as old newspaper, and count the layers at the edge.',
};

export default { p2t20: t20, p2t21: t21, p2t22: t22, p2S3: S3, p2L5: L5 };
