# A book you can close and keep solving

Proposal for discussion, December 12, 2026. [Observations](AUDIT.md) · [Plan](ROADMAP.md) · [Acceptance criteria](BACKLOG.md)

> The voltmeter reads zero. Can you be sure no current flows through the wire between its probes?

A good first screen. One short question opens three others. What does the instrument measure? Which points share a potential? Which stretch of wire carries current? Any book can give the answer. Here students can move the ammeter before seeing the new reading and test their explanation. Days later they should recognize the situation in a completely different drawing.

<a id="три-разных-учебника"></a>
## Three possible books

Same audience, independent desktop study with paper nearby, light background, no required registration and the same test on an unfamiliar problem. The choice concerns how students work.

| Concept | Session | Editorial output | Advantage and risk |
| --- | --- | --- | --- |
| **1. Illustrated encyclopedia of experiments** | Choose a phenomenon, explore the scene, reveal labels as needed and explain one regime on paper. | Large original spreads. Variable bridge profile, camera inside optics, engine cycle frame by frame. | Best for spatial intuition, interest and overview. Artwork and simulation verification limit production. Slider skill may leave students unable to write an equation. |
| **2. Problem-solving workshop** | Compare nearly identical cases, choose, read, reconstruct a missing step, solve unaided and revisit in mixed practice. | Short chapters with one decisive distinction, shared illustration and linked trials. | Makes theory's purpose and errors visible. Supports reading and short practice. Needs good counterexamples and protected unseen tasks. |
| **3. Olympiad with on-demand review** | Timed paper section first. After submission use criteria to find a lost step and open its mini-chapter. Errors guide next set. | Comparable papers, rubrics and short references. | Quickly reveals timing and presentation. Weak starters lack connected explanation. Disputed keys and uncertain 2027 format are costly. |
| Choice today | Encyclopedia | Workshop | Olympiad |
| --- | --- | --- | --- |
| Start with basic physics gaps | Good | Good | Difficult |
| Detect independent model choice | Separate test only | With hidden topic | With fresh paper |
| Start with a page and paper in December | Partly | Yes | With ready scale |
| Resilience to paper changes | High | High | Low |
| Cost per topic | New scene | New contrast and tasks | New comparable papers |
| Reject if | Benefit vanishes without scene | Pair gives away method | Keys and sorting mistakes consume time |

**I choose 2.** Its advantage is testable without code. If equal preparation time produces correct method choice only inside a labeled chapter, the approach still fails. Borrow a striking central image from 1 and a final write-up and unlabeled test from 3. Center navigation on understanding, solving independently and recalling. Keep a linear idea course and full subject index.

<a id="исследование-до-черновика"></a>
## Research before drafting

**Owner clarification. First submit research on Russian-language sources. Draft the chapter afterward.** The earlier design survey served another purpose. Bibliographies and remembered summaries fall short. Identify an actual passage, reasoning sequence, difficulty and editorial response.

<a id="как-искать"></a>
### Search procedure

