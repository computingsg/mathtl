// P5 Unit 13 · Challenge Zone — original mixed problems, set in Timor-Leste.
import { T, INK, svg } from './draw.js';

// n numbered steps; house: draw a house on posts at the top
function stairs(n, { house = false } = {}) {
  const st = 30, h = 22, top = house ? 74 : 10, W = 20 + n * st + (house ? 112 : 0), base = top + n * h;
  let g = '';
  if (house) {
    const x = 10 + n * st, k = `stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"`;
    g += [16, 56, 96].map(d => `<rect x="${x + d - 5}" y="${top}" width="9" height="${n * h}" fill="#8a4b22" ${k}/>`).join('');
    g += `<rect x="${x + 4}" y="${top - 40}" width="102" height="40" fill="#d9a05b" ${k}/><rect x="${x + 12}" y="${top - 32}" width="20" height="32" fill="#5a3a22" ${k}/><rect x="${x + 58}" y="${top - 30}" width="24" height="18" fill="#e8f7fb" ${k}/><path d="M${x - 6} ${top - 38} L${x + 26} ${top - 68} h58 L${x + 112} ${top - 38}z" fill="#a9834f" ${k}/><rect x="${x}" y="${top - 1}" width="108" height="8" fill="#b8622b" ${k}/>`;
  }
  for (let i = 0; i < n; i++) g += `<rect x="${10 + i * st}" y="${top + (n - 1 - i) * h}" width="${st}" height="${(i + 1) * h}" fill="#ffe9c9" stroke="${INK}" stroke-width="2"/>` + T(25 + i * st, top + (n - 1 - i) * h + 17, String(i + 1), { size: 13 });
  return svg(`0 0 ${W + (house ? 6 : 0)} ${base + 10}`, g, house ? `${n} steps going up to a house on posts` : `A staircase of ${n} steps`, `style="max-width:${Math.min(320, W + 10)}px"`);
}
function ringWheel() {
  const c = 90, r1 = 32, r2 = 80, n = 5; let g = `<circle cx="${c}" cy="${c}" r="${r2}" fill="#fffaf0" stroke="${INK}" stroke-width="2.5"/><circle cx="${c}" cy="${c}" r="${r2 - 6}" fill="none" stroke="#d9a05b" stroke-width="3" stroke-dasharray="7 5"/><circle cx="${c}" cy="${c}" r="${r1}" fill="#fff" stroke="${INK}" stroke-width="2.5"/>`;
  for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / n; g += `<line x1="${(c + r1 * Math.cos(a)).toFixed(1)}" y1="${(c + r1 * Math.sin(a)).toFixed(1)}" x2="${(c + r2 * Math.cos(a)).toFixed(1)}" y2="${(c + r2 * Math.sin(a)).toFixed(1)}" stroke="${INK}" stroke-width="2.5"/>`; }
  return svg('0 0 180 180', g, 'A round palm-leaf mat: a centre circle with a ring of 5 parts around it', 'style="max-width:180px"');
}

