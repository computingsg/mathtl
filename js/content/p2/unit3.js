// P2 Unit 3 · Symbol Sense — original content, set in Timor-Leste.
// Topics: what × and ÷ mean (groups, arrays, sharing, grouping); brackets and order of operations.
import { svg, T, INK } from './draw.js';

// an array of r rows and c columns of dots (optionally boxed into groups by row)
export function dots(r, c, { label = '', color = '#ffb347', box = true } = {}) {
  const s = 26, W = c * s + 24, H = r * s + 20;
  let g = '';
  for (let i = 0; i < r; i++) {
    if (box) g += `<rect x="6" y="${8 + i * s}" width="${c * s + 12}" height="${s - 4}" rx="10" fill="#fff7e8" stroke="#c9a96b" stroke-width="1.4"/>`;
    for (let j = 0; j < c; j++) g += `<circle cx="${12 + j * s + s / 2}" cy="${8 + i * s + (s - 4) / 2}" r="8" fill="${color}" stroke="${INK}" stroke-width="1.4"/>`;
  }
  return svg(`0 0 ${W} ${H}`, g, label || `${r} rows of ${c} dots`, `style="max-width:${Math.min(W, 380)}px"`);
}
// sharing: total items dealt into k plates
function plates(k, each, { label = '' } = {}) {
  const pw = 92, W = k * pw + 12;
  let g = '';
  for (let p = 0; p < k; p++) {
    const cx = 8 + p * pw + pw / 2;
    g += `<ellipse cx="${cx}" cy="46" rx="${pw / 2 - 6}" ry="24" fill="#fff" stroke="${INK}" stroke-width="2"/>`;
    for (let i = 0; i < each; i++) g += `<circle cx="${cx - 22 + (i % 4) * 15}" cy="${(each > 4 ? 40 : 46) + Math.floor(i / 4) * 13}" r="6" fill="#f0523d" stroke="${INK}" stroke-width="1.2"/>`;
  }
  return svg(`0 0 ${W} 80`, g, label || `${k * each} pieces shared equally onto ${k} plates, ${each} on each`, `style="max-width:${Math.min(W, 420)}px"`);
}

// 20 oranges: 4 heaps of 3 are sold (inside a ring), 8 are left
function oranges() {
  const o = (x, y) => `<circle cx="${x}" cy="${y}" r="9" fill="#ff9d2e" stroke="${INK}" stroke-width="1.6"/><path d="M${x} ${y - 8} q2 -5 7 -4 q-2 5 -7 4z" fill="#5ab14a" stroke="${INK}" stroke-width="1"/>`;
  let g = `<rect x="6" y="8" width="196" height="52" rx="14" fill="#fff4d1" stroke="#c9a96b" stroke-width="1.8" stroke-dasharray="6 4"/>`;
  for (let i = 0; i < 4; i++) { const x = 32 + i * 48; g += o(x - 9.5, 46) + o(x + 9.5, 46) + o(x, 29); }
  for (let i = 0; i < 8; i++) g += o(230 + (i % 4) * 22, 26 + Math.floor(i / 4) * 22);
  g += T(104, 78, 'sold', { size: 14 }) + T(263, 78, 'not sold', { size: 14 });
  return svg('0 0 316 86', g, '20 oranges: 4 heaps of 3 are sold and 8 oranges are left', 'style="max-width:420px"');
}

