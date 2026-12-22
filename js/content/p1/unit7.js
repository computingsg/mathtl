// P1 Unit 7 · Maths Modelling — original content, set in Timor-Leste.
// Topics: counting shapes in a figure; counting line segments; making numbers with digit cards;
// Maths in Life: how many games in a round robin.
import { svg, T, INK } from './draw.js';
import { microlet, palm } from '../../art.js';
import { cards } from './unit3.js';

// a big triangle with n points on its base joined to the top
function fan(n, { label = '' } = {}) {
  const L = 20, R = 240, top = [130, 14], y = 150;
  let g = `<polygon points="${top} ${L},${y} ${R},${y}" fill="#fff4d1" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`;
  for (let i = 1; i < n - 1; i++) { const x = L + (R - L) * i / (n - 1); g += `<line x1="${top[0]}" y1="${top[1]}" x2="${x}" y2="${y}" stroke="${INK}" stroke-width="2.2"/>`; }
  return svg('0 0 260 164', g, label || `A triangle split by ${n - 2} lines from the top into ${n - 1} small triangles`, 'style="max-width:260px"');
}
// a grid of w × h squares
function grid(w, h, { label = '' } = {}) {
  const s = 40, W = w * s + 16, H = h * s + 16;
  let g = `<rect x="8" y="8" width="${w * s}" height="${h * s}" fill="#e6f4ff" stroke="${INK}" stroke-width="2.4"/>`;
  for (let i = 1; i < w; i++) g += `<line x1="${8 + i * s}" y1="8" x2="${8 + i * s}" y2="${8 + h * s}" stroke="${INK}" stroke-width="2"/>`;
  for (let j = 1; j < h; j++) g += `<line x1="8" y1="${8 + j * s}" x2="${8 + w * s}" y2="${8 + j * s}" stroke="${INK}" stroke-width="2"/>`;
  return svg(`0 0 ${W} ${H}`, g, label || `A grid of ${w} by ${h} squares`, `style="max-width:${Math.min(W * 1.2, 260)}px"`);
}
// a square with both diagonals
function squareX() {
  const g = `<rect x="10" y="10" width="120" height="120" fill="#fff4d1" stroke="${INK}" stroke-width="2.4"/><line x1="10" y1="10" x2="130" y2="130" stroke="${INK}" stroke-width="2.2"/><line x1="130" y1="10" x2="10" y2="130" stroke="${INK}" stroke-width="2.2"/>`;
  return svg('0 0 140 140', g, 'A square with both of its corner-to-corner lines drawn', 'style="max-width:150px"');
}
// points on a line with letters
export function pointsLine(n, { label = '', gaps = null } = {}) {
  const W = 320, L = 24, R = 296;
  let g = `<line x1="${L}" y1="40" x2="${R}" y2="40" stroke="${INK}" stroke-width="2.6"/>`;
  let xs = [];
  if (gaps) { const tot = gaps.reduce((a, b) => a + b, 0); let acc = 0; xs = [L]; gaps.forEach(d => { acc += d; xs.push(L + (R - L) * acc / tot); }); }
  else xs = Array.from({ length: n }, (_, i) => L + (R - L) * i / (n - 1));
  xs.forEach((x, i) => { g += `<circle cx="${x}" cy="40" r="5.5" fill="#f0523d" stroke="${INK}" stroke-width="1.6"/>` + T(x, 24, 'ABCDEFGH'[i], { size: 14 }); });
  if (gaps) gaps.forEach((d, i) => { g += T((xs[i] + xs[i + 1]) / 2, 62, `${d} cm`, { size: 12, fill: '#08696b' }); });
  return svg(`0 0 ${W} 72`, g, label || `${xs.length} points on a line`, 'style="max-width:340px"');
}
// the beach road in Dili with 4 microlet stops A, B, C, D
function microletRoad() {
  let g = `<rect width="380" height="150" rx="10" fill="#eef9fb"/><path d="M0 116 h380 v24 q0 10 -10 10 h-360 q-10 0 -10 -10z" fill="#bfe9e6"/><rect x="0" y="86" width="380" height="24" fill="#8b8f9c" stroke="${INK}" stroke-width="2"/><path d="M8 98 H372" stroke="#fff" stroke-width="2.5" stroke-dasharray="14 10"/>`;
  [36, 138, 240, 342].forEach((x, i) => {
    g += `<path d="M${x} 86 V54" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><circle cx="${x}" cy="40" r="16" fill="#ffb81c" stroke="${INK}" stroke-width="2.4"/>` + T(x, 47, 'ABCD'[i], { size: 19, font: 'Lilita One, sans-serif' });
  });
  g += microlet(56, 104, .52, { route: '' }) + palm(190, 86, .55) + palm(292, 86, .55);
  return svg('0 0 380 150', g, 'A straight road by the sea with 4 microlet stops: A, B, C and D', 'style="max-width:420px"');
}
// players round a circle with every pair joined
function roundRobin(n, { label = '', from = null } = {}) {
  const cx = 110, cy = 100, r = 78;
  const P = Array.from({ length: n }, (_, i) => [cx + r * Math.sin(2 * Math.PI * i / n), cy - r * Math.cos(2 * Math.PI * i / n)]);
  let g = '';
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (from === null || i === from || j === from) g += `<line x1="${P[i][0].toFixed(1)}" y1="${P[i][1].toFixed(1)}" x2="${P[j][0].toFixed(1)}" y2="${P[j][1].toFixed(1)}" stroke="${from === null ? '#3fa7d6' : '#f0523d'}" stroke-width="2"/>`;
  P.forEach(([x, y], i) => { g += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="13" fill="#ffd27a" stroke="${INK}" stroke-width="1.8"/>` + T(x, y + 5, i + 1, { size: 13 }); });
  return svg('0 0 220 200', g, label || `${n} players in a circle, each pair joined by a line`, 'style="max-width:240px"');
}

// ---------- t19 · Counting shapes ----------
const t19 = {
  id: 'p1t19',
  title: 'Counting Shapes',
  intro: 'Some shapes hide in a picture. They are made of <b>more than one piece</b>. Count <b>in order</b>. First count the shapes made of 1 piece. Then 2 pieces. Then 3 pieces. Then add. Now you will not miss any.',
  skills: ['Count 1-piece, 2-piece, 3-piece shapes', 'Don\'t forget the biggest one', 'Use a pattern'],
  explore: {
    setup: 'Nino draws a roof. It is a big triangle with two lines from the top. "I see 3 triangles," he says. "I see more!" says Rosa. How many triangles are there?',
    art: () => fan(4, { label: 'A big triangle split by 2 lines from the top into 3 small triangles side by side' }),
    steps: [
      { who: 'weiming', mood: 'think', text: 'I see 3 small triangles. Are there more?' },
      { who: 'leo', mood: 'teach', text: 'Count in order. <b>1-piece</b> triangles: there are <b>3</b>.' },
      { who: 'aisyah', text: '<b>2-piece</b> triangles: the two on the left together, and the two on the right together. That is <b>2</b>.' },
      { who: 'leo', mood: 'teach', text: '<b>3-piece</b> triangles: the whole roof. That is <b>1</b>. So 3 + 2 + 1 = <b>6</b> triangles.' },
      { who: 'weiming', mood: 'happy', text: 'Six! We counted in order, and we found the hidden ones.' },
    ],
  },
  keys: [
    { title: 'In order', text: 'Count 1-piece shapes, then 2-piece, then 3-piece …' },
    { title: 'The big one', text: 'Do not forget the whole big shape.' },
    { title: 'Pattern', text: '3 pieces in a row make 3 + 2 + 1 shapes.' },
    { title: 'Squares in a grid', text: '2 rows of 2: 4 small squares and 1 big one. That is 5.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How many triangles?', art: fan(3, { label: 'A triangle split by 1 line from the top into 2 small triangles' }),
      template: '{0} triangles', blanks: [{ answer: 3 }], hint: 'Count the small ones. Then look for a big one.', solution: ['1-piece: 2. 2-piece: 1.', '2 + 1 = <b>3</b> triangles.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'This window has 4 pieces of glass. How many squares can you see?', art: grid(2, 2),
      template: '{0} squares', blanks: [{ answer: 5 }], hint: '4 small squares and … one more!', solution: ['4 small squares + 1 big square.', '<b>5</b> squares.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Three square mats lie in a row. How many rectangles are there, big and small? (A square is a rectangle too.)', art: grid(3, 1),
      template: '{0} rectangles', blanks: [{ answer: 6 }], hint: '1-piece, 2-piece and 3-piece.', solution: ['1-piece: 3. 2-piece: 2. 3-piece: 1.', '3 + 2 + 1 = <b>6</b> rectangles.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'How many triangles?', art: fan(5, { label: 'A triangle split by 3 lines from the top into 4 small triangles' }),
      template: '{0} triangles', blanks: [{ answer: 10 }], hint: 'Count 1-piece, 2-piece, 3-piece and 4-piece shapes.', solution: ['1-piece: 4, 2-piece: 3, 3-piece: 2, 4-piece: 1.', '4 + 3 + 2 + 1 = <b>10</b> triangles.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Here are the tiles on a floor. How many squares are there, big and small?', art: grid(3, 2),
      template: '{0} squares', blanks: [{ answer: 8 }], hint: 'Count the small squares. Then count squares made of 4 pieces.', solution: ['Small squares: 6. Squares made of 4 pieces: 2.', '6 + 2 = <b>8</b> squares.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Now there are four mats. How many rectangles are there, big and small?', art: grid(4, 1),
      template: '{0} rectangles', blanks: [{ answer: 10 }], hint: 'Count 1-piece, 2-piece, 3-piece and 4-piece shapes.', solution: ['1-piece: 4, 2-piece: 3, 3-piece: 2, 4-piece: 1.', '4 + 3 + 2 + 1 = <b>10</b> rectangles.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Rosa folds a square paper from corner to corner, two times. She opens it. The folds are lines. How many triangles are there?', art: squareX(),
      template: '{0} triangles', blanks: [{ answer: 8 }], hint: 'There are 4 small ones. Now put 2 small ones together.', solution: ['1-piece: 4 small triangles.', '2-piece: 4 bigger triangles. Each one is half of the square.', '4 + 4 = <b>8</b> triangles.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'How many squares are there, big and small?', art: grid(3, 3),
      template: '{0} squares', blanks: [{ answer: 14 }], hint: 'Count small squares, then squares made of 4 pieces, then the biggest one.', solution: ['Small: 9. Made of 4 pieces: 4. The biggest: 1.', '9 + 4 + 1 = <b>14</b> squares.'] },
  ],
  adult: '<b>Curriculum link:</b> shapes and number together; counting in order builds the logical reasoning asked for in siklu 1. A child needs to know triangle, square and rectangle, and to add numbers up to 14. Questions e, g and h are an extra challenge.<br><b>Common mistakes:</b> counting only the small pieces; counting the same shape twice.<br><b>Tip:</b> draw the picture in the sand. Your child runs a finger around each shape and puts down one stone for it.',
};

// ---------- t20 · Counting line segments ----------
const t20 = {
  id: 'p1t20',
  title: 'Counting Line Segments',
  intro: 'A <b>line segment</b> is a straight piece of line between two points. Put points A, B and C on a line. The segments are AB, AC and BC. Count in order. First count all that start at A. Then count all that start at B. Then go on.',
  skills: ['Start at each point', 'Count in order', 'Spot the pattern 1 + 2 + 3 …'],
  explore: {
    setup: 'A microlet goes along the straight road by the sea in Dili. It has <b>4</b> stops: A, B, C and D. Tomás and Zélia ask, "How many different trips are there between two stops?" (A to B and B to A count as the same trip.)',
    art: () => microletRoad(),
    steps: [
      { who: 'arjun', mood: 'think', text: 'A to B, B to C, C to D… Is it only 3 trips?' },
      { who: 'leo', mood: 'teach', text: 'Those are only the short trips. Count <b>in order</b>. Start from A: AB, AC, AD. That is <b>3</b>.' },
      { who: 'chloe', text: 'Now start from B: BC, BD. That is <b>2</b>. We have AB already. Now start from C: CD. That is <b>1</b>.' },
      { who: 'leo', mood: 'teach', text: 'Altogether 3 + 2 + 1 = <b>6</b> trips.' },
      { who: 'arjun', mood: 'happy', text: '3 + 2 + 1 again! It is like counting the triangles in the roof.' },
    ],
  },
  keys: [
    { title: 'Segment', text: 'A straight piece between two points.' },
    { title: 'In order', text: 'Start at the first point. Then go to the next. Never go back.' },
    { title: 'Pattern', text: '4 points: 3 + 2 + 1 = 6 segments.' },
    { title: 'Directions', text: 'Are A to B and B to A different? Then count each one two times.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How many line segments?', art: pointsLine(3),
      template: '{0} segments', blanks: [{ answer: 3 }], hint: 'AB, AC, … and one more.', solution: ['AB, AC, BC.', '<b>3</b> segments.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'How many line segments start at point <b>A</b>?', art: pointsLine(5),
      template: '{0} segments', blanks: [{ answer: 4 }], hint: 'A to each of the other points.', solution: ['AB, AC, AD, AE.', '<b>4</b> segments.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'How many line segments are there now?', art: pointsLine(4),
      template: '{0} segments', blanks: [{ answer: 6 }], hint: 'How many start at A? At B? At C?', solution: ['From A: 3. From B: 2. From C: 1.', '3 + 2 + 1 = <b>6</b> segments.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'How many line segments?', art: pointsLine(5),
      template: '{0} segments', blanks: [{ answer: 10 }], hint: 'How many start at A? At B? At C? At D?', solution: ['From A: 4. From B: 3. From C: 2. From D: 1.', '4 + 3 + 2 + 1 = <b>10</b> segments.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Tiu Loi puts <b>6</b> posts in a straight line to dry fish. How many line segments are there between two posts?',
      template: '{0} segments', blanks: [{ answer: 15 }], hint: 'How many start at the first post? How many at the second?', solution: ['From the first post: 5. Then 4, 3, 2 and 1.', '5 + 4 + 3 + 2 + 1 = <b>15</b> segments.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A boat stops at <b>4</b> villages: A, B, C and D. A ticket from A to B is <b>not the same</b> as a ticket from B to A. How many different tickets are there?',
      template: '{0} tickets', blanks: [{ answer: 12 }], hint: 'First count the trips between two villages. Each trip goes two ways.', solution: ['4 villages make 3 + 2 + 1 = 6 trips.', 'Each trip goes two ways: 6 + 6 = <b>12</b> tickets.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'AB is 2 cm. BC is 3 cm. CD is 4 cm. Find the length of <b>every</b> line segment. Then add them all.', art: pointsLine(4, { gaps: [2, 3, 4], label: 'Points A, B, C, D: AB 2 cm, BC 3 cm, CD 4 cm' }),
      template: '{0} cm', blanks: [{ answer: 30 }], hint: 'There are 6: AB, AC, AD, BC, BD, CD.', solution: ['AB 2, AC 5, AD 9, BC 3, BD 7, CD 4.', '2 + 5 + 9 + 3 + 7 + 4 = <b>30</b> cm.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Rosa has an old ruler. She can see only the marks <b>0</b>, <b>1</b>, <b>3</b> and <b>7</b> cm. She measures from one mark to another mark. How many <b>different</b> lengths can she measure?',
      template: '{0} lengths', blanks: [{ answer: 6 }], hint: 'Take two marks. How far apart are they? Do this for every pair.', solution: ['0–1: 1, 0–3: 3, 0–7: 7, 1–3: 2, 1–7: 6, 3–7: 4.', 'All 6 lengths are different: <b>6</b> lengths.'] },
  ],
  adult: '<b>Curriculum link:</b> number and space; counting in order builds the reasoning and problem-solving asked for in siklu 1. It helps to do Counting Shapes first. Extra challenge: this whole page goes beyond what most Grade 1 classes do, so do it together.<br><b>Common mistakes:</b> counting only points that are next to each other; counting AB and BA as two segments.<br><b>Tip:</b> put stones in a line. Write one row for each starting stone: AB, AC, AD; then BC, BD; then CD.',
};

// ---------- t21 · Making numbers with cards ----------
const t21 = {
  id: 'p1t21',
  title: 'Making Numbers with Cards',
  intro: 'We have some digit cards. We want to make every number we can. Choose the <b>first</b> digit first. It cannot be 0! Then choose the next digit from the cards that are left. Write a list <b>in order</b>. Then you will not miss a number.',
  skills: ['Fill the biggest place first', 'Zero can\'t go first', 'List in order'],
  explore: {
    setup: 'Rosa cuts up an old box and makes three digit cards: <b>0</b>, <b>4</b> and <b>5</b>. She uses all three cards for each number. How many different <b>3-digit</b> numbers can she make?',
    art: () => cards([0, 4, 5], { label: 'Three digit cards: 0, 4 and 5' }),
    steps: [
      { who: 'aisyah', mood: 'think', text: 'Can 0 go first? 045 is just 45. That is not a 3-digit number.' },
      { who: 'leo', mood: 'teach', text: 'Right! So the <b>hundreds</b> digit must be <b>4</b> or <b>5</b>. Let us go in order.' },
      { who: 'arjun', text: 'Put 4 first. Then 0 and 5 are left. We make <b>405</b> and <b>450</b>.' },
      { who: 'chloe', text: 'Put 5 first. Then 0 and 4 are left. We make <b>504</b> and <b>540</b>.' },
      { who: 'leo', mood: 'happy', text: 'That is <b>4</b> numbers: 405, 450, 504, 540. A list in order does not miss one!' },
    ],
  },
  keys: [
    { title: 'First place', text: 'Choose the first digit first. It cannot be 0.' },
    { title: 'What\'s left', text: 'Use the cards that are left for the next digit.' },
    { title: 'List in order', text: 'Write the numbers from smallest to biggest.' },
    { title: 'Biggest number', text: 'Put the biggest digit first, then the next biggest.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'You have the cards <b>2</b> and <b>7</b>. Use both cards. How many 2-digit numbers can you make?', art: cards([2, 7]),
      template: '{0} numbers', blanks: [{ answer: 2 }], hint: '27 and …', solution: ['27 and 72.', '<b>2</b> numbers.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'You have the cards <b>2</b>, <b>7</b> and <b>9</b>. Use 2 cards. What is the <b>biggest</b> 2-digit number you can make?', art: cards([2, 7, 9]),
      template: '{0}', blanks: [{ answer: 97 }], hint: 'Put the biggest digit in the tens place.', solution: ['Tens: 9 (the biggest). Ones: 7 (the next biggest).', 'The biggest is <b>97</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'You have the cards <b>0</b>, <b>3</b> and <b>6</b>. Use 2 cards. What is the <b>smallest</b> 2-digit number you can make?', art: cards([0, 3, 6]),
      template: '{0}', blanks: [{ answer: 30 }], hint: 'The tens digit cannot be 0.', solution: ['Tens: not 0, so use 3. Ones: 0 is the smallest.', 'The smallest is <b>30</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'You have the cards <b>3</b>, <b>5</b> and <b>8</b>. Use 2 cards each time. How many 2-digit numbers can you make?', art: cards([3, 5, 8]),
      template: '{0} numbers', blanks: [{ answer: 6 }], hint: 'Tens 3: 35, 38. Tens 5: …', solution: ['Tens 3: 35, 38. Tens 5: 53, 58. Tens 8: 83, 85.', '<b>6</b> numbers.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'You have the cards <b>0</b>, <b>1</b> and <b>2</b>. Use 2 cards each time. How many 2-digit numbers can you make?', art: cards([0, 1, 2]),
      template: '{0} numbers', blanks: [{ answer: 4 }], hint: 'The tens digit can only be 1 or 2.', solution: ['Tens 1: 10, 12. Tens 2: 20, 21.', '<b>4</b> numbers.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'You have the cards <b>3</b>, <b>4</b> and <b>9</b>. Use all three cards each time. How many 3-digit numbers can you make?', art: cards([3, 4, 9]),
      template: '{0} numbers', blanks: [{ answer: 6 }], hint: 'Put 3 first: 349 and 394. Then put 4 first. Then put 9 first.', solution: ['349, 394, 439, 493, 934, 943.', '<b>6</b> numbers.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'You have the cards <b>1</b>, <b>2</b> and <b>3</b>. Use all three cards each time. How many <b>even</b> 3-digit numbers can you make?', art: cards([1, 2, 3]),
      template: '{0} numbers', blanks: [{ answer: 2 }], hint: 'Even numbers end in 0, 2, 4, 6 or 8.', solution: ['The last digit must be 2. Then 1 and 3 go in the other places.', '132 and 312: <b>2</b> numbers.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'You have the cards <b>1</b>, <b>2</b>, <b>3</b> and <b>4</b>. Use 2 cards each time. How many 2-digit numbers <b>bigger than 30</b> can you make?', art: cards([1, 2, 3, 4]),
      template: '{0} numbers', blanks: [{ answer: 6 }], hint: 'The tens digit must be 3 or 4.', solution: ['Tens 3: 31, 32, 34. Tens 4: 41, 42, 43.', '<b>6</b> numbers.'] },
  ],
  adult: '<b>Curriculum link:</b> number; choosing digits place by place builds place value and the logical reasoning asked for in siklu 1. It helps to do Tens and Ones first. Numbers with 3 digits, even numbers and finding <i>every</i> number are an extra challenge.<br><b>Common mistakes:</b> putting 0 in the first place; missing or repeating a number because the list is not in order.<br><b>Tip:</b> write digits on pieces of an old box. Your child moves the cards, and you write the list.',
};

// ---------- L4 · How many games? ----------
const L4 = {
  id: 'p1L4',
  title: 'How Many Games?',
  intro: 'In a <b>round robin</b>, every player plays <b>one game</b> with every other player. How many games is that? Draw a dot for each player. Join every two dots with a line. Each line is one game. Then count the lines in order.',
  skills: ['Draw dots and lines', 'Each pair plays once', 'Spot the pattern'],
  explore: {
    setup: 'It is sports afternoon at school. <b>6</b> children play marbles, two at a time. Every child plays <b>one game</b> with every other child. How many games will they play?',
    art: () => roundRobin(6, { label: '6 players in a circle, every pair joined by a line: 15 lines' }),
    steps: [
      { who: 'chloe', mood: 'think', text: 'Each child plays with 5 others. 5 + 5 + 5 + 5 + 5 + 5 = 30. Is it 30 games?' },
      { who: 'leo', mood: 'teach', text: 'Be careful! Player 1 plays with player 2. Player 2 plays with player 1. That is the <b>same</b> game! Let us count in order.' },
      { who: 'arjun', text: 'Player 1 plays with 2, 3, 4, 5, 6: <b>5</b> games. Player 2 still has to play with 3, 4, 5, 6: <b>4</b> games.' },
      { who: 'leo', mood: 'teach', text: 'Then 3 more, then 2, then 1. So 5 + 4 + 3 + 2 + 1 = <b>15</b> games.' },
      { who: 'chloe', mood: 'happy', text: 'I counted every game two times! Half of 30 is 15. Now it is right.' },
    ],
  },
  keys: [
    { title: 'Dots and lines', text: 'Each player is a dot. Each game is a line.' },
    { title: 'Count once', text: 'A plays with B. B plays with A. It is one game.' },
    { title: 'Pattern', text: '6 players: 5 + 4 + 3 + 2 + 1 = 15 games.' },
    { title: 'Each player', text: 'Each player plays with all the others.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: '<b>3</b> friends play a round robin of hopscotch. How many games do they play?', art: roundRobin(3),
      template: '{0} games', blanks: [{ answer: 3 }], hint: 'Count the lines in the picture.', solution: ['1 and 2. 1 and 3. 2 and 3.', '<b>3</b> games.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: '<b>5</b> children play a round robin. How many games does <b>each</b> child play?', art: roundRobin(5, { from: 0, label: '5 players; player 1 is joined to the other 4' }),
      template: '{0} games', blanks: [{ answer: 4 }], hint: 'Look at player 1. How many others are there?', solution: ['Each child plays with the other 4 children.', '<b>4</b> games each.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: '<b>4</b> friends play a round robin with spinning tops. How many games do they play?', art: roundRobin(4),
      template: '{0} games', blanks: [{ answer: 6 }], hint: 'Count the lines from player 1. Then the new lines from player 2. Then from player 3.', solution: ['3 + 2 + 1 = <b>6</b> games.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: '<b>5</b> villages have a football team. Every team plays one match with every other team. How many matches are there?',
      template: '{0} matches', blanks: [{ answer: 10 }], hint: 'Team 1 plays 4 matches. How many new matches does team 2 play?', solution: ['4 + 3 + 2 + 1 = <b>10</b> matches.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: '<b>4</b> friends meet. Every two friends shake hands one time. How many handshakes are there?',
      template: '{0} handshakes', blanks: [{ answer: 6 }], hint: 'It is the same as a round robin of 4.', solution: ['3 + 2 + 1 = <b>6</b> handshakes.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: '<b>4</b> friends draw Christmas cards. Each friend gives one card to <b>every</b> other friend. How many cards do they need?',
      template: '{0} cards', blanks: [{ answer: 12 }], hint: 'Rosa gives Nino a card. Nino gives Rosa a card too. That is 2 cards.', solution: ['Each friend gives 3 cards.', '3 + 3 + 3 + 3 = <b>12</b> cards.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A round robin has <b>10</b> games. How many players are there?',
      template: '{0} players', blanks: [{ answer: 5 }], hint: 'Try 4 players. Then try 5 players.', solution: ['4 players: 6 games. 5 players: 4 + 3 + 2 + 1 = 10 games.', 'So there are <b>5</b> players.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'This is a <b>knock-out</b>. Two children play, and the one who loses goes out. <b>8</b> children start. One child wins at the end. How many games do they play?',
      template: '{0} games', blanks: [{ answer: 7 }], hint: 'After each game, 1 child goes out. How many children must go out?', solution: ['7 children must go out. One goes out in each game.', 'So they play <b>7</b> games. Check: 4 + 2 + 1 = 7 ✓.'] },
  ],
  adult: '<b>Curriculum link:</b> number in daily life; drawing dots and lines to solve a real question builds the problem-solving asked for in siklu 1. It helps to do Counting Line Segments first. Extra challenge: counting every pair goes beyond what most Grade 1 classes do.<br><b>Common mistakes:</b> counting each game two times; in question f, forgetting that two friends need two cards.<br><b>Tip:</b> draw the dots and lines for a real game at home. A knock-out always needs one game fewer than the number of players.',
};

export default { p1t19: t19, p1t20: t20, p1t21: t21, p1L4: L4 };
