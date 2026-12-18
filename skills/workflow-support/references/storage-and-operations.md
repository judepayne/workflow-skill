# Storage and shared operations

Use the approved authorization map and host conventions. Enforce each operation on the server for the verified actor, represented user, channel, action and resource. Unknown authority fails closed. Revisit unexpected gaps with the developer rather than inventing privileges.

## Store

Use [core case semantics](../../workflow-core/references/instance.md) and [native validation](validation-procedure.md). Keep host receipts, delegation, protected offers and recovery metadata separate. Use repeatable migrations, unique case and operation IDs, and immutable unique `(id, version)` publications. Preserve referenced releases and test existing case resumption. Check query plans for authorized lists, outstanding work, expiring claims and scheduled visits including branches.

## Expose one service

Use the host’s registry or approved equivalent. Document real inputs, outputs, authority, errors and retry guarantees. Chat, pages and jobs use these operations, never raw storage. Each row requires its own permission, not necessarily a separate endpoint.

| Operation | Server obligation |
|---|---|
| Discover | Search visible publications by ID and supported descriptions. Disambiguate names and versions. Document ordering, pagination and incomplete results. Filter counts and errors too. |
| Read source | Return the exact authorized publication with content identity. A child contract, example or case cannot substitute. Distinguish missing access, unavailable read and technical failure without disclosing hidden resources. |
| Draft and validate | Keep revisions private. Recover or transfer the exact draft through an approved surface. Report changed bases, precise errors, unavailable capabilities and denied dependency discovery separately. |
| Preview | Draw readable blocked drafts with safe remedies. Simulate only known paths using authorized samples; no case, dispatch or alert. |
| Publish | Require [confirmation](channels.md) of exact base, content and version. Revalidate dependencies, entitlements, selectors, deployed operation contracts and resource scope. Reject duplicate versions and silent rebases. Return immutable readback; do not start. |
| Start | Check selected publication, typed inputs, resources and pins. Create one revision-1 case with entry schedules and work intents per confirmed request. |
| Activate, invoke, consume | Use [shared execution](optional-facilities.md#shared-execution). Discovery and publication grant neither activation nor runtime permission. |
| List, inspect, open | Filter queries, history and evidence per caller. Compute current eligibility using the [monitor](case-monitor.md); reading neither reserves nor decides work. |
| Apply event | Require eligible reviewer and trusted offer, matched run or trusted delivery. Commit as below. |
| Child contract and execution | Expose only the exact authorized public contract. Separately check parent and child permissions. Persist start intent; only the verified child, version, visit and typed outcome can complete it. |
| Reconcile | Require explicit recovery authority, agreed evidence and an audited decision for the affected operation. Unknown outcome remains unknown. |

## Conditional event commit

1. Read the pinned workflow and prior case. Check current authority and trusted evidence. Match root revision or group visit, branch, local visit and attempt. Sibling progress alone cannot invalidate a valid offer.
2. Derive the complete candidate using [core transitions](../../workflow-core/references/model.md). Take snapshots from the original verified offer. Keep branch data private; compare final contributions with their declared exports. Last completion and join are one write. Start subsequent scheduled work from actual entry time.
3. Validate before and after. Commit by stored revision with append-only evidence, schedules, counters, pins and durable intents or equivalent recoverable derivation. On conflict reread and recheck the original request before recomputing. Never repeat an external effect. Refusal leaves the entire case unchanged.

Race same-attempt and independent submissions at the storage boundary. Inject commit failure: no partial case, lost sibling, orphan intent or duplicate join. Check repeated starts, duplicate publication, filtered lists and unavailable authorization. See [worker recovery](web-and-workers.md).
