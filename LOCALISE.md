# Making the Timor-Leste edition

**TL Maths Thinkers** is a maths-thinking site for Grades 1 to 6 (ensinu báziku, siklu 1 and 2) in Timor-Leste. It opens in
English and has a full **Tetum** version. It grew out of `computingsg/mathsg` (Singapore) by way of `computingsg/mathmy`
(Malaysia). The maths ideas travel; the stories must not read as if they did.

The rule above all others: **local life is the subject of the maths, not a sticker on it.** Swapping "Ali" for "Domingos" and
"satay" for "fish" is not enough. Ask: would a child in Ermera, Atauro, Lospalos or Dili meet this situation, with these
things, at this price? If not, choose a situation where the same numbers really arise: sharing coffee sacks between horses,
giving change on a microlet, planning the stripes of a tais, setting posts for a fish-drying rack, sharing water from a tank,
stacking chairs for a village meeting.

## 1. The cast (drawn in `js/art.js`; the `who:` keys are fixed)
| key | name | who they are | looks |
|---|---|---|---|
| `leo` | **Lenu** | the guide, a young sea turtle from the reefs of Atauro (*lenuk* = turtle). Slow, patient, curious; "slow and sure". Uses "it"/"Lenu". | green, brown shell, tais scarf |
| `aisyah` | **Rosa** (girl) | from Lospalos; her grandmother weaves tais | black bob, yellow headband, red shirt |
| `weiming` | **Nino** (boy) | from Atauro island; a fishing family | short black hair, teal shirt |
| `arjun` | **Tomás** (boy) | from the coffee hills of Ermera | curly black hair, green shirt |
| `chloe` | **Zélia** (girl) | from Dili; her family keeps a kiosk near Comoro market | ponytail, yellow shirt |

Remove every trace of a tiger or lion (roar, stripes, paws, mane) and of a headscarf as part of the cast.

## 2. The English
You may rewrite any story, setting, object, name or sentence. Keep: question ids, question order, option order, `level`, the
maths idea, the answers and the numbers. If a number is silly in Timor-Leste, you may change it, but then change it everywhere
(setup, art, options, blanks, hint, solution, the verify script), check the answer by hand and with the script, and list it in
your report. British spelling (metre, colour, practise as a verb). "Maths", "pupils", "Grade 4".

**Money.** US dollars, with Timor-Leste's own centavo coins. `$2.50`, `25 centavos`. Never "cents".
Coins: 1, 5, 10, 25, 50, 100 and 200 centavos (100 centavos = $1, 200 = $2; 1 centavo is rarely used). Coin pictures: 5 rice, 10
rooster, 25 fishing boat, 50 coffee, 100 Dom Boaventura, 200 buffalo. **There is no 20-centavo coin** and no 50-dollar coin.
Notes are US notes: $1, $2 (rare), $5, $10, $20, $50, $100. Rough prices: microlet ride in Dili 25 centavos (15 for a pupil),
bread roll 10 to 15 centavos, bottle of water 25 to 50, banana fritter 10 to 25, bunch of vegetables 50 centavos to $1, exercise book 50, coffee $1,
plate of rice and fish $1.50 to $3, kilo of rice about $1, chicken $5 to $10, tais $20 to $100. School is free. A pupil has centavos, not $50.

**Places.** Dili (Comoro and Taibesi markets, the Cristo Rei steps, Areia Branca beach, Largo de Lecidere, the port), Atauro (ferry, reefs),
Baucau (old town, pool, beach), Lospalos and Tutuala (tall sacred houses, Jaco island), Viqueque, Lautém, Manatuto (salt, rice), Aileu,
Ainaro and Maubisse (cool hills, Mount Ramelau/Tatamailau), Ermera and Letefoho (coffee), Liquiçá, Maliana in Bobonaro (rice), Suai in Covalima,
Same in Manufahi, Oecusse (enclave, reached by ferry or plane). There are 14 municipalities.
**There are no trains, no underground, no tower blocks of flats, no escalators to speak of, few lifts, no snow, no theme parks.** Instead: microlet (small
minibus with a route number, 1 to 13 in Dili; tap a coin on the rail to stop), biskota (big bus to the districts), anguna (open truck with
benches), motorbike, Timor pony carrying coffee or water, ferry (Dili to Atauro or Oecusse), beiro (outrigger canoe), convoys of
trucks over the Comoro bridge. Homes: a house with a yard, a stilt house, a two-storey school, a family compound. Tall things: a church tower, a lighthouse, a coconut palm, a three-storey office.
Weather: wet season about December to April, dry season May to November; rivers that are dry stones, then flood; cool nights in the hills.

