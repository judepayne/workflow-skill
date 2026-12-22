# Engineering example sources — maintainers only

Keep trial history out of distributed skills and fresh-agent briefs. This is a provenance index, not a fourth set of product rules or a checklist. The [principle index](skills/workflow-support/references/principles/index.md) is the portable entry point. IDs remain stable when titles or grouping change. Update examples in place where the same mistake recurs; add a new principle only for a genuinely different engineering decision.

Source keys refer to retained trial records, not public repository dependencies. T17 = original qualification and `phase-b/FINAL.md`, with the separate-role manual exercise and phase C walkthrough. T18 = `ASSESSMENT.md` (source inspection unless stated) and `WALK.md` (browser). T19 = `R0`, `R1`, `R2` initial and two repair reviews, each with `REPORT.md`, `encounter.md` and `decisions.json`. Trial numbers describe the origin of a lesson, not a claim that an earlier fault persists or that every implementation failed. GOOD examples are illustrative. AVOID includes source risks, proof mistakes and controlled counterexamples as well as observed faults.

Visual counterexamples in `skills/workflow-support/assets/avoid/` use synthetic records only. `opaque-cases` and `technical-history` crop T19 R2 `keyboardDetail` and `retryHistory`. `stale-status` stacks two views of the same T19 R0 case (`su-stale-marker` above `su-live`); see R0 §4 for timing. `generic-chat-history` crops T19 R2 `turns` (conversation controls without typed text). `serial-looking-lanes` and `old-approval` crop T18 walkthrough `36-phone-join` and `20-old-receipt`. These are examples of presentation failures, not evidence of current product behaviour or prescribed layouts.

| PR | Basis for the examples |
|---|---|
| 01 | T18 assessment 2; T19 R0 §1 readiness versus actual worker permission. |
| 02 | T18 assessment 1, 3; T19 R0 §1 simulated ticket reuse. |
| 03 | T19 R0 §5 shared destination; `supplements.json` composition agent-decision contrast, not a reported live defect. |
| 04 | T17 E8.2.03; T19 R1 builder progress, E1.2.03 obsolete alert before delivery. |
| 05 | T17 E3.3.01/03; T19 R0 §1 mixed dependencies. |
| 06 | T19 R2 §1 producer withdrawal; T18 assessment 2; T19 R0 §1 second wait. |
| 07 | T19 R2 §2 intake versus native subject, same fault viewed at two boundaries. |
| 08 | T19 R1 §2 child start; R2 §1 withdrawal after preparation. |
| 09 | T19 R2 §2 same-topic stall; R0 §2 activation rollback. |
| 10 | T19 R1 §1 numeric precision; R0 test qualification, Boolean substitution. |
| 11 | T19 R0 policy walkthrough (positive ordinary-user control); T18 assessment 5 receipt access. |
| 12 | T17 manual investigator access (correct disappearance); T18 assessment 2 child eligibility. |
| 13 | T18 assessment 6 navigation risk; T17 phase B policy restoration control (counterexample, not a failure of that control). |
| 14 | T19 R0 native boundary proof, preview instead of publication; R2 §1 ticket without completion. |
| 15 | T19 R1 §4 cross-tab identity; R0 §3 indirect disclosure risk, not demonstrated leakage. |
| 16 | T18 assessment 4 historical identity and child outcomes; conformance evidence supplement. |
| 17 | T19 R0 §2 activation rollback; T17 E8.2.03 split job and case results. |
| 18 | T17 interrupted desk operation (decision not to replay); T18 assessment 5 recovery risk. |
| 19 | T17 E8.2.03; T18 focused expired-claim diagnostic (counting, not duplicate execution). |
| 20 | T18 assessment 1 and Finance receipt walkthrough. |
| 21 | T19 R2 §2 misleading restriction; T17 original qualification denial versus uncertain launch. |
| 22 | T19 R2 §2 healthy-looking wait; R1 §2 child polling. |
| 23 | T19 R2 §3 conflicting alias; T18 zero-budget walkthrough. |
| 24 | T19 R2 §4 finding work; T18 bounded correction map. |
| 25 | T18 320px lanes; T19 R0 §5 selected route. |
| 26 | T19 R0 §4 stale current case; T18 assessment returning-review values. |
| 27 | T18 assessment 1; `validation-cases.json` business-06/07 intentionally different caller returns. |
| 28 | T19 R2 test qualification: detached executor, extra launch and accessible actor substitutions. |
| 29 | T19 R1 §§3–4 topic collision and identity switch. |
| 30 | T19 `FINAL.md` and R0→R1 decisions: 54 of 56 new passes previously partial or not run. |
| 31 | Trial 20 manual P2, developer-supplied screenshot of Two team review, cropped to the synthetic process region (`decorated-outline`). Compare P0–P2 `parallel-1440` captures, R1 `REPORT.md` §5 and R2 `encounter.md` process fidelity. The renderer used lane borders and treated revisiting a shared destination during traversal as a return. |
| 32 | Trial 21 R3 conversation and manual P3: `tests/workflows/server.py` injected `SlowReply` from `tests/navigation_server.py` for every turn. The walkthrough reused this test launcher. Same product with normal model routing answered unrelated and pending-work questions. Trial 20 manual P2: `Workspace.tsx` mounted a second app in chat; `assistance.py` exposed discovery and references, not case queries. The local test server returned constant prose; `workflow-tour.mjs` checked that prose rather than an answer. R2 §6 and R11 explicitly limit the evidence. |
| 33 | Trial 20 R2 §§2, 5: mandatory recipient suspended during recovery and competing decision feedback cleared on access change. Related contrasts: §§1–5 and §7 inform 16, 18, 21, 26, 28 and 29. |
