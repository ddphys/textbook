# Work plan

> **2026-12-13.** *Step into the Future* is becoming a problem book with a map. Follow [task 15](tasks/15-chatgpt-zadachnik.md) for the glossary and pilot, full classification, texts and diagrams, then practice ladders. The site no longer includes the Loss of Contact chapter.

The first book is [Step into the Future](shag-v-budushchee.md). See [vision.md](vision.md) for design and principles. About three months remained before the final on 2026-12-05. The owner will invest as much time as needed.

## Before implementation

Owner requirement of 2026-12-12. Before each new chapter, technique or course structure change, research it, document the structure and plan the work. Match detail to scope. See the [first trial](nodes/map-plan.md).

1. Identify the student's difficulty and the action that would demonstrate success.
2. Check existing work, sources and related approaches. Include checks for relevant [past errors](lessons.md). Start physics research with Russian-language textbooks. Record what to adopt, limits and remaining hypotheses.
3. Map conceptual links, entry points, possible routes and return paths. Prepare the statement and solution before choosing visual effects.
4. Bound the first trial. Record implementation order, checks and conditions to stop or change course. Keep new ideas in notes until prioritized.

## Responsibilities

| Who | Role |
| --- | --- |
| Owner | Sets goals, approves the glossary, design and spreads, forwards AI tasks and returns replies |
| Claude Code | **Coordinator only.** Assigns tasks, checks replies against sources and maintains the repository and docs. Writes pages or code only on express owner instruction. Exception — final edits to student language per [guide](stil-teksta.md), owner decision 2026-12-05 |
| ChatGPT | Main contributor. Astra handles search, judgment and blind physics checks. Sol handles mechanical work. Reads GitHub and can submit a branch and PR |
| Gemini (Neon) | Second contributor for illustrations, draft text and problems |

### Delegated work

1. Claude writes the brief in [`docs/tasks/`](tasks/README.md) and merges it into `main`.
2. The owner sends ChatGPT a link. ChatGPT reads the brief and repository and submits a PR. Gemini has read-only access via links. The owner pastes the full brief with links and forwards Gemini's file to Claude.
3. ChatGPT merges its own PR. Claude checks after merge and fixes issues or requests corrections. Claude also merges its own PRs.

Assign batches of 5–10 problems. Require a strict response template to avoid manual reformatting.

<a id="проверка-физики"></a>
### Physics checks

**Timing (owner decision, 2026-12-05).** Defer detailed checks during steps 2–3 (texts and glossary). Minor text and solution errors do not affect planning. Claude checks completeness only — IDs, scores, sections, duplicates and verbatim transcription. Do not recalculate or add Claude verification notes. Check each problem's physics when it enters a spread (steps 4 and 6). Revisit if the owner decides otherwise.

- Compare official problems with BMSTU answers.
- For original problems, obtain two blind solutions from different models without the key, plus SymPy and a numerical model.
- For randomized templates, reject combinations that violate problem conditions in code.
- The owner reviews discrepancies and a sample.

<a id="порядок"></a>
## Sequence

**Text first, then interaction** (owner decision, 2026-12-05). Building the model and scene demo (tasks 07, 09, 11) before text and planning buried a simple idea in questions and controls. Write each spread first as a textbook chapter with an idea, worked example and practice. Plan targeted interactions later only where they aid understanding. Keep the engine. Build no new interactive components before the texts.

| Step | Work | Who | Result |
| --- | --- | --- | --- |
| 1 | Archive completeness — **done** | ChatGPT, [task 02](tasks/02-chatgpt-arhiv.md) | Linked years, variants and tracks. Availability of 2025/26 final, structure of 2026/27 final and official 2024–25 variant 1 problem 3 |
| 2 | Transcription — **index and verbatim 2023–26 done**, remaining years deferred | ChatGPT, [03](tasks/03-chatgpt-indeks.md) and [04](tasks/04-chatgpt-tekst-let.md) | Transcribe missing text from original PDFs or scans. Index first, one row per problem with section, technique and points |
| 3 | Idea glossary and matrix — **assigned** | ChatGPT tags ([06](tasks/06-chatgpt-slovar-idej.md)), Claude consolidates | About 25 ideas and a problem-by-idea matrix with scores. Owner approves |
| 4 | First spread — **textbook prose first** | ChatGPT follows [guide](stil-teksta.md), Claude edits, owner approves | Idea, worked example, independent problems with answers. Add interaction separately after text approval |
| 5 | Technology and skeleton — **skeleton ready** (`site/`) | Claude selects technology ([vision](vision.md#технология)), ChatGPT builds ([07](tasks/07-chatgpt-karkas-sajta.md)), Claude reviews | Light Astro site on GitHub Pages, shared engine, demo spread and author template. Selected ddphys.ru features ([09](tasks/09-chatgpt-vid-kak-ddphys.md)). Contributor proposes vector colors, owner approves |
| 6 | Remaining spreads | As in step 4 | Prioritize by frequency × points × student weakness. Weekly release |
| 7 | Exam mode | — | Full recent papers with timer and rubric self-check |

**Involve the student early.** Students work independently. The page checks answers, logs hints per attempt and keeps progress in the browser. The owner does not review attempts (2026-12-05).

<a id="откуда-эти-решения"></a>
## Decision origins

Three-model council (A, B, C), 2026-12-05. Each independently critiqued the first plan. The owner canceled round two.

| Decision | Proposed by |
| --- | --- |
| Iterate with students after 1–2 weeks and release weekly | A, B, C |
| Start in 2D. Defer Blender. Use 3D only in 2–3 scenes requiring depth | A, B, C (owner preference for 3D remains in [vision.md](vision.md)) |
| One idea per spread, controlled glossary, distinguish scenario from idea | B, C |
| Match walkthrough steps to BMSTU criteria | C |
| Three levels of detail, А / Б / В | C |
| Pair variants for walkthrough and independent work | C, owner |
| Hints on request, unseen test problem without hints | B |
| Check archive completeness and the 2025/26 final first | C |
| Blind solutions, SymPy and numerical models for physics checks | A, B, C |
| Synthesize sound in the browser using Web Audio, no files | A, C |
| Owner's physics record per problem with equations, assumptions, answer and key comparison | A |
