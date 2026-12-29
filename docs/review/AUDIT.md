# ddphys/textbook review

**December 11–12, 2026 · [main snapshot 0390d11](https://github.com/ddphys/textbook/tree/0390d11769396fa48c357c27b31fdc6c4daa3ce1) · grade 11 Engineering physics**

[Chapter concept and scenario](VISION.md) · [Final preparation and release](ROADMAP.md) · [Work, acceptance and owner decisions](BACKLOG.md)

**Owner shortcut.** Read the [six findings](#ответы-на-шесть-вопросов), [two feedback errors](#почему-интерфейс-может-убедить-слишком-рано), [textbook comparison](VISION.md#что-изменилось-после-чтения-источников-об-узлах) and [opening screen](VISION.md#глава-в-работе-ученика). For the imminent final start with [participation deadlines](ROADMAP.md#что-известно-на-12-декабря-2026-года).

<a id="заключение-редактора"></a>
## Editor's verdict

**Both chapters are worth reading now. They cannot yet establish readiness to solve.** The book lets readers follow physics reasoning without tending to the interface. But it has made almost every important decision for them. It names the method, draws arrows, chooses the axis and sets zero. In both chapters the first checkable action is entering a number.

Try this in under a minute. Enter any wrong number in the [puck problem][otasks]. The page supplies both equations and the symbolic result while the header still reports zero hints (`Подсказок 0`). One mistake in the supposedly unaided (`без подсказок`) [resistor bridge][ptasks] reveals the two unknowns to choose. **The counter misses the most valuable learning moment, leaving educators unable to see it.** Relabeling the counter cannot fix this.

I'd start with two sheets. On one, explain how an ammeter can carry current at zero voltage. Days later, tackle an unfamiliar circuit without a method label. Build the entire chapter around that transition. Before drafting, examine how several Russian-language textbooks handle it, where notation differs and what hard step they omit. See [source analysis and sample prose](VISION.md#исследование-до-черновика).

<a id="ответы-на-шесть-вопросов"></a>
### Six answers

| Question | Finding and decision |
| --- | --- |
| Where to rebuild | Compare cases differing in one essential condition. Choose a model, explain its limits, solve on paper and revisit in another setting. Keep the full chapter readable. |
| What could beat print and video | Video shows motion. A site can take the reader's hypothesis, change just the disputed condition and expose contradiction. Buttons mostly replay a preset route today. |
| Where confidence may mislead | Formula in title, repeating numerical example, success after formula disclosure, visible old answers and reviewed status. These are risks. Frequency among students is unknown. |
| How to develop skill | Distinguish cases → recover missing step → assemble solution → choose among techniques independently → repeat later. Include a case where the latest technique fails. |
| What to emulate | Separation's voice and felt weight. Nodes' connection to a real task and current checks. Defer copying either chapter wholesale. |
| How to accelerate release | Compare topic sources before each draft. Group several tasks around one verified diagram. Submit prose with illustration positions. Complete one topic through delayed testing before scaling. |

<a id="основания-и-границы-проверки"></a>
## Evidence and limits

Following [project procedure](../prompts/project-review.md), I checked instructions, plans, branches, open PRs, material readiness and the live site. Tables report reproducible observations. Student behavior predictions are editorial hypotheses. I worked independently through the book in Chromium. No school student participated. Reading time was unmeasured. No access to others' progress or olympiad accounts was needed.

This was open editorial and technical review with answers, register and sources visible. **No observation counts as an independent solution or vote for a BMSTU error.** [Task 14](../tasks/14-gemini-chatgpt-slepaya-proverka.md) remained undone and register unchanged. Numbers represent test inputs, published data or editorial examples.

<a id="что-воспроизведено"></a>
### Reproduced checks

- In [site](../../site/package.json) on Node 24.22.3 and npm 11.19.1 ran `npm ci --no-audit --no-fund`, `npm run build` and `npm run preview -- --port 3000 --host 0.0.0.0` with separate cache. After relocating unwritable npm cache, four pages built in 1.64 s. Base `/textbook/`.
- Four GitHub Pages HTML GETs matched local builds byte for byte. SHA-256 prefixes for [home][home], [Separation][o], [Nodes][p] and [progress][g] respectively — `ced0ee9a`, `e3a3655a`, `b3908b6c`, `799e54dd`. Live links below may change. Line numbers refer to the snapshot. Use that revision for historical line references because relative links follow the current branch.
- Chromium 156, Playwright, clean profiles. Full runs locally at 1366×768 and on Pages at 1440×900. Contents, sound toggle, every section link, both shortcuts, animation playback and replay, all hints, wrong and right entries, reload, progress and return. No page errors on ordinary paths. Checked sound state only, without judging quality.
- Separate local runs covered direct unaided tasks, keyboard, result editing, two tabs, write failure, corrupt storage, JS off, reduced motion and narrow windows. Print handler made copies. Intercepted system dialog and rendered Chromium A4 PDFs. Both posters fit one page each and were inspected after rasterization. Physical printing, other engines and screen readers untested.

<a id="маршрут-читателя"></a>
## Reader journey

| Screen | Action and observation | Implication |
| --- | --- | --- |
| [Cover][home] | Both of 2 spreads initially unopened. [Introduction](../../site/src/pages/index.astro#L14) promises prediction and experiment. Both pages explain and set tasks without required prediction or controllable experiment. | Throw illustration and five-color key suggest universal coverage. Offer understanding, attempting unaided or resuming a task. |
| [Separation opening][o] | Title gives equality. Header, introduction and map repeat one thesis. At 1366×768 map starts y≈564 and task shortcut y≈1042. | Answer crowds out first observation. Remove zero statistics. Ask what scales will show. |
| [Forces and speed][oforce] | Distinguishes weight and gravity, shows inward direction. Show (`Показать`) and Replay (`Ещё раз`) rotate tangent. Radius and speed fixed. | Excellent short direction illustration. Try choosing tangent or comparing crest and dip. |
| [Other applications][owhere] → [example][oex] | One paragraph packs reaction sign change, two sphere equations and string constraint. Then only 40 m bridge repeated. | Support disappears at hardest point. Compare bridge and loop at equal speed and radius. |
| [Tasks 1–4][otasks] | 90 m bridge, weight, loop and puck. Opened 2 + 2 + 2 + 3 hints and checked 4 forms. `30 м/с` prompts for number. `3e1` accepted. | First two test substitution and units. Last two require energy, height and projection choices. No intermediate drawing before answer. |
| [Poster][os] → [progress][g] | Four cases in one diagram. Answers, 9 reveals and reviewed status (`Разобран`) persisted. Header still shows zero steps and zero opened (`Шагов 0`, `Открыто 0`). | Compare earlier. End with rebuilding drawing from blank paper before printing. |
| [Nodes opening][p] → [potential][pphi] | Task link y≈1068. Map asks upper rail potential without numerical data. Poster still labels it φ. | Give symbolic answer to symbolic question or ask how to form equation. |
| [Branch][psign] → [meters][pmeter] → [example][pex] | Button animates level, source jump and node. Meters static. Example derives 7 V, explains negative current, checks balance and connects to charging. | Best part of chapter two. Invite sign interpretation when minus appears. |
| [Tasks 1 and 2][ptasks] | Two four-branch tasks, 4 + 3 hints, 3 fields each. First demands complete solution despite missing jumper-current instruction. Both source links point to same ZIP. | Between replacing ammeter with wire and finding wire current, mentally isolate part of circuit and balance across its boundary. |
| [Task 3][ptasks] → [poster][ps] | Two-unknown bridge. One field without help button but hints on error. Poster still uses one equation for one potential. | New skill. Prepare for two equations and ask another question outside labeled topic. |
| [Progress][g] | Both reviewed after 7 problems, 11 fields and 16 hints. Same after separate first-try unaided successes. Help totals differ. | [Page copy](../../site/src/pages/progress.astro#L12) promises solved problems. [Actual rows](../../site/src/components/Progress.astro) cover chapters only. Cannot resume specific attempt. |

<a id="две-главы-глазами-редактора-и-физика"></a>
## Two chapters through editorial and physics review

<a id="условие-отрыва"></a>
### Separation condition

[Text and figures](https://github.com/ddphys/textbook/blob/661686d/site/src/content/razvoroty/uslovie-otryva.mdx) · [Opening](https://github.com/ddphys/textbook/blob/661686d/site/src/content/razvoroty/uslovie-otryva.mdx#L44) · [Limit transition](https://github.com/ddphys/textbook/blob/661686d/site/src/content/razvoroty/uslovie-otryva.mdx#L123) · [Problems](https://github.com/ddphys/textbook/blob/661686d/site/src/content/razvoroty/uslovie-otryva.mdx#L165)

**Good introductory dynamics. Halfway to an olympiad model chapter.** “ёкает” evokes the stomach lurch. Explaining why a speedometer can stay steady during acceleration matters more than deriving the square root. Speed in km/h provides a sanity check. Keep the voice, shorten repeated derivation and let students choose radial direction.

1. **The title overpromises.** Assume contact with a smooth unilateral support, calculate required normal force and test admissibility. At $N>0$ the support pushes. At $N=0$ we reach a limit. Required $N<0$ rules out that motion with this support. After separation $N$ also vanishes. Equality alone cannot prove a widening gap. Check trajectory and nearby reaction values. At minimum speed atop an internal loop equality can coexist with contact, as task 3 uses. A two-way fastening can pull. Center the spread on this tension.
2. **Local versus entire path.** At the top use $mg-N=mv^2/R$ for a point mass on a bridge and $mg+N=mv^2/R$ inside a loop. The same above-threshold speed loses contact in one and retains it in the other. The top equation cannot establish arrival along the arc for given acceleration. The [model](../../site/src/lib/bridge-physics.ts#L19) starts at the top. State initial conditions and assumptions. Identify the body experiencing weight. Draw car and road separately when showing weight and reaction.
3. **String and puck.** In the [string passage](https://github.com/ddphys/textbook/blob/661686d/site/src/content/razvoroty/uslovie-otryva.mdx#L143) tension may just touch zero at the top of a limiting full turn. With insufficient energy slack may arise earlier. A perfectly stationary puck atop a smooth sphere stays there undisturbed. For [task 4](https://github.com/ddphys/textbook/blob/661686d/site/src/content/razvoroty/uslovie-otryva.mdx#L193) say the puck was nudged off the top with negligible initial speed and height change. Draw angle, height zero and both projections. These edits concern original exposition.
4. **Toward independence.** Show two unlabeled tracks. Where does faster motion increase pressure? Follow with task 2, a loop with energy line blank and a puck without drawn forces. Keep task 1 for optional unit practice. Next day offer suspension or rigid constraint without mentioning separation. Proposed exercises still require project checks.

<a id="потенциалы-узлов"></a>
### Node potentials

[Opening and analogy](../../site/src/content/razvoroty/potencialy-uzlov.mdx#L53) · [Three branches](../../site/src/content/razvoroty/potencialy-uzlov.mdx#L234) · [Round](../../site/src/content/razvoroty/potencialy-uzlov.mdx#L320) · [Bridge and poster](../../site/src/content/razvoroty/potencialy-uzlov.mdx#L356)

**Strong competition preparation with a harder independent route.** The problem has provenance, several results and a meaningful circuit change. A second source receiving energy and a final node check outweigh five more calculations. Pilot the new format here.

- “если в цепи всего один источник, её почти всегда удаётся свернуть” suggests one source almost guarantees simple reduction. The last unbalanced resistor bridge already disproves that heuristic. Try “Replace two resistors with one. If another branch leaves their junction, why can't we simply add the resistances?” Source count alone cannot select a method.
- Choosing zero precedes recognizing **the same node** in a tangled diagram. Redraw preserving connectivity. One vertex may span an entire rail. Equal potentials in one state cannot merge separate nodes. A resistor and source in one branch create an intermediate point conveniently eliminated from unknowns.
- Limit the hill analogy in the [caption](../../site/src/content/razvoroty/potencialy-uzlov.mdx#L59). On a resistor current flows toward lower potential. Branch current also depends on EMF. Beside $I=(\varphi_a-\varphi_b\pm\mathcal E)/R$ specify $R>0$, steady state and reference direction. Never divide zero difference by zero resistance for an ideal ammeter. Preserve its position and use current balance.
- **Drawing gives away the result.** The [first arrow](../../site/src/content/razvoroty/potencialy-uzlov.mdx#L261) points up while [calculation](../../site/src/content/razvoroty/potencialy-uzlov.mdx#L280) uses three downward arrows. Both conventions work but the diagram reveals the outcome. Start with three assumed downward arrows and compare actual directions later. Add “algebraic”, subscripts and original circuit result to poster. Write independent equations as needed for multiple unknown potentials.
- **Provenance risk.** [Variant 2 and notes](../../materials/shag-v-budushchee/text/2526.md#L218), [shared crop](../../materials/shag-v-budushchee/risunki/originaly/2526-v1-2-uslovie.png), [displayed circuit](../../site/public/risunki/2526-v2-2-ispravlen.svg). Prose discloses reversed polarity but [caption](../../site/src/content/razvoroty/potencialy-uzlov.mdx#L350) labels it official (`Официальная задача`). Interface rejects `0,661` from original drawing notes and accepts `10,083` for adaptation. This tests interface behavior only. Preserve original separately. Label adaptation in diagram and attempt without guessing organizer intent. Withhold grading pending provenance check. Later use to explore existence of a positive-resistance solution.
- **Show written work.** [2526-v1-2](../../materials/shag-v-budushchee/text/2526.md#L71) levels 0, 2, 4, 6 and 8 are nonadditive. Level 6 needs correct meter readings, resistance expression and arithmetic error. Three numbers cannot establish it. The [criteria component](../../site/src/components/Criteria.astro) is a simple table while [Step](../../site/src/components/Step.astro#L13) says “За этот шаг” (for this step). Place level conditions beside paper solutions. Never award points automatically for clicks.

<a id="язык-и-темп"></a>
### Language and pace

The [guide](../stil-teksta.md) discourages bureaucratic prose. Two limits remain. Teacher-like wording cannot ensure students reconstruct missing reasons. A word excluded from captions may name a valid concept among educators. Use precise narrative and denser reference notes. Ask which current is knowable without resistances instead of a generic comprehension check.

| Passage | Editorial trial | Purpose |
| --- | --- | --- |
| “Дорога может только толкать…” (road can only push) straight to conclusion | “Assume the wheels still roll on the road. Our calculation requires the road to pull them downward. Can it?” | Separate hypothesis and conclusion. |
| “Ничего страшного”, “запомнить знак легко”, “почти всегда” | “You chose downward and got a negative number. Show where current actually flows.” | Give action in place of difficulty judgments. |
| Generic headings “Пример решения”, “Что запомнить” | In contents try “Why allow extra speed in a loop?” and “Choosing the EMF sign”. Retain general cheat sheet label on posters. | Find ideas on return. |
| Verbatim official statement referring to figure | Keep clearly marked source block. Ask a separate short author question before solving. | Separate quotation, correction and explanation. |

Premature simplification risks as much as dense prose. [Task 12](../tasks/12-chatgpt-glava-otryv.md) and [task 13](../tasks/13-gemini-glava-potencialy-uzlov.md) specify sequence, numbers, files and components with model layouts and answers. Neither requires comparing authors' approaches, identifying a missing link and proposing our version. [Example search replies](../tasks/10-otvet-chatgpt.md) studied appearance. **Change the author brief** before fluent but instructionally empty prose arrives.

<a id="почему-интерфейс-может-убедить-слишком-рано"></a>
## Why feedback may convince too soon

Synthetic values only. See [BACKLOG](BACKLOG.md). P0 risks privacy or misleading learning conclusions. P1 blocks scaling. P2 follows student testing.

| Priority and location | Reproduction | Implication |
| --- | --- | --- |
| P0 B01 [form](../../site/src/components/Answer.astro#L25) | Disable JS locally, enter 17 in first field and select Check (`Проверить`). Observed GET `/textbook/razvoroty/uslovie-otryva/?response=17`. Separate JS-enabled run sent no answer. | Browser submits named field by default. Without handler the answer reaches URL, host request and potentially history. Local-only guarantee fails under fault. No actual transfer of others' data established. |
| P0 B02 [comparison](../../site/src/lib/lesson.ts#L99) | In Nodes try `-0,009` for voltage magnitude, `3,43` for `3,438`, `24,5` for resistance rounded to integer and `0,866` for `0,857` on bridge. All four marked correct (`Верно`). | One absolute tolerance accepts wrong sign and multiple last-place errors. Separate mathematical value, rounding and notation. Avoid unnecessary trailing zeros. Tolerances originate in [brief 13](../tasks/13-gemini-glava-potencialy-uzlov.md), upstream of code. |
| P0 B02 | Check 30 then edit to 31 without submitting. Still marked correct. | Clear verdict on edit. Optionally preserve checked value separately. |
| P0 B03 [answer logic](../../site/src/lib/lesson.ts#L81) | On fresh puck attempt enter 1 without help. `retry` gives $h=2R/3$. Variant 1 ammeter error reveals 81.25 V. | Same response for any wrong number obscures numerical slip versus misunderstanding. Distinguish question, hint and intermediate result as help types. |
| P1 B04 [state](../../site/src/lib/lesson.ts#L71) | After reviewed status submit 31 on bridge or 42 on final circuit and refresh. Form shows latest error, progress earlier success. | `some(a => a.ok)` records any historical success. Hides current difficulty, assistance level and lack of independent repeat. |
| P1 B04 | First circuit [hints](../../site/src/components/Hints.astro) keyed `uzly-v1-v` cover V, A and resistance. Similar second circuit. Reload shows open hints and entered answers. | [Storage](../../site/src/lib/storage.ts) tracks group timestamps and per-field input lists without attempt boundaries. Cannot assign help to one of three answers. Restart blank. |
| P1 B05 | In two tabs first-tab input and hint update second-tab counter but leave fields empty until reload. Simulated `setItem` failure changed `1 из 2` to `0 из 2` after reload. Valid JSON containing `hints: null` broke initialization in separate temporary profile. | [Read logic](../../site/src/lib/storage.ts#L19) omits nested type checks. Document memory lasts only its lifetime. Old readable data may outrank newer in-memory entries. Explain save mode, recover safely and synchronize without losing drafts. |
| P1 B06 [header](../../site/src/pages/razvoroty/%5B...id%5D.astro#L15) | Headers show 0 opened steps after all actions. Progress counts an absent “I don't know” button (`Я не знаю`). | [Count](../../site/astro.config.mjs#L8) correctly covers only `Step`. Interpretation fails. Use problems with explicit parts. Avoid replacing zero with form count. |

<a id="почему-не-стоит-просто-вернуть-старую-версию"></a>
### Limits of reverting to the old version

Built [demo daa2080](https://github.com/ddphys/textbook/blob/daa2080a82255d41134851c29a435da6cf10b73b/site/src/content/razvoroty/uslovie-otryva.mdx) in separate temporary directory. Logic in `lesson.ts`, `scene.ts`, `bridge.ts` and `Step` unchanged through reviewed snapshot. **This checks retained capabilities. Neither published chapter contains this scene.**

- Prediction retains first choice and returns it at end. Initially one of three steps visible. Wrong “Вдоль скорости” (along velocity) reveals explanation and next step. Second-step “Я не знаю” reveals explanation without answering. Third accepts 20. Link disclosed 1/2/2 table. Entering 30 independently and reloading gave reviewed status despite first error. Explanation access helps without measuring independence.
- [Scene](../../site/src/lib/scene.ts) uses GSAP, ScrollTrigger and progress events. Running at 90 m and 36 m/s shows flight trail, 0 kN and 10 m/s². [Calculation](../../site/src/lib/bridge-physics.ts) separates arc, separation, tangent and flight. [Interface](../../site/src/lib/bridge.ts) connects graph, controls and attempts. Launch cannot certify all modes' numerical accuracy.
- Geometry persists from forces to equation. But [each section uses at least 80% viewport height](../../site/src/components/Scene.astro), page position controls diagram state and progress also depends on opening steps. Hard to hold two states for comparison on rereading. Offer model as optional experiment with two stable adjacent frames and normal text scrolling.

<a id="изображение-набор-и-техника"></a>
## Graphics, typesetting and technology

**Composition.** White paper, dark text, blue banner, even spacing and local fonts give the site an identity. Four scales compete on problem screens. [Widths](../../site/src/styles/book.css#L115) at 1366 px — 880 px body at 17.2/26.66 px, 256 px adjacent diagram, 1192 px large bridge diagram without width attribute and 600 px olympiad circuit. First forms begin near y=4480 and 5979 respectively. Chapters before expansion span 6814 and 9496 px. Length itself is fine. Opening all hints scrolls the first circuit out of sight just when checking signs requires it.

**Typography.** Manrope suits navigation and Unbounded short titles. Long title and zero counters waste blue banner space. Try prose at 60–68 characters, 19–20 px, line spacing around 1.5. Size derivations and drawings by content. Judge by reading and locating earlier lines. [Global KaTeX font override](../../site/src/styles/book.css#L172) to STIX Two Text for `.mathnormal` changes some glyph metrics. No overlap established at the two main sizes. Change only after paired comparison on complex formulas. In [tasks 2 and 3](../../site/src/content/razvoroty/potencialy-uzlov.mdx#L342) at **both sizes**, comma after “25 Ом” and period after “4 Ом” start new lines. Hints mix `φ_ниж`, Unicode and linear fractions. Attach punctuation to the final fragment only. Use common math typesetting in hints too. Check indices, minus, decimal comma, units and reading without color.

**Illustrations.** [Karta](../../site/src/components/Karta.astro) gives quick entry but route circles look clickable without linking. “Уже знаете” (already know) checkmarks precede verification. Relabel as prerequisites, add one short self-test and direct task route. Remove estimated 30 and 45 minutes pending separate reading and attempt measures. [Ryadom](../../site/src/components/Ryadom.astro) keeps pictures beside paragraphs. At the [node](../../site/src/content/razvoroty/potencialy-uzlov.mdx#L167) one blue dot disappears and two appear, suggesting a splitting particle. Over equal time show three equal incoming charge portions and two plus one outgoing, with a fixed sum caption. [Poster](../../site/src/components/Shpargalka.astro) prints separately. Graphic and text occupy roughly the top half. Use remaining space for a blank diagram and recall question with safe margins.

**Accessibility and affect.** Skip link (`К содержанию`), visible focus, `fieldset`, `legend`, `aria-live`, diagram descriptions, replay and [optional sound](../../site/src/lib/sound.ts) exist. After Tab → Enter on first link the next chapter focus landed on All spreads (`Все развороты`). No document horizontal scrolling on tested pages at 1100, 1024, 720 and 683 px. Still check enlarged text, spoken math and adjacent identical button names, and focus return after final hint. `prefers-reduced-motion: reduce` still permits button-triggered SMIL. Offer final frame and meaningful caption. Keep error sounds off by default. Show successful work and let readers fix one line without losing the solution.

**Graphics cost.** Neither chapter has photos, 3D, Manim or a parameterized lab. This differs from the [vision](../vision.md) without necessarily indicating incomplete work. Checked inventory of 23 source crops and 19 SVGs in [published directory](../../site/public/risunki). In clean copy [risovat.py](../../materials/shag-v-budushchee/risunki/risovat.py) reproduced 17 byte for byte. Exactly two files, **both** published `2526` circuits, in the [note](../../materials/shag-v-budushchee/risunki/risunki_2526.py#L1) remain outside generator. [Inventory](../../materials/shag-v-budushchee/risunki/README.md) flags schematic nonuniform-field arrow lengths. Label absence of scale or calculate from model. Label and check source diagram, teaching reconstruction and simulation separately.

**Loading cost.** Cold local openings in separate contexts after fonts loaded. Summed Performance API navigation and resource `decodedBodySize`. Expanded sizes excluding headers cannot estimate student network, LCP or INP.

| Page | Requests | Total bytes | HTML | WOFF2 | External JS | KaTeX formulas | Body elements |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Separation | 16 | 392 095 | 98 846 | 214 956 | 5 275 | 56 | 1 952 |
| Nodes | 19 | 507 052 | 191 277 | 237 012 | 5 275 | 94 | 4 208 |

Optimize fonts and styles first, markup second. Cold CSS 73 018 bytes per page. HTML includes inline scripts. Preserve semantic KaTeX despite DOM count. Load future scenes on demand and repeat in same environment and on weak laptop. No evidence of speed problems yet.

**Architecture.** [Astro + MDX](../../site/astro.config.mjs), static math and small handlers fit. [Collection schema](../../site/src/content.config.ts) checks headers but omits question uniqueness, hint links, rounding conditions, criteria and provenance. [Layout](../../site/src/layouts/Book.astro) hardcodes course name. MDX uses absolute `/textbook/` paths. [Progress](../../site/src/components/Progress.astro) requests every entry rendered to count steps. Measure as content grows. Currently no bottleneck. [Storage](../../site/src/lib/storage.ts) has version prefix but chapter ID depends on URL. Static HTML exposes `data-key` answers to all readers. Fine for voluntary self-checks, insufficient for exam certification. Prioritize problem and attempt modeling over framework change.

<a id="сверка-с-git-и-с-планами"></a>
## Git and plan reconciliation

[README](../../README.md) links [AGENTS](../../AGENTS.md) and [STATE](../../STATE.md). [CLAUDE](../../CLAUDE.md) imports AGENTS. Reviewed [vision](../vision.md), [plan](../plan.md), [Step into the Future plan](../shag-v-budushchee.md), [style](../stil-teksta.md), [references](../references.md), [tasks and statuses](../tasks/README.md), materials and site. Status **before** the review branch follows.

| Check | Finding and decision |
| --- | --- |
| State at `e69db4a` | `git diff e69db4a..0390d11 --stat` shows only STATE, handoff via [PR 44](https://github.com/ddphys/textbook/pull/44). [41](https://github.com/ddphys/textbook/pull/41) added chapter two, [42](https://github.com/ddphys/textbook/pull/42) SVG, [43](https://github.com/ddphys/textbook/pull/43) map and poster. No incoming open GitHub PRs. |
| “Все ветки слиты” (all branches merged) | Origin had 38 branches besides main. `git branch -r --no-merged origin/main` returned only `claude/slovar-idej` at `150afe4`. Same `06-otvet.md` blob `945a1f7` as main. Already in `c1fa993` with newer task 07 table status. Commit outside main but no substantive debt found. Avoid repeat merge. Nothing deleted. |
| [ddphys/edu main, 26d3a16](https://github.com/ddphys/edu/blob/26d3a1609d2529e7c2dc20c685a1304e870a40dc/AGENTS.md) benchmark | Shared block differs only in merge exception. In edu agent merges rule edits and leaves owner decisions to owner unless owner requested change. [Here](https://github.com/ddphys/textbook/blob/0390d11769396fa48c357c27b31fdc6c4daa3ce1/AGENTS.md#L37) broader exception with [local agreement](https://github.com/ddphys/textbook/blob/0390d11769396fa48c357c27b31fdc6c4daa3ce1/AGENTS.md#L79) separately entrusting Claude to merge. Both `docs/prompts/{handoff,project-review}.md` pairs byte-identical. Resolve shared synchronization across repositories together. Owner authorized documentation PR merge after two review passes. |
| Archive, stages 1–2 | Task 01 canceled, 02–03 complete, 04 deferred after three seasons. [Book plan](../shag-v-budushchee.md#тексты-задач) and [text notes](../../materials/shag-v-budushchee/text/README.md) partly describe transcription continuing and only two complete seasons. Checked 10 + 10 + 10 IDs in [2324](../../materials/shag-v-budushchee/text/2324.md), [2425](../../materials/shag-v-budushchee/text/2425.md), [2526](../../materials/shag-v-budushchee/text/2526.md). Repeats list differences. No detailed solutions in 2526. This audit excludes renewed line-by-line PDF checks. |
| Stage 3 | [Reply 06](../tasks/06-otvet.md) gives 30 codes, claims main ideas for 256 statements and leaves 20 unmatched. “матрица готова” (matrix ready) cannot replace missing message 2 in Git. Totals agree. Assignments cannot be reproduced. Owner approval unrecorded. |
| Stages 4–7 | History contains skeleton 07, design trials 08–11, demo replacement 12 and chapter 13. Two published chapters. Owner accepted first sample. Second passed editor but awaits owner feedback along with new opening and ending. [Template](../../site/src/content/razvoroty/_shablon.mdx#L17) comment requires map and poster. Executable sample uses earlier Guess, Scene, Step and Summary without required imports. Excluded from build. No full paper mode, delayed mixed test, coverage matrix or published BMSTU level grading. |
| Physics | [05](../tasks/05-otvet.md) includes Gemini solutions and checks for 20 entries in 2024–26. [Register](../../materials/shag-v-budushchee/text/README.md#найденные-ошибки-официальных-материалов) has eight “2 из 3” rows and disputes **both** variants of 2526 no. 3. Claude calculations or checks recorded. Vote count cannot prove two blind runs. No 2324 blind runs recorded. [Package 14](../tasks/14-usloviya-2023-26.md) has 30 statements, no task 14 answers. Leave votes unchanged by this report. |
| Season | Owner opening qualification and writer's final conclusion differ in [reply 02](../tasks/02-otvet.md). Last year's archive cannot establish date or physics share. Prioritize [current alternatives and obligations](ROADMAP.md#что-известно-на-12-декабря-2026-года). |

<a id="что-считать-покрытием"></a>
### Counting coverage

Recount the [index](../../materials/shag-v-budushchee/text/index.md) mechanically. Select table rows whose ID starts with four digits and a hyphen. For unique statements exclude `Сюжет` (scenario) starting with equals. Sum only numeric scores. 411 distinct IDs, 276 statements, 2 073 known points across them, 53 missing scores. Archive uniqueness still allows identical reasoning across different statements.

| Period | Slots | Deduplicated | Known points on unique statements |
| --- | ---: | ---: | ---: |
| 2023/24 | 10 | 8 | 78 |
| 2024/25 | 10 | 9 | 84 |
| 2025/26 | 10 | 6 | 58 |
| Three seasons | 30 | 23 | 220 |
| Four including 2022/23 | 40 | 30 | 288 |

Distinguish **30 unique across four seasons** in task 06 from **30 slots across three** in task 14. The [old collection](../../materials/shag-v-budushchee/source/README.md) separately holds 46 entries and 102 images. Use changed-number duplicates for practice only. Exclude them from evidence of independent method selection. Neither chapter tests among other topics. Readiness percentages are premature.

<a id="ограничения-и-их-основания"></a>
## Constraints and rationale

Recommendations for the next stage. Owner decisions unchanged. This one-off review covers review documents and STATE only.

| Rule, source and scope | Excludes | Rationale and review trigger | Proposal |
| --- | --- | --- | --- |
| Desktop, light, unlocked page. [Agreements](https://github.com/ddphys/textbook/blob/0390d11769396fa48c357c27b31fdc6c4daa3ce1/AGENTS.md#L74-L78), [format](../vision.md#формат), shared textbook | Mobile project, dark game and forced paging | Student works with paper and large diagram. Device data pending. | Keep. Test narrow window and zoom. Discuss phones after survey. |
| GitHub Pages, local attempts, independence. Owner, all chapters | Grading server, teacher account, cloud sync | Static suffices today. Explain cost of lost data explicitly. | Keep. Separate voluntary sampled research from everyday use. |
| Staged walkthrough, similar problem with on-demand help. Owner, all exam tasks | Immediate full official solution | Tasks 12–13 requested a complete **original** example and excluded Step during prose stage. Both texts exist. | Keep olympiad rule. End temporary restriction for one interaction trial after text approval. |
| Text first, Claude edits language. [Plan](../plan.md#порядок), [style](../stil-teksta.md) | Scene before understanding, raw generated publication | Previous scene problem real. Writing without research remains weak. | Add research first per direct owner instruction during review. Sketch reasoning with prose. Interact afterward. |
| Common map and poster, small local images. [Vision](../vision.md#визуал), owner | Uniform article lacking navigation and conclusion | Tried in two chapters. No basis for requiring every row. | Retain question–answer pairing. Reduce required fields. Remove minutes until measured. |
| Impact, sounds, photography, Blender quality. Owner preferences, agent-proposed stack | Literal reading prevents simple fast release | Reconstructing drawings matters more than moving object count. Depth sometimes necessary. | Remove effect density targets. Approve for perceptual needs. Test palette and 3D criterion per [scenario](VISION.md). |
| Closed glossary, EGE basics, 15–20 level A walkthroughs, weekly version. [Plan](../shag-v-budushchee.md#метод) and panel method | Quick series on few verified difficulties | Dozens of codes cannot locate a reader's sticking point. New season and uncertain paper. | Narrow to testable sample. Keep weekly material. Diagnose foundations and recalculate A scope after pilot. |
| Different blind models, check on chapter inclusion. [Register](../../materials/shag-v-budushchee/text/README.md), [plan](../plan.md#проверка-физики) | Key-aware author vote and silent statement changes | Changed site polarity increases independence needs. | Keep. Check provenance, model, number and rubric suitability separately. |
| [GitHub assignments](../tasks/README.md), merge before editorial review, roles | Editorial hold before publication | [Workflow](../../.github/workflows/pages.yml) publishes site changes from main before subsequent review. Temporary December 7 substitution cannot establish permanent role. | Propose PR review for public teaching content. Preserve shared rules until decision. |
| Public access, privacy, large originals outside Git. [File rules](https://github.com/ddphys/textbook/blob/0390d11769396fa48c357c27b31fdc6c4daa3ce1/AGENTS.md#L41-L52) | Committing observations, books, video, private solutions or student photos | Applies also to transcripts. | Keep. Commit only bibliography, original findings and anonymized editorial decision. |

**Review outcome.** Only this document, [VISION](VISION.md), [ROADMAP](ROADMAP.md), [BACKLOG](BACKLOG.md) and [STATE](../../STATE.md) changed. Other docs, code, register and old branches untouched. [Owner choices](BACKLOG.md#решения-владельца) separated from technical fixes.

[home]: https://ddphys.github.io/textbook/
[g]: https://ddphys.github.io/textbook/progress/
[o]: https://ddphys.github.io/textbook/razvoroty/uslovie-otryva/
[oforce]: https://ddphys.github.io/textbook/razvoroty/uslovie-otryva/#почему-на-горбатом-мосту-машина-становится-легче
[owhere]: https://ddphys.github.io/textbook/razvoroty/uslovie-otryva/#где-ещё-работает-это-условие
[oex]: https://ddphys.github.io/textbook/razvoroty/uslovie-otryva/#пример-решения
[otasks]: https://ddphys.github.io/textbook/razvoroty/uslovie-otryva/#задачи-для-самостоятельного-решения
[os]: https://ddphys.github.io/textbook/razvoroty/uslovie-otryva/#что-запомнить
[p]: https://ddphys.github.io/textbook/razvoroty/potencialy-uzlov/
[pphi]: https://ddphys.github.io/textbook/razvoroty/potencialy-uzlov/#зачем-нужен-потенциал-узла
[psign]: https://ddphys.github.io/textbook/razvoroty/potencialy-uzlov/#ветвь-с-источником-эдс-и-баланс-токов
[pmeter]: https://ddphys.github.io/textbook/razvoroty/potencialy-uzlov/#идеальные-амперметр-и-вольтметр
[pex]: https://ddphys.github.io/textbook/razvoroty/potencialy-uzlov/#пример-три-ветви-между-двумя-шинами
[ptasks]: https://ddphys.github.io/textbook/razvoroty/potencialy-uzlov/#решите-сами
[ps]: https://ddphys.github.io/textbook/razvoroty/potencialy-uzlov/#что-запомнить
