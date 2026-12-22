// Grade 6 course map. The topic list follows the structure of the source workbook (topics only);
// all questions, stories and art in this site are original and set in Timor-Leste.
// Topic ids carry a "p6" prefix so they never clash with Grade 4 or Grade 5 topics (progress is stored by id).
export const PARTS = [
  { id: 'T', tag: 'Timor-Leste', title: 'Woven in Timor-Leste', blurb: 'Use percentages and ratios in a village savings group.', color: '#1d6fa5' },
  { id: 'A', title: 'Maths Abilities', blurb: 'Stretch your number sense, calculation power, spatial sense, logical thinking and modelling skills.', color: '#00767a' },
  { id: 'B', title: 'Maths Methods', blurb: 'Sharpen your methods: name the unknown, write equations and think about the extremes.', color: '#c62338' },
  { id: 'C', title: 'Everyday Maths', blurb: 'Complete pie charts and say how likely something is, with a good reason.', color: '#7a1f73' },
];
export const UNITS = [
  { id: 'T', part: 'T', kicker: 'Maths from life here', title: 'Saving Together', icon: 'star', color: '#1d6fa5',
    topics: [
      { id: 'p6T1', n: 'Life', title: 'The Savings Group', feature: true },
    ] },
  { id: 1, part: 'A', title: 'Number Sense', icon: 'number', color: '#00767a',
    topics: [
      { id: 'p6t01', n: 1, title: 'Numbers Below Zero' },
      { id: 'p6S1', n: 'Story', title: 'Maths Story: The School Quiz Scoreboard', feature: true },
    ] },
  { id: 2, part: 'A', title: 'Calculation Power', icon: 'calc', color: '#1d6fa5',
    topics: [
      { id: 'p6t02', n: 2, title: 'Fraction Shortcuts' },
      { id: 'p6t03', n: 3, title: 'Recurring Decimals to Fractions' },
      { id: 'p6t04', n: 4, title: 'New Operations: Work Backwards' },
      { id: 'p6t05', n: 5, title: 'Simple Inequalities' },
      { id: 'p6t06', n: 6, title: 'Powers' },
      { id: 'p6S2', n: 'Story', title: 'Maths Story: The Knotted Rope and the New House', feature: true },
    ] },
  { id: 3, part: 'A', title: 'Seeing Shapes', icon: 'geometry', color: '#7a1f73',
    topics: [
      { id: 'p6t07', n: 7, title: 'Clever Circle Perimeters I' },
      { id: 'p6t08', n: 8, title: 'Clever Circle Perimeters II' },
      { id: 'p6t09', n: 9, title: 'Clever Circle Areas I' },
      { id: 'p6t10', n: 10, title: 'Clever Circle Areas II' },
      { id: 'p6t11', n: 11, title: 'Surface Area of Cylinders and Cones' },
      { id: 'p6t12', n: 12, title: 'Volume of Cylinders and Cones' },
      { id: 'p6L1', n: 'Life', title: 'Maths in Life: Sprinklers in the Vegetable Garden', feature: true },
    ] },
  { id: 4, part: 'A', title: 'Logical Thinking', icon: 'logic', color: '#c45a00',
    topics: [
      { id: 'p6t13', n: 13, title: 'Arrangements' },
      { id: 'p6t14', n: 14, title: 'Choosing Groups' },
      { id: 'p6L2', n: 'Life', title: 'Maths in Life: Seats at the Family Feast', feature: true },
    ] },
  { id: 5, part: 'A', title: 'Maths Modelling', icon: 'model', color: '#c62338',
    topics: [
      { id: 'p6t15', n: 15, title: 'Clock Hands on the Move' },
      { id: 'p6t16', n: 16, title: 'Work Done Separately, Think Together' },
      { id: 'p6t17', n: 17, title: 'Work Done Together, Think Separately' },
      { id: 'p6t18', n: 18, title: 'Work Problems with Ratios' },
      { id: 'p6S3', n: 'Story', title: 'Maths Story: The Golden Rectangle Poster', feature: true },
    ] },
  { id: 6, part: 'B', title: 'Let a Part Be Unknown', icon: 'suppose', color: '#00767a',
    topics: [
      { id: 'p6t19', n: 19, title: 'Give the Repeated Part a Name' },
      { id: 'p6L3', n: 'Life', title: 'Maths in Life: One Big Cake or Two Small Ones?', feature: true },
    ] },
  { id: 7, part: 'B', title: 'Use an Equation', icon: 'bar', color: '#1d6fa5',
    topics: [
      { id: 'p6t20', n: 20, title: 'Fraction and Percentage Word Problems' },
      { id: 'p6L4', n: 'Life', title: 'Maths in Life: Measuring Volume with Water', feature: true },
    ] },
  { id: 8, part: 'B', title: 'Think About the Extremes', icon: 'pigeon', color: '#357a2c',
    topics: [{ id: 'p6t21', n: 21, title: 'Biggest and Smallest' }] },
  { id: 9, part: 'B', title: 'Challenge Zone', icon: 'star', color: '#7a1f73',
    topics: [{ id: 'p6CZ', n: '★', title: 'Mixed Challenge Problems', feature: true }] },
  { id: 10, part: 'C', title: 'Data and Chance', icon: 'bar', color: '#1d6fa5',
    topics: [
      { id: 'p6t22', n: 22, title: 'Completing Pie Charts' },
      { id: 'p6t23', n: 23, title: 'How Likely, and Why?' },
    ] },
];
