// Unit 16 · What Are the Chances? — original content, set in Timor-Leste.
// An early look at chance in words, with bags of marbles (berlinde) and the weather of the wet and dry seasons.
import { svg, ink as INK, stroke as S } from '../art.js';
import { bag } from './chart.js';

// 30 days of class weather records: a rain cloud or a sun for each day (24 rainy, 6 dry)
const weather = () => {
  const dry = [3, 8, 12, 17, 21, 28];
  let g = '';
  for (let i = 0; i < 30; i++) {
    const x = 6 + (i % 10) * 34, y = 6 + Math.floor(i / 10) * 40, d = dry.includes(i);
    g += `<rect x="${x}" y="${y}" width="30" height="36" rx="5" fill="${d ? '#fff4d1' : '#dcecf6'}" stroke="${INK}" stroke-width="1.8"/>`;
    g += d ? `<circle cx="${x + 15}" cy="${y + 18}" r="7" fill="#ffb81c" stroke="${INK}" stroke-width="1.8"/><path d="M${x + 15} ${y + 5} v3 M${x + 15} ${y + 28} v3 M${x + 3} ${y + 18} h3 M${x + 24} ${y + 18} h3" stroke="#e08a00" stroke-width="2.2" stroke-linecap="round"/>`
      : `<path d="M${x + 7} ${y + 18} q-3 -7 4 -7 q3 -7 9 -2 q7 0 4 9z" fill="#8fa3b8" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/><path d="M${x + 10} ${y + 23} l-2 6 M${x + 16} ${y + 23} l-2 6 M${x + 22} ${y + 23} l-2 6" stroke="#3fa7d6" stroke-width="2.4" stroke-linecap="round"/>`;
  }
  return svg('0 0 348 128', g, 'Weather records for 30 days: 24 days with a rain cloud and 6 days with a sun', 'style="max-width:380px"');
};
// a round coin: picture side (a fishing boat) and number side
const coins = () => svg('0 0 200 104', `${[50, 150].map(x => `<circle cx="${x}" cy="42" r="34" fill="#f2c14e" ${S}/><circle cx="${x}" cy="42" r="27" fill="none" stroke="#a87616" stroke-width="2"/>`).join('')}
  <path d="M34 48 h32 l-6 9 h-20z M50 46 v-20 l12 18z" fill="#fff4d1" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
  <text x="150" y="51" text-anchor="middle" font-family="Lilita One, sans-serif" font-size="26" fill="${INK}">25</text>
  <text x="50" y="97" text-anchor="middle" font-family="Lexend, sans-serif" font-weight="800" font-size="14" fill="${INK}">picture</text>
  <text x="150" y="97" text-anchor="middle" font-family="Lexend, sans-serif" font-weight="800" font-size="14" fill="${INK}">number</text>`, 'The two sides of a coin: a picture side with a boat and a number side with 25', 'style="max-width:220px"');

