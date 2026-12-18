# Testing interactions

A passing feature in isolation does not prove the same behaviour when another feature changes the timing, data or authority. Keep three bodies of evidence distinct. Use ordinary installed handlers and approved synthetic effects only. A new scenario is a definition and test, not new product code for that workflow.

## Choose by risk

In II inventory supported features and transitions between them. List plausible interactions, including those not selected. Prioritize irreversible effects, stale consent, concurrent writes, lost acknowledgements, identity changes, nested or reused scopes and combinations touched by a repair. Include higher-order interactions when a pair alone would hide the fault. Do not enumerate a Cartesian product. Agree scope, mandatory risks, isolated effects and omissions before implementation. An unavailable integration is a gap, not a passing simulation.

## Three layers

1. **Prescribed (E).** Run the [manifest](../assets/acceptance.json) and [conformance suites](conformance-inventory.md), including the four supplied composition cases, unchanged. Map IDs to risks; repeating one with different labels is not generated coverage.
2. **Builder-generated (C).** In V design an additional scenario for each selected risk not fully challenged by E. Include at least one genuinely new combination where features can interact. Vary the graph, dependency or interleaving, not just the data. Retain definitions, controls and any reproducible generation inputs in the host test suite. Review A checks whether the tests would detect a wrong result. Run them with the ordinary VI entry point on fresh data.
3. **Independent (I).** Give Review B the supported capabilities, contract, agreed risks and safety limits first. Before consulting C scenarios or their results, record independent hypotheses, expected outcomes and fresh combinations. Then compare with E and C, replace overlaps and exercise the retained challenges on the final candidate in isolation. Include a materially different challenge for each mandatory risk where possible. If prior exposure, limits or lack of independence prevent this, record the limitation, never relabel a rerun or self-review as fresh proof.

## Exercise each generated scenario

- Derive expected values and effect counts before execution from the business contract, not the implementation or a screenshot. Include a working control and a contrasting case changing one relevant condition. Exercise both meaningful orders, including a change between offer and commit. Explain inapplicable dimensions.
- At each material boundary compare intermediate and final states, visits, actors, authority, exact values and provenance against independently obtained records. Check the permitted map, form, confirmation, receipt and status against actual routes and receiver effects. Check that restricted viewers cannot see the evidence.
- Restart at a vulnerable boundary. Inject a controlled refusal or interruption and exercise recovery. Distinguish non-launch from lost acknowledgement. Compare invocation, effect and accepted-transition counts separately. No speculative repeat of real or uncertain work.

## Coverage matrix

Keep one row per variant, plus explicit rows for unexercised risks. Use stable IDs distinct from E and R. Link rather than duplicate the assertion evidence.

| ID / layer | Capabilities and risk | Variant, order and checkpoint | Expected control and contrast | Actual result and evidence | Disposition |
|---|---|---|---|---|---|
| C-… / builder | What can change and why it matters | Actors, schedule, restart or fault | Intermediate → terminal; effect counts | Build, test locator, observations, receiver and UI evidence | Verdict, gap or exclusion reason, next check |

Report **passed / failed / partial / blocked / not run / agreed exclusion** separately by layer. Never use a total to offset a failure, omission or missing independent check. Preserve the original failing case, promote reproduced findings to permanent regressions and retain independent challenges for recheck. Revisit affected combinations after repairs, repeat A on changed proof, VI on the new build and B on the repaired behaviour plus a fresh variation. Hand over the matrix and any residual risk before offering a demo.
