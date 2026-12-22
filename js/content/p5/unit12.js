// P5 Unit 12 · Think About the Worst Case — original content, set in Timor-Leste.
import { T, INK, svg } from './draw.js';

// boxes with items listed inside
function boxes(items, { w = 70, label = 'boxes', size = 13 } = {}) {
  let g = ''; items.forEach((it, i) => { const x = 10 + i * (w + 12);
    g += `<path d="M${x} 24 h${w} l-6 56 h-${w - 12}z" fill="#ffe7b8" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/><path d="M${x + 1} 32 h${w - 2}" stroke="#d9a05b" stroke-width="5"/>` + T(x + w / 2, 61, it, { size }); });
  const W = 20 + items.length * (w + 12) - 12;
  return svg(`0 0 ${W} 90`, g, label, `style="max-width:${Math.min(360, W)}px"`);
}
// a flat basket with balls of thread: groups of [how many, colour]
function threads(groups) {
  let g = '', i = 0; const n = groups.reduce((a, [k]) => a + k, 0), W = n * 32 + 40;
  g += `<path d="M6 40 h${W - 12} l-18 44 h-${W - 48}z" fill="#d9a05b" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/><path d="M16 62 h${W - 32}" stroke="#8a5a2c" stroke-width="3" stroke-dasharray="9 6"/>`;
  const all = groups.flatMap(([k, c]) => Array(k).fill(c)), mixed = all.map((_, k) => all[(k * 3) % n]);
  for (const c of mixed) { const x = 36 + i * 32; g += `<circle cx="${x}" cy="31" r="15" fill="${c}" stroke="${INK}" stroke-width="2.2"/><path d="M${x - 12} 27 q12 -10 24 2 M${x - 13} 35 q13 -10 25 3 M${x - 5} 45 q-4 -14 4 -28" fill="none" stroke="${c === '#d7263d' ? '#ffd0c4' : '#9aa0b5'}" stroke-width="1.6"/>`; i++; }
  return svg(`0 0 ${W} 92`, g, 'A basket with 5 red and 5 black balls of thread, mixed up', `style="max-width:${W}px"`);
}
// plates of banana fritters
function plates(counts) {
  let g = ''; const w = 116;
  counts.forEach((n, i) => { const cx = 62 + i * w;
    g += `<ellipse cx="${cx}" cy="52" rx="52" ry="24" fill="#fff" stroke="${INK}" stroke-width="2.6"/><ellipse cx="${cx}" cy="50" rx="40" ry="16" fill="none" stroke="#3fa7d6" stroke-width="2"/>`;
    for (let k = 0; k < n; k++) { const x = cx + (k - (n - 1) / 2) * 25; g += `<ellipse cx="${x}" cy="46" rx="10" ry="16" transform="rotate(14 ${x} 46)" fill="#e09a3a" stroke="${INK}" stroke-width="2.2"/><path d="M${x - 3} 38 q5 6 2 14" fill="none" stroke="#ffd88f" stroke-width="2.2" stroke-linecap="round"/>`; } });
  const W = 8 + counts.length * w;
  return svg(`0 0 ${W} 84`, g, `Three plates with ${counts[0]}, ${counts[1]} and ${counts[2]} banana fritters`, `style="max-width:${W}px"`);
}

