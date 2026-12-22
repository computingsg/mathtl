// P1 Unit 12 · Money, Time and Measuring — original content, set in Timor-Leste.
// Topics: notes and centavo coins; time in hours; the calendar; length with body units and centimetres.
import { svg, T, INK, oclock, month, cmRuler } from './draw.js';

// ---------- money of Timor-Leste ----------
// The little picture on each coin (simple drawings, about 26 wide, centred on 0,0): 5 rice, 10 rooster, 25 fishing boat,
// 50 coffee, 100 Dom Boaventura, 200 buffalo.
const L = `stroke="${INK}" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"`;
const PIC = {
  5: `<path d="M-9 9 Q-4 -6 9 -8" fill="none" ${L}/>${[[-7, 1, 60], [-3, -5, 40], [2, -9, 20], [8, -9, 0], [0, 1, 60], [5, -4, 40]].map(([x, y, a]) => `<ellipse cx="${x}" cy="${y}" rx="3.4" ry="1.7" transform="rotate(${-a} ${x} ${y})" fill="#fff4d1" ${L} stroke-width="1"/>`).join('')}`,
  10: `<path d="M-6 -1 q-3 -7 -9 -7 q1 9 7 13 q6 5 12 0 q3 -4 3 -9 l1 -4 q-4 -4 -7 0 q-1 7 -7 7z" fill="#fff" ${L}/><path d="M2 -8 q0 -4 2 -2 q1 -3 3 0 q2 -1 2 2 M8 -4 l4 1 l-4 1.6" fill="#d7263d" ${L} stroke-width="1"/><circle cx="5" cy="-5" r=".9" fill="${INK}"/><path d="M-3 7 v4 M1 7 v4" ${L}/>`,
  25: `<path d="M-13 3 q3 7 9 7 h8 q6 0 9 -7 q-6 3 -11 3 h-4 q-6 0 -11 -3z" fill="#fff" ${L}/><path d="M0 5 v-16" ${L}/><path d="M1 -11 q9 6 9 13 h-9z" fill="#fff4d1" ${L}/><path d="M-1 -8 q-6 5 -7 10 h7z" fill="#fff4d1" ${L}/>`,
  50: `<path d="M-13 4 q12 3 26 -4" fill="none" ${L}/><path d="M-5 3 q-7 -5 -4 -13 q8 3 7 12z M4 2 q-1 -9 6 -13 q4 8 -3 12z" fill="#7cb872" ${L}/>${[[-6, 7], [0, 8], [6, 6]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#d7263d" ${L} stroke-width="1"/>`).join('')}`,
  100: `<path d="M-10 10 q1 -8 7 -8 q-4 -4 -3 -9 q6 3 12 0 q1 5 -3 9 q6 0 7 8z" fill="#fff4d1" ${L}/><path d="M-7 -6 q1 -7 7 -7 q6 0 7 7 q-7 3 -14 0z" fill="#d7263d" ${L}/>`,
  200: `<path d="M-6 -4 q-9 0 -8 -8 q4 4 14 4 q10 0 14 -4 q1 8 -8 8 l-2 10 q-4 5 -8 0z" fill="#9aa6ba" ${L}/><circle cx="-2.6" cy="-1" r="1" fill="${INK}"/><circle cx="2.6" cy="-1" r="1" fill="${INK}"/><path d="M-1.6 5 h.1 M1.6 5 h.1" ${L}/>`,
};
const COIN_R = { 1: 23, 5: 25, 10: 27, 25: 28, 50: 31, 100: 32, 200: 33 };
// items: coins '5' … '200' (centavos) and notes '$1', '$2', '$5', '$10', '$20', in rows of up to `per`
function money(items, { label = '', per = 5 } = {}) {
  const H = 72;
  let g = '', x = 6, y = 0, W = 0;
  items.forEach((it, i) => {
    if (i && i % per === 0) { x = 6; y += H; }
    if (it[0] === '$') {
      g += `<rect x="${x}" y="${y + 14}" width="96" height="44" rx="4" fill="#cfe3c4" stroke="${INK}" stroke-width="1.8"/><rect x="${x + 5}" y="${y + 19}" width="86" height="34" rx="3" fill="none" stroke="#5c8a57" stroke-width="1.4"/><circle cx="${x + 72}" cy="${y + 36}" r="12" fill="#eef6e8" stroke="#5c8a57" stroke-width="1.4"/>` + T(x + 33, y + 44, it, { size: 21, font: 'Lilita One, sans-serif' });
      x += 104;
    } else {
      const r = COIN_R[it], gold = +it >= 25;
      g += `<g transform="translate(${x + 34} ${y + 36})"><circle r="${r}" fill="${gold ? '#f2cc63' : '#dde2ea'}" stroke="${INK}" stroke-width="1.8"/><circle r="${r - 3}" fill="none" stroke="${gold ? '#c4962c' : '#9aa6ba'}" stroke-width="1"/><g transform="translate(0 -11.5) scale(.84)">${PIC[it] || ''}</g>${T(0, 11, it, { size: 15, font: 'Lilita One, sans-serif', weight: 400 })}${T(0, 18, 'centavos', { size: 6.6 })}</g>`;
      x += 70;
    }
    W = Math.max(W, x);
  });
  return svg(`0 0 ${W} ${y + H}`, g, label || `Money of Timor-Leste: ${items.map(i => (i[0] === '$' ? i : i + ' centavos')).join(', ')}`, `style="max-width:${Math.min(W * 1.2, 460)}px"`);
}

// ---------- t29 · Coins and notes ----------
const t29 = {
  id: 'p1t29',
  title: 'Coins and Notes',
  intro: 'In Timor-Leste we pay with dollar <b>notes</b>: $1, $2, $5, $10, $20 and more. We also have our own <b>coins</b>. The coins are in <b>centavos</b>. <b>100 centavos</b> is the same as <b>$1</b>.',
  skills: ['Know our coins and notes', 'Swap for the same value', 'Pay and get change'],
  explore: {
    setup: 'Tomás and Zélia will ride a microlet to school. Each pupil pays <b>15 centavos</b>. Tomás has one <b>50 centavos</b> coin. He asks Tia Lurdes at the kiosk to <b>change</b> it into smaller coins. Which coins can she give him?',
    art: () => money(['50']),
    steps: [
      { who: 'leo', mood: 'teach', text: 'Look at our coins. The number tells the <b>value</b>. The picture helps you too: rice, a rooster, a fishing boat, coffee.', art: () => money(['5', '10', '25', '50', '100', '200'], { per: 3 }) },
      { who: 'arjun', mood: 'think', text: 'I give one coin and I get many coins. Do I have more money now?' },
      { who: 'leo', mood: 'teach', text: 'No! When you change money, the <b>value stays the same</b>. It must still be 50 centavos.' },
      { who: 'chloe', text: '25 centavos + 25 centavos = <b>50 centavos</b>. That works.', art: () => money(['25', '25']) },
      { who: 'arjun', text: 'This works too: 10, 20, 30, 40, 45, <b>50 centavos</b>. I choose these coins!', art: () => money(['10', '10', '10', '10', '5', '5'], { per: 6 }) },
      { who: 'chloe', text: 'Now each of us pays 10 centavos + 5 centavos. That is exactly <b>15 centavos</b>.', art: () => money(['10', '5']) },
      { who: 'leo', mood: 'happy', text: 'And two 50 centavos coins make 100 centavos. That is <b>$1</b>!', art: () => money(['50', '50']) },
    ],
  },
  keys: [
    { title: 'Coins', text: '5, 10, 25, 50, 100 and 200 centavos. There is a 1 centavo coin too, but we do not see it often.' },
    { title: 'Pictures', text: '5 has rice. 10 has a rooster. 25 has a fishing boat. 50 has coffee.' },
    { title: 'Same value', text: '50 centavos + 50 centavos = 100 centavos = $1.' },
    { title: 'Need or want?', text: 'Buy what you <b>need</b> first. Save some for later.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How much money is this?', art: money(['25', '25', '10', '5']), template: '{0} centavos', blanks: [{ answer: 65 }],
      hint: 'Start with the biggest coins: 25, 50, …', solution: ['25 + 25 = 50. 50 + 10 = 60.', '60 + 5 = <b>65 centavos</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'How much money is this?', art: money(['$5', '$1', '$1', '$1']), template: '${0}', blanks: [{ answer: 8 }],
      hint: 'Start at 5. Count on 1 for each $1 note.', solution: ['5, then 6, 7, 8.', 'It is <b>$8</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'You change one <b>50 centavos</b> coin into 10 centavos coins. How many 10 centavos coins do you get?', art: money(['50']), template: '{0} coins', blanks: [{ answer: 5 }],
      hint: 'The value must stay 50 centavos. Count in tens.', solution: ['10, 20, 30, 40, 50.', 'You get <b>5</b> coins.'] },
    { id: 'd', level: 2, type: 'compare', prompt: 'Which is worth more? Choose <b>&lt;</b>, <b>=</b> or <b>&gt;</b>.', pairs: [[money(['10', '10', '5'], { per: 2 }), money(['25']), '='], [money(['50']), money(['25', '10', '10'], { per: 2 }), '>'], [money(['$5', '$1'], { per: 1 }), money(['$10']), '<']],
      hint: 'Find the value of each side. Do not count the pieces.', solution: ['10 + 10 + 5 = 25, so they are the same.', '25 + 10 + 10 = 45. 50 centavos is more than 45 centavos. $6 is less than $10.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'At the kiosk near the school, an eraser costs <b>15 centavos</b>, a ruler costs <b>50 centavos</b> and a pencil costs <b>25 centavos</b>. Which is the <b>cheapest</b>?', options: ['eraser', 'ruler', 'pencil'], answer: 0,
      hint: 'The cheapest one costs the least.', solution: ['15 is less than 25 and 50.', 'The <b>eraser</b> is the cheapest.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'A <b>need</b> is something we must have to live and be healthy. A <b>want</b> is nice, but we can do without it. Which are <b>needs</b>?', options: ['clean drinking water', 'rice to eat', 'a toy car', 'a balloon'], answer: [0, 1],
      hint: 'Ask: can I live and be healthy without it?', solution: ['We must drink and we must eat.', '<b>Clean drinking water and rice to eat</b> are needs. The toy car and the balloon are wants.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Rosa rides a microlet. A pupil pays <b>15 centavos</b>. She gives a <b>25 centavos</b> coin. She puts her change in her savings tin. How much does she put in the tin?', art: money(['25']), template: '{0} centavos', blanks: [{ answer: 10 }],
      hint: 'Change is what comes back to you: 25 − 15.', solution: ['25 − 15 = 10.', 'She puts <b>10 centavos</b> in the tin.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Agostinha buys vegetables. She pays <b>90 centavos</b> exactly. She uses as <b>few coins</b> as she can. How many coins does she use?', template: '{0} coins', blanks: [{ answer: 4 }],
      hint: 'Start with a 50 centavos coin. How much more is needed?', solution: ['50 + 25 = 75. 75 + 10 = 85. 85 + 5 = 90.', 'She uses <b>4</b> coins.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Mariano has <b>three coins</b>. Together they make <b>80 centavos</b>. What are the three coins? Write the biggest one first.', template: '{0} centavos, {1} centavos, {2} centavos', blanks: [{ answer: 50 }, { answer: 25 }, { answer: 5 }],
      hint: 'Three 25 centavos coins make only 75 centavos. Which bigger coin must be there?', solution: ['There must be a 50 centavos coin. 80 − 50 = 30.', '30 = 25 + 5. The coins are <b>50 centavos, 25 centavos and 5 centavos</b>.'] },
  ],
  adult: '<b>Curriculum link:</b> number in daily life; builds the problem-solving that the national curriculum asks for in siklu 1, with needs, wants and saving. Questions h and i go a step further.<br><b>Common mistakes:</b> thinking more coins means more money; reading "25" on a coin as 2 and 5.<br><b>Tip:</b> put some coins on the mat. Ask your child to make 50 centavos in two different ways. On a microlet, let your child count out the exact fare. Our coins have no 20 centavos piece, so 20 is always made from 10s and 5s.',
};

// ---------- t30 · What time is it? ----------
const t30 = {
  id: 'p1t30',
  title: 'What Time Is It?',
  intro: 'A clock has a <b>short hand</b> and a <b>long hand</b>. When the long hand points to <b>12</b>, look at the short hand. It tells you the hour: 7 o\'clock, 8 o\'clock, 9 o\'clock…',
  skills: ['Read the hour', 'Before and after', 'Morning, noon, evening, night'],
  explore: {
    setup: 'It is Sunday morning in Dili. The rooster crows. Zélia opens her eyes and looks at the clock. What time is it?',
    art: () => oclock(7),
    steps: [
      { who: 'chloe', mood: 'think', text: 'One hand is on 7 and one hand is on 12. Is it 7 or 12?' },
      { who: 'leo', mood: 'teach', text: 'The <b>long hand</b> is on 12, so it is exactly something <b>o\'clock</b>. The <b>short hand</b> tells the hour. It is on 7.' },
      { who: 'chloe', text: 'So it is <b>7 o\'clock</b> in the morning!' },
      { who: 'leo', mood: 'teach', text: 'The long hand goes all the way round, and the short hand moves to the next number. After 7 o\'clock comes <b>8 o\'clock</b>.', art: () => oclock(8) },
      { who: 'chloe', text: 'At 8 o\'clock I eat boiled cassava with my family. At <b>12 o\'clock</b> it is noon and time for lunch.' },
      { who: 'chloe', mood: 'happy', text: 'At 9 o\'clock at <b>night</b> I go to bed. A clock helps me plan my whole day!' },
    ],
  },
  keys: [
    { title: 'Long hand on 12', text: 'Then it is exactly an hour: say "o\'clock".' },
    { title: 'Short hand', text: 'It points to the hour.' },
    { title: 'After and before', text: 'After 7 o\'clock is 8 o\'clock. Before 7 o\'clock is 6 o\'clock.' },
    { title: 'Parts of the day', text: 'Morning, noon, evening, night.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'What time is it?', art: oclock(3), template: '{0} o\'clock', blanks: [{ answer: 3 }],
      hint: 'Where does the short hand point?', solution: ['The long hand is on 12. The short hand is on 3.', 'It is <b>3</b> o\'clock.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'What time is it?', art: oclock(10), template: '{0} o\'clock', blanks: [{ answer: 10 }],
      hint: 'Look at the short red hand.', solution: ['The short hand is on 10.', 'It is <b>10</b> o\'clock.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'School starts at <b>8 o\'clock</b>. Which clock shows 8 o\'clock?', options: [oclock(4, { size: 120 }), oclock(8, { size: 120 }), oclock(12, { size: 120 })], answer: 1,
      hint: 'The short hand must point to 8.', solution: ['At 8 o\'clock, the short hand is on 8 and the long hand is on 12.', 'That is clock <b>B</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'It is <b>6 o\'clock</b>. Which numbers do the hands point to?', template: 'short hand: {0} &nbsp; long hand: {1}', blanks: [{ answer: 6 }, { answer: 12 }],
      hint: 'At every "o\'clock", the long hand is in the same place.', solution: ['The short hand shows the hour: <b>6</b>.', 'The long hand points to <b>12</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Which hour comes just before and just after <b>11 o\'clock</b>?', template: 'before: {0} o\'clock &nbsp; after: {1} o\'clock', blanks: [{ answer: 10 }, { answer: 12 }],
      hint: 'Look at the numbers on both sides of 11 on the clock.', solution: ['Before 11 is <b>10</b>. After 11 is <b>12</b>.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'The sky is dark. Tomás brushes his teeth and goes to bed at <b>9 o\'clock</b>. Which part of the day is it?', options: ['morning', 'noon', 'evening', 'night'], answer: 3,
      hint: 'Look at the sky. When do you go to bed?', solution: ['It is dark and it is bedtime.', 'It is <b>night</b>.'] },
    { id: 'g', level: 2, type: 'mcq', prompt: 'This is Rosa\'s Saturday. What does she do <b>just after</b> lunch?<table class="tbl"><tbody><tr><th>8 in the morning</th><td>breakfast</td></tr><tr><th>10 in the morning</th><td>help Avó weave</td></tr><tr><th>12 noon</th><td>lunch</td></tr><tr><th>5 in the evening</th><td>play volleyball</td></tr><tr><th>9 at night</th><td>sleep</td></tr></tbody></table>', options: ['help Avó weave', 'play volleyball', 'sleep'], answer: 1,
      hint: 'Find lunch in the table. Look at the next row.', solution: ['Lunch is at 12 noon. The next row is 5 in the evening.', 'She <b>plays volleyball</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'I am a clock. My short hand and my long hand point to the <b>same number</b>, and it is exactly an hour. What time is it?', template: '{0} o\'clock', blanks: [{ answer: 12 }],
      hint: 'Where is the long hand at every "o\'clock"?', solution: ['At every "o\'clock", the long hand is on 12.', 'The short hand is on 12 too, so it is <b>12</b> o\'clock.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A village in Ainaro cleans its water spring together. They start at <b>8 o\'clock</b> in the morning. They work for <b>3 hours</b>. What time do they finish?', template: '{0} o\'clock', blanks: [{ answer: 11 }],
      hint: 'Move the short hand on 3 numbers: 9, …', solution: ['8, then 9, 10, 11.', 'They finish at <b>11</b> o\'clock.'] },
  ],
  adult: '<b>Curriculum link:</b> measuring time; builds the logical thinking that the national curriculum asks for in siklu 1. This page uses whole hours only. Minutes and half hours come later. Questions h and i go a step further.<br><b>Common mistakes:</b> reading the long hand as the hour; saying "12 o\'clock" every time because one hand is on 12.<br><b>Tip:</b> draw a clock in the sand or on cardboard. Use a short stick and a long stick for the hands. Take turns to make a time and read it.',
};

// ---------- t31 · Days, months and the calendar ----------
const MAY = month('May 2027', 5, 31); // 1 May 2027 is a Saturday
const t31 = {
  id: 'p1t31',
  title: 'Days, Months and the Calendar',
  intro: 'A <b>week</b> has 7 days. A <b>year</b> has 12 months. Our school year starts in January and ends in December. A <b>calendar</b> shows you which <b>day</b> each <b>date</b> falls on, so you never miss a birthday!',
  skills: ['Days of the week', 'Months of the year', 'Read a calendar'],
  explore: {
    setup: `Nino's village on Atauro will clean the beach together on <b>15 May</b>. "What day is that?" he asks. Father takes out the calendar.${MAY}`,
    steps: [
      { who: 'weiming', mood: 'think', text: 'There are so many numbers. Where do I look?' },
      { who: 'leo', mood: 'teach', text: 'First find the <b>date</b>: 15. Then go straight <b>up</b> to the top of the column to read the <b>day</b>.' },
      { who: 'weiming', text: 'It says Sat. So 15 May is a <b>Saturday</b>!' },
      { who: 'leo', mood: 'teach', text: 'Each row is one <b>week</b>. Go straight <b>down</b> and you land on the same day, one week later: 15, then 22, then 29.' },
      { who: 'aisyah', text: 'The last number is 31, so May has <b>31 days</b>.' },
      { who: 'weiming', mood: 'happy', text: 'I will bring a big basket on Saturday, 15 May. See you there!' },
    ],
  },
  keys: [
    { title: '7 days in a week', text: 'Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.' },
    { title: '12 months in a year', text: 'January, February, March, April, May, June, July, August, September, October, November, December.' },
    { title: 'Find the day', text: 'Find the date, then go up the column.' },
    { title: 'One week later', text: 'Go down one row: it is the same day.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Fill in the numbers.', template: 'A week has {0} days. A year has {1} months.', blanks: [{ answer: 7 }, { answer: 12 }],
      hint: 'Say the days from Monday to Sunday and count them.', solution: ['There are <b>7</b> days in a week.', 'There are <b>12</b> months in a year.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'Which day comes <b>just after Wednesday</b>?', options: ['Tuesday', 'Friday', 'Thursday'], answer: 2,
      hint: 'Say the days in order: Monday, Tuesday, Wednesday, …', solution: ['Monday, Tuesday, Wednesday, <b>Thursday</b>.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'The Proclamation of Independence is on 28 <b>November</b>. Christmas is in the <b>next month</b>. Which month is that?', options: ['October', 'December', 'January'], answer: 1,
      hint: 'September, October, November, …', solution: ['December comes just after November.', 'Christmas is on 25 <b>December</b>.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: `<b>20 May</b> is Restoration of Independence Day. Look at the calendar. What day is it in 2027?${MAY}`, options: ['Wednesday', 'Thursday', 'Friday'], answer: 1,
      hint: 'Find 20. Then go up to the top.', solution: ['20 is in the column under Thu.', 'It is a <b>Thursday</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: `How many <b>Sundays</b> are there in this month?${MAY}`, template: '{0} Sundays', blanks: [{ answer: 5 }],
      hint: 'Go down the Sunday column and count.', solution: ['The Sundays are 2, 9, 16, 23 and 30.', 'There are <b>5</b> Sundays.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Today is <b>Tuesday</b>. Delfina will visit her grandmother in Maubisse in <b>3 days</b>. Which day is that?', options: ['Thursday', 'Friday', 'Saturday'], answer: 1,
      hint: 'Tomorrow is 1 day from now.', solution: ['1 day: Wednesday. 2 days: Thursday. 3 days: <b>Friday</b>.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: `Abílio's class works in the school garden on <b>Tuesday, 11 May</b>. The next time is <b>one week later</b>. What date is that?${MAY}`, template: '{0} May', blanks: [{ answer: 18 }],
      hint: 'Go down one row from 11.', solution: ['One week is 7 days: 11 + 7 = 18.', 'It is on <b>18</b> May.'] },
    { id: 'h', level: 3, type: 'mcq', prompt: `This May ends on a <b>Monday</b>. What day is <b>1 June</b>?${MAY}`, options: ['Monday', 'Saturday', 'Tuesday'], answer: 2,
      hint: '1 June is the day just after 31 May.', solution: ['31 May is a Monday. The next day is Tuesday.', '1 June is a <b>Tuesday</b>.'] },
  ],
  adult: '<b>Curriculum link:</b> measuring time; builds the habit of reading a table with care, part of the logical reasoning asked for in siklu 1. Question h goes a step further.<br><b>Common mistakes:</b> thinking every month starts on a Monday; counting today as "1 day from now".<br><b>Tip:</b> hang up a calendar. Let your child cross out each day. Circle family birthdays, 20 May, 30 August, 28 November and Christmas together. Some calendars start the week on Sunday, which is fine too.',
};

// ---------- t32 · Hand spans and rulers ----------
// a pencil measured with n bottle caps laid side by side
function caps(n, { label = '' } = {}) {
  const s = 44, W = n * s;
  let g = `<path d="M10 12 h${W - 22} l22 10 l-22 10 h-${W - 22} z" fill="#ffb81c" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><path d="M${W + 2} 18.5 l8 3.5 l-8 3.5 z" fill="${INK}"/><rect x="10" y="12" width="14" height="20" fill="#ff8fa3" stroke="${INK}" stroke-width="2"/>`;
  for (let i = 0; i < n; i++) g += `<circle cx="${10 + s / 2 + i * s}" cy="64" r="${s / 2 - 1.6}" fill="${i % 2 ? '#0b8f8c' : '#3fa7d6'}" stroke="${INK}" stroke-width="2.4" stroke-dasharray="5 1.6"/><circle cx="${10 + s / 2 + i * s}" cy="64" r="13" fill="#fff" opacity=".35"/>`;
  return svg(`0 0 ${W + 20} 90`, g, label || 'A pencil with bottle caps side by side below it', `style="max-width:${W + 40}px"`);
}
const t32 = {
  id: 'p1t32',
  title: 'Hand Spans and Rulers',
  intro: 'You can measure with your body: a <b>hand span</b>, a <b>foot</b>, a <b>step</b>, or both <b>arms</b> stretched wide. But hands are not all the same size! A <b>ruler</b> in <b>centimetres (cm)</b> gives everyone the same answer.',
  skills: ['Measure with hands and bottle caps', 'Read a ruler in cm', 'Start from any mark'],
  explore: {
    setup: 'Rosa and Father want a new bench, just as long as the old one. Rosa measures the old bench: <b>9 hand spans</b>. Father measures the same bench: <b>6 hand spans</b>. Who is right?',
    steps: [
      { who: 'aisyah', mood: 'think', text: 'I counted carefully. How can Father get 6?' },
      { who: 'leo', mood: 'teach', text: 'You are <b>both right</b>! Father\'s hand is bigger, so he needs <b>fewer</b> hand spans.' },
      { who: 'aisyah', text: 'But what do we tell the carpenter? 9 or 6?' },
      { who: 'leo', mood: 'teach', text: 'Use a unit that is the same for everyone: the <b>centimetre</b>. Try it with this ribbon. Put one end at <b>0</b> and read the other end. The ribbon is <b>8 cm</b> long.', art: () => cmRuler(12, 0, 8) },
      { who: 'arjun', text: 'My ruler is broken and starts at 2! Then I <b>count the spaces</b>. From 2 to 10 there are 8 spaces, so it is still <b>8 cm</b>.', art: () => cmRuler(12, 2, 10) },
      { who: 'aisyah', mood: 'happy', text: 'With centimetres, the carpenter will make the bench just right.' },
    ],
  },
  keys: [
    { title: 'No gaps', text: 'Lay the units side by side, with no gaps and no overlaps.' },
    { title: 'Bigger unit, fewer', text: 'A big hand needs fewer hand spans than a small hand.' },
    { title: 'Start at 0', text: 'Put one end at 0. The other end shows the length in cm.' },
    { title: 'Not at 0?', text: 'Count the spaces between the two ends.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How many bottle caps long is the pencil?', art: caps(6), template: '{0} bottle caps', blanks: [{ answer: 6 }],
      hint: 'Count the caps from one end to the other.', solution: ['There are <b>6</b> bottle caps, side by side.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'How long is the ribbon?', art: cmRuler(12, 0, 7), template: '{0} cm', blanks: [{ answer: 7 }],
      hint: 'One end is at 0. Where is the other end?', solution: ['The ribbon goes from 0 to 7.', 'It is <b>7 cm</b> long.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'You want to measure how long the school yard is. Which is the best to use?', options: ['bottle caps', 'erasers', 'steps'], answer: 2,
      hint: 'The yard is very long. Which unit is the biggest?', solution: ['Bottle caps and erasers are tiny. You would need too many.', '<b>Steps</b> are the best.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'This ribbon does not start at 0. How long is it?', art: cmRuler(12, 3, 9), template: '{0} cm', blanks: [{ answer: 6 }],
      hint: 'Count the spaces from 3 to 9.', solution: ['From 3 to 9 there are 6 spaces: 9 − 3 = 6.', 'It is <b>6 cm</b> long.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'Three little reef fish swim by. The red fish is <b>9 cm</b> long, the blue fish is <b>12 cm</b> and the green fish is <b>7 cm</b>. Which is the <b>longest</b>?', options: ['red', 'blue', 'green'], answer: 1,
      hint: 'Which number is the greatest?', solution: ['12 is more than 9 and 7.', 'The <b>blue</b> fish is the longest.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Joanico\'s desk is <b>7</b> of his hand spans. Mestra Celeste measures the same desk and gets <b>4</b>. Why?', options: ['The desk got shorter', 'The teacher\'s hand is bigger', 'The teacher\'s hand is smaller'], answer: 1,
      hint: 'The desk is the same. What is different?', solution: ['A bigger hand covers more of the desk each time.', '<b>The teacher\'s hand is bigger</b>, so she needs fewer hand spans.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'A mat is <b>8</b> foot-lengths long. A cloth is <b>5</b> foot-lengths long. Manuela uses the same foot each time. How many foot-lengths longer is the mat?', template: '{0} foot-lengths', blanks: [{ answer: 3 }],
      hint: 'Compare 8 and 5.', solution: ['8 − 5 = 3.', 'The mat is <b>3</b> foot-lengths longer.'] },
    { id: 'h', level: 3, type: 'blanks', think: 'error', prompt: 'Nino puts a piece of ribbon at the <b>1</b> mark, not at 0. The other end is at 9. He says, "It is 9 cm." What is the right length?', art: cmRuler(12, 1, 9), template: '{0} cm', blanks: [{ answer: 8 }],
      hint: 'Count the spaces from 1 to 9.', solution: ['He did not start at 0, so he must count the spaces.', '9 − 1 = <b>8</b> cm.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Two pieces of bamboo are laid end to end. One is <b>8 cm</b> and one is <b>6 cm</b>. How long are they together?', template: '{0} cm', blanks: [{ answer: 14 }],
      hint: 'End to end means there is no gap. Add.', solution: ['8 + 6 = 14.', 'Together they are <b>14 cm</b> long.'] },
  ],
  adult: '<b>Curriculum link:</b> measurement; builds the reasoning that the national curriculum asks for in siklu 1 (why do two people get different numbers?). Questions h and i go a step further.<br><b>Common mistakes:</b> leaving gaps between units; starting the ruler at 1; reading the end mark without checking the start.<br><b>Tip:</b> measure the same table or mat with your hand span and your child\'s. Talk about why the numbers differ.',
};

export default { p1t29: t29, p1t30: t30, p1t31: t31, p1t32: t32 };
