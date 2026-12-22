# Comprehensive technical design and independent review

## Write the host design

In Stage V the implementer writes a **comprehensive design for implementing the functionality and software architecture in the target host**. The installation plan says how work will proceed. This separate document explains how the finished system will work. It is the primary engineering reference for construction and repair, subordinate to the requirements and approved scope. Resolve conflicts rather than silently changing either.

Save it in the agreed durable workspace, outside the unchanged baseline. Give it a stable location and identifiable revision. Record the host revision, supplied skill versions, approved scope and links to the plan and supporting host evidence. Keep it readable without the conversation. After a context reset or handoff, reopen the current design and check its approval and assumptions against the checkout before resuming. Do not put secrets or private user records in it.

## What the design must explain

Start from the [requirements](../../SKILL.md#choose-the-next-reading-by-role-and-task), not just the acceptance examples. Account for every functional area, including the normal path. Connect each related set of obligations to concrete host mechanisms, responsible components and verification. Cite existing contracts and distinguish them from proposed changes. Explain consequential choices using the applicable [principles](../principles/index.md). Mark justified non-applicability, approved deferrals and unresolved dependencies explicitly. References can replace repetition, not missing decisions.

- **Architecture.** Show how the host realises both [one engine, many consumers](../requirements/storage-and-operations.md#one-engine-many-consumers) and [one service, unchanged chat, dedicated Workflows UI](../requirements/storage-and-operations.md#one-service-unchanged-chat-dedicated-workflows-ui). Trace the actual entry points, existing facilities, new responsibilities, dependencies and interfaces. Identify who owns each shared rule, which facts are trusted and where each permission is enforced.
- **Functionality and state.** Follow discovery, authoring, validation, simulation, publication, activation, start, review, correction, completion and history. Explain data structures, identities, pins, storage changes, transitions, returned values and evidence. Include parallel contributions, child workflows and applicable scheduled, event and worker paths. Show where preview stops and how a confirmed action is revalidated and committed.
- **People and channels.** Map the approved screen compositions, accessible routes, actor-specific views and operational status to their sources. Explain ordinary chat routing, assistant tools, channel modes, private forms and exact confirmation. Trace what different users can see and do when context, access or work changes.
- **Integrity and recovery.** Group operations that share a mechanism. For each distinct commitment or effect explain what must remain true, what changes atomically and what survives interruption. Trace competing changes and interrupted effects across consumers. For example, if a receiver accepts work but its reply is lost, identify the durable request, how recovery establishes acceptance before another send, who can reconcile it and what the user sees meanwhile.
- **Verification.** Connect the mechanisms to the [existing proof plan](../verification/evidence.md#path-feasibility), including native tests, installed journeys, independent observations and regressions. For consequential risks explain what prevents a plausible wrong result and how a check would expose it. Do not duplicate the coverage record.

Use the host’s documentation conventions. A reviewer should be able to follow a requirement through the proposed system without guessing an interface, decision owner or failure outcome. No particular file layout, class structure or page count is required.

## Independent design review

Use a fresh reviewer under the [agreed limits](consultation.md#arrange-before-work) (default: one critique and one focused recheck within approved time and cost). Provide the exact design revision, requirements, plan, decisions and approved read-only host evidence. No implementation, experiments, test writing or acceptance scoring. This reviewer is not the later [browser-first reviewer](independent-review.md#browser-first).

Report two judgements separately:

1. **Completeness.** Work from the original requirements and both architectural prescriptions back to the design. Identify missing capabilities, decisions, integration paths or verification arrangements. Check exclusions against actual approvals.
2. **Correctness.** Trace the proposed design against host contracts. Challenge a normal journey, vary a prerequisite between checks, interleave legitimate actions and interrupt an effect. Follow the consequences into another consumer. Include an interaction the implementer did not propose.

For each material finding cite the obligation, missing or incorrect decision, likely consequence and clearance condition. Separate preferences from blockers. Give a ready or changes-needed disposition for the reviewed revision.

## Approval and change control

Record findings and dispositions with the design. Preserve reviewed revisions. Resolve material findings and obtain independent clearance of the resulting revision on both judgements, then explicit developer approval of that revision before Stage VI. Record its location, revision and decisions in the plan. If review stalls, is unavailable or reaches its limit with issues open, stop and refer to the developer. Do not silently extend review, substitute self-review or claim clearance for a limited handover.

Keep the design current during construction and repair. Record local refinements without reopening unrelated decisions. If a material assumption, interface, guarantee or scope changes, pause affected work, revise the design, obtain renewed independent clearance under agreed limits and renew developer approval before resuming. Design review never replaces installed assurance or resets the repair budget.
