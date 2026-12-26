# Source data for Step into the Future, 2012–2025

Extracted unchanged on 2026-12-05 from the owner's draft HTML collection *Step into the Future — Complete Physics Practice (Engineering, grade 11, 2012–2025)*. The HTML itself remains outside this repository. See the [revision plan](../../../docs/shag-v-budushchee.md).

## Files

- `problems.json` has two fields, `problems` (46 entries) and `archiveLinks` (annual archives of statements and solutions).
- `images/` contains 102 diagrams for statements and solutions and scans of complete papers. Each filename is an image key.

## Problem fields

| Field | Meaning |
| --- | --- |
| `id` | `2324-v1-1` means 2023–24, variant 1, problem 1. Full papers use IDs such as `2122-v9` |
| `year`, `variant`, `num`, `points` | Year, variant, problem number, maximum points |
| `topic` | Mechanics, electrodynamics, thermodynamics and molecular kinetic theory, optics, quantum physics or complete paper |
| `title` | Short unofficial title assigned during compilation |
| `mode` | `structured` for problem text, `scan` for a complete scanned paper |
| `statement`, `answer`, `solution` | Markdown with LaTeX (`$…$`, `$$…$$`) |
| `statementImgs`, `solutionImgs` | Image `key`, `file` (path in `images/`) and `caption` |
| `criteria` | BMSTU rubric. `desc` states what earns credit. `pts` gives cumulative points (1, 2, 3, 4), the total at that level. Confirmed against official 2024–26 criteria |
| `checkNums`, `checkHint` | Accepted numbers and answer field hint |
| `sourceUrl` | Official PDF link |
| `bmstuZipNote` | Internal compiler note |

The collection transcribed solutions and criteria from official BMSTU materials. This repository has yet to verify those transcriptions. Compare them with the originals before use.
