// P5 Unit 7 · Make a Supposition — original content, set in Timor-Leste.
import { T, INK, svg } from './draw.js';
import { tree, cloud } from '../../art.js';
import { frac } from '../../format.js';

// a stone wall split into equal sections; segs = [sections, colour, who built them] for one day, the rest not built yet
function wallBar(parts, segs, { w = 340, label = 'Whole job' } = {}) {
  const u = (w - 20) / parts; let g = '', x = 10;
  const stones = (x0, c) => {
    let h = `<rect x="${x0}" y="24" width="${u}" height="42" fill="#8d8577" stroke="${INK}" stroke-width="2"/>`;
    const a = (u - 6) / 3, b = (u - 5) / 2;
    [[2, 26, a], [3 + a, 26, a], [4 + 2 * a, 26, a], [2, 39.5, b], [3 + b, 39.5, b], [2, 53, a], [3 + a, 53, a], [4 + 2 * a, 53, a]].forEach(([dx, y, sw]) => { h += `<rect x="${x0 + dx}" y="${y}" width="${sw}" height="11.5" rx="5" fill="${c}" stroke="${INK}" stroke-width="1.2"/>`; });
    return h;
  };
  segs.forEach(([n, c, l]) => { for (let i = 0; i < n; i++) { g += stones(x, c); x += u; } if (l) g += T(x - n * u / 2, 84, l, { size: 12 }); });
  for (; x < w - 10 - 0.1; x += u) g += `<rect x="${x}" y="24" width="${u}" height="42" fill="#fff" stroke="${INK}" stroke-width="1.6" stroke-dasharray="5 4"/>`;
  g += T(w / 2, 15, label, { size: 13 });
  return svg(`0 0 ${w} 92`, g, label, `style="max-width:${w + 10}px"`);
}
// grass model: two bars (original + growth)
function grassBars(rows, { unit = 1.6 } = {}) {
  let g = '', y = 26;
  rows.forEach(([lab, orig, grow]) => {
    g += T(10, y - 6, lab, { size: 12, anchor: 'start' });
    g += `<rect x="10" y="${y}" width="${orig * unit}" height="22" fill="#9ad58b" stroke="${INK}" stroke-width="1.8"/>`;
    g += `<rect x="${10 + orig * unit}" y="${y}" width="${grow * unit}" height="22" fill="#ffb81c" stroke="${INK}" stroke-width="1.8"/>`;
    g += T(10 + orig * unit / 2, y + 16, 'grass at the start', { size: 11 }) + T(10 + orig * unit + grow * unit / 2, y + 16, `grew ${grow}`, { size: 11 });
    y += 52;
  });
  return svg(`0 0 340 ${y - 8}`, g, 'Bar model of grass at the start and grass that grew', 'style="max-width:360px"');
}
// a buffalo grazing, about 60 wide; origin at the ground under its back legs
const buffalo = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
  <path d="M2 -14 v14 h6 v-12 M14 -14 v14 h6 v-12 M32 -14 v14 h6 v-12 M42 -14 v14 h6 v-12" fill="#5d5a66"/>
  <path d="M0 -30 q10 -10 26 -6 q14 -4 24 6 q4 12 -4 18 h-42 q-8 -8 -4 -18z" fill="#6f6b78"/><path d="M0 -28 q-6 8 -3 16" fill="none"/>
  <path d="M46 -30 q12 -4 16 6 l4 14 q-2 6 -9 4 q-10 -4 -13 -14z" fill="#6f6b78"/><path d="M50 -30 q-10 -12 -20 -8 q8 4 14 12z M58 -29 q12 -8 12 -18 q-10 4 -16 14z" fill="#e8dcc4"/><circle cx="57" cy="-20" r="1.6" fill="${INK}"/></g>`;
// a pasture with exactly n buffaloes
function pasture(n) {
  const tufts = [[20, 92], [70, 158], [150, 96], [212, 160], [268, 98], [322, 156], [120, 168], [300, 128]].map(([x, y]) => `<path d="M${x} ${y} l-4 -9 M${x} ${y} v-11 M${x} ${y} l4 -9" stroke="#357a2c" stroke-width="2.2" stroke-linecap="round"/>`).join('');
  let g = `<rect width="340" height="176" rx="14" fill="#c9ecf0"/><path d="M0 62 L70 26 L130 58 L210 18 L280 54 L340 34 V176 H0z" fill="#5f9e6e"/><path d="M0 70 q90 -18 180 -6 t160 -2 V176 H0z" fill="#9ad58b"/>${cloud(18, 6, .6)}${tree(306, 74, .42)}${tufts}`;
  for (let i = 0; i < n; i++) g += buffalo(12 + (i % 5) * 64, i < 5 ? 116 : 154, .72);
  return svg('0 0 340 176', g, `${n} buffaloes grazing on a pasture`, 'style="max-width:380px"');
}

/* ===================== Topic 18: Taking the Whole Job as 1 ===================== */
const t18 = {
  id: 'p5t18',
  title: 'Taking the Whole Job as 1',
  intro: 'One builder needs 6 days for a stone wall, another needs 3 days. How long if they work together? We don\'t know how long the wall is… and we don\'t need to! Call the whole job <b>1</b>.',
  skills: ['Fractions of a job', 'Working together', 'Rates per day'],
  explore: {
    setup: 'Goats keep getting into the school garden in Lospalos, so the parents are building a stone wall. Tiu Domingos alone would take <b>6 days</b>. Tia Olinda alone would take <b>3 days</b>. Rosa and Nino bring them water. If the two work together, how many days will it take?',
    steps: [
      { who: 'weiming', mood: 'think', text: 'We don\'t know how long the wall is. How can we work anything out?' },
      { who: 'leo', text: 'Call the whole wall <b>1</b>. Tiu Domingos builds ' + frac(1, 6) + ' of the wall each day, and Tia Olinda builds ' + frac(1, 3) + ' of the wall each day.' },
      { who: 'aisyah', text: 'Together they build ' + frac(1, 6) + ' + ' + frac(1, 3) + ' = ' + frac(1, 6) + ' + ' + frac(2, 6) + ' = ' + frac(3, 6) + ' = <b>' + frac(1, 2) + '</b> of the wall each day.', art: () => wallBar(6, [[1, '#7fd4cf', 'Domingos'], [2, '#ffb81c', 'Olinda']], { label: 'Built in one day (the wall = 6 equal parts)' }) },
      { who: 'chloe', text: 'Half a wall a day, so the whole wall takes 1 ÷ ' + frac(1, 2) + ' = <b>2 days</b>!' },
      { who: 'leo', mood: 'think', text: 'Check with a real number: imagine the wall is 12 m long. He builds 2 m a day and she builds 4 m a day, so together 6 m a day, and 12 ÷ 6 = 2 days ✓. Whatever length we choose, the answer is the same. That is why we can call the whole job "1".' },
    ],
  },
  keys: [
    { title: 'The whole job is 1', text: 'If someone takes n days for a job, they do ' + frac(1, 'n') + ' of it each day.' },
    { title: 'Working together', text: 'Add the fractions done each day. Time together = 1 ÷ (fraction done together per day).' },
    { title: 'Working against', text: 'A pipe fills a tank and a leak empties it: subtract the leak\'s fraction from the pipe\'s fraction.' },
    { title: 'Check with a number', text: 'Choose a size for the whole job that every time divides into (a common multiple), and check with whole numbers.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Water from a hill spring fills a village tank. Pipe A alone fills it in <b>10</b> hours. Pipe B alone fills it in <b>15</b> hours. How long do the two pipes take together?',
      template: '{0} hours', blanks: [{ answer: 6 }],
      hint: 'Each hour: ' + frac(1, 10) + ' + ' + frac(1, 15) + ' of the tank.',
      solution: [frac(1, 10) + ' + ' + frac(1, 15) + ' = ' + frac(3, 30) + ' + ' + frac(2, 30) + ' = ' + frac(1, 6) + ' per hour.', '1 ÷ ' + frac(1, 6) + ' = <b>6 hours</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'The cleaning group sweeps ' + frac(3, 5) + ' of the school yard in <b>6 minutes</b>. At the same speed, how long does it take to sweep the whole yard?',
      template: '{0} minutes', blanks: [{ answer: 10 }],
      hint: 'How long does ' + frac(1, 5) + ' of the job take?',
      solution: [frac(1, 5) + ' takes 6 ÷ 3 = 2 minutes.', 'The whole job (' + frac(5, 5) + ') takes 5 × 2 = <b>10 minutes</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Tia Maria and Tia Celeste together weave all the palm-leaf cases for the katupa at a wedding in <b>8 hours</b>. Tia Maria alone would take <b>12 hours</b>. How long would Tia Celeste take alone?',
      template: '{0} hours', blanks: [{ answer: 24 }],
      hint: 'Together they do ' + frac(1, 8) + ' of the job per hour. Take away Tia Maria\'s ' + frac(1, 12) + '.',
      solution: [frac(1, 8) + ' − ' + frac(1, 12) + ' = ' + frac(3, 24) + ' − ' + frac(2, 24) + ' = ' + frac(1, 24) + ' per hour.', 'Tia Celeste alone: <b>24 hours</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Three groups of neighbours clean a long beach near Liquiçá. Alone, the groups would take <b>10</b>, <b>15</b> and <b>30</b> hours. How long do they take together?',
      template: '{0} hours', blanks: [{ answer: 5 }],
      hint: 'Add three fractions: use 30 as the common denominator.',
      solution: [frac(1, 10) + ' + ' + frac(1, 15) + ' + ' + frac(1, 30) + ' = ' + frac(3, 30) + ' + ' + frac(2, 30) + ' + ' + frac(1, 30) + ' = ' + frac(6, 30) + ' = ' + frac(1, 5) + '.', 'Together: <b>5 hours</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'The rice is ripe on the plain of Maliana. Group A alone could harvest it all in <b>20</b> days, and Group B alone in <b>30</b> days. Group A works alone for <b>5</b> days, then both groups finish the harvest together. How many days does the whole harvest take?',
      template: '{0} days', blanks: [{ answer: 14 }],
      hint: 'In 5 days Group A does 5 × ' + frac(1, 20) + ' of the harvest. The rest is done at ' + frac(1, 20) + ' + ' + frac(1, 30) + ' per day.',
      solution: ['Group A in 5 days: ' + frac(5, 20) + ' = ' + frac(1, 4) + '. Left: ' + frac(3, 4) + '.', 'Together: ' + frac(3, 60) + ' + ' + frac(2, 60) + ' = ' + frac(1, 12) + ' per day.', frac(3, 4) + ' ÷ ' + frac(1, 12) + ' = 9 days.', 'Total: 5 + 9 = <b>14 days</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A pipe fills the school water tank in <b>6 hours</b>. But the tank has a crack: a full tank would leak empty in <b>10 hours</b>. The tank is empty, the pipe is running and the crack is not mended yet. How long does it take to fill the tank?',
      template: '{0} hours', blanks: [{ answer: 15 }],
      hint: 'Each hour the tank gains ' + frac(1, 6) + ' and loses ' + frac(1, 10) + '.',
      solution: [frac(1, 6) + ' − ' + frac(1, 10) + ' = ' + frac(5, 30) + ' − ' + frac(3, 30) + ' = ' + frac(1, 15) + ' per hour.', 'It takes <b>15 hours</b>.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Edio and Manuela together can paint a picture of the reef on the school wall in <b>10</b> days. Edio paints alone for <b>5</b> days, then Manuela finishes it alone in <b>20</b> more days. How long would Manuela take to do the whole job on her own?',
      template: '{0} days', blanks: [{ answer: 30 }],
      hint: 'Split Manuela\'s 20 days into 5 days and 15 days. Put her 5 days beside Edio\'s 5 days: that is like 5 days together, ' + frac(5, 10) + ' of the job.',
      solution: ['Edio\'s 5 days and 5 of Manuela\'s days make 5 days\' work together: ' + frac(1, 2) + ' of the job.', 'So Manuela\'s other 15 days did the other ' + frac(1, 2) + '.', 'Manuela alone: 15 × 2 = <b>30 days</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Team A alone can build a new classroom in <b>75</b> days, and Team B alone in <b>50</b> days. They start together, but Team A leaves for some days to help repair a bridge. Team B works every day, and the classroom is finished in <b>40</b> days. For how many days was Team A away?',
      template: '{0} days', blanks: [{ answer: 25 }],
      hint: 'Team B worked all 40 days. How much of the job did Team B do? Team A did the rest.',
      solution: ['Team B: 40 × ' + frac(1, 50) + ' = ' + frac(4, 5) + ' of the job.', 'Team A did ' + frac(1, 5) + ', which takes ' + frac(1, 5) + ' × 75 = 15 days.', 'Team A was away for 40 − 15 = <b>25 days</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'In Ermera, João and Amaro take the skins off a big pile of coffee cherries. They have only <b>one</b> hand-turned machine. João alone would take <b>12 hours</b> and Amaro alone <b>18 hours</b>. They take turns: João works 1 hour, then Amaro 1 hour, then João, and so on. How many hours does the job take?',
      template: '{0} hours', blanks: [{ answer: 14.5 }],
      hint: 'In every 2 hours they do ' + frac(1, 12) + ' + ' + frac(1, 18) + ' = ' + frac(5, 36) + ' of the job. How many full rounds fit, and what is left?',
      solution: ['Every 2-hour round does ' + frac(5, 36) + '. 6 rounds (12 hours) do ' + frac(30, 36) + '; ' + frac(6, 36) + ' is left.', 'João works hour 13: ' + frac(3, 36) + ' done, ' + frac(3, 36) + ' left.', 'Amaro needs ' + frac(3, 36) + ' ÷ ' + frac(2, 36) + ' = 1.5 hours.', 'Total: 12 + 1 + 1.5 = <b>14.5 hours</b>.'] },
  ],
  adult: '<b>Curriculum link:</b> number and calculation. The page needs adding, subtracting and dividing fractions, and it builds the reasoning and problem-solving the national curriculum asks for by the end of siklu 2. "Working together" problems are an <b>extra challenge</b>: they go beyond what most Grade 5 classes do.<br><b>Common mistakes:</b> adding the times (6 + 3 days) instead of the fractions done each day; forgetting to subtract a leak; in turn-taking problems, assuming the last turn is a full hour.<br><b>Tip:</b> choose a real size for the job, one that every time divides into. For 6 days and 3 days, lay out 12 stones: one person moves 2 stones a day, the other 4. The fractions turn into whole numbers and your child can see the answer.',
};

/* ===================== Topic 19: Grass That Keeps Growing ===================== */
const t19 = {
  id: 'p5t19',
  title: 'Grass That Keeps Growing',
  intro: 'Buffaloes eat the grass, but the grass keeps growing! A queue for food gets shorter at the front, but people keep joining at the back. These "growing" problems look impossible until you find the hidden growth.',
  skills: ['Supposition', 'Growth per day', 'Comparing two cases'],
  explore: {
    setup: 'On a pasture near Lospalos the grass grows by the same amount every day. <b>10 buffaloes</b> would finish the grass in <b>20 days</b>. <b>15 buffaloes</b> would finish it in <b>10 days</b>. How long would <b>25 buffaloes</b> take?',
    art: () => pasture(10),
    steps: [
      { who: 'arjun', mood: 'think', text: 'More buffaloes should finish faster… but the grass grows while they eat. How do we deal with that?' },
      { who: 'leo', text: 'Suppose one buffalo eats <b>1 share</b> of grass a day. 10 buffaloes × 20 days = <b>200 shares</b> eaten. 15 buffaloes × 10 days = <b>150 shares</b> eaten.' },
      { who: 'aisyah', text: 'Both herds started with the same grass. The first herd ate 50 shares more because the grass grew for <b>10 extra days</b>. So the grass grows 50 ÷ 10 = <b>5 shares a day</b>.', art: () => grassBars([['10 buffaloes, 20 days: 200 shares', 100, 100], ['15 buffaloes, 10 days: 150 shares', 100, 50]]) },
      { who: 'weiming', text: 'Grass at the start: 200 − 20 × 5 = <b>100 shares</b>. (Check: 150 − 10 × 5 = 100 ✓.)' },
      { who: 'chloe', text: 'With 25 buffaloes: 5 of them just eat the new grass that grows each day. The other 20 eat the 100 shares from the start: 100 ÷ 20 = <b>5 days</b>!' },
      { who: 'leo', mood: 'think', text: 'A queue for food at a wedding works the same way: people keep joining (the "grass that grows") while the helpers serve people (the "buffaloes").' },
    ],
  },
  keys: [
    { title: 'Use shares', text: 'Suppose one animal (or one helper, or one pump) handles 1 share per day (or per minute, or per hour).' },
    { title: 'Find the growth', text: 'Growth per day = (difference in shares eaten) ÷ (difference in days).' },
    { title: 'Find the start', text: 'Shares at the start = shares eaten − growth × days.' },
    { title: 'Share the work', text: 'Some animals just keep up with the growth; the rest eat the grass from the start. Time = start ÷ (animals − growth).' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A pasture feeds <b>10</b> ponies for <b>12</b> days, or <b>8</b> ponies for <b>16</b> days. The grass grows steadily. One pony eats 1 share a day. How many shares grow each day, and how long would the pasture feed <b>6</b> ponies?',
      template: 'Growth: {0} shares a day &nbsp; 6 ponies: {1} days', blanks: [{ answer: 2, label: 'growth per day' }, { answer: 24, label: 'days for 6 ponies' }],
      hint: '10 × 12 = 120 shares and 8 × 16 = 128 shares. The extra 8 shares grew in the extra 4 days.',
      solution: ['Growth: (128 − 120) ÷ (16 − 12) = <b>2</b> shares a day.', 'Start: 120 − 12 × 2 = 96 shares.', '6 ponies: 2 keep up with the growth, 4 eat the 96: 96 ÷ 4 = <b>24 days</b>.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'In a growing-grass problem, <b>more</b> buffaloes finish the pasture in <b>fewer</b> days, but altogether they eat <b>fewer</b> shares. Why?',
      options: ['Because each buffalo eats less.', 'Because the grass has fewer days to grow.', 'Because the pasture gets smaller.'], answer: 1,
      hint: 'Total eaten = grass at the start + grass that grew. Which part changes?',
      solution: 'The grass at the start is the same. With fewer days, <b>less new grass grows</b>, so fewer shares are eaten in total.' },
    { id: 'c', level: 2, type: 'blanks', prompt: 'At a big wedding the guests queue for food, and more guests join the queue at a steady rate. Each helper serves <b>1</b> guest a minute. With <b>5</b> helpers the queue is gone in <b>30</b> minutes; with <b>6</b> helpers it is gone in <b>20</b> minutes. How many helpers are needed to clear it in <b>12</b> minutes?',
      template: '{0} helpers', blanks: [{ answer: 8 }],
      hint: '5 × 30 = 150 and 6 × 20 = 120 guests are served. Find how many join per minute and how many were waiting at the start.',
      solution: ['Guests joining: (150 − 120) ÷ (30 − 20) = 3 a minute.', 'Waiting at the start: 150 − 30 × 3 = 60.', 'In 12 minutes 60 + 12 × 3 = 96 guests must be served. 96 ÷ 12 = <b>8 helpers</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Late in the dry season the grass does not grow: it <b>dries up</b> at a steady rate. A pasture would feed <b>30</b> buffaloes for <b>15</b> days, or <b>42</b> buffaloes for <b>12</b> days. How long would it feed <b>12</b> buffaloes?',
      template: '{0} days', blanks: [{ answer: 24 }],
      hint: 'This time the grass shrinks, so in the longer case <b>less</b> is eaten in total. 30 × 15 = 450 and 42 × 12 = 504.',
      solution: ['Grass lost per day: (504 − 450) ÷ (15 − 12) = 18 shares.', 'Start: 450 + 15 × 18 = 720 shares.', 'Each day 12 buffaloes eat 12 shares and 18 shares dry up: 720 ÷ (12 + 18) = <b>24 days</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A swimming pool is filled by a spring that never stops. The pool must be pumped empty for cleaning. <b>8</b> pumps can empty it in <b>6</b> hours; <b>5</b> pumps can empty it in <b>12</b> hours. How long would <b>3</b> pumps take?',
      template: '{0} hours', blanks: [{ answer: 36 }],
      hint: 'Suppose one pump takes out 1 share of water an hour. 8 × 6 = 48 and 5 × 12 = 60 shares.',
      solution: ['Spring: (60 − 48) ÷ (12 − 6) = 2 shares an hour.', 'Start: 48 − 6 × 2 = 36 shares.', '3 pumps: 36 ÷ (3 − 2) = <b>36 hours</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A hillside pasture feeds <b>12</b> ponies for <b>16</b> days, or <b>9</b> ponies for <b>24</b> days. The grass grows steadily. What is the greatest number of ponies that could graze there <b>for ever</b> without the grass running out?',
      template: '{0} ponies', blanks: [{ answer: 3 }],
      hint: 'The grass never runs out if the ponies eat no more than what grows each day.',
      solution: ['12 × 16 = 192 and 9 × 24 = 216.', 'Growth: (216 − 192) ÷ (24 − 16) = 3 shares a day.', '<b>3</b> ponies eat only the new grass, so the pasture never runs out.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Before a football final in Dili, people queue outside the stadium, and more people keep joining steadily. With <b>4</b> gates open the queue is gone in <b>40</b> minutes; with <b>6</b> gates it is gone in <b>20</b> minutes. How long would it take with <b>10</b> gates?',
      template: '{0} minutes', blanks: [{ answer: 10 }],
      hint: '4 × 40 = 160 and 6 × 20 = 120 shares. Then think: how many gates just keep up with the people who join?',
      solution: ['People joining: (160 − 120) ÷ (40 − 20) = 2 shares a minute.', 'Waiting at the start: 160 − 40 × 2 = 80 shares.', '2 gates keep up with the people who join; the other 8 clear the 80: 80 ÷ 8 = <b>10 minutes</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Suppose one buffalo eats as much as <b>4</b> goats. A pasture where the grass grows steadily feeds <b>20</b> buffaloes for <b>15</b> days, or <b>50</b> goats for <b>30</b> days. How long would it feed <b>7</b> buffaloes and <b>28</b> goats together?',
      template: '{0} days', blanks: [{ answer: 25 }],
      hint: 'Change everything into goat-shares: 20 buffaloes eat like 80 goats.',
      solution: ['80 × 15 = 1200 and 50 × 30 = 1500 goat-shares.', 'Growth: 300 ÷ 15 = 20 a day. Start: 1200 − 15 × 20 = 900.', '7 buffaloes and 28 goats eat 28 + 28 = 56 goat-shares a day.', '900 ÷ (56 − 20) = <b>25 days</b>.'] },
  ],
  adult: '<b>Curriculum link:</b> an <b>extra challenge</b> that goes beyond what most Grade 5 classes do. These puzzles are often called "Newton\'s cows". They need only whole-number operations, but the hidden growth asks for careful reasoning, which the national curriculum wants pupils to have by the end of siklu 2.<br><b>Common mistakes:</b> ignoring the growth and dividing directly; using the number of animals instead of animals × days; forgetting that grass can also shrink (dry season).<br><b>Tip:</b> play it with maize grains. Put 20 grains in a bowl. Each "day" first put 2 more in (the grass grows), then take 6 out (the animals eat). Count the days until the bowl is empty. Then ask why it took 5 days and not 3 or 4.',
};

export default { p5t18: t18, p5t19: t19 };
