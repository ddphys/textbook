# Task 15 — Problem bank and idea map

On 2026-12-13 the owner chose a problem book for BMSTU's *Step into the Future* olympiad. The home screen maps concentrations of problems by section and idea. The owner teaches ideas in class and through external materials. Each idea on the site has just a name, skill, check question and links to explanations.

**Section → cluster → idea → problem**

- A **cluster** groups related ideas within one section, e.g. DC circuits.
- An **idea** is a technique students can practice in one or two actions, e.g. node potentials.
- A **problem** stores the verbatim statement, official answer, solution, criteria, diagrams and 2–6 solution steps. Each step has an idea and a role, key or basic.

Build the glossary across **all 276 unique problems from 2012/13–2025/26**. Sampling only a few seasons would omit older ideas and distort cluster frequencies.

## Stages

| Stage | Deliverable | Responsibility | Instructions |
| --- | --- | --- | --- |
| 1. Transfer | Verbatim statements, answers, solutions and criteria plus SVG diagrams | Nine Gemini chats → ChatGPT review → Claude import and review | [15/README.md](15/README.md) |
| 2. Glossary and classification | Idea glossary v2, clusters, solution steps and ideas for all 276 problems | ChatGPT, Claude spot checks, owner approval | Below |
| 3. Map | Site map page based on stage 2 | Claude | — |
| 4. Ladders and similar problems | Practice steps and similar problems starting with DC circuits | Separate agreement required | Below |

Stages 1 and 2 are independent. Start classifying available transcripts and add others as they arrive. Approval requires all 276 problems to be tagged.

## Existing resources

| Resource | Location |
| --- | --- |
| 276 stubs, including 23 verbatim problems from 2023/24–2025/26 | `site/src/content/zadachi/` |
| Data format with build failures for broken references, missing diagrams or invalid format | `site/src/content.config.ts`, `site/src/lib/zadachnik.ts` |
| Example classification | `site/src/content/zadachi/2526-v1-2.md`, ideas `E-NODE`, `E-OHM`, cluster in `site/src/content/ochagi.json` |
| 411 index entries with duplicates marked | [`index.md`](../../materials/shag-v-budushchee/text/index.md) |
| Draft glossary of 28 ideas across 276 problems | [`06-otvet.md`](06-otvet.md) |
| Stub generator, import and SVG style | [`materials/shag-v-budushchee/zadachnik/`](../../materials/shag-v-budushchee/zadachnik/), [`risunki/risovat.py`](../../materials/shag-v-budushchee/risunki/risovat.py) |

## Stage 2 — Idea glossary and classification

ChatGPT uses its strongest reasoning and code mode via [GitHub](README.md). Read [AGENTS.md](../../AGENTS.md) and [past cases](../lessons.md).

### Classify each problem

1. Solve it fully yourself in a private draft. Check numbers in Python with `fractions`. Keep this solution out of the repository.
2. Write 2–6 steps (`razbor`). Give one sentence per action specific to this problem, with any intermediate result. Use school vocabulary and avoid technical terms absent from the statement.
3. Give each step an idea and role.
   - `klyuchevaya` — without this idea a confident solver of Unified State Exam part 2 would stall or lose rubric points. At most two key ideas per problem. Exam-level problems may have none.
   - `bazovaya` — ordinary school step, e.g. Newton's second law, Ohm's law for a circuit segment or an equation of state.

### When to add an idea

Require all three conditions.

- At least two distinct bank problems use it, excluding duplicates.
- A separate practice problem can exercise it in one or two actions.
- Students who know neighboring ideas can still fail without it.

Otherwise use the closest idea. Treat general energy conservation and Newton's second law as basic ideas. Making either a cluster would funnel all problems into one node and obscure the map.

Use 25–45 ideas, 2–6 clusters per section and at most 8 ideas per cluster. Retain glossary 06 codes unless a change is necessary. Tabulate old code, new code and reason.

Each `site/src/content/idei/<CODE>.md` needs

- `nazvanie` — at most five student-friendly words
- `umenie` — one sentence describing the skill
- `proverochnyj_vopros` — one line with an unambiguous answer
- `primer` — clearest problem illustrating the idea
- `obyasnenie` — leave empty for the owner.

### Consistency

After tagging all problems, start a fresh chat without history. Provide the glossary and 30 random problems across years without your tags. Ask for key ideas. Count problems with matching key ideas. Investigate each disagreement and refine definitions. Below 80% agreement the glossary is not ready.

### Other fields

- `proverka` — take numeric inputs from the official answer. Verify by calculation. If they disagree, leave them intact and describe the discrepancy in `podozrenie`. Confirm separately under the [blind review rule](../../AGENTS.md#договорённости).
- `oshibki` — only common wrong answers calculated from specific mistakes. Explain each in `prichina`.
- Leave stage 1 statements, answers and diagrams unchanged. Report transcription errors.

### Delivery

- Use `chatgpt/15-razbor-<section>` branches. Submit by section or up to 60 problems per PR. Before merging, run `npm ci`, `npm test` and `npm run build` in `site/`. The build checks links and format. Merge your own PR.
- Report a problem-to-key-ideas table, added/merged/renamed ideas with reasons, consistency results (final PR), discrepancies with official answers and unfinished work with reasons.
- The owner tells Claude “ChatGPT submitted 15, section …”. Claude spot-checks and submits the glossary to the owner for approval.

## Stage 4 — Ladders and similar problems

Start only after separate agreement.

- `uchebnaya` — 3–6 rungs leading to a specific BMSTU problem (`vedyot_k`). Each checks one skill, takes a numerical answer and includes one or two `oshibki`. The final rung closely matches the original with simpler numbers. Verify all numbers in code.
- `pohozhaya` — copy the statement verbatim from a public official olympiad archive (olimpiada.ru, rsr-olymp.ru or organizers' sites). Give exact link and page. Record differences from the BMSTU problem in `chto_izmeneno`. Never copy problems from books. You may cite books in `pometki`. Our own BMSTU adaptations also use `pohozhaya` with `otkuda: переделка задачи МГТУ`.
- `dop` — harder than olympiad level or covering a neighboring idea.

## Restrictions

- Write no theory or idea explanations.
- Leave the map page, site appearance, components and `site/src/content/razvoroty/` alone.
- Never correct official statements or answers.
- Never invent links, numbers or sources.
- Assign an idea only when a solution step uses it.
