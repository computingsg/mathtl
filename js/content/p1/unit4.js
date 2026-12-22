// P1 Unit 4 · Calculation Power — original content, set in Timor-Leste.
// Topics: how adding works (tens with tens, ones with ones; column addition); making tens;
// Maths in Life: why there is no $3 note (every amount is easy to make from $1, $2 and $5).
import { svg, T, INK } from './draw.js';
import { blocks } from './unit1.js';

// column addition with place headings; rows: array of numbers; ans: shown answer or null
export function colAdd(rows, { ans = null, label = '', heads = null } = {}) {
  const digits = Math.max(...rows.map(r => String(r).length), ans ? String(ans).length : 0);
  const H = heads || ['hundreds', 'tens', 'ones'].slice(3 - digits);
  const cw = 58, W = 40 + digits * cw + 10;
  let g = '';
  H.forEach((h, i) => { g += T(40 + i * cw + cw / 2, 18, h, { size: 12, fill: '#08696b' }); });
  rows.forEach((r, k) => {
    const s = String(r).padStart(digits, ' ');
    [...s].forEach((d, i) => { if (d !== ' ') g += T(40 + i * cw + cw / 2, 46 + k * 30, d, { size: 22, font: 'Lilita One, sans-serif' }); });
  });
  const ly = 30 + rows.length * 30 + 4;
  g += T(20, 46 + (rows.length - 1) * 30, '+', { size: 22, font: 'Lilita One, sans-serif' });
  g += `<line x1="12" y1="${ly}" x2="${W - 6}" y2="${ly}" stroke="${INK}" stroke-width="2.5"/>`;
  if (ans !== null) [...String(ans).padStart(digits, ' ')].forEach((d, i) => { if (d !== ' ') g += T(40 + i * cw + cw / 2, ly + 28, d, { size: 22, font: 'Lilita One, sans-serif', fill: '#f0523d' }); });
  else for (let i = 0; i < digits; i++) g += `<rect x="${40 + i * cw + 15}" y="${ly + 8}" width="${cw - 30}" height="26" rx="5" fill="#fff4d1" stroke="#f0523d" stroke-width="1.5" stroke-dasharray="4 3"/>`;
  return svg(`0 0 ${W} ${ly + 40}`, g, label || `Column addition of ${rows.join(' and ')}`, `style="max-width:${Math.min(W * 1.2, 270)}px"`);
}
// ten-frames: each array entry is a count up to 10 for one frame; colours per frame
export function tenFrames(counts, { label = '', colors = ['#f0523d', '#3fa7d6', '#5ab14a'] } = {}) {
  const fw = 5 * 22 + 4, W = counts.length * (fw + 12) + 8;
  let g = '';
  counts.forEach((c, f) => {
    const x0 = 8 + f * (fw + 12);
    g += `<rect x="${x0}" y="8" width="${fw}" height="48" rx="4" fill="#fff" stroke="${INK}" stroke-width="1.8"/>`;
    for (let i = 1; i < 5; i++) g += `<line x1="${x0 + 2 + i * 22}" y1="8" x2="${x0 + 2 + i * 22}" y2="56" stroke="${INK}" stroke-width="1"/>`;
    g += `<line x1="${x0}" y1="32" x2="${x0 + fw}" y2="32" stroke="${INK}" stroke-width="1"/>`;
    const parts = Array.isArray(c) ? c : [c];
    let k = 0;
    parts.forEach((n, pi) => { for (let j = 0; j < n; j++, k++) g += `<circle cx="${x0 + 13 + (k % 5) * 22}" cy="${20 + Math.floor(k / 5) * 24}" r="8" fill="${colors[pi % colors.length]}" stroke="${INK}" stroke-width="1.2"/>`; });
  });
  return svg(`0 0 ${W} 64`, g, label || 'ten-frames', `style="max-width:${Math.min(W * 1.4, 420)}px"`);
}
// notes drawn in a row; items like '$5', '$2', '$1'
function money(items, { label = '' } = {}) {
  let g = '', x = 8;
  items.forEach(it => {
    const col = { $1: '#cfe3c4', $2: '#c3dcd6', $5: '#ddd3e6' }[it] || '#ddd';
    g += `<rect x="${x}" y="14" width="86" height="40" rx="3" fill="${col}" stroke="${INK}" stroke-width="1.8"/><rect x="${x + 5}" y="19" width="76" height="30" rx="2" fill="none" stroke="#4c7a5a" stroke-width="1.2"/><circle cx="${x + 62}" cy="34" r="11" fill="#fff" opacity=".6"/>` + T(x + 28, 41, it, { size: 19, font: 'Lilita One, sans-serif' });
    x += 96;
  });
  return svg(`0 0 ${x + 4} 66`, g, label || `Notes: ${items.join(', ')}`, `style="max-width:${Math.min((x + 4) * 1.1, 440)}px"`);
}

