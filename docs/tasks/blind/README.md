# Independent review coordinator

As of 2026-12-12 the inputs were ready and no first replies had arrived. Withhold this file, chat history, hints, site sources and repository from solvers. Follow [role separation](../../review/BACKLOG.md#где-проходит-граница-независимости).

## Task 14

From the working copy root, use Python 3.10 or newer and a new directory outside Git.

```sh
python3 docs/tasks/blind/pack.py ../input-14
```

The packer reads only the [statement snapshot](../14-usloviya-2023-26.md) and its linked `-uslovie.png` images. It verifies the text and image inventory hashes, reconstructs repeats from base statements and seven sets of differences, and strips references to solutions and other variants. It omits subject headings. Each bundle contains a neutral prompt and full statements in `start.md`, original crops and relative links. Two of the full bundle's 18 links share a crop. The shared 2526 circuit is unchanged. Keep the separate `.sha256` manifests with the coordinator.

| Independent session | Send only | Statements and images | SHA-256 (Unix ZIP metadata) | SHA-256 (Windows ZIP metadata) |
| --- | --- | --- | --- | --- |
| ChatGPT | input-30.zip | 30 and 17 | `dd9cc3e1b6b322c48d7a4988285435ffc793ded500eee650ce09e1146f7b3532` | `9b5d0187973b7a1726ca66bbc4577b6d9d0c0802cbfde27c17238c5f7fdcecc0` |
| Gemini | input-10.zip | 10 and 8 | `a5976aa31152f6c8fbc599cb48408fd85b4b613bff3d64da6cf0eb5ad2a82c76` | `627ef6849b76f6c79f19b56b0eff21d019a1d874385e4ed4a6009b78a56368fc` |

The English prompt and image labels change the archive hashes. The original statement and crop hashes remain unchanged. ZIP platform metadata affects the archive digest. Previous Unix digests for the original prompt were `input-10.zip` `e25c45ff7bc98562de4ee0f2d37b3cd8e26f051bc1342e66e7a9105df78673b2`, `input-30.zip` `770709bfef4a587f5e74ed1781b70cabeff27d638123e0c6dd9b7d3b03e45932`.

If archives are unsupported, send extracted files with names intact. The first prompt is already in the file. Use fresh sessions without history, automatic STATE loading or key access. Record model, time, bundle checksum and immutable first submission. Log any inaccessible image as missing. Wait for complete first submissions before sending the second messages in [task 14](../14-gemini-chatgpt-slepaya-proverka.md). Document changes of position separately. If the snapshot differs, first recheck sources. Replacing a hash alone cannot validate the data.

## Chapter and reserved sheets

This is a separate assignment. Send only the text of [lesson.md](lesson.md) to two fresh, isolated sessions using different models. Share no drafts with task 14. Solvers check the model and calculations from textual descriptions of connections. An editor must separately compare the original diagram for transcription accuracy. Keep results separate from votes on official materials.

Numbers 12, 23 and 35 correspond to the example, practice adaptation and bridge at `250e018`. The bridge specifies the voltage reference direction. Numbers 17, 42, 31 and 64 independently describe the diagrams in the [facilitator's selection](../../nodes/pilot.md). Number 31 identifies the terminal for determining direction. Reviewers get these descriptions. Students see the original diagrams. None of the four reserved problems appears in the chapter. Anyone who has already read the materials may contribute only to open review.
