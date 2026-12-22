// P2 (Grade 2) Unit 5 · Shape Sense — original content, set in Timor-Leste.
// Topics: perimeter and area on a grid; adding and taking away cubes; moving cubes;
// Maths in Life: a big ring through a small hole (folding and cutting paper).
import { svg, T, INK } from './draw.js';

// cells: list of [col,row] unit squares on a grid of w × h; draws grid, shades the shape, outlines its boundary
export function gridShape(cells, w, h, { label = '', s = 26, half = [], fill = '#ffd27a' } = {}) {
  const set = new Set(cells.map(c => c.join(',')));
  const W = w * s + 16, H = h * s + 16;
  let g = '';
  for (const [c, r] of cells) g += `<rect x="${8 + c * s}" y="${8 + r * s}" width="${s}" height="${s}" fill="${fill}"/>`;
  for (let i = 0; i <= w; i++) g += `<line x1="${8 + i * s}" y1="8" x2="${8 + i * s}" y2="${8 + h * s}" stroke="#a3b0c6" stroke-width="1"/>`;
  for (let j = 0; j <= h; j++) g += `<line x1="8" y1="${8 + j * s}" x2="${8 + w * s}" y2="${8 + j * s}" stroke="#a3b0c6" stroke-width="1"/>`;
  for (const [c, r, corner] of half) {
    const x = 8 + c * s, y = 8 + r * s, P = { tl: `${x},${y} ${x + s},${y} ${x},${y + s}`, tr: `${x},${y} ${x + s},${y} ${x + s},${y + s}`, bl: `${x},${y} ${x},${y + s} ${x + s},${y + s}`, br: `${x + s},${y} ${x + s},${y + s} ${x},${y + s}` }[corner];
    g += `<polygon points="${P}" fill="${fill}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`;
  }
  const edge = (x1, y1, x2, y2) => `<line x1="${8 + x1 * s}" y1="${8 + y1 * s}" x2="${8 + x2 * s}" y2="${8 + y2 * s}" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`;
  for (const [c, r] of cells) {
    if (!set.has(`${c},${r - 1}`)) g += edge(c, r, c + 1, r);
    if (!set.has(`${c},${r + 1}`)) g += edge(c, r + 1, c + 1, r + 1);
    if (!set.has(`${c - 1},${r}`)) g += edge(c, r, c, r + 1);
    if (!set.has(`${c + 1},${r}`)) g += edge(c + 1, r, c + 1, r + 1);
  }
  return svg(`0 0 ${W} ${H}`, g, label, `style="max-width:${Math.min(W, 340)}px"`);
}
// cubes from a height map: rows[0] is the back row and column 0 is the left. Keep heights falling towards the
// front and the right so that no cube is hidden.
export const towers = rows => rows.flatMap((row, r) => row.flatMap((hgt, c) => Array.from({ length: hgt }, (_, z) => [c, rows.length - 1 - r, z])));
// a 1-deep wall of cubes from column heights (left to right)
export const wall = hs => hs.flatMap((hgt, x) => Array.from({ length: hgt }, (_, z) => [x, 0, z]));
// oblique drawing: x to the right, y going back (up and to the right), z up. Shows front, top and right faces.
export function isoCubes(cubes, { s = 34, label = 'cubes', maxw = 300 } = {}) {
  const set = new Set(cubes.map(c => c.join(',')));
  const has = (x, y, z) => set.has([x, y, z].join(','));
  const d = s * 0.5, P = (x, y, z) => [x * s + y * d, -(z * s + y * d)];
  const order = [...cubes].sort((a, b) => (b[1] - a[1]) || (a[2] - b[2]) || (a[0] - b[0]));
  let g = '', minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  const pts = arr => arr.map(p => { minX = Math.min(minX, p[0]); maxX = Math.max(maxX, p[0]); minY = Math.min(minY, p[1]); maxY = Math.max(maxY, p[1]); return p.map(v => v.toFixed(1)).join(','); }).join(' ');
  const face = (ps, c) => `<polygon points="${pts(ps)}" fill="${c}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>`;
  for (const [x, y, z] of order) {
    const c = (a, b, e) => P(x + a, y + b, z + e);
    if (!has(x, y - 1, z)) g += face([c(0, 0, 0), c(1, 0, 0), c(1, 0, 1), c(0, 0, 1)], '#ffd27a');
    if (!has(x, y, z + 1)) g += face([c(0, 0, 1), c(1, 0, 1), c(1, 1, 1), c(0, 1, 1)], '#ffe9b3');
    if (!has(x + 1, y, z)) g += face([c(1, 0, 0), c(1, 1, 0), c(1, 1, 1), c(1, 0, 1)], '#ffb347');
  }
  const pad = 6;
  return svg(`${(minX - pad).toFixed(0)} ${(minY - pad).toFixed(0)} ${(maxX - minX + 2 * pad).toFixed(0)} ${(maxY - minY + 2 * pad).toFixed(0)}`, g, label, `style="max-width:${maxw}px"`);
}
// folded-paper icons: steps of folding with a cut shape
function folds(n, { label = '' } = {}) {
  let g = '', x = 8;
  for (let k = 0; k <= n; k++) {
    const w = 80 / 2 ** Math.floor((k + 1) / 2), h = 80 / 2 ** Math.floor(k / 2);
    g += `<rect x="${x}" y="${8 + (80 - h)}" width="${w}" height="${h}" fill="#fff4d1" stroke="${INK}" stroke-width="2"/>`;
    if (k < n) g += `<path d="M${x + w + 6} 60 h18 m-6 -5 l6 5 l-6 5" fill="none" stroke="#f0523d" stroke-width="2.4" stroke-linecap="round"/>`;
    x += w + 32;
  }
  return svg(`0 0 ${x} 96`, g, label || `A sheet of paper folded in half ${n} times`, `style="max-width:${Math.min(x, 420)}px"`);
}

