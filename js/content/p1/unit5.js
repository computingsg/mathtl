// P1 Unit 5 · Shape Sense — original content, set in Timor-Leste.
// Topics: points, lines, faces and solids; solid shapes; counting cubes; flat shapes; cutting and joining shapes;
// Maths in Life: why wheels are round; the strong triangle.
import { svg, T, INK } from './draw.js';
import { microlet, palm } from '../../art.js';
import { isoCubes, towers, wall, gridShape } from '../p2/unit5.js';

// one solid icon centred at (cx, cy) about 60 px wide
function solidAt(kind, cx, cy, fill = '#ffd27a') {
  const st = `stroke="${INK}" stroke-width="2" stroke-linejoin="round"`;
  if (kind === 'cube' || kind === 'cuboid') {
    const w = kind === 'cube' ? 40 : 58, h = 40, d = 16, x = cx - (w + d) / 2, y = cy - (h - d) / 2;
    return `<polygon points="${x},${y} ${x + w},${y} ${x + w},${y + h} ${x},${y + h}" fill="${fill}" ${st}/>` +
      `<polygon points="${x},${y} ${x + d},${y - d} ${x + w + d},${y - d} ${x + w},${y}" fill="#fff0c2" ${st}/>` +
      `<polygon points="${x + w},${y} ${x + w + d},${y - d} ${x + w + d},${y + h - d} ${x + w},${y + h}" fill="#ffb347" ${st}/>`;
  }
  if (kind === 'cylinder') return `<path d="M${cx - 22} ${cy - 22} V${cy + 22} A22 8 0 0 0 ${cx + 22} ${cy + 22} V${cy - 22}" fill="${fill}" ${st}/><ellipse cx="${cx}" cy="${cy - 22}" rx="22" ry="8" fill="#fff0c2" ${st}/>`;
  if (kind === 'sphere') return `<circle cx="${cx}" cy="${cy}" r="26" fill="${fill}" ${st}/><ellipse cx="${cx - 9}" cy="${cy - 10}" rx="8" ry="5" fill="#fff" opacity=".7"/>`;
  if (kind === 'cone') return `<path d="M${cx} ${cy - 30} L${cx - 22} ${cy + 22} A22 8 0 0 0 ${cx + 22} ${cy + 22} Z" fill="${fill}" ${st}/><path d="M${cx - 22} ${cy + 22} A22 8 0 0 1 ${cx + 22} ${cy + 22}" fill="none" stroke="${INK}" stroke-width="1.4" stroke-dasharray="4 3"/>`;
  return '';
}
export function solids(kinds, { label = '', names = false } = {}) {
  const W = kinds.length * 76 + 8;
  let g = '';
  kinds.forEach((k, i) => { g += solidAt(k, 42 + i * 76, 46); if (names) g += T(42 + i * 76, 100, k, { size: 12 }); });
  return svg(`0 0 ${W} ${names ? 108 : 86}`, g, label || `solid shapes: ${kinds.join(', ')}`, `style="max-width:${Math.min(W * 1.1, 440)}px"`);
}
// flat shapes in a row: circle, square, rectangle, triangle, semicircle, quarter
function flatAt(kind, cx, cy, fill) {
  const st = `fill="${fill}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"`;
  return {
    circle: `<circle cx="${cx}" cy="${cy}" r="24" ${st}/>`,
    square: `<rect x="${cx - 22}" y="${cy - 22}" width="44" height="44" ${st}/>`,
    rectangle: `<rect x="${cx - 30}" y="${cy - 17}" width="60" height="34" ${st}/>`,
    triangle: `<polygon points="${cx},${cy - 26} ${cx - 26},${cy + 20} ${cx + 26},${cy + 20}" ${st}/>`,
    semicircle: `<path d="M${cx - 26} ${cy + 12} A26 26 0 0 1 ${cx + 26} ${cy + 12} Z" ${st}/>`,
    quarter: `<path d="M${cx - 18} ${cy + 20} V${cy - 22} A42 42 0 0 1 ${cx + 24} ${cy + 20} Z" ${st}/>`,
  }[kind] || '';
}
export function flats(kinds, { label = '', colors = ['#f0523d', '#3fa7d6', '#5ab14a', '#f2a516', '#b54ac4', '#ff9f6b'] } = {}) {
  const W = kinds.length * 72 + 8;
  let g = '';
  kinds.forEach((k, i) => { g += flatAt(k, 40 + i * 72, 40, colors[i % colors.length]); });
  return svg(`0 0 ${W} 80`, g, label || `flat shapes: ${kinds.join(', ')}`, `style="max-width:${Math.min(W * 1.1, 440)}px"`);
}
// point → line → face → solid
function pointToSolid() {
  let g = `<circle cx="30" cy="50" r="5" fill="${INK}"/>` + T(30, 100, 'point', { size: 12 });
  g += `<path d="M58 50 h16 m-5 -5 l5 5 l-5 5" fill="none" stroke="#f0523d" stroke-width="2.2"/>`;
  g += `<line x1="90" y1="50" x2="140" y2="50" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>` + T(115, 100, 'line', { size: 12 });
  g += `<path d="M152 50 h16 m-5 -5 l5 5 l-5 5" fill="none" stroke="#f0523d" stroke-width="2.2"/>`;
  g += `<rect x="184" y="26" width="48" height="48" fill="#3fa7d6" stroke="${INK}" stroke-width="2"/>` + T(208, 100, 'face', { size: 12 });
  g += `<path d="M246 50 h16 m-5 -5 l5 5 l-5 5" fill="none" stroke="#f0523d" stroke-width="2.2"/>`;
  g += solidAt('cube', 306, 54) + T(306, 100, 'solid', { size: 12 });
  return svg('0 0 350 108', g, 'A point moves to make a line, a line moves to make a face, and a face moves to make a solid cube', 'style="max-width:380px"');
}
// things on a kiosk shelf, one of each solid: soap box, milk tin, orange, paper cone
function shelf() {
  const names = ['cuboid', 'cylinder', 'sphere', 'cone'], tint = ['#9fd8ff', '#f4f6fb', '#ff9f3a', '#fff4d1'];
  let g = `<rect x="4" y="76" width="304" height="10" rx="3" fill="#c98b55" stroke="${INK}" stroke-width="2"/>`;
  names.forEach((k, i) => { const x = 42 + i * 76; g += solidAt(k, x, 46, tint[i]) + T(x, 104, k, { size: 12 }); });
  g += `<path d="M96 40 A22 8 0 0 0 140 40 V56 A22 8 0 0 1 96 56 Z" fill="#d7263d" stroke="${INK}" stroke-width="1.6"/>`;
  g += `<path d="M194 21 q8 -10 16 -4 q-6 8 -16 4z" fill="#5ab14a" stroke="${INK}" stroke-width="1.6"/>`;
  return svg('0 0 312 112', g, 'On a kiosk shelf: a box of soap (cuboid), a tin of milk (cylinder), an orange (sphere) and a paper cone (cone)', 'style="max-width:400px"');
}
// a picture made with four stamps: circle sun, triangle roof, square wall, rectangle door
function stampHouse() {
  const st = `stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"`;
  const g = `<rect width="260" height="190" rx="10" fill="#eef9fb"/><path d="M0 172 h260 v8 q0 10 -10 10 h-240 q-10 0 -10 -10z" fill="#ffe7b8"/>` +
    `<circle cx="46" cy="44" r="24" fill="#ffb81c" ${st}/><polygon points="140,16 78,82 202,82" fill="#d7263d" ${st}/><rect x="95" y="82" width="90" height="90" fill="#9fd8ff" ${st}/><rect x="125" y="116" width="30" height="56" fill="#c98b55" ${st}/>` + palm(228, 174, .6);
  return svg('0 0 260 190', g, 'A picture of a house made with four stamps: a circle for the sun, a triangle for the roof, a square for the wall and a rectangle for the door', 'style="max-width:320px"');
}
// square tiles laid in a grid, every tile outlined
function tiles(w, h, { label = '' } = {}) {
  const s = 40;
  let g = '';
  for (let r = 0; r < h; r++) for (let c = 0; c < w; c++) g += `<rect x="${8 + c * s}" y="${8 + r * s}" width="${s}" height="${s}" fill="${(r + c) % 2 ? '#ffe9b3' : '#ffd27a'}" stroke="${INK}" stroke-width="2.4"/>`;
  return svg(`0 0 ${w * s + 16} ${h * s + 16}`, g, label, `style="max-width:${(w * s + 16) * 1.2}px"`);
}
// a microlet drawn with square wheels, above a test of a round wheel and a square wheel
function wheels() {
  let g = `<path d="M110 78 H270" stroke="${INK}" stroke-width="2"/>` + microlet(126, 74, 1);
  for (const cx of [156, 222]) g += `<rect x="${cx - 14}" y="50" width="28" height="28" fill="${INK}" stroke="#fff" stroke-width="1.5"/><circle cx="${cx}" cy="64" r="4" fill="#fff"/>`;
  g += `<line x1="10" y1="186" x2="180" y2="186" stroke="${INK}" stroke-width="2"/><circle cx="50" cy="154" r="32" fill="#ffe9b3" stroke="${INK}" stroke-width="2.4"/>`;
  for (let a = 0; a < 6; a++) { const r = a * Math.PI / 3; g += `<line x1="50" y1="154" x2="${(50 + 32 * Math.cos(r)).toFixed(1)}" y2="${(154 + 32 * Math.sin(r)).toFixed(1)}" stroke="#f0523d" stroke-width="1.6"/>`; }
  g += `<circle cx="50" cy="154" r="4" fill="${INK}"/><path d="M86 154 H176" stroke="#357a2c" stroke-width="2.4" stroke-dasharray="6 4"/>` + T(134, 144, 'stays level', { size: 12, fill: '#08696b' });
  g += `<line x1="210" y1="186" x2="380" y2="186" stroke="${INK}" stroke-width="2"/><rect x="218" y="130" width="56" height="56" fill="#ffe9b3" stroke="${INK}" stroke-width="2.4"/><circle cx="246" cy="158" r="4" fill="${INK}"/>`;
  g += `<path d="M278 158 Q292 136 306 158 Q320 136 334 158 Q348 136 362 158" fill="none" stroke="#f0523d" stroke-width="2.4" stroke-dasharray="6 4"/>` + T(328, 124, 'bumps up and down', { size: 12, fill: '#c8371f' });
  return svg('0 0 390 194', g, 'A microlet drawn with square wheels. Below it, a round wheel with 6 equal spokes keeps its centre at the same height, and a square wheel makes its centre bump up and down', 'style="max-width:440px"');
}
// a bamboo stick, and a knot where sticks are tied
const pole = (x1, y1, x2, y2, c = '#d9b45b') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`;
const loop = P => P.map((p, i) => pole(...p, ...P[(i + 1) % P.length])).join('') + P.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.5" fill="#f0523d" stroke="${INK}" stroke-width="1.6"/>`).join('');
// a square bamboo frame that leans, and a triangle frame that stays firm
function frames() {
  const g = loop([[20, 90], [80, 90], [106, 32], [46, 32]]) + T(63, 114, 'square leans over', { size: 11 }) + loop([[160, 90], [230, 90], [195, 30]]) + T(195, 114, 'triangle stays firm', { size: 11 });
  return svg('0 0 262 122', g, 'A square frame made of 4 bamboo sticks leaning over, and a triangle frame made of 3 bamboo sticks staying firm', 'style="max-width:340px"');
}
// a square gate with one slanted stick (a brace)
function gate() {
  const g = pole(24, 96, 96, 24, '#7cc36a') + loop([[24, 96], [96, 96], [96, 24], [24, 24]]);
  return svg('0 0 120 118', g, 'A square gate made of 4 bamboo sticks, with one more stick from corner to corner', 'style="max-width:170px"');
}
// a frame with k triangles in a row (k + 1 zigzag sticks)
function truss(k) {
  const n = k + 1, w = 60, H = 52, pts = [];
  for (let i = 0; i <= n; i++) pts.push([16 + i * w / 2, i % 2 ? 14 : 14 + H]);
  let g = '';
  for (let i = 0; i < n; i++) g += pole(...pts[i], ...pts[i + 1]);
  for (let i = 0; i + 2 <= n; i++) g += pole(...pts[i], ...pts[i + 2]);
  pts.forEach(([x, y]) => { g += `<circle cx="${x}" cy="${y}" r="5" fill="#f0523d" stroke="${INK}" stroke-width="1.6"/>`; });
  const W = 32 + n * w / 2;
  return svg(`0 0 ${W} ${H + 28}`, g, `A frame made of ${k} triangles in a row`, `style="max-width:${W * 1.4}px"`);
}

