# Task 05 — Independent physics review for 2024–26

Use a fresh Gemini (Neon) chat with its strongest reasoning and code execution. Official BMSTU solutions contain [errors](../../materials/shag-v-budushchee/text/README.md#найденные-ошибки-официальных-материалов), some identified only by Claude and others only by ChatGPT. Require a second independent check before including a problem.

Send two messages in the same chat.

| Message | Attach | Gemini's task |
| --- | --- | --- |
| 1 | `shag-usloviya-2024-26.md` | Solve 20 problems blind from statements alone |
| 2 | [`2526.md`](../../materials/shag-v-budushchee/text/2526.md) and [`2425.md`](../../materials/shag-v-budushchee/text/2425.md) from this repository | Compare with official solutions and notes |

Wait for the entire first reply before message 2 to preserve independence.

Claude prepares the first attachment from `2526.md` and `2425.md`. Keep problem heading, section, statement, figure and repeat differences. Remove answers, solutions, rubrics, notes, sources and clues. For 2425-v1-5 mark the figure absent because only the solution has one.

Send Claude both replies in full. Claude keeps them verbatim and adds only explicit disagreements with official answers to the transcript README. Defer detailed analysis until the spread per the [plan](../plan.md#проверка-физики).

---

## Message 1 (copy up to message 2 and attach `shag-usloviya-2024-26.md`)

```
Review the 2024/25 and 2025/26 physics finals for Bauman MSTU's Step into the Future olympiad, Engineering track, grade 11. Accuracy matters more than speed for this school textbook.

The attachment contains 20 statements without answers. Solve independently because official solutions contain errors.

1. Solve each problem from scratch without searching online for keys or solutions.
2. Verify numbers in Python if you can run code. Specify what you checked.
3. Leave statements intact. List possible interpretations of ambiguities. Solve the most natural reading and give alternative answers where they differ.
4. Quantify contradictions (e.g. a cycle that cannot close). Then identify the smallest correction and solve under it.
5. Follow physically questionable assumptions as stated. Separately estimate the effect on the result.
6. “= id” marks a numerical twin. Give its answer and key intermediate values without repeating the solution.
7. Follow requested rounding. Otherwise use three significant figures.

Use this exact Markdown format in attachment order. Stop after the last problem.

## <id>
Model and assumptions — <laws and approximations>
Interpretation — <reading of ambiguity or “unambiguous”>
Solution
<steps with LaTeX $...$ and $$...$$>
Answer — <general form if available, number with units>
Checks — <dimensions, limiting case or second method, code calculations>
Statement valid — <yes / no with numerical contradiction>
Confidence — <high / medium / low and reason>

For a twin

## <id> = <original id>
Answer — <number with units>
Intermediate numbers — <key quantities>
Statement valid — <yes / no with contradiction>
```

## Message 2 (attach `2526.md` and `2425.md`)

```
The same problems now include BMSTU answers, solutions and scoring criteria. Notes come from transcribers. Claude's signed checks come from another model. Test every claim.

Keep the previous submission intact. Correct your own errors explicitly in the table.

1. Cover all 20 problems.

| id | my answer | official answer | match | who is right and why (1–3 sentences) |

2. For each note alleging an official solution or statement error, provide

### <id> — <brief claim>
Verdict — <correct / incorrect / partial>
Evidence — <calculation or reasoning>

3. List errors missing from all notes by ID, issue and correction.

4. For each wrong official answer or contradictory statement, give the smallest change making the statement suitable for students and the resulting answer.

Stop after section 4.
```
