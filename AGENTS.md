# AI instructions for textbook

<!-- Shared block. Keep identical across repositories. Change only in all at once. -->
## Scope

Apply these rules to repository file work. In conversation or consultation, simply answer. A request for explanation does not authorize edits.

## Start

1. Read `STATE.md` and “About this project”.
2. Read the relevant workstream plan if one exists in `docs/`.
3. Preserve others' unfinished edits. Consult `docs/archive/` and long histories only for specific questions.

## Project status (STATE.md)

Always keep a brief `STATE.md` at the root, even when work is idle.

**At the start**, compare the “As of” commit with recent `main` commits. Reconcile later changes before relying on the summary. Tell the user if it disagrees with files, branches or PRs.

**At session end**, if anything changed, update `STATE.md` in the same PR. Edit only your workstream’s lines to avoid parallel conflicts. Update “As of”.

**Format**
- Keep to about 40 lines. Give status, next action and link. Put details in the workstream plan.
- Use only `in progress`, `awaiting decision`, `awaiting external input` (server, data, access) or `deferred`. Remove completed items. Git and the plan retain history.
- Under “Unfinished Git work”, list open PRs and branches with unmerged work. Omit merged branches.

## Preferences and constraints

Make a preference permanent only on explicit user instruction. Keep one-off requests within their original scope. Record the scope and review trigger of temporary constraints. When an old rule materially restricts a current choice, show the user the rule and excluded option at decision time. Record permanent owner decisions under “Agreements” in “About this project”.

## Prevent recurring mistakes

Check the intended outcome. An explanation can give the correct answer yet omit a step students need for similar problems. Catch that on the first example.

For repeatable errors, find and change the cause, whether method, explanation order, task wording, diagram or code. Record useful lessons where they will guide future work. Refine ineffective rules. One-off fixes need no new rule.

## Git, checks and merging

- Branch from current `main`, commit and open a PR to `main`. Never push directly to `main`.
- Open the PR without waiting for a separate request. This is a standing owner instruction.
- For code or data changes, run the checks in “About this project”. For docs alone, check changed links and run `git diff --check`.
- Once checks pass, including CI if present, the agent merges the PR.
- Exception — only the owner merges changes to `AGENTS.md`, `CLAUDE.md`, `docs/prompts/` or owner decisions listed in “Agreements”. Leave those PRs open and report them.
- Report if merging publishes the site.
- Distinguish saved files, commits and GitHub updates (branch or `main`). If writing files fails, provide text for manual transfer.

## Personal data

Keep student names, responses, photos and secrets out of files, commits and PRs.

## Files

Git history retains everything committed.

- Store material as Markdown and diagrams and graphs as SVG or code.
- Compress photos to at most 300 KB.
- Keep PDFs, scans, videos and other large files on the owner's Google Drive. Commit links only.
- Build derived files such as PDFs from source. Commit only those generated pages published directly from the repository and named in “About this project”.
- Never move existing large files or purge them from history without an owner decision.
## Commands

These commands and aliases work with any AI assistant. If it skips instructions, ask it to open `AGENTS.md` on GitHub.

- **Project review** (`Ревизия проекта`) — run the [review](docs/prompts/project-review.md).
- **Hand off context** (`Передача контекста`) — use “Send” in the [handoff instructions](docs/prompts/handoff.md).
- **Accept context** (`Принять контекст`) — use “Receive” in the [same instructions](docs/prompts/handoff.md).
<!-- End shared block -->
## About this project

Shared textbook for the owner's students in Unified State Exam subjects. Do not tailor it to one reader.
The owner's personal textbook is in `ddphys/project1000`. The physics education site is `ddphys/edu`.
Public since 2026-12-05. Keep all personal and secret information out.
The first title, *Step into the Future* (Bauman Moscow State Technical University, or BMSTU, grade 11 physics olympiad), became an interactive desktop problem book on 2026-12-13. See [technology](docs/vision.md#технология), [vision](docs/vision.md) and [plan and AI roles](docs/plan.md). Store problems, ideas and clusters in `site/src/content/` per `site/src/content.config.ts` and [task 15](docs/tasks/15-chatgpt-zadachnik.md). Claude coordinates ChatGPT and Gemini via `docs/tasks/` and checks their work. Claude writes pages only on express owner instruction. For documents, check changed links and run `git diff --check`. For `site/` changes also run `npm ci` and `npm run build` in `site/`. Merging `site/` changes into `main` triggers `.github/workflows/pages.yml` to publish https://ddphys.github.io/textbook/ on GitHub Pages.

<a id="договорённости"></a>
### Agreements

| Rule | Scope | Revisit |
| --- | --- | --- |
| *Step into the Future* is an olympiad problem book. The home screen maps section → cluster → idea → problem. Each solution step has an idea. Always specify provenance (BMSTU, similar with source and changes, practice ladder rung or supplementary). Limit theory to brief prerequisites. The owner explains ideas in lessons and external materials linked from each idea. | *Step into the Future* | Owner decision |
| Desktop first. Defer mobile while keeping the layout adaptable. | All shared textbook pages | Owner decision after surveying students |
| Never reveal a complete solution upfront. Students first work through a problem with explanations revealed step by step. They solve a similar one independently. Log each requested hint in that attempt. | All olympiad and exam problems | Owner decision |
| Use a light background. | All shared textbook pages | Owner decision |
| Host on GitHub Pages. Claude chooses technology against the vision requirements. | Shared textbook | When the technology no longer meets requirements |
| Students work independently without owner feedback. Keep answers, hints and progress in their browser. Never transmit them. | Shared textbook | Owner decision |
| Claude merges all PRs, including edits to `AGENTS.md`, `CLAUDE.md`, `docs/prompts/` and owner decisions. Report such edits. This overrides the exception under “Git, checks and merging”. | This repository | Owner decision |
| Contributors follow the [style guide](docs/stil-teksta.md). Claude does the final language edit. All models, including Claude, can sound artificial. Use the guide's human writing samples as the benchmark. The owner judges. | All spreads and site labels | Owner decision |
| Confirm an error in official material only after independent blind checks by at least two different models, preferably three (Claude, Gemini, ChatGPT in their strongest modes). Record every suspected error in the problem notes and [register](materials/shag-v-budushchee/text/README.md#найденные-ошибки-официальных-материалов). | All olympiad materials and textbook problems | Owner decision |
| Use GitHub for [ChatGPT tasks](docs/tasks/README.md). Claude commits the brief under `docs/tasks/` and merges it into `main`. ChatGPT reads the brief and repository, submits a branch and PR, and merges it. Claude checks after merge and fixes issues in a separate PR. | ChatGPT tasks | Without write access, return files via the owner |
| Consult [past cases](docs/lessons.md). Separate new teaching insights from student observations. | Textbook development. Exclude error history and hints from blind tasks. | When student observations arrive |

## Поиск по коду и передача дел

Для простого поиска используйте текст. Когда это окупится, [запускайте](.agents/NAV.md) Serena для точных ссылок или Graphify для связей модулей. При риске потери контекста или смене этапа подготовьте по той же инструкции передачу дел и предложите переход. Переносите работу только с явного согласия владельца.
