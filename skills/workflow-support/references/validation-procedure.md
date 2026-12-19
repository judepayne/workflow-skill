# Implementing workflow validation

Use the host's approved tools. The [workflow and case contract](../../workflow-core/SKILL.md) defines validity. Load its two Draft 2020-12 schemas locally with RFC 3339 date-time assertion or equivalent checks. Apply the [semantic rules](../../workflow-core/references/semantic-validation.md) after structural validation. Keep both deterministic and effect-free. An unavailable child contract is not a reason to substitute a different version.

## Checking guaranteed availability

One implementation is a fixed-point analysis of possible current producers. Scope each producer by graph, branch and step. Include a distinct possibility of absence. An empty set of paths is not a known value.

1. Begin at the root with all data absent. Required start inputs are available; optional inputs never guarantee a required read. Follow every feasible graph edge conservatively, including every outcome and fallback. At a merge take the union of producer possibilities from reachable predecessors, retaining absence. Include the original entry on back-edges. Iterate until no set changes, not for an arbitrary number of visits.
2. On fresh entry to a child call, invocation or wait, replace only possibilities still owned by that step's earlier result with absence. Keep independently rewritten values. Never restore an overwritten value. Check forms, required arguments, wait subjects and terminal returns at entry. A required read fails if absence remains possible on any incoming path.
3. On each outgoing event replace producers only for that event's guaranteed writes: declared successful outputs, mapped child outcome fields, snapshots and required saves. Optional saves add the possible new writer without dropping previous possibilities. Check guards on this candidate, then enter the destination. An optional argument may be omitted, not supplied with an invented default.
4. Check each [branch](../../workflow-core/references/model.md#independent-parallel-work) once as its own graph with projected inputs and empty data. Check required exports at every terminal. At parent exit keep incoming data unchanged and replace that group’s results with its declared exports. No interleaving analysis.

## Documents and patches

For all [conformance suites](conformance-inventory.md), bare template and instance filenames refer to [core assets](../../workflow-core/assets/), even when installed separately. Resolve `fixtures` aliases locally. Use fresh deep copies per case. Apply `template_patch`, `instance_patch` and `child_patch` as RFC 6902 patches before testing. These are detached preconditions, not legal runtime operations or competing publications. Verify unique IDs, unambiguous aliases, patch applicability, pins and history consistency. Validate examples with only their exact local contracts. Never fetch network content.

For `validation`, use the indicated template or instance operation and layer. Compare `expected.valid` and the required diagnostic category and JSON Pointer `path` where supplied. Schema negatives must fail structure; semantic negatives must first pass structure. Map native labels, not wording or diagnostic order. Additional diagnostics are allowed.

## Portable validation cases

Run [validation-cases.json](../assets/validation-cases.json) per ID. Each `template` and each member of `children` is either a literal `document` (even null) or a `base` naming a local `examples` entry or a [core example](../../workflow-core/assets/). Apply any `patch` to a fresh copy using the [fixture patch rules](#documents-and-patches). These are detached test inputs, not competing publications. Use exactly the supplied children. Never infer one from a file name. Compare `expected.valid`; `layer` indicates where a negative must fail. For semantic negatives require structural success first and match the intended reason and location, not implementation-specific wording or diagnostic order. `check` describes the contrast, not necessarily a positive expectation. Run the separate `business` comparisons in the [inventory](conformance-inventory.md#business-boundaries) even when a document passes both validation layers.

## Mapping cases

Apply the [candidate mappings](../../workflow-core/references/mappings.md) to `mapping.groups` and `snapshot.mappings` in [supplements.json](../assets/supplements.json). Review write keys omit `data.`; external write keys include it. Each mapping group names its template file or a `variant` from [validation cases](../assets/validation-cases.json). Start with the group's example `input` for each row. Replace the named top-level properties with `replace` values as whole values, not recursive merges. Compare `expected` exactly or require the specified `error` category and zero writes. For reviews compare the resulting data too when `before` and `after` are present. Use the same visible case and two distinct offers for the offer pair; a later presentation must not change the earlier offer's mapping. Do not treat pure mapping success as permission to submit both.

## Primary and revision sequences

Each `transitions` row starts with the specified patched case. Pass each actual result to the next step. `request` is untrusted. `context` supplies simulated host facts, never copied from the request: UTC `at`, verified `actor`, and `authorization` (`allow`, `deny`, `unavailable`; only allow permits mutation). Operation names describe adapter responsibilities, not APIs:

| Operation | Native check |
|---|---|
| `submit_review` | Send `event`, `fields` and root `expected_revision` or `branch` and `expected_attempt`. Supply trusted entitlements and `review` with state, token, branch if applicable and original displayed values including editable defaults. Compare offered and submitted values separately. |
| `accept_agent` | Use `outputs` instead of fields. Verify `agent_run`, `resolved_skill_version` and `outstanding` state/token/branch. Unless overridden the pin is approved and launchable. `agent_entry` supplies registry facts for pin selection on entry, not a real launch. |
| `accept_child` | Match the recorded child, visit, pin, outcome and exact values to [independent completion evidence](conformance-inventory.md#evidence-supplement), not an identity-only match. |
| `evaluate_decision` | Run one trusted internal decision visit. A host may settle child and decision together but must retain both history entries and revisions. Intermediate pending decisions are valid. |
| `recover_child_start` | Recover the recorded intent using supplied facts without a new business transition. |
| `submit_event` | Refuse fabricated internal events. |

Validate the actual before and complete after documents against [case semantics](../../workflow-core/references/instance.md). Deep-compare `expected.instance` including untouched siblings, schedules, pins and history. `expected.unchanged` requires full pre/post equality and the stated refusal. Check `effects` counts and identities and `blocked` work separately. Never construct actuals from expected patches.

Inject deterministic IDs or normalize only new host-generated identities by a one-to-one map fixed at first allocation. Match kind and creating visit, never desired result. Verify native uniqueness and freshness first. Apply the map to keys, references, effects and later requests across reloads. Never remap supplied identities, revisions, attempts or business values.

Run both orders for unanimous and split decisions. Rejection completes a contribution; join only when all complete. At `evaluate` check the atomic [join record](../../workflow-core/references/instance.md#join-evidence), then the parent route separately: unanimous approval → `reviews_complete`, otherwise → `revise`. Race storage writes with original branch tokens. Both decisions survive with one join. For named, inline and zero-budget guard variants use their distinct pinned templates and matching histories, not edits to the published parent. Compare destinations and counters.

`skill_resolution` checks numeric selection and existing pins. A selected unavailable release still reports `expected.version` with the blocker and no launch. `dispatch_checks` supply simulated facts; `boundaries` require actual observations of effects or refusals. Neither confers real authority. See the [inventory](conformance-inventory.md) for separate installed proofs.