const WORDS = ['impossible', 'unlikely', 'equally likely to happen or not', 'likely', 'certain'];
// ---------- t32 · Impossible, likely or certain? ----------
const t32 = {
  id: 't32',
  title: 'Impossible, Likely or Certain?',
  intro: 'Will it rain after school? Will you pick a red marble? We cannot always know, but we can say <b>how likely</b> something is: <b>impossible</b>, <b>unlikely</b>, <b>equally likely to happen or not</b>, <b>likely</b> or <b>certain</b>.',
  skills: ['Use chance words', 'Compare by counting', 'Decide if a game is fair'],
  explore: {
    setup: 'No rain yet this afternoon, so there is time to play. Tomás puts <b>10 marbles</b> into a cloth bag: <b>7 red</b>, <b>2 blue</b> and <b>1 yellow</b>. He closes his eyes, mixes them and picks one. Which colour do you think he will get?',
    art: () => bag('rrrrrrrbby', 'A bag with 7 red, 2 blue and 1 yellow marbles'),
    steps: [
      { who: 'weiming', text: 'I say yellow! It is my favourite colour.' },
      { who: 'leo', mood: 'teach', text: 'The bag does not know which colour you like. <b>Count</b> instead. How many ways are there to get each colour?' },
      { who: 'arjun', text: '7 of the 10 marbles are red. That is more than half, so red is <b>likely</b>. Only 1 of the 10 is yellow, so yellow is <b>unlikely</b>.' },
      { who: 'weiming', mood: 'think', text: 'What about green?' },
      { who: 'arjun', text: 'There is no green marble, so green is <b>impossible</b>. And it is <b>certain</b> that I will pick a marble that is red, blue or yellow.' },
      { who: 'weiming', mood: 'happy', text: 'You picked… yellow! Ha!' },
      { who: 'leo', mood: 'teach', text: 'That can happen. <b>Unlikely</b> does not mean impossible. If you pick many times and put the marble back each time, you will probably see red most often.' },
    ],
  },
  keys: [
    { title: 'Impossible or certain', text: 'Impossible: it can never happen. Certain: it must happen.' },
    { title: 'Likely or unlikely', text: 'More than half of the ways: likely. Less than half: unlikely. An afternoon shower is likely in the wet season and unlikely in the dry season.' },
    { title: 'Equally likely', text: 'Exactly half of the ways: it is as likely to happen as not.' },
    { title: 'A fair game', text: 'In a fair game, every player has the same chance.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'All 6 marbles in this bag are <b>red</b>. You pick one without looking. How likely is a <b>blue</b> marble?', art: bag('rrrrrr', 'A bag with 6 red marbles'), options: WORDS, answer: 0,
      hint: 'How many blue marbles are in the bag?', solution: ['There are 0 blue marbles.', 'It is <b>impossible</b> to pick blue.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'This bag has <b>4 green</b> and <b>4 yellow</b> marbles. How likely is a <b>green</b> marble?', art: bag('gggyyygy', 'A bag with 4 green and 4 yellow marbles'), options: WORDS, answer: 2,
      hint: 'What part of the marbles is green?', solution: ['4 of the 8 marbles are green. That is exactly half.', 'Green is <b>equally likely to happen or not</b>.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'You roll a dice with the numbers 1 to 6. How likely is a number <b>less than 7</b>?', options: WORDS, answer: 4,
      hint: 'Which of 1, 2, 3, 4, 5 and 6 are less than 7?', solution: ['All six numbers are less than 7.', 'It is <b>certain</b>.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'This bag has <b>1 blue</b> and <b>9 red</b> marbles. How likely is a <b>blue</b> marble?', art: bag('rrrrbrrrrr', 'A bag with 1 blue and 9 red marbles'), options: WORDS, answer: 1,
      hint: 'It can happen. But is it more than half or less than half?', solution: ['Only 1 of the 10 marbles is blue. That is much less than half.', 'Blue is <b>unlikely</b>, but not impossible.'] },
    { id: 'e', level: 2, type: 'mcq', think: 'data', prompt: 'In our class records in Same, we drew the weather for <b>30 days</b> of the wet season. It rained on <b>24</b> days. You choose one of those days without looking. How likely is it to be a <b>rainy</b> day?', art: weather(), options: WORDS, answer: 3,
      hint: 'Half of 30 days is 15 days.', solution: ['24 of the 30 days were rainy. That is more than half, but not all.', 'A rainy day is <b>likely</b>.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Rosa and Nino take turns to pick a marble from a bag. Rosa scores a point for <b>red</b>. Nino scores a point for <b>blue</b>. They put the marble back each time. Which bag makes the game <b>fair</b>?', options: ['3 red and 5 blue', '4 red and 4 blue', '2 red and 6 blue'], answer: 1,
      hint: 'In a fair game, both players have the same chance.', solution: ['With 4 red and 4 blue, each player has 4 ways to score.', 'The fair bag has <b>4 red and 4 blue</b>.'] },
    { id: 'g', level: 2, type: 'mcq', prompt: 'You want to pick a <b>red</b> marble. Which bag gives you the <b>better</b> chance?', options: ['Bag A: 3 red and 1 blue', 'Bag B: 5 red and 5 blue'], answer: 0,
      hint: 'Do not only count the red marbles. Is red more than half of the bag?', solution: ['In Bag A, 3 of 4 marbles are red. That is more than half.', 'In Bag B, 5 of 10 are red. That is exactly half. So <b>Bag A</b> is better.'] },
    { id: 'h', level: 3, type: 'mcq', think: 'error', prompt: 'A coin lands on its <b>picture side 5 times</b> in a row. Domingos says, "Next it must be the number side!" What is true about the next toss?', art: coins(), options: ['The number side is certain.', 'The picture side is more likely, because it keeps coming up.', 'The two sides are still equally likely.'], answer: 2,
      hint: 'Can a coin remember what happened before?', solution: ['A coin has no memory. Each toss has the same two sides.', '<b>The two sides are still equally likely.</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A bag has <b>3 red</b>, <b>4 blue</b> and <b>2 green</b> marbles. How many <b>red</b> marbles must you add so that red is <b>equally likely to happen or not</b>?', art: bag('rbgbrbgbr', 'A bag with 3 red, 4 blue and 2 green marbles'), template: '{0} red marbles', blanks: [{ answer: 3 }],
      hint: 'Red must be exactly half. How many marbles are not red?', solution: ['4 + 2 = 6 marbles are not red. So there must be 6 red marbles too.', '6 − 3 = <b>3</b> red marbles to add. Then 6 of 12 are red ✓.'] },
  ],
  adult: '<b>Curriculum link:</b> data and chance; an early look at describing chance in words. It needs only counting and the idea of a half, so Grade 4 pupils can try it. It builds the logical reasoning that the national curriculum asks for in siklu 1. Questions 8 and 9 are an extra challenge.<br><b>Common mistakes:</b> thinking "unlikely" means "impossible"; thinking a coin or a dice remembers earlier results.<br><b>Tip:</b> put 7 red beans and 3 white beans in a bag. Pick one and put it back, 20 times, and keep a tally. Talk about why the result is close to the guess but not exact. Or keep a weather record for a month and use the chance words each morning before you look at the sky.',
};

export default { t32 };
