// P6 Unit 7 · Use an Equation — original content, set in Timor-Leste.
// Topics: fraction and percentage word problems solved with an equation; Maths in Life: measuring volume with water.
import { frac } from '../../format.js';
import { svg, T, INK } from './draw.js';
import { tais } from '../../art.js';

const F = (a, b) => frac(a, b);

// a bar split into labelled parts (fractions of the whole), for "spent, then spent part of the rest" stories
function partsBar(parts, { top = '', w = 380, label = '' } = {}) {
  const x0 = 10, y = 30, h = 34;
  let g = top ? `<path d="M${x0} 22 V14 H${x0 + w} V22" fill="none" stroke="#4a5670" stroke-width="2"/>` + T(x0 + w / 2, 10, top, { size: 13, fill: '#4a5670' }) : '';
  let x = x0;
  parts.forEach(p => {
    const pw = p.f * w;
    g += `<rect x="${x.toFixed(1)}" y="${y}" width="${pw.toFixed(1)}" height="${h}" fill="${p.color || '#cdeffd'}" stroke="${INK}" stroke-width="2.5"/>`;
    if (p.label) g += T(x + pw / 2, y + h / 2 + 5, p.label, { size: 13 });
    if (p.sub) g += T(x + pw / 2, y + h + 20, p.sub, { size: 12, fill: '#4a5670', weight: 700 });
    x += pw;
  });
  return svg(`0 0 ${w + 20} ${parts.some(p => p.sub) ? 94 : 74}`, g, label || `A bar split into parts: ${parts.map(p => p.label || p.sub || '').join(', ')}`, `style="max-width:${w + 20}px"`);
}
// a folded-out tais on a line, for the opening story
function taisScene() {
  const g = `<rect width="320" height="170" rx="14" fill="#e8f7fb"/><path d="M0 146 h320 v24 h-320z" fill="#cfe3a8"/><path d="M34 150 V24 M286 150 V24" stroke="#8a5a3c" stroke-width="8" stroke-linecap="round"/><path d="M30 34 H290" stroke="${INK}" stroke-width="3"/>`
    + tais(70, 34, 180, 30) + tais(70, 64, 180, 30) + tais(70, 94, 180, 30) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => `<path d="M${74 + i * 15.6} 124 v10" stroke="#d7263d" stroke-width="3" stroke-linecap="round"/>`).join('');
  return svg('0 0 320 170', g, 'A tais, a woven cloth, hanging on a line', 'style="max-width:340px"');
}
// front view of a tank before and after an object goes in
// obj: 'stone' | 'rod' | 'cube'; objH (cm) and objW (cm, front width) for rod/cube
function tanks({ H = 25, d0 = 10, d1 = 12, W = 30, obj = 'stone', objH = 6, objW = 8, s = 7, label = '', notes = ['before', 'after'], overflow = false } = {}) {
  const tw = W * s, th = H * s, pad = 40, gap = 50, base = th + 20;
  let g = '';
  [0, 1].forEach(k => {
    const x = pad + k * (tw + gap), d = k ? d1 : d0;
    g += `<rect x="${x}" y="${base - d * s}" width="${tw}" height="${d * s}" fill="#9fd8f5" opacity=".85"/>`;
    if (k) {
      if (obj === 'stone') g += `<path d="M${x + tw / 2 - 34} ${base} q8 -40 34 -44 q30 0 34 44 z" fill="#8a8f98" stroke="${INK}" stroke-width="2"/>`;
      else { const ow = objW * s, oh = objH * s; g += `<rect x="${x + tw / 2 - ow / 2}" y="${base - oh}" width="${ow}" height="${oh}" fill="${obj === 'rod' ? '#b8b2a7' : '#b39ddb'}" stroke="${INK}" stroke-width="2" opacity=".95"/>`; }
      if (overflow) g += `<path d="M${x + tw} ${base - H * s} q14 6 12 30" fill="none" stroke="#3fa7d6" stroke-width="4" stroke-linecap="round"/>`;
    }
    g += `<path d="M${x} ${base - th} V${base} H${x + tw} V${base - th}" fill="none" stroke="${INK}" stroke-width="3"/>`;
    g += `<line x1="${x - 6}" y1="${base - d * s}" x2="${x + tw + 6}" y2="${base - d * s}" stroke="#1d6fa3" stroke-width="2" stroke-dasharray="5 3"/>`;
    g += k ? T(x + tw + 10, base - d * s + 5, `${d}`, { size: 12, anchor: 'start', fill: '#1d6fa3' }) : T(x - 10, base - d * s + 5, `${d}`, { size: 12, anchor: 'end', fill: '#1d6fa3' });
    g += T(x + tw / 2, base + 18, notes[k], { size: 13 });
  });
  g += `<path d="M${pad + tw + 12} ${base - th / 2} h${gap - 24}" stroke="#f0523d" stroke-width="3" marker-end="url(#ar7)"/>`;
  g = `<defs><marker id="ar7" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#f0523d"/></marker></defs>` + g;
  const Wt = 2 * pad + 2 * tw + gap;
  return svg(`0 0 ${Wt} ${base + 26}`, g, label || `Two tanks seen from the front: water ${d0} cm deep before, ${d1} cm deep after an object is put in`, `style="max-width:${Math.min(Wt, 460)}px"`);
}