// ---------- t11 · Points, lines, faces and solids ----------
const FULL = 'Every tower is full, right down to the floor.';
const t11 = {
  id: 'p1t11',
  title: 'Points, Lines, Faces and Solids',
  intro: 'A <b>point</b> is a tiny dot. Move a point, and it draws a <b>line</b>. Move a line, and it makes a flat <b>face</b>. Move a face, and it makes a <b>solid</b>. A cube is a solid. It has 6 flat faces, 12 straight edges and 8 corners.',
  skills: ['Point, line, face, solid', 'Faces, edges and corners', 'Flat and curved faces'],
  explore: {
    setup: 'Zélia is on the beach at Areia Branca. She pokes a stick into the wet sand and makes a dot. Then she drags the stick and makes a line. Tomás says, "Keep moving things, and we can make a whole solid!" What does he mean?',
    art: () => pointToSolid(),
    steps: [
      { who: 'chloe', mood: 'think', text: 'My dot is a <b>point</b>. I drag the stick. Now I have a <b>line</b>.' },
      { who: 'leo', mood: 'teach', text: 'Now lay the stick flat on the sand. Push it sideways. The line makes the sand flat. That is a <b>face</b>.' },
      { who: 'arjun', text: 'Now I think of a square mat. I lift it straight up. Its path is a box shape: a <b>solid</b>!' },
      { who: 'leo', mood: 'teach', text: 'A cube has <b>6</b> faces. It has <b>12</b> edges, where two faces meet. It has <b>8</b> corners, where edges meet.' },
      { who: 'chloe', mood: 'happy', text: 'Point, line, face, solid. Each one moves to make the next!' },
    ],
  },
  keys: [
    { title: 'Point', text: 'A tiny dot. It shows a place.' },
    { title: 'Line', text: 'A moving point draws a line.' },
    { title: 'Face', text: 'A flat or curved side of a solid.' },
    { title: 'Cube', text: '6 faces, 12 edges, 8 corners.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'A point moves along. What does it make?', options: ['a line', 'a face', 'a solid'], answer: 0,
      hint: 'Think of a pencil tip moving on paper.', solution: ['A moving pencil tip draws <b>a line</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'How many flat <b>faces</b> does a cube have?', art: solids(['cube']),
      template: '{0} faces', blanks: [{ answer: 6 }], hint: 'Count the top, the bottom, and the faces all around.', solution: ['1 on top, 1 at the bottom, and 4 around.', 'A cube has <b>6</b> faces.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'How many <b>corners</b> does a cube have?',
      template: '{0} corners', blanks: [{ answer: 8 }], hint: 'There are 4 corners on top. How many at the bottom?', solution: ['4 corners on top + 4 corners at the bottom.', 'That is <b>8</b> corners.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'How many <b>edges</b> does a cube have?',
      template: '{0} edges', blanks: [{ answer: 12 }], hint: 'Count 4 edges on top and 4 at the bottom. Then count the edges going up.', solution: ['4 on top + 4 at the bottom + 4 going up.', 'That is <b>12</b> edges.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'Which solid has <b>no</b> flat faces at all?', art: solids(['cube', 'cylinder', 'sphere', 'cone'], { names: true }),
      options: ['cube', 'cylinder', 'sphere', 'cone'], answer: 2, hint: 'Which one is round all over?', solution: ['A cube has 6 flat faces. A cylinder has 2. A cone has 1.', 'A <b>sphere</b> is like a ball. It is curved all over.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A milk tin is a cylinder. How many <b>flat</b> faces does it have?', art: solids(['cylinder']),
      template: '{0} flat faces', blanks: [{ answer: 2 }], hint: 'Look at the top and the bottom. The side is curved.', solution: ['The top and the bottom are flat. The side is curved.', 'So it has <b>2</b> flat faces.'] },
    { id: 'g', level: 3, type: 'mcq', prompt: 'Rosa sticks one side of a rectangle card to a pencil. She spins the pencil very fast. What solid does the card seem to make?',
      options: ['a cube', 'a cylinder', 'a cone'], answer: 1, hint: 'The far side of the card goes round in a circle.', solution: ['The far side goes round in a circle. It stays the same height.', 'It looks like a <b>cylinder</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A box of soap is a cuboid. How many faces, edges and corners does it have?', art: solids(['cuboid']),
      template: '{0} faces, {1} edges, {2} corners', blanks: [{ answer: 6 }, { answer: 12 }, { answer: 8 }], hint: 'A cuboid is like a cube that has been stretched.', solution: ['A cuboid has as many parts as a cube. Only the lengths are different.', '<b>6</b> faces, <b>12</b> edges and <b>8</b> corners.'] },
  ],
  adult: '<b>Curriculum link:</b> shapes and space; naming the parts of solids builds the reasoning the national curriculum asks for in siklu 1. A child needs only to count to 12. The point-line-face-solid idea, and counting every edge, are an extra challenge.<br><b>Common mistakes:</b> counting only the faces you can see in a picture; mixing up edges and corners.<br><b>Tip:</b> take a real box. Put a maize grain on each corner of the top, then count the bottom corners too. Run a finger along each edge.',
};

// ---------- t12 · Solid shapes ----------
const t12 = {
  id: 'p1t12',
  title: 'Solid Shapes',
  intro: 'Solid shapes are all around us. A toy block is a <b>cube</b>. A box of soap is a <b>cuboid</b>. A milk tin is a <b>cylinder</b>. A ball is a <b>sphere</b>. A heap of salt is like a <b>cone</b>. Solids with curved faces can <b>roll</b>. Solids with flat faces can <b>stack</b>.',
  skills: ['Name the solids', 'Roll or stack?', 'Spot solids around you'],
  explore: {
    setup: 'Nino and Rosa help at the kiosk of Zélia\'s family, near Comoro market. They put things on a shelf: a box of soap, a tin of milk, an orange and a paper cone for peanuts. Which ones can <b>roll</b> off the shelf? Which ones can they <b>stack</b>?',
    art: () => shelf(),
    steps: [
      { who: 'weiming', mood: 'think', text: 'The soap box is a <b>cuboid</b>. The tin is a <b>cylinder</b>. The orange is a <b>sphere</b>. The paper cone is a <b>cone</b>.' },
      { who: 'leo', mood: 'teach', text: 'A solid with a <b>curved</b> face can roll. A solid with <b>flat</b> faces on the top and the bottom can stack.' },
      { who: 'aisyah', text: 'The orange rolls every way. The tin rolls on its side. But it stands still on its flat end.' },
      { who: 'leo', mood: 'teach', text: 'The cone rolls round in a circle. The cuboid cannot roll, but it stacks very well.' },
      { who: 'weiming', mood: 'happy', text: 'So the orange, the tin and the cone can roll. The boxes and the standing tins can stack!' },
    ],
  },
  keys: [
    { title: 'Cube and cuboid', text: 'All faces are flat. They stack. They do not roll.' },
    { title: 'Cylinder', text: '2 flat faces and 1 curved face. It rolls and it stacks.' },
    { title: 'Sphere', text: '1 curved face. It rolls every way.' },
    { title: 'Cone', text: '1 flat face, 1 curved face and a point.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'A toy block has 6 square faces. They are all the same size. What solid is it?', options: ['cube', 'cylinder', 'sphere', 'cone'], answer: 0,
      hint: 'All its faces are the same square.', solution: ['6 square faces of the same size make a <b>cube</b>.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'Which thing is shaped like a <b>cylinder</b>?', options: ['a football', 'a milk tin', 'a box of soap', 'a paper cone'], answer: 1,
      hint: 'Round top, round bottom, curved side.', solution: ['<b>A milk tin</b> has two round flat faces and a curved side.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Which solid can roll <b>every</b> way?', art: solids(['cube', 'cylinder', 'sphere'], { names: true }),
      options: ['cube', 'cylinder', 'sphere'], answer: 2, hint: 'Which one is curved all over?', solution: ['A cube does not roll. A cylinder rolls only on its side.', 'A <b>sphere</b> rolls every way.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'How many of these solids can roll?', art: solids(['cube', 'sphere', 'cuboid', 'cylinder', 'cone'], { label: 'A cube, a sphere, a cuboid, a cylinder and a cone' }),
      template: '{0} solids', blanks: [{ answer: 3 }], hint: 'Look for a curved face.', solution: ['The sphere, the cylinder and the cone have curved faces.', '<b>3</b> of them can roll.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'Which solid has just <b>one</b> flat face?', options: ['cylinder', 'cone', 'cuboid', 'sphere'], answer: 1,
      hint: 'Think of a heap of salt on a mat. Its bottom is flat.', solution: ['A cylinder has 2 flat faces. A cuboid has 6. A sphere has 0.', 'A <b>cone</b> has 1 flat face.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Zélia wants to build a <b>tall tower</b> that does not fall. Which blocks are best?', options: ['spheres', 'cones', 'cubes'], answer: 2,
      hint: 'Which ones sit flat on top of each other?', solution: ['Spheres roll away. Cones end in a point.', '<b>Cubes</b> sit flat and steady.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Tomás builds a robot. He uses <b>2</b> cuboids, <b>3</b> cylinders, <b>1</b> sphere and <b>2</b> cones. How many of these solids have a <b>curved</b> face?',
      template: '{0} solids', blanks: [{ answer: 6 }], hint: 'Cylinders, spheres and cones have a curved face.', solution: ['3 cylinders + 1 sphere + 2 cones.', '<b>6</b> solids have a curved face.'] },
    { id: 'h', level: 3, type: 'mcq', prompt: 'Look at a solid from the side: you see a <b>triangle</b>. Look from the top: you see a <b>circle</b>. What is it?',
      options: ['a cylinder', 'a cone', 'a sphere', 'a cube'], answer: 1, hint: 'Which solid has a point?', solution: ['From the side, a cone looks like a triangle. From the top, you see its round base.', 'It is <b>a cone</b>.'] },
  ],
  adult: '<b>Curriculum link:</b> shapes and space; sorting solids by their faces builds the logical reasoning asked for in siklu 1. No earlier page is needed. Looking from the side and from the top (question h) is an extra challenge.<br><b>Common mistakes:</b> calling a cube a "square" and a sphere a "circle"; forgetting that a cylinder can stand still on its flat face.<br><b>Tip:</b> go on a shape hunt in the kitchen: tins, boxes, oranges, a bucket. Ask first, "Will it roll?" Then test it.',
};

// ---------- t13 · Counting cubes ----------
const t13 = {
  id: 'p1t13',
  title: 'Counting Cubes',
  intro: 'How do we count a pile of cubes? Count <b>one tower at a time</b>, or <b>one layer at a time</b>. Remember the cubes you <b>cannot see</b>. A cube on top must sit on another cube!',
  skills: ['Count tower by tower', 'Count layer by layer', 'Find the hidden cubes'],
  explore: {
    setup: 'Tomás walked up the steps to Cristo Rei in Dili. At home he builds small steps with wooden cubes. How many cubes does he use?',
    art: () => isoCubes(wall([3, 2, 1]), { label: 'Steps made of cubes in one row: towers 3, 2 and 1 high', maxw: 200 }),
    steps: [
      { who: 'arjun', mood: 'think', text: 'I can see lots of faces. Do I count the faces?' },
      { who: 'leo', mood: 'teach', text: 'No. Count the <b>cubes</b>. Start on the left. How tall is each tower?' },
      { who: 'chloe', text: 'The first tower has 3 cubes. The next has 2. The last has 1.' },
      { who: 'leo', mood: 'teach', text: '3 + 2 + 1 = <b>6</b> cubes. Now count the layers: 3 at the bottom, 2 in the middle, 1 on top.' },
      { who: 'arjun', mood: 'happy', text: 'Both ways give 6. Now I am sure!' },
    ],
  },
  keys: [
    { title: 'Tower by tower', text: 'How tall is each tower? Add the numbers.' },
    { title: 'Layer by layer', text: 'Count the bottom layer. Then count the next one up.' },
    { title: 'Hidden cubes', text: 'A cube is on the floor, or it sits on another cube.' },
    { title: 'Check', text: 'Count in two different ways.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Tiu Domingos piles up boxes at the port in Dili. How many boxes?', art: isoCubes(wall([2, 2, 1, 1]), { label: 'One row of box towers: 2, 2, 1 and 1 high', maxw: 220 }),
      template: '{0} boxes', blanks: [{ answer: 6 }], hint: 'How tall is each tower? Add.', solution: ['2 + 2 + 1 + 1 = <b>6</b> boxes.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'How many cubes?', art: isoCubes(wall([1, 3, 1]), { label: 'One row of cube towers: 1, 3 and 1 high', maxw: 180 }),
      template: '{0} cubes', blanks: [{ answer: 5 }], hint: 'The middle tower is 3 high.', solution: ['1 + 3 + 1 = <b>5</b> cubes.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: `These boxes go on the ferry to Atauro. How many boxes? (${FULL})`, art: isoCubes(towers([[2, 2], [1, 1]]), { label: 'Two rows of boxes: two towers 2 high at the back and two towers 1 high at the front', maxw: 180 }),
      template: '{0} boxes', blanks: [{ answer: 6 }], hint: 'Back row: 2 + 2. Front row: 1 + 1.', solution: ['Back: 2 + 2 = 4. Front: 1 + 1 = 2.', '4 + 2 = <b>6</b> boxes.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: `How many cubes? (${FULL})`, art: isoCubes(towers([[3, 2, 1], [2, 1, 0]]), { label: 'Two rows of towers: back row 3, 2, 1 high; front row 2 and 1 high', maxw: 230 }),
      template: '{0} cubes', blanks: [{ answer: 9 }], hint: 'Count the back row. Then count the front row.', solution: ['Back row: 3 + 2 + 1 = 6. Front row: 2 + 1 = 3.', '6 + 3 = <b>9</b> cubes.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Tia Maria piles up boxes of fish. She wants every tower to be <b>3</b> high. How many <b>more</b> boxes does she need?', art: isoCubes(wall([3, 2, 1]), { label: 'Towers of boxes 3, 2 and 1 high', maxw: 200 }),
      template: '{0} boxes', blanks: [{ answer: 3 }], hint: 'The tower of 2 needs 1 more. What does the tower of 1 need?', solution: ['The tower of 2 needs 1 more. The tower of 1 needs 2 more.', '1 + 2 = <b>3</b> more boxes.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Small cubes make this big cube. How many small cubes? (Some are hidden. Count one layer at a time.)', art: isoCubes(towers([[2, 2], [2, 2]]), { label: 'A big cube made of small cubes: 2 along, 2 back and 2 up', maxw: 160 }),
      template: '{0} cubes', blanks: [{ answer: 8 }], hint: 'The bottom layer has 2 rows of 2.', solution: ['Each layer has 2 + 2 = 4 cubes. There are 2 layers.', '4 + 4 = <b>8</b> cubes.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: `Here are wide steps. How many cubes? (${FULL})`, art: isoCubes(towers([[3, 3, 3], [2, 2, 2], [1, 1, 1]]), { label: 'Wide steps: back row 3 high, middle row 2 high, front row 1 high, with 3 towers in each row', maxw: 250 }),
      template: '{0} cubes', blanks: [{ answer: 18 }], hint: 'Each row has 3 towers of the same height.', solution: ['Back: 3 + 3 + 3 = 9. Middle: 2 + 2 + 2 = 6. Front: 1 + 1 + 1 = 3.', '9 + 6 + 3 = <b>18</b> cubes.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Zélia builds steps in one row. Her towers have 1, 2, 3, 4 and <b>5</b> cubes. How many cubes does she need?',
      template: '{0} cubes', blanks: [{ answer: 15 }], hint: 'Pair them: 1 + 4 and 2 + 3.', solution: ['1 + 2 + 3 + 4 + 5 = (1 + 4) + (2 + 3) + 5.', '5 + 5 + 5 = <b>15</b> cubes.'] },
  ],
  adult: '<b>Curriculum link:</b> number and space together; builds the abstract thinking the national curriculum asks for in siklu 1. A child needs to add small numbers up to 18. Hidden cubes are an extra challenge, and they prepare for volume in later grades.<br><b>Common mistakes:</b> counting faces instead of cubes; forgetting the cubes that hold up the ones you can see.<br><b>Tip:</b> build each pile with matchboxes or small blocks of wood. Take it apart to check the count.',
};

// ---------- t14 · Flat shapes ----------
const t14 = {
  id: 'p1t14',
  title: 'Flat Shapes',
  intro: 'Flat shapes have <b>sides</b> and <b>corners</b>. A <b>triangle</b> has 3 sides and 3 corners. A <b>square</b> has 4 sides, all the same. A <b>rectangle</b> has 4 sides too, and its opposite sides are the same. A <b>circle</b> has no straight sides and no corners. Each flat face of a solid is a flat shape.',
  skills: ['Sides and corners', 'Square or rectangle?', 'Faces of solids'],
  explore: {
    setup: 'Rosa dips blocks in paint. She stamps them on paper to make a picture of a house in Lospalos. She uses a cube, a milk tin, a long block and a roof block. What flat shapes does she get?',
    art: () => stampHouse(),
    steps: [
      { who: 'aisyah', mood: 'think', text: 'I stamp the cube for the wall. It has 4 sides, all the same. It is a <b>square</b>.' },
      { who: 'leo', mood: 'teach', text: 'The flat end of the tin makes the sun. It is a <b>circle</b>. It has no corners.' },
      { who: 'weiming', text: 'The long block makes the door. It has 2 long sides and 2 short sides. It is a <b>rectangle</b>.' },
      { who: 'leo', mood: 'teach', text: 'And the end of the roof block makes the roof. It has 3 sides and 3 corners. It is a <b>triangle</b>.' },
      { who: 'aisyah', mood: 'happy', text: 'Every flat face of a solid is a flat shape!' },
    ],
  },
  keys: [
    { title: 'Triangle', text: '3 sides and 3 corners.' },
    { title: 'Square', text: '4 sides, all the same, and 4 square corners.' },
    { title: 'Rectangle', text: '4 sides and 4 square corners. Opposite sides are the same.' },
    { title: 'Circle', text: 'Round. No straight sides and no corners.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How many sides does a triangle have?', art: flats(['triangle']),
      template: '{0} sides', blanks: [{ answer: 3 }], hint: 'Put a finger on one side. Then go all the way round.', solution: ['A triangle has <b>3</b> sides.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'Which shape has <b>no</b> corners?', art: flats(['square', 'triangle', 'circle', 'rectangle']),
      options: ['square', 'triangle', 'circle', 'rectangle'], answer: 2, hint: 'Which shape is round?', solution: ['A <b>circle</b> has no corners.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'A square and a triangle: how many corners do they have <b>altogether</b>?',
      template: '{0} corners', blanks: [{ answer: 7 }], hint: 'Count the corners of the square. Then add the corners of the triangle.', solution: ['Square: 4 corners. Triangle: 3 corners.', '4 + 3 = <b>7</b> corners.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'Zélia puts paint on the flat end of a <b>milk tin</b>. She stamps it on paper. Which shape does she get?', options: ['a square', 'a circle', 'a triangle'], answer: 1,
      hint: 'The end of a tin is round.', solution: ['The flat end of a cylinder is <b>a circle</b>.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'Which is <b>true</b>?', options: ['Every rectangle is a square.', 'Every square is a rectangle.', 'A circle has 1 corner.'], answer: 1,
      hint: 'A rectangle needs 4 square corners, and its opposite sides must be the same. Does a square have that?', solution: ['A square has 4 square corners. Its opposite sides are the same. So it is a special rectangle.', '<b>Every square is a rectangle.</b> But not every rectangle is a square.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Nino uses bamboo sticks to make <b>2</b> triangles and <b>1</b> square. Each side is one stick. The shapes do not share sticks. How many sticks does he use?',
      template: '{0} sticks', blanks: [{ answer: 10 }], hint: 'How many sticks for one triangle? For one square?', solution: ['2 triangles: 3 + 3 = 6 sticks. 1 square: 4 sticks.', '6 + 4 = <b>10</b> sticks.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A box is a cuboid. Tomás puts it on paper and draws around <b>every</b> face, one time each. How many shapes does he draw?', art: solids(['cuboid']),
      template: '{0} shapes', blanks: [{ answer: 6 }], hint: 'How many faces does a cuboid have?', solution: ['A cuboid has 6 faces.', 'He draws <b>6</b> shapes.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Rosa has a square piece of paper. She cuts off <b>one</b> small corner with one straight cut. How many corners does the paper have now?',
      template: '{0} corners', blanks: [{ answer: 5 }], hint: 'One corner goes away. But the cut makes two new corners.', solution: ['The square had 4 corners. One is cut off, so 3 are left.', 'The cut makes 2 new corners: 3 + 2 = <b>5</b> corners.'] },
  ],
  adult: '<b>Curriculum link:</b> shapes and space; describing shapes by their sides and corners builds the reasoning the national curriculum asks for in siklu 1. It helps to do Solid Shapes first. "Every square is a rectangle" and the cut corner are extra challenges.<br><b>Common mistakes:</b> thinking a square is not a rectangle; thinking a square standing on its corner is a new shape.<br><b>Tip:</b> draw around boxes, tins and lids with a stick in the sand. Then sort the shapes: how many corners?',
};

// ---------- t15 · Cutting and joining shapes ----------
const tri = (c, r, k) => [c, r, k];
const t15 = {
  id: 'p1t15',
  title: 'Cutting and Joining Shapes',
  intro: 'We can <b>cut</b> a shape into smaller shapes. We can <b>join</b> shapes to make new ones. Cut a square from corner to corner, and you get <b>2 triangles</b>. Put two squares side by side, and you get a <b>rectangle</b>. Two half circles make a whole circle.',
  skills: ['Cut a shape into parts', 'Join parts into a new shape', 'Count the pieces'],
  explore: {
    setup: 'The class is making paper flags for the school party. Zélia has a square of yellow paper. She cuts it in half, from corner to corner. What shapes does she get? Can she join them to make a new shape?',
    art: () => gridShape([], 6, 2, { s: 44, half: [tri(0, 0, 'tl'), tri(0, 0, 'br'), tri(2, 0, 'tr'), tri(3, 0, 'tl'), tri(5, 0, 'bl'), tri(5, 1, 'tl')], label: 'A square cut into two triangles, then the same two triangles joined in two other ways to make a bigger triangle' }),
    steps: [
      { who: 'chloe', mood: 'think', text: 'I cut from corner to corner. I get 2 <b>triangles</b>. They are the same size!' },
      { who: 'leo', mood: 'teach', text: 'Put them back together, and you have the <b>square</b> again. Now turn one triangle round.' },
      { who: 'arjun', text: 'Join the long sides: we get the square. Join two short sides: we can get a <b>bigger triangle</b>!' },
      { who: 'leo', mood: 'teach', text: 'Yes! The same 2 pieces can make different shapes. But there is still the same amount of paper.' },
      { who: 'chloe', mood: 'happy', text: 'It is like a puzzle. Next I will try with 4 triangles!' },
    ],
  },
  keys: [
    { title: 'Cut', text: 'Cut a square from corner to corner: 2 triangles.' },
    { title: 'Join', text: '2 squares side by side make a rectangle.' },
    { title: 'Halves', text: '2 half circles make a circle. 4 quarter circles do too.' },
    { title: 'Same paper', text: 'The shape changes. The amount of paper does not.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Avó puts two square mats side by side. What shape do they make together?', art: tiles(2, 1, { label: 'Two squares side by side' }),
      options: ['a triangle', 'a rectangle', 'a circle'], answer: 1, hint: 'It is longer than it is tall.', solution: ['Two squares side by side make <b>a rectangle</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'How many half circles make a whole circle?', art: flats(['semicircle', 'semicircle']),
      template: '{0} half circles', blanks: [{ answer: 2 }], hint: 'Half and half make a whole.', solution: ['<b>2</b> half circles make a circle.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Tia Olinda has a square cloth. She cuts it in half from corner to corner. How many triangles does she get?',
      template: '{0} triangles', blanks: [{ answer: 2 }], hint: 'One cut makes two pieces.', solution: ['One straight cut makes <b>2</b> triangles.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'This is a quarter circle. How many of them make a whole circle?', art: flats(['quarter']),
      template: '{0} quarter circles', blanks: [{ answer: 4 }], hint: '"Quarter" means one of 4 equal parts.', solution: ['<b>4</b> quarter circles make a circle.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A cassava cake is square. Tomás cuts it from corner to corner. Then he cuts it again between the <b>other two</b> corners. How many triangles does he get?',
      template: '{0} triangles', blanks: [{ answer: 4 }], hint: 'Draw a square. The two cuts cross in the middle.', solution: ['The two cuts cross in the middle. They make 4 pieces.', 'Each piece is a triangle: <b>4</b> triangles.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Tiu Mariano puts square tiles on a kitchen floor. How many tiles are there?', art: tiles(3, 2, { label: 'A rectangle made of 2 rows of 3 square tiles' }),
      template: '{0} tiles', blanks: [{ answer: 6 }], hint: '2 rows of 3.', solution: ['3 + 3 = <b>6</b> tiles.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Rosa puts <b>4</b> small squares together. They make <b>one big square</b>. How many squares can she count, big and small?',
      art: tiles(2, 2, { label: 'A big square made of 4 small squares' }),
      template: '{0} squares', blanks: [{ answer: 5 }], hint: 'Count the small ones. Then count the big one.', solution: ['4 small squares + 1 big square.', 'That is <b>5</b> squares.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Nino helps to wrap fish in banana leaf. He cuts a leaf into <b>2</b> pieces. Then he cuts <b>each</b> piece into 2 again. How many pieces does he have?',
      template: '{0} pieces', blanks: [{ answer: 4 }], hint: 'First there are 2 pieces. Then each one becomes 2.', solution: ['After the first cut: 2 pieces.', 'Each piece becomes 2: 2 + 2 = <b>4</b> pieces.'] },
  ],
  adult: '<b>Curriculum link:</b> shapes and space; taking shapes apart and joining them builds problem-solving in siklu 1. It helps to know the names in Flat Shapes first. Half and quarter circles are an extra challenge and prepare for fractions.<br><b>Common mistakes:</b> forgetting the big shape when counting all the squares; thinking there is less paper after a cut.<br><b>Tip:</b> cut paper squares from corner to corner. Give your child 4 triangles and ask, "How many different shapes can you make?"',
};

// ---------- L2 · Why are wheels round? ----------
const L2 = {
  id: 'p1L2',
  title: 'Why Are Wheels Round?',
  intro: 'Look at a circle. Its edge is <b>always the same distance</b> from its centre. So when a round wheel rolls, its centre stays at the <b>same height</b>. The ride is smooth. The centre of a square wheel goes up and down. Bump, bump!',
  skills: ['The centre of a circle', 'Same distance all round', 'Shapes that roll'],
  explore: {
    setup: 'Tomás draws a microlet with <b>square</b> wheels, just for fun. "Why not?" he asks. "A square has 4 equal sides!" Why are real wheels round?',
    art: () => wheels(),
    steps: [
      { who: 'arjun', mood: 'think', text: 'Square wheels look funny. But what is the problem?' },
      { who: 'leo', mood: 'teach', text: 'Look at the <b>centre</b> of each wheel. A bar called the axle goes through it. The axle carries the microlet.' },
      { who: 'chloe', text: 'In the round wheel, every line from the centre to the edge is the same length. So the centre stays at the same height.' },
      { who: 'leo', mood: 'teach', text: 'In the square wheel, a corner is further from the centre than the middle of a side. So the centre goes up and down!' },
      { who: 'arjun', mood: 'happy', text: 'Everybody in the microlet goes bump, bump, bump! Now I know why wheels are round.' },
    ],
  },
  keys: [
    { title: 'Centre', text: 'The middle point of a circle.' },
    { title: 'Same distance', text: 'From the centre to the edge is always the same distance.' },
    { title: 'Smooth ride', text: 'The centre of a round wheel stays at the same height.' },
    { title: 'Corners bump', text: 'A shape with corners makes the centre go up and down.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Which shape makes the <b>smoothest</b> wheel?', art: flats(['square', 'triangle', 'circle']),
      options: ['square', 'triangle', 'circle'], answer: 2, hint: 'Which one has no corners?', solution: ['A <b>circle</b> has no corners, so it rolls smoothly.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'A bicycle wheel has thin bars from the centre to the edge. They are called spokes. Look at one round wheel. Are its spokes the <b>same length</b>?', options: ['Yes, all the same', 'No, they are all different'], answer: 0,
      hint: 'The edge of a circle is always the same distance from the centre.', solution: ['The edge is the same distance from the centre all the way round.', 'So the spokes are <b>all the same</b> length.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'A bicycle has <b>2</b> wheels. A big cart has <b>3</b> wheels. How many wheels do <b>2</b> bicycles and <b>1</b> big cart have?',
      template: '{0} wheels', blanks: [{ answer: 7 }], hint: '2 wheels, 2 wheels and 3 wheels.', solution: ['2 + 2 + 3 = <b>7</b> wheels.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'Tiu Amaro makes a wooden cart. He puts the axle through the <b>centre</b> of each wheel, not near the edge. Why?', options: ['So the ride is smooth', 'So the wheel looks bigger', 'So the wheel is lighter'], answer: 0,
      hint: 'Think of the axle near the edge. Does the cart go up and down?', solution: ['When the wheel rolls, only the centre stays at the same height.', 'So the axle in the centre gives <b>a smooth ride</b>.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'A water tank has a round hole on top. Its round lid is a little <b>bigger</b> than the hole. You can turn the lid any way you like. Can it fall into the tank?', options: ['Yes', 'No'], answer: 1,
      hint: 'A circle has the same width every way.', solution: ['<b>No.</b> Turn the lid any way. It is always wider than the hole.', 'A square lid is not like that. It can fall in through a square hole, because a square is wider from corner to corner.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A spoke goes from the centre to the edge of a wheel. It is <b>30 cm</b> long. How far is it from one edge, through the centre, to the other edge?',
      template: '{0} cm', blanks: [{ answer: 60 }], hint: 'That is two spokes in one straight line.', solution: ['Edge to centre: 30 cm. Centre to the other edge: 30 cm.', '30 + 30 = <b>60 cm</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Zito has a toy truck. Its wheels turn round <b>one</b> time, and the truck moves <b>9 cm</b>. The wheels turn round <b>4</b> times. How far does the truck move?',
      template: '{0} cm', blanks: [{ answer: 36 }], hint: '9 + 9 + 9 + 9.', solution: ['Each turn moves the truck 9 cm.', '9 + 9 + 9 + 9 = <b>36 cm</b>.'] },
    { id: 'h', level: 3, type: 'mcq', prompt: 'Nino wants wheels for a toy cart. Which of these is <b>not</b> a good wheel?', options: ['a coin', 'a bottle top', 'a wooden cube', 'a round lid'], answer: 2,
      hint: 'Which one has corners?', solution: ['A coin, a bottle top and a round lid are circles.', '<b>A wooden cube</b> has corners. The cart would bump.'] },
  ],
  adult: '<b>Curriculum link:</b> shapes and space; asking "why?" about an everyday thing builds the reasoning and the questions the national curriculum asks for in siklu 1. It helps to do Flat Shapes first. Extra challenge: question e uses a fact about circles, that they have the same width in every direction. The words radius and diameter come in later grades.<br><b>Common mistakes:</b> saying "it is round so it rolls" without looking at the centre; mixing up the edge and the centre.<br><b>Tip:</b> roll a tin lid and a wooden block across the table. Watch the centre of each one.',
};

// ---------- L3 · The strong triangle ----------
const L3 = {
  id: 'p1L3',
  title: 'The Strong Triangle',
  intro: 'Tie 4 sticks to make a square. Push a corner: it <b>leans over</b>. Now tie 3 sticks to make a triangle. Push it: it <b>stays firm</b>. The 3 sides of a triangle can make only one shape. That is why roofs, bridges and gates often have triangles.',
  skills: ['Triangles stay firm', 'A brace makes triangles', 'Count triangles in frames'],
  explore: {
    setup: 'Goats eat the vegetables in the school garden! Nino and Rosa want to make a gate. Nino ties 4 bamboo sticks into a square. He pushes it, and it leans over. Rosa ties 3 sticks into a triangle. It stays firm. How can Nino make his square firm?',
    art: () => frames(),
    steps: [
      { who: 'weiming', mood: 'think', text: 'My square leans over. The sticks are still the same length. Why does it move?' },
      { who: 'leo', mood: 'teach', text: 'With 4 sticks, the corners can still turn. With 3 sticks, there is only <b>one</b> shape to make.' },
      { who: 'aisyah', text: 'Nino, add one more stick! Tie it from one corner to the opposite corner.' },
      { who: 'leo', mood: 'teach', text: 'That stick is called a <b>brace</b>. It cuts the square into <b>2 triangles</b>. Now the gate is firm.' },
      { who: 'weiming', mood: 'happy', text: 'So that is why gates have a slanted stick! Now the goats must stay outside.' },
    ],
  },
  keys: [
    { title: 'Firm', text: 'Push a triangle. It keeps its shape.' },
    { title: 'It leans', text: 'A square or a rectangle of sticks can lean over.' },
    { title: 'Brace', text: 'A stick from corner to corner makes 2 triangles.' },
    { title: 'Look around', text: 'Find triangles in roofs, bridges, gates and bicycles.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Which frame stays firm when you push it?', options: ['a square frame', 'a triangle frame'], answer: 1,
      hint: 'Which one did Rosa make?', solution: ['<b>A triangle frame</b> cannot change its shape.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'How many sticks do you need to make one triangle frame?', template: '{0} sticks', blanks: [{ answer: 3 }],
      hint: 'One stick for each side.', solution: ['A triangle has 3 sides, so it needs <b>3</b> sticks.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'This square gate has <b>one</b> brace, from corner to corner. How many triangles does it make?', art: gate(),
      template: '{0} triangles', blanks: [{ answer: 2 }], hint: 'The brace cuts the square in two.', solution: ['The brace cuts the square into <b>2</b> triangles.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A square gate has 4 sides. Each side is one stick. The gate has <b>one</b> brace too. How many sticks are there?', template: '{0} sticks', blanks: [{ answer: 5 }],
      hint: 'Count the sides. Then add the brace.', solution: ['4 + 1 = <b>5</b> sticks.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A small bridge has triangles in a row on its side. How many triangles can you see?', art: truss(5),
      template: '{0} triangles', blanks: [{ answer: 5 }], hint: 'Start on the left. Some triangles point up and some point down.', solution: ['There are <b>5</b> triangles in a row.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Rosa makes <b>3</b> triangle frames to hold up a rack for drying fish. The frames do not share sticks. How many sticks does she use?', template: '{0} sticks', blanks: [{ answer: 9 }],
      hint: '3 sticks for each triangle.', solution: ['3 + 3 + 3 = <b>9</b> sticks.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Tiu Zito makes a frame for a roof. It has <b>3</b> triangles in a row, and they <b>share</b> sticks. Each new triangle needs only <b>2</b> more sticks. How many sticks does he use?',
      art: truss(3), template: '{0} sticks', blanks: [{ answer: 7 }], hint: 'The first triangle needs 3 sticks.', solution: ['First triangle: 3 sticks. Each of the next 2 triangles: 2 sticks.', '3 + 2 + 2 = <b>7</b> sticks.'] },
    { id: 'h', level: 3, type: 'mcq', prompt: 'Which of these has <b>no</b> triangles to keep it firm?', options: ['a bridge with slanted bars', 'a triangle roof frame', 'a square gate with no brace', 'a square gate with a brace'], answer: 2,
      hint: 'Which one has no slanted stick?', solution: ['A slanted bar or a brace makes triangles.', '<b>A square gate with no brace</b> has no triangles. It can lean over.'] },
  ],
  adult: '<b>Curriculum link:</b> shapes and space; testing an idea with real sticks builds the problem-solving the national curriculum asks for in siklu 1. It helps to know triangle, square and rectangle first. Extra challenge: the reason behind it. Three fixed lengths make only one triangle, but four sticks with loose corners can make many shapes, so builders add a brace.<br><b>Common mistakes:</b> thinking thicker sticks stop a square from leaning; in question e, counting only the triangles that point up.<br><b>Tip:</b> tie sticks or straws with string, push the corners, and look for braces on gates and roofs near your home.',
};

export default { p1t11: t11, p1t12: t12, p1t13: t13, p1t14: t14, p1t15: t15, p1L2: L2, p1L3: L3 };
