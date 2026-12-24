// "Woven in Timor-Leste": one unit in every grade whose maths comes from life here (cloth, microlets, coffee, fish,
// rain, savings groups). Ids use the letter T. Answers are rechecked by tools/verify/woven.py.
// Rainfall is Dili's monthly average rounded to 10 mm (weather-atlas.com). Fares, prices and class data are made up.
import { svg, ink as INK } from '../art.js';
import { bars } from './chart.js';
const F = 'font-family="Lexend, sans-serif" font-weight="700"';
const DYE = { r: '#d7263d', y: '#ffb81c', k: '#1d1a2b', t: '#0b8f8c', o: '#b54ac4', g: '#5ab14a', w: '#ffffff' };
// Every dye has its own mark as well, so a child who cannot tell the colours apart can still read a pattern. The marks
// look the same in a mirror, because some questions fold the cloth.
const MARK = {
  r: 'M0 -7L7 0L0 7L-7 0Z', y: 'M-6 0a6 6 0 1 0 12 0a6 6 0 1 0 -12 0Z', k: 'M-7 -3H7M-7 3H7',
  t: 'M-3 -7V7M3 -7V7', o: 'M-6 -6L6 6M6 -6L-6 6', g: 'M-6 -6H6V6H-6Z',
};
const mark = (c, x, y) => MARK[c] ? `<path d="${MARK[c]}" transform="translate(${x} ${y})" fill="none" stroke="${c === 'y' || c === 'g' ? INK : '#fff'}" stroke-width="2.2"/>` : '';
const text = (x, y, s, size = 14) => `<text x="${x}" y="${y}" text-anchor="middle" ${F} font-size="${size}" fill="${INK}">${s}</text>`;

// A piece of cloth with upright stripes. seq: colour letters, '?' = a stripe the child has to find. marks: numbers under the stripes.
function cloth(seq, label, { marks = false, fold = null } = {}) {
  const w = 30, W = seq.length * w + 20, H = 100;
  let g = '';
  [...seq].forEach((c, i) => {
    const x = 10 + i * w;
    g += `<rect x="${x}" y="14" width="${w}" height="${H}" fill="${c === '?' ? '#fff' : DYE[c]}" stroke="${INK}" stroke-width="2.5"/>`;
    for (let k = 5; k < w; k += 10) g += `<path d="M${x + k} 14v-9M${x + k} ${14 + H}v9" stroke="${INK}" stroke-width="2"/>`;
    if (c === '?') g += text(x + w / 2, 74, '?', 24);
    else for (const y of [34, 64, 94]) g += mark(c, x + w / 2, y);
    if (marks) g += text(x + w / 2, H + 42, i + 1, 13);
  });
  if (fold !== null) g += `<path d="M${10 + fold * w} 0V${H + 28}" stroke="#fff" stroke-width="8"/><path d="M${10 + fold * w} 0V${H + 28}" stroke="${INK}" stroke-width="4" stroke-dasharray="8 6"/>`;
  return svg(`0 0 ${W} ${H + (marks ? 52 : 28)}`, g, label, `style="display:block;width:100%;max-width:${Math.min(560, W * 1.2)}px;margin:10px auto"`);
}

// Squared paper for a pattern. rows: strings of colour letters, '.' = empty. v, h: fold lines after that column or row.
function squares(rows, label, { v = null, h = null } = {}) {
  const c = 34, n = rows[0].length, W = n * c + 46, H = rows.length * c + 46;
  let g = '';
  rows.forEach((r, i) => {
    g += text(16, 36 + i * c + 22, i + 1, 13);
    [...r].forEach((k, j) => { g += `<rect x="${32 + j * c}" y="${36 + i * c}" width="${c}" height="${c}" fill="${k === '.' ? '#fff' : DYE[k]}" stroke="${INK}" stroke-width="1.6"/>${mark(k, 32 + j * c + c / 2, 36 + i * c + c / 2)}`; });
  });
  for (let j = 0; j < n; j++) g += text(32 + j * c + c / 2, 27, j + 1, 13);
  if (v !== null) g += `<path d="M${32 + v * c} 30V${H - 4}" stroke="#d7263d" stroke-width="4" stroke-dasharray="8 6"/>`;
  if (h !== null) g += `<path d="M26 ${36 + h * c}H${W - 8}" stroke="#d7263d" stroke-width="4" stroke-dasharray="8 6"/>`;
  return svg(`0 0 ${W} ${H}`, g, label, `style="display:block;width:100%;max-width:${W * 1.15}px;margin:10px auto"`);
}
const motif = (kind, label) => svg('0 0 200 150', kind === 'diamond'
  ? `<path d="M100 10L186 75L100 140L14 75Z" fill="#d7263d" stroke="${INK}" stroke-width="3"/><path d="M100 42L144 75L100 108L56 75Z" fill="#ffb81c" stroke="${INK}" stroke-width="3"/>`
  : `<rect x="35" y="10" width="130" height="130" fill="#0b8f8c" stroke="${INK}" stroke-width="3"/><rect x="70" y="45" width="60" height="60" fill="#ffb81c" stroke="${INK}" stroke-width="3"/>`, label, 'style="display:block;width:100%;max-width:220px;margin:10px auto"');

// Coins in a row, by value in centavos.
const coins = (vals, label) => {
  const r = v => ({ 5: 20, 10: 23, 25: 26, 50: 30, 100: 32 })[v];
  let x = 8, g = '';
  for (const v of vals) { x += r(v); g += `<circle cx="${x}" cy="40" r="${r(v)}" fill="${v >= 50 ? '#e3c06a' : '#cfd6d8'}" stroke="${INK}" stroke-width="2.5"/><circle cx="${x}" cy="40" r="${r(v) - 5}" fill="none" stroke="${INK}" stroke-width="1"/>${text(x, 46, v, 16)}`; x += r(v) + 10; }
  return svg(`0 0 ${x} 80`, g, label, `style="display:block;width:100%;max-width:${x * 1.2}px;margin:10px auto"`);
};

