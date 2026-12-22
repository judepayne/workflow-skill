# Repairs and handover

## Repair and final review

**Two repair rounds maximum, not a target.** A round is one consolidated handback from review to the implementer for changes, ending with a newly frozen candidate. Count product and test corrections together, not per ticket. Development before the first freeze and read-only investigation are not repair rounds. A smaller approved budget takes precedence.

| Frozen checkpoint | Independent review | Next decision |
|---|---|---|
| Initial implementation | Walk through the installed product, inspect architecture and tests, qualify evidence and record the baseline. | If needed, send one prioritized report for repair 1. |
| After repair 1 | Check fixes, consequential changes and regressions; challenge with fresh variations. | If needed, consolidate outstanding and new findings for repair 2. |
| After repair 2 | Perform final verification and reconcile all findings. | Stop and report. No automatic third repair. |

At each checkpoint use a fresh reviewer session in the same role. Follow [browser first](independent-review.md#browser-first), then [code and test inspection](independent-review.md#qualify-the-tests). Reveal prior reports only after the first encounter; then explicitly reproduce earlier findings. Prioritize correctness, authority, recovery, required behaviour and the ability to make informed decisions. Record cosmetic preferences separately; do not spend a round on them. Material [design departures](../verification/browser.md#visual-fidelity), accessibility and disclosure failures are not cosmetic. Repair the underlying composition across consumers and compare the affected views again, not just the individual marker or label reported.

- **Product:** reproduce confirmed issues, add focused regressions and repair without changing frozen expectations. Run the reproduction, affected checks and dependent journeys on fresh data. Widen checks when impact is uncertain.
- **Proof:** implementer corrects test defects separately against the same product. Preserve originals and version changes. Independently requalify changed checks and dependants. Compare old and new on the same product where safe; otherwise report broken comparability. Require developer agreement for expectation or scope changes. Never silently drop a variant.
- **Blocked:** name the missing decision, access, facility or observation and owner. Resume when it changes. New coverage is not a repair gain. Score repairs only against comparable, qualified baselines.

For repairs reopen the affected [host design decisions](design-review.md#approval-and-change-control) and follow change control. Before each refreeze the implementer repeats the [self-review](implementation.md#construction-and-self-review) on changes and affected paths, updating remaining gaps. The fresh reviewer reassesses the whole candidate. Preserve the [four judgements](../verification/evidence.md#four-assessments) separately through handover; a test correction alone cannot close a product defect.

**Measure convergence.** Preserve each reached checkpoint in the [same coverage record](../verification/evidence.md#coverage-matrix), with product, suite and evidence identities. Compare with the preceding checkpoint and the initial baseline. Distinguish verified fixes, persistent defects, regressions of previously passing behaviour, newly discovered defects, newly demonstrated coverage and proof corrections. Keep untested and blocked items visible. Do not infer improvement from pass totals or classify a newly exposed defect as a regression without comparable earlier evidence.

**Final verification and early stop.** Any checkpoint review may serve as final if complete. On that same frozen build run the [full command](../verification/acceptance-and-release.md#review-and-repair-pass), repeat agreed checks and private challenges, reconcile findings and inspect evidence-only records without claiming reruns. Reuse traceable unchanged design assessments, never execution results from another build. A targeted recheck alone is insufficient. Stop early once all sign-off conditions hold; do not add a redundant review. A material finding during verification may use only a remaining authorized round, followed by verification on the new build. At the limit, or if blocked, give limited handover with unresolved risks, evidence gaps and recommended next steps. Ask the developer for direction before further work; never reset the count or grant sign-off for exhausted budget.

## Developer report of partial results

Before offering a demo, tell the developer **What remains unproved**, even after a green run. Separate confirmed defects, incomplete proof and agreed exclusions. Give consequences, IDs, evidence and next investigation. Report business (B), presentation (V), engineering (T), native and host regression results separately. Do not blend test counts into business success rates. Include the [checkpoint comparison](#repair-and-final-review) and reconcile earlier findings against this candidate. Separate model checks, storage, browser, simulated integration, interactive use, unattended exact-release execution and recovery. Identify substitutions, coaching, settings and target versus stand-in. Supply commands and the complete evidence matrix. Give the developer the current written design, its revision and review history, identifying any differences from the delivered build.

## Operator handover

Give the ordinary interactive launch and the isolated test command separately. Before sharing a walkthrough URL, [verify the actual instance](../verification/channels.md#ordinary-conversation), not a sibling process or a different build. Identify the effective route and any simulated business effects. If live verification is blocked, say so before offering any limited UI inspection; never hand over a scripted chat server as the application.

Separately document the revision, interface locator, registration, configuration, authority owners, service supervision, health checks and alert destinations. Cover stale claims, blocked pins, uncertain effects, safe reconciliation and escalation, storage and index changes, tested backup/restore, migration prerequisites, release sequence, smoke checks, stop conditions and rollback preserving immutable cases and work identities. State what remains untested. No credentials or deployment.
