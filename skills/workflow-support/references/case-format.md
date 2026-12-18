# Portable conformance cases

The primary suite covers agent, form, parallel, child-call, guard, retry and evidence behaviour. The supplemental [revision suite](../assets/revision-conformance-cases.json) covers business revision, correction and fresh evidence after retry using the same conventions, not another document format. See the [conformance inventory](conformance-inventory.md) for local, native and real-execution coverage and the [revision walkthrough](../../workflow-core/references/revision-example.md). Execution semantics live in [the core model](../../workflow-core/references/model.md).

`../assets/conformance-cases.json` contains data, not an engine. Hosts adapt operations to their native validators/handlers; error names below are test labels, not prescribed production HTTP responses. No test grants real authority or defines retention, delegation, escalation recipients, or recovery evidence policy.

## Documents and patches

Read the test collections from [support assets](../assets/). Across all collections, bare `*.template.json` and `*.instance.json` filenames identify examples in [workflow-core assets](../../workflow-core/assets/), not files beside the collection. Resolve them against the supplied core package, even when installed separately. Preserve the filenames and JSON unchanged. `fixtures` maps aliases to those documents. Every test starts with fresh deep copies. `template` and `instance` name aliases. `template_patch` / `instance_patch` are RFC 6902 JSON Patches applied before a test. No patch means the fixture unchanged. References never fetch network content.

`validation` entries have `operation` (`validate_template` or `validate_instance`), `layer` (`schema` or `semantic`), and `expected.valid`. A schema test runs structure validation only. A semantic test first requires schema success, then checks references and model invariants against its workflow. Negative entries give an error `code` and JSON Pointer `path`; a host may map native diagnostic names to these labels and report additional diagnostics. A valid case must satisfy both validators. Unknown structural fields fail validation.

## Transition sequences

Each `transitions` entry has a workflow, an initial case and ordered `steps`. A step operates on the case record resulting from the previous step. `request` is untrusted. `context` is simulated trusted host evidence, fixed by the test adapter (never copied from request fields):

