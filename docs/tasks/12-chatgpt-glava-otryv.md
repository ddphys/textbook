# Task 12 — Demo spread as textbook chapter

ChatGPT, Astra, High, code execution via [GitHub](README.md). On 2026-12-06 the owner chose [text before interaction](../plan.md#порядок). The demo buried a simple idea under blunt questions, a scene and a model. This chapter will help the owner choose a format for future spreads.

Submit `chatgpt/12-glava` → `main` with a PR report. Merge after `npm ci` and `npm run build`. Merging publishes the site.

## Assignment

Rewrite `site/src/content/razvoroty/uslovie-otryva.mdx` as a conventional physics chapter. Retain engine components in code. Use only the named ones in this chapter.

First read the [style guide](../stil-teksta.md) (highest priority), [text-first rule](../plan.md#порядок) and current `uslovie-otryva.mdx` as an example of excessive questions and fragmented prose.

### Chapter structure

1. Open with one familiar paragraph about a car bouncing over a humpback bridge and the sinking feeling in your stomach. No quiz.
2. Explain in connected prose like Landsberg or Kvant why apparent weight at the crest is below mg and contact ends at N = 0. Derive mg − N = mv²/R and v* = √(gR) within the argument. Draw the car at the crest with mg down, N up and acceleration toward the center.
3. In 3–5 sentences extend the technique to a vertical loop, a puck on a sphere and a stone on a string at the top (T = 0).
4. Include a fully worked textbook example labeled Problem and Solution. Use g = 10 m/s² and R = 40 m to obtain 20 m/s.
5. Set 3–4 practice problems from elementary to olympiad level. Examples include a 90 m bridge (30 m/s), apparent weight below threshold and the height at which a puck sliding from the top of a smooth hemisphere loses contact (2R/3 above center).
6. End with 2–3 sentences on what to remember.

Keep theory to one or two screens. Explain the simple idea briefly.

Use a simple static SVG for forces with CSS vector variables. For independent practice use `Answer`, on-demand `Hints` and `Source` marked original. No `Guess`, `Step`, `Scene` or `Model`.

### Requirements and delivery

- Follow the guide. Read aloud and check whether a teacher would say it. Calculate every answer in code and report checks.
- Preserve localStorage keys. Removing `Step` and `Guess` may hide earlier chapter progress. Report if so. Keep home and progress working. Adjust labels to avoid “0 of 0” if step counts become zero.
- Run `npm ci` and `npm run build` successfully in `site/`. At 1440×900 verify top-to-bottom reading flow, formulas, diagram, answers, hints and clean console.
- Branch `chatgpt/12-glava` from current `main`. Open a PR to `main` with chapter structure, problems and answers, code checks and failures. Merge it yourself. Claude edits wording separately before the owner reviews.

---

<a id="вариант-для-gemini-2026-12-07-gemini-подменяет-astra"></a>
## Gemini version (2026-12-07, substituting for Astra)

Gemini has read-only link access. The owner pastes the entire prompt and forwards the returned file to Claude to add, build and verify.

```
Write one chapter like a good printed physics textbook for independent grade 11 readers preparing on desktop for BMSTU's Step into the Future olympiad. Use MDX (Markdown with components) for Astro.

Read before writing
1. Primary writing requirement — https://raw.githubusercontent.com/ddphys/textbook/main/docs/stil-teksta.md
2. Detailed Assignment section — https://raw.githubusercontent.com/ddphys/textbook/main/docs/tasks/12-chatgpt-glava-otryv.md
3. Current chapter to avoid (excess questions, interaction and clipped wording) — https://raw.githubusercontent.com/ddphys/textbook/main/site/src/content/razvoroty/uslovie-otryva.mdx
4. Permitted components — https://raw.githubusercontent.com/ddphys/textbook/main/site/src/components/Answer.astro , https://raw.githubusercontent.com/ddphys/textbook/main/site/src/components/Hints.astro , https://raw.githubusercontent.com/ddphys/textbook/main/site/src/components/Source.astro

Loss of contact N = 0, car on a humpback bridge

1. Open with one familiar paragraph about a car bouncing over a humpback bridge and the sinking feeling in your stomach. No quiz.
2. Explain in connected prose like Landsberg or Kvant why apparent weight at the crest is below mg and contact ends at N = 0. Derive mg − N = mv²/R and v* = √(gR) within the argument. Draw the car at the crest with mg down, N up and acceleration toward the center.
3. In 3–5 sentences extend the technique to a vertical loop, a puck on a sphere and a stone on a string at the top (T = 0).
4. Include a fully worked textbook example labeled Problem and Solution. Use g = 10 m/s² and R = 40 m to obtain 20 m/s.
5. Set 3–4 practice problems from elementary to olympiad level. Examples include a 90 m bridge (30 m/s), apparent weight below threshold and the height at which a puck sliding from the top of a smooth hemisphere loses contact (2R/3 above center).
6. End with 2–3 sentences on what to remember.

Keep theory to one or two screens. Explain the simple idea briefly.

Use exactly this frontmatter.
---
title: Условие отрыва N = 0
section: Механика / Динамика
intro: <одно-два предложения для карточки на главной>
technique: <приём одной строкой>
order: 1
---

Only these imports
import Answer from '../../components/Answer.astro';
import Hints from '../../components/Hints.astro';
import Source from '../../components/Source.astro';

No Guess, Step, Model, Scene or other components. Use KaTeX $...$ inline and $$...$$ on separate lines. Use \,\text{м/с} for units.

After each plain-text practice statement insert
<Source kind="author" note="Учебная задача"/>
<Hints id="most-90" items={['Первая подсказка.', 'Вторая подсказка.']}/>
<Answer id="most-90" question="Скорость отрыва для моста R = 90 м" correct={30} tolerance={0.5} unit="м/с" retry="Что проверить, если ответ не сошёлся."/>
Give each problem a unique hyphenated Latin ID. Accept one number. tolerance is absolute in the answer units.

Use inline MDX SVG <svg viewBox="0 0 640 320" role="img" aria-label="…">…</svg>. Use HTML attributes such as stroke-width, no style. Velocity #006a9e, acceleration #a35108, forces #ab3557, lines and bridge #1b1d25 or #4c5062. Label with italic Latin letters (font-style="italic") in font-family="STIX Two Text, serif". Use thin lines and marker arrows.

Address students formally per stil-teksta.md. Read aloud and check for natural teacher speech. Calculate every answer, preferably in code. Double-check loss of contact on the hemisphere.

Return the full ready-to-use uslovie-otryva.mdx as a downloadable file. Follow with a brief chat list of problems, answers and calculations checked.
```
