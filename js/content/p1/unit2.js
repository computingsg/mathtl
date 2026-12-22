// P1 Unit 2 · Sense of Size — original content, set in Timor-Leste.
// Topics: comparing length, comparing mass (balances and swapping), comparing speed;
// Maths Stories: weighing a buffalo calf with a fishing boat and stones (swap for equal things), planning time (do things at the same time).
import { svg, T, INK } from './draw.js';

// bars on squared paper; rows: [{ name, len, from = 0, color }]
export function rods(rows, { n = 12, label = '', s = 24 } = {}) {
  const nameW = 70, W = nameW + n * s + 16, H = rows.length * 34 + 16;
  let g = '';
  for (let i = 0; i <= n; i++) g += `<line x1="${nameW + i * s}" y1="6" x2="${nameW + i * s}" y2="${H - 6}" stroke="#d6dde8" stroke-width="1"/>`;
  rows.forEach((r, k) => {
    const y = 12 + k * 34, from = r.from || 0;
    g += T(nameW - 8, y + 16, r.name, { size: 12, anchor: 'end' });
    g += `<rect x="${nameW + from * s}" y="${y + 3}" width="${r.len * s}" height="18" rx="5" fill="${r.color || ['#f0523d', '#3fa7d6', '#5ab14a', '#f2a516'][k % 4]}" stroke="${INK}" stroke-width="1.6"/>`;
  });
  return svg(`0 0 ${W} ${H}`, g, label || 'bars on squared paper', `style="max-width:${Math.min(W, 440)}px"`);
}
// tasks on a time line; rows: [{ name, from, len, color }]
export function timeline(rows, { n = 10, label = '', s = 30, unit = 'min' } = {}) {
  const nameW = 96, W = nameW + n * s + 20, H = rows.length * 30 + 40;
  let g = '';
  for (let i = 0; i <= n; i++) g += `<line x1="${nameW + i * s}" y1="6" x2="${nameW + i * s}" y2="${H - 22}" stroke="#d6dde8" stroke-width="1"/>` + T(nameW + i * s, H - 6, i, { size: 11 });
  g += T(nameW - 8, H - 6, unit, { size: 11, anchor: 'end' });
  rows.forEach((r, k) => {
    const y = 10 + k * 30;
    g += T(nameW - 8, y + 15, r.name, { size: 11, anchor: 'end' });
    g += `<rect x="${nameW + r.from * s}" y="${y + 2}" width="${r.len * s}" height="18" rx="5" fill="${r.color || ['#f0523d', '#3fa7d6', '#5ab14a', '#f2a516', '#b54ac4'][k % 5]}" stroke="${INK}" stroke-width="1.4"/>`;
  });
  return svg(`0 0 ${W} ${H}`, g, label || 'time line', `style="max-width:${Math.min(W, 460)}px"`);
}

// the same fishing boat twice, in water up to the same red line: left carries the calf, right carries n baskets of stones
function boats(n, { label = '' } = {}) {
  const boat = x => `<path d="M${x} 78 q12 40 44 40 h70 q32 0 44 -40 q-20 8 -44 8 h-70 q-24 0 -44 -8z" fill="#0b8f8c" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`;
  const mark = x => `<path d="M${x + 9} 98 H${x + 149}" stroke="#d7263d" stroke-width="4"/>`;
  const water = x => `<path d="M${x - 8} 101 q8 -5 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t14 0 V134 H${x - 8}z" fill="#3fa7d6" opacity=".62"/>`;
  const leg = x => `<path d="M${x} 62 v23" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M${x} 62 v22" stroke="#7d7568" stroke-width="5.5" stroke-linecap="round"/>`;
  let g = boat(14) + leg(72) + leg(82) + leg(108) + leg(118)
    + `<path d="M62 48 q-10 6 -8 22" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><path d="M60 54 q2 -16 22 -16 h28 q16 0 16 14 q0 16 -18 17 h-30 q-18 0 -18 -15z" fill="#7d7568" stroke="${INK}" stroke-width="2.2"/>
    <path d="M114 40 q2 -16 18 -16 q12 1 16 14 q3 10 -6 12 q-10 2 -16 -4z" fill="#7d7568" stroke="${INK}" stroke-width="2.2"/><path d="M122 26 q-4 -8 -10 -9 M134 24 q3 -8 9 -9" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/><path d="M119 30 q-12 -2 -15 5 q8 6 16 2z" fill="#7d7568" stroke="${INK}" stroke-width="1.8"/><circle cx="133" cy="34" r="2.2" fill="${INK}"/><ellipse cx="146" cy="43" rx="5" ry="5.5" fill="#4d473e"/>`;
  g += boat(196);
  for (let i = 0; i < n; i++) {
    const x = 226 + (i % 5) * 20, y = 71 - Math.floor(i / 5) * 19;
    g += `<circle cx="${x + 5}" cy="${y}" r="4" fill="#b9bdc6" stroke="${INK}" stroke-width="1"/><circle cx="${x + 12}" cy="${y}" r="4" fill="#9aa0ac" stroke="${INK}" stroke-width="1"/><path d="M${x} ${y} h17 l-3 13 h-11z" fill="#e0b066" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/>`;
  }
  g += water(14) + water(196) + mark(14) + mark(196) + T(93, 152, 'buffalo calf', { size: 13 }) + T(275, 152, `${n} baskets of stones`, { size: 13 });
  return svg('0 0 368 160', g, label || `The same boat twice, in the water up to the same red line: once with the buffalo calf, once with ${n} baskets of stones`, 'style="max-width:440px"');
}

