// P5 Unit 11 · Overlapping (inclusion and exclusion) — original content, set in Timor-Leste.
import { fig, T, INK, svg } from './draw.js';

const A_ = 'rgba(127,212,207,0.55)', B_ = 'rgba(255,143,177,0.55)', C_ = 'rgba(255,201,74,0.55)';
// overlapping rectangles: [x, y, w, h, colour, label]
function cards(rs, { scale = 22, maxw = 300, label = 'overlapping cards' } = {}) {
  const F = fig({ scale, pad: 30, maxw, label });
  for (const [x, y, w, h, c, l] of rs) { F.rect(x, y, w, h, { fill: c, sw: 2.2 }); if (l) F.text([x + 0.6, y + h - 0.6], l, { size: 13, anchor: 'start' }); }
  return F.render();
}
function slidTriangles() {
  const F = fig({ scale: 18, pad: 42, maxw: 340, label: 'Two identical right-angled triangles, the second slid 3 cm to the right' });
  F.poly([[3, 8], [3, 6], [12, 0], [15, 0]], { fill: 'rgba(255,201,74,0.8)', sw: 0.1 });
  F.poly([[0, 0], [0, 8], [12, 0]], { fill: 'none', sw: 2.4 }).poly([[3, 0], [3, 8], [15, 0]], { fill: 'none', sw: 2.4 });
  F.text([0, 8], 'A', { dx: -12, dy: -4 }).text([0, 0], 'B', { dx: -12, dy: 10 }).text([3, 0], 'E', { dx: 0, dy: 16 }).text([12, 0], 'C', { dx: 0, dy: 16 }).text([15, 0], 'F', { dx: 10, dy: 10 }).text([3, 8], 'D', { dx: 10, dy: -6 }).text([3, 6], 'G', { dx: -12, dy: 2 });
  F.len([0, 0], [3, 0], '3 cm', { off: -26, size: 12 }).len([0, 0], [0, 8], '8 cm', { off: 18, size: 12 });
  F.text([3, 2.6], '6 cm', { dx: 20, size: 12 });
  F.right([0, 0], [0, 8], [3, 0], 8);
  return F.render();
}
function rectTriangles() {
  const F = fig({ scale: 24, pad: 46, maxw: 340, label: 'A rectangle 10 cm by 6 cm with two triangles: one stands on the bottom side, one hangs from the top side' });
  F.rect(0, 0, 10, 6, { fill: '#fff', sw: 2.5 });
  F.poly([[0, 0], [10, 0], [4, 6]], { fill: A_, sw: 2 }).poly([[0, 6], [10, 6], [4, 0]], { fill: B_, sw: 2 });
  F.len([0, 0], [10, 0], '10 cm', { off: -16, size: 12 }).len([10, 0], [10, 6], '6 cm', { off: -24, size: 12 });
  return F.render();
}

// the two scraps of tais: 8 by 5 and 6 by 6, sharing a 3 by 2 rectangle
function scraps() {
  const F = fig({ scale: 24, pad: 38, maxw: 340, label: 'Two pieces of cloth, 8 cm by 5 cm and 6 cm by 6 cm, overlapping in a rectangle 3 cm by 2 cm' });
  F.rect(0, 0, 8, 5, { fill: 'rgba(215,38,61,0.42)', sw: 2.4 }).rect(5, 3, 6, 6, { fill: 'rgba(255,184,28,0.55)', sw: 2.4 });
  F.len([0, 0], [8, 0], '8 cm', { off: -16, size: 13 }).len([0, 5], [0, 0], '5 cm', { off: -20, size: 13 });
  F.len([11, 9], [5, 9], '6 cm', { off: -14, size: 13 }).len([11, 3], [11, 9], '6 cm', { off: -22, size: 13 });
  F.text([6.5, 4], '3 × 2', { size: 14 });
  return F.render();
}
// two square labels, sides 5 cm and 4 cm, sharing a 2 cm square
function squares() {
  const F = fig({ scale: 24, pad: 36, maxw: 260, label: 'Two square labels, of sides 5 cm and 4 cm, overlapping in a square of side 2 cm' });
  F.rect(0, 0, 5, 5, { fill: A_, sw: 2.4 }).rect(3, 3, 4, 4, { fill: B_, sw: 2.4 });
  F.len([0, 0], [5, 0], '5 cm', { off: -16, size: 13 }).len([7, 7], [3, 7], '4 cm', { off: -14, size: 13 });
  F.text([4, 4], '2 cm', { size: 13 });
  return F.render();
}

