# Authenticated pages and recoverable workers

Register shared routes and jobs once. Reuse host authentication, scheduling, supervision and delivery. All consumers use the [same engine and service](storage-and-operations.md#one-engine-many-consumers) under the agreed authorization map. Block unresolved operations.

## Renderer and submission handler

- Authorize case read before rendering and decision rights before offering actions. Use [native controls](review-renderer.md), escape displayed text and apply host request protections. An overdue review remains actionable; the first valid decision closes it for everyone eligible.
- Store the exact offered values, including editable defaults, bound to viewer, case, state, visit, branch and freshness token. Distinguish multiple presentations of one attempt. Never substitute the latest render or client assertions.
- Accept only the event, editable fields, root revision or branch and attempt, and host request/offer tokens. Recheck [channel policy](channels.md), identity, entitlement and resource permission. Use the [conditional commit](storage-and-operations.md#conditional-event-commit). On conflict require a fresh authorized view; never transfer consent to a later attempt.

## Operation guarantees

The approved operation or versioned adapter owns promised business transformations. The engine checks declared types and mappings. Preserve provider and accepted-result provenance and [test the actual release](acceptance-and-release.md#check-the-real-operation-contract). Never infer a transformation from a field name or silently repair a receipt.

## Durable dispatch

1. Persist each intent with its target, exact release where applicable, trusted delegation, recovery context and stable identity scoped to case, visit, group, branch, attempt and operation. Include scheduled time and kind for alerts. Index pending work; waiting in one branch must not lock the case.
2. Claim conditionally with a bounded lease. Fence expired claimants from recording results or advancing work. Immediately before dispatch verify the visit is still pending and the approved execution identity retains operation and resource rights. Never inherit scheduler or reviewer privileges.
3. Use the approved interface and original identifier. Persist the receipt or run ID before collecting completion. Submit verified results through the service, not direct case writes. Late or duplicate results cannot complete another visit.
4. After interruption recover by lookup or guaranteed deduplication under the same identifier. A timeout, expired lease or apparent launch failure does not establish non-launch. Only proven non-acceptance permits a fresh dispatch under approved retry policy. The adapter alone retries external writes within provider guarantees.

If uncertain, retain the original intent, record `outcome_unknown` where defined and pause affected work for authorized reconciliation. Require agreed evidence. Uncertainty is not a business outcome, fallback or spent business retry. Independent work may continue; the engine joins only completed contributions.

## Execution boundaries

- **Agent.** Launch only the engine-selected, persisted pin. Check current approval, launchability and access; never substitute a newer release, helper or direct model call. Match the outstanding run, visit, attempt and release. Retain the run and release in history and distinguish initiator, triggering decision, represented user and executor. Link authorized usage, timing and costs where available.
- **Child.** Check separate child authority. Recover the same child start and completion by calling visit; deliberate re-entry needs a new child. Verify exact recorded child, version, outcome and fields against trusted evidence. Deliver only permitted public results once. Starting alone does not advance the parent.
- **External work.** Follow [shared execution](optional-facilities.md#shared-execution) for calls, waits and automatic starts. Prove recovery before and after commit. Acknowledgement is not a decision.
- **Reminders.** Query engine-produced schedules for active root and branch visits. Recheck time, attempt and destination before sending. Retire obsolete work; account for irrevocable in-flight delivery. Use [human notifications](optional-facilities.md#human-notifications), one delivery per scheduled reminder to the approved shared destination by default. Use safe links for restricted content. Escalate only as configured. Record receipt, failure or uncertainty; delivery never advances a case.

## Recovery and checks

Monitor heartbeat, oldest pending work, expired claims, blocked pins, uncertain outcomes and delivery failures. Distinguish normal waiting from intervention. Restrict diagnostics to authorized operators and use existing alerting.

For each operation identify the last durable fact before each possible interruption and the next permitted action. Prefer a single atomic commit for local changes where possible. Never assume that commit covers a separate provider. Demonstrate these distinctions through installed controls:

- **Reserved vs launched:** protect ownership before the first worker action, including general host controls. Contrast proven non-launch with an accepted request whose reply was lost. Race authorized recovery on the original intent; fence late results from the expired owner. A missing target is not evidence of permission denial.
- **Dispatch vs receipt:** keep the audience eligible while withdrawing alert dispatch authority, then restore it. Check unrelated work, retirement of obsolete alerts and one delivery per eligible pending destination or a visible blocker. Test recipient loss separately. Optional failure must not undo a decision; required failure stays visible until every required delivery is reconciled.

With isolated providers, race claims, revoke dispatch rights, test distinct identities and inject crashes after acceptance but before receipt for launches and deliveries. Exercise malformed and late results, obsolete reminders and branch-local uncertainty. Interrupt child work after start and again after completion. Compare with uninterrupted execution: one child, one acceptance, one resulting review and unchanged counters. Repeat after human reset; refuse old reviews and results.
