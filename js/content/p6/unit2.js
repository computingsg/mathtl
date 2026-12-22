// P6 Unit 2 · Calculation Power — original content, set in Timor-Leste.
// Topics: fraction shortcuts, recurring decimals to fractions, defined operations, simple inequalities, powers.
// Story: a knotted rope and right angles (Pythagoras' theorem) when setting out a new house.
import { frac } from '../../format.js';
import { svg, T, INK, fig, numberLine } from './draw.js';
import { beiro } from '../../art.js';

const F = (a, b) => frac(a, b);
const R = s => `[[r:${s}]]`;                 // recurring decimal markup
const P = (b, e) => `${b}<sup>${e}</sup>`;   // power
const X = s => `<span style="background:#ffe0dc;border-radius:6px;padding:0 3px;text-decoration:line-through;text-decoration-color:#d6453a;text-decoration-thickness:2px">${s}</span>`; // a cancelled term

// ---------- t02 · Fraction shortcuts ----------
// The school tank at the start and after each of 9 days: full, 1/2, 1/3 … 1/10 full. The pale band is the water used that day.
function tankDays() {
  const w = 34, gap = 10, H = 120, y0 = 16;
  let g = '';
  for (let n = 1; n <= 10; n++) {
    const x = 8 + (n - 1) * (w + gap), lv = H / n, prev = n > 1 ? H / (n - 1) : lv, c = x + w / 2;
    g += `<rect x="${x}" y="${y0}" width="${w}" height="${H}" rx="4" fill="#fff"/>`
      + (n > 1 ? `<rect x="${x}" y="${(y0 + H - prev).toFixed(1)}" width="${w}" height="${(prev - lv).toFixed(1)}" fill="#ffe0a0"/>` : '')
      + `<rect x="${x}" y="${(y0 + H - lv).toFixed(1)}" width="${w}" height="${lv.toFixed(1)}" fill="#3fa7d6"/>`
      + `<rect x="${x}" y="${y0}" width="${w}" height="${H}" rx="4" fill="none" stroke="${INK}" stroke-width="2.5"/>`
      + (n === 1 ? T(c, y0 + H + 27, '1', { size: 16 }) : T(c, y0 + H + 18, '1', { size: 14 }) + `<path d="M${c - 9} ${y0 + H + 22} h18" stroke="${INK}" stroke-width="2"/>` + T(c, y0 + H + 36, n, { size: 14 }));
  }
  return svg('0 0 446 180', g, 'Ten pictures of the same water tank: full, then one half full, one third full, and so on, down to one tenth full. A pale band shows the water used each day.', 'style="max-width:460px"');
}
const t02 = {
  id: 'p6t02',
  title: 'Fraction Shortcuts',
  intro: 'A long line of fractions can shrink to almost nothing once you spot the pattern. Regroup friendly pairs, take out a common factor, split fractions so that they cancel one after another, or give a repeated sum a name.',
  skills: ['Regroup and factor out', 'Split and cancel', 'Name a repeated part'],
  explore: {
    setup: 'The school garden has a water tank. One morning it is <b>full</b>. After day 1 it is ' + F(1, 2) + ' full, after day 2 it is ' + F(1, 3) + ' full, after day 3 it is ' + F(1, 4) + ' full, and so on. After day 9 only ' + F(1, 10) + ' is left. Mestra Filomena writes the part of the tank used on each day, and asks for the total without a calculator: ' + F(1, '1 × 2') + ' + ' + F(1, '2 × 3') + ' + ' + F(1, '3 × 4') + ' + … + ' + F(1, '9 × 10') + '.',
    steps: [
      { who: 'weiming', mood: 'think', text: 'Nine fractions with different denominators? Finding a common denominator will take forever!',
        art: () => tankDays() },
      { who: 'leo', mood: 'think', text: 'Look closely at day 2. The part used was ' + F(1, '2 × 3') + ' = ' + F(1, 6) + '. The tank went from ' + F(1, 2) + ' full to ' + F(1, 3) + ' full: ' + F(1, 2) + ' − ' + F(1, 3) + ' = ' + F(3, 6) + ' − ' + F(2, 6) + ' = ' + F(1, 6) + '. The same! When the two numbers below differ by 1, ' + F(1, 'n × (n + 1)') + ' = ' + F(1, 'n') + ' − ' + F(1, 'n + 1') + '.' },
      { who: 'aisyah', text: 'So I can split every fraction into a subtraction:',
        art: () => `<p style="font-size:1.1em">(1 − ${X(F(1, 2))}) + (${X(F(1, 2))} − ${X(F(1, 3))}) + (${X(F(1, 3))} − ${X(F(1, 4))}) + … + (${X(F(1, 9))} − ${F(1, 10)})</p>` },
      { who: 'leo', mood: 'happy', text: 'Every "− ' + F(1, 2) + '" is cancelled by a "+ ' + F(1, 2) + '", and so on down the line. Only the very first and the very last terms are left: 1 − ' + F(1, 10) + ' = <b>' + F(9, 10) + '</b>. The tank agrees: it was full, and ' + F(1, 10) + ' is left, so ' + F(9, 10) + ' of a tank was used.' },
      { who: 'chloe', mood: 'think', text: 'What if the numbers differ by 3, like ' + F(1, '4 × 7') + '? ' + F(1, 4) + ' − ' + F(1, 7) + ' = ' + F(3, 28) + '. That is 3 times too big.' },
      { who: 'leo', mood: 'teach', text: 'Then share the difference out: ' + F(1, '4 × 7') + ' = ' + F(1, 3) + ' × (' + F(1, 4) + ' − ' + F(1, 7) + '). In general, when the gap is d, ' + F('d', 'n × (n + d)') + ' = ' + F(1, 'n') + ' − ' + F(1, 'n + d') + '. If the top number already equals the gap, no sharing is needed.' },
      { who: 'arjun', text: 'And for ' + F(5, 8) + ' × ' + F(7, 9) + ' + ' + F(5, 8) + ' × ' + F(2, 9) + ', I can take out the ' + F(5, 8) + ' that appears twice: ' + F(5, 8) + ' × (' + F(7, 9) + ' + ' + F(2, 9) + ') = ' + F(5, 8) + ' × 1 = ' + F(5, 8) + '. So quick!' },
    ],
  },
  keys: [
    { title: 'Regroup friendly pairs', text: 'You may multiply in any order. Pair up fractions that make whole numbers: ' + F(7, 2) + ' × ' + F(3, 5) + ' × ' + F(2, 7) + ' × 5 = (' + F(7, 2) + ' × ' + F(2, 7) + ') × (' + F(3, 5) + ' × 5) = 1 × 3 = 3.' },
    { title: 'Take out a common factor', text: 'a × b + a × c = a × (b + c). Look for the same fraction in every product. Sometimes you must rewrite one product first to make it appear.' },
    { title: 'Split and cancel', text: F(1, 'n × (n + 1)') + ' = ' + F(1, 'n') + ' − ' + F(1, 'n + 1') + '. With a gap of d: ' + F('d', 'n × (n + d)') + ' = ' + F(1, 'n') + ' − ' + F(1, 'n + d') + '. In a chain of these, only the first and last terms are left.' },
    { title: 'Name a repeated part', text: 'If the same long sum appears several times, call it A (and a similar one B). Simplify using the letters, then put the values back in.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Regroup first, then calculate.<br>' + F(4, 9) + ' × ' + F(5, 7) + ' × ' + F(9, 4) + ' × 14',
      template: 'Answer: {0}', blanks: [{ answer: 10 }],
      hint: 'Which two fractions multiply to give exactly 1? Which fraction times 14 gives a whole number?',
      solution: ['(' + F(4, 9) + ' × ' + F(9, 4) + ') × (' + F(5, 7) + ' × 14)', '= 1 × 10', '= <b>10</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Take out the common factor.<br>' + F(3, 8) + ' × ' + F(5, 11) + ' + ' + F(3, 8) + ' × ' + F(6, 11),
      template: 'Answer: {f:0,1}', blanks: [{ answer: 3, label: 'numerator' }, { answer: 8, label: 'denominator' }],
      hint: F(3, 8) + ' appears in both products. What do ' + F(5, 11) + ' and ' + F(6, 11) + ' add up to?',
      solution: [F(3, 8) + ' × (' + F(5, 11) + ' + ' + F(6, 11) + ')', '= ' + F(3, 8) + ' × 1', '= <b>' + F(3, 8) + '</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'The garden tank is ' + F(1, 3) + ' full. On the next four days the class uses these parts of a full tank. How much is that altogether? Split each fraction, then cancel.<br>' + F(1, '3 × 4') + ' + ' + F(1, '4 × 5') + ' + ' + F(1, '5 × 6') + ' + ' + F(1, '6 × 7'),
      template: 'Answer: {f:0,1}', blanks: [{ answer: 4, label: 'numerator' }, { answer: 21, label: 'denominator' }],
      hint: F(1, '3 × 4') + ' = ' + F(1, 3) + ' − ' + F(1, 4) + '. Split the others the same way. Which terms are left after cancelling?',
      solution: ['(' + F(1, 3) + ' − ' + F(1, 4) + ') + (' + F(1, 4) + ' − ' + F(1, 5) + ') + (' + F(1, 5) + ' − ' + F(1, 6) + ') + (' + F(1, 6) + ' − ' + F(1, 7) + ')', 'The middle terms cancel: ' + F(1, 3) + ' − ' + F(1, 7), '= ' + F(7, 21) + ' − ' + F(3, 21) + ' = <b>' + F(4, 21) + '</b> of a tank. (The tank is now ' + F(1, 7) + ' full.)'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'The top number equals the gap. Calculate<br>' + F(3, '2 × 5') + ' + ' + F(3, '5 × 8') + ' + ' + F(3, '8 × 11') + ' + ' + F(3, '11 × 14'),
      template: 'Answer: {f:0,1}', blanks: [{ answer: 3, label: 'numerator' }, { answer: 7, label: 'denominator' }],
      hint: 'The two numbers below differ by 3, and the top is 3, so ' + F(3, '2 × 5') + ' = ' + F(1, 2) + ' − ' + F(1, 5) + '.',
      solution: ['(' + F(1, 2) + ' − ' + F(1, 5) + ') + (' + F(1, 5) + ' − ' + F(1, 8) + ') + (' + F(1, 8) + ' − ' + F(1, 11) + ') + (' + F(1, 11) + ' − ' + F(1, 14) + ')', '= ' + F(1, 2) + ' − ' + F(1, 14) + ' = ' + F(7, 14) + ' − ' + F(1, 14) + ' = ' + F(6, 14), '= <b>' + F(3, 7) + '</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Here the gap is 2 but the top is 1. Calculate<br>' + F(1, '1 × 3') + ' + ' + F(1, '3 × 5') + ' + ' + F(1, '5 × 7') + ' + … + ' + F(1, '19 × 21'),
      template: 'Answer: {f:0,1}', blanks: [{ answer: 10, label: 'numerator' }, { answer: 21, label: 'denominator' }],
      hint: F(1, '1 × 3') + ' = ' + F(1, 2) + ' × (1 − ' + F(1, 3) + '). Take the ' + F(1, 2) + ' outside the whole sum.',
      solution: ['Each term is ' + F(1, 2) + ' × (' + F(1, 'n') + ' − ' + F(1, 'n + 2') + ').', 'Sum = ' + F(1, 2) + ' × (1 − ' + F(1, 3) + ' + ' + F(1, 3) + ' − ' + F(1, 5) + ' + … + ' + F(1, 19) + ' − ' + F(1, 21) + ')', '= ' + F(1, 2) + ' × (1 − ' + F(1, 21) + ') = ' + F(1, 2) + ' × ' + F(20, 21), '= <b>' + F(10, 21) + '</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Make a common factor appear, then calculate.<br>' + F(1, 15) + ' × ' + F(2, 3) + ' + ' + F(1, 15) + ' × ' + F(1, 4) + ' + ' + F(1, 30) + ' × ' + F(1, 6),
      template: 'Answer: {f:0,1}', blanks: [{ answer: 1, label: 'numerator' }, { answer: 15, label: 'denominator' }],
      hint: F(1, 30) + ' = ' + F(1, 15) + ' × ' + F(1, 2) + '. So ' + F(1, 30) + ' × ' + F(1, 6) + ' = ' + F(1, 15) + ' × ?',
      solution: [F(1, 30) + ' × ' + F(1, 6) + ' = ' + F(1, 15) + ' × ' + F(1, 2) + ' × ' + F(1, 6) + ' = ' + F(1, 15) + ' × ' + F(1, 12), 'Sum = ' + F(1, 15) + ' × (' + F(2, 3) + ' + ' + F(1, 4) + ' + ' + F(1, 12) + ')', '= ' + F(1, 15) + ' × (' + F(8, 12) + ' + ' + F(3, 12) + ' + ' + F(1, 12) + ') = ' + F(1, 15) + ' × 1', '= <b>' + F(1, 15) + '</b>'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Spot the pattern before you multiply anything!<br>' + F('437 + 436 × 438', '437 × 438 − 1'),
      template: 'Answer: {0}', blanks: [{ answer: 1 }],
      hint: 'Write 436 as 437 − 1 in the top line, then expand.',
      solution: ['Top: 437 + 436 × 438 = 437 + (437 − 1) × 438', '= 437 + 437 × 438 − 438', '= 437 × 438 − 1, which is exactly the bottom line.', 'So the fraction = <b>1</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Give the repeated parts names. Calculate<br>(2 + ' + F(1, 3) + ' + ' + F(1, 4) + ' + ' + F(1, 5) + ') × (' + F(1, 3) + ' + ' + F(1, 4) + ' + ' + F(1, 5) + ' + ' + F(1, 6) + ')<br>− (2 + ' + F(1, 3) + ' + ' + F(1, 4) + ' + ' + F(1, 5) + ' + ' + F(1, 6) + ') × (' + F(1, 3) + ' + ' + F(1, 4) + ' + ' + F(1, 5) + ')',
      template: 'Answer: {f:0,1}', blanks: [{ answer: 1, label: 'numerator' }, { answer: 3, label: 'denominator' }],
      hint: 'Let A = ' + F(1, 3) + ' + ' + F(1, 4) + ' + ' + F(1, 5) + ' and B = A + ' + F(1, 6) + '. The calculation becomes (2 + A) × B − (2 + B) × A. Expand it.',
      solution: ['Let A = ' + F(1, 3) + ' + ' + F(1, 4) + ' + ' + F(1, 5) + ' and B = ' + F(1, 3) + ' + ' + F(1, 4) + ' + ' + F(1, 5) + ' + ' + F(1, 6) + '.', '(2 + A) × B − (2 + B) × A = 2B + AB − 2A − AB = 2 × (B − A)', 'B − A = ' + F(1, 6), '2 × ' + F(1, 6) + ' = <b>' + F(1, 3) + '</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Each top number is the <b>sum</b> of the two numbers below it. Calculate<br>' + F(3, '1 × 2') + ' − ' + F(5, '2 × 3') + ' + ' + F(7, '3 × 4') + ' − ' + F(9, '4 × 5') + ' + ' + F(11, '5 × 6'),
      template: 'Answer: {f:0,1}', blanks: [{ answer: 7, label: 'numerator' }, { answer: 6, label: 'denominator' }],
      hint: 'Try ' + F(3, '1 × 2') + ' = ' + F(1, 1) + ' + ' + F(1, 2) + ' and ' + F(5, '2 × 3') + ' = ' + F(1, 2) + ' + ' + F(1, 3) + '. Split every fraction into an <b>addition</b>, then watch the signs.',
      solution: [F('a + b', 'a × b') + ' = ' + F(1, 'b') + ' + ' + F(1, 'a') + ', so each fraction splits into a sum:', '(1 + ' + F(1, 2) + ') − (' + F(1, 2) + ' + ' + F(1, 3) + ') + (' + F(1, 3) + ' + ' + F(1, 4) + ') − (' + F(1, 4) + ' + ' + F(1, 5) + ') + (' + F(1, 5) + ' + ' + F(1, 6) + ')', 'Because the signs alternate, the middle terms cancel in pairs.', 'Left: 1 + ' + F(1, 6) + ' = <b>' + F(7, 6) + '</b> (or [[m:1 1/6]])'] },
  ],
  adult: '<b>Curriculum link:</b> Extra challenge: goes beyond what most Grade 6 classes do. It needs adding, subtracting and multiplying fractions, and the order of operations. It builds the habit of looking for a pattern before calculating; calling a long sum A is also a first step towards algebra. The splitting method is often called <i>telescoping</i>.<br><b>Common mistakes:</b> forgetting the factor ' + F(1, 'd') + ' when the gap d is more than the top number; cancelling terms that do not actually match; multiplying out large numbers in question g instead of looking for a pattern.<br><b>Tip:</b> before calculating, ask "Is there a pair that makes 1? A factor that repeats? A chain that cancels?" You can show a chain with a bottle of water: mark ' + F(1, 2) + ', ' + F(1, 3) + ' and ' + F(1, 4) + ' on the side and pour out down to each mark. All the water poured out is the first mark minus the last one.',
};

// ---------- t03 · Recurring decimals to fractions ----------
// Aligned subtraction for the explore.
const align = (rows) => `<table class="tbl" style="font-family:Lexend,sans-serif;text-align:right">${rows.map(r => `<tr>${r.map(c => `<td style="text-align:right">${c}</td>`).join('')}</tr>`).join('')}</table>`;

const t03 = {
  id: 'p6t03',
  title: 'Recurring Decimals to Fractions',
  intro: 'Some decimals never end: 0.272727… goes on forever. Yet every recurring decimal is secretly a fraction. Learn the multiply-and-subtract trick that makes the endless tail vanish.',
  skills: ['Recurring decimals', 'Multiply and subtract', 'Simplest form'],
  explore: {
    setup: 'In Lospalos, Rosa sits on the mat beside her grandmother, who is weaving a tais. They want to cut <b>3 m</b> of red thread into <b>11</b> equal pieces. Rosa works out 3 ÷ 11 on a calculator, and the screen shows <b>0.27272727…</b> The 27 repeats forever. We write it as ' + R('0.(27)') + ', with dots over the first and last digit of the repeating block.',
    steps: [
      { who: 'aisyah', mood: 'think', text: 'If someone just showed me 0.272727…, could I find the fraction it came from?' },
      { who: 'leo', mood: 'teach', text: 'Yes! Call the number N. The repeating block "27" has <b>2 digits</b>, so multiply by 100 to shift the decimal point one whole block: N = 0.2727…, and 100 × N = 27.2727…' },
      { who: 'weiming', text: 'Now subtract! The endless tails are exactly the same, so they disappear:',
        art: () => align([['100 × N', '=', '27.272727…'], ['− N', '=', '− 0.272727…'], ['<b>99 × N</b>', '=', '<b>27</b>']]) },
      { who: 'arjun', text: 'So N = ' + F(27, 99) + ' = ' + F(3, 11) + '. That is exactly 3 ÷ 11, the length of one piece of thread in metres!' },
      { who: 'leo', mood: 'happy', text: 'Here is the shortcut for a decimal that repeats right after the point: put the repeating block over the same number of 9s. ' + R('0.(3)') + ' = ' + F(3, 9) + ' = ' + F(1, 3) + ', ' + R('0.(27)') + ' = ' + F(27, 99) + ', ' + R('0.(142857)') + ' = ' + F(142857, 999999) + ' = ' + F(1, 7) + '.' },
      { who: 'chloe', mood: 'think', text: 'What about ' + R('0.1(6)') + ' = 0.1666…? The 1 does not repeat.' },
      { who: 'leo', mood: 'teach', text: 'Move the non-repeating part out of the way first. 10 × N = 1.666… and 100 × N = 16.666… Subtract: 90 × N = 15, so N = ' + F(15, 90) + ' = ' + F(1, 6) + '. Shortcut: (16 − 1) over 90, that is, one 9 for each repeating digit and one 0 for each non-repeating digit.',
        art: () => align([['100 × N', '=', '16.666…'], ['− 10 × N', '=', '− 1.666…'], ['<b>90 × N</b>', '=', '<b>15</b>']]) },
    ],
  },
  keys: [
    { title: 'Multiply, then subtract', text: 'Multiply by 10, 100, 1000, … so that the repeating parts line up exactly. Subtracting makes the endless tail disappear, leaving a whole number.' },
    { title: 'Repeats straight away', text: 'Repeating block over that many 9s: ' + R('0.(5)') + ' = ' + F(5, 9) + ', ' + R('0.(45)') + ' = ' + F(45, 99) + ' = ' + F(5, 11) + '.' },
    { title: 'Repeats after a delay', text: 'Top: the digits up to the end of the first block, minus the digits that do not repeat. Bottom: a 9 for each repeating digit, then a 0 for each non-repeating digit. ' + R('0.2(34)') + ' = ' + F('234 − 2', 990) + ' = ' + F(232, 990) + ' = ' + F(116, 495) + '.' },
    { title: 'Simplify and check', text: 'Always give the fraction in its simplest form. Check by dividing: the top ÷ the bottom should give back the decimal.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Write each recurring decimal as a fraction in its simplest form.',
      template: R('0.(7)') + ' = {f:0,1} &nbsp;&nbsp; ' + R('0.(45)') + ' = {f:2,3}',
      blanks: [{ answer: 7 }, { answer: 9 }, { answer: 5 }, { answer: 11 }],
      hint: 'The repeating block goes on top, with as many 9s as it has digits underneath. Then simplify.',
      solution: [R('0.(7)') + ' = <b>' + F(7, 9) + '</b>', R('0.(45)') + ' = ' + F(45, 99) + ' = <b>' + F(5, 11) + '</b> (divide top and bottom by 9)'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'Which fraction is equal to ' + R('0.(36)') + '?',
      options: [F(36, 100), F(4, 11), F(9, 25), F(2, 5)], answer: 1,
      hint: 'The block 36 has two digits, so it goes over 99. Then simplify.',
      solution: [R('0.(36)') + ' = ' + F(36, 99), 'Divide top and bottom by 9: <b>' + F(4, 11) + '</b>', F(36, 100) + ' = 0.36 exactly, which is a little less than 0.3636…'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Write ' + R('0.2(5)') + ' (that is, 0.2555…) as a fraction in its simplest form.',
      template: 'Answer: {f:0,1}', blanks: [{ answer: 23 }, { answer: 90 }],
      hint: 'Only the 5 repeats. Try 100 × N − 10 × N, or use the shortcut (25 − 2) over 90.',
      solution: ['N = 0.2555…, so 10 × N = 2.555… and 100 × N = 25.555…', '100 × N − 10 × N = 25.555… − 2.555… = 23', '90 × N = 23, so N = <b>' + F(23, 90) + '</b> (already in simplest form)'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Write ' + R('1.(12)') + ' as a mixed number in its simplest form.',
      template: 'Answer: {m:0,1,2}', blanks: [{ answer: 1, label: 'whole number' }, { answer: 4, label: 'numerator' }, { answer: 33, label: 'denominator' }],
      hint: 'Keep the whole number 1 aside. Turn ' + R('0.(12)') + ' into a fraction.',
      solution: [R('1.(12)') + ' = 1 + ' + R('0.(12)'), R('0.(12)') + ' = ' + F(12, 99) + ' = ' + F(4, 33), 'Answer: <b>[[m:1 4/33]]</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Write ' + R('0.3(18)') + ' (that is, 0.3181818…) as a fraction in its simplest form.',
      template: 'Answer: {f:0,1}', blanks: [{ answer: 7 }, { answer: 22 }],
      hint: 'One digit (3) does not repeat and two digits (18) do. Shortcut: (318 − 3) over 990.',
      solution: ['1000 × N = 318.1818… and 10 × N = 3.1818…', 'Subtract: 990 × N = 315', 'N = ' + F(315, 990) + ' = ' + F(63, 198) + ' = ' + F(7, 22), 'Answer: <b>' + F(7, 22) + '</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Turn each decimal into a fraction first, then calculate.',
      template: R('0.(3)') + ' + ' + R('0.(6)') + ' = {0}<br>' + R('0.(12)') + ' × 33 = {1}',
      blanks: [{ answer: 1 }, { answer: 4 }],
      hint: R('0.(3)') + ' = ' + F(3, 9) + ' and ' + R('0.(6)') + ' = ' + F(6, 9) + '. For the second, ' + R('0.(12)') + ' = ' + F(12, 99) + '.',
      solution: [F(3, 9) + ' + ' + F(6, 9) + ' = ' + F(9, 9) + ' = <b>1</b>. (So 0.333… + 0.666… = 0.999… is exactly 1!)', F(12, 99) + ' × 33 = ' + F(12, 3) + ' = <b>4</b>'] },
    { id: 'g', level: 2, type: 'mcq', prompt: 'Olinda shared some kilograms of peanuts equally into some bags. Both numbers were whole numbers less than 10. Her calculator showed ' + R('0.(285714)') + ' kg for each bag. Which division did she do?',
      options: ['2 ÷ 7', '3 ÷ 7', '2 ÷ 9', '5 ÷ 7'], answer: 0,
      hint: 'Turn it into a fraction: the 6-digit block over 999999. Then simplify, or try dividing each option.',
      solution: [R('0.(285714)') + ' = ' + F(285714, 999999), 'Both numbers divide by 142857: ' + F(285714, 999999) + ' = ' + F(2, 7), 'So she did <b>2 ÷ 7</b>: 2 kg into 7 bags. (Check: 3 ÷ 7 = 0.428571…, 2 ÷ 9 = 0.222…, 5 ÷ 7 = 0.714285…)'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Delfina meant to multiply ' + R('0.(27)') + ' by a whole number. By mistake she swapped the two repeating digits and used ' + R('0.(72)') + ' instead. Her answer was <b>5 more</b> than the correct answer. What is the correct answer?',
      template: 'Correct answer: {0}', blanks: [{ answer: 3 }],
      hint: 'Turn both decimals into fractions. The difference between them, times the whole number, must be 5.',
      solution: [R('0.(72)') + ' − ' + R('0.(27)') + ' = ' + F(72, 99) + ' − ' + F(27, 99) + ' = ' + F(45, 99) + ' = ' + F(5, 11), F(5, 11) + ' × (the whole number) = 5, so the whole number is 11.', 'Correct answer: ' + F(27, 99) + ' × 11 = ' + F(27, 9) + ' = <b>3</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Calculate ' + R('0.(123)') + ' + ' + R('0.(231)') + ' + ' + R('0.(312)') + '. Give your answer as a fraction in its simplest form.',
      template: 'Answer: {f:0,1}', blanks: [{ answer: 2 }, { answer: 3 }],
      hint: 'Each one is a 3-digit block over 999. Add the three blocks.',
      solution: ['= ' + F(123, 999) + ' + ' + F(231, 999) + ' + ' + F(312, 999) + ' = ' + F(666, 999), 'Notice each place (hundreds, tens, ones) has 1 + 2 + 3 = 6 in it, so the total block is 666.', F(666, 999) + ' = <b>' + F(2, 3) + '</b> (divide by 333)'] },
  ],
  adult: '<b>Curriculum link:</b> Extra challenge: goes beyond what most Grade 6 classes do. It needs dividing to get a decimal, and simplifying fractions. It builds the link between fractions and decimals in both directions, and the multiply-and-subtract idea is an early taste of solving equations.<br><b>Common mistakes:</b> putting the block over 100 instead of 99; forgetting the non-repeating digit in mixed cases (writing ' + R('0.2(5)') + ' as ' + F(25, 99) + '); not simplifying.<br><b>Tip:</b> after each answer, divide the top number by the bottom number, on paper or with a phone calculator, to check that the decimal comes back. The surprising fact 0.999… = 1 (question f) is a good one to talk about at home: if they were different numbers, which number would lie between them?',
};

// ---------- t04 · New operations: work backwards ----------
const t04 = {
  id: 'p6t04',
  title: 'New Operations: Work Backwards',
  intro: 'You met made-up operations in Grade 5. Now the unknown is hidden <b>inside</b> them! Treat a bracket as one block, work backwards, and split into cases when a rule depends on which number is larger.',
  skills: ['Follow a new rule', 'Treat a bracket as a block', 'Check every case'],
  explore: {
    setup: 'After school, some friends play number games under the mango tree. Lenu writes two new rules on a small blackboard.<br><b>a ◆ b</b> = 2 × (the larger number) − (the smaller number)<br><b>a ● b</b> = 3 × a + 2 × b<br>Then it asks: <b>x</b> is a positive whole number and (5 ◆ x) ● 4 = 47. What is x?',
    steps: [
      { who: 'arjun', mood: 'think', text: 'Let\'s just try x = 1, 2, 3, … until it works?' },
      { who: 'leo', mood: 'teach', text: 'That could take a while. Smarter: treat the whole bracket as one block. Call (5 ◆ x) = <b>A</b>. Then the puzzle is just A ● 4 = 47, which means 3 × A + 2 × 4 = 47.' },
      { who: 'chloe', text: '3 × A + 8 = 47, so 3 × A = 39 and <b>A = 13</b>. Now I know 5 ◆ x = 13.' },
      { who: 'leo', mood: 'think', text: 'Careful: the ◆ rule depends on which number is <b>larger</b>, and we don\'t know whether x is larger than 5. So check <b>both cases</b>.' },
      { who: 'aisyah', text: 'If x is larger: 2 × x − 5 = 13, so x = 9. Is 9 larger than 5? Yes ✓.<br>If 5 is larger: 2 × 5 − x = 13, so x = −3. That is not a positive number ✗.',
        art: () => `<table class="tbl"><thead><tr><th>Case</th><th>Rule gives</th><th>x</th><th>Fits the case?</th></tr></thead><tbody><tr><td>x &gt; 5</td><td>2x − 5 = 13</td><td>9</td><td class="hl">✓</td></tr><tr><td>x &lt; 5</td><td>10 − x = 13</td><td>−3</td><td>✗</td></tr></tbody></table>` },
      { who: 'weiming', mood: 'happy', text: 'Check: 5 ◆ 9 = 18 − 5 = 13, and 13 ● 4 = 39 + 8 = 47 ✓. So <b>x = 9</b>!' },
    ],
  },
  keys: [
    { title: 'Follow the rule exactly', text: 'Replace a and b with the numbers in the right places. Order matters: with a ● b = 3a + 2b, 4 ● 7 = 26 but 7 ● 4 = 29.' },
    { title: 'Brackets first', text: 'Work out the inside bracket, then use its answer in the outer operation.' },
    { title: 'Unknown inside? Use a block', text: 'Call the bracket A. Find A from the outer operation, then work backwards to the unknown.' },
    { title: 'Rules with "larger" or "remainder"', text: 'If a rule depends on which number is larger, try each case. Keep an answer only if it fits the case it came from. There may be more than one answer!' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'a ● b = 3 × a + 2 × b. Work out:',
      template: '4 ● 7 = {0}<br>7 ● 4 = {1}', blanks: [{ answer: 26 }, { answer: 29 }],
      hint: 'In 4 ● 7, a = 4 and b = 7. In 7 ● 4 they swap places.',
      solution: ['4 ● 7 = 3 × 4 + 2 × 7 = 12 + 14 = <b>26</b>', '7 ● 4 = 3 × 7 + 2 × 4 = 21 + 8 = <b>29</b>', 'Swapping the numbers changes the answer.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'm ▲ n = m × n − (m + n). Work out:',
      template: '6 ▲ 5 = {0}<br>(3 ▲ 4) ▲ 2 = {1}', blanks: [{ answer: 19 }, { answer: 3 }],
      hint: 'For the second one, work out 3 ▲ 4 first, then use that answer with 2.',
      solution: ['6 ▲ 5 = 30 − 11 = <b>19</b>', '3 ▲ 4 = 12 − 7 = 5', '5 ▲ 2 = 10 − 7 = <b>3</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'a ⊕ b = ' + F('a + b', 'a × b') + '. Give each answer as a fraction in its simplest form.',
      template: '2 ⊕ 3 = {f:0,1} &nbsp;&nbsp; 4 ⊕ 12 = {f:2,3}', blanks: [{ answer: 5 }, { answer: 6 }, { answer: 1 }, { answer: 3 }],
      hint: 'Top: add the two numbers. Bottom: multiply them. Then simplify.',
      solution: ['2 ⊕ 3 = ' + F('2 + 3', '2 × 3') + ' = <b>' + F(5, 6) + '</b>', '4 ⊕ 12 = ' + F(16, 48) + ' = <b>' + F(1, 3) + '</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Domingos uses the rule a ● b = 3 × a + 2 × b. He says x ● 5 = 34. Find x.',
      template: 'x = {0}', blanks: [{ answer: 8 }],
      hint: 'Write it out: 3 × x + 2 × 5 = 34. Now work backwards.',
      solution: ['3 × x + 10 = 34', '3 × x = 24', 'x = <b>8</b>. Check: 3 × 8 + 2 × 5 = 34 ✓'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'm ☆ n = 2 × m − 3 × n and m ◎ n = 0.5 × m × n. If 4 ◎ (10 ☆ x) = 22, find x.',
      template: 'x = {0}', blanks: [{ answer: 3 }],
      hint: 'Call the bracket M. Then 4 ◎ M = 0.5 × 4 × M = 22. Find M first.',
      solution: ['Let M = 10 ☆ x. Then 4 ◎ M = 0.5 × 4 × M = 2 × M = 22, so M = 11.', '10 ☆ x = 2 × 10 − 3 × x = 11', '20 − 3 × x = 11, so 3 × x = 9 and x = <b>3</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'In a class treasure hunt, each clue is locked with a number. The rule on the clues is a ◇ b, which means "the remainder when the larger number is divided by the smaller number". For example, 17 ◇ 5 = 2. Work out:',
      template: '50 ◇ 7 = {0}<br>6 ◇ 45 = {1}', blanks: [{ answer: 1 }, { answer: 3 }],
      hint: 'Always divide the larger number by the smaller one, whichever side it is on.',
      solution: ['50 ÷ 7 = 7 remainder 1, so 50 ◇ 7 = <b>1</b>', '45 is larger: 45 ÷ 6 = 7 remainder 3, so 6 ◇ 45 = <b>3</b>'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'a ◆ b = 2 × (the larger number) − (the smaller number). There are <b>two</b> positive whole numbers x with x ◆ 8 = 10. Find both.',
      template: 'Smaller x = {0} &nbsp; Larger x = {1}', blanks: [{ answer: 6, label: 'smaller x' }, { answer: 9, label: 'larger x' }],
      hint: 'Case 1: x is larger than 8. Case 2: 8 is larger than x. Solve each case and check the answer fits the case.',
      solution: ['Case x &gt; 8: 2 × x − 8 = 10, so x = 9. Is 9 &gt; 8? Yes ✓', 'Case x &lt; 8: 2 × 8 − x = 10, so x = 6. Is 6 &lt; 8? Yes ✓', '(If x = 8, 8 ◆ 8 = 16 − 8 = 8, not 10.)', 'Both work: x = <b>6</b> or x = <b>9</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'x ◈ y = (the lowest common multiple of x and y) − (their highest common factor). For example, 6 ◈ 8 = 24 − 2 = 22.<br>(a) Work out 12 ◈ 18.<br>(b) a is a whole number less than 20, and a ◈ 6 = 28. Find a.',
      template: '(a) {0} &nbsp;&nbsp; (b) a = {1}', blanks: [{ answer: 30, label: 'part a' }, { answer: 10, label: 'part b' }],
      hint: '(a) LCM of 12 and 18 is 36; HCF is 6. (b) The LCM must be bigger than 28. Try multiples of 6 such as 30, 36, 42 as the LCM.',
      solution: ['(a) 36 − 6 = <b>30</b>', '(b) The HCF of a and 6 is 1, 2, 3 or 6, so the LCM is 29, 30, 31 or 34.', 'The LCM must be a multiple of 6, so LCM = 30 and HCF = 2.', 'a must be a multiple of 2 but not of 3, with LCM(a, 6) = 30: a = 10. Check: LCM(10, 6) = 30, HCF = 2, 30 − 2 = 28 ✓. So <b>a = 10</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'a ⊗ b = a × b + a + b. Work out 1 ⊗ 2 ⊗ 3 ⊗ 4, going from left to right.',
      template: 'Answer: {0}', blanks: [{ answer: 119 }],
      hint: 'Notice that (a ⊗ b) + 1 = (a + 1) × (b + 1). Or just work carefully from left to right.',
      solution: ['1 ⊗ 2 = 2 + 1 + 2 = 5', '5 ⊗ 3 = 15 + 5 + 3 = 23', '23 ⊗ 4 = 92 + 23 + 4 = <b>119</b>', 'Shortcut: a ⊗ b + 1 = (a + 1)(b + 1), so the answer is 2 × 3 × 4 × 5 − 1 = 119.'] },
  ],
  adult: '<b>Curriculum link:</b> Extra challenge: goes beyond what most Grade 6 classes do. It needs the four operations in the right order, fractions, common multiples and common factors (question h). It builds careful reading of a rule, working backwards and checking every case. Treating a bracket as one unknown block is a key habit for algebra.<br><b>Common mistakes:</b> swapping a and b; working out the outer operation before the bracket; finding only one answer in a "larger/smaller" rule, or keeping an answer that does not fit its case (question g).<br><b>Tip:</b> ask your child to invent a rule and test you with it, using two heaps of maize grains for a and b. Explaining a rule clearly is a great test of understanding.',
};

// ---------- t05 · Simple inequalities ----------
const t05 = {
  id: 'p6t05',
  title: 'Simple Inequalities',
  intro: '"At most $20." "At least 120 cm tall." Real life is full of limits. An <b>inequality</b> uses &lt;, &gt;, ≤ or ≥ instead of =, and it usually has a whole range of answers.',
  skills: ['Inequality signs', 'Solving step by step', 'Whole-number answers'],
  explore: {
    setup: 'Nino and his aunt, Tia Lurdes, are going to the market in Dili to buy fish for a family meal. They have <b>$20</b>. The taxi home will cost <b>$4</b>, and each string of fish costs <b>$3</b>. How many strings of fish can they buy?',
    steps: [
      { who: 'weiming', mood: 'think', text: 'Let x be the number of strings. If we spend exactly $20: 4 + 3 × x = 20, so 3 × x = 16 and x = 5⅓. But we can\'t buy a third of a string!' },
      { who: 'leo', mood: 'teach', text: 'You don\'t have to spend exactly $20, just <b>at most</b> $20. We write 4 + 3x ≤ 20. A statement with &lt;, &gt;, ≤ ("at most") or ≥ ("at least") is an <b>inequality</b>.' },
      { who: 'leo', mood: 'think', text: 'Solve it like an equation, step by step. Take 4 from both sides: 3x ≤ 16. Divide both sides by 3: x ≤ 5⅓. Adding or subtracting the same number, or multiplying or dividing by the same <b>positive</b> number, keeps the sign pointing the same way.',
        art: () => `<table class="tbl"><tbody><tr><td>4 + 3x ≤ 20</td><td></td></tr><tr><td>3x ≤ 16</td><td>take 4 from both sides</td></tr><tr><td class="hl">x ≤ 5⅓</td><td>divide both sides by 3</td></tr></tbody></table>` },
      { who: 'aisyah', text: 'So x can be anything up to 5⅓. An equation usually has one answer, but an inequality has a whole <b>range</b> of answers. You buy whole strings, so x = 0, 1, 2, 3, 4 or 5.',
        art: () => numberLine(0, 7, { points: [0, 1, 2, 3, 4, 5].map(v => ({ v, color: '#5ab14a' })).concat([{ v: 5.333, color: '#ffb81c', label: '5⅓' }]) }) },
      { who: 'chloe', text: 'So you can buy <b>at most 5</b> strings of fish.' },
      { who: 'leo', mood: 'happy', text: 'Always check the edge: with 5 strings you spend 4 + 15 = $19 ≤ $20 ✓, but with 6 strings you spend $22 ✗.' },
    ],
  },
  keys: [
    { title: 'The signs', text: '&lt; less than, &gt; more than, ≤ "at most" (less than or equal to), ≥ "at least" (more than or equal to). The open end of &lt; and &gt; faces the bigger side.' },
    { title: 'Keep the balance', text: 'You may add or subtract the same number on both sides, or multiply or divide both sides by the same <b>positive</b> number. The sign stays the same way round.' },
    { title: 'Solve step by step', text: 'Undo the operations one at a time, just like an equation: 3x + 5 &gt; 26 → 3x &gt; 21 → x &gt; 7. The answer is a range, not one number.' },
    { title: 'Whole-number answers', text: 'Many problems need whole numbers. x &lt; 9.5 gives x = 9 as the largest; x ≥ 28.75 gives 29 as the smallest. Check the edge numbers.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Which of these are <b>inequalities</b>? Choose all that apply.',
      options: ['3x + 2 = 11', 'y &gt; 7', '5 &lt; 9', '2m − 1', '4 + k ≥ 10'], answer: [1, 2, 4],
      hint: 'An inequality compares two sides using &lt;, &gt;, ≤ or ≥. An equation uses =. An expression has no sign comparing two sides.',
      solution: ['3x + 2 = 11 is an equation (it uses =).', 'y &gt; 7, 5 &lt; 9 and 4 + k ≥ 10 are inequalities.', '2m − 1 is just an expression: it does not compare anything.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Solve 3x + 5 &gt; 26.',
      template: 'x &gt; {0}', blanks: [{ answer: 7 }],
      hint: 'Take 5 from both sides first, then divide both sides by 3.',
      solution: ['3x + 5 &gt; 26', '3x &gt; 21 (take 5 from both sides)', 'x &gt; <b>7</b> (divide both sides by 3)'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'A swimming pool has a sign: "To swim in the deep part, you must be at least 120 cm tall." Which inequality describes the height h (in cm) of a child who may swim there?',
      options: ['h &gt; 120', 'h ≥ 120', 'h &lt; 120', 'h ≤ 120'], answer: 1,
      hint: '"At least 120" means 120 or more. Is a child who is exactly 120 cm tall allowed?',
      solution: ['A child of exactly 120 cm may swim there, and so may anyone taller.', 'So h is 120 or more: <b>h ≥ 120</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'How many <b>positive whole numbers</b> x make 2x + 7 &lt; 25 true?',
      template: 'There are {0} of them.', blanks: [{ answer: 8 }],
      hint: 'Solve the inequality first, then list the whole numbers in the range.',
      solution: ['2x + 7 &lt; 25', '2x &lt; 18', 'x &lt; 9', 'Positive whole numbers less than 9: 1, 2, …, 8. That is <b>8</b> numbers. (9 itself does not work: 2 × 9 + 7 = 25, which is not less than 25.)'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A women\'s savings group in Baucau wants to buy a sewing machine. The group already has <b>$35</b>, and this month each member puts in <b>$4</b>. They need <b>at least $150</b>. What is the smallest number of members who must put in money?',
      template: 'At least {0} members', blanks: [{ answer: 29 }],
      hint: 'Write 35 + 4p ≥ 150. Solve it, then think: p must be a whole number.',
      solution: ['35 + 4p ≥ 150', '4p ≥ 115', 'p ≥ 28.75', 'p must be a whole number, so the smallest is <b>29</b>. Check: 35 + 4 × 28 = $147 (not enough), 35 + 4 × 29 = $151 ✓'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'What is the <b>largest</b> whole number x that makes 5x − 12 ≤ 3x + 9 true?',
      template: 'x = {0}', blanks: [{ answer: 10 }],
      hint: 'Take 3x from both sides so the x terms are on one side. Then add 12 to both sides.',
      solution: ['5x − 12 ≤ 3x + 9', '2x − 12 ≤ 9 (take 3x from both sides)', '2x ≤ 21 (add 12 to both sides)', 'x ≤ 10.5, so the largest whole number is <b>10</b>.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Find the largest whole number x for which ' + F('x + 3', 2) + ' &lt; 8.',
      template: 'x = {0}', blanks: [{ answer: 12 }],
      hint: 'Multiply both sides by 2 first.',
      solution: ['x + 3 &lt; 16 (multiply both sides by 2)', 'x &lt; 13', 'The largest whole number less than 13 is <b>12</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Mestra Olinda is arranging chairs for a village meeting. The number of rows, x, must satisfy <b>both</b> 3x − 4 &gt; 20 and 2x + 1 &lt; 25. How many whole numbers could x be?',
      template: '{0} possible numbers', blanks: [{ answer: 3 }],
      hint: 'Solve each inequality on its own. Then find the whole numbers that fit both ranges.',
      solution: ['3x − 4 &gt; 20 → 3x &gt; 24 → x &gt; 8', '2x + 1 &lt; 25 → 2x &lt; 24 → x &lt; 12', 'Both: x = 9, 10 or 11. That is <b>3</b> possible numbers.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'The solution of the equation 4x − 12 = 0 also makes the inequality ' + F('5x − a', 2) + ' &gt; a true. What is the <b>largest</b> whole number that a can be?',
      template: 'a = {0}', blanks: [{ answer: 4 }],
      hint: 'First solve 4x − 12 = 0 to find x. Put that x into the inequality, then solve for a.',
      solution: ['4x − 12 = 0 gives x = 3.', 'Put x = 3 into the inequality: ' + F('15 − a', 2) + ' &gt; a', 'Multiply both sides by 2: 15 − a &gt; 2a', 'Add a to both sides: 15 &gt; 3a, so a &lt; 5.', 'The largest whole number is <b>a = 4</b>. Check: (15 − 4) ÷ 2 = 5.5 &gt; 4 ✓, but a = 5 gives 5 &gt; 5, which is false.'] },
  ],
  adult: '<b>Curriculum link:</b> Extra challenge: goes beyond what most Grade 6 classes do. It needs the four operations and finding a missing number in a calculation. It builds reasoning about limits ("at most", "at least") and a first look at solving inequalities. Here we only multiply or divide by <b>positive</b> numbers, so the sign never turns round.<br><b>Common mistakes:</b> giving 5⅓ strings of fish instead of a whole number; rounding 28.75 down to 28 when the question asks "at least"; mixing up &lt; and ≤ at the edge value.<br><b>Tip:</b> always test the edge: try the boundary whole number and the next one. When you go to the market, ask "We have $5 and the microlet costs 25 centavos. What is the most we can spend on vegetables?"',
};

// ---------- t06 · Powers ----------
// The number of layers after 0 to 5 folds, drawn as real stacks of layers.
function foldStacks() {
  const w = 58, gap = 14, base = 150;
  let g = '';
  for (let k = 0; k <= 5; k++) {
    const n = 2 ** k, x = 8 + k * (w + gap);
    for (let i = 0; i < n; i++) g += `<rect x="${x}" y="${(base - 4 * (i + 1)).toFixed(1)}" width="${w}" height="4" fill="${i % 2 ? '#ffe6a6' : '#fff'}" stroke="${INK}" stroke-width=".9"/>`;
    g += T(x + w / 2, base - 4 * n - 9, n, { size: 18, font: 'Lilita One, sans-serif' }) + T(x + w / 2, base + 20, k === 1 ? '1 fold' : `${k} folds`, { size: 13 });
  }
  return svg('0 0 434 178', g, 'Stacks of paper layers seen from the side after 0, 1, 2, 3, 4 and 5 folds: 1, 2, 4, 8, 16 and 32 layers', 'style="max-width:440px"');
}

const t06 = {
  id: 'p6t06',
  title: 'Powers',
  intro: 'Fold a sheet of paper in half again and again, and the layers multiply fast: 2 × 2 × 2 × 2 × 2. <b>Powers</b> are a short way to write repeated multiplication, with handy rules for multiplying and dividing them.',
  skills: ['Index notation', 'Multiplying and dividing powers', 'Repeated patterns'],
  explore: {
    setup: 'At the kiosk, Zélia needs small pieces of paper for wrapping peanuts. She folds a big sheet of thin paper in half, then in half again, <b>five times</b>. How many layers thick is the paper now?',
    steps: [
      { who: 'chloe', text: 'Each fold doubles the layers: 2, 4, 8, 16, 32. That is 2 × 2 × 2 × 2 × 2 = <b>32 layers</b>.',
        art: () => foldStacks() },
      { who: 'leo', mood: 'teach', text: 'Writing 2 × 2 × 2 × 2 × 2 is long. Mathematicians write ' + P(2, 5) + ', read "2 to the power of 5". The <b>2</b> is the <b>base</b> (the number being multiplied) and the small <b>5</b> is the <b>index</b> (how many 2s are multiplied).' },
      { who: 'weiming', mood: 'think', text: 'Careful! ' + P(2, 5) + ' is <b>not</b> 2 × 5 = 10. It is 32.' },
      { who: 'leo', mood: 'think', text: 'Now multiply two powers with the same base: ' + P(2, 3) + ' × ' + P(2, 4) + ' = (2 × 2 × 2) × (2 × 2 × 2 × 2). That is seven 2s: ' + P(2, 7) + '. So <b>add the indices</b>: 3 + 4 = 7.' },
      { who: 'aisyah', text: 'Dividing must be the opposite. ' + P(2, 7) + ' ÷ ' + P(2, 3) + ': three of the 2s cancel, leaving four. ' + P(2, 7) + ' ÷ ' + P(2, 3) + ' = ' + P(2, 4) + '. <b>Subtract the indices</b>!',
        art: () => `<p style="font-size:1.1em">${F('<s>2</s> × <s>2</s> × <s>2</s> × 2 × 2 × 2 × 2', '<s>2</s> × <s>2</s> × <s>2</s>')} = 2 × 2 × 2 × 2 = ${P(2, 4)}</p>` },
      { who: 'arjun', mood: 'happy', text: 'And adding? ' + P(3, 4) + ' + ' + P(3, 4) + ' + ' + P(3, 4) + ' is three lots of ' + P(3, 4) + ', which is 3 × ' + P(3, 4) + ' = ' + P(3, 5) + '!' },
    ],
  },
  keys: [
    { title: 'What a power means', text: P('a', 'n') + ' means n copies of a multiplied together. ' + P(5, 3) + ' = 5 × 5 × 5 = 125. Also ' + P('a', 1) + ' = a, and 1 to any power is 1.' },
    { title: 'Multiply: add the indices', text: P('a', 'm') + ' × ' + P('a', 'n') + ' = ' + P('a', 'm + n') + ', as long as the base is the same. ' + P(10, 2) + ' × ' + P(10, 3) + ' = ' + P(10, 5) + ' = 100 000.' },
    { title: 'Divide: subtract the indices', text: P('a', 'm') + ' ÷ ' + P('a', 'n') + ' = ' + P('a', 'm − n') + '. ' + P(7, 9) + ' ÷ ' + P(7, 5) + ' = ' + P(7, 4) + '.' },
    { title: 'Adding equal powers', text: 'a copies of ' + P('a', 'n') + ' make ' + P('a', 'n + 1') + ': ' + P(4, 3) + ' + ' + P(4, 3) + ' + ' + P(4, 3) + ' + ' + P(4, 3) + ' = 4 × ' + P(4, 3) + ' = ' + P(4, 4) + '. But ' + P(2, 3) + ' + ' + P(2, 4) + ' is <b>not</b> ' + P(2, 7) + '.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Work out each power.',
      template: P(3, 4) + ' = {0}<br>' + P(10, 5) + ' = {1}<br>' + P(1, 100) + ' = {2}', blanks: [{ answer: 81 }, { answer: 100000 }, { answer: 1 }],
      hint: 'Multiply the base by itself as many times as the index says.',
      solution: [P(3, 4) + ' = 3 × 3 × 3 × 3 = <b>81</b>', P(10, 5) + ' = <b>100 000</b> (1 followed by five zeros)', P(1, 100) + ' = 1 × 1 × … × 1 = <b>1</b>'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'Which of these is equal to ' + P(2, 6) + '?',
      options: ['2 × 6', P(6, 2), P(4, 3), P(2, 3) + ' + ' + P(2, 3)], answer: 2,
      hint: 'Work out ' + P(2, 6) + ' first. Then work out each option.',
      solution: [P(2, 6) + ' = 64.', '2 × 6 = 12, ' + P(6, 2) + ' = 36, ' + P(2, 3) + ' + ' + P(2, 3) + ' = 16.', P(4, 3) + ' = 4 × 4 × 4 = 64 ✓. Answer: <b>' + P(4, 3) + '</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Fill in the missing index.',
      template: P(5, 3) + ' × ' + P(5, 4) + ' = 5 to the power {0}<br>' + P(7, 9) + ' ÷ ' + P(7, 5) + ' = 7 to the power {1}', blanks: [{ answer: 7 }, { answer: 4 }],
      hint: 'Same base: add the indices when multiplying and subtract them when dividing.',
      solution: [P(5, 3) + ' × ' + P(5, 4) + ' = ' + P(5, '3 + 4') + ' = ' + P(5, 7) + ', so <b>7</b>.', P(7, 9) + ' ÷ ' + P(7, 5) + ' = ' + P(7, '9 − 5') + ' = ' + P(7, 4) + ', so <b>4</b>.'] },
    { id: 'd', level: 2, type: 'compare', prompt: 'Compare. Choose &lt;, = or &gt;.',
      pairs: [[P(2, 5), P(5, 2), '>'], [P(3, 4), P(4, 3), '>'], [P(2, 10), P(10, 3), '>'], [P(1, 20), P(20, 1), '<']],
      hint: 'Work out each power. They can be surprisingly close!',
      solution: [P(2, 5) + ' = 32 &gt; ' + P(5, 2) + ' = 25', P(3, 4) + ' = 81 &gt; ' + P(4, 3) + ' = 64', P(2, 10) + ' = 1024 &gt; ' + P(10, 3) + ' = 1000', P(1, 20) + ' = 1 &lt; ' + P(20, 1) + ' = 20'] },
    { id: 'e', level: 2, type: 'blanks', prompt: P(5, 2) + ' × ' + P(5, 2) + ' × ' + P(5, 2) + ' = ' + P(5, 'm') + ' and ' + P(2, 5) + ' + ' + P(2, 5) + ' = ' + P(2, 'n') + '. Find m and n.',
      template: 'm = {0} &nbsp; n = {1}', blanks: [{ answer: 6, label: 'm' }, { answer: 6, label: 'n' }],
      hint: 'The first is a multiplication of powers: add the indices. The second is an <b>addition</b>: two lots of ' + P(2, 5) + ' is 2 × ' + P(2, 5) + '.',
      solution: [P(5, 2) + ' × ' + P(5, 2) + ' × ' + P(5, 2) + ' = ' + P(5, '2 + 2 + 2') + ' = ' + P(5, 6) + ', so m = <b>6</b>.', P(2, 5) + ' + ' + P(2, 5) + ' = 2 × ' + P(2, 5) + ' = ' + P(2, 6) + ', so n = <b>6</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Someone leaves a pot of food open on a hot morning. Suppose one kind of germ in it doubles every 20 minutes. There is 1 germ at 9 a.m. How many germs are there at 11 a.m.? Write your answer as a power of 2 and as a number.',
      template: '2 to the power {0} = {1} germs', blanks: [{ answer: 6, label: 'index' }, { answer: 64, label: 'number of germs' }],
      hint: 'How many 20-minute periods are there from 9 a.m. to 11 a.m.? Each one multiplies by 2.',
      solution: ['9 a.m. to 11 a.m. is 120 minutes = 6 periods of 20 minutes.', 'The number doubles 6 times: ' + P(2, 6) + '.', P(2, 6) + ' = <b>64</b> germs. That is why we cover food.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'a is a whole number bigger than 1. ' + P('a', 'm') + ' = 32 and ' + P('a', 'n') + ' = 4. Find ' + P('a', 'm − n') + '.',
      template: P('a', 'm − n') + ' = {0}', blanks: [{ answer: 8 }],
      hint: P('a', 'm − n') + ' = ' + P('a', 'm') + ' ÷ ' + P('a', 'n') + '.',
      solution: [P('a', 'm − n') + ' = ' + P('a', 'm') + ' ÷ ' + P('a', 'n'), '= 32 ÷ 4 = <b>8</b>', '(Here a = 2, m = 5 and n = 2, but we did not even need to know that!)'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'What is the <b>last digit</b> of ' + P(7, 2026) + '?',
      template: 'Last digit: {0}', blanks: [{ answer: 9 }],
      hint: 'Find the last digits of ' + P(7, 1) + ', ' + P(7, 2) + ', ' + P(7, 3) + ', ' + P(7, 4) + ', ' + P(7, 5) + ', … Do you see a repeating pattern?',
      solution: ['Last digits: ' + P(7, 1) + ' → 7, ' + P(7, 2) + ' = 49 → 9, ' + P(7, 3) + ' → 3, ' + P(7, 4) + ' → 1, ' + P(7, 5) + ' → 7, …', 'The pattern 7, 9, 3, 1 repeats every 4 powers.', '2026 ÷ 4 = 506 remainder 2, so ' + P(7, 2026) + ' is in the same position as ' + P(7, 2) + '.', 'Last digit: <b>9</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'We write (a, b) = c when ' + P('a', 'c') + ' = b. For example, (2, 8) = 3 because ' + P(2, 3) + ' = 8.',
      template: '(3, 81) = {0}<br>(2, 64) = {1}<br>(5, x) = 3, so x = {2}', blanks: [{ answer: 4 }, { answer: 6 }, { answer: 125 }],
      hint: '(3, 81) asks: "3 to which power gives 81?"',
      solution: [P(3, 4) + ' = 81, so (3, 81) = <b>4</b>', P(2, 6) + ' = 64, so (2, 64) = <b>6</b>', '(5, x) = 3 means ' + P(5, 3) + ' = x, so x = <b>125</b>'] },
  ],
  adult: '<b>Curriculum link:</b> Extra challenge: goes beyond what most Grade 6 classes do. It needs multiplying and dividing whole numbers, and it helps to know cm² and cm³. It builds a short way to write repeated multiplication. The rules ' + P('a', 'm') + ' × ' + P('a', 'n') + ' = ' + P('a', 'm + n') + ' and ' + P('a', 'm') + ' ÷ ' + P('a', 'n') + ' = ' + P('a', 'm − n') + ' come from counting factors, so they make sense and need not be memorised.<br><b>Common mistakes:</b> reading ' + P(2, 5) + ' as 2 × 5; adding indices when the bases are different; thinking ' + P(2, 3) + ' + ' + P(2, 4) + ' = ' + P(2, 7) + '.<br><b>Tip:</b> put out 1 maize grain, then 2, then 4, then 8, doubling each time. Before each step, ask your child to guess how many grains come next. Or fold a real sheet of paper: 7 folds is already very hard, because ' + P(2, 7) + ' = 128 layers!',
};

// ---------- S2 · The knotted rope (Pythagoras) ----------
// Right triangle with legs a (across) and b (up), squares drawn outward on all three sides.
function pythSquares(a, b, { s = 18, grid = true, hideC = false } = {}) {
  const c = Math.hypot(a, b), cc = Math.round(c * c);
  const f = fig({ scale: s, pad: 16, maxw: 360, label: hideC ? `Right-angled triangle with shorter sides ${a} and ${b}; squares on the sides have areas ${a * a} and ${b * b}; the square on the longest side is marked with a question mark` : `Right-angled triangle with sides ${a}, ${b} and ${+c.toFixed(2)}, with squares of area ${a * a}, ${b * b} and ${cc} on the sides` });
  f.poly([[0, 0], [a, 0], [a, -a], [0, -a]], { fill: '#cdeffd' });
  f.poly([[0, 0], [0, b], [-b, b], [-b, 0]], { fill: '#ffe6a6' });
  f.poly([[a, 0], [0, b], [b, a + b], [a + b, a]], { fill: '#ffd3cc' });
  if (grid) {
    for (let i = 1; i < a; i++) { f.line([i, 0], [i, -a], { stroke: '#7fb6d9', sw: 1 }); f.line([0, -i], [a, -i], { stroke: '#7fb6d9', sw: 1 }); }
    for (let i = 1; i < b; i++) { f.line([-i, 0], [-i, b], { stroke: '#d9b45a', sw: 1 }); f.line([0, i], [-b, i], { stroke: '#d9b45a', sw: 1 }); }
  }
  f.poly([[0, 0], [a, 0], [0, b]], { fill: '#fff' }).right([0, 0], [a, 0], [0, b]);
  const lab = (p, area, side) => { f.text(p, area, { size: 18, font: 'Lilita One, sans-serif', dy: -6 }); f.text(p, side, { size: 12, fill: '#4a5670', dy: 12 }); };
  lab([a / 2, -a / 2], String(a * a), `side ${a}`);
  lab([-b / 2, b / 2], String(b * b), `side ${b}`);
  lab([(a + b) / 2, (a + b) / 2], hideC ? '?' : String(cc), hideC ? 'side ?' : `side ${+c.toFixed(2)}`);
  return f.render();
}
// Knotted rope stretched on the ground into a triangle with sides p (across), q (up) and the hypotenuse, in equal gaps, held by a peg at each corner.
function knotRope(p, q, unit = 36) {
  const c = Math.round(Math.hypot(p, q));
  const W = p * unit, H = q * unit, x0 = 84, y0 = 30, X = v => x0 + v * unit, Y = v => y0 + H - v * unit;
  let g = `<rect x="2" y="2" width="${x0 + W + 86}" height="${y0 + H + 42}" rx="14" fill="#f3dcb0"/><polygon points="${X(0)},${Y(0)} ${X(p)},${Y(0)} ${X(0)},${Y(q)}" fill="#ffeecb" stroke="#8a5a2b" stroke-width="4" stroke-linejoin="round"/>`;
  g += `<path d="M${X(0) + 16} ${Y(0)} v-16 h-16" fill="none" stroke="${INK}" stroke-width="2"/>`;
  const dot = (x, y) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="#8a5a2b" stroke="${INK}" stroke-width="1.5"/>`;
  for (let i = 1; i < p; i++) g += dot(X(i), Y(0));
  for (let i = 1; i < q; i++) g += dot(X(0), Y(i));
  for (let i = 1; i < c; i++) g += dot(X(p * (1 - i / c)), Y(q * i / c));
  for (const [x, y] of [[X(0), Y(0)], [X(p), Y(0)], [X(0), Y(q)]]) g += `<circle cx="${x}" cy="${y}" r="8" fill="#d7263d" stroke="${INK}" stroke-width="2.5"/>`;
  g += T(X(p / 2), Y(0) + 28, `${p} gaps`, { size: 15 }) + T(X(0) - 14, Y(q / 2) + 5, `${q} gaps`, { size: 15, anchor: 'end' }) + T(X(p / 2) + 16, Y(q / 2) - 6, `${c} gaps`, { size: 15, anchor: 'start' });
  return svg(`0 0 ${x0 + W + 90} ${y0 + H + 46}`, g, `A rope with ${p + q + c} equal gaps, held on the ground by three pegs in a triangle with sides of ${p}, ${q} and ${c} gaps; the corner between the ${p}-gap and ${q}-gap sides is a right angle`, 'style="max-width:300px"');
}
// The floor of the new house marked with pegs and string, seen from above. Is the corner square?
function housePlan() {
  const pts = [[60, 150], [268, 150], [276, 40], [68, 40]];
  return svg('0 0 340 190', `<rect x="2" y="2" width="336" height="186" rx="14" fill="#f3dcb0"/><polygon points="${pts.map(p => p.join(',')).join(' ')}" fill="#ffeecb" stroke="#0b8f8c" stroke-width="3.5" stroke-dasharray="9 6"/>`
    + pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="#d7263d" stroke="${INK}" stroke-width="2.5"/>`).join('')
    + `<path d="M80 150 A20 20 0 0 0 63 130" fill="none" stroke="${INK}" stroke-width="2.5"/>` + T(92, 134, '?', { size: 24, font: 'Lilita One, sans-serif', fill: '#d6453a' }),
    'The floor of a house marked on the ground with four pegs and string, seen from above. A question mark sits at one corner: is it a right angle?', 'style="max-width:340px"');
}
// A ladder (hypotenuse L) against a wall, foot d from the wall. The height is not given away.
function ladder(L, d) {
  const u = 36, h = Math.sqrt(L * L - d * d), y0 = 200, xw = 210, foot = [xw - d * u, y0 - 3], top = [xw, y0 - 3 - h * u];
  const ux = (top[0] - foot[0]) / L / u, uy = (top[1] - foot[1]) / L / u, nx = -uy * 6, ny = ux * 6;
  let g = `<rect width="330" height="236" fill="#e6f6fd"/><rect x="${xw}" y="20" width="96" height="${y0 - 20}" fill="#fff3d6" stroke="${INK}" stroke-width="2.5"/><path d="M${xw - 12} 22 L${xw + 48} 4 L${xw + 108} 22z" fill="#d7263d" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><rect x="${xw + 34}" y="${y0 - 66}" width="34" height="66" fill="#8a5a2b" stroke="${INK}" stroke-width="2.5"/><rect y="${y0}" width="330" height="36" fill="#d9b872"/><path d="M0 ${y0} H330" stroke="${INK}" stroke-width="2.5"/>`;
  g += [1, -1].map(k => `<path d="M${foot[0] + k * nx} ${foot[1] + k * ny} L${top[0] + k * nx} ${top[1] + k * ny}" stroke="#a8733f" stroke-width="5" stroke-linecap="round"/>`).join('');
  for (let i = 1; i < 10; i++) { const x = foot[0] + (top[0] - foot[0]) * i / 10, y = foot[1] + (top[1] - foot[1]) * i / 10; g += `<path d="M${x + nx} ${y + ny} L${x - nx} ${y - ny}" stroke="#a8733f" stroke-width="3.5"/>`; }
  g += `<path d="M${xw - 14} ${y0} v-14 h14" fill="none" stroke="${INK}" stroke-width="2"/>` + T((foot[0] + top[0]) / 2 - 18, (foot[1] + top[1]) / 2 - 4, `${L} m`, { size: 17, anchor: 'end' }) + T((foot[0] + xw) / 2, y0 + 24, `${d} m`, { size: 17 }) + T(xw + 14, y0 - h * u / 2, '?', { size: 24, font: 'Lilita One, sans-serif', fill: '#d6453a', anchor: 'start' });
  return svg('0 0 330 236', g, `A ${L} m ladder leans against a wall. Its foot is ${d} m from the wall. The height it reaches is marked with a question mark.`, 'style="max-width:320px"');
}
// A beiro's trip seen from above: e metres east along the beach, then n metres north.
function boatTrip(e, n) {
  const u = .13, x0 = 70, y0 = 216, x1 = x0 + e * u, y1 = y0 - n * u;
  return svg('0 0 330 272', `<rect width="330" height="272" fill="#a9dcea"/><path d="M0 246 q40 -8 82 0 t82 0 t82 0 t84 0 V272 H0z" fill="#ffe7b8" stroke="#d9b872" stroke-width="2"/>`
    + `<path d="M${x0} ${y0} H${x1} V${y1}" fill="none" stroke="${INK}" stroke-width="3"/><path d="M${x0} ${y0} L${x1} ${y1}" stroke="#d6453a" stroke-width="3" stroke-dasharray="8 6"/><path d="M${x1 - 13} ${y0} v-13 h13" fill="none" stroke="${INK}" stroke-width="2"/>`
    + `<circle cx="${x0}" cy="${y0}" r="7" fill="#ffb81c" stroke="${INK}" stroke-width="2.5"/>` + beiro(x1 - 32, y1 - 2, .45)
    + T((x0 + x1) / 2, y0 + 20, `${e} m`, { size: 15 }) + T(x1 + 10, (y0 + y1) / 2 + 6, `${n} m`, { size: 15, anchor: 'start' }) + T((x0 + x1) / 2 - 16, (y0 + y1) / 2, '?', { size: 24, font: 'Lilita One, sans-serif', fill: '#d6453a' })
    + `<path d="M294 74 V34 m-7 10 l7 -11 l7 11" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>` + T(294, 92, 'north', { size: 14 }),
    `A boat goes ${e} m east, then ${n} m north. The straight line back to the start is marked with a question mark.`, 'style="max-width:320px"');
}

const S2 = {
  id: 'p6S2',
  title: 'The Knotted Rope and the New House',
  intro: 'How do you mark a perfect square corner on the ground with no big set square? Tiu Amaro\'s new house needs four of them, and a simple knotted rope holds the secret of one of the most famous facts in maths.',
  skills: ['Right angles', 'Squares on the sides', 'a² + b² = c²'],
  explore: {
    setup: 'In Same, Tiu Amaro is going to build a new house, and the neighbours have come to help. First they mark the rectangular floor on the ground with pegs and string. Every corner must be a right angle, but the school set square is far too small to check it. Lenu brings a rope tied into a loop, with knots that make <b>12 equal gaps</b>.',
    steps: [
      { who: 'aisyah', mood: 'think', text: 'The string looks almost right, but is this corner really square? And how can a rope make a right angle?',
        art: () => housePlan() },
      { who: 'leo', mood: 'teach', text: 'Hold it tight with three pegs, in a triangle with sides of <b>3 gaps, 4 gaps and 5 gaps</b> (3 + 4 + 5 = 12). The corner between the 3-side and the 4-side is exactly a right angle!',
        art: () => knotRope(3, 4) },
      { who: 'weiming', mood: 'think', text: 'It worked! But <b>why</b> 3, 4 and 5?' },
      { who: 'leo', mood: 'think', text: 'Draw a square on each side. The squares have areas 3 × 3 = 9, 4 × 4 = 16 and 5 × 5 = 25. Look: <b>9 + 16 = 25</b>. The two smaller squares together exactly match the biggest square.',
        art: () => pythSquares(3, 4) },
      { who: 'chloe', text: 'Does that work for every right-angled triangle?' },
      { who: 'leo', mood: 'happy', text: 'Yes! The longest side, opposite the right angle, is called the <b>hypotenuse</b>. If the two shorter sides are a and b and the hypotenuse is c, then <b>a² + b² = c²</b>. This is <b>Pythagoras\' theorem</b>. (a² means a × a.)' },
      { who: 'arjun', text: '6, 8, 10 works too: 36 + 64 = 100. And 5, 12, 13: 25 + 144 = 169. But 4, 5, 6 does not: 16 + 25 = 41, not 36. So that triangle has no right angle.' },
    ],
  },
  keys: [
    { title: 'Squares on the sides', text: 'In a right-angled triangle, the square on the longest side has the same area as the two smaller squares together.' },
    { title: 'The rule', text: 'a² + b² = c², where c is the <b>hypotenuse</b> (the longest side, opposite the right angle) and a² means a × a.' },
    { title: 'Finding a side', text: 'Longest side: add the two squares, then find the number that multiplies by itself to give the total. Shorter side: subtract instead (c² − a²).' },
    { title: 'Testing for a right angle', text: 'If the two smaller squares add up to the biggest square, the triangle has a right angle. 3-4-5, 5-12-13, 8-15-17 and their multiples (6-8-10, 9-12-15) all work.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A right-angled triangle has shorter sides <b>6 cm</b> and <b>8 cm</b>. How long is the hypotenuse?',
      art: pythSquares(6, 8, { s: 9, grid: false, hideC: true }),
      template: 'Hypotenuse = {0} cm', blanks: [{ answer: 10 }],
      hint: '6² + 8² = 36 + 64. Which number times itself gives that total?',
      solution: ['6² + 8² = 36 + 64 = 100', '10 × 10 = 100', 'Hypotenuse = <b>10 cm</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A right-angled triangle has a hypotenuse of <b>13 cm</b> and one shorter side of <b>5 cm</b>. How long is the other side?',
      template: 'Other side = {0} cm', blanks: [{ answer: 12 }],
      hint: 'Subtract this time: 13² − 5².',
      solution: ['13² − 5² = 169 − 25 = 144', '12 × 12 = 144', 'Other side = <b>12 cm</b>'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Which sets of side lengths make a <b>right-angled</b> triangle? Choose all that apply.',
      options: ['3, 4, 5', '5, 12, 13', '4, 5, 6', '8, 15, 17', '2, 3, 4'], answer: [0, 1, 3],
      hint: 'For each set, check whether the squares of the two smaller numbers add up to the square of the largest.',
      solution: ['9 + 16 = 25 ✓', '25 + 144 = 169 ✓', '16 + 25 = 41, but 6² = 36 ✗', '64 + 225 = 289 = 17² ✓', '4 + 9 = 13, but 4² = 16 ✗'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'To paint the school, Tiu Zito leans a <b>5 m</b> ladder against the wall. The ground is flat, and the foot of the ladder is <b>3 m</b> from the wall. How high up the wall does the ladder reach?',
      art: ladder(5, 3),
      template: '{0} m', blanks: [{ answer: 4 }],
      hint: 'The wall and the ground make a right angle. The ladder is the hypotenuse.',
      solution: ['Ladder = hypotenuse = 5 m.', 'Height² = 5² − 3² = 25 − 9 = 16', 'Height = <b>4 m</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Squares are drawn on the two shorter sides of a right-angled triangle. Their areas are <b>64 cm²</b> and <b>36 cm²</b>.',
      template: 'Area of the square on the longest side: {0} cm²<br>Length of the longest side: {1} cm', blanks: [{ answer: 100 }, { answer: 10 }],
      hint: 'The square on the hypotenuse has the same area as the two smaller squares together.',
      solution: ['64 + 36 = <b>100 cm²</b>', '10 × 10 = 100, so the longest side is <b>10 cm</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Nino\'s father goes out fishing in his beiro. He paddles <b>900 m</b> east along the beach, then <b>1200 m</b> north. How far is he now from where he started, in a straight line?',
      art: boatTrip(900, 1200),
      template: '{0} m', blanks: [{ answer: 1500 }],
      hint: 'East and north meet at a right angle. You can work in hundreds of metres: 9, 12 and ?',
      solution: ['9² + 12² = 81 + 144 = 225 = 15², so in hundreds of metres the distance is 15.', 'Straight-line distance = <b>1500 m</b>. (It is a 3-4-5 triangle made 300 times bigger.)'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'The yard around a new school is a rectangle, <b>20 m</b> by <b>21 m</b>. The builder ties a string tight from one corner to the opposite corner. How long is the string between the two corners?',
      template: '{0} m', blanks: [{ answer: 29 }],
      hint: 'The diagonal splits the rectangle into two right-angled triangles. Add 20² and 21².',
      solution: ['20² + 21² = 400 + 441 = 841', '29 × 29 = 841', 'The string is <b>29 m</b> long. (If the builder measures more or less than 29 m, the corners are not square.)'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Rosa wants to make a bigger right angle with a knotted rope, using a <b>5-12-13</b> triangle.<br>(a) How many equal gaps must the rope have?<br>(b) If each gap is <b>20 cm</b>, how long is the longest side of the triangle?',
      template: '(a) {0} gaps &nbsp;&nbsp; (b) {1} cm', blanks: [{ answer: 30, label: 'number of gaps' }, { answer: 260, label: 'longest side in cm' }],
      hint: 'The rope goes all the way round the triangle.',
      solution: ['(a) 5 + 12 + 13 = <b>30</b> gaps', '(b) The longest side has 13 gaps: 13 × 20 = <b>260 cm</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'The floor of a new meeting house is a rectangle with a perimeter of <b>34 m</b> and a diagonal of <b>13 m</b>. Its length and width are whole numbers of metres. What is its area?',
      template: 'Area = {0} m²', blanks: [{ answer: 60 }],
      hint: 'Length + width = 17. Length² + width² = 13² = 169. Try pairs of whole numbers that add up to 17.',
      solution: ['Length + width = 34 ÷ 2 = 17.', 'Length² + width² = 169.', 'Try pairs: 12 and 5 give 144 + 25 = 169 ✓', 'Area = 12 × 5 = <b>60 m²</b>'] },
  ],
  adult: '<b>Curriculum link:</b> Extra challenge: goes beyond what most Grade 6 classes do. It needs the area of a square, right angles, and adding and subtracting whole numbers. It builds the reasoning behind Pythagoras\' theorem: all the sides are whole numbers, so pupils can find the pattern by counting squares.<br><b>Where the idea comes from:</b> the relationship was known in several ancient cultures, including Babylon, India and China (where it is called the <i>gou-gu</i> rule). It is named after the Greek mathematician Pythagoras. Builders today still use 3-4-5 to set out square corners.<br><b>Common mistakes:</b> adding the sides instead of their squares; using the hypotenuse as one of the "shorter" sides; forgetting to find the number that multiplies by itself at the end.<br><b>Tip:</b> try it with string! Tie knots to make 12 equal gaps, join the ends, and stretch the loop on the ground with three people holding the corners. Or check a corner of your house: mark 3 m along one wall and 4 m along the other. If the corner is square, the distance between the marks is exactly 5 m.',
};

export default { p6t02: t02, p6t03: t03, p6t04: t04, p6t05: t05, p6t06: t06, p6S2: S2 };
