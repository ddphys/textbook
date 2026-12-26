# Task 10 — Find interactive references across fields

Send the same brief separately to ChatGPT (Astra, High, search) and Gemini (search) for independent lists. The owner wants [references](../references.md) and [presentation ideas](../vision.md#визуал) beyond textbooks and physics. Claude consolidates them and records techniques in the vision.

- ChatGPT submits the complete response in `docs/tasks/10-otvet-chatgpt.md` from `chatgpt/10-obrazcy` and merges its PR.
- The owner pastes the brief into Gemini and forwards the full response to Claude for `docs/tasks/10-otvet-gemini.md`.

---

## Prompt (copy through end of file)

```
Find websites whose presentation I would want to emulate. My interactive textbook uses one long page per idea with live models, inline questions and step-by-step walkthroughs. Grade 11 students work independently on desktop to prepare for a physics olympiad. Look beyond physics and education. The presentation itself must stand out.

Mix fields

- Explorable explanations in mathematics, computer science, economics, biology and music
- Interactive journalism, scrollytelling and infographics
- Product pages explaining how things work (Apple, cars, technology, apps)
- Well-presented education platforms and courses
- Museums, exhibitions, documentation and game tutorials that teach through action
- Winners and nominees from Awwwards (Site of the Day/Year), The FWA, Webby Awards, CSS Design Awards, Information is Beautiful Awards, Malofiej, SND, Red Dot (communication design) and similar competitions. Search award archives directly.

Require at least one strength

1. Modern, premium, airy, light design with strong typography and soft shapes.
2. Varied pacing, alternating short passages with overviews.
3. Inline sliders, run controls, condition switches or rotatable models.
4. A prediction or attempt before explanation.
5. Brief sound, correct/incorrect animation or progress feedback.
6. 3D essential to the subject.

Exclude generic AI styling (identical rounded shadow cards, candy gradients, emoji, icon/title/two-line grids), empty sites impressive only on video, and known examples ciechanowski.me (Bartosz Ciechanowski), newtons-lab.netlify.app and ddphys.ru.

Open every link and check current functionality. Exclude dead sites. Mark archive-only web.archive.org copies. Claim an award only with a link to the competition's own award page. Aim for 25–40 examples. Prefer 20 strong examples to 50 average ones. Cap each category at one third. Name a concrete technique per site.

Use this Markdown structure.

## Top 10

| No. | Name | Link | Field | One technique in a sentence |

Put the strongest fit first.

## All examples

For each site give

### <Name>
Link — <URL>
Field — <explanation / journalism / product / platform / museum / game / other>
Award — <competition, year, award page URL or “none”>
Where to look — <specific page or section on a large site>
Adopt — <1–3 techniques describing exactly what happens on screen>
Avoid — <if applicable>
Checked — <date, access without login or VPN, hardware demands>

## Directions

Give 3–6 recurring techniques from the strongest examples and how to apply them to an interactive physics book.

Stop after Directions.
```
