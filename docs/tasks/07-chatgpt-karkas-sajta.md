# Task 07 — Site skeleton and shared engine

**ChatGPT, Astra, High, code execution and files.** Start a fresh chat. The 03–06 chat is working on the glossary.

Attach [`docs/vision.md`](../vision.md), [`docs/references.md`](../references.md), [`kaplya-s-kolesa.jpg`](../references/kaplya-s-kolesa.jpg) and [`trenie-pokoya.jpg`](../references/trenie-pokoya.jpg).

[Plan step 5](../plan.md#порядок) uses the [chosen stack](../vision.md#технология) of Astro, MDX, KaTeX, SVG/Canvas and GitHub Pages. The contributor builds the skeleton and writes code. Claude coordinates (owner decision, 2026-12-05).

Give Claude the PR link or `site.zip` and ChatGPT's complete reply. Claude integrates files, builds the site, reviews pages in a browser and sends feedback.

Use the demo spread only to test the engine. Real spreads follow task 06.

---

## ChatGPT prompt (copy through end of file)

```
Build the textbook site skeleton and shared engine. Before starting, read vision.md and references.md and study both attached lesson screenshots. They specify design, presentation and restrictions.

This interactive grade 11 physics book prepares students for BMSTU's Step into the Future olympiad without a teacher. Each spread teaches one transferable technique on a long article page. Avoid slides. Target desktop widths from 1280 px. Keep future mobile adaptation possible.

Fixed technology

- Latest stable Astro, static build, no server or database.
- Store spreads as MDX content collection files. Embed interactive components in MDX.
- Use KaTeX via remark-math and rehype-katex with $...$ and $$...$$ directly in MDX.
- Write TypeScript and plain CSS with variables. Avoid heavy frameworks, React, Vue, Tailwind and UI kits.
- Use SVG or Canvas for 2D. Defer three.js but allow a separate 3D component later.
- Synthesize quiet, brief sounds in Web Audio. No sound files. One-button mute.
- Keep progress, answers and hint records in localStorage. Send nothing out.
- Use local fonts, e.g. @fontsource. No Google Fonts requests.
- Deploy through GitHub Actions to GitHub Pages at https://ddphys.github.io/textbook/, base = "/textbook/". Keep the project in site/ and the workflow at .github/workflows/pages.yml.

Design (see vision.md)

- Light background, compact scale, fine lines and precise small captions. Oversized elements are the owner's chief objection to references.
- Avoid generic AI styling, rounded shadow cards, emoji, gradients, pill buttons, glass, repeated icon/title/two-line grids and blanket centering.
- Draw on technical diagrams, instrument scales and magazine layouts. Serif headings are acceptable.
- Propose vector colors for velocity, acceleration, force, momentum and field. Set them centrally with CSS variables.

Demonstrate every component.

1. Guess opens with a multiple-choice question and revisits it with an explanation at the end.
2. Step asks a question, accepts a choice or number and explains correct reasoning and errors. A direct explanation button bypasses the attempt and logs that action. Reveal one step at a time in place. Assemble the solution from revealed steps. Never show it all upfront.
3. Answer checks a number with tolerance and units or a choice.
4. Hints gives progressively stronger help. Log each reveal in the attempt.
5. Criteria shows how olympiad points are earned. Tie walkthrough steps to criteria, e.g. a step worth 2 points.
6. Model contains a live SVG/Canvas model, sliders, run button and condition switch. Implement one simple working demo.
7. Summary combines a formula and small live illustration.
8. Source distinguishes original work from official problems with year, variant, number and link.
9. Progress lists all spreads, opened items and hints used from localStorage. Keep every spread unlocked.

Demo Loss of Contact N = 0 on a convex bridge or atop a sphere. Include every component and simple verified physics. This is an engine test.

Write a commented author template at site/src/content/razvoroty/_shablon.mdx. Briefly explain each component and parameters so other models can write new spreads without seeing the code.

Delivery

1. With write access to ddphys/textbook, branch from main, include site/ with package-lock.json excluding node_modules and dist, plus .github/workflows/pages.yml. Open a PR to main. Leave it unmerged for another reviewer. Without write access, return site.zip with the same contents.
2. Before submission verify npm ci and npm run build succeed locally. Report checks.
3. Include the file tree, components with parameters, instructions for adding spreads, omissions and simplifications.
```