// ---------- t04 · What × and ÷ mean ----------
const t04 = {
  id: 'p2t04',
  title: 'What × and ÷ Mean',
  intro: '<b>×</b> is a quick way to add <b>equal groups</b>: 4 groups of 3 is 3 + 3 + 3 + 3 = 4 × 3 = 12. <b>÷</b> undoes it. It can mean <b>sharing equally</b> (12 shared by 4 is 3 each) or <b>making groups</b> (how many 3s are in 12? 4).',
  skills: ['Equal groups', 'Rows and columns', 'Sharing and grouping'],
  explore: {
    setup: 'It is Christmas in Dili and the neighbours come to visit. Zélia\'s aunt puts banana fritters on <b>4</b> plates, <b>3</b> on each plate. How many fritters are there? Then <b>4</b> children share the <b>12</b> fritters equally. How many does each child get?',
    art: () => dots(4, 3, { label: '4 rows of 3 dots standing for 4 plates of 3 banana fritters' }),
    steps: [
      { who: 'chloe', text: 'I can count them: 3, 6, 9, 12. That\'s 3 + 3 + 3 + 3.' },
      { who: 'leo', mood: 'teach', text: 'Adding the <b>same number</b> again and again is what <b>×</b> is for: 4 groups of 3 = <b>4 × 3 = 12</b>.' },
      { who: 'arjun', mood: 'think', text: 'What if I turn the picture sideways? Then it\'s 3 rows of 4.' },
      { who: 'leo', mood: 'teach', text: 'Still 12! <b>4 × 3 = 3 × 4</b>. Now share the 12 fritters equally by 4 children: <b>12 ÷ 4 = 3</b> each.' },
      { who: 'aisyah', mood: 'happy', text: 'And 12 − 3 − 3 − 3 − 3 = 0. Taking away 3 four times empties the plates, so there are four 3s in 12.' },
    ],
  },
  keys: [
    { title: 'Equal groups', text: '5 groups of 2 = 2 + 2 + 2 + 2 + 2 = 5 × 2.' },
    { title: 'Turn it round', text: 'An array of 4 rows of 3 is also 3 rows of 4: 4 × 3 = 3 × 4.' },
    { title: 'Sharing', text: '15 ÷ 3: share 15 equally into 3 groups. Each group gets 5.' },
    { title: 'Grouping', text: '15 ÷ 3: how many 3s make 15? Take 3 away again and again: 5 times.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Write the addition as a multiplication.',
      template: '5 + 5 + 5 + 5 = {0} × 5 = {1}', blanks: [{ answer: 4, label: 'number of groups' }, { answer: 20, label: 'total' }],
      hint: 'Count how many 5s there are.', solution: ['There are four 5s: 4 × 5 = <b>20</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Little coffee plants grow in rows in a nursery in Ermera. Each dot is one plant. How many plants are there?',
      art: dots(3, 6, { label: '3 rows of 6 dots standing for coffee plants', color: '#5ab14a' }),
      template: '{0} rows of {1} = {2}', blanks: [{ answer: 3, label: 'rows' }, { answer: 6, label: 'in each row' }, { answer: 18, label: 'total' }],
      hint: 'Count the rows, then count one row.', solution: ['3 rows of 6: 3 × 6 = <b>18</b> plants.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Rosa\'s little brother has his First Communion. Their mother shares <b>12</b> pieces of cake equally onto <b>3</b> plates for the visitors. How many pieces are on each plate?',
      art: plates(3, 4, { label: '12 pieces of cake shared equally onto 3 plates' }),
      template: '12 ÷ 3 = {0}', blanks: [{ answer: 4 }],
      hint: 'Put the pieces out one at a time, one for each plate, again and again.', solution: ['12 shared equally into 3 groups: <b>4</b> on each plate.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Nino takes 5 away again and again: 20 − 5 − 5 − 5 − 5 = 0. Write this as a division.',
      template: '20 ÷ 5 = {0}', blanks: [{ answer: 4 }],
      hint: 'How many times did he take away 5?', solution: ['He took away 5 four times, so there are four 5s in 20: 20 ÷ 5 = <b>4</b>.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'Which story matches <b>15 ÷ 3</b>?',
      options: ['15 children and 3 more join.', '15 small fish are put on sticks, 3 on each stick. How many sticks?', '3 bags each have 15 marbles.', 'Tomás had 15 mangoes and ate 3.'], answer: 1,
      hint: '÷ means sharing equally or making equal groups.',
      solution: ['Putting 15 fish into groups of 3 is grouping: 15 ÷ 3 = 5 sticks.', 'The others are 15 + 3, 3 × 15 and 15 − 3.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Which have the <b>same answer</b> as 6 groups of 4? Choose all of them.',
      options: ['4 + 4 + 4 + 4 + 4 + 4', '6 × 4', '4 × 6', '6 + 4'], answer: [0, 1, 2],
      hint: '6 groups of 4 is 24.', solution: ['4 + 4 + 4 + 4 + 4 + 4 = 24, 6 × 4 = 24 and 4 × 6 = 24.', '6 + 4 = 10, so it is not the same.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Fill in <b>×</b> or <b>÷</b> to make each sentence true.',
      template: '24 {0} 4 = 6 &nbsp;&nbsp; 3 {1} 8 = 24', blanks: [{ answer: ['÷', '/', ':'], kind: 'text', label: 'first sign' }, { answer: ['×', 'x'], kind: 'text', label: 'second sign' }],
      hint: 'If the answer is smaller than the first number, it is probably ÷. If it is much bigger, it is ×.',
      solution: ['24 ÷ 4 = 6, because four 6s make 24.', '3 × 8 = 24.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Write it as <b>one</b> multiplication: 8 + 8 + 8 + 8 + 8 − 8',
      template: '{0} × 8', blanks: [{ answer: 4 }],
      hint: 'Five 8s, then take one 8 away.', solution: ['Five 8s take away one 8 leaves four 8s: <b>4</b> × 8 = 32.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'For a village meeting there are <b>30</b> chairs in rows of <b>6</b>. Zito and his friends take away <b>2</b> rows. How many chairs are left?',
      template: '{0} chairs', blanks: [{ answer: 18 }],
      hint: 'First find the number of rows: 30 ÷ 6.', solution: ['30 ÷ 6 = 5 rows.', '5 − 2 = 3 rows are left: 3 × 6 = <b>18</b> chairs.'] },
  ],
  adult: '<b>Curriculum link:</b> number and calculation; needs adding and taking away to 30. It builds the problem-solving that the national curriculum asks for in siklu 1. Questions g, h and i are an extra challenge.<br><b>Common mistakes:</b> thinking ÷ only means sharing; mixing up "4 groups of 3" and "4 + 3".<br><b>Tip:</b> act out both meanings of ÷ with beans or stones: put them out one by one (sharing), or scoop them up in equal handfuls (grouping).',
};

// ---------- t05 · Brackets go first ----------
const t05 = {
  id: 'p2t05',
  title: 'Brackets Go First',
  intro: 'When a number sentence has more than one sign, follow the rules, so that everyone gets the same answer. Work out what is inside <b>brackets ( )</b> first. Then do <b>×</b> and <b>÷</b>, from left to right. Then do <b>+</b> and <b>−</b>, from left to right. Big <b>square brackets [ ]</b> go around round ones: do the round brackets first, then the square ones.',
  skills: ['Brackets first', '× and ÷ before + and −', 'Left to right'],
  explore: {
    setup: 'Zélia\'s family has <b>20</b> oranges at their kiosk. They sell <b>4</b> heaps of <b>3</b> oranges. To find how many are left, Tomás and Zélia both work out <b>20 − 4 × 3</b>. Tomás gets <b>48</b>. Zélia gets <b>8</b>. Who is right?',
    art: () => oranges(),
    steps: [
      { who: 'arjun', mood: 'think', text: 'I went from left to right: 20 − 4 = 16, then 16 × 3 = 48. But how can 48 be left? We only had 20!' },
      { who: 'leo', mood: 'teach', text: 'There\'s a rule: <b>× and ÷ go before + and −</b>. First 4 × 3 = 12 oranges are sold. Then 20 − 12 = <b>8</b> are left. Zélia is right.' },
      { who: 'arjun', text: 'But what if I really want to subtract first?' },
      { who: 'leo', mood: 'teach', text: 'Then use <b>brackets</b>. Brackets say "do me first!": (20 − 4) × 3 = 16 × 3 = <b>48</b>.' },
      { who: 'chloe', mood: 'happy', text: 'And square brackets go around round ones: 60 ÷ [2 × (1 + 2)] = 60 ÷ [2 × 3] = 60 ÷ 6 = <b>10</b>.' },
    ],
  },
  keys: [
    { title: 'Brackets first', text: 'Always work out ( ) first. If there are [ ] too, do the ( ) inside them first.' },
    { title: '× ÷ before + −', text: 'In 2 + 3 × 4, do 3 × 4 first: 2 + 12 = 14.' },
    { title: 'Left to right', text: 'When the signs are all + and −, or all × and ÷, go from left to right: 12 ÷ 2 × 3 = 6 × 3 = 18.' },
    { title: 'Brackets change answers', text: '(2 + 3) × 4 = 20 but 2 + 3 × 4 = 14.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Work out the brackets first.',
      template: '18 − (6 + 2) = {0} &nbsp;&nbsp; 3 × (4 + 1) = {1}', blanks: [{ answer: 10 }, { answer: 15 }],
      hint: 'Do the part inside ( ) first.', solution: ['18 − 8 = <b>10</b>', '3 × 5 = <b>15</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Remember: ÷ comes before +.',
      template: '12 + 8 ÷ 4 = {0}', blanks: [{ answer: 14 }],
      hint: 'Work out 8 ÷ 4 first.', solution: ['8 ÷ 4 = 2.', '12 + 2 = <b>14</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Only + and − here, so go from left to right.',
      template: '30 − 10 + 5 = {0}', blanks: [{ answer: 25 }],
      hint: 'Do 30 − 10 first.', solution: ['30 − 10 = 20, then 20 + 5 = <b>25</b>.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'Which number sentences give <b>20</b>? Choose all of them.',
      options: ['4 + 4 × 4', '(4 + 4) × 4', '4 × 4 + 4', '4 × (4 + 4)'], answer: [0, 2],
      hint: 'Work each one out carefully. × comes before +, unless there are brackets.',
      solution: ['4 + 4 × 4 = 4 + 16 = 20 ✓', '(4 + 4) × 4 = 8 × 4 = 32', '4 × 4 + 4 = 16 + 4 = 20 ✓', '4 × (4 + 4) = 4 × 8 = 32'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'Where should the brackets go to make <b>6 + 4 × 2 = 20</b> true?',
      options: ['(6 + 4) × 2', '6 + (4 × 2)', 'No brackets needed'], answer: 0,
      hint: 'Without brackets, 6 + 4 × 2 = 6 + 8 = 14.', solution: ['(6 + 4) × 2 = 10 × 2 = <b>20</b> ✓', '6 + (4 × 2) = 14, the same as no brackets.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Round brackets first, then square brackets.',
      template: '40 ÷ [2 × (3 + 2)] = {0}', blanks: [{ answer: 4 }],
      hint: '3 + 2 first, then the square brackets.', solution: ['3 + 2 = 5.', '2 × 5 = 10.', '40 ÷ 10 = <b>4</b>'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Work it out step by step.',
      template: '[30 − (4 + 6)] ÷ 5 = {0}', blanks: [{ answer: 4 }],
      hint: '(4 + 6) first, then the square brackets, then ÷ 5.', solution: ['4 + 6 = 10.', '30 − 10 = 20.', '20 ÷ 5 = <b>4</b>'] },
    { id: 'h', level: 3, type: 'mcq', prompt: 'Rosa buys <b>3</b> bags of bread rolls for her family. There are <b>5</b> rolls in each bag. They eat <b>2</b> rolls. Which number sentence tells how many rolls are left?',
      options: ['3 × 5 − 2', '3 × (5 − 2)', '(3 + 5) − 2', '3 + 5 × 2'], answer: 0,
      hint: 'First find how many rolls she bought. Then take away the 2 they ate.',
      solution: ['She bought 3 × 5 = 15 rolls. They ate 2: 3 × 5 − 2 = 13.', '3 × (5 − 2) would mean they ate 2 from <b>every</b> bag.'] },
    { id: 'i', level: 3, type: 'mcq', prompt: 'Nino can put brackets anywhere in <b>2 + 3 × 4 − 1</b>. Which gives the <b>biggest</b> answer?',
      options: ['2 + 3 × 4 − 1', '(2 + 3) × 4 − 1', '2 + 3 × (4 − 1)', '(2 + 3) × (4 − 1)'], answer: 1,
      hint: 'Work out all four.', solution: ['2 + 12 − 1 = 13', '5 × 4 − 1 = <b>19</b>', '2 + 3 × 3 = 11', '5 × 3 = 15', 'The biggest is (2 + 3) × 4 − 1 = 19.'] },
  ],
  adult: '<b>Curriculum link:</b> Extra challenge: goes beyond what most Grade 2 classes do. It needs the multiplication facts to 5 × 5 and a little division, and builds logical reasoning (following a rule step by step). This page uses only small numbers, so your child can think about the rule.<br><b>Common mistakes:</b> always working from left to right; doing the square brackets before the round brackets inside them.<br><b>Tip:</b> underline the part to work out first, rewrite the sentence with that part replaced by its answer, and repeat.',
};

export default { p2t04: t04, p2t05: t05 };
