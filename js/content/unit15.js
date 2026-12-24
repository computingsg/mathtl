// Unit 15 · Smart Money — original content for Timor-Leste.
// Saving and spending records, small budgets, needs and wants, the price of one, ways to pay, other countries' money.
// Money is US dollars with Timor-Leste's centavo coins. Prices and exchange rates are made up; every rate is introduced with "Suppose".
import { grid } from './chart.js';

// ---------- t29 · My money plan ----------
const t29 = {
  id: 't29',
  title: 'My Money Plan',
  intro: 'A <b>budget</b> is a plan for your money: how much comes in, how much goes out and how much you save. Write it down, and a big wish becomes a few small steps. Remember: <b>100 centavos = $1</b>.',
  skills: ['Keep a money record', 'Plan savings for a goal', 'Put needs before wants'],
  explore: {
    setup: 'Nino wants a football of his own to play with on the beach on Atauro. It costs <b>$6</b>. He gets <b>150 centavos</b> pocket money every week and spends <b>100 centavos</b> on snacks. How many weeks must he save?',
    steps: [
      { who: 'weiming', mood: 'think', text: '$6 is 600 centavos. That is so much. I will never have it!' },
      { who: 'leo', mood: 'teach', text: `Make a plan. Write what comes <b>in</b> and what goes <b>out</b> each week. What is left is your <b>saving</b>.${grid(['Each week', 'centavos'], ['money in', 150], ['money out', 100], ['saving', 50])}` },
      { who: 'weiming', text: 'I can save 50 centavos a week. 600 ÷ 50 = <b>12 weeks</b>. Slow, but I can do it!' },
      { who: 'aisyah', text: 'Your grandmother also gave you $2 at Christmas. If you save that first, you need only $6 − $2 = $4 more.' },
      { who: 'weiming', mood: 'happy', text: '$4 is 400 centavos, and 400 ÷ 50 = <b>8 weeks</b>. I will put the $2 in my savings tin today!' },
      { who: 'leo', mood: 'teach', text: 'Keep a record every week. If you spend more one week, you will see it at once and can change your plan. Slow and sure!' },
    ],
  },
  keys: [
    { title: 'Saving', text: 'Saving = money in − money out.' },
    { title: 'How long?', text: 'Weeks needed = goal ÷ saving each week.' },
    { title: 'Needs first', text: 'Pay for what you need, save a little, then think about wants.' },
    { title: 'Write it down', text: 'A record shows where your money goes.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Olinda gets <b>$2</b> pocket money a week. She spends <b>140 centavos</b>. How much can she save each week?', template: '{0} centavos', blanks: [{ answer: 60 }],
      hint: 'Saving = money in − money out. First change $2 to centavos.', solution: ['$2 = 200 centavos, and 200 − 140 = 60.', 'She saves <b>60 centavos</b> a week.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Mariano saves <b>90 centavos</b> every week. He wants a box of coloured pencils that costs <b>$4.50</b>. How many weeks must he save?', template: '{0} weeks', blanks: [{ answer: 5 }],
      hint: '$4.50 is 450 centavos. How many groups of 90 are in 450?', solution: ['450 ÷ 90 = 5.', 'He must save for <b>5</b> weeks.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Why is it useful to write down what you spend?', options: ['The money grows by itself.', 'You can see where your money goes and plan better.', 'The kiosk gives you a lower price.'], answer: 1,
      hint: 'Think about what Nino does with his record.', solution: ['A record does not change prices or make money grow.', '<b>You can see where your money goes and plan better.</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: `This is Tomás's record for one week. How much came in? How much went out? How much is left?${grid(['Item', 'In (centavos)', 'Out (centavos)'], ['pocket money', 150, ''], ['papayas sold from our garden', 100, ''], ['snacks', '', 90], ['3 microlet rides', '', 45])}`, template: 'in: {0} centavos<br>out: {1} centavos<br>left: {2} centavos', blanks: [{ answer: 250 }, { answer: 135 }, { answer: 115 }],
      hint: 'Add each column on its own. Then subtract.', solution: ['In: 150 + 100 = <b>250</b> centavos. Out: 90 + 45 = <b>135</b> centavos.', 'Left: 250 − 135 = <b>115</b> centavos.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'Zélia has <b>$3</b>. This week she <b>needs</b> an exercise book and a pen for 80 centavos, and $1.20 for the microlet to school. She also <b>wants</b> a bag of marbles for $1.50. She pays for the needs first. Can she buy the marbles too?', options: ['Yes, with 50 centavos left.', 'Yes, with nothing left.', 'No, she needs 50 centavos more.'], answer: 2,
      hint: 'How much is left after the exercise book, the pen and the microlet?', solution: ['80 centavos + $1.20 = $2, and $3 − $2 = $1 left.', 'The marbles cost $1.50, and $1.50 − $1 = 50 centavos. <b>No, she needs 50 centavos more.</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Tia Delfina plans <b>$50</b> for Christmas: <b>$22</b> for food, <b>$18</b> for the children\'s clothes, and the rest for bus tickets to visit the grandparents in Baucau. How much is for the bus tickets?', template: '${0}', blanks: [{ answer: 10 }],
      hint: 'Add food and clothes. Take the total away from $50.', solution: ['22 + 18 = 40.', '50 − 40 = <b>$10</b> for the bus tickets.'] },
    { id: 'g', level: 2, type: 'blanks', think: 'error', prompt: `Joanico made a mistake in the last line of his record. What should the last balance be?${grid(['What happened', '$', 'Balance ($)'], ['start', '', '4.00'], ['birthday gift', '+1.50', '5.50'], ['class outing', '−2.20', '3.30'], ['snacks', '−0.80', '3.00'])}`, template: '${0}', blanks: [{ answer: 2.5 }],
      hint: 'The balance is the money he has after each line. Start from the line before: $3.30. What happens next?', solution: ['4.00 + 1.50 = 5.50 ✓ and 5.50 − 2.20 = 3.30 ✓.', '3.30 − 0.80 = <b>$2.50</b>, not $3.00.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Rosa wants to save <b>$9</b> in <b>6 weeks</b> for a class trip to the beach at Tutuala. She gets <b>$2.50</b> a week. What is the <b>most</b> she can spend each week?', template: '${0}', blanks: [{ answer: 1 }],
      hint: 'First find how much she must save each week. $9 is 900 centavos.', solution: ['She must save 900 ÷ 6 = 150 centavos a week. That is $1.50.', '2.50 − 1.50 = <b>$1</b> is the most she can spend.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Edio has <b>180 centavos</b> in his savings tin and saves <b>40 centavos</b> a week. Maria has <b>60 centavos</b> and saves <b>70 centavos</b> a week. After how many weeks do they have the <b>same amount</b>?', template: '{0} weeks', blanks: [{ answer: 4 }],
      hint: 'How much more does Edio have now? How much of that gap does Maria close each week?', solution: ['The gap is 180 − 60 = 120 centavos. Maria closes 70 − 40 = 30 centavos of it each week.', '120 ÷ 30 = <b>4</b> weeks. Check: 180 + 160 = 340 and 60 + 280 = 340 ✓.'] },
  ],
  adult: '<b>Curriculum link:</b> number and money; needs adding, subtracting and dividing, and changing between dollars and centavos. It builds the problem-solving the national curriculum asks for in siklu 1. Questions h and i are an extra challenge. Amounts are made up for practice.<br><b>Common mistakes:</b> dividing the goal by the pocket money instead of by the saving; forgetting money already saved; mixing dollars and centavos in one calculation.<br><b>Tip:</b> for two weeks, write down together what comes in and what goes out, even if it is only a few coins. If your child gets no pocket money, use the money for one market trip.',
};

// ---------- t30 · Smart spending ----------
const t30 = {
  id: 't30',
  title: 'Smart Spending',
  intro: 'A smart buyer asks three questions. What does <b>one</b> cost? Do I <b>need</b> that many? What do I <b>really pay</b> in the end?',
  skills: ['Find the price of one', 'Round a total to 5 centavos', 'Know ways to pay'],
  explore: {
    setup: 'Zélia helps at her family\'s kiosk. The kiosk sells rice in two sizes. A <b>small bag of 2 kg costs $2.40</b>. A <b>big bag of 5 kg costs $5.00</b>. Which is the better buy?',
    steps: [
      { who: 'chloe', mood: 'think', text: '$2.40 is less than $5.00. So the small bag is cheaper?' },
      { who: 'leo', mood: 'teach', text: 'You pay less, but you also get less. Find the price of <b>one kilogram</b> in each bag.' },
      { who: 'chloe', text: 'Small bag: 2.40 ÷ 2 = <b>$1.20</b> for each kilogram. Big bag: 5.00 ÷ 5 = <b>$1.00</b> for each kilogram. The big bag is cheaper for each kilogram!' },
      { who: 'leo', mood: 'teach', text: 'Now the second question. How much rice do you <b>need</b>?' },
      { who: 'chloe', text: 'A family that cooks rice every day will finish the big bag. But for one picnic, 2 kg is enough. Then the big bag costs 5.00 − 2.40 = <b>$2.60</b> more, for rice they do not need today.' },
      { who: 'chloe', mood: 'happy', text: 'So the big bag is smart for the family, and the small bag is smart for the picnic. Cheaper for each kilogram is good only if we use it all!' },
    ],
  },
  keys: [
    { title: 'Price of one', text: 'Total price ÷ number of items. Then compare.' },
    { title: 'Need it?', text: 'A cheap price is a waste if you do not use the extra.' },
    { title: 'Round to 5 centavos', text: 'The 1 centavo coin is rarely used. So on this page, suppose a shop rounds a cash total to the nearest 5 centavos.' },
    { title: 'Count everything', text: 'If you ride to the market, add the fare before you compare.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Tiu Natalino sells a heap of <b>4 mangoes for $1</b>. What is the price of one mango?', template: '{0} centavos', blanks: [{ answer: 25 }],
      hint: '$1 is 100 centavos. Share it equally among 4 mangoes.', solution: ['100 ÷ 4 = 25.', 'One mango costs <b>25 centavos</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Some people keep money on their phone and pay with it. Mana Celeste has <b>$50</b> on her phone. She pays <b>$12.30</b> for food and <b>$8.70</b> for medicine. How much is left?', template: '${0}', blanks: [{ answer: 29 }],
      hint: 'Add the two payments. The centavos make a whole dollar.', solution: ['12.30 + 8.70 = 21.00.', '50 − 21 = <b>$29</b>.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'With which way to pay do you <b>buy now and pay the bank later</b>?', options: ['cash', 'debit card', 'credit card'], answer: 2,
      hint: 'A debit card takes money from your own bank account straight away.', solution: ['Cash and a debit card use money you already have.', 'With a <b>credit card</b>, you borrow from the bank and must pay it back on time.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'Which is cheaper <b>for each bottle</b> of water: <b>6 bottles for $1.50</b> or <b>4 bottles for $1.20</b>?', options: ['6 bottles for $1.50', '4 bottles for $1.20', 'They are the same.'], answer: 0,
      hint: 'Change the dollars to centavos. Then find the price of one bottle in each pack.', solution: ['150 ÷ 6 = 25 centavos. 120 ÷ 4 = 30 centavos.', '<b>6 bottles for $1.50</b> is cheaper for each bottle.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Suppose a shop rounds a cash total to the <b>nearest 5 centavos</b>. How much cash do you pay for a bill of <b>$7.43</b>? And for a bill of <b>$12.61</b>?', template: '$7.43 → ${0}<br>$12.61 → ${1}', blanks: [{ answer: 7.45 }, { answer: 12.6 }],
      hint: 'Is 43 centavos nearer to 40 centavos or 45 centavos? Is 61 centavos nearer to 60 centavos or 65 centavos?', solution: ['43 is nearer to 45, so you pay <b>$7.45</b>.', '61 is nearer to 60, so you pay <b>$12.60</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Bui buys <b>3 drawing books</b> at <b>$1.35</b> each. She pays with a <b>$5</b> note. How much change does she get?', template: '${0}', blanks: [{ answer: 0.95 }],
      hint: 'Find the cost of 3 drawing books first.', solution: ['3 × 1.35 = $4.05.', '5.00 − 4.05 = <b>$0.95</b>. That is 95 centavos.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'A school bag costs <b>$6.75</b> at a kiosk near Domingos\'s house. At the market the price is <b>$8</b>, and the seller takes <b>$1.50 off</b>. But the microlet to the market and back costs <b>50 centavos</b>. What is the total if he goes to the market? How much does he <b>save</b> by buying at the kiosk?', template: 'market: ${0} (dollars)<br>save: {1} centavos', blanks: [{ answer: 7 }, { answer: 25 }],
      hint: 'Take $1.50 away from the price. Then add the microlet fare. The second box asks for centavos: $1 = 100 centavos.', solution: ['8 − 1.50 = 6.50, and 6.50 + 0.50 = <b>$7</b>.', '7.00 − 6.75 = 0.25. He saves $0.25 at the kiosk.', '$1 = 100 centavos, so $0.25 and <b>25 centavos</b> are the same money.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A stall says, "Buy 2 banana fritters, get 1 free!" One fritter costs <b>20 centavos</b>. Agostinha takes <b>9</b> fritters for her friends. How much does she pay?', template: '${0}', blanks: [{ answer: 1.2 }],
      hint: 'In every group of 3 fritters, she pays for 2.', solution: ['9 fritters make 3 groups of 3. She pays for 3 × 2 = 6 fritters.', '6 × 20 = 120 centavos. That is <b>$1.20</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Two friends each have a bill of <b>$2.42</b>. Suppose the shop rounds a cash total to the nearest 5 centavos. How much do they pay altogether if they pay <b>one by one</b>? How much if they pay the two bills <b>together</b> as one total?', template: 'one by one: ${0}<br>together: ${1}', blanks: [{ answer: 4.8 }, { answer: 4.85 }],
      hint: 'Round only when someone pays. $2.42 is rounded to $2.40.', solution: ['One by one: 2.40 + 2.40 = <b>$4.80</b>.', 'Together: 2.42 + 2.42 = 4.84, which is rounded up to <b>$4.85</b>.', 'One by one, each bill goes down 2 centavos. That is 4 centavos less. Together, the total goes up 1 centavo. 4 + 1 = 5, so the difference is 5 centavos!'] },
  ],
  adult: '<b>Curriculum link:</b> number and money; needs dollars and centavos as decimals, and dividing a price. It builds the reasoning the national curriculum asks for in siklu 1. Questions 8 and 9 are an extra challenge. Prices are made up, and rounding a total to 5 centavos is a rule for this page only: a real shop may do something else.<br><b>Common mistakes:</b> comparing total prices when the packs are different sizes; forgetting the fare.<br><b>Ask:</b> in question 7, why are $0.25 and 25 centavos the same saving? In question 9, which total was rounded down, which was rounded up, and why is the difference 5 centavos?<br><b>Tip:</b> at the kiosk or market, choose two sizes of the same thing, such as rice, soap or salt, and find which is cheaper for each unit.',
};

// ---------- t31 · Money around the world ----------
const t31 = {
  id: 't31',
  title: 'Money Around the World',
  intro: 'A country\'s money is called its <b>currency</b>. In Timor-Leste we use <b>US dollars</b> ($) and our own <b>centavo</b> coins. Our neighbours use other money. When we visit them, we <b>exchange</b> dollars, and the <b>rate</b> tells us how much we get. Real rates change every day, so the rates here are invented for practice: "Suppose …".',
  skills: ['Know our neighbours\' money', 'Change dollars to other money', 'Change it back to compare'],
  explore: {
    setup: 'Tomás\'s family is taking the bus to visit relatives in Atambua, across the border in Indonesia. People there use <b>rupiah</b>. Suppose <b>$1 = 15,000 rupiah</b>. Tomás has <b>$5</b> of his own savings. How many rupiah will he get?',
    steps: [
      { who: 'arjun', text: 'Each dollar becomes 15,000 rupiah. So I <b>multiply</b>: 5 × 15,000 = <b>75,000 rupiah</b>. I am rich!' },
      { who: 'leo', mood: 'teach', text: 'The number is bigger, but the <b>value is the same</b>. 75,000 rupiah is worth just as much as your $5.' },
      { who: 'arjun', mood: 'think', text: 'Suppose a plate of noodles there costs 30,000 rupiah. Is that expensive?' },
      { who: 'leo', mood: 'teach', text: 'Change it back to dollars. Every 15,000 rupiah is $1, so <b>divide</b> by 15,000.' },
      { who: 'arjun', text: '30,000 ÷ 15,000 = 2. The noodles cost <b>$2</b>. Now I can compare that with the price at home!' },
      { who: 'arjun', mood: 'happy', text: 'To get rupiah, I multiply. To go back to dollars, I divide. Now I can compare any price.' },
    ],
  },
  keys: [
    { title: 'Dollars to rupiah', text: 'Suppose $1 = 15,000 rupiah: multiply by 15,000.' },
    { title: 'Rupiah to dollars', text: 'Suppose $1 = 15,000 rupiah: divide by 15,000.' },
    { title: 'Bigger number?', text: 'A bigger number does not mean more value. Compare in the same currency.' },
    { title: 'Rates change', text: 'Real rates change every day. Check before you travel.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Which currency is used in <b>Indonesia</b>, our nearest neighbour?', options: ['yen', 'rupiah', 'euro', 'pound'], answer: 1,
      hint: 'The yen is from Japan. The euro is used in Portugal.', solution: ['Japan uses the yen, Portugal uses the euro and the United Kingdom uses the pound.', 'Indonesia uses the <b>rupiah</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Suppose <b>$1 = 15,000 rupiah</b>. How many rupiah do you get for <b>$4</b>?', template: '{0} rupiah', blanks: [{ answer: 60000 }],
      hint: 'Each dollar gives 15,000 rupiah. Work out 4 × 15 thousands.', solution: ['4 × 15 = 60, so 4 × 15,000 = 60,000.', 'You get <b>60,000</b> rupiah.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Australia uses the Australian dollar (<b>A$</b>). Suppose <b>A$1 = 70 centavos</b> of our money. A book in Darwin costs <b>A$5</b>. How much is that in our money?', template: '${0}', blanks: [{ answer: 3.5 }],
      hint: 'Every Australian dollar is worth 70 centavos. Find 5 times 70 centavos.', solution: ['5 × 70 = 350 centavos.', 'The book costs <b>$3.50</b> in our money.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Suppose <b>$1 = 15,000 rupiah</b>. In a market in Kupang, a woven basket costs <b>90,000 rupiah</b>. How much is that in dollars?', template: '${0}', blanks: [{ answer: 6 }],
      hint: 'How many groups of 15,000 are in 90,000? Think of 90 ÷ 15.', solution: ['90,000 ÷ 15,000 = 6.', 'The basket costs <b>$6</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Zélia\'s aunt flies from Dili to Darwin. Suppose <b>A$1 = 70 centavos</b> of our money. How many Australian dollars does she get for <b>$14</b>?', template: 'A${0}', blanks: [{ answer: 20 }],
      hint: 'She pays 70 centavos for each Australian dollar. $14 is 1,400 centavos.', solution: ['1,400 ÷ 70 = 20.', 'She gets <b>A$20</b>.'] },
    { id: 'f', level: 2, type: 'mcq', think: 'error', prompt: 'Juvinal says, "A$20 is worth more than $15, because 20 is more than 15." Suppose <b>A$1 = 70 centavos</b> of our money. Which is true?', options: ['A$20 is worth more.', '$15 is worth more.', 'They are worth the same.'], answer: 1,
      hint: 'Change A$20 into our money first.', solution: ['20 × 70 = 1,400 centavos, so A$20 is the same as $14.', '$15 is more than $14, so <b>$15 is worth more</b>.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'The same T-shirt costs <b>60,000 rupiah</b> in Atambua and <b>$6</b> in Maliana. Suppose <b>$1 = 15,000 rupiah</b>. What is the Atambua price in dollars? How much cheaper is it?', template: 'price: ${0}<br>cheaper by: ${1}', blanks: [{ answer: 4 }, { answer: 2 }],
      hint: 'Change rupiah to dollars by dividing by 15,000.', solution: ['60,000 ÷ 15,000 = <b>$4</b>.', '6 − 4 = <b>$2</b> cheaper.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Suppose the rate last month was <b>$1 = 15,000 rupiah</b>, and today it is <b>$1 = 16,000 rupiah</b>. Tia Manuela changes <b>$20</b> today. How many <b>more</b> rupiah does she get than last month?', template: '{0} rupiah', blanks: [{ answer: 20000 }],
      hint: 'How many more rupiah does she get for each dollar?', solution: ['She gets 16,000 − 15,000 = 1,000 more rupiah for each dollar.', '20 × 1,000 = <b>20,000</b> more rupiah. Check: 320,000 − 300,000 = 20,000 ✓.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Abílio changes <b>$10</b> into rupiah. Suppose <b>$1 = 15,000 rupiah</b>. He spends <b>105,000 rupiah</b>. At home he changes the rest back at the <b>same rate</b>. How much does he get in dollars?', template: '${0}', blanks: [{ answer: 3 }],
      hint: 'How many rupiah did he have at first? How many are left?', solution: ['10 × 15,000 = 150,000 rupiah. 150,000 − 105,000 = 45,000 rupiah left.', '45,000 ÷ 15,000 = <b>$3</b>. Another way: he spent 105,000 ÷ 15,000 = $7, and 10 − 7 = 3.'] },
  ],
  adult: '<b>Curriculum link:</b> number and money; needs multiplying and dividing with thousands. It builds the problem-solving the national curriculum asks for in siklu 1. Questions h and i are an extra challenge. The rates and prices are invented and are <b>not</b> today\'s. Money changers also buy and sell at two different rates, so in real life you lose a little each time.<br><b>Common mistakes:</b> multiplying when you should divide; thinking a bigger number means more value; losing a zero in the thousands.<br><b>Tip:</b> find out today\'s real rate together and work out the price of your child\'s favourite snack in rupiah.',
};

export default { t29, t30, t31 };
