// P1 Unit 8 · Draw a Diagram — original content, set in Timor-Leste.
// Topics: queue problems; giving to make equal; sum and difference.
import { svg, T, INK } from './draw.js';
import { bars } from '../p2/unit8.js';

// a line of n people; the ones in `hl` (counted from the left) wear red. `at` is what they wait for, drawn on the left:
// 'pot' (school meal), 'tap' (water), 'ferry', or 'row' (nothing: just a row, with left and right marked)
function queue(n, { hl = [], at = 'row', label = '' } = {}) {
  const s = 34, x0 = { pot: 78, tap: 66, ferry: 104, row: 14 }[at], W = x0 + n * s + 12, H = 104, st = `stroke="${INK}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`;
  const skin = ['#a86f48', '#c48a5f', '#8f5a3a', '#b87d54'], shirt = ['#9fd8ff', '#ffd27a', '#b8e6c4', '#d9ccff'];
  let g = `<path d="M4 88 H${W - 4}" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`;
  if (at === 'pot') g += `<rect x="8" y="58" width="56" height="7" rx="2" fill="#c98b55" ${st}/><path d="M14 65 V88 M58 65 V88" ${st} stroke-width="4"/><path d="M18 40 h36 v12 q0 6 -6 6 h-24 q-6 0 -6 -6z" fill="#b9c3d6" ${st}/><path d="M14 40 h44 M28 32 q-4 -6 0 -11 M42 32 q-4 -6 0 -11" fill="none" ${st}/>`;
  if (at === 'tap') g += `<path d="M18 88 V38 h20 v8" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M18 88 V38 h20 v8" fill="none" stroke="#b9c3d6" stroke-width="5" stroke-linecap="round"/><path d="M26 30 h12 M32 30 v8" ${st}/><path d="M38 54 v12" stroke="#3fa7d6" stroke-width="4" stroke-linecap="round"/><path d="M28 68 h20 l-3 20 h-14z" fill="#ffb81c" ${st}/>`;
  if (at === 'ferry') g += `<path d="M2 88 h92 l-10 16 h-72z" fill="#f4f6fb" ${st}/><rect x="16" y="64" width="56" height="24" fill="#fff" ${st}/><rect x="26" y="46" width="30" height="18" fill="#3fa7d6" ${st}/><path d="M22 76 h8 M38 76 h8 M54 76 h8" stroke="#3fa7d6" stroke-width="6"/>`;
  for (let i = 0; i < n; i++) {
    const x = x0 + i * s + s / 2, on = hl.includes(i + 1), c = on ? '#f0523d' : shirt[i % 4], k = skin[i % 4];
    g += `<path d="M${x - 4} 74 V87 M${x + 4} 74 V87" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><path d="M${x - 9} 52 q9 -6 18 0 l2 24 h-22z" fill="${c}" ${st}/><circle cx="${x}" cy="40" r="10" fill="${k}" ${st}/><path d="M${x - 10} 40 q-1 -13 10 -13 q11 0 10 13 q-4 -7 -10 -7 q-6 0 -10 7z" fill="#231813" ${st} stroke-width="1.4"/>`;
  }
  g += at === 'row' ? T(x0 + 4, 16, 'left', { size: 13, anchor: 'start', fill: '#4a5670' }) + T(W - 14, 16, 'right', { size: 13, anchor: 'end', fill: '#4a5670' })
    : T(x0 + s / 2, 16, 'front', { size: 13, fill: '#4a5670' }) + T(x0 + (n - .5) * s, 16, 'back', { size: 13, fill: '#4a5670' });
  return svg(`0 0 ${W} ${H}`, g, label || `A line of ${n} people`, `style="max-width:${Math.min(W * 1.15, 460)}px"`);
}

const U = (n, fill, text = '') => ({ n, fill, text });

