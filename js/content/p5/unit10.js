// P5 Unit 10 · Multiplication Principle (colouring maps) — original content, set in Timor-Leste. The maps are invented places.
import { fig, T, INK, svg } from './draw.js';
import { beiro } from '../../art.js';

const PALE = '#fffaf0', SEA = '#cfeef0', LAND = '#eaf5df';
// An invented map: each region is a polygon [label, points, where the label goes]. Neighbours share whole border lines.
// tools/verify/p5/unit9_13.py works out which regions touch from the same points.
function map(regions, { scale = 28, maxw = 330, label, bg = SEA } = {}) {
  const F = fig({ scale, pad: 20, maxw, label });
  regions.forEach(([l, pts, at]) => { F.poly(pts, { fill: PALE, sw: 2.6 }); F.text(at, l, { size: 19 }); });
  return F.render().replace(/(<title>.*?<\/title>)/, `$1<rect width="100%" height="100%" rx="12" fill="${bg}"/>`);
}
const ISLAND = [
  ['A', [[3, 6], [3.3, 4.6], [3.6, 3], [3.1, 1.6], [3.2, 0.4], [1.2, 1], [0.2, 3], [0.9, 4.8]], [1.9, 3.2]],
  ['B', [[3, 6], [5.5, 6.5], [8, 5.6], [9.4, 3.6], [8, 3.4], [6.6, 2.8], [3.6, 3], [3.3, 4.6]], [5.8, 4.6]],
  ['C', [[3.6, 3], [6.6, 2.8], [6.5, 1.5], [7, 0.3], [5, -0.1], [3.2, 0.4], [3.1, 1.6]], [4.9, 1.4]],
  ['D', [[6.6, 2.8], [8, 3.4], [9.4, 3.6], [9, 1.5], [7, 0.3], [6.5, 1.5]], [7.9, 2.1]],
];
const VALLEY = [
  ['A', [[0, 1], [0.4, 4.5], [2.4, 5.4], [2.8, 3.2], [2.3, 1.8], [2.6, 0]], [1.3, 2.6]],
  ['B', [[2.4, 5.4], [4.8, 6], [5, 3], [2.8, 3.2]], [3.8, 4.4]],
  ['C', [[4.8, 6], [7.5, 5.5], [7.2, 3.2], [5, 3]], [6.1, 4.4]],
  ['D', [[7.5, 5.5], [9.7, 4.3], [10, 1.2], [7.3, 0], [7.7, 1.6], [7.2, 3.2]], [8.7, 2.8]],
  ['E', [[2.8, 3.2], [5, 3], [7.2, 3.2], [7.7, 1.6], [7.3, 0], [5, -0.4], [2.6, 0], [2.3, 1.8]], [5, 1.4]],
];
// a tais with n wide stripes and a fringe at both ends
function taisStripes(n) {
  let g = ''; const w = 54, h = 120, W = n * w + 24;
  for (let i = 0; i < n; i++) {
    const x = 12 + i * w;
    for (let k = 0; k < 6; k++) g += `<path d="M${x + 5 + k * 9} 22 v-12 M${x + 5 + k * 9} ${22 + h} v12" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>`;
    g += `<rect x="${x}" y="22" width="${w}" height="${h}" fill="${PALE}" stroke="${INK}" stroke-width="2.6"/>` + T(x + w / 2, 88, 'ABCDEFG'[i], { size: 19 });
  }
  return svg(`0 0 ${W} ${h + 44}`, g, `A tais with ${n} wide stripes side by side, not coloured yet`, `style="max-width:${W}px"`);
}
function boats(n) {
  const gap = 88, W = n * gap + 16; let g = `<rect width="${W}" height="100" rx="12" fill="#ffe7b8"/><path d="M0 30 V12 Q0 0 12 0 H${W - 12} Q${W} 0 ${W} 12 V30 q-${W / 8} 10 -${W / 4} 0 t-${W / 4} 0 t-${W / 4} 0 t-${W / 4} 0z" fill="${SEA}"/>`;
  for (let i = 0; i < n; i++) g += beiro(12 + i * gap, 66, 0.58, '#fffdf6') + T(12 + i * gap + 38, 90, 'ABCDEFG'[i], { size: 17 });
  return svg(`0 0 ${W} 100`, g, `${n} outrigger canoes in a row on the beach, not painted yet`, `style="max-width:${W}px"`);
}
function kite() {
  const c = 95, r = 80, P = [[c, 12], [c + r, 92], [c, 172], [c - r, 92]];
  let g = `<path d="M${c} 172 q22 16 0 32 q-22 14 0 30" fill="none" stroke="${INK}" stroke-width="2.4"/><path d="M${c + 6} 188 l12 -6 v12z M${c - 8} 216 l-12 -6 v12z" fill="#f0523d" stroke="${INK}" stroke-width="1.8"/>`;
  g += `<polygon points="${P.map(p => p.join(',')).join(' ')}" fill="${PALE}" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/><path d="M${c} 12 V172 M${c - r} 92 H${c + r}" stroke="${INK}" stroke-width="2.8"/>`;
  g += T(c + 27, 74, 'A', { size: 18 }) + T(c + 27, 122, 'B', { size: 18 }) + T(c - 27, 122, 'C', { size: 18 }) + T(c - 27, 74, 'D', { size: 18 });
  return svg('0 0 190 242', g, 'A square kite cut by its two diagonals into four triangles A, B, C and D', 'style="max-width:190px"');
}
function frame() {
  let g = `<rect x="10" y="10" width="220" height="150" fill="${PALE}" stroke="${INK}" stroke-width="2.5"/><rect x="40" y="40" width="160" height="90" fill="#fff" stroke="${INK}" stroke-width="2.5"/>`;
  g += `<line x1="10" y1="10" x2="40" y2="40" stroke="${INK}" stroke-width="2"/><line x1="230" y1="10" x2="200" y2="40" stroke="${INK}" stroke-width="2"/><line x1="10" y1="160" x2="40" y2="130" stroke="${INK}" stroke-width="2"/><line x1="230" y1="160" x2="200" y2="130" stroke="${INK}" stroke-width="2"/>`;
  g += T(120, 31, 'A', { size: 16 }) + T(215, 91, 'B', { size: 16 }) + T(120, 151, 'C', { size: 16 }) + T(25, 91, 'D', { size: 16 });
  return svg('0 0 240 170', g, 'A wooden picture frame with four sides: A at the top, B on the right, C at the bottom, D on the left', 'style="max-width:240px"');
}
// a round basket lid: a ring of 4 parts around the centre E
function lid() {
  const c = 90, r1 = 34, r2 = 80, n = 4;
  let g = `<circle cx="${c}" cy="${c}" r="${r2}" fill="${PALE}" stroke="${INK}" stroke-width="2.5"/><circle cx="${c}" cy="${c}" r="${r2 - 6}" fill="none" stroke="#d9a05b" stroke-width="3" stroke-dasharray="7 5"/><circle cx="${c}" cy="${c}" r="${r1}" fill="#fff" stroke="${INK}" stroke-width="2.5"/>`;
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + i * 2 * Math.PI / n - Math.PI / n, m = a + Math.PI / n, rr = (r1 + r2) / 2 - 3;
    g += `<line x1="${(c + r1 * Math.cos(a)).toFixed(1)}" y1="${(c + r1 * Math.sin(a)).toFixed(1)}" x2="${(c + r2 * Math.cos(a)).toFixed(1)}" y2="${(c + r2 * Math.sin(a)).toFixed(1)}" stroke="${INK}" stroke-width="2.5"/>`;
    g += T(c + rr * Math.cos(m), c + rr * Math.sin(m) + 5, 'ABCD'[i], { size: 17 });
  }
  g += T(c, c + 5, 'E', { size: 17 });
  return svg('0 0 180 180', g, 'A round basket lid: a ring of 4 parts A, B, C, D around a centre circle E', 'style="max-width:180px"');
}
function umbrella() {
  const c = 90, r = 80, pts = [];
  for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + i * Math.PI / 3; pts.push([c + r * Math.cos(a), c + r * Math.sin(a)]); }
  let g = `<polygon points="${pts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ')}" fill="${PALE}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`;
  pts.forEach(p => { g += `<line x1="${c}" y1="${c}" x2="${p[0].toFixed(1)}" y2="${p[1].toFixed(1)}" stroke="${INK}" stroke-width="2.4"/><circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4" fill="${INK}"/>`; });
  for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i + 0.5) * Math.PI / 3; g += T(c + 50 * Math.cos(a), c + 50 * Math.sin(a) + 5, 'ABCDEF'[i], { size: 16 }); }
  g += `<circle cx="${c}" cy="${c}" r="5" fill="${INK}"/>`;
  return svg('0 0 180 180', g, 'A market umbrella seen from above: a hexagon made of 6 triangles', 'style="max-width:180px"');
}
function plot() {
  const F = fig({ scale: 58, pad: 12, maxw: 160, label: 'A square vegetable plot with four beds: A and B at the top, D and C below them' });
  for (const [x, y, l] of [[0, 1, 'A'], [1, 1, 'B'], [1, 0, 'C'], [0, 0, 'D']]) F.rect(x, y, 1, 1, { fill: LAND, sw: 2.6 }).text([x + 0.5, y + 0.5], l, { size: 18 });
  return F.render();
}

