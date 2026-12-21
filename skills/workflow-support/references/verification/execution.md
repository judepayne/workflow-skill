# Execution and storage checks

## Prove the integration

Compare [supervision](../requirements/execution-and-recovery.md#supervision) and per-visit status with actual receiver and delivery evidence. Apply [PR-09 isolation](../principles/PR-09.md) and [PR-22 status](../principles/PR-22.md).

Exercise each approved path from Workflows through normal development startup and restart. Keep synthetic registrations and identities out of normal deployments. Compare independent invocation, receiver and accepted transition counts.

- Check [PR-18 recovery](../principles/PR-18.md), [PR-19 ownership](../principles/PR-19.md) and [PR-21 technical outcomes](../principles/PR-21.md). Race claims and revoke dispatch rights. Raise the same exception before invocation and after receiver acceptance but before local acknowledgement. Include timeout and restart across lease expiry. Check operator recovery and automatic reclaim against independent call records, not just simulated missing-receipt flags. Check denial before startup and during execution, late and malformed results, one authorized recovery and unresolved uncertainty. A missing target is not permission denial. Interrupt child start and completion separately; compare with uninterrupted execution, then reset and reject old reviews and results.
- Keep recipients eligible while withdrawing alert dispatch authority. Test recipient loss separately, then combine a mandatory delivery failure with recipient withdrawal during recovery. Check no forbidden send, continued operator visibility, restoration and reconciliation without redelivering to successful siblings. Check unrelated work, one native alert per destination, opening without effect, duplicate suppression, restoration, obsolete links and controlled reminders.
- Invoke a synchronous operation, then submit two requests. Complete in reverse order, one before registration. Restart and redeliver. Verify correct correlation, no repeat submission and no model matching events.
- Deliver independent occurrences before and after entry. Prove publication alone starts nothing, activation starts once per qualifying occurrence, and disablement stops new starts without breaking waits. Include unauthorized and repeated delivery. Where supported, connect these paths through human review; record unsupported legs separately.

## Delivery isolation and status

Apply [PR-07 native contracts](../principles/PR-07.md). At the [native boundary](../requirements/host-integration.md#facility-boundaries), exercise distinct business values near actual host constraints. Verify lossless delivery or early refusal without effects. With a controlled failing item alongside valid work on the same channel, reverse order, interrupt and restart. Check that unrelated work completes once, required ordering survives and the affected case does not report healthy monitoring merely because polls continue. Verify authorised reasons against the actual fault, then restoration without duplicate effects. If invalid intake is impossible, demonstrate that guarantee and use another reachable delivery fault.

## Concurrent commits

Apply [PR-17 atomicity](../principles/PR-17.md) and [PR-20 independent contributions](../principles/PR-20.md). Race same-attempt and independent submissions at the storage boundary. Inject commit failure: no partial case, lost sibling, orphan intent or duplicate join. Check repeated starts, duplicate publication, filtered lists and unavailable authorization. See [worker recovery](../requirements/execution-and-recovery.md).
