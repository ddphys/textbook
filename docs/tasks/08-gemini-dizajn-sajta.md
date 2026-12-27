# Task 08 — Gemini site redesign

**Gemini (Neon), strongest reasoning model, fresh chat.** Read public links without attachments. If they fail, the owner attaches an archive of `site/` and `docs/`. Claude can assemble it on request.

The [task 07 skeleton](07-otvet.md) works, but the owner dislikes the look. Redesign within the vision, keeping engine and spread format.

Return all Gemini replies to Claude in full and in order. Claude places files, builds, reviews in a browser, returns build errors to Gemini and merges into `main`.

---

## Gemini prompt (copy through end of file)

~~~
Redesign the physics textbook site. The owner considers the previous model's work a generic AI site unrelated to the references. Use your judgment for aesthetics and usability within the requirements.

Study references before code.
1. Open and examine every image below.
2. Read docs/references.md for the owner's likes and dislikes per image.
3. Only then review the code.

Follow kaplya-s-kolesa.jpg most closely for presentation while reducing its childlike scale of arrows, type and drawings. From Giancoli take the photo/diagram contrast, vectors over images, serif headings and color accents on white. Other guides include DK encyclopedia spreads, technical drawings, instrument scales and Bartosz Ciechanowski's interactive articles.

Students independently study grade 11 physics for BMSTU's Step into the Future olympiad. Each long spread covers one solution technique. Public code at https://github.com/ddphys/textbook under site/.

Required reading
- https://raw.githubusercontent.com/ddphys/textbook/main/docs/references.md
- https://raw.githubusercontent.com/ddphys/textbook/main/docs/vision.md
- https://raw.githubusercontent.com/ddphys/textbook/main/site/astro.config.mjs
- https://raw.githubusercontent.com/ddphys/textbook/main/site/package.json
- https://raw.githubusercontent.com/ddphys/textbook/main/site/src/components/Answer.astro
- https://raw.githubusercontent.com/ddphys/textbook/main/site/src/components/Bridge.astro
- https://raw.githubusercontent.com/ddphys/textbook/main/site/src/components/Criteria.astro
- https://raw.githubusercontent.com/ddphys/textbook/main/site/src/components/Guess.astro
- https://raw.githubusercontent.com/ddphys/textbook/main/site/src/components/Hints.astro
- https://raw.githubusercontent.com/ddphys/textbook/main/site/src/components/Model.astro
- https://raw.githubusercontent.com/ddphys/textbook/main/site/src/components/Progress.astro
- https://raw.githubusercontent.com/ddphys/textbook/main/site/src/components/Source.astro
- https://raw.githubusercontent.com/ddphys/textbook/main/site/src/components/Step.astro
- https://raw.githubusercontent.com/ddphys/textbook/main/site/src/components/Summary.astro
- https://raw.githubusercontent.com/ddphys/textbook/main/site/src/content.config.ts
- https://raw.githubusercontent.com/ddphys/textbook/main/site/src/content/razvoroty/_shablon.mdx
- https://raw.githubusercontent.com/ddphys/textbook/main/site/src/content/razvoroty/uslovie-otryva.mdx
- https://raw.githubusercontent.com/ddphys/textbook/main/site/src/layouts/Book.astro
- https://raw.githubusercontent.com/ddphys/textbook/main/site/src/lib/bridge.ts
- https://raw.githubusercontent.com/ddphys/textbook/main/site/src/lib/lesson.ts
- https://raw.githubusercontent.com/ddphys/textbook/main/site/src/lib/sound.ts
- https://raw.githubusercontent.com/ddphys/textbook/main/site/src/lib/storage.ts
- https://raw.githubusercontent.com/ddphys/textbook/main/site/src/pages/index.astro
- https://raw.githubusercontent.com/ddphys/textbook/main/site/src/pages/progress.astro
- https://raw.githubusercontent.com/ddphys/textbook/main/site/src/pages/razvoroty/%5B...id%5D.astro
- https://raw.githubusercontent.com/ddphys/textbook/main/site/src/styles/book.css
- https://raw.githubusercontent.com/ddphys/textbook/main/site/tsconfig.json

Required owner images
- https://raw.githubusercontent.com/ddphys/textbook/main/docs/references/giancoli-1.jpg
- https://raw.githubusercontent.com/ddphys/textbook/main/docs/references/giancoli-2.jpg
- https://raw.githubusercontent.com/ddphys/textbook/main/docs/references/giancoli-3.jpg
- https://raw.githubusercontent.com/ddphys/textbook/main/docs/references/instagram-cards.jpg
- https://raw.githubusercontent.com/ddphys/textbook/main/docs/references/kaplya-s-kolesa.jpg
- https://raw.githubusercontent.com/ddphys/textbook/main/docs/references/newtons-lab.jpg
- https://raw.githubusercontent.com/ddphys/textbook/main/docs/references/trenie-pokoya.jpg

Keep unchanged

- Astro, MDX, KaTeX, TypeScript and plain CSS. No React, Vue, Tailwind or UI kits.
- Component names and parameters used by the template and demo. New optional parameters are allowed.
- Engine logic and localStorage keys in site/src/lib/storage.ts and lesson.ts. Preserve student progress.
- Light background, desktop widths from 1280 px, adaptable to phones later.
- No external requests. Use local @fontsource fonts. Pin exact versions in package.json if replacing them.
- GitHub Pages, base = "/textbook/".

Free choices

- Grid, typography, colors, component styling, demo composition and bridge drawing.
- Propose new velocity, acceleration, force, momentum and field colors if preferred.

Required design qualities

- Alternate short, distinct passages of prose, live models, questions and tasks. Bring the topic together in a full-width encyclopedia spread with a central illustration or model and surrounding callouts. Alternate quiet and dense areas.
- Vary size and density with context. Avoid a monotonous narrow column or uniformly tiny, dense content.
- Avoid generic AI styling, rounded shadow cards, emoji, candy gradients, pill buttons, glass, icon/title/two-line grids and blanket centering.

Delivery

You cannot run the build. Another contributor will build and return errors. Take care.

1. First reply with one line per image explaining what you adopted, a 5–10 line concept and rationale, a quantity/color/hex table, fonts and lists of changed, new and removed files.
2. Send every changed or new file in full, as below.

### site/src/styles/book.css
````css
<file contents>
````

Use repository-relative paths and four backticks so ordinary code fences fit inside. Omit unchanged files and package-lock.json.
3. If needed, stop between files with `Продолжение следует: осталось <список файлов>` (“To be continued. Remaining files — <list>”). I will reply `дальше` (“continue”).
4. End the final message with `Все файлы отправлены` (“All files sent”) and nothing else.
~~~
