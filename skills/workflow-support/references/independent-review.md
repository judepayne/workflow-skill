# Testing and independent review

**Two roles.** The implementer owns product code, repeatable host-native tests, expected results, controls, installed demonstrations and regressions. A fresh independent reviewer owns assurance: first use the installed product, then inspect its code and tests, challenge the results and decide what is established. Neither a successful command nor the implementer's self-review is independent assurance. No separate test writer, second comprehensive suite or permanent browser framework is required.

## Arrange before work

Agree roles, isolation, approved materials, tools, dependencies, disposable stores, effects, time and cost limits. Agree the [repair limit and stopping conditions](#repair-and-final-review), mandatory reruns and evidence-only checks. Prefer a fresh frontier coding agent with browser access and High reasoning where available, or a qualified independent person. Use a coordinator-provided session rather than launching duplicates. No credentials, private sessions, hidden reasoning, other assessments, further delegation, real effects, metered or external calls by default. Disclose prior exposure; if independence or required access is missing, report the limitation and arrange fresh coverage before sign-off.

## Coverage matrix

Use one host-owned coverage record keyed by [manifest](../assets/acceptance.json) assertion IDs and mandatory source references outside E. Include native fixtures, [installed journeys](acceptance-and-release.md#installed-journeys), safety and interaction risks, presentation, channels, live evidence and host regressions. For each record applicability, authority, stimulus, expected result, working control, observable boundary, owner and evidence method. Retain every required variant (including actor, failure point, order and channel). Name meaningful combinations explicitly, not an automatic cross product. Link shared observations only for matching actors, inputs, visits and boundaries. Track architectural alternatives, unavailable experiments and approved substitutes separately. Do not copy the specification into multiple inventories.

## Construction and self-review

Build tests with each capability. Derive expected values and refusals from the contract before exercising the implementation, never from its output. Use native deterministic tests for exact values, transitions, permissions, persistence, competing actions, failure windows, recovery, history and regressions. Include a novel interaction beyond the prescribed journeys and a discriminating contrast for each agreed interaction risk. Use real installed surfaces for integration, not just direct engine calls. Preserve initial failures and corrected results.

At the build gate inspect the diff against the [rule ownership plan](storage-and-operations.md#one-engine-many-consumers). Trace each consequential decision through all consumers. Look for duplicated rules, bypasses, stale evidence and mismatched identities. For each row below show where the invariant is enforced and point to the check or specific gap. Extend existing tests rather than building a second suite.

| Interaction | Contrast to prove |
|---|---|
| Preview, verification and execution | Same inputs and evidence, same route, values, counts and effects intended. Include automatic transitions and joins. Execute two parallel rounds; a maximum of one group visit must fail and two pass. Count actual entries independently of current positions. |
| Discovery, publication and access | Check a suspended sole reviewer, a child reviewer without child rights and an authorized counterpart. Contrast an available operation with impossible correlation. Recheck changing facts at use; unavailable is not verified. |
| Parallel work and confirmation | Reverse completion order, restart between contributions, compare frozen projections, private retries, unchanged sibling and parent, duplicate delivery, one join and fresh rework. Change a material downstream binding between proposal and confirmation. |
| History and execution | Match producers by operation and visit, not value. Swap equal-output run identities on a detached copy; reject it. Compare the actual consumer return, not a terminal label or stored proposal. |
| Recovery and persistence | Interrupt before and after a durable receipt and during recovery. Separate attempts, receiver effects and accepted transitions. Preserve known facts; distinguish missing acknowledgement from non-launch. |
| Navigation and authority | Exercise Back, delayed refresh, competing decisions, fresh work beside an old receipt and policy restoration. Verify case, branch, visit, evidence and action still agree; distinguish consent from receipt access. |
| Presentation and semantics | Follow every lane through a partially completed join on a phone. Compare actual paths, future common work, explanation and review values with the pinned case and [screen contract](screens.md), not just visibility or overflow. |

Freeze first product including new files, tests, fixtures, run settings, expectations and raw results with separate identities. Supply safe clean setup and user instructions separately from source, test internals, verdicts and known findings.

## Browser first

Give the reviewer the supplied requirements, approved scope, risks, user instructions, authorized synthetic identities and frozen installed application. Before seeing the candidate in action, record expected business outcomes, refusals and controls for the walkthroughs and private challenges. Do not reveal implementation, test scripts, prior findings or builder results until after the first encounter. Keep genuinely new challenges private until exercised; disclose overlap and replace it or count it only as a rerun. Vary timing, authority, graph or dependency, not merely labels.

Use the real browser as the intended people. Cover agreed [journeys](acceptance-and-release.md#installed-journeys) and each mandatory interaction risk where feasible, including novel challenges. Follow work across distinct identities, confirmation, reload, return and recovery. Judge whether people can understand the task, changed values, consequence and actual outcome. Inspect [screen evidence](screens.md#browser-evidence), including fresh captures and keyboard, narrow, accessibility and motion behaviour. Use browser automation or disposable helpers adaptively; do not require particular selectors, request sequences or wording unless contractual. Never substitute direct calls for a claimed UI action.

Record evidence at checkpoints. If automation breaks, inspect the actual page. Reconcile a possibly submitted action by original receipt or authorized read before another attempt; never blindly replay. Preserve the interruption, isolate affected steps and continue unrelated work safely. Missing evidence is not a pass.

## Qualify the tests

**Then inspect code and tests.** Obtain the frozen diff, complete sources, baseline, predictions, coverage record, commands and raw observations. Check architectural ownership, authorization at execution and delivery, persistence and recovery, user-visible explanations, host integration, startup and regressions. Inspect the implementer's self-review against actual call paths. Trace preview → confirmation → commit → history → consumer. Challenge credible failures with focused independent probes on approved disposable data, not modifications to the candidate.

For every required variant, including obligations outside E, keep **test adequacy** separate from **product result**:

- **Reached:** did the right actor and stimulus reach the intended boundary at the right time? A setup failure cannot establish a downstream result.
- **Discriminating:** would a plausible wrong value, identity, timing, cause or count be caught? Try detached counterexamples for each comparison mechanism and high-risk contrast. Refusals need otherwise working controls; vary one cause at a time.
- **Independent:** trace observations to authorized sources, including receiver records. Compare with prior expectations, not another rendering of the same answer. For A → B → C inspect what the caller received. Inspect captures, not their existence.
- **Attributable:** separate product discrepancy, test fault, missing authority, absent facility and unclear requirement. A sound comparison can expose a product failure. An unqualified test proves neither success nor failure by itself.

Return one prioritized report to the implementer: requirement, expected versus observed, actor, build, reproduction, evidence locator, consequence and confidence. Distinguish observed failures, source-only findings and untested risks. Never turn a sample into blanket approval.

## Repair and final review

**Two repair rounds maximum, not a target.** A round is one consolidated handback from review to the implementer for changes, ending with a newly frozen candidate. Count product and test corrections together, not per ticket. Development before the first freeze and read-only investigation are not repair rounds. A smaller approved budget takes precedence.

| Frozen checkpoint | Independent review | Next decision |
|---|---|---|
| Initial implementation | Walk through the installed product, inspect architecture and tests, qualify evidence and record the baseline. | If needed, send one prioritized report for repair 1. |
| After repair 1 | Check fixes, consequential changes and regressions; challenge with fresh variations. | If needed, consolidate outstanding and new findings for repair 2. |
| After repair 2 | Perform final verification and reconcile all findings. | Stop and report. No automatic third repair. |

At each checkpoint use a fresh reviewer session in the same role. Follow [browser first](#browser-first), then [code and test inspection](#qualify-the-tests). Reveal prior reports only after the first encounter; then explicitly reproduce earlier findings. Prioritize correctness, authority, recovery, required behaviour and the ability to make informed decisions. Record cosmetic preferences separately; do not spend a round on them or dismiss accessibility or disclosure failures as cosmetic.

- **Product:** reproduce confirmed issues, add focused regressions and repair without changing frozen expectations. Run the reproduction, affected checks and dependent journeys on fresh data. Widen checks when impact is uncertain.
- **Proof:** implementer corrects test defects separately against the same product. Preserve originals and version changes. Independently requalify changed checks and dependants. Compare old and new on the same product where safe; otherwise report broken comparability. Require developer agreement for expectation or scope changes. Never silently drop a variant.
- **Blocked:** name the missing decision, access, facility or observation and owner. Resume when it changes. New coverage is not a repair gain. Score repairs only against comparable, qualified baselines.

**Measure convergence.** Preserve each reached checkpoint in the [same coverage record](#coverage-matrix), with product, suite and evidence identities. Compare with the preceding checkpoint and the initial baseline. Distinguish verified fixes, persistent defects, regressions of previously passing behaviour, newly discovered defects, newly demonstrated coverage and proof corrections. Keep untested and blocked items visible. Do not infer improvement from pass totals or classify a newly exposed defect as a regression without comparable earlier evidence.

**Final verification and early stop.** Any checkpoint review may serve as final if complete. On that same frozen build run the [full command](acceptance-and-release.md#review-and-repair-pass), repeat agreed checks and private challenges, reconcile findings and inspect evidence-only records without claiming reruns. Reuse traceable unchanged design assessments, never execution results from another build. A targeted recheck alone is insufficient. Stop early once all sign-off conditions hold; do not add a redundant review. A material finding during verification may use only a remaining authorized round, followed by verification on the new build. At the limit, or if blocked, give limited handover with unresolved risks, evidence gaps and recommended next steps. Ask the developer for direction before further work; never reset the count or grant sign-off for exhausted budget.
