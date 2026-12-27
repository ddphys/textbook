# Step into the Future textbook plan

First project title. See [presentation requirements](vision.md) and [references](references.md).

## Audience and goal

The owner's grade 11 student is preparing for BMSTU's *Step into the Future* Engineering final in physics. **About three months remain** (owner, 2026-12-05).

**2026/27 final** per [ChatGPT](tasks/02-otvet.md#4-финал-202627) and the owner.

- Regulations give January 20–April 15, 2027. Exact date unannounced.
- The academic round combines five subjects but permits taking just one. The student chose physics, so the book covers the full academic round.
- Physics format pending. Use 2025/26 as a guide, five problems worth 4 + 8 + 10 + 12 + 16 = 50 points.
- A diploma also requires the research round (review 15, defense 35 out of 100). Prepare separately.
- Mechanics is fairly strong at EGE level. Kinetic theory, thermodynamics and electrodynamics are harder.

Assume a strong school student familiar with these areas at school and EGE level. Treat the current [physics EGE syllabus](https://fipi.ru/ege/demoversii-specifikacii-kodifikatory) as known. Briefly recall material when needed. Teach everything beyond it from scratch, emphasizing olympiad techniques, unusual models and necessary mathematics.

Provide thorough study, striking interactions throughout and time to explore each problem at leisure. First let students absorb a worked example, revealing and explaining one step at a time. Then offer a similar independent problem. Log each requested hint in that attempt. Never give the entire solution at once.

<a id="тексты-задач"></a>
## Problem texts

All problems found for 2012/13–2025/26 in [`materials/shag-v-budushchee/text/`](../materials/shag-v-budushchee/text/README.md) include an index of 411 entries (276 unique) and verbatim 2025/26 and 2024/25 texts. ChatGPT is transcribing remaining years ([task 04](tasks/04-chatgpt-tekst-let.md)).

BMSTU materials contain [errors](../materials/shag-v-budushchee/text/README.md#найденные-ошибки-официальных-материалов) including an open cycle, incorrect numbers and mixed-up formulas. Check each problem's physics before inclusion (method 9). Official answers can be wrong. Gemini checks independently ([task 05](tasks/05-gemini-fizika-2024-26.md) for 2024–26).

Unique problems by section — mechanics 97, electrodynamics 91, kinetic theory and thermodynamics 53, optics 19, quantum physics 13, other 3.

## Earlier collection

The owner's draft HTML trainer covered Engineering physics, grade 11, 2012–2025. Extracted data in [`materials/shag-v-budushchee/source/`](../materials/shag-v-budushchee/source/README.md) include `problems.json` and 102 images. Keep the 3 MB HTML outside Git.

| Type | Years | Entries (46 total) | Contents |
| --- | --- | --- | --- |
| Text problems | 2022–23, 2023–24, 2024–25, each 2 variants × 5 | 30 | Statement, answer, solution, BMSTU scoring criteria, diagrams and usually numeric checks |
| Complete papers | 2012–2022 | 16 | Scans of papers and BMSTU author solutions, 50 points each |

Of 30 text problems, 12 cover electrodynamics, 8 mechanics, 4 optics, 4 thermodynamics and kinetic theory, 2 quantum physics.

Papers in 2022–26 award 4, 8, 10, 12 and 16 points. The collection's uniform 10 points in 2024–25 was corrected. Original timer 3 h 55 min matches general 2026/27 regulations.

- Transcribe the 16 image-only papers before analyzing ideas. They likely contain more kinetic theory, thermodynamics and electrodynamics.
- Same-year variants pair nearly identical problems with changed numbers. The circuit in 2022–23 variant 1 no. 2 recurs in 2023–24 variant 1 no. 1 (E = 240 V, R = 30 Ω).
- Check BMSTU PDF and olimpiada.ru links in `sourceUrl` and `archiveLinks`.
- The collection lacks 2015–16, 2020–21 and 2025–26 and has partial variants elsewhere. Consult the full index. No 2013–14 tasks found anywhere. Include earlier Engineering specializations Technology and Engineering and Professor Zhukovsky.
- The compiler wrote the 2024–25 solutions. Official solutions and criteria are in `IDPH11.zip` and [2425.md](../materials/shag-v-budushchee/text/2425.md).
- **2024–25 variant 1 no. 3.** At $V_D = 0{,}1$ m³, the adiabat from C gives ≈211 kPa at D, but D→A is labeled isobaric at 200 kPa. The cycle fails to close. The collection takes $T_D$ from the adiabat and obtains $\eta/\eta_К \approx 0{,}30$. Closing the cycle ($V_D \approx 0{,}104$ m³) gives ≈0.32. The official statement contains the error. BMSTU obtained 0.35 by omitting negative work. Include only with a corrected-statement label.

<a id="метод"></a>
## Method

Owner and three-model panel decisions, 2026-12-05 ([plan](plan.md#откуда-эти-решения)).

1. **Complete data first.** [Coverage checked](tasks/02-chatgpt-arhiv.md), [index ready](tasks/03-chatgpt-indeks.md), [remaining transcriptions underway](tasks/04-chatgpt-tekst-let.md).
2. **One spread per transferable idea.** Replace the earlier scenario list with a glossary. A vessel in water or lenses in a medium are scenarios. Techniques include modeling a ring with a tiny gap as a complete ring plus an opposite point charge, using $N = 0$ at separation, and counting only incoming heat in the efficiency denominator.
3. **Closed glossary.** Draft about 25 ideas from problems for owner approval. Annotators choose only listed ideas and propose additions separately. Mark EGE syllabus items as EGE basics without subdividing them.
4. Rank by frequency × points × student weakness, weighting recent years more heavily. Expect kinetic theory, thermodynamics and electrodynamics first.
5. Include a prediction, live model, 3–6 short checked drills, composite problem, olympiad problems where the technique is key, and summary card.
6. **Pair olympiad problems.** Reveal one walkthrough in place by BMSTU scoring steps (e.g. 2 points for this step). Use the other same-year variant independently with escalating, logged hints. Follow the spread with an unfamiliar problem without hints or a topic label to test unaided model selection.
7. **Depth.** A — 15–20 full walkthroughs with traps and live models. B — remaining recent problems with scoring steps, hints and answer checks. C — older scans with statement, answer check and author solution by step.
8. Mark each problem as official (year, variant, number, link) or original.
9. Check official problems against BMSTU answers. For original problems obtain two blind solutions by different models without the key, plus SymPy and numerical modeling. Record every discrepancy. Never silently correct one.

## Stages

See the shared [plan](plan.md) for stages, assignments and order.

## Constraints

- [Desktop only](vision.md#формат).
- Never commit student names, answers or photos.
- Limit scans and images to 300 KB each. Draw our diagrams in SVG or code.
