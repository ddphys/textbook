# References

Examples the owner shared and what to borrow, collected 2026-12-05. See [conclusions](vision.md) and [screenshots](references/). Keep original HTML presentations and PDFs out of Git because of size and third-party ownership.

## A Drop from a Wheel — main teaching model

![A Drop from a Wheel](references/kaplya-s-kolesa.jpg)

The owner holds this HTML lesson. Six sections on one page cover rim point velocity → hodograph → droplet flight → spray → slope → problem. Each section offers ◂ ▸ and All controls for steps, sliders for point A on the rim and slope angle, and buttons to release a drop. The final solution takes three numbered lines with a green box around the answer.

The owner loves this example with one reservation. Arrows, type and drawings are oversized, as if the presentation feared small details. Use a smaller, denser version as the foundation.

## Limiting static friction

![Static friction](references/trenie-pokoya.jpg)

The owner holds this group lesson deck. It uses KaTeX, three.js, Mulish, light flat styling and teacher notes per slide.

Borrow the three EGE problems on one idea (wall, turn, disk), progressive static versus sliding friction diagram, sliders showing slip onset, surface selector (dry asphalt, wet asphalt, snow, ice), one question per force revealed, clues to limiting conditions (“minimum”, “doesn't slip”) and a final skills checklist. Avoid slides, oversized elements and school styling.

## Instagram cards (Prayas Concept Classes)

![Cards](references/instagram-cards.jpg)

One idea per card. Pair a formula with a small animation of centripetal acceleration, a pendulum or harmonic oscillations. The owner likes the soft glow, muted dark background and colors. Useful for review cards and dark theme mood.

## Newton's Lab — https://newtons-lab.netlify.app/

![Newton's Lab](references/newtons-lab.jpg)

Lesson2Play's 3D textbook for ages 12–15 runs locally on a custom WebGL2 engine. A 3D classroom has a desk and topic books. A pop-up book turns pages in 3D. In the lab, get a cart to the sensor in 2.00 s ± 0.10, with instruments, attempt history, stations and sound.

Borrow the goal with tolerance, instruments, attempt table and sense of wonder. Avoid a page-turning book with little to learn, generic emoji, pills and gradient branding, and locked stations.

<a id="сайт-ddphysru--главный-образец-вида"></a>
## ddphys.ru — main visual model

The owner chose the main site (`ddphys/edu`, https://ddphys.ru/) for fonts, palette and controls. Give the textbook its own page composition.

![Catalog](references/edu-katalog.jpg)
![Course page](references/edu-kurs.jpg)
![Lesson header](references/edu-urok-shapka.jpg)
![Homework cover](references/edu-dz-oblozhka.jpg)
![Homework problems](references/edu-dz-zadachi.jpg)
![Formula reference](references/edu-formuly.jpg)

Borrow these features.

- Full-width saturated blue banner with large title, large counters with small-cap labels and a huge pale lesson number in the background.
- Wide bold modern Unbounded headings, Manrope or system sans serif body, STIX Two Text for formulas and diagram lettering.
- Flat light blue panels on white with 12–16 px radii, no shadows or borders.
- Pill buttons, primary blue or white on blue and secondary quiet text.
- List rows with a large number, title, subtitle and thin green progress bar.
- Consistent quantity colors in formulas and prose. Click for meaning and units.
- Green for solved. Fill progress bars smoothly. Animate only opacity and translation.

See `src/styles.css` (`:root` and student palette), `src/components/Poster.jsx` for headers, `docs/guides/design.md` and `formuly/` for the reference.

<a id="отбор-образцов-задача-10"></a>
## Selecting examples (task 10)

The owner dismissed nearly everything on the [ChatGPT](tasks/10-otvet-chatgpt.md) and [Gemini](tasks/10-otvet-gemini.md) lists as ugly crap (“уродским калом”).

**Owner benchmark, 2026-12-05.** Brilliant is good, Foxford a good neutral site and Red Blob Games poor. Aim for a polished, light, modern product. Avoid homemade academic and hobby pages even with clever interactions.

Claude's 1440×900 screenshot survey follows.

| Site | Verdict | Takeaway |
| --- | --- | --- |
| brilliant.org | Main model | Warm light background, big heading with italics, floating task screens, green primary button and ample space |
| apple.com/airpods-pro | Rhythm | Huge title → close-up in empty space → two text columns. Sticky section navigation |
| stripe.dev | Typography | Huge sans serif, monospace labels, fine rules and framed FIG. 1 drawings |
| play.date | Bold color | Full screens in one bright color, large product, short paragraphs |
| quantum.country | Partial | Inline review cards and a side retention scale. Ordinary book layout |
| learningsynths.ableton.com | Partial | Drag to hear on the first screen. Too bare |
| joshwcomeau.com | Partial | Inline models, right contents highlighting the current section and sound. Skip cartoons |
| pudding.cool (yard-sale, teenagers) | Partial | Start with one person, then a hundred. Skip magazine comic styling |
| eyes.nasa.gov | 3D only | Live scene as subject matter |
| mathigon.org | No | Dated fractals, testimonials and raspberry course sidebar |
| ncase.me (trust, polygons), seeing-theory | No | Amateur drawings or dated appearance |
| foxford.ru | Inaccessible | Blocks foreign addresses. Owner's neutral example |

**Owner ratings before Claude opened these sites, 2026-12-05**

| Site | Rating | Takeaway |
| --- | --- | --- |
| [Quanta — How We Came to Know Earth](https://quantaseries.quantamagazine.org/) | Good, excellent animation (“анимации отличные”) | Use striking scenes wherever helpful, even every problem. Cost is no constraint (owner, 2026-12-05) |
| [R2D3 — machine learning](https://r2d3.us/visual-intro-to-machine-learning-part-1/) | Excellent | One graphic changes stepwise with scrolling text |
| [Wooting 80HE](https://wooting.io/wooting-80he) | Liked | Product page |
| [ABC News — burger prices](https://www.abc.net.au/news/2024-08-05/cost-of-living-interest-rates-burgers/104156654) | Fine, clear | Explain through one familiar object |
| [The Pudding — pockets](https://pudding.cool/2018/08/pockets/) | Fine, clear | Overlay comparisons, measure directly on the object |
| [Getty — Persepolis Reimagined](https://persepolis.getty.edu/) | Unrated | — |

**Implementation survey.** Claude scrolled the examples and checked loaded libraries on 2026-12-05.

![Quanta](references/quanta.jpg)

**Quanta — How We Came to Know Earth.** A central low-poly Earth transforms by chapter on scroll. Clouds and orbital data, climate model cubes, microbial cell, incandescent Venus and Earth with cities. Separate Draco-compressed GLB models (0.9–4 MB) from a 3D editor. Chapter title and brief text left, contents highlighting the chapter right. Intro phrases appear one per screen over blurred Earth with orange keywords. Dark star field, serif headings. Webflow, three.js, GSAP ScrollTrigger and Flip, Lenis smoothing.

Try one evolving object per spread. Bridge → forces on car → N = 0 → flight. Follow Blender → glTF → three.js.

![R2D3](references/r2d3.jpg)

**R2D3 — machine learning.** Scrolling rearranges the same data points from a plot matrix to one plot, threshold histogram, decision tree, points flowing down the tree and accuracy bars. Narrow text switches sides beside the graphic. White background, thin sans serif and two colors. D3, SVG and Canvas.

Carry the same bodies, forces and numbers between views. Transform a force vector into an equation, then an N(v) graph.

![ABC](references/abc-burger.jpg)

**ABC — burger prices.** Text cards scroll over a pinned graph, adding points, lines and shaded periods. A burger marks a point and ingredients become lines. Inline labels with icons double as the legend. Next.js and SVG.

Pin the formula or drawing and add forces and labels one by one as steps scroll over it. Match quantity label colors to the drawing as in the ddphys.ru formula reference.

![Pudding](references/pudding-pockets.jpg)

**The Pudding — pockets.** Scrolling combines 80 translucent outlines into average women's and men's pockets, then overlays dimensions. Choose an object (phone or hand) to see if it fits. D3 and SVG.

Overlay many trajectories or cases and their average. Ask students if something fits.

![Wooting](references/wooting.jpg)

**Wooting 80HE.** Large product photos on light gray, short oversized headings, rounded panels, short WebM animations, variant switches (2.8° / 6° / 10°), Figtree and Next.js. Borrow the light product styling and instant visual response to changed conditions.

**Getty — Persepolis Reimagined.** Cinematic intro with pre-rendered MP4 fog, one phrase per screen, large title, Enter and sound buttons. Captures the wheel, disabling standard scrolling. Pre-rendering in Blender can deliver impact cheaply where live 3D adds little.

**Common pattern.** Keep one changing object on screen while short passages scroll beside or over it. Each passage changes the whole picture.

Kontinentalist, OP-1, Framework, Getty, Rijksmuseum and neal.fun failed to open or lacked images in Claude's environment. Claude skipped sites exclusive to ChatGPT's list.

## Friction trainer on edu

The owner sees this as the prototype. In `ddphys/edu` see `src/trainers/`, `docs/trainer-friction.md` and `docs/trainer-friction-mockups/`.

About 40 templates produce hundreds of variants. Students identify friction type, then direction. Traps expose common errors and mistakes return later in mirror image. One walkthrough procedure includes a switch between classroom and board rider perspectives.

The site chose B2, large game cards for phones, and rejected the dark blueprint C. Desktop textbook pages need less scale than B2. C better suits the owner's personal version.

## Other directions proposed by the agent

- Bartosz Ciechanowski (ciechanowski.me). Long articles, dozens of small live models and fine lines. Closest to *A Drop* without fear of detail.
- DK encyclopedias and Macaulay's *The Way Things Work*. Spreads, cutaways and callouts. The owner recalled similar childhood encyclopedias.
- Games. Zachtronics solution histograms, Outer Wilds discovery journal in place of a progress bar and chess game analysis rating each step.
- Technical drawing and measuring instruments as a visual language.
