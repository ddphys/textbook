# Project status

29.12.2026 · Инструкции по инструментам проверены на базе `794c3b24`. См. [запуск по необходимости](.agents/NAV.md).

As of 2026-12-27, based on `473d755` on `main`. All 23 problems from 2023/24–2025/26 were checked against official PDFs. Text, numbers and figures match. Answers extracted from solutions carry `otvet_iz_resheniya`.

## Workstreams

| Workstream | Status | Next step | Details |
| --- | --- | --- | --- |
| *Step into the Future*, grade 11, Engineering | in progress | Prioritize written final physics. Run the [entry diagnostic](docs/nodes/start.md#отдельная-письменная-диагностика-на-40-минут). | [Schedule and preparation](docs/review/ROADMAP.md), [book plan](docs/shag-v-budushchee.md) |
| Problem bank and idea map | awaiting external input | The owner started transferring 253 problems from 2012/13–2022/23 in a separate chat. ChatGPT checks next, then Claude imports. Stage 2 can run concurrently. Define the idea glossary and classify all 276 problems. Claude builds the map after stage 2. | [Task 15](docs/tasks/15-chatgpt-zadachnik.md), [transfer](docs/tasks/15/README.md) |
| Independent physics review | awaiting external input | Separate inputs ready for task 14 and the chapter. Obtain first submissions from different models in clean sessions. Withhold STATE, repository and keys. | [Coordinator](docs/tasks/blind/README.md), [protocol](docs/review/BACKLOG.md#где-проходит-граница-независимости) |

## Outstanding tasks

1. The site has one topic, [Node Potentials](https://ddphys.github.io/textbook/razvoroty/potencialy-uzlov/), in the old chapter format. After task 15 stage 2, use the approved glossary to convert it to ideas, walkthrough, ladder and BMSTU problems.
2. Task 14 remains open. Both variants of 2526 problem 3 are disputed in the [register](materials/shag-v-budushchee/text/README.md#найденные-ошибки-официальных-материалов).
3. Earlier seasons ([task 04](docs/tasks/04-chatgpt-tekst-let.md)) now fall under task 15 transfer.

## Unfinished Git work

- `claude/slovar-idej` is outside main history, but `06-otvet.md` already matches. No repeat merge needed.

## Awaiting owner decision

- Approve idea glossary v2 after task 15 stage 2.
- [Remaining decisions D2–D9](docs/review/BACKLOG.md#решения-владельца), including vector palette, prepublication review, separate verification and old branches.

## Next step

1. Accept the transfer per the [import procedure](docs/tasks/15/README.md).
2. Run the [diagnostic](docs/nodes/start.md#отдельная-письменная-диагностика-на-40-минут) with a student.
