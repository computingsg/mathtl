// P5 Unit 9 · Addition Principle (counting shortest routes) — original content, set in Timor-Leste.
import { fig, T, INK, svg } from './draw.js';

const rect = (w, h, holes = []) => { const out = []; for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) if (!holes.some(([a, b]) => a === x && b === y)) out.push([x, y]); return out; };
const key = p => p.join(',');

// Edges of a map made of unit cells (plus optional diagonals), minus cut edges.
function edgesOf(cells, { diag = [], cuts = [] } = {}) {
  const E = new Map();
  const add = (a, b) => E.set(key(a) + '>' + key(b), [a, b]);
  for (const [x, y] of cells) { add([x, y], [x + 1, y]); add([x, y], [x, y + 1]); add([x, y + 1], [x + 1, y + 1]); add([x + 1, y], [x + 1, y + 1]); }
  for (const [x, y] of diag) add([x, y], [x + 1, y + 1]);
  for (const [a, b] of cuts) E.delete(key(a) + '>' + key(b));
  return [...E.values()];
}
// Number of shortest routes from `from` to every point (moving right / up / along given diagonals).
function countAll(edges, from, blocked = []) {
  const memo = new Map(), bl = new Set(blocked.map(key));
  const f = p => { const k = key(p); if (memo.has(k)) return memo.get(k); let v = 0;
    if (bl.has(k)) v = 0; else if (k === key(from)) v = 1; else for (const [a, b] of edges) if (key(b) === k) v += f(a);
    memo.set(k, v); return v; };
  return f;
}
// Draw a route map. Counts (if asked) are computed, not typed in, so they always match the picture.
function routeMap(cells, { from = [0, 0], to, diag = [], cuts = [], blocked = [], marks = {}, counts = false, holes = [], holeFill = '#8fd0ea', trees = false, land = '#fff6e4', scale = 46, maxw = 330, label = 'route map', fromLab = 'A', toLab = 'B' } = {}) {
  const F = fig({ scale, pad: 30, maxw, label });
  for (const [x, y] of cells) F.rect(x, y, 1, 1, { fill: land, stroke: 'none', sw: 0 });
  for (const [x, y] of holes) { F.rect(x, y, 1, 1, { fill: holeFill, stroke: 'none', sw: 0 }); if (trees) for (const [a, b] of [[.28, .3], [.72, .26], [.5, .66], [.2, .78], [.8, .8]]) F.dot([x + a, y + b], { r: 7, fill: '#357a2c' }); }
  const edges = edgesOf(cells, { diag, cuts });
  for (const [a, b] of edges) F.line(a, b, { sw: 2.2 });
  for (const [a, b] of cuts) { const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; F.line(a, b, { stroke: land, sw: 4 }); F.line(a, b, { stroke: '#d7263d', sw: 2.5, dash: '5 4' }); F.text(m, '✖', { size: 14, fill: '#d7263d', dy: -1 }); }
  for (const p of blocked) F.text(p, '✖', { size: 18, fill: '#d7263d', dy: -1 });
  if (counts) { const f = countAll(edges, from, blocked); const pts = new Map(); edges.forEach(([a, b]) => { pts.set(key(a), a); pts.set(key(b), b); });
    for (const p of pts.values()) { const at = key(p) === key(to) ? { dx: 0, dy: -16 } : key(p) === key(from) ? { dx: 12, dy: -12 } : { dx: 9, dy: -9 }; F.text(p, String(f(p)), { size: 12, fill: '#08696b', ...at }); }; }
  F.dot(from, { r: 6, fill: '#f0523d' }).text(from, fromLab, { dx: -16, dy: 6, size: 14 });
  F.dot(to, { r: 6, fill: '#0b8f8c' }).text(to, toLab, { dx: 17, dy: 6, size: 14 });
  for (const [k, lab] of Object.entries(marks)) { const p = k.split(',').map(Number); F.dot(p, { r: 5, fill: '#ffb81c' }).text(p, lab, { dx: 11, dy: 12, size: 13 }); }
  return F.render();
}
// letters in a triangle: row i has i+1 copies of word[i]
function letterTriangle(word) {
  const n = word.length, dx = 34, dy = 34; let g = '';
  for (let r = 0; r < n; r++) for (let i = 0; i <= r; i++) {
    const x = 20 + (n - 1) * dx / 2 + (i - r / 2) * dx, y = 26 + r * dy;
    if (r < n - 1) { g += `<line x1="${x}" y1="${y + 6}" x2="${x - dx / 2}" y2="${y + dy - 12}" stroke="#c9c9c9" stroke-width="2"/><line x1="${x}" y1="${y + 6}" x2="${x + dx / 2}" y2="${y + dy - 12}" stroke="#c9c9c9" stroke-width="2"/>`; }
    g += `<circle cx="${x}" cy="${y}" r="12" fill="#fff6e4" stroke="${INK}" stroke-width="1.5"/>` + T(x, y + 5, word[r], { size: 13 });
  }
  const W = 40 + (n - 1) * dx;
  return svg(`0 0 ${W} ${20 + n * dy}`, g, `Letters of ${word} arranged in a triangle`, `style="max-width:${Math.min(320, W + 20)}px"`);
}
// a 2x2x2 block of cubes with corners A and B
function cubeBlock() {
  const s = 46, ox = 30, oy = 150, dx = 26, dy = -20; let g = '';
  const P = (x, y, z) => [ox + x * s + z * dx, oy - y * s + z * dy];
  const L = (a, b, c = INK, w = 2) => `<line x1="${P(...a)[0]}" y1="${P(...a)[1]}" x2="${P(...b)[0]}" y2="${P(...b)[1]}" stroke="${c}" stroke-width="${w}"/>`;
  for (let i = 0; i <= 2; i++) for (let j = 0; j <= 2; j++) { g += L([0, i, j], [2, i, j], '#999', 1.5) + L([i, 0, j], [i, 2, j], '#999', 1.5) + L([i, j, 0], [i, j, 2], '#999', 1.5); }
  const A = P(0, 0, 0), B = P(2, 2, 2);
  g += `<circle cx="${A[0]}" cy="${A[1]}" r="6" fill="#f0523d" stroke="${INK}"/><circle cx="${B[0]}" cy="${B[1]}" r="6" fill="#0b8f8c" stroke="${INK}"/>` + T(A[0] - 10, A[1] + 16, 'A', { size: 14 }) + T(B[0] + 12, B[1] - 6, 'B', { size: 14 });
  return svg('0 0 210 176', g, 'A 2 by 2 by 2 block of cubes with corner A at the front bottom left and B at the back top right', 'style="max-width:240px"');
}

