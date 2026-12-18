# Semantic validation

The input is a document and a collection of exact child contracts. Checking must be deterministic and effect-free: no publication, network lookup, model call, case repair or dispatch. Return validity and diagnostics identifying the offending field and reason. Keep unreadable input or unavailable tooling distinct from a rejected document. Missing authority to inspect a dependency is not evidence it does not exist.

## Structure and scope

1. Parse without rounding or coercion. Reject malformed JSON, ambiguous duplicate keys and unsupported precision. Apply the appropriate bundled Draft 2020-12 schema with date-time assertion. Only explicitly supplied properties count; names such as `constructor` do not inherit values. Reject unknown structural properties even in nested records. Report missing or extra properties at their own paths. Never execute text or retrieve a schema from a document-supplied location.
2. Treat the root and each branch as separate graphs. Enumerate all direct, outcome, guarded, fallback and completion edges. Resolve the start, every destination and loop entry locally. Each state needs a path to a local terminal. For every declared public outcome require a reachable root terminal. Branch and non-callable terminals have no outcome or returns. Callable terminals name a declared outcome and supply precisely its fields, with compatible types.
3. Collect writers across all scopes before checking reads. Data is shared; step identities are scoped. Include declared agent and external outputs, human saves and snapshots (strings), and only the child fields mapped for that specific outcome. Writers of the same binding must agree on type. Use literal flat names, not expressions. Integers can supply numbers, not conversely. Reject undeclared bindings even on optional reads. Local retry counters are integers. No automatic conversion between strings, numbers and Booleans.
4. Match each child to exactly one document by ID and positive version. Reject self-calls, ambiguous or missing pins, invalid children, children without outcomes and calls inside children, including in branches. Validate the child independently; do not merge its namespace into the caller. Match all required input names and types, reject extra inputs and optional sources for mandatory inputs. Cover every outcome and no others. Save only fields declared by that outcome.

## Steps and routing

- Compare three-component release bounds numerically, not lexically. Require ordered inclusive bounds. Check deadlines as positive elapsed durations (days of 24 hours, hours, minutes); a reminder offset is strictly positive and shorter than the deadline.
- Require unique field IDs, unique action events and a one-to-one match with outgoing events. Text fields bind strings. Required and saved submissions must name editable fields. Snapshot only read-only fields bound to data and never back to their source. No duplicate destination across saves and snapshots of one action. Apply the [mapping rules](mappings.md) before evaluating that action's routes.
- Check required event-start inputs, reject undeclared targets and duplicate external output destinations. Require mandatory string correlation for waits. Check live trigger contracts and grants separately under [external work](external.md).
- For a choice require one or more ordered tests and exactly one final fallback. A field test needs a compatible literal; exhaustion names a local loop. Check even the alternatives an author expects never to take. A guard is evaluated after candidate writes, not after entering the next step.
- Loop entries are unique within each graph. Retry and reset are mutually exclusive and target the declared entry. Reset requires a human action. Retry is only the last fallback after an exhaustion test for that loop. Remove human and retry edges: no cycle may remain. Separately, following all nonhuman edges **including retries** from each entry, every automatic edge returning to it must spend that loop's retry. Its exhaustion exit must not reach the entry without a human decision. Zero is a valid budget. A direct first visit does not itself spend a retry.

## Guaranteed availability

A required read needs a current value on **every** path to the read, including first entry, retries, all outcomes and fallbacks. Data begins absent. Optional start inputs and optional saves cannot guarantee a value. Omission preserves any existing value; never invent a default. Check forms, arguments, wait subjects and terminal returns at entry, and guards after that event’s writes.

A fresh child call, invocation or wait retires only values still owned by that step’s earlier result in its graph and branch. Independent rewrites survive; overwritten values never reappear.

Parallel reads must be valid in every interleaving that preserves each branch’s order. A sibling cannot rely on another lane acting first. A new write followed by retirement can erase an earlier sibling write. A guaranteed replacement before the join can make a post-join read safe without making an earlier concurrent read safe.

## Cases and transitions

Apply [case semantics](instance.md) against the exact pinned graph and trusted evidence. Validate the supplied before document even on refusals. Check history in order: start, state and branch continuity, unique visits, actor and offered evidence, exact child identity and results, tested guards through the first match, selected destination, counters before and after each retry or reset, and retained ledger records. Reconcile current positions, values, producers, deadlines and pins with the resulting history. Never borrow a history from a similar graph. Compare the entire resulting case and effects; rejected operations must not change either.