1. Define a blank-page action and misconception. Search topic names, older terms, problem titles and school questions. For Nodes use Kirchhoff's rules, section with EMF, two-node method, potential difference, jumper current and what the ammeter reads. Inspect nearby sections on meters, field work and series connections.
2. Inventory every relevant passage found. Check school tables of contents and indexes, then advanced texts, club materials, *Kvant*, olympiad solutions and lectures. Start with Landsberg, Myakishev, Peryshkin and strong admissions courses. Perelman helps introduce a story. Seek rigorous model limits and authors explaining differently.
3. Record author, edition and year if available, chapter, page, figure or minute, link, access and verification date. Distinguish contents-only, opened text, checked figure and inaccessible. Count mirrors once. Never infer a chapter from a title or search snippet. Record access gaps and seek equivalent material. Avoid claiming complete edition coverage.
4. Compare openings, prerequisites, first unknown, who picks signs, diagram use and evidence of rule failure. Retain conflicting definitions and editorial decisions. Continue until key transitions are covered. Initially seek school text, independent rigorous account and worked example or experiment. Link counts alone prove little.
5. Read as a student. Expand “obviously” into two lines, recover the missing operation and show one changed feature. Close sources, rewrite independently, reopen to check meaning, conditions and notation. Create original prose, drawings and question sequences. Reproduce labeled olympiad statements verbatim. Check third-party reproduction rights separately.
6. Editors approve drafts once each hard transition has grounding, our explanation, observable action and error detector. State remaining physics uncertainty. Use the [repeatable brief and checks](BACKLOG.md#что-получает-автор). Expand the subject source index after release. Reuse verified links but reread relevant passages for each chapter.

**Video supplements written explanations.** For missing gestures, pacing or construction, use an accessible lecture. Gemini may transcribe a specified portion of a given recording. Suggested prompt follows.

> Identify URL, author and version. Tabulate by time. Separate speech, board writing, diagram changes and commentary. When does the arrow reverse? Which line did the lecturer skip? Flag unclear words, signs and subscripts. State if inaccessible. Never reconstruct speech from the topic.

Check key seconds against video and every sign against board and written source. Automatic captions lose negation, direction and primes. Commit only link, interval and independent note publicly. Transcription carries no physics vote. This review transcribed nothing and sent nothing to external models. Never delay a topic with clear written sources for video.

<a id="что-изменилось-после-чтения-источников-об-узлах"></a>
### How the Nodes sources changed the plan

Editorial notes, December 11–12. **Opened passages** only. Numbering follows accessible texts. PhysBook links electronic accounts to books without establishing print identity. Three findings change the scenario directly. Slobodyanyuk supplies a boundary case, Chernoutsan a reason to choose the method and Aksenovich and Yakovlev two meanings for a familiar letter.

| Passage | Approach and difficulty | Chapter decision |
| --- | --- | --- |
| A. I. Slobodyanyuk, *Physics 10*, [§11.6, (1)–(3)](https://www.physbook.ru/index.php/Слободянюк_А.И._Физика_10/11.6), [§11.7, figs. 278, 281–284](https://www.physbook.ru/index.php/Слободянюк_А.И._Физика_10/11.7) | Common ends, then charge conservation and equal potential differences. A right angle says nothing about connectivity. In a symmetric bridge midpoints are equivalent **before** adding the jumper. | Bend wire preserving connectivity. Decide whether to join equipotential points in the original resistor network. Contrast an existing wire whose endpoint potentials alone cannot determine current. |
| A. I. Chernoutsan, [Circuit Section with a Current Source](https://www.physbook.ru/index.php/Kvant._Участок_цепи_с_ЭДС), *Kvant* 1997 no. 3 pp. 35–37, fig. 4 and nodal method section | Same circuit, three current equations then one potential equation. A paragraph carries the critical insight that one shared difference suffices. | Offer two sets of unknowns before arithmetic. Which single measurement recovers all three currents? Compare calculation costs side by side. Allow loops. |
| L. A. Aksenovich, N. N. Rakina, K. S. Farino, *Secondary School Physics*, 2004, [§9.7 pp. 261–262](https://www.physbook.ru/index.php/A._Закон_Ома_для_участка-2), [§9.9 pp. 265–266](https://www.physbook.ru/index.php/Т._Правила_Кирхгофа) | Fig. 1 compares homogeneous and nonhomogeneous sections. Voltage means combined work of field and external forces per charge. Incoming currents positive. | Keep definitions distinct. Draw endpoint potential difference separately from resistor drop. Convert once between incoming and outgoing conventions by multiplying the whole equation by −1. |
| I. V. Yakovlev, [EMF and Ohm's Law for a Complete Circuit](https://mathus.ru/phys/eds.pdf), figs. 3–4 and (7)–(8), [Kirchhoff's Rules](https://mathus.ru/phys/pravila_kirhgofa.pdf) pp. 1–3 | Charging a phone explains opposing sources. Three branches side by side teach signs. Choose direction first. Voltage means potential difference. | Hold arrow fixed, reverse source alone. Then change arrow alone. One changes the experiment, the other the notation. |
| *Open Physics*, [§1.8 instruments](https://physics.ru/courses/op25part2/content/chapter1/section/paragraph8/theory.html), [§1.10 fig. 1.10.1](https://physics.ru/courses/op25part2/content/chapter1/section/paragraph10/theory.html) | Real meters change circuits. A single-point node is harder to recognize stretched along a wire with a meter. | Begin ideal, introduce small finite resistance and ask which equality fails. Preserve measurement location on an extended node. |
| [Kirchhoff's Rules, *Kvant* 1985 no. 1 pp. 26–27](https://www.kvant.digital/issues/1985/1/belkin-pravila_kirhgofa-770c087d/), scan and [retypeset text](https://www.physbook.ru/index.php/Kvant._Правила_Кирхгофа) | Color distinguishes traversal from current. Large system shows direct method cost but hinders starting. Catalog credits I. K. Belkin, retyped version A. A. Varlamov. | Differentiate arrow shapes. Show equations by selected section. Cite issue and pages until authorship verified. |
| A. A. Leonovich, [*Kvant* 2012 no. 3 pp. 32–33](https://www.kvant.digital/issues/2012/3/leonovich-a_tak_li_horosho_znakom_vam_zakon_oma_elektricheskie_priboryi-6996b7e5/), [questions 11–12](https://www.physbook.ru/index.php/Kvant._Закон_Ома2), I. V. Yakovlev, [Electric Circuits p. 1 nos. 1–2](https://mathus.ru/phys/elcirc.pdf) | Switching and repositioning meters prompt good oral questions. The collection opens with ammeter circuit reading. | Predict changes first, add numbers second. Seek varied circuits elsewhere with source and rights checks. |

**Terminology and physics.** Use signed $U_{AB}=\varphi_A-\varphi_B$. Specify reading magnitude separately. Going A to B across a source from negative to positive gives $s=+1$, opposite polarity $s=-1$. With ideal source and resistor in series and A → B chosen, $IR=U_{AB}+s\mathcal E$, where $R>0$. The left side is resistor drop in that direction. Aksenovich uses voltage for the entire right side here. At zero current the magnitude of endpoint potential difference can equal EMF. Contrast an ammeter with zero difference and nonzero current. Students should draw both.

*Kvant* records were intermittently accessible. Both opened at final verification December 12. Use issue, pages and PhysBook text during outages.

**Transcription alone falls short.** Before (8) in [Yakovlev's online reproduction](https://ege-study.ru/ru/ege/materialy/fizika/eds-zakon-oma-dlya-polnoj-cepi/) prose says work is negative but the line with $A_{\text{ст}}$ loses minus signs. The author's PDF retains both. Compare exact lines. Two URLs supply one account. Resolve before briefing the artist.

<a id="ещё-два-примера-подготовки"></a>
### Two more preparation examples

| Topic | Passages read | Revision and further checks |
| --- | --- | --- |
| Separation | [Open Physics §1.11 fig. 1.11.1](https://physics.ru/courses/op25part1/content/chapter1/section/paragraph11/theory.html), [Yakovlev, Loop the Loop p. 1 no. 1](https://mathus.ru/phys/mpet.pdf) | Identify the body **on which** weight acts first. Draw separate diagrams for body and support. Follow Yakovlev in asking for force at two points given height before minimum height. Still need rigorous treatment of unilateral constraints and limiting contact. |
| Cycle with equipment | [Aksenovich et al. §7.6 (1)–(2)](https://www.physbook.ru/index.php/A._I_закон_термодинамики), [Open Physics §3.11 fig. 3.11.1](https://physics.ru/courses/op25part1/content/chapter3/section/paragraph11/theory.html), [Yakovlev, Heat Engines p. 1](https://mathus.ru/phys/teploma.pdf), [Adiabatic Equation p. 1](https://mathus.ru/phys/uravadia.pdf) | Distinguish work by and on gas, signed heat and positive heat rejection magnitude. Sign compression area. Outline system and identify whose temperature changes. Seek gas–component thermal contact source and verify assumptions explicitly. Never generalize reversible adiabat equations to all insulated processes. |

These early notes grant no drafting approval for Separation or cycles. This review did not verify relevant printed Landsberg, Myakishev or Peryshkin passages. A precise gap such as when a jumper may be removed helps more than another author's name.

<a id="глава-в-работе-ученика"></a>
## Chapter in use

<a id="здесь-ноль-а-ток-идёт"></a>
### Zero here. Is current flowing?

Proposed replacement route for [Node Potentials](../../site/src/content/razvoroty/potencialy-uzlov.mdx) with draft passages. None of these changes are on the site yet. Students should identify points that can count as one in potential calculations on an unfamiliar circuit while retaining enough information to find current at a particular wire location. Keep compiler code E-NODE off the first screen.

**Entry.** Assume Ohm's law for resistors, meter connections and linear equations. Offer three skippable checks. Connect probes across a resistor. Locate a branch cut for an ammeter. Find the other output when 3 A enters and 1 A leaves through one branch. On error open one drawing and retry. If balance is hard, start there without sources. Strong students may jump to independent work.

**First spread.** Four lines left, enlarged diagram right. Connect voltmeter to ammeter terminals. Reveal only voltmeter scale. One ammeter with two possible locations. Leave uninterrupted wire at inactive location. Illustrator brief, branches numbered left to right.

```text
       ┌──( V )──┐
   A ●─┴──( A )──┴─●─────────●   upper rail
     │      x      │    y    │
    +│            +│         │
   12 V           4 V        │
    −│            −│         │
   [2 Ω]         [4 Ω]     [4 Ω]
     │             │         │
   B ●─────────────●─────────●   lower rail
```

> Both voltmeter probes touch the same rail. It reads zero. My finger covers the ammeter scale. Is there a zero underneath too?
>
> Mark where charge arriving through the first branch could go. Leave calculations for later.

Offer “must be zero”, “current could flow” and “unsure”, or keep reading. Ideal meters and wires, steady current. Link to an explanation of ideality. Show transverse marks at **x** and **y** only during selection. One button moves both meters. Never short a real battery with an ammeter. This is a thought experiment.

<a id="от-прогноза-до-листа-бумаги"></a>
### From prediction to paper

| Stage | Student action | Response and transition |
| --- | --- | --- |
| 1. Find a node | Circle points reachable from A via wires and ideal ammeter. Include a distractor between source and resistor. | Bend wire without disconnecting terminals. For extra point ask for a path without a source. After response allow reversible collapse to one point. Keep ammeter mark on original. |
| 2. Catch information loss | Locate x after collapse. It coincides with y. | Convenient for potentials, but wire current needs original. Keep both thumbnails. The first computer advantage is seeing exactly what simplification lost. |
| 3. Choose unknown | With known components, how many measurements recover three currents? Loops allowed. | Compare three unknown currents with one rail voltage on two drawings. On request ask “If I give you the voltage between A and B, which current can you find immediately?” |
| 4. Set signs | Choose zero and arrows. Walkthrough uses B at 0 V and all arrows down. Label each first-branch step, leave second sign blank and write third in full independently. | Highlight the **terminal pair** beside the minus sign. If plus chosen ask which terminal comes first. Never reveal a formula for a wrong number. |
| 5. Check conservation | Form sum before solving. Optionally try $U_{AB}$ and see missing amperes. | Reveal actual directions only at zero residual. Use residual to test a guess. Avoid physical animations of charge accumulating at arbitrary guesses. Allow paper solving without slider search. |
| 6. Reveal scale | Predict x then y. Mentally enclose upper rail left of mark and count currents crossing boundary. | Show scale beside sum. Newly enclosed branch explains change. Enclose right side to check agreement. Moving meter to y preserves resistances. |
| 7. Separate physical and notation changes | Predict before shifting zero B to A, reversing a reference arrow and physically reversing **one** source in turn. | Keep parts aligned before and after. Zero shifts both potentials. Reference direction changes written sign. Polarity changes operating state. Reset between trials. |
| 8. Remove support | Leave one suggested arrow on changed circuit. Next omit arrows, chosen zero and step fields. Write final solution. | If unable to start, request one question. Then offer comparable independent task another day. Allow saving place anytime. |
| 9. Switch problems | Outside chapter under neutral number justify choosing simple reduction, balance or insufficient data. | Collapse aid. Rate confidence (“can explain” or “unsure”) before checking rationale and number. “Guessed” returns to specific choice without penalty. |

**Hardest passage**

> Keep the arrow pointing down for now. Say the top rail is at 7 V and the bottom one at zero. Before the resistor we cross the battery from positive to negative, losing 12 V. That puts the top of the resistor at −5 V and the bottom at zero. Which way does current flow through it?
>
> Up. The minus sign on the current tells us about our arrow. Nobody turned the battery around.

Reveal **after** the student's own entry. Hide 7 V until then. In print use the next walkthrough excerpt. Online keep captions, button names, narration and particle animation from giving away the answer.

<a id="проверка-сценария-для-редакции"></a>
### Editorial scenario check

Use [original example](../../site/src/content/razvoroty/potencialy-uzlov.mdx#L236) numbers. Voltages in volts and resistances in ohms. With $u=U_{AB}$, downward currents in amperes satisfy

$$
\frac{u-12}{2}+\frac{u-4}{4}+\frac{u}{4}=0.
$$

Result $u=7$, currents $-2{,}50$, $+0{,}75$, $+1{,}75$. Rightward current 2.50 A at x and 1.75 A remaining at y. Voltmeter reads zero both times. Mentally enclose a wire segment and sum currents across the boundary. **No physical break.** Referencing A gives 0 and −7 V. Reversing only the second source replaces $(u-4)/4$ with $(u+4)/4$, giving 5 V and rightward currents 3.50 A and 1.25 A. Each boundary sum must vanish with other arrow orientations too. This checks the original scene outside task 14.

A closed loop of only ideal conductors can leave parallel jumper current division indeterminate. Omit free circuit editing from the first scene. Later give total current through two parallel ideal jumpers. Equal division requires an additional model, such as equal small resistances followed by a limit. Recognizing insufficient data matters more here than another entry in amperes.

<a id="самостоятельная-работа-и-помощь"></a>
### Independent work and help

1. **Immediately.** Compare midpoints of two identical bridge dividers without jumper. What changes if joined by wire? Double one arm and predict current direction in the new jumper. Ask for a zero-current justification to distinguish original symmetry from ideal wire properties. Allow drawing and personal notes.
2. **Written olympiad problem.** Use [2526-v1-2](../../materials/shag-v-budushchee/text/2526.md#L47) after physics clearance. Supply statement and figure separately, blank paper and no three leading fields. Help first locates terminals sharing a rail, then shows assumed directions, then reveals one justified step. Allow resumption. Never reveal all in one click. Apply BMSTU levels **0 / 2 / 4 / 6 / 8** to the whole submission. Award 2 for correct V, 4 for V and A, 6 for both plus a correct resistance expression with arithmetic error, 8 for all correct results. Never infer missing work from one number. Show uncertainty for uncovered cases. Exclude modified variant 2 from measurement.
3. **After 48 hours.** In an unindexed mixed set change rail shape and meter locations and include an easier distractor. Ask for unknowns and first entry before calculation. Rotation preserving connections tests diagram reading alone and cannot establish transfer.
4. **After one week.** Use unseen connectivity with a competing method. Reserve one spare for recognition. For a second short test draw two cases with the same zero voltmeter reading and different currents. A constructed counterexample is harder to fake than formula choice.

| Observation | First response | Substantive help |
| --- | --- | --- |
| Blank or unsure | “You can start with any of three branches. Which one?” | Highlight source-free branch on request. |
| Meter treated as finite resistor | “What resistance did you give it?” | On request show why 0/0 cannot determine current. |
| Opposite direction | Ask where their arrow points. Accept consistent notation. | Hint only when two entries conflict. |
| Only number wrong | Show units and precision. Allow retry. | If cause unknown offer circuit, sign or arithmetic checks. Avoid diagnosing from number alone. |
| Correct with faulty explanation | “The number matches. Let's test your reasoning on another diagram.” | Record match separately from reasoning self-check. |

**Chapter end.** The map asks which points can merge, what disappears and where the arrow should point. Start the poster with three blanks. Reveal the same questions with miniature answer diagrams and one applicability caveat. Print completed sheet or separate fill-in practice. Allow immediate reference access. Anyone who consulted it can report solving with the guide. The site cannot see paper, another screen or a friend's help.

<a id="как-выглядит-и-ведёт-себя-книга"></a>
## Appearance and behavior

**Page rhythm.** Retain light paper and current typography. Try 60–68 characters per explanation line and 420–520 px for the adjacent drawing on desktop. Start with space, a large question and one visible choice. Follow with a dense derivation beside the relevant drawing. End with a worksheet. At 1366 × 768 show statement and active diagram area together. When narrow or zoomed move the drawing below the question. Pin only the drawing and only while it fits. Offer one clear Go to problem action, visible contents link and return to reading position. Separate Chapters, Mixed problems and Review. Suggest a specific review such as retrying the jumper circuit.

**Typesetting.** Try 19–20 px body, about 1.5 line height and captions at least 16 px at actual scale. Use one body family and matching math. Upright functions, units and descriptive subscripts, italic variables. Decimal comma, nonbreaking space before units, distinct minus and hyphen. Retain punctuation after formulas. Break long derivations at logical operations and align equals signs. Match diagram letters, subscripts and reading direction to adjacent lines. Keep buttons outside sentences.

**Drawing.** Near-black wire, violet A and B potentials. Thin dashed hollow arrow for assumed direction, solid blue filled arrow for actual. Warm outline labeled x or y for selected region. Trial in grayscale and color before palette approval. In mechanics scale force vector lengths to magnitudes on a common scale, rooted at application points or explicit point mass. Label schematic scales. For zero reaction remove arrow and label $N=0$. Never draw a negative actual force arrow. Distinguish actual forces, projections and accelerations by shape. Avoid a third interaction called centripetal force.

<a id="как-редактор-выбирает-носитель"></a>
### Choosing a medium

| Student needs to see | Simplest suitable medium | Limit and unaided trial |
| --- | --- | --- |
| Real apparatus details omitted | Own meter photo with legible terminals beside bare diagram. Toggle casing. For bridge use side view showing contact. | Use for transferring wires or forces to drawings. Check rights, perspective, units and privacy. Provide equivalent accessible text. Drop decoration. |
| What rail reshaping preserves | SVG with fixed connections, two positions and visible meter mark. | Redraw same node on paper. Keep two static drawings if equally effective. |
| Where charge goes | Equal-time frames labeling total charge passed. Movable counting boundary. | Avoid splitting electrons or instant travel from battery. Predict at a new junction. |
| Why contact ends | Compare convex crest and inner loop top at equal $v^2/R$ in two stills. Then graph required reaction and short free trajectory. | Choose admissible side. At top external support gives $N=m(g-v^2/R)$, internal $N=m(v^2/R-g)$. Same zero, opposite admissible sides. Stop imposing circular motion on contact loss. |
| Sign changes along cycle | Synchronize work shading on $p,V$ with internal energy change and heat bars for **same** segment. | Reverse one path and predict signs before reveal. Enclosed area differs conceptually from heat supplied. Vary equipment heat capacity at fixed gas path. Specify heat transfer model first. |
| Plane of trajectory changes | Begin with projections. Use rotatable 3D only for spatial difficulties such as a charged particle's helix in a uniform magnetic field. | Tangent velocity, constant parallel component and constant speed without other forces. Check limiting angles and charge sign. Offer fixed views and camera reset. Keep planar circuits flat. |

SVG frames or short Manim video suffice for fixed sequences. Choose Blender for viewpoints and construction. Simulate live when new parameters invite meaningful predictions. Before coding record model, range, regime transition, invariant, two limits and independent check calculation. Compare with still version before release. Require pause, stepping, reset, keyboard, drag alternative, reduced motion, no autoplay sound and a clear first frame without JS. Keep effects when students better reconstruct the relation or repeat a specific error less after removing the visual.

<a id="что-можно-взять-у-других"></a>
### Lessons from others

We examined specific lessons, pages and mechanics. Applying them here remains an editorial hypothesis. Public mechanics descriptions cannot establish effectiveness for grade 11.

| Example | Useful approach | Limit and test |
| --- | --- | --- |
| [OpenStax, University Physics II, 10.3](https://openstax.org/books/university-physics-volume-2/pages/10-3-kirchhoffs-rules) | Strategy, sign map, result interpretation. | Hide strategy name in transfer. Check independent selection. |
| [Mathigon, Königsberg bridges](https://mathigon.org/course/graph-theory/bridges) | Walking the map reveals geography can be discarded. Move similarly from wiring to nodes. | [Earlier references](../references.md) addressed appearance. Test representation changes without forcing every entry. |
| [PhET Circuit Construction Kit DC](https://phet.colorado.edu/en/simulations/circuit-construction-kit-dc), [interview method](https://phet.colorado.edu/en/research) | Separate Intro and Lab, personal meter placement. Ask for predictions. | Start with two meaningful positions. Add free construction if students pose and test their own questions. |
| [Bartosz Ciechanowski, Bicycle](https://ciechanow.ski/bicycle/) | Simple body to complex system. Arrow length and position encode different quantities. | Change one cause. Predict next frame without scene. |
| [The Physics Classroom, Electric Circuits](https://www.physicsclassroom.com/concept-builder/electric-circuits) | Focused trainer with several representations of one idea. | Stop after justified solution. Test later to avoid memorizing answer format. |
| [Quantum Country](https://quantum.country/qcvc) | Recall alongside explanation and later revisit. | Reproduce action and drawing. Self-reported recall cannot replace solving. Store schedule locally. |
| [Nicky Case, The Evolution of Trust](https://ncase.me/trust/) | Choose, see several rounds, change one rule and repeat. | In One Measurement choose probes to distinguish two circuit hypotheses. Explain distinguishing outcomes before reveal. Reward discriminating experiments without speed bonuses. |

Paper game. A known EMF drives two positive series resistances, one twice the other. Labels hidden. Which comes first? Measuring the pair gives the same result either way. One resistor gives a third or two thirds of total potential difference. Reverse roles after choosing. Invent another circuit indistinguishable by this measurement. Identify what is no longer known. Practice experimental design and data sufficiency.

**Research support.** [IES guide, Pashler et al., 2007, table 2 p. 2](https://ies.ed.gov/ncee/WWC/Docs/PracticeGuide/20072004.pdf#page=13) rates evidence as weak for questions before a topic (5a), strong for repeated retrieval through testing (5b) and questions requiring extended explanation (7), moderate for spaced review, alternating examples with independent work and connecting visuals with words (1–3).

Under time pressure keep “Why do these positions carry different currents?” and an unaided new task days later. Try initial prediction orally. Build a dedicated scene only after observation. The guide suggests revisiting key ideas after weeks or months. Trials after 48 hours and one week catch early difficulties. If possible test retention with another unfamiliar circuit in mixed work after 3–4 weeks.

[Deslauriers et al., 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6765278/) found perceived learning diverged from test results in university physics. Measure both. Our intervals, interface and thresholds await testing with our students. Remove extra difficulty if one-week outcomes stay unchanged.

<a id="что-переносить-за-пределы-шага"></a>
## Beyond Step into the Future

Reuse a justified move with conditions, typical mistake and fresh test. Define order, permitted tools and scoring separately by competition. Current balance may recur in EGE and other olympiads. Distinguish formula recognition, independent derivation and full work under local criteria.

After the season transfer a problem pair to another olympiad and a chapter to mathematics. Try squaring equations, losing sign conditions and constructing extraneous roots. Reuse comparison, attempts, hints, review and print. Check proof by justification. Physics numerical tolerances cannot decide it. Extract a shared engine only after both transfers. Defer a universal course editor.
