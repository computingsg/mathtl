// P3 Unit 11 · Overlapping Groups — original content, set in Timor-Leste.
import { svg, T, INK } from './draw.js';

// two-circle Venn: a = only A, b = only B, both, out = neither (text or numbers)
function venn({ A = 'A', B = 'B', a = '', both = '', b = '', out = '', label = 'a Venn diagram with two overlapping circles' } = {}) {
  const W = 340, H = 200;
  let g = `<rect x="4" y="4" width="${W - 8}" height="${H - 8}" rx="12" fill="#fffaf0" stroke="${INK}" stroke-width="2"/>`;
  g += `<circle cx="132" cy="108" r="72" fill="#ffb3a8" fill-opacity="0.55" stroke="${INK}" stroke-width="2.5"/>`;
  g += `<circle cx="208" cy="108" r="72" fill="#9fd8ff" fill-opacity="0.55" stroke="${INK}" stroke-width="2.5"/>`;
  g += T(110, 30, A, { size: 14 }) + T(232, 30, B, { size: 14 });
  g += T(100, 115, String(a), { size: 20, font: 'Lilita One, sans-serif' }) + T(170, 115, String(both), { size: 20, font: 'Lilita One, sans-serif', fill: '#7b2a7a' }) + T(240, 115, String(b), { size: 20, font: 'Lilita One, sans-serif' });
  if (out !== '') g += T(306, 184, String(out), { size: 16 });
  return svg(`0 0 ${W} ${H}`, g, label, `style="max-width:${W}px"`);
}