**Everyday things.** Food: rice, maize (batar), batar da'an (maize, mung beans, pumpkin), cassava, sweet potato, taro, katupa (rice in palm-leaf
parcels), grilled fish on sticks, ikan sabuko, budu (tomato relish), vegetables, papaya, mango, banana, coconut, tamarind, bread rolls, banana
fritters, koto beans, coffee, honey, peanuts, salt. Avoid Malaysian and Singaporean food. Work: growing rice with buffaloes, picking and drying
coffee, weaving tais, fishing, drying fish, making salt, kiosks and market heaps, collecting water, carpentry, a women's savings group. School: a full
class on benches, the school meal (merenda eskolár), cleaning and garden groups, flag-raising on Monday, uniforms, sports afternoon,
school year January to December. Play: football, volleyball, marbles, skipping, hopscotch, spinning tops, kites, swimming, singing, dancing tebe-tebe in a line.
Animals: buffalo, pony, goat, pig, chicken, dog, cuscus, monkeys, geckos, dolphins, turtles, reef fish.

**Days.** 20 May (Restoration of Independence), 30 August (Popular Consultation), 28 November (Proclamation of Independence), 2 November (All
Souls, families visit graves), Christmas (nativity scenes in every neighbourhood), Easter, New Year, First Communion, a cousin's wedding,
the coffee harvest (about May to September), blessing of a rebuilt sacred house. Most people are Catholic; there are Protestants, Muslims (Idul
Fitri) and Buddhists too. Neither preach nor joke about any faith.

**Names.** João, Domingos, Abílio, Mariano, Natalino, Zito, Amaro, Joanico, Juvinal, Edio, Mau, Loi; Maria, Filomena, Olinda, Celeste, Agostinha, Delfina,
Joaninha, Anita, Manuela, Bui, Lurdes, Ermelinda; also Amina, Mr Lay. Titles: Mestre Abílio, Mestra Filomena (teachers), Tiu / Tia (uncle, aunt),
Avó (grandparent), Maun / Mana (older brother, sister). Keep the person's gender so pronouns still fit, or fix the pronouns.