// small pictures for the balance; each is drawn standing on (0, 0), and w is its width
const L = `stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"`;
const FOOD = {
  mango: { w: 21, d: `<ellipse cx="0" cy="-8.5" rx="10.5" ry="7.6" transform="rotate(-28 0 -8.5)" fill="#ffb81c" ${L}/><path d="M-6 -9 q2 -5 7 -6" fill="none" stroke="#f0523d" stroke-width="3" stroke-linecap="round"/><path d="M7 -16 q2 -6 9 -5 q-2 6 -9 5z" fill="#5ab14a" stroke="${INK}" stroke-width="1.2"/>` },
  papaya: { w: 28, d: `<path d="M-12 -13 q2 -11 9 -18 q3 -3 6 0 q8 8 9 18 q0 13 -12 13 q-12 0 -12 -13z" fill="#f59b3c" ${L}/><path d="M-4 -30 q4 5 8 0 l3 5 q-7 6 -14 0z" fill="#5ab14a"/><path d="M-6 -12 q1 -7 5 -12" fill="none" stroke="#ffd9a0" stroke-width="2.4" stroke-linecap="round"/>` },
  pumpkin: { w: 46, d: `<ellipse cx="-11" cy="-15" rx="11" ry="15" fill="#d9772b" ${L}/><ellipse cx="11" cy="-15" rx="11" ry="15" fill="#d9772b" ${L}/><ellipse cx="0" cy="-15" rx="10" ry="15.5" fill="#e88a36" ${L}/><path d="M-1 -30 q0 -6 5 -7" fill="none" stroke="#3f8f3a" stroke-width="4" stroke-linecap="round"/>` },
  coconut: { w: 28, d: `<circle cx="0" cy="-13" r="13" fill="#8a5a34" ${L}/><circle cx="-4" cy="-18" r="1.8" fill="${INK}"/><circle cx="4" cy="-18" r="1.8" fill="${INK}"/><circle cx="0" cy="-12" r="1.8" fill="${INK}"/>` },
  sweet: { w: 25, d: `<path d="M-12 -5 q6 -9 13 -8 q8 1 11 8 q-5 6 -12 5 q-8 0 -12 -5z" fill="#b9506e" ${L}/><path d="M-5 -7 h4 M2 -5 h4" stroke="#7c2c46" stroke-width="1.4" stroke-linecap="round"/>` },
};
// a balance with food on its two pans; tilt 1 = the left side goes down
function scale(left, right, { tilt = 0, label = '' } = {}) {
  const dy = tilt * 12;
  const pan = (cx, cy, items) => {
    let x = cx - items.reduce((t, k) => t + FOOD[k].w, 0) / 2, g = `<path d="M${cx} ${cy - 62} L${cx - 62} ${cy} M${cx} ${cy - 62} L${cx + 62} ${cy}" stroke="${INK}" stroke-width="1.5"/>`;
    items.forEach(k => { g += `<g transform="translate(${x + FOOD[k].w / 2} ${cy})">${FOOD[k].d}</g>`; x += FOOD[k].w; });
    return g + `<path d="M${cx - 68} ${cy} h136 l-12 11 h-112z" fill="#e0b066" ${L}/>`;
  };
  const g = `<path d="M170 34 v104 M134 140 h72" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M82 ${34 + dy} L258 ${34 - dy}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><circle cx="170" cy="34" r="7" fill="#ffb81c" ${L}/>`
    + pan(82, 96 + dy, left) + pan(258, 96 - dy, right);
  return svg('0 0 340 148', g, label, 'style="max-width:330px"');
}
const many = (k, n) => Array(n).fill(k);

