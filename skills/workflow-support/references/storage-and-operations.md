# Storage and shared operations

Use the approved authorization map and host conventions. Enforce each operation on the server for the verified actor, represented user, channel, action and resource. Unknown authority fails closed. Revisit unexpected gaps with the developer rather than inventing privileges.

## One engine, many consumers

Implement [workflow semantics](../../workflow-core/references/model.md) once, in a deterministic component independent of host I/O. This is a responsibility boundary, not a required file layout, API or separate service.

- **Engine:** given a definition, case or start inputs, proposed event and explicit facts (time, identities, releases, evidence), return a refusal or the proposed case, decision evidence and intended effects. Share definitions and evaluators across validation, inspection, transitions and explanations. No database, clock reads, model calls, dispatch or permission grants inside the engine.
- **Host service:** authenticate, authorize, supply trusted facts and filter results for each audience. Preview and confirmation use the same computation as execution without committing or dispatching. Label sample facts; stop at unknowns. At commit recheck authority and freshness, recompute and require fresh confirmation for material changes. Persist atomically, then let workers perform authorized intents.
- **Consumers:** web, chat, maps and workers use service results. Format and translate, but never recompute routes, remaining retries, returns or consequences. Explain history from recorded decisions, not today’s rules.

Prove the engine in isolation. With fixed facts, compare preview, confirmation and committed business values, route, budget and intents. Check zero preview effects and independently verify actual delivery. Agreement between consumers does not prove the business result.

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
2. Ask the engine for the complete candidate using the original verified offer and actual entry time. Commit last completion and join together.
3. Validate before and after. Commit by stored revision with append-only evidence, schedules, counters, pins and durable intents or equivalent recoverable derivation. On conflict reread and recheck the original request before recomputing. Never repeat an external effect. Refusal leaves the entire case unchanged.

Race same-attempt and independent submissions at the storage boundary. Inject commit failure: no partial case, lost sibling, orphan intent or duplicate join. Check repeated starts, duplicate publication, filtered lists and unavailable authorization. See [worker recovery](web-and-workers.md).
