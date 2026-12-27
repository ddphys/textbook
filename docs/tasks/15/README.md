# Transferring all problems from Gemini through ChatGPT to Claude

Part of [task 15](../15-chatgpt-zadachnik.md). All 276 unique index entries have stubs in `site/src/content/zadachi/`. The 2023/24–2025/26 problems are already transcribed. This batch covers the other 253.

## Owner steps

1. **Gemini.** Run nine chats, concurrently if convenient. For each `gemini-NN.md` open a fresh chat in the strongest reasoning mode. Attach the listed PDFs, extracting only the specified PDFs from ZIPs. Paste the brief from `---8<---` onward. Check Gemini's list of matches. If complete, send `начинай` (“start”), then `дальше` (“continue”) until `@@@ ВСЁ` appears.
2. **Save replies.** Concatenate each chat's replies in `gemini-NN.txt`. The importer ignores text between problem blocks.
3. **ChatGPT.** Start a fresh chat per one or two Gemini files. Attach `gemini-NN.txt`, the same PDFs and [the review prompt](chatgpt-proverka.md) from `---8<---` onward. Collect `proverka-NN.txt`.
4. **Claude.** Attach `proverka-NN.txt` to the session or put the files under `materials/shag-v-budushchee/zadachnik/vhod/` on `chatgpt/15-perenos`. Leave the PR unmerged. Claude will import, check a PDF sample, diagrams and format, then merge.

| Chat | Problems | Gemini | ChatGPT | Claude |
| --- | --- | --- | --- | --- |
| [01](gemini-01.md) | 2014/15, first 30 | | | |
| [02](gemini-02.md) | 2014/15, remaining 29 | | | |
| [03](gemini-03.md) | 2015/16, first 33 | | | |
| [04](gemini-04.md) | 2015/16, remaining 33 | | | |
| [05](gemini-05.md) | 2016/17, 29 | | | |
| [06](gemini-06.md) | 2018/19 Professor Zhukovsky, 24 | | | |
| [07](gemini-07.md) | 2018/19 Engineering and Technology plus 2017/18, 28 | | | |
| [08](gemini-08.md) | 2019/20 and 2020/21, 20 | | | |
| [09](gemini-09.md) | 2012/13, 2021/22, 2022/23, 27 | | | |

## Claude checks

- `zagotovki.py` generates stubs and Gemini briefs from the index, preserving existing problem files.
- `import_vhod.py FILES` validates format, SVGs and comparisons. Add `--zapis` to write problems without reported issues.
- After each chat import, check five random problems against the PDF, render and compare every figure to the original and build the site.
- When no separate answer exists, `@@ ОТВЕТ: из решения` sets `otvet_iz_resheniya: true`. Move transcriber labels and explanations out of the answer into notes.
- Variant 2 may reuse variant 1's SVG (`TOT_ZHE_RISUNOK` in `zagotovki.py`) only after PDF comparison.