// a sheet of paper with a square hole, next to a bangle that is wider than the hole
function holeAndRing({ label = '' } = {}) {
  return svg('0 0 300 150', `<rect x="10" y="10" width="130" height="130" fill="#fff4d1" stroke="${INK}" stroke-width="2.4"/><rect x="50" y="50" width="50" height="50" fill="#fff" stroke="${INK}" stroke-width="2.4"/><path d="M10 10 L140 140" stroke="#f0523d" stroke-width="2" stroke-dasharray="6 5"/>` +
    `<circle cx="226" cy="75" r="40" fill="none" stroke="${INK}" stroke-width="13"/><circle cx="226" cy="75" r="40" fill="none" stroke="#ffb81c" stroke-width="8"/>`, label, 'style="max-width:300px"');
}

// ---------- t09 · Perimeter and area on a grid ----------
const t09 = {
  id: 'p2t09',
  title: 'Perimeter and Area on a Grid',
  intro: 'The <b>perimeter</b> is how far it is all the way <b>around</b> a shape. The <b>area</b> is how much <b>flat space</b> the shape covers. Use squared paper. For the perimeter, count the <b>sides of squares</b> along the edge. For the area, count the <b>squares</b> inside.',
  skills: ['Count edges for perimeter', 'Count squares for area', 'Slide edges to make a rectangle'],
  explore: {
    setup: 'The school will make a vegetable garden. It needs a fence, so the goats cannot eat the plants. Tomás and Nino each draw a garden on squared paper. Each square side is <b>1 m</b>. Tomás draws a 4 × 3 rectangle. Nino draws a staircase shape that fits in the same 4 × 3 space. Which garden needs the longer fence? Which one has more space for plants?',
    art: () => gridShape([[0, 0], [1, 0], [2, 0], [3, 0], [0, 1], [1, 1], [2, 1], [3, 1], [0, 2], [1, 2], [2, 2], [3, 2]], 4, 3, { fill: '#a9d98f', label: 'A 4 by 3 rectangle on squared paper' }) + gridShape([[0, 0], [0, 1], [1, 1], [0, 2], [1, 2], [2, 2], [3, 2]], 4, 3, { fill: '#a9d98f', label: 'A staircase shape: 1 square in the top row, 2 in the middle row, 4 in the bottom row, all lined up on the left' }),
    steps: [
      { who: 'arjun', text: 'My rectangle has 4 + 3 + 4 + 3 = <b>14 m</b> of fence and 4 × 3 = <b>12</b> squares.' },
      { who: 'weiming', mood: 'think', text: 'My staircase has many little steps. Does it need more fence?' },
      { who: 'leo', mood: 'teach', text: 'Here is a trick. <b>Slide</b> each little edge out to the side of the 4 × 3 box. The little edges fill the sides of the box exactly. So the staircase also needs <b>14 m</b> of fence!' },
      { who: 'chloe', text: 'But count the squares: 1 + 2 + 4 = <b>7</b>. Nino\'s garden has less space for plants.' },
      { who: 'leo', mood: 'happy', text: 'Same perimeter, different area. Perimeter and area measure <b>different</b> things.' },
    ],
  },
  keys: [
    { title: 'Perimeter', text: 'Walk all the way round and count the square sides you pass.' },
    { title: 'Area', text: 'Count the squares inside. Two half squares make one whole square.' },
    { title: 'Slide the steps', text: 'A staircase shape has the same perimeter as the box it fits in.' },
    { title: 'Different things', text: 'Two shapes can have the same perimeter but different areas.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Each square side is 1 cm. Find the perimeter and the area of the shape.',
      art: gridShape([[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]], 4, 3, { label: 'A 3 by 2 rectangle on squared paper' }),
      template: 'perimeter = {0} cm, area = {1} squares', blanks: [{ answer: 10, label: 'perimeter' }, { answer: 6, label: 'area' }],
      hint: 'Walk around the edge. Then count the squares.', solution: ['3 + 2 + 3 + 2 = <b>10 cm</b>.', '2 rows of 3: <b>6</b> squares.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Avó plants beans in this L-shape. How many squares does the shape cover?',
      art: gridShape([[0, 0], [0, 1], [0, 2], [1, 2], [2, 2]], 4, 3, { label: 'An L-shape: a column of 3 squares with 2 more squares to the right along the bottom' }),
      template: '{0} squares', blanks: [{ answer: 5 }], hint: 'Count them one by one.', solution: ['3 up the side and 2 along the bottom: <b>5</b> squares.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Each square side is 1 cm. What is the perimeter of the L-shape?',
      art: gridShape([[0, 0], [0, 1], [0, 2], [1, 2], [2, 2]], 4, 3, { label: 'An L-shape: a column of 3 squares with 2 more squares to the right along the bottom' }),
      template: '{0} cm', blanks: [{ answer: 12 }], hint: 'Slide the inner corner out: it is the same as a 3 by 3 box.', solution: ['Slide the two inner edges out. Now you have a 3 by 3 box with the same perimeter.', '3 + 3 + 3 + 3 = <b>12 cm</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'This shape is made of whole squares and half squares. What is its area?',
      art: gridShape([[0, 1], [1, 1], [2, 1], [1, 0]], 4, 2, { half: [[0, 0, 'br'], [2, 0, 'bl']], label: 'Four whole squares, three in a row with one on top of the middle, and a half square on each side of the top one' }),
      template: '{0} squares', blanks: [{ answer: 5 }], hint: 'Two half squares make one whole square.', solution: ['4 whole squares + 2 half squares = 4 + 1 = <b>5</b> squares.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'Which shape has the <b>bigger perimeter</b>?',
      art: gridShape([[0, 0], [1, 0], [2, 0], [3, 0]], 5, 2, { label: 'Shape A: 4 squares in a row' }) + gridShape([[0, 0], [1, 0], [0, 1], [1, 1]], 5, 2, { label: 'Shape B: 4 squares in a 2 by 2 block' }),
      options: ['A: the row of 4', 'B: the 2 × 2 block', 'They are the same'], answer: 0,
      hint: 'Both have 4 squares. Count the edges around each one.', solution: ['A: 4 + 1 + 4 + 1 = 10.', 'B: 2 + 2 + 2 + 2 = 8.', 'Shape <b>A</b> has the bigger perimeter, even though the areas are equal.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A garden on a hill in Maubisse looks like this from above. Each square side is 1 m. How many metres of fence go all the way around it?',
      art: gridShape([[0, 0], [0, 1], [1, 1], [0, 2], [1, 2], [2, 2], [0, 3], [1, 3], [2, 3], [3, 3], [4, 3]], 5, 4, { fill: '#a9d98f', label: 'A staircase: rows of 1, 2, 3 and 5 squares from top to bottom, all lined up on the left' }),
      template: '{0} m', blanks: [{ answer: 18 }], hint: 'Slide the steps out to make a rectangle.', solution: ['Slide the little edges out. Now you have a 5 by 4 box with the same perimeter.', 'Perimeter = 5 + 4 + 5 + 4 = <b>18 m</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'This garden is a 5 × 3 rectangle. One square at the edge is not part of the garden, because the water tank stands there. Each square side is 1 m. What is the perimeter of the garden?',
      art: gridShape([[0, 0], [1, 0], [3, 0], [4, 0], [0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [0, 2], [1, 2], [2, 2], [3, 2], [4, 2]], 5, 3, { fill: '#a9d98f', label: 'A 5 by 3 rectangle with one square missing from the middle of the top edge' }),
      template: '{0} m', blanks: [{ answer: 18 }], hint: 'The gap for the tank has two edges that you cannot slide out. They are extra.',
      solution: ['The rectangle without the gap: 5 + 3 + 5 + 3 = 16 m.', 'The bottom of the gap slides up to fill the top edge. The two sides of the gap are extra: 16 + 2 = <b>18 m</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Zélia has <b>12</b> little sticks of the same length. She puts them on squared paper to make the edge of a rectangle. Each stick covers one square side, and she uses all 12. What is the <b>biggest</b> area she can make?',
      template: '{0} squares', blanks: [{ answer: 9 }], hint: 'Length + width = 6. Try 1 × 5, 2 × 4 and 3 × 3.', solution: ['Length + width = 12 ÷ 2 = 6.', '1 × 5 = 5, 2 × 4 = 8, 3 × 3 = <b>9</b> squares.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Rosa cuts two strips of palm leaf. Each strip is 3 squares long and 1 square wide. She puts one strip across the other, like this. Each square side is 1 cm. What is the perimeter of the whole shape?',
      art: gridShape([[1, 0], [0, 1], [1, 1], [2, 1], [1, 2]], 3, 3, { label: 'A plus-shaped cross of 5 squares' }),
      template: '{0} cm', blanks: [{ answer: 12 }], hint: 'Walk all the way around the shape. Count every square side on the edge.', solution: ['Each of the 4 arms shows 3 outside edges: 4 × 3 = <b>12 cm</b>.'] },
  ],
  adult: '<b>Curriculum link:</b> an early look at measurement and geometry, with squared paper. Your child only needs to count and to add small numbers. Rules for perimeter and area come in later grades.<br><b>Common mistakes:</b> counting squares and not edges for the perimeter; thinking that a bigger area always has a bigger perimeter.<br><b>Tip:</b> follow the edge with a pencil while you count, and put a dot in each square when you count the area. You can also draw squares in the sand and walk around them.',
};

// ---------- t10 · Adding and taking away cubes ----------
const pyr = towers([[3, 2, 1], [2, 1, 0], [1, 0, 0]]);
const t10 = {
  id: 'p2t10',
  title: 'Adding and Taking Away Cubes',
  intro: 'A big cube made of small cubes has the same number of <b>layers</b>, <b>rows</b> and <b>columns</b>. A 2 × 2 × 2 cube has 8 small cubes; a 3 × 3 × 3 cube has 27. How many cubes must you <b>add</b>? First find how many cubes the big cube needs. Then take away the cubes you already have.',
  skills: ['Count cubes layer by layer', 'Find the target', 'Target − what you have'],
  explore: {
    setup: 'Zélia helps in her family\'s kiosk in Dili. She stacks boxes of soap. Every box is a small cube. No boxes are hidden behind. She wants to make one big <b>cube</b>. What is the <b>smallest</b> number of boxes she must add?',
    art: () => isoCubes(pyr, { label: 'A staircase stack of cubes on a 3 by 3 base: the back-left tower is 3 high, the towers next to it are 2 high, then 1 high, and the front-right corner is empty', maxw: 260 }),
    steps: [
      { who: 'chloe', mood: 'think', text: 'The stack is 3 boxes high, 3 long and 3 deep. So the smallest cube it fits in is 3 × 3 × 3.' },
      { who: 'leo', mood: 'teach', text: 'A 3 × 3 × 3 cube has 3 layers. Each layer has 3 × 3 = 9 boxes. That is 9 + 9 + 9 = <b>27</b> boxes.' },
      { who: 'arjun', text: 'Now count Zélia\'s boxes tower by tower: 3 + 2 + 2 + 1 + 1 + 1 = <b>10</b>.' },
      { who: 'leo', mood: 'teach', text: 'Target − what we have: 27 − 10 = <b>17</b> boxes to add.' },
      { who: 'aisyah', mood: 'happy', text: 'It is easier to count towers than to count boxes one by one. Say the height of each tower and add!' },
    ],
  },
  keys: [
    { title: 'Cube numbers', text: '2 × 2 × 2 = 8 and 3 × 3 × 3 = 27 small cubes.' },
    { title: 'Smallest cube', text: 'The big cube must be at least as tall, wide and deep as the stack.' },
    { title: 'Count towers', text: 'Add up the height of each tower to count the cubes.' },
    { title: 'Add = target − have', text: 'Cubes to add = cubes in the big cube − cubes already there.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How many small cubes make a 2 × 2 × 2 cube?',
      art: isoCubes(towers([[2, 2], [2, 2]]), { label: 'A 2 by 2 by 2 cube made of small cubes', maxw: 160 }),
      template: '{0}', blanks: [{ answer: 8 }], hint: '2 layers of 2 × 2.', solution: ['Each layer has 2 × 2 = 4. Two layers: 4 + 4 = <b>8</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'How many cubes are in this wall?',
      art: isoCubes(wall([3, 2, 1, 2]), { label: 'A wall of cubes one cube deep, with towers 3, 2, 1 and 2 high', maxw: 240 }),
      template: '{0}', blanks: [{ answer: 8 }], hint: 'Add the heights of the towers.', solution: ['3 + 2 + 1 + 2 = <b>8</b> cubes.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Nino has <b>5</b> wooden cubes. How many more does he need to make a 2 × 2 × 2 cube?',
      template: '{0}', blanks: [{ answer: 3 }], hint: 'A 2 × 2 × 2 cube needs 8.', solution: ['8 − 5 = <b>3</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'No cubes are hidden. What is the smallest number of cubes to add to make a cube?',
      art: isoCubes(towers([[2, 2], [2, 1]]), { label: 'A 2 by 2 base with two towers 2 high at the back, a tower 2 high at the front left and a tower 1 high at the front right', maxw: 170 }),
      template: '{0}', blanks: [{ answer: 1 }], hint: 'Count the cubes, then compare with 8.', solution: ['2 + 2 + 2 + 1 = 7 cubes.', '8 − 7 = <b>1</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'How many cubes must be <b>taken away</b> from a 3 × 3 × 3 cube to leave this staircase? No cubes are hidden.',
      art: isoCubes(towers([[3, 3, 3], [2, 2, 2], [1, 1, 1]]), { label: 'A staircase on a 3 by 3 base: the back row of towers is 3 high, the middle row 2 high and the front row 1 high', maxw: 260 }),
      template: '{0}', blanks: [{ answer: 9 }], hint: 'Count the staircase: 3 rows of towers.', solution: ['Staircase: 3 × 3 + 3 × 2 + 3 × 1 = 9 + 6 + 3 = 18 cubes.', '27 − 18 = <b>9</b> taken away.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Rosa wants a full wall: <b>4</b> cubes long, <b>1</b> deep and <b>3</b> high. This is what she has now. How many cubes must she add?',
      art: isoCubes(wall([3, 1, 2, 1]), { label: 'A wall of cubes one cube deep, with towers 3, 1, 2 and 1 high', maxw: 240 }),
      template: '{0}', blanks: [{ answer: 5 }], hint: 'The full wall needs 4 × 3 = 12 cubes.', solution: ['She has 3 + 1 + 2 + 1 = 7 cubes.', '12 − 7 = <b>5</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'No cubes are hidden. What is the smallest number of cubes to add to make a big cube?',
      art: isoCubes(towers([[3, 1, 1], [1, 1, 0], [1, 0, 0]]), { label: 'A 3 by 3 base: the back-left tower is 3 high, five other towers are 1 high, three spaces at the front right are empty', maxw: 260 }),
      template: '{0}', blanks: [{ answer: 19 }], hint: 'The tall tower is 3 high, so the big cube must be 3 × 3 × 3.', solution: ['Cubes now: 3 + 1 + 1 + 1 + 1 + 1 = 8.', 'A 3 × 3 × 3 cube has 27. 27 − 8 = <b>19</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Mariano builds a 3 × 3 × 3 cube with small wooden cubes. Then he takes away the small cube at every corner. How many small cubes are left?',
      template: '{0}', blanks: [{ answer: 19 }], hint: 'A cube has 8 corners.', solution: ['27 − 8 = <b>19</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Tomás has <b>20</b> small cubes. He builds the biggest cube he can. How many small cubes are left over?',
      template: '{0}', blanks: [{ answer: 12 }], hint: 'Cube sizes: 1, 8, 27… Which is the biggest that is not more than 20?', solution: ['27 is too many, so the biggest cube is 2 × 2 × 2 = 8.', '20 − 8 = <b>12</b> left over.'] },
  ],
  adult: '<b>Curriculum link:</b> an extra challenge in geometry. It uses cubes, adding and small times tables, and prepares for volume in later grades.<br><b>Common mistakes:</b> forgetting cubes that are hidden (on this page we say when none are hidden); counting faces and not cubes.<br><b>Tip:</b> build the stacks with real things of the same size, such as small boxes or cubes cut from cassava, and count tower by tower.',
};

// ---------- t11 · Moving cubes ----------
const t11 = {
  id: 'p2t11',
  title: 'Moving Cubes',
  intro: 'You can change one shape into another by <b>moving</b> cubes. First count the cubes and choose the new shape. Then leave as many cubes as you can <b>where they are</b>. Move only the cubes that are in the wrong place.',
  skills: ['Count the cubes', 'Choose the new shape', 'Keep what fits'],
  explore: {
    setup: 'At the harbour on Atauro, <b>6</b> boxes wait for the ferry. Every box is a cube of the same size. Nino wants a neat <b>rectangle</b> wall of boxes. What is the <b>smallest</b> number of boxes he must move?',
    art: () => isoCubes(wall([2, 2, 1, 1]), { label: 'A wall of 6 cubes one deep: towers 2, 2, 1 and 1 high', maxw: 240 }),
    steps: [
      { who: 'weiming', mood: 'think', text: 'There are 2 + 2 + 1 + 1 = 6 boxes. A wall of 6 can be 6 long and 1 high, or 3 long and 2 high.' },
      { who: 'leo', mood: 'teach', text: 'Choose the rectangle that looks most like the wall now. Try 3 long and 2 high. It covers the first three towers.' },
      { who: 'chloe', text: 'The first two towers are already 2 high. The third tower needs 1 more box on top.' },
      { who: 'leo', mood: 'teach', text: 'The box in the fourth tower is outside the rectangle. Move it to the top of the third tower. Only <b>1</b> move!' },
      { who: 'arjun', mood: 'happy', text: 'One long row of 6 needs 2 moves. So it is good to choose the new shape well.' },
    ],
  },
  keys: [
    { title: 'Count first', text: 'The new shape has the same number of cubes.' },
    { title: 'List the new shapes', text: 'A wall of 6 cubes: 6 long and 1 high, 3 long and 2 high, 2 long and 3 high, or 1 long and 6 high.' },
    { title: 'Keep what fits', text: 'Think of the new shape on top of the old one. Cubes that are already inside it stay.' },
    { title: 'Moves = outside cubes', text: 'Each cube outside the new shape must move into a gap.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How many cubes must move to turn this wall into one flat row?',
      art: isoCubes(wall([2, 1, 1]), { label: 'A wall: towers 2, 1 and 1 high', maxw: 200 }),
      template: '{0}', blanks: [{ answer: 1 }], hint: 'Only the top cube is not on the floor.', solution: ['Move the top cube to the end of the row: <b>1</b> move.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'How many cubes does this wall have? You move them to make a rectangle wall 2 cubes high. How long is the new wall?',
      art: isoCubes(wall([2, 1, 2, 3]), { label: 'A wall: towers 2, 1, 2 and 3 high', maxw: 240 }),
      template: '{0} cubes, {1} long and 2 high', blanks: [{ answer: 8, label: 'cubes' }, { answer: 4, label: 'length' }],
      hint: 'Add the heights. Then divide by 2.', solution: ['2 + 1 + 2 + 3 = <b>8</b> cubes.', '8 ÷ 2 = <b>4</b> long.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Look at the wall in question 2 again. Its towers are 2, 1, 2 and 3 high. Make it 4 long and 2 high. What is the smallest number of cubes you must move?',
      template: '{0}', blanks: [{ answer: 1 }], hint: 'Which tower is too tall? Which is too short?', solution: ['The last tower has 1 cube too many and the second tower has 1 too few.', 'Move the top cube: <b>1</b> move.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'What is the smallest number of cubes to move to make a rectangle wall?',
      art: isoCubes(wall([3, 1, 1, 3]), { label: 'A wall: towers 3, 1, 1 and 3 high', maxw: 240 }),
      template: '{0}', blanks: [{ answer: 2 }], hint: '8 cubes could be 4 long and 2 high.', solution: ['8 cubes: try 4 long, 2 high.', 'The two end towers each have 1 extra; the middle towers each need 1.', 'Move <b>2</b> cubes.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Zélia has one tower, <b>6</b> cubes high. She wants a wall <b>3</b> long and <b>2</b> high. The bottom 2 cubes of the tower stay and make the first column. How many cubes must she move?',
      template: '{0}', blanks: [{ answer: 4 }], hint: 'The first column keeps 2 cubes.', solution: ['The first column of the new wall is the bottom 2 cubes of the tower.', 'The other 4 cubes must move to make two more columns: <b>4</b> moves.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'What is the smallest number of cubes to move to make a 3 long, 2 high wall?',
      art: isoCubes(wall([1, 3, 1, 1]), { label: 'A wall: towers 1, 3, 1 and 1 high', maxw: 240 }),
      template: '{0}', blanks: [{ answer: 2 }], hint: 'Put the new shape on the first three towers. Then try the last three.', solution: ['On the first three towers, 1 + 2 + 1 = 4 cubes are already inside. So 6 − 4 = 2 must move.', 'On the last three towers, 2 + 1 + 1 = 4 cubes are inside too. Both ways, the answer is <b>2</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'This stack has 8 cubes. No cubes are hidden. What is the smallest number of cubes to move to make a 2 × 2 × 2 cube?',
      art: isoCubes(towers([[3, 2, 1], [2, 0, 0]]), { label: 'A stack on a 3 by 2 base: the back row has towers 3, 2 and 1 high; in the front row there is a tower 2 high in front of the tallest tower, and two empty spaces', maxw: 240 }),
      template: '{0}', blanks: [{ answer: 2 }], hint: 'Put the 2 × 2 × 2 cube over the left part of the stack.', solution: ['The left part has towers 3, 2, 2 and 0. Inside the 2 × 2 × 2 cube there are 2 + 2 + 2 + 0 = 6 cubes.', 'So 8 − 6 = <b>2</b> cubes must move (the top of the tall tower and the right-hand tower).'] },
    { id: 'h', level: 3, type: 'blanks', prompt: '<b>12</b> boxes stand in one long row on the ground. Make a wall <b>4</b> long and <b>3</b> high. The first 4 boxes stay and make the bottom row. How many boxes must move?',
      template: '{0}', blanks: [{ answer: 8 }], hint: 'The bottom row of the new wall is already there.', solution: ['The first 4 boxes stay. The other 12 − 4 = <b>8</b> must move up.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'What is the smallest number of cubes to move to make this into a rectangle wall 2 cubes high?',
      art: isoCubes(wall([1, 3, 3, 1, 2]), { label: 'A wall: towers 1, 3, 3, 1 and 2 high', maxw: 280 }),
      template: '{0}', blanks: [{ answer: 2 }], hint: '10 cubes, 2 high, means 5 long.', solution: ['10 cubes, 2 high: the wall is 5 long, the same length as now.', 'Towers 2 and 3 each have 1 extra; towers 1 and 4 each need 1. Move <b>2</b> cubes.'] },
  ],
  adult: '<b>Curriculum link:</b> an extra challenge in geometry. It builds the logical reasoning the national curriculum asks for in siklu 1. The idea "keep what is already right" helps in many puzzles.<br><b>Common mistakes:</b> choosing a new shape that is very different from the old one; counting cubes that are already in the right place.<br><b>Tip:</b> draw the outline of the new shape over the picture. Then colour the cubes outside it.',
};

// ---------- L2 · Maths in Life: a big ring through a small hole ----------
const L2 = {
  id: 'p2L2',
  title: 'A Big Ring Through a Small Hole',
  intro: 'A sheet of paper has a square hole. A ring is <b>wider</b> than the hole. Can the ring go through, without tearing the paper? Yes! When you <b>fold</b> paper, the shape of the hole changes. Let\'s fold, cut and count.',
  skills: ['Folding changes shapes', 'Fold and cut', 'Count the layers'],
  explore: {
    setup: 'It is raining hard, so the class stays inside. Tomás cuts a <b>square hole</b> in a sheet of paper. He has his sister\'s bangle, a big round ring. The bangle is <b>wider</b> than the hole. "I can put this bangle through the hole," he says, "and the paper will not tear!" How can he do it?',
    art: () => holeAndRing({ label: 'A sheet of paper with a square hole and a dashed line through two corners of the hole, next to a round bangle that is wider than the hole' }),
    steps: [
      { who: 'aisyah', mood: 'think', text: 'The bangle is wider than the hole. It cannot fit!' },
      { who: 'leo', mood: 'teach', text: 'Look at the dashed line. Tomás folds the paper on this line. It goes through two corners of the hole. Now the hole looks like a triangle, and its long side is on the fold.' },
      { who: 'arjun', text: 'I put the bangle inside the fold. Then I pull the two corners of the hole gently up and apart. The sides of the hole open into one straight line!' },
      { who: 'leo', mood: 'teach', text: 'The hole has 4 sides: 2 sides on the front paper and 2 sides on the back paper. When they are pulled straight, the hole is a long thin gap, <b>2 sides long</b>. The bangle goes through!' },
      { who: 'chloe', mood: 'happy', text: 'So it is not magic. The bangle is wider than <b>1</b> side of the hole, but not wider than <b>2</b> sides together.' },
    ],
  },
  keys: [
    { title: 'Edge length', text: 'A square hole with sides of 3 cm has an edge 12 cm long.' },
    { title: 'Fold and cut', text: 'Cut a shape on the fold, then open the paper. The two sides are the same, like in a mirror.' },
    { title: 'Layers double', text: 'Each fold doubles the layers: 1, 2, 4, 8, …' },
    { title: 'Holes multiply', text: 'Make one hole through 4 layers: the open paper has 4 holes.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A square hole has sides of <b>3 cm</b>. How long is its edge all the way round?',
      template: '{0} cm', blanks: [{ answer: 12 }], hint: 'A square has 4 equal sides.', solution: ['4 × 3 cm = <b>12 cm</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Zélia folds a sheet of paper in half <b>2</b> times. How many layers of paper are there now?',
      art: folds(2), template: '{0} layers', blanks: [{ answer: 4 }], hint: 'Each fold doubles the layers.', solution: ['1 → 2 → <b>4</b> layers.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Zélia makes <b>one</b> hole through all the layers of the paper in question 2. The hole is not on a fold. Then she opens the paper. How many holes are there?',
      template: '{0} holes', blanks: [{ answer: 4 }], hint: 'The hole goes through every layer.', solution: ['There are 4 layers, so <b>4</b> holes.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'Nino makes paper decorations for Christmas. He folds a paper in half and cuts out a <b>half circle</b>. The straight side of the half circle is on the fold. He opens the paper. What shape is the hole?',
      options: ['A half circle', 'A whole circle', 'Two half circles', 'A square'], answer: 1,
      hint: 'The cut is on the fold, so the other half is the same.', solution: ['The two halves join along the fold, making a <b>whole circle</b>.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'Rosa folds a paper in half and cuts out a <b>triangle</b>. One side of the triangle is on the fold. The other two sides are slanted and the same length. She opens the paper. What shape is the hole?',
      options: ['A triangle', 'A diamond shape (4 sides)', 'A circle', 'Two triangles'], answer: 1,
      hint: 'Think of the triangle and its mirror picture, joined at the fold.', solution: ['The triangle and its mirror picture are joined at the side on the fold.', 'Together they make a shape with 4 slanted sides: a <b>diamond</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A paper is folded in half <b>3</b> times. Then Anita makes <b>2</b> holes through all the layers. The holes are not on a fold. She opens the paper. How many holes are there?',
      template: '{0} holes', blanks: [{ answer: 16 }], hint: '3 folds: 8 layers.', solution: ['3 folds make 8 layers.', '2 holes × 8 layers = <b>16</b> holes.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A bangle is <b>7 cm</b> wide. A square hole has sides of <b>4 cm</b>. When the paper is folded and pulled straight, the gap is as long as <b>half</b> of the edge of the hole. How long is the gap?',
      template: '{0} cm', blanks: [{ answer: 8 }], hint: 'The edge is 4 × 4 cm.', solution: ['Edge = 4 × 4 cm = 16 cm.', 'Half of 16 cm = <b>8 cm</b>, which is more than 7 cm. So the bangle can go through!'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'How many times must you fold a sheet in half to get <b>16</b> layers?',
      template: '{0} times', blanks: [{ answer: 4 }], hint: '1, 2, 4, 8, 16…', solution: ['1 → 2 → 4 → 8 → 16: <b>4</b> folds.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Fold a paper in half, then in half again the other way. Now cut off the corner where all the folds meet. Make one straight cut. Open the paper. How many sides does the hole in the middle have?',
      template: '{0} sides', blanks: [{ answer: 4 }], hint: 'The corner where both folds meet is the centre of the paper.', solution: ['The cut corner is at the centre. There are 4 layers there, and each layer gives one straight side.', 'So the hole is a diamond with <b>4</b> sides.'] },
  ],
  adult: '<b>Curriculum link:</b> an extra activity in geometry. It prepares for symmetry and practises doubling.<br><b>Where the idea comes from:</b> putting a big round thing through a small hole is an old paper puzzle. The folded hole can open to 2 sides long, so a ring up to 2 sides wide can go through.<br><b>Tip:</b> try every question with real paper. For the puzzle in the story, use a coin or a bottle top. Draw a square a little smaller than the coin and cut it out.',
};

export default { p2t09: t09, p2t10: t10, p2t11: t11, p2L2: L2 };
