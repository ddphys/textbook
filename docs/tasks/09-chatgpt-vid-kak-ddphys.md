# Task 09 — Match ddphys.ru styling

ChatGPT, Astra, High, code execution via [GitHub](README.md). On 2026-12-05 the owner declined [Gemini's design](08-otvet.md) as too boxy, dated and textbook-like. Use the owner's main site ddphys.ru (`ddphys/edu`) per [vision](../vision.md#визуал) and [references](../references.md#сайт-ddphysru--главный-образец-вида).

Submit `chatgpt/09-vid` → `main` with a PR report. Merge after `npm ci` and `npm run build`. Merging publishes the site.

## Assignment

Make `site/` feel like part of ddphys.ru, modern, polished and soft. Replace the old print look with its serifs, thin rules, square corners and dark panels.

### Read first

In `ddphys/textbook` review the visual and teaching sections of `docs/vision.md`, the ddphys.ru section in `docs/references.md`, `docs/references/edu-*.jpg` and all `site/` files, especially components, `src/styles/book.css`, `src/content/razvoroty/uslovie-otryva.mdx` and `_shablon.mdx`.

In public `ddphys/edu` inspect

- `src/styles.css` for `:root`, student palette `:root:is([data-page='catalog'], …)`, header, panels, buttons and progress bars
- `src/components/Poster.jsx`, `Catalog.jsx`, `LessonList.jsx`, `Lesson.jsx`, `Task.jsx`, `Progress.jsx`
- `docs/guides/design.md` for styling and animation
- `formuly/` for color-coded quantities in formulas and prose
- `src/trainers/` for the friction trainer.

Open https://ddphys.ru/ if possible.

### Changes

1. Bring over the palette, fonts, corner radii, buttons and progress bars.
   - Local Unbounded headings (`@fontsource-variable/unbounded`), Manrope body (`@fontsource/manrope`), STIX Two Text diagram and formula labels (`@fontsource/stix-two-text`). Remove PT Serif and IBM Plex.
   - Copy exact values from `edu/src/styles.css`, including main blue `#2f54eb`, pale blue panels and green progress `#1fb262`. White sheet, flat panels with 12–16 px radii and no shadows, pill buttons.
2. In `src/pages/razvoroty/[...id].astro` and `src/layouts/Book.astro`, open each spread with a full-width blue lesson poster like ddphys.ru. Include a back link to all spreads, large Unbounded heading, one-line technique, total and opened steps, hints used, progress bar and large faint spread number. Follow with a white sheet and ddphys task panels for Guess, Step, Answer, Hints, Model, Criteria and Summary. Widen text to eliminate the empty right margin.
3. Alternate short steps and questions with full-width models and summaries. Vary block height and width.
4. Give model and summary white or pale blue backgrounds. Retain bridge functionality while recoloring it.
5. Match the ddphys catalog and course on `src/pages/index.astro` and `progress.astro`. Include header counters and rows with large number, title, caption and green progress bar.
6. Set `--velocity`, `--acceleration`, `--force`, `--momentum` and `--field` to complement `#2f54eb`. Report values.
7. Match the ddphys.ru header. Put Unbounded ddphys and the slash-prefixed book title on the left, progress and sound toggle on the right. Keep the owner's light theme only.

### Preserve

- Astro, MDX, KaTeX, TypeScript and plain CSS. Reuse visual design only. No React, Vue, Tailwind or UI kits.
- Keep existing component names and parameters so spreads and `_shablon.mdx` work unchanged. If any parameter must change, update template and demo and report it.
- Preserve `ddphys.textbook.v1.…` localStorage keys in `src/lib/storage.ts` and `src/lib/lesson.ts` and student progress.
- Never reveal the full solution. Log direct explanations and hints per attempt.
- Keep `base: "/textbook/"`, `.github/workflows/pages.yml`, no external requests and widths from 1280 px with future phone adaptation possible.

### Avoid

No blanket shadows or borders, frosted glass, candy gradients, emoji, uniform centered layouts, repeated icon/title/two-line grids, XP or fireworks.

### Verify and submit

1. Run `npm ci` and `npm run build` in `site/` without errors.
2. Open the build via `npm run preview` or dist at 1440×900. Check home, progress and demo. Exercise Guess, wrong and correct step attempts, direct explanation, a hint, Answer and model. Reload and verify persistence and a clean console.
3. Branch `chatgpt/09-vid` from current `main`. Open a PR to `main`. Attach home and spread screenshots if possible.
4. Report changes, files, vector colors, checks, failures and simplifications.
5. Merge your PR. It publishes https://ddphys.github.io/textbook/.
