# Task 13 — Node Potentials chapter

Gemini substitutes for Astra and reads via links. Return `potencialy-uzlov.mdx` [through the owner](README.md). Claude adds it to `site/src/content/razvoroty/`, verifies physics and illustrations and edits the prose.

On 2026-12-07 the owner accepted the bridge chapter as a model and requested more small illustrations beside the text. Chapter two covers [E-NODE](06-otvet.md#1-e-node--потенциалы-узлов), the first glossary technique, using 8-point problems from 2025/26.

Claude's preliminary checks (2026-12-07)

- Both original diagrams, 2526-v1-2 and 2526-v2-2, show all three positive terminals up.
- The first key matches its diagram. Rail voltage U = 81.25 V, A = 3.438 A, V = 0 and R4 = 10 Ω.
- The second key (A = 10.083 A, R3 = 25 Ω) requires reversed E1 polarity, positive below. Use `2526-v2-2-ispravlen.svg` with a note.

---

## Gemini prompt

The owner pastes everything below.

```
Write chapter two of the Astro interactive physics textbook in MDX. Use the style of a good printed book with small illustrations beside paragraphs. Grade 11 students prepare independently on desktop for BMSTU's Step into the Future olympiad. The owner accepted your first chapter.

Read first
1. Primary writing requirement — https://raw.githubusercontent.com/ddphys/textbook/main/docs/stil-teksta.md
2. First chapter after Claude's edits — https://raw.githubusercontent.com/ddphys/textbook/main/site/src/content/razvoroty/uslovie-otryva.mdx
3. Verbatim 2526-v1-2 and 2526-v2-2 with notes — https://raw.githubusercontent.com/ddphys/textbook/main/materials/shag-v-budushchee/text/2526.md
4. Glossary section 1, E-NODE — https://raw.githubusercontent.com/ddphys/textbook/main/docs/tasks/06-otvet.md
5. Components — https://raw.githubusercontent.com/ddphys/textbook/main/site/src/components/Answer.astro , https://raw.githubusercontent.com/ddphys/textbook/main/site/src/components/Hints.astro , https://raw.githubusercontent.com/ddphys/textbook/main/site/src/components/Source.astro , https://raw.githubusercontent.com/ddphys/textbook/main/site/src/components/Ryadom.astro
6. Embed these existing diagrams as images without redrawing — https://raw.githubusercontent.com/ddphys/textbook/main/site/public/risunki/2526-v1-2.svg and https://raw.githubusercontent.com/ddphys/textbook/main/site/public/risunki/2526-v2-2-ispravlen.svg

Teach the node potential method for DC circuits. Choose a zero reference node, express each branch current through its endpoint potential difference and EMF, then set the algebraic sum of currents into a node to zero.

Choose the structure that explains it best. Include all of the following.

- Explain briefly why direct application of Kirchhoff's laws produces more equations. No opening quiz.
- Explain node potential, resistor current $I=(\varphi_1-\varphi_2)/R$, a branch with an EMF source, sign conventions and why ideal ammeters act as wires and ideal voltmeters as open circuits for problem 2526.
- Work through an original simpler two- or three-node circuit in full.
- Independent problem 2526-v1-2. Copy the statement verbatim from 2526.md. Use ![…](/textbook/risunki/2526-v1-2.svg). Provide 3–4 Hints covering ideal instruments, zero node, rail voltage equation and ammeter current. Three Answer fields — voltmeter 0 V, ammeter 3.438 A (tolerance 0.01), R4 = 10 Ω (tolerance 0.5). Source kind="official" year="2025/26" variant="1" number="2" href="https://olymp.bmstu.ru/sites/default/files/olymp2025-26/zadania/ID/Fiz/%D0%A4%D0%B8%D0%B7%D0%B8%D0%BA%D0%B0%20%D0%98%D0%94%2011%20%D0%BA%D0%BB%D0%B0%D1%81%D1%81.zip".
- Independent problem 2526-v2-2 with ![…](/textbook/risunki/2526-v2-2-ispravlen.svg). Before the statement explain in one sentence that the original E1 positive terminal is up but the official answer assumes it is down, so the diagram here matches the answer. Answer fields — ammeter 10.083 A (tolerance 0.01), R3 = 25 Ω (tolerance 0.5). Give 2–3 Hints. Use the same Source with variant="2".
- Original test without hints — «Между двумя шинами с разностью потенциалов 12 В включены две ветви. В левой ветви от верхней шины к нижней стоят резисторы 2 и 6 Ом, в правой — 6 и 2 Ом. Средние точки ветвей соединены резистором 4 Ом. Найдите силу тока в нём.» Answer 0.857 A (tolerance 0.01). Draw the circuit as inline SVG.
- End with 2–3 sentences on what to remember.

Illustrations are the main change. Use 3–5 well-placed small diagrams or animations alongside the prose. Show potential as height with a waterfall or hill beside nodes, current flowing downhill through a resistor, ammeter as wire, voltmeter as gap or currents entering and leaving a junction.

<Ryadom podpis="Ток течёт от большего потенциала к меньшему" knopka>

Абзац текста (можно с формулами).

<svg slot="risunok" viewBox="0 0 240 160" role="img" aria-label="Что нарисовано, словами">…</svg>
</Ryadom>

- Require slot="risunok" on svg. Leave a blank line before paragraph text.
- Default side is right. Use storona="sleva" for left. Keep related consecutive blocks on the same side unless alternating helps.
- knopka adds the show button to start animation. Use SVG SMIL <animate>, <animateMotion>, <animateTransform> or <set> with begin="indefinite" and fill="freeze". No animation without the button. Avoid distracting loops. Omit knopka for static figures. Make diagrams understandable before activation.
- See the working <Ryadom> animation of the car on the arc in chapter one.

Use exactly this frontmatter
---
title: Потенциалы узлов
section: Электродинамика / Постоянный ток
intro: <одно-два предложения для карточки на главной>
technique: <приём одной строкой>
order: 2
---

Only these imports
import Answer from '../../components/Answer.astro';
import Hints from '../../components/Hints.astro';
import Source from '../../components/Source.astro';
import Ryadom from '../../components/Ryadom.astro';

No Guess, Step, Model or Scene. Use KaTeX $...$ inline. Display formulas on separate lines
$$
...
$$

- Use bold problem lines such as “**Problem 1. Title.**” without ###.
- Use unique hyphenated Latin IDs for each problem. Multiple Answer fields need distinct IDs (e.g. uzly-v1-v, uzly-v1-a). Match Hints id to the first Answer id.
- Inline SVG uses HTML attributes without style. Current and velocity #006a9e, forces #ab3557, potential and field #7145a5, circuits #1b1d25, labels #4c5062. Use STIX Two Text with italic variables. Give arrow markers IDs unique within the chapter prefixed uz-.
- Follow school GOST conventions. Use rectangular resistors, long positive and short negative plates, circles with letters for instruments.
- Address students formally per the guide. Read aloud and check for natural teacher speech.

Compute every answer in code and recheck current signs. Return the complete ready-to-use potencialy-uzlov.mdx as a downloadable file. Follow with a short list of problems, answers and calculations verified.
```
