# Independent acceptance and review

Use three distinct people or agent sessions. Separate **driving the installed application** from **deciding whether its behaviour is correct**. Neither author signs off their work.

## Three layers

| Role | Owns |
|---|---|
| Implementer | Product, native checks, [host regressions](host-regression.md), reusable drivers for prescribed E journeys, raw observations and common command. |
| Independent test writer | E predictions, executable comparisons, independent readbacks and controls; design and execution of additional C interactions. |
| Fresh reviewer | Independent I challenges, test qualification, implementation review and final verdicts. |

Choose consequential combinations rather than every permutation. In II agree risks, omissions and safe effects. For C add a case per selected gap in E, including a novel interaction. The reviewer challenges each mandatory risk where feasible; disclose prior exposure and gaps. Change the graph, timing or dependency, not just labels. Prioritize lost acknowledgements, scope reuse, authority changes and repairs.

Compare working controls and contrasts at intermediate and final steps. Separate calls, receiver effects and accepted transitions. For parallel work reverse order and restart between contributions. Check frozen projections, unchanged parent and sibling, duplicates, identical results, a single join and fresh rework.

## Coverage matrix

Seed the host matrix from [manifest](../assets/acceptance.json) assertion IDs, not copied prose. Expand each required combination of channel, actor, order and failure point. One row per variant or omitted risk: requirement reference and layer, stimulus, applicability and authority, planned demonstration, independent observation and owner. Distinguish unconditional requirements, conditional facilities and agreed architectural alternatives. Record unavailable experiments separately from substitute evidence. Include mandatory checks outside E by source section, not extra E passes. Keep blind material separate until its gate, then link predictions, actual evidence, qualification, product verdict or gap and build and suite identities. Report new coverage separately from test corrections and product repairs.

## Arrange before work

Agree roles, isolation, approved materials, tools, dependencies, disposable stores, effects, time and cost limits. Name mandatory reruns and evidence-only checks. Prefer fresh capable coding agents, Medium or higher, High for review where available. Qualified people or coordinator-provided sessions can fill the roles. Request coordinator deliverables rather than launching duplicates. No credentials, private sessions, hidden reasoning, other assessments, further delegation, real effects, metered or external calls by default.

## Design before candidate access

Supply only the unchanged host, project guidance, skills, approved scope, [interfaces and observations](host-assessment.md#agree-what-can-be-proved), risks and exclusions. Work in isolation alongside implementation.

1. **Writer:** freeze versioned predictions for each [E assertion](../assets/acceptance.json), required variant and selected C interaction: actor, stimulus, expected outcome or refusal, working control and independent observation. Resolve ambiguities with the developer, not by watching the product. Prepare synthetic inputs, comparisons, evidence checks and independent receivers now, without waiting for the build.
2. **Reviewer:** independently freeze I challenges and expectations against E. Reveal only C scenario descriptions, not predictions, tests or results. Record overlaps and freeze replacements. Unreplaced overlaps are reruns, not fresh coverage. Keep I private until exercised.
3. **Implementer:** demonstrate the approved behaviour through installed interfaces. Keep journey setup and actions reusable, separate from comparisons. Preserve raw observations, not just pass flags. Do not request the writer's predictions or challenges to guide implementation.

## Connect once

Freeze the first product including new files. Identify the accompanying journey drivers separately so a test fix cannot change the product under review. Give the writer a separate copy and setup instructions, not builder verdicts as expected results. The writer owns the executable acceptance tests and may change only their tests and fixtures. Reuse an installed journey where sound; independently control stimuli, inspect actual requests and read authoritative results. Add a separate probe where the driver hides or preselects the answer. Never rely solely on builder summaries, product predictions or test adapters that implement business behaviour.

For example, drive rejection of A and B then approval of C once. Independently read what the consumer received and compare with the predicted C. A terminal label, the stored proposal and the engine’s predicted return are not that observation.

Integrate the writer's tests unchanged. Run the agreed checks for diagnosis, without scoring repairs. Keep deferred live checks open, not simulated. Give the reviewer frozen source, test sources, predictions, [coverage matrix](#coverage-matrix), baseline, commands and build-linked evidence. The reviewer may run isolated probes, never edit the candidate.

## Qualify the tests

Before scoring repairs, the reviewer checks every required variant, including regressions and obligations outside E. Keep **test adequacy** separate from **product result**.

- **Reached:** did the right actor and input reach the named installed boundary at the intended time? A setup failure cannot establish a downstream result.
- **Discriminating:** would the comparison detect a plausible wrong value, actor, timing, cause or count? Try detached counterexamples for each comparison mechanism and high-risk contrast. A refusal needs an otherwise working control: changing the visit while varying authority proves neither cause in isolation.
- **Independent:** trace actual observations to the authorized source, including receiver effects. Compare to frozen predictions, not another rendering of the same answer. Inspect visual and interaction evidence against the specification, not just presence of a capture.
- **Attributable:** distinguish a product discrepancy from a faulty test, absent facility, missing permission or ambiguous requirement. Reproduce disputed findings. Missing proof is neither a pass nor by itself a product failure.

A qualified test may **pass or fail**. A correctly observed refusal of a required operation can fail that requirement while leaving later checks blocked. Mark unqualified comparisons and unexercised paths explicitly; retain all IDs and gaps. Never require a green product to qualify a test or count an unqualified result as product progress.

Return test defects to their owners for correction against the same product. Independently recheck them. Qualify previously blocked checks when reachable, recording first coverage rather than a repair gain. Freeze the executable suite (drivers, fixtures, controls, comparisons, aggregation and run settings) separately from the product and predictions. Record identities and baseline results for that combination. Preserve the original run. Unresolved required coverage blocks sign-off, not work on independently established defects.

## Repair and final review

- **Product defect:** the implementer reproduces, adds a native regression and repairs the product without editing frozen tests. Run the reproduction, affected checks and dependent journeys on fresh data. The reviewer checks affected behaviour and a fresh variation. Widen checks when impact is uncertain. Intermediate runs are not release evidence.
- **Proof change:** recall the writer only for reviewer-confirmed test defects or missing proof. The owning author corrects the affected component separately. Version changes, preserve old results and independently requalify changed checks and dependants. Compare old and new suites on the same product where safe; otherwise mark the break in comparability. Establish a new baseline before claiming repair gains. Expectation or scope changes require explicit developer agreement. Never silently drop variants.
- **Blocked:** identify the missing decision, access, facility or observation and its owner. Resume when that prerequisite changes. Do not repeatedly rewrite tests for the same blocker.

On the final frozen candidate run the [full command](acceptance-and-release.md#review-and-repair-pass). Independently rerun agreed checks and I challenges, reconcile earlier findings and inspect evidence-only records without claiming reruns. Trace preview → confirmation → commit → history and actual effects. Check competing rule implementations, permission changes, startup and regressions. Reuse unchanged design assessments only with traceable identities, never execution results from another candidate.

Report per-ID expected and observed results, locator, reproduction, impact and limits. Separate proof quality, product behaviour, host regression and live evidence. New findings reopen the affected work and require final verification again. Compromised independence, interruption or missing required proof permits limited handover only.
