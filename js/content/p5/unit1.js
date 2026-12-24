// P5 Unit 1 · Number Sense — original content, set in Timor-Leste.
// Topic: the whole part [x] and the decimal part {x} of a number (Gauss's brackets / the floor function).
import * as A from '../../art.js';
import { frac } from '../../format.js';
const { svg } = A;

// [x] and {x} with bold, coloured brackets so they stand out from ordinary brackets.
const W = s => `<span class="gx gw">[</span>${s}<span class="gx gw">]</span>`;
const D = s => `<span class="gx gd">{</span>${s}<span class="gx gd">}</span>`;
const F = (a, b) => frac(a, b);

// A number line from a to b (whole numbers) with a marked point x; shows [x] and {x}.
function wholeDecLine(x, a, b, label = '') {
  const L = 30, R = 330, sx = v => L + (v - a) * (R - L) / (b - a);
  const n = Math.floor(x), px = sx(x), pn = sx(n);
  let ticks = '';
  for (let v = a; v <= b; v++) ticks += `<path d="M${sx(v)} 62 v16" stroke="${A.ink}" stroke-width="3"/><text x="${sx(v)}" y="100" text-anchor="middle" font-family="Lexend, sans-serif" font-weight="800" font-size="16" fill="${A.ink}">${v}</text>`;
  for (let v = a; v < b; v += .1) { const t = sx(v); if (Math.abs(v - Math.round(v)) > 1e-6) ticks += `<path d="M${t.toFixed(1)} 66 v8" stroke="${A.ink}" stroke-width="1.5" opacity=".5"/>`; }
  return svg('0 0 360 150', `
    <path d="M${L - 12} 70 H${R + 14}" stroke="${A.ink}" stroke-width="3" stroke-linecap="round"/>${ticks}
    <path d="M${pn} 48 H${px}" stroke="#f0523d" stroke-width="7" stroke-linecap="round"/>
    <text x="${(pn + px) / 2}" y="40" text-anchor="middle" font-family="Lexend, sans-serif" font-weight="800" font-size="15" fill="#d6453a">decimal part ${label ? '{' + label + '}' : ''}</text>
    <circle cx="${pn}" cy="70" r="9" fill="#0b8f8c" stroke="${A.ink}" stroke-width="3"/>
    <text x="${pn}" y="128" text-anchor="middle" font-family="Lexend, sans-serif" font-weight="800" font-size="15" fill="#08696b">whole part [${label}]</text>
    <path d="M${px} 56 v26" stroke="#f0523d" stroke-width="3"/><circle cx="${px}" cy="70" r="7" fill="#f0523d" stroke="${A.ink}" stroke-width="2.5"/>
    <text x="${px}" y="22" text-anchor="middle" font-family="Lilita One, sans-serif" font-weight="800" font-size="18" fill="${A.ink}">${label} = ${x}</text>`,
  `Number line: ${x} lies between ${n} and ${n + 1}`, 'style="max-width:420px"');
}

