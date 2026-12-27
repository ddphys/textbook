# Task 06 — Idea glossary and problem-by-idea matrix

ChatGPT, Astra, High. Continue the chat for tasks 03 and 04 containing `index.md`. No attachments.

[Plan step 3](../plan.md#порядок) uses one idea per spread ([method](../shag-v-budushchee.md#метод), items 2–4). The glossary determines spreads and sequence. The owner approves.

Return the full response to Claude, in two messages if needed. Claude checks every unique ID and score against the index and recomputes the summary.

Run 04 and 06 concurrently. Index scenarios and techniques suffice without the remaining transcripts.

---

## ChatGPT prompt (copy through end of file)

```
Draft an idea glossary from your index.md while transcribing the years.

We are preparing a textbook for the Step into the Future grade 11 physics final in about three months. The student knows the Unified State Exam syllabus and is stronger in mechanics than in molecular kinetic theory, thermodynamics and electrodynamics. Each spread covers one idea.

An idea is a technique students should recognize in unfamiliar problems. Examples include modeling a ring with a small gap as a complete ring plus an opposite point charge, using N = 0 for loss of contact, and counting only heat received in the efficiency denominator. Scenarios (a vessel in water, lenses in a medium) and sections (electrostatics) are distinct from ideas.

1. Use 20–30 ideas across 2012/13–2025/26.
2. Label everything in the physics exam specification “exam basics”. Group related basics, e.g. Newton's laws for connected bodies count as one idea.
3. Mark olympiad techniques, unusual models and required mathematics outside the specification “beyond the exam”. Prioritize these.
4. List unmatched problems separately with a one-line proposal for each new idea. Keep them outside the glossary.

Message 1

## Glossary

| Code | Idea | Technique in one sentence | Section | Exam basics / beyond the exam | 2–4 example IDs, newest first |

Use short Latin codes prefixed M- mechanics, T- molecular kinetic theory and thermodynamics, E- electrodynamics, O- optics, Q- quantum physics or X- other.

## Summary

| Code | Unique problems as main idea | Additional appearances | Total points as main idea | Problems in 2022/23–2025/26 |

## Unmatched

| id | Reason | Proposed idea |

## First three spreads

For each, give the code and rationale (frequency × points × weak sections × recency), a pair of official problems for walkthrough and independent work (same year, different variants) and an unfamiliar problem testing the same idea without hints.

Message 2 (after `дальше` (“continue”))

## Matrix

One row per unique indexed problem, in index order. Skip “= id” repeats.

| id | Points | Section | Main idea | Additional ideas (0–2) | Confidence (high / medium / low) |

Stop after the matrix.
```
