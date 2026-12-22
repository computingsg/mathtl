// P3 Unit 8 · Work Backwards — original content, set in Timor-Leste.
// Topics: fixing mistakes in × and ÷; Maths Story: the monkeys and the mangoes (work backwards, "borrow and give back").
import { svg, T, INK } from './draw.js';

// a backwards flow chart: start ? → op → op → result, with the reversed ops underneath
function flow(ops, result, { label = '', back = true, start = '?' } = {}) {
  const many = ops.length > 3, bw = many ? 46 : 58, aw = many ? 58 : 70, h = 34, W = (ops.length + 1) * bw + ops.length * aw + 16;
  let g = '', x = 8;
  const box = (x, t, hl) => `<rect x="${x}" y="18" width="${bw}" height="${h}" rx="8" fill="${hl ? '#fff4d1' : '#fff'}" stroke="${INK}" stroke-width="2"/>` + T(x + bw / 2, 40, t, { size: 16, fill: hl ? '#f0523d' : INK, font: 'Lilita One, sans-serif' });
  g += box(x, start, true);
  ops.forEach(([f, b], i) => {
    const a = x + bw, c = a + aw;
    g += `<path d="M${a + 4} 28 H${c - 6} m-7 -5 l7 5 l-7 5" fill="none" stroke="#5ab14a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>` + T((a + c) / 2, 14, f, { size: 14, fill: '#1a9e5a' });
    if (back) g += `<path d="M${c - 4} 44 H${a + 6} m7 -5 l-7 5 l7 5" fill="none" stroke="#f0523d" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>` + T((a + c) / 2, 68, b, { size: 14, fill: '#f0523d' });
    x = c; g += box(x, i === ops.length - 1 ? String(result) : '', false);
  });
  return svg(`0 0 ${W} 78`, g, label || 'A flow chart from the start number to the result, with the undo steps underneath', `style="max-width:${Math.min(W, 470)}px"`);
}
// mango piles: groups of counts, extra ones shown separately, one pile hidden under dashed leaves
function piles(groups, extra = 0, { label = '', hide = -1 } = {}) {
  const s = 19;
  const mango = (x, y) => `<path d="M${x - 7} ${y + 1} q0 -8 8 -8 q8 1 6 8 q-3 7 -8 6 q-6 -1 -6 -6z" fill="#ffb81c" stroke="${INK}" stroke-width="1.5"/><path d="M${x + 1} ${y - 7} q3 -4 6 -2" fill="none" stroke="#357a2c" stroke-width="2.4" stroke-linecap="round"/>`;
  let g = '', x = 10;
  if (extra) { for (let i = 0; i < extra; i++) g += mango(x + 9, 58 - i * 18); x += 32; }
  groups.forEach((n, k) => {
    const w = 4 * s + 12, h = k === hide;
    g += `<rect x="${x}" y="6" width="${w}" height="64" rx="12" fill="${h ? '#dcefd2' : '#fff3da'}" stroke="${h ? '#357a2c' : INK}" stroke-width="2" ${h ? 'stroke-dasharray="6 5"' : ''}/>`;
    for (let i = 0; i < n; i++) g += mango(x + 6 + (i % 4) * s + s / 2, 58 - Math.floor(i / 4) * 24);
    x += w + 12;
  });
  return svg(`0 0 ${x - 2} 76`, g, label, `style="max-width:${Math.min(x, 440)}px"`);
}