// ---------- t09 · How adding works ----------
const t09 = {
  id: 'p1t09',
  title: 'How Adding Works',
  intro: 'To add two big numbers, add <b>tens to tens</b> and <b>ones to ones</b>. Then put them together. 35 + 22: 30 + 20 = 50 and 5 + 2 = 7. The answer is 57. You can also add in <b>columns</b>. Put ones under ones and tens under tens. Start with the <b>ones</b>.',
  skills: ['Split into tens and ones', 'Line up the places', 'Start from the ones'],
  explore: {
    setup: 'Rosa\'s class cleans the beach together. They pick up <b>35</b> plastic bottles on Friday and <b>22</b> on Saturday. How many bottles is that altogether?',
    art: () => blocks(0, 3, 5, { label: '35 as 3 tens and 5 ones' }) + blocks(0, 2, 2, { label: '22 as 2 tens and 2 ones' }),
    steps: [
      { who: 'aisyah', mood: 'think', text: '35 + 22… that is a lot to add!' },
      { who: 'leo', mood: 'teach', text: 'Split each number. 35 is <b>3 tens and 5 ones</b>. 22 is <b>2 tens and 2 ones</b>.' },
      { who: 'arjun', text: 'Tens with tens: 30 + 20 = <b>50</b>. Ones with ones: 5 + 2 = <b>7</b>.' },
      { who: 'leo', mood: 'teach', text: 'Put them together: 50 + 7 = <b>57</b>. In columns, ones go under ones and tens under tens.' },
      { who: 'aisyah', mood: 'happy', text: 'So we picked up <b>57</b> bottles. Now the beach is clean!' },
    ],
  },
  keys: [
    { title: 'Split', text: '35 = 30 + 5 and 22 = 20 + 2.' },
    { title: 'Same places', text: 'Add tens to tens and ones to ones.' },
    { title: 'Columns', text: 'Line up the ones on the right. Start adding from the ones.' },
    { title: 'Ten ones', text: 'If the ones make 10 or more, carry 1 ten to the tens column.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Add by splitting into tens and ones: <b>23 + 14</b>.',
      template: 'tens: {0} &nbsp; ones: {1} &nbsp; answer: {2}', blanks: [{ answer: 30 }, { answer: 7 }, { answer: 37 }],
      hint: '20 + 10 and 3 + 4.', solution: ['Tens: 20 + 10 = 30. Ones: 3 + 4 = 7.', '30 + 7 = <b>37</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Work it out in a column.', art: colAdd([41, 36], { label: 'Column addition: 41 plus 36' }),
      template: '41 + 36 = {0}', blanks: [{ answer: 77 }], hint: 'Ones first: 1 + 6. Then tens: 4 + 3.', solution: ['Ones: 1 + 6 = 7. Tens: 4 + 3 = 7.', '41 + 36 = <b>77</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Work it out.', template: '52 + 7 = {0}', blanks: [{ answer: 59 }],
      hint: '7 is only ones. Add it to the 2 ones.', solution: ['52 = 50 + 2. 2 + 7 = 9.', '50 + 9 = <b>59</b>.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'Which shows <b>34 + 5</b> lined up correctly?',
      options: ['5 under the 3', '5 under the 4', '5 to the left of the 3'], answer: 1,
      hint: '5 is a ones number. Where are the ones in 34?', solution: ['The 4 in 34 is in the ones place.', 'So the 5 goes <b>under the 4</b>: 34 + 5 = 39.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'The ones make more than 10. Work it out.', art: colAdd([38, 25], { label: 'Column addition: 38 plus 25' }),
      template: '38 + 25 = {0}', blanks: [{ answer: 63 }], hint: 'Ones: 8 + 5 = 13. That is 1 ten and 3 ones.', solution: ['Ones: 8 + 5 = 13. Write 3, carry 1 ten.', 'Tens: 3 + 2 + 1 = 6. Answer: <b>63</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Nino\'s family dries fish in the sun on Atauro. They dry <b>46</b> fish on Friday and <b>27</b> fish on Saturday. How many fish is that altogether?',
      template: '{0} fish', blanks: [{ answer: 73 }], hint: 'Tens: 40 + 20. Ones: 6 + 7.', solution: ['Tens: 40 + 20 = 60. Ones: 6 + 7 = 13.', '60 + 13 = <b>73</b> fish.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A peek at bigger numbers. Add hundreds to hundreds, tens to tens, ones to ones.', art: colAdd([125, 243], { label: 'Column addition: 125 plus 243' }),
      template: '125 + 243 = {0}', blanks: [{ answer: 368 }], hint: '100 + 200, 20 + 40, 5 + 3.', solution: ['Hundreds: 3. Tens: 6. Ones: 8.', '125 + 243 = <b>368</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Work it out. Watch the ones!', template: '168 + 215 = {0}', blanks: [{ answer: 383 }],
      hint: 'Ones: 8 + 5 = 13. Carry 1 ten.', solution: ['Ones: 13, write 3 carry 1. Tens: 6 + 1 + 1 = 8. Hundreds: 1 + 2 = 3.', 'Answer: <b>383</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Zélia thinks of a number. She adds <b>25</b> and gets <b>61</b>. What is her number?',
      template: '{0}', blanks: [{ answer: 36 }], hint: 'What adds to 25 to make 61? Tens first, then ones.', solution: ['25 + 30 = 55, and 55 + 6 = 61.', 'So she added 36: her number is <b>36</b>. Check: 36 + 25 = 61 ✓.'] },
  ],
  adult: '<b>Curriculum link:</b> calculation: adding with tens and ones, with and without carrying. It builds the reasoning the national curriculum asks for in siklu 1. Sums with hundreds (g, h) are an extra step.<br><b>Common mistakes:</b> lining numbers up on the left instead of the right; forgetting to add the carried ten.<br><b>Tip:</b> use sticks tied in bundles of ten, and loose sticks. When you have 10 loose sticks, tie them into a new bundle.',
};

// ---------- t10 · Making tens ----------
const t10 = {
  id: 'p1t10',
  title: 'Making Tens',
  intro: 'Ten is a friendly number. Look for pairs that <b>make 10</b>: 1 + 9, 2 + 8, 3 + 7, 4 + 6, 5 + 5. Add those first. For 9 + 6, take <b>1</b> from the 6 and give it to the 9. Now it is 10 + 5 = 15.',
  skills: ['Number bonds to 10', 'Pair numbers that make 10', 'Borrow to make a ten'],
  explore: {
    setup: 'It is coffee harvest in Ermera. Tomás\'s family picks coffee for four days. They fill <b>7</b> baskets, then <b>8</b>, then <b>3</b>, then <b>2</b>. Zélia adds them all in her head, very fast. How?',
    art: () => tenFrames([[7, 3], [8, 2]], { label: 'Two full ten-frames for the baskets: 7 red and 3 blue make 10; 8 red and 2 blue make 10' }),
    steps: [
      { who: 'arjun', mood: 'think', text: '7 + 8 = 15, then 15 + 3 = 18, then 18 + 2 = 20. Phew!' },
      { who: 'leo', mood: 'teach', text: 'Look for <b>friends of ten</b>. 7 and 3 make 10. 8 and 2 make 10.' },
      { who: 'chloe', text: 'So 7 + 3 = 10 and 8 + 2 = 10. And 10 + 10 = <b>20</b> baskets. Easy!' },
      { who: 'leo', mood: 'teach', text: 'You can add in <b>any order</b>. The total stays the same. So pick the order that makes tens.' },
      { who: 'arjun', mood: 'happy', text: 'Friends of ten make adding super fast!' },
    ],
  },
  keys: [
    { title: 'Friends of 10', text: '1 + 9, 2 + 8, 3 + 7, 4 + 6, 5 + 5.' },
    { title: 'Any order', text: 'Swap the order of adding to pair up tens.' },
    { title: 'Borrow 1', text: '9 + 6 = 10 + 5. Take 1 from the 6 to fill the 9 up to 10.' },
    { title: 'Near ten', text: '19 + 6: make 20 first, then add the rest: 20 + 5 = 25.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Make a ten first.', template: '6 + 9 + 4 = {0}', blanks: [{ answer: 19 }],
      hint: '6 + 4 = 10.', solution: ['6 + 4 = 10.', '10 + 9 = <b>19</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Borrow 1 to make a ten.', art: tenFrames([[9, 1], [0, 6]], { label: '9 + 7 shown as a full ten-frame (9 red and 1 blue) and 6 more blue' }),
      template: '9 + 7 = {0}', blanks: [{ answer: 16 }], hint: 'Move 1 from the 7 to the 9.', solution: ['9 + 1 = 10, and 7 − 1 = 6 is left.', '10 + 6 = <b>16</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Work it out.', template: '8 + 5 = {0}', blanks: [{ answer: 13 }],
      hint: '8 needs 2 to make 10.', solution: ['8 + 2 = 10, and 5 − 2 = 3 is left.', '10 + 3 = <b>13</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Make a ten first.', template: '13 + 8 + 7 = {0}', blanks: [{ answer: 28 }],
      hint: '3 + 7 = 10, so 13 + 7 = 20.', solution: ['13 + 7 = 20.', '20 + 8 = <b>28</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Pair up the friends of ten.', template: '1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 = {0}', blanks: [{ answer: 45 }],
      hint: '1 + 9, 2 + 8, 3 + 7, 4 + 6, and 5 is left.', solution: ['Four pairs make 10 each: 40.', '40 + 5 = <b>45</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Make 20 first.', template: '19 + 6 = {0}', blanks: [{ answer: 25 }],
      hint: '19 + 1 = 20.', solution: ['19 + 1 = 20, and 6 − 1 = 5 is left.', '20 + 5 = <b>25</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Adding 9 is like adding 10 and taking away 1.', template: '28 + 9 = {0}', blanks: [{ answer: 37 }],
      hint: '28 + 10 = 38. Then take away 1.', solution: ['28 + 10 = 38.', '38 − 1 = <b>37</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Pair up the numbers cleverly.', template: '2 + 4 + 6 + 8 + 12 + 14 + 16 + 18 = {0}', blanks: [{ answer: 80 }],
      hint: '2 + 18, 4 + 16, …', solution: ['2 + 18 = 20, 4 + 16 = 20, 6 + 14 = 20, 8 + 12 = 20.', '20 + 20 + 20 + 20 = <b>80</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Rosa has <b>17</b> marbles. Nino gives her <b>9</b>, and Zélia gives her <b>3</b>. How many does she have now?',
      template: '{0} marbles', blanks: [{ answer: 29 }], hint: '17 + 3 = 20 first.', solution: ['17 + 3 = 20.', '20 + 9 = <b>29</b> marbles.'] },
  ],
  adult: '<b>Curriculum link:</b> calculation: pairs that make 10, used to add quickly. It builds the reasoning the national curriculum asks for in siklu 1. The long lists (e, h) are extra challenges.<br><b>Common mistakes:</b> always adding left to right instead of looking for tens; borrowing 1 but forgetting to take it away from the other number.<br><b>Tip:</b> put 10 maize grains in your hand. Show some and hide the rest. Your child says how many are hidden.',
};

// ---------- L1 · Maths in Life: Why is there no $3 note? ----------
const L1 = {
  id: 'p1L1',
  title: 'Why Is There No $3 Note?',
  intro: 'We pay with dollar notes and centavo coins. There are notes for <b>$1</b>, <b>$2</b> and <b>$5</b>. There is no $3 note and no $4 note. Do we need them? No! With $1, $2 and $5 you can make <b>every</b> amount from $1 to $10. You need only a few notes. (We do not often see a $2 note. The 200-centavo coin is also worth $2.)',
  skills: ['Make amounts with $1, $2 and $5', 'Use as few notes as possible', 'Count the ways'],
  explore: {
    setup: 'Zélia and her mum are at Comoro market. A big fish costs <b>$3</b>. Mum has $1, $2 and $5 notes. "Why is there no $3 note?" asks Zélia. Can Mum pay exactly $3?',
    art: () => money(['$1', '$2', '$5'], { label: 'Three notes: $1, $2 and $5' }),
    steps: [
      { who: 'chloe', mood: 'think', text: 'I see $1, $2 and $5. No $3.' },
      { who: 'leo', mood: 'teach', text: 'What makes $3? <b>$2 + $1</b> = $3. Just two notes!' },
      { who: 'weiming', text: 'And $4 is <b>$2 + $2</b>. $6 is $5 + $1. $7 is $5 + $2. $8 is $5 + $2 + $1.' },
      { who: 'leo', mood: 'teach', text: 'Every amount up to $10 needs only <b>3 notes or fewer</b>. So we do not need a $3 note.' },
      { who: 'chloe', mood: 'happy', text: 'So Mum pays with one $2 note and one $1 note. Now I know why!' },
    ],
  },
  keys: [
    { title: 'Coins too', text: 'There is no 15-centavo coin. We pay 10 centavos + 5 centavos.' },
    { title: 'Make $3', text: '$3 = $2 + $1. $4 = $2 + $2.' },
    { title: 'Fewest notes', text: 'Start with the biggest note that fits. Then add smaller ones.' },
    { title: 'Many ways', text: 'An amount can often be made in more than one way.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How much money is this?', art: money(['$5', '$2', '$1']),
      template: '${0}', blanks: [{ answer: 8 }], hint: '5 + 2 + 1.', solution: ['$5 + $2 + $1 = <b>$8</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'You can use $1, $2 and $5 notes. What is the <b>fewest</b> number of notes that make <b>$7</b>?',
      template: '{0} notes', blanks: [{ answer: 2 }], hint: 'Start with a $5 note.', solution: ['$7 = $5 + $2.', 'That is <b>2</b> notes.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Nino\'s dad buys a sun hat for <b>$4</b>. He pays with a <b>$5</b> note. How much change does he get?',
      template: '${0}', blanks: [{ answer: 1 }], hint: '5 − 4.', solution: ['$5 − $4 = <b>$1</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A chicken costs <b>$9</b>. You can use $1, $2 and $5 notes. What is the <b>fewest</b> number of notes that make $9?',
      template: '{0} notes', blanks: [{ answer: 3 }], hint: '$5 first, then $4 more.', solution: ['$9 = $5 + $2 + $2.', 'That is <b>3</b> notes.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'You have only <b>$1</b> notes and <b>$2</b> notes. How many different ways can you make <b>$5</b>?',
      template: '{0} ways', blanks: [{ answer: 3 }], hint: 'Try no $2 note, then one, then two.', solution: ['No $2 note: $1 + $1 + $1 + $1 + $1. One $2 note: $2 + $1 + $1 + $1. Two $2 notes: $2 + $2 + $1.', 'That is <b>3</b> ways.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Rosa\'s aunt sells vegetables. She has two <b>$5</b> notes and three <b>$2</b> coins (the 200-centavo coin). How much money does she have?',
      template: '${0}', blanks: [{ answer: 16 }], hint: '5 + 5 = 10, then 2 + 2 + 2.', solution: ['$5 + $5 = $10. $2 + $2 + $2 = $6.', '$10 + $6 = <b>$16</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Tomás\'s grandpa has <b>one</b> $1 note, <b>one</b> $2 note and <b>one</b> $5 note. He can use one, two or all three of them. How many <b>different amounts</b> can he pay exactly?',
      template: '{0} amounts', blanks: [{ answer: 7 }], hint: 'List them: $1, $2, $5, $1 + $2, …', solution: ['$1, $2, $5, $3 ($1 + $2), $6 ($1 + $5), $7 ($2 + $5), $8 (all three).', 'That is <b>7</b> different amounts.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A big sack of rice costs <b>$18</b>. You can use $1, $2 and $5 notes. What is the <b>fewest</b> number of notes that make $18?',
      template: '{0} notes', blanks: [{ answer: 5 }], hint: 'Use as many $5 notes as you can.', solution: ['$5 + $5 + $5 = $15, then $3 more = $2 + $1.', 'That is 3 + 2 = <b>5</b> notes.'] },
  ],
  adult: '<b>About this page:</b> Timor-Leste uses US dollar notes ($1, $2, $5, $10, $20, $50, $100) and its own centavo coins (1, 5, 10, 25, 50, 100, 200). From $1, $2 and $5 every amount up to $10 takes at most three pieces, so a $3 or $4 note is not needed. The $2 note is rare here; if you have none, use the 200-centavo coin.<br><b>Curriculum link:</b> number and money: making amounts, giving change. Finding the fewest notes and counting the ways (d, e, g, h) are extra challenges.<br><b>Common mistakes:</b> stopping after the first way that works; thinking that more notes always means more money.<br><b>Tip:</b> play kiosk with real coins, or stones marked 5, 10, 25 and 50. Ask your child to pay with the fewest coins.',
};

export default { p1t09: t09, p1t10: t10, p1L1: L1 };
