# First reader — facilitator sheet

**Before meeting.** No participant invited yet. The calculations below are open editorial checks against the cited edition and model. [Independent submissions](../review/BACKLOG.md#где-проходит-граница-независимости) are still required. Until clearance, discuss only the clarity of diagrams and text. Before assessing independent performance, finish checking the selected statements and obtain consent. Keep task 14 and its register separate.

## Prepare separately

- Run the [three-topic diagnostic](start.md) on another day with sheet 01.
- In the [chapter](https://ddphys.github.io/textbook/razvoroty/potencialy-uzlov/#какой-ток-идёт-по-шине), select `Распечатать задание` (Print task). Print the answer poster separately at chapter end and withhold it until after the retelling. Without a printer redraw the given circuit without arrows or numerical currents.
- Print one sheet at a time, single-sided A4, without browser headers or footers. The public links below are absent from the contents. Give students only their current sheet. Keep answers and facilitator notes.
- Use a blank browser profile. Students retain notebooks. Confirm voluntary participation and freedom to stop. Minors require guardian agreement. No recordings, screenshots or history transfer. Keep temporary notes outside Git and delete them after review.

### Student sheets

| When | Answer-free sheet | If familiar |
| --- | --- | --- |
| Before reading, 5 minutes | [17](https://ddphys.github.io/textbook/listy/17/), start only | [64](https://ddphys.github.io/textbook/listy/64/), write in 5 minutes, ask only for a start |
| After 48 hours, 15 minutes | [42](https://ddphys.github.io/textbook/listy/42/), three problems | [46](https://ddphys.github.io/textbook/listy/46/), same outer problems, circuit 64 in the middle |
| After 7 days, 12 minutes | [31](https://ddphys.github.io/textbook/listy/31/), solve including current direction | [64](https://ddphys.github.io/textbook/listy/64/), write in 12 minutes and ask for ammeter current direction too |
| Immediately after submission, 5 minutes | [53](https://ddphys.github.io/textbook/listy/53/), two questions | Record any previous exposure |

Ask about recognition before timing. One spare circuit covers all three meetings. Never use 64 after 46 or vice versa. Use the spare once if unfamiliar. Defer assessing independence if a replacement is needed and no spare remains, or if the replacement is also familiar. Log substitutions.

### Facilitator cards

I. V. Yakovlev, [Electric Circuits](https://mathus.ru/phys/elcirc.pdf), accessed 2026-12-12. SHA-256 `6a9a0b4e4daa978161f65012d004c73e6333bba7cb964840e0cc90bd9670464e`. Recheck statements and diagrams if the edition changes. Historical credits follow the collection. Sheets rephrase problems and redraw diagrams. Sheet 31 labels poles for the direction question. The chapter walkthrough uses none of these four circuits.

| Sheet | Problem | Evidence before arithmetic | What numbers can hide |
| --- | --- | --- | --- |
| 17, entry | p. 2 no. 5, Kurchatov 2018 | Keeps the contact between the two middle ends and ammeter wire. Merging meter terminals puts the two right resistors in parallel. | A student may add all three horizontal currents or use total source current. Ask which contact each traverses. |
| 42, 48 hours | p. 3 no. 10, Moscow Olympiad 2017 | Identifies two distinct connected pairs. Traverses the middle resistor opposite to the outer ones. | Equal resistances can hide a branch swap. Trace the path through each meter on the original diagram. |
| 31, one week | p. 3 no. 8, Moscow Olympiad 2018 | Supply connects middle row midpoint and right edge. Meter joins midpoints of the **other** rows. Shows current on one side of the meter. | Absolute current difference hides direction. Ask for direction with an explicit positive terminal. |
| 64, spare | p. 3 no. 9, Moscow Olympiad 2019 | One left resistor is bypassed. Both voltmeter terminals traced. | Equal top resistors carry equal currents. Ask which passes through the instrument. Easier than 31. Report substitutions separately. |

Accept justified node or loop equations, equivalent resistance with a return to the original drawing, or other sound methods. Allow any notation. Connections vary and difficulty is uncalibrated. Compare first steps and reasoning rather than calculation speed.

## Three meetings

**Day 0, 40 minutes.** Say “We are checking where the book needs extra explanation. You can stop at any time.” Give five minutes to start 17. Ask “What are you trying to do now?” Remove the sheet. Allow 15 minutes on the [board](https://ddphys.github.io/textbook/razvoroty/potencialy-uzlov/#board). Let the student choose a path first. For a repeat use the [interface plan](experiment.md). Offer to hide formulas before the final write-up. Ask for an explanation of the minus sign and readings at two positions. Allow 10 minutes on paper first. If stuck, note where and suggest circling the wire before the tap. Then open `Сверить по рисунку` (Check against the diagram). Allow 5 minutes to check and 5 to retell with the page closed. Ask what disappeared in the second drawing with A and B. Record when everything first felt clear. Release the poster after retelling.

**After 48 hours, 15 minutes.** Sheet 42 places [p. 1 no. 3](https://mathus.ru/phys/ves.pdf) and [p. 1 no. 1](https://mathus.ru/phys/isopr.pdf) around the circuit. Give three minutes to choose order and unknowns, nine for first lines and calculations, three to check. Name no methods. Ask “How could you check that?” Help after submission.

**After 7 days, 20 minutes.** Allow 12 minutes for 31. Remove the solution. For 53 ask for two drawings where a voltmeter across a wire reads the same while currents differ. Ask whether total current suffices for two parallel ideal wires and why. Spend the last three minutes discussing what came from memory and what required new derivation. Avoid “node”, “balance” and “arrow” until finished.

### Temporary observation form

| When | Seconds to first step | Method and first error | First help and timing | Confidence before checking | Level | Number separately |
| --- | --- | --- | --- | --- | --- | --- |
| Entry | | | | | | |
| After reading | | | | | | |
| 48 hours | | | | | | |
| 7 days | | | | | | |

0 means no coherent model. 1 means a drawing or unknown. 2 requires a justified model and first correct signed equation. 3 requires solution, check and limits of applicability. Record hints separately. If substantive help is necessary, give it and continue as instruction.

For a correct answer at 0–1, ask for reconstruction on a clean drawing. If the student identifies the wire but adds magnitudes, revisit directions. If moving the ammeter makes them lose a tap, compare two static drawings. Try reversible rail collapse only if this persists. Success after a second image cannot establish a screen advantage. Advance with unaided level 2 or higher on both delayed trials plus a meaningful counterexample. Entry level 3 calls for a harder family. See [single-observation limits](../review/ROADMAP.md#проверка-на-живом-ученике).

## Checks after submission

Withhold until the first attempt is complete. The [calculation](check.py) also substitutes small resistance for the ideal ammeter. It checks two resistance values and, for the example, exact balance on both sides of the meter. For no. 10 it tests the usual ideal approximation without deriving exact currents for unspecified finite resistances.

- **17.** Relative to source negative, the point between resistors two and three is at 20 V. The instrument carries 3 A plus 1 A. Source current is higher.
- **42.** Each resistor has 12 V across it. The upper link carries 12 and 6 A. The lower carries 6 A twice. Adding the readings does not yield battery current.
- **31.** With positive at the middle terminal, 3 A flows through 1 Ω. It splits into 1 and 2 A on the left and equally on the right. The lower branch supplies the upper branch's missing 0.5 A through the meter.
- **64.** Total resistance 4.5 Ω. The voltmeter across 4 Ω reads 8 V. Ammeter current 1 A.

Numbers agree with the collection. Key 17 refers to neutral sheet 17, independently of PDF problem numbering. This establishes neither student participation nor independent model review.
