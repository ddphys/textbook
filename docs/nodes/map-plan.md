# Knowledge map research and first trial plan

2026-12-12 · [Owner requirement](../vision.md#карта-знаний-и-маршруты) · [Evaluation](experiment.md)

## Question and scope

Starting with “What will the meter read?”, can a student find the right law independently, retain intermediate results and then succeed on another circuit? Test one worked problem. At course level test entry and return. Two chapters and seven independent problems cannot validate a large map. Defer archive import, automatic review scheduling and a general circuit editor.

## Evidence considered before choosing the structure

- The [roadmap dynamics map](https://github.com/ddphys/roadmap/blob/main/docs/dynamics-26.md) has 43 learning nodes, 42 practice variants and 59 connections. Its [interface](https://github.com/ddphys/roadmap/blob/main/maps/26/dynamics.html) separates level navigation from route choice. Borrow the distinction between skill and variant. Two chapters do not warrant search and zoom across a large canvas.
- Novak and Cañas, [Introduction and Constructing Good Concept Maps](https://cmap.ihmc.us/docs/theory-of-concept-maps). Center the map on a concrete question. Express each concept link as a statement, e.g. “Three currents give the balance” in a walkthrough or “Choose a sign, then explain its physical meaning” in the course. Neither support pressure nor current implies the other. Distinguish navigation from mathematical dependency.
- Karpicke and Blunt, [Science, 2011](https://doi.org/10.1126/science.1199327), abstract only. In experiments with educational texts, retrieval practice outperformed mapping during study. Applicability to these problems is unknown. Students may simply recognize a familiar picture. Have them close the board after review, reconstruct the solution and solve a new problem.
- [IES, Organizing Instruction and Study to Improve Student Learning](https://ies.ed.gov/ncee/wwc/PracticeGuide/1), recommendations 1–4 and 5b. Space sessions, alternate worked examples with practice, pair figures with explanations and return to active recall. Keep the circuit on the board and offer practice immediately after the example.
- Cepeda et al., [2006 review](https://doi.org/10.1037/0033-2909.132.3.354), abstract only. In verbal recall studies the suitable interval depended on time to test. Three rounds here organize material. Our protocol sets 48 hours and one week. Their optimality for physics remains untested.
- [Russian sources and signs](sources.md), HyperPhysics on [flow](https://hyperphysics.phy-astr.gsu.edu/hbase/electric/watcir.html) and [analogy limits](https://hyperphysics.phy-astr.gsu.edu/hbase/electric/watcir3.html), [OpenStax §12.4](https://phys.libretexts.org/Bookshelves/College_Physics/College_Physics_1e_(OpenStax)/12%3A_Fluid_Dynamics_and_Its_Biological_and_Medical_Applications/12.04%3A_Viscosity_and_Laminar_Flow_Poiseuilles_Law). In two open vessels with maintained levels, pressure difference between equal-height ports is proportional to level difference. With linear hydraulic resistance, flow is proportional to pressure difference. Transfer the relation and sign to resistors with R > 0. The animation is schematic. Derive no claims about electron motion, an EMF branch or an ideal wire from it.

## Structure and sequence

1. Retain list entry. On the overview offer topics and a common cue for choosing direction. Reuse links across rounds. Round one covers two worked examples. Round two reconstructs reasoning on the bridge and four branches. Round three changes conditions and moves to the loop and electrical bridge. Allow route changes anywhere.
2. Show each topic's immediate links to experiment, walkthrough, practice and check. Preserve section addresses, return to top and free ordering. Course links locate learning opportunities. Board arrows show dependencies.
3. Revise the early local board sketch. Keep the circuit beside the question. Go from rails to three independent current expressions, balance, directions and meters. Allow returning to premises from any block. Explain specific errors. Separate independent work from open review. Offer to hide formulas and repeat afterward.
4. Give the analogy its own experiment within the chapter, accessible without completing the board. Let students vary levels and resistance, equalize levels, reverse direction and shift zero. Keep electrical values and direction visible even when paused.
5. Check transitions, restoration, clearing, keyboard use, disabled JavaScript, hidden answers, print, sign reversal and current invariance. Keep a short static derivation for the meter problem. Run the [trial](experiment.md) before applying this to another problem.

Separate technical checks and source analysis from observations. Decisions on retaining techniques require student data.

<a id="пересмотр-после-первого-макета"></a>
## Revision after the first prototype

The owner identified two implementation errors. Circular link placement obscured relationships and the vessels left students guessing about circuit behavior. The underlying ideas remain unevaluated. Target grades 10–11 with olympiad preparation.

1. Inspected both roadmap maps at `cbba0ef` in a browser. In statics, 09-11 → 09-15 changes the unknown with the same support. In dynamics, the Atwood machine and angled force converge at 07-31. Cards state the task. Position and arrows show which skills carry forward. Keep one overview of real problems. Drop redundant per-topic diagrams.
2. Separate finding weight at a given speed from finding threshold speed. In the second path, loops and hemispheres add energy to the contact condition. From three branches, move to four with polarity change or two unknown potentials. Show a short statement, provenance, connection to the prior idea and attempt state at entry. Can students predict what they will need to do for the first time? Preserve context across rounds.
3. Reviewed The Physics Classroom on [height](https://www.physicsclassroom.com/class/circuits/Lesson-1/Electric-Potential) and [common parallel voltage](https://www.physicsclassroom.com/class/circuits/Lesson-4/Parallel-Circuits). Apply height directly to circuit points. Show the original circuit with adjustable first source on the left and the middle branch potential profile on the right. Use identical labels. Explore reversal through the second source while its EMF stays fixed. The slope analogy applies only to the resistor. Remove separate tanks.
4. In SI units, (U − E₁)/2 + (U − 4)/4 + U/4 = 0 gives U = E₁/2 + 1. At E₁ = 6 V, U = 4 V and I₂ = 0. Check both sides of the threshold and shift zero. Keep one problem on the board. Write formulas independently before checking. Compare connections with and without graphics.

<a id="вторая-проба-сравнение-и-смена-представления"></a>
## Second trial — comparison and representation changes

After #54 went live, the owner noted roadmap-like styling, a small circuit and difficulty matching circuit to profile. Retain formula selection. These comments concern implementation. Transfer to another problem remains untested.

**Evidence.** The first #54 showed two geometrically different images at once. Letters alone failed to locate the familiar resistor in the second. [PhET Circuit Construction Kit](https://phet.colorado.edu/en/simulations/circuit-construction-kit-dc) switches representations of one circuit. The [Noetel et al. review abstract](https://doi.org/10.31234/osf.io/pynzr) identifies spatial and temporal proximity of explanations and highlighting essentials as useful. This warrants trying a combined view. Its particular transition remains unproven. Rechecked [signs and reference choice](sources.md) and all seven statements. Group by Novak and Cañas's cross-links above.

**Work sequence**

1. Use two topic columns. Each row shares a question across problems. Each column shows varying conditions within one topic. Keep short statements, relationship cues, answer state and round choice. Remove the gridded canvas, uniform cards and arrows. Can students identify quantities that vanish in two problems and open either?
2. Enlarge the 372 px working circuit. Keep all seven blocks. Put the question and action below the shared workspace. Allow independent zoom while preserving the selected branch and entry.
3. Move the experiment to a separate demo with a return link. Use one scene with one middle branch. Find D between source and resistor, then follow that resistor into the height view. Move labels with points. Check before, at and after reversal, shifting zero and returning to the circuit. Keep the transition legible without animation.
4. Check links and rounds, all solution orders, print, keyboard navigation, small windows, reduced motion and demo return. Ask separately what happened to D and why the current reversed. If point correspondence needs hints, simplify again.

**Desktop scale.** Use width for related objects. Allow comparison on the map, enlarge the board circuit alongside available steps and offer a view without the surrounding page. Devote most demo space to one diagram. At 1366 × 768 and 1920 × 1080 check circuit size, answer access, Escape and return to the previous position.

**First step.** Both BMSTU 2025/26 problem 2 statements ask about meter readings and branch current. “Rail” comes from the editorial description. First locate equipotential points and highlight both wires on the original. Explain zero voltage across an ideal wire and ammeter. Check wording in the map, hints, print and demo. Preserve old chapter links.
