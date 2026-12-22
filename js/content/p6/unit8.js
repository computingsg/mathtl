// P6 Unit 8 · Think About the Extremes — original content, set in Timor-Leste.
// Topic: biggest and smallest (fixed sum → product largest when close; fixed product → sum smallest when close).
import { svg, T, INK } from './draw.js';
import { kid, tree, cloud } from '../../art.js';

// a goat, about 78 wide and 62 tall; origin: bottom left on the ground
const goat = (x, y, s = 1, col = '#fff') => `<g transform="translate(${x} ${y}) scale(${s})" stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
  <path d="M14 -20 v18 M24 -20 v18 M44 -20 v18 M54 -20 v18" stroke-width="8"/><path d="M14 -20 v17 M24 -20 v17 M44 -20 v17 M54 -20 v17" stroke="${col}" stroke-width="3.5"/>
  <path d="M10 -40 q-10 -4 -8 -13" fill="none" stroke-width="5"/><path d="M8 -38 q0 -8 12 -8 h28 l10 -10 q4 -6 12 -4 l10 8 q3 5 -3 8 h-9 q-4 18 -12 22 h-36 q-12 -2 -12 -16z" fill="${col}"/>
  <path d="M64 -60 q-2 -12 -12 -14 M69 -60 q0 -12 -9 -17" fill="none" stroke-width="4"/><path d="M60 -57 q-9 0 -10 7 q6 3 11 -2z" fill="${col}" stroke-width="2.4"/><path d="M72 -43 l1 9 l4 -9" fill="${INK}" stroke-width="2"/><circle cx="69" cy="-52" r="1.8" fill="${INK}" stroke="none"/></g>`;
