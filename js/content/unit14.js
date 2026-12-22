// Unit 14 · Reading Data — original content for Timor-Leste.
// Pictographs and bar charts (build, read, solve problems), then judging whether a graph is fair.
// Rainfall in t27: monthly averages for Dili from weather-atlas.com, rounded to the nearest 10 mm. All other data are made up as a class's or stall's own counts.
import { bars, pictograph, grid } from './chart.js';

const RAINBACK = [['Sep', 10], ['Oct', 10], ['Nov', 60], ['Dec', 140]];
const HALF = '<span class="half" style="background:#3b88c3" role="img" aria-label="half a circle"></span>';
const RAIN = bars([['Apr', 100], ['May', 70], ['Jun', 60], ['Jul', 20]], { max: 120, step: 20, title: 'Rain in Dili (mm)', label: 'Bar chart of rain in Dili in millimetres. April 100, May halfway between 60 and 80, June 60, July 20.' });
const BREAD = pictograph([['Friday', '🥖🥖🥖🥖'], ['Saturday', '🥖🥖🥖🥖🥖🥖'], ['Sunday', '🥖🥖🥖🥖🥖']], '🥖 = 20 bread rolls');
const TREES = bars([['4A', 60], ['4B', 90], ['4C', 40]], { max: 100, step: 20, title: 'Mangroves planted', label: 'Bar chart of young mangroves planted. The 4A bar reaches 60. The 4B bar stops halfway between 80 and 100. The 4C bar reaches 40.' });
const BOTTLES = bars([['Mon', 30], ['Tue', 45], ['Wed', 20], ['Thu', null]], { max: 50, step: 10, title: 'Bottles picked up', label: 'Bar chart of plastic bottles picked up. Monday 30, Tuesday halfway between 40 and 50, Wednesday 20, Thursday unknown.' });
const BADSCALE = bars([['Delfina', 10], ['Edio', 20], ['Anita', 30]], { max: 40, step: 10, title: 'Skipping jumps', ticks: [0, 10, 20, 40, 50], label: 'Bar chart with the scale marked 0, 10, 20, 40, 50 at equal gaps.' });