const RICE = '#cfe8b0', HOUSE = '#f7b79f', GREEN = '#5ab14a';

/* ===================== Topic 22: Counting Shortest Routes ===================== */
const t22 = {
  id: 'p5t22',
  title: 'Counting Shortest Routes',
  intro: 'How many different shortest ways are there to walk from home to school when the streets make a grid? Too many to draw one by one, but a clever <b>adding trick</b> counts them all.',
  skills: ['Addition principle', 'Labelling points', 'Grids'],
  explore: {
    setup: 'Rosa is visiting Zélia in Dili. They walk from Zélia\'s house <b>A</b> to the school <b>B</b>. The streets make a grid, 4 blocks across and 2 blocks up. They always walk <b>right</b> or <b>up</b>, so every route is a shortest route. How many different shortest routes are there?',
    art: () => routeMap(rect(4, 2), { to: [4, 2], label: 'Street grid, 4 blocks across and 2 blocks up, from A to B' }),
    steps: [
      { who: 'aisyah', mood: 'think', text: 'I tried drawing them all and lost count after 9!' },
      { who: 'leo', text: 'Slow and sure. Let\'s count for every corner instead. Along the bottom edge and the left edge there is only <b>1</b> way to reach each corner: go straight.' },
      { who: 'weiming', text: 'To reach any other corner, the last step comes either from the <b>left</b> or from <b>below</b>. So the number there is the <b>sum</b> of those two numbers.' },
      { who: 'chloe', text: 'Fill in the numbers row by row… the corner at B gets <b>15</b>!', art: () => routeMap(rect(4, 2), { to: [4, 2], counts: true, label: 'The same street grid with the number of routes written at every corner' }) },
      { who: 'leo', mood: 'think', text: 'This is the <b>addition principle</b>: if you can do something in one group of ways OR in another group of ways, and the two groups don\'t overlap, add them.' },
    ],
  },
  keys: [
    { title: 'Edges get 1', text: 'Every corner on the bottom edge and the left edge can be reached in exactly 1 way.' },
    { title: 'Add left + below', text: 'Every other corner = (number at the corner to its left) + (number at the corner below it).' },
    { title: 'Must pass through C', text: 'Count the routes from A to C, then from C to B, and multiply.' },
    { title: 'Cannot pass through', text: 'Write 0 at a closed corner and keep adding.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How many shortest routes are there from A to B on this 2 by 2 grid of streets?',
      art: routeMap(rect(2, 2), { to: [2, 2], maxw: 200 }), template: '{0} routes', blanks: [{ answer: 6 }],
      hint: 'Write 1 along the bottom and left edges, then add.',
      solution: ['Bottom row: 1, 1, 1. Next row: 1, 2, 3. Top row: 1, 3, <b>6</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'How many shortest routes are there from A to B on this 3 by 3 grid of streets?',
      art: routeMap(rect(3, 3), { to: [3, 3], maxw: 240 }), template: '{0} routes', blanks: [{ answer: 20 }],
      hint: 'Rows of numbers: 1 1 1 1, then 1 2 3 4, then 1 3 6 10…',
      solution: ['Rows: 1 1 1 1 → 1 2 3 4 → 1 3 6 10 → 1 4 10 <b>20</b>.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'On a grid where you may only go right or up, one corner has 6 at the corner to its left and 4 at the corner below it. What number goes on this corner?',
      options: ['6', '10', '24'], answer: 1,
      hint: 'Every route into this corner arrives from the left OR from below.',
      solution: 'Routes from the left (6) plus routes from below (4): <b>10</b>. We add because each route comes one way or the other, never both.' },
    { id: 'd', level: 2, type: 'blanks', prompt: 'In the school garden the paths between the vegetable beds make a grid, <b>5</b> beds across and <b>3</b> beds up. Tomás carries a watering can from corner A to corner B. How many shortest routes can he take?',
      art: routeMap(rect(5, 3), { to: [5, 3], maxw: 300, land: RICE, label: 'Garden beds with paths between them, 5 across and 3 up' }), template: '{0} routes', blanks: [{ answer: 56 }],
      hint: 'Keep adding row by row. The top row ends with the answer.',
      solution: ['Rows: 1 1 1 1 1 1 → 1 2 3 4 5 6 → 1 3 6 10 15 21 → 1 4 10 20 35 <b>56</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Zélia walks home from A to B, but she must stop at the kiosk <b>C</b> on the way to buy bread rolls. How many shortest routes pass through C?',
      art: routeMap(rect(4, 3), { to: [4, 3], marks: { '2,1': 'C' }, maxw: 280 }), template: '{0} routes', blanks: [{ answer: 18 }],
      hint: 'Count A to C, then C to B. For each way to reach C there are the same number of ways to go on to B.',
      solution: ['A to C (2 across, 1 up): 3 routes.', 'C to B (2 across, 2 up): 6 routes.', '3 × 6 = <b>18</b> routes.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'After heavy rain the corner where the kiosk stands, now marked ✖, is flooded. Routes must <b>not</b> pass through it. How many shortest routes are there from A to B?',
      art: routeMap(rect(4, 3), { to: [4, 3], blocked: [[2, 1]], maxw: 280 }), template: '{0} routes', blanks: [{ answer: 17 }],
      hint: 'Either write 0 at the flooded corner and keep adding, or take all the routes and subtract those that pass through that corner.',
      solution: ['All routes on a 4 by 3 grid: 35.', 'Routes through the flooded corner: 18 (from the last question).', '35 − 18 = <b>17</b>.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Two corners are closed because the road is being mended (marked ✖). How many shortest routes are there from A to B?',
      art: routeMap(rect(4, 3), { to: [4, 3], blocked: [[1, 1], [3, 2]], maxw: 280 }), template: '{0} routes', blanks: [{ answer: 7 }],
      hint: 'Write 0 at each closed corner, then add as usual.',
      solution: ['Bottom row: 1 1 1 1 1. Next row: 1 0 1 2 3. Next row: 1 1 2 0 3. Top row: 1 2 4 4 <b>7</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Eight boxes, all cubes of the same size, are stacked in a 2 × 2 × 2 block. An ant walks along the edges from corner A to the opposite corner B, always moving <b>right</b>, <b>up</b> or <b>towards the back</b> (never turning round). How many shortest routes are there?',
      art: cubeBlock(), template: '{0} routes', blanks: [{ answer: 90 }],
      hint: 'Every shortest route has 6 steps: 2 right, 2 up and 2 back. Choose where the 2 right steps go, then the 2 up steps.',
      solution: ['Choose 2 of the 6 steps to be "right": 15 ways.', 'Choose 2 of the 4 steps left to be "up": 6 ways. The rest are "back".', '15 × 6 = <b>90</b> routes.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A chess king starts on the bottom-left square of a 4 by 4 board. Each move goes to the next square on the <b>right</b>, the next square <b>up</b>, or the next square <b>diagonally up and to the right</b>. In how many ways can it reach the top-right square?',
      template: '{0} ways', blanks: [{ answer: 63 }],
      hint: 'Now each square adds THREE numbers: from the left, from below and from the square diagonally below on the left.',
      solution: ['Row 1: 1 1 1 1. Row 2: 1 3 5 7. Row 3: 1 5 13 25. Row 4: 1 7 25 <b>63</b>.', '(Each square = left + below + diagonal.)'] },
  ],
  adult: '<b>Curriculum link:</b> an <b>extra challenge</b> that goes beyond what most Grade 5 classes do. The page needs only adding and multiplying whole numbers. Counting in an organised way, without missing any and without counting twice, builds the logical reasoning the national curriculum asks for by the end of siklu 2.<br><b>Common mistakes:</b> drawing routes one by one and missing some; multiplying instead of adding at a corner; forgetting that a closed corner counts as 0.<br><b>Tip:</b> draw a grid on the ground with a stick, put a small stone at each corner as you count, and write the numbers in the earth. Then look at square grids: 1 by 1 gives 2 routes, 2 by 2 gives 6, 3 by 3 gives 20. What will 4 by 4 give? (70.)',
};

/* ===================== Topic 23: Shortest Routes on Tricky Maps ===================== */
const stairCells = []; for (let y = 0; y < 4; y++) for (let x = y; x < 5; x++) stairCells.push([x, y]);
const L2 = []; for (let x = 0; x < 5; x++) for (let y = 0; y < 4; y++) if (!(x <= 1 && y >= 2)) L2.push([x, y]);
const t23 = {
  id: 'p5t23',
  title: 'Shortest Routes on Tricky Maps',
  intro: 'Real maps are not perfect rectangles. There are fish ponds, stepped rice fields, closed roads and shortcuts. The adding trick still works: you just have to be careful at the tricky corners.',
  skills: ['Irregular grids', 'Closed roads', 'Shortcuts'],
  explore: {
    setup: 'Rice fields go up a hillside. Between the fields there are narrow earth banks to walk on, and they make a grid shaped like a staircase. Nino starts at the bottom-left corner <b>A</b> and goes to the top-right corner <b>B</b>, always moving <b>right</b> or <b>up</b> along the banks. How many shortest routes are there?',
    art: () => routeMap(stairCells, { to: [5, 4], maxw: 320, land: RICE, label: 'Rice fields in a staircase shape, with 5, 4, 3 and 2 fields in the rows from bottom to top' }),
    steps: [
      { who: 'weiming', mood: 'think', text: 'The grid is not a rectangle. Some corners are missing!' },
      { who: 'leo', text: 'Same rule: each corner = routes from the left + routes from below. But only use a line that <b>is really there</b>. A missing line gives 0.' },
      { who: 'arjun', text: 'At the left end of each step, there is no line coming in from the left. So those corners only get the number from <b>below</b>.' },
      { who: 'chloe', text: 'Row by row, from the bottom: 1 1 1 1 1 1, then 1 2 3 4 5 6, then 2 5 9 14 20, then 5 14 28 48, and the top row 14 42 <b>90</b>. There are 90 shortest routes!', art: () => routeMap(stairCells, { to: [5, 4], counts: true, maxw: 320, land: RICE, label: 'The same rice fields with the number of routes written at every corner' }) },
      { who: 'leo', mood: 'think', text: 'On tricky maps, write a number at <b>every</b> corner and look at which lines lead into it. Don\'t trust a formula; trust the map.' },
    ],
  },
  keys: [
    { title: 'Follow the real lines', text: 'Only add a neighbour\'s number if there is a line from it to this corner.' },
    { title: 'Ponds and buildings', text: 'A pond or a building takes away the lines inside it. A point in the middle of it gets 0.' },
    { title: 'Closed road', text: 'A closed road is just a line you must not add along.' },
    { title: 'Shortcuts', text: 'A diagonal shortcut is one more way in: add that neighbour\'s number too.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A market building (orange) stands in the middle of the streets. You cannot walk through it, only along its sides. How many shortest routes are there from A to B?',
      art: routeMap(rect(4, 3, [[1, 1], [2, 1]]), { to: [4, 3], holes: [[1, 1], [2, 1]], holeFill: HOUSE, maxw: 280 }), template: '{0} routes', blanks: [{ answer: 26 }],
      hint: 'There is no line through the middle of the building. The corner just above that missing line can only be reached from the left.',
      solution: ['Bottom row: 1 1 1 1 1. Next row: 1 2 3 4 5.', 'Next row: 1, then 3. The corner above the middle of the building has no line from below, so it gets only the 3 from the left. Then 3 + 4 = 7 and 7 + 5 = 12.', 'Top row: 1, 4, 7, 14, <b>26</b>.'] },
    { id: 'b', level: 2, type: 'blanks', prompt: 'A 2 by 2 fish pond (blue) lies in the middle of a 4 by 4 grid of paths. How many shortest routes are there from A to B?',
      art: routeMap(rect(4, 4, [[1, 1], [2, 1], [1, 2], [2, 2]]), { to: [4, 4], holes: [[1, 1], [2, 1], [1, 2], [2, 2]], land: RICE, maxw: 290 }), template: '{0} routes', blanks: [{ answer: 34 }],
      hint: 'The point in the centre of the pond has no lines at all. Write 0 there.',
      solution: ['The only point that is lost is the centre of the pond.', 'All routes on a full 4 by 4 grid: 70. Routes through the centre: 6 × 6 = 36.', '70 − 36 = <b>34</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: '<b>TASI</b> is the Tetum word for "sea". Start at the <b>T</b> at the top. Each step goes down to one of the two letters just below. In how many ways can you read the word TASI?',
      art: letterTriangle('TASI'), template: '{0} ways', blanks: [{ answer: 8 }],
      hint: 'Write how many ways reach each letter. The T at the top gets 1.',
      solution: ['Row A: 1, 1. Row S: 1, 2, 1. Row I: 1, 3, 3, 1.', 'Add the bottom row: 1 + 3 + 3 + 1 = <b>8</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'One short piece of road (dashed, ✖) was washed away by the rain and is closed. How many shortest routes are there from A to B?',
      art: routeMap(rect(4, 3), { to: [4, 3], cuts: [[[1, 1], [2, 1]]], maxw: 280 }), template: '{0} routes', blanks: [{ answer: 23 }],
      hint: 'At the corner just right of the closed road, use only the number from below.',
      solution: ['Bottom row: 1 1 1 1 1.', 'Next row: 1, 2, then only 1 (the road from the left is closed), 2, 3.', 'Next row: 1, 3, 4, 6, 9. Top row: 1, 4, 8, 14, <b>23</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Rosa must take a message to her aunt at <b>C</b> on the way to B, and she must keep away from the closed corner ✖. How many shortest routes are there from A to B?',
      art: routeMap(rect(4, 3), { to: [4, 3], marks: { '1,1': 'C' }, blocked: [[3, 2]], maxw: 280 }), template: '{0} routes', blanks: [{ answer: 8 }],
      hint: 'Count A to C. Then count C to B without the ✖ corner. Multiply.',
      solution: ['A to C: 2 routes.', 'C to B without ✖ (start with 1 at C): the row of C: 1 1 1 1; next row: 1 2 0 1; top row: 1 3 3 4. So 4 routes.', '2 × 4 = <b>8</b> routes.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'People have made a diagonal footpath (a shortcut) across two of the fields. You may move right, up, or along a diagonal. How many routes are there from A to B?',
      art: routeMap(rect(3, 2), { to: [3, 2], diag: [[1, 0], [2, 1]], land: RICE, maxw: 240 }), template: '{0} routes', blanks: [{ answer: 16 }],
      hint: 'At the top-right corner of each field with a shortcut, add three numbers: left, below and diagonal.',
      solution: ['Bottom row: 1 1 1 1.', 'Next row: 1, 2, then 2 + 1 + 1 (shortcut) = 4, then 4 + 1 = 5.', 'Top row: 1, 3, then 3 + 4 = 7, then 7 + 5 + 4 (shortcut) = <b>16</b>.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: '<b>MERKADU</b> is the Tetum word for "market". Its letters are arranged in a triangle with 7 rows: 1 letter <b>M</b> at the top, then 2 letters E, 3 letters R, and so on down to 7 letters U. Each step goes down to one of the two letters just below. In how many ways can you read MERKADU?',
      template: '{0} ways', blanks: [{ answer: 64 }],
      hint: 'Each step has 2 choices. How many steps are there?',
      solution: ['There are 6 steps down, each with 2 choices.', '2 × 2 × 2 × 2 × 2 × 2 = <b>64</b>. (Or add the numbers in the bottom row: 1 + 6 + 15 + 20 + 15 + 6 + 1 = 64.)'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Paths run between the gardens of a village. The green corner at the top left is forest under <b>tara bandu</b>: everyone has agreed to let it rest, so there are no paths inside it. You may walk along its edge. How many shortest routes are there from A to B?',
      art: routeMap(L2, { to: [5, 4], maxw: 300, holes: [[0, 2], [1, 2], [0, 3], [1, 3]], holeFill: GREEN, trees: true, label: 'Paths in a 5 by 4 grid; the 2 by 2 corner at the top left is forest with no paths' }), template: '{0} routes', blanks: [{ answer: 105 }],
      hint: 'You cannot walk inside the forest. Write the numbers carefully along its edge.',
      solution: ['The three lowest rows as usual: 1 1 1 1 1 1 / 1 2 3 4 5 6 / 1 3 6 10 15 21.', 'Next row, starting at the edge of the forest (the first corner has only a line from below): 6, 16, 31, 52.', 'Top row: 6, 22, 53, <b>105</b>.'] },
  ],
  adult: '<b>Curriculum link:</b> an <b>extra challenge</b> that goes beyond what most Grade 5 classes do. The page needs only adding and multiplying whole numbers. Maps with gaps train careful, step-by-step work and logical reasoning, which the national curriculum asks for.<br><b>Common mistakes:</b> using a rule for rectangles when the map is not a rectangle; adding a neighbour across a missing line; forgetting the extra number from a shortcut.<br><b>Tip:</b> draw a map on paper or on the ground and let your child write the numbers in. If something is wrong, look at each corner again and ask: "Which lines lead into this corner?" Together you can make a map of your own neighbourhood and count the routes to school.',
};

export default { p5t22: t22, p5t23: t23 };
