# Work queue and release criteria

[Evidence](AUDIT.md) · [Concept](VISION.md) · [Calendar and observation](ROADMAP.md)

These post-review proposals imply no implementation, physics clearance or owner approval of agreement changes. D1 sets priority. Resolve [D2–D4](#решения-владельца) for the pilot. Prepare two lesson sheets and answer comparison rules in parallel.

**P0** risks privacy, physical meaning or fair assessment. Resolve before assessing with affected material. **P1** before producing a series. **P2** after observing a student and reassessing benefit. Estimates give active hours per responsible contributor for one course, excluding approvals, recruitment, external model waits and major legacy revisions. Re-estimate after two problems. With fewer resources, release less.

<a id="что-брать-первым"></a>
## Start here

| ID | Priority, role, hours | Work and dependency | Acceptance |
| --- | --- | --- | --- |
| B01 | P0 developer 2–4 | Prevent form submission on script failure in [Answer](../../site/src/components/Answer.astro) and [initialization](../../site/src/lib/lesson.ts). Independent. | With JS off, script load interrupted or storage corrupt, synthetic input plus Enter or click sends nothing and leaves no answer in URL, navigation or history. Without JS allow reading and paper work, clearly marking checks unavailable. With JS verify locally. |
| B07 | P0 editor and physicist 2–4 | After checking the source crop, separate 2526-v2-2 and its teaching adaptation by ID and label on diagram, task and history. | Every entry, print and standalone view shows the polarity change and who made it. Preserve verbatim original. Remove official designation from adaptation. Exclude disputed original from assessment until B12. Leave votes untouched. |
| B02 | P0 developer and author 4–8 | After B01 (disputed fields after B07), derive rules for all 11 fields from statements and keys. Specify dimension, sign, domain, source precision and rounding together. Separate editing from confirmation. | No false positives in [examples](AUDIT.md#почему-интерфейс-может-убедить-слишком-рано). Changing 30 to 31 clears verdict immediately. Accept decimal point and comma equally. Test each form with a correct value, two neighbors and a boundary. |
| B03 | P0 educator and developer 3–6 | Separate neutral input feedback, error location, conceptual hint and revealed step. Rewrite `retry` first. Test branches after B02. | Wrong puck, ammeter or bridge input never reveals a formula, unknowns or result unasked. Give one step per request. Show and count all substantive help before the answer. No independence claims before B04. |
| B08 | P0 physicist and editor 3–6 | After B10 for the topic, clarify $N=0$, puck motion onset, height analogy limits, ideal meters, first arrow and EMF sign. | Bridge and loop show opposite admissible sides and identify the body acted on. Nodes states model limits and assumed arrows before calculation. Revised author-written exercise passes B12. |
| B09 | P0 coordinator 1–2 | Before task 14 isolate author and independent solver inputs. Agree on transfer. | Third party can list every file. Exclude known results, disputes, key links, suspected error cues and sources of adaptations. Check the package without solving. |

On a tight budget start with B01 and B07. Disable unreliable grading until B02 and use neutral feedback until B03. Withhold verified chapter status pending B08 and checks of changed problems. Run B09 separately.

<a id="до-тиражирования"></a>
## Before scaling up

| ID | Role, hours | Deliverable and dependencies | Acceptance |
| --- | --- | --- | --- |
| B10 P1 | researcher and editor 3–6 per narrow topic | Research **before any draft** as below. Nodes then cycle. List literature access gaps. | Editor opens each key link, checks at least the hard transition and sign dispute. Each major difficulty has a source, original approach, representation and testable error. Close gaps or omit affected conclusions. |
| B11 P1 | educator and compiler 3–5 first sample | After D3 map families, actions, prerequisites and levels. Start with 23 statements over three seasons. Obtain full matrix 06 separately. | Each row gives source, status, rationale, purpose and backup. Use distinct families in first trial and assessment. Reproduce 411 IDs → 276 statements with 20 exceptions and 53 missing scores. Distinguish missing from zero. |
| B12 P1 required for affected tasks | coordinator, reviewers, physicist 1–3 acceptance per task plus solutions | Check model, original, criteria and calculation per [rules](../plan.md#проверка-физики). Independent official error package only after B09. | Separate pre-disclosure solutions from subsequent analysis. Identify checked statement and diagram versions. Unresolved disputes preclude grading. Original exercises require two independent checks by different models plus symbolic and numerical checks. |
| B13 P1 | author and editor 4–7 | First [paper spread](VISION.md#глава-в-работе-ученика) after B10 and B11 selection. Included tasks require B08 and B12 before distribution. | Two diagrams, original example, missing line, trial without method cue, counterexample, brief rubric and separate week-later test. Solvable on paper. |
| B14 P1 | observer 2–3 per student over a week | [Protocol](ROADMAP.md#проверка-на-живом-ученике) after B13 and consent. | First difficulty and delayed attempt inform keeping, rewriting the transition or dropping the action. No personal data in Git. Mark untested without volunteer. |
| B04 P1 | developer and educator 8–14 | Whole-problem attempts and help tracking as below after B02, B03, B07 and D4 agreement. | Restart blank. All three fields, requests, revealed lines and self-check share one attempt. Earlier success and new incomplete attempt remain distinct after refresh. |
| B05 P1 | developer 5–9 | [Storage](../../site/src/lib/storage.ts) resilience, legacy migration and tabs. Agree schema with B04 and ship together. | Read failure, quota, `hints: null`, interrupted write, two tabs and version changes preserve new input and reading. Clearly mark temporary mode. Migration safe to repeat. |
| B06 P1 | developer and editor 3–6 | Use real units on [home](../../site/src/pages/index.astro), header and [progress](../../site/src/components/Progress.astro). Remove unnecessary zeros immediately. Meaningful status after B04–B05. | Count 4 and 3 problems separately from 4 and 7 fields. Remove zero-step claims and references to missing buttons. Resume specific unfinished problems. Click history cannot establish mastery. |
| B15 P1 | designer and developer 5–9 | Map, adjacent illustration, poster, punctuation, labels and focus. Consider B14, D5 and D6. | Route links to sections, shortcut visible. Remove unverified minutes and checkmarks. Keep punctuation with formulas, provide static animation equivalents. Poster and task fit A4 with safe margins. |
| B16 P1 | illustrator 3–5 | Restore two separately labeled diagrams to [generator](../../materials/shag-v-budushchee/risunki/risovat.py) after B07. | Reproduce all 19 current files. Document intentional differences. Check connections, terminals, nodes and orientation separately against originals. Prioritize visual correctness over matching erroneous bytes. |
| B17 P1 | engineer and editor 5–10 | Update [executable example](../../site/src/content/razvoroty/_shablon.mdx), content schema and PR checks after D7, B04 and B13. | Build current components in checks outside contents. Deliberate ID, version, link or validation errors report file and line. |
| B18 P1 | author and developer 6–12 | One collapse-the-rail and restore-the-meter step only after B15 if B14 shows this difficulty. | Preserve x and y on return. Verify current sums at both polarities and unchanged readings after shifting zero. Support keyboard. Compare with two static images on a new circuit. Keep static images absent a benefit. |

<a id="после-первой-проверки"></a>
## After the first check

| ID | Estimate | Trigger and stop rule |
| --- | --- | --- |
| B19 P2 | compiler and developer 8–16 | Mixed sets and voluntary local reviews after B04, B11 and B14. Select manually first. Label numeric variants as repeats. |
| B20 P2 | compiler 4–8 per set | Printable mock after paper format confirmation and B12. Without date and structure issue only a year-labeled practice set. Separate statements, final work and criteria. |
| B21 P2 | artist and physicist 2 initially for storyboard | Use photo, 3D, video or interactive model only for errors persisting after a simple drawing. Supply mockup, control states and load cost before commission. Restore Manim, venv and system Pango only for accepted scenes. |
| B22 P2 | architect and editor 6–12 per trial | Test one idea in another olympiad and another subject per [transfer scenario](VISION.md#что-переносить-за-пределы-шага). Extract shared parts only after a second real use. |
| B23 P2 | compiler on request | Keep [task 04](../tasks/04-chatgpt-tekst-let.md) deferred. Use older years for established shortages of new families or independent papers. Old branch cleanup and moving large originals are independent of release. |

<a id="что-получает-автор"></a>
## Author assignments

Replace imitation of example 13 with two submissions. The owner requires research. Human texts in the [current guide](../stil-teksta.md) set language standards. Study them separately for each topic to find a reasoning sequence too.

<a id="сдача-1-исследование-без-главы"></a>
### Submission 1. Research only

> Goal on blank paper ___, assumed school knowledge ___. Find every accessible relevant passage in Russian textbooks and guides. Start with indexes, alternative terms and neighboring topics. State search scope and access gaps. Read key sections and inspect figures. Compare at least two independent approaches to the hardest transition. If no second approach appears, report where you searched and how to check the first. Assemble the dossier below. Find a counterexample and a risky analogy. Identify where a teacher might help with a gesture or drawing. Stop before drafting.

| Field | Nodes example |
| --- | --- |
| Skill and misconception | Show current in a particular rail segment. Zero volts mistaken for zero amperes. |
| Search trail | Terms, indexes, editions and access. Nodal analysis appeared inside an article about a section with a source. |
| Location | Author, title, year or version, section, page or figure, URL, date and personal checks. For video add interval and board location. |
| Author's approach recalled after reading | Chernoutsan compared equation counts for one circuit. Slobodyanyuk examined equal potentials before connecting points. [Sources and comparison](VISION.md#что-изменилось-после-чтения-источников-об-узлах). |
| Missing operation, competing definitions and editorial decision | Locate meter after collapsing the rail. Distinguish $U_{AB}$ and resistor drop. Check sign before numbers. |
| Own sequence and visual hypothesis | What disappears on collapse? Try two diagrams. Justify reversal if students otherwise lose the measurement site on a new drawing. |
| Limits, rights and open questions | Ideal meters, steady state, no parallel ideal bypasses. Access confers no reproduction rights. Draw independently. |
| Editorial decision | Explain readiness to draft, remaining needs or narrower scope. Count two retellings of a third link as one explanatory line. |

**Ten-minute screen.** Open the two most important passages and locate the claimed transition. Compare formula and drawing, explain the difference verbally and ask what would change without this source. Return work for fake links, misattributed quotations, inaccessible passages claimed as read or unexplained disagreement. Allow unrestricted time for physics review beyond screening. Dense writing may best verify a sign without offering syntax worth copying.

<a id="сдача-2-глава-и-заказ-на-иллюстрации"></a>
### Submission 2. Chapter and illustration brief

> Use approved research to write an original explanation in Russian. Before naming the technique ask a question with two plausible answers. Derive one complete example. Remove exactly the support students must reconstruct. Give justified olympiad steps separately, followed by an attempt without naming the method. At each illustration specify prediction, changing parameter and test after removal. State assumptions and limits of each analogy. Include an error map, individual hints and rules for units, precision and self-checks. Keep the independent assessment problem out of the example.

One line per illustration state suffices. Example — x → y preserves connections and voltage, changes which branch crosses the boundary and asks students to point it out on paper. Provide attachment points, label layer, color-independent legend, still version, spoken description, scale and expected result. Return video requests lacking a student decision.

**Efficiency.** Reuse bibliography, verified geometry, sign conventions, step format and tests. Write fresh prose. Assign one solution editor per topic. Review one chapter while researching the next. Have the bank compiler reserve assessment families independently. Start verifying frozen source statements during research. Defer scene design and expensive rendering until the transition works on paper. For three releases track assignment-to-acceptance and assignment-to-lesson times, returns by cause, proportion corrected after release and one-week result. Reject savings that increase unreliable keys.

<a id="где-проходит-граница-независимости"></a>
## Independence boundaries

| Role | Receives | Output and limits |
| --- | --- | --- |
| Coordinator and editor | Sources, tasks, register, owner comments | Topic, versions, package, clearance decision. Knows keys and cannot vote blind. |
| Researcher, author, illustrator | Literature, agreed rules and after verification walkthroughs and keys for their part | Original text and testable diagram states. No independent vote on one's own solution in the same session. |
| Independent solvers using different models | Frozen statements, original crops and safe instruction subset only | Immutable first response with assumptions and checks. Keys only after submission. No sharing until all first submissions arrive. |
| Physics reviewer | Submitted solutions, then original, keys and criteria | Resolve differences against primary sources. Judge rubric applicability separately. Votes cannot replace assumption analysis. |
| Site implementer and release tester | Approved steps, data and test cases | Actually run success, error, print and failure paths. Interface tests cannot establish physics correctness. |

**Task 14 remains outside this review.** The [brief](../tasks/14-gemini-chatgpt-slepaya-proverka.md) includes the second instruction and prior review information. A section-only instruction cannot isolate a solver if tools deliver the whole file or STATE. Never start by opening the repository in solver context. Use clean sessions without history, shared drafts or this review. The owner or coordinator sends only a neutral first prompt, frozen [statements](../tasks/14-usloviya-2023-26.md), necessary original figures and variant differences. Exclude key links, corrected images and incomplete references to other variants. Distinguish the shared source crop of two circuits from the teaching version.

ChatGPT receives 30 entries and Gemini only 10 from 2023/24 because [task 05](../tasks/05-otvet.md) covers the rest. Record input versions, model, time and immutable first response with reasoning, units and numerical check. Reveal key and notes in a second message for comparison. Store that reply separately with reasons for every changed position. Only then assign [register](../../materials/shag-v-budushchee/text/README.md#найденные-ошибки-официальных-материалов) analysis separately. Confirm errors only with at least two independent blind checks by **different models**, preferably three. Repetition after seeing a key does not count. If independence is uncertain, mark the basis unknown and request a clean run.

Judge transcription, model determinacy, calculation and rubric suitability separately. Numerical agreement cannot rule out reversed polarity or prove intent. Store flawed original, adaptation and find-the-contradiction exercise separately with their own releases and applicability. Check ordinary official problems against BMSTU when including them. Use independent review for error claims and [plan](../plan.md#проверка-физики) requirements for original exercises. This review adds no task 14 solutions or votes.

<a id="техническое-задание-на-следующий-этап"></a>
## Next-stage technical brief

<a id="единицы-хранения"></a>
### Storage units

| Entity | Minimum data | Purpose |
| --- | --- | --- |
| Idea | Stable ID, observable action, conditions, prerequisites, example and limit | E-NODE can span chapters and olympiads. Hide chapter title in tests. |
| Problem and version | Stable ID, family, type (official, adapted, original exercise), revision, source with year and page, diagram version, verification, lesson role and rubric level | Keep work through URL changes. Polarity changes require a new version without inherited success. |
| Question | Within-problem ID, quantity, unit, domain, exact or verified numerical reference, notation, methods and hints | Readings, signs, equations and drawings require distinct checks. Self-check free proofs against an example. |
| Attempt | ID, problem and version, start, session type, ordered entries by question, scoped help events, revealed steps, completion and student's self-assessment | Distinguish initial answer from correction, reload from restart, equation help from unit hint. |
| Outcome | Separate latest state, previous best, assisted success and independent repeat on a different statement | Suggest a useful next step. One green number cannot certify mastery. |

Example with three fields. Enter V, request circuit help, then enter A and R. Preserve V's earlier timestamp. Mark the entire attempt assisted despite the unaided first match. Correcting an error without hints counts as self-correction. Start new attempts blank with hints collapsed and prior attempts in history. Distinguish solving the same family again from succeeding on another family. Never automatically assess a paper explanation.

**Local data.** Start with existing localStorage namespaced by course and version. Keep necessary fields only. Exclude names, third-party analytics, answers in URLs and optional network calls. Explain storage location, browser changes, unsaved mode and clearing records. Discuss optional export separately. Validate nested types on read. Write and verify the new version before switching. Retain the old for recovery. Label v1 history with unknown attempt boundaries as previous correct work without claiming independence. Across tabs merge distinct completed attempts by ID, preserve active drafts and report simultaneous edits. On write failure continue in memory with a clear warning. Delete or trim history only under an agreed rule.

**Numbers.** Separate parsing and physics checks. Normalize spaces and decimal separators. Decide separately whether exponents and units are allowed. Reject blanks, infinity and nonnumeric junk. Check domain **before** rounding. For stated precision compare with a correctly rounded reference using decimal arithmetic and explicit halfway rules. Avoid rounding intermediate lines. Prompt for rounding when correct work has extra significant digits, withholding credit. Accept equivalent 0 and 0,000. For approximate measurements without specified precision justify absolute and relative tolerances and test near zero separately. Olympiad levels may depend on the expression itself.

<a id="проверка-выпуска"></a>
### Release checks

1. **Rights and content.** Before merge compare statement, circuit, key, labels, problem type and rubric against the primary source. Check units, polarity, signs, limiting case, ambiguity and access to every figure. Reject invalid generator parameters. Never silently correct originals.
2. **Build.** Retain Astro, MDX and static math. Separate build-time problem data, MDX prose, scene model and renderer. Validate ID and reference uniqueness, complete provenance, hint roles, rubric and number compatibility and absence of mandatory dependency cycles. If rerender cost is demonstrated, emit a compact chapter list for progress without rerendering. Extract base path and course name at first transfer.
3. **PR minimum.** Docs require links and `git diff --check`. For site changes add `npm ci` and `npm run build` in `site/`, number, state, idea and scene checkpoint tests, automated journey via old URL with storage failures and reload. Test a teaching example with at least one shared hint for two questions. Exercise Pages base path and verify no attempts sent over the network. [Current workflow](../../.github/workflows/pages.yml) publishes site changes after merge to main. Mandatory prepublication checking is proposal D7.
4. **Reading and accessibility.** Test Chromium and another engine, 1366 × 768 and 1440 × 900, narrow window and up to 200% zoom, keyboard, screen reader, motion, sound and JS disabled, monochrome printing. Require logical focus, distinguishable states and button names, accessible formulas or equivalent explanations, regular text contrast ≥4.5:1 and meaningful lines and controls ≥3:1. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) is a reference. No site-wide conformance claim.
5. **Speed.** Repeat [baseline method](AUDIT.md#изображение-набор-и-техника). Record transferred bytes, expanded sizes and time until question availability separately. Report median and spread over five cold loads on one device and connection. Load heavy scenes only on request. Initial size or median growth over 20% is a proposed investigation trigger, no universal standard. Test a weak computer. One lab run cannot represent actual readership.
6. **Rollback.** For a wrong key temporarily disable grading, keep the statement, add a dated explanation and restore a verified version. Keep prior attempts on their revision. Never retroactively change help type, scores or authorship.

<a id="решения-владельца"></a>
## Owner decisions

| ID | Question | Decision or recommendation |
| --- | --- | --- |
| D1 | Track, actual eligibility, available time and project priority | **Decided.** Combine final and research project preparation with textbook development. Finals take priority in conflicts. Refine workload after week one of the [plan](ROADMAP.md#рабочий-календарь-ученика). |
| D2 | Workshop and model chapter | Give Nodes one paper pilot. Keep Separation as a voice example and clarify $N=0$. Get separate feedback on chapter two. Avoid copying either wholesale. |
| D3 | Glossary 06, matrix, third topic and author | Adopt 30 working codes. Request the matrix using `дальше` (“continue”) and verify sample fit. Select author by first research submission. Claude retains language editing. Use cycle with equipment after checks, otherwise cycle without equipment. |
| D4 | Independence and observation access | A trial is possible. Obtain separate consent before meeting. Collect no routine answers. Approve distinct statuses for attempts, help and delayed solutions. Only local progress currently applies. |
| D5 | Karta, Ryadom and Shpargalka | Keep question → reconstruction → answer. Remove minutes pending measurement, link straight to problems and test two print versions. Get current map and poster feedback before template changes. |
| D6 | Colors and visualization cost | Approve arrow meaning and shape after color and grayscale trials. Leave hues open. Fund 3D and photos for testable aims. |
| D7 | Review and publication | Move instructional acceptance before merge. Reconcile Claude, ChatGPT and Gemini roles. Resolve shared instruction differences with edu separately. No changes to these rules in this review PR. |
| D8 | Independent solver transfer | Approve isolated B09 inputs in place of opening all of 14. Retain different-model rule. Start checks only by separate assignment. |
| D9 | Old branches, originals, mobile and other courses | Leave branches pending separate decision. Preparation needs no deletion. Avoid bulk moves of originals. Ask about phones and course expansion after initial observations. |

**Already required by the owner.** Research before every chapter without asking again. Gemini remains an option for lectures needing speech, gestures or board work. Review PR scope is four documents and STATE only, without implementation, task 14 activity or votes.