// ---------- t27 · Pictographs and bar charts ----------
const t27 = {
  id: 't27',
  title: 'Pictographs and Bar Charts',
  intro: 'A list of numbers is hard to compare. A <b>pictograph</b> or a <b>bar chart</b> turns the numbers into a picture, so you can see the most and the least at once. The secret is to read the <b>key</b> or the <b>scale</b> first.',
  skills: ['Read a key and a scale', 'Read between the lines', 'Compare and find totals'],
  explore: {
    setup: `Rosa and Tomás help to plant maize in the school garden in Dili. Young maize needs wet ground. Mestra Filomena gives them this table and asks, "When does the rain come back?" It shows about how much rain falls in Dili in each month, rounded to the nearest 10 mm.${grid(['Month', 'Rain (mm)'], ['September', 10], ['October', 10], ['November', 60], ['December', 140])}`,
    steps: [
      { who: 'arjun', mood: 'think', text: 'Rain in <b>millimetres</b>? I see: if a tin with straight sides stands in the rain all month, 60 mm of rain fills it 60 mm deep. But I want everyone to see the answer quickly.' },
      { who: 'aisyah', text: `Let me draw a pictograph. One 🔵 stands for <b>20 mm</b>, so half a circle stands for 10 mm. I will write the half as ${HALF}.${pictograph([['September', HALF], ['October', HALF], ['November', '🔵🔵🔵'], ['December', '🔵🔵🔵🔵🔵🔵🔵']], `🔵 = 20 mm of rain, ${HALF} = 10 mm`)}` },
      { who: 'leo', mood: 'teach', text: `Good! Now try a <b>bar chart</b>. Draw a scale with <b>equal steps</b>, starting at 0. Then make each bar as tall as its number. The bars have the same width and equal gaps.${bars(RAINBACK, { max: 140, step: 20, title: 'Rain in Dili (mm)', label: 'Bar chart of rain in Dili in millimetres. September 10, October 10, November 60, December 140.' })}` },
      { who: 'arjun', text: 'The October bar stops <b>halfway</b> between 0 and 20. That is 10 mm!' },
      { who: 'aisyah', mood: 'happy', text: 'December is the tallest bar. It has 140 − 10 = <b>130 mm</b> more rain than October. The rain comes back in November. So we get the ground ready in October!' },
      { who: 'leo', mood: 'teach', text: 'A chart needs a <b>title</b>, <b>names</b> under the bars and <b>numbers</b> on the scale. Then anyone can read it.' },
    ],
  },
  keys: [
    { title: 'Key first', text: 'In a pictograph, one picture can mean 10, 20 or 100. Multiply!' },
    { title: 'Scale next', text: 'In a bar chart, find what one step is worth before you read a bar.' },
    { title: 'Between the lines', text: 'Halfway between 80 and 100 is 90.' },
    { title: 'A good chart', text: 'It has a title, names, and a scale with equal steps.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: `The dry season is coming. This chart shows about how much rain falls in Dili in each month, rounded to the nearest 10 mm. About how much rain falls in <b>June</b>?${RAIN}`, template: '{0} mm', blanks: [{ answer: 60 }],
      hint: 'Find the top of the June bar. Then look left at the scale.', solution: ['The top of the June bar is level with 60.', 'About <b>60</b> mm of rain falls in June.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: `About how much <b>more</b> rain falls in April than in July?${RAIN}`, template: '{0} mm', blanks: [{ answer: 80 }],
      hint: 'Read both bars first. Then subtract.', solution: ['April has about 100 mm of rain. July has about 20 mm.', '100 − 20 = <b>80</b> mm more.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: `Tiu Zito bakes bread rolls in Baucau. He draws a pictograph of the rolls he sold. How many rolls did he sell on <b>Saturday</b>?${BREAD}`, template: '{0} rolls', blanks: [{ answer: 120 }],
      hint: 'Read the key. One picture is 20 rolls.', solution: ['There are 6 pictures for Saturday.', '6 × 20 = <b>120</b> rolls.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: `How many rolls did Tiu Zito sell on all <b>three days</b>?${BREAD}`, template: '{0} rolls', blanks: [{ answer: 300 }],
      hint: 'Count all the pictures first. Multiply only once.', solution: ['4 + 6 + 5 = 15 pictures.', '15 × 20 = <b>300</b> rolls.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'On Monday Tiu Zito sells <b>80</b> rolls. In his pictograph, 🥖 = 20 bread rolls. How many pictures should he draw for Monday?', template: '{0} pictures', blanks: [{ answer: 4 }],
      hint: 'How many groups of 20 are in 80?', solution: ['80 ÷ 20 = 4.', 'He draws <b>4</b> pictures.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: `Three Grade 4 classes in Liquiçá plant young mangrove trees along the shore. How many did class <b>4B</b> plant?${TREES}`, template: '{0} trees', blanks: [{ answer: 90 }],
      hint: 'The bar stops halfway between two lines. What number is halfway?', solution: ['The bar stops halfway between 80 and 100.', 'Halfway is <b>90</b> trees.'] },
    { id: 'g', level: 2, type: 'mcq', think: 'error', prompt: `Three friends count their jumps with a skipping rope. Juvinal draws this bar chart for them. What is wrong with it?${BADSCALE}`, options: ['The bars have different heights.', 'The steps on the scale are not equal.', 'There is no title.'], answer: 1,
      hint: 'Read the scale from the bottom: 0, 10, 20, … What should come next?', solution: ['The scale goes 0, 10, 20 and then jumps to 40.', '<b>The steps on the scale are not equal</b>, so nobody can trust the number for Anita\'s bar.'] },
    { id: 'h', level: 3, type: 'blanks', think: 'data', prompt: `A class cleans the beach near its school in Suai. The pupils pick up <b>120</b> plastic bottles in four days, but Thursday's bar is missing. How many bottles did they pick up on <b>Thursday</b>?${BOTTLES}`, template: '{0} bottles', blanks: [{ answer: 25 }],
      hint: 'Tuesday\'s bar is halfway between 40 and 50. Add the three days you know.', solution: ['30 + 45 + 20 = 95 bottles in three days.', '120 − 95 = <b>25</b> bottles on Thursday.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A football tournament in Maliana lasts three days. <b>150</b>, <b>200</b> and <b>350</b> people come to watch. Celeste wants to draw this in a pictograph with only <b>whole</b> pictures and as <b>few pictures</b> as possible. How many people should one picture stand for?', template: '{0} people', blanks: [{ answer: 50 }],
      hint: 'You need the biggest number that divides 150, 200 and 350 exactly.', solution: ['100 divides 200 but not 150 or 350. 50 divides all three numbers.', 'One picture stands for <b>50</b> people. She draws 3, 4 and 7 pictures.'] },
  ],
  adult: '<b>Curriculum link:</b> data handling; needs multiplying and dividing by tens, and builds the logical reasoning and problem-solving the national curriculum asks for in siklu 1. Questions h and i are an extra challenge. The rain figures are averages for Dili from weather-atlas.com, rounded to the nearest 10 mm; real years differ, and so do other places. The other figures are made up for practice.<br><b>Common mistakes:</b> counting pictures without reading the key; reading a bar at the nearest line instead of between lines.<br><b>Tip:</b> put one maize grain in a jar for each rainy day. At the end of each week, count the grains together and draw one bar for the week.',
};

// ---------- t28 · Don't be tricked by a graph ----------
const COCO_CUT = bars([['Lurdes', 90], ['Amaro', 100]], { from: 80, max: 105, step: 5, title: 'Coconuts sold', label: 'Bar chart with a scale that starts at 80. Tia Lurdes 90, Tiu Amaro 100.' });
const COCO_FULL = bars([['Lurdes', 90], ['Amaro', 100]], { max: 120, step: 20, title: 'Coconuts sold', label: 'Bar chart with a scale that starts at 0. Tia Lurdes 90, Tiu Amaro 100.' });
const POINTS_CUT = bars([['Turtles', 60], ['Dolphins', 70]], { from: 50, max: 75, step: 5, title: 'Points', label: 'Bar chart with a scale that starts at 50. Turtles 60, Dolphins 70.' });
const VOTES_CUT = bars([['Beach', 120], ['Hills', 140]], { from: 100, max: 150, step: 10, title: 'Votes', label: 'Bar chart with a scale that starts at 100. Beach 120, Hills 140.' });
const NOSCALE = bars([['Mango', 30], ['Papaya', 45], ['Banana', 20]], { max: 50, step: 10, title: 'Favourite fruit', scale: false, label: 'Bar chart of favourite fruit with no numbers on the scale.' });
const LIBRARY = bars([['Mon', 20], ['Tue', 35], ['Wed', 30], ['Thu', 10]], { max: 40, step: 5, title: 'Books borrowed', label: 'Bar chart of books borrowed. Monday 20, Tuesday 35, Wednesday 30, Thursday 10.' });
const t28 = {
  id: 't28',
  title: 'Don\'t Be Tricked by a Graph',
  intro: 'Graphs on posters, on TV and on the phone can be true and still <b>trick your eyes</b>. A data detective always asks: Where does the scale <b>start</b>? What does one picture <b>mean</b>? <b>Who</b> was asked?',
  skills: ['Check where the scale starts', 'Compare keys', 'Ask who was counted'],
  explore: {
    setup: `Two stalls by the sea in Dili sell young coconuts to drink. Zélia sees a poster at one of them: "This week Tiu Amaro sold <b>twice as many</b> coconuts as Tia Lurdes!" Under it is a bar chart. Is the poster right?${COCO_CUT}`,
    steps: [
      { who: 'chloe', mood: 'think', text: 'Tiu Amaro\'s bar <b>is</b> twice as tall. So it must be true… or is it?' },
      { who: 'leo', mood: 'teach', text: 'Do not trust the height yet. Read the <b>scale</b>. Where does it start?' },
      { who: 'chloe', text: 'It starts at <b>80</b>, not 0! Tia Lurdes sold 90 coconuts and Tiu Amaro sold 100.' },
      { who: 'weiming', text: '100 − 90 = 10. Tiu Amaro sold only <b>10 coconuts</b> more. Twice as many as 90 is 180!' },
      { who: 'leo', mood: 'teach', text: `Here is the same data with a scale that starts at <b>0</b>. Now the bars tell the true story.${COCO_FULL}` },
      { who: 'chloe', mood: 'happy', text: 'The numbers were right, but the picture tricked me. Next time I will read the scale first!' },
    ],
  },
  keys: [
    { title: 'Start at 0', text: 'Bar heights can be compared fairly only if the scale starts at 0.' },
    { title: 'Check the key', text: 'More pictures does not always mean more things.' },
    { title: 'Who was asked?', text: 'Asking only fans of something gives an unfair answer.' },
    { title: 'Use the numbers', text: 'Subtract the real numbers. Do not trust the picture alone.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: `On sports afternoon, the pupils play in two teams. The Dolphins bar looks twice as tall as the Turtles bar. How many <b>more points</b> do the Dolphins really have?${POINTS_CUT}`, template: '{0} points', blanks: [{ answer: 10 }],
      hint: 'Read the two numbers from the scale. Then subtract.', solution: ['The Dolphins have 70 points. The Turtles have 60 points.', '70 − 60 = <b>10</b> points more.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: `Mestre Abílio wants to draw the chart again so that the bar heights are <b>fair to compare</b>. At what number should the scale start?${POINTS_CUT}`, template: '{0}', blanks: [{ answer: 0 }],
      hint: 'A team with no points should have no bar at all.', solution: ['The height of a bar shows the whole number only if we count from nothing.', 'The scale should start at <b>0</b>.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: `A class votes for its favourite fruit. What is missing from this chart?${NOSCALE}`, options: ['a title', 'names under the bars', 'numbers on the scale'], answer: 2,
      hint: 'Can you tell how many pupils chose papaya?', solution: ['The chart has a title and names, but we cannot tell how many.', 'The <b>numbers on the scale</b> are missing.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: `Two groups dig up sweet potatoes in the school garden in Aileu. Which group digs up <b>more</b>?${pictograph([['Group A', '🍠🍠🍠🍠🍠']], '🍠 = 10 sweet potatoes')}${pictograph([['Group B', '🍠🍠🍠']], '🍠 = 20 sweet potatoes')}`, options: ['Group A', 'Group B', 'They dig up the same number.'], answer: 1,
      hint: 'The two keys are different. Work out each group.', solution: ['Group A: 5 × 10 = 50 sweet potatoes. Group B: 3 × 20 = 60 sweet potatoes.', '<b>Group B</b> digs up more, even with fewer pictures.'] },
    { id: 'e', level: 2, type: 'mcq', think: 'error', prompt: 'A stall sells banana fritters. The seller asks 10 people <b>waiting to buy at the stall</b>, "Do you like our banana fritters?" 9 say yes. The stall writes, "Nearly everyone in town loves our banana fritters!" What is the problem?', options: ['9 out of 10 is a small part.', 'Only people who already buy at the stall were asked.', 'Banana fritters cannot be counted.'], answer: 1,
      hint: 'Who is waiting at the stall? Would people who dislike banana fritters be there?', solution: ['People waiting at the stall already want a banana fritter. The rest of the town was not asked.', '<b>Only people who already buy at the stall were asked.</b>'] },
    { id: 'f', level: 2, type: 'mcq', think: 'data', prompt: `Look at the chart from a school library in Lospalos. Which sentences are <b>true</b>?${LIBRARY}`, options: ['Tuesday was the busiest day.', 'Wednesday had 3 times as many books as Thursday.', 'Monday had half as many books as Tuesday.', 'Altogether, 95 books were borrowed.'], answer: [0, 1, 3],
      hint: 'Write down the four numbers first. Then test each sentence.', solution: ['The numbers are 20, 35, 30 and 10.', '35 is the most. 3 × 10 = 30. 20 + 35 + 30 + 10 = 95. These three are true.', 'Half of 35 is 17.5, not 20, so the Monday sentence is false.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: `Pupils vote for a school trip: to the beach or to the hills. In this chart, the Hills bar is <b>how many times</b> as tall as the Beach bar? How many <b>more votes</b> do the hills really have?${VOTES_CUT}`, template: '{0} times as tall, {1} more votes', blanks: [{ answer: 2 }, { answer: 20 }],
      hint: 'Count the steps in each bar. Then read the numbers on the scale.', solution: ['The Beach bar is 2 steps tall and the Hills bar is 4 steps tall, so it looks <b>2</b> times as tall.', '140 − 120 = <b>20</b> more votes.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Manuela draws the votes for the school trip (Beach <b>120</b>, Hills <b>140</b>) on squared paper. Her scale starts at <b>0</b> and one square is <b>20 votes</b>. How many squares tall is each bar?', template: 'Beach: {0} squares<br>Hills: {1} squares', blanks: [{ answer: 6 }, { answer: 7 }],
      hint: 'How many groups of 20 are in 120?', solution: ['120 ÷ 20 = <b>6</b> squares. 140 ÷ 20 = <b>7</b> squares.', 'Now the bars look nearly the same, and that is fair.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Classes win points for keeping their classroom clean. The bar chart of the points has a scale that starts at <b>40</b>. The bar for class 4C shows <b>50</b> points. The bar for class 4A looks <b>3 times as tall</b>. How many points does 4A have?', template: '{0} points', blanks: [{ answer: 70 }],
      hint: 'The 4C bar is only 50 − 40 = 10 points tall.', solution: ['The 4C bar is 10 points tall, so the 4A bar is 3 × 10 = 30 points tall.', 'It starts at 40: 40 + 30 = <b>70</b> points, not 150.'] },
  ],
  adult: '<b>Curriculum link:</b> needs reading bar charts and pictographs. Extra challenge: judging whether a graph is fair goes beyond what most Grade 4 classes do, and it teaches pupils to question what they see.<br><b>Common mistakes:</b> comparing bar heights when the scale does not start at 0; counting pictures when two keys are different.<br><b>Tip:</b> build two towers of 9 and 10 stones. Hide the lowest 8 stones of each with a cloth, and ask which tower looks twice as tall. Then take the cloth away.',
};

export default { t27, t28 };
