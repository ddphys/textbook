# Assignments for ChatGPT and Gemini

**ChatGPT uses GitHub** (owner decision, 2026-12-05).

1. Claude writes the brief here and merges it into `main`.
2. Claude gives the owner one line for ChatGPT, “Task NN — <link to file on main>”.
3. ChatGPT reads the brief and relevant files in the repository, submits a `chatgpt/NN-...` branch and PR to `main`, and reports in the PR description. For `site/` changes run `npm ci` and `npm run build` before merging. ChatGPT merges its PR.
4. The owner tells Claude “ChatGPT submitted NN”. Claude checks the merged work and fixes issues in a separate PR or assigns corrections to ChatGPT.

If ChatGPT lacks write access, return files through the owner as before.

**Gemini** reads public repository links but cannot edit the repository. Include every required `raw.githubusercontent.com` link. The owner pastes the full brief and forwards Gemini's output file to Claude, who adds it to the repository and checks it. On 2026-12-07 Gemini temporarily substitutes for Astra.

Contributors follow the [style guide](../stil-teksta.md) for student prose. Claude edits language in a separate PR after merge. Require verbatim olympiad statements explicitly and check on receipt because ChatGPT tends to paraphrase. See the [plan](../plan.md).

## New assignments

Check [past cases](../lessons.md) when assigning and accepting work. Include a specific check for each relevant precedent. Copy it into the brief for contributors without repository access. For a circuit walkthrough, for example, use this instruction.

> Compare first-step terminology with the original statement. Check whether a term comes only from our diagram caption. If essential, point out its meaning on the circuit. Otherwise use precise school vocabulary. Preserve the verbatim statement. Apply the same check to hints and print.

For teaching tasks, specify what students must do independently, e.g. predict current direction before the arrow appears. Give this to authors or editors. Omit it from [blind assignments](blind/README.md).

## Assignments

| No. | Task | Assignee | Status |
| --- | --- | --- | --- |
| 01 | [Transcribe 16 scanned papers](01-gemini-skany.md) | Gemini | Canceled |
| 02 | [Archive coverage, 2025/26 and 2026/27 finals, 2024–25 variant 1 problem 3](02-chatgpt-arhiv.md), [reply](02-otvet.md) | ChatGPT (Astra, High, search) | Done |
| 03 | [Index all problems and transcribe 2025/26 and 2024/25](03-chatgpt-indeks.md) | ChatGPT (Astra, High, search, files) | Done |
| 04 | [Transcribe all years verbatim, redo 2024–26](04-chatgpt-tekst-let.md) | ChatGPT (Astra, High, search, files) | Deferred. 2526, 2425 and 2324 accepted |
| 05 | [Independent physics review for 2024–26](05-gemini-fizika-2024-26.md), [reply](05-otvet.md) | Gemini (reasoning, code) | Done |
| 06 | [Idea glossary and problem-by-idea matrix](06-chatgpt-slovar-idej.md), [reply](06-otvet.md) | ChatGPT (Astra, High) | Glossary received. Continue in task 15 |
| 07 | [Site skeleton and shared engine](07-chatgpt-karkas-sajta.md), [reply](07-otvet.md) | ChatGPT (Astra, High, code, files) | Done |
| 08 | [Site redesign](08-gemini-dizajn-sajta.md), [reply](08-otvet.md) | Gemini (reasoning) | Done. Owner declined design |
| 09 | [Match ddphys.ru styling](09-chatgpt-vid-kak-ddphys.md) | ChatGPT (Astra, High, code) | Done, checked by Claude |
| 10 | [Find interactive references across fields](10-poisk-obrazcov.md) | ChatGPT and Gemini (search) | Done. [ChatGPT](10-otvet-chatgpt.md), [Gemini](10-otvet-gemini.md), [shortlist](../references.md#отбор-образцов-задача-10) |
| 11 | [Continuous scene across a spread](11-chatgpt-skvoznaya-scena.md) | ChatGPT (Astra, High, code) | Done. Too much interaction. Write text first going forward |
| 12 | [Demo spread as a chapter](12-chatgpt-glava-otryv.md) | ChatGPT did not submit. Gemini completed the [adapted brief](12-chatgpt-glava-otryv.md#вариант-для-gemini-2026-12-07-gemini-подменяет-astra). Claude edited prose and formula layout | Done |
| 13 | [Node Potentials chapter](13-gemini-glava-potencialy-uzlov.md) | Gemini (file via owner) | Accepted. Claude restored missing diagrams and edited prose and layout |
| 14 | [Blind error review for 2023–26](14-gemini-chatgpt-slepaya-proverka.md), [statements](14-usloviya-2023-26.md) | ChatGPT (all 30) and Gemini (2023/24), strongest modes | Assigned |
| 15 | [Problem bank and idea map](15-chatgpt-zadachnik.md), [full transfer](15/README.md), glossary and classification | Gemini (9 chats) → ChatGPT review → Claude. ChatGPT classifies | Transfer assigned |