/* ===================== Topic 24: Colouring Maps ===================== */
const t24 = {
  id: 'p5t24',
  title: 'Colouring Maps',
  intro: 'Colour a map so that neighbouring regions are always different colours. How many ways can you do it? Colour one region at a time, count the choices at each step, and <b>multiply</b>.',
  skills: ['Multiplication principle', 'Order of colouring', 'Splitting into cases'],
  explore: {
    setup: 'Tomás\'s class invents an island for a story and draws its map. The island has four sucos: A, B, C and D. Sucos that share a border must have <b>different</b> colours, so that everyone can see where one ends and the next begins. There are <b>4</b> coloured pencils. In how many ways can the class colour the map?',
    art: () => map(ISLAND, { label: 'Map of an invented island with four sucos. A touches B and C. B touches A, C and D. C touches A, B and D.' }),
    steps: [
      { who: 'arjun', mood: 'think', text: 'Which suco should we colour first?' },
      { who: 'leo', text: 'Start with one that has many neighbours. B touches A, C and D, so B is a good start. C also touches all the others. Let\'s go in the order B, C, A, D.' },
      { who: 'arjun', text: 'B: any of the <b>4</b> colours. C touches B, so <b>3</b> choices are left. A touches both B and C, which are different: <b>2</b> choices.' },
      { who: 'aisyah', text: 'D touches B and C too: <b>2</b> choices. D does not touch A, so D may have the same colour as A!' },
      { who: 'leo', mood: 'think', text: 'Every choice can go with every choice at the next step, so we <b>multiply</b>: 4 × 3 × 2 × 2 = <b>48</b> ways. This is the multiplication principle: when a job is done in steps, multiply the number of choices at each step.' },
    ],
  },
  keys: [
    { title: 'Multiply the steps', text: 'If step 1 has a choices, and step 2 has b choices each time, there are a × b ways.' },
    { title: 'Start with the busiest', text: 'Colour the region with the most neighbours first. It makes the later choices easier to count.' },
    { title: 'Look at the neighbours', text: 'Choices for a region = all the colours − the different colours already used next to it.' },
    { title: 'Split into cases', text: 'If two earlier regions might have the SAME colour or DIFFERENT colours, count each case and add.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Rosa\'s grandmother plans a tais with 3 wide stripes side by side. Stripes next to each other must be different colours. She has thread in <b>4</b> colours. In how many ways can she choose the colours?',
      art: taisStripes(3), template: '{0} ways', blanks: [{ answer: 36 }],
      hint: 'A: 4 choices. B must differ from A. C must differ from B, but it may match A.',
      solution: '4 × 3 × 3 = <b>36</b> ways.' },
    { id: 'b', level: 1, type: 'blanks', prompt: 'She plans another tais with 3 stripes. This time <b>all three</b> stripes must be different colours, and she has thread in <b>5</b> colours. How many ways?',
      art: taisStripes(3), template: '{0} ways', blanks: [{ answer: 60 }],
      hint: 'Now C must differ from both A and B.',
      solution: '5 × 4 × 3 = <b>60</b> ways.' },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Four beiros lie in a row on a beach on Atauro. The owners will paint each one with one of <b>3</b> colours. Beiros next to each other must be different colours. How many ways?',
      art: boats(4), template: '{0} ways', blanks: [{ answer: 24 }],
      hint: 'The first beiro has 3 choices. Each next one only has to differ from the one before it.',
      solution: '3 × 2 × 2 × 2 = <b>24</b> ways.' },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Zélia paints the 4 sides of a wooden frame for a class photo. Sides that meet at a corner must be different colours. She has <b>4</b> colours. How many ways?',
      art: frame(), template: '{0} ways', blanks: [{ answer: 84 }],
      hint: 'A and C do not touch. Split into two cases: A and C have the SAME colour, or DIFFERENT colours.',
      solution: ['A: 4 choices.', 'Case 1, C has the same colour as A: 1 way. Then B and D each avoid one colour: 3 × 3 = 9. Total 4 × 1 × 9 = 36.', 'Case 2, C has a different colour from A: 3 ways. Then B and D each avoid two colours: 2 × 2 = 4. Total 4 × 3 × 4 = 48.', '36 + 48 = <b>84</b> ways.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'João makes a square paper kite. Two thin sticks along the diagonals divide it into 4 triangles. Triangles that share a side must be different colours. He has paper in <b>5</b> colours. How many ways?',
      art: kite(), template: '{0} ways', blanks: [{ answer: 260 }],
      hint: 'A and C do not share a side. Split into two cases: A and C the same, or A and C different.',
      solution: ['A and C the same: 5 choices for their colour. Then B and D each avoid 1 colour: 4 × 4 = 16. 5 × 16 = 80.', 'A and C different: 5 × 4 = 20. Then B and D each avoid 2 colours: 3 × 3 = 9. 20 × 9 = 180.', '80 + 180 = <b>260</b> ways.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Tia Olinda weaves a round basket lid from dyed palm leaf. It has a centre E and a ring of 4 parts A, B, C, D. Parts that share a border must be different colours. She has <b>5</b> colours. How many ways?',
      art: lid(), template: '{0} ways', blanks: [{ answer: 420 }],
      hint: 'Colour E first, because it touches every part. The ring then has only 4 colours left, and it works like the picture frame.',
      solution: ['E: 5 choices. The ring of 4 parts uses the other 4 colours, with neighbours different.', 'The ring works like the frame: 4 × 1 × 9 + 4 × 3 × 4 = 36 + 48 = 84.', '5 × 84 = <b>420</b> ways.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Seen from above, a market umbrella is a hexagon made of 6 triangles of cloth. Neighbouring triangles must be different colours. With <b>3</b> colours, how many ways?',
      art: umbrella(), template: '{0} ways', blanks: [{ answer: 66 }],
      hint: 'First count the ways for a row A, B, C, D, E, F. Then take away the ways where F has the same colour as A, because F also touches A.',
      solution: ['A row of 6 triangles, each different from the one before: 3 × 2 × 2 × 2 × 2 × 2 = 96.', 'Take away the ways where F has the same colour as A. Then F and A act as one triangle, so these are the ways to colour a ring of only 5.', 'Work up from a small ring. Ring of 3: 3 × 2 × 1 = 6. Ring of 4: 24 − 6 = 18. Ring of 5: 48 − 18 = 30.', 'Ring of 6: 96 − 30 = <b>66</b> ways.'] },
    { id: 'h', level: 2, type: 'blanks', prompt: 'The school garden group has a square plot with 4 beds. In each bed they plant one crop: maize, beans or pumpkin. Beds that share a side must have different crops, and <b>all 3</b> crops must be used. How many ways?',
      art: plot(), template: '{0} ways', blanks: [{ answer: 12 }],
      hint: 'Beds at opposite corners do not share a side. Exactly one pair of opposite beds must have the same crop.',
      solution: ['If both pairs of opposite beds match, only 2 crops are used. That is not allowed.', 'So one pair of opposite beds matches. There are 2 choices for which pair, and 3 choices for its crop. The other two beds get the 2 remaining crops, in 2 possible orders.', '2 × 3 × 2 = <b>12</b> ways.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Anita draws a map of an invented valley with five aldeias: A, B, C, D and E. Aldeias that share a border must be different colours. With <b>4</b> colours, how many ways can she colour the map?',
      art: map(VALLEY, { bg: '#bfe0b0', label: 'Map of an invented valley with five aldeias. A, B, C and D stand in a line from left to right, and E lies below them and touches all four.' }), template: '{0} ways', blanks: [{ answer: 96 }],
      hint: 'E touches all the others. Colour it first, then go A, B, C, D.',
      solution: ['E: 4. A touches E: 3. B touches E and A: 2. C touches E and B: 2. D touches E and C: 2.', '4 × 3 × 2 × 2 × 2 = <b>96</b> ways.'] },
  ],
  adult: '<b>Curriculum link:</b> extra challenge: this goes beyond what most Grade 5 classes do. It needs only multiplication of small numbers, and it builds the careful, step-by-step reasoning the national curriculum asks for.<br><b>Common mistakes:</b> multiplying when a region might match an earlier one that it does not touch (you must split into cases); forgetting that the last region in a ring also touches the first.<br><b>Tip:</b> draw a small map on paper and use beans, maize grains and small stones as the colours. Move them to test each way.<br><b>Good to know:</b> mathematicians proved in 1976 that <b>4 colours are always enough</b> for any flat map whose regions are each in one piece (the Four Colour Theorem). It was one of the first proofs to need a computer.',
};

export default { p5t24: t24 };
