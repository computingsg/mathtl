// P2 Unit 2 · Sense of Size — original content, set in Timor-Leste.
// Topics: units of length (cm, m); units of mass (g, kg) with balance puzzles.
import { svg, T, INK } from './draw.js';

// a ruler from 0 to n cm with an object bar of length len cm above it
function ruler(n, len, { label = '', name = '', from = 0 } = {}) {
  const s = Math.min(26, 360 / n), W = n * s + 40;
  let g = `<rect x="5" y="44" width="${n * s + 18}" height="26" rx="3" fill="#ffe9b3" stroke="${INK}" stroke-width="2"/>`;
  for (let i = 0; i <= n; i++) g += `<line x1="${14 + i * s}" y1="44" x2="${14 + i * s}" y2="56" stroke="${INK}" stroke-width="1.6"/>` + T(14 + i * s, 66, i, { size: 11 });
  g += `<rect x="${14 + from * s}" y="14" width="${len * s}" height="20" rx="4" fill="#3fa7d6" stroke="${INK}" stroke-width="2"/>`;
  if (name === 'pencil') g = g.replace(/<rect x="[^"]*" y="14"[^>]*>/, `<path d="M${14 + from * s} 14 h${len * s - 24} l24 10 l-24 10 h${24 - len * s}z" fill="#ffb81c" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><path d="M${14 + (from + len) * s - 8} 20.6 l8 3.4 l-8 3.4z" fill="${INK}"/>`);
  if (name) g += T(14 + (from + len / 2) * s, 29, name, { size: 12, fill: INK });
  return svg(`0 0 ${W} 78`, g, label || `A ruler in centimetres from 0 to ${n}, with an object ${len} cm long`, `style="max-width:${Math.min(W, 420)}px"`);
}
// a balance: left items, right items; tilt: -1 left down, 0 level, 1 right down
// an item is { c: colour, t: text } (a plain ball with a word on it) or { d: (x, y, r) => svg } (a drawn thing, r = its radius)
export function balance(left, right, { tilt = 0, label = '' } = {}) {
  const dy = tilt * 10, W = 300;
  const pan = (cx, cy, items) => {
    let g = `<path d="M${cx - 52} ${cy} h104 l-14 14 h-76 z" fill="#cfd8e6" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`;
    g += `<line x1="${cx}" y1="${cy - 46}" x2="${cx - 44}" y2="${cy}" stroke="${INK}" stroke-width="1.4"/><line x1="${cx}" y1="${cy - 46}" x2="${cx + 44}" y2="${cy}" stroke="${INK}" stroke-width="1.4"/>`;
    const n = items.length, w = Math.min(28, 96 / Math.max(n, 1));
    items.forEach((it, i) => {
      const x = cx - (n * w) / 2 + i * w + w / 2;
      if (it.d) { g += it.d(x, cy, w / 2 - 1); return; }
      g += `<circle cx="${x}" cy="${cy - w / 2}" r="${w / 2 - 1}" fill="${it.c}" stroke="${INK}" stroke-width="1.4"/>` + T(x, cy - w / 2 + 4, it.t || '', { size: Math.min(11, w / 2.4), fill: INK });
    });
    return g;
  };
  let g = `<path d="M150 64 v66 M118 134 h64" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><polygon points="150,58 141,72 159,72" fill="#ffb81c" stroke="${INK}" stroke-width="2"/>`;
  g += `<line x1="58" y1="${64 + dy}" x2="242" y2="${64 - dy}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
  g += pan(58, 64 + dy + 46, left) + pan(242, 64 - dy + 46, right);
  return svg(`0 0 ${W} 140`, g, label, 'style="max-width:300px"');
}
// fruit standing on the pan: x = middle, y = the pan, r = radius of the space it has
const S = `stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"`, leaf = (x, y) => `<path d="M${x} ${y} q2 -7 9 -6 q-2 7 -9 6z" fill="#5ab14a" ${S}/>`;
const FRUIT = {
  orange: { d: (x, y, r) => `<circle cx="${x}" cy="${y - r}" r="${r}" fill="#ff9d2e" ${S}/>${leaf(x, y - 2 * r + 1)}` },
  mango: { d: (x, y, r) => `<path d="M${x - r} ${y - r * .8} q${r * .1} ${-r * 1.3} ${r * 1.2} ${-r * 1.2} q${r * .9} ${r * .2} ${r * .7} ${r * 1.1} q${-r * .2} ${r * .9} ${-r} ${r * .9} q${-r * .9} 0 ${-r * .9} ${-r * .8}z" fill="#ffd23f" ${S}/><path d="M${x + r * .2} ${y - r * 1.8} q${r * .7} ${r * .3} ${r * .5} ${r * .9}" fill="none" stroke="#f0523d" stroke-width="2.4" stroke-linecap="round"/>${leaf(x + 1, y - r * 2)}` },
  papaya: { d: (x, y, r) => `<path d="M${x} ${y - r * 2.7} q${r * .5} 0 ${r * .6} ${r * .7} q${r * 1.4} ${r * 2} ${-r * .6} ${r * 2} q${-r * 2} 0 ${-r * .6} ${-r * 2} q${r * .1} ${-r * .7} ${r * .6} ${-r * .7}z" fill="#ff8f4d" ${S}/><path d="M${x - r * .4} ${y - r * 1.5} q${-r * .4} ${r * .8} ${r * .1} ${r * 1.1}" fill="none" stroke="#5ab14a" stroke-width="3" stroke-linecap="round"/>` },
  avocado: { d: (x, y, r) => `<path d="M${x} ${y - r * 2.1} q${r * .6} 0 ${r * .6} ${r * .7} q${r * .9} ${r * 1.4} ${-r * .6} ${r * 1.4} q${-r * 1.5} 0 ${-r * .6} ${-r * 1.4} q0 ${-r * .7} ${r * .6} ${-r * .7}z" fill="#3f8f3a" ${S}/><path d="M${x - r * .3} ${y - r * 1.2} q${-r * .3} ${r * .5} 0 ${r * .8}" fill="none" stroke="#a7d68c" stroke-width="2" stroke-linecap="round"/>` },
  pineapple: { d: (x, y, r) => `<path d="M${x} ${y - r * 2.1} l${-r * .9} ${-r * .9} l${r * .6} ${r * .1} l${r * .3} ${-r * .9} l${r * .3} ${r * .9} l${r * .6} ${-r * .1}z" fill="#5ab14a" ${S}/><ellipse cx="${x}" cy="${y - r * 1.1}" rx="${r * .85}" ry="${r * 1.1}" fill="#e6b422" ${S}/><path d="M${x - r * .7} ${y - r * 1.5} l${r * 1.2} ${r * 1.2} M${x - r * .3} ${y - r * 2} l${r} ${r} M${x + r * .7} ${y - r * 1.5} l${-r * 1.2} ${r * 1.2} M${x + r * .3} ${y - r * 2} l${-r} ${r}" stroke="#a8741a" stroke-width="1"/>` },
};
const many = (k, n) => Array(n).fill(FRUIT[k]);
const kg = (n, t) => Array(n).fill({ c: '#b9c3d6', t });

// ---------- t02 · Units of length ----------
const t02 = {
  id: 'p2t02',
  title: 'Units of Length',
  intro: 'We measure short things in <b>centimetres</b> (cm) and long things in <b>metres</b> (m). <b>1 m = 100 cm</b>. A finger is about 1 cm wide; a grown-up\'s big step is about 1 m. Always ask: does my answer make sense?',
  skills: ['Choose cm or m', '1 m = 100 cm', 'Check that it makes sense'],
  explore: {
    setup: 'Tomás writes in his exercise book: "My pencil is <b>15 m</b> long and my classroom door is <b>2 cm</b> tall." Zélia laughs. What has Tomás mixed up?',
    art: () => ruler(15, 15, { name: 'pencil', label: 'A pencil lying along a ruler from 0 to 15 centimetres' }),
    steps: [
      { who: 'chloe', mood: 'happy', text: 'A pencil as long as 15 metres? That\'s longer than the big bus to Baucau!' },
      { who: 'leo', mood: 'teach', text: 'A pencil fits on a 15 cm ruler, so it is <b>15 cm</b> long. Centimetres are for short things.' },
      { who: 'arjun', mood: 'think', text: 'And the door is much taller than me. I\'m more than 1 m tall… so the door must be about <b>2 m</b>!' },
      { who: 'leo', mood: 'teach', text: 'Right. <b>1 m = 100 cm</b>, so 2 m = 200 cm. A door is about 200 cm tall, not 2 cm.' },
      { who: 'aisyah', text: 'So Tomás just swapped the units. 15 <b>cm</b> pencil, 2 <b>m</b> door.' },
    ],
  },
  keys: [
    { title: 'cm for short things', text: 'Pencils, books, fingers and coffee leaves are measured in centimetres.' },
    { title: 'm for long things', text: 'Doors, classrooms, boats and football fields are measured in metres.' },
    { title: '1 m = 100 cm', text: 'To change metres to centimetres, multiply by 100: 3 m = 300 cm.' },
    { title: 'Mixed units', text: '2 m 40 cm = 200 cm + 40 cm = 240 cm.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'A big bus drives from Dili to Lospalos. Which length is about right for the <b>height of the bus</b>?',
      options: ['3 cm', '30 cm', '3 m', '30 m'], answer: 2,
      hint: 'A bus is taller than a grown-up, but not as tall as a coconut palm.',
      solution: ['3 cm and 30 cm are far too short.', '30 m is as tall as a very tall coconut palm. A bus is about <b>3 m</b> tall.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Fill in the blanks.',
      template: '4 m = {0} cm &nbsp;&nbsp; 600 cm = {1} m', blanks: [{ answer: 400, label: '4 m in cm' }, { answer: 6, label: '600 cm in m' }],
      hint: '1 m = 100 cm.', solution: ['4 × 100 cm = <b>400 cm</b>.', '600 cm = 6 hundreds of cm = <b>6 m</b>.'] },
    { id: 'c', level: 1, type: 'compare', prompt: 'Compare. Choose &lt;, = or &gt;.',
      pairs: [['1 m', '90 cm', '>'], ['300 cm', '3 m', '='], ['2 m', '250 cm', '<'], ['5 m 5 cm', '550 cm', '<']],
      hint: 'Change the metres into centimetres first.',
      solution: ['1 m = 100 cm &gt; 90 cm', '300 cm = 3 m', '2 m = 200 cm &lt; 250 cm', '5 m 5 cm = 505 cm &lt; 550 cm'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Rosa is <b>1 m 28 cm</b> tall. How tall is she in centimetres?',
      template: '{0} cm', blanks: [{ answer: 128 }],
      hint: '1 m = 100 cm. Add the 28 cm.', solution: ['1 m 28 cm = 100 cm + 28 cm = <b>128 cm</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Four girls will dance at school. Zélia has a ribbon <b>2 m</b> long for their hair. She cuts it into <b>4</b> equal pieces. How long is each piece?',
      template: '{0} cm', blanks: [{ answer: 50 }],
      hint: 'Change 2 m into cm first.', solution: ['2 m = 200 cm.', '200 cm ÷ 4 = <b>50 cm</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Nino needs a long rope to tie up his uncle\'s beiro, a small fishing boat. He joins a <b>1 m 60 cm</b> rope and an <b>80 cm</b> rope end to end. How long is the new rope? (Do not count the knot.)',
      template: '{0} m {1} cm', blanks: [{ answer: 2, label: 'metres' }, { answer: 40, label: 'centimetres' }],
      hint: '60 cm + 80 cm = 140 cm, which is more than 1 m.', solution: ['160 cm + 80 cm = 240 cm.', '240 cm = <b>2 m 40 cm</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A frog hops along the edge of a rice field in Maliana. It jumps <b>30 cm</b> each time. How many jumps does it need to cover <b>3 m</b>?',
      template: '{0} jumps', blanks: [{ answer: 10 }],
      hint: '3 m = 300 cm. How many 30s make 300?', solution: ['3 m = 300 cm.', '300 ÷ 30 = <b>10</b> jumps.'] },
    { id: 'h', level: 3, type: 'mcq', prompt: 'Put these in order from <b>shortest</b> to <b>longest</b>: A = 1 m 9 cm, B = 190 cm, C = 1 m 90 cm, D = 119 cm.',
      options: ['A, D, B, C', 'A, D, B = C', 'D, A, C, B', 'A, B, C, D'], answer: 1,
      hint: 'Change all of them into centimetres.',
      solution: ['A = 109 cm, B = 190 cm, C = 190 cm, D = 119 cm.', 'Shortest to longest: A, D, then B and C are equal: <b>A, D, B = C</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'One step of Tomás is about <b>50 cm</b>. He takes <b>24</b> steps along the side of the school garden. About how long is that side?',
      template: 'about {0} m', blanks: [{ answer: 12 }],
      hint: 'Two steps make 100 cm = 1 m.', solution: ['2 steps = 100 cm = 1 m.', '24 steps = 12 lots of 2 steps = <b>12 m</b>.'] },
  ],
  adult: '<b>Curriculum link:</b> measurement; needs numbers to 1000. It builds problem-solving and the habit of asking "does this make sense?". Questions g, h and i are an extra challenge.<br><b>Common mistakes:</b> writing 2 m 5 cm as 25 cm; choosing a unit without picturing the real object.<br><b>Tip:</b> cut a string 1 m long. Use it to look for things at home that are shorter than, longer than and about the same as 1 m.',
};

// ---------- t03 · Units of mass ----------
const t03 = {
  id: 'p2t03',
  title: 'Units of Mass',
  intro: 'We measure light things in <b>grams</b> (g) and heavy things in <b>kilograms</b> (kg). <b>1 kg = 1000 g</b>. On a balance, the heavier side goes <b>down</b>. If two things balance, they have the same mass, so you can <b>swap</b> one for the other.',
  skills: ['Choose g or kg', '1 kg = 1000 g', 'Swap things that balance'],
  explore: {
    setup: 'At Taibesi market in Dili, Rosa sees a balance on a fruit table. <b>3 oranges</b> balance <b>1 mango</b>, and <b>2 mangoes</b> balance <b>1 papaya</b>. How many oranges would balance the papaya?',
    art: () => balance(many('orange', 3), many('mango', 1), { label: 'A balance with 3 oranges on the left and 1 mango on the right, level' }) + balance(many('mango', 2), many('papaya', 1), { label: 'A balance with 2 mangoes on the left and 1 papaya on the right, level' }),
    steps: [
      { who: 'aisyah', mood: 'think', text: 'There are no oranges next to the papaya. How can I tell?' },
      { who: 'leo', mood: 'teach', text: 'Things that balance have the same mass, so we can <b>swap</b> them. The papaya balances 2 mangoes.' },
      { who: 'weiming', text: 'And each mango balances 3 oranges. So swap each mango for 3 oranges: 3 + 3 = <b>6 oranges</b>!' },
      { who: 'leo', mood: 'teach', text: 'Now the units. Fruit is weighed in <b>grams</b> or <b>kilograms</b>. If one orange is 100 g, the papaya is 6 × 100 g = 600 g.' },
      { who: 'chloe', mood: 'happy', text: 'That\'s less than 1 kg, because <b>1 kg = 1000 g</b>.' },
    ],
  },
  keys: [
    { title: 'g for light things', text: 'A pencil, an egg and an orange are weighed in grams.' },
    { title: 'kg for heavy things', text: 'A sack of rice, a goat and you are weighed in kilograms.' },
    { title: '1 kg = 1000 g', text: '3 kg = 3000 g, and 2 kg 500 g = 2500 g.' },
    { title: 'Swap on a balance', text: 'If A balances B, you can replace A with B anywhere.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Nino carries a small <b>sack of rice</b> home from the kiosk. Which is about its mass?',
      options: ['5 g', '50 g', '5 kg', '500 kg'], answer: 2,
      hint: 'Nino can carry the sack, but it feels heavy.',
      solution: ['5 g and 50 g are lighter than an orange.', '500 kg is as heavy as a very big buffalo. A small sack of rice is about <b>5 kg</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Fill in the blanks.',
      template: '3 kg = {0} g &nbsp;&nbsp; 2 kg 300 g = {1} g', blanks: [{ answer: 3000, label: '3 kg in g' }, { answer: 2300, label: '2 kg 300 g in g' }],
      hint: '1 kg = 1000 g.', solution: ['3 × 1000 g = <b>3000 g</b>.', '2000 g + 300 g = <b>2300 g</b>.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Which is heavier: a big sack holding <b>2 kg</b> of dry leaves or a small bag holding <b>2 kg</b> of salt?',
      options: ['The leaves', 'The salt', 'They have the same mass'], answer: 2,
      hint: 'Read the masses carefully.',
      solution: ['Both are 2 kg, so they have <b>the same mass</b>. The leaves just take up much more space.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'One avocado has a mass of <b>200 g</b>. <b>3</b> avocados balance <b>1</b> pineapple. What is the mass of the pineapple?',
      art: balance(many('avocado', 3), many('pineapple', 1), { label: 'A balance with 3 avocados on the left and 1 pineapple on the right, level' }),
      template: '{0} g', blanks: [{ answer: 600 }],
      hint: 'The pineapple has the same mass as 3 avocados.', solution: ['3 × 200 g = <b>600 g</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A bag of rice has a mass of <b>5 kg</b>. Mother cooks <b>1 kg 200 g</b> of it for a family lunch. How much rice is left?',
      template: '{0} g', blanks: [{ answer: 3800 }],
      hint: 'Change both to grams: 5000 g and 1200 g.', solution: ['5000 g − 1200 g = <b>3800 g</b> (that is 3 kg 800 g).'] },
    { id: 'f', level: 2, type: 'blanks', prompt: '<b>2</b> bananas balance <b>1</b> mango. <b>3</b> mangoes balance <b>1</b> coconut. How many bananas balance the coconut?',
      template: '{0} bananas', blanks: [{ answer: 6 }],
      hint: 'Swap each mango for 2 bananas.', solution: ['Coconut = 3 mangoes.', 'Each mango = 2 bananas, so 3 mangoes = 3 × 2 = <b>6 bananas</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'The balance is level. Each grey weight is <b>1 kg</b>. All the mangoes have the same mass. What is the mass of one mango?',
      art: balance([...many('mango', 4), ...kg(1, '1kg')], kg(3, '1kg'), { label: 'A level balance: 4 mangoes and one 1 kg weight on the left, three 1 kg weights on the right' }),
      template: '{0} g', blanks: [{ answer: 500 }],
      hint: 'Take 1 kg off both sides. What is left?', solution: ['Take one 1 kg weight off each side: 4 mangoes balance 2 kg.', '2 kg = 2000 g, and 2000 g ÷ 4 = <b>500 g</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Anita\'s hens have laid <b>10</b> eggs. She puts them in a box. The box with the eggs has a mass of <b>700 g</b>. The empty box is <b>100 g</b>. All the eggs have the same mass. What is the mass of one egg?',
      template: '{0} g', blanks: [{ answer: 60 }],
      hint: 'Take away the box first.', solution: ['The eggs alone: 700 g − 100 g = 600 g.', 'One egg: 600 g ÷ 10 = <b>60 g</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: '<b>1</b> papaya balances <b>2</b> mangoes. <b>1</b> mango balances <b>1</b> orange and <b>1</b> avocado. <b>1</b> avocado balances <b>2</b> oranges. How many oranges balance the papaya?',
      template: '{0} oranges', blanks: [{ answer: 6 }],
      hint: 'First find how many oranges balance one mango.', solution: ['1 mango = 1 orange + 1 avocado = 1 orange + 2 oranges = 3 oranges.', '1 papaya = 2 mangoes = 2 × 3 = <b>6 oranges</b>.'] },
  ],
  adult: '<b>Curriculum link:</b> measurement; needs numbers in the thousands. The balance puzzles build logical thinking: swapping equal things is the first step towards algebra. Questions g, h and i are an extra challenge.<br><b>Common mistakes:</b> thinking big things are always heavy (a big sack of leaves can be light); writing 2 kg 300 g as 2300 kg or 23 g.<br><b>Tip:</b> tie a tin to each end of a stick and hang the stick up by its middle. Now you have a balance. Try stones, maize and beans. Your child will meet this idea again in "Shapes That Stand for Numbers" (Topic 16).',
};

export default { p2t02: t02, p2t03: t03 };
