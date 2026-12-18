# Portable case representation

Use [instance.schema.json](../assets/instance.schema.json) with date-time assertion and the exact pinned workflow version. This is one portable representation of the [model](model.md), not a prescribed database layout. Hosts may normalize storage but must preserve the same observable evidence and results. The schema checks structure, not legal transitions, permissions, child existence or receipt authenticity.

## Snapshot fields

Every case contains identity, revision, immutable input, data, scheduling where applicable, history and skill pins, together with the following visit and result records:

| Field | Representation |
|---|---|
| `visit` | Nonempty host-issued entry identifier for the current root state. Distinct from the revision and child ID. |
| `loops` | Local loop name → `{cycle, retries_used}`. Present even when empty. Check names and limits against the local graph. |
| `child_calls` | Durable ledger keyed by parent calling visit. Each record has `state`, `visit`, exact `template`, mapped `input`, stable intended-start `operation`, and `status`. A known child has `child`; a confirmed result has `result`. |
| `current_results` | Calling step → accepted public result `{visit, child, template, outcome, values}`. Absence means no current result for that step. Never store private child notes here. |
| `data_provenance` | Data key → `{step, visit}` identifying its producer. Root step paths are local IDs; parallel producers use `parallel.branch.step`. |
| `parallel_visit` | Required by semantic validation while a parallel group is active; omitted otherwise. |

Each branch stores its frozen `input`, private `data` and `data_provenance`, `visit`, `loops`, `child_calls`, `current_results`, `attempt`, state and scheduling. They belong to the enclosing `parallel_visit`. Verify input against the authorized projection at entry, not later parent values. Root `data` and `data_provenance` never contain branch writes. Keep completed branches intact until join.

## Join evidence

On the history entry that completes a group, append `{group, visit, results}` to `joins`. `group` is the parent step ID, `visit` its unique `parallel_visit`, and `results` maps each branch ID to exactly its declared [outputs](model.md#independent-parallel-work), including empty maps. Archive frozen inputs, local ledgers and producing visits under equivalent access controls before clearing `branches` and `parallel_visit`. A host may use durable evidence references. Do not expose private data in a result or projection.

Omit `joins` on other events. An opening or immediately following group may finish on entry: record all joins in execution order on the same triggering event, including `started` if applicable. No invented actor or extra revision. Validate every join against its own visit, terminal contributions and exact successor. Reject missing, partial, premature, duplicate or substituted results. A `joined` read resolves only the latest completed visit of that group, never an earlier visit during re-entry. A following named decision records its own tested guards and route.

## Child evidence

`status` is `intended`, `dispatched`, `completed`, `accepted` or `outcome_unknown`. An intended start may not yet have a child ID. Dispatched calls require one. Completed/accepted calls require matching child and result records. Unknown means reconciliation is required, not a business failure. A durable record can move directly from intended to completed if receipt recovery establishes the original child; these are storage stages, not additional business transitions or revision increments. Restarting dispatch does not change the parent visit, operation, child, loop budget or history.

Only accepted results are current. On a fresh calling visit remove that step's prior `current_results` entry and data whose provenance still points to its prior result, retaining the original result in the ledger and history. Keep independent later writes in the same scope. An outcome that omits a previous field cannot expose an old value to a guard, form or terminal return. Explicitly carried feedback remains separate.

## External evidence

For an active [invocation or wait](external.md), use the root or branch `visit` to resolve the host’s durable intent or interest, including the enclosing parallel visit. `outcome_unknown` may reference an uncertain invocation, not an ordinary pending wait. Keep subscription handles, credentials and delivery leases outside the case. On acceptance use `history.operation` as the stable evidence reference, `event: completed`, `from`, `visit`, projected `values` and the usual branch and route evidence. Record output `data_provenance`. For an automatic start, `started` carries `operation` referencing the trigger and accepted event. Preserve exact contract, scope, authority, receipt or occurrence identity in that trusted record. No extra revision for delivery attempts or acknowledgements. A portable snapshot alone is not sufficient to rebuild a listener or authorize replay.

## Semantic and transition checks

The schema deliberately cannot establish these checks; native validators and handlers must:

- Match the exact workflow version, graph, branch keys, current states, loop declarations, data declarations, primitive types and provenance. Forbid extra loop records and counters above the declared maximum.
- In portable records revision equals history length, counting `started` once. Every active child-call visit requires a corresponding durable intent. Check bound retry inputs against the counter when the call was created, before any result route spends a retry. Link `result_visit` to the actual accepted producer in scope (the same visit for inline child routing), not merely any result with equal values.
- Match a ledger key to its visit and the recorded step, workflow version and input contract. Match results to the recorded child and public outcome fields exactly; no arbitrary result can become current.
- Check active visit and branch attempt independently. A root revision change does not invalidate an untouched sibling review. Reject all-terminal snapshots that have not atomically joined.
- Validate history evidence and append-only transitions. Require `started` first and check history against the trusted revision and visits. Reject reused entry identities, duplicate decisions, actor substitutions, missing required returns and contradictions between recorded routes, counters and resulting states. Check each against its own visit and pinned graph, including after reload; validation must never repair the supplied evidence. Keep any final local route distinct from the join and subsequent parent decision. Each accepted transition atomically saves mappings, scheduling, evidence, route, loop changes and revision. Internal child-start receipts are not fabricated business transitions.
- For an action `snapshot`, the copied value must equal the named `reviewed` field, never a `submitted` value. Its `data_provenance` points to the person step and consumed visit, not to the original agent. Later writes replace current values, not recorded offers.
- Record human `reviewed`, `submitted`, actor and time, plus `reviewed_visit` where relevant. Child evidence records calling `visit`, child, exact workflow version, outcome and returned `values`. Route evidence records the pinned workflow version, evaluated `tested` guards in order and `selected_route`; loop changes record `loop`, old/new cycle and counts. Never evaluate later rules against old evidence.

[Case fixtures](../assets/review-client-name.instance.json), [reset](../assets/review-client-name.reset.instance.json), [fresh result](../assets/review-client-name.fresh.instance.json) and [parallel call](../assets/parallel-child.instance.json) are complete documents, unlike the abbreviated appendix projections. Fixture identities are synthetic and establish no real authority.
