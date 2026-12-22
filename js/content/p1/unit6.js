// P1 Unit 6 · Logical Thinking — original content, set in Timor-Leste.
// Topics: number patterns; shape patterns (repeating and growing); missing digits in + and −.
import { svg, T, INK } from './draw.js';
import { column } from '../p2/unit6.js';

// a row of tokens: 'c' circle, 's' square, 't' triangle, 'h' heart, '?' dashed box; optional colours per token
const TOK = {
  c: (x, y, f) => `<circle cx="${x}" cy="${y}" r="13" fill="${f || '#5ab14a'}" stroke="${INK}" stroke-width="1.8"/>`,
  s: (x, y, f) => `<rect x="${x - 12}" y="${y - 12}" width="24" height="24" fill="${f || '#3fa7d6'}" stroke="${INK}" stroke-width="1.8"/>`,
  t: (x, y, f) => `<polygon points="${x},${y - 14} ${x + 14},${y + 11} ${x - 14},${y + 11}" fill="${f || '#f2a516'}" stroke="${INK}" stroke-width="1.8"/>`,
  h: (x, y, f) => `<path d="M${x} ${y + 12} C${x - 18} ${y - 2} ${x - 10} ${y - 16} ${x} ${y - 6} C${x + 10} ${y - 16} ${x + 18} ${y - 2} ${x} ${y + 12} z" fill="${f || '#f0523d'}" stroke="${INK}" stroke-width="1.6"/>`,
  '?': (x, y) => `<rect x="${x - 14}" y="${y - 14}" width="28" height="28" rx="5" fill="#fff4d1" stroke="#f0523d" stroke-width="1.8" stroke-dasharray="4 3"/>` + T(x, y + 6, '?', { size: 16, fill: '#f0523d' }),
};
export function tokens(seq, { label = '', colors = [] } = {}) {
  const W = seq.length * 36 + 12;
  let g = '';
  [...seq].forEach((k, i) => { g += TOK[k](24 + i * 36, 26, colors[i]); });
  return svg(`0 0 ${W} 52`, g, label || 'a pattern of shapes', `style="max-width:${Math.min(W * 1.1, 440)}px"`);
}
// bamboo squares in a row: k squares (lines are the poles)
function matchSquares(ks, { label = '' } = {}) {
  let g = '', x = 10;
  ks.forEach(k => {
    const s = 22;
    for (let i = 0; i < k; i++) {
      const xx = x + i * s;
      g += `<line x1="${xx}" y1="14" x2="${xx + s}" y2="14" stroke="#b8792f" stroke-width="4.5" stroke-linecap="round"/><line x1="${xx}" y1="${14 + s}" x2="${xx + s}" y2="${14 + s}" stroke="#b8792f" stroke-width="4.5" stroke-linecap="round"/>`;
      g += `<line x1="${xx + s}" y1="14" x2="${xx + s}" y2="${14 + s}" stroke="#b8792f" stroke-width="4.5" stroke-linecap="round"/>`;
    }
    g += `<line x1="${x}" y1="14" x2="${x}" y2="${14 + s}" stroke="#b8792f" stroke-width="4.5" stroke-linecap="round"/>`;
    x += k * s + 30;
  });
  return svg(`0 0 ${x} 50`, g, label || 'bamboo squares', `style="max-width:${Math.min(x * 1.3, 420)}px"`);
}
// triangle numbers of dots: rows 1..n for each n in ns
function dotTriangles(ns, { label = '' } = {}) {
  let g = '', x = 10;
  ns.forEach(n => {
    for (let r = 0; r < n; r++) for (let c = 0; c <= r; c++) g += `<circle cx="${x + (n - 1 - r) * 7 + c * 14 + 7}" cy="${12 + r * 13}" r="5" fill="#f0523d" stroke="${INK}" stroke-width="1"/>`;
    x += n * 14 + 20;
  });
  const H = Math.max(...ns) * 13 + 12;
  return svg(`0 0 ${x} ${H}`, g, label || 'triangles of dots', `style="max-width:${Math.min(x * 1.3, 380)}px"`);
}

