// P2 (Grade 2) Unit 4 · Calculation Power — original content, set in Timor-Leste.
// Topics: split and make tens/hundreds; how multiplication works (split the tens and ones);
// how division works (split into easy parts); Maths Story: the magic square mat; Maths in Life: did Tiu Zito really earn $15?
import { svg, T, INK } from './draw.js';
import { microlet } from '../../art.js';

// a number split into parts: top number, then branches to parts
export function split(n, parts, { label = '' } = {}) {
  const W = (parts.length + 1) * 66, cx = W / 2;
  let g = `<rect x="${cx - 34}" y="6" width="68" height="30" rx="8" fill="#fff4d1" stroke="${INK}" stroke-width="2"/>` + T(cx, 27, n, { size: 17, font: 'Lilita One, sans-serif' });
  parts.forEach((p, i) => {
    const x = (W / (parts.length + 1)) * (i + 1);
    g += `<line x1="${cx}" y1="36" x2="${x}" y2="58" stroke="${INK}" stroke-width="2"/><rect x="${x - 28}" y="58" width="56" height="28" rx="8" fill="#e2f6ff" stroke="${INK}" stroke-width="2"/>` + T(x, 78, p, { size: 16, font: 'Lilita One, sans-serif' });
  });
  return svg(`0 0 ${W} 92`, g, label || `${n} split into ${parts.join(' and ')}`, `style="max-width:${W}px"`);
}
// an area-style split for multiplication: (tens + ones) × m drawn as two boxes
function areaSplit(tens, ones, m, { label = '' } = {}) {
  const s = 9, w1 = tens * s, w2 = Math.max(ones * s, 30), h = 60, W = w1 + w2 + 40;
  let g = `<rect x="20" y="24" width="${w1}" height="${h}" fill="#ffd27a" stroke="${INK}" stroke-width="2"/><rect x="${20 + w1}" y="24" width="${w2}" height="${h}" fill="#b8e6ff" stroke="${INK}" stroke-width="2"/>`;
  g += T(20 + w1 / 2, 18, tens, { size: 14 }) + T(20 + w1 + w2 / 2, 18, ones, { size: 14 }) + T(10, 24 + h / 2 + 5, m, { size: 14 });
  g += T(20 + w1 / 2, 24 + h / 2 + 6, `${tens} × ${m} = ${tens * m}`, { size: 13 }) + T(20 + w1 + w2 / 2, 24 + h / 2 + 6, `${ones * m}`, { size: 13 });
  return svg(`0 0 ${W} ${h + 30}`, g, label || `A rectangle ${tens + ones} by ${m} split into a ${tens} by ${m} part and a ${ones} by ${m} part`, `style="max-width:${Math.min(W, 380)}px"`);
}
// a 3 by 3 magic square on a woven palm-leaf mat; cells: array of 9 values, null for a blank, string label for a lettered blank
export function magic(cells, { label = '', hl = [] } = {}) {
  const s = 52, b = 24, W = 3 * s + 2 * b;
  let g = `<rect x="2" y="2" width="${W - 4}" height="${W - 4}" rx="5" fill="#e3bd72" stroke="${INK}" stroke-width="2.5"/>`;
  // the weave: strips that go over and under, two colours, only in the border (the squares cover the middle)
  for (let r = 0; r < 17; r++) for (let c = 0; c < 17; c++) if ((r + c) % 2) g += `<rect x="${8 + c * 11.1}" y="${8 + r * 11.1}" width="11.1" height="11.1" fill="${(r + c) % 4 === 1 ? '#c98b4a' : '#f3dca6'}"/>`;
  cells.forEach((v, i) => {
    const x = b + (i % 3) * s, y = b + Math.floor(i / 3) * s, blank = v === null || typeof v === 'string';
    g += `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${hl.includes(i) ? '#fff4d1' : blank ? '#f3f6fb' : '#fff'}" stroke="${INK}" stroke-width="2.5"/>`;
    if (v !== null) g += T(x + s / 2, y + s / 2 + 8, v, { size: 22, font: 'Lilita One, sans-serif', fill: typeof v === 'string' ? '#f0523d' : INK });
  });
  return svg(`0 0 ${W} ${W}`, g, label || `A 3 by 3 square with the numbers ${cells.map(v => (v === null ? 'blank' : v)).join(', ')}`, `style="max-width:${W + 20}px"`);
}
// three microlets in a row, each with the number of pupils in it
function microlets(n, each, { label = '' } = {}) {
  const g = Array.from({ length: n }, (_, i) => microlet(8 + i * 124, 66, .88, { color: ['#3fa7d6', '#5ab14a', '#ffb81c'][i % 3] }) + T(62 + i * 124, 88, each, { size: 18, font: 'Lilita One, sans-serif' })).join('');
  return svg(`0 0 ${n * 124 + 4} 96`, g, label, 'style="max-width:380px"');
}
// a second-hand bicycle
function bicycle({ label = '' } = {}) {
  const wheel = cx => `<circle cx="${cx}" cy="78" r="28" fill="#fff" stroke="${INK}" stroke-width="5"/><path d="M${cx - 26} 78 h52 M${cx} 52 v52 M${cx - 18} 60 l36 36 M${cx + 18} 60 l-36 36" stroke="#9aa3b5" stroke-width="1.4"/><circle cx="${cx}" cy="78" r="4" fill="${INK}"/>`;
  return svg('0 0 200 116', wheel(42) + wheel(156) + `<path d="M42 78 L74 38 H134 L94 78 Z M94 78 L68 28 M156 78 L130 24" fill="none" stroke="#f0523d" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><path d="M56 27 h26" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M130 24 q4 -10 20 -8" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><circle cx="94" cy="78" r="8" fill="#ffb81c" stroke="${INK}" stroke-width="2.4"/>`, label, 'style="max-width:170px"');
}
// a trade chain: rows of [buy/sell, amount]
function trades(rows, { label = '' } = {}) {
  const h = 34, W = 300;
  let g = '';
  rows.forEach(([kind, amt], i) => {
    const y = 6 + i * h, buy = kind === 'buy';
    g += `<rect x="8" y="${y}" width="90" height="${h - 6}" rx="8" fill="${buy ? '#ffe3ec' : '#e3fbf4'}" stroke="${INK}" stroke-width="1.6"/>` + T(53, y + 19, buy ? 'buys for' : 'sells for', { size: 13, fill: buy ? '#b8301f' : '#1a9e5a' });
    g += T(130, y + 20, `$${amt}`, { size: 17, font: 'Lilita One, sans-serif', anchor: 'start' });
  });
  return svg(`0 0 ${W} ${rows.length * h + 8}`, g, label, 'style="max-width:260px"');
}

