# Independent review

**Two roles.** The implementer owns product code, repeatable host-native tests, expected results, controls, installed demonstrations and regressions. A fresh independent reviewer owns assurance: first use the installed product, then inspect its code and tests, challenge the results and decide what is established. Neither a successful command nor the implementer's self-review is independent assurance. No separate test writer, second comprehensive suite or permanent browser framework is required.

## Handoff

Use a fresh session for this checkpoint. Start with the agreed scope, user instructions, requirements and [journeys](../verification/acceptance-and-release.md#installed-journeys), not the construction record. If independence or authorised access is missing, disclose it before proceeding. See [arrangements](consultation.md#arrange-before-work).

## Browser first

Give the reviewer the supplied requirements, approved scope, risks, user instructions, authorized synthetic identities and frozen installed application. Before seeing the candidate in action, record expected business outcomes, refusals and controls for the walkthroughs and private challenges. Do not reveal implementation, test scripts, prior findings or builder results until after the first encounter. Keep genuinely new challenges private until exercised; disclose overlap and replace it or count it only as a rerun. Vary timing, authority, graph or dependency, not merely labels.

Use the real browser as the intended people. Cover agreed [journeys](../verification/acceptance-and-release.md#installed-journeys) and each mandatory interaction risk where feasible, including novel challenges. Follow work across distinct identities, confirmation, reload, return and recovery. Perform the [business readability check](../verification/browser.md#browser-evidence) before consulting technical details. Record how you distinguished similar cases and understood the task, changed values, consequence and actual outcome. Inspect [screen evidence](../verification/browser.md#browser-evidence), including fresh captures and keyboard, narrow, accessibility and motion behaviour. Use browser automation or disposable helpers adaptively; do not require particular selectors, request sequences or wording unless contractual. Never substitute direct calls for a claimed UI action.

Before seeing builder evidence, independently [compare fresh captures side by side](../verification/browser.md#visual-fidelity) with the supplied designs at each checkpoint. Record your own visual verdict and material differences even if every action works. After source release trace recurring discrepancies to the shared presentation logic and check any claimed exception against the developer’s actual agreement.

Record evidence at checkpoints. If automation breaks, inspect the actual page. Reconcile a possibly submitted action by original receipt or authorized read before another attempt; never blindly replay. Preserve the interruption, isolate affected steps and continue unrelated work safely. Missing evidence is not a pass.

## Qualify the tests

**Then inspect code and tests.** Obtain the frozen diff, complete sources, baseline, predictions, coverage record, commands and raw observations. Check architectural ownership, authorization at execution and delivery, persistence and recovery, user-visible explanations, host integration, startup and regressions. Inspect the implementer's self-review against actual call paths. Trace preview → confirmation → commit → history → consumer. Challenge credible failures with focused independent probes on approved disposable data, not modifications to the candidate.

Independently make the [four assessments](../verification/evidence.md#four-assessments) at every checkpoint. Check **implementation correctness** against observed outcomes and **implementation completeness** against the agreed requirements, including features absent from the diff or omitted from the implementer’s record. Follow relevant [principles](../principles/index.md) through actual consumers.

For **test quality**, choose your own [detached counterexamples](../verification/evidence.md#qualify-observations), not just the implementer’s alterations. For **test completeness**, trace required variants through the collected checks to raw observations. Challenge unsupported exclusions and record missing paths even when every collected test passes. Reconcile findings in the same coverage record without overwriting the implementer’s evidence. Now inspect prior reports, repeat earlier challenges and compare like observations.

Return one prioritized report to the implementer under the [checkpoint rules](repair-and-handover.md#repair-and-final-review): requirement, expected versus observed, actor, build, reproduction, evidence locator, consequence and confidence. Summarise all four judgements separately, distinguishing observed failures, source-only findings and untested risks. Never turn a sample into blanket approval. Do not edit the candidate or write a replacement suite.