**Values, shown and not preached:** working together (serbisu hamutuk), sharing what there is, care for elders, sitting on the mat to talk a problem out
(nahe biti), *tara bandu* (a community's agreed rest for a reef or forest), saving, looking after water.

**Take care.**
- No occupation, war, martial-arts groups, gangs, cockfights, gambling, alcohol, tobacco. No pity: nobody here is a poor child to be helped.
- A sacred house (uma lulik) is respected: count its posts or look at its shape from outside; no games in it, no prices on it. The crocodile is "Avó lafaek", an ancestor: never a monster or a joke.
- Do not invent facts, records, statistics, rules of traditional games, or the meaning of a tais motif. Made-up class data is fine if it is clearly a class's own data.
- No real brands and no living people.

**Adult notes (`adult`).** Start with "Curriculum link:". We have the law on the national basic curriculum (Decree-Law 4/2015, changed by 4/2018), which asks
for logical reasoning, problem-solving and abstract thinking in siklu 1 and for pupils who question, form hypotheses and solve harder problems by the end of siklu 2,
but **not** the ministry's year-by-year maths programme. So never claim "in the Grade 3 programme". Say what the page needs first and what it builds, e.g.
"Curriculum link: number and calculation; builds the reasoning the national curriculum asks for in siklu 1", or "Extra challenge: goes beyond what most Grade 6 classes do". Keep the
common-mistakes part and the tip, with things a family has at home (stones, maize grains, beans, coins, string). No KSSR, KBAT, KP2027, Malaysia, Ministry of Education Malaysia. "model bar" → "bar model".

**Drawings (`art`).** Change what they show as well as the words. Ready-made in `js/art.js`: `umaLulik(x,y,s)`, `microlet(x,y,s,{color,route})`, `beiro(x,y,s,color)`, `palm(x,y,s)`, `coffee(x,y,s,n)`,
`tais(x,y,w,h)`, `tree`, `cloud`, `kid(key,{…})`, `leo({…})`, `table`, `balance`, `cup`, `bottle`. (Origins: bottom left on the ground; `palm` and `tree` bottom middle; `tais` top left; kids stand about 115 below their origin.)
`hdb` (block of flats), `mrt` (train), `kopi`, `kayaToast`, `prata`, `KUEH`, `kuehBox` are left over: **stop using them** and draw something that fits (a plain rounded shape is fine: a rice cake, a bread roll, a banana fritter).
The colours are the site's: #1d1a2b ink, #0b8f8c reef, #f0523d coral, #ffb81c marigold, #5ab14a leaf, #3fa7d6 sky, #b54ac4 orchid, #d7263d tais red. Fonts in SVG: 'Lilita One' (numbers, short labels), 'Atkinson Hyperlegible' (words).
A drawing must match its question exactly: count what you draw. Update its `aria-label` text. Don't add `img`; pictures are added later.

**Topic titles** must stay the same as in the level's `catalog.js`, which is already localised. If a better title is needed, set it in the unit file and say so in your report.

## 3. The Tetum
For each unit file, after the English is final:
```
node tools/i18n/extract.mjs js/content/p1/unit1.js > /tmp/p1-unit1.en.json       # the strings
node tools/i18n/labels.mjs  js/content/p1/unit1.js > /tmp/p1-unit1.labels.json   # words inside drawings, # = any number
```
Write `i18n/tet/p1-unit1.json` (same keys, Tetum values) and `i18n/tet/labels/p1-unit1.json` (same keys, Tetum values; as many # as in the key, in the same left-to-right order
of the numbers). Grade 4 units are `p4-unit1.json` and so on (`js/content/unit1.js`). Labels must be short, because they sit in drawings. Leave names (Rosa) as they are.
Then `node tools/i18n/build.mjs --check i18n/tet/p1-unit1.json` and fix every MARKUP MISMATCH, UNKNOWN KEY and MISSING; look at each NUMBERS DIFFER.

**Write it yourself, sentence by sentence.** No word-for-word substitution, no script that pastes phrases together, no string left in English, no summary in place of a sentence.
Read the English, understand the maths, then say it the way a kind Timorese teacher would say it aloud in Tetun Prasa (the Tetum of Dili and of schools). Short sentences. If a sentence gets
long, make two. A child who reads only the Tetum must be able to solve the question, with exactly the same meaning: watch *more than / times as many / at least / at most / each / left*.

Spelling: the official orthography (INL, Decree 1/2004): ne'e, ne'ebé, di'ak, ki'ik, la'ós, sa'e, fó, ha'u, ita, boot, haat, neen, too → **to'o**, hosi, bainhira, tanba, maibé, kuandu → **se** or **bainhira**, ñ and ll (not nh, lh), k not c/qu, s not ç,
Portuguese loans respelled with their accent: matemátika, númeru, triángulu, solusaun. Use a straight apostrophe `'`.
Speak to the child as **ita** (or simply an order without a pronoun: "Sura fatin mamuk sira."). Characters may say "ó" to each other.
Natural patterns:
- The number follows the thing: `lilin 12`, `labarik na'in 5` (people take *na'in*), `loron 3`. Money, units and symbols stay: `$2.50`, `25 centavos` → `sentavu 25`, `12 cm`, `3 kg`.
- How many: `Haas hira mak hela?` / `Labarik na'in hira …?` How much money: `Folin hira?` / `Osan hira?`
- Compare: `boot liu`, `ki'ik liu`, `Rosa aas liu Nino`, `barak liu hotu` (the most), `hanesan ho`, `la hanesan`.
- 5 more than: `Nino iha berlinde barak liu Rosa: diferensa 5.` or `Nino nian liu Rosa nian ho 5.` Fewer: `menus … ho 5`.
- 3 times as many: `Tomás nian hanesan Nino nian dala 3.` Twice: `dala rua`.
- each: `ida-idak` (`Raga ida-idak iha haas 6.`); every day: `loron-loron`; altogether: `hamutuk`; left over: `restu` / `mak hela`.
- at least: `la menus hosi 5` / `pelumenus 5`; at most: `la liu 5`; exactly: `loos 5`; between: `entre … no …`.
- If …: `Se …, …`. Then: `Depois …`, `Entaun …`. So: `Nune'e …`. Because: `tanba`. Without: `la uza` / `la ho`.
- Commands: `Hili`, `Hakerek`, `Sura`, `Buka`, `Kompara`, `Dezeña`, `Hanoin lai`. Don't: `Labele …` / `Keta …`.
- Past `ona` / `tiha ona`; ongoing `hela`; future `sei`; not yet `seidauk`; not `la`; is not `la'ós`.

Glossary. Use exactly these. Schools do maths with Portuguese-based words, so do we; explain a hard one the first time on a page with plain Tetum.
| English | Tetum | English | Tetum |
|---|---|---|---|
| number, digit | númeru, díjitu | odd / even | ímpar / pár |
| ones, tens, hundreds, thousands | unidade, dezena, sentena, millár | place value | valór pozisionál |
| add; sum; total | soma / aumenta; soma; totál | subtract; difference | hasai (subtrai); diferensa |
| multiply; times; product | multiplika; dala; produtu | divide; quotient; remainder | fahe; kosiente; restu |
| equals | hanesan ho | number sentence | kálkulu / hakerek-matemátika → use **kálkulu** |
| fraction; numerator; denominator | frasaun; numeradór; denominadór | half; quarter; third | metade; kuartu ida; tersu ida |
| improper fraction; mixed number | frasaun imprópria; númeru mistu | simplest form | forma simples liu |
| decimal; decimal point | númeru desimál; pontu desimál | recurring decimal | desimál repetidu |
| percent | porsentu | ratio; proportion | razaun; proporsaun |
| factor; multiple | fatór; múltiplu | prime; composite | primu; kompostu |
| common factor; HCF | fatór komún; fatór komún boot liu (FKB) | LCM | múltiplu komún ki'ik liu (MKK) |
| power; square of | poténsia; kuadradu hosi | negative number | númeru negativu |
| unknown; equation; expression | valór ne'ebé seidauk hatene; ekuasaun; espresaun | inequality | inekuasaun |
| bracket | parénteze | operation | operasaun |
| square; rectangle | kuadradu; retángulu | triangle; circle | triángulu; sírkulu |
| parallelogram; trapezium | paralelogramu; trapéziu | polygon | polígonu |
| cube; cuboid | kubu; kaixa retangulár (paralelepípedu) | cylinder; cone; sphere; pyramid | silindru; kone; esfera; pirámide |
| point; line; line segment | pontu; liña; segmentu | side; corner (vertex); edge; face | ladu; kantu (vértise); aresta; fase |
| angle; right angle | ángulu; ángulu retu | parallel; perpendicular | paralelu; perpendikulár |
| perimeter; area; surface area; volume | perímetru; área; área superfísie; volume | radius; diameter; circumference | raiu; diámetru; sirkunferénsia |
| symmetry; mirror line | simetria; liña simetria | tessellation | mozaiku |
| length; width; height; depth | naruk (komprimentu); luan (largura); aas (altura); klean | mass / weight; capacity | todan (pezu); kapasidade |
| long, short; tall; heavy, light | naruk, badak; aas; todan, kmaan | far, near; fast, slow | dook, besik; lailais, neineik |
| distance; speed; time | distánsia; velosidade; tempu | hour, minute, second; o'clock | oras, minutu, segundu; tuku |
| day, week, month, year | loron, semana, fulan, tinan | before; after; between | molok; depois; entre |
| left; right; top; bottom | karuk; loos (liman-loos); leten; kraik | first, second, third, last | dahuluk, daruak, datoluk, ikus |
| row; column | liña → **fila**; koluna | group, set; pair | grupu; pár → **parella** |
| pattern; sequence; term | padraun; sekuénsia; termu | rule | regra |
| table; chart / graph | tabela; gráfiku | bar chart; pie chart; line graph; pictograph | gráfiku barra; gráfiku sirkulár; gráfiku liña; piktograma |
| tally; data; scale; key | marka sura; dadus; eskala; xave | average (mean); mode; median; range | média; moda; mediana; amplitude |
| chance; likely; certain; impossible | probabilidade; bele akontese liu; serteza; imposível | estimate; round | estima; arredonda |
| bar model; unit; part | modelu barra; unidade; parte | Venn diagram; overlap | diagrama Venn; parte ne'ebé kona malu |
| working backwards | hala'o hosi ikus ba oin | supposition ("suppose all are …") | supozisaun ("Imajina hotu-hotu …") |
| guess and check | koko no verifika | worst case | kazu aat liu hotu |
| pigeonhole principle | prinsípiu pombu no ninia uma | way (to do / arrange) | dalan |
| question; answer; hint; step; check | pergunta; resposta; pista; pasu; verifika | problem | problema |
| true / false; correct / wrong | loos / la loos; loos / sala | example; reason; proof | ezemplu; razaun; prova |
| Grade 4; pupil; teacher | Klase 4; alunu; mestre / mestra | puzzle; story; game | kebra-kabesa; istória; jogu |

Things: haas mango, hudi banana, nuu coconut, aidila papaya, batar maize, foos (uncooked) / etu (cooked) rice, ikan fish, manu chicken, karau buffalo, kuda horse, bibi goat, fahi pig, lenuk turtle, paun bread, dosi cake, bee water, kafé
coffee, masin salt, bani-been honey, raga basket, saku sack, kaixa box, botir bottle, kopu glass, bikan plate, livru book, kadernu exercise book, lapis pencil, berlinde marble, bola ball, tali string, ai-hun tree,
ai-funan flower, fatuk stone, uma house, eskola, merkadu, kios, igreja, dalan road, ponte bridge, mota river, tasi sea, tasi-ibun beach, foho mountain, ró boat, beiro, mikrolete, kamioneta truck, bis bus, motór, bisikleta, karreta car.
If a word is missing here, use the word a Dili teacher would use and list it in your report. Do not invent Tetum words.

A `kind: 'text'` answer is a word the child types. If it is an English word, let the JS answer accept the Tetum too: `answer: ['left', 'karuk']`.

## 4. Before you report
- `node tests.mjs` prints `0 problems`, and the verify script(s) of your units pass (update them where you changed numbers; an unchanged BAD line is not acceptable).
- `node tools/i18n/build.mjs --check …` is clean for each of your files; every label of your units has Tetum.
- `grep -niE "malaysia|singapore|kssr|kbat|kp2027|ringgit|\bsen\b|rm[0-9]|cents\b|rimau|tiger|tudung|kuih|satay|roti|prata|kopi|mamak|pasar|kampung|merdeka|raya|gawai|deepavali|ang pau|\bflats?\b|lrt|mrt|\btrain|cikgu|encik|puan |hafiz|siti|nurul|mei ling|hdb|kueh|durian|laksa" <your files>` shows nothing you cannot defend.
- Look at your drawings: `node tools/sheet.mjs js/content/p1/unit1.js /tmp/p1-unit1.png` draws every `art` of a unit on one sheet; open the picture and fix overlaps, clipped text and wrong counts.
- Read your Tetum once more from the top as a child would. Fix anything stiff, ambiguous or wrong.
- Don't touch other units, the catalogs, `js/*.js`, `css`, or git.

## Marking and saved progress (December 2026)
- `js/marking.js` decides what is wrong with an answer and holds every feedback sentence (`SAY`, in English; the Tetum is in `js/i18n.js`). `js/units.js` holds the units. `js/store.js` holds what counts as solved alone, solved with help, or solution opened. Ported from mathsg, commit 137bb56.
- A bare number, or the unit the box asks for, is accepted. Any other unit gets a nudge and does not use up a try. Money too: `50 centavos` is not accepted in a `$` box.
- The unit is read from the template: after the box in English (`{0} minutes`), before it in Tetum (`minutu {0}`), and after it for symbols (`{0} cm`). If it is not printed next to the box, set `unit: 'years'` on the blank. `node tests.mjs` fails when English and Tetum disagree.
- After changing `app.js`, `engine.js`, `store.js`, `marking.js`, `units.js`, `i18n.js` or `style.css`, change the `?v=` date in **every** import of them and in `index.html`.
- **After adding, moving or renaming a topic, a question id or a topic picture:** run `node tools/summary.mjs`. The site first loads only `js/content/summary.js` (topic ids, question ids, pictures) and fetches a topic's own unit file when a pupil opens it (`js/content/load.js`). `tests.mjs` fails while the summary is out of date. The local words are built the same way, one file per topic, in `js/i18n/tet/topics/`.

## Lesson pages: section links and graph tables (December 2026)
- `js/lesson.js` draws the strip that stays in view (example, Remember, current question). They are buttons, because the router uses the part after `#`.
- `bars` and `pie` (`js/content/chart.js`) and `graph` (`js/content/p5/unit5.js`) add "Read this graph as a table" (`js/content/datatable.js`). It holds only what the graph shows: a bar between two lines of the scale is described that way, and a chart with a missing or wrong scale gets no table.
- A chart inside a prompt is part of the translated string, so its table has to be in the Tetum string in `i18n/tet/` too.
- Check 320, 360 and 390 px. Nothing should be wider than the screen.
