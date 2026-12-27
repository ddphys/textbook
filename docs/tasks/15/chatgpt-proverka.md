# ChatGPT review of Gemini transcriptions

**Owner.** Open a fresh ChatGPT session with the strongest reasoning and code execution. Attach `gemini-NN.txt` from one or two chats and the same PDFs. Paste everything below the divider. Follow the [procedure](README.md).

---8<--- Paste everything below this line into ChatGPT ---

Check Gemini's transcription of Bauman MSTU's *Step into the Future* grade 11 physics olympiad. Each attached `gemini-NN.txt` uses `@@@ ЗАДАЧА id` through `@@@ КОНЕЦ id` with `@@ ...` sections. Compare with the attached PDFs. A program will parse your result before human review.

## Deliverable

Return one downloadable `proverka-NN.txt` per `gemini-NN.txt`. If files are unavailable, send `text` code blocks, five problems per reply, waiting for `дальше` (“continue”).

Begin with this report.

```text
@@@ ОТЧЁТ ЧАТ NN
id ;; что исправлено (или «без изменений») ;; уверенность: высокая / средняя / низкая
...
@@@ КОНЕЦ ОТЧЁТА
```

Then include **every** problem, corrected or unchanged. Preserve Gemini's format, labels, section order, Russian source language and ` ;; ` delimiter.

## Check each problem

1. Match season, variant, number and page. Transcribe any missing or misidentified problem yourself.
2. Compare the statement word for word with the PDF. Watch for paraphrases, omissions including subconditions, corrected typos, altered symbols, missing units and wrong powers of ten. Keep original typos and flag them in `ПОМЕТКИ`. Use LaTeX with `{,}` for decimal commas.
3. Copy answers, solutions, criteria and scores exactly. If no separate answer exists, use `@@ ОТВЕТ: из решения` with final expressions from the solution only. Add no wording.
4. In `ЧИСЛА` keep only official answer numbers with correct units and required precision. Compute no extra values.
5. Render the SVG in code (e.g. `cairosvg`) and the PDF page. Compare side by side. Check connections, source polarity (long thin plate positive), arrow directions, letters, subscripts and numbers.

   Require `role="img"`, `aria-label` and `<title>`, no raster images, `<style>`, filters or gradients, and at most 12 KB. Correct SVG errors in code and update `СВЕРКА` to reflect your findings. Use `расхождения: нет` only after comparing personally.
6. If the official answer seems inconsistent with the statement, verify by calculation in code. Keep the answer. Add `ПОДОЗРЕНИЕ: …` to `ПОМЕТКИ` with one or two lines of calculation.

## Restrictions

Change only errors verified against the PDF. Add no solutions or explanations. Preserve the machine-readable format.
