# Direct operations, waits and event starts

Use with the [model](model.md) and [inspection workflow](../assets/inspection.template.json). These declarations are optional. A host that cannot implement one must identify the unsupported path, never ignore it. No application registry, notification channel, connector protocol, broker or listener implementation is part of the format.

## Contract and mapping

`source`, `operation`, `event` and `contract` are literal catalogue keys. `contract` identifies an exact immutable contract, not “latest”. A `match` is the triple `{source, event, contract}`. The host resolves these keys within the authorized environment and scope. Neither case data nor an incoming message can choose a service, caller, destination or route.

Before publication check the actual operation kind, effect, argument names, types, optionality, result fields, event subject semantics and input projections against that contract. Recheck availability, authority and scope at execution. A changed contract needs new validation, never substitution. Local graph checks alone cannot establish these facts.

Use the existing flat input bindings and output declarations. The host validates the source record and projects only approved fields. Each declared output is required, typed and saved once; no extra projected outputs, duplicate targets, missing or coerced values. An empty output map permits a confirmed effect with no returned fields. Apply the whole candidate before evaluating `on.completed`, with existing guard, retry, history, provenance and join rules. Both operators are automatic, including in branches. On re-entry retire that step’s prior writes still owned by its earlier visit, as for child results. Never use a stale ticket to satisfy a new request.

## Invoke

One operator covers both **native** tools (provided by the host) and **connector** tools (provided through an integration). The host catalogue resolves the exact `(source, operation, contract)` to one approved binding and source kind. These are not tool names to search for at runtime. Use distinct source keys for distinct providers, even for identical operations. Pin the resolved kind and binding identity in host publication evidence; reject ambiguity, disappearance or substitution, never fall back across sources. No new workflow field, reserved prefix or transport is required.

A native call uses the host's approved deterministic interface with no model turn. Chat visibility, agent authorization and human approval do not grant service authority. Enforce scope, resource, operation and current execution grants at the point of use. Where the operation requires approval, the host must independently verify trusted evidence for the exact subject revision and effect, not an input claiming approval. Bind it to the original intent; reconciliation is not fresh consent. Neither validation nor preview dispatches a read or write step.

`operator: invoke` binds `source`, `operation`, `contract`, `effect` (`read` or `write`), `inputs`, `outputs` and `on.completed`. Effect is a claim to check, not a grant. Persist the resolved intent, inputs, authority and stable operation identity for the exact case, step, visit and branch before calling. Only a trusted matching receipt can complete it. No skill pin, model, submitted completion or arbitrary script.

For a synchronous operation accept its declared result. In the [native publication example](../assets/native-publication.template.json) the host reads one immutable notice revision, a skill advises, a person decides and only a verified write receipt establishes publication. A rejected review never dispatches the write. For asynchronous submission accept only its defined acknowledgement, typically a unique ticket. If a final result is needed, follow with an explicit wait. A receipt for submission cannot stand for a favourable decision. Model expected negative business results as typed data and guards. Denial, invalid output, technical failure or uncertainty never selects a business route. Reconcile the original operation; only the integration may safely retry it. A deliberate new business attempt uses a new visit and identity.

## Await

`operator: await` binds `match`, `subject`, `window`, `outputs` and `on.completed`. Freeze the required nonblank string subject from a declared `input` or definitely available `data` binding at entry. Do not recompute from mutable case data. Persist an interest bound to this visit, branch and authorized resource scope. Neither a listener nor an agent needs to run per case.

- `from_entry`: accept only facts from the durable entry boundary onward, including arrivals during registration. A previous event about the same object does not count. Use a trusted ordering boundary or equivalent host guarantee, not a sender’s clock.
- `correlated`: include earlier completion for this unique request identity, even before entry. Require evidence tying the subject to that occurrence, never just a reusable customer or document ID. Refuse ambiguous or reused correlation. If catch-up or authoritative lookup cannot cover the gap, this wait is unsupported.

Verify the producer, contract, event identity, scope, frozen subject, window and live visit before accepting one qualifying event. A change hint requires reading the authoritative fact. Persist evidence and retire the wait with the conditional transition. Wrong, stale, malformed, unauthorized and duplicate deliveries cannot change the case or consume retry budget. An expired subscription, missing fact or monitoring failure does not establish a negative result. Report blocked observation separately from normal waiting. No implicit timeout route.

## Start on an event

Optional root `start_event` declares `match` and `inputs` (start input name → approved flat event field name). Cover every required input; omit an absent optional field, reject undeclared inputs or wrong types. Event starts enter the same `start_state` as other authorized starts. A child call never enables a trigger.

Publication, enabling starts, disabling starts and starting one case are separate operations. Activation is host state outside the workflow: bind exact publication, scope, service authority, trusted start boundary and stable trigger identity. No historical backfill by default. Recheck authorization and activation on delivery. Deduplicate by logical trigger, authorized scope, source and stable event occurrence, not a transient delivery ID. Keep the deduplication identity across restart and reactivation; never create another case on redelivery. Reject conflicting content under one identity. Prevent overlapping replacement activations or require an explicit independent business purpose. Disablement stops new starts, not pending waits. Check for event feedback cycles across cases; bounded local loops alone cannot bound them.

For both paths commit the consumer key, evidence and case effect together or with equivalent recoverable idempotency **before** acknowledgement. A crash after commit must recover the same case or transition. For a parallel wait, an unrelated sibling’s progress is not revocation; a changed enclosing visit is. An event may serve independent eligible interests, not a blanket update of all matching text. Keep transport retries distinct from workflow retries.

The [projection rules and examples](mappings.md#external-projections) check candidate values, not dispatch, trusted evidence or authorization. See [case representation](instance.md) for the evidence boundary.
