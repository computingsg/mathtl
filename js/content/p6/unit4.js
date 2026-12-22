// P6 Unit 4 · Logical Thinking — original content, Timor-Leste context.
// Topics: arrangements (order matters), choosing groups (order doesn't matter); Maths in Life: seats at a round table or on a mat for a family feast.
import { svg, T, INK } from './draw.js';

const C = ['#ff9a8a', '#8fd0f0', '#ffcf5c', '#9ad68c', '#dd9be8', '#6fd0c8', '#f7b267', '#ffb3cb'];
// a row of labelled boxes (seats / slots); fill: array of labels or '' for empty
function slots(labels, { w = 54, h = 46, gap = 10, colors = null, caption = '', label = '' } = {}) {
  const n = labels.length, W = n * w + (n - 1) * gap + 20;
  let g = '';
  labels.forEach((t, i) => {
    const x = 10 + i * (w + gap);
    g += `<rect x="${x}" y="10" width="${w}" height="${h}" rx="10" fill="${colors ? colors[i] : (t ? '#fff4d1' : '#fff')}" stroke="${INK}" stroke-width="2.5" ${t ? '' : 'stroke-dasharray="5 4"'}/>` + T(x + w / 2, 10 + h / 2 + 6, t, { size: 17, font: 'Lilita One, sans-serif' });
  });
  if (caption) g += T(W / 2, h + 34, caption, { size: 14, fill: '#4a5670' });
  return svg(`0 0 ${W} ${h + (caption ? 44 : 22)}`, g, label || `A row of ${n} slots: ${labels.map(x => x || 'empty').join(', ')}`, `style="max-width:${Math.min(W, 460)}px"`);
}
// gaps between items: ^ marks where things may go
function gapsFig(items, mark = '^') {
  const n = items.length, w = 46, gap = 34, W = n * w + (n + 1) * gap;
  let g = '';
  for (let i = 0; i <= n; i++) { const x = i * (w + gap) + gap / 2; g += `<path d="M${x - 9} 66 L${x} 50 L${x + 9} 66" fill="none" stroke="#f0523d" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`; }
  items.forEach((t, i) => { const x = gap + i * (w + gap); g += `<rect x="${x}" y="10" width="${w}" height="40" rx="9" fill="#cdeffd" stroke="${INK}" stroke-width="2.5"/>` + T(x + w / 2, 36, t, { size: 15, font: 'Lilita One, sans-serif' }); });
  return svg(`0 0 ${W} 76`, g, `${n} items in a row with ${n + 1} gaps marked (between them and at both ends)`, `style="max-width:${Math.min(W, 440)}px"`);
}
// round table with n seats; labels optional
function roundTable(n, labels = [], { r = 78, label = '', colors = null, mat = false } = {}) {
  const c = 120;
  let g;
  if (mat) { // people sitting in a circle on a big woven mat
    g = `<rect x="14" y="14" width="212" height="212" rx="6" fill="#f0d9a4" stroke="${INK}" stroke-width="2.5"/><path d="M24 24 h192 v192 h-192z M34 34 h172 v172 h-172z" fill="none" stroke="#d7263d" stroke-width="3"/>`;
    for (let i = 0; i < 6; i++) g += `<path d="M${78 + i * 14} 120 l7 -7 l7 7 l-7 7z" fill="#d9a05b"/>`;
  } else { // a wooden table with the food in the middle: rice, fish and fruit
    g = `<circle cx="${c}" cy="${c}" r="${r - 18}" fill="#c98b4e" stroke="${INK}" stroke-width="3"/><circle cx="${c}" cy="${c}" r="${r - 25}" fill="none" stroke="#a86c33" stroke-width="2"/>`;
    g += `<circle cx="${c - 17}" cy="${c - 13}" r="16" fill="#fff" stroke="${INK}" stroke-width="2"/><path d="M${c - 28} ${c - 9} q11 -20 22 0z" fill="#fff4d1" stroke="${INK}" stroke-width="1.5"/>`;
    g += `<circle cx="${c + 19}" cy="${c - 9}" r="16" fill="#fff" stroke="${INK}" stroke-width="2"/><path d="M${c + 8} ${c - 9} q9 -9 17 0 l6 -5 v10 l-6 -5 q-8 9 -17 0z" fill="#3fa7d6" stroke="${INK}" stroke-width="1.5"/>`;
    g += `<circle cx="${c}" cy="${c + 21}" r="15" fill="#fff" stroke="${INK}" stroke-width="2"/><circle cx="${c - 5}" cy="${c + 22}" r="5.5" fill="#ffb81c" stroke="${INK}" stroke-width="1.5"/><circle cx="${c + 6}" cy="${c + 20}" r="5.5" fill="#5ab14a" stroke="${INK}" stroke-width="1.5"/>`;
  }
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + i * 2 * Math.PI / n, x = c + r * Math.cos(a), y = c + r * Math.sin(a), t = labels[i] || '';
    g += `<circle cx="${(c + (r + 14) * Math.cos(a)).toFixed(1)}" cy="${(c + (r + 14) * Math.sin(a)).toFixed(1)}" r="17" fill="${t ? (colors ? colors[i] : C[i % C.length]) : '#fff'}" stroke="${INK}" stroke-width="2.5" ${t ? '' : 'stroke-dasharray="4 3"'}/>`;
    if (t) g += T(c + (r + 14) * Math.cos(a), c + (r + 14) * Math.sin(a) + 5, t, { size: 14, fill: INK });
  }
  return svg('0 0 240 240', g, label || `${mat ? `A circle of ${n} places on a woven mat` : `A round table with ${n} seats`}${labels.length ? ': ' + labels.filter(Boolean).join(', ') : ''}`, 'style="max-width:220px"');
}
// dividers: stars and bars picture
function starsBars(n, cuts) {
  const w = 26, W = n * w + 40;
  let g = '';
  for (let i = 0; i < n; i++) g += `<circle cx="${20 + i * w + w / 2}" cy="34" r="10" fill="#ffb81c" stroke="${INK}" stroke-width="2"/>`;
  cuts.forEach(k => { const x = 20 + k * w; g += `<line x1="${x}" y1="12" x2="${x}" y2="56" stroke="#d6453a" stroke-width="4" stroke-linecap="round"/>`; });
  return svg(`0 0 ${W} 66`, g, `${n} identical items in a row with ${cuts.length} dividers placed in gaps, splitting them into ${cuts.length + 1} groups`, `style="max-width:${Math.min(W, 420)}px"`);
}
// five different woven cloths on a line; the first two are the red ones
function taisLine() {
  const cloths = [['#d7263d', '#ffb81c', 'R1'], ['#d7263d', '#1d1a2b', 'R2'], ['#1f5f8b', '#fff4d1', 'A'], ['#357a2c', '#ffb81c', 'B'], ['#3a2a4d', '#ff9a8a', 'C']];
  let g = `<path d="M12 96 V16 M408 96 V16" stroke="#8a4b22" stroke-width="7" stroke-linecap="round"/><path d="M12 22 H408" stroke="${INK}" stroke-width="2.5"/>`;
  cloths.forEach(([a, b, t], i) => {
    const x = 28 + i * 74;
    g += `<rect x="${x}" y="20" width="66" height="84" fill="${a}" stroke="${INK}" stroke-width="2.5"/>`;
    for (const y of i % 2 ? [30, 38, 88] : [32, 84, 92]) g += `<rect x="${x + 1.5}" y="${y}" width="63" height="4" fill="${b}"/>`;
    for (let k = 0; k < 10; k++) g += `<path d="M${x + 4 + k * 6.5} 104 v8" stroke="${a}" stroke-width="2"/>`;
    g += `<rect x="${x + 16}" y="49" width="34" height="26" rx="6" fill="#fff"/>` + T(x + 33, 68, t, { size: 17, font: 'Lilita One, sans-serif' });
  });
  return svg('0 0 420 118', g, 'Five different tais hanging in a row on a line: two red ones, R1 and R2, then A, B and C', 'style="max-width:420px"');
}