// a tais band seen from the front: upright stripes in the given colours, then one '?' stripe
function stripes(cols, { label = '' } = {}) {
  const s = 32, W = (cols.length + 1) * s + 16;
  let g = '';
  cols.forEach((c, i) => {
    const x = 8 + i * s;
    g += `<rect x="${x}" y="10" width="${s}" height="64" fill="${c}" stroke="${INK}" stroke-width="2.4"/>`;
    for (let k = 0; k < 4; k++) g += `<line x1="${x + 5 + k * 7.3}" y1="75" x2="${x + 5 + k * 7.3}" y2="86" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>`;
    g += T(x + s / 2, 100, i + 1, { size: 13 });
  });
  const x = 8 + cols.length * s;
  g += `<rect x="${x}" y="10" width="${s}" height="64" fill="#fff" stroke="#f0523d" stroke-width="2.4" stroke-dasharray="5 4"/>` + T(x + s / 2, 50, '?', { size: 20, fill: '#f0523d' }) + T(x + s / 2, 100, cols.length + 1, { size: 13, fill: '#c8371f' });
  return svg(`0 0 ${W} 106`, g, label, `style="max-width:${W * 1.25}px"`);
}
// a fence: posts with these numbers painted on them and a red string, then a post with '?'
function posts(ns, { label = '' } = {}) {
  const s = 66;
  let g = `<path d="M0 104 H${ns.length * s + s}" stroke="#5ab14a" stroke-width="6"/><path d="M0 66 H${ns.length * s + s} M0 88 H${ns.length * s + s}" stroke="#a8733f" stroke-width="3"/>`;
  [...ns, '?'].forEach((n, i) => {
    const x = 33 + i * s, q = n === '?';
    g += `<rect x="${x - 17}" y="10" width="34" height="92" rx="5" fill="${q ? '#fff4d1' : '#d9a05b'}" stroke="${q ? '#f0523d' : INK}" stroke-width="2.4" ${q ? 'stroke-dasharray="5 4"' : ''}/>`;
    if (!q) g += `<rect x="${x - 19}" y="52" width="38" height="9" rx="3" fill="#d7263d" stroke="${INK}" stroke-width="1.8"/>`;
    g += T(x, 41, n, { size: 21, font: 'Lilita One, sans-serif', fill: q ? '#c8371f' : INK });
  });
  return svg(`0 0 ${(ns.length + 1) * s} 110`, g, label, 'style="max-width:380px"');
}