// ---------- t04 · Longer or shorter ----------
const t04 = {
  id: 'p1t04',
  title: 'Longer or Shorter?',
  intro: 'Which one is longer? To be fair, put <b>one end</b> of each thing on the same line. Then look at the other end. The one that reaches further is <b>longer</b>. You can also count <b>squares</b> or <b>beans</b>. More squares means longer.',
  skills: ['Line up one end', 'Count squares', 'Taller than, shorter than'],
  explore: {
    setup: 'Nino, Rosa and Tomás help Grandma to weave katupa. Each child picks a strip of palm leaf. "Mine is the <b>longest</b>!" they all say. Each one holds the strip up high. How can they find out fairly?',
    art: () => rods([{ name: 'Nino', len: 8, color: '#8fcf6a' }, { name: 'Rosa', len: 10, color: '#8fcf6a' }, { name: 'Tomás', len: 7, color: '#8fcf6a' }], { n: 11, label: 'Three palm-leaf strips on squares, lined up at the left: Nino 8 squares, Rosa 10 squares, Tomás 7 squares' }),
    steps: [
      { who: 'arjun', mood: 'think', text: 'Mine looks longest. See, I hold it up high!' },
      { who: 'leo', mood: 'teach', text: 'Holding it high does not make it longer. Put all three on the mat. <b>Line up the left ends</b>.' },
      { who: 'aisyah', text: 'Now look at the right ends. Mine reaches the furthest. Mine is the <b>longest</b>.' },
      { who: 'leo', mood: 'teach', text: 'We can also count squares. Rosa: 10. Nino: 8. Tomás: 7.' },
      { who: 'weiming', mood: 'happy', text: 'So Rosa\'s strip is 2 squares longer than mine. Tomás\'s strip is the <b>shortest</b>.' },
    ],
  },
  keys: [
    { title: 'Line up', text: 'Put one end of each thing on the same line.' },
    { title: 'Look at the other end', text: 'The one that reaches furthest is the longest.' },
    { title: 'Count', text: 'Count squares, beans or hand-spans. More means longer.' },
    { title: 'Join the clues', text: 'A is longer than B. B is longer than C. So A is longer than C.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Rosa\'s grandma has three threads for a tais. Which thread is the <b>shortest</b>?',
      art: rods([{ name: 'red', len: 6, color: '#d7263d' }, { name: 'blue', len: 9, color: '#3fa7d6' }, { name: 'green', len: 4, color: '#5ab14a' }], { n: 10, label: 'Three threads lined up at the left: red 6 squares, blue 9 squares, green 4 squares' }),
      options: ['red', 'blue', 'green'], answer: 2, hint: 'They are lined up at the left. Look at the right ends.', solution: ['Green is only 4 squares long.', 'The <b>green</b> thread is the shortest.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'How many squares <b>longer</b> is the blue thread than the red thread?',
      art: rods([{ name: 'red', len: 6, color: '#d7263d' }, { name: 'blue', len: 9, color: '#3fa7d6' }], { n: 10, label: 'Red thread 6 squares, blue thread 9 squares' }),
      template: '{0} squares', blanks: [{ answer: 3 }], hint: 'Count both. Then take away.', solution: ['Blue is 9 squares. Red is 6 squares.', '9 − 6 = <b>3</b> squares longer.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'The coconut palm is taller than the mango tree. The mango tree is taller than the papaya tree. Which one is the <b>tallest</b>?',
      options: ['the coconut palm', 'the mango tree', 'the papaya tree'], answer: 0, hint: 'Line them up in your head, from tallest to shortest.', solution: ['From tallest: coconut palm, mango tree, papaya tree.', 'The <b>coconut palm</b> is the tallest.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Rosa measures with beans. Her pencil is <b>9</b> beans long. Her rubber is <b>2</b> beans long. How many beans <b>longer</b> is the pencil?',
      template: '{0} beans', blanks: [{ answer: 7 }], hint: '9 take away 2.', solution: ['9 − 2 = <b>7</b> beans longer.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'Rosa is shorter than Zélia. Zélia is shorter than Tomás. Nino is taller than Tomás. Who is the <b>shortest</b>?',
      options: ['Rosa', 'Zélia', 'Tomás', 'Nino'], answer: 0, hint: 'Put them in order: Nino, Tomás, Zélia, …', solution: ['From tallest: Nino, Tomás, Zélia, Rosa.', '<b>Rosa</b> is the shortest.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Mum folds a small tais in <b>half</b>. Now it is <b>8</b> squares long. She opens it again. How long is it?',
      template: '{0} squares', blanks: [{ answer: 16 }], hint: 'Folded in half means two equal parts lie on top of each other.', solution: ['Each half is 8 squares.', '8 + 8 = <b>16</b> squares.'] },
    { id: 'g', level: 3, type: 'mcq', prompt: 'Zélia and Nino measure the same school bench with their hands. Zélia counts <b>10</b> hand-spans. Nino counts <b>8</b> hand-spans. Whose hand-span is <b>longer</b>?',
      options: ['Zélia\'s', 'Nino\'s', 'They are the same'], answer: 1, hint: 'Think of steps. With big steps, you need fewer steps.', solution: ['The bench is the same for both of them.', 'Nino needs fewer hand-spans. So each of his hand-spans is longer: <b>Nino\'s</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Three kites have long tails. The green tail is <b>4</b> squares long. The blue tail is <b>2</b> squares longer than the green tail. The red tail is <b>3</b> squares longer than the blue tail. How long is the red tail?',
      template: '{0} squares', blanks: [{ answer: 9 }], hint: 'Start with green. Then find blue. Then find red.', solution: ['Blue = 4 + 2 = 6 squares.', 'Red = 6 + 3 = <b>9</b> squares.'] },
  ],
  adult: '<b>Curriculum link:</b> measurement: comparing lengths and putting them in order, first with squares, beans and hand-spans. It builds the logical reasoning the national curriculum asks for in siklu 1. Putting clues in order (c, e, h) is a small extra challenge.<br><b>Common mistakes:</b> comparing without lining up the ends; thinking that more hand-spans always means a longer thing, even when two people measure with different hands.<br><b>Tip:</b> put spoons, sandals and pencils along the edge of the mat and compare them. Then measure the mat with your hand and with your child\'s hand.',
};

// ---------- t05 · Heavier or lighter ----------
const t05 = {
  id: 'p1t05',
  title: 'Heavier or Lighter?',
  intro: 'Look at a balance. The <b>heavier</b> side goes <b>down</b>. The lighter side goes up. When both sides are <b>level</b>, they weigh the same. Then you can <b>swap</b> one side for the other. If 1 papaya balances 3 mangoes, you can swap 1 papaya for 3 mangoes.',
  skills: ['Heavier side goes down', 'Level means equal', 'Swap equal things'],
  explore: {
    setup: 'Rosa helps her aunt at the market in Lospalos. They have a balance. <b>1 papaya</b> balances <b>3 mangoes</b>. Then <b>1 pumpkin</b> balances <b>2 papayas</b>. How many mangoes balance the pumpkin?',
    art: () => scale(['papaya'], many('mango', 3), { label: 'A level balance: 1 papaya on the left, 3 mangoes on the right' }) + scale(['pumpkin'], many('papaya', 2), { label: 'A level balance: 1 pumpkin on the left, 2 papayas on the right' }),
    steps: [
      { who: 'aisyah', mood: 'think', text: 'There are no mangoes next to the pumpkin. How can I know?' },
      { who: 'leo', mood: 'teach', text: 'The pumpkin balances 2 papayas. You can <b>swap</b> each papaya for 3 mangoes.' },
      { who: 'chloe', text: 'So I swap both papayas: 3 mangoes + 3 mangoes = <b>6 mangoes</b>.' },
      { who: 'leo', mood: 'teach', text: 'Yes! 1 pumpkin balances <b>6 mangoes</b>.' },
      { who: 'aisyah', mood: 'happy', text: 'We swap things, and the balance stays level!' },
    ],
  },
  keys: [
    { title: 'Goes down', text: 'The heavier side of a balance goes down.' },
    { title: 'Level', text: 'Level means both sides weigh the same.' },
    { title: 'Swap', text: 'You can swap things that balance.' },
    { title: 'Size can trick you', text: 'A big balloon can be lighter than a small stone.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Which is <b>heavier</b>?',
      art: scale(['papaya'], ['mango'], { tilt: 1, label: 'A balance tipped down on the left: a papaya on the left, a mango on the right' }),
      options: ['the papaya', 'the mango'], answer: 0, hint: 'Which side goes down?', solution: ['The papaya side is lower.', 'The <b>papaya</b> is heavier.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: '<b>1</b> papaya balances <b>3</b> mangoes. How many mangoes balance <b>2</b> papayas?',
      template: '{0} mangoes', blanks: [{ answer: 6 }], hint: 'Swap each papaya for 3 mangoes.', solution: ['2 papayas = 3 + 3 mangoes.', 'That is <b>6</b> mangoes.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'One bag holds <b>1 kg</b> of chicken feathers. One bag holds <b>1 kg</b> of salt. Which is heavier?',
      options: ['the feathers', 'the salt', 'They weigh the same'], answer: 2, hint: 'Look at the numbers. How many kg are in each bag?', solution: ['Both bags hold 1 kg.', 'They <b>weigh the same</b>. The bag of feathers is just much bigger.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: '<b>2</b> coconuts balance <b>4</b> sweet potatoes. How many sweet potatoes balance <b>3</b> coconuts?',
      art: scale(many('coconut', 2), many('sweet', 4), { label: 'A level balance: 2 coconuts on the left, 4 sweet potatoes on the right' }),
      template: '{0} sweet potatoes', blanks: [{ answer: 6 }], hint: 'First find how many sweet potatoes balance 1 coconut.', solution: ['2 coconuts = 4 sweet potatoes. So 1 coconut = 2 sweet potatoes.', '3 coconuts = 2 + 2 + 2 = <b>6</b> sweet potatoes.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'The red basket is heavier than the blue basket. The green basket is heavier than the red basket. Which basket is the <b>lightest</b>?',
      options: ['red', 'blue', 'green'], answer: 1, hint: 'Put them in order, from heaviest: green, red, …', solution: ['Green is heavier than red. Red is heavier than blue.', 'The <b>blue</b> basket is the lightest.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: '<b>3</b> eggs balance <b>1</b> orange. <b>2</b> oranges balance <b>1</b> maize cob. How many eggs balance <b>1</b> maize cob?',
      template: '{0} eggs', blanks: [{ answer: 6 }], hint: 'Swap each orange for 3 eggs.', solution: ['1 maize cob = 2 oranges.', 'Each orange = 3 eggs. So 1 maize cob = 3 + 3 = <b>6</b> eggs.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A papaya and <b>2</b> mangoes balance <b>6</b> mangoes. This is a very big papaya! How many mangoes balance the papaya alone?',
      art: scale(['papaya', 'mango', 'mango'], many('mango', 6), { label: 'A level balance: a papaya and 2 mangoes on the left, 6 mangoes on the right' }),
      template: '{0} mangoes', blanks: [{ answer: 4 }], hint: 'Take 2 mangoes off both sides. The balance stays level.', solution: ['Take 2 mangoes off each side. It is still level.', 'Left: the papaya. Right: 6 − 2 = <b>4</b> mangoes.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: '<b>1</b> pumpkin balances <b>2</b> papayas. <b>1</b> papaya balances <b>3</b> mangoes. Zélia puts <b>1</b> pumpkin and <b>1</b> papaya on one side. How many mangoes balance them?',
      template: '{0} mangoes', blanks: [{ answer: 9 }], hint: 'Change everything into mangoes.', solution: ['1 pumpkin = 2 papayas = 6 mangoes.', '1 pumpkin + 1 papaya = 6 + 3 = <b>9</b> mangoes.'] },
    { id: 'i', level: 3, type: 'mcq', prompt: 'A cup and a spoon together weigh the same as a plate. Which is <b>heavier</b>: the plate or the cup?',
      options: ['the plate', 'the cup', 'They weigh the same'], answer: 0, hint: 'The plate balances the cup <b>and</b> something more.', solution: ['Plate = cup + spoon.', 'The spoon weighs something too. So the <b>plate</b> is heavier than the cup.'] },
  ],
  adult: '<b>Curriculum link:</b> measurement: comparing weights with a balance and swapping equal things. It builds the logical reasoning the national curriculum asks for in siklu 1, and it prepares for algebra later.<br><b>Common mistakes:</b> thinking bigger things are always heavier; forgetting to change everything into the same thing when swapping.<br><b>Tip:</b> hang two baskets or cups from the ends of a stick, and hold the stick in the middle with a string. Compare fruit, stones and maize cobs.',
};

// ---------- t06 · Faster or slower ----------
const t06 = {
  id: 'p1t06',
  title: 'Faster or Slower?',
  intro: 'Who is faster? There are two ways to tell. <b>Same distance:</b> the one who takes <b>less time</b> is faster. <b>Same time:</b> the one who goes <b>further</b> is faster.',
  skills: ['Same distance: less time wins', 'Same time: further wins', 'Making a fair comparison'],
  explore: {
    setup: 'It is sports afternoon at school. Tomás and Nino both run <b>50 m</b>. Tomás takes <b>10 seconds</b>. Nino takes <b>12 seconds</b>. Who is faster? Then Zélia and Rosa ride bikes round the field for <b>5 minutes</b>. Zélia goes round <b>3</b> times. Rosa goes round <b>4</b> times. Who is faster?',
    art: () => rods([{ name: 'Tomás', len: 10, color: '#5ab14a' }, { name: 'Nino', len: 12, color: '#0b8f8c' }], { n: 12, label: 'Time bars for a 50 m race: Tomás 10 seconds, Nino 12 seconds' }),
    steps: [
      { who: 'weiming', mood: 'think', text: 'My number is bigger: 12. Did I win?' },
      { who: 'leo', mood: 'teach', text: 'You both ran the <b>same distance</b>. The one who needs <b>less time</b> gets there first.' },
      { who: 'arjun', text: '10 seconds is less than 12 seconds. So I am <b>faster</b>.' },
      { who: 'leo', mood: 'teach', text: 'Now the bikes. Zélia and Rosa rode for the <b>same time</b>. The one who goes <b>further</b> is faster.' },
      { who: 'aisyah', mood: 'happy', text: '4 times round is more than 3 times round. I am faster on the bike!' },
    ],
  },
  keys: [
    { title: 'Same distance', text: 'Less time means faster.' },
    { title: 'Same time', text: 'Further means faster.' },
    { title: 'Big number trap', text: 'More time is slower. More distance is faster.' },
    { title: 'Be fair', text: 'The distance must be the same, or the time must be the same.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Zélia and Rosa walk from the classroom to the water tap. Zélia takes <b>4</b> minutes. Rosa takes <b>6</b> minutes. Who walks faster?',
      options: ['Zélia', 'Rosa'], answer: 0, hint: 'Same distance: less time is faster.', solution: ['4 minutes is less than 6 minutes.', '<b>Zélia</b> is faster.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'An ant and a baby turtle walk on the sand for <b>1 minute</b>. The ant goes <b>2</b> squares. The turtle goes <b>6</b> squares. Which is faster?',
      art: rods([{ name: 'ant', len: 2, color: '#c98b4a' }, { name: 'turtle', len: 6, color: '#5ab14a' }], { n: 7, label: 'Distance in 1 minute: ant 2 squares, turtle 6 squares' }),
      options: ['the ant', 'the turtle'], answer: 1, hint: 'Same time: who goes further?', solution: ['Both move for 1 minute.', 'The <b>turtle</b> goes further. So it is faster.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Tomás and Nino swim across the pool in Baucau. Tomás takes <b>30</b> seconds. Nino takes <b>27</b> seconds. How many seconds <b>faster</b> is Nino?',
      template: '{0} seconds', blanks: [{ answer: 3 }], hint: '30 − 27.', solution: ['30 − 27 = <b>3</b> seconds faster.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'Four friends race on Areia Branca beach. Tomás takes <b>11</b> seconds, Zélia <b>9</b> seconds, Nino <b>12</b> seconds and Rosa <b>10</b> seconds. Who comes <b>second</b>?',
      options: ['Tomás', 'Zélia', 'Nino', 'Rosa'], answer: 3, hint: 'Put the times in order, from smallest to biggest.', solution: ['Zélia 9, Rosa 10, Tomás 11, Nino 12.', '<b>Rosa</b> comes second.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Lenu walks <b>3</b> squares every minute. How many squares does it walk in <b>4</b> minutes?',
      template: '{0} squares', blanks: [{ answer: 12 }], hint: 'Add 3 four times.', solution: ['3 + 3 + 3 + 3 = <b>12</b> squares.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Zélia\'s aunt goes from her house to the market in Dili. On foot it takes <b>40</b> minutes. By microlet it takes <b>10</b> minutes. Which is faster?',
      options: ['on foot', 'by microlet'], answer: 1, hint: 'It is the same trip. Less time is faster.', solution: ['The trip is the same.', 'The <b>microlet</b> takes less time. So it is faster.'] },
    { id: 'g', level: 3, type: 'mcq', prompt: 'Two children skip with a rope round the school yard. Zélia goes round <b>2</b> times in <b>4</b> minutes. Tomás goes round <b>3</b> times in <b>9</b> minutes. Who is faster?',
      options: ['Zélia', 'Tomás', 'They are just as fast'], answer: 0, hint: 'How long does each one take to go round <b>1</b> time?', solution: ['Zélia: 2 times in 4 minutes. So 1 time takes 2 minutes.', 'Tomás: 3 times in 9 minutes. So 1 time takes 3 minutes. <b>Zélia</b> is faster.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A turtle and a goat go <b>20 m</b> along the beach. The turtle walks <b>2 m</b> every minute and never stops. The goat walks <b>10 m</b> every minute, but it stops for <b>9</b> minutes to eat grass. How long does each one take?',
      template: 'turtle {0} minutes, goat {1} minutes', blanks: [{ answer: 10 }, { answer: 11 }],
      hint: 'Turtle: count 2, 4, 6, … up to 20. Goat: walking time + eating time.', solution: ['Turtle: 20 m, with 2 m every minute, takes <b>10</b> minutes.', 'Goat: 2 minutes of walking + 9 minutes of eating = <b>11</b> minutes. Slow and sure, the turtle gets there first!'] },
  ],
  adult: '<b>Curriculum link:</b> measurement: comparing time and distance. Extra challenge: comparing speed goes beyond what most Grade 1 classes do. Here it is only "less time means faster" and "further means faster", without a formula.<br><b>Common mistakes:</b> thinking the bigger time wins; comparing when neither the time nor the distance is the same.<br><b>Tip:</b> run short races in the yard. One person counts slowly aloud. Lay one stone for each count and compare the rows of stones.',
};

// ---------- S1 · Maths Story: Weighing the Buffalo Calf ----------
const S1 = {
  id: 'p1S1',
  title: 'Weighing the Buffalo Calf',
  intro: 'Some things are too big to weigh. Here is a clever trick. <b>Swap</b> the big thing for many small things that weigh <b>the same</b>. Then weigh the small things.',
  skills: ['Swap for equal things', 'Count in tens', 'Make a fair test'],
  explore: {
    title: 'The Boat and the Stones',
    setup: 'Rosa\'s grandpa has a buffalo calf. How heavy is it? Grandpa\'s scale can only weigh up to <b>20 kg</b>! Nino has an idea. His uncle\'s big fishing boat is at the beach. The sea is calm. Grandpa leads the calf slowly onto the boat. The boat goes down in the water. Uncle paints a <b>red line</b> where the water is. The calf steps off. Now they load baskets of river stones, <b>10 kg</b> each. After <b>15</b> baskets, the water is at the <b>same red line</b>. How heavy is the calf?',
    art: () => boats(15),
    steps: [
      { who: 'weiming', mood: 'think', text: 'The water came to the same line both times. So the stones push the boat down just like the calf did.' },
      { who: 'leo', mood: 'teach', text: 'Yes! The calf and the stones weigh <b>the same</b>. We <b>swapped</b> the calf for baskets of stones.' },
      { who: 'aisyah', text: 'One basket is 10 kg. Grandpa\'s scale can weigh that! Let\'s count in tens: 10, 20, 30, … for 15 baskets.' },
      { who: 'arjun', text: '10 baskets are 100 kg. 5 more baskets are 50 kg. 100 + 50 = <b>150 kg</b>!' },
      { who: 'leo', mood: 'happy', text: 'The calf weighs <b>150 kg</b>. Now let\'s put the stones back where they came from.' },
    ],
  },
  keys: [
    { title: 'Swap', text: 'Swap one big thing for small things that weigh the same.' },
    { title: 'Same line', text: 'The water must come to the same line both times.' },
    { title: 'Count in tens', text: '10, 20, 30, … It is a quick way to count.' },
    { title: 'Fair test', text: 'Use the same boat and calm water both times.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'One basket of stones is <b>10 kg</b>. How heavy are <b>6</b> baskets?',
      template: '{0} kg', blanks: [{ answer: 60 }], hint: 'Count in tens: 10, 20, 30, …', solution: ['10, 20, 30, 40, 50, 60.', '6 baskets weigh <b>60 kg</b>.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'Why must the water come to the <b>same red line</b> both times?',
      options: ['So the boat looks nice', 'So the stones weigh the same as the calf', 'So the water stays warm'], answer: 1,
      hint: 'What does the same line tell us?', solution: ['At the same line, the boat carries the same weight.', 'So the stones <b>weigh the same as the calf</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Next they weigh a big pig in the same way. It takes <b>8</b> baskets of <b>10 kg</b> to reach the pig\'s line. How heavy is the pig?',
      template: '{0} kg', blanks: [{ answer: 80 }], hint: '8 tens.', solution: ['Count 8 tens: 10, 20, 30, 40, 50, 60, 70, 80.', 'The pig weighs <b>80 kg</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'For the goat, they use small baskets of <b>5 kg</b>. It takes <b>7</b> small baskets to reach the goat\'s line. How heavy is the goat?',
      template: '{0} kg', blanks: [{ answer: 35 }], hint: 'Count in fives: 5, 10, 15, …', solution: ['5, 10, 15, 20, 25, 30, 35.', 'The goat weighs <b>35 kg</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'For the young pony, they use <b>9</b> baskets of <b>10 kg</b> and <b>4</b> stones of <b>1 kg</b>. How heavy is the pony?',
      template: '{0} kg', blanks: [{ answer: 94 }], hint: '9 tens and 4 ones.', solution: ['9 baskets = 90 kg. 4 stones = 4 kg.', '90 + 4 = <b>94 kg</b>.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Nino tries again. This time the boat goes down <b>lower</b> with the stones than with the calf. What does that tell him?',
      options: ['The stones are heavier than the calf', 'The stones are lighter than the calf', 'They weigh the same'], answer: 0,
      hint: 'Heavier things push the boat down more.', solution: ['The boat is lower, so it carries more weight.', 'The <b>stones are heavier</b>. He must take some stones out.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'The calf\'s mother steps onto a bigger boat. It takes <b>40</b> baskets of <b>10 kg</b> to reach her line. How heavy is she?',
      template: '{0} kg', blanks: [{ answer: 400 }], hint: '10 baskets = 100 kg.', solution: ['10 baskets = 100 kg. So 40 baskets = 100 + 100 + 100 + 100.', 'She weighs <b>400 kg</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'The calf <b>and</b> Grandpa stand on the boat together. It takes <b>21</b> baskets of <b>10 kg</b> to reach their line. The calf alone took <b>15</b> baskets. How heavy is Grandpa?',
      template: '{0} kg', blanks: [{ answer: 60 }], hint: 'How many more baskets are there because of Grandpa?', solution: ['21 − 15 = 6 more baskets.', '6 baskets of 10 kg = <b>60 kg</b>.'] },
  ],
  adult: '<b>About this story:</b> our own telling of a very old Chinese story, in which the boy Cao Chong finds the weight of an elephant with a boat and stones.<br><b>Curriculum link:</b> measurement (weight) and counting in tens and fives. It builds the logical reasoning the national curriculum asks for in siklu 1. Answers above 100 are an extra step.<br><b>Common mistakes:</b> counting the baskets but forgetting that each one is 10 kg; using a different line the second time.<br><b>Tip:</b> float a plastic bowl in a bucket. Put a mango in it and mark the water line on the bowl. Take the mango out and add small stones until the water is at the same mark. Stay with your child near water.',
};

// ---------- S2 · Maths Story: Breakfast Before School ----------
const S2 = {
  id: 'p1S2',
  title: 'Breakfast Before School',
  intro: 'There are many jobs in the morning. Some jobs can happen <b>at the same time</b>. The water boils by itself. While it boils, your hands are free for other jobs. A good plan saves time!',
  skills: ['Do jobs at the same time', 'Find the longest job', 'Draw a time line'],
  explore: {
    title: 'Coffee for Grandpa',
    setup: 'It is early. Before school, Zélia helps Mum to make coffee for Grandpa. Mum looks after the fire and the hot water. The jobs are: fill the pot (<b>1</b> min), boil the water on the fire (<b>8</b> min), wash the cup (<b>2</b> min), get the coffee (<b>1</b> min), stir the coffee with hot water (<b>1</b> min). One after another, that is 13 minutes. Can they be faster?',
    art: () => timeline([{ name: 'fill pot', from: 0, len: 1 }, { name: 'boil water', from: 1, len: 8 }, { name: 'wash cup', from: 1, len: 2 }, { name: 'get coffee', from: 3, len: 1 }, { name: 'stir', from: 9, len: 1 }], { n: 10, label: 'Time line: fill pot 0 to 1, boil water 1 to 9, wash cup 1 to 3, get coffee 3 to 4, stir 9 to 10' }),
    steps: [
      { who: 'chloe', mood: 'think', text: '1 + 8 + 2 + 1 + 1 = 13 minutes. Grandpa must wait a long time.' },
      { who: 'leo', mood: 'teach', text: 'The water boils by itself. What can you do while it boils?' },
      { who: 'chloe', text: 'I can wash the cup and get the coffee!' },
      { who: 'leo', mood: 'teach', text: 'Yes. Fill the pot: 1 min. Boil the water: 8 min, and you wash and get things in that time. Then Mum stirs: 1 min. 1 + 8 + 1 = <b>10 minutes</b>.' },
      { who: 'chloe', mood: 'happy', text: 'We saved 3 minutes! Grandpa has his coffee, and I eat my bread roll and banana.' },
    ],
  },
  keys: [
    { title: 'Jobs that wait', text: 'Boiling and cooking go on by themselves.' },
    { title: 'Use the wait', text: 'Do small jobs while the water boils.' },
    { title: 'Order matters', text: 'Some jobs come first. Fill the pot, then boil the water.' },
    { title: 'Time line', text: 'Draw a bar for each job. See which bars are at the same time.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'The rice is cooking on the fire. Which job can you do <b>while</b> it cooks?',
      options: ['Wash the rice', 'Put out the plates', 'Eat the rice'], answer: 1,
      hint: 'Which job does not need the rice?', solution: ['We wash rice before it cooks. We eat it after.', 'You can <b>put out the plates</b> while it cooks.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Rosa brushes her teeth (<b>2</b> min). Then she washes her face (<b>1</b> min). Then she puts on her uniform (<b>3</b> min). How long is that altogether?',
      template: '{0} min', blanks: [{ answer: 6 }], hint: 'Add them up.', solution: ['2 + 1 + 3 = <b>6</b> minutes.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Small pieces of sweet potato boil for <b>9</b> minutes. Dad looks after the pot. In that time, Nino rolls up his sleeping mat (<b>2</b> min) and packs his bag (<b>3</b> min). After how many minutes are <b>all</b> three jobs done?',
      template: '{0} min', blanks: [{ answer: 9 }], hint: 'Nino\'s two jobs fit inside the 9 minutes.', solution: ['2 + 3 = 5 minutes. That fits inside the 9 minutes.', 'Everything is done after <b>9</b> minutes.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Rosa\'s big sister makes warm bread with honey. Put the bread in the pan (<b>1</b> min). Warm it (<b>4</b> min). Add honey (<b>1</b> min). While the bread warms, Rosa pours water (<b>1</b> min) and gets a plate (<b>1</b> min). What is the <b>shortest</b> time for everything?',
      art: timeline([{ name: 'bread in pan', from: 0, len: 1 }, { name: 'warm bread', from: 1, len: 4 }, { name: 'pour water', from: 1, len: 1 }, { name: 'get plate', from: 2, len: 1 }, { name: 'add honey', from: 5, len: 1 }], { n: 7, label: 'Time line: bread in pan 0 to 1, warm bread 1 to 5, pour water 1 to 2, get plate 2 to 3, add honey 5 to 6' }),
      template: '{0} min', blanks: [{ answer: 6 }], hint: 'Rosa\'s two jobs fit inside the time when the bread warms.', solution: ['Bread in the pan (1) + warm it (4) + add honey (1) = 6 minutes.', 'Rosa\'s jobs happen while the bread warms. So it is <b>6</b> minutes.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Mum\'s pan holds <b>2</b> eggs. Two eggs fry together for <b>3</b> minutes. How long does it take to fry <b>4</b> eggs?',
      template: '{0} min', blanks: [{ answer: 6 }], hint: 'Mum fries 2 at a time.', solution: ['First 2 eggs: 3 minutes. Next 2 eggs: 3 minutes.', '3 + 3 = <b>6</b> minutes.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Grandpa has 3 things to do. The water must boil (<b>5</b> min). He wants to sweep the yard (<b>5</b> min). He wants to drink his coffee (<b>4</b> min). He can sweep while the water boils. He can drink only after the water boils. What is the shortest time for everything?',
      template: '{0} min', blanks: [{ answer: 9 }], hint: 'Sweeping fits inside the time when the water boils.', solution: ['The water boils and Grandpa sweeps at the same time: 5 minutes.', 'Then he drinks his coffee: 5 + 4 = <b>9</b> minutes.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Zélia\'s aunt cooks <b>3</b> banana fritters. Her small pan holds only <b>2</b> at a time. Each fritter needs <b>1</b> minute on <b>each side</b>. What is the shortest time to cook all <b>3</b>?',
      template: '{0} min', blanks: [{ answer: 3 }], hint: 'Call them A, B and C. Keep 2 fritters in the pan all the time.', solution: ['Minute 1: A side 1 and B side 1. Minute 2: A side 2 and C side 1.', 'Minute 3: B side 2 and C side 2. All done in <b>3</b> minutes.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'It is Saturday. Tomás puts his clothes in soapy water (<b>1</b> min). They must stay in the water (<b>10</b> min). Then he rinses them and hangs them up (<b>3</b> min). He also has homework (<b>8</b> min). What is the shortest time for everything?',
      template: '{0} min', blanks: [{ answer: 14 }], hint: 'He can do his homework while the clothes are in the water.', solution: ['The homework (8 min) fits inside the 10 minutes in the water.', '1 + 10 + 3 = <b>14</b> minutes.'] },
  ],
  adult: '<b>About this story:</b> our own version of a classic puzzle about planning the jobs for making a hot drink.<br><b>Curriculum link:</b> time and adding small numbers. Extra challenge: planning jobs at the same time goes beyond what most Grade 1 classes do. It builds logical reasoning.<br><b>Common mistakes:</b> adding the time of every job, even jobs done at the same time; doing two jobs together when one must come first.<br><b>Tip:</b> lay out the morning with stones: one stone for each minute, one row for each job. The fire and the hot water are always an adult\'s job.',
};

export default { p1t04: t04, p1t05: t05, p1t06: t06, p1S1: S1, p1S2: S2 };