// ---------- t06 · Split and make tens ----------
const t06 = {
  id: 'p2t06',
  title: 'Split and Make Tens',
  intro: 'Numbers that end in <b>0</b> are easy to add and subtract. You can <b>split</b> a number into easy parts. Or you can <b>round</b> it to a ten or hundred that is near, and then fix it. For example, 98 is 100 − 2. So <b>438 + 98 = 438 + 100 − 2</b>.',
  skills: ['Split into hundreds, tens and ones', 'Round, then fix', 'Make tens'],
  explore: {
    setup: 'A school in Baucau has a small library with <b>438</b> books. Today a box comes with <b>98</b> more. How many books are there now? Can you do it in your head?',
    art: () => split(98, ['100', '− 2'], { label: '98 shown as 100 take away 2' }),
    steps: [
      { who: 'weiming', mood: 'think', text: '438 + 98… I have to carry two times. That is hard in my head.' },
      { who: 'leo', mood: 'teach', text: '98 is very near <b>100</b>. So add 100 first: 438 + 100 = 538.' },
      { who: 'aisyah', text: 'But we added 2 too many. Take 2 away: 538 − 2 = <b>536</b>.' },
      { who: 'leo', mood: 'teach', text: 'You can also <b>split</b> a number. 226 + 305 = 226 + 300 + 5 = 526 + 5 = <b>531</b>.' },
      { who: 'chloe', mood: 'happy', text: 'Taking away works too: 352 − 99 = 352 − 100 + 1 = <b>253</b>. We took away 1 too many, so we give 1 back!' },
    ],
  },
  keys: [
    { title: 'Split', text: '226 + 305 = 226 + 300 + 5. Add the hundreds first, then the rest.' },
    { title: 'Round up, then fix', text: '+ 98 is the same as + 100 − 2.' },
    { title: 'Subtract and give back', text: '− 99 is the same as − 100 + 1.' },
    { title: 'Make tens', text: '37 + 48 + 3: add 37 + 3 = 40 first, then 40 + 48 = 88.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Split the second number to add.',
      template: '245 + 302 = 245 + 300 + 2 = {0}', blanks: [{ answer: 547 }],
      hint: '245 + 300 = 545.', solution: ['245 + 300 = 545, then 545 + 2 = <b>547</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Round up, then fix.',
      template: '167 + 99 = 167 + 100 − 1 = {0}', blanks: [{ answer: 266 }],
      hint: '167 + 100 = 267.', solution: ['267 − 1 = <b>266</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Make a ten first.',
      template: '26 + 38 + 4 = {0}', blanks: [{ answer: 68 }],
      hint: '26 + 4 = 30.', solution: ['26 + 4 = 30, then 30 + 38 = <b>68</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Subtract and give back.',
      template: '453 − 98 = {0}', blanks: [{ answer: 355 }],
      hint: 'Take away 100, then give back 2.', solution: ['453 − 100 = 353.', 'We took away 2 too many, so 353 + 2 = <b>355</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Find a clever way.',
      template: '199 + 199 = {0}', blanks: [{ answer: 398 }],
      hint: 'Each 199 is 200 − 1.', solution: ['200 + 200 = 400.', 'Each was 1 too many: 400 − 2 = <b>398</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Group the numbers to make tens.',
      template: '17 + 25 + 13 + 5 = {0}', blanks: [{ answer: 60 }],
      hint: '17 + 13 = 30 and 25 + 5 = 30.', solution: ['(17 + 13) + (25 + 5) = 30 + 30 = <b>60</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'The women\'s savings group in Same has <b>$500</b>. They buy a water tank for <b>$198</b> and pipes for <b>$49</b>. How much money is left?',
      template: '${0}', blanks: [{ answer: 253 }],
      hint: '$198 is $200 − $2 and $49 is $50 − $1.', solution: ['$198 + $49 = $200 + $50 − $3 = $247.', '$500 − $247 = <b>$253</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Add them all.',
      template: '9 + 99 + 999 = {0}', blanks: [{ answer: 1107 }],
      hint: 'Each number is 1 less than 10, 100 and 1000.', solution: ['10 + 100 + 1000 = 1110.', 'We added 3 too many: 1110 − 3 = <b>1107</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Find a clever way.',
      template: '600 − 297 − 103 = {0}', blanks: [{ answer: 200 }],
      hint: 'Taking away 297 and then 103 is the same as taking away 297 + 103.', solution: ['297 + 103 = 400.', '600 − 400 = <b>200</b>.'] },
  ],
  adult: '<b>Curriculum link:</b> number and calculation: adding and subtracting numbers up to 1000 in the head and on paper. It builds the reasoning the national curriculum asks for in siklu 1. "Round, then fix" means you add or subtract the nearest ten or hundred, then put the difference right.<br><b>Common mistakes:</b> fixing the wrong way (+ 98 becomes + 100 + 2, not − 2).<br><b>Tip:</b> before your child fixes the answer, ask: "Did we add too much or too little?" Try it with prices at the kiosk: something for 95 centavos is $1 take away 5 centavos.',
};

// ---------- t07 · How multiplication works ----------
const t07 = {
  id: 'p2t07',
  title: 'How Multiplication Works',
  intro: 'To multiply a bigger number, <b>split</b> it into tens and ones, multiply each part, then <b>add</b>. For example, 14 × 3 = 10 × 3 + 4 × 3 = 30 + 12 = 42. This is how the written method works too.',
  skills: ['Split into tens and ones', 'Multiply each part', 'Add the parts'],
  explore: {
    setup: 'Rosa\'s class and the class next door go to clean the beach at Areia Branca. They fill <b>3</b> microlets. Each microlet carries <b>14</b> pupils. How many pupils go? Rosa knows the 3 times table only up to 10 × 3.',
    art: () => microlets(3, 14, { label: '3 microlets, each marked 14 for the 14 pupils inside' }) + areaSplit(10, 4, 3, { label: 'A rectangle 14 wide and 3 tall split into a 10 by 3 part making 30 and a 4 by 3 part making 12' }),
    steps: [
      { who: 'aisyah', mood: 'think', text: '14 × 3 is not in my tables. Must I add 14 + 14 + 14?' },
      { who: 'leo', mood: 'teach', text: 'You can. But here is a faster way. Split 14 into <b>10</b> and <b>4</b>.' },
      { who: 'arjun', text: '10 × 3 = 30. And 4 × 3 = 12.' },
      { who: 'leo', mood: 'teach', text: 'Now add the two parts: 30 + 12 = <b>42</b> pupils. The picture shows both parts.' },
      { who: 'chloe', mood: 'happy', text: 'It works for bigger numbers too: 23 × 4 = 20 × 4 + 3 × 4 = 80 + 12 = <b>92</b>.' },
    ],
  },
  keys: [
    { title: 'Split the big number', text: '14 = 10 + 4. Keep the small number whole.' },
    { title: 'Multiply each part', text: '10 × 3 = 30 and 4 × 3 = 12.' },
    { title: 'Add the parts', text: '30 + 12 = 42, so 14 × 3 = 42.' },
    { title: 'Tens are easy', text: '20 × 4 is 2 tens × 4 = 8 tens = 80.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Split and multiply.',
      template: '12 × 4 = 10 × 4 + 2 × 4 = {0} + {1} = {2}', blanks: [{ answer: 40 }, { answer: 8 }, { answer: 48 }],
      hint: '10 × 4 = 40.', solution: ['10 × 4 = 40 and 2 × 4 = 8.', '40 + 8 = <b>48</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Tens are easy.',
      template: '30 × 5 = {0} &nbsp;&nbsp; 40 × 2 = {1}', blanks: [{ answer: 150 }, { answer: 80 }],
      hint: '30 × 5 is 3 tens × 5.', solution: ['3 tens × 5 = 15 tens = <b>150</b>.', '4 tens × 2 = 8 tens = <b>80</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Work it out by splitting.',
      template: '13 × 3 = {0}', blanks: [{ answer: 39 }],
      hint: '10 × 3 + 3 × 3.', solution: ['30 + 9 = <b>39</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A box has <b>24</b> colour pencils. The school buys <b>5</b> boxes. How many pencils is that?',
      template: '{0} pencils', blanks: [{ answer: 120 }],
      hint: '20 × 5 and 4 × 5.', solution: ['20 × 5 = 100 and 4 × 5 = 20.', '100 + 20 = <b>120</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Find the missing number.',
      template: '16 × 2 = 10 × 2 + {0} × 2', blanks: [{ answer: 6 }],
      hint: '16 = 10 + ?', solution: ['16 = 10 + 6, so the missing number is <b>6</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'One sack of rice costs <b>$15</b>. Zélia\'s mother buys <b>4</b> sacks for the kiosk. How much does she pay?',
      template: '${0}', blanks: [{ answer: 60 }],
      hint: '10 × 4 and 5 × 4.', solution: ['$40 + $20 = <b>$60</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Split into hundreds, tens and ones.',
      template: '123 × 3 = {0}', blanks: [{ answer: 369 }],
      hint: '100 × 3 + 20 × 3 + 3 × 3.', solution: ['300 + 60 + 9 = <b>369</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Nino says: "19 fives is the same as 20 fives, take away one five." Use his idea.',
      template: '19 × 5 = {0}', blanks: [{ answer: 95 }],
      hint: '20 × 5 = 100.', solution: ['20 × 5 = 100, and one five less: 100 − 5 = <b>95</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'There is a big meeting in Letefoho. The chairs stand in <b>4</b> blocks. Each block has <b>12</b> rows of <b>5</b> chairs. How many chairs are there?',
      template: '{0} chairs', blanks: [{ answer: 240 }],
      hint: 'First find the chairs in one block: 12 × 5.', solution: ['One block: 12 × 5 = 50 + 10 = 60 chairs.', '4 blocks: 60 × 4 = <b>240</b> chairs.'] },
  ],
  adult: '<b>Curriculum link:</b> number and calculation: multiplying a 2-digit number by a 1-digit number. Your child needs the 2, 3, 4 and 5 times tables first. The idea "split into tens and ones" is the reason the written method works.<br><b>Common mistakes:</b> multiplying only the ones (14 × 3 = 12); forgetting to add the parts.<br><b>Tip:</b> put 3 rows of 14 maize grains on the table. Move a stick between the 10 and the 4 in every row. Now your child can see 30 and 12.',
};

// ---------- t08 · How division works ----------
const t08 = {
  id: 'p2t08',
  title: 'How Division Works',
  intro: 'To divide a bigger number, <b>split</b> it into parts that are easy to divide. Divide each part. Then <b>add</b> the answers. For example, 48 ÷ 2 = 40 ÷ 2 + 8 ÷ 2 = 20 + 4 = 24. Check by multiplying back: 24 × 2 = 48.',
  skills: ['Split into easy parts', 'Divide each part', 'Check by multiplying'],
  explore: {
    setup: 'A school in Aileu will plant trees on the hill. <b>2</b> classes share <b>48</b> young trees equally. How many trees does each class get?',
    art: () => split(48, ['40', '8'], { label: '48 split into 40 and 8' }),
    steps: [
      { who: 'chloe', mood: 'think', text: '48 ÷ 2 is not in my tables. Hmm.' },
      { who: 'leo', mood: 'teach', text: 'Split 48 into <b>40</b> and <b>8</b>. Both are easy to share by 2.' },
      { who: 'weiming', text: '40 ÷ 2 = 20 (4 tens shared by 2 is 2 tens). 8 ÷ 2 = 4.' },
      { who: 'leo', mood: 'teach', text: 'Add them: 20 + 4 = <b>24</b> trees for each class. Check: 24 × 2 = 48 ✓' },
      { who: 'arjun', mood: 'happy', text: 'Choose the split that fits the number: 52 ÷ 4 = 40 ÷ 4 + 12 ÷ 4 = 10 + 3 = <b>13</b>.' },
    ],
  },
  keys: [
    { title: 'Split', text: 'Choose parts that divide easily, like 40 and 8 for ÷ 2.' },
    { title: 'Divide each part', text: '40 ÷ 2 = 20 and 8 ÷ 2 = 4.' },
    { title: 'Add', text: '20 + 4 = 24, so 48 ÷ 2 = 24.' },
    { title: 'Check', text: 'Multiply back: 24 × 2 = 48 ✓' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Split and divide.',
      template: '64 ÷ 2 = 60 ÷ 2 + 4 ÷ 2 = {0} + {1} = {2}', blanks: [{ answer: 30 }, { answer: 2 }, { answer: 32 }],
      hint: '6 tens shared by 2 is 3 tens.', solution: ['30 + 2 = <b>32</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Tens are easy.',
      template: '80 ÷ 4 = {0} &nbsp;&nbsp; 90 ÷ 3 = {1}', blanks: [{ answer: 20 }, { answer: 30 }],
      hint: '8 tens ÷ 4 = 2 tens.', solution: ['8 tens ÷ 4 = 2 tens = <b>20</b>.', '9 tens ÷ 3 = 3 tens = <b>30</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'It is Monday, time to raise the flag. <b>36</b> pupils stand in <b>3</b> equal lines. How many pupils are in each line?',
      template: '{0}', blanks: [{ answer: 12 }],
      hint: '30 ÷ 3 + 6 ÷ 3.', solution: ['10 + 2 = <b>12</b> pupils.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Choose a good split.',
      template: '56 ÷ 4 = {0}', blanks: [{ answer: 14 }],
      hint: 'Try 40 and 16.', solution: ['40 ÷ 4 = 10 and 16 ÷ 4 = 4.', '10 + 4 = <b>14</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Find the missing number.',
      template: '{0} ÷ 5 = 12', blanks: [{ answer: 60 }],
      hint: 'Multiply back: 12 × 5.', solution: ['12 × 5 = 60, so the missing number is <b>60</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'On 2 November families visit the graves of their loved ones. Avó Maria has <b>75</b> candles. She ties them in bundles of <b>5</b>. How many bundles does she make?',
      template: '{0} bundles', blanks: [{ answer: 15 }],
      hint: '50 ÷ 5 + 25 ÷ 5.', solution: ['10 + 5 = <b>15</b> bundles.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Split into hundreds, tens and ones.',
      template: '248 ÷ 2 = {0}', blanks: [{ answer: 124 }],
      hint: '200 ÷ 2 + 40 ÷ 2 + 8 ÷ 2.', solution: ['100 + 20 + 4 = <b>124</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: '<b>3</b> fishers go out together. They sell all their fish for <b>$51</b> and share the money equally. How much does each one get?',
      template: '${0}', blanks: [{ answer: 17 }],
      hint: 'Try $30 and $21.', solution: ['$30 ÷ 3 = $10 and $21 ÷ 3 = $7.', '$10 + $7 = <b>$17</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A number divided by 4 is <b>23</b>. What is the number divided by 2?',
      template: '{0}', blanks: [{ answer: 46 }],
      hint: 'First find the number: 23 × 4.', solution: ['The number is 23 × 4 = 92.', '92 ÷ 2 = <b>46</b>.'] },
  ],
  adult: '<b>Curriculum link:</b> number and calculation: dividing a bigger number by a 1-digit number. Your child needs the times tables first. Splitting the number you divide is the idea behind written division.<br><b>Common mistakes:</b> splitting into parts that do not divide exactly (50 and 6 for ÷ 4); forgetting to add the answers.<br><b>Tip:</b> use bundles of ten sticks and loose sticks. Share the bundles first, then the loose sticks. Always check by multiplying back.',
};

// ---------- S1 · Maths Story: the magic square mat ----------
const S1 = {
  id: 'p2S1',
  title: 'The Magic Square Mat',
  intro: 'A <b>magic square</b> is a grid of numbers where every <b>row</b>, every <b>column</b> and both <b>diagonals</b> add up to the <b>same total</b>. An old story from China tells of a turtle with a square like this on its shell. If a 3 × 3 square uses the numbers 1 to 9, the magic total is <b>15</b> and the middle number is <b>5</b>.',
  skills: ['Find the magic total', 'Fill in missing numbers', 'Check every line'],
  explore: {
    setup: 'Nino\'s grandmother weaves mats from palm leaves. A mat like this is called a <b>biti</b>. This biti has 9 big squares in the middle. Avó puts number cards on some of them. "Use every number from 1 to 9 one time," she says. "Every row, every column and both diagonals must have the same total." What are A, B and C?',
    art: () => magic([8, 'A', 6, 3, 5, 'B', 4, 'C', 2], { label: 'A 3 by 3 magic square: top row 8, A, 6; middle row 3, 5, B; bottom row 4, C, 2' }),
    steps: [
      { who: 'chloe', mood: 'think', text: 'First I must know the magic total.' },
      { who: 'leo', mood: 'teach', text: 'Look for a full line. The diagonal with 8, 5 and 2 adds up to <b>15</b>. So every line must make 15.' },
      { who: 'weiming', text: 'Top row: 8 + A + 6 = 15, so A = <b>1</b>.' },
      { who: 'aisyah', text: 'Middle row: 3 + 5 + B = 15, so B = <b>7</b>. Bottom row: 4 + C + 2 = 15, so C = <b>9</b>.' },
      { who: 'leo', mood: 'happy', text: 'Check a column: 1 + 5 + 9 = 15 ✓. Every number from 1 to 9 is used one time. I like this puzzle. In the old story from China, the square is on a turtle\'s shell!' },
    ],
  },
  keys: [
    { title: 'Magic total', text: 'Find one full line and add it up. Every line has the same total.' },
    { title: 'One blank at a time', text: 'Choose a line with only one missing number. Total − the others = the missing number.' },
    { title: '1 to 9 square', text: 'The total of 1 to 9 is 45. Three rows share it, so each row is 45 ÷ 3 = 15.' },
    { title: 'Check', text: 'Check every row, column and diagonal at the end.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'In this magic square, every line adds up to <b>15</b>. What is A?',
      art: magic([2, 7, 6, 9, 5, 1, 4, 'A', 8], { label: 'Magic square: 2, 7, 6; 9, 5, 1; 4, A, 8' }),
      template: 'A = {0}', blanks: [{ answer: 3 }],
      hint: 'Bottom row: 4 + A + 8 = 15.', solution: ['4 + 8 = 12, and 15 − 12 = <b>3</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Avó makes a new square on the mat. What is the magic total?',
      art: magic([4, 9, 2, 3, 5, 7, 8, 1, 6], { label: 'Magic square: 4, 9, 2; 3, 5, 7; 8, 1, 6' }),
      template: '{0}', blanks: [{ answer: 15 }],
      hint: 'Add any row.', solution: ['4 + 9 + 2 = <b>15</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Every line adds up to <b>15</b>. Find A and B.',
      art: magic([6, 1, 8, 'A', 5, 3, 2, 'B', 4], { label: 'Magic square: 6, 1, 8; A, 5, 3; 2, B, 4' }),
      template: 'A = {0}, B = {1}', blanks: [{ answer: 7, label: 'A' }, { answer: 9, label: 'B' }],
      hint: 'Middle row for A, bottom row for B.', solution: ['A + 5 + 3 = 15, so A = <b>7</b>.', '2 + B + 4 = 15, so B = <b>9</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'This square uses 2 to 10. Every line has the same total. Find the total, then A.',
      art: magic([9, 'A', 7, 4, 6, 8, 5, 10, 3], { label: 'Magic square: 9, A, 7; 4, 6, 8; 5, 10, 3' }),
      template: 'total = {0}, A = {1}', blanks: [{ answer: 18, label: 'total' }, { answer: 2, label: 'A' }],
      hint: 'Add the middle row to get the total.', solution: ['4 + 6 + 8 = 18.', '9 + A + 7 = 18, so A = <b>2</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Every line adds up to <b>15</b>. Fill in the missing numbers A, B and C.',
      art: magic([8, 3, 'A', 1, 'B', 9, 'C', 7, 2], { label: 'Magic square: 8, 3, A; 1, B, 9; C, 7, 2' }),
      template: 'A = {0}, B = {1}, C = {2}', blanks: [{ answer: 4, label: 'A' }, { answer: 5, label: 'B' }, { answer: 6, label: 'C' }],
      hint: 'Top row gives A. Middle row gives B.', solution: ['8 + 3 + A = 15, so A = 4.', '1 + B + 9 = 15, so B = 5.', 'C + 7 + 2 = 15, so C = 6. Check the diagonal 4 + 5 + 6 = 15 ✓'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Is this a magic square? Check every row, column and diagonal.',
      art: magic([2, 9, 4, 7, 5, 3, 6, 1, 8], { label: 'Square: 2, 9, 4; 7, 5, 3; 6, 1, 8' }),
      options: ['Yes', 'No'], answer: 0,
      hint: 'Rows, then columns, then the two diagonals.', solution: ['Rows: 15, 15, 15. Columns: 15, 15, 15.', 'Diagonals: 2 + 5 + 8 = 15 and 4 + 5 + 6 = 15. <b>Yes</b>, it is magic.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A magic square uses 1 to 9. The total of 1 + 2 + 3 + … + 9 is 45. Each row adds up to the same number. What is it?',
      template: '{0}', blanks: [{ answer: 15 }],
      hint: 'Three rows share 45 equally.', solution: ['45 ÷ 3 = <b>15</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Zélia adds <b>10</b> to every number in a 1-to-9 magic square. It is still magic! What is the new magic total?',
      template: '{0}', blanks: [{ answer: 45 }],
      hint: 'Each line has 3 numbers, and each number got 10 bigger.', solution: ['Each line gets 3 × 10 = 30 bigger.', '15 + 30 = <b>45</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Only three numbers are given, and every line adds up to <b>15</b>. Find A (top right).',
      art: magic([2, null, 'A', null, 5, null, null, 3, null], { label: 'Square with 2 in the top left, 5 in the middle, 3 in the bottom middle, and A in the top right' }),
      template: 'A = {0}', blanks: [{ answer: 6 }],
      hint: 'First find the top middle number, using the middle column.',
      solution: ['Middle column: top middle + 5 + 3 = 15, so the top middle is 7.', 'Top row: 2 + 7 + A = 15, so A = <b>6</b>.'] },
  ],
  adult: '<b>Curriculum link:</b> an extra puzzle. It practises adding three small numbers and checking, and builds the logical reasoning the national curriculum asks for in siklu 1.<br><b>Where the idea comes from:</b> the 3 × 3 magic square is called the <i>Lo Shu</i>. An old Chinese legend says it was seen on the shell of a turtle. The mat in our story is made up.<br><b>Common mistakes:</b> checking only the rows; forgetting the diagonals.<br><b>Tip:</b> write 1 to 9 on small pieces of paper and move them on a square drawn in the sand. There is only one magic square with 1 to 9 (you can turn it or flip it), and 5 is always in the middle.',
};

// ---------- L1 · Maths in Life: did Tiu Zito really earn $15? ----------
const L1 = {
  id: 'p2L1',
  title: 'Did Tiu Zito Really Earn $15?',
  intro: 'Sometimes a person buys and sells the same thing two times. Then it is easy to get mixed up. Here is the trick. Add <b>all the money that comes in</b>. Then take away <b>all the money that goes out</b>.',
  skills: ['Money in, money out', 'Count each buy and sell', 'Check with a table'],
  explore: {
    setup: 'Tiu Zito mends old bicycles in Baucau and sells them. He <b>buys</b> a bicycle for <b>$30</b> and <b>sells</b> it to a teacher for <b>$35</b>. Later the teacher does not need it any more. Tiu Zito <b>buys</b> it back for <b>$40</b> and <b>sells</b> it to a nurse for <b>$45</b>. Tiu Zito says, "I earned $15." Tia Lurdes says, "No, you earned only $5." Who is right?',
    art: () => bicycle({ label: 'A red second-hand bicycle' }) + trades([['buy', 30], ['sell', 35], ['buy', 40], ['sell', 45]], { label: 'Tiu Zito buys for $30, sells for $35, buys for $40, sells for $45' }),
    steps: [
      { who: 'arjun', mood: 'think', text: 'Tiu Zito thinks: $45 − $30 = $15. Tia Lurdes thinks he lost the first $5 when he paid $40.' },
      { who: 'leo', mood: 'teach', text: 'Let\'s count the money. Money <b>out</b>: $30 + $40 = <b>$70</b>. Money <b>in</b>: $35 + $45 = <b>$80</b>.' },
      { who: 'aisyah', text: '$80 − $70 = <b>$10</b>. So both of them are wrong!' },
      { who: 'leo', mood: 'teach', text: 'Here is another way. The first time he earned $35 − $30 = $5. The second time he earned $45 − $40 = $5. Altogether <b>$10</b>.' },
      { who: 'chloe', mood: 'happy', text: 'Tiu Zito forgot that he paid more the second time: $40, not $30. And Tia Lurdes forgot one of the $5!' },
    ],
  },
  keys: [
    { title: 'Money in − money out', text: 'Add all the selling prices and all the buying prices, then subtract.' },
    { title: 'One pair at a time', text: 'Put each buy with its sell. Earned = sell − buy. Then add the pairs.' },
    { title: 'A loss', text: 'If you sell for less than you paid, you lose money.' },
    { title: 'Write it down', text: 'Write every buy and every sell in a table. Then you do not mix them up.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Tia Celeste buys a chicken for <b>$6</b> and sells it for <b>$9</b>. How much does she earn?',
      template: '${0}', blanks: [{ answer: 3 }], hint: 'Selling price − buying price.', solution: ['$9 − $6 = <b>$3</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'In the story, how much money did Tiu Zito <b>pay out</b> altogether?',
      template: '${0}', blanks: [{ answer: 70 }], hint: 'He bought the bicycle two times.', solution: ['$30 + $40 = <b>$70</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'In the story, how much money did Tiu Zito <b>take in</b> altogether?',
      template: '${0}', blanks: [{ answer: 80 }], hint: 'He sold the bicycle two times.', solution: ['$35 + $45 = <b>$80</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Mana Delfina buys an old radio for <b>$20</b> and sells it for <b>$25</b>. Then she buys it back for <b>$28</b> and sells it for <b>$30</b>. How much does she earn altogether?',
      art: trades([['buy', 20], ['sell', 25], ['buy', 28], ['sell', 30]], { label: 'Buys for $20, sells for $25, buys for $28, sells for $30' }),
      template: '${0}', blanks: [{ answer: 7 }], hint: 'Money in − money out.', solution: ['Money in: $25 + $30 = $55. Money out: $20 + $28 = $48.', '$55 − $48 = <b>$7</b>.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'Maun Edio buys an old football for <b>$5</b> and sells it for <b>$8</b>. Then he buys it back for <b>$10</b> and sells it for <b>$9</b>. Did he earn money or lose money? How much?',
      options: ['Earned $2', 'Earned $4', 'Lost $1', 'Lost $2'], answer: 0,
      hint: 'The first time: $8 − $5. The second time: he paid $10 but got only $9.', solution: ['The first time, he earned $3.', 'The second time, he lost $1.', 'Altogether: $3 − $1 = <b>earned $2</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Tia Ermelinda cooks lunch to sell in Lospalos. She pays <b>$12</b> for rice, fish and vegetables. She sells <b>10</b> plates for <b>$2</b> each. How much does she earn?',
      template: '${0}', blanks: [{ answer: 8 }], hint: 'Money in: 10 × $2.', solution: ['Money in: 10 × $2 = $20.', '$20 − $12 = <b>$8</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Tiu Amaro buys a young goat for <b>$40</b> and sells it for <b>$50</b>. Later he buys the goat back for <b>$45</b> and sells it for <b>$60</b>. How much does he earn altogether?',
      template: '${0}', blanks: [{ answer: 25 }], hint: 'He sold two times: $50 − $40 and $60 − $45.', solution: ['$10 + $15 = <b>$25</b>.', 'Check: money in $110, money out $85, $110 − $85 = $25 ✓'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Tia Olinda bought a pig. She sold it for <b>$80</b> and earned <b>$15</b>. How much did she pay for the pig?',
      template: '${0}', blanks: [{ answer: 65 }], hint: 'Buying price + earnings = selling price.', solution: ['$80 − $15 = <b>$65</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A seller at Comoro market buys <b>3</b> solar lamps for <b>$15</b> each. She sells <b>2</b> lamps for <b>$20</b> each. The last lamp has a scratch, so she sells it for <b>$10</b>. How much does she earn altogether?',
      template: '${0}', blanks: [{ answer: 5 }], hint: 'Money out: 3 × $15.', solution: ['Money out: 3 × $15 = $45.', 'Money in: 2 × $20 + $10 = $50.', '$50 − $45 = <b>$5</b>.'] },
  ],
  adult: '<b>Curriculum link:</b> number and calculation with money in dollars. It builds the problem-solving the national curriculum asks for in siklu 1.<br><b>Where the idea comes from:</b> this is an old "buy and sell two times" puzzle. Many adults get it wrong.<br><b>Common mistakes:</b> subtracting the first buying price from the last selling price; thinking that the second buy "eats" the first $5.<br><b>Tip:</b> act it out. Let bottle tops or stones be the dollars. Do each buy and each sell, then count what is left at the end.',
};

export default { p2t06: t06, p2t07: t07, p2t08: t08, p2S1: S1, p2L1: L1 };
