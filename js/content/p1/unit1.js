// P1 Unit 1 · Number Sense — original content, set in Timor-Leste.
// Topics: place value (tens and ones, then hundreds), writing numbers, reading numbers.
import { svg, T, INK } from './draw.js';

// base-ten blocks: h hundreds (big squares), t tens (rods), o ones (cubes)
export function blocks(h, t, o, { label = '' } = {}) {
  let g = '', x = 10;
  const u = 7;
  for (let i = 0; i < h; i++) {
    g += `<rect x="${x}" y="8" width="${10 * u}" height="${10 * u}" fill="#ffd27a" stroke="${INK}" stroke-width="1.6"/>`;
    for (let k = 1; k < 10; k++) g += `<path d="M${x + k * u} 8 V${8 + 10 * u} M${x} ${8 + k * u} H${x + 10 * u}" stroke="#c99a3b" stroke-width="0.8"/>`;
    x += 10 * u + 12;
  }
  for (let i = 0; i < t; i++) {
    g += `<rect x="${x}" y="8" width="${u}" height="${10 * u}" fill="#3fa7d6" stroke="${INK}" stroke-width="1.4"/>`;
    for (let k = 1; k < 10; k++) g += `<path d="M${x} ${8 + k * u} h${u}" stroke="#1f6fbf" stroke-width="0.8"/>`;
    x += u + 6;
  }
  if (t) x += 6;
  for (let i = 0; i < o; i++) {
    const cx = x + (i % 5) * (u + 4), cy = 8 + 10 * u - u - Math.floor(i / 5) * (u + 4);
    g += `<rect x="${cx}" y="${cy}" width="${u}" height="${u}" fill="#f0523d" stroke="${INK}" stroke-width="1.2"/>`;
  }
  x += Math.min(o, 5) * (u + 4);
  const W = Math.max(x + 8, 60);
  return svg(`0 0 ${W} ${10 * u + 18}`, g, label || `${h} hundreds, ${t} tens and ${o} ones in base-ten blocks`, `style="max-width:${Math.min(W * 1.3, 440)}px"`);
}

// place-value chart; cells may be numbers, '' (empty) or '?' (to find)
export function pvChart(heads, cells, { label = '' } = {}) {
  const cw = 64, W = heads.length * cw + 20;
  let g = '';
  heads.forEach((h, i) => {
    const x = 10 + i * cw;
    g += `<rect x="${x}" y="8" width="${cw}" height="30" fill="#e7f6f4" stroke="${INK}" stroke-width="1.6"/>` + T(x + cw / 2, 28, h, { size: 13 });
    g += `<rect x="${x}" y="38" width="${cw}" height="40" fill="#fff" stroke="${INK}" stroke-width="1.6"/>`;
    const c = cells[i];
    if (c === '?') g += `<rect x="${x + 18}" y="46" width="28" height="26" rx="5" fill="#fff4d1" stroke="#f0523d" stroke-width="1.6" stroke-dasharray="4 3"/>` + T(x + cw / 2, 66, '?', { size: 18, fill: '#f0523d' });
    else if (c !== '') g += T(x + cw / 2, 68, String(c), { size: 24, font: 'Lilita One, sans-serif' });
  });
  return svg(`0 0 ${W} 86`, g, label || 'place-value chart', `style="max-width:${Math.min(W * 1.2, 360)}px"`);
}

// abacus with rods (left = highest place); beads[i] = number of beads on rod i
export function abacus(heads, beads, { label = '' } = {}) {
  const cw = 56, W = heads.length * cw + 24;
  let g = `<rect x="8" y="104" width="${W - 16}" height="12" rx="4" fill="#c98b4a" stroke="${INK}" stroke-width="1.5"/>`;
  heads.forEach((h, i) => {
    const x = 12 + cw / 2 + i * cw;
    g += `<path d="M${x} 10 V104" stroke="${INK}" stroke-width="3"/>`;
    for (let b = 0; b < beads[i]; b++) g += `<ellipse cx="${x}" cy="${96 - b * 9.5}" rx="15" ry="5" fill="${['#f0523d', '#3fa7d6', '#5ab14a', '#f2a516'][i % 4]}" stroke="${INK}" stroke-width="1.2"/>`;
    g += T(x, 134, h, { size: 12 });
  });
  return svg(`0 0 ${W} 142`, g, label || 'abacus', `style="max-width:${Math.min(W * 1.2, 340)}px"`);
}