const t26 = {
  id: 'p3t26',
  title: 'Two Overlapping Groups',
  intro: 'When some people belong to <b>two</b> groups, adding the two groups counts them <b>twice</b>. Draw two overlapping circles. Then: <b>in at least one group = A + B − both</b>.',
  skills: ['Draw a Venn diagram', 'A + B − both', 'Don\'t forget "neither"'],
  explore: {
    setup: 'Mestre Abílio asks his class of <b>40</b>: "Who likes papaya?" <b>25</b> pupils put up a hand. "Who likes mango?" <b>22</b> pupils put up a hand. Everyone puts up a hand at least once. How many pupils like <b>both</b>?',
    art: () => venn({ A: 'papaya 25', B: 'mango 22', a: '18', both: '7', b: '15', label: 'Two overlapping circles: papaya only 18, both 7, mango only 15' }),
    steps: [
      { who: 'arjun', mood: 'think', text: '25 + 22 = 47. But there are only 40 of us!' },
      { who: 'leo', mood: 'teach', text: 'The pupils who like both put up their hand <b>twice</b>, so they were counted twice. The extra is 47 − 40 = <b>7</b>.' },
      { who: 'chloe', text: 'So 7 like both. Papaya only: 25 − 7 = 18. Mango only: 22 − 7 = 15.' },
      { who: 'leo', mood: 'happy', text: 'Check: 18 + 7 + 15 = 40 ✓. In the overlap go the pupils who are in both groups.' },
    ],
  },
  keys: [
    { title: 'Two circles', text: 'Put "both" in the overlap first, then the "only" parts.' },
    { title: 'At least one', text: 'A + B − both.' },
    { title: 'Both', text: 'A + B − (number in at least one).' },
    { title: 'Neither', text: 'Total − (number in at least one).' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'For Christmas, <b>18</b> pupils sing in the choir and <b>15</b> are in the dance group. <b>6</b> pupils are in both. How many pupils are in at least one of the two groups?',
      art: venn({ A: 'choir 18', B: 'dance 15', both: '6', label: 'Choir and dance circles with 6 in the overlap' }),
      template: '{0}', blanks: [{ answer: 27 }],
      hint: '18 + 15 − 6', solution: ['18 + 15 − 6 = <b>27</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Rosa asks her classmates in Lospalos which languages they speak at home. <b>12</b> speak Tetum but not Fataluku, <b>5</b> speak both, and <b>9</b> speak Fataluku but not Tetum. How many speak Tetum at home altogether?',
      art: venn({ A: 'Tetum', B: 'Fataluku', a: '12', both: '5', b: '9', label: 'A Venn diagram: only Tetum 12, both 5, only Fataluku 9' }),
      template: '{0}', blanks: [{ answer: 17 }],
      hint: 'The Tetum circle includes the overlap.', solution: ['12 + 5 = <b>17</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'In a class of <b>35</b> on Atauro, <b>20</b> pupils can paddle a beiro, <b>18</b> can ride a bicycle, and <b>5</b> can do neither. How many can do both?',
      template: '{0}', blanks: [{ answer: 8 }],
      hint: 'First find how many can do at least one.', solution: ['At least one: 35 − 5 = 30.', 'Both: 20 + 18 − 30 = <b>8</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'There are <b>30</b> families in a hamlet. <b>19</b> families keep goats, <b>14</b> keep pigs and <b>4</b> keep neither. How many families keep goats but <b>no</b> pigs?',
      template: '{0}', blanks: [{ answer: 12 }],
      hint: 'Find "both" first.', solution: ['At least one: 26. Both: 19 + 14 − 26 = 7.', 'Goats only: 19 − 7 = <b>12</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'How many numbers from <b>1 to 30</b> are multiples of 2 <b>or</b> 3 (or both)?',
      template: '{0}', blanks: [{ answer: 20 }],
      hint: 'Multiples of both 2 and 3 are multiples of 6.', solution: ['Multiples of 2: 15. Of 3: 10. Of 6: 5.', '15 + 10 − 5 = <b>20</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A <b>30 cm</b> ruler and a <b>20 cm</b> ruler lie end to end, overlapping. Together they stretch <b>42 cm</b>. How long is the overlap?',
      template: '{0} cm', blanks: [{ answer: 8 }],
      hint: 'The overlap is counted in both rulers.', solution: ['30 + 20 − 42 = <b>8 cm</b>'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'How many numbers from <b>1 to 50</b> are multiples of <b>neither</b> 4 nor 6?',
      template: '{0}', blanks: [{ answer: 34 }],
      hint: 'Numbers that are multiples of both 4 and 6 are multiples of 12.', solution: ['Multiples of 4: 12. Of 6: 8. Of 12: 4. At least one: 12 + 8 − 4 = 16.', 'Neither: 50 − 16 = <b>34</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'In a class of <b>40</b>, <b>28</b> pupils finished the Maths homework and <b>30</b> finished the Tetum homework. What is the <b>smallest</b> number of pupils who could have finished both?',
      template: '{0}', blanks: [{ answer: 18 }],
      hint: 'At most 40 pupils can be in at least one group.', solution: ['Both = 28 + 30 − (at least one), and at least one is at most 40.', 'So both is at least 58 − 40 = <b>18</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'In a class of <b>36</b>, <b>22</b> like football and <b>18</b> like volleyball. The number who like <b>both</b> is <b>twice</b> the number who like <b>neither</b>. How many like both?',
      template: '{0}', blanks: [{ answer: 8 }],
      hint: '22 + 18 − both + neither = 36.', solution: ['40 − both + neither = 36, so both − neither = 4.', 'Both is twice neither, so neither = 4 and both = <b>8</b>.', 'Check: 14 + 8 + 10 + 4 = 36 ✓'] },
  ],
  adult: '<b>Curriculum link:</b> an extra challenge that needs only adding and subtracting. Sorting things into groups and explaining who is counted twice builds the logical reasoning the national curriculum asks for.<br><b>Where the idea comes from:</b> the circles are named after John Venn, an English logician, who made them popular in 1880.<br><b>Common mistakes:</b> forgetting to subtract the overlap; putting the whole group\'s number in the "only" part.<br><b>Tip:</b> lay two big loops of string on the ground so that they overlap, and let the family stand inside: who likes coffee, who likes tea, who likes both?',
};

export default { p3t26: t26 };
