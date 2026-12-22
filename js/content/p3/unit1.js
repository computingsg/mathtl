// P3 Unit 1 · Number Sense — original content, set in Timor-Leste.
// Topics: meet decimals (place value, comparing); fractions (meet and compare); Maths in Life: binary numbers.
import { frac } from '../../format.js';
import { svg, T, INK } from './draw.js';

const F = (a, b) => frac(a, b);

// place-value table: rows of digit strings like '18.59'; the Tens column is drawn only when some number needs it
function pvTable(rows, { label = '' } = {}) {
  const tens = rows.some(r => r.split('.')[0].length > 1), cut = a => (tens ? a : a.slice(1));
  const heads = cut(['Tens', 'Ones', '.', 'Tenths', 'Hundredths']), cw = cut([62, 62, 22, 76, 98]), x0 = 8;
  const xs = cw.reduce((a, w, i) => (a.push((a[i - 1] ?? x0) + (i ? cw[i - 1] : 0)), a), []);
  const W = x0 + cw.reduce((a, b) => a + b, 0) + 8, rh = 34, H = 40 + rows.length * rh + 6;
  let g = `<rect x="${x0}" y="6" width="${W - 16}" height="32" rx="6" fill="#cdeffd" stroke="${INK}" stroke-width="2"/>`;
  heads.forEach((h, i) => { g += T(xs[i] + cw[i] / 2, 27, h, { size: 12 }); });
  rows.forEach((r, k) => {
    const [whole, dec = ''] = r.split('.'), y = 40 + k * rh;
    g += `<rect x="${x0}" y="${y}" width="${W - 16}" height="${rh}" fill="${k % 2 ? '#fff' : '#fffaf0'}" stroke="${INK}" stroke-width="1"/>`;
    const w = whole.padStart(2, ' ');
    cut([w[0], w[1], '.', dec[0] || '', dec[1] || '']).forEach((d, i) => { if (d.trim()) g += T(xs[i] + cw[i] / 2, y + 23, d, { size: 18, font: 'Lilita One, sans-serif' }); });
  });
  return svg(`0 0 ${W} ${H}`, g, label || `A place-value table showing ${rows.join(', ')}`, `style="max-width:${W}px"`);
}
// a long-jump sand pit seen from above, drawn to scale: a take-off line at 0 m and one lane for each jump [name, metres, colour]
function longJump(jumps, { label = '' } = {}) {
  const x0 = 78, u = 96, lane = 34, H = jumps.length * lane + 48, W = x0 + 3 * u + 26;
  const y1 = 10, y2 = y1 + jumps.length * lane;
  let g = `<rect x="${x0}" y="${y1}" width="${3 * u + 12}" height="${y2 - y1}" rx="4" fill="#ffe7b8" stroke="${INK}" stroke-width="2"/><path d="M${x0} ${y1 - 4} V${y2 + 4}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
  for (let m = 0; m <= 30; m++) { const x = x0 + m * u / 10; g += `<path d="M${x.toFixed(1)} ${y2} v${m % 10 ? (m % 5 ? 5 : 8) : 12}" stroke="${INK}" stroke-width="${m % 10 ? 1.2 : 2.4}"/>`; if (m % 10 === 0) g += T(x, y2 + 28, `${m / 10} m`, { size: 13 }); }
  jumps.forEach(([name, d, c], i) => {
    const y = y1 + (i + 0.5) * lane, x = x0 + d * u;
    g += T(x0 - 10, y + 5, name, { size: 14, anchor: 'end' }) + `<path d="M${x0 + 6} ${y} H${x - 3}" stroke="${c}" stroke-width="3" stroke-dasharray="7 5"/>`;
    g += [-6, 6].map(o => `<ellipse cx="${x + 7}" cy="${y + o}" rx="7" ry="3.6" fill="${c}" stroke="${INK}" stroke-width="1.4"/>`).join('');
  });
  return svg(`0 0 ${W} ${H}`, g, label, `style="max-width:${W}px"`);
}
// fraction bar: n equal parts, k shaded
function fbar(n, k, { w = 300, h = 34, color = '#ffb81c', label = '', name = '' } = {}) {
  let g = '';
  for (let i = 0; i < n; i++) g += `<rect x="${(8 + i * w / n).toFixed(1)}" y="6" width="${(w / n).toFixed(1)}" height="${h}" fill="${i < k ? color : '#fff'}" stroke="${INK}" stroke-width="2"/>`;
  if (name) g += T(w + 20, 6 + h / 2 + 6, name, { size: 15, anchor: 'start' });
  return svg(`0 0 ${w + (name ? 70 : 16)} ${h + 12}`, g, label || `A bar cut into ${n} equal parts with ${k} shaded`, `style="max-width:${w + (name ? 70 : 16)}px"`);
}
const fbars = (list, opts = {}) => list.map(([n, k, name, c]) => fbar(n, k, { name, color: c, ...opts })).join('');
// light bulbs for binary: bits string e.g. '1101'
function bulbs(bits, { label = '', places = true } = {}) {
  const n = bits.length, s = 64, W = n * s + 16;
  let g = '';
  [...bits].forEach((b, i) => {
    const cx = 8 + i * s + s / 2, on = b === '1';
    g += `<circle cx="${cx}" cy="32" r="20" fill="${on ? '#ffd84a' : '#e5e7eb'}" stroke="${INK}" stroke-width="2.5"/>`;
    if (on) g += `<circle cx="${cx}" cy="32" r="27" fill="none" stroke="#ffb81c" stroke-width="3" stroke-dasharray="4 5"/>`;
    g += `<rect x="${cx - 9}" y="52" width="18" height="10" rx="2" fill="#9aa3b2" stroke="${INK}" stroke-width="2"/>`;
    g += T(cx, 84, b, { size: 18, font: 'Lilita One, sans-serif' });
    if (places) g += T(cx, 104, String(2 ** (n - 1 - i)), { size: 12, fill: '#4a5670' });
  });
  return svg(`0 0 ${W} ${places ? 112 : 92}`, g, label || `${n} light bulbs: ${[...bits].map(b => (b === '1' ? 'on' : 'off')).join(', ')}`, `style="max-width:${Math.min(W, 360)}px"`);
}

// ---------- t01 · Meet decimals ----------
const t01 = {
  id: 'p3t01',
  title: 'Meet Decimals',
  intro: 'Prices like <b>$2.50</b> and lengths like <b>1.35 m</b> use a <b>decimal point</b>. The digits after the point are <b>tenths</b> and <b>hundredths</b>. To compare decimals, line them up in a place-value table and compare from the left.',
  skills: ['Tenths and hundredths', 'Place-value table', 'Compare from the left'],
  explore: {
    setup: 'On sports afternoon, three friends try the long jump into the sand. The teacher measures each jump in metres: Nino <b>2.59 m</b>, Rosa <b>2.6 m</b> and Tomás <b>1.95 m</b>. The <b>longest</b> jump wins. Who won? (Whoever it is, the other two will cheer!)',
    steps: [
      { who: 'weiming', mood: 'think', text: '59 is a lot more than 6. Is my 2.59 longer than Rosa\'s 2.6?' },
      { who: 'leo', mood: 'teach', text: 'Slow and sure! Don\'t read the digits after the point like a whole number. Put the three jumps in a place-value table so that the points line up.',
        art: () => pvTable(['2.59', '2.6', '1.95'], { label: 'A place-value table with 2.59, 2.6 and 1.95 lined up under ones, the decimal point, tenths and hundredths' }) },
      { who: 'arjun', text: 'Compare from the left. The ones: 2, 2 and <b>1</b>. So my 1.95 is the shortest, even with a 9 in it.' },
      { who: 'aisyah', mood: 'think', text: 'Nino and I both have 2 ones. Then look at the tenths: he has 5 and I have 6.' },
      { who: 'leo', mood: 'happy', text: '6 tenths is more than 5 tenths, so <b>2.6 &gt; 2.59</b>. In order: 1.95 &lt; 2.59 &lt; 2.6. Rosa won, by only 1 centimetre!',
        art: () => longJump([['Nino', 2.59, '#0b8f8c'], ['Rosa', 2.6, '#d7263d'], ['Tomás', 1.95, '#5ab14a']], { label: 'The sand pit from above with a scale in metres: Nino lands at 2.59 m, Rosa at 2.6 m and Tomás at 1.95 m' }) },
      { who: 'chloe', text: 'And 2.6 is the same as 2.60. A zero at the very end of a decimal doesn\'t change its value.' },
    ],
  },
  keys: [
    { title: 'Tenths and hundredths', text: '0.1 is one tenth (1 out of 10 equal parts). 0.01 is one hundredth. 2.35 = 2 ones + 3 tenths + 5 hundredths.' },
    { title: 'Line up the points', text: 'Write decimals with the points in a column, like in a place-value table.' },
    { title: 'Compare from the left', text: 'Compare the whole number part first. If it is the same, compare tenths, then hundredths.' },
    { title: 'More digits isn\'t bigger', text: '0.9 &gt; 0.85, because 9 tenths is more than 8 tenths. Count place values, not digits. And 2.50 = 2.5.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A sack of coffee weighs <b>36.47</b> kg. What do the digits 4 and 7 stand for?',
      template: '4 stands for {0} tenths &nbsp;&nbsp; 7 stands for {1} hundredths', blanks: [{ answer: 4, label: 'tenths' }, { answer: 7, label: 'hundredths' }],
      hint: 'The first digit after the point is tenths; the next is hundredths.',
      solution: ['36.47 = 3 tens + 6 ones + <b>4</b> tenths + <b>7</b> hundredths'] },
    { id: 'b', level: 1, type: 'compare', prompt: 'Compare. Choose &lt;, = or &gt;.',
      pairs: [['7.2', '7.6', '<'], ['6.28', '5.9', '>'], ['0.49', '0.53', '<'], ['3.50', '3.5', '=']],
      hint: 'Compare the whole number part first, then the tenths, then the hundredths.',
      solution: ['7.2 &lt; 7.6 (2 tenths &lt; 6 tenths)', '6.28 &gt; 5.9 (6 ones &gt; 5 ones)', '0.49 &lt; 0.53 (4 tenths &lt; 5 tenths)', '3.50 = 3.5 (the final zero changes nothing)'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'At the fish market, four fish are weighed on a digital scale. Which fish is the <b>heaviest</b>?',
      options: ['0.9 kg', '0.85 kg', '0.099 kg', '0.8 kg'], answer: [0],
      hint: 'Look at the tenths digit of each number.',
      solution: ['Tenths: 0.9 has 9, 0.85 has 8, 0.099 has 0, 0.8 has 8.', '<b>0.9 kg</b> is the heaviest. More digits does not mean bigger!'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'For 20 May, pupils make strings of paper flags for the classroom. Anita\'s string is <b>2.85 m</b> long, João\'s is <b>3.5 m</b> and Celeste\'s is <b>3.45 m</b>. Whose string is the <b>longest</b>, and how many metres long is it?',
      template: '{0} m', blanks: [{ answer: 3.5 }],
      hint: 'Compare the whole metres first, then the tenths.',
      solution: ['2.85 has 2 whole metres; 3.5 and 3.45 have 3.', 'Tenths: 3.5 has 5, 3.45 has 4. So João\'s string is the longest: <b>3.5 m</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'What is the <b>smallest</b> digit that can go in the box?<br>5.▢2 &gt; 5.46',
      template: '{0}', blanks: [{ answer: 5 }],
      hint: 'Try 4 first: is 5.42 bigger than 5.46?',
      solution: ['5.42 &lt; 5.46, so 4 is too small.', '5.52 &gt; 5.46, so the smallest digit is <b>5</b>.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'A supermarket in Dili sells four bottles of cooking oil. Put the prices in order from <b>cheapest</b> to <b>dearest</b>: $4.09, $4.90, $4.19, $4.10',
      options: ['$4.09, $4.10, $4.19, $4.90', '$4.10, $4.09, $4.19, $4.90', '$4.09, $4.19, $4.10, $4.90', '$4.90, $4.19, $4.10, $4.09'], answer: [0],
      hint: 'The dollars are all the same, so compare the centavos. Careful: $4.09 has 9 centavos, not 90.',
      solution: ['Every price has 4 dollars. The centavos are 9, 90, 19 and 10.', 'Order: <b>$4.09, $4.10, $4.19, $4.90</b>'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Use each of the cards <b>3</b>, <b>7</b> and <b>1</b> once to make a decimal of the form ▢.▢▢.',
      template: 'Biggest: {0} &nbsp;&nbsp; Smallest: {1}', blanks: [{ answer: 7.31, label: 'biggest' }, { answer: 1.37, label: 'smallest' }],
      hint: 'Put the biggest digit in the place with the highest value.',
      solution: ['Biggest: 7 in the ones, then 3, then 1: <b>7.31</b>', 'Smallest: 1 in the ones, then 3, then 7: <b>1.37</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Four friends pick red coffee cherries in Letefoho. Their baskets hold <b>3.8 kg</b>, <b>4.15 kg</b>, <b>3.94 kg</b> and <b>4.2 kg</b>. Filomena picked the most. Zito picked the least. Mariano picked more than Olinda. How much did Mariano pick?',
      template: '{0} kg', blanks: [{ answer: 4.15 }],
      hint: 'First put the four amounts in order from least to most.',
      solution: ['Order: 3.8 &lt; 3.94 &lt; 4.15 &lt; 4.2', 'Filomena has the most: 4.2 kg. Zito has the least: 3.8 kg.', 'That leaves 3.94 and 4.15 for Mariano and Olinda. Mariano has more, so he picked <b>4.15 kg</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A decimal looks like ▢.▢▢ and its three digits are all <b>different</b>. It is bigger than <b>8.9</b> but smaller than <b>9</b>. Its hundredths digit is <b>6 less</b> than its ones digit. What is the number?',
      template: '{0}', blanks: [{ answer: 8.92 }],
      hint: 'Between 8.9 and 9 means it looks like 8.9▢.',
      solution: ['It must be 8.9▢, so the ones digit is 8.', 'Hundredths digit: 8 − 6 = 2.', 'The number is <b>8.92</b> (digits 8, 9, 2 are all different ✓).'] },
  ],
  adult: '<b>Curriculum link:</b> number: place value after the decimal point, and comparing decimals. The page needs place value (tens, ones) and money ($ and centavos), which children use every day, and builds the reasoning asked for in siklu 1.<br><b>Common mistakes:</b> thinking the decimal with more digits is bigger (0.85 &gt; 0.9); reading 2.59 as "two point fifty-nine" and saying 59 is more than 6; forgetting that 3.50 = 3.5.<br><b>Tip:</b> use money! $0.90 is 90 centavos and $0.85 is 85 centavos, so it is easy to see which is more. Write 0.9 as 0.90 first.',
};

// ---------- t02 · Fractions: meet and compare ----------
const t02 = {
  id: 'p3t02',
  title: 'Fractions: Meet and Compare',
  intro: 'A fraction is part of a whole cut into <b>equal</b> parts. ' + F(3, 5) + ' means 3 of 5 equal parts. To compare fractions, check whether they have the <b>same bottom</b> (denominator) or the <b>same top</b> (numerator).',
  skills: ['Equal parts', 'Same denominator', 'Same numerator'],
  explore: {
    setup: 'It is the First Communion of Zélia\'s cousin. Zélia\'s mother bakes two cassava cakes of the <b>same size</b> for the family lunch. One is cut into <b>6</b> equal slices and the other into <b>8</b> equal slices. Zélia can take <b>one slice</b> from either cake. Which slice is bigger: ' + F(1, 6) + ' or ' + F(1, 8) + '?',
    steps: [
      { who: 'chloe', mood: 'think', text: '8 is bigger than 6, so ' + F(1, 8) + ' must be bigger?' },
      { who: 'leo', mood: 'teach', text: 'Let\'s draw it! Two bars of the same length for the two cakes. One is cut into 6 equal parts, one into 8.',
        art: () => fbars([[6, 1, '1/6'], [8, 1, '1/8', '#7fd3a8']], { w: 288 }) },
      { who: 'aisyah', text: 'The more pieces you cut, the <b>smaller</b> each piece is. So ' + F(1, 6) + ' &gt; ' + F(1, 8) + '.' },
      { who: 'weiming', mood: 'think', text: 'What about ' + F(3, 8) + ' and ' + F(5, 8) + '? Same cake, same-sized pieces.' },
      { who: 'leo', mood: 'happy', text: 'Then just count the pieces: 5 pieces is more than 3. <b>Same bottom: bigger top is bigger.</b> <b>Same top: bigger bottom is smaller.</b>',
        art: () => fbars([[8, 3, '3/8'], [8, 5, '5/8', '#ff9f8f']], { w: 288 }) },
    ],
  },
  keys: [
    { title: 'Equal parts', text: 'The parts must be equal. ' + F(3, 5) + ' means the whole is cut into 5 equal parts and we take 3 of them.' },
    { title: 'Same denominator', text: 'Same-sized pieces: the fraction with more pieces (bigger numerator) is bigger. ' + F(5, 8) + ' &gt; ' + F(3, 8) + '.' },
    { title: 'Same numerator', text: 'Same number of pieces: the smaller the denominator, the bigger each piece. ' + F(2, 5) + ' &gt; ' + F(2, 7) + '.' },
    { title: 'How far from 1?', text: F(7, 8) + ' is 1 piece short of a whole, and so is ' + F(5, 6) + '. Eighths are smaller pieces, so ' + F(7, 8) + ' is closer to 1, and bigger.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'This long garden bed has equal parts. The green parts are planted with vegetables. What fraction of the bed is planted?',
      art: fbar(7, 3, { w: 280, color: '#8cc751', label: 'A long garden bed cut into 7 equal parts; 3 parts are green' }),
      template: '{f:0,1}', blanks: [{ answer: 3, label: 'numerator' }, { answer: 7, label: 'denominator' }],
      hint: 'How many equal parts are there? How many are green?',
      solution: ['7 equal parts, 3 of them planted: <b>' + F(3, 7) + '</b>'] },
    { id: 'b', level: 1, type: 'compare', prompt: 'Compare. Choose &lt;, = or &gt;.',
      pairs: [[F(3, 9), F(7, 9), '<'], [F(1, 4), F(1, 9), '>'], [F(5, 6), F(5, 8), '>'], [F(4, 4), F(6, 6), '=']],
      hint: 'Same bottom: compare the tops. Same top: the smaller bottom makes bigger pieces.',
      solution: ['Same denominator 9: 3 &lt; 7', 'Same numerator 1: quarters are bigger than ninths', 'Same numerator 5: sixths are bigger than eighths', F(4, 4) + ' and ' + F(6, 6) + ' are both one whole'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Which is the <b>biggest</b> fraction?',
      options: [F(2, 9), F(2, 3), F(2, 5), F(2, 7)], answer: [1],
      hint: 'They all have 2 on top. Which pieces are the biggest?',
      solution: ['All have numerator 2. Thirds are the biggest pieces, so <b>' + F(2, 3) + '</b> is the biggest.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'What is the <b>largest</b> whole number that can go in the box?<br>' + F('▢', 12) + ' &lt; ' + F(7, 12),
      template: '{0}', blanks: [{ answer: 6 }],
      hint: 'Same denominator, so the top must be less than 7.',
      solution: ['The numerator must be less than 7, so the largest is <b>6</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'What is the <b>smallest</b> whole number that can go in the box?<br>' + F(5, '▢') + ' &lt; ' + F(5, 9),
      template: '{0}', blanks: [{ answer: 10 }],
      hint: 'Same numerator. To be smaller, the pieces must be smaller, so the denominator must be bigger than 9.',
      solution: ['The denominator must be bigger than 9. The smallest is <b>10</b>.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Three friends run along the sand at Areia Branca beach. Edio runs ' + F(7, 10) + ' km, Joaninha runs 0.9 km and Amina runs ' + F(6, 10) + ' km. Who runs the <b>farthest</b>?',
      options: ['Edio', 'Joaninha', 'Amina'], answer: [1],
      hint: '0.9 km is 9 tenths of a kilometre.',
      solution: ['0.9 = ' + F(9, 10) + '.', F(9, 10) + ' &gt; ' + F(7, 10) + ' &gt; ' + F(6, 10) + ', so <b>Joaninha</b> runs the farthest.'] },
    { id: 'g', level: 2, type: 'mcq', prompt: 'Order from <b>smallest</b> to <b>biggest</b>: ' + F(3, 8) + ', ' + F(3, 5) + ', ' + F(1, 8) + ', ' + F(7, 8),
      options: [F(1, 8) + ', ' + F(3, 8) + ', ' + F(3, 5) + ', ' + F(7, 8), F(1, 8) + ', ' + F(3, 5) + ', ' + F(3, 8) + ', ' + F(7, 8), F(3, 8) + ', ' + F(1, 8) + ', ' + F(3, 5) + ', ' + F(7, 8), F(1, 8) + ', ' + F(3, 8) + ', ' + F(7, 8) + ', ' + F(3, 5)], answer: [0],
      hint: 'Compare the eighths first. Then compare ' + F(3, 5) + ' with ' + F(3, 8) + ' (same top) and with ' + F(7, 8) + ' (how far from 1?).',
      solution: ['Eighths: ' + F(1, 8) + ' &lt; ' + F(3, 8) + ' &lt; ' + F(7, 8), F(3, 5) + ' &gt; ' + F(3, 8) + ' (same top, fifths are bigger)', F(3, 5) + ' is ' + F(2, 5) + ' short of 1, but ' + F(7, 8) + ' is only ' + F(1, 8) + ' short, so ' + F(3, 5) + ' &lt; ' + F(7, 8), 'Order: <b>' + F(1, 8) + ', ' + F(3, 8) + ', ' + F(3, 5) + ', ' + F(7, 8) + '</b>'] },
    { id: 'h', level: 3, type: 'mcq', prompt: 'The school garden has three rows of maize, all the same length. Agostinha weeds ' + F(5, 6) + ' of the first row, Natalino weeds ' + F(7, 8) + ' of the second, and Joanico weeds ' + F(4, 5) + ' of the third. Who has weeded the <b>most</b>?',
      options: ['Agostinha', 'Natalino', 'Joanico'], answer: [1],
      hint: 'Each one is exactly one part short of the whole row. Whose missing part is the smallest?',
      solution: ['Missing parts: ' + F(1, 6) + ', ' + F(1, 8) + ' and ' + F(1, 5) + '.', F(1, 8) + ' is the smallest missing part, so <b>Natalino</b> has weeded the most.'] },
    { id: 'i', level: 3, type: 'compare', prompt: 'Compare. Think about how far each fraction is from 1.',
      pairs: [[F(14, 15), F(16, 17), '<'], [F(9, 10), F(99, 100), '<'], [F(5, 6), F(6, 7), '<']],
      hint: F(14, 15) + ' is ' + F(1, 15) + ' short of 1; ' + F(16, 17) + ' is ' + F(1, 17) + ' short. The smaller the gap, the bigger the fraction.',
      solution: ['Gaps: ' + F(1, 15) + ' &gt; ' + F(1, 17) + ', so ' + F(14, 15) + ' &lt; ' + F(16, 17), 'Gaps: ' + F(1, 10) + ' &gt; ' + F(1, 100) + ', so ' + F(9, 10) + ' &lt; ' + F(99, 100), 'Gaps: ' + F(1, 6) + ' &gt; ' + F(1, 7) + ', so ' + F(5, 6) + ' &lt; ' + F(6, 7)] },
  ],
  adult: '<b>Curriculum link:</b> number: fractions as equal parts of a whole, and comparing them by reasoning. The "how far from 1?" idea (questions 8 and 9) is an extra challenge. The page builds the logical reasoning asked for in siklu 1.<br><b>Common mistakes:</b> thinking ' + F(1, 8) + ' &gt; ' + F(1, 6) + ' because 8 &gt; 6; forgetting that the parts must be equal.<br><b>Tip:</b> fold strips of paper or banana leaf of the same length into halves, quarters and eighths, and lay them side by side.',
};

// ---------- L1 · Binary ----------
const L1 = {
  id: 'p3L1',
  title: 'Counting with Only 0 and 1',
  intro: 'Computers and phones store everything using just two signals: <b>off (0)</b> and <b>on (1)</b>. Counting with only 0 and 1 is called <b>binary</b>. In our usual numbers, a place is full at ten. In binary, a place is <b>full at two</b>.',
  skills: ['On and off', 'Place values 1, 2, 4, 8, 16', 'Change to and from binary'],
  explore: {
    setup: 'For a school science day, Mestra Filomena\'s class puts up a row of <b>4</b> light bulbs. A sign says: "Each bulb is worth a number: <b>8, 4, 2, 1</b>. Add the bulbs that are ON." Nino comes to look. Which number do the bulbs show?',
    art: () => bulbs('1101', { label: 'Four bulbs worth 8, 4, 2 and 1: the 8, 4 and 1 bulbs are on, the 2 bulb is off' }),
    steps: [
      { who: 'weiming', mood: 'think', text: 'The 8, 4 and 1 bulbs are on. 8 + 4 + 1 = <b>13</b>!' },
      { who: 'leo', mood: 'teach', text: 'Right! We write the bulbs as <b>1101</b> in binary: 1 for on, 0 for off. In our usual numbers, each place is worth 10 times the one before (1, 10, 100…). In binary, each place is worth <b>2 times</b> the one before (1, 2, 4, 8, 16…).' },
      { who: 'aisyah', mood: 'think', text: 'How do I turn 13 into binary without bulbs?' },
      { who: 'leo', mood: 'think', text: 'Keep dividing by 2 and write down the remainders: 13 ÷ 2 = 6 r <b>1</b>; 6 ÷ 2 = 3 r <b>0</b>; 3 ÷ 2 = 1 r <b>1</b>; 1 ÷ 2 = 0 r <b>1</b>. Read the remainders from the <b>bottom up</b>: 1101 ✓' },
      { who: 'chloe', mood: 'happy', text: 'Counting in binary: 0, 1, 10, 11, 100, 101, 110, 111, 1000… Every time a place reaches 2, it carries 1 to the next place!' },
    ],
  },
  keys: [
    { title: 'Only 0 and 1', text: 'Binary uses two digits: 0 (off) and 1 (on). Computers store every number, letter and picture this way.' },
    { title: 'Place values', text: 'From the right, the places are worth 1, 2, 4, 8, 16, 32, … Each is double the one before.' },
    { title: 'Binary → normal', text: 'Add up the place values where there is a 1. 1011 = 8 + 2 + 1 = 11.' },
    { title: 'Normal → binary', text: 'Keep dividing by 2. Read the remainders from the last one to the first. Or: take away the biggest place value that fits, again and again.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'These bulbs are worth 8, 4, 2 and 1. What number do they show?',
      art: bulbs('1010'),
      template: '{0}', blanks: [{ answer: 10 }],
      hint: 'Add the values of the bulbs that are on.',
      solution: ['8 + 2 = <b>10</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Change each binary number into a normal number.',
      template: '111 = {0} &nbsp;&nbsp; 1001 = {1} &nbsp;&nbsp; 10000 = {2}', blanks: [{ answer: 7, label: '111' }, { answer: 9, label: '1001' }, { answer: 16, label: '10000' }],
      hint: 'Place values from the right: 1, 2, 4, 8, 16.',
      solution: ['111 = 4 + 2 + 1 = <b>7</b>', '1001 = 8 + 1 = <b>9</b>', '10000 = <b>16</b>'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Which binary number is the number <b>6</b>?',
      options: ['110', '101', '111', '1100'], answer: [0],
      hint: '6 = 4 + 2.',
      solution: ['6 = 4 + 2: the 4 and 2 places are on, the 1 place is off: <b>110</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Write <b>18</b> in binary.',
      template: '{0}', blanks: [{ answer: '10010', kind: 'text' }],
      hint: '18 ÷ 2 = 9 r 0, 9 ÷ 2 = 4 r 1, … Read the remainders from the bottom up.',
      solution: ['18 ÷ 2 = 9 r 0; 9 ÷ 2 = 4 r 1; 4 ÷ 2 = 2 r 0; 2 ÷ 2 = 1 r 0; 1 ÷ 2 = 0 r 1', 'Bottom up: <b>10010</b> (check: 16 + 2 = 18 ✓)'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Write <b>25</b> and <b>37</b> in binary.',
      template: '25 = {0} &nbsp;&nbsp; 37 = {1}', blanks: [{ answer: '11001', kind: 'text', label: '25 in binary' }, { answer: '100101', kind: 'text', label: '37 in binary' }],
      hint: '25 = 16 + 8 + 1. 37 = 32 + 4 + 1.',
      solution: ['25 = 16 + 8 + 1 → <b>11001</b>', '37 = 32 + 4 + 1 → <b>100101</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'What is the <b>biggest</b> number you can show with <b>5</b> bulbs worth 16, 8, 4, 2 and 1?',
      template: '{0}', blanks: [{ answer: 31 }],
      hint: 'Turn every bulb on.',
      solution: ['16 + 8 + 4 + 2 + 1 = <b>31</b>', 'With 5 bulbs you can show every number from 0 to 31: that is 32 numbers.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Count on in binary: 101, 110, 111, ___',
      template: '{0}', blanks: [{ answer: '1000', kind: 'text' }],
      hint: '111 is 7. What is 8 in binary?',
      solution: ['111 = 7, so the next number is 8 = <b>1000</b>. Every place is full, so they all carry over, like 999 + 1 = 1000.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Add in binary: 1011 + 110. Give the answer in binary.',
      template: '{0}', blanks: [{ answer: '10001', kind: 'text' }],
      hint: 'Change both to normal numbers, add, then change back. Or add column by column: 1 + 1 = 10, so write 0 and carry 1.',
      solution: ['1011 = 11 and 110 = 6', '11 + 6 = 17 = 16 + 1', 'In binary: <b>10001</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Manuela has 5 cards. Card A shows the numbers whose binary ends in 1. Card B shows the numbers with a 1 in the "2" place; card C, in the "4" place; card D, in the "8" place; card E, in the "16" place. Loi thinks of a number and says it is on cards <b>A, C and E</b> only. What is the number?',
      template: '{0}', blanks: [{ answer: 21 }],
      hint: 'Card A is the 1 place, C is the 4 place and E is the 16 place.',
      solution: ['On A, C and E: the 1, 4 and 16 places are on.', '16 + 4 + 1 = <b>21</b>. (You can use these cards to "read" a friend\'s mind!)'] },
  ],
  adult: '<b>Curriculum link:</b> an extra challenge that goes beyond what most Grade 3 classes do. It needs doubling, adding, and division with a remainder, and deepens place value. It is also a first step towards <b>computing</b>.<br><b>Where the idea comes from:</b> the German mathematician Gottfried Leibniz wrote about binary in 1703, and every digital computer uses it today.<br><b>Common mistakes:</b> reading the remainders from top to bottom instead of bottom to top; using place values 1, 2, 3, 4 instead of 1, 2, 4, 8.<br><b>Tip:</b> put 4 bottle tops in a row, worth 8, 4, 2 and 1. Face up is on, face down is off. Show every number from 0 to 15.',
};

export default { p3t01: t01, p3t02: t02, p3L1: L1 };