// A roof, a gutter and a tank. level: how full the tank is, 0 to 1.
const rainTank = (level = 0.5) => {
  let g = '<path d="M20 86L130 34L240 86Z" fill="#f0523d" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/><rect x="42" y="86" width="176" height="104" fill="#fff0c7" stroke="' + INK + '" stroke-width="3"/><rect x="108" y="120" width="42" height="70" fill="#0b8f8c" stroke="' + INK + '" stroke-width="3"/>';
  for (let i = 0; i < 9; i++) g += `<path d="M${24 + i * 27} ${8 + (i % 3) * 8}l-5 14" stroke="#1d6fa5" stroke-width="3.5" stroke-linecap="round"/>`;
  g += `<path d="M20 90H256V104" fill="none" stroke="${INK}" stroke-width="6"/><rect x="250" y="108" width="80" height="82" fill="#fff" stroke="${INK}" stroke-width="3"/><rect x="251.5" y="${188.5 - 79 * level}" width="77" height="${79 * level}" fill="#7cc4ea"/><path d="M6 191H340" stroke="${INK}" stroke-width="3"/>`;
  return svg('0 0 346 196', g, 'Rain runs off a roof, along a gutter and into a water tank', 'style="display:block;width:100%;max-width:420px;margin:0 auto"');
};

const SCHOOL = () => bars([['walk', 14], ['microlet', 8], ['motorbike', 6], ['bicycle', 2]], { max: 16, step: 2, title: 'How we come to school', label: 'Bar chart of how 30 pupils come to school' });
const PETS = () => bars([['chickens', 8], ['dogs', 6], ['goats', null]], { max: 10, step: 1, title: 'Animals at home', label: 'Bar chart of animals at home, with one bar missing' });
const FISH = () => bars([['Mon', 40], ['Tue', 25], ['Wed', 30], ['Thu', 15], ['Fri', 50]], { max: 50, step: 10, title: 'Fish sold', label: 'Bar chart of the fish sold from Monday to Friday' });
const RAIN = () => bars([['Apr', 100], ['May', 70], ['Jun', 60], ['Jul', 20], ['Nov', 60], ['Dec', 140]], { max: 160, step: 20, title: 'Rain in Dili (mm)', label: 'Bar chart of the average rain in Dili in six months' });