// ---------- t22 · Queue problems ----------
const t22 = {
  id: 'p1t22',
  title: 'Queue Problems',
  intro: 'Draw a queue. Draw one circle for each person. "4th from the front" means 3 people are in front. Sometimes we count from the front <b>and</b> from the back. Then we count one person <b>two times</b>. So take 1 away.',
  skills: ['Draw the queue', 'In front and behind', 'Don\'t count anyone twice'],
  explore: {
    setup: 'It is time for the school meal. Zélia waits for her turn. She is <b>4th from the front</b> and <b>3rd from the back</b> of the queue. How many children are in the queue?',
    art: () => queue(6, { hl: [4], at: 'pot', label: 'A queue of 6 children for the school meal; the 4th from the front, Zélia, is in red' }),
    steps: [
      { who: 'chloe', mood: 'think', text: '4 + 3 = 7. Are there 7 children?' },
      { who: 'leo', mood: 'teach', text: 'Let us draw it. Count from the front: 1, 2, 3, and Zélia is <b>4th</b>. Count from the back: 1, 2, and Zélia is <b>3rd</b>.' },
      { who: 'arjun', text: 'So there are 3 children in front of Zélia. Then Zélia. Then 2 children behind her.' },
      { who: 'leo', mood: 'teach', text: '3 + 1 + 2 = <b>6</b>. In 4 + 3, we counted Zélia two times. So 7 − 1 = 6 ✓.' },
      { who: 'chloe', mood: 'happy', text: 'I am only one person! Count me one time. Now we eat together.' },
    ],
  },
  keys: [
    { title: 'Draw it', text: 'One circle for each person.' },
    { title: '4th from the front', text: 'This means 3 people are in front.' },
    { title: 'Counted twice', text: 'Place from the front + place from the back − 1 = everybody.' },
    { title: 'People between', text: 'Between the 3rd and the 8th there are 8 − 3 − 1 = 4 people.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Nino waits for water at the tap. He is <b>5th</b> from the front. How many people are in front of him?',
      art: queue(7, { hl: [5], at: 'tap', label: 'A queue of 7 people at a water tap; the 5th from the front is in red' }),
      template: '{0} people', blanks: [{ answer: 4 }], hint: 'Nino wears red. Count the people before him.', solution: ['The 1st, 2nd, 3rd and 4th people are in front of him.', '<b>4</b> people.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Rosa waits for a microlet. <b>3</b> people are in front of her. <b>2</b> people are behind her. How many people are in the queue?',
      template: '{0} people', blanks: [{ answer: 6 }], hint: 'Draw them all. Do not forget Rosa!', solution: ['3 in front + Rosa + 2 behind.', '3 + 1 + 2 = <b>6</b> people.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: '<b>9</b> children stand in a row for a photo. Tomás is <b>4th</b> from the left. What is his place from the right?',
      art: queue(9, { hl: [4], at: 'row', label: '9 children in a row; the 4th from the left is in red' }),
      template: '{0}th', blanks: [{ answer: 6 }], hint: 'How many children are on the right of Tomás? Then count him too.', solution: ['On his right: 9 − 4 = 5 children.', 'So he is 5 + 1 = <b>6th</b> from the right.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'People wait to go on the ferry to Atauro. Zélia is <b>3rd</b> from the front. Tomás is <b>8th</b> from the front. How many people are <b>between</b> them?',
      art: queue(9, { hl: [3, 8], at: 'ferry', label: 'A queue of 9 people next to a ferry, with the 3rd and the 8th from the front in red' }),
      template: '{0} people', blanks: [{ answer: 4 }], hint: 'Zélia and Tomás wear red. Do not count them.', solution: ['The 4th, 5th, 6th and 7th people are between them.', '<b>4</b> people (8 − 3 − 1 = 4).'] },
    { id: 'e', level: 2, type: 'blanks', prompt: '<b>10</b> people queue at the kiosk to buy bread. Rosa is <b>3rd</b> from the front. How many people are <b>behind</b> her?',
      template: '{0} people', blanks: [{ answer: 7 }], hint: 'Take away Rosa and the people in front.', solution: ['In front: 2. Rosa: 1.', '10 − 2 − 1 = <b>7</b> people behind.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'The class goes in, one by one. Nino is <b>6th</b> from the front and <b>6th</b> from the back. How many children are in the line?',
      template: '{0} children', blanks: [{ answer: 11 }], hint: 'How many are in front of him? How many are behind him?', solution: ['5 in front + Nino + 5 behind.', '5 + 1 + 5 = <b>11</b> children.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'It is Monday. <b>12</b> pupils line up for the flag. Zélia is <b>5th</b> from the front. Tomás is <b>5th</b> from the back. How many pupils are between them?',
      template: '{0} pupils', blanks: [{ answer: 2 }], hint: 'Draw 12 circles. Find Zélia. Then find Tomás.', solution: ['Tomás is 12 − 5 + 1 = 8th from the front.', 'The 6th and the 7th are between them: <b>2</b> pupils.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: '<b>15</b> children stand in a row to dance tebe-tebe. Nino is <b>7th</b> from the left. Count <b>4</b> more places to the right, and there is Rosa. What is Rosa\'s place from the <b>right</b>?',
      template: '{0}th', blanks: [{ answer: 5 }], hint: 'First find Rosa\'s place from the left.', solution: ['Rosa is 7 + 4 = 11th from the left.', 'From the right: 15 − 11 + 1 = <b>5th</b>.'] },
  ],
  adult: '<b>Curriculum link:</b> number; drawing a picture of a story builds the problem-solving asked for in siklu 1. A child needs first, second, third … and counting to 15. Counting from both ends (questions f, g and h) is an extra challenge.<br><b>Common mistakes:</b> adding the two places and forgetting that one person was counted two times; forgetting the person in the story.<br><b>Tip:</b> make a queue with stones or bottle tops. Use a different one for Zélia. Act out each question.',
};

// ---------- t23 · Give and make equal ----------
const t23 = {
  id: 'p1t23',
  title: 'Give and Make Equal',
  intro: 'One child has <b>more</b>. The other has less. They want to have the <b>same</b>. Do not give all the extra! Give <b>half</b> of the extra. Draw two bars and look. Cut the extra part into two equal parts.',
  skills: ['Find the difference', 'Give half of the difference', 'Check both are the same'],
  explore: {
    setup: 'Tomás picks <b>12</b> mangoes. His sister Celeste picks <b>6</b>. Tomás wants them to have the <b>same</b>. How many mangoes does he give her?',
    art: () => bars([{ name: 'Celeste', segs: [U(6, '#3fa7d6', '6')] }, { name: 'Tomás', segs: [U(6, '#3fa7d6', '6'), U(3, '#f0523d', '3'), U(3, '#ffd27a', '3')] }], { u: 20, braces: [{ row: 1, from: 6, to: 12, text: '6 more' }], label: 'Bar model: Celeste 6; Tomás 12, with his extra 6 split into 3 and 3' }),
    steps: [
      { who: 'arjun', mood: 'think', text: 'I have 6 more than Celeste. Do I give her all 6?' },
      { who: 'leo', mood: 'teach', text: 'Then you have 6, and she has 12. Now <b>she</b> has more! Look at the bars.' },
      { who: 'aisyah', text: 'The extra part is 6. Cut it in half: 3 and 3. Give her <b>one half</b>.' },
      { who: 'leo', mood: 'teach', text: 'Tomás gives <b>3</b>. Now Tomás has 12 − 3 = 9. Celeste has 6 + 3 = 9.' },
      { who: 'arjun', mood: 'happy', text: '9 and 9. We have the same! Now we carry them to Avó.' },
    ],
  },
  keys: [
    { title: 'Difference', text: 'Bigger number − smaller number = the extra part.' },
    { title: 'Half of it', text: 'Give away half of the extra part.' },
    { title: 'Check', text: 'At the end, do both have the same number?' },
    { title: 'Middle', text: 'They meet in the middle: 9 is in the middle of 6 and 12.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Nino has <b>8</b> shells. Zélia has <b>4</b>. They want to have the same. How many shells does Nino give Zélia?',
      art: bars([{ name: 'Zélia', segs: [U(4, '#3fa7d6', '4')] }, { name: 'Nino', segs: [U(4, '#3fa7d6', '4'), U(2, '#f0523d'), U(2, '#ffd27a')] }], { u: 24, braces: [{ row: 1, from: 4, to: 8, text: '4 more' }], label: 'Bar model: Zélia 4, Nino 8 with an extra 4 split in two' }),
      template: '{0} shells', blanks: [{ answer: 2 }], hint: 'Nino has 4 more. Give half of the 4.', solution: ['8 − 4 = 4. Half of 4 is 2.', 'He gives <b>2</b>. Then both have 6.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Visitors are coming! Tia Anita puts banana fritters on two plates. One plate has <b>10</b>. The other has <b>6</b>. She moves some, and now both plates have the same. How many fritters are on each plate now?',
      template: '{0} fritters', blanks: [{ answer: 8 }], hint: 'How many altogether? Each plate has half.', solution: ['10 + 6 = 16 fritters altogether.', 'Half of 16 is 8. Each plate has <b>8</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Tomás has <b>9</b> marbles. Rosa has <b>3</b>. They want to have the same. How many marbles does Tomás give Rosa?',
      template: '{0} marbles', blanks: [{ answer: 3 }], hint: 'How many more does Tomás have? Give half of that.', solution: ['9 − 3 = 6. Half of 6 is 3.', 'He gives <b>3</b>. Then both have 6.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Zélia gives Nino <b>2</b> bananas. Now each of them has <b>7</b>. How many did each of them have at first?',
      template: 'Zélia {0}, Nino {1}', blanks: [{ answer: 9 }, { answer: 5 }], hint: 'Go back: Nino gives the 2 bananas back to Zélia.', solution: ['Zélia had 7 + 2 = <b>9</b>.', 'Nino had 7 − 2 = <b>5</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Tomás has <b>6</b> more pencils than Zélia. They want to have the same. How many pencils does he give her?',
      template: '{0} pencils', blanks: [{ answer: 3 }], hint: 'Do not give all 6. Give half.', solution: ['The difference is 6.', 'Half of 6 is <b>3</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Maria has <b>5</b> oranges. Bui has <b>7</b>. Lurdes has <b>9</b>. Lurdes gives some to Maria. Now <b>all three</b> have the same. How many oranges does Lurdes give?',
      template: '{0} oranges', blanks: [{ answer: 2 }], hint: 'Bui does not give or get any. So how many does each girl have at the end?', solution: ['Bui still has 7, so each girl has 7 at the end.', 'Lurdes gives <b>2</b>: 9 − 2 = 7 and 5 + 2 = 7 ✓.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Nino gives Rosa <b>4</b> paper boats. Now they have the <b>same</b>. At first, how many <b>more</b> boats did Nino have than Rosa?',
      art: bars([{ name: 'Rosa', segs: [U(5, '#3fa7d6')] }, { name: 'Nino', segs: [U(5, '#3fa7d6'), U(4, '#f0523d', '4'), U(4, '#ffd27a', '4')] }], { u: 20, label: 'Bar model: Nino had two parts of 4 more than Rosa' }),
      template: '{0} more boats', blanks: [{ answer: 8 }], hint: 'The 4 he gave is only half of the difference.', solution: ['He gave 4, and now they have the same. So 4 is half of the difference.', 'The difference was 4 + 4 = <b>8</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Avó Maria has three baskets of eggs. They hold <b>12</b>, <b>8</b> and <b>4</b> eggs. She wants the same number in every basket. She moves as <b>few</b> eggs as she can. How many eggs does she move?',
      template: '{0} eggs', blanks: [{ answer: 4 }], hint: 'One basket has the right number already. Which one?', solution: ['12 + 8 + 4 = 24. Three baskets with 8 make 24, so each basket needs 8.', 'She moves <b>4</b> eggs from the basket of 12 to the basket of 4.'] },
  ],
  adult: '<b>Curriculum link:</b> number and calculation; comparing two amounts builds the reasoning asked for in siklu 1. A child needs "how many more" and halves of small even numbers. This is a first look at the bar model. Extra challenge: questions f, g and h.<br><b>Common mistakes:</b> giving the whole difference; forgetting that the giver has fewer after giving.<br><b>Tip:</b> make two heaps of maize grains, 12 and 6. Move one grain at a time until the heaps are the same.',
};

// ---------- t24 · Sum and difference ----------
const t24 = {
  id: 'p1t24',
  title: 'Sum and Difference',
  intro: 'We know how many there are <b>altogether</b>. This is the sum. We know how many <b>more</b> one child has. This is the difference. Draw two bars. Take away the extra part. Now there are <b>two equal parts</b>. Half of that is the smaller number. Add the extra, and you have the bigger number.',
  skills: ['Draw two bars', 'Take away the extra', 'Halve, then add back'],
  explore: {
    setup: 'Zélia and Tomás play marbles in the yard. They have <b>10</b> marbles altogether. Zélia has <b>2 more</b> than Tomás. How many marbles does each of them have?',
    art: () => bars([{ name: 'Tomás', segs: [U(4, '#3fa7d6', '?')] }, { name: 'Zélia', segs: [U(4, '#3fa7d6', '?'), U(2, '#f0523d', '2')] }], { u: 26, braces: [{ row: 1, from: 4, to: 6, text: '2 more', top: true }], label: 'Bar model: Tomás one part; Zélia one part and 2 more; 10 altogether' }),
    steps: [
      { who: 'chloe', mood: 'think', text: '10 altogether… Is it 5 and 5? No. I must have 2 more.' },
      { who: 'leo', mood: 'teach', text: 'Look at the bars. Take away Zélia\'s <b>extra 2</b>: 10 − 2 = 8.' },
      { who: 'arjun', text: 'Now the bars are the same. Half of 8 is <b>4</b>. So I have 4.' },
      { who: 'leo', mood: 'teach', text: 'Zélia has 4 + 2 = <b>6</b>. Check: 6 + 4 = 10 ✓. And 6 − 4 = 2 ✓.' },
      { who: 'chloe', mood: 'happy', text: 'Take away the extra. Find half. Then put the extra back!' },
    ],
  },
  keys: [
    { title: 'Two bars', text: 'The bigger bar has an extra piece.' },
    { title: 'Take away the extra', text: 'Sum − difference = two equal parts together.' },
    { title: 'Halve', text: 'Half of that is the smaller number.' },
    { title: 'Add back', text: 'Smaller number + difference = bigger number. Then check the sum.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Two numbers make <b>8</b> altogether. One is <b>2 more</b> than the other. What are they?',
      template: 'bigger {0}, smaller {1}', blanks: [{ answer: 5 }, { answer: 3 }], hint: 'Take away the extra: 8 − 2 = 6. What is half of 6?', solution: ['8 − 2 = 6. Half of 6 is 3.', 'The smaller is <b>3</b>. The bigger is 3 + 2 = <b>5</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Nino and Rosa fold <b>12</b> paper boats altogether. Nino has <b>4 more</b> than Rosa. How many does each of them have?',
      art: bars([{ name: 'Rosa', segs: [U(4, '#3fa7d6', '?')] }, { name: 'Nino', segs: [U(4, '#3fa7d6', '?'), U(4, '#f0523d', '4')] }], { u: 22, label: 'Bar model: Rosa one part; Nino one part and 4 more; 12 altogether' }),
      template: 'Nino {0}, Rosa {1}', blanks: [{ answer: 8 }, { answer: 4 }], hint: 'Take away the extra: 12 − 4 = 8. What is half of 8?', solution: ['12 − 4 = 8. Half of 8 is 4. Rosa has <b>4</b>.', 'Nino has 4 + 4 = <b>8</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Two baskets hold <b>15</b> mangoes altogether. The red basket has <b>3 more</b> than the blue basket. How many are in each basket?',
      template: 'red {0}, blue {1}', blanks: [{ answer: 9 }, { answer: 6 }], hint: 'Take away the extra: 15 − 3 = 12.', solution: ['15 − 3 = 12. Half of 12 is 6. Blue has <b>6</b>.', 'Red has 6 + 3 = <b>9</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: '<b>20</b> children sing in the choir. There are <b>6 more</b> girls than boys. How many girls are there? How many boys?',
      template: 'girls {0}, boys {1}', blanks: [{ answer: 13 }, { answer: 7 }], hint: 'Take away the 6 extra girls: 20 − 6 = 14.', solution: ['20 − 6 = 14. Half of 14 is 7. There are <b>7</b> boys.', 'Girls: 7 + 6 = <b>13</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Tomás is <b>2 years older</b> than his sister. Add their ages, and you get <b>12</b>. How old is each of them?',
      template: 'Tomás {0}, sister {1}', blanks: [{ answer: 7, unit: 'years' }, { answer: 5, unit: 'years' }], hint: 'Take away the 2 extra years: 12 − 2 = 10.', solution: ['12 − 2 = 10. Half of 10 is 5. His sister is <b>5</b>.', 'Tomás is 5 + 2 = <b>7</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Two numbers make <b>17</b> altogether. Their difference is <b>5</b>. What are they?',
      template: 'bigger {0}, smaller {1}', blanks: [{ answer: 11 }, { answer: 6 }], hint: 'Take away the difference: 17 − 5 = 12.', solution: ['17 − 5 = 12. Half of 12 is 6.', 'The smaller is <b>6</b>. The bigger is 6 + 5 = <b>11</b>. Check: 11 + 6 = 17 ✓.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Two villages plant <b>30</b> trees altogether. The big village plants <b>10 more</b> than the small village. How many trees does each village plant?',
      template: 'big village {0}, small village {1}', blanks: [{ answer: 20 }, { answer: 10 }], hint: 'Take away the extra: 30 − 10 = 20.', solution: ['30 − 10 = 20. Half of 20 is 10.', 'The small village plants <b>10</b>. The big village plants 10 + 10 = <b>20</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Rosa and Zélia have <b>24</b> peanuts altogether. Rosa gives Zélia <b>2</b> peanuts. Now they have the <b>same</b>. How many did each of them have at first?',
      template: 'Rosa {0}, Zélia {1}', blanks: [{ answer: 14 }, { answer: 10 }], hint: 'Now each of them has half of 24.', solution: ['Now each of them has 12.', 'At first Rosa had 12 + 2 = <b>14</b>. Zélia had 12 − 2 = <b>10</b>.'] },
  ],
  adult: '<b>Curriculum link:</b> number and calculation; drawing bars to solve a story builds the problem-solving asked for in siklu 1. It helps to do Give and Make Equal first, and to know halves of numbers up to 24. Extra challenge: two facts at the same time are hard in Grade 1, so draw the bars together. The bar model comes back in later grades.<br><b>Common mistakes:</b> finding half of the total straight away; forgetting to put the extra back.<br><b>Tip:</b> use maize grains. Count out 10, put the 2 extra ones aside, share the rest into two heaps, then put the 2 back on one heap.',
};

export default { p1t22: t22, p1t23: t23, p1t24: t24 };
