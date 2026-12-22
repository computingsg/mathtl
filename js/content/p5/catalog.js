// Grade 5 course map. The topic list follows the structure of the source workbook (topics only);
// all questions, stories and art in this site are original and set in Timor-Leste.
// Topic ids carry a "p5" prefix so they never clash with the Grade 4 topics (progress is stored by id).
export const PARTS = [
  { id: 'T', tag: 'Timor-Leste', title: 'Woven in Timor-Leste', blurb: 'Work out how much rain a roof can catch.', color: '#00767a' },
  { id: 'A', title: 'Maths Abilities', blurb: 'Grow your number sense, calculation power, spatial sense, logical thinking and modelling skills.', color: '#00767a' },
  { id: 'B', title: 'Maths Methods', blurb: 'Master problem-solving methods: diagrams, supposition, equations, counting principles and worst-case thinking.', color: '#c62338' },
  { id: 'C', title: 'Everyday Maths', blurb: 'Describe data with a few good numbers, choose a fair average and read pie charts.', color: '#7a1f73' },
];
export const UNITS = [
  { id: 'T', part: 'T', kicker: 'Maths from life here', title: 'Water from the Sky', icon: 'star', color: '#00767a',
    topics: [
      { id: 'p5T1', n: 'Life', title: 'Catching the Rain', feature: true },
    ] },
  { id: 1, part: 'A', title: 'Number Sense', icon: 'number', color: '#00767a',
    topics: [
      { id: 'p5t01', n: 1, title: 'Whole Parts and Decimal Parts' },
    ] },
  { id: 2, part: 'A', title: 'Calculation Power', icon: 'calc', color: '#1d6fa5',
    topics: [
      { id: 'p5t02', n: 2, title: 'Factors and Multiples' },
      { id: 'p5t03', n: 3, title: 'Common Factors and Common Multiples' },
      { id: 'p5t04', n: 4, title: 'Prime and Composite Numbers' },
      { id: 'p5t05', n: 5, title: 'Breaking Numbers into Prime Factors' },
      { id: 'p5t06', n: 6, title: 'Divisibility Detective' },
      { id: 'p5t07', n: 7, title: 'Decimal Shortcuts' },
      { id: 'p5t08', n: 8, title: 'Make-Your-Own Operations' },
      { id: 'p5S1', n: 'Story', title: 'Maths Story: Climbing the Cristo Rei Steps', feature: true },
    ] },
  { id: 3, part: 'A', title: 'Seeing Shapes', icon: 'geometry', color: '#7a1f73',
    topics: [
      { id: 'p5t09', n: 9, title: 'Cut and Fill to Find Area' },
      { id: 'p5t10', n: 10, title: 'Same Area, New Shape' },
      { id: 'p5t11', n: 11, title: 'Surface Area Shortcuts' },
      { id: 'p5L1', n: 'Life', title: 'Maths in Life: Packing with the Least Material', feature: true },
    ] },
  { id: 4, part: 'A', title: 'Logical Thinking', icon: 'logic', color: '#c45a00',
    topics: [
      { id: 'p5t12', n: 12, title: 'Spreading the News Fastest' },
      { id: 'p5t13', n: 13, title: 'Winning Strategies' },
      { id: 'p5t14', n: 14, title: 'Number Patterns in Shapes' },
      { id: 'p5L2', n: 'Life', title: 'Maths in Life: Find the Odd One Out', feature: true },
    ] },
  { id: 5, part: 'A', title: 'Maths Modelling', icon: 'model', color: '#c62338',
    topics: [
      { id: 'p5t15', n: 15, title: 'Reading Journey Graphs' },
      { id: 'p5t16', n: 16, title: 'Catching Up' },
    ] },
  { id: 6, part: 'B', title: 'Draw a Diagram', icon: 'bar', color: '#00767a',
    topics: [
      { id: 'p5t17', n: 17, title: 'Drawing Diagrams to Calculate' },
      { id: 'p5S2', n: 'Story', title: 'Maths Story: Sharing the Mangoes', feature: true },
    ] },
  { id: 7, part: 'B', title: 'Make a Supposition', icon: 'suppose', color: '#1d6fa5',
    topics: [
      { id: 'p5t18', n: 18, title: 'Taking the Whole Job as 1' },
      { id: 'p5t19', n: 19, title: 'Grass That Keeps Growing' },
    ] },
  { id: 8, part: 'B', title: 'Use an Equation', icon: 'suppose', color: '#7a1f73',
    topics: [
      { id: 'p5t20', n: 20, title: 'Journey Problems with Equations' },
      { id: 'p5t21', n: 21, title: 'Heads and Legs with Equations' },
      { id: 'p5S3', n: 'Story', title: 'Maths Story: Counting Across the River', feature: true },
    ] },
  { id: 9, part: 'B', title: 'Addition Principle', icon: 'add', color: '#357a2c',
    topics: [
      { id: 'p5t22', n: 22, title: 'Counting Shortest Routes' },
      { id: 'p5t23', n: 23, title: 'Shortest Routes on Tricky Maps' },
    ] },
  { id: 10, part: 'B', title: 'Multiplication Principle', icon: 'mult', color: '#c45a00',
    topics: [{ id: 'p5t24', n: 24, title: 'Colouring Maps' }] },
  { id: 11, part: 'B', title: 'Overlapping Groups', icon: 'venn', color: '#c62338',
    topics: [
      { id: 'p5t25', n: 25, title: 'Overlapping Shapes' },
      { id: 'p5L3', n: 'Life', title: 'Maths in Life: How Many Kinds of Bus Tickets?', feature: true },
    ] },
  { id: 12, part: 'B', title: 'Think About the Worst Case', icon: 'pigeon', color: '#00767a',
    topics: [
      { id: 'p5t26', n: 26, title: 'Planning for the Worst Case' },
      { id: 'p5S4', n: 'Story', title: 'Maths Story: The Pigeonhole Principle at Recess', feature: true },
    ] },
  { id: 13, part: 'B', title: 'Challenge Zone', icon: 'star', color: '#7a1f73',
    topics: [{ id: 'p5CZ', n: '★', title: 'Mixed Challenge Problems', feature: true }] },
  { id: 14, part: 'C', title: 'Data Detective', icon: 'bar', color: '#1d6fa5',
    topics: [
      { id: 'p5t27', n: 27, title: 'Mode, Median, Mean and Range' },
      { id: 'p5t28', n: 28, title: 'Which Average Tells the Truth?' },
      { id: 'p5t29', n: 29, title: 'Reading Pie Charts' },
    ] },
];