// ---------- t20 · Fraction and percentage word problems ----------
const t20 = {
  id: 'p6t20',
  title: 'Fraction and Percentage Word Problems',
  intro: 'Working backwards through "spent a fraction, then a fraction of the rest" can be confusing. Instead, call the unknown amount <b>x</b>, write what the story says as an <b>equation</b>, and solve it going forwards.',
  skills: ['Let the unknown be x', 'Fraction of the remainder', 'Percentage change'],
  explore: {
    setup: 'In Lospalos, Rosa\'s grandmother sells a tais she has woven. She spends ' + F(2, 5) + ' of the money on new thread. Then she spends ' + F(1, 3) + ' of the <b>remaining</b> money on food for the family. She has <b>$24</b> left. How much money did she get for the tais?',
    art: () => taisScene(),
    steps: [
      { who: 'aisyah', mood: 'think', text: 'Working backwards gets messy. Is there a straighter way?' },
      { who: 'leo', mood: 'teach', text: 'Let the money at first be <b>x dollars</b>. Thread: ' + F(2, 5) + 'x. Remaining: ' + F(3, 5) + 'x. Food: ' + F(1, 3) + ' × ' + F(3, 5) + 'x = ' + F(1, 5) + 'x.',
        art: () => partsBar([{ f: 0.4, label: 'thread', color: '#ffd3cc' }, { f: 0.2, label: 'food', color: '#fff4d1' }, { f: 0.4, label: '$24 left', color: '#d8f5e1' }], { top: '$x at first', label: 'A bar for the tais money: two fifths on thread, one fifth on food and two fifths, which is $24, left' }) },
      { who: 'weiming', text: 'Money left = x − ' + F(2, 5) + 'x − ' + F(1, 5) + 'x = ' + F(2, 5) + 'x. The story says that is $24, so ' + F(2, 5) + 'x = 24.' },
      { who: 'leo', mood: 'think', text: 'Solve: x = 24 ÷ ' + F(2, 5) + ' = 24 × ' + F(5, 2) + ' = <b>60</b>. The tais was sold for <b>$60</b>.' },
      { who: 'chloe', mood: 'happy', text: 'Check: thread $24, then $36 left; food ' + F(1, 3) + ' of $36 = $12; left $24 ✓' },
      { who: 'arjun', text: 'Percentages work the same way. Suppose a village lets a reef rest under <b>tara bandu</b> (an agreed rule: no fishing there for a time). Divers then count 360 fish, <b>20% more</b> than before. So 1.2x = 360, and there were x = <b>300</b> fish before.' },
    ],
  },
  keys: [
    { title: 'Let the unknown be x', text: 'Choose x for the amount you don\'t know, usually the amount "at first" or the "whole". Then every other amount can be written using x.' },
    { title: 'Fraction of the remainder', text: 'After spending ' + F(2, 5) + 'x, the remainder is ' + F(3, 5) + 'x. "' + F(1, 3) + ' of the remainder" means ' + F(1, 3) + ' × ' + F(3, 5) + 'x, not ' + F(1, 3) + 'x.' },
    { title: 'Percentage change', text: '20% off → new price is 80% (0.8x). Up by 15% → new amount is 115% (1.15x). Two changes multiply: up 20% then down 20% is 1.2 × 0.8 = 0.96x.' },
    { title: 'Solve, then check', text: 'Divide both sides by the number in front of x. Then put your answer back into the story to check every step.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: F(3, 4) + ' of a number is 27. What is the number?',
      template: '{0}', blanks: [{ answer: 36 }],
      hint: F(3, 4) + 'x = 27. Divide both sides by ' + F(3, 4) + '.',
      solution: ['x = 27 ÷ ' + F(3, 4) + ' = 27 × ' + F(4, 3) + ' = <b>36</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Suppose a sack of damp coffee beans loses <b>25%</b> of its weight as it dries in the sun. Tomás\'s father weighs the dry beans: <b>54 kg</b>. How heavy was the damp coffee?',
      template: '{0} kg', blanks: [{ answer: 72 }],
      hint: 'The dry coffee is 75% of the damp coffee: 0.75x = 54.',
      solution: ['0.75x = 54', 'x = 54 ÷ 0.75 = <b>72 kg</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Nino has read ' + F(3, 8) + ' of a storybook. He has <b>150 pages</b> left to read. How many pages does the book have?',
      template: '{0} pages', blanks: [{ answer: 240 }],
      hint: 'Pages left: ' + F(5, 8) + 'x = 150.',
      solution: [F(5, 8) + 'x = 150', 'x = 150 × ' + F(8, 5) + ' = <b>240</b> pages'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'In a women\'s savings group in Suai, Maria and Olinda have saved <b>$210</b> altogether. Maria\'s savings are ' + F(3, 4) + ' of Olinda\'s. How much has Olinda saved?',
      template: '${0}', blanks: [{ answer: 120 }],
      hint: 'Let Olinda\'s savings be x dollars. Then x + ' + F(3, 4) + 'x = 210.',
      solution: ['x + ' + F(3, 4) + 'x = ' + F(7, 4) + 'x = 210', 'x = 210 × ' + F(4, 7) + ' = <b>$120</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A water tank at a school garden in Aileu is <b>40%</b> full. After the garden group pours in <b>36 L</b>, it is <b>70%</b> full. What is the capacity of the tank?',
      template: '{0} L', blanks: [{ answer: 120 }],
      hint: 'The 36 L filled 70% − 40% of the tank.',
      solution: ['0.7x − 0.4x = 0.3x = 36', 'x = 36 ÷ 0.3 = <b>120 L</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'The price of an electric fan in a shop goes <b>up by 20%</b>. Later it comes <b>down by 20%</b>. Now it costs <b>$48</b>. What was the price at first?',
      template: '${0}', blanks: [{ answer: 50 }],
      hint: 'It is not back to the start! Price now = x × 1.2 × 0.8.',
      solution: ['x × 1.2 × 0.8 = 0.96x = 48', 'x = 48 ÷ 0.96 = <b>$50</b>'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'On Atauro, Tiu João sells his catch of fish. He spends ' + F(1, 4) + ' of the money on fuel for his boat and ' + F(2, 3) + ' of the <b>remainder</b> on a new net. He has <b>$15</b> left. How much money did he get for the fish?',
      art: partsBar([{ f: 0.25, label: 'fuel', color: '#ffd3cc' }, { f: 0.5, label: 'net', color: '#fff4d1' }, { f: 0.25, label: '$15', color: '#d8f5e1' }], { top: '$x at first' }),
      template: '${0}', blanks: [{ answer: 60 }],
      hint: 'Remainder after the fuel: ' + F(3, 4) + 'x. He kept ' + F(1, 3) + ' of that.',
      solution: ['Left = ' + F(1, 3) + ' × ' + F(3, 4) + 'x = ' + F(1, 4) + 'x', F(1, 4) + 'x = 15, so x = <b>$60</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'In the school football club, <b>40%</b> of the members are girls. After <b>10 more girls</b> join, girls make up <b>50%</b> of the club. How many members were there at first?',
      template: '{0} members', blanks: [{ answer: 50 }],
      hint: 'Girls at first: 0.4x. Afterwards: 0.4x + 10 girls out of x + 10 members.',
      solution: ['0.4x + 10 = 0.5 × (x + 10)', '0.4x + 10 = 0.5x + 5', '0.1x = 5, so x = <b>50</b>', 'Check: 20 girls of 50; then 30 of 60 = 50% ✓'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A shop in Dili puts a price of <b>$100</b> on a bicycle. Before Christmas it takes <b>10% off</b> the price, and still makes a <b>25% profit</b> on the cost price (what the shop paid for it). What is the cost price?',
      template: '${0}', blanks: [{ answer: 72 }],
      hint: 'Selling price = $90. A 25% profit means selling price = 1.25 × cost.',
      solution: ['Selling price: 100 × 0.9 = $90', '1.25x = 90', 'x = 90 ÷ 1.25 = <b>$72</b>'] },
  ],
  adult: '<b>Curriculum link:</b> fractions and percentages in everyday problems. The page needs multiplying and dividing fractions, and builds the abstract thinking the national curriculum asks for by the end of siklu 2: first a bar model, then the same story as an equation. The equations are an extra challenge for most Grade 6 classes.<br><b>Common mistakes:</b> taking a fraction of the whole instead of the <i>remainder</i>; thinking +20% then −20% returns to the start; using 25% off as × 0.25 instead of × 0.75.<br><b>Tip:</b> draw the bar model first, then write the equation from the bar. Pupils see that the two methods say the same thing. At home, tell the story with 20 beans: spend 2/5 of them, then 1/3 of what remains, and look at what is left.',
};

// ---------- L4 · Measuring volume with water ----------
const L4 = {
  id: 'p6L4',
  title: 'Measuring Volume with Water',
  intro: 'How do you find the volume of a stone, a mango or a sweet potato? It has no straight sides, so you can\'t just measure its length, width and height. But you can put it in water and measure how much the water <b>rises</b>. This is the <b>displacement</b> method.',
  skills: ['Rise in water level', 'Overflow', 'Objects taller than the water'],
  explore: {
    setup: 'For a science lesson, Tomás has a clear plastic tank with a base of <b>20 cm by 15 cm</b>. The water is <b>10 cm</b> deep. He puts in a smooth stone from the dry river bed near his house. The stone is completely under water, and the water rises to <b>12.4 cm</b>. What is the volume of the stone?',
    art: () => tanks({ H: 16, d0: 10, d1: 12.4, W: 20, s: 9 }),
    steps: [
      { who: 'arjun', mood: 'think', text: 'The stone is a bumpy shape. How can I measure it?' },
      { who: 'leo', mood: 'teach', text: 'When the stone goes in, it pushes water out of the way, so the water level rises. The extra "water" below the new level is really the stone. <b>Volume of stone = volume of the rise.</b>' },
      { who: 'aisyah', text: 'The rise is 12.4 − 10 = 2.4 cm. Volume = 20 × 15 × 2.4 = <b>720 cm³</b>.' },
      { who: 'weiming', mood: 'think', text: 'What if the object is <b>taller</b> than the water, like a tall stone block standing up? Part of it stays dry.' },
      { who: 'leo', mood: 'think', text: 'Use an equation! A tank with base 500 cm² has water 8 cm deep. A stone block 15 cm tall with base area <b>x</b> cm² stands upright, and the water rises to 10 cm. The water itself hasn\'t changed, only the space it fills: 500 × 8 = (500 − x) × 10.',
        art: () => tanks({ H: 18, d0: 8, d1: 10, W: 25, obj: 'rod', objH: 15, objW: 10, s: 7, label: 'Two tanks seen from the front: water 8 cm deep before; after a 15 cm tall stone block stands in it, the water is 10 cm deep and the top of the block sticks out' }) },
      { who: 'chloe', mood: 'happy', text: '4000 = 5000 − 10x, so 10x = 1000 and x = 100. The block\'s volume is 100 × 15 = <b>1500 cm³</b>.' },
    ],
  },
  keys: [
    { title: 'Rise in level', text: 'Object completely under water, no overflow: volume of object = base area of tank × rise in water level.' },
    { title: 'Overflow', text: 'If the tank was full, volume of object = volume of water that spills out (1 mL = 1 cm³). Or measure the drop in level after taking the object out.' },
    { title: 'Taller than the water', text: 'The amount of water stays the same. Water volume = (tank base area − object base area) × new depth. Solve the equation.' },
    { title: 'Check it is covered', text: 'Before using "rise × base", check the new water level is above the top of the object. If not, use the method for taller objects.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A tank has a base <b>30 cm by 20 cm</b>. A stone is put in and the water rises by <b>2 cm</b>. What is the volume of the stone?',
      art: tanks({ H: 14, d0: 9, d1: 11, W: 30, s: 7 }),
      template: '{0} cm³', blanks: [{ answer: 1200 }],
      hint: 'Volume = base area × rise.',
      solution: ['30 × 20 × 2 = <b>1200 cm³</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A container is filled to the brim with water. Zélia pushes a mango down with a thin stick until it is completely under water, and <b>350 mL</b> of water spills out. What is the volume of the mango?',
      template: '{0} cm³', blanks: [{ answer: 350 }],
      hint: '1 mL = 1 cm³.',
      solution: ['The water that spills out takes up the same space as the mango.', 'Volume = <b>350 cm³</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'A tank with base <b>40 cm by 25 cm</b> has a stone at the bottom. The water is <b>18 cm</b> deep. When the stone is taken out, the water drops to <b>16.5 cm</b>. Find the volume of the stone.',
      template: '{0} cm³', blanks: [{ answer: 1500 }],
      hint: 'The drop is 1.5 cm.',
      solution: ['40 × 25 × 1.5 = <b>1500 cm³</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A solid metal cube of edge <b>6 cm</b> is put into a tank with base <b>20 cm by 18 cm</b>. It is completely covered by water and nothing spills. By how much does the water level rise?',
      template: '{0} cm', blanks: [{ answer: 0.6 }],
      hint: 'Rise = volume of cube ÷ base area of tank.',
      solution: ['Cube: 6 × 6 × 6 = 216 cm³', 'Base: 20 × 18 = 360 cm²', 'Rise: 216 ÷ 360 = <b>0.6 cm</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Nino\'s father ties metal weights to his fishing net to make it sink. Nino drops <b>5</b> weights, all the same, into a tank with base <b>15 cm by 10 cm</b>. The water covers them and rises by <b>0.8 cm</b>. What is the volume of <b>one</b> weight?',
      template: '{0} cm³', blanks: [{ answer: 24 }],
      hint: 'Find the volume of all 5 first.',
      solution: ['All 5: 15 × 10 × 0.8 = 120 cm³', 'One weight: 120 ÷ 5 = <b>24 cm³</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A tank <b>30 cm long, 20 cm wide and 25 cm high</b> has water <b>22 cm</b> deep. A rock of volume <b>2400 cm³</b> is put in and is completely covered. How much water spills out?',
      art: tanks({ H: 25, d0: 22, d1: 25, W: 30, s: 6, overflow: true, label: 'Two tanks seen from the front: water 22 cm deep in a 25 cm tall tank; after a rock goes in the tank is full and water spills over' }),
      template: '{0} mL', blanks: [{ answer: 600 }],
      hint: 'Only 3 cm of space is left above the water.',
      solution: ['Space above the water: 30 × 20 × 3 = 1800 cm³', 'The rock needs 2400 cm³, so 2400 − 1800 = 600 cm³ spills out', '600 cm³ = <b>600 mL</b>'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'A jug in the shape of a cylinder has a radius of <b>5 cm</b>. When a small sweet potato is put in, it sinks under the water and the water rises by <b>2 cm</b>. What is the volume of the sweet potato? Take π = 3.14.',
      template: '{0} cm³', blanks: [{ answer: 157 }],
      hint: 'The base of the jug is a circle: π × r × r.',
      solution: ['Base area: 3.14 × 5 × 5 = 78.5 cm²', 'Volume: 78.5 × 2 = <b>157 cm³</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A tank has a base area of <b>600 cm²</b> and water <b>10 cm</b> deep. A concrete post with base area <b>100 cm²</b> and height <b>30 cm</b> is stood upright in the tank. How deep is the water now?',
      art: tanks({ H: 32, d0: 10, d1: 12, W: 24, obj: 'rod', objH: 30, objW: 10, s: 5, label: 'Two tanks seen from the front: water 10 cm deep before; after a tall post stands upright in it, the water is deeper and the post sticks out' }),
      template: '{0} cm', blanks: [{ answer: 12 }],
      hint: 'The amount of water is the same, but it now fills only 600 − 100 = 500 cm² of the base.',
      solution: ['Water: 600 × 10 = 6000 cm³', 'New depth: 6000 ÷ (600 − 100) = <b>12 cm</b>', 'The post is 30 cm tall, so it does stick out ✓'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A tank has a base <b>30 cm by 20 cm</b> and water <b>12 cm</b> deep. A solid stone cube of edge <b>15 cm</b> is placed on the bottom. How deep is the water now?',
      template: '{0} cm', blanks: [{ answer: 17.625 }],
      hint: 'First guess: the cube is taller than the water, so try the "taller object" method. Then check whether the new depth is really below the top of the cube!',
      solution: ['Try "taller object": 600 × 12 = (600 − 225) × h gives h = 19.2 cm. But that is <b>higher</b> than the 15 cm cube, so the cube is completely covered. That method doesn\'t apply.', 'Use the rise instead: 15 × 15 × 15 = 3375 cm³; rise = 3375 ÷ 600 = 5.625 cm', 'New depth: 12 + 5.625 = <b>17.625 cm</b> (above 15 cm ✓)'] },
  ],
  adult: '<b>Curriculum link:</b> measurement. The page needs the volume of a cuboid and the link 1 mL = 1 cm³, and builds practical problem-solving. Question (g) also uses the area of a circle. The "taller object" case needs a simple equation and is an extra challenge, beyond what most Grade 6 classes do.<br><b>Where the idea comes from:</b> the story of Archimedes and the king\'s crown is the classic tale of measuring volume by displacement.<br><b>Common mistakes:</b> using the total water depth instead of the rise; forgetting to convert mL and cm³ (they are equal); using "base × rise" when the object sticks out of the water.<br><b>Tip:</b> try it at home with a bottle cut in half, water and a few stones. Mark the water level before and after with a pen, then pour in water from a marked bottle or cup to see how many mL fill the gap.',
};

export default { p6t20: t20, p6L4: L4 };