export default {
  p1T1: {
    id: 'p1T1',
    title: 'The Stripes of a Tais',
    intro: 'A <b>tais</b> is a cloth woven by hand in Timor-Leste. Many tais have stripes. Weavers must remember which colour comes next. Can you?',
    skills: ['Find the part that repeats', 'Say what comes next', 'Count stripes'],
    explore: {
      setup: 'Rosa\'s grandmother weaves a small cloth. She weaves red, yellow, yellow, red, yellow, yellow. "Which colour now?" she asks.',
      art: () => cloth('ryyryyr??', 'A striped cloth: red, yellow, yellow, red, yellow, yellow, red, then two empty stripes'),
      steps: [
        { who: 'aisyah', text: 'There are so many stripes! How can I remember them all?' },
        { who: 'leo', mood: 'teach', text: 'Look for the small part that comes again and again. Here it is <b>red, yellow, yellow</b>.', art: () => cloth('ryy', 'The part that repeats: red, yellow, yellow') },
        { who: 'aisyah', text: 'Red, yellow, yellow. Red, yellow, yellow. Now I can say it like a song!' },
        { who: 'leo', mood: 'teach', text: 'The last stripe is red. After red comes <b>yellow</b>, and then <b>yellow</b> again.' },
        { who: 'aisyah', mood: 'happy', text: 'I only have to remember three stripes, not all of them. Avó does not count every thread. She knows the pattern!' },
      ],
    },
    keys: [
      { title: 'The part that repeats', text: 'Find the small part that comes again and again.' },
      { title: 'What comes next?', text: 'Say the pattern aloud and clap once for each stripe. Your ears will help you.' },
      { title: 'Check it', text: 'Start at the first stripe again and touch each one.' },
    ],
    practice: [
      { id: 'a', level: 1, type: 'mcq', prompt: 'Which colour comes next?', art: cloth('ryryr?', 'Striped cloth: red, yellow, red, yellow, red, then an empty stripe'), options: ['red', 'yellow', 'black'], answer: 1,
        hint: 'Say it: red, yellow, red, yellow, red, …', solution: ['The part that repeats is red, yellow.', 'After red comes <b>yellow</b>.'] },
      { id: 'b', level: 1, type: 'blanks', prompt: 'How many <b>red</b> stripes are there?', art: cloth('ryyryyryy', 'Striped cloth with nine stripes: red, yellow, yellow, three times'), template: '{0} red stripes', blanks: [{ answer: 3 }],
        hint: 'Touch each red stripe and count.', solution: ['One red stripe in each part. There are 3 parts.', 'There are <b>3</b> red stripes.'] },
      { id: 'c', level: 1, type: 'mcq', prompt: 'Which part repeats?', art: cloth('rrkrrkrrk', 'Striped cloth: red, red, black, three times'), options: ['red, black', 'red, red, black', 'red, black, black'], answer: 1,
        hint: 'Start at the left. Stop when it starts again.', solution: ['Red, red, black. Then red, red, black again.', 'The part is <b>red, red, black</b>.'] },
      { id: 'd', level: 2, type: 'mcq', prompt: 'One stripe is not woven yet. Which colour is it?', art: cloth('kyrk?rkyr', 'Striped cloth: black, yellow, red, black, an empty stripe, red, black, yellow, red'), options: ['black', 'yellow', 'red'], answer: 1,
        hint: 'Look at the first three stripes.', solution: ['The part is black, yellow, red.', 'Between black and red comes <b>yellow</b>.'] },
      { id: 'e', level: 2, type: 'blanks', prompt: 'Rosa weaves this part <b>4 times</b>. How many stripes does she weave?', art: cloth('ryy', 'One part of a cloth: red, yellow, yellow'), template: '{0} stripes', blanks: [{ answer: 12 }],
        hint: 'Each part has 3 stripes. Count 3, 6, 9, …', solution: ['3 + 3 + 3 + 3 = 12', 'She weaves <b>12</b> stripes.'] },
      { id: 'f', level: 2, type: 'blanks', prompt: 'A cloth has 5 red stripes and 8 yellow stripes. How many <b>more</b> yellow stripes than red stripes?', template: '{0} more', blanks: [{ answer: 3 }],
        hint: 'Give each red stripe a yellow partner. How many yellow stripes have no partner?', solution: ['8 − 5 = 3', 'There are <b>3</b> more yellow stripes.'] },
      { id: 'g', level: 3, type: 'mcq', prompt: 'The pattern goes on in the same way. What colour is the <b>10th</b> stripe?', art: cloth('ryryry', 'Striped cloth: red, yellow, red, yellow, red, yellow', { marks: true }), options: ['red', 'yellow', 'We cannot know'], answer: 1,
        hint: 'Look at the numbers under the yellow stripes: 2, 4, 6, …', solution: ['Yellow stripes are number 2, 4, 6, 8, 10.', 'The 10th stripe is <b>yellow</b>.'] },
      { id: 'h', level: 3, type: 'blanks', think: 'error', prompt: 'Nino wants red, yellow, black again and again. One time he mixes up two stripes. What is the number of the <b>first</b> wrong stripe?', art: cloth('rykrykrky', 'Striped cloth: red, yellow, black, red, yellow, black, red, black, yellow', { marks: true }), template: 'Stripe {0}', blanks: [{ answer: 8 }],
        hint: 'Read the stripes in threes.', solution: ['Stripes 1 to 6 are right. Stripe 7 is red. That is right too.', 'Stripe 8 is black, but it should be yellow. The answer is <b>8</b>.'] },
    ],
    adult: '<b>Before naming colours:</b> ask your child to point to the smallest part that repeats, clap it, and say what comes next. Each colour also has its own small mark (red: diamond, yellow: circle, black: two lines), so a child who finds colours hard to tell apart can follow the marks.<br><b>At home:</b> look for patterns in cloth, baskets and mats, and let your child say them aloud. The striped cloths on this page are invented for practice. Real tais patterns belong to families and districts, and an older weaver may tell you what they mean.',
  },

  p2T1: {
    id: 'p2T1',
    title: 'Change on the Microlet',
    intro: 'A <b>microlet</b> is a small bus. When you want to get off, you tap the metal rail with a coin. Then you pay. On this page an adult pays <b>25 centavos</b> and a pupil pays <b>15 centavos</b>. (Fares change, so ask what your own ride costs!)',
    skills: ['Add centavos', 'Work out change', 'Count up'],
    explore: {
      setup: 'Zélia (a pupil) and her mother ride a microlet to Comoro. Mother pays for both with a <b>50 centavo</b> coin. How much change should they get?',
      art: () => coins([25, 10, 5], 'Coins of 25, 10 and 5 centavos'),
      steps: [
        { who: 'chloe', text: 'Mother is 25. I am 15.' },
        { who: 'leo', mood: 'teach', text: 'First find the cost for both: 25 + 15 = <b>40</b> centavos.', art: () => coins([25, 10, 5], 'Coins of 25, 10 and 5 centavos') },
        { who: 'chloe', text: 'She gives 50. Now I take away: 50 − 40.' },
        { who: 'leo', mood: 'teach', text: 'You can also <b>count up</b>. Start at 40. Add 10 to reach 50. The change is <b>10 centavos</b>.' },
        { who: 'chloe', mood: 'happy', text: 'The driver\'s helper gives us one 10 centavo coin. It is right!' },
      ],
    },
    keys: [
      { title: 'Cost first', text: 'Add the fares of all the people.' },
      { title: 'Change', text: 'Change = money you give − cost.' },
      { title: 'Count up', text: 'Start at the cost and count up to the money you gave.' },
      { title: '1 dollar', text: '$1 = 100 centavos' },
    ],
    practice: [
      { id: 'a', level: 1, type: 'blanks', prompt: 'An adult pays 25 centavos. She gives a 50 centavo coin. How much change does she get?', template: '{0} centavos', blanks: [{ answer: 25 }],
        hint: 'Count up from 25 to 50.', solution: ['50 − 25 = 25', 'The change is <b>25 centavos</b>.'] },
      { id: 'b', level: 1, type: 'blanks', prompt: 'Three adults ride. Each pays 25 centavos. How much do they pay together?', art: coins([25, 25, 25], 'Three coins of 25 centavos'), template: '{0} centavos', blanks: [{ answer: 75 }],
        hint: '25 + 25 = 50. Add one more 25.', solution: ['25 + 25 + 25 = 75', 'They pay <b>75 centavos</b>.'] },
      { id: 'c', level: 1, type: 'mcq', prompt: 'A pupil\'s fare is 15 centavos. Which coins make <b>exactly</b> 15 centavos?', options: ['10 and 5', '10 and 10', '5 and 5', '25'], answer: 0,
        hint: 'Add the coins in each answer.', solution: ['10 + 5 = 15', 'The coins are <b>10 and 5</b>.'] },
      { id: 'd', level: 2, type: 'blanks', prompt: 'Rosa and Nino are pupils. They ride with Rosa\'s aunt. How much do the three pay together?', template: '{0} centavos', blanks: [{ answer: 55 }],
        hint: 'Two pupils and one adult: 15 + 15 + 25.', solution: ['15 + 15 = 30', '30 + 25 = 55. They pay <b>55 centavos</b>.'] },
      { id: 'e', level: 2, type: 'blanks', prompt: 'One adult pays with a $1 note. How much change should he get?', template: '{0} centavos', blanks: [{ answer: 75 }],
        hint: '$1 is 100 centavos.', solution: ['100 − 25 = 75', 'The change is <b>75 centavos</b>.'] },
      { id: 'f', level: 2, type: 'blanks', prompt: 'Four pupils ride together. They give $1. How much change do they get?', template: '{0} centavos', blanks: [{ answer: 40 }],
        hint: 'First find 15 + 15 + 15 + 15.', solution: ['15 × 4 = 60', '100 − 60 = 40. The change is <b>40 centavos</b>.'] },
      { id: 'g', level: 3, type: 'mcq', think: 'error', prompt: 'Two adults give $1. They get these coins back. Is the change right?', art: coins([25, 10, 10], 'Change: coins of 25, 10 and 10 centavos'), options: ['Yes, it is right', 'No, 5 centavos are missing', 'No, there are 5 centavos too much'], answer: 1,
        hint: 'How much is the cost? How much should come back?', solution: ['Two adults pay 50 centavos. The change should be 50 centavos.', '25 + 10 + 10 = 45. So <b>5 centavos are missing</b>.'] },
      { id: 'h', level: 3, type: 'blanks', prompt: 'A family pays <b>80 centavos</b>. Adults pay 25 centavos and pupils pay 15 centavos. How many adults and how many pupils are there?', template: '{0} adults and {1} pupils', blanks: [{ answer: 2 }, { answer: 2 }],
        hint: 'Try 1 adult, then 2 adults, then 3 adults. Can the rest be made with 15s?', solution: ['1 adult: 80 − 25 = 55. 55 is not made of 15s.', '2 adults: 80 − 50 = 30. That is 2 pupils.', '3 adults: 80 − 75 = 5. That is not enough for a pupil.', 'There are <b>2</b> adults and <b>2</b> pupils.'] },
    ],
    adult: 'Let your child hold the coins on the next ride and say the change before it comes. Fares differ from route to route and can change, so use the real fare.',
  },

  p2T2: {
    id: 'p2T2',
    title: 'How We Come to School',
    intro: 'A <b>bar chart</b> shows numbers as bars. A tall bar means many. Read the numbers at the side to see how many.',
    skills: ['Read a bar chart', 'Compare two bars', 'Add up the data'],
    explore: {
      setup: 'Mestra Olinda asks her 30 pupils, "How did you come to school today?" The class makes a bar chart.',
      art: SCHOOL,
      steps: [
        { who: 'arjun', text: 'The bar for <b>walk</b> is the tallest. Most of us walk!' },
        { who: 'leo', mood: 'teach', text: 'Yes. Now go from the top of the bar to the numbers at the side. It is <b>14</b>.' },
        { who: 'arjun', text: 'The numbers go 0, 2, 4, 6, … So each line is <b>2 more</b>.' },
        { who: 'leo', mood: 'teach', text: 'Look at microlet and motorbike: 8 and 6. The difference is 8 − 6 = <b>2</b>.' },
        { who: 'arjun', mood: 'happy', text: 'Mestra can see at once that many children walk. So the school needs a safe path!' },
      ],
    },
    keys: [
      { title: 'Title', text: 'Read the title first. It tells you what the chart is about.' },
      { title: 'Numbers at the side', text: 'See how they grow: by 1, by 2, by 5 or by 10.' },
      { title: 'Compare', text: 'Take the short bar away from the tall bar.' },
    ],
    practice: [
      { id: 'a', level: 1, type: 'blanks', prompt: 'How many pupils come by <b>microlet</b>?', art: SCHOOL(), template: '{0} pupils', blanks: [{ answer: 8 }],
        hint: 'Go from the top of the bar to the side.', solution: ['The bar stops at 8.', '<b>8</b> pupils come by microlet.'] },
      { id: 'b', level: 1, type: 'mcq', prompt: 'Which way do the <b>fewest</b> pupils use?', art: SCHOOL(), options: ['walk', 'microlet', 'motorbike', 'bicycle'], answer: 3,
        hint: 'Look for the shortest bar.', solution: ['The shortest bar is 2.', 'The fewest come by <b>bicycle</b>.'] },
      { id: 'c', level: 2, type: 'blanks', prompt: 'How many <b>more</b> pupils walk than come by motorbike?', art: SCHOOL(), template: '{0} more', blanks: [{ answer: 8 }],
        hint: 'Walk is 14. Motorbike is 6.', solution: ['14 − 6 = 8', '<b>8</b> more pupils walk.'] },
      { id: 'd', level: 2, type: 'blanks', prompt: 'How many pupils do <b>not</b> walk?', art: SCHOOL(), template: '{0} pupils', blanks: [{ answer: 16 }],
        hint: 'Add the other three bars, or take 14 away from 30.', solution: ['8 + 6 + 2 = 16', '<b>16</b> pupils do not walk.'] },
      { id: 'e', level: 2, type: 'mcq', prompt: 'Which sentence is true?', art: SCHOOL(), options: ['Half of the 30 pupils walk.', 'More pupils walk than come by microlet and bicycle together.', 'The same number come by microlet and by motorbike.'], answer: 1,
        hint: 'Check each sentence with the numbers 14, 8, 6 and 2.', solution: ['Half of 30 is 15, but 14 walk. The first sentence is false.', '8 + 2 = 10, and 14 is more than 10. The <b>second</b> sentence is true.'] },
      { id: 'f', level: 3, type: 'blanks', prompt: 'Next week, 2 of the pupils who walk will come by bicycle. How tall will the two bars be then?', art: SCHOOL(), template: 'walk {0}, bicycle {1}', blanks: [{ answer: 12 }, { answer: 4 }],
        hint: 'One bar goes down by 2. The other bar goes up by 2.', solution: ['Walk: 14 − 2 = 12', 'Bicycle: 2 + 2 = 4'] },
      { id: 'g', level: 3, type: 'blanks', prompt: 'Tomás\'s family has <b>17</b> animals in all. He forgot to draw the bar for goats. How many goats are there?', art: PETS(), template: '{0} goats', blanks: [{ answer: 3 }],
        hint: 'Add the chickens and the dogs first.', solution: ['8 + 6 = 14', '17 − 14 = 3. There are <b>3</b> goats.'] },
      { id: 'h', level: 3, type: 'mcq', think: 'data', prompt: 'The school has money for <b>one</b> thing. Which one helps the <b>most</b> pupils of this class?', art: SCHOOL(), options: ['a rack for bicycles', 'a safe path for walking', 'a roof for motorbikes'], answer: 1,
        hint: 'Which bar is the tallest?', solution: ['14 pupils walk. That is the most.', '<b>A safe path for walking</b> helps the most pupils.'] },
    ],
    adult: 'Ask the same question in your own class or street and draw the chart with stones or bottle caps in columns. The data on this page is made up.',
  },

  p3T1: {
    id: 'p3T1',
    title: 'The Coffee Scale',
    intro: 'In the hills of Ermera, families pick red coffee <b>cherries</b>. The skin comes off, and the beans dry in the sun. The dry coffee is much lighter than the cherries. On this page, <b>5 kg of cherries give 1 kg of dry coffee</b>.',
    skills: ['Multiply and divide with kg', 'Take off the basket', 'Compare two choices'],
    explore: {
      setup: 'Tomás and his father bring a full basket to the scale. It shows <b>17 kg</b>. The empty basket weighs <b>2 kg</b>. How much dry coffee will they get?',
      steps: [
        { who: 'arjun', text: '17 divided by 5? It does not work out nicely.' },
        { who: 'leo', mood: 'teach', text: 'Wait! The scale weighs the basket too. Take it off first: 17 − 2 = <b>15 kg</b> of cherries.' },
        { who: 'arjun', text: 'Now I can group. 5 kg, 5 kg, 5 kg. That is 3 groups.' },
        { who: 'leo', mood: 'teach', text: 'Each group gives 1 kg of dry coffee. So 15 ÷ 5 = <b>3 kg</b>.' },
        { who: 'arjun', mood: 'happy', text: 'So much picking for 3 kg! Now I know why Father says coffee is hard work.' },
      ],
    },
    keys: [
      { title: 'Take off the basket', text: 'Cherries = full basket − empty basket' },
      { title: 'Cherries to dry coffee', text: 'Divide by 5.' },
      { title: 'Dry coffee to cherries', text: 'Multiply by 5.' },
      { title: 'Grams', text: '1 kg = 1000 g' },
    ],
    practice: [
      { id: 'a', level: 1, type: 'blanks', prompt: 'A family picks <b>20 kg</b> of cherries. How much dry coffee do they get?', template: '{0} kg', blanks: [{ answer: 4 }],
        hint: 'How many groups of 5 kg are in 20 kg?', solution: ['20 ÷ 5 = 4', 'They get <b>4 kg</b> of dry coffee.'] },
      { id: 'b', level: 1, type: 'blanks', prompt: 'How many kilograms of cherries do you need for <b>6 kg</b> of dry coffee?', template: '{0} kg', blanks: [{ answer: 30 }],
        hint: 'Each kilogram of dry coffee needs 5 kg of cherries.', solution: ['6 × 5 = 30', 'You need <b>30 kg</b> of cherries.'] },
      { id: 'c', level: 1, type: 'blanks', prompt: 'One bag of coffee weighs 1 kg 250 g. Another weighs 750 g. How much do they weigh together?', template: '{0} kg', blanks: [{ answer: 2 }],
        hint: '250 g + 750 g = 1000 g', solution: ['250 g + 750 g = 1000 g = 1 kg', '1 kg + 1 kg = <b>2 kg</b>'] },
      { id: 'd', level: 2, type: 'blanks', prompt: 'A trader pays <b>30 centavos</b> for 1 kg of cherries. How many dollars does he pay for 10 kg?', template: '${0}', blanks: [{ answer: 3 }],
        hint: '30 × 10 = 300 centavos. 100 centavos make $1.', solution: ['30 × 10 = 300 centavos', '300 centavos = <b>$3</b>'] },
      { id: 'e', level: 2, type: 'blanks', prompt: 'Three baskets hold 12 kg, 9 kg and 14 kg of cherries. How much cherry is that, and how much dry coffee does it give?', template: '{0} kg of cherries, {1} kg of dry coffee', blanks: [{ answer: 35 }, { answer: 7 }],
        hint: 'Add the three baskets first. Then divide by 5.', solution: ['12 + 9 + 14 = 35', '35 ÷ 5 = 7'] },
      { id: 'f', level: 2, type: 'blanks', prompt: 'A full basket weighs <b>27 kg</b>. The empty basket weighs <b>2 kg</b>. How much dry coffee do the cherries give?', template: '{0} kg', blanks: [{ answer: 5 }],
        hint: 'Take off the basket first.', solution: ['27 − 2 = 25 kg of cherries', '25 ÷ 5 = <b>5 kg</b>'] },
      { id: 'g', level: 3, type: 'blanks', prompt: 'Tomás\'s family has <b>20 kg</b> of cherries. They can sell the cherries now for 30 centavos a kilogram. Or they can dry them and sell the dry coffee for $2 a kilogram. How many dollars <b>more</b> do they get if they dry it?', template: '${0} more', blanks: [{ answer: 2 }],
        hint: 'Cherries: 20 × 30 centavos. Dry coffee: 20 ÷ 5 kilograms, at $2 each.', solution: ['Cherries: 20 × 30 = 600 centavos = $6', 'Dry coffee: 20 ÷ 5 = 4 kg, and 4 × $2 = $8', '$8 − $6 = <b>$2</b> more'] },
      { id: 'h', level: 3, type: 'blanks', prompt: 'Two baskets hold <b>26 kg</b> of cherries together. One holds <b>4 kg more</b> than the other. How much is in each?', template: 'heavy basket {0} kg, light basket {1} kg', blanks: [{ answer: 15 }, { answer: 11 }],
        hint: 'Take the extra 4 kg away. Then both baskets are equal.', solution: ['26 − 4 = 22, and 22 ÷ 2 = 11. The light basket holds 11 kg.', '11 + 4 = 15. The heavy basket holds 15 kg.'] },
    ],
    adult: 'The real amount changes with the farm and the weather; five to one is a round number for easy sums. The prices are made up. If your family grows coffee, weigh a small tin of cherries, dry them, and weigh them again.',
  },

  p3T2: {
    id: 'p3T2',
    title: 'The Fish Market Chart',
    intro: 'On the beach, fish are sold tied together on a string. Nino\'s uncle keeps a <b>bar chart</b> of the fish he sells. The numbers at the side go up in <b>tens</b>, so some bars stop between two lines.',
    skills: ['Read a scale in tens', 'Read between the lines', 'Solve two-step problems'],
    explore: {
      setup: 'Tiu Amaro sells fish from Monday to Friday. Nino reads the chart. "Tuesday stops between 20 and 30," he says. "What do I do?"',
      art: FISH,
      steps: [
        { who: 'weiming', text: 'Monday is easy. It stops on the line at <b>40</b>.' },
        { who: 'leo', mood: 'teach', text: 'Tuesday stops <b>halfway</b> between 20 and 30. Halfway is <b>25</b>.' },
        { who: 'weiming', text: 'Then Thursday is halfway between 10 and 20. That is 15.' },
        { who: 'leo', mood: 'teach', text: 'Right! Compare them now: Tuesday 25, Thursday 15. The difference is <b>10 fish</b>.' },
        { who: 'weiming', mood: 'happy', text: 'Friday is the best day. People buy fish for the weekend. Tiu Amaro should go out early on Friday!' },
      ],
    },
    keys: [
      { title: 'Read the scale', text: 'Look at the numbers at the side. Here each line is 10 more.' },
      { title: 'Between the lines', text: 'Halfway between 20 and 30 is 25.' },
      { title: 'Two steps', text: 'Read the bars first. Then add, subtract, multiply or divide.' },
    ],
    practice: [
      { id: 'a', level: 1, type: 'blanks', prompt: 'How many fish are sold on <b>Wednesday</b>?', art: FISH(), template: '{0} fish', blanks: [{ answer: 30 }],
        hint: 'Go from the top of the bar to the side.', solution: ['The bar stops at the line 30.', '<b>30</b> fish are sold.'] },
      { id: 'b', level: 1, type: 'blanks', prompt: 'How many fish are sold on <b>Thursday</b>?', art: FISH(), template: '{0} fish', blanks: [{ answer: 15 }],
        hint: 'The bar stops halfway between 10 and 20.', solution: ['Halfway between 10 and 20 is 15.', '<b>15</b> fish are sold.'] },
      { id: 'c', level: 2, type: 'blanks', prompt: 'How many <b>more</b> fish are sold on Monday than on Thursday?', art: FISH(), template: '{0} more', blanks: [{ answer: 25 }],
        hint: 'Monday is 40. Thursday is 15.', solution: ['40 − 15 = 25', '<b>25</b> more fish are sold on Monday.'] },
      { id: 'd', level: 2, type: 'mcq', prompt: 'On Friday he sells <b>twice as many</b> fish as on another day. Which day?', art: FISH(), options: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], answer: 1,
        hint: 'What is half of 50?', solution: ['50 ÷ 2 = 25', '25 fish are sold on <b>Tuesday</b>.'] },
      { id: 'e', level: 2, type: 'blanks', prompt: 'How many fish are sold in the <b>five days</b>?', art: FISH(), template: '{0} fish', blanks: [{ answer: 160 }],
        hint: 'Put 25 and 15 together first. They make 40.', solution: ['25 + 15 = 40', '40 + 40 + 30 + 50 = <b>160</b>'] },
      { id: 'f', level: 2, type: 'blanks', prompt: 'He ties <b>5 fish</b> on each string. How many strings does he need for Wednesday\'s fish?', art: FISH(), template: '{0} strings', blanks: [{ answer: 6 }],
        hint: 'Read Wednesday\'s bar. Then divide by 5.', solution: ['30 ÷ 5 = 6', 'He needs <b>6</b> strings.'] },
      { id: 'g', level: 3, type: 'blanks', prompt: 'A string of 5 fish costs <b>$2</b>. How many dollars does he get for all of Monday\'s fish?', art: FISH(), template: '${0}', blanks: [{ answer: 16 }],
        hint: 'How many strings are there on Monday?', solution: ['40 ÷ 5 = 8 strings', '8 × $2 = <b>$16</b>'] },
      { id: 'h', level: 3, type: 'blanks', prompt: 'On Saturday he sells <b>10 more</b> fish than on Wednesday and Thursday <b>together</b>. How many fish is that?', art: FISH(), template: '{0} fish', blanks: [{ answer: 55 }],
        hint: 'Add Wednesday and Thursday first.', solution: ['30 + 15 = 45', '45 + 10 = <b>55</b> fish'] },
    ],
    adult: 'The numbers are made up. Children can keep a real chart for one week: eggs collected, buckets of water carried or visitors to a kiosk.',
  },

  T1: {
    id: 'T1',
    title: 'Folding the Tais',
    intro: 'Fold a cloth down the middle. If the two halves match exactly, the pattern is <b>symmetrical</b>, and the fold is a <b>line of symmetry</b>. Weavers use this idea: when they know one half, they know the other half too.',
    skills: ['Find lines of symmetry', 'Complete a mirror pattern', 'Use matching positions'],
    explore: {
      setup: 'Rosa\'s grandmother has woven the left half of a band. The dotted line is the fold. Rosa will choose the colours for the right half.',
      art: () => cloth('ryk???', 'Half a striped band: red, yellow, black, then a fold line and three empty stripes', { fold: 3 }),
      steps: [
        { who: 'aisyah', text: 'I will repeat it: red, yellow, black, red, yellow, black.' },
        { who: 'leo', mood: 'think', text: 'Fold it in your mind. Which stripe touches the <b>black</b> one, right next to the fold?', art: () => cloth('rykryk', 'A band that repeats: red, yellow, black, red, yellow, black, with a fold in the middle', { fold: 3 }) },
        { who: 'aisyah', text: 'Red touches black. They do not match! So a repeat is not a mirror.' },
        { who: 'leo', mood: 'teach', text: 'Start at the fold and walk <b>outwards</b>. The nearest stripe is black, then yellow, then red.', art: () => cloth('rykkyr', 'A mirror band: red, yellow, black, black, yellow, red, with a fold in the middle', { fold: 3 }) },
        { who: 'aisyah', mood: 'happy', text: 'Now each stripe and its partner are <b>the same distance</b> from the fold. The two halves match!' },
      ],
    },
    keys: [
      { title: 'Line of symmetry', text: 'Fold on the line. The two halves match exactly.' },
      { title: 'Same distance', text: 'A point and its partner are equally far from the line, on opposite sides.' },
      { title: 'A mirror is not a repeat', text: 'A repeat keeps the order. A mirror turns the order around.' },
      { title: 'More than one line', text: 'Some shapes can be folded in several ways.' },
    ],
    practice: [
      { id: 'a', level: 1, type: 'blanks', prompt: 'This diamond is wider than it is tall. How many lines of symmetry does it have?', art: motif('diamond', 'A diamond that is wider than it is tall, with a smaller diamond inside'), template: '{0} lines', blanks: [{ answer: 2 }],
        hint: 'Try folding it left on right, then top on bottom.', solution: ['Left on right: it matches. Top on bottom: it matches.', 'Folding on a slanted line does not match. There are <b>2</b> lines.'] },
      { id: 'b', level: 1, type: 'mcq', prompt: 'The fold is on the dotted line. Which three colours finish the mirror pattern, from left to right?', art: cloth('tyo???', 'Half a striped band: teal, yellow, purple, then a fold line and three empty stripes', { fold: 3 }), options: ['teal, yellow, purple', 'purple, yellow, teal', 'yellow, purple, teal'], answer: 1,
        hint: 'The stripe next to the fold must match purple.', solution: ['Walk outwards from the fold: purple, yellow, teal.', 'The answer is <b>purple, yellow, teal</b>.'] },
      { id: 'c', level: 1, type: 'mcq', prompt: 'Which band of four stripes has a line of symmetry in the middle?', options: ['red, yellow, red, yellow', 'red, red, yellow, yellow', 'red, yellow, yellow, red'], answer: 2,
        hint: 'Read it from the left. Then read it from the right. It must be the same.', solution: ['Red, yellow, yellow, red is the same from both sides.', 'The answer is <b>red, yellow, yellow, red</b>.'] },
      { id: 'd', level: 2, type: 'blanks', prompt: 'How many lines of symmetry does this <b>square</b> design have?', art: motif('square', 'A square with a smaller square in the middle'), template: '{0} lines', blanks: [{ answer: 4 }],
        hint: 'Do not forget the folds from corner to corner.', solution: ['2 folds through the middles of the sides, and 2 folds from corner to corner.', 'There are <b>4</b> lines.'] },
      { id: 'e', level: 2, type: 'blanks', prompt: 'The fold is between columns 3 and 4. The red square is in row 2, column 2. In which row and column is its partner?', art: squares(['......', '.r....', '......', '......'], 'A grid of 4 rows and 6 columns with a fold line after column 3 and a red square in row 2, column 2', { v: 3 }), template: 'row {0}, column {1}', blanks: [{ answer: 2 }, { answer: 5 }],
        hint: 'The row stays the same. Column 2 is the second square from the fold.', solution: ['The fold goes up and down, so the row stays 2.', 'Column 3 pairs with 4, and column 2 pairs with 5. The partner is in <b>row 2, column 5</b>.'] },
      { id: 'f', level: 2, type: 'blanks', prompt: 'A band has <b>15 stripes</b>. The middle stripe is the line of symmetry. Stripe number <b>3</b> is purple. Which other stripe must be purple?', template: 'stripe number {0}', blanks: [{ answer: 13 }],
        hint: 'The middle stripe is number 8. How far is 3 from 8?', solution: ['Stripe 3 is 5 stripes before stripe 8.', '8 + 5 = 13. Stripe <b>13</b> is purple too.'] },
      { id: 'g', level: 3, type: 'blanks', prompt: 'A symmetrical band has 15 stripes. The first 7 stripes include <b>4 red</b> ones. The middle stripe is red too. How many red stripes are there in the whole band?', template: '{0} red stripes', blanks: [{ answer: 9 }],
        hint: 'The last 7 stripes match the first 7. The middle stripe has no partner.', solution: ['First half 4, second half 4, middle 1.', '4 + 4 + 1 = <b>9</b> red stripes'] },
      { id: 'h', level: 3, type: 'blanks', prompt: 'This design must match when it is folded on <b>either</b> dotted line. One square is coloured. How many <b>more</b> squares must be coloured?', art: squares(['.t....', '......', '......', '......', '......', '......'], 'A grid of 6 rows and 6 columns with two fold lines through the middle and a teal square in row 1, column 2', { v: 3, h: 3 }), template: '{0} more squares', blanks: [{ answer: 3 }],
        hint: 'Fold left on right first. Then fold both squares down.', solution: ['Left on right: row 1, column 5.', 'Top on bottom: row 6, column 2 and row 6, column 5.', 'That makes <b>3</b> more squares.'] },
    ],
    adult: 'All the designs here are invented for this page and are not copies of any community\'s tais. If a weaver lives near you, let the children ask which patterns are mirrored and what they mean.',
  },

  p5T1: {
    id: 'p5T1',
    title: 'Catching the Rain',
    intro: 'In many places in Timor-Leste, people carry water a long way. A roof and a tank can catch rain. Here is a useful fact: <b>1 mm of rain on 1 m² of flat ground is exactly 1 litre</b>. With it you can work out how much water a roof can give.',
    skills: ['Use area and depth to find litres', 'Read rainfall data', 'Take away what is lost'],
    explore: {
      setup: 'Zélia\'s school has a roof that covers <b>40 m²</b> of ground. One night <b>15 mm</b> of rain falls. How many litres could run into the tank?',
      art: () => rainTank(0.55),
      steps: [
        { who: 'chloe', text: 'Millimetres and square metres… how can they make litres?' },
        { who: 'leo', mood: 'teach', text: 'Take 1 m². It is 100 cm by 100 cm. A layer 1 mm deep is 0.1 cm deep. Its volume is 100 × 100 × 0.1 = <b>1000 cm³</b>, and that is <b>1 litre</b>.' },
        { who: 'chloe', text: 'So 15 mm on 1 m² is 15 litres. And there are 40 square metres.' },
        { who: 'leo', mood: 'teach', text: 'So the roof catches 40 × 15 = <b>600 litres</b>, if nothing is lost.' },
        { who: 'chloe', text: 'Some water splashes away. If a tenth is lost, that is 60 litres.' },
        { who: 'chloe', mood: 'happy', text: 'We still have 600 − 60 = <b>540 litres</b>, from one night of rain!' },
      ],
    },
    keys: [
      { title: 'The useful fact', text: 'litres = area in m² × rain in mm' },
      { title: 'Which area?', text: 'Use the ground that the roof covers, not the slanted roof.' },
      { title: 'Water is lost', text: 'Some water splashes, leaks or dries. Take that part away.' },
      { title: 'Litres and cm³', text: '1 litre = 1000 cm³ and 1 m³ = 1000 litres' },
    ],
    practice: [
      { id: 'a', level: 1, type: 'blanks', prompt: 'A roof covers <b>30 m²</b>. <b>10 mm</b> of rain falls. How many litres fall on the roof?', template: '{0} litres', blanks: [{ answer: 300 }],
        hint: 'litres = area × rain', solution: ['30 × 10 = <b>300</b> litres'] },
      { id: 'b', level: 1, type: 'blanks', prompt: 'The chart shows the average rain in Dili. A roof covers <b>40 m²</b>. How many litres fall on it in an average <b>December</b>?', art: RAIN(), template: '{0} litres', blanks: [{ answer: 5600 }],
        hint: 'The bar for December stops at 140 mm.', solution: ['40 × 140 = <b>5600</b> litres'] },
      { id: 'c', level: 2, type: 'blanks', prompt: 'A storm brings <b>25 mm</b> of rain. How big must a roof be to catch <b>2000 litres</b>, if nothing is lost?', template: '{0} m²', blanks: [{ answer: 80 }],
        hint: 'area × 25 = 2000', solution: ['2000 ÷ 25 = <b>80</b> m²'] },
      { id: 'd', level: 2, type: 'blanks', prompt: 'A family uses <b>90 litres</b> a day. How many days does a tank with <b>5400 litres</b> last?', template: '{0} days', blanks: [{ answer: 60 }],
        hint: 'How many times does 90 go into 5400?', solution: ['5400 ÷ 90 = <b>60</b> days'] },
      { id: 'e', level: 2, type: 'blanks', prompt: 'A roof covers <b>50 m²</b>. <b>30 mm</b> of rain falls, but <b>one fifth</b> of the water is lost. How many litres reach the tank?', template: '{0} litres', blanks: [{ answer: 1200 }],
        hint: 'First find all the water. Then find four fifths of it.', solution: ['50 × 30 = 1500 litres', 'Lost: 1500 ÷ 5 = 300 litres', '1500 − 300 = <b>1200</b> litres'] },
      { id: 'f', level: 2, type: 'blanks', prompt: 'What is the <b>average</b> rain for April, May, June and July?', art: RAIN(), template: '{0} mm', blanks: [{ answer: 62.5 }],
        hint: 'Read the bars: 100, 70, 60 and 20. Add them and divide by 4.', solution: ['100 + 70 + 60 + 20 = 250', '250 ÷ 4 = <b>62.5</b> mm'] },
      { id: 'g', level: 3, type: 'blanks', prompt: 'A tank has a square floor, <b>1 m by 1 m</b>. It holds <b>600 litres</b> of water. How deep is the water, in centimetres?', template: '{0} cm', blanks: [{ answer: 60 }],
        hint: '600 litres = 600 000 cm³. The floor is 100 cm × 100 cm.', solution: ['600 litres = 600 000 cm³', 'Floor: 100 × 100 = 10 000 cm²', '600 000 ÷ 10 000 = <b>60</b> cm'] },
      { id: 'h', level: 3, type: 'blanks', prompt: 'July is dry. A roof covers <b>45 m²</b>, and nothing is lost. A family needs <b>30 litres</b> a day for drinking and cooking, on all <b>31 days</b>. How many litres are missing at the end of an average July?', art: RAIN(), template: '{0} litres', blanks: [{ answer: 30 }],
        hint: 'July has 20 mm. Find what the roof gives and what the family needs.', solution: ['The roof gives 45 × 20 = 900 litres.', 'The family needs 30 × 31 = 930 litres.', '930 − 900 = <b>30</b> litres are missing.'] },
    ],
    adult: 'The rain figures are Dili\'s monthly averages, rounded to the nearest 10 mm; the hills get more. A straight-sided tin and a ruler make a good rain gauge. Rainwater from a roof needs cleaning or boiling before drinking.',
  },

  p6T1: {
    id: 'p6T1',
    title: 'The Savings Group',
    intro: 'In many villages, neighbours save a little money together. Each member puts in a small amount. The group lends money to a member who needs it, and the member pays back a little more. That extra money is called <b>interest</b>. At the end, everyone shares it.',
    skills: ['Find a percentage of an amount', 'Work out simple interest', 'Share in a ratio'],
    explore: {
      setup: 'Nino\'s mother borrows <b>$60</b> from her savings group to buy a fishing net. The interest is <b>2% a month</b> on the $60. She pays everything back after <b>3 months</b>. How much does she pay?',
      steps: [
        { who: 'weiming', text: 'What does 2% of $60 mean?' },
        { who: 'leo', mood: 'teach', text: '2% means 2 out of every 100. So it is $60 × 2/100 = <b>$1.20</b> for one month.' },
        { who: 'weiming', text: 'For three months: 3 × $1.20 = $3.60.' },
        { who: 'leo', mood: 'teach', text: 'Add it to what she borrowed: $60 + $3.60 = <b>$63.60</b>.' },
        { who: 'weiming', text: 'A trader wants $75 back for the same $60. That is $15 extra!' },
        { who: 'leo', mood: 'happy', text: '$15 out of $60 is <b>25%</b>. Always compare before you borrow. In the group, the $3.60 comes back to the members when they share.' },
      ],
    },
    keys: [
      { title: 'Percent', text: '2% = 2/100 = 0.02' },
      { title: 'Interest', text: 'Interest = amount borrowed × rate × number of months' },
      { title: 'Percentage increase', text: 'Divide the increase by the <b>starting</b> amount.' },
      { title: 'Share in a ratio', text: 'Add the parts. Find one part. Then multiply.' },
    ],
    practice: [
      { id: 'a', level: 1, type: 'blanks', prompt: '<b>12 members</b> each save <b>$5</b> a month. How much does the group have after <b>6 months</b>?', template: '${0}', blanks: [{ answer: 360 }],
        hint: 'First find the savings of one month.', solution: ['12 × $5 = $60 a month', '6 × $60 = <b>$360</b>'] },
      { id: 'b', level: 1, type: 'blanks', prompt: 'A member borrows <b>$50</b> for one month. The interest is <b>2%</b>. How much interest does she pay?', template: '${0}', blanks: [{ answer: 1 }],
        hint: '2% of 100 is 2. What is 2% of 50?', solution: ['$50 × 2/100 = <b>$1</b>'] },
      { id: 'c', level: 1, type: 'blanks', prompt: 'A group has <b>18 women</b> and <b>12 men</b>. What percentage of the members are women?', template: '{0}%', blanks: [{ answer: 60 }],
        hint: 'There are 30 members. Write 18/30 as a percentage.', solution: ['18 + 12 = 30', '18/30 = 6/10 = <b>60%</b>'] },
      { id: 'd', level: 2, type: 'blanks', prompt: 'Tiu Amaro borrows <b>$80</b> for <b>3 months</b>. The interest is <b>2% a month</b> on the $80. How much does he pay back in all?', template: '${0}', blanks: [{ answer: 84.8 }],
        hint: 'One month of interest is $1.60.', solution: ['$80 × 2/100 = $1.60 a month', '3 × $1.60 = $4.80', '$80 + $4.80 = <b>$84.80</b>'] },
      { id: 'e', level: 2, type: 'blanks', prompt: 'Two groups buy a rice mill together for <b>$240</b>. They pay in the ratio <b>3 : 5</b>. How much does each group pay?', template: '${0} and ${1}', blanks: [{ answer: 90 }, { answer: 150 }],
        hint: 'There are 3 + 5 = 8 equal parts.', solution: ['$240 ÷ 8 = $30 for one part', '3 × $30 = $90 and 5 × $30 = $150'] },
      { id: 'f', level: 2, type: 'blanks', prompt: 'A fund grows from <b>$400</b> to <b>$460</b>. What is the percentage increase?', template: '{0}%', blanks: [{ answer: 15 }],
        hint: 'The increase is $60. Compare it with the starting amount.', solution: ['460 − 400 = 60', '60/400 = 15/100 = <b>15%</b>'] },
      { id: 'g', level: 3, type: 'mcq', think: 'check', prompt: 'You need <b>$100</b> for <b>2 months</b>. Which offer costs the <b>least</b>?', options: ['Group: 2% a month on the $100', 'Trader: pay back $110', 'Shop: 6% once, for the whole time'], answer: 0,
        hint: 'Find the extra money for each offer.', solution: ['Group: $2 + $2 = $4. Trader: $10. Shop: $6.', 'The <b>group</b> costs the least.'] },
      { id: 'h', level: 3, type: 'blanks', prompt: 'A group spends <b>25%</b> of its fund on a water pipe for the village. Now <b>$540</b> is left. How much was in the fund before?', template: '${0}', blanks: [{ answer: 720 }],
        hint: 'What percentage is left? $540 is that part.', solution: ['100% − 25% = 75%, so 75% is $540.', '25% is $540 ÷ 3 = $180', '100% is 4 × $180 = <b>$720</b>'] },
    ],
    adult: 'All the amounts and rates are made up. Here the interest is always worked out on the amount first borrowed (simple interest). Talk about why a group may be safer than a moneylender, and why it is wise to borrow only what you can pay back.',
  },
};
