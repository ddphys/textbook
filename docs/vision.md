# Shared textbook vision and requirements

> **Format changed on 2026-12-13.** The owner chose an olympiad problem book with a map organized by idea ([agreement](../AGENTS.md#договорённости), [task 15](tasks/15-chatgpt-zadachnik.md)). Chapters, spreads, chapter previews and cheat sheets below describe the earlier format. Visual, knowledge map and desktop scale requirements remain in force.

Owner decisions and preferences from the 2026-12-05 conversation. Agent proposals await owner approval. See [illustrated references](references.md), [Step into the Future](shag-v-budushchee.md), our first title, and the [plan and responsibilities](plan.md). The owner's personal version lives in `ddphys/project1000` (`docs/vision.md`). See the comparison below.

## Purpose

Give the owner's grade 10–11 students preparing for the Unified State Exam (EGE) or olympiads an interactive HTML textbook they enjoy opening, studying and solving problems in. Surprise them, let them interact throughout and reveal material gradually. Aim for a mature look. Avoid slide decks, collections of ready-made solutions and childish school styling.

<a id="карта-знаний-и-маршруты"></a>
## Knowledge map and routes

Owner requirement for all courses, December 12, 2026. Show key topics and connections on the first screen. Zoom into a topic to see techniques, problems and experiments. Within a walkthrough, show which results support a conclusion. Let students work back from a question to missing data and return. At every level show location, connections and the way back up.

Knowledge forms a network. On one map students can explore a topic in depth, circle through several topics and revisit them, or follow a linear route. Change the task on each return. Recall the method unaided, apply it in new conditions or test its limits. Each connection must represent a specific skill useful elsewhere.

Center the lesson on a problem. Explain and visualize where questions arise. Let content dictate form. A board can show lines of reasoning converging. An experiment can test a prediction by varying one condition. One drawing may suffice for a short derivation.

[First trial and criteria](nodes/experiment.md). Nesting means changing the level of detail. Planets were an analogy. The overview should already show older students the problem and how it develops a previous idea. Avoid rearranging a conventional table of contents into geometric shapes. Try a block board only where solution structure conveys information. For each idea record its name, student difficulty, smallest trial and evidence of benefit. Distinguish interface errors from limitations of the technique.

<a id="масштаб-на-компьютере"></a>
### Desktop scale

Owner requirement, December 12, 2026. Use the available width for the problem. Enlarge the circuit when details matter. Keep steps beside the drawing for comparison. Let students fill the window to focus, then return to the same place with work intact. Set text line length and illustration size independently.

<a id="формат"></a>
## Format

- **Desktop only for now.** No mobile version or work on one until the owner asks students about need and decides. Keep future adaptation possible.
- **Vary the pace** (owner, 2026-12-05). Alternate short passages, live models, questions, exercises and summaries. Build toward the big picture. Alternate quiet and busy areas on the page.
- **Assemble a wide spread** after the short sections. Surround a central illustration or 3D scene with callouts as in children's encyclopedias (DK, *How Things Work*).
- **Use a continuous page.** Embed interactions in the text as in *A Drop from a Wheel*. Reveal steps in place. Avoid slide navigation.

<a id="визуал"></a>
## Visual design

- Vary scale and density to suit the content. The owner disliked the oversized arrows, type and drawings in *A Drop from a Wheel*. Avoid making everything tiny and dense too.
- Start from [ddphys.ru](references.md#сайт-ddphysru--главный-образец-вида) (owner, 2026-12-05). Aim for a modern, polished look. Avoid boxy layouts and imitation vintage textbooks. Select elements from the main site such as bold blue banners, Unbounded headings, flat rounded panels without shadows, pill buttons and large numbers. Arrange each spread around the experiment, questions and analysis.
- Avoid generic AI design. No ubiquitous shadows and borders, frosted glass, emoji icons, candy gradients, rounded-square logos, uniform grids of icons with headings and two lines each, or everything centered and equally sized.
- Experiment with infographics, journalistic scroll narratives, games and instrument scales rarely seen in textbooks.
- Draw velocity, acceleration and force vectors directly on photographs of shuttles, snowboarders, billiards and Ferris wheels. That contrast is missing from Russian textbooks. Use stroboscopic shots showing motion in one frame and familiar scenes such as Spider-Man saving a train.
- Aim for Blender quality in 3D. Students rotate, run and solve on the scene itself. Avoid decorative page turning as in Newton's Lab. For interaction the agent proposes Blender modeling and lighting, soft shadows baked into textures and glTF export for three.js. For static spreads overlay Blender renders with SVG vectors and labels.
- **Small illustrations** (owner, 2026-12-07). Any idea can be pictured. Where useful place a small drawing or animation beside a paragraph with `Ryadom`. Start animations on Show to avoid distracting loops. Use either side, keeping consecutive similar blocks on the same side. Alternate only when helpful. Skip paragraphs that need no illustration.
- **Chapter preview and cheat sheet** (owner, 2026-12-08). Start each chapter with a `Karta` infographic showing the main question in a drawing, familiar school material, new content, route, time, olympiad appearances and a shortcut to problems for experienced readers. End with a `Shpargalka` poster answering the same drawing, covering all analogous cases where applicable, method steps with formulas and pitfalls. Print only the poster on one page via Print. The opening sets scope. The ending generalizes.
- **Manim** (3Blue1Brown's engine) suits transformations such as adding vectors, rearranging formulas or plotting a graph. Pre-render video for on-demand playback. The trial took 213 KB for 10 seconds at 720p. Install LaTeX when formulas need it. Use light, sharp, text-editable SVG for small illustrations.
- Use [Quanta-quality scenes](references.md#отбор-образцов-задача-10) that unfold on scroll wherever they aid understanding, even in every problem. Production cost is no constraint (owner, 2026-12-05). Avoid decoration alone.
- Borrow softness, colors and gentle glow from the Instagram cards. Use sparingly in diagrams and accents. Keep one vector color code throughout. Colors remain undecided.
- Use short, quiet, optional sounds throughout for actions, correct and incorrect answers, model starts and slipping. Avoid game fanfares. Synthesize directly in the browser with Web Audio, without sound files ([model panel decision](plan.md)).

## Teaching approach

First write each spread as a textbook chapter without interaction. Add the following only where useful (owner, 2026-12-05, [sequence](plan.md#порядок)). Prepare readers in the text before asking questions.

1. Open with a multiple-choice prediction and return to it at the end.
2. Embed live models. Try a slider showing when slipping begins, a launch button, ice versus asphalt or switching frames of reference (watching from the classroom versus riding the board, as in the `edu` friction trainer).
3. Reveal forces one at a time, asking a question before each step.
4. Never give the entire solution at once. Each step asks a question, invites an attempt, then explains what worked and where the error lies. Offer a direct explanation button for stuck students. Assemble the worked solution from revealed steps.
5. Identify recurring ideas. Teach each in a short course with simple problems. Combine them into a complex problem whose parts students already understand.
6. Follow the friction trainer in `ddphys/edu` (`src/trainers/`, `docs/trainer-friction.md`). Randomize reflections, angles and numbers in templates. Include traps for common mistakes, revisit mistakes later in altered form and use a consistent walkthrough procedure.
7. Show official scoring criteria for exam and olympiad problems. Label official problems with sources and identify original exercises.
8. Connect to life. What if it rains? Take the same turn on wet asphalt and ice.
9. Offer low-pressure review without a demanding queue. Each Instagram-style card pairs one idea's formula with a small live illustration.

## Avoid

Slides, presentation navigation, oversized childlike elements, school virtual lab styling, full solutions upfront, decorative 3D shells, topics locked behind prerequisites and mobile adaptation before the owner decides.

## Owner decision pending

Claude proposes vector colors on the first spread. The owner approves.

<a id="технология"></a>
## Technology

On 2026-12-05 the owner chose a light background, GitHub Pages and independent study without owner feedback. Claude selects the technology.

- Publish a static Astro build from this repository via GitHub Actions to GitHub Pages. No server or database. Anyone with the link can view the pages even from a private repository, which requires paid GitHub Pro for Pages.
- Write spreads in MDX (Markdown with components) so ChatGPT and Gemini can follow a template.
- Use KaTeX for formulas, TypeScript with SVG and Canvas for 2D, three.js with Draco-compressed glTF models from Blender where depth helps, and Web Audio for sound.
- For scroll animation use GSAP with ScrollTrigger (free throughout, used by Quanta). Pin the scene with short text beside or over it. Use Lenis smoothing where useful and pre-render video where live interaction adds nothing. See [references](references.md#отбор-образцов-задача-10).
- Keep progress, answers and hint records in the student's browser `localStorage`. Send nothing to the owner or a server. No connection to the `edu` gradebook.
- Share components across the book for revealable steps, answer checks, logged hints, live models and summary cards.

## Shared and personal versions

| Feature | Shared textbook | Owner's version (`project1000`) |
| --- | --- | --- |
| Devices | Desktop first. Owner may add phones later | Desktop only, permanently |
| Density | Alternate short sections and overviews | Maximum density, small elements |
| Vectors on photos and renders, predictions | Key features | Yes |
| Inline interactions and stepwise solutions | Yes | Yes |
| Templates, traps and revisiting mistakes | Yes | Also endless practice and personal records |
| Dark gaming look, blueprints, glow | Restrained glow | Core design |
| Cards and review | Gentle, no queue pressure | Full experience for enjoyment |
| Difficulty | Match the student | High from the start, embrace difficulty |
| Sounds | Minimal throughout | Minimal throughout |
| Subjects | Physics first (olympiad, EGE) | All EGE subjects and excursions beyond the exam |
