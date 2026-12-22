# TL Maths Thinkers · Grade 1 to Grade 6

Free, interactive maths-thinking practice for children in Timor-Leste, in **English** with a **Tetum** switch (EN | TET) on every page.

**Live site:** https://computing.sg/mathtl/ (once GitHub Pages is turned on for this repository)

- **Let's Explore** (Mai Esplora): a worked story, one step at a time
- **Remember** (Hanoin Hetan): the key ideas in a few sentences
- **Practise** (Pratika): questions from ★ to ★★★, checked at once, with a hint after a wrong first try and a worked solution after a second
- **Stars**: kept only in the child's browser (`mathtl:v1`)

The maths comes from life in Timor-Leste: change on a microlet, coffee in the hills of Ermera, the ferry to Atauro, the stripes of a tais, rain on a
school roof, a village savings group. Lenu the sea turtle leads the way with Rosa (Lospalos), Nino (Atauro), Tomás (Ermera) and Zélia (Dili).

## Please check
- **The Tetum was translated by AI and has not been checked by a native speaker.** The words we chose, and the ones we doubt, are in
  [docs/TETUM-MATHS-WORDS.md](docs/TETUM-MATHS-WORDS.md).
- **The grade of each page is our judgement.** We found the curriculum law (Decree-Law 4/2015) but not the ministry's year-by-year maths programme.
  See [docs/CURRICULUM.md](docs/CURRICULUM.md).
- Portuguese is the other official language and is used more in the higher grades. The site has no Portuguese version; the Tetum uses
  Portuguese-based maths words so that it helps in those lessons too.

## Contents
| Grade | Route | Pages | Questions |
|---|---|---|---|
| Grade 1 | `#/p1` | 41 | 340 |
| Grade 2 | `#/p2` | 35 | 313 |
| Grade 3 | `#/p3` | 36 | 322 |
| Grade 4 | `#/p4` | 39 | 345 |
| Grade 5 | `#/p5` | 38 | 334 |
| Grade 6 | `#/p6` | 32 | 287 |

Every grade opens with "Woven in Timor-Leste" (`js/content/woven.js`), pages written for this site. The other pages were rewritten from the original.

## How it is made
A plain static site with no build step, except for the Tetum files.

```
python3 -m http.server      # then open http://localhost:8000
node tests.mjs              # checks every answer key with the site's own checker
node tools/i18n/build.mjs   # i18n/tet/*.json → js/i18n/tet/p1.json … p6.json
node tools/i18n/labels.mjs  # words inside the drawings → js/i18n/tet/labels.json
node tools/i18n/test.mjs    # is every string translated and up to date?
for f in tools/verify/*.py tools/verify/p*/*.py; do python3 $f | tail -1; done   # recomputes every answer independently
node tools/sheet.mjs js/content/p1/unit1.js /tmp/sheet.png                       # all drawings of one unit on a sheet
```

- **Lessons:** `js/content/unitN.js` (Grade 4) and `js/content/p1/` … `p6/`. Each folder has a `catalog.js`.
- **Tetum:** each entry is stored with a hash of its English. If you change the English, the Tetum for that line goes stale and the English shows
  until `i18n/tet/` is updated and built again.
- **Rules** for names, money, places, respect and wording: [LOCALISE.md](LOCALISE.md).

### Look
Cut paper on a tais loom: dark ink, a few loud colours, hard edges, solid shadows, one woven band per grade (the `--lv` and `--tais` variables in
`css/style.css`). Fonts: Lilita One and Lexend. Lenu and the maths drawings are code (`js/art.js`), so counts are always right. The woven
patterns are invented here and are not copied from any community's tais. The pictures in `img/` are AI-generated with Canva in one style: "bold cut-paper collage, flat paper shapes
without outlines, paper grain, small drop shadows". Give a replaced picture a **new file name**, because browsers keep the old one for hours.

## Credits and licence
Adapted from [SG Maths Thinkers](https://github.com/computingsg/mathsg) by ComputingSG, by way of its Malaysian edition. The order of topics follows
the contents list of a maths-thinking workbook; no text or pictures from it are used.

Code: MIT. Content and pictures: CC BY-NC-SA 4.0, © ComputingSG.
