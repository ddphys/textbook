# Task 03 — Full index and 2025/26 and 2024/25 texts

**ChatGPT, Astra, High, search and files.** Use the task 02 chat. No attachments. Completed 2026-12-05. See [transcripts](../../materials/shag-v-budushchee/text/README.md).

**Acceptance.** 411 rows, 276 unique. All `= id` references resolve. Totals match the rows. All 30 text problems in the collection match the index and scores. The collection incorrectly gave every 2024/25 problem 10 points. Corrected in `problems.json`. ChatGPT paraphrased statements but retained numbers and answers. This was accepted. See [official material errors](../../materials/shag-v-budushchee/text/README.md#найденные-ошибки-официальных-материалов).

---

## ChatGPT prompt

```
Continue the Step into the Future grade 11 physics finals archive using your earlier sources, rsr-olymp.ru, tasks.olimpiada.ru and olymp.bmstu.ru ZIPs.

Return downloadable files for both parts.

PART 1. Full index in index.md
Use one row per problem in every available variant, 2012/13–2025/26, including 2015/16 and 2020/21. Cover Engineering, Engineering and Technology and Professor Zhukovsky.

| id | Год | Профиль | Вариант | № | Баллы | Раздел | Сюжет | Ключевой приём | Ответ | Решение | Критерии | Источник |

- ID format YYYY-vV-N. YYYY combines the two academic year suffixes. Examples include 2526-v1-3 and sample paper 1920-typ-2.
- Use the Russian section values механика, МКТ и термодинамика, электродинамика, оптика, квантовая физика, другое.
- Describe the scenario in at most 10 words.
- Name 1–2 techniques beyond the Unified State Exam syllabus in at most 12 words. For school methods alone use база ЕГЭ.
- State whether the official material includes an answer, solution and criteria using да or нет.
- Cite file link and page.
- If another variant changes only numbers, put “= <original id>” in the scenario column.

PART 2. Full text for the latest two years in 2526.md and 2425.md
Include every problem from both variants of 2025/26 and 2024/25. Use official materials, including 2024/25 solutions and criteria from IDPH11.zip. Keep this exact Russian record format.

## <id> (<баллы> баллов)
Раздел: <раздел>
### Условие
<дословно; формулы в LaTeX: $...$ и $$...$$>
Рисунок: <словами, так, чтобы можно было перерисовать; или «нет»>
### Ответ (официальный)
<как в оригинале>
### Решение (официальное)
<по шагам, как в оригинале; если решения нет — «нет»>
### Критерии
<каждый пункт: за что — сколько баллов; если нет — «нет»>
### Пометки
<опечатки, ошибки и противоречия оригинала, неразборчивые места; или «нет»>

1. Transcribe verbatim. Never correct or solve for the authors. Record errors only in notes. For example, 2024/25 variant 1 problem 3 fails to close at V_D = 0.1 m³ and you reported missing negative compression work in the official efficiency formula.
2. Flag missing or illegible items. Never invent them.
3. End index.md with totals, unique count (excluding “= id” repeats) and counts by section, year and track.

If necessary deliver index.md, then 2526.md, then 2425.md separately. Report remaining work after each file.
```
