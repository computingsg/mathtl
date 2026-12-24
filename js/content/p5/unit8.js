// P5 Unit 8 · Use Equations — original content, set in Timor-Leste.
import { T, INK, svg } from './draw.js';
import { palm, tree, cloud } from '../../art.js';
import { frac } from '../../format.js';

// simple bar model: rows of [label, [[width, colour, text], ...]]
function bars(rows, { u = 26, w = 340, label = 'Bar model' } = {}) {
  let g = '', y = 8;
  rows.forEach(([lab, segs]) => {
    g += T(4, y + 19, lab, { size: 12, anchor: 'start' });
    let x = 96;
    segs.forEach(([n, c, t]) => { g += `<rect x="${x}" y="${y}" width="${n * u}" height="28" fill="${c}" stroke="${INK}" stroke-width="1.8"/>`; if (t) g += T(x + n * u / 2, y + 19, t, { size: 12 }); x += n * u; });
    y += 40;
  });
  return svg(`0 0 ${w} ${y}`, g, label, `style="max-width:${w + 10}px"`);
}
// a straight beach road with two walkers coming towards each other
function road(len, la, lb, { w = 340 } = {}) {
  const wave = y => `<path d="M0 ${y} ${'q10 -6 20 0 t20 0 '.repeat(9)}" fill="none" stroke="#fff" stroke-width="2" opacity=".8"/>`;
  const g = `<rect width="${w}" height="120" rx="12" fill="#ffe7b8"/><path d="M0 12 q0 -12 12 -12 h${w - 24} q12 0 12 12 v18 H0z" fill="#3fa7d6"/>${wave(12)}${wave(23)}`
    + `${palm(w / 2 - 36, 60, .3)}${palm(w / 2 + 24, 60, .3)}`
    + `<rect x="0" y="62" width="${w}" height="16" fill="#8d8577"/><path d="M8 70 h${w - 16}" stroke="#fff" stroke-width="2" stroke-dasharray="10 8"/>`
    + `<circle cx="20" cy="70" r="8" fill="#d7263d" stroke="${INK}" stroke-width="2"/><circle cx="${w - 20}" cy="70" r="8" fill="#ffb81c" stroke="${INK}" stroke-width="2"/>`
    + T(10, 52, la, { size: 12, anchor: 'start' }) + T(w - 10, 52, lb, { size: 12, anchor: 'end' })
    + `<path d="M36 90 h56 M86 85 l7 5 l-7 5 M${w - 36} 90 h-56 M${w - 86} 85 l-7 5 l7 5" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`
    + `<path d="M20 100 v10 M${w - 20} 100 v10 M20 105 H${w / 2 - 32} M${w / 2 + 32} 105 H${w - 20}" stroke="${INK}" stroke-width="1.6"/>` + T(w / 2, 110, len, { size: 14 });
  return svg(`0 0 ${w} 120`, g, 'Two walkers on a straight beach road moving towards each other', `style="max-width:${w + 10}px"`);
}
const Y = '#ffb81c', P = '#ff9c85', G = '#7fd4cf';
const O = `stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`;
// one chicken (2 legs) and one goat (4 legs), to show what a head and legs are worth
function chickenGoat() {
  const g = `<rect width="320" height="136" rx="14" fill="#c9ecf0"/><path d="M0 98 q90 -10 170 -2 t150 -2 V136 H0z" fill="#9ad58b"/>${cloud(128, 8, .6)}
    <path d="M70 86 v22 M70 108 l-7 5 M70 108 l7 5 M86 86 v22 M86 108 l-7 5 M86 108 l7 5" fill="none" stroke="#e08a00" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M44 66 q-14 -16 -8 -30 q12 4 16 20 q12 8 26 -2 q0 -20 14 -24 q16 0 16 18 q0 40 -30 42 q-28 0 -34 -24z" fill="#f0803d" ${O}/><path d="M60 62 q10 14 26 4" fill="none" ${O}/>
    <path d="M82 31 q-2 -10 5 -7 q3 -8 8 -1 q8 -4 6 7z" fill="#d7263d" ${O}/><path d="M107 40 l12 5 l-12 5z" fill="#ffb81c" ${O}/><circle cx="97" cy="41" r="2.6" fill="${INK}"/>
    <path d="M196 82 v30 h8 v-28 M210 84 v28 h8 v-28 M242 84 v28 h8 v-28 M256 82 v30 h8 v-30" fill="#e8dcc4" ${O}/>
    <path d="M188 58 q34 -12 76 -2 q10 16 2 30 q-36 10 -74 2 q-10 -14 -4 -30z" fill="#fff6e4" ${O}/><path d="M188 58 q-10 -6 -8 -14 q8 2 12 12z" fill="#fff6e4" ${O}/>
    <path d="M258 58 l8 -26 q14 -8 24 6 l8 14 q-4 8 -14 6 l-8 -2 l-6 14z" fill="#fff6e4" ${O}/><path d="M268 32 q-4 -14 -14 -14 M276 29 q2 -14 -8 -18" fill="none" ${O} stroke-width="4"/><path d="M262 36 q-12 0 -14 8 q10 2 16 -2z" fill="#e8dcc4" ${O}/><circle cx="279" cy="40" r="2.4" fill="${INK}"/><path d="M286 59 q0 8 -3 11" fill="none" ${O}/>`
    + T(80, 130, '1 head, 2 legs', { size: 13 }) + T(232, 130, '1 head, 4 legs', { size: 13 });
  return svg('0 0 320 136', g, 'A chicken with 2 legs and a goat with 4 legs', 'style="max-width:340px"');
}
// two river banks joined by a footbridge, seen in the dry season
function riverBridge(a, b) {
  const stones = [[128, 118], [150, 130], [196, 122], [214, 134], [140, 40], [206, 36]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="${8 + i % 3 * 2}" ry="5" fill="#c9c2b4" stroke="${INK}" stroke-width="1.6"/>`).join('');
  const planks = Array.from({ length: 11 }, (_, i) => `<path d="M${117 + i * 10.5} 74 v14" stroke="#8a4b22" stroke-width="2"/>`).join('');
  const g = `<rect width="340" height="146" rx="14" fill="#9ad58b"/><path d="M112 0 h116 q-14 40 0 74 t-2 72 h-112 q12 -40 0 -74 t-2 -72z" fill="#efe3c6"/><path d="M150 0 h42 q-14 40 2 74 t-6 72 h-36 q10 -40 -4 -74 t2 -72z" fill="#3fa7d6"/>${stones}
    <rect x="110" y="73" width="120" height="16" fill="#d9a05b" stroke="${INK}" stroke-width="2.2"/>${planks}<path d="M110 66 h120 M112 66 v10 M141 66 v8 M170 66 v8 M199 66 v8 M228 66 v10" stroke="${INK}" stroke-width="2.4"/>
    ${tree(40, 58, .5)}${palm(300, 62, .46)}` + T(52, 88, a, { size: 12 }) + T(286, 88, b, { size: 12 });
  return svg('0 0 340 146', g, 'Two river banks joined by a footbridge, with a group on each bank', 'style="max-width:360px"');
}

/* ===================== Topic 20: Journey Problems with Equations ===================== */
const t20 = {
  id: 'p5t20',
  title: 'Journey Problems with Equations',
  intro: 'When a journey problem has an unknown distance or time, give it a name: a box ▢ or a letter. Then write what you know as an equation and solve it step by step.',
  skills: ['Distance = speed × time', 'Writing an equation', 'Two-part journeys'],
  explore: {
    setup: 'On Atauro, Nino cycles along the coast road to his grandmother\'s house at <b>12 km/h</b> to bring her some fresh fish. When he is ready to leave, his tyre is flat. Never mind! He walks home along the same road at <b>4 km/h</b>, pushing the bicycle. The two journeys together take <b>2 hours</b>. How far is it to his grandmother\'s house?',
    steps: [
      { who: 'chloe', mood: 'think', text: 'We know the speeds and the total time, but not the distance or the time for each part.' },
      { who: 'leo', text: 'Call the distance <b>d km</b>. Time = distance ÷ speed. Going takes <b>d ÷ 12</b> hours and coming back takes <b>d ÷ 4</b> hours.' },
      { who: 'aisyah', text: 'The two times add up to 2 hours: <b>d ÷ 12 + d ÷ 4 = 2</b>.' },
      { who: 'arjun', text: 'd ÷ 4 is the same as 3 lots of d ÷ 12. So 4 lots of (d ÷ 12) make 2 hours, and d ÷ 12 = ' + frac(1, 2) + ' hour. That means d = 12 × ' + frac(1, 2) + ' = <b>6 km</b>!' },
      { who: 'leo', mood: 'think', text: 'Check: 6 km at 12 km/h takes ' + frac(1, 2) + ' hour, and 6 km at 4 km/h takes 1' + frac(1, 2) + ' hours. Together: 2 hours ✓. Naming the unknown turned a puzzle into an equation.' },
    ],
  },
  keys: [
    { title: 'Name the unknown', text: 'Choose what you don\'t know (a distance or a time) and call it ▢ or a letter.' },
    { title: 'Speed, distance, time', text: 'Distance = speed × time. Time = distance ÷ speed. Write each part of the journey this way.' },
    { title: 'Find what is equal', text: 'Look for two things that must be equal: the same distance, the same total time, or the same meeting time.' },
    { title: 'Check in the story', text: 'Put your answer back into every sentence of the problem.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Rosa and Zélia stand <b>900 m</b> apart on the beach road at Areia Branca. They walk towards each other, Rosa at <b>40 m/min</b> and Zélia at <b>60 m/min</b>. After how many minutes do they meet?',
      template: '{0} minutes', blanks: [{ answer: 9 }],
      art: road('900 m', 'Rosa 40 m/min', 'Zélia 60 m/min'),
      hint: 'Let the time be t minutes. Together they cover 40 × t + 60 × t metres.',
      solution: ['40 × t + 60 × t = 900, so 100 × t = 900.', 't = <b>9 minutes</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A big bus leaves Baucau for Lospalos at <b>600 m/min</b>. <b>10 minutes</b> later a car leaves the same place on the same road at <b>900 m/min</b>. How many minutes after it sets off does the car catch up with the bus?',
      template: '{0} minutes', blanks: [{ answer: 20 }],
      hint: 'Let the car drive for t minutes. The bus has then driven for t + 10 minutes. Both have gone the same distance.',
      solution: ['900 × t = 600 × (t + 10) = 600 × t + 6000.', '300 × t = 6000, so t = <b>20 minutes</b>.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'Tomás cycles up a long hill road in Ermera at <b>10 km/h</b> and comes back down the same road at <b>15 km/h</b>. What is his <b>average speed</b> for the whole trip, up and down?',
      template: '{0} km/h', blanks: [{ answer: 12 }],
      hint: 'It is not (10 + 15) ÷ 2! Choose a length for the road, say 30 km, and find the total time.',
      solution: ['Suppose the road is 30 km long (any length works).', 'Up: 30 ÷ 10 = 3 hours. Down: 30 ÷ 15 = 2 hours.', 'Average speed = total distance ÷ total time = 60 ÷ 5 = <b>12 km/h</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Amaro is training for sports day. He runs from home to the beach at <b>10 km/h</b> and walks back along the same road at <b>5 km/h</b>. Going and coming back takes <b>1' + frac(1, 2) + ' hours</b> altogether. How far is the beach from his home?',
      template: '{0} km', blanks: [{ answer: 5 }],
      hint: 'd ÷ 10 + d ÷ 5 = 1' + frac(1, 2) + '. The walk back takes twice as long as the run.',
      solution: ['The walk takes twice as long as the run, so the run is ' + frac(1, 3) + ' of 1' + frac(1, 2) + ' hours = ' + frac(1, 2) + ' hour.', 'd = 10 × ' + frac(1, 2) + ' = <b>5 km</b>.', 'Check: 5 ÷ 5 = 1 hour back; ' + frac(1, 2) + ' + 1 = 1' + frac(1, 2) + ' hours ✓'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'If Joaninha walks to school at <b>80 m/min</b>, she arrives exactly on time for the flag-raising. If she leaves at the same time but walks at <b>60 m/min</b>, she is <b>5 minutes late</b>. How far is her school?',
      template: '{0} m', blanks: [{ answer: 1200 }],
      hint: 'Let the on-time journey take t minutes. Then 80 × t = 60 × (t + 5).',
      solution: ['80 × t = 60 × t + 300, so 20 × t = 300 and t = 15 minutes.', 'Distance = 80 × 15 = <b>1200 m</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Edio and Lurdes start at the same moment from the two ends of a <b>4 km</b> village road and come towards each other. Edio walks at <b>5 km/h</b> and Lurdes cycles slowly at <b>7 km/h</b>. Edio\'s dog Bobi runs at <b>15 km/h</b>, back and forth between them, until they meet. When do they meet, and how far does Bobi run altogether?',
      template: 'They meet after {0} minutes. Bobi runs {1} km.', blanks: [{ answer: 20, label: 'minutes' }, { answer: 5, label: 'km run by Bobi' }],
      hint: 'Don\'t follow Bobi back and forth! First find how long it is until they meet. Bobi runs for exactly that long.',
      solution: ['Together they close 5 + 7 = 12 km every hour. 4 ÷ 12 = ' + frac(1, 3) + ' hour = <b>20 minutes</b>.', 'Bobi runs for ' + frac(1, 3) + ' hour at 15 km/h: 15 × ' + frac(1, 3) + ' = <b>5 km</b>.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'In the sea near Atauro, a fishing boat moves at <b>80 m/min</b> when it goes with the current and at <b>60 m/min</b> when it goes against the current. The engine works the same all the time. What is the boat\'s speed in still water, and how fast is the current?',
      template: 'Still water: {0} m/min &nbsp; Current: {1} m/min', blanks: [{ answer: 70, label: 'still-water speed' }, { answer: 10, label: 'current' }],
      hint: 'With the current = boat + current. Against the current = boat − current.',
      solution: ['Boat + current = 80 and boat − current = 60.', 'Adding: 2 × boat = 140, so boat = <b>70 m/min</b> and current = <b>10 m/min</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'On a windy day near Suai, Zito cycles along the flat road to his uncle\'s house. Going, he rides <b>against</b> the wind at <b>12 km/h</b>. Coming home by the same road, he rides <b>with</b> the wind at <b>20 km/h</b>. The two rides take <b>2 hours</b> altogether. How far is it to his uncle\'s house?',
      template: '{0} km', blanks: [{ answer: 15 }],
      hint: 'd ÷ 12 + d ÷ 20 = 2. Use 60 as a common multiple: d ÷ 12 is the same as 5 × d ÷ 60.',
      solution: ['d ÷ 12 + d ÷ 20 = 5d ÷ 60 + 3d ÷ 60 = 8d ÷ 60 = 2. (5d means 5 × d.)', '8d = 120, so d = <b>15 km</b>.', 'Check: 15 ÷ 12 = 1' + frac(1, 4) + ' hours, 15 ÷ 20 = ' + frac(3, 4) + ' hour, total 2 hours ✓'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A truck carries tables and chairs to a wedding in the hills. If it drives at <b>30 km/h</b>, it arrives <b>10 minutes late</b>. If it leaves at the same time and drives at <b>40 km/h</b>, it arrives <b>5 minutes early</b>. How far is it to the wedding?',
      template: '{0} km', blanks: [{ answer: 30 }],
      hint: 'The two journeys differ by 15 minutes = ' + frac(1, 4) + ' hour. So d ÷ 30 − d ÷ 40 = ' + frac(1, 4) + '.',
      solution: ['d ÷ 30 − d ÷ 40 = 4d ÷ 120 − 3d ÷ 120 = d ÷ 120. (4d means 4 × d.)', 'd ÷ 120 = ' + frac(1, 4) + ', so d = <b>30 km</b>.', 'Check: 30 km takes 1 hour at 30 km/h and 45 minutes at 40 km/h: 15 minutes apart ✓'] },
  ],
  adult: '<b>Curriculum link:</b> an <b>extra challenge</b> that goes beyond what most Grade 5 classes do. The page needs the idea of speed (kilometres in one hour, metres in one minute) and simple fractions. Children name an unknown (a box or a letter) and solve easy equations by reasoning ("4 lots of ▢ make 2"), which builds the problem-solving the national curriculum asks for by the end of siklu 2. Every question can also be solved with a bar model.<br><b>Common mistakes:</b> finding the average of two speeds directly (question c); forgetting the head start in time (b, e); following the dog back and forth (f).<br><b>Tip:</b> ask your child to say each equation as a sentence: "time going plus time coming back equals two hours". On your next walk together, count the minutes and pace out the metres to find your own walking speed.',
};

/* ===================== Topic 21: Heads and Legs with Equations ===================== */
const t21 = {
  id: 'p5t21',
  title: 'Heads and Legs with Equations',
  intro: 'Chickens and goats, cars and motorbikes, right and wrong answers: two kinds of things mixed together. Name one unknown, write the total, and the equation does the rest.',
  skills: ['Supposition', 'One unknown', 'Checking both totals'],
  explore: {
    setup: 'Behind a house in Viqueque, chickens and goats rest in the shade of a big tree. Rosa counts <b>20 heads</b>. Tomás counts <b>56 legs</b>. How many of each animal are there?',
    art: () => chickenGoat(),
    steps: [
      { who: 'aisyah', mood: 'think', text: 'Every animal has one head, but chickens have 2 legs and goats have 4.' },
      { who: 'leo', text: 'Way 1, suppose: if all 20 were chickens, there would be 40 legs. We have 16 more. Each goat adds 2 legs, so 16 ÷ 2 = <b>8 goats</b>.', art: () => bars([['20 chickens?', [[10, Y, '40 legs']]], ['real count', [[10, Y, '40 legs'], [4, P, '+16']]]], { u: 16, label: 'Comparing 40 legs with 56 legs' }) },
      { who: 'weiming', text: 'Way 2, equation: call the number of goats <b>g</b>. Then there are 20 − g chickens. Legs: 4 × g + 2 × (20 − g) = 56.' },
      { who: 'chloe', text: 'That is 4g + 40 − 2g = 56 (4g means 4 × g), so 2g = 16 and g = 8. Goats: <b>8</b>. Chickens: 20 − 8 = <b>12</b>.' },
      { who: 'leo', mood: 'think', text: 'Check both totals: 8 + 12 = 20 heads ✓ and 32 + 24 = 56 legs ✓. Both ways give the same answer; the equation is just the supposition written down.' },
    ],
  },
  keys: [
    { title: 'Suppose all the same', text: 'Pretend everything is the first kind. The difference in the total tells you how many of the second kind.' },
    { title: 'Or name one unknown', text: 'Call one kind ▢ or a letter. The other kind is (total − ▢).' },
    { title: 'Penalties count too', text: 'When marks are taken away for mistakes, each wrong answer loses the marks you would have got <b>and</b> the penalty.' },
    { title: 'Check both totals', text: 'Your answer must fit the number of heads (or things) and the number of legs (or marks).' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Tiu Mariano keeps chickens and pigs. There are <b>15</b> heads and <b>48</b> legs. How many of each?',
      template: '{0} chickens, {1} pigs', blanks: [{ answer: 6, label: 'chickens' }, { answer: 9, label: 'pigs' }],
      hint: 'If all 15 were chickens: 30 legs. How many legs are missing?',
      solution: ['All chickens: 30 legs. Missing: 48 − 30 = 18.', 'Each pig adds 2: 18 ÷ 2 = <b>9</b> pigs, 15 − 9 = <b>6</b> chickens.', 'Check: 9 × 4 + 6 × 2 = 36 + 12 = 48 legs ✓'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'At the port in Dili, <b>30</b> cars and motorbikes wait for the ferry. They have <b>100</b> wheels altogether. How many of each?',
      template: '{0} cars, {1} motorbikes', blanks: [{ answer: 20, label: 'cars' }, { answer: 10, label: 'motorbikes' }],
      hint: 'Call the number of cars c: 4 × c + 2 × (30 − c) = 100.',
      solution: ['4c + 60 − 2c = 100, so 2c = 40. (4c means 4 × c.)', 'c = <b>20</b> cars and 30 − 20 = <b>10</b> motorbikes.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'Pupils look carefully under the leaves in the school garden. They count spiders (8 legs) and beetles (6 legs): <b>18</b> small animals with <b>124</b> legs. How many of each?',
      template: '{0} spiders, {1} beetles', blanks: [{ answer: 8, label: 'spiders' }, { answer: 10, label: 'beetles' }],
      hint: 'If all were beetles: 18 × 6 = 108 legs.',
      solution: ['All beetles: 108 legs. Extra: 124 − 108 = 16.', 'Each spider adds 2: 16 ÷ 2 = <b>8 spiders</b>, 18 − 8 = <b>10 beetles</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A maths quiz has <b>25</b> questions. Each correct answer earns <b>4</b> marks and each wrong answer <b>loses 1</b> mark. Agostinha answers all the questions and scores <b>70</b>. How many did she get right?',
      template: '{0} correct', blanks: [{ answer: 19 }],
      hint: 'All correct would be 100 marks. Each wrong answer costs 4 + 1 = 5 marks.',
      solution: ['All correct: 100. Lost: 100 − 70 = 30.', 'Each wrong answer costs 5, so 30 ÷ 5 = 6 wrong.', 'Correct: 25 − 6 = <b>19</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'On a hot morning, Zélia\'s family kiosk sells <b>25</b> bottles of water. A small bottle costs <b>30 centavos</b> and a large bottle costs <b>50 centavos</b>. The money comes to <b>$10.50</b>. How many large bottles did they sell?',
      template: '{0} large bottles', blanks: [{ answer: 15 }],
      hint: 'Work in centavos: $10.50 = 1050 centavos. If all 25 were small bottles: 750 centavos.',
      solution: ['All small: 25 × 30 = 750 centavos. Extra: 1050 − 750 = 300 centavos.', 'Each large bottle costs 20 centavos more: 300 ÷ 20 = <b>15</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Natalino carries <b>100</b> eggs to the market for his neighbours. He earns <b>5 centavos</b> for each egg that arrives whole, but he pays <b>15 centavos</b> for each egg that breaks. At the end he has earned <b>$3.60</b>. How many eggs broke?',
      template: '{0} eggs', blanks: [{ answer: 7 }],
      hint: 'If no eggs broke, he would earn 500 centavos. Each broken egg costs him 5 + 15 = 20 centavos.',
      solution: ['$3.60 = 360 centavos, and 500 − 360 = 140 centavos less.', '140 ÷ 20 = <b>7</b> broken eggs.', 'Check: 93 × 5 − 7 × 15 = 465 − 105 = 360 ✓'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'On a Saturday afternoon in Largo de Lecidere, children ride bicycles (2 wheels) and tricycles (3 wheels). There are <b>30</b> of them, with <b>72</b> wheels. How many of each?',
      template: '{0} tricycles, {1} bicycles', blanks: [{ answer: 12, label: 'tricycles' }, { answer: 18, label: 'bicycles' }],
      hint: 'If all were bicycles: 60 wheels.',
      solution: ['All bicycles: 60 wheels. Extra: 72 − 60 = 12.', 'Each tricycle adds 1: <b>12</b> tricycles and 30 − 12 = <b>18</b> bicycles.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Beside Taibesi market there are <b>18</b> vehicles: cars (4 wheels), motorbikes (2 wheels) and three-wheeled carts (3 wheels), with <b>52</b> wheels altogether. There is <b>one more motorbike than carts</b>. How many of each?',
      template: '{0} cars, {1} motorbikes, {2} carts', blanks: [{ answer: 5, label: 'cars' }, { answer: 7, label: 'motorbikes' }, { answer: 6, label: 'carts' }],
      hint: 'Call the number of carts t. Then there are t + 1 motorbikes and 18 − t − (t + 1) cars. Write the total number of wheels.',
      solution: ['Carts t, motorbikes t + 1, cars 17 − 2t. (2t means 2 × t.)', 'Wheels: 3t + 2(t + 1) + 4(17 − 2t) = 3t + 2t + 2 + 68 − 8t = 70 − 3t.', '70 − 3t = 52, so t = 6: <b>6</b> carts, <b>7</b> motorbikes, <b>5</b> cars.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A family in Oecusse has <b>15</b> chickens and goats altogether. The goats have <b>6 more legs</b> than the chickens. How many goats are there?',
      template: '{0} goats', blanks: [{ answer: 6 }],
      hint: 'Call the number of goats g. Goat legs: 4 × g. Chicken legs: 2 × (15 − g).',
      solution: ['4g = 2(15 − g) + 6 = 36 − 2g. (4g means 4 × g.)', '6g = 36, so g = <b>6</b> goats (and 9 chickens).', 'Check: 24 goat legs, 18 chicken legs, difference 6 ✓'] },
  ],
  adult: '<b>Curriculum link:</b> number and calculation, with whole numbers and money. "Heads and legs" puzzles are an <b>extra challenge</b>: they go beyond what most Grade 5 classes do. They build the habit of forming a hypothesis ("suppose all were chickens…") and testing it, which the national curriculum asks for by the end of siklu 2. Writing them as equations prepares pupils for algebra.<br><b>Common mistakes:</b> forgetting that a wrong answer or a broken egg loses both what could have been earned <i>and</i> the penalty (d, f); checking only one total.<br><b>Tip:</b> use stones for the animals and maize grains for the legs. First give every stone 2 grains, then share out the extra grains two by two: the stones that get more are the goats.',
};

/* ===================== Maths Story 3: Counting Across the River ===================== */
const s3 = {
  id: 'p5S3',
  title: 'Counting Across the River',
  intro: 'Two groups of friends stand on opposite banks of a wide river and call to each other. "Send one over and we\'ll be equal!" Can you find how many are in each group?',
  skills: ['Giving and taking', 'Ages', 'Two unknowns'],
  explore: {
    setup: 'It is clean-up day near Manatuto, in the dry season. Edio\'s group and Lurdes\'s group are picking up litter on opposite banks of the river, with a footbridge between them. Edio calls: "If one of you crosses the bridge to us, our groups will be <b>equal</b>!" Lurdes calls back: "If one of <i>you</i> crosses to us, we\'ll have <b>twice as many</b> as you!" How many are in each group?',
    art: () => riverBridge('Edio\'s group', 'Lurdes\'s group'),
    steps: [
      { who: 'arjun', mood: 'think', text: 'Two unknowns again. Where do we start?' },
      { who: 'leo', text: 'If one child moving from Lurdes\'s group makes them equal, Lurdes\'s group has <b>2 more</b> than Edio\'s (her group loses 1 and his group gains 1).' },
      { who: 'chloe', text: 'Now start again and let one move the other way. Edio\'s group loses 1 and Lurdes\'s group gains 1, so the gap becomes 2 + 2 = <b>4</b>. And then Lurdes\'s group is twice Edio\'s.', art: () => bars([['Edio − 1', [[4, G, '1 part']]], ['Lurdes + 1', [[4, G, '1 part'], [4, Y, '4']]]], { u: 22, label: 'After one child crosses to Lurdes: her group is twice Edio\'s, and 4 more' }) },
      { who: 'weiming', text: 'Twice as many and also 4 more: so one part is 4. Edio\'s group then has 4, so before that it had <b>5</b>. Lurdes\'s group then has 4 + 4 = 8, so before that it had 8 − 1 = <b>7</b>.' },
      { who: 'leo', mood: 'think', text: 'Check: 7 − 1 = 6 and 5 + 1 = 6, equal ✓. 5 − 1 = 4 and 7 + 1 = 8 = 2 × 4 ✓. People have told puzzles like this for hundreds of years, often about shepherds and sheep. Ours happens beside a river in Timor-Leste.' },
    ],
  },
  keys: [
    { title: 'Moving one changes the gap by two', text: 'When 1 moves from one group to the other, one group loses 1 and the other gains 1, so the difference changes by 2.' },
    { title: 'Find the difference first', text: '"Equal after moving" tells you the difference before moving.' },
    { title: 'Ages keep the gap', text: 'The difference between two people\'s ages never changes. Use it as the known part of a bar model.' },
    { title: 'Check every sentence', text: 'Test your answer in each sentence of the story.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'At school, Group A waters the garden and Group B sweeps the yard. If <b>2</b> pupils move from Group B to Group A, the two groups are equal. How many more pupils does Group B have than Group A?',
      template: '{0} more', blanks: [{ answer: 4 }],
      hint: 'Group B loses 2 and Group A gains 2.',
      solution: 'Moving 2 pupils closes a gap of 2 + 2 = <b>4</b>.' },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Zélia is <b>11</b> and her mother is <b>39</b>. In how many years will her mother be exactly <b>3 times</b> as old as Zélia?',
      template: '{0} years', blanks: [{ answer: 3 }],
      hint: 'The difference is always 28. When her mother is 3 times as old, the difference is 2 times Zélia\'s age.',
      solution: ['Difference: 39 − 11 = 28 years, always.', 'Mother = 3 parts, Zélia = 1 part, so 2 parts = 28 and Zélia will be 14.', '14 − 11 = <b>3 years</b>.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'If Edio gives Lurdes <b>2</b> marbles, they have the same number. But if Lurdes gives Edio <b>2</b> marbles, Edio has <b>3 times</b> as many as she does. How many marbles does each have now?',
      template: 'Lurdes: {0} &nbsp; Edio: {1}', blanks: [{ answer: 6, label: 'Lurdes' }, { answer: 10, label: 'Edio' }],
      hint: 'Edio has 4 more. If Lurdes gives 2, the gap becomes 8.',
      solution: ['Edio has 2 + 2 = 4 more than Lurdes.', 'If Lurdes gives 2, the gap becomes 8, and Edio has 3 parts to her 1 part: 2 parts = 8, 1 part = 4.', 'Lurdes has 4 + 2 = <b>6</b>; Edio has 6 + 4 = <b>10</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Tiu Abílio is <b>24</b> years older than his son. He is also <b>4 times</b> as old as his son. How old are they?',
      template: 'Son: {0} &nbsp; Tiu Abílio: {1}', blanks: [{ answer: 8, unit: 'years', label: 'son' }, { answer: 32, unit: 'years', label: 'father' }],
      hint: 'Father = 4 parts, son = 1 part. The 3 extra parts are 24 years.',
      solution: ['3 parts = 24, so 1 part = 8.', 'Son <b>8</b>, father <b>32</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Tia Delfina packs mangoes for the market. Basket A has <b>3 times</b> as many as Basket B. After she moves <b>20</b> mangoes from A to B, the baskets have the same number. How many were in each basket at first?',
      template: 'A: {0} &nbsp; B: {1}', blanks: [{ answer: 60, label: 'Basket A' }, { answer: 20, label: 'Basket B' }],
      hint: 'Moving 20 makes them equal, so A had 40 more than B.',
      solution: ['A − B = 40. A is 3 parts and B is 1 part, so 2 parts = 40.', 'B = <b>20</b>, A = <b>60</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: '<b>100</b> pupils practise dancing tebe-tebe in two lines. If <b>26</b> pupils move from Line B to Line A, both lines have the same number. How many are in each line at first?',
      template: 'Line A: {0} &nbsp; Line B: {1}', blanks: [{ answer: 24, label: 'Line A' }, { answer: 76, label: 'Line B' }],
      hint: 'When the lines are equal, each has 50.',
      solution: ['After moving, each line has 100 ÷ 2 = 50.', 'Line A had 50 − 26 = <b>24</b>; Line B had 50 + 26 = <b>76</b>.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Three friends pick <b>120</b> tamarind pods altogether. Rosa and Nino pick the same number, and Tomás picks <b>15 more</b> than each of them. How many does each pick?',
      template: 'Rosa: {0} &nbsp; Nino: {1} &nbsp; Tomás: {2}', blanks: [{ answer: 35, label: 'Rosa' }, { answer: 35, label: 'Nino' }, { answer: 50, label: 'Tomás' }],
      hint: 'Take away Tomás\'s extra 15 first; then the rest makes 3 equal shares.',
      solution: ['120 − 15 = 105, and 105 ÷ 3 = 35.', 'Rosa <b>35</b>, Nino <b>35</b>, Tomás 35 + 15 = <b>50</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'On the next clean-up day the groups are bigger. "If <b>3</b> of you cross to us, we\'ll be equal," calls Edio. "If <b>3</b> of you cross to us, we\'ll have <b>twice</b> as many as you," calls Lurdes. How many are in each group now?',
      template: 'Edio\'s group: {0} &nbsp; Lurdes\'s group: {1}', blanks: [{ answer: 15, label: 'Edio' }, { answer: 21, label: 'Lurdes' }],
      hint: 'Lurdes\'s group has 6 more. If 3 cross the other way, the gap becomes 12.',
      solution: ['Lurdes\'s group has 3 + 3 = 6 more.', 'If 3 cross from Edio\'s group, the gap becomes 6 + 6 = 12, and Lurdes has 2 parts to his 1 part. So 1 part = 12.', 'Edio\'s group has 12 + 3 = <b>15</b>; Lurdes\'s group has 24 − 3 = <b>21</b>.', 'Check: 21 − 3 = 18 = 15 + 3 ✓ and 21 + 3 = 24 = 2 × 12 ✓'] },
  ],
  adult: '<b>About this story:</b> "If you give me one, we\'ll be equal" puzzles are very old, often told about shepherds and their sheep. This page tells the idea in a new way, with two groups of friends on a clean-up day.<br><b>Curriculum link:</b> number and calculation. The page needs only whole numbers and bar models. As puzzles with several steps they are an <b>extra challenge</b>: they go beyond what most Grade 5 classes do, and they build the reasoning the national curriculum asks for by the end of siklu 2.<br><b>Common mistakes:</b> thinking that moving 1 changes the gap by 1 (it changes by 2); in age problems, forgetting that both people get older.<br><b>Tip:</b> play it with two heaps of stones. Move one stone and count both heaps again. Then work out your own family\'s ages: when will you be exactly twice as old as your child?',
};

export default { p5t20: t20, p5t21: t21, p5S3: s3 };
