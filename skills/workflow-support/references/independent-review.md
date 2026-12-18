# Separate implementation, acceptance tests and final review

Use three distinct people or agent sessions. The **implementer** owns product code, unit tests, [native conformance](conformance-inventory.md), [host regressions](host-regression.md) and the common command. The **test writer** owns executable business acceptance tests. The **final reviewer** challenges both. Neither author signs off their own work.

## Arrange before work

Agree roles, tools, allowed effects, time and cost limits, dependencies, isolated workspaces and disposable stores with the developer. Specify mandatory independent reruns and evidence-only checks. Prefer fresh capable coding agents, Medium or higher, High for final review where available. A qualified human or coordinator-provided session can fill either independent role. Request coordinator deliverables rather than launching duplicates. Supply only approved material, not credentials, prior conversations, private reasoning or other assessments. No further delegation, real effects, metered or external calls by default.

## V · Test writer

1. **Design before seeing the solution.** After approval, supply the unchanged host, host instructions, skills, agreed interfaces, business requirements, exclusions and synthetic test limits. Work alongside implementation if isolated. Before access to candidate code, tests, outputs or findings, record a versioned plan for every [E assertion](../assets/acceptance.json) and [C interaction](compositional-testing.md#three-layers): actor, stimulus, expected result or refusal, controls and independent observation point. Resolve ambiguous requirements with the developer, not by watching the product.
2. **Implement the tests.** Now connect them to installed interfaces in a separate checkout. Change only acceptance tests and fixtures. Adapt selectors and setup, not expected behavior. Record contract discrepancies; require explicit agreement for changed expectations and retain the original. Deliver runnable tests, matrix and reproduction instructions for integration without rewriting by the implementer.
3. **Prove the business result.** If a reviewer rejects A and B then approves C, check the consumer actually receives C. Neither `finished` nor the engine’s predicted return proves it. Use the [acceptance procedure](acceptance-and-release.md#review-and-repair-pass). Keep expectations independent of product helpers.

## VI · Final reviewer

1. With only the pre-solution materials, freeze initial [I challenges](compositional-testing.md#three-layers) and expected results against the known E suite.
2. Reveal only C scenario descriptions, not tests, results or implementation. Record overlaps and freeze replacements before candidate access. Unreplaced overlaps count as reruns, not fresh coverage.
3. Now provide frozen source including new files, tests, build identity, baseline, commands and evidence. Inspect without editing the candidate.

- **Test quality:** for every E, C and regression check, trace stimulus → installed path → independent observation. Would the comparison fail for the wrong value, actor, timing, refusal cause or effect count? Try safe counterexamples. Check omissions and isolation.
- **Implementation:** trace a decision through preview, confirmation, commit and history. Look for competing rule implementations. Run fresh challenges and agreed reruns, compare regressions to baseline and reconcile confirmations with durable records and receiver effects. For agreed evidence-only checks inspect original build-linked records; do not claim reruns.

Give separate verdicts for proof quality and product behavior. Report per ID expected versus observed, locator, reproduction, impact and limitations. Distinguish incomplete proof from a reproduced defect.

## Repairs and limits

Send failures to the responsible author. Preserve reproductions, repeat VI on the repaired build and independently recheck changed proof and behavior. Resolve disputes by evidence. If independence is compromised, declined or unavailable, disclose it and use documented self-review for limited handover. Missing required work, interruption or silence is not approval.
