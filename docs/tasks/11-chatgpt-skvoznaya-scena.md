# Task 11 — A continuous scene across a spread

ChatGPT, Astra, High, code execution via [GitHub](README.md). The owner chose [Quanta, R2D3, ABC burgers and The Pudding pockets](../references.md#отбор-образцов-задача-10). One object changes as readers scroll past short text passages. The current demo separates the bridge from the walkthrough in a column of panels. Build a scene engine and bridge demo.

Submit `chatgpt/11-scena` → `main` with report and screenshots. Merge after `npm ci` and `npm run build`. Merging publishes the site.

## Assignment

Rebuild the Loss of Contact N = 0 demo around a continuous scene. Match the examples' precision, impact and smoothness. The owner prioritizes a richer scene over cost savings.

### Read first

- The task 10 selection and implementation analysis in `docs/references.md`, including screenshots
- Visual, teaching and technology sections of `docs/vision.md`
- If accessible, https://quantaseries.quantamagazine.org/, https://r2d3.us/visual-intro-to-machine-learning-part-1/, https://www.abc.net.au/news/2024-08-05/cost-of-living-interest-rates-burgers/104156654, https://pudding.cool/2018/08/pockets/
- All of `site/`, especially `uslovie-otryva.mdx`, `_shablon.mdx`, `Bridge.astro`, `lib/bridge.ts` and `lib/lesson.ts`.

### 1. Scene engine

- Keep `Scene` sticky throughout its section. Parameterize `Beat` text placement as left or right columns (R2D3, Quanta) or overlaid cards (ABC).
- When a `Beat` reaches mid-screen, transition smoothly to its `state`. Reverse just as smoothly when scrolling back.
- Authors specify states and passages in MDX alone. Support formulas and `Step` within `Beat`.
- Respond immediately to opened steps in `lib/lesson.ts` without reload. For example, show $N$ only after `balance` opens.
- Separate rendering from the engine so SVG/Canvas can give way to three.js later without rewriting `Scene` or `Beat`.
- Install GSAP and ScrollTrigger locally via npm. No CDN. Add Lenis only if inputs and sliders remain usable.
- Switch states without animation under `prefers-reduced-motion`.

### 2. Demo bridge

Keep one bridge and car throughout. Suggested progression (adapt order and count as useful)

1. **Question.** Show the car stationary at the top with scales underneath reading $mg$.
2. **Speed.** As the car crosses faster, lower the normal force reading and shorten the $N$ arrow.
3. **Acceleration direction.** Show the circle of curvature, center $O$ and $a_n$ growing toward the center. Link to `direction`.
4. **Forces.** Introduce $mg$ and $N$ separately. Link to `balance`.
5. **Equation.** Transform force arrows into terms of $mg - N = mv^2/R$ as R2D3 moves points between graphs. Preserve continuity throughout.
6. **Graph.** Plot the descending parabola $N(v)$ reaching zero at $v_* = \sqrt{gR}$. Track car speed with a moving point.
7. **Separation.** When $v > v_*$ show parabolic flight alongside a dashed bridge arc. Use translucent car copies at equal time intervals. Correct the current $v^2/R$ readout after separation to $g$ downward.
8. **Transfer.** Smoothly change the bridge to $R = 90$ m. Move the graph threshold $v_*$ to 30 m/s.

Verify in code at $g = 10$ m/s² that 40 m gives 20 m/s and 90 m gives 30 m/s.

Keep the live slider model (`Model` + `Bridge`). Turn the final scene into the runnable model or make it one scene state. Preserve `Guess`, `Step`, `Answer`, `Hints`, `Criteria` and `Summary`. Never reveal the whole solution. Log direct explanations and hints per attempt.

Alternate short scene passages with scene-free questions, independent problems and a full-width summary. Keep light styling, CSS vector variables, STIX Two Text labels and fine lines. Allow soft shadows only on scene objects such as car and bridge. Remove any remaining empty white strip below the bridge.

### 3. Text

Rewrite spread prose and engine labels per [`docs/stil-teksta.md`](../stil-teksta.md). Use the before/after table to address the owner's concerns about choppy wording, invented terms and literal translations. Claude edits after merge, but the draft must already sound human.

### 4. Author template

In `_shablon.mdx` explain `Scene` and `Beat` parameters, state declarations and step bindings. Include an example for models without code access.

### Preserve

- Astro, MDX, KaTeX, TypeScript and plain CSS. GSAP, ScrollTrigger and optional Lenis allowed. No React, Vue, Tailwind or UI kits.
- Existing `ddphys.textbook.v1.…` localStorage keys and progress.
- `base: "/textbook/"`, no third-party requests, widths from 1280 px with future mobile adaptation possible.

### Verify and submit

1. Run `npm ci` and `npm run build` in `site/` without errors.
2. At 1440×900 scroll down and back. Verify smooth reversible transitions in the right places, immediate responses to answers, persistence after reload and a clean console. Check 1280×800 and `prefers-reduced-motion`.
3. Check scrolling for stutter. If possible measure frames via Performance or `requestAnimationFrame` and report results.
4. Branch `chatgpt/11-scena` from current `main`. Open a PR to `main` reporting work, component design, scene states, tests and failures. Attach 4–6 state screenshots, preferably a short GIF or webm recording if possible.
5. Merge your PR. It publishes https://ddphys.github.io/textbook/.