- `at`: UTC decision time; `actor`: verified identity.
- `authorization`: `allow`, `deny`, or `unavailable`, for this action/resource. Only allow permits mutation.
- Human steps include `entitlements` and `review`: `{state, token, values}` plus `branch` for a branch review. `values` are the displayed read-only values and the original values of all editable prefilled fields captured for that exact offered attempt, not a fresh read of current case data. These are trusted harness facts, not fields submitted by a client. Bind the specific immutable offer to its authenticated viewer and attempt. For action `snapshot`, test mapped writes from `review.values` using the [focused vectors](conformance-inventory.md#snapshot-supplement).
- Agent completion includes `agent_run`, `resolved_skill_version`, and `outstanding`: `{state, token}` plus `branch` for a branch attempt. These represent a matching durable run record supplied by the host adapter, not a new case field. Unless explicitly overridden, the pinned release is still approved and launchable.
- `agent_entry`, when present, supplies registry releases with approval and availability facts for a newly visited agent step. Resolve and persist its pin as part of entry, before any dispatch. Branch pin keys are `parallel_state.branch.local_state`. This suite does not require an agent launch as a side effect of accepting a human event.

Human request fields: `event`, `fields`, and either root `expected_revision`, or `branch` plus `expected_attempt`. Agent requests use `outputs` instead of `fields`. Root freshness uses the case revision. Branch freshness uses only that branch's attempt; do not reject an untouched Finance tab because Legal increased the top-level revision. Every accepted external event increments the top-level revision by exactly one. The affected branch's next local state gets that new revision as its integer attempt, including a local terminal state. Sibling attempts remain unchanged. At parallel entry all branches get the resulting revision. Keep all branches, including rejected contributions, until the all-complete join. The join is part of the final branch event's atomic write, not a second external event or revision increment. Remove `branches` on join. A caller cannot submit the parallel operator's synthetic `completed` event to bypass unfinished work.

`expected.instance` is the **complete** resulting document: compare the actual result by deep JSON equality (object key order irrelevant). Unchanged sibling states, pins, inputs, evidence, identity and scheduling are asserted, not merely ignored. `expected.unchanged: true` requires complete equality with the pre-step document, including revision/history/data/scheduling/pins/branches. Rejected or duplicate requests never append history. Every expected result is fully determined without a real clock, actor lookup, agent, or database.

Human history is `{at,event,from,actor,reviewed,submitted}`, with `branch` and consumed `attempt` for a branch decision. `from` is the local state in a branch. `submitted` contains accepted writable submitted values, including a rejection reason; it is not a client-supplied identity. `reviewed` preserves displayed values for that attempt. Agent history records the matched run ID and exact pinned release. The final branch history record carries [join evidence](../../workflow-core/references/instance.md#join-evidence); tests require no invented join actor or separate history entry.

Run both orders for unanimous and split decisions. `evaluate` is the entry checkpoint before the automatic parent decision runs. Verify the next route separately: unanimous approval → `reviews_complete`, otherwise → `revise`. In a real concurrent-write test, race these requests at the storage boundary and retry only the internal compare-and-swap against the latest case; retain each request's branch token. The two serial orders here specify the permitted linearizations. The final case record must contain both decisions and one join, never a lost result or two revisions for one decision.

## Skill selection and dispatch gates

`skill_resolution` entries are pure selection inputs: selector, registry releases, and an optional existing pin. When unpinned, select the numerically latest matching approved release before checking availability. Reuse an existing pin, never upgrade it; missing, unavailable or withdrawn pins block execution. `expected.version` is the selected exact release when selection succeeds. A selected but unavailable release includes both the version to pin and `expected.error` with `launch: false`; do not fall back. Persist a newly selected pin before launch; these vectors do not simulate an external launch.

`dispatch_checks` entries model host boundary facts and assert whether to dispatch, retry, or await reconciliation. `context` facts are simulated, not a production authorization protocol or recovery policy. Unknown external outcomes retain the original durable operation identifier and must not trigger a blind retry. The recovery evidence required to authorize a new attempt remains intentionally unspecified. These cases do not assert that a portable fixture can prove a real host consulted its authorization or integration registry.


## Child, guard and retry vectors

[conformance-cases.json](../assets/conformance-cases.json) includes the child, guard and retry scenarios. `fixtures`, aliases, fresh deep copies and RFC 6902 precondition patches have the meanings above. `child` identifies the exact local child contract; `child_patch` mutates a fresh copy for contract-negative tests. `template_patch` and `instance_patch` are scenario preconditions, not legal runtime operations. Error codes and paths label the required diagnostic category; native errors may be mapped to them.

Guard variants use distinct immutable pins: `parent` is `review_client_name@1`, `inline` is `review_client_name_inline@1`, `zero_parent` is `review_client_name_zero@1`, and `zero_inline` is `review_client_name_inline_zero@1`. The zero aliases resolve to [named](../../workflow-core/assets/review-client-name.zero.template.json) and [inline](../../workflow-core/assets/review-client-name.inline-zero.template.json) zero-budget workflows; they do not patch the published parent's retry limit. Case patches supply histories and child ledgers belonging to that exact variant. Exhausted cases include both retries in the current cycle; zero-budget histories contain no retries, even in earlier cycles. Inline histories record outcome routing on child acceptance, with no named-decision state visits.

`validation` declares `operation`, `layer` and `expected.valid`. Schema negatives must fail structural checks; semantic negatives must first pass the schema. Supply the named child document for workflow checks. Run semantic cases against native validators.

`transitions` consists of ordered steps. Each step has `operation`, untrusted `request`, simulated trusted `context` and `expected`. `expected.instance` is the **complete resulting document**, not a subset: deep-compare every key, including retained history, unchanged sibling visits and counters. `expected.unchanged: true` plus `error` requires full pre/post equality. Optional `effects` asserts observable counts/identifiers; `blocked` asserts a work blocker. Context belongs to the test adapter, never to client requests. Test identities are not real credentials.

Operations describe adapter entry points, not prescribed host API names:

| Operation | Adapter action |
|---|---|
| `submit_review` | Invoke the shared human submission handler using the trusted review snapshot, actor and permission result. |
| `accept_agent` | Match a trusted outstanding run/visit/release, validate exact typed outputs, apply declared mappings and route atomically; a request cannot establish execution. |
| `accept_child` | Verify identity, outcome and exact returned values against the durable child record or [independent completion evidence](conformance-inventory.md#evidence-supplement). The request and an identity-only confirmation cannot establish the result. |
| `evaluate_decision` | Run one internal decision visit. Only trusted internal context may invoke it. |
| `recover_child_start` | Recover the already-recorded intended start with the supplied deduplication/recovery facts. No new business transition is implied. |
| `submit_event` | Exercise rejection of a caller-fabricated internal event. |

Vectors expose child acceptance and named decision as separate recorded transitions; an adapter may settle both in one host operation while retaining both history records and their revision changes. Intermediate decision snapshots are valid pending internal work. Restart storage receipts do not change the business revision. The complete snapshots specify the observable result rather than a storage transaction count.

`boundaries` supplies host facts and expected observable results for publication/discovery, preview effects, access and dispatch. A host adapter must actually observe the effects or denials to pass these cases. Static inspection of these vectors does not execute those operations. Unspecified recovery evidence and cross-case cancellation are intentionally outside this contract.

Check schemas, unique IDs, unambiguous fixture aliases, patch applicability, exact workflow pins, history state/route references and evidence, retained child ledgers, historical old/new loop bounds and counter continuity, current state consistency, evidence retention and branch isolation. Check the actual patched before and complete after documents, including the unchanged before document on refusal. Validate all bundled workflow examples using only their exact local contracts. These fixture checks do not certify execution. Native integrations must run the vectors against independent handlers, including storage races and interruption points. Repeat guard vectors with inline outcome routing and compare destinations and budgets; execute the parallel all-success join and both final-approval linearizations as specified by the parallel review vectors.