/* ===================== Topic 25: Overlapping Shapes ===================== */
const t25 = {
  id: 'p5t25',
  title: 'Overlapping Shapes',
  intro: 'When shapes overlap, adding their areas counts the overlap <b>twice</b>. The rule "add everything, then take away what was counted too many times" is called the <b>inclusion–exclusion principle</b>.',
  skills: ['Inclusion–exclusion', 'Covered area', 'Equal-area tricks'],
  explore: {
    setup: 'Rosa makes a card for her grandmother. She glues two scraps of tais onto thick paper: one is <b>8 cm by 5 cm</b>, the other is a <b>6 cm by 6 cm</b> square. They overlap in a <b>3 cm by 2 cm</b> rectangle. How much of the paper do the two scraps cover?',
    art: () => scraps(),
    steps: [
      { who: 'aisyah', mood: 'think', text: '8 × 5 = 40 and 6 × 6 = 36. So is it 76 cm²?' },
      { who: 'leo', text: 'Look at the overlap. It is part of the first scrap AND part of the second scrap, so 76 counts it <b>twice</b>.' },
      { who: 'aisyah', text: 'The overlap is 3 × 2 = 6 cm². I take it away once: 76 − 6 = <b>70 cm²</b>.' },
      { who: 'chloe', text: 'What about three scraps? Add all three, then take away the three overlaps of two. But the middle part, where all three lie, was added 3 times and taken away 3 times. So add it back once!' },
      { who: 'leo', mood: 'think', text: 'For two shapes: <b>covered = A + B − (A and B)</b>. For three shapes: A + B + C − (each overlap of two) + (the part in all three).' },
    ],
  },
  keys: [
    { title: 'Two shapes', text: 'Covered area = first + second − overlap.' },
    { title: 'Only the parts that do not overlap', text: 'Area NOT overlapping = first + second − 2 × overlap.' },
    { title: 'Three shapes', text: 'Covered = A + B + C − (A and B) − (B and C) − (A and C) + (all three).' },
    { title: 'Equal triangles', text: 'A triangle with its base on one side of a rectangle and its tip on the opposite side is half the rectangle.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Zélia sticks two square labels on a jar of honey for the kiosk. Their sides are <b>5 cm</b> and <b>4 cm</b>. They overlap in a square of side <b>2 cm</b>. What area do the labels cover?',
      art: squares(), template: '{0} cm²', blanks: [{ answer: 37 }],
      hint: 'Add the two areas, then take away the overlap once.',
      solution: '25 + 16 − 4 = <b>37 cm²</b>.' },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Tomás\'s family spreads two plastic sheets on the ground to dry coffee. One is a trapezium of area <b>42 m²</b>, the other is a rectangle of area <b>30 m²</b>. They overlap in a square of side <b>2 m</b>. What is the total area of the parts that do <b>not</b> overlap?',
      template: '{0} m²', blanks: [{ answer: 64 }],
      hint: 'Take the overlap away from BOTH sheets.',
      solution: ['Overlap: 2 × 2 = 4 m².', '(42 − 4) + (30 − 4) = 42 + 30 − 2 × 4 = <b>64 m²</b>.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'In a family garden near Aileu, maize grows on <b>50 m²</b> and pumpkin grows on <b>40 m²</b>. On one part, maize and pumpkin grow together. The two crops cover <b>75 m²</b> of ground altogether. How big is the part where they grow together?',
      template: '{0} m²', blanks: [{ answer: 15 }],
      hint: 'Covered = first + second − overlap.',
      solution: '50 + 40 − overlap = 75, so overlap = <b>15 m²</b>.' },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Domingos mends his school bag with two square patches, of sides <b>7 cm</b> and <b>6 cm</b>. The patches overlap. Together they cover <b>79 cm²</b> of the bag. What is the area of the overlap?',
      template: '{0} cm²', blanks: [{ answer: 6 }],
      hint: '49 + 36 is more than 79. Why?',
      solution: '49 + 36 = 85. The overlap was counted twice, so it is 85 − 79 = <b>6 cm²</b>.' },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Five photos, each <b>10 cm by 10 cm</b>, are pinned in a row on the school noticeboard after sports afternoon. Each photo overlaps the next one by a strip <b>2 cm</b> wide. What area of the board do the photos cover?',
      art: cards([[0, 0, 10, 10, A_, ''], [8, 0, 10, 10, B_, ''], [16, 0, 10, 10, C_, ''], [24, 0, 10, 10, A_, ''], [32, 0, 10, 10, B_, '']], { scale: 7, maxw: 330, label: 'Five square photos in a row, each overlapping the next one' }), template: '{0} cm²', blanks: [{ answer: 420 }],
      hint: 'There are 4 overlapping strips, each 2 cm by 10 cm.',
      solution: ['5 × 100 = 500 cm².', '4 overlaps × 20 cm² = 80 cm² counted twice.', '500 − 80 = <b>420 cm²</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A rectangle is <b>10 cm by 6 cm</b>. One triangle stands on its bottom side and one hangs from its top side, with their tips on the opposite sides. The two triangles overlap in a region of <b>15 cm²</b>. What area do the triangles cover, and what area of the rectangle is left uncovered?',
      art: rectTriangles(), template: 'Covered: {0} cm² &nbsp; Uncovered: {1} cm²', blanks: [{ answer: 45, label: 'covered' }, { answer: 15, label: 'uncovered' }],
      hint: 'Each triangle has base 10 cm and height 6 cm. What fraction of the rectangle is each?',
      solution: ['Each triangle: 10 × 6 ÷ 2 = 30 cm², half the rectangle.', 'Covered: 30 + 30 − 15 = <b>45 cm²</b>. Uncovered: 60 − 45 = <b>15 cm²</b>.', 'Notice: the uncovered area always equals the overlap!'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Bui has three stickers: a hexagon, a square and a rectangle. Each has an area of <b>50 cm²</b>. She sticks them on her exercise book, and together they cover <b>120 cm²</b>. The parts where <b>exactly two</b> stickers overlap add up to <b>20 cm²</b>. What is the area of the part where <b>all three</b> stickers overlap?',
      template: '{0} cm²', blanks: [{ answer: 5 }],
      hint: 'In 50 + 50 + 50, parts under exactly 2 stickers are counted twice, and the part under all 3 is counted three times.',
      solution: ['150 = (covered once) + 2 × (exactly two) + 3 × (all three).', 'Covered = (covered once) + (exactly two) + (all three) = 120.', 'Subtract: 30 = (exactly two) + 2 × (all three) = 20 + 2 × (all three).', 'All three: <b>5 cm²</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A right-angled triangle ABC slides <b>3 cm</b> to the right and becomes triangle DEF. The two triangles overlap as shown. AB = <b>8 cm</b>, and GE = <b>6 cm</b>. What is the area of the yellow part DGCF?',
      art: slidTriangles(), template: '{0} cm²', blanks: [{ answer: 21 }],
      hint: 'Yellow = triangle DEF − the shared part GEC. And triangle ABC − GEC is the trapezium ABEG. The two triangles are the same size!',
      solution: ['Yellow = DEF − GEC = ABC − GEC = trapezium ABEG.', 'Trapezium ABEG: parallel sides AB = 8 and GE = 6, height BE = 3.', '(8 + 6) × 3 ÷ 2 = <b>21 cm²</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Olinda sews three square patches A, B and C onto a cloth. Their sides are 4 cm, 4 cm and 6 cm. A and B overlap in 4 cm², B and C in 6 cm², and A and C in 2 cm². There is also a spot of 1 cm² where all three overlap; it is part of each of those overlaps. What area do the patches cover?',
      template: '{0} cm²', blanks: [{ answer: 57 }],
      hint: 'A + B + C − (the three overlaps of two patches) + (the part in all three).',
      solution: ['16 + 16 + 36 = 68.', '68 − (4 + 6 + 2) = 56.', 'The spot in all three was added 3 times and taken away 3 times, so add it back: 56 + 1 = <b>57 cm²</b>.'] },
  ],
  adult: '<b>Curriculum link:</b> uses the area of squares, rectangles, triangles and trapeziums, and builds logical reasoning. Questions g, h and i are an extra challenge. The same idea returns later in sets and Venn diagrams.<br><b>Common mistakes:</b> forgetting that the overlap is counted twice; for "parts that do not overlap", taking the overlap away only once; with three shapes, forgetting to add the middle part back.<br><b>Tip:</b> lay two sheets of old newspaper or two cloths on the floor so that they overlap. Fill them with stones in rows, and let your child see that the stones on the overlap lie on both sheets.',
};

/* ===================== Maths in Life 3: How Many Kinds of Bus Tickets? ===================== */
// a biskota, the big bus to the municipalities: 84 wide, 46 tall, wheels on the ground at y
function biskota(x, y) {
  const sk = `stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"`;
  let g = `<rect x="12" y="-52" width="20" height="11" rx="5" fill="#d9a05b" ${sk}/><rect x="34" y="-50" width="24" height="9" rx="3" fill="#0b8f8c" ${sk}/>`;
  g += `<path d="M2 -8 v-26 q0 -7 7 -7 h62 q7 0 9 7 l4 14 v12z" fill="#ffb81c" ${sk}/><path d="M2 -16 h81" stroke="#d7263d" stroke-width="4"/>`;
  for (let i = 0; i < 4; i++) g += `<rect x="${8 + i * 15}" y="-35" width="11" height="11" rx="2" fill="#e8f7fb" stroke="${INK}" stroke-width="1.8"/>`;
  g += `<path d="M69 -35 h4 q3 0 4 4 l2 9 h-10z" fill="#e8f7fb" stroke="${INK}" stroke-width="1.8"/>`;
  g += [20, 65].map(c => `<circle cx="${c}" cy="-8" r="8" fill="${INK}"/><circle cx="${c}" cy="-8" r="3" fill="#fff"/>`).join('');
  return `<g transform="translate(${x} ${y})">${g}</g>`;
}
function line(stops, { w = 350 } = {}) {
  const n = stops.length, gap = (w - 72) / (n - 1), y = 78;
  let g = biskota(20, y - 12) + `<line x1="36" y1="${y}" x2="${w - 36}" y2="${y}" stroke="#8a8794" stroke-width="9" stroke-linecap="round"/><line x1="36" y1="${y}" x2="${w - 36}" y2="${y}" stroke="#fff" stroke-width="2" stroke-dasharray="8 7"/>`;
  stops.forEach((s, i) => { const x = 36 + i * gap; g += `<circle cx="${x}" cy="${y}" r="9" fill="#fff" stroke="${INK}" stroke-width="2.5"/>` + T(x, y + 27, String.fromCharCode(65 + i), { size: 15 }) + T(x, y + 44, s, { size: 12.5 }); });
  return svg(`0 0 ${w} 132`, g, `A bus line with ${n} stops in order: ${stops.join(', ')}`, `style="max-width:${w}px"`);
}
const STOPS = ['Dili', 'Manatuto', 'Baucau', 'Lautém'];
const l3 = {
  id: 'p5L3',
  title: 'How Many Kinds of Bus Tickets?',
  intro: 'A bus company prints a ticket for every trip between two stops. How many kinds of ticket is that? And how does the company know if a seat is still free? It uses counting, and the overlapping idea from the last topic.',
  skills: ['Counting pairs', 'Overlapping trips', 'Real-life systems'],
  explore: {
    setup: 'The class invents a bus company, the <b>Sunrise Biskota</b>. Its bus leaves <b>A</b> Dili and drives east to <b>D</b> Lautém. On the way it stops at <b>B</b> Manatuto and <b>C</b> Baucau. A ticket shows where you get on and where you get off. How many kinds of ticket are there for this one-way trip?',
    art: () => line(STOPS),
    steps: [
      { who: 'weiming', text: 'From A there are 3 tickets: A→B, A→C, A→D. From B there are 2: B→C, B→D. From C there is 1: C→D. That is 3 + 2 + 1 = <b>6</b> kinds.' },
      { who: 'leo', text: 'Here is another way: choose 2 of the 4 stops. The earlier one is where you get on. That gives 4 × 3 ÷ 2 = <b>6</b> pairs.' },
      { who: 'aisyah', mood: 'think', text: 'Tia Celeste buys a ticket A→B, and Mr Lay buys B→D. Can they have the <b>same seat</b>?' },
      { who: 'chloe', text: 'Yes! Their trips do not overlap. Tia Celeste gets off in Manatuto, and that is where Mr Lay gets on. But a trip A→C overlaps both of theirs.' },
      { who: 'leo', mood: 'think', text: 'So to sell seats, the company checks which trips <b>overlap</b>. A seat is free for your trip only if no other trip on that seat overlaps yours.' },
    ],
  },
  keys: [
    { title: 'One direction', text: 'For n stops: (n − 1) + (n − 2) + … + 1 = n × (n − 1) ÷ 2 kinds of ticket.' },
    { title: 'Both directions', text: 'Double it: n × (n − 1) kinds.' },
    { title: 'Overlapping trips', text: 'Two trips overlap if they share at least one stretch of road between two neighbouring stops.' },
    { title: 'Free seats', text: 'Free seats for a trip = all the seats − the tickets whose trips overlap it (when each ticket has its own seat).' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'On some days the bus from Dili drives on from Lautém to Lospalos. Now the one-way line has <b>5</b> stops. How many kinds of ticket are needed?',
      art: line([...STOPS, 'Lospalos'], { w: 380 }), template: '{0} kinds', blanks: [{ answer: 10 }],
      hint: 'From the first stop there are 4 tickets. From the second there are 3. Go on like this.',
      solution: '4 + 3 + 2 + 1 = <b>10</b> kinds.' },
    { id: 'b', level: 1, type: 'blanks', prompt: 'The next day the bus drives back from Lospalos to Dili, with the same 5 stops. How many kinds of ticket are there for <b>both</b> directions together?',
      template: '{0} kinds', blanks: [{ answer: 20 }],
      hint: 'Every ticket has a partner for the way back, such as A→C and C→A.',
      solution: '10 × 2 = <b>20</b> kinds.' },
    { id: 'c', level: 2, type: 'blanks', prompt: 'A longer one-way line has <b>8</b> stops. How many kinds of ticket are needed?',
      template: '{0} kinds', blanks: [{ answer: 28 }],
      hint: '7 + 6 + 5 + … + 1, or 8 × 7 ÷ 2.',
      solution: '8 × 7 ÷ 2 = <b>28</b> kinds.' },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A one-way line has <b>6</b> stops. A road is repaired, so the bus can go one stop further. This new stop is at the end of the line. How many <b>new</b> kinds of ticket are needed?',
      template: '{0} new kinds', blanks: [{ answer: 6 }],
      hint: 'Which new trips are possible? They all end at the new stop.',
      solution: ['From each of the 6 old stops there is one new ticket to the new stop: <b>6</b> new kinds.', '(Check: 7 × 6 ÷ 2 − 6 × 5 ÷ 2 = 21 − 15 = 6.)'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A one-way line has <b>6</b> stops. Each stop is exactly <b>20 km</b> from the next one. The price depends only on how far you travel, and a longer trip costs more. How many <b>different prices</b> are there?',
      template: '{0} prices', blanks: [{ answer: 5 }],
      hint: 'There are 15 kinds of ticket, but many trips have the same length.',
      solution: 'A trip can be 20, 40, 60, 80 or 100 km long: <b>5</b> different prices.' },
    { id: 'f', level: 3, type: 'blanks', prompt: 'The Sunrise Biskota (A → B → C → D) has <b>40</b> seats. Tickets sold so far: A→B 6, A→C 5, B→C 4, C→D 7, B→D 3. Each ticket has its own seat. How many seats are still free for a trip <b>A→B</b>, and how many for a trip <b>A→D</b>?',
      art: line(STOPS), template: 'A→B: {0} free &nbsp; A→D: {1} free', blanks: [{ answer: 29, label: 'free for A→B' }, { answer: 15, label: 'free for A→D' }],
      hint: 'Which tickets use the road between A and B? For A→D, every ticket overlaps.',
      solution: ['Tickets that use the road from A to B: A→B (6) and A→C (5). That is 11. Free: 40 − 11 = <b>29</b>.', 'Every ticket overlaps A→D: 6 + 5 + 4 + 7 + 3 = 25. Free: 40 − 25 = <b>15</b>.'] },
    { id: 'g', level: 2, type: 'mcq', prompt: 'Which pair of passengers could share one seat on the bus A → B → C → D, one after the other?',
      options: ['A→C and B→D', 'A→B and C→D', 'A→D and B→C', 'B→C and A→C'], answer: 1,
      hint: 'Their trips must not share any stretch of road.',
      solution: 'A→B ends at B, and C→D starts at C. They share no stretch of road, so <b>A→B and C→D</b> can use the same seat.' },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A one-way line needs <b>45</b> kinds of ticket. How many stops does it have?',
      template: '{0} stops', blanks: [{ answer: 10 }],
      hint: 'n × (n − 1) ÷ 2 = 45. Try some numbers.',
      solution: ['n × (n − 1) = 90 = 10 × 9.', 'The line has <b>10</b> stops.'] },
  ],
  adult: '<b>About this page:</b> the bus company, its tickets and its passengers are made up. The stops are real places, in their order on the road east from Dili. Booking systems for buses, ferries and planes can keep a record of which part of a journey each seat is sold for, so that one seat can be sold more than once on the same trip.<br><b>Curriculum link:</b> orderly listing and counting; builds logical reasoning. The rule n × (n − 1) ÷ 2 is an extra challenge.<br><b>Common mistakes:</b> counting A→B and B→A as one kind when the bus runs both ways; thinking that a sold seat is taken for the whole journey.<br><b>Tip:</b> put 5 stones in a line as the stops. Lay a string from one stone to another for each ticket, and count the strings.',
};

export default { p5t25: t25, p5L3: l3 };
