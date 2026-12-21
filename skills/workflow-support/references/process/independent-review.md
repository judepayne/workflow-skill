# Independent review

**Two roles.** The implementer owns product code, repeatable host-native tests, expected results, controls, installed demonstrations and regressions. A fresh independent reviewer owns assurance: first use the installed product, then inspect its code and tests, challenge the results and decide what is established. Neither a successful command nor the implementer's self-review is independent assurance. No separate test writer, second comprehensive suite or permanent browser framework is required.

## Handoff

Use a fresh session for this checkpoint. Start with the agreed scope, user instructions, requirements and [journeys](../verification/acceptance-and-release.md#installed-journeys), not the construction record. If independence or authorised access is missing, disclose it before proceeding. See [arrangements](consultation.md#arrange-before-work).

## Browser first

Give the reviewer the supplied requirements, approved scope, risks, user instructions, authorized synthetic identities and frozen installed application. Before seeing the candidate in action, record expected business outcomes, refusals and controls for the walkthroughs and private challenges. Do not reveal implementation, test scripts, prior findings or builder results until after the first encounter. Keep genuinely new challenges private until exercised; disclose overlap and replace it or count it only as a rerun. Vary timing, authority, graph or dependency, not merely labels.

Use the real browser as the intended people. Cover agreed [journeys](../verification/acceptance-and-release.md#installed-journeys) and each mandatory interaction risk where feasible, including novel challenges. Follow work across distinct identities, confirmation, reload, return and recovery. Judge whether people can understand the task, changed values, consequence and actual outcome. Inspect [screen evidence](../verification/browser.md#browser-evidence), including fresh captures and keyboard, narrow, accessibility and motion behaviour. Use browser automation or disposable helpers adaptively; do not require particular selectors, request sequences or wording unless contractual. Never substitute direct calls for a claimed UI action.

Record evidence at checkpoints. If automation breaks, inspect the actual page. Reconcile a possibly submitted action by original receipt or authorized read before another attempt; never blindly replay. Preserve the interruption, isolate affected steps and continue unrelated work safely. Missing evidence is not a pass.

## Qualify the tests

**Then inspect code and tests.** Obtain the frozen diff, complete sources, baseline, predictions, coverage record, commands and raw observations. Check architectural ownership, authorization at execution and delivery, persistence and recovery, user-visible explanations, host integration, startup and regressions. Inspect the implementer's self-review against actual call paths. Trace preview → confirmation → commit → history → consumer. Challenge credible failures with focused independent probes on approved disposable data, not modifications to the candidate.

Use [evidence qualification](../verification/evidence.md#qualify-observations) for every applicable obligation. Reconcile the [coverage record](../verification/evidence.md#coverage-matrix) with the manifest, [native suites](../verification/conformance-inventory.md), [host regressions](../verification/host-regression.md) and checks outside the manifest, not just the successful test output. Check [interaction risks](../verification/evidence.md#interaction-checks) and follow the [principle index](../principles/index.md) to the specific rules implicated by the implementation. Only now inspect prior reports, repeat earlier challenges and compare like observations.

Return one prioritized report to the implementer under the [checkpoint rules](repair-and-handover.md#repair-and-final-review): requirement, expected versus observed, actor, build, reproduction, evidence locator, consequence and confidence. Distinguish observed failures, source-only findings and untested risks. Never turn a sample into blanket approval. Do not edit the candidate or write a replacement suite.