/* ===================== Topic 26: Planning for the Worst Case ===================== */
const t26 = {
  id: 'p5t26',
  title: 'Planning for the Worst Case',
  intro: '"At least how many must I take to be <b>sure</b>?" To be sure, imagine that you are as <b>unlucky</b> as possible. Count the worst case, then add one more.',
  skills: ['Worst case', 'Being sure', 'Making "boxes"'],
  explore: {
    setup: 'It is early morning in Lospalos and still dark. Rosa\'s grandmother wants to start weaving. "Bring me two balls of thread of the same colour," she says. In the basket there are <b>5 red</b> and <b>5 black</b> balls, all mixed up, and Rosa cannot see the colours. How many balls must she take out to be <b>sure</b> that two have the same colour?',
    art: () => threads([[5, '#d7263d'], [5, '#333a48']]),
    steps: [
      { who: 'aisyah', mood: 'think', text: 'If I am lucky, 2 balls are enough. But I want to be <b>sure</b>.' },
      { who: 'leo', text: 'Then imagine the unluckiest picks. The first two could be one red and one black. There is no pair yet.' },
      { who: 'chloe', text: 'The third ball must be red or black, so it matches one of the first two. With <b>3 balls</b> you are sure!' },
      { who: 'weiming', text: 'What if she needs two <b>different</b> colours? Worst case: she takes all 5 balls of one colour first. So she needs <b>6</b>.' },
      { who: 'leo', mood: 'think', text: 'Here is the recipe: <b>worst case + 1</b>. Ask, "How badly could it go?" Then take one more.' },
    ],
  },
  keys: [
    { title: 'Be unlucky on purpose', text: 'Imagine that every pick goes as badly as possible.' },
    { title: 'Worst case + 1', text: 'Count the most you could take WITHOUT getting what you want. Then add 1.' },
    { title: 'Make boxes', text: 'Put things into "boxes" so that two things from the same box give what you want, e.g. two numbers that add up to 10.' },
    { title: 'Small groups run out', text: 'If a colour has too few things to reach the target, the unlucky picks use up that whole colour.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Juvinal\'s tin holds many marbles in <b>4</b> colours. He takes marbles without looking. How many must he take to be sure of <b>2</b> marbles of the same colour?',
      template: '{0} marbles', blanks: [{ answer: 5 }],
      hint: 'Worst case: one of each colour first.',
      solution: '4 different colours first (unlucky!). Then the next one must match one of them: 4 + 1 = <b>5</b>.' },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A class uses bottle caps for counting. In a bag there are <b>3</b> red, <b>5</b> green and <b>7</b> blue caps. How many must you take, without looking, to be sure that you have <b>all three</b> colours?',
      template: '{0} caps', blanks: [{ answer: 13 }],
      hint: 'Worst case: you take every cap of the two biggest colours first.',
      solution: '7 blue + 5 green = 12 caps, and still no red one. The next one must be red: <b>13</b>.' },
    { id: 'c', level: 2, type: 'blanks', prompt: 'A basket holds <b>54</b> clothes pegs: 13 red, 13 blue, 13 green, 13 yellow and <b>2</b> plain wooden ones with no colour. How many pegs must Delfina take, without looking, to be sure of <b>4</b> pegs of the same colour?',
      template: '{0} pegs', blanks: [{ answer: 15 }],
      hint: 'Worst case: the 2 wooden pegs, and 3 of every colour.',
      solution: '2 wooden + 3 × 4 = 14 pegs, and still no 4 of the same colour. One more: <b>15</b>.' },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Tia Joaninha makes necklaces. Her jar holds <b>2</b> yellow, <b>4</b> blue, <b>10</b> white and <b>12</b> black beads. How many beads must she take, without looking, to be sure of <b>7</b> beads of the same colour?',
      template: '{0} beads', blanks: [{ answer: 19 }],
      hint: 'There are too few yellow and blue beads to give 7. Worst case: she takes them all, then 6 white and 6 black.',
      solution: '2 + 4 + 6 + 6 = 18 beads, and still no 7 of one colour. The next bead gives 7 white or 7 black: <b>19</b>.' },
    { id: 'e', level: 2, type: 'blanks', prompt: 'You pick different numbers from <b>1 to 9</b>. How many must you pick to be sure that two of them add up to <b>10</b>?',
      art: boxes(['1, 9', '2, 8', '3, 7', '4, 6', '5'], { w: 60, size: 15, label: 'Five boxes: 1 and 9, 2 and 8, 3 and 7, 4 and 6, and 5 alone' }), template: '{0} numbers', blanks: [{ answer: 6 }],
      hint: 'Each box holds numbers that add up to 10. Worst case: one number from each box.',
      solution: ['Boxes: {1, 9}, {2, 8}, {3, 7}, {4, 6}, {5}.', 'Unlucky: one number from each box. That is 5 numbers, e.g. 1, 2, 3, 4, 5.', 'The next number completes a pair, so you must pick <b>6</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A school garden group grows papaya seedlings for <b>20</b> classes. They want to be sure that at least one class gets <b>6 or more</b> seedlings, however they are shared. At least how many seedlings must they grow?',
      template: '{0} seedlings', blanks: [{ answer: 101 }],
      hint: 'Worst case: every class gets 5.',
      solution: 'With 20 × 5 = 100 seedlings, every class could get 5, and no class would get 6. So they need one more: <b>101</b>.' },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Mestre Abílio shares <b>168</b> peanuts among his class at the end-of-year party. However he shares them, some pupil will get at least <b>6</b>. At most how many pupils are in the class?',
      template: '{0} pupils', blanks: [{ answer: 33 }],
      hint: 'With enough pupils, everyone could get 5 or fewer. How many pupils would that need?',
      solution: ['If each pupil gets at most 5, then 33 pupils get at most 33 × 5 = 165 peanuts. That is not enough for 168, so some pupil gets at least 6.', 'With 34 pupils, 34 × 5 = 170, so everyone could get 5 or fewer.', 'So there are at most <b>33</b> pupils.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'From the numbers <b>1 to 20</b>, Rosa wants to pick as many as possible so that <b>no two</b> of her numbers differ by <b>4</b>. What is the most she can pick?',
      template: '{0} numbers', blanks: [{ answer: 12 }],
      hint: 'Make chains in which neighbours differ by 4, such as 1, 5, 9, 13, 17. She cannot pick two neighbours in a chain.',
      solution: ['There are four chains: 1-5-9-13-17, 2-6-10-14-18, 3-7-11-15-19 and 4-8-12-16-20.', 'In a chain of 5 numbers she can pick at most 3: the 1st, 3rd and 5th.', '4 × 3 = <b>12</b> numbers, e.g. 1, 9, 17, 2, 10, 18, 3, 11, 19, 4, 12, 20.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'On sports afternoon, a box holds many red, yellow and blue balls. Each child takes <b>2</b> balls without looking, and the two colours decide the child\'s team. How many children must take balls to be sure that at least <b>4</b> of them are in the same team?',
      template: '{0} children', blanks: [{ answer: 19 }],
      hint: 'List the teams first: red-red, red-yellow, … How many are there?',
      solution: ['The teams: red-red, yellow-yellow, blue-blue, red-yellow, red-blue, yellow-blue. That is 6 teams.', 'Worst case: 3 children in each team, 6 × 3 = 18 children.', 'The next child makes 4 in one team: <b>19</b>.'] },
  ],
  adult: '<b>Curriculum link:</b> extra challenge: this goes beyond what most Grade 5 classes do. It needs only small additions and multiplications, and it builds logical reasoning: how can we be <b>sure</b>?<br><b>Common mistakes:</b> answering with the lucky case; forgetting the "+1"; with groups of different sizes, forgetting that the small groups run out completely.<br><b>Tip:</b> put beans, maize grains and coffee beans in a bag. Take them out one by one without looking, and ask after each one, "Are you sure yet?"',
};