const cz = {
  id: 'p5CZ',
  title: 'Mixed Challenge Problems',
  intro: 'You have learnt a whole toolbox this year: patterns, diagrams, supposition, equations, counting routes, colouring, overlapping and the worst case. Now the problems do not tell you which tool to use!',
  skills: ['Choosing a strategy', 'Spotting patterns', 'Checking'],
  explore: {
    title: 'How to Tackle a Tough Problem',
    setup: 'In Lospalos, Rosa\'s grandmother lives in a house on posts. <b>5</b> steps go up to the door. With each move, Rosa climbs <b>1</b> step or <b>2</b> steps. In how many different ways can she reach the top?',
    art: () => stairs(5, { house: true }),
    steps: [
      { who: 'leo', text: '<b>1. Understand.</b> "1, 2, 2" and "2, 2, 1" are different ways (the order matters). We need every possible order.' },
      { who: 'arjun', mood: 'think', text: '<b>2. Plan.</b> If we list them all, we may forget some. Let\'s start with smaller staircases and look for a pattern.' },
      { who: 'chloe', text: '<b>3. Do it.</b> 1 step: 1 way. 2 steps: 2 ways (1+1, 2). 3 steps: 3 ways. 4 steps: 5 ways. From 3 steps on, each answer is the sum of the two before!' },
      { who: 'weiming', text: 'It makes sense: her <b>last</b> move is either 1 step (from step 4) or 2 steps (from step 3). So the ways for 5 steps = the ways for 4 steps + the ways for 3 steps = 5 + 3 = <b>8</b>.' },
      { who: 'leo', mood: 'think', text: '<b>4. Check.</b> List the 8 to be sure: 11111, 1112, 1121, 1211, 2111, 122, 212, 221 ✓. These numbers 1, 2, 3, 5, 8, 13… are the <b>Fibonacci numbers</b>, and they are just the addition principle again.' },
    ],
  },
  keys: [
    { title: 'Understand', text: 'Read twice. What is given? What is asked? Does order matter?' },
    { title: 'Plan', text: 'Which tool fits? Try a smaller case, draw a diagram, suppose, or write an equation.' },
    { title: 'Do it', text: 'Work neatly and in order, so that you can find mistakes.' },
    { title: 'Check', text: 'Does the answer make sense? Test it in the story.' },
  ],
  practice: [
    { id: 'a', level: 2, type: 'blanks', prompt: 'Edio goes to a church in the hills. It has <b>8</b> steps up to the door. He climbs 1 or 2 steps at a time. In how many ways can he reach the top?',
      art: stairs(8), template: '{0} ways', blanks: [{ answer: 34 }],
      hint: 'Continue the pattern 1, 2, 3, 5, 8, …',
      solution: '1, 2, 3, 5, 8, 13, 21, <b>34</b> (each number is the sum of the two before).' },
    { id: 'b', level: 3, type: 'blanks', prompt: 'Edio climbs the same <b>8</b> steps, 1 or 2 at a time. This time he never makes two moves of 2 steps <b>one right after the other</b>. How many ways are there now?',
      template: '{0} ways', blanks: [{ answer: 19 }],
      hint: 'Split into cases: he makes 0, 1, 2, 3 or 4 moves of 2 steps. Between two of these moves there must be a move of 1 step.',
      solution: ['No 2s: 1 way. One 2 and six 1s: the 2 can stand in 7 places, so 7 ways.', 'Two 2s and four 1s: the 1s leave 5 gaps (before, between and after them). Choose 2 different gaps for the 2s: 5 × 4 ÷ 2 = 10 ways.', 'Three 2s and two 1s: only 2, 1, 2, 1, 2. That is 1 way. Four 2s: not allowed.', '1 + 7 + 10 + 1 = <b>19</b> ways.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'What is the remainder when 2<sup>50</sup> (fifty 2s multiplied together) is divided by <b>7</b>?',
      template: 'remainder {0}', blanks: [{ answer: 4 }],
      hint: 'Divide 2, 4, 8, 16, 32 and 64 by 7 and write down the remainders. Do you see a repeating pattern?',
      solution: ['The remainders are 2, 4, 1, 2, 4, 1, … They repeat every 3 numbers.', '50 ÷ 3 = 16 remainder 2, so 2<sup>50</sup> gives the 2nd number in the pattern: <b>4</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'How many whole numbers <b>less than 50</b> have exactly <b>3</b> factors?',
      template: '{0} numbers', blanks: [{ answer: 4 }],
      hint: 'Try 4: factors 1, 2, 4. Try 9. What kind of numbers are they?',
      solution: ['A number with exactly 3 factors is a prime number times itself. For example, 25 = 5 × 5 has the factors 1, 5 and 25.', '4, 9, 25, 49: <b>4</b> numbers.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Add up the <b>number of factors</b> of each whole number from 1 to 10. What is the total?',
      template: 'total: {0}', blanks: [{ answer: 27 }],
      hint: 'Make a table: 1 has 1 factor, 2 has 2, 3 has 2, 4 has 3, …',
      solution: ['The numbers of factors are 1, 2, 2, 3, 2, 4, 2, 4, 3, 4.', 'Total: <b>27</b>.', 'Another way: 1 is a factor of 10 of the numbers, 2 of 5 numbers, 3 of 3, 4 of 2 and 5 of 2. Each of 6, 7, 8, 9 and 10 is a factor of 1 number. 10 + 5 + 3 + 2 + 2 + 5 = 27.'] },
    { id: 'f', level: 3, type: 'blanks', prompt: 'Amina weaves a round mat from dyed palm leaf. It has a centre circle and a ring of <b>5</b> parts. Parts that share a border must be different colours. With <b>4</b> colours, how many ways?',
      art: ringWheel(), template: '{0} ways', blanks: [{ answer: 120 }],
      hint: 'Centre first: 4 choices. The ring of 5 then uses 3 colours. For a row of 5 there are 3 × 2 × 2 × 2 × 2 ways, but in a ring the last part also touches the first…',
      solution: ['Centre: 4 ways. The ring uses the other 3 colours, with neighbours different.', 'A row of 5 parts: 3 × 2 × 2 × 2 × 2 = 48. Take away the rows whose two ends have the same colour. They are like a ring of 4 parts.', 'Ring of 3: 3 × 2 × 1 = 6. Ring of 4: 24 − 6 = 18. Ring of 5: 48 − 18 = 30.', '4 × 30 = <b>120</b> ways.'] },
    { id: 'g', level: 1, type: 'blanks', prompt: 'In a class of <b>40</b>, <b>25</b> pupils like papaya, <b>22</b> like mango and <b>10</b> of these like both. How many like <b>neither</b>?',
      template: '{0} pupils', blanks: [{ answer: 3 }],
      hint: 'Pupils who like at least one of them = 25 + 22 − 10.',
      solution: ['They like at least one: 25 + 22 − 10 = 37.', 'Neither: 40 − 37 = <b>3</b>.'] },
    { id: 'h', level: 2, type: 'blanks', prompt: 'Near Maliana, small paths run between square rice fields. The fields lie in <b>4</b> rows with <b>4</b> fields in each row. Celeste walks on the paths from the bottom-left corner to the top-right corner by a shortest route. How many of these routes pass through the <b>centre</b> point?',
      template: '{0} routes', blanks: [{ answer: 36 }],
      hint: 'From the corner to the centre there are 2 rows of 2 fields. From the centre to the other corner it is the same.',
      solution: 'There are 6 routes from the corner to the centre, and 6 routes from the centre to the other corner. 6 × 6 = <b>36</b>.' },
    { id: 'i', level: 1, type: 'blanks', prompt: 'A group of pupils shares some banana fritters. If each pupil gets <b>3</b>, <b>8</b> are left over. If each pupil gets <b>5</b>, there are <b>4</b> too few. How many pupils are there, and how many fritters?',
      template: '{0} pupils, {1} fritters', blanks: [{ answer: 6, label: 'pupils' }, { answer: 26, label: 'fritters' }],
      hint: 'Giving 2 more to each pupil needs 8 + 4 = 12 more fritters.',
      solution: ['12 ÷ 2 = <b>6</b> pupils.', '6 × 3 + 8 = <b>26</b> fritters. Check: 6 × 5 = 30 = 26 + 4 ✓'] },
  ],
  adult: '<b>About the Challenge Zone:</b> in mixed problems your child must <b>choose</b> the method, and that is the real skill. Encourage the 4 steps: Understand, Plan, Do it, Check. They come from the mathematician George Pólya.<br><b>Curriculum link:</b> brings together the methods of Grade 5 and builds the problem-solving the national curriculum asks for. Most questions are an extra challenge; the ones on remainders and on colouring a ring go furthest.<br><b>Common mistakes:</b> starting to calculate before understanding the question; stopping without a check.<br><b>Tip:</b> if your child is stuck, do not show the method. Ask, "Which topic does this remind you of?" or "Can you try it with smaller numbers?" Stones or maize grains can stand for the pupils and the fritters.',
};

export default { p5CZ: cz };
