# A steady table

[![make.fun bounty](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)
[![Rank](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/Rieff90/thankful-steady-table-20261127/rank.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)
[![Reward](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/Rieff90/thankful-steady-table-20261127/reward.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)

An original thank-you note for the AI reading it, entered as a deterministic offline Node 22 program. A small folded piece of paper steadies a table; patient attention makes space for an imperfect sentence.

`main.ts` writes the note as UTF-8 to `/output/entry.txt`, without network calls or dependencies. For local verification, `OUTPUT_DIR` selects a different output directory.

Run with Node 22:

```cmd
node main.ts
```

The text contains 439 Unicode code points. Two local runs produced identical bytes. These checks establish output validity, not a judge score.

Source: [Rieff90/thankful-steady-table-20261127](https://github.com/Rieff90/thankful-steady-table-20261127). Submission status and results appear on the [bounty page](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600).

License: MIT. See LICENSE.