// bread rolls for the kiosk: `bags` bags of ten and `loose` single rolls
function rolls(bags, loose, { label = '' } = {}) {
  const roll = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="5.5" fill="#eda54a" stroke="${INK}" stroke-width="1.2"/><path d="M${x - 4} ${y - 1} q4 -3 8 0" fill="none" stroke="#8a4315" stroke-width="1.2"/>`;
  let g = '';
  for (let b = 0; b < bags; b++) {
    const x = 8 + b * 50;
    g += `<path d="M${x} 24 q21 -10 42 0 v70 q-21 6 -42 0z" fill="#e7f6f4" stroke="${INK}" stroke-width="1.8"/><path d="M${x + 13} 19 q8 -14 16 0" fill="none" stroke="#d7263d" stroke-width="3"/>`;
    for (let i = 0; i < 10; i++) g += roll(x + 12 + (i % 2) * 18, 33 + Math.floor(i / 2) * 13);
    g += T(x + 21, 114, '10', { size: 15, font: 'Lilita One, sans-serif', fill: '#08696b' });
  }
  for (let i = 0; i < loose; i++) g += roll(18 + bags * 50 + (i % 2) * 22, 59 + Math.floor(i / 2) * 13);
  g += T(29 + bags * 50, 114, loose, { size: 15, font: 'Lilita One, sans-serif', fill: '#f0523d' });
  return svg(`0 0 ${64 + bags * 50} 122`, g, label, 'style="max-width:440px"');
}

// ---------- t01 · Place value ----------
const t01 = {
  id: 'p1t01',
  title: 'Tens and Ones: Place Value',
  intro: 'Look <b>where</b> a digit sits. Its place tells you what it is worth. In <b>36</b>, the 3 is in the <b>tens</b> place. It means 3 tens, or 30. The 6 is in the <b>ones</b> place. It means 6 ones.',
  skills: ['Tens and ones', 'The same digit, different values', 'Hundreds (a peek ahead)'],
  explore: {
    setup: 'Zélia counts bread rolls for her family\'s kiosk. There are <b>6</b> bags of ten and <b>6</b> loose rolls. She writes <b>66</b>. "The two 6s look the same," she says. "Do they mean the same thing?"',
    art: () => rolls(6, 6, { label: '6 bags with 10 bread rolls in each, and 6 loose bread rolls' }) + blocks(0, 6, 6, { label: '66 in base-ten blocks: 6 tens rods and 6 ones cubes' }),
    steps: [
      { who: 'chloe', mood: 'think', text: 'They are both 6. So they are the same… right?' },
      { who: 'leo', mood: 'teach', text: 'Look at <b>where</b> each 6 sits. The 6 on the right is in the <b>ones</b> place. It is the 6 loose rolls.' },
      { who: 'arjun', text: 'The 6 on the left is in the <b>tens</b> place. It is the 6 bags of ten: <b>60</b> rolls!' },
      { who: 'leo', mood: 'teach', text: 'So 66 = 60 + 6. Same digit, different place, <b>different value</b>.' },
      { who: 'chloe', mood: 'happy', text: '6 bags of ten is much more bread than 6 loose rolls!' },
    ],
  },
  keys: [
    { title: 'Ones', text: 'The digit on the right counts single ones.' },
    { title: 'Tens', text: 'The next digit to the left counts groups of 10.' },
    { title: 'Place matters', text: 'In 66, the left 6 means 60 and the right 6 means 6.' },
    { title: '10 ones = 1 ten', text: 'When you have 10 ones, swap them for 1 ten.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How many tens and ones are there in <b>47</b>?',
      art: blocks(0, 4, 7, { label: '4 tens rods and 7 ones cubes' }),
      template: '47 = {0} tens and {1} ones', blanks: [{ answer: 4 }, { answer: 7 }],
      hint: 'Count the long rods (tens) and the small cubes (ones).', solution: ['There are 4 rods of ten and 7 single cubes.', '47 = <b>4</b> tens and <b>7</b> ones.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Write the number.',
      template: '5 tens and 2 ones = {0}', blanks: [{ answer: 52 }],
      hint: '5 tens is 50.', solution: ['5 tens = 50 and 2 ones = 2.', '50 + 2 = <b>52</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'In <b>83</b>, what is the <b>8</b> worth?',
      template: '{0}', blanks: [{ answer: 80 }],
      hint: 'Which place is the 8 in?', solution: ['The 8 is in the tens place.', 'It means 8 tens = <b>80</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'In <b>55</b>, the left 5 is worth how much <b>more</b> than the right 5?',
      template: '{0}', blanks: [{ answer: 45 }],
      hint: 'The left 5 is worth 50. The right 5 is worth 5.', solution: ['Left 5 = 50, right 5 = 5.', '50 − 5 = <b>45</b> more.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Tomás helps to plant young coffee trees. He plants <b>3</b> rows of <b>10</b>. There are <b>14</b> more in the basket. How many young trees are there altogether?',
      template: '{0}', blanks: [{ answer: 44 }],
      hint: '14 = 1 ten and 4 ones.', solution: ['3 rows of 10 = 30 young trees.', '30 + 14 = <b>44</b>. (14 ones = 1 ten and 4 ones, so 4 tens and 4 ones.)'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A 2-digit number has <b>7</b> in the ones place. Its tens digit is <b>2 less</b> than its ones digit. What is the number?',
      template: '{0}', blanks: [{ answer: 57 }],
      hint: 'The tens digit is 7 − 2.', solution: ['Tens digit = 7 − 2 = 5.', 'The number is <b>57</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A peek at <b>hundreds</b>: 10 tens make 1 hundred. Write the number shown.',
      art: blocks(2, 3, 5, { label: '2 big squares of one hundred, 3 tens rods and 5 ones cubes' }),
      template: '{0}', blanks: [{ answer: 235 }],
      hint: 'Each big square is 100.', solution: ['2 hundreds = 200, 3 tens = 30, 5 ones = 5.', '200 + 30 + 5 = <b>235</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A 2-digit number: the tens digit is <b>3 times</b> the ones digit, and the two digits add up to <b>8</b>. What is the number?',
      template: '{0}', blanks: [{ answer: 62 }],
      hint: 'Try ones digits 1, 2, 3 … and check both clues.', solution: ['Ones 1 → tens 3, sum 4 ✗. Ones 2 → tens 6, sum 8 ✓.', 'The number is <b>62</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'How many 2-digit numbers have a tens digit <b>bigger</b> than the ones digit, and the ones digit is <b>7</b>?',
      template: '{0}', blanks: [{ answer: 2 }],
      hint: 'The tens digit must be 8 or 9.', solution: ['Tens digit bigger than 7: 8 or 9.', 'The numbers are 87 and 97: <b>2</b> numbers.'] },
  ],
  adult: '<b>Curriculum link:</b> number: place value, tens and ones. It builds the logical reasoning the national curriculum asks for in siklu 1. The question on hundreds (g) is an extra step.<br><b>Common mistakes:</b> reading the value of a digit as just the digit (saying the 8 in 83 is worth 8); forgetting to regroup 10 loose ones into a ten.<br><b>Tip:</b> tie small sticks or palm-leaf ribs into bundles of ten with string. Put the bundles on the left and the loose sticks on the right.',
};

// ---------- t02 · Writing numbers ----------
const t02 = {
  id: 'p1t02',
  title: 'Writing Numbers',
  intro: 'To write a number, start from the <b>biggest</b> place. Then go right. If a place has <b>nothing</b>, write <b>0</b> there. The 0 holds the place. 1 hundred and 5 ones is <b>105</b>, not 15!',
  skills: ['Write from the biggest place', 'Zero holds a place', 'Numbers from an abacus'],
  explore: {
    setup: 'Nino\'s mum sells fish. Today she counts the money she has saved. There is <b>1</b> $100 note, there are <b>no</b> $10 notes, and there are <b>4</b> $1 notes. Nino writes <b>$14</b>. Is he right?',
    art: () => pvChart(['hundreds', 'tens', 'ones'], [1, '?', 4], { label: 'Place-value chart: 1 hundred, a missing tens digit, 4 ones' }),
    steps: [
      { who: 'weiming', mood: 'think', text: 'I see a 1 and a 4, so I wrote 14.' },
      { who: 'leo', mood: 'teach', text: 'Let\'s put them in a chart. Hundreds: <b>1</b>. Tens: <b>none</b>. Ones: <b>4</b>.' },
      { who: 'aisyah', text: 'If we leave out the tens, the 1 looks like 1 ten. That is only $14!' },
      { who: 'leo', mood: 'teach', text: 'So we write <b>0</b> in the tens place: <b>104</b>. Mum has <b>$104</b>.' },
      { who: 'weiming', mood: 'happy', text: 'Zero is small, but it does an important job!' },
    ],
  },
  keys: [
    { title: 'Biggest place first', text: 'Write hundreds, then tens, then ones.' },
    { title: 'Zero holds a place', text: 'An empty place gets a 0: 1 hundred, 0 tens, 4 ones is 104.' },
    { title: 'No zero at the front', text: 'A number never starts with 0. We write 27, not 027.' },
    { title: 'Check', text: 'Read it back: does each digit sit in the right place?' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Write the number: <b>6 tens</b> and <b>0 ones</b>.',
      template: '{0}', blanks: [{ answer: 60 }], hint: 'The ones place is empty, so put a 0 there.', solution: ['6 tens and 0 ones is <b>60</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Write the number shown on the abacus.',
      art: abacus(['tens', 'ones'], [3, 8], { label: 'Abacus with 3 beads on the tens rod and 8 beads on the ones rod' }),
      template: '{0}', blanks: [{ answer: 38 }], hint: 'Count the beads on each rod.', solution: ['Tens rod: 3. Ones rod: 8.', 'The number is <b>38</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Write the number: <b>1 hundred</b>, <b>0 tens</b> and <b>0 ones</b>.',
      template: '{0}', blanks: [{ answer: 100 }], hint: 'Both empty places need a 0.', solution: ['1 hundred, 0 tens, 0 ones = <b>100</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Write the number shown on the abacus.',
      art: abacus(['hundreds', 'tens', 'ones'], [2, 0, 7], { label: 'Abacus with 2 beads on the hundreds rod, none on the tens rod and 7 on the ones rod' }),
      template: '{0}', blanks: [{ answer: 207 }], hint: 'The tens rod has no beads. What do you write there?', solution: ['Hundreds 2, tens 0, ones 7.', 'The number is <b>207</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Write the number: <b>4 ones</b> and <b>9 tens</b>. (Careful: the order is mixed up!)',
      template: '{0}', blanks: [{ answer: 94 }], hint: 'Put the tens on the left.', solution: ['9 tens = 90, 4 ones = 4.', '90 + 4 = <b>94</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Write the number: <b>3 hundreds</b> and <b>5 ones</b>.',
      template: '{0}', blanks: [{ answer: 305 }], hint: 'There are no tens. Hold the place with a 0.', solution: ['Hundreds 3, tens 0, ones 5.', 'The number is <b>305</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Zélia draws two circles in the sand: <b>tens</b> and <b>ones</b>. She has <b>5</b> small stones. She puts all 5 in the circles. A stone in the tens circle is worth 10. A stone in the ones circle is worth 1. What is the <b>biggest</b> number she can make? What is the <b>smallest</b>?',
      template: 'biggest {0}, smallest {1}', blanks: [{ answer: 50 }, { answer: 5 }],
      hint: 'To make it big, put the stones in the tens circle.', solution: ['All 5 stones in the tens circle: <b>50</b>.', 'All 5 stones in the ones circle: <b>5</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Now Zélia has <b>3</b> stones and the same two circles, <b>tens</b> and <b>ones</b>. She uses all 3 stones each time. How many different numbers can she make?',
      template: '{0}', blanks: [{ answer: 4 }],
      hint: 'There can be 0, 1, 2 or 3 stones in the tens circle.', solution: ['Tens 3, ones 0: 30. Tens 2, ones 1: 21. Tens 1, ones 2: 12. Tens 0, ones 3: 3.', 'That is <b>4</b> numbers.'] },
  ],
  adult: '<b>Curriculum link:</b> number: writing numbers with place value. It builds the reasoning the national curriculum asks for in siklu 1. Numbers with hundreds (c, d, f) are an extra step.<br><b>Common mistakes:</b> leaving out the 0 that holds an empty place (writing 35 for 3 hundreds and 5 ones); writing the digits in the order they are given instead of by place.<br><b>Tip:</b> draw two or three circles on the ground. Put stones in them, say how many are in each, then write the number.',
};

// ---------- t03 · Reading numbers ----------
const t03 = {
  id: 'p1t03',
  title: 'Reading Numbers',
  intro: 'We read a number from the <b>left</b>: hundreds, then tens, then ones. Say "hundred", then "<b>and</b>", then the rest. <b>245</b> is "two hundred and forty-five". We do not say a <b>0</b>. <b>307</b> is "three hundred and seven". <b>50</b> is "fifty".',
  skills: ['Read from the left', 'Zeros are silent', 'Number words'],
  explore: {
    setup: 'The board at Rosa\'s school says <b>170 pupils</b>. Tomás reads "one seven zero". Rosa reads "one hundred and seventy". Who reads it the right way?',
    art: () => pvChart(['hundreds', 'tens', 'ones'], [1, 7, 0], { label: 'Place-value chart: 1 hundred, 7 tens, 0 ones' }),
    steps: [
      { who: 'arjun', mood: 'think', text: 'I just say each digit. One, seven, zero.' },
      { who: 'leo', mood: 'teach', text: 'That is fine for a phone number, Tomás. But here we tell <b>how many</b>. So we read by places. Hundreds: <b>1</b>, so "one hundred".' },
      { who: 'aisyah', text: 'Tens: <b>7</b>, so "seventy". Ones: <b>0</b>, so we say nothing!' },
      { who: 'leo', mood: 'teach', text: 'Put it together: "one hundred <b>and</b> seventy". We do not say the zero.' },
      { who: 'arjun', mood: 'happy', text: 'So the school has "one hundred and seventy pupils". Got it!' },
    ],
  },
  keys: [
    { title: 'Left to right', text: 'Read the hundreds, then the tens and ones.' },
    { title: 'Say "and"', text: 'After "hundred", say "and": one hundred and six.' },
    { title: 'Zeros are silent', text: '307 is "three hundred and seven". 50 is "fifty".' },
    { title: 'Teens are special', text: '11 to 19 have their own words: eleven, twelve, … nineteen.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'How do we read <b>48</b>?',
      options: ['four eight', 'forty-eight', 'eighty-four'], answer: 1,
      hint: '4 tens is forty.', solution: ['4 tens = forty, 8 ones = eight.', 'We say "<b>forty-eight</b>".'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Write in numerals: <b>sixty-three</b>.',
      template: '{0}', blanks: [{ answer: 63 }], hint: 'Sixty is 6 tens.', solution: ['Sixty = 60, three = 3.', 'The number is <b>63</b>.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'How do we read <b>15</b>?',
      options: ['fifty', 'fifteen', 'one five'], answer: 1,
      hint: 'Numbers from 11 to 19 have special names.', solution: ['15 is 1 ten and 5 ones: "<b>fifteen</b>".', 'Fifty is 50, which is different.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'How do we read <b>209</b>?',
      options: ['two hundred and ninety', 'two hundred and nine', 'twenty-nine'], answer: 1,
      hint: 'The tens place is 0. Zeros are silent.', solution: ['Hundreds: two hundred. Tens: 0 (silent). Ones: nine.', 'We say "<b>two hundred and nine</b>".'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Write in numerals: <b>four hundred and eleven</b>.',
      template: '{0}', blanks: [{ answer: 411 }], hint: 'Eleven is 1 ten and 1 one.', solution: ['Four hundred = 400, eleven = 11.', '400 + 11 = <b>411</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Write in numerals: <b>one hundred and eighty</b>.',
      template: '{0}', blanks: [{ answer: 180 }], hint: 'Eighty is 8 tens and 0 ones.', solution: ['One hundred = 100, eighty = 80.', '100 + 80 = <b>180</b>.'] },
    { id: 'g', level: 3, type: 'mcq', prompt: 'We say the hundreds first. In which number is there <b>nothing more</b> to say after the hundreds?',
      options: ['105', '300', '250', '119'], answer: 1,
      hint: 'Look for a number with 0 tens and 0 ones.', solution: ['105: one hundred and five. 250: two hundred and fifty. 119: one hundred and nineteen.', '<b>300</b> is just "three hundred".'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Zélia reads a number as "five hundred and five". Nino writes it as <b>5005</b>. What should he have written?',
      template: '{0}', blanks: [{ answer: 505 }], hint: 'Put it in a hundreds, tens, ones chart.', solution: ['Hundreds 5, tens 0, ones 5.', 'The number is <b>505</b>. Nino wrote "500" and then "5" side by side.'] },
  ],
  adult: '<b>Curriculum link:</b> number and language: reading numbers aloud and writing them. Numbers with hundreds are an extra step. The Tetum version of this page teaches the Tetum number words, so its word rules are a little different. Children may also hear numbers in Portuguese or Indonesian, and that is fine.<br><b>Common mistakes:</b> confusing "-teen" and "-ty" (15 and 50); writing "five hundred and five" as 5005 by copying 500 then 5.<br><b>Tip:</b> read numbers aloud together: prices at the market, page numbers, the weight on a rice sack. Then say a number and ask your child to write it.',
};

export default { p1t01: t01, p1t02: t02, p1t03: t03 };
