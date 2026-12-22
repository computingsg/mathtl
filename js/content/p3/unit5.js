// P3 Unit 5 · Logical Thinking — original content, set in Timor-Leste.
// Topics: magic number shapes; reasoning with a table; number patterns; number tables and calendars;
// Maths in Life: the question you can't say no to (yes/no logic, truth-tellers and liars).
import { svg, T, INK } from './draw.js';

const SUN = '#fff4d1', CORAL = '#f0523d';

// circles joined by lines. nodes: [[x, y], …] in units (y down); vals: text per node ('' = empty, letters are highlighted)
function numShape(nodes, lines, vals, { s = 62, r = 21, label = 'number shape', maxw = 300 } = {}) {
  const xs = nodes.map(p => p[0]), ys = nodes.map(p => p[1]);
  const x0 = Math.min(...xs), y0 = Math.min(...ys), pad = r + 8;
  const P = ([x, y]) => [pad + (x - x0) * s, pad + (y - y0) * s];
  const W = (Math.max(...xs) - x0) * s + 2 * pad, H = (Math.max(...ys) - y0) * s + 2 * pad;
  let g = '';
  lines.forEach(l => { for (let i = 0; i + 1 < l.length; i++) { const [a, b] = [P(nodes[l[i]]), P(nodes[l[i + 1]])]; g += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${INK}" stroke-width="2.5"/>`; } });
  nodes.forEach((p, i) => {
    const [x, y] = P(p), v = vals[i] ?? '', letter = /^[A-Z?]$/.test(v);
    g += `<circle cx="${x}" cy="${y}" r="${r}" fill="${letter ? SUN : '#fff'}" stroke="${INK}" stroke-width="2.5"/>`;
    if (v !== '') g += T(x, y + 7, v, { size: 19, fill: letter ? CORAL : INK, font: 'Lilita One, sans-serif' });
  });
  return svg(`0 0 ${W.toFixed(0)} ${H.toFixed(0)}`, g, label, `style="max-width:${Math.min(maxw, W).toFixed(0)}px"`);
}
// shapes used below
const Y = { nodes: [[0, 0], [0, -1], [0, -2], [-0.87, 0.5], [-1.73, 1], [0.87, 0.5], [1.73, 1]], lines: [[2, 1, 0], [0, 3, 4], [0, 5, 6]] };
const CROSS = { nodes: [[-1, 0], [0, 0], [1, 0], [0, -1], [0, 1]], lines: [[0, 1, 2], [3, 1, 4]] };
const TRI6 = { nodes: [[0, -1.6], [-1.85, 1.6], [1.85, 1.6], [-0.92, 0], [0, 1.6], [0.92, 0]], lines: [[0, 3, 1], [1, 4, 2], [2, 5, 0]] };
const TRI9 = { nodes: [[0, -2.2], [-2.5, 2.2], [2.5, 2.2], [-0.83, -0.73], [-1.67, 0.73], [-0.83, 2.2], [0.83, 2.2], [1.67, 0.73], [0.83, -0.73]], lines: [[0, 3, 4, 1], [1, 5, 6, 2], [2, 7, 8, 0]] };

// square grid of cells (strings); letters are highlighted
function cells(rows, { s = 48, label = 'grid', maxw = 240 } = {}) {
  const n = rows[0].length, m = rows.length, W = n * s + 12, H = m * s + 12;
  let g = '';
  rows.forEach((row, r) => row.forEach((v, c) => {
    if (v === null) return;
    const x = 6 + c * s, y = 6 + r * s, letter = /^[A-Z?]$/.test(v);
    g += `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${letter ? SUN : '#fff'}" stroke="${INK}" stroke-width="2"/>`;
    if (v !== '') g += T(x + s / 2, y + s / 2 + 7, v, { size: 20, fill: letter ? CORAL : INK, font: 'Lilita One, sans-serif' });
  }));
  return svg(`0 0 ${W} ${H}`, g, label, `style="max-width:${Math.min(maxw, W)}px"`);
}
// a row of boxes for a number pattern
function seq(list, { label = '' } = {}) {
  const s = 46, W = list.length * s + 12;
  let g = '';
  list.forEach((v, i) => {
    const x = 6 + i * s, q = v === '?';
    g += `<rect x="${x}" y="6" width="${s}" height="${s}" fill="${q ? SUN : '#fff'}" stroke="${INK}" stroke-width="2"/>`;
    g += T(x + s / 2, 6 + s / 2 + 7, String(v), { size: 18, fill: q ? CORAL : INK, font: 'Lilita One, sans-serif' });
  });
  return svg(`0 0 ${W} ${s + 12}`, g, label || `The pattern ${list.join(', ')}`, `style="max-width:${Math.min(W, 470)}px"`);
}
// a month calendar starting on weekday `first` (0 = Monday), `days` long; hl: dates to circle; hide: leave all dates out and put ? in the circled ones
function calendar(first, days, { hl = [], hide = false, label = '' } = {}) {
  const s = 40, W = 7 * s + 12, rows = Math.ceil((first + days) / 7), H = 34 + rows * s + 8;
  const heads = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  let g = `<rect x="6" y="6" width="${7 * s}" height="26" rx="6" fill="#cdeffd" stroke="${INK}" stroke-width="2"/>`;
  heads.forEach((h, i) => { g += T(6 + i * s + s / 2, 24, h, { size: 12 }); });
  for (let d = 1; d <= days; d++) {
    const k = first + d - 1, x = 6 + (k % 7) * s, y = 34 + Math.floor(k / 7) * s, on = hl.includes(d);
    g += `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${on ? SUN : '#fff'}" stroke="#b9c3d4" stroke-width="1"/>`;
    if (!hide || on) g += T(x + s / 2, y + s / 2 + 6, hide ? '?' : String(d), { size: 15, fill: on ? CORAL : INK });
  }
  return svg(`0 0 ${W} ${H}`, g, label, `style="max-width:${W}px"`);
}
// tick-and-cross reasoning table
function tickTable(rowNames, colNames, marks, { label = 'reasoning table' } = {}) {
  const cw = 86, rw = 92, h = 36, W = rw + colNames.length * cw + 12, H = h * (rowNames.length + 1) + 12;
  let g = `<rect x="6" y="6" width="${W - 12}" height="${h}" fill="#cdeffd" stroke="${INK}" stroke-width="2"/>`;
  colNames.forEach((c, j) => { g += T(6 + rw + j * cw + cw / 2, 6 + h / 2 + 5, c, { size: 13 }); });
  rowNames.forEach((r, i) => {
    const y = 6 + (i + 1) * h;
    g += `<rect x="6" y="${y}" width="${W - 12}" height="${h}" fill="${i % 2 ? '#fff' : '#fffaf0'}" stroke="${INK}" stroke-width="1"/>`;
    g += T(6 + rw / 2, y + h / 2 + 5, r, { size: 14 });
    colNames.forEach((c, j) => { const m = marks[i][j]; if (m) g += T(6 + rw + j * cw + cw / 2, y + h / 2 + 7, m === 'y' ? '✓' : '✗', { size: 20, fill: m === 'y' ? '#1a9e5a' : CORAL }); });
  });
  for (let j = 0; j <= colNames.length; j++) g += `<line x1="${6 + rw + j * cw - (j === colNames.length ? 0 : 0)}" y1="6" x2="${6 + rw + j * cw}" y2="${H - 6}" stroke="${INK}" stroke-width="1"/>`;
  return svg(`0 0 ${W} ${H}`, g, label, `style="max-width:${Math.min(W, 400)}px"`);
}

// ---------- t10 · Magic number shapes ----------
const t10 = {
  id: 'p3t10',
  title: 'Magic Number Shapes',
  intro: 'In a <b>number shape</b>, you place numbers in circles so that every line adds up to the same total. The secret is the circle where lines <b>meet</b>: it is counted in more than one line, so find it first.',
  skills: ['Find the shared circle', 'Total of all lines', 'Pair up what is left'],
  explore: {
    setup: 'After the school meal, Tomás sits on the mat and puts the number cards <b>1 to 7</b> into the circles of this Y shape. Each line of 3 circles must add up to <b>12</b>. Which card goes in the middle?',
    art: () => numShape(Y.nodes, Y.lines, ['?', '', '', '', '', '', ''], { label: 'A Y shape of 7 circles: a middle circle with three arms of 2 circles each. The middle circle is marked with a question mark' }),
    steps: [
      { who: 'arjun', mood: 'think', text: 'There are so many ways to place 7 cards. Where do I start?' },
      { who: 'leo', mood: 'teach', text: 'Start with the <b>middle</b>. It is in all 3 lines! Add up the three lines: 12 × 3 = 36.' },
      { who: 'aisyah', text: 'But the cards only add up to 1 + 2 + 3 + 4 + 5 + 6 + 7 = 28.' },
      { who: 'leo', mood: 'teach', text: 'The extra 36 − 28 = 8 comes from the middle card being counted <b>2 extra times</b>. So the middle is 8 ÷ 2 = <b>4</b>.' },
      { who: 'arjun', mood: 'happy', text: 'Each arm then needs 12 − 4 = 8: <b>1 + 7</b>, <b>2 + 6</b> and <b>3 + 5</b>. Done!' },
    ],
  },
  keys: [
    { title: 'Find the shared circle', text: 'A circle in more than one line is the key. Find it first.' },
    { title: 'All lines − all numbers', text: '(Line total × number of lines) − (sum of the numbers) = the extra counting of the shared circles.' },
    { title: 'Share the extra', text: 'Divide the extra by how many extra times the circle is counted.' },
    { title: 'Pair up', text: 'With the shared circle known, pair the other numbers to make the rest of each line.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Put <b>1, 2, 3, 4, 5</b> in the circles so that the line across and the line down both add up to <b>9</b>. Which number goes in the middle?',
      art: numShape(CROSS.nodes, CROSS.lines, ['', '?', '', '', ''], { label: 'A cross of 5 circles: a middle circle with one circle above, below, left and right' }),
      template: '{0}', blanks: [{ answer: 3 }],
      hint: '2 lines × 9 = 18. The numbers add up to 15.',
      solution: ['Two lines: 9 × 2 = 18. The numbers: 1 + 2 + 3 + 4 + 5 = 15.', 'The middle is counted once extra: 18 − 15 = <b>3</b>', 'Then 1 + 5 across and 2 + 4 down: each line is 9.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Put <b>2, 4, 6, 8, 10</b> in this cross so that each line adds up to <b>18</b>. Which number goes in the middle?',
      art: numShape(CROSS.nodes, CROSS.lines, ['', '?', '', '', ''], { label: 'A cross of 5 circles with the middle circle marked' }),
      template: '{0}', blanks: [{ answer: 6 }],
      hint: '18 × 2 − (2 + 4 + 6 + 8 + 10) = ?',
      solution: ['36 − 30 = <b>6</b>', 'Then 2 + 10 and 4 + 8 make each line 18.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'Put <b>1 to 6</b> in the circles of this triangle so that each side adds up to <b>9</b>. What do the three <b>corner</b> numbers add up to?',
      art: numShape(TRI6.nodes, TRI6.lines, ['A', 'A', 'A', '', '', ''], { label: 'A triangle of 6 circles: 3 corners marked A and 3 circles in the middle of the sides' }),
      template: '{0}', blanks: [{ answer: 6 }],
      hint: 'Each corner is on 2 sides, so it is counted twice.',
      solution: ['Three sides: 9 × 3 = 27. The numbers: 1 + 2 + … + 6 = 21.', 'The corners are counted once extra: 27 − 21 = <b>6</b>', 'So the corners are 1, 2 and 3.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Now each side of the same triangle must add up to <b>12</b>, still using <b>1 to 6</b>. Find the sum of the corners, and the number between the corners 5 and 6.',
      art: numShape(TRI6.nodes, TRI6.lines, ['4', '5', '6', '', 'B', ''], { label: 'A triangle of 6 circles with corners 4, 5 and 6, and the circle between 5 and 6 marked B' }),
      template: 'corners: {0} &nbsp;&nbsp; B = {1}', blanks: [{ answer: 15, label: 'corners' }, { answer: 1, label: 'B' }],
      hint: '12 × 3 − 21 = the corners.',
      solution: ['36 − 21 = <b>15</b> = 4 + 5 + 6', 'B: 12 − 5 − 6 = <b>1</b>', 'The others: 12 − 4 − 5 = 3 and 12 − 6 − 4 = 2.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Put <b>2, 4, 6, 8, 10, 12, 14</b> in this Y shape so that each line of 3 adds up to <b>24</b>. Which number goes in the middle?',
      art: numShape(Y.nodes, Y.lines, ['?', '', '', '', '', '', ''], { label: 'A Y shape of 7 circles with the middle circle marked' }),
      template: '{0}', blanks: [{ answer: 8 }],
      hint: 'The middle is counted 2 extra times.',
      solution: ['Lines: 24 × 3 = 72. Numbers: 2 + 4 + … + 14 = 56.', '72 − 56 = 16, and 16 ÷ 2 = <b>8</b>', 'The arms are 2 + 14, 4 + 12 and 6 + 10.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'In this <b>magic square</b>, the numbers 1 to 9 are used once each. Every row, column and diagonal adds up to <b>15</b>. Find A and B.',
      art: cells([['2', 'A', '6'], ['9', '5', '1'], ['4', '3', 'B']], { label: 'A 3 by 3 magic square: top row 2, A, 6; middle row 9, 5, 1; bottom row 4, 3, B' }),
      template: 'A = {0} &nbsp;&nbsp; B = {1}', blanks: [{ answer: 7, label: 'A' }, { answer: 8, label: 'B' }],
      hint: 'Use the top row for A and the bottom row for B.',
      solution: ['Top row: 15 − 2 − 6 = <b>7</b>', 'Bottom row: 15 − 4 − 3 = <b>8</b>', 'Check the diagonal: 2 + 5 + 8 = 15 ✓'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Zélia puts <b>1 to 7</b> in the Y shape with <b>1</b> in the middle. Every line has the same total. What is that total?',
      art: numShape(Y.nodes, Y.lines, ['1', '', '', '', '', '', ''], { label: 'A Y shape of 7 circles with 1 in the middle' }),
      template: '{0}', blanks: [{ answer: 10 }],
      hint: 'All three lines together = 28 + 1 + 1. Why?',
      solution: ['The three lines count every number once, and the middle 2 extra times: 28 + 2 × 1 = 30.', 'One line: 30 ÷ 3 = <b>10</b>', 'Arms: 2 + 7, 3 + 6, 4 + 5.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Using <b>1 to 7</b> in the Y shape, every line must have the same total. What is the <b>biggest</b> number that can go in the middle?',
      art: numShape(Y.nodes, Y.lines, ['?', '', '', '', '', '', ''], { label: 'A Y shape of 7 circles with the middle circle marked' }),
      template: '{0}', blanks: [{ answer: 7 }],
      hint: '28 + 2 × middle must share equally into 3 lines. Try 7.',
      solution: ['With 7 in the middle: 28 + 14 = 42, and 42 ÷ 3 = 14 per line.', 'The arms need 14 − 7 = 7: 1 + 6, 2 + 5, 3 + 4. It works!', 'So the biggest middle is <b>7</b>. (The middle can be 1, 4 or 7.)'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Put <b>1 to 9</b> in this bigger triangle so that each side of 4 circles adds up to <b>17</b>. What do the three corners add up to?',
      art: numShape(TRI9.nodes, TRI9.lines, ['A', 'A', 'A', '', '', '', '', '', ''], { label: 'A triangle of 9 circles, 4 on each side, with the 3 corners marked A', maxw: 320 }),
      template: '{0}', blanks: [{ answer: 6 }],
      hint: '17 × 3 − (1 + 2 + … + 9) = ?',
      solution: ['Sides: 17 × 3 = 51. Numbers: 1 + 2 + … + 9 = 45.', 'Corners: 51 − 45 = <b>6</b>, so they are 1, 2 and 3.', 'One way: 1, 5, 9, 2 / 2, 4, 8, 3 / 3, 6, 7, 1.'] },
  ],
  adult: '<b>Curriculum link:</b> number and logical reasoning. This page needs adding small numbers and simple division. It builds the habit of finding the key piece first and reasoning about totals. Questions g to i are extra challenges.<br><b>Common mistakes:</b> trying numbers at random; forgetting that a corner sits on two sides.<br><b>Tip:</b> draw the circles on the ground and write the numbers on small stones or bits of paper, so your child can move them freely and check each line.',
};

// ---------- t11 · Reasoning with a table ----------
const t11 = {
  id: 'p3t11',
  title: 'Reasoning with a Table',
  intro: 'Some puzzles give clues like "Zélia is not the one who…". Draw a <b>table</b> with people down the side and choices across the top. Put <b>✗</b> for every "no", and <b>✓</b> when only one choice is left. Each row and each column gets exactly one ✓.',
  skills: ['Turn clues into ✗', 'One ✓ per row and column', 'Fill in the last one'],
  explore: {
    setup: 'At break time, Tomás, Zélia and Nino each have a different drink: <b>coconut water</b>, a <b>lime drink</b> or <b>tea</b>.<br>• Zélia\'s drink is not tea.<br>• Tomás sits next to the friend with the lime drink.<br>• Nino walked to the kiosk with the friend who has the lime drink.<br>• Tomás doesn\'t like tea.<br>Who has which drink?',
    art: () => tickTable(['Tomás', 'Zélia', 'Nino'], ['coconut', 'lime', 'tea'], [['y', 'n', 'n'], ['n', 'y', 'n'], ['n', 'n', 'y']], { label: 'A reasoning table with Tomás, Zélia and Nino down the side and coconut, lime and tea across the top. Tomás: coconut ticked. Zélia: lime ticked. Nino: tea ticked. All other boxes crossed' }),
    steps: [
      { who: 'chloe', mood: 'think', text: 'Four clues, three drinks… my head is spinning.' },
      { who: 'leo', mood: 'teach', text: 'Draw a table! Clue 1: ✗ for Zélia and tea. Clue 2: Tomás sits <b>next to</b> the friend with the lime drink, so it isn\'t him: ✗. Clue 3: ✗ for Nino and lime. Clue 4: ✗ for Tomás and tea.' },
      { who: 'arjun', text: 'Look at the lime column: I have ✗, Nino has ✗. So <b>Zélia</b> has the lime drink ✓!' },
      { who: 'leo', mood: 'teach', text: 'A ✓ means the rest of that row and column get ✗. Now look at the tea column.' },
      { who: 'weiming', mood: 'happy', text: 'Tea: Zélia ✗, Tomás ✗, so it\'s mine ✓. Tomás gets the last one: <b>coconut water</b>.' },
      { who: 'aisyah', text: 'Every row and every column has exactly one ✓. That\'s how you know it\'s finished.' },
    ],
  },
  keys: [
    { title: 'Draw the table', text: 'People down the side, choices across the top.' },
    { title: '"Not" means ✗', text: '"A is with the X person" also means A is not X.' },
    { title: 'One ✓ each', text: 'When a row or column has only one empty box, it gets the ✓. Then ✗ the rest of its row and column.' },
    { title: 'Still stuck?', text: 'If two answers still fit, look for a clue you haven\'t used yet.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Rosa, Tomás and Nino each choose a different sport for the sports afternoon: volleyball, football or swimming.<br>• Rosa does not choose volleyball or football.<br>• Tomás does not choose volleyball.<br>Who chooses <b>volleyball</b>?',
      options: ['Rosa', 'Tomás', 'Nino'], answer: [2],
      hint: 'Rosa must swim. Who is left for volleyball?',
      solution: ['Rosa: not volleyball or football, so <b>swimming</b>.', 'Tomás: not volleyball and not swimming (taken), so football.', '<b>Nino</b> chooses volleyball.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'Zélia, Tomás and Nino each look after a different animal at home: a cat, a dog or a goat.<br>• Zélia\'s animal is not the dog.<br>• Tomás\'s animal is not the dog or the cat.<br>Who looks after the <b>cat</b>?',
      options: ['Zélia', 'Tomás', 'Nino'], answer: [0],
      hint: 'Start with Tomás.',
      solution: ['Tomás: the goat.', 'Zélia: not the dog, and the goat is taken, so the <b>cat</b>.', 'Nino has the dog.'] },
    { id: 'c', level: 2, type: 'mcq', prompt: 'Tomás, Rosa and Zélia each have a different favourite fruit: papaya, mango or banana.<br>• Rosa lives next door to the friend who likes papaya best.<br>• Zélia\'s favourite is not mango or papaya.<br>• The friend who likes banana best is shorter than Tomás.<br>What is <b>Rosa</b>\'s favourite fruit?',
      options: ['Papaya', 'Mango', 'Banana'], answer: [1],
      hint: '"Lives next door to the friend who likes papaya best" means that this friend is not Rosa.',
      solution: ['Zélia: not mango, not papaya → banana.', 'Tomás is not the banana friend (he is taller than that friend), and Rosa is not the papaya friend.', 'So Tomás likes papaya best and Rosa likes <b>mango</b> best.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'Nino, Rosa, Tomás and Zélia are each in a different school group: Chess, Singing, Garden or Dance.<br>• Rosa is not in Singing or Chess.<br>• Nino is not in Chess or Garden.<br>• Zélia is not in Garden or Dance.<br>• Tomás is not in Singing.<br>• Nino walks home with the friend who is in Singing.<br>Who is in <b>Dance</b>?',
      options: ['Nino', 'Rosa', 'Tomás', 'Zélia'], answer: [0],
      hint: 'The last clue means Nino is not in Singing. What is left for him?',
      solution: ['Nino: not Chess, Garden or Singing → <b>Dance</b>.', 'Singing: not Rosa, Tomás or Nino → Zélia.', 'Rosa: not Singing or Chess → Garden. Tomás: Chess.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Zélia has three cousins in Baucau: Edio, Zito and Loi. They are 8, 9 and 10 years old, and no two are the same age.<br>• Edio is older than Zito.<br>• Loi is not the oldest.<br>• Zito is not the youngest.<br>How old is Loi?',
      template: '{0} years old', blanks: [{ answer: 8 }],
      hint: 'Zito is not the youngest, and Edio is older than him.',
      solution: ['Zito is not 8, and Edio is older, so Zito is 9 and Edio is 10.', 'Loi is <b>8</b>.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Mestre Abílio, Mestra Filomena and Mestra Lurdes teach Maths, Portuguese and Science, one subject each.<br>• Mestre Abílio and the Maths teacher are neighbours.<br>• Mestra Filomena is older than the Portuguese teacher.<br>• The Portuguese teacher is older than Mestre Abílio.<br>Who teaches <b>Portuguese</b>?',
      options: ['Mestre Abílio', 'Mestra Filomena', 'Mestra Lurdes'], answer: [2],
      hint: 'Which teachers can\'t be the Portuguese teacher?',
      solution: ['Mestra Filomena and Mestre Abílio are both compared with the Portuguese teacher, so neither of them teaches Portuguese.', '<b>Mestra Lurdes</b> teaches Portuguese.', 'Mestre Abílio is not Maths either, so he teaches Science, and Mestra Filomena teaches Maths.'] },
    { id: 'g', level: 3, type: 'mcq', prompt: 'Zélia, Nino, Rosa and Tomás run a race on the sand at Areia Branca.<br>• Rosa beats Tomás.<br>• Nino beats Rosa but not Zélia.<br>• No two runners finish together.<br>Who comes <b>second</b>?',
      options: ['Zélia', 'Nino', 'Rosa', 'Tomás'], answer: [1],
      hint: 'Put them in a line: who is in front of whom?',
      solution: ['Zélia beats Nino, Nino beats Rosa, Rosa beats Tomás.', 'Order: Zélia, <b>Nino</b>, Rosa, Tomás.'] },
    { id: 'h', level: 3, type: 'mcq', prompt: 'At Taibesi market, Nino, Rosa, Tomás and Zélia each eat something different: a banana fritter, grilled fish, katupa (rice cooked in palm leaves) or a slice of papaya.<br>• Tomás and Zélia both say "No banana fritter for me!"<br>• Rosa doesn\'t eat fried food, and the banana fritter is fried.<br>• The friend who eats the fish is a boy.<br>• Rosa sits next to the friend who eats the katupa.<br>What does <b>Zélia</b> eat?',
      options: ['Banana fritter', 'Grilled fish', 'Katupa', 'Papaya'], answer: [2],
      hint: 'Who is left for the banana fritter? Then who has the fish?',
      solution: ['Banana fritter: not Tomás, Zélia or Rosa → Nino.', 'Fish: a boy, and Nino is taken → Tomás.', 'Rosa doesn\'t have the katupa → papaya. Zélia has the <b>katupa</b>.'] },
    { id: 'i', level: 3, type: 'mcq', prompt: 'Three friends own a red, a blue and a green bicycle, one each.<br>• Zélia\'s bicycle is not red.<br>• Tomás\'s bicycle is not blue.<br>• Nino\'s bicycle is not red or green.<br>Who owns the <b>red</b> bicycle?',
      options: ['Zélia', 'Tomás', 'Nino'], answer: [1],
      hint: 'Start with Nino.',
      solution: ['Nino: blue.', 'Red: not Zélia, not Nino → <b>Tomás</b>.', 'Zélia: green.'] },
  ],
  adult: '<b>Curriculum link:</b> logical reasoning and problem-solving, which the national curriculum asks for in siklu 1. This page needs careful reading more than arithmetic. It builds the habit of putting clues in order in a table.<br><b>Common mistakes:</b> reading "A sits with the X person" without realising A is not X; forgetting to cross out the rest of a column after a ✓.<br><b>Tip:</b> draw the table on the ground, with a stone for ✓ and a leaf for ✗. After solving, check every clue against the answer, one by one.',
};

// ---------- t12 · Number patterns ----------
const t12 = {
  id: 'p3t12',
  title: 'Number Patterns',
  intro: 'A <b>number pattern</b> follows a rule. Look at the jump from each number to the next. If the jumps are messy, try looking at <b>every other number</b>, or check whether each number comes from the <b>two before it</b>.',
  skills: ['Find the jump', 'Every other number', 'Add the two before'],
  explore: {
    setup: 'Lenu writes a row of numbers in the sand on the beach: <b>3, 8, 4, 10, 5, 12, ?, ?</b>. The numbers go up and down. What comes next?',
    art: () => seq([3, 8, 4, 10, 5, 12, '?', '?'], { label: 'The numbers 3, 8, 4, 10, 5, 12 followed by two blank boxes' }),
    steps: [
      { who: 'weiming', mood: 'think', text: '3 to 8 is +5, 8 to 4 is −4, 4 to 10 is +6… The jumps don\'t follow a rule.' },
      { who: 'leo', mood: 'teach', text: 'When the numbers jump up and down, look at <b>every other number</b>. 1st, 3rd, 5th: <b>3, 4, 5</b>. 2nd, 4th, 6th: <b>8, 10, 12</b>.' },
      { who: 'aisyah', text: 'Two patterns zipped together! One goes up by 1, the other goes up by 2.' },
      { who: 'weiming', mood: 'happy', text: 'So the next two are <b>6</b> and <b>14</b>.' },
      { who: 'leo', mood: 'teach', text: 'Here\'s another kind: 1, 1, 2, 3, 5, 8… Each number is the <b>sum of the two before it</b>. Next: 5 + 8 = 13.' },
    ],
  },
  keys: [
    { title: 'Find the jump', text: 'Work out what you add, take away, multiply or divide to get from one number to the next.' },
    { title: 'Jumps that grow', text: 'Sometimes the jump itself has a pattern: +1, +2, +3, …' },
    { title: 'Every other number', text: 'If the numbers bounce up and down, split them into two patterns.' },
    { title: 'Two before', text: 'Check if each number is the sum of the two numbers before it.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Find the next two numbers.',
      art: seq([5, 12, 19, 26, '?', '?']),
      template: '{0}, {1}', blanks: [{ answer: 33 }, { answer: 40 }],
      hint: 'What is the jump each time?', solution: ['Each jump is +7.', '26 + 7 = <b>33</b>, 33 + 7 = <b>40</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Find the next number.',
      art: seq([96, 88, 80, 72, '?']),
      template: '{0}', blanks: [{ answer: 64 }],
      hint: 'The numbers are going down.', solution: ['Each jump is −8.', '72 − 8 = <b>64</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Find the next number.',
      art: seq([1, 2, 4, 8, 16, '?']),
      template: '{0}', blanks: [{ answer: 32 }],
      hint: 'The jumps are getting bigger. Try multiplying.', solution: ['Each number is double the one before.', '16 × 2 = <b>32</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Find the next number.',
      art: seq([2, 3, 5, 8, 12, 17, '?']),
      template: '{0}', blanks: [{ answer: 23 }],
      hint: 'Write down the jumps: +1, +2, …', solution: ['The jumps are +1, +2, +3, +4, +5, so the next is +6.', '17 + 6 = <b>23</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Find the next two numbers.',
      art: seq([1, 2, 3, 5, 8, 13, '?', '?']),
      template: '{0}, {1}', blanks: [{ answer: 21 }, { answer: 34 }],
      hint: 'Look at 2 + 3, 3 + 5, 5 + 8…', solution: ['Each number is the sum of the two before.', '8 + 13 = <b>21</b>, 13 + 21 = <b>34</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Find the next two numbers.',
      art: seq([20, 3, 18, 6, 16, 9, '?', '?']),
      template: '{0}, {1}', blanks: [{ answer: 14 }, { answer: 12 }],
      hint: 'Look at every other number.', solution: ['1st, 3rd, 5th: 20, 18, 16 (−2). Next: <b>14</b>', '2nd, 4th, 6th: 3, 6, 9 (+3). Next: <b>12</b>'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Find the next number.',
      art: seq([1, 4, 9, 16, 25, '?']),
      template: '{0}', blanks: [{ answer: 36 }],
      hint: 'Jumps: +3, +5, +7, … Or try 1 × 1, 2 × 2, …', solution: ['The jumps are +3, +5, +7, +9, so the next is +11: 25 + 11 = <b>36</b>', 'These are 1 × 1, 2 × 2, 3 × 3, … and 6 × 6 = 36.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Find the next number.',
      art: seq([2, 6, 18, 54, '?']),
      template: '{0}', blanks: [{ answer: 162 }],
      hint: 'How many times bigger is each number?', solution: ['Each number is 3 times the one before.', '54 × 3 = <b>162</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Agostinha lays small stones in rows: <b>3</b> stones in the 1st row, <b>7</b> in the 2nd, <b>11</b> in the 3rd, <b>15</b> in the 4th, and so on. How many stones would be in the <b>20th</b> row?',
      template: '{0} stones', blanks: [{ answer: 79 }],
      hint: 'From the 1st to the 20th row there are 19 jumps of 4.', solution: ['19 jumps of 4: 19 × 4 = 76', '3 + 76 = <b>79</b> stones'] },
  ],
  adult: '<b>Curriculum link:</b> number and patterns. This page needs adding, subtracting and simple multiplying. It builds the skill of finding a rule and testing it. Two patterns mixed together and "add the two before" (the Fibonacci pattern) are extra challenges.<br><b>Common mistakes:</b> counting 20 jumps for the 20th row (there are 19); giving up when the first two jumps differ.<br><b>Tip:</b> write the jumps under the pattern, in a different colour if you can. Lay out small patterns with beans or stones, and ask your child to make the next one.',
};

// ---------- t13 · Number tables and calendars ----------
const t13 = {
  id: 'p3t13',
  title: 'Number Tables and Calendars',
  intro: 'A calendar is a <b>number table</b>. Moving one box <b>right</b> adds 1; moving one box <b>down</b> adds 7, because a week has 7 days. Know one date and its day, and you can work out the whole month.',
  skills: ['Right is +1, down is +7', 'Count in weeks', 'Patterns in a box of dates'],
  explore: {
    setup: 'Nino says, "Tell me one date and its day, and I can make the whole month\'s calendar!" Zélia tests him with July 2027, when she will help with the coffee harvest in Ermera: "The <b>5th</b> is a <b>Monday</b>, and the month has <b>31</b> days."',
    art: () => calendar(3, 31, { hl: [5, 12, 19, 26], label: 'A calendar for July 2027, with 31 days and Monday first. The 1st falls on a Thursday, and the Mondays 5, 12, 19 and 26 are highlighted' }),
    steps: [
      { who: 'weiming', mood: 'happy', text: 'Monday 5th. Down one row is +7: Mondays are 5, 12, 19, 26.' },
      { who: 'chloe', mood: 'think', text: 'And the 1st? That\'s before the 5th.' },
      { who: 'weiming', text: 'Count back: 4th Sunday, 3rd Saturday, 2nd Friday, <b>1st Thursday</b>. Then fill in the rows!' },
      { who: 'leo', mood: 'teach', text: 'In a calendar, <b>right is +1</b> and <b>down is +7</b>. Up is −7 and left is −1.' },
      { who: 'chloe', mood: 'think', text: 'What day is the 31st then?' },
      { who: 'leo', mood: 'teach', text: '31 = 26 + 5. Five days after Monday is <b>Saturday</b>.' },
    ],
  },
  keys: [
    { title: 'Right +1, down +7', text: 'Across a row the dates go up by 1. Down a column they go up by 7.' },
    { title: 'Same day, every 7', text: 'Dates 7, 14, 21, 28 days apart fall on the same day of the week.' },
    { title: 'Three in a column', text: 'Three dates in a column add up to 3 × the middle one.' },
    { title: 'Other tables', text: 'In any number table, find how much you add going right and going down.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: '<b>12 January 2027</b> is a <b>Tuesday</b>. What day is <b>19 January</b>?',
      options: ['Monday', 'Tuesday', 'Wednesday', 'Saturday'], answer: [1],
      hint: '19 − 12 = ?', solution: ['19 is 7 days after 12.', 'Same day: <b>Tuesday</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'The garden group works every Friday. <b>3 September 2027</b> is the first Friday of the month. What is the date of the <b>fourth</b> Friday?',
      template: '{0} September', blanks: [{ answer: 24 }],
      hint: 'Fridays: 3, 10, …', solution: ['Fridays: 3, 10, 17, 24', 'The fourth Friday is <b>24 September</b>.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: '<b>1 August 2027</b> is a <b>Sunday</b>, and August has <b>31</b> days. How many Sundays are in the month?',
      template: '{0}', blanks: [{ answer: 5 }],
      hint: 'List them: 1, 8, …', solution: ['Sundays: 1, 8, 15, 22, 29', 'There are <b>5</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Rosa circles <b>three dates in one column</b> of a calendar. They add up to <b>48</b>. What is the <b>top</b> date?',
      art: calendar(2, 30, { hl: [9, 16, 23], hide: true, label: 'A calendar with three dates highlighted, one above the other in the same column, each marked with a question mark; all the dates are hidden' }),
      template: '{0}', blanks: [{ answer: 9 }],
      hint: 'The dates are middle − 7, middle and middle + 7.', solution: ['The three dates add up to 3 × the middle: middle = 48 ÷ 3 = 16', 'Top date: 16 − 7 = <b>9</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Tomás draws a <b>2 by 2</b> box around four dates on a calendar. The four dates add up to <b>52</b>. What is the <b>smallest</b> date?',
      template: '{0}', blanks: [{ answer: 9 }],
      hint: 'If the smallest is A, the others are A + 1, A + 7 and A + 8.', solution: ['A + (A + 1) + (A + 7) + (A + 8) = 4 × A + 16 = 52', '4 × A = 36, so A = <b>9</b>', 'Check: 9 + 10 + 16 + 17 = 52 ✓'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'The numbers <b>1 to 100</b> are written in a table, <b>10</b> in each row. Zélia covers five numbers with a plus-shaped card: one in the middle and the ones above, below, left and right. They add up to <b>235</b>. What is the middle number?',
      art: cells([[null, 'm−10', null], ['m−1', 'm', 'm+1'], [null, 'm+10', null]], { s: 58, label: 'A plus shape of five boxes: m in the middle, m − 10 above, m + 10 below, m − 1 on the left and m + 1 on the right' }),
      template: '{0}', blanks: [{ answer: 47 }],
      hint: 'Going down a row adds 10. The four outside numbers balance out.', solution: ['(m − 10) + (m + 10) + (m − 1) + (m + 1) + m = 5 × m', 'm = 235 ÷ 5 = <b>47</b>'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'The numbers <b>1 to 40</b> are written in rows of <b>5</b>: 1 to 5 in row 1, 6 to 10 in row 2, and so on. In which row and column is <b>33</b>?',
      template: 'row {0}, column {1}', blanks: [{ answer: 7, label: 'row' }, { answer: 3, label: 'column' }],
      hint: 'Row 6 ends at 30.', solution: ['Row 6 ends at 6 × 5 = 30, so 31 to 35 are in row <b>7</b>.', '33 is the 3rd number in that row: column <b>3</b>.'] },
    { id: 'h', level: 3, type: 'mcq', prompt: '<b>1 March 2027</b> is a <b>Monday</b>. March has 31 days. What day is <b>1 April</b>?',
      options: ['Monday', 'Wednesday', 'Thursday', 'Friday'], answer: [2],
      hint: '1 April is 31 days after 1 March. 31 = 4 weeks + ? days.', solution: ['31 days = 4 weeks + 3 days.', 'Monday + 3 days = <b>Thursday</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'The wedding of Rosa\'s cousin is on the <b>third Saturday</b> of December 2027. <b>1 December</b> is a <b>Wednesday</b>. What is the date of the wedding?',
      template: '{0} December', blanks: [{ answer: 18 }],
      hint: 'Find the first Saturday, then add weeks.', solution: ['Wednesday 1 → Thursday 2 → Friday 3 → Saturday 4', 'Saturdays: 4, 11, 18. The wedding is on <b>18 December</b>.'] },
  ],
  adult: '<b>Curriculum link:</b> time and number patterns. This page needs the days of the week, adding 7 and simple division. It builds first steps in thinking about an unknown number (questions d, e and f), which are extra challenges. The dates given for 2027 are real.<br><b>Common mistakes:</b> counting the starting day as one of the days; mixing up +7 and +1.<br><b>Tip:</b> take an old calendar and play "I\'m thinking of four dates in a box that add up to…".',
};

// ---------- L2 · Maths in Life: the question you can't say no to ----------
const L2 = {
  id: 'p3L2',
  title: 'The Question You Can\'t Say No To',
  intro: 'Logic is about what <b>must</b> be true. With a few clever yes/no questions, Zélia gets the answer she wants every time. Then try some puzzles about people who always tell the truth and people who always lie.',
  skills: ['Yes or no logic', 'If … then …', 'Truth-tellers and liars'],
  explore: {
    setup: 'Zélia\'s school choir will sing on Saturday, and she wants her brother to come to the concert. She says, "Answer my three questions with only <b>yes</b> or <b>no</b>, and honestly."<br>Q1: "Will you answer my next two questions honestly?" "Yes."<br>Q2: "If my third question is <i>Will you come to my concert?</i>, will your answer to it be the <b>same</b> as your answer to <b>this</b> question?"<br>Q3: "Will you come to my concert?"',
    steps: [
      { who: 'weiming', mood: 'think', text: 'What happens if her brother says YES to question 2?' },
      { who: 'leo', mood: 'teach', text: 'Then his answer to Q3 is the <b>same</b> as his answer to Q2, which was yes. So Q3 is <b>yes</b>.' },
      { who: 'aisyah', mood: 'think', text: 'And if he says NO to question 2?' },
      { who: 'leo', mood: 'teach', text: 'Then his answer to Q3 is <b>not</b> the same as his answer to Q2. Q2 was no, so Q3 is the opposite: <b>yes</b>!' },
      { who: 'chloe', mood: 'happy', text: 'Either way, he has to say yes. See you on Saturday!' },
      { who: 'leo', mood: 'think', text: 'Logic like this is a trap with no way out. Let\'s use the same careful thinking on some puzzles.' },
    ],
  },
  keys: [
    { title: 'Try every case', text: 'If something can only be yes or no, check what happens in each case.' },
    { title: 'If … then …', text: '"If it rains, we play in the hall." If we did not play in the hall, it did not rain.' },
    { title: 'Truth-tellers and liars', text: 'A truth-teller\'s words are always true; a liar\'s are always false. Test each person both ways.' },
    { title: 'Look for a clash', text: 'If a guess leads to something impossible, the guess is wrong.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'The teacher says, "If it rains, the sports afternoon will be in the village hall." The sports afternoon was <b>not</b> in the hall. Did it rain?',
      options: ['Yes', 'No', 'Can\'t tell'], answer: [1],
      hint: 'If it had rained, where would the sports afternoon be?', solution: ['With rain, the sports afternoon would be in the hall.', 'It wasn\'t in the hall, so it did <b>not</b> rain.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'Everyone in the school choir can read music. Tomás cannot read music. Is Tomás in the choir?',
      options: ['Yes', 'No', 'Can\'t tell'], answer: [1],
      hint: 'If he were in the choir, what could he do?', solution: ['Every choir member reads music. Tomás doesn\'t.', 'So Tomás is <b>not</b> in the choir.'] },
    { id: 'c', level: 2, type: 'mcq', prompt: 'On Puzzle Island, which exists only in stories, everyone is either a <b>truth-teller</b> (always tells the truth) or a <b>liar</b> (always lies). You meet Juvinal, who says, "I am a truth-teller." What is Juvinal?',
      options: ['A truth-teller', 'A liar', 'You can\'t tell'], answer: [2],
      hint: 'Would a truth-teller say this? Would a liar?', solution: ['A truth-teller would say it (it\'s true).', 'A liar would also say it (it\'s a lie).', 'So <b>you can\'t tell</b>.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'On Puzzle Island, Amaro says, "Bui is a liar." Bui says, "Amaro and I are both truth-tellers." Who is the truth-teller?',
      options: ['Only Amaro', 'Only Bui', 'Both', 'Neither'], answer: [0],
      hint: 'Suppose Bui is telling the truth. What goes wrong?', solution: ['If Bui told the truth, Amaro would be a truth-teller, so "Bui is a liar" would be true. Clash!', 'So Bui is a liar. Then Amaro\'s words are true: <b>only Amaro</b> is a truth-teller.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'There are three boxes. One has a prize. Exactly <b>one</b> label is true.<br>Box 1: "The prize is in this box."<br>Box 2: "The prize is not in this box."<br>Box 3: "The prize is not in Box 1."<br>Where is the prize?',
      options: ['Box 1', 'Box 2', 'Box 3'], answer: [1],
      hint: 'Try the prize in each box and count the true labels.', solution: ['Prize in Box 1: labels 1 and 2 are true. Two true ✗', 'Prize in Box 2: only label 3 is true ✓', 'Prize in Box 3: labels 2 and 3 are true ✗', 'The prize is in <b>Box 2</b>.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Someone ate the last banana fritter. Exactly <b>one</b> of the four friends is telling the truth.<br>Tomás: "Zélia ate it."<br>Zélia: "Nino ate it."<br>Nino: "Zélia is lying."<br>Rosa: "I didn\'t eat it."<br>Who ate it?',
      options: ['Tomás', 'Zélia', 'Nino', 'Rosa'], answer: [3],
      hint: 'Zélia and Nino can\'t both lie, and can\'t both tell the truth. So one of them is the truth-teller.', solution: ['Exactly one of Zélia and Nino tells the truth, so Tomás and Rosa must both be lying.', 'Rosa is lying, so <b>Rosa</b> ate the banana fritter.', 'Check: Tomás ✗, Zélia ✗, Nino ✓, Rosa ✗. Exactly one true ✓'] },
    { id: 'g', level: 3, type: 'mcq', prompt: 'In Zélia\'s three-question trick, her brother answers <b>NO</b> to question 2. What must his answer to question 3 be?',
      options: ['Yes', 'No', 'It could be either'], answer: [0],
      hint: 'NO to Q2 means Q3\'s answer is NOT the same as Q2\'s.', solution: ['Q2 was "no", and Q3 must be different from Q2.', 'So Q3 is <b>yes</b>.'] },
    { id: 'h', level: 3, type: 'mcq', prompt: 'On Puzzle Island: Manuela says, "Anita is a liar." Anita says, "Natalino is a liar." Natalino says, "Manuela and Anita are both liars." Who tells the truth?',
      options: ['Only Manuela', 'Only Anita', 'Only Natalino', 'Manuela and Natalino'], answer: [1],
      hint: 'Try "Manuela is a truth-teller" and follow it through.', solution: ['If Manuela tells the truth: Anita lies, so Natalino tells the truth. But Natalino says Manuela is a liar. Clash!', 'So Manuela lies: Anita tells the truth, so Natalino lies. Natalino\'s "both liars" is false (Anita isn\'t) ✓', '<b>Only Anita</b> tells the truth.'] },
    { id: 'i', level: 3, type: 'mcq', prompt: 'In a story, you are in a cave on Puzzle Island with two doors. Only one door leads outside. Two keepers stand there. One always tells the truth and one always lies, but you don\'t know which is which. You ask one keeper, "Which door would the <b>other</b> keeper say leads outside?" He points to a door. What should you do?',
      options: ['Go through the door he points to', 'Go through the other door', 'Ask again'], answer: [1],
      hint: 'Try both cases: you asked the truth-teller, or you asked the liar.', solution: ['If you asked the truth-teller, he honestly reports the liar\'s wrong door.', 'If you asked the liar, he lies about the truth-teller\'s right door, so he points to the wrong one.', 'Either way he points to the wrong door: go through <b>the other door</b>.'] },
  ],
  adult: '<b>Curriculum link:</b> logical reasoning and abstract thinking, which the national curriculum asks for in siklu 1. Extra challenge: questions e to i go beyond what most Grade 3 classes do. They build two strong habits: test every case, and look for a contradiction.<br><b>Where the ideas come from:</b> the three-question trick is a playful version of a puzzle often told about the logician Raymond Smullyan, who wrote many books of truth-teller and liar puzzles (he called them knights and knaves). The two-doors puzzle is a classic of the same family.<br><b>Common mistakes:</b> deciding from only one case; thinking "I am a truth-teller" proves something.<br><b>Tip:</b> act the puzzles out, with one person wearing a "liar" hat.',
};

export default { p3t10: t10, p3t11: t11, p3t12: t12, p3t13: t13, p3L2: L2 };
