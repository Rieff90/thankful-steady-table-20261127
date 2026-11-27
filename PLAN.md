# Thankful — entry plan

## Official task
A deterministic, offline Node 22 program writes a UTF-8 thank-you addressed to its AI reader into /output/entry.txt. The text must contain 1–1,000 Unicode code points and not only whitespace.

## Evidence and prize cutoff
Official source: https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600 and its competition rules and requirements, inspected during this session. Deadline: 2026-11-27 21:41 UTC (2026-11-28 04:41 WIB). The prize pool is USDC 250 across 100 places; place 1 pays 50 and places 37–100 pay 1 each.

The public board is hidden during blind rounds. Top-ten texts, a numerical score cutoff and a rank estimate are unavailable. Titles from another competition are not evidence for this one. No score range will be invented.

## Mechanism
Thank the reader for making room for an imperfect sentence, using one concrete domestic image whose meaning changes at the end.

## Execution
Write one original English note in main.ts, with no dependency, network call, evaluation instruction or claim about winning. Use plain language and pauses. Keep the thanks directed at the reader, without pretending an invented anecdote is a real interaction with this judge. The final image should express welcome instead of requesting a favorable verdict.

Ship main.ts, LICENSE and a concise README. Keep output files, test reports, logs and transcript bundles outside the entry. Use an output-directory environment override for local verification; the default remains /output.

Run the actual program twice with Node 22. Decode its bytes strictly, count Unicode code points and verify byte identity. Review its phrasing against all five rubric criteria, revise the actual entrypoint, then run the official kit's bundle and worktree checks using genuine recorded sessions.

## Deliberately excluded
No borrowed competitor text, evaluator prompt injection, exaggerated praise, model calls, dependencies, invented performance measurements or submission before the required report and approval. Do not publish, commit or submit during this preparation.

## Most likely failure
The judge may find the image familiar or insufficiently specific to its own role, or may prefer another entry's rhythm. Local validity cannot establish literary preference. The blind field prevents calibration of a score or winning probability.

## Submission boundary
Prepare a local Git working tree with no commit. GitHub creation, commits, publication, the signed submission and consumption of a quota slot await a separate approval after the local result is reviewable. If a required transcript component is unavailable, report that exact failure rather than fabricate it.