/* ===================== Maths Story 4: The Pigeonhole Principle at Recess ===================== */
const s4 = {
  id: 'p5S4',
  title: 'The Pigeonhole Principle at Recess',
  intro: 'At recess, Tia Lurdes puts <b>8</b> banana fritters onto <b>3</b> plates. Zélia says, "However you do it, one plate will have at least 3!" Is she right?',
  skills: ['Pigeonhole principle', 'Sharing as evenly as possible', 'Division with a remainder'],
  explore: {
    setup: 'Tia Lurdes in the school kitchen has <b>8</b> banana fritters and <b>3</b> plates. Zélia says that <b>however</b> the fritters are placed, some plate gets at least 3. How can she be so sure?',
    art: () => plates([3, 3, 2]),
    steps: [
      { who: 'arjun', mood: 'think', text: 'Tia Lurdes could put 6 on one plate. Then that plate certainly has at least 3.' },
      { who: 'chloe', text: 'Now try to <b>prove me wrong</b>. Spread them out as evenly as you can. 2 on each plate uses 6. There are 2 left over…' },
      { who: 'aisyah', text: 'Those 2 must go somewhere, so some plate gets a third fritter. Zélia is right!' },
      { who: 'leo', text: 'This is called the <b>pigeonhole principle</b>. 8 ÷ 3 = 2 remainder 2, so some plate has at least 2 + 1 = <b>3</b>.' },
      { who: 'leo', mood: 'think', text: 'The German mathematician Peter Dirichlet used this idea nearly 200 years ago. It sounds simple, but it can prove surprising things. There are more people in Timor-Leste than hairs on any head. So two people in Timor-Leste must have exactly the same number of hairs!' },
    ],
  },
  keys: [
    { title: 'Share evenly first', text: 'Divide the number of things by the number of boxes. The quotient is what every box can get.' },
    { title: 'Leftovers push one up', text: 'If there is a remainder, some box gets at least quotient + 1.' },
    { title: 'No remainder', text: 'If it divides exactly, some box has at least the quotient.' },
    { title: 'Find the boxes', text: 'The hard part is to decide what the "boxes" are: months, colours, hand signs…' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'In the evening, <b>17</b> pigeons fly home into <b>5</b> pigeonholes. At least how many pigeons must be in the fullest pigeonhole?',
      template: 'at least {0} pigeons', blanks: [{ answer: 4 }],
      hint: '17 ÷ 5 = 3 remainder 2.',
      solution: '17 ÷ 5 = 3 remainder 2, so some pigeonhole has at least 3 + 1 = <b>4</b>.' },
    { id: 'b', level: 1, type: 'blanks', prompt: 'What is the smallest number of pupils in a group that makes it <b>certain</b> that two of them were born in the same month?',
      template: '{0} pupils', blanks: [{ answer: 13 }],
      hint: 'The months are the boxes.',
      solution: 'With 12 pupils, each could be born in a different month. With <b>13</b>, two must share a month.' },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Some friends play a hand game. Each one shows one of three signs: stone, paper or scissors. At least how many friends are needed to be sure that <b>3</b> of them show the same sign?',
      template: '{0} friends', blanks: [{ answer: 7 }],
      hint: 'There are 3 signs. Worst case: 2 friends for each sign.',
      solution: '3 signs × 2 friends = 6, and still no 3 the same. One more makes it sure: <b>7</b>.' },
    { id: 'd', level: 2, type: 'blanks', prompt: 'After working in the school garden, <b>50</b> pupils line up at <b>4</b> water taps to wash their hands. At least how many pupils are in the longest line?',
      template: 'at least {0} pupils', blanks: [{ answer: 13 }],
      hint: '50 ÷ 4 = 12 remainder 2.',
      solution: '50 ÷ 4 = 12 remainder 2, so the longest line has at least 12 + 1 = <b>13</b> pupils.' },
    { id: 'e', level: 2, type: 'blanks', prompt: 'After a windy night, neighbours pick up <b>100</b> fallen mangoes and share them among <b>15</b> families. However they are shared, some family gets at least how many mangoes?',
      template: '{0} mangoes', blanks: [{ answer: 7 }],
      hint: '100 ÷ 15 = 6 remainder 10.',
      solution: '15 × 6 = 90, with 10 left over. So some family gets at least 6 + 1 = <b>7</b>.' },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A school has <b>1 000</b> pupils. A year has at most 366 days. Think of the birthday that the most pupils share (same day and month). At least how many pupils have that birthday?',
      template: 'at least {0} pupils', blanks: [{ answer: 3 }],
      hint: '1 000 ÷ 366 = 2 remainder …',
      solution: '366 × 2 = 732, and 1 000 − 732 = 268 are left over. So some birthday is shared by at least 2 + 1 = <b>3</b> pupils.' },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Mestra Filomena puts <b>100</b> books on <b>12</b> shelves. Each shelf holds <b>at most 10</b> books. At least how many shelves must have <b>8 or more</b> books?',
      template: 'at least {0} shelves', blanks: [{ answer: 6 }],
      hint: 'Worst case: as many shelves as possible have only 7. The others are full, with 10.',
      solution: ['Start with 7 books on each shelf: 12 × 7 = 84 books. There are 100 − 84 = 16 books left.', 'A shelf with 7 has room for only 3 more. 16 ÷ 3 = 5 remainder 1, so at least 6 shelves must get more than 7.', '6 shelves are also enough: 6 × 3 = 18 places for the 16 books. The answer is <b>6</b>.'] },
    { id: 'h', level: 3, type: 'mcq', prompt: 'Five dots are drawn inside a square with sides of 2 cm. Which sentence must be true?',
      options: ['Some two dots are at most about 1.42 cm apart.', 'All five dots are at least 1 cm apart.', 'Some three dots lie on a straight line.'], answer: 0,
      hint: 'Cut the square into 4 small squares with sides of 1 cm. These are the boxes.',
      solution: ['There are 4 small squares and 5 dots, so some small square has 2 dots.', 'Two dots in a 1 cm square are at most one diagonal apart, and that is about 1.42 cm. So the <b>first</b> sentence must be true.'] },
  ],
  adult: '<b>About this story:</b> the pigeonhole principle is also called the drawer principle. The mathematician Peter Gustav Lejeune Dirichlet used it in the 1800s. The kitchen, the pupils and the numbers on this page are made up.<br><b>Curriculum link:</b> uses division with a remainder; the principle itself is an extra challenge that builds logical reasoning and proof.<br><b>Common mistakes:</b> giving the quotient instead of quotient + 1 when there is a remainder; mixing up "at least" and "at most".<br><b>Tip:</b> give your child 8 stones and 3 plates. Can they place the stones so that no plate has 3?',
};

export default { p5t26: t26, p5S4: s4 };
