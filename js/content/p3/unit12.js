// P3 Unit 12 · Challenge Zone — original content, set in Timor-Leste. Mixed review of the whole P3 (Grade 3) course.
import * as A from '../../art.js';

// banner (SVG): Lenu and friends in front of a church tower with a clock
const czBanner = () => {
  const st = `stroke="${A.ink}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
  let clock = `<path d="M116 196 V30 L180 -14 L244 30 V196z" fill="#fff3da" ${st}/><path d="M116 30 L180 -14 L244 30" fill="#d7263d" ${st}/><path d="M162 196 v-44 q18 -22 36 0 v44z" fill="#8a4b22" ${st}/><circle cx="180" cy="62" r="46" fill="#fff" stroke="${A.ink}" stroke-width="4"/><circle cx="180" cy="62" r="3.5" fill="${A.ink}"/>`;
  for (let h = 1; h <= 12; h++) { const a = h * Math.PI / 6; clock += `<text x="${(180 + 35 * Math.sin(a)).toFixed(1)}" y="${(67 - 35 * Math.cos(a)).toFixed(1)}" font-size="12" font-weight="800" text-anchor="middle" font-family="Lexend, sans-serif" fill="${A.ink}">${h}</text>`; }
  clock += `<path d="M180 62 V34 M180 62 L197 72" stroke="${A.ink}" stroke-width="4" stroke-linecap="round"/>`;
  return A.svg('0 0 360 220', `<rect width="360" height="220" rx="16" fill="#dff2fb"/><rect y="168" width="360" height="52" fill="#cdeccf"/>${A.palm(334, 176, 0.9)}${A.cloud(28, 40, 0.7)}${clock}${A.leo({ x: 60, y: 126, s: 0.62, pose: 'point' })}${A.kid('aisyah', { x: 150, y: 140, s: 0.5, mood: 'think' })}${A.kid('weiming', { x: 225, y: 140, s: 0.5 })}${A.kid('chloe', { x: 300, y: 138, s: 0.52, pose: 'cheer' })}`, 'Lenu the sea turtle, Rosa, Nino and Zélia in front of a church tower with a big clock');
};
// a staircase-shaped vegetable bed: 10 m along the bottom, 7 m up the left side
const bed = () => {
  const u = 22, x0 = 56, y0 = 178, st = `stroke="${A.ink}" stroke-width="3" stroke-linejoin="round"`;
  const pts = [[0, 0], [0, 7], [3, 7], [3, 5], [6, 5], [6, 2], [10, 2], [10, 0]].map(([x, y]) => `${x0 + x * u},${y0 - y * u}`).join(' ');
  const txt = (x, y, t) => `<text x="${x}" y="${y}" font-size="16" font-weight="800" text-anchor="middle" font-family="Lexend, sans-serif" fill="${A.ink}">${t}</text>`;
  let plants = '';
  for (const [a, b] of [[1, 1], [1, 3.4], [1, 5.6], [3.2, 1], [3.2, 3.4], [5.2, 1], [5.2, 3.4], [7.4, 1], [9.1, 1]]) plants += `<path d="M${x0 + a * u} ${y0 - b * u + 7} q-13 -3 -9 -13 q8 1 9 13 q1 -12 9 -13 q4 10 -9 13z" fill="#5ab14a" stroke="#357a2c" stroke-width="1.6"/>`;
  return A.svg('0 0 300 210', `<polygon points="${pts}" fill="#e2c08f" ${st}/>${plants}${txt(x0 + 5 * u, y0 + 22, '10 m')}${txt(x0 - 26, y0 - 3.5 * u + 5, '7 m')}`, 'A staircase-shaped vegetable bed, 10 m along the bottom and 7 m up the left side, with three steps going down on the right', 'style="max-width:300px"');
};
const CZ = {
  id: 'p3CZ',
  title: 'Mixed Challenge Problems',
  intro: 'You have a full Grade 3 toolbox now: decimals and fractions, clever calculation, perimeters and areas, logic tables, meeting and catching up, bar models, working backwards, counting cases and overlapping groups. These problems don\'t tell you which tool to use. Read carefully, choose a strategy, and check your answer.',
  skills: ['Choosing a strategy', 'Pairing numbers', 'Checking'],
  art: czBanner,
  explore: {
    title: 'Pair Them Up',
    setup: 'The clock on a church tower rings its bell <b>once</b> at 1 o\'clock, <b>twice</b> at 2 o\'clock, and so on, up to <b>12</b> times at 12 o\'clock. How many times does it ring from 1 o\'clock to 12 o\'clock?',
    steps: [
      { who: 'leo', text: '<b>1. Understand.</b> We need 1 + 2 + 3 + … + 12.' },
      { who: 'aisyah', mood: 'think', text: '<b>2. Plan.</b> Adding one by one is slow. Can we put the numbers in pairs?' },
      { who: 'weiming', text: '<b>3. Do it.</b> 1 + 12 = 13, 2 + 11 = 13, 3 + 10 = 13… There are 6 pairs, each 13.' },
      { who: 'chloe', mood: 'happy', text: '6 × 13 = <b>78</b> rings!' },
      { who: 'leo', mood: 'teach', text: '<b>4. Check.</b> 1 + 2 + … + 6 = 21 and 7 + 8 + … + 12 = 57. 21 + 57 = 78 ✓' },
    ],
  },
  keys: [
    { title: 'Understand', text: 'What do you know? What must you find?' },
    { title: 'Plan', text: 'Draw a model, a table or a diagram. Look for a pattern.' },
    { title: 'Do it', text: 'Work carefully, one step at a time.' },
    { title: 'Check', text: 'Put the answer back into the problem.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Find □.<br>□ ÷ 2 + □ ÷ 4 = 18',
      template: '□ = {0}', blanks: [{ answer: 24 }],
      hint: 'Cut □ into 4 parts.', solution: ['□ = 4 parts: 2 parts + 1 part = 3 parts = 18.', 'One part = 6, so □ = <b>24</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Tomás and Zélia have <b>54</b> marbles altogether. Tomás has <b>twice</b> as many as Zélia. How many does Zélia have?',
      template: '{0}', blanks: [{ answer: 18 }],
      hint: '3 units = 54.', solution: ['1 unit = 54 ÷ 3 = <b>18</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Find the next number: 1, 3, 6, 10, 15, ?',
      template: '{0}', blanks: [{ answer: 21 }],
      hint: 'The jumps are +2, +3, +4, …', solution: ['15 + 6 = <b>21</b>'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'Today is <b>Saturday</b>, market day in Tomás\'s village. What day of the week will it be in <b>100</b> days?',
      options: ['Sunday', 'Monday', 'Tuesday', 'Saturday'], answer: [1],
      hint: '100 ÷ 7 = ? remainder ?', solution: ['100 = 14 weeks + 2 days.', 'Saturday + 2 days = <b>Monday</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Tia Maria is <b>32</b> and her daughter Anita is <b>8</b>. In how many years will Tia Maria be <b>3 times</b> as old as Anita?',
      template: 'in {0} years', blanks: [{ answer: 4 }],
      hint: 'The gap of 24 years will be 2 units.', solution: ['2 units = 24, so Anita will be 12.', '12 − 8 = <b>4</b> years'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A vegetable bed has the shape of a staircase. It is <b>10 m</b> along the bottom and <b>7 m</b> up the left side. The steps go down on the right. What is its perimeter?',
      art: bed(),
      template: '{0} m', blanks: [{ answer: 34 }],
      hint: 'Slide the steps outwards to make a rectangle.', solution: ['2 × (10 + 7) = <b>34 m</b>'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'How many numbers from <b>1 to 40</b> are multiples of 3 <b>or</b> 5 (or both)?',
      template: '{0}', blanks: [{ answer: 19 }],
      hint: 'Multiples of both are multiples of 15.', solution: ['Multiples of 3: 13. Of 5: 8. Of 15: 2.', '13 + 8 − 2 = <b>19</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Children stand on a circle marked on the football field. The circle is <b>60 m</b> round, and there is a child every <b>5 m</b>. Then one more child comes to stand in the middle of each gap. How many children are there now?',
      template: '{0} children', blanks: [{ answer: 24 }],
      hint: 'In a ring, children = gaps. Each gap gets one more child.', solution: ['At first: 60 ÷ 5 = 12 children and 12 gaps.', 'One more in each gap: 12 + 12 = <b>24</b> children'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Work out 1 + 2 + 3 + … + 20 by pairing.',
      template: '{0}', blanks: [{ answer: 210 }],
      hint: '1 + 20, 2 + 19, … How many pairs?', solution: ['Each pair makes 21, and there are 10 pairs.', '10 × 21 = <b>210</b>'] },
  ],
  adult: '<b>Curriculum link:</b> a mixed review of this Grade 3 course. Each question uses a strategy from an earlier unit; choosing the strategy is the real exercise, and it builds the problem-solving the national curriculum asks for.<br><b>Where the idea comes from:</b> the pairing trick for 1 + 2 + … + n is often told in a story about the young Carl Friedrich Gauss, who is said to have added 1 to 100 this way in school.<br><b>Common mistakes:</b> starting to calculate before reading to the end; stopping before the check.<br><b>Tip:</b> before your child starts, ask, "Which unit does this remind you of?"',
};

export default { p3CZ: CZ };
