# Two independent review gates

Independent means outside the implementing session with a fresh context. Prefer separate reviewers for the two gates. Recommend a frontier or near-frontier reasoning model comparable to the builder, Medium or higher where available, preferably High for acceptance. A different model is optional. The developer chooses the mechanism and limits.

Use an approved isolated reviewer tool, a supported fresh coding-agent session, or hand the brief to a developer for a separate session or qualified human review. No specific harness is required. Verify scope, data access and cost controls before launching. Do not share credentials, private sessions, reasoning history, hidden evaluations, other reviewers’ conclusions or authority to delegate. Send only approved materials. If a coordinator supplies reviews, stop at each gate and request its report; never spawn duplicate reviewers. If independence is unavailable or declined, perform a structured self-review, label it **not independent** and report a limited handover, not full sign-off.

## Common brief

Provide the approved scope and exclusions, synthetic test permissions, supplied contract and assertions, host instructions, regression plan, baseline, candidate identity and source (including new files), test commands, evidence location and limits. Give each reviewer a separate allowlist of synthetic effects, environments, spend and time limits (no metered or external calls by default). Distinguish mandatory independent reruns from pre-agreed evidence-only checks. For the latter inspect authorized original records and their build linkage, never claim an independent rerun. Missing required reruns or inadequate evidence preclude full sign-off. Include the applicable role below. Reviewers must not modify the candidate, weaken tests, access other workspaces, run real effects or incur unapproved costs. Use separate disposable storage and only approved dependencies. Report per-ID verdict, evidence including test locator and reproduction, expected vs observed, impact, blocked checks and limits. Distinguish observed defects from risks. A reviewer may be wrong: reconcile disputes with evidence, not a vote.

## A. Test quality — after V, before relying on VI

Independently derive what would prove each assertion and R check. Inspect the actual test and available runs. Trace stimulus → installed path → observable readback → expected result. Would the test fail if the named behaviour were wrong? Check right actor, timing, value, prior state, denial cause, negative and positive controls, isolation and evidence freshness. A mocked boundary cannot prove that boundary. Challenge representative weak checks with safe counterexamples. Identify missing, partial, vacuous or incorrectly excluded coverage. Distinguish adequate test design from execution still due in VI. Require verification of the final run before sign-off.

## B. Implementation — after VI, before VII

Review the final build without the first reviewer's conclusions. Inspect the agreement, actual implementation and final evidence. Independently rerun applicable checks, verify the original assertions against this build and compare full regression results to baseline. Devise distinct variations outside the supplied examples, especially changes in timing, actors, version, restarts and combinations of features. Compare what a human sees and confirms with durable effects. Report remaining defects even if every supplied test passes. Identify every part not independently verified.

## Disposition

An incomplete review, interruption or silence is not approval. Send concrete findings to the builder. Return to V to repair and add regressions, then recheck A for changed proof or scope, repeat VI on the new build and reverify B. Reuse unaffected test-design findings only with explicit traceability; execution evidence must match the final build. Never accept your own repairs as independent verification. If access, budget or a policy decision prevents completion, preserve failures and hand over the remaining blockers. Reviews do not authorize deployment.