// one bamboo fence panel, 60 wide and 46 tall; origin: bottom left
const panel = (x, y) => `<g stroke="${INK}" stroke-width="2.2" stroke-linejoin="round">${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${x + 2 + i * 10}" y="${y - 46 + (i % 2) * 4}" width="6" height="${46 - (i % 2) * 4}" rx="2" fill="#e0b85c"/>`).join('')}<rect x="${x}" y="${y - 36}" width="60" height="5" rx="2" fill="#b8822f"/><rect x="${x}" y="${y - 16}" width="60" height="5" rx="2" fill="#b8822f"/></g>`;

const penScene = () => {
  let g = `<rect width="420" height="250" rx="14" fill="#c5e9ec"/><path d="M0 150 L70 70 L140 130 L220 50 L320 130 L380 90 L420 120 V200 H0z" fill="#2e7d5b"/><path d="M0 160 q105 -24 210 0 t210 0 V236 q0 14 -14 14 H14 q-14 0 -14 -14z" fill="#8fcf74"/>`;
  g += cloud(300, 40, .7) + tree(388, 182, .8);
  g += goat(132, 184, 1) + goat(232, 188, .8, '#b98a5a');
  g += [118, 178, 238].map(x => panel(x, 212)).join('');
  g += kid('arjun', { x: 58, y: 112, s: .95, pose: 'think', mood: 'think' });
  g += `<path d="M178 224 h60 M178 219 v10 M238 219 v10" stroke="${INK}" stroke-width="2.5"/>` + T(208, 243, '1 m', { size: 15 }) + T(352, 226, '36 × 1 m', { size: 20, font: 'Lilita One, sans-serif' });
  return svg('0 0 420 250', g, 'Tomás looks at two goats behind three bamboo fence panels. Each panel is 1 m long, and there are 36 panels in all.', 'style="max-width:440px"');
};

// rectangles with the same perimeter (or area), drawn to scale, with a post at every metre of the fence
function rects(list, { s = 9, label = '', note = r => `${r[0] * r[1]} m²`, min = 0 } = {}) {
  let x = 10, g = '';
  const H = Math.max(...list.map(r => r[1])) * s + 58;
  list.forEach(r => {
    const w = r[0] * s, h = r[1] * s, y = H - 46 - h, cell = Math.max(w, min), x0 = x + (cell - w) / 2;
    g += `<rect x="${x0}" y="${y}" width="${w}" height="${h}" fill="#d8f5e1" stroke="#b8822f" stroke-width="2.5"/>`;
    const posts = [];
    for (let i = 0; i <= r[0]; i++) posts.push([i, 0], [i, r[1]]);
    for (let j = 1; j < r[1]; j++) posts.push([0, j], [r[0], j]);
    g += posts.map(([a, b]) => `<circle cx="${x0 + a * s}" cy="${y + b * s}" r="1.9" fill="${INK}"/>`).join('');
    g += T(x + cell / 2, H - 24, `${r[0]} × ${r[1]}`, { size: 13 }) + T(x + cell / 2, H - 6, note(r), { size: 13, fill: '#1f6f43' });
    x += cell + 22;
  });
  return svg(`0 0 ${x - 12} ${H}`, g, label, `style="max-width:${Math.min(x * 1.2, 480)}px"`);
}

const t21 = {
  id: 'p6t21',
  title: 'Biggest and Smallest',
  intro: 'What is the biggest pen you can build with a fixed length of fence? Which split of a number gives the largest product? Look at the <b>extremes</b>. When two numbers have a fixed <b>sum</b>, their product is biggest when they are <b>as close as possible</b>. When two numbers have a fixed <b>product</b>, their sum is smallest when they are close and biggest when they are far apart.',
  skills: ['Fixed sum, biggest product', 'Fixed product, smallest sum', 'Arranging digits'],
  explore: {
    setup: 'Tomás\'s uncle, Tiu Mariano, keeps goats in the hills of Ermera. He has made <b>36</b> bamboo fence panels. Each panel is <b>1 m</b> long and cannot be cut. He will use them all to build a pen in the shape of a <b>rectangle</b>. Which rectangle gives the goats the <b>most</b> space?',
    art: penScene,
    steps: [
      { who: 'arjun', mood: 'think', text: 'There are 36 panels, so the perimeter is 36 m. That means length + width = 18 m. Let\'s try some.' },
      { who: 'aisyah', text: '17 × 1 = 17 m². 14 × 4 = 56 m². 12 × 6 = 72 m². 10 × 8 = 80 m². 9 × 9 = <b>81 m²</b>!',
        art: () => rects([[17, 1], [14, 4], [12, 6], [9, 9]], { s: 8, label: 'Four goat pens with perimeter 36 m: 17 by 1, 14 by 4, 12 by 6 and 9 by 9, drawn to scale; the square has the largest area' }) },
      { who: 'leo', mood: 'teach', text: 'See the pattern? Length + width stays 18. The <b>closer</b> the two numbers, the <b>bigger</b> the product. Equal numbers (a square) give the biggest of all.' },
      { who: 'weiming', mood: 'think', text: 'What about the other way round? Tia Olinda wants a rectangular vegetable plot of <b>exactly 36 m²</b>. She must fence it to keep the goats out, and she wants to use the <b>least</b> fence.' },
      { who: 'leo', mood: 'think', text: 'Now the <b>product</b> is fixed. 36 × 1 needs 74 m of fence. 9 × 4 needs 26 m. 6 × 6 needs only <b>24 m</b>. Close numbers give the smallest sum, and far-apart numbers give the biggest.',
        art: () => rects([[36, 1], [9, 4], [6, 6]], { s: 6, min: 74, note: r => `fence: ${2 * (r[0] + r[1])} m`, label: 'Three vegetable plots with area 36 square metres, drawn to scale: 36 by 1 needs 74 m of fence, 9 by 4 needs 26 m and 6 by 6 needs 24 m' }) },
      { who: 'chloe', mood: 'happy', text: 'So: <b>sum fixed → product biggest when close</b>. <b>Product fixed → sum smallest when close, biggest when far apart</b>.' },
    ],
  },
  keys: [
    { title: 'Sum fixed', text: 'Two numbers with the same sum: the closer they are, the bigger their product. 10 + 10 and 15 + 5 both make 20, but 10 × 10 = 100 and 15 × 5 = 75.' },
    { title: 'Product fixed', text: 'Two numbers with the same product: the closer they are, the smaller their sum. The furthest apart (1 × the number) gives the biggest sum.' },
    { title: 'Arranging digits', text: 'For the biggest product of two numbers, put the biggest digits in the highest places, then keep the two numbers as close as possible. For the smallest product, put the smallest digits in the highest places and keep the numbers far apart.' },
    { title: 'Push to the edge', text: 'To make one number as big as possible, make all the others as small as they are allowed to be. To make it as small as possible, make the others as big as you can.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Two whole numbers add up to <b>20</b>. What is the <b>largest</b> possible product?',
      template: '{0}', blanks: [{ answer: 100 }],
      hint: 'Make the two numbers as close as possible.',
      solution: ['10 + 10 = 20 and 10 × 10 = <b>100</b>', '(Compare 11 × 9 = 99, 12 × 8 = 96.)'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Rosa ties a string into a loop <b>40 cm</b> long. She stretches the loop round four nails to make a <b>rectangle</b>. The sides are whole numbers of cm. What are the <b>largest</b> and the <b>smallest</b> areas she can make?',
      template: 'Largest: {0} cm² &nbsp;&nbsp; Smallest: {1} cm²', blanks: [{ answer: 100, label: 'largest area' }, { answer: 19, label: 'smallest area' }],
      hint: 'The perimeter is 40 cm, so length + width = 20. Closest: 10 and 10. Furthest apart: 19 and 1.',
      solution: ['Largest: 10 × 10 = <b>100 cm²</b>', 'Smallest: 19 × 1 = <b>19 cm²</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Five fishers from Atauro catch <b>30</b> big fish altogether. Each of them catches <b>at least 1</b>, and <b>no two</b> catch the same number. What is the <b>largest</b> number of fish that one fisher can have caught?',
      template: '{0} fish', blanks: [{ answer: 20 }],
      hint: 'Make the other four numbers as small as possible.',
      solution: ['Smallest four different numbers: 1 + 2 + 3 + 4 = 10', 'The best catch: 30 − 10 = <b>20</b> fish'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Two whole numbers multiply to give <b>840</b>. What is the <b>largest</b> possible sum, and the <b>smallest</b> possible sum?',
      template: 'Largest sum: {0} &nbsp;&nbsp; Smallest sum: {1}', blanks: [{ answer: 841, label: 'largest sum' }, { answer: 58, label: 'smallest sum' }],
      hint: 'Largest: as far apart as possible. Smallest: find the factor pair closest together (29 × 29 = 841, so look near 29).',
      solution: ['Largest: 1 × 840, sum <b>841</b>', 'Closest pair: 28 × 30 = 840, sum <b>58</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Nino keeps his marbles in a cloth bag: <b>5</b> red, <b>7</b> blue and <b>9</b> green. Without looking, what is the <b>least</b> number he must take out to be sure of getting <b>3</b> of the same colour?',
      template: '{0} marbles', blanks: [{ answer: 7 }],
      hint: 'Think of the worst case: as many marbles as possible without 3 of any colour.',
      solution: ['Worst case: 2 red, 2 blue, 2 green = 6 marbles, and still no 3 of the same colour.', 'The next marble must make 3 of some colour: <b>7</b> marbles.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: '<b>Six</b> friends pick mangoes. Each friend picks a <b>different</b> number, and the average is <b>10</b> mangoes. Look at the friend who picks the <b>most</b>. What is the <b>smallest</b> number of mangoes that this friend can have?',
      template: '{0} mangoes', blanks: [{ answer: 13 }],
      hint: 'The total is 60. Keep all six numbers as close together as possible.',
      solution: ['Total: 6 × 10 = 60.', 'If the biggest number were 12, the most the six could add to is 7 + 8 + 9 + 10 + 11 + 12 = 57, too small.', 'With 13 it works, e.g. 5 + 9 + 10 + 11 + 12 + 13 = 60. Answer: <b>13</b>'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Use each of the digits <b>1, 3, 4, 6, 8, 9</b> once to make two 3-digit numbers. What is the <b>largest</b> possible product?',
      template: '{0}', blanks: [{ answer: 812083 }],
      hint: 'Put 9 and 8 in the hundreds places, 6 and 4 in the tens, 3 and 1 in the ones. Then keep the two numbers as close as possible.',
      solution: ['Hundreds: 9 and 8. To keep the numbers close, give the bigger tens digit to the number with the smaller hundreds digit: 94_ and 86_.', 'Do the same with the ones: 941 and 863.', '941 × 863 = <b>812,083</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Lurdes makes a paper lantern in the shape of a <b>cuboid</b>. The frame has one thin bamboo stick along each of the <b>12 edges</b>. The volume must be <b>2520 cm³</b>, and the length, width and height are whole numbers of cm. What is the <b>smallest</b> possible total length of bamboo?',
      template: '{0} cm', blanks: [{ answer: 164 }],
      hint: 'The total length of the edges is 4 × (length + width + height). Keep the three numbers close: 13 × 13 × 13 is about 2200.',
      solution: ['2520 = 12 × 14 × 15 (three factors very close together)', 'Length + width + height = 41', 'Total length of bamboo: 4 × 41 = <b>164 cm</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Split <b>10</b> into whole-number parts (any number of parts) so that the <b>product</b> of the parts is as big as possible. What is that product?',
      template: '{0}', blanks: [{ answer: 36 }],
      hint: 'A part of 1 never helps. A part of 4 or more can be split into 2 + 2 or 2 + 3, and so on, without making the product smaller. So use lots of 3s.',
      solution: ['Try: 5 × 5 = 25; 2 × 2 × 2 × 2 × 2 = 32; 3 × 3 × 4 = 36; 3 × 3 × 2 × 2 = 36.', 'Largest product: <b>36</b> (using 3 + 3 + 4 or 3 + 3 + 2 + 2)'] },
  ],
  adult: '<b>Curriculum link:</b> Extra challenge: goes beyond what most Grade 6 classes do. It needs factors, perimeter and area, the volume of a cuboid and the average. It builds the harder problem-solving and the forming of hypotheses that the national curriculum asks for by the end of siklu 2. The "close numbers" idea is a first taste of finding the best choice, which pupils meet again in secondary school. Question e uses worst-case thinking.<br><b>Common mistakes:</b> checking only a few cases instead of seeing the pattern; in digit problems, forgetting to keep the two numbers close after placing the big digits; in "be sure" questions, using the lucky case instead of the worst one.<br><b>Tip:</b> tie a string into a loop and stretch it round four stones or fingers to make rectangles. The string never changes, but the space inside does. Fill each shape with maize grains and compare. Then write a table and watch the products rise and fall.',
};

export default { p6t21: t21 };
