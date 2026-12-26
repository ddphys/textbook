# Step into the Future transcripts

Olympiad problem text from ChatGPT [task 03](../../../docs/tasks/03-chatgpt-indeks.md) onward. See [the earlier collection](../source/README.md) for source data.

| File | Contents |
| --- | --- |
| [index.md](index.md) | All problems found for 2012/13–2025/26. 411 rows, 276 unique problems. Section, scenario, key technique, availability of answer, solution and criteria, PDF page link |
| [2526.md](2526.md) | 2025/26 variants 1–2. Verbatim statements, official answers and criteria. Repeats in variant 2 list differences only. No detailed BMSTU solutions |
| [2324.md](2324.md) | 2023/24 variants 1–2. Verbatim BMSTU statements, solutions and criteria. Repeats abbreviated |
| [../risunki/](../risunki/README.md) | Original 2023/24–2025/26 PDF crops for checking descriptions and redrawing in SVG |
| [2425.md](2425.md) | 2024/25 variants 1–2. Verbatim statements, official solutions and criteria from `IDPH11.zip`. Repeat 2425-v2-5 lists differences only |

## Reading the files

- ChatGPT transcribed `2526.md`, `2425.md` and `2324.md` verbatim from attached PDFs. It does not transcribe directly from the web. Use the same method for other years ([task 04](../../../docs/tasks/04-chatgpt-tekst-let.md)). Carry Claude's review notes forward when replacing files.
- Rubric scores are totals per level. Never add them together.
- Preserve original errors and flag them in notes. Claude's signed checks record numerical verification on acceptance for 2024–26. For other years, check physics when a problem enters a spread per the [plan](../../../docs/plan.md#проверка-физики).
- BMSTU answers can be wrong. Check the physics before including any official problem in the book ([method](../../../docs/shag-v-budushchee.md#метод), item 9).

<a id="найденные-ошибки-официальных-материалов"></a>
## Errors found in official materials

Owner rule of 2026-12-07. Confirm an error only after independent checks by at least two different models, preferably three (Claude, Gemini and ChatGPT in their strongest modes). Each model first solves from the statement alone, blind to both official answers and our conclusions, then compares. See Gemini's [task 05](../../../docs/tasks/05-otvet.md) for 2024–26 and [task 14](../../../docs/tasks/14-gemini-chatgpt-slepaya-proverka.md) for ChatGPT (2023–26) and Gemini (2023/24). Review in detail when the problem enters a spread.

| Problem | Issue | Claude | Gemini | ChatGPT | Outcome |
| --- | --- | --- | --- | --- | --- |
| [2324-v1-1](2324.md#2324-v1-1-4-балла) | Check the ammeter sum indices against the circuit and the denominator in the source current expression | — | — | — | Editorial note, no votes |
| 2425-v1-3, 2425-v2-3 | Cycle does not close. Efficiency omits negative work. $T_C$ uses an inverted volume ratio | Agrees by calculation | Agrees blind. At $p_D=p_A$, $\eta/\eta_К\approx0{,}32$ | Pending | 2 of 3 |
| 2425-v1-5, 2425-v2-5 | Tabulated $x$ fails the compression equation ($0{,}097$ and $0{,}119$ m instead of $0{,}058$ and $0{,}064$) | Agrees by calculation | Agrees blind. Constant acceleration doubles $H$. Gas work gives $\le4{,}3$ and $5{,}5$ m | Pending | 2 of 3 |
| 2425-v2-4 | Width of the electric field region requires replacing $16qE$ under the radical with $4qb$ | Agrees by calculation | Agrees blind | Pending | 2 of 3 |
| 2425-v1-1 | Friction assigned to $m_2$ although the string passes through $m_1$ | Agrees after checking original diagram | Agrees blind. Acceleration still correct | Pending | 2 of 3 |
| 2425-v1-2, 2425-v2-2 | Rounding $n$ gives $2{,}75$ and $4{,}7$ instead of $2{,}73$ and $4{,}82$ | Agrees, calculated $2{,}733$ and $4{,}822$ | Found blind | Pending | 2 of 3 |
| 2526-v1-1, 2526-v2-1 | Distance to center of mass given in radii but labeled in meters | Agrees by calculation | Agrees blind. Angles $7{,}26^\circ$ and $5{,}20^\circ$ | Pending | 2 of 3 |
| 2526-v1-5, 2526-v2-5 | Paraboloid focal length $g/(2\omega^2)$ replaced with $g/\omega^2$. Correct values $3{,}5$ and $4{,}2$ rad/s instead of $5{,}0$ and $6{,}0$ | Agrees by calculation | Agrees blind | Pending | 2 of 3 |
| 2526-v2-2 | Key ($10{,}083$ A, $R_3=25$ Ω) assumes reversed $E_1$ polarity. The original figure matches variant 1 with all positive terminals up, giving $0{,}661$ A | Agrees by calculation and pixel comparison | Found blind | Pending | 2 of 3 |
| 2526-v1-3, 2526-v2-3 | Disputed. Gemini challenges the official opening model, obtaining $2{,}65$ and $3{,}8$ cm/s instead of $2{,}6$ and $3{,}7$ | Confirmed official numbers on acceptance | Found blind | Pending | Disputed, third vote required |

Gemini matched official results for 2526-v1-2, 2526-v1-4, 2526-v2-4, 2425-v1-4 and 2425-v2-1. No blind solutions yet for 2023/24. See [`2324.md`](2324.md) for Claude's notes on substitution typos, missing $R$ in 2324-v1-4 and the vertical line in the 2324-v2-2 solution circuit.
