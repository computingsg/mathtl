// P1 Unit 9 · Work Backwards — original content, set in Timor-Leste.
// Topic: undoing number sentences (start from the end, undo each step).
import { flow } from '../p2/unit9.js';

// ---------- t25 · Undoing number sentences ----------
const t25 = {
  id: 'p1t25',
  title: 'Undoing Number Sentences',
  intro: 'Sometimes we know the <b>end</b> of a story, but not the start. Then we go <b>backwards</b>. Start with the last step. Undo it. <b>−</b> undoes <b>+</b>. <b>+</b> undoes <b>−</b>. At the end, go forwards and check.',
  skills: ['Start at the end', '+ undoes −, − undoes +', 'Check forwards'],
  explore: {
    setup: 'Nino and Rosa are on the ferry to Atauro. They play a number game. Nino says, "I think of a number. I <b>add 5</b>. Then I <b>take away 3</b>. I get <b>10</b>." What is Nino\'s number?',
    art: () => flow([['+ 5', '− 5'], ['− 3', '+ 3']], 10, { label: 'Flow chart: a number, add 5, take away 3, gives 10; undo by adding 3 then taking away 5' }),
    steps: [
      { who: 'weiming', mood: 'think', text: 'Can you guess it? Try 6: 6 + 5 = 11, and 11 − 3 = 8. No, it is not 6.' },
      { who: 'leo', mood: 'teach', text: 'Start at the <b>end</b>, with 10. The last step was "take away 3". Undo it: <b>add 3</b>. 10 + 3 = 13.' },
      { who: 'aisyah', text: 'Before that, he added 5. Undo it: <b>take away 5</b>. 13 − 5 = <b>8</b>.' },
      { who: 'leo', mood: 'teach', text: 'Now go forwards and check: 8 + 5 = 13, and 13 − 3 = 10 ✓. The number is <b>8</b>.' },
      { who: 'weiming', mood: 'happy', text: 'Yes, 8! It is like going home on the same road, but backwards.' },
    ],
  },
  keys: [
    { title: 'Start at the end', text: 'Start with the number you know.' },
    { title: 'Undo', text: 'Change + to −. Change − to +.' },
    { title: 'Last step first', text: 'Undo the last step. Then undo the step before it.' },
    { title: 'Check', text: 'Take your answer and go forwards.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Find the missing number.', template: '{0} + 4 = 11', blanks: [{ answer: 7 }],
      hint: 'Undo + 4. Start with 11 and take away 4.', solution: ['11 − 4 = <b>7</b>. Check: 7 + 4 = 11 ✓.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Find the missing number.', template: '{0} − 6 = 9', blanks: [{ answer: 15 }],
      hint: 'Undo − 6. Start with 9 and add 6.', solution: ['9 + 6 = <b>15</b>. Check: 15 − 6 = 9 ✓.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Zélia picks mandarins in Maubisse. She gives <b>5</b> to her cousins. Now she has <b>8</b> left. How many did she have at first?',
      template: '{0} mandarins', blanks: [{ answer: 13 }], hint: 'Her cousins give the 5 back. How many are there then?', solution: ['8 + 5 = <b>13</b> mandarins.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Tomás thinks of a number. He adds <b>3</b>. Then he takes away <b>2</b>. He gets <b>9</b>. What is his number?',
      art: flow([['+ 3', '− 3'], ['− 2', '+ 2']], 9), template: '{0}', blanks: [{ answer: 8 }],
      hint: 'First undo − 2. Then undo + 3.', solution: ['9 + 2 = 11. 11 − 3 = <b>8</b>.', 'Check: 8 + 3 = 11, 11 − 2 = 9 ✓.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A biskota goes from Dili to Baucau. In Manatuto, <b>4</b> people get off. Then <b>6</b> people get on. Now there are <b>15</b> people on the bus. How many were there at first?',
      template: '{0} people', blanks: [{ answer: 13 }], hint: 'Go backwards. First the 6 people get off. Then the 4 people get back on.', solution: ['15 − 6 = 9. 9 + 4 = <b>13</b>.', 'Check: 13 − 4 = 9, 9 + 6 = 15 ✓.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Rosa thinks of a number. She adds <b>7</b>. Then she takes away <b>3</b>. She gets <b>12</b>. What is her number?',
      template: '{0}', blanks: [{ answer: 8 }], hint: 'Start with 12. Undo − 3 first. Then undo + 7.', solution: ['12 + 3 = 15. 15 − 7 = <b>8</b>.', 'Check: 8 + 7 = 15, 15 − 3 = 12 ✓.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Nino thinks of a number. He adds <b>5</b>. He adds <b>5</b> again. Then he takes away <b>4</b>. He gets <b>14</b>. What is his number?',
      art: flow([['+ 5', '− 5'], ['+ 5', '− 5'], ['− 4', '+ 4']], 14), template: '{0}', blanks: [{ answer: 8 }],
      hint: 'Start with 14. Add 4. Then take away 5, two times.', solution: ['14 + 4 = 18. 18 − 5 = 13. 13 − 5 = <b>8</b>.', 'Check: 8 + 5 + 5 − 4 = 14 ✓.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'The kiosk of Zélia\'s family has some bread rolls. The baker brings <b>6</b> more. Then Zélia sells <b>9</b>. Then the baker brings <b>2</b> more. Now there are <b>10</b>. How many bread rolls were there at first?',
      template: '{0} bread rolls', blanks: [{ answer: 11 }], hint: 'Start with 10. Undo the last step first.', solution: ['Undo the 2 more: 10 − 2 = 8.', 'Undo the 9 sold: 8 + 9 = 17.', 'Undo the 6 more: 17 − 6 = 11.', 'There were <b>11</b> bread rolls. Check: 11 + 6 − 9 + 2 = 10 ✓.'] },
  ],
  adult: '<b>Curriculum link:</b> number and calculation; seeing that + and − undo each other builds the logical reasoning asked for in siklu 1. A child needs adding and taking away up to 20. Stories with two or three steps are an extra challenge.<br><b>Common mistakes:</b> undoing the first step first; forgetting to change + to −.<br><b>Tip:</b> play it with stones in a closed hand: "I add 3, I take away 2, now there are 9. How many were there at first?" Draw arrows forwards on top and backwards underneath.',
};

export default { p1t25: t25 };