// ---------- t22 · Fixing mistakes in × and ÷ ----------
const t22 = {
  id: 'p3t22',
  title: 'Fixing Mistakes in × and ÷',
  intro: 'Everyone makes mistakes sometimes. When a calculation has gone wrong, work <b>backwards</b> from the wrong answer to find the original number. Then do the <b>correct</b> calculation. To undo × use ÷; to undo + use −.',
  skills: ['Undo each step', 'Find the starting number', 'Then do it the right way'],
  explore: {
    setup: 'Tomás\'s homework says "multiply a number by <b>6</b>". By mistake he <b>divided</b> by 6 and got <b>7</b>. He finds the mistake himself when he checks his work. What is the correct answer?',
    art: () => flow([['÷ 6 (mistake)', '× 6']], 7, { label: 'Flow chart: an unknown number divided by 6 gives 7; undo by multiplying 7 by 6' }),
    steps: [
      { who: 'arjun', mood: 'think', text: 'Oops! Do I have to start my homework all over?' },
      { who: 'leo', mood: 'teach', text: 'No, work backwards! Your number ÷ 6 = 7. Undo the ÷ 6 by doing <b>× 6</b>: 7 × 6 = <b>42</b>. That was the number.' },
      { who: 'chloe', text: 'Now do it properly: 42 × 6 = <b>252</b>.' },
      { who: 'leo', mood: 'teach', text: 'Here\'s another mistake: Rosa had to work out a number × 36 but copied it as × 63. Her answer was 270 too big. 63 − 36 = 27, so 27 × the number = 270.' },
      { who: 'aisyah', mood: 'happy', text: 'So the number is 10, and the right answer is 10 × 36 = <b>360</b>!' },
    ],
  },
  keys: [
    { title: 'Undo in reverse', text: 'Start from the end and undo the steps in the opposite order.' },
    { title: 'Opposites', text: '× and ÷ undo each other; + and − undo each other.' },
    { title: 'Find the number first', text: 'Get the original number, then do the correct calculation.' },
    { title: 'Copied a digit wrongly?', text: 'The difference in answers = the number × the difference in the multipliers.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Zélia wants to share some mangoes equally between 4 baskets. She should have <b>divided</b> the number of mangoes by 4, but she <b>multiplied</b> it by 4 and got 96. How many mangoes should go in each basket?',
      template: '{0}', blanks: [{ answer: 6 }],
      hint: 'Undo × 4 first.', solution: ['The number of mangoes: 96 ÷ 4 = 24.', 'Correct: 24 ÷ 4 = <b>6</b> in each basket'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Nino\'s family sells small fish on sticks, 8 fish on each stick. To find how many fish there are, Nino should have <b>multiplied</b> the number of sticks by 8, but he <b>added</b> 8 and got 20. How many fish are there?',
      template: '{0}', blanks: [{ answer: 96 }],
      hint: 'Undo + 8 first.', solution: ['The number of sticks: 20 − 8 = 12.', 'Correct: 12 × 8 = <b>96</b> fish'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Work backwards. I think of a number, multiply it by 4, take away 6, then divide by 2. I get <b>15</b>. What was my number?',
      art: flow([['× 4', '÷ 4'], ['− 6', '+ 6'], ['÷ 2', '× 2']], 15, { label: 'Flow chart: a number times 4, minus 6, divided by 2 gives 15, with undo steps underneath' }),
      template: '{0}', blanks: [{ answer: 9 }],
      hint: 'Start at 15: × 2, then + 6, then ÷ 4.', solution: ['15 × 2 = 30, 30 + 6 = 36, 36 ÷ 4 = <b>9</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Tomás should have multiplied a number by 5, but he divided it by 5 and got 9. How much <b>bigger</b> is the correct answer than his answer?',
      template: '{0}', blanks: [{ answer: 216 }],
      hint: 'Find the number, then the correct answer.', solution: ['Number: 9 × 5 = 45. Correct: 45 × 5 = 225.', '225 − 9 = <b>216</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Some sacks of coffee each weigh 47 kg. To find how much they weigh together, Rosa should have multiplied the number of sacks by 47, but she used 41 instead and got <b>246</b>. How much do the sacks weigh together?',
      template: '{0} kg', blanks: [{ answer: 282 }],
      hint: 'Number of sacks × 41 = 246.', solution: ['Number of sacks: 246 ÷ 41 = 6.', 'Correct: 6 × 47 = <b>282 kg</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Some friends ride a microlet in Dili, and each pays 25 centavos. Zélia should have worked out the number of friends × 25, but she copied it as × 52. Her answer was <b>81</b> too big. How much do the friends pay altogether?',
      template: '{0} centavos', blanks: [{ answer: 75 }],
      hint: '52 − 25 = 27. So 27 × the number of friends = 81.', solution: ['The number of friends: 81 ÷ 27 = 3.', 'Correct: 3 × 25 = <b>75 centavos</b>'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Nino should have taken 15 away from a number and then multiplied by 3. Instead he <b>added</b> 15 and then multiplied by 3, getting <b>99</b>. What is the correct answer?',
      template: '{0}', blanks: [{ answer: 9 }],
      hint: 'Undo his steps: ÷ 3, then − 15.', solution: ['99 ÷ 3 = 33, 33 − 15 = 18: the number is 18.', 'Correct: (18 − 15) × 3 = <b>9</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'The garden group has some seedlings to plant in 9 equal rows. Tomás should have divided the number of seedlings by 9, but he divided it by 6 and got exactly <b>12</b>. How many seedlings should go in each row?',
      template: '{0}', blanks: [{ answer: 8 }],
      hint: 'The number of seedlings is 12 × 6.', solution: ['Number of seedlings: 12 × 6 = 72.', 'Correct: 72 ÷ 9 = <b>8</b> in each row'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Zélia gives Tomás <b>half</b> of her marbles <b>and 2 more</b>. Then she gives <b>half</b> of the rest to Rosa. She has <b>6</b> left. How many marbles did she have at first?',
      template: '{0}', blanks: [{ answer: 28 }],
      hint: 'Before Rosa she had 2 × 6. Before Tomás: add 2, then double.', solution: ['Before Rosa: 6 × 2 = 12.', 'Before Tomás: (12 + 2) × 2 = <b>28</b>', 'Check: from 28 she gives 16, and 12 are left. Then she gives 6, and 6 are left ✓'] },
  ],
  adult: '<b>Curriculum link:</b> the four operations, and using the opposite operation to check; it builds the reasoning the national curriculum asks for in siklu 1. Questions g and i are an extra challenge.<br><b>Common mistakes:</b> undoing the steps in the forward order instead of the reverse order; forgetting to do the correct calculation at the end.<br><b>Tip:</b> draw the steps as a chain of arrows, then add "undo" arrows going the other way. Getting dressed and undressed is the same idea: the last thing on is the first thing off.',
};

// ---------- S3 · Maths Story: the monkeys and the mangoes ----------
const S3 = {
  id: 'p3S3',
  title: 'The Monkeys and the Mangoes',
  intro: 'A famous old puzzle about monkeys sharing fruit has puzzled grown-ups for a hundred years. Here is a smaller version, with mangoes from a Timorese forest. Trying one number after another gets very messy, but a clever trick, <b>borrowing</b> some fruit, makes it easy.',
  skills: ['Work backwards', 'Borrow and give back', 'Spot the pattern'],
  explore: {
    setup: 'Near Tutuala, Nino and Lenu sit very still behind a big tree and watch three monkeys with a pile of wild mangoes. The <b>first</b> monkey splits the pile into <b>3 equal piles</b> with <b>1 left over</b>. It eats the extra mango, hides one pile, and pushes the other two piles back together. Then the <b>second</b> monkey comes along and does exactly the same, and then the <b>third</b>. What is the <b>smallest</b> number of mangoes the pile could have had?',
    art: () => piles([8, 8, 8], 1, { hide: 2, label: 'Mangoes in three equal piles of 8, with 1 left over; the third pile is dashed to show it is hidden' }),
    steps: [
      { who: 'weiming', mood: 'think', text: 'Each time it splits into 3 with 1 left over. Let\'s just try numbers… 4? 7? It gets stuck after one monkey.' },
      { who: 'leo', mood: 'teach', text: 'Here\'s the trick. What if we <b>lend</b> the pile <b>2</b> mangoes? Then the pile splits into 3 equal piles exactly, and each pile is one bigger.' },
      { who: 'chloe', mood: 'think', text: 'And when one pile is hidden, the 2 lent mangoes are still in the part that is left?' },
      { who: 'leo', mood: 'teach', text: 'Yes! So every time, the pile + 2 can be split into 3 exactly. After three monkeys: (pile + 2) ÷ 3 ÷ 3 ÷ 3 must be a whole number.' },
      { who: 'aisyah', text: 'The smallest is when it equals 1: pile + 2 = 3 × 3 × 3 = 27, so the pile is <b>25</b>!' },
      { who: 'weiming', mood: 'happy', text: 'Check. First monkey: 25, eats 1, hides 8, leaves 16. Second: eats 1, hides 5, leaves 10. Third: eats 1, hides 3, leaves 6 ✓' },
    ],
  },
  keys: [
    { title: 'Work backwards', text: 'Undo the last step first. "Half plus 2 given away" is undone by "+ 2, then × 2".' },
    { title: 'Borrow to make it even', text: 'If a pile always has 1 left over when split into 3, lending 2 makes it split exactly.' },
    { title: 'Give it back', text: 'At the end, take away what you borrowed.' },
    { title: 'Check forwards', text: 'Run the story forwards with your answer.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'I think of a number. I double it, then add 3. I get <b>25</b>. What is my number?',
      template: '{0}', blanks: [{ answer: 11 }],
      hint: 'Undo + 3, then undo × 2.', solution: ['25 − 3 = 22, 22 ÷ 2 = <b>11</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'At the market in Baucau, Tia Filomena sells <b>half</b> of her mangoes, then <b>4</b> more. She has <b>10</b> left. How many mangoes did she have at first?',
      template: '{0}', blanks: [{ answer: 28 }],
      hint: 'Before selling the 4 more, she had 14.', solution: ['10 + 4 = 14, which is half.', 'At first: 14 × 2 = <b>28</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'In the story, the pile starts with <b>25</b> mangoes. How many are left at the end, after all three monkeys?',
      template: '{0}', blanks: [{ answer: 6 }],
      hint: 'Follow the story forwards.', solution: ['25 → 16 → 10 → <b>6</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Only <b>two</b> monkeys do the same thing (3 equal piles, 1 left over, eat it, hide one pile). What is the smallest number the pile could have had?',
      template: '{0}', blanks: [{ answer: 7 }],
      hint: 'Borrow 2: pile + 2 = 3 × 3.', solution: ['Pile + 2 = 9, so the pile is <b>7</b>.', 'Check. First monkey: 7, eats 1, hides 2, leaves 4. Second: eats 1, hides 1, leaves 2 ✓'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Two monkeys each split the pile into <b>4</b> equal piles with <b>1</b> left over, eat the extra one and hide <b>one</b> pile. What is the smallest number the pile could have had?',
      template: '{0}', blanks: [{ answer: 13 }],
      hint: 'Now borrow 3, so pile + 3 splits into 4 exactly, twice.', solution: ['Pile + 3 = 4 × 4 = 16, so the pile is <b>13</b>.', 'Check. First monkey: 13, eats 1, hides 3, leaves 9. Second: eats 1, hides 2, leaves 6 ✓'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'In the story with three monkeys, 25 is the smallest pile. What is the <b>next</b> smallest pile that works?',
      template: '{0}', blanks: [{ answer: 52 }],
      hint: 'Pile + 2 must be a multiple of 27.', solution: ['Pile + 2 = 54, so the pile is <b>52</b>.', 'Check: 52 → 34 → 22 → 14 ✓'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A biskota (a big bus) leaves Dili for Baucau. In Metinaro, <b>half</b> of the passengers get off and <b>3</b> get on. In Manatuto, <b>half</b> of the passengers get off and <b>2</b> get on. Now there are <b>9</b> passengers. How many were on the biskota at the start?',
      art: flow([['half off', '× 2'], ['+ 3', '− 3'], ['half off', '× 2'], ['+ 2', '− 2']], 9, { label: 'Flow chart of the bus trip with undo steps underneath' }),
      template: '{0}', blanks: [{ answer: 22 }],
      hint: 'Undo from the end: − 2, × 2, − 3, × 2.', solution: ['9 − 2 = 7, 7 × 2 = 14, 14 − 3 = 11, 11 × 2 = <b>22</b>', 'Check: 22 → 11 + 3 = 14 → 7 + 2 = 9 ✓'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Water plants are growing on a pond where buffaloes bathe. The green patch <b>doubles</b> in size every day. It covers the whole pond on day <b>12</b>. On which day did it cover <b>half</b> the pond?',
      template: 'day {0}', blanks: [{ answer: 11 }],
      hint: 'Go back one day.', solution: ['The day before it covers the whole pond, it covered half: day <b>11</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'The famous version has <b>five</b> monkeys, each splitting the pile into <b>5</b> equal piles with <b>1</b> left over, eating the extra one and hiding one pile. What is the smallest number the pile could have had? (Use the borrowing trick!)',
      template: '{0}', blanks: [{ answer: 3121 }],
      hint: 'Borrow 4. Pile + 4 must split into 5 exactly, five times.', solution: ['Pile + 4 = 5 × 5 × 5 × 5 × 5 = 3125.', 'The pile is <b>3121</b>.'] },
  ],
  adult: '<b>Curriculum link:</b> an extra challenge: goes beyond what most Grade 3 classes do. It practises working backwards, dividing with a remainder, and looking for a clever trick (borrow, then give back).<br><b>Where the idea comes from:</b> versions of this puzzle with sailors and coconuts were popular in the 1920s. The Nobel Prize-winning physicist Tsung-Dao Lee shared the five-monkeys version with gifted students in China in 1979, and showed the "borrow 4" trick.<br><b>Common mistakes:</b> forgetting the mango that is eaten; giving back the borrowed fruit too early.<br><b>Tip:</b> act it out with 25 small stones, then again with 2 stones of another colour as the borrowed ones.',
};

export default { p3t22: t22, p3S3: S3 };