// ---------- t13 · Arrangements ----------
const t13 = {
  id: 'p6t13',
  title: 'Arrangements',
  intro: 'How many ways can 5 friends line up for a photo? When the <b>order matters</b>, fill the places one at a time and multiply. Then learn two clever tricks: <b>tie together</b> things that must stay side by side, and <b>use the gaps</b> for things that must stay apart.',
  skills: ['Order matters', 'Tie together', 'Use the gaps'],
  explore: {
    setup: 'At a craft fair in Lospalos, Rosa helps her grandmother hang <b>5 different tais</b> in a row on a line. <b>2</b> of them are red, and Avó wants the two red ones <b>next to each other</b>. In how many ways can Rosa hang them?',
    art: () => taisLine(),
    steps: [
      { who: 'chloe', mood: 'think', text: 'First, with no rule at all: how many ways can 5 tais hang in a row?' },
      { who: 'leo', mood: 'teach', text: 'Fill the places from left to right. The 1st place has <b>5</b> choices. Then 4 tais are left for the 2nd place, 3 for the 3rd, 2 for the 4th and 1 for the last. Multiply: 5 × 4 × 3 × 2 × 1 = <b>120</b> ways.',
        art: () => slots(['5', '4', '3', '2', '1'], { caption: 'choices for each place: 5 × 4 × 3 × 2 × 1 = 120' }) },
      { who: 'arjun', text: 'Now the two red tais must stay together. Hmm…' },
      { who: 'leo', mood: 'think', text: 'Imagine we tie the two red ones together. They are now <b>one block</b>. So there are only 4 things to arrange: the block and the 3 other tais. 4 × 3 × 2 × 1 = 24 ways.',
        art: () => slots(['R1+R2', 'A', 'B', 'C'], { w: 66, colors: ['#ffd3cc', '#fff4d1', '#fff4d1', '#fff4d1'], caption: '4 things to arrange: 4 × 3 × 2 × 1 = 24' }) },
      { who: 'aisyah', mood: 'happy', text: 'But inside the block, the two red tais can swap places: 2 ways. So the total is 24 × 2 = <b>48</b>.' },
      { who: 'weiming', mood: 'think', text: 'What if the two red tais must <b>not</b> be next to each other?' },
      { who: 'leo', mood: 'teach', text: 'Hang the 3 other tais first: 3 × 2 × 1 = 6 ways. That leaves <b>4 gaps</b> (between them and at both ends). Put the 2 red tais into 2 different gaps: 4 × 3 = 12 ways. Total 6 × 12 = <b>72</b>. Check: 48 + 72 = 120 ✓',
        art: () => gapsFig(['A', 'B', 'C']) },
    ],
  },
  keys: [
    { title: 'Fill the places', text: 'When order matters, count the choices for each place and multiply. 5 people in 5 places: 5 × 4 × 3 × 2 × 1 = 120.' },
    { title: 'Only some of the places', text: 'Choosing and ordering 3 out of 7: 7 × 6 × 5 = 210. Stop multiplying when the places run out.' },
    { title: 'Keep together: tie them', text: 'Treat the things that must stay together as one block, arrange, then multiply by the ways to arrange inside the block.' },
    { title: 'Keep apart: use the gaps', text: 'Arrange the other things first. Then put the ones that must be apart into different gaps (including the two ends).' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: '<b>4</b> friends line up for the school meal. In how many different orders can they stand?',
      template: '{0} ways', blanks: [{ answer: 24 }],
      hint: '4 choices for the front of the queue, then 3, then …',
      solution: ['4 × 3 × 2 × 1 = <b>24</b> ways'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'The class needs a chairperson, a vice-chairperson and a secretary, chosen from <b>8</b> pupils. One pupil cannot hold two jobs. How many ways are there?',
      template: '{0} ways', blanks: [{ answer: 336 }],
      hint: 'Order matters here, because the three jobs are different. Fill the jobs one at a time.',
      solution: ['Chairperson: 8 choices; vice-chairperson: 7; secretary: 6.', '8 × 7 × 6 = <b>336</b> ways'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'How many 3-digit numbers can be made from the digits <b>1, 3, 5, 7</b> if no digit is used twice?',
      template: '{0} numbers', blanks: [{ answer: 24 }],
      hint: 'Hundreds digit: 4 choices. Tens digit: one fewer. Ones digit: one fewer again.',
      solution: ['4 × 3 × 2 = <b>24</b> numbers'] },
    { id: 'd', level: 2, type: 'blanks', prompt: '<b>6</b> pupils stand in a row for a class photo. Delfina and João want to stand <b>next to each other</b>. How many arrangements are there?',
      template: '{0} arrangements', blanks: [{ answer: 240 }],
      hint: 'Tie Delfina and João into one block. Now you are arranging 5 things. Don\'t forget they can swap.',
      solution: ['Block + 4 others = 5 things: 5 × 4 × 3 × 2 × 1 = 120', 'Inside the block: 2 ways', '120 × 2 = <b>240</b> arrangements'] },
    { id: 'e', level: 2, type: 'blanks', prompt: '<b>3</b> boys (João, Mau and Zito) and <b>2</b> girls stand in a row in the school choir. The two girls must <b>not</b> stand next to each other. How many arrangements are there?',
      art: gapsFig(['J', 'M', 'Z']),
      template: '{0} arrangements', blanks: [{ answer: 72 }],
      hint: 'Arrange the 3 boys first. How many gaps are there for the girls?',
      solution: ['Boys: 3 × 2 × 1 = 6 ways', '3 boys make 4 gaps. The 2 girls go into 2 different gaps: 4 × 3 = 12 ways', '6 × 12 = <b>72</b> arrangements'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Using the digits <b>0, 2, 4, 6, 8</b> without repeating, how many <b>3-digit</b> numbers can be made?',
      template: '{0} numbers', blanks: [{ answer: 48 }],
      hint: 'A 3-digit number cannot start with 0. So how many choices are there for the hundreds digit?',
      solution: ['Hundreds digit: 4 choices (not 0)', 'Tens digit: 4 choices (0 is now allowed, but not the digit already used)', 'Ones digit: 3 choices', '4 × 4 × 3 = <b>48</b> numbers'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'On 20 May, <b>7</b> school groups walk through the town in a line, one group behind another. The drum group must be <b>first or last</b>. How many orders are possible?',
      template: '{0} orders', blanks: [{ answer: 1440 }],
      hint: 'Place the drum group first (2 choices). Then arrange the other 6.',
      solution: ['Drum group: 2 choices (first or last)', 'Other 6 groups: 6 × 5 × 4 × 3 × 2 × 1 = 720', '2 × 720 = <b>1440</b> orders'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Tia Lurdes has <b>3</b> different pots of orchids and <b>4</b> different pots of bougainvillea to put in a row along her veranda. No two orchid pots may be next to each other. How many arrangements are there?',
      template: '{0} arrangements', blanks: [{ answer: 1440 }],
      hint: 'Arrange the 4 bougainvillea first. That makes 5 gaps. Put the 3 orchids into 3 different gaps.',
      solution: ['Bougainvillea: 4 × 3 × 2 × 1 = 24', '4 pots make 5 gaps. Orchids into 3 of them, in order: 5 × 4 × 3 = 60', '24 × 60 = <b>1440</b> arrangements'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Using the digits <b>1, 2, 4, 5, 7, 8</b> without repeating, make 4-digit numbers. How many of them are <b>even</b> and <b>greater than 7000</b>?',
      template: '{0} numbers', blanks: [{ answer: 60 }],
      hint: 'The first digit must be 7 or 8. The last digit must be even (2, 4 or 8). Split into two cases, and don\'t use the same digit twice.',
      solution: ['Case 1: first digit 7. Last digit 2, 4 or 8: 3 choices. The middle two digits come from the 4 digits left: 4 × 3 = 12. Total 3 × 12 = 36.', 'Case 2: first digit 8. Last digit 2 or 4 (8 is already used): 2 choices. Middle: 4 × 3 = 12. Total 2 × 12 = 24.', '36 + 24 = <b>60</b> numbers'] },
  ],
  adult: '<b>Curriculum link:</b> logical reasoning and organised counting, which the national curriculum asks pupils to build in siklu 2; <b>extra challenge</b>: counting arrangements goes beyond what most Grade 6 classes do. Pupils need only careful listing and multiplication.<br><b>Common mistakes:</b> forgetting to arrange the things <i>inside</i> a tied block; forgetting the two end gaps; allowing 0 as the first digit of a number.<br><b>Tip:</b> put 3 different things in a row (a stone, a bean and a coin) and list every order. There are 3 × 2 × 1 = 6. Small cases show that the multiplication rule really works.',
};

// ---------- t14 · Choosing groups ----------
const t14 = {
  id: 'p6t14',
  title: 'Choosing Groups',
  intro: 'Picking a team of 3 is different from lining up 3 people: in a group, the <b>order does not matter</b>. Count the arrangements, then divide away the repeats.',
  skills: ['Order doesn\'t matter', 'Divide away repeats', 'Sharing with at least one each'],
  explore: {
    setup: 'At his stall in Taibesi market, Tiu Amaro has <b>5</b> kinds of fruit: mango, papaya, pineapple, watermelon and banana. He cuts the fruit and sells it in cups. A fruit cup has <b>2 different</b> kinds. How many different fruit cups can he make?',
    steps: [
      { who: 'weiming', text: 'First fruit: 5 choices. Second fruit: 4 choices. So 5 × 4 = 20 fruit cups!' },
      { who: 'leo', mood: 'think', text: 'Careful. "Mango then papaya" and "papaya then mango" give the <b>same</b> cup. In 5 × 4 = 20, every cup was counted <b>twice</b>.' },
      { who: 'aisyah', text: 'So 20 ÷ 2 = <b>10</b> different fruit cups.',
        art: () => `<table class="tbl"><tbody><tr><td><b>with mango</b></td><td>papaya · pineapple · watermelon · banana</td><td>4</td></tr><tr><td><b>with papaya</b></td><td>pineapple · watermelon · banana</td><td>3</td></tr><tr><td><b>with pineapple</b></td><td>watermelon · banana</td><td>2</td></tr><tr><td><b>with watermelon</b></td><td>banana</td><td>1</td></tr><tr><td></td><td style="text-align:right"><b>total</b></td><td class="hl">10</td></tr></tbody></table>` },
      { who: 'leo', mood: 'teach', text: 'For a cup of <b>3</b> fruits: 5 × 4 × 3 = 60 ordered picks. But each set of 3 fruits can be ordered in 3 × 2 × 1 = 6 ways, so 60 ÷ 6 = <b>10</b> cups.' },
      { who: 'chloe', mood: 'think', text: 'Interesting: choosing 3 to put in is the same as choosing 2 to leave out. That\'s why both answers are 10!' },
      { who: 'arjun', mood: 'happy', text: 'Rule: <b>choose k from n</b> = (n × (n − 1) × … , k numbers) ÷ (k × … × 2 × 1).' },
    ],
  },
  keys: [
    { title: 'Order matters or not?', text: 'Lining up, jobs with different names, or digits in a number: order matters. A team, a handful, a fruit cup or a handshake: it does not.' },
    { title: 'Divide away the repeats', text: 'Choose k from n = (n × (n − 1) × … with k numbers) ÷ (k × (k − 1) × … × 1). Choose 3 from 8 = 8 × 7 × 6 ÷ 6 = 56.' },
    { title: 'Choose or leave out', text: 'Choosing k to take is the same as choosing the rest to leave: choose 8 from 10 = choose 2 from 10 = 45.' },
    { title: 'At least one each', text: 'To share 12 identical sweets among 3 children, each getting at least 1: line up the sweets and place 2 dividers in the 11 gaps: choose 2 from 11 = 55.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: '<b>6</b> friends meet at the ferry port in Dili, and every pair shakes hands once. How many handshakes are there?',
      template: '{0} handshakes', blanks: [{ answer: 15 }],
      hint: 'Each handshake is a pair. 6 × 5 counts each pair twice.',
      solution: ['6 × 5 = 30 ordered pairs', 'Each handshake is counted twice: 30 ÷ 2 = <b>15</b>'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'Which of these situations are about <b>choosing a group</b>, where the order does <b>not</b> matter? Choose all that apply.',
      options: ['Picking 3 pupils for the quiz team', 'Giving out gold, silver and bronze medals', 'Choosing 2 fillings for a bread roll', 'Making a 4-digit code for a phone', 'Choosing 5 books to borrow'], answer: [0, 2, 4],
      hint: 'Ask: if I swap two of the chosen things, do I get something different?',
      solution: ['A quiz team, 2 fillings and 5 books: swapping changes nothing, so order does not matter ✓', 'Medals and a phone code: swapping gives a different result, so order matters ✗'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Mestra Filomena picks <b>3</b> pupils from <b>7</b> volunteers to water the school garden. How many different groups can she pick?',
      template: '{0} groups', blanks: [{ answer: 35 }],
      hint: '7 × 6 × 5 ordered picks, then divide by the 3 × 2 × 1 orders of each group.',
      solution: ['7 × 6 × 5 = 210', 'Each group is counted 3 × 2 × 1 = 6 times', '210 ÷ 6 = <b>35</b> groups'] },
    { id: 'd', level: 2, type: 'blanks', prompt: '<b>8</b> villages each send a football team to Maliana. Each team plays every other team <b>once</b>. How many matches are there?',
      template: '{0} matches', blanks: [{ answer: 28 }],
      hint: 'A match is a pair of teams.',
      solution: ['Choose 2 from 8: 8 × 7 ÷ 2 = <b>28</b> matches'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Joaninha marks <b>10</b> points on a circle. How many different triangles can be drawn using three of the points as corners?',
      template: '{0} triangles', blanks: [{ answer: 120 }],
      hint: 'No three points on a circle lie in a straight line, so every choice of 3 points makes a triangle.',
      solution: ['Choose 3 from 10: 10 × 9 × 8 ÷ (3 × 2 × 1)', '= 720 ÷ 6 = <b>120</b> triangles'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A food stall in Baucau has <b>6</b> vegetable dishes and <b>4</b> fish dishes. A plate of rice comes with <b>2</b> different vegetable dishes and <b>1</b> fish dish. How many different plates are possible?',
      template: '{0} plates', blanks: [{ answer: 60 }],
      hint: 'Count the vegetable choices and the fish choices separately, then multiply.',
      solution: ['2 vegetables from 6: 6 × 5 ÷ 2 = 15', '1 fish from 4: 4', '15 × 4 = <b>60</b> plates'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Avó Maria shares <b>15</b> identical banana fritters among her <b>3</b> grandchildren. Each child gets <b>at least one</b>. In how many different ways can she share them?',
      art: starsBars(15, [4, 10]),
      template: '{0} ways', blanks: [{ answer: 91 }],
      hint: 'Line up the 15 fritters. There are 14 gaps between them. Two dividers split the fritters into 3 groups. Choose 2 of the 14 gaps.',
      solution: ['15 fritters in a row have 14 gaps between them.', 'Choosing 2 gaps for dividers gives 3 non-empty groups (first child, second, third).', 'Choose 2 from 14 = 14 × 13 ÷ 2 = <b>91</b> ways'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A box of <b>20</b> different solar lamps has <b>5</b> faulty ones. Tiu Zito picks <b>3</b> lamps without testing them. In how many ways can he pick <b>at least one</b> faulty lamp?',
      template: '{0} ways', blanks: [{ answer: 685 }],
      hint: 'It is easier to count the opposite: all ways to pick 3, minus the ways with <b>no</b> faulty lamp.',
      solution: ['All ways: choose 3 from 20 = 20 × 19 × 18 ÷ 6 = 1140', 'No faulty: choose 3 from the 15 good ones = 15 × 14 × 13 ÷ 6 = 455', 'At least one faulty: 1140 − 455 = <b>685</b> ways'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Tiu Joanico has <b>10</b> identical sacks of coffee to bring down from the hills with his pony. He wants to finish in <b>7</b> days, bringing at least <b>1</b> sack every day. In how many different ways can he plan it?',
      template: '{0} ways', blanks: [{ answer: 84 }],
      hint: 'Line up the 10 sacks. Place 6 dividers in the 9 gaps to split them into 7 days.',
      solution: ['10 sacks in a row: 9 gaps', '6 dividers make 7 groups, one for each day, and no group is empty: choose 6 from 9', 'Choose 6 from 9 = choose 3 from 9 = 9 × 8 × 7 ÷ 6 = <b>84</b> ways'] },
  ],
  adult: '<b>Curriculum link:</b> logical reasoning and organised counting; <b>extra challenge</b>: choosing groups goes beyond what most Grade 6 classes do. It builds on topic 13 (Arrangements): count with order first, then divide. Questions 7 and 9 use "dividers", an idea often seen in maths competitions.<br><b>Common mistakes:</b> forgetting to divide (counting a group as if it had an order); dividing when the order <i>does</i> matter; in "at least one" problems, trying to add many cases instead of subtracting the opposite.<br><b>Tip:</b> always ask, "If I swap two of the chosen things, is it different?" If not, divide away the repeats. For dividers, line up beans on a table and lay two sticks between them.',
};

// ---------- L2 · Seats at the family feast ----------
const L2 = {
  id: 'p6L2',
  title: 'Seats at the Family Feast',
  intro: 'Nino\'s cousin has her First Communion, and the family sits down to eat together at a <b>round</b> table. A circle has no "first" seat, so seating plans that are just turned round count as the <b>same</b>.',
  skills: ['Round tables', 'Fix one person', 'Together and apart around a circle'],
  explore: {
    setup: '<b>6</b> members of Nino\'s family sit at a round table for the feast. Two plans are the <b>same</b> if one is just the other turned round. How many different seating plans are there?',
    art: () => roundTable(6, ['A', 'B', 'C', 'D', 'E', 'F']),
    steps: [
      { who: 'weiming', mood: 'think', text: 'In a row, 6 people can sit in 6 × 5 × 4 × 3 × 2 × 1 = 720 ways. Is it the same round a table?' },
      { who: 'leo', mood: 'teach', text: 'Turn the whole table one seat. Everyone moves, but each person has the same neighbours, so it is the same plan. Each plan appears in <b>6</b> turned positions, so 720 ÷ 6 = <b>120</b>.' },
      { who: 'aisyah', text: 'Another way: Avó always sits down first. Wherever she sits, all seats look the same then, so fix her seat. The other 5 fill the remaining seats in a line: 5 × 4 × 3 × 2 × 1 = <b>120</b>.',
        art: () => roundTable(6, ['Avó', '', '', '', '', ''], { label: 'A round table with 6 seats; Avó\'s seat at the top is fixed and the other 5 seats are empty' }) },
      { who: 'chloe', mood: 'think', text: 'What if Nino must sit next to his little cousin?' },
      { who: 'leo', mood: 'happy', text: 'Tie them together into one block! Now there are 5 "things" round the table. Fix one, then arrange the other 4: 4 × 3 × 2 × 1 = 24 plans, and the two of them can swap: 24 × 2 = <b>48</b>.' },
      { who: 'arjun', text: 'And if they must <b>not</b> sit together: 120 − 48 = <b>72</b>.' },
    ],
  },
  keys: [
    { title: 'Fix one person', text: 'Round a table, turning doesn\'t make a new plan. Fix one person\'s seat, then arrange the others in a line: n people → (n − 1) × (n − 2) × … × 1.' },
    { title: 'Or divide', text: 'Count as if in a row, then divide by n (the number of ways to turn the table): 6 people → 720 ÷ 6 = 120.' },
    { title: 'Together', text: 'Tie the pair into one block, seat the blocks round the table, then multiply by 2 for the swap.' },
    { title: 'Apart', text: 'Use the opposite: all plans minus the plans where they are together.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: '<b>4</b> friends sit at a round table to eat katupa. How many different seating plans are there? (Turning the table doesn\'t make a new plan.)',
      art: roundTable(4),
      template: '{0} plans', blanks: [{ answer: 6 }],
      hint: 'Fix one friend\'s seat, then arrange the other 3.',
      solution: ['Fix one friend. The other 3: 3 × 2 × 1 = <b>6</b> plans'] },
    { id: 'b', level: 1, type: 'blanks', prompt: '<b>5</b> scouts sit in a circle round a campfire near Maubisse. How many different circle arrangements are there? (Turning the circle doesn\'t make a new one.)',
      template: '{0} arrangements', blanks: [{ answer: 24 }],
      hint: 'Fix one scout, then arrange the other 4.',
      solution: ['4 × 3 × 2 × 1 = <b>24</b> arrangements'] },
    { id: 'c', level: 1, type: 'blanks', prompt: '<b>5</b> people can sit in a row in 120 ways. Round a table with 5 seats, each different plan appears in how many turned positions?',
      template: '{0} positions', blanks: [{ answer: 5 }],
      hint: 'How many ways can a 5-seat table be turned (including not turning it)?',
      solution: ['The table can be turned to 5 positions.', 'So 120 ÷ <b>5</b> = 24 plans.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: '<b>7</b> members of a family sit at a round table for Christmas lunch. How many seating plans are there?',
      template: '{0} plans', blanks: [{ answer: 720 }],
      hint: 'Fix one person, arrange 6.',
      solution: ['6 × 5 × 4 × 3 × 2 × 1 = <b>720</b> plans'] },
    { id: 'e', level: 2, type: 'blanks', prompt: '<b>6</b> people, one from each hamlet, sit in a circle on a big mat to agree on a rest time for their reef. The people from hamlets A and B must sit <b>next to each other</b>. How many plans are there?',
      art: roundTable(6, ['A', 'B', '', '', '', ''], { mat: true }),
      template: '{0} plans', blanks: [{ answer: 48 }],
      hint: 'Tie A and B into a block. Now 5 things sit in the circle. Then the two can swap.',
      solution: ['5 things in a circle: fix one, arrange 4: 4 × 3 × 2 × 1 = 24', 'A and B can swap: × 2', '24 × 2 = <b>48</b> plans'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'At the same meeting on the mat, how many plans have A and B <b>not</b> sitting next to each other?',
      template: '{0} plans', blanks: [{ answer: 72 }],
      hint: 'All plans minus plans with A and B together.',
      solution: ['All plans: 5 × 4 × 3 × 2 × 1 = 120', 'Together: 48', 'Apart: 120 − 48 = <b>72</b> plans'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Grandfather must sit facing the door at a round table for <b>6</b>, so his seat is fixed. Now the seats are <b>different</b> (turning the table changes who faces the door). How many plans are there for the other 5?',
      template: '{0} plans', blanks: [{ answer: 120 }],
      hint: 'With Grandfather\'s seat fixed, the other 5 seats are like places in a line.',
      solution: ['5 × 4 × 3 × 2 × 1 = <b>120</b> plans'] },
    { id: 'h', level: 3, type: 'blanks', prompt: '<b>3</b> boys (João, Mau and Zito) and <b>3</b> girls (Anita, Celeste and Olinda) sit in a circle on a mat to sing. They sit so that boys and girls <b>alternate</b> (no two boys and no two girls side by side). How many plans are there?',
      art: roundTable(6, ['J', 'A', 'M', 'C', 'Z', 'O'], { mat: true, colors: ['#8fd0f0', '#ffcf5c', '#8fd0f0', '#ffcf5c', '#8fd0f0', '#ffcf5c'], label: 'A circle of 6 children on a mat, boys and girls in turn: João, Anita, Mau, Celeste, Zito, Olinda' }),
      template: '{0} plans', blanks: [{ answer: 12 }],
      hint: 'Seat the boys in the circle first (fix one boy). Then the girls fill the 3 seats between the boys.',
      solution: ['Boys in the circle: fix one, arrange 2: 2 × 1 = 2', 'The 3 seats between boys are now fixed places: girls 3 × 2 × 1 = 6', '2 × 6 = <b>12</b> plans'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'The cousins make a <b>bracelet</b> of <b>6</b> beads for Avó. Each bead has a different colour. A bracelet can be turned round <b>and flipped over</b>, so a plan and its mirror image count as the same. How many different bracelets are there?',
      template: '{0} bracelets', blanks: [{ answer: 60 }],
      hint: 'First count as a round table (turning only). Then each bracelet has been counted twice, once for each side.',
      solution: ['Turning only: fix one bead, arrange 5: 120', 'Flipping over pairs each plan with its mirror image (they are always different for 6 different beads).', '120 ÷ 2 = <b>60</b> bracelets'] },
  ],
  adult: '<b>Curriculum link:</b> logical reasoning and organised counting; <b>extra challenge</b>: circle arrangements go beyond what most Grade 6 classes do. Do topic 13 (Arrangements) first. The same ideas work for a round table, a circle on a mat or a ring of dancers.<br><b>Common mistakes:</b> using the row count (n × (n − 1) × …) for a circle; forgetting that a "special" seat (facing the door) makes the seats different again; forgetting the × 2 for a tied pair.<br><b>Tip:</b> try it with 4 different things round a plate, such as a coin, a stone, a bean and a button. Find the 6 plans and see why it is 3 × 2 × 1.',
};

export default { p6t13: t13, p6t14: t14, p6L2: L2 };
