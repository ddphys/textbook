# Task 01 — Transcribe scanned olympiad papers

**Canceled 2026-12-05.** Check [archive coverage](02-chatgpt-arhiv.md) first. ChatGPT will then transcribe everything missing in one batch, preferably from original PDFs. Discard Gemini's first archive reply.

**Assignee.** Gemini's strongest reasoning model.

**Attachments.** Send four archives of four papers, one archive per message. Each paper has a folder with statement pages `usloviya-N` and official solution pages `reshenie-N` from `materials/shag-v-budushchee/source/images/`.

| Archive | Papers |
| --- | --- |
| `shag-skany-1.zip` | 2122-v9, 2122-v11, 1920-typ, 1920-v16 |
| `shag-skany-2.zip` | 1920-v21, 1819-tit-typ, 1819-tit-v15, 1819-zhk-typ |
| `shag-skany-3.zip` | 1819-zhk-v1, 1718-v26, 1718-v30, 1617-v1 |
| `shag-skany-4.zip` | 1617-v5, 1415-v15, 1415-v1, 1213-v1 |

Send Claude the complete Gemini response for each archive separately.

---

## Gemini prompt (copy through end of file)

Transcribe the grade 11 physics finals of Bauman MSTU's *Step into the Future* olympiad for an interactive textbook. Prioritize accuracy.

Transcribe every paper in the archive. Each folder contains statement pages (`usloviya-1`, `usloviya-2`) and official solutions (`reshenie-1`, `reshenie-2`, …).

1. Copy statements and solutions verbatim. Never solve, correct or improve them. Flag source errors and typos in notes.
2. Use LaTeX `$...$` inline and `$$...$$` for display. Keep original units.
3. Describe each figure in enough detail to redraw it, including elements, positions, labels, arrow directions and symbols. Start with the figure label below.
4. Use the original illegibility marker `[неразборчиво: что видно]` and describe what is visible. Never guess.
5. Copy solution steps, intermediate formulas, answer and any point breakdown.
6. Assign each problem a provisional section (mechanics, molecular kinetic theory and thermodynamics, electrodynamics, optics or quantum physics).

Return one Markdown block per paper, matching this Russian output template exactly. Include nothing else.

```
# <имя папки варианта>

Заголовок варианта: <как в шапке скана>

## Задача 1 (<N> баллов)

Раздел (предварительно): <раздел>

### Условие
<текст условия>

Рисунок: <описание или «нет»>

### Ответ (авторский)
<ответ>

### Решение (авторское)
1. <шаг>
2. <шаг>

### Пометки
- <неразборчивые места, опечатки оригинала, сомнения; или «нет»>

## Задача 2 (<N> баллов)
...
```