// Baskets of 6 katupa (rice in woven palm-leaf parcels): `full` complete baskets and `left` loose parcels.
const katupa = (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 -10 l10 10 l-10 10 l-10 -10z" fill="#b9cf6a" stroke="${A.ink}" stroke-width="2" stroke-linejoin="round"/><path d="M-5 -5 l10 10 M5 -5 l-10 10" stroke="#5f7d2a" stroke-width="1.8"/></g>`;
function katupaBaskets(full, left) {
  const basket = (x, y) => `<g transform="translate(${x} ${y})">${[0, 1, 2].map(c => [0, 1].map(r => katupa(14 + c * 21, 11 + r * 21)).join('')).join('')}<path d="M-1 41 h72 l-7 18 h-58z" fill="#d9a05b" stroke="${A.ink}" stroke-width="2.5" stroke-linejoin="round"/><path d="M4 47 h62 M7 53 h56" stroke="#8a5a3c" stroke-width="2"/></g>`;
  const h = 70, rows = Math.ceil(full / 4);
  let g = '';
  for (let i = 0; i < full; i++) g += basket(12 + (i % 4) * 82, 10 + Math.floor(i / 4) * h);
  for (let j = 0; j < left; j++) g += katupa(30 + j * 26, 26 + rows * h);
  return svg(`0 0 340 ${46 + rows * h}`, g + `<text x="${24 + left * 26}" y="${31 + rows * h}" font-family="Lexend, sans-serif" font-weight="800" font-size="15" fill="#d6453a">${left} left over</text>`,
    `${full} full baskets of 6 katupa and ${left} left over`, 'style="max-width:380px"');
}

const t01 = {
  id: 'p5t01',
  title: 'Whole Parts and Decimal Parts',
  intro: 'How many <b>full</b> baskets? How many <b>whole</b> metres? Some questions only care about the whole-number part of an answer. Meet two special brackets that split a number into its whole part and its decimal part. On this page, every number is <b>zero or more</b>.',
  skills: ['Decimals', 'Whole part [x]', 'Decimal part {x}'],
  explore: {
    setup: 'Tomorrow is a cousin\'s First Communion in Lospalos. Rosa\'s grandmother has cooked <b>50 katupa</b> (rice in small woven palm-leaf parcels). Each basket holds exactly <b>6</b>. Rosa and Nino are packing them for the guests.',
    steps: [
      { who: 'aisyah', text: '50 ÷ 6 = 8.333… So how many baskets can we <b>fill completely</b>?' },
      { who: 'leo', text: 'Only the <b>whole-number part</b> of 8.333… counts: <b>8 full baskets</b>. Mathematicians have a bracket for this. We write ' + W('8.333…') + ' = 8 and say "the whole part of 8.333… is 8".', art: () => katupaBaskets(8, 2) },
      { who: 'weiming', mood: 'think', text: 'Isn\'t that just rounding? 8.333… rounds to 8 too.' },
      { who: 'leo', mood: 'think', text: 'Try 9.86. Rounding gives <b>10</b>, but ' + W('9.86') + ' = <b>9</b>. The whole-part bracket <b>never goes up</b>. For numbers from zero upwards, it counts the complete units and leaves out what comes after the decimal point.',
        art: () => `<table class="tbl"><thead><tr><th>Number</th><th>Rounded to a whole number</th><th>Whole part [x]</th><th>Decimal part {x}</th></tr></thead><tbody>
          <tr><td>3.3</td><td>3</td><td class="hl">3</td><td>0.3</td></tr><tr><td>9.86</td><td>10</td><td class="hl">9</td><td>0.86</td></tr>
          <tr><td>0.76</td><td>1</td><td class="hl">0</td><td>0.76</td></tr><tr><td>7</td><td>7</td><td class="hl">7</td><td>0</td></tr></tbody></table>` },
      { who: 'chloe', text: 'And the curly bracket keeps what <b>remains</b>: ' + D('9.86') + ' = 0.86. So the number = whole part + decimal part: 9.86 = 9 + 0.86.', art: () => wholeDecLine(9.86, 8, 11, 'x') },
      { who: 'arjun', text: 'For the katupa, ' + D('8.333…') + ' = 0.333… of a basket. 0.333… × 6 = <b>2 katupa</b> left over, the same as the remainder of 50 ÷ 6!' },
      { who: 'aisyah', mood: 'think', text: 'But if Avó wants <b>every</b> katupa in a basket, we need 8 full baskets <b>plus 1 more</b> for the 2 extras: <b>9 baskets</b>. "How many full?" and "how many needed?" are different questions!' },
    ],
  },
  keys: [
    { title: 'Whole part ' + W('x'), text: 'The biggest whole number that is <b>not more than</b> x. On this page x is zero or more, so it tells how many complete units there are: ' + W('6.95') + ' = 6, ' + W('0.4') + ' = 0, ' + W('12') + ' = 12.' },
    { title: 'Decimal part ' + D('x'), text: D('x') + ' = x − ' + W('x') + '. It is always at least 0 and less than 1: ' + D('6.95') + ' = 0.95, ' + D('12') + ' = 0.' },
    { title: 'Not the same as rounding', text: 'Rounding can go up (6.95 → 7). The whole part never goes up. "How many <b>full</b>?" uses ' + W('x') + '. "How many <b>needed</b>?" is ' + W('x') + ' + 1 when there is something left over.' },
    { title: 'Work inside first', text: 'Calculate inside the brackets before taking the part: ' + W('2.5 + 3.7') + ' = ' + W('6.2') + ' = 6, but ' + W('2.5') + ' + ' + W('3.7') + ' = 2 + 3 = 5.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Which of these are <b>correct</b>?',
      options: [W('6.8') + ' = 7', W('40.07') + ' = 40', W(F(5, 8)) + ' = 0', D(F(9, 4)) + ' = 0.25', D('0.384') + ' = 0.3', D('36') + ' = 0'],
      answer: [1, 2, 3, 5],
      hint: W('x') + ' keeps only the whole-number part (it never rounds up). ' + D('x') + ' keeps <b>everything</b> after the decimal point. Change fractions to decimals first.',
      solution: [W('6.8') + ' = 6, not 7 (no rounding up). ✗', W('40.07') + ' = 40 ✓', F(5, 8) + ' = 0.625, so its whole part is 0 ✓', F(9, 4) + ' = 2.25, so its decimal part is 0.25 ✓', D('0.384') + ' = 0.384, not 0.3 (keep every decimal digit) ✗', '36 is a whole number, so its decimal part is 0 ✓'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A bakery in Baucau packs <b>75 bread rolls</b> into bags of <b>8</b>.',
      template: 'Number of <b>full</b> bags = ' + W('75 ÷ 8') + ' = {0}<br>Bread rolls left over = {1}',
      blanks: [{ answer: 9, label: 'full bags' }, { answer: 3, label: 'left over' }],
      hint: '75 ÷ 8 = 9.375. Take the whole part. Then work out how many rolls are in the full bags.',
      solution: ['75 ÷ 8 = 9.375, so ' + W('9.375') + ' = <b>9</b> full bags.', '9 bags hold 9 × 8 = 72 rolls.', '75 − 72 = <b>3</b> rolls are left over. (Check: ' + D('9.375') + ' × 8 = 0.375 × 8 = 3 ✓)'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Work these out.',
      template: W('12.6 − 4.9') + ' = {0}<br>3 × ' + W('4.5') + ' = {1}<br>' + W('2.75') + ' + ' + D('2.75') + ' = {2}',
      blanks: [{ answer: 7 }, { answer: 12 }, { answer: 2.75 }],
      hint: 'In the first one, subtract inside the bracket first. In the second, take the whole part first, then multiply.',
      solution: ['12.6 − 4.9 = 7.7, and ' + W('7.7') + ' = <b>7</b>.', W('4.5') + ' = 4, so 3 × 4 = <b>12</b>.', 'Whole part + decimal part = the number itself: 2 + 0.75 = <b>2.75</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Avó Delfina weaves 3 strips of tais, each <b>2.6 m</b> long. Compare these two calculations.',
      template: W('2.6 × 3') + ' = {0}<br>3 × ' + W('2.6') + ' = {1}',
      blanks: [{ answer: 7 }, { answer: 6 }],
      hint: 'In the first, multiply first, then take the whole part. In the second, take the whole part of 2.6 first.',
      solution: ['2.6 × 3 = 7.8, and ' + W('7.8') + ' = <b>7</b>. (Laid end to end, the strips give 7 whole metres of cloth.)', W('2.6') + ' = 2, and 3 × 2 = <b>6</b>. (Each strip alone has only 2 whole metres.)', 'The answers are different, so where you put the bracket matters!'] },
    { id: 'e', level: 2, type: 'mcq', prompt: '<b>230 pupils</b> from schools in Liquiçá are going to a sports day in Dili. Each big bus (biskota) can take <b>45 pupils</b>. Which calculation gives the number of buses <b>needed</b>?',
      options: [W('230 ÷ 45'), W('230 ÷ 45') + ' + 1', '230 ÷ 45, rounded to the nearest whole number', D('230 ÷ 45') + ' × 45'],
      answer: 1,
      hint: '230 ÷ 45 = 5.11… Five buses carry 225 pupils. Are there pupils left behind?',
      solution: ['230 ÷ 45 = 5.11…, so ' + W('230 ÷ 45') + ' = 5 buses can be filled.', '5 full buses carry 225 pupils, so 5 pupils are left over. They need one more bus.', 'Buses needed = ' + W('230 ÷ 45') + ' + 1 = <b>6</b>. (Rounding gives 5, which leaves pupils behind! ' + D('230 ÷ 45') + ' × 45 gives the 5 pupils left over, not the number of buses.)'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A computer shop in Dili charges <b>60 centavos for every 30 minutes or part of 30 minutes</b>. Mana Celeste types her report there from 9.40 a.m. to 11.50 a.m. How much does she pay?',
      template: 'She pays ${0}',
      blanks: [{ answer: 3 }],
      hint: 'How many minutes is she there? Any part of a 30-minute block is charged as a whole block.',
      solution: ['9.40 a.m. to 11.50 a.m. is 2 h 10 min = 130 minutes.', '130 ÷ 30 = 4.33…, so ' + W('130 ÷ 30') + ' = 4 full blocks, plus a part block.', 'She is charged for 4 + 1 = 5 blocks.', '5 × 60 centavos = 300 centavos = <b>$3.00</b>'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'You know that ' + W('x') + ' = 2 and ' + W('y') + ' = 5. What are the smallest and largest possible values of ' + W('x + y') + '?',
      template: 'Smallest: {0} &nbsp; Largest: {1}',
      blanks: [{ answer: 7, label: 'smallest' }, { answer: 8, label: 'largest' }],
      hint: 'x is between 2 and 3 (it could be 2 but not 3). y is between 5 and 6. So x + y is between …?',
      solution: ['2 ≤ x &lt; 3 and 5 ≤ y &lt; 6.', 'Adding: 7 ≤ x + y &lt; 9.', 'So ' + W('x + y') + ' can be <b>7</b> (e.g. 2.1 + 5.3 = 7.4) or <b>8</b> (e.g. 2.6 + 5.7 = 8.3), but never 9.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Find the sum<br>' + W(F('4 × 1', 7)) + ' + ' + W(F('4 × 2', 7)) + ' + ' + W(F('4 × 3', 7)) + ' + ' + W(F('4 × 4', 7)) + ' + ' + W(F('4 × 5', 7)) + ' + ' + W(F('4 × 6', 7)),
      template: 'Sum = {0}',
      blanks: [{ answer: 9 }],
      hint: 'Pair the first term with the last, the second with the fifth, and so on. In each pair the fractions add up to 4, and their decimal parts add up to exactly 1.',
      solution: ['Pair them: ' + F(4, 7) + ' + ' + F(24, 7) + ' = 4, ' + F(8, 7) + ' + ' + F(20, 7) + ' = 4, ' + F(12, 7) + ' + ' + F(16, 7) + ' = 4.', 'In each pair neither fraction is a whole number, so the two decimal parts add up to exactly 1.', 'So the two whole parts in each pair add up to 4 − 1 = 3. (Check: 0 + 3 = 3, 1 + 2 = 3, 1 + 2 = 3.)', '3 pairs × 3 = <b>9</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Filomena thinks of a number x. She says: "' + W('x') + ' + 2 × ' + D('x') + ' = 7.4". There are <b>two</b> numbers that work. Find both.',
      template: 'Smaller x = {0} &nbsp; Larger x = {1}',
      blanks: [{ answer: 6.7, label: 'smaller x' }, { answer: 7.2, label: 'larger x' }],
      hint: 'Call the whole part n. Then 2 × ' + D('x') + ' = 7.4 − n. Since ' + D('x') + ' is between 0 and 1, 2 × ' + D('x') + ' must be at least 0 and less than 2. Which whole numbers n make that true?',
      solution: ['Let n = ' + W('x') + '. Then 2 × ' + D('x') + ' = 7.4 − n.', '0 ≤ ' + D('x') + ' &lt; 1, so 0 ≤ 7.4 − n &lt; 2. Only n = 6 or n = 7 work.', 'n = 6: 2 × ' + D('x') + ' = 1.4, so ' + D('x') + ' = 0.7 and x = <b>6.7</b>.', 'n = 7: 2 × ' + D('x') + ' = 0.4, so ' + D('x') + ' = 0.2 and x = <b>7.2</b>.', 'Check: 6 + 2 × 0.7 = 7.4 ✓ and 7 + 2 × 0.2 = 7.4 ✓'] },
  ],
  adult: '<b>Curriculum link:</b> number and calculation; needs decimals, division with a remainder and rounding to the nearest whole number. It builds the logical reasoning the national curriculum asks for by the end of siklu 2. The brackets themselves are an <b>extra challenge</b>, beyond what most Grade 5 classes do: [x] is the <i>floor function</i>, usually written ⌊x⌋ and met properly in secondary school. Here we only use numbers from zero upwards. Below zero, "drop the decimal part" stops working: for −2.3 it gives −2, but the greatest whole number that is not more than −2.3 is −3. Your child does not need negative numbers on this page; they come in Grade 6.<br><b>Why it matters:</b> everyday "or part of" charges (time at a computer shop, hiring a pump or a truck) and questions like "how many full baskets?" or "how many buses?" are exactly this idea.<br><b>Common mistakes:</b> treating [x] as rounding ([6.8] is 6, not 7); taking the whole part of each term instead of working inside first ([2.6 × 3] ≠ 3 × [2.6]); forgetting the "+1" when asked how many are <i>needed</i>.<br><b>Tip:</b> share 50 beans or maize grains into groups of 6. Link {x} back to the remainder: {8.333…} × 6 = 2, the beans left over.',
};

export default { p5t01: t01 };
