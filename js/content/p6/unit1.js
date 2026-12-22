// P6 Unit 1 · Number Sense — original content, set in Timor-Leste.
// Topic: numbers below zero (negative numbers, the number line, opposites). Story: adding and subtracting signed numbers.
import { frac } from '../../format.js';
import { svg, T, INK, numberLine } from './draw.js';

const F = (a, b) => frac(a, b);
const N = (a, b) => '−' + F(a, b); // a negative fraction

// A row of function-machine boxes.
function machine(input, ops, output = '?') {
  const boxes = ['IN: ' + input, ...ops, 'OUT: ' + output];
  const w = 84, gap = 22, W = boxes.length * w + (boxes.length - 1) * gap + 12;
  let g = '';
  boxes.forEach((b, i) => {
    const x = 6 + i * (w + gap), end = i === 0 || i === boxes.length - 1;
    g += `<rect x="${x}" y="14" width="${w}" height="44" rx="10" fill="${end ? '#ffb81c' : '#cdeffd'}" stroke="${INK}" stroke-width="2.5"/>` + T(x + w / 2, 42, b, { size: 15 });
    if (i < boxes.length - 1) g += `<path d="M${x + w + 3} 36 h${gap - 8} m-6 -6 l6 6 l-6 6" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  });
  return svg(`0 0 ${W} 72`, g, `Number machine: start with ${input}, then ${ops.join(', then ')}`, `style="max-width:${Math.min(620, W)}px"`);
}

// A slice of sea with an upright number line in metres: 0 is sea level. items: [{ v, x, pic, label, color }]
const PIC = {
  bird: (x, y) => `<path d="M${x - 24} ${y - 12} q14 -12 24 8 q10 -20 24 -8 q-12 0 -18 12 q-6 7 -12 0 q-6 -12 -18 -12z" fill="#fff" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`,
  turtle: (x, y) => `<g stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"><path d="M${x - 6} ${y + 6} q-6 18 -22 18 q2 -14 10 -22z M${x + 14} ${y + 6} q8 12 0 20 q-10 -6 -12 -18z" fill="#5ab14a"/><circle cx="${x - 30}" cy="${y - 3}" r="9" fill="#5ab14a"/><ellipse cx="${x}" cy="${y}" rx="24" ry="13" fill="#8a5a2b"/></g><path d="M${x - 10} ${y - 10} l5 20 M${x + 8} ${y - 11} l-4 22" stroke="#d9a05b" stroke-width="2.5"/><circle cx="${x - 33}" cy="${y - 5}" r="1.8" fill="${INK}"/>`,
  diver: (x, y) => `<g stroke="${INK}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"><path d="M${x + 24} ${y - 4} l24 -8 l-2 12z M${x + 24} ${y + 4} l24 8 l-6 6z" fill="#ffb81c"/><path d="M${x - 14} ${y - 8} h40 q6 8 0 16 h-40 q-8 -8 0 -16z" fill="#f0523d"/><rect x="${x - 10}" y="${y - 19}" width="26" height="10" rx="5" fill="#ffb81c"/><path d="M${x - 8} ${y + 6} l-14 14" fill="none" stroke="#a8733f" stroke-width="6"/><circle cx="${x - 26}" cy="${y - 2}" r="11" fill="#a8733f"/><rect x="${x - 37}" y="${y - 8}" width="14" height="9" rx="3" fill="#cdeffd"/></g><circle cx="${x - 40}" cy="${y - 20}" r="3" fill="#fff"/><circle cx="${x - 36}" cy="${y - 30}" r="4" fill="#fff"/>`,
};
function sea(top, bottom, step, items, label) {
  const u = 9, Y = v => 22 + (top - v) * u, W = 330, H = Y(bottom) + 26, ax = 74;
  let g = `<rect width="${W}" height="${Y(0)}" fill="#e6f6fd"/><rect y="${Y(0)}" width="${W}" height="${H - Y(0)}" fill="#8fd3e6"/><path d="M90 ${Y(0)} ${'q15 -8 30 0 '.repeat(8)}" fill="none" stroke="#0b8f8c" stroke-width="3"/>`
    + `<path d="M96 ${H} q4 -20 14 -14 q4 -16 14 -4 q12 -8 12 18z M270 ${H} q0 -16 12 -10 q10 -18 18 -2 q12 -2 10 12z" fill="#f0523d" stroke="${INK}" stroke-width="2"/>`
    + `<path d="M${ax} 8 V${H - 8}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
  for (let v = bottom; v <= top; v += step) g += `<path d="M${ax - 8} ${Y(v)} h16" stroke="${INK}" stroke-width="2.5"/>` + T(ax - 14, Y(v) + 5, v < 0 ? '−' + -v : v, { size: 15, anchor: 'end', fill: v === 0 ? '#08696b' : INK });
  g += T(W - 8, Y(0) - 10, 'sea level', { size: 14, anchor: 'end', fill: '#08696b' });
  items.forEach(({ v, x, pic, label: lb, color }) => { g += `<path d="M${ax} ${Y(v)} H${x - 44}" stroke="${INK}" stroke-width="1.8" stroke-dasharray="5 5"/><circle cx="${ax}" cy="${Y(v)}" r="7" fill="${color}" stroke="${INK}" stroke-width="2.5"/>` + PIC[pic](x, Y(v)) + T(x + 54, Y(v) + 6, lb, { size: 17, font: 'Lilita One, sans-serif', anchor: 'start' }); });
  return svg(`0 0 ${W} ${H}`, g, label, 'style="max-width:330px"');
}

// Quiz scoreboard as a table.
const board = rows => `<table class="tbl"><thead><tr><th>Q</th><th>Result</th><th>Pts</th><th>Score</th></tr></thead><tbody>${rows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td class="hl">${r[3]}</td></tr>`).join('')}</tbody></table>`;

const t01 = {
  id: 'p6t01',
  title: 'Numbers Below Zero',
  intro: 'A fish freezer at −18 °C, a diver under the sea at Atauro, a customer who owes money at the kiosk: some numbers live <b>below zero</b>. Learn where they sit on the number line and how to compare them.',
  skills: ['Negative numbers', 'Number line', 'Opposites and distance'],
  explore: {
    setup: 'Nino\'s uncle has brought fish from Atauro to Dili, and he keeps some in the freezer at Zélia\'s family kiosk. The fridge for cold drinks shows <b>4 °C</b>. The fish freezer shows <b>−18 °C</b> (we say "negative eighteen" or "minus eighteen").',
    steps: [
      { who: 'chloe', mood: 'think', text: '18 is bigger than 4, so is −18 bigger than 4?' },
      { who: 'leo', mood: 'think', text: 'Which one is <b>colder</b>? The freezer! So −18 °C is the <b>lower</b> temperature. On a number line, numbers get bigger as you go <b>right</b>. Numbers below zero sit to the <b>left</b> of 0.',
        art: () => numberLine(-20, 8, { step: 4, points: [{ v: -18, label: '−18', color: '#3fa7d6' }, { v: 4, label: '4', color: '#5ab14a' }] }) },
      { who: 'aisyah', text: 'So −18 is to the left of 4, which means <b>−18 &lt; 4</b>. Every negative number is smaller than 0, and 0 is smaller than every positive number.' },
      { who: 'leo', mood: 'teach', text: 'Numbers to the right of 0 are <b>positive</b> (we can write +4 or just 4). Numbers to the left are <b>negative</b> and always carry a "−". Decimals and fractions can be negative too, like −2.5 and ' + N(1, 2) + '. And <b>0 is neither</b> positive nor negative.',
        art: () => `<table class="tbl"><thead><tr><th>Negative</th><th>Neither</th><th>Positive</th></tr></thead><tbody><tr><td>−18, −2.5, ${N(1, 2)}</td><td>0</td><td>4, +8, 3.5, ${F(3, 4)}</td></tr></tbody></table>` },
      { who: 'chloe', mood: 'think', text: 'Then which is smaller, ' + N(1, 2) + ' or ' + N(3, 4) + '?' },
      { who: 'leo', text: 'Put them on the line. ' + N(3, 4) + ' is <b>further left</b> of 0, so it is smaller: ' + N(3, 4) + ' &lt; ' + N(1, 2) + '. For negative numbers, the bigger the size, the <b>smaller</b> the number, just like −18 °C is colder than −5 °C.',
        art: () => numberLine(-1, 1, { step: 1, minor: 0.25, points: [{ v: -0.75, label: '−¾' }, { v: -0.5, label: '−½', color: '#ffb81c' }] }) },
      { who: 'arjun', text: 'In the kiosk\'s debt book, a customer who owes $3 is at −3, and a customer who has paid $3 ahead is at 3. Both are 3 steps from 0, on different sides. They are <b>opposites</b>. And how much warmer is the fridge than the freezer? From −18 up to 0 is 18 steps, then 4 more: <b>22 degrees</b>.' },
      { who: 'leo', mood: 'happy', text: 'One last tip: if a point moves 2 units and nobody says which way, <b>check both ways</b>. From −1 it could land on −3 or on 1.',
        art: () => numberLine(-4, 2, { points: [{ v: -1, label: 'start', color: '#ffb81c', below: true }, { v: -3 }, { v: 1, color: '#0b8f8c' }], arrows: [{ from: -1, to: -3, text: '2 to the left' }, { from: -1, to: 1, text: '2 to the right', color: '#0b8f8c' }] }) },
    ],
  },
  keys: [
    { title: 'Positive, negative, neither', text: 'Numbers greater than 0 are <b>positive</b>. Numbers less than 0 are <b>negative</b> and are written with "−", for example −7, −0.4, ' + N(2, 3) + '. <b>0</b> is neither.' },
    { title: 'Left is smaller', text: 'On a number line, numbers increase to the right: −5 &lt; −2 &lt; 0 &lt; 3. Among negative numbers, the one further from 0 is the <b>smaller</b> one: −9 &lt; −4.' },
    { title: 'Opposites and distance', text: '4 and −4 are <b>opposites</b>: both are 4 units from 0. The distance between two points is the bigger number minus the smaller one. From −3 to 5 is 3 + 5 = 8 units.' },
    { title: 'Moving along the line', text: 'Moving <b>right</b> makes the number bigger; moving <b>left</b> makes it smaller. If the direction is not given, check <b>both</b> directions.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Tomás wrote these numbers on cards for a class game. Which of them are <b>negative</b> numbers? Choose all that apply.',
      options: ['−4.2', '0', '+8', N(2, 5), '3.5', '−15'], answer: [0, 3, 5],
      hint: 'A negative number is less than 0 and has a "−" sign in front. Is 0 positive or negative?',
      solution: ['−4.2, ' + N(2, 5) + ' and −15 are all less than 0, so they are negative.', '+8 and 3.5 are positive.', '0 is <b>neither</b> positive nor negative.', 'Answer: <b>−4.2, ' + N(2, 5) + ' and −15</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'We call sea level 0. A seabird flies at <b>4 m</b>, above the sea. Straight below it, a turtle swims at <b>−18 m</b>. How many metres higher is the bird than the turtle?',
      art: sea(8, -20, 4, [{ v: 4, x: 190, pic: 'bird', label: '4 m', color: '#5ab14a' }, { v: -18, x: 190, pic: 'turtle', label: '−18 m', color: '#f0523d' }], 'An upright number line in metres with 0 at sea level: a seabird at 4 m and a turtle at −18 m'),
      template: 'The bird is {0} m higher.', blanks: [{ answer: 22 }],
      hint: 'Count the steps from −18 up to 0, then from 0 up to 4.',
      solution: ['From −18 m up to sea level (0) is 18 m.', 'From sea level up to 4 m is 4 m more.', '18 + 4 = <b>22 m</b>'] },
    { id: 'c', level: 1, type: 'compare', prompt: 'Compare the numbers. Choose &lt;, = or &gt;.',
      pairs: [['−7', '−3', '<'], ['−2.5', '−2.05', '<'], ['0', '−0.1', '>'], [N(1, 2), N(1, 3), '<']],
      hint: 'Picture a number line: the number further to the left is smaller. For negative numbers, the one with the bigger size is further left.',
      solution: ['−7 is further left than −3, so −7 &lt; −3.', '2.5 &gt; 2.05, so −2.5 is further left: −2.5 &lt; −2.05.', 'Every negative number is less than 0: 0 &gt; −0.1.', F(1, 2) + ' = 0.5 is bigger than ' + F(1, 3) + ' ≈ 0.33, so ' + N(1, 2) + ' &lt; ' + N(1, 3) + '.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Zélia drew a number line on the ground in her yard with a stick. Her stone is at <b>−1.5</b>. She moves it <b>4 units</b>, but she forgot which way. Where could it end up?',
      art: numberLine(-6, 3, { points: [{ v: -1.5, label: '−1.5', color: '#ffb81c' }] }),
      template: 'It could end at {0} or at {1}. (Write the smaller number first.)',
      blanks: [{ answer: -5.5, signed: true, label: 'smaller end point' }, { answer: 2.5, signed: true, label: 'larger end point' }],
      hint: 'Moving left means subtract 4. Moving right means add 4. Work out both.',
      solution: ['Left: −1.5 − 4 = −5.5.', 'Right: −1.5 + 4 = 2.5.', 'So the stone ends at <b>−5.5</b> or <b>2.5</b>.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'The numbers <i>a</i> and <i>b</i> are marked on the number line. Which list puts <i>a</i>, −<i>a</i>, <i>b</i>, −<i>b</i>, 1 and −1 in order from <b>smallest to largest</b>?',
      art: numberLine(-2, 2, { minor: 0.2, points: [{ v: -0.4, label: 'b', color: '#b54ac4' }, { v: 1.6, label: 'a' }], label: 'Number line from −2 to 2: b lies between −1 and 0, close to 0; a lies between 1 and 2' }),
      options: ['−<i>a</i> &lt; −1 &lt; <i>b</i> &lt; −<i>b</i> &lt; 1 &lt; <i>a</i>', '−1 &lt; −<i>a</i> &lt; <i>b</i> &lt; −<i>b</i> &lt; 1 &lt; <i>a</i>', '−<i>a</i> &lt; −1 &lt; −<i>b</i> &lt; <i>b</i> &lt; 1 &lt; <i>a</i>', '<i>b</i> &lt; −<i>a</i> &lt; −1 &lt; 1 &lt; −<i>b</i> &lt; <i>a</i>'],
      answer: 0,
      hint: '−<i>a</i> is the opposite of <i>a</i>: the same distance from 0 on the other side. <i>b</i> is negative, so −<i>b</i> is positive.',
      solution: ['<i>a</i> is between 1 and 2, so −<i>a</i> is between −2 and −1.', '<i>b</i> is between −1 and 0, so −<i>b</i> is between 0 and 1.', 'Reading left to right: −<i>a</i>, −1, <i>b</i>, −<i>b</i>, 1, <i>a</i>.', 'Answer: <b>−<i>a</i> &lt; −1 &lt; <i>b</i> &lt; −<i>b</i> &lt; 1 &lt; <i>a</i></b>'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Arrange these numbers from <b>smallest to largest</b>.<br><b>P</b> = ' + N(11, 12) + ' &nbsp; <b>Q</b> = ' + N(101, 102) + ' &nbsp; <b>R</b> = ' + N(1001, 1002),
      options: ['R &lt; Q &lt; P', 'P &lt; Q &lt; R', 'Q &lt; P &lt; R', 'They are all equal.'],
      answer: 0,
      hint: 'Each fraction is 1 minus a small piece: ' + F(11, 12) + ' = 1 − ' + F(1, 12) + '. Which fraction is closest to 1? Then which negative number is closest to −1?',
      solution: [F(11, 12) + ' = 1 − ' + F(1, 12) + ', ' + F(101, 102) + ' = 1 − ' + F(1, 102) + ', ' + F(1001, 1002) + ' = 1 − ' + F(1, 1002) + '.', F(1, 1002) + ' is the smallest piece, so ' + F(1001, 1002) + ' is the biggest of the three fractions.', 'For negative numbers, the bigger size is the <b>smaller</b> number, so R = ' + N(1001, 1002) + ' is the smallest and P = ' + N(11, 12) + ' is the largest.', 'Answer: <b>R &lt; Q &lt; P</b>'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Joaninha is diving at a reef off Atauro. She is <b>14 m below</b> sea level. She swims <b>up 9 m</b>, then <b>down 6 m</b> to look at some coral. Write her new position as a number, using − for below sea level.',
      art: sea(4, -20, 4, [{ v: -14, x: 180, pic: 'diver', label: 'start', color: '#ffb81c' }], 'An upright number line in metres with 0 at sea level: the diver starts at −14 m'),
      template: 'Her position: {0} m', blanks: [{ answer: -11, signed: true }],
      hint: 'Start at −14. Going up means add; going down means subtract.',
      solution: ['Start: −14 m.', 'Up 9 m: −14 + 9 = −5 m.', 'Down 6 m: −5 − 6 = −11 m.', 'She is at <b>−11 m</b> (11 m below sea level).'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Someone left a wet coffee cup on Tomás\'s number line. The stain starts at <b>−17¾</b> and ends at <b>9⅓</b>. How many <b>whole numbers</b> are hidden under the stain?',
      art: numberLine(-20, 12, { step: 32, tickLabels: false, blot: [-17.75, 9.333], labelEnds: ['−17¾', '9⅓'], label: 'A brown coffee stain covering a number line from −17¾ to 9⅓' }),
      template: 'Whole numbers hidden: {0}', blanks: [{ answer: 27 }],
      hint: 'Count in three parts: the negative whole numbers, zero, and the positive whole numbers under the stain.',
      solution: ['Negative whole numbers: −17, −16, …, −1. That is <b>17</b> numbers (−18 is outside the stain).', 'Zero: <b>1</b> number.', 'Positive whole numbers: 1, 2, …, 9. That is <b>9</b> numbers (10 is outside).', '17 + 1 + 9 = <b>27</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Rosa plays a game with a maize grain on a number line. The grain starts at point A. It moves <b>9 units left</b>, then <b>3 units right</b>, and stops at point B. A and B are the <b>same distance from 0</b>. Which numbers are A and B?',
      art: numberLine(-5, 5, {}),
      template: 'A = {0} &nbsp; B = {1}', blanks: [{ answer: 3, signed: true, label: 'A' }, { answer: -3, signed: true, label: 'B' }],
      hint: 'Altogether the grain moves 9 − 3 = 6 units left. Two points the same distance from 0 (but not the same point) are opposites. Which pair of opposites is 6 units apart?',
      solution: ['Overall the grain moves 9 − 3 = <b>6 units left</b>, so B is 6 less than A.', 'A and B are different points the same distance from 0, so they are opposites, one on each side of 0.', 'Opposites 6 units apart are 3 units each side of 0: A is on the right and B on the left.', 'A = <b>3</b>, B = <b>−3</b>. Check: 3 − 9 + 3 = −3 ✓'] },
  ],
  adult: '<b>Curriculum link:</b> Extra challenge: goes beyond what most Grade 6 classes do. It needs the number line, decimals and fractions, and it builds a first understanding of numbers below zero, which pupils will need for algebra and science later. The situations are a freezer for fish, depths below the sea and a kiosk\'s debt book.<br><b>Common mistakes:</b> thinking −18 is bigger than 4 because 18 &gt; 4; thinking ' + N(1, 3) + ' is smaller than ' + N(1, 2) + '; counting only one direction when a move has no direction given; forgetting 0 when counting whole numbers across zero.<br><b>Tip:</b> draw an upright number line on the ground or on a wall, with 0 as sea level. Move a stone up and down it and ask "Which is deeper?" Further below is always smaller. Owing money works too: a person who owes $5 has less than a person who owes $2.',
};

const S1 = {
  id: 'p6S1',
  title: 'The School Quiz Scoreboard',
  intro: 'In the Grade 6 quiz, a wrong answer costs points, and a team can sink <b>below zero</b>! Follow Class 6A as they climb back, and discover the rules for adding and subtracting negative numbers.',
  skills: ['Adding negatives', 'Subtracting negatives', 'Number machines'],
  explore: {
    setup: 'The four Grade 6 classes are having a quiz under the big tree in the school yard, and Mestra Filomena writes the scores on a blackboard. A correct answer scores <b>+10</b>, a wrong answer scores <b>−5</b> and a pass scores 0. Every team starts at 0. Class 6A (Tomás, Rosa, Nino and Zélia) starts badly, but they stay calm and keep going.',
    steps: [
      { who: 'arjun', mood: 'think', text: 'We got the first two questions wrong! 0 + (−5) + (−5) = <b>−10</b>. We are 10 points below zero!',
        art: () => board([['1', 'wrong', '−5', '−5'], ['2', 'wrong', '−5', '−10']]) },
      { who: 'leo', mood: 'teach', text: 'Adding a negative number moves you <b>left</b> on the number line. Two negatives both pull left, so add their sizes and keep the minus sign: (−5) + (−5) = −10. <b>Same signs: add the sizes, keep the sign.</b>' },
      { who: 'aisyah', mood: 'happy', text: 'Then we got Q3 and Q4 right! (−10) + (+10) = 0, back to zero. Then 0 + (+10) = <b>+10</b>.',
        art: () => numberLine(-12, 12, { step: 4, minor: 2, points: [{ v: -10, label: '−10', color: '#3fa7d6', below: true }, { v: 10, label: '+10', color: '#5ab14a', below: true }], arrows: [{ from: -10, to: 0, text: '+10', color: '#0b8f8c' }, { from: 0, to: 10, text: '+10', color: '#0b8f8c' }] }) },
      { who: 'leo', mood: 'think', text: 'When the signs are <b>different</b>, they pull in opposite directions. Subtract the smaller size from the bigger size, and give the answer the sign of the bigger size. (+10) + (−25): 25 is bigger, so the answer is negative: <b>−15</b>.' },
      { who: 'chloe', mood: 'happy', text: 'Mestra Filomena says there was a mistake in the words of question 2, so she <b>takes away</b> our −5 penalty. Our score goes <b>up</b> by 5!' },
      { who: 'leo', mood: 'teach', text: 'Exactly! <b>Subtracting a negative is the same as adding a positive</b>: (+10) − (−5) = (+10) + (+5) = 15. Taking away a penalty is as good as winning a bonus.',
        art: () => board([['1', 'wrong', '−5', '−5'], ['2', 'wrong', '−5', '−10'], ['3', 'correct', '+10', '0'], ['4', 'correct', '+10', '+10'], ['2', 'penalty removed', '− (−5)', '+15']]) },
      { who: 'weiming', mood: 'think', text: 'So subtracting a positive must be the same as adding a negative: (−3) − (+8) = (−3) + (−8) = <b>−11</b>. Every subtraction can become an addition!' },
    ],
  },
  keys: [
    { title: 'Same signs', text: 'Add the sizes and keep the sign: (+6) + (+9) = 15, (−7) + (−9) = −16.' },
    { title: 'Different signs', text: 'Subtract the smaller size from the bigger one. The answer takes the sign of the bigger size: (+12) + (−20) = −8, (−5) + (+14) = 9.' },
    { title: 'Turn subtraction into addition', text: 'Subtracting a number is adding its opposite: 6 − (−4) = 6 + 4 = 10, and (−3) − (+8) = (−3) + (−8) = −11.' },
    { title: 'Group smartly', text: 'With a long list, add all the positives, add all the negatives, then combine. Opposites such as (+7) and (−7) cancel to 0.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Add.',
      template: '(−7) + (−12) = {0}<br>(+15) + (−22) = {1}<br>0 + (−19) = {2}',
      blanks: [{ answer: -19, signed: true }, { answer: -7, signed: true }, { answer: -19, signed: true }],
      hint: 'Same signs: add the sizes and keep the sign. Different signs: subtract the sizes and take the sign of the bigger size.',
      solution: ['Same signs: 7 + 12 = 19, keep "−": <b>−19</b>.', 'Different signs: 22 − 15 = 7, and 22 is the bigger size, so the answer is negative: <b>−7</b>.', 'Adding to 0 changes nothing: <b>−19</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Subtract. (Turn each subtraction into an addition first.)',
      template: '(−30) − (+8) = {0}<br>(−9) − (−14) = {1}<br>(+6) − (+13) = {2}',
      blanks: [{ answer: -38, signed: true }, { answer: 5, signed: true }, { answer: -7, signed: true }],
      hint: 'Subtracting a number is the same as adding its opposite. For example, − (+8) becomes + (−8).',
      solution: ['(−30) + (−8) = <b>−38</b>', '(−9) + (+14) = <b>5</b>', '(+6) + (−13) = <b>−7</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'In the school quiz (correct +10, wrong −5), Class 6B answers five questions: <b>wrong, wrong, correct, wrong, correct</b>. They start at 0.',
      template: 'Final score: {0}<br>Lowest score during the round: {1}',
      blanks: [{ answer: 5, signed: true, label: 'final score' }, { answer: -10, signed: true, label: 'lowest score' }],
      hint: 'Write down the running score after each question, like a scoreboard.',
      solution: ['After each question: −5, −10, 0, −5, +5.', 'Final score: <b>5</b>.', 'Lowest score: <b>−10</b> (after the second question).'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Work this out the smart way.<br>(−6) + (+19) + (+11) + (−14)',
      template: 'Answer: {0}', blanks: [{ answer: 10, signed: true }],
      hint: 'Add the two positive numbers together, and the two negative numbers together. Then combine.',
      solution: ['Positives: 19 + 11 = 30.', 'Negatives: (−6) + (−14) = −20.', '30 + (−20) = <b>10</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Lenu built a number machine to warm up for the quiz. What number comes out?',
      art: machine('−9', ['+7', '+(−12)', '−(−5)', '+(−3)']),
      template: 'OUT: {0}', blanks: [{ answer: -12, signed: true }],
      hint: 'Go one box at a time and write down the number after each step. Remember: −(−5) is the same as +5.',
      solution: ['−9 + 7 = −2', '−2 + (−12) = −14', '−14 − (−5) = −14 + 5 = −9', '−9 + (−3) = <b>−12</b>'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Which of these give a <b>negative</b> answer? Choose all that apply.',
      options: ['(+4) + (−9)', '(−4) − (−9)', '(−2) + (−3)', '(+7) − (+10)', '0 − (−6)'], answer: [0, 2, 3],
      hint: 'Work each one out, or think: which way does each step move on the number line?',
      solution: ['(+4) + (−9) = −5 ✓', '(−4) − (−9) = −4 + 9 = 5 ✗', '(−2) + (−3) = −5 ✓', '(+7) − (+10) = −3 ✓', '0 − (−6) = 0 + 6 = 6 ✗'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Final quiz scores: 6A <b>+25</b>, 6B <b>−15</b>, 6C <b>+40</b>, 6D <b>−20</b>. How many points ahead of the last-placed team is the winning team?',
      template: '{0} points', blanks: [{ answer: 60 }],
      hint: 'Find the highest and the lowest score. The gap between them is the bigger number minus the smaller one.',
      solution: ['Winner: 6C with +40. Last: 6D with −20.', '40 − (−20) = 40 + 20 = <b>60</b> points.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Class 6C answered <b>all 12</b> questions in a practice round (no passes). A correct answer scores +10 and a wrong one scores −5. Their final score was <b>−15</b>. How many questions did they get correct?',
      template: 'Correct answers: {0}', blanks: [{ answer: 3 }],
      hint: 'Suppose all 12 were wrong. What would the score be? Each time you change one wrong answer into a correct one, how much does the score go up?',
      solution: ['If all 12 were wrong: 12 × (−5) = −60.', 'Changing one wrong answer into a correct one raises the score by 5 + 10 = 15.', 'The score must rise from −60 to −15: that is 45 points.', '45 ÷ 15 = <b>3</b> correct. Check: 3 × 10 + 9 × (−5) = 30 − 45 = −15 ✓'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'In a quiz between two schools, the final round is worth more: a correct answer scores <b>+20</b> and a wrong answer scores <b>−10</b>. The team from Maubisse is on <b>−35</b> before the final round, which has <b>4 questions</b>, and they must answer every question. What is the <b>smallest</b> number of correct answers they need to finish with a <b>positive</b> score?',
      template: 'At least {0} correct', blanks: [{ answer: 3 }],
      hint: 'Try 1, 2, 3 and 4 correct answers out of 4, and work out the final score each time.',
      solution: ['2 correct, 2 wrong: −35 + 40 − 20 = −15 (still negative).', '3 correct, 1 wrong: −35 + 60 − 10 = +15 (positive!).', 'So they need at least <b>3</b> correct answers.'] },
  ],
  adult: '<b>Curriculum link:</b> Extra challenge: goes beyond what most Grade 6 classes do. It needs the number line and confident adding and subtracting, and it builds the rules for adding and subtracting negative numbers through a quiz score that goes up and down.<br><b>Where the idea comes from:</b> the earliest known written rules for adding and subtracting positive and negative quantities are in the ancient Chinese text <i>The Nine Chapters on the Mathematical Art</i>. Its readers used red and black counting rods for the two kinds of numbers.<br><b>Common mistakes:</b> (−7) + (−12) = 19 or −5 (mixing up the two rules); treating 6 − (−4) as 2; forgetting that a negative running score can still rise above zero. Question h can also be solved by supposing: "Suppose all the answers were wrong …"<br><b>Tip:</b> play with beans and stones. A bean is +1, a stone is −1, and one bean with one stone makes 0. Put 5 beans and 3 stones on the mat (that is 2), then take away 2 stones. The number goes up to 4: taking away a debt leaves you with more.',
};

export default { p6t01: t01, p6S1: S1 };
