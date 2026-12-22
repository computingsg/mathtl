// P1 Unit 10 · Challenge Zone — original content, set in Timor-Leste. Mixed problems from the whole Grade 1 course.
import { bars } from '../p2/unit8.js';
import * as A from '../../art.js';

const U = (n, fill, text = '') => ({ n, fill, text });

const CZ = {
  id: 'p1CZ',
  title: 'Mixed Challenge Problems',
  intro: 'You have learned many tools: tens and ones, balances, making tens, patterns, queues, bars and working backwards. These problems do not tell you which tool to use. Read slowly. Choose a tool. Then check your answer.',
  skills: ['Choosing a tool', 'Drawing a picture', 'Checking'],
  art: () => A.svg('0 0 360 220', `<rect width="360" height="220" rx="18" fill="#e6f4ff"/>${A.cloud(70, 34, .9)}${A.cloud(262, 30, .8)}<path d="M0 150 L52 96 L98 138 L150 84 L214 142 L268 92 L360 158 V178 H0z" fill="#8cc79a"/><rect y="156" width="360" height="40" fill="#3fa7d6"/><path d="M180 18 l8 16 18 3 -13 12 3 18 -16 -9 -16 9 3 -18 -13 -12 18 -3z" fill="#ffd200" stroke="#2b2d42" stroke-width="2.5"/><path d="M0 190 H360 V202 a18 18 0 0 1 -18 18 H18 a18 18 0 0 1 -18 -18z" fill="#ffe2a0"/>${A.palm(18, 196, .62)}${A.palm(342, 196, .62)}${A.kid('aisyah', { x: 50, y: 96, s: .8, pose: 'cheer' })}${A.kid('weiming', { x: 115, y: 98, s: .8, pose: 'wave' })}${A.leo({ x: 180, y: 98, s: .82, pose: 'wave' })}${A.kid('arjun', { x: 245, y: 98, s: .8, pose: 'wave', flip: true })}${A.kid('chloe', { x: 310, y: 96, s: .8, pose: 'cheer' })}`, 'Lenu the sea turtle and four friends cheer on the beach under a shining star'),
  explore: {
    title: 'Which Tool?',
    setup: 'Zélia and Nino collect white stones for the school garden path. They have <b>16</b> stones altogether. Zélia has <b>4 more</b> than Nino. She gives Nino some stones. Now they have the <b>same</b>. How many does she give him?',
    art: () => bars([{ name: 'Nino', segs: [U(6, '#5ab14a', '?')] }, { name: 'Zélia', segs: [U(6, '#5ab14a', '?'), U(2, '#f0523d'), U(2, '#ffd27a')] }], { u: 24, braces: [{ row: 1, from: 6, to: 10, text: '4 more', top: true }], label: 'Bar model: Nino one part; Zélia one part and 4 more; 16 altogether' }),
    steps: [
      { who: 'leo', mood: 'teach', text: '1. Understand. We know the total: 16. We know the difference: 4. We must find how many she gives.' },
      { who: 'chloe', mood: 'think', text: '2. Plan. Draw two bars. First find how many each of us has. Then make the bars equal.' },
      { who: 'weiming', text: '3. Do it. 16 − 4 = 12. Half of 12 is 6. I have 6 stones and Zélia has 10.' },
      { who: 'chloe', text: 'I have 4 more. I give half of the 4. Half of 4 is <b>2</b>.' },
      { who: 'leo', mood: 'happy', text: '4. Check. 10 − 2 = 8 and 6 + 2 = 8 ✓. And 8 + 8 = 16 ✓. Two tools, one answer!' },
    ],
  },
  keys: [
    { title: 'Understand', text: 'What do you know? What must you find?' },
    { title: 'Plan', text: 'Draw bars, a queue or a balance.' },
    { title: 'Do it', text: 'Work carefully, one step at a time.' },
    { title: 'Check', text: 'Put the answer back into the problem.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Using the digits <b>3</b> and <b>8</b> once each, what is the <b>biggest</b> 2-digit number you can make?',
      template: '{0}', blanks: [{ answer: 83 }], hint: 'Bigger digit in the tens place.', solution: ['8 in the tens place, 3 in the ones place: <b>83</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Make tens to add quickly.', template: '4 + 7 + 6 + 3 = {0}', blanks: [{ answer: 20 }],
      hint: '4 + 6 and 7 + 3.', solution: ['(4 + 6) + (7 + 3) = 10 + 10 = <b>20</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'What comes next? <b>2, 5, 8, 11, ?</b>', template: '{0}', blanks: [{ answer: 14 }],
      hint: 'Find the jump.', solution: ['The jump is +3.', '11 + 3 = <b>14</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'The children queue for the school meal. Tomás is <b>5th</b> from the front and <b>4th</b> from the back. How many children are in the queue?',
      template: '{0} children', blanks: [{ answer: 8 }], hint: '5 + 4, but Tomás is counted twice.', solution: ['4 in front + Tomás + 3 behind.', '4 + 1 + 3 = <b>8</b> children.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'At the market, <b>1</b> pineapple balances <b>4</b> oranges. <b>1</b> watermelon balances <b>2</b> pineapples. How many oranges balance <b>1</b> watermelon?',
      template: '{0} oranges', blanks: [{ answer: 8 }], hint: 'Swap each pineapple for 4 oranges.', solution: ['1 watermelon = 2 pineapples = 4 + 4 oranges.', 'That is <b>8</b> oranges.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'You have three cards: <b>1</b>, <b>5</b> and <b>7</b>. Take two cards and make a 2-digit number. How many different numbers can you make?',
      template: '{0} numbers', blanks: [{ answer: 6 }], hint: 'Each card can be the tens digit; then 2 choices for the ones.', solution: ['15, 17, 51, 57, 71, 75.', '<b>6</b> numbers.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Rosa thinks of a number. She takes away <b>7</b>, then adds <b>4</b>, and gets <b>12</b>. What is her number?',
      template: '{0}', blanks: [{ answer: 15 }], hint: 'Undo + 4 first, then undo − 7.', solution: ['12 − 4 = 8. 8 + 7 = <b>15</b>.', 'Check: 15 − 7 = 8, 8 + 4 = 12 ✓.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'The children draw <b>5</b> squares in a row on the ground for hopscotch. How many rectangles of any size can you find? (A square is a rectangle too.)',
      art: A.svg('0 0 290 66', [0, 1, 2, 3, 4].map(i => `<rect x="${10 + i * 54}" y="6" width="54" height="54" fill="#f3dcae" stroke="#1d1a2b" stroke-width="3"/>`).join(''), 'Five squares in a row, side by side', 'style="max-width:320px"'),
      template: '{0} rectangles', blanks: [{ answer: 15 }], hint: '5 + 4 + 3 + 2 + 1.', solution: ['1 square long: 5. 2 squares long: 4. 3 squares long: 3. 4 squares long: 2. 5 squares long: 1.', '5 + 4 + 3 + 2 + 1 = <b>15</b>.'] },
  ],
  adult: '<b>Curriculum link:</b> problem-solving with Grade 1 numbers, shapes and patterns. The problems do not say which method to use, so pupils practise choosing one. The four steps (understand, plan, do, check) come from the mathematician George Pólya.<br><b>Common mistakes:</b> starting to calculate before understanding the question; counting the same person twice in a queue.<br><b>Tip:</b> before your child starts, ask: "Which tool will you use? Why?" Act out the queue and the sharing with stones or beans.',
};

export default { p1CZ: CZ };
