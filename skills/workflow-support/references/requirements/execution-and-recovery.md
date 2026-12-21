# Dispatch and recovery

Register shared jobs once. Use [approved host facilities](optional-facilities.md), existing supervision, authenticated service operations and the [conditional commit](storage-and-operations.md#conditional-event-commit). Workers perform engine intents; they never choose business routes or inherit scheduler or reviewer privileges.

## Durable dispatch

Apply [PR-18 interruption and recovery](../principles/PR-18.md) and [PR-19 ownership at dispatch](../principles/PR-19.md). Before a nontransactional invocation, durably distinguish possible dispatch from proven non-launch. Once invocation can have occurred, neither an exception class, local rollback, missing receipt nor lease expiry establishes non-launch. Reclaim and operator recovery must respect that same boundary.

1. Commit an intent with the case change. Bind stable identity to case, visit, group, branch, attempt and operation. Save target, arguments, exact release where applicable, delegation and recovery context. Index pending work. Do not lock independent branches while waiting.
2. Claim conditionally with a bounded lease. Protect ownership from reservation, including general host controls. At dispatch recheck current ownership, pending visit, approved identity, operation and resource rights. Fence expired holders from initiating effects, saving receipts or advancing work. A lease check before a pause is insufficient: serialize handoff with dispatch or enforce fencing at the receiving boundary. Where an earlier send could still arrive, require receiver deduplication or equivalent protection before reissuing; otherwise preserve uncertainty.
3. Use the approved interface and original identifier. Persist the receipt or run identity before collecting completion. Match the outstanding visit, attempt and authorized producer; late or duplicate results cannot satisfy another visit. Apply verified results through the service, not direct case writes.
4. On interruption recover the original intent under explicit recovery authority. Prefer atomic local changes where possible; never assume a local transaction covers a provider. Distinguish the last durable fact from an inference:

| Evidence | Permitted next action |
|---|---|
| Proven non-launch or non-acceptance | Show the reason and original reference. Only authorized continuation under the original scope, identity and pin after fresh checks; restoration alone grants no recovery rights. |
| Authoritative receipt or result | Reconcile the original operation once. Verify its result separately from submission. |
| Outcome uncertain | Use authoritative lookup or guaranteed deduplication under the same identity within its guarantees. Otherwise retain the intent, record `outcome_unknown` where defined and visibly pause affected work for investigation. |

Timeout, lease expiry, a transport error or missing receipt cannot prove non-launch. Only the integration adapter retries external writes. No speculative replay, new identity, business fallback or spent business retry for uncertainty.

## Operational evidence

Apply [PR-21 outcome distinctions](../principles/PR-21.md) and [PR-22 operational status](../principles/PR-22.md).

At dispatch checks, queue/run changes, registration, monitoring, result validation, delivery and recovery, retain authorized operational evidence outside the business document. Bind it to the [status scope](storage-and-operations.md#operational-status), source, observation time and ordering, including through restart and refusals without a case revision. Define source-specific freshness and refresh limits. Record resolution or supersession. Where live activity cannot be substantiated, report that limitation rather than invent telemetry.

Classify exceptions at the source; persist a safe reason category and protected evidence reference, not raw exception text for display:

- **Blocked:** a verified prerequisite prevents progress, e.g. required release withdrawn, dispatch permission denied or event monitoring stopped. Distinguish unavailable from denied. Recheck on restoration.
- **Failed:** authoritative failure of the matched attempt, e.g. the confirmed run ended with unusable output. A rejected stray message proves nothing about the outstanding run.
- **Outcome unknown:** an effect may have happened but cannot be established. Preserve the original intent under [durable dispatch](#durable-dispatch). Monitoring loss alone is not an uncertain effect.

Map categories to short approved plain-language reasons under viewer policy. If only the condition is visible use “Details restricted.” If the cause is genuinely unknown say “Cause not established.” Never guess a cause from a timeout. Restrict diagnostics and recovery controls to authorized details.

## Shared execution

Apply [PR-09 failure isolation](../principles/PR-09.md). Observe [native constraints](host-integration.md#facility-boundaries) and [current prerequisites](storage-and-operations.md#capability-discovery) at each boundary. Isolate an invalid or blocked item before it can stall unrelated work, even within one topic. Record its disposition and affected scope. Preserve required ordering, original identities, accepted evidence and safe recovery. Recheck future delivery separately from reconciliation of already accepted results.

- **Agent:** launch only the persisted [engine pin](../../../workflow-core/references/model.md#case-invariants). Recheck approval, availability and access. Record initiator, triggering decision, represented user, executor, run, release, usage and cost links where authorized. Preserve raw and accepted results. Enforce promised transformations in the approved operation or versioned adapter, never infer them from field names or silently fix output. [Test the actual release](../verification/acceptance-and-release.md#check-the-real-operation-contract).
- **Child:** authorize start and result delivery independently. Recover by calling visit and check the recorded child, version, outcome and permitted typed fields. Follow [child freshness and recovery](../../../workflow-core/references/model.md#child-contracts-routes-and-retry-cycles), including after reset.
- **Invoke:** resolve the approved binding and effect. Dispatch directly without an agent. Bind the verified receipt to its intent; a ticket is not the eventual result.
- **Await:** persist the interest, frozen subject and entry boundary together. Arrange registration and catch-up without a gap under the [external window rules](../../../workflow-core/references/external.md#await). Retire on transition and reject stale delivery even if unregistration lags.
- **Event start:** persist a [separate activation](../../../workflow-core/references/external.md#start-on-an-event). Recheck the version, producer, start grant, mapping and resource scope at delivery. Disabling or replacing it leaves existing waits intact.
- **Consume:** use shared handlers, not a process per wait. Resolve start or resume by trusted registration, never payload-supplied case, actor or destination. Verify authority, contract, occurrence, freshness and scope. Commit the consumer key, evidence and effect atomically or through recoverable idempotency before acknowledgement. Recover prior receipts after crashes. Give invalid deliveries a safe disposition rather than looping. Keep eligible consumers independent.

## Human notifications

Apply [PR-33 established facts](../principles/PR-33.md). Retain unresolved mandatory destinations independently of the currently eligible audience. Withhold unauthorised sends without losing the blocker or recovery path. Close each obligation only by receipt or authorised disposition, including explicit retirement of obsolete work.

Use durable dispatch for assignments, reminders and escalations. Key each delivery by visit, purpose, scheduled time and destination. Query engine schedules across root and branches. Recheck pending attempt, time, dispatch authority and current eligible audience separately. Default to one delivery per approved shared destination, or per explicitly approved recipient. Respect preferences. Minimize content; reauthorize when links open.

Retire obsolete deliveries and account for irrevocable in-flight sends. Record receipt, failure or uncertainty per destination. Optional failure cannot undo a decision; mandatory failure stays visible until every required delivery is reconciled. Escalate only as configured. Delivery, dismissal and expiry neither reassign nor advance a case, grant access or constitute business evidence.

## Supervision

Monitor heartbeat, oldest pending work, subscription lag, failed deliveries, stale claims, withdrawn pins and uncertainty. Separate waiting from intervention. Restrict diagnostics to operators and use existing alerting.
