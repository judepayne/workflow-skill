# Technical design and independent review

## Design before code

In IV, after consultation and before implementation, the implementer adds a concise technical design to the existing plan. Use host evidence, not hypothetical platform features. Describe how the design prevents wrong business results, not just what to build. Link existing analysis rather than repeating requirements or prescribing a file layout.

- **Ownership.** Trace a change from the browser and assistant to the authoritative operation, durable result and readers. Name the shared decisions, trusted inputs and enforcement points. Show where preview stops, how execution stays pinned and how each audience gets only permitted facts.
- **Failure boundaries.** For each distinct commitment or effect explain what must remain true, what changes together and what survives interruption. Trace one competing change and one interrupted effect through recovery, including what a returning user sees. Cover interactions across workers, parallel contributions, changing authority and delayed replies where applicable. Group operations only where the mechanism is the same.
- **Proof.** For each consequential risk name a plausible wrong outcome, the mechanism excluding it and a host observation that would expose it. Connect these to the [existing evidence plan](../verification/evidence.md#path-feasibility). Flag unresolved assumptions.

For example, “retry safely” is not a design. If a receiver accepts work but its reply is lost, identify the durable request, how recovery establishes acceptance before another send, who can reconcile it and what is shown while the answer is unknown.

## Challenge before approval

Use a fresh independent design reviewer under the [agreed limits](consultation.md#arrange-before-work). Agree a review limit before starting (default: one critique and one focused recheck, within approved time and cost). Supply the proposed design, requirements, developer decisions and approved read-only host evidence. No implementation, experiments, test writing or acceptance scoring. This reviewer is **not** the later [browser-first reviewer](independent-review.md#browser-first).

Trace the design against actual host contracts. Try to break its guarantees: vary one prerequisite between checks, interleave two legitimate actions, interrupt at an effect boundary and follow the result into another consumer. Choose the most consequential examples, including an interaction the implementer did not propose. Return a short disposition: ready or changes needed. For each material concern identify the sequence, wrong outcome, missing protection or evidence and what would resolve it. Distinguish preferences from blockers.

The implementer records the response and revised design in the plan. Have the design reviewer recheck affected guarantees. If blocked, stalled or at the limit with material concerns open, stop affected work and refer the unresolved decisions to the developer. Do not silently extend review or treat expiry as clearance. Obtain [developer approval](consultation.md#approval) on the resulting plan before V. If independent review is unavailable, pause and agree any explicitly limited scope; never claim that self-review qualifies. If implementation invalidates a material assumption, pause affected work. Revise the design, obtain renewed independent clearance under agreed limits and renew developer approval before resuming. Design review neither replaces installed assurance nor consumes a repair round.
