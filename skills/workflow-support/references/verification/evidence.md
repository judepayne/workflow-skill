# Evidence and interaction checks

## Coverage matrix

Apply [PR-30 evidence limits](../principles/PR-30.md).

Use one host-owned coverage record keyed by [manifest](../../assets/acceptance.json) group and assertion (for example B1.12, V2.03, T03.04) and mandatory source references outside the manifest. B names business walkthroughs, V presentation checks made along the way, T automated engineering controls. Titles and setup ranges are not additional scores. Include native fixtures, [installed journeys](acceptance-and-release.md#installed-journeys), safety and interaction risks, presentation, channels, live evidence and host regressions. For each record applicability, authority, stimulus, expected result, working control, observable boundary, owner and evidence method. Retain every required variant (including actor, failure point, order and channel). Name meaningful combinations explicitly, not an automatic cross product. Link shared observations only for matching actors, inputs, visits and boundaries. Track architectural alternatives, unavailable experiments and approved substitutes separately. Do not copy the specification into multiple inventories.

## Path feasibility

Before building, walk each B path on paper in the existing plan. Read the manifest’s setup, actions, numbered expectations, evidence and wrong result together. Add only the host-specific details: who can reach the state, how to pause or change it, which independent record predicts or witnesses each value, and what distinguishes the error. Agree unresolved permissions, costs and facilities before running. Do not expose builder results or the reviewer’s private challenges.

- **Reachability:** identify the first enforcing gate. If it blocks earlier, preserve the refusal and use an otherwise valid control with the prerequisite withdrawn just before the later gate. Never bypass a guard to manufacture coverage. Distinguish a proved architectural guarantee, an unavailable experiment, a missing implementation and an approved exclusion. Record any substitute separately.
- **Independence:** a witness must not derive the expected answer from the output being judged. For zero effects, prove the observer detects the corresponding positive effect. Separate allowed access, draft, transcript and audit persistence from prohibited business changes. Compare the same operation, actor and visit, not a convenient adjacent test.
- **Scope:** identify the required contrasts and where shared observations genuinely apply. If a host suite cannot expose a state in the installed application, arrange a focused installed variant or report the gap. For transient checks record the start, end, first display, held response release and any blind interval. One clean final view cannot prove continuity.

## Four assessments

Start from the approved requirements and applicable variants, not the tests that happen to exist. Reconcile the [manifest](../../assets/acceptance.json), [native suites](conformance-inventory.md), [installed journeys](acceptance-and-release.md#installed-journeys), [host regressions](host-regression.md) and mandatory checks outside the manifest, including [screens](browser.md) and [interactions](#interaction-checks). In the [same record](#coverage-matrix), distinguish four judgements for each obligation. Link shared evidence rather than duplicating rows.

| Assessment | What to establish |
|---|---|
| Implementation correctness | Does the actual path enforce the rule and produce the intended outcome? Cite the decision, observed result or contradiction. |
| Implementation completeness | Is every required path implemented and connected for its intended actors and channels, including refusals and recovery? Identify missing or unreachable behaviour. |
| Test quality | Would the check detect a plausible wrong result for the right reason? [Qualify the observations](#qualify-observations) and link the working and altered controls. |
| Test completeness | Which required variants have a check, which ran and which reached the intended boundary? Identify omitted, skipped, interrupted and unobserved variants separately. |

For example, if required recovery is absent, the implementation is incomplete. If recovery repeats an accepted operation, it is incorrect. Never testing an interruption after acceptance leaves a coverage gap. A check that accepts two launches instead of one is inadequate even if that run launched only once. Record all applicable findings. Missing proof alone leaves product behaviour unknown; code presence alone does not prove correctness.

## Interaction checks

Apply [PR-29 interactions](../principles/PR-29.md). These contrasts apply during construction and independent assessment. They are a minimum, not a closed list. For each consequential operation derive a combined test from the actual invariant at risk. Keep working and single-condition controls. Check both what must not happen and what must remain true after interruption, recovery or changed authority. Follow each requirement to its actual consumer. Keep an explicit gap where authority or facilities prevent observation.

| Interaction | Contrast to prove |
|---|---|
| Preview, verification and execution | Same inputs and evidence, same route, values, counts and effects intended. Include automatic transitions and joins. Execute two parallel rounds; a maximum of one group visit must fail and two pass. Count actual entries independently of current positions. |
| Discovery, publication and access | Check a suspended sole reviewer, a child reviewer without child rights and an authorized counterpart. Contrast an available operation with impossible correlation. Recheck changing facts at use; unavailable is not verified. |
| Parallel work and confirmation | Reverse completion order, restart between contributions, compare frozen projections, private retries, unchanged sibling and parent, duplicate delivery, one join and fresh rework. Change a material downstream binding between proposal and confirmation. |
| History and execution | Match producers by operation and visit, not value. Swap equal-output run identities on a detached copy; reject it. Compare the actual consumer return, not a terminal label or stored proposal. |
| Recovery and persistence | Interrupt before and after a durable receipt and during recovery. Separate attempts, receiver effects and accepted transitions. Preserve known facts; distinguish missing acknowledgement from non-launch. |
| Navigation and authority | Exercise Back, delayed refresh, competing decisions, fresh work beside an old receipt and policy restoration. Verify case, branch, visit, evidence and action still agree; distinguish consent from receipt access. |
| Presentation and semantics | Follow every lane through a partially completed join on a phone. Compare actual paths, future common work, explanation and review values with the pinned case and [screen contract](../requirements/screens.md), not just visibility or overflow. |

## Qualify observations

Apply [PR-28 discriminating checks](../principles/PR-28.md). Challenge the extraction and comparison stages separately. On detached copies retain an apparent success while changing one consequential fact: wrong executor, visit or value, missing or extra launch, unrelated event delivery, incorrect accessible actor or wrong caller result identity. Require the corresponding check to reject the substitution for that reason, not only a broken file digest. Keep genuine records as positive controls. Compare the accepted values, executor, release and original intent independently on recovery as well as ordinary completion. Also vary linked copies together to expose comparisons relying only on mutual agreement.

For every required variant, including obligations outside the manifest, keep **test adequacy** separate from **product result**:

- **Reached:** did the right actor and stimulus reach the intended boundary at the right time? A setup failure cannot establish a downstream result.
- **Discriminating:** would a plausible wrong value, identity, timing, cause or count be caught? Try detached counterexamples for each comparison mechanism and high-risk contrast. Refusals need otherwise working controls; vary one cause at a time.
- **Independent:** trace observations to authorized sources, including receiver records. Compare with prior expectations, not another rendering of the same answer. For A → B → C inspect what the caller received. Inspect captures, not their existence.
- **Attributable:** separate product discrepancy, test fault, missing authority, absent facility and unclear requirement. A sound comparison can expose a product failure. An unqualified test proves neither success nor failure by itself.