// ---------- t16 · Number patterns ----------
const t16 = {
  id: 'p1t16',
  title: 'Number Patterns',
  intro: 'Look at a number pattern. How does each number <b>change</b> to the next one? Does it go up? Does it go down? Is the jump always the same, or does it grow? Write the jumps between the numbers. Then you can see the rule.',
  skills: ['Find the jump', 'Jumps that grow', 'Two patterns mixed together'],
  explore: {
    setup: 'Tomás helps Tiu Domingos make a fence for the young coffee plants in Ermera. The posts have numbers. Tiu Domingos ties a red string on posts <b>1, 4, 7, 10, …</b> Which post gets the <b>next</b> red string?',
    art: () => posts([1, 4, 7, 10], { label: 'Fence posts 1, 4, 7 and 10 with a red string, then a post with a missing number' }),
    steps: [
      { who: 'arjun', mood: 'think', text: '1, 4, 7, 10… He skips some posts.' },
      { who: 'leo', mood: 'teach', text: 'Find the <b>jump</b> from one number to the next. 1 to 4 is +3. 4 to 7 is +3. 7 to 10 is +3.' },
      { who: 'chloe', text: 'The jump is always <b>+3</b>. So the next post is 10 + 3 = <b>13</b>.' },
      { who: 'leo', mood: 'teach', text: 'Then come 16, 19, 22… When you know the rule, you can go on and on.' },
      { who: 'arjun', mood: 'happy', text: 'Post 13! I will take the red string there.' },
    ],
  },
  keys: [
    { title: 'Write the jumps', text: 'Write +3, +3, +3 or −2, −2, −2 between the numbers.' },
    { title: 'Same jump', text: 'Is the jump always +3? Then keep adding 3.' },
    { title: 'Growing jump', text: 'A jump can grow: +1, +2, +3, +4 …' },
    { title: 'Mixed patterns', text: 'Sometimes two patterns take turns: 1, 10, 2, 20, 3, 30 …' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Zélia puts 5-centavo coins in a tin, one by one. She counts the money: <b>5, 10, 15, 20, ?</b> What comes next?', template: '{0}', blanks: [{ answer: 25 }],
      hint: 'Count in fives.', solution: ['The jump is +5.', '20 + 5 = <b>25</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Nino\'s family has 30 dried fish. They eat 3 fish every day. The fish left are <b>30, 27, 24, 21, ?</b> What comes next?', template: '{0}', blanks: [{ answer: 18 }],
      hint: 'Do the numbers go up or down? How big is the jump?', solution: ['The jump is −3.', '21 − 3 = <b>18</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Fill in the missing number: <b>2, 4, 6, 8, ?, 12</b>', template: '{0}', blanks: [{ answer: 10 }],
      hint: 'Count in twos.', solution: ['The jump is +2, so 8 + 2 = <b>10</b>.', 'Check: 10 + 2 = 12 ✓.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'What comes next? <b>1, 2, 4, 7, 11, ?</b>', template: '{0}', blanks: [{ answer: 16 }],
      hint: 'Write the jumps: +1, +2, +3, …', solution: ['The jumps are +1, +2, +3, +4. The next jump is +5.', '11 + 5 = <b>16</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'What are the next two numbers? <b>1, 10, 2, 20, 3, 30, ?, ?</b>', template: '{0}, {1}', blanks: [{ answer: 4 }, { answer: 40 }],
      hint: 'Two patterns take turns. Look at the 1st, 3rd and 5th numbers. Then look at the others.', solution: ['One pattern is 1, 2, 3 … The other is 10, 20, 30 …', 'Next: <b>4</b>, then <b>40</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'What comes next? <b>1, 2, 4, 8, ?</b>', template: '{0}', blanks: [{ answer: 16 }],
      hint: 'Each number is double the one before.', solution: ['1 + 1 = 2, 2 + 2 = 4, 4 + 4 = 8.', '8 + 8 = <b>16</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'What comes next? <b>3, 4, 6, 9, 13, ?</b>', template: '{0}', blanks: [{ answer: 18 }],
      hint: 'Write the jumps.', solution: ['Jumps: +1, +2, +3, +4. Next jump: +5.', '13 + 5 = <b>18</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Add the <b>last two numbers</b> to get the next one. What comes next? <b>1, 1, 2, 3, 5, 8, ?</b>', template: '{0}', blanks: [{ answer: 13 }],
      hint: 'The last two numbers are 5 and 8.', solution: ['1 + 1 = 2, 1 + 2 = 3, 2 + 3 = 5, 3 + 5 = 8.', '5 + 8 = <b>13</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'What are the next two numbers? <b>2, 5, 3, 6, 4, 7, ?, ?</b>', template: '{0}, {1}', blanks: [{ answer: 5 }, { answer: 8 }],
      hint: 'The jumps are +3, −2, +3, −2 …', solution: ['The jumps take turns: +3, −2, +3, −2, +3. Next come −2 and +3.', '7 − 2 = <b>5</b>, then 5 + 3 = <b>8</b>.'] },
  ],
  adult: '<b>Curriculum link:</b> number; finding and explaining a rule builds the logical reasoning asked for in siklu 1. A child needs to count on and back in small steps, up to 40. Growing jumps and two patterns that take turns are an extra challenge.<br><b>Common mistakes:</b> looking only at the last two numbers; not seeing that two patterns take turns.<br><b>Tip:</b> always write the jumps between the numbers. Make a pattern with maize grains (2, 4, 6 …) and ask, "What comes next? How do you know?"',
};

// ---------- t17 · Shape patterns ----------
const t17 = {
  id: 'p1t17',
  title: 'Shape Patterns',
  intro: 'In a <b>repeating</b> pattern, one part comes again and again, like ○ △ ○ △. Find that part. Then you can say what comes at <b>any</b> place. A <b>growing</b> pattern gets bigger at each step. Count how much is added each time.',
  skills: ['Find the repeating part', 'What is in the 10th place?', 'Growing patterns'],
  explore: {
    setup: 'Zélia visits Rosa in Lospalos. Rosa\'s grandmother is weaving a tais band. The stripes go red, yellow, yellow, red, yellow, yellow, … What colour is the <b>10th</b> stripe?',
    art: () => stripes(['#d7263d', '#ffc93c', '#ffc93c', '#d7263d', '#ffc93c', '#ffc93c', '#d7263d', '#ffc93c', '#ffc93c'], { label: 'A woven band with stripes numbered 1 to 9: red, yellow, yellow, red, yellow, yellow, red, yellow, yellow, then a missing stripe 10' }),
    steps: [
      { who: 'chloe', mood: 'think', text: 'I can draw all the stripes, one by one, up to 10…' },
      { who: 'leo', mood: 'teach', text: 'There is a quick way. Find the part that <b>repeats</b>: red, yellow, yellow. It has <b>3</b> stripes.' },
      { who: 'aisyah', text: 'Stripes 1, 2, 3 are one group. Then 4, 5, 6. Then 7, 8, 9. Each group starts with red.' },
      { who: 'leo', mood: 'teach', text: 'Stripe 10 starts a new group, the <b>4th</b> one. So it is <b>red</b>.' },
      { who: 'chloe', mood: 'happy', text: 'Groups of 3 make it easy! And Avó says I can help to choose the next colours.' },
    ],
  },
  keys: [
    { title: 'Find the part', text: 'Find the shortest part that repeats, like red, yellow, yellow.' },
    { title: 'Count in groups', text: 'If the part has 3 things, count in groups of 3.' },
    { title: 'Place in the group', text: 'The 1st thing in each group is always the same.' },
    { title: 'Growing', text: 'How much is added at each step? Find that first.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'What comes next?', art: tokens('ctctc?'), options: ['circle', 'triangle', 'square'], answer: 1,
      hint: 'Circle, triangle, circle, triangle …', solution: ['Circle, triangle comes again and again.', 'Next is a <b>triangle</b>.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'What comes next?', art: tokens('ccsccsc?'), options: ['circle', 'square', 'triangle'], answer: 0,
      hint: 'This part repeats: circle, circle, square.', solution: ['Circle, circle, square repeats. The last group has only one circle so far.', 'Next is a <b>circle</b>.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'What comes next?', art: tokens('shtshts?'), options: ['square', 'heart', 'triangle'], answer: 1,
      hint: 'Square, heart, triangle, then again.', solution: ['Square, heart, triangle repeats.', 'After the square comes the <b>heart</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Nino\'s father makes a rack to dry fish. He joins bamboo sticks into squares in a row. 1 square needs 4 sticks. 2 squares need 7. 3 squares need 10. How many sticks do <b>4</b> squares need?',
      art: matchSquares([1, 2, 3], { label: 'Bamboo squares in a row: 1 square with 4 sticks, 2 squares with 7 sticks, 3 squares with 10 sticks' }),
      template: '{0} sticks', blanks: [{ answer: 13 }], hint: 'Each new square adds 3 sticks.', solution: ['4, 7, 10 … Each step adds 3.', '10 + 3 = <b>13</b> sticks.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Tia Filomena sells tomatoes. She puts them in triangles on her mat: 1, 3, 6, … How many tomatoes are in the <b>next</b> triangle?',
      art: dotTriangles([1, 2, 3], { label: 'Triangles of tomatoes: 1, then 3, then 6' }),
      template: '{0} tomatoes', blanks: [{ answer: 10 }], hint: 'Each new triangle has one more row at the bottom. That row is the longest.', solution: ['1 + 2 = 3. Then 3 + 3 = 6. Next we add a row of 4.', '6 + 4 = <b>10</b> tomatoes.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'It is almost Christmas. João and his neighbours put lights around the nativity scene. The lights go green, green, red, green, green, red, … There are <b>12</b> lights. How many are <b>red</b>?',
      template: '{0} red lights', blanks: [{ answer: 4 }], hint: 'Green, green, red is one group. How many groups of 3 are in 12?', solution: ['12 lights make 4 groups of 3.', 'Each group has 1 red light, so there are <b>4</b> red lights.'] },
    { id: 'g', level: 3, type: 'mcq', prompt: 'Children stand in a long line for a dance. They hold cards: A, B, C, A, B, C, … Which card does the <b>20th</b> child hold?', options: ['A', 'B', 'C'], answer: 1,
      hint: 'Count in groups of 3: 3, 6, 9 … Each group ends with C.', solution: ['Children 3, 6, 9, 12, 15 and 18 all hold C.', 'The 19th holds A, and the 20th holds <b>B</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Rosa makes stairs with blocks. Stairs with 1 step need 1 block. With 2 steps: 3 blocks. With 3 steps: 6 blocks. With 4 steps: 10 blocks. How many blocks for <b>5 steps</b>?',
      template: '{0} blocks', blanks: [{ answer: 15 }], hint: 'Look at 1, 3, 6, 10. How big are the jumps?', solution: ['1, 3, 6, 10: the jumps are +2, +3, +4. The next jump is +5.', '10 + 5 = <b>15</b> blocks.'] },
  ],
  adult: '<b>Curriculum link:</b> patterns and space; finding what repeats builds the logical and abstract thinking asked for in siklu 1. It helps to do Number Patterns first and to count in threes. Finding the 10th or 20th thing, and growing patterns, are an extra challenge.<br><b>Common mistakes:</b> choosing a part that is too short (red, yellow and not red, yellow, yellow); counting the groups wrongly.<br><b>Tip:</b> lay stones and leaves in a pattern and ask, "What will the 15th one be?" Then lay them out to check.',
};

// ---------- t18 · Missing digits in + and − ----------
const t18 = {
  id: 'p1t18',
  title: 'Missing Digits in + and −',
  intro: 'Some digits are hidden. A letter is in their place. Start with the <b>ones</b>: which digit fits? Then do the <b>tens</b>. Be careful! If the ones make 10 or more, we <b>carry</b> 1 ten. If the ones are too small to take away from, we <b>borrow</b> 1 ten. At the end, put the digits back and check.',
  skills: ['Ones column first', 'Carry and borrow', 'Check the whole sum'],
  explore: {
    setup: 'Oh no! Two drops of coffee fall on Zélia\'s homework. Two digits are hidden: <b>3A + B4 = 59</b>. What are A and B?',
    art: () => column(['3A', 'B4', '59'], '+', { label: 'Column addition: 3 A plus B 4 equals 59' }),
    steps: [
      { who: 'chloe', mood: 'think', text: 'I cannot see two digits! Where do I start?' },
      { who: 'leo', mood: 'teach', text: 'Start with the <b>ones</b>: A + 4 = 9. So A = <b>5</b>.' },
      { who: 'arjun', text: '9 is less than 10, so there is nothing to carry. Now the tens: 3 + B = 5, so B = <b>2</b>.' },
      { who: 'leo', mood: 'teach', text: 'Put the digits back and check: 35 + 24 = 59 ✓.' },
      { who: 'chloe', mood: 'happy', text: 'Ones first, then tens, then check. My homework is done! Now I move the cup away.' },
    ],
  },
  keys: [
    { title: 'Ones first', text: 'Find the ones digit before the tens.' },
    { title: 'Carry', text: 'If the ones add to 10 or more, carry 1 to the tens.' },
    { title: 'Borrow', text: 'If the ones are too small, borrow 1 ten.' },
    { title: 'Check', text: 'Put the digits back. Is it right?' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Find A.', art: column(['2A', '13', '38'], '+', { label: '2 A plus 13 equals 38' }),
      template: 'A = {0}', blanks: [{ answer: 5 }], hint: 'Ones: A + 3 = 8.', solution: ['A + 3 = 8, so A = <b>5</b>.', 'Check: 25 + 13 = 38 ✓.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Find A.', art: column(['4A', '12', '31'], '−', { label: '4 A minus 12 equals 31' }),
      template: 'A = {0}', blanks: [{ answer: 3 }], hint: 'Ones: A − 2 = 1.', solution: ['A − 2 = 1, so A = <b>3</b>.', 'Check: 43 − 12 = 31 ✓.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Find A.', art: column(['A6', '21', '67'], '+', { label: 'A 6 plus 21 equals 67' }),
      template: 'A = {0}', blanks: [{ answer: 4 }], hint: 'Tens: A + 2 = 6.', solution: ['Ones: 6 + 1 = 7 ✓. Tens: A + 2 = 6, so A = <b>4</b>.', 'Check: 46 + 21 = 67 ✓.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Find A and B. (Watch for carrying!)', art: column(['A7', '2B', '63'], '+', { label: 'A 7 plus 2 B equals 63' }),
      template: 'A = {0}, B = {1}', blanks: [{ answer: 3 }, { answer: 6 }], hint: 'Ones: 7 + B ends in 3. So 7 + B = 13.', solution: ['7 + B = 13, so B = 6. We carry 1 ten.', 'Tens: A + 2 + 1 = 6, so A = 3.', 'Check: 37 + 26 = 63 ✓.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Find A and B. (Watch for borrowing!)', art: column(['8A', 'B4', '39'], '−', { label: '8 A minus B 4 equals 39' }),
      template: 'A = {0}, B = {1}', blanks: [{ answer: 3 }, { answer: 4 }], hint: 'Ones: A − 4 gives 9. A is too small, so borrow 1 ten. Now 10 + A − 4 = 9.', solution: ['10 + A − 4 = 9, so A = 3. We borrowed 1 ten.', 'Tens: 8 − 1 − B = 3, so B = 4.', 'Check: 83 − 44 = 39 ✓.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: '<b>AB</b> is a number with 2 digits. <b>AB + AB = 54</b>. What number is AB?', art: column(['AB', 'AB', '54'], '+', { label: 'A B plus A B equals 54' }),
      template: 'AB = {0}', blanks: [{ answer: 27 }], hint: 'The two numbers are the same. What is half of 54?', solution: ['Two equal numbers make 54. So each one is half of 54.', 'Half of 54 is <b>27</b>.', 'Check: 27 + 27 = 54 ✓.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Every A is the same digit. <b>AA + A = 36</b>. Find A.', art: column(['AA', 'A', '36'], '+', { label: 'A A plus A equals 36' }),
      template: 'A = {0}', blanks: [{ answer: 3 }], hint: 'Ones: A + A ends in 6. Try A = 3. Then try A = 8.', solution: ['A = 3: 33 + 3 = 36 ✓. A = 8: 88 + 8 = 96 ✗.', 'So A = <b>3</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Every A is the same digit. <b>A5 + 5A = 99</b>. Find A.', art: column(['A5', '5A', '99'], '+', { label: 'A 5 plus 5 A equals 99' }),
      template: 'A = {0}', blanks: [{ answer: 4 }], hint: 'Ones: 5 + A = 9.', solution: ['Ones: 5 + A = 9, so A = 4. Tens: 4 + 5 = 9 ✓.', 'A = <b>4</b>. Check: 45 + 54 = 99 ✓.'] },
  ],
  adult: '<b>Curriculum link:</b> number and calculation; hidden digits build the reasoning and problem-solving asked for in siklu 1. A child needs adding and taking away of 2-digit numbers in columns first. Carrying and borrowing (questions d, e and f) are an extra challenge in Grade 1.<br><b>Common mistakes:</b> starting with the tens; forgetting the ten that was carried or borrowed.<br><b>Tip:</b> write a sum on paper and cover one digit with a coin. Ask your child to find it. Then change places: your child hides a digit for you.',
};

export default { p1t16: t16, p1t17: t17, p1t18: t18 };
