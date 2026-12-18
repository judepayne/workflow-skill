# Conformance inventory

Use the [case format and fixture locators](case-format.md#documents-and-patches) for all suites. Exercise actual host validators and handlers, not expected patches. Use both [primary](../assets/conformance-cases.json) and [revision](../assets/revision-conformance-cases.json) suites. Each uses one current document contract. Business versions, skill releases and case revisions are not format selectors. IDs and section membership in the JSON are the machine-readable inventory; record results per ID, not only a total. Error labels are diagnostic categories, not required host error strings.

| Suite | Validation | Transition sequences | Release selection | Dispatch | Boundaries |
|---|---:|---:|---:|---:|---:|
| Primary | 77 | 39 | 10 | 8 | 8 |
| Revision supplement | 6 | 5 | 5 | 0 | 2 |

These counts cover the two original suites only. Also run all [127 validation variants](../assets/validation-cases.json) using the [validation procedure](validation-procedure.md#portable-validation-cases), [30 mapping cases](../assets/mapping-cases.json) using the [mapping checks](validation-procedure.md#mapping-cases), the [evidence supplement](../assets/evidence-cases.json) and the [snapshot](#snapshot-supplement) and [composition](#composed-histories) supplements below. Count distinct IDs per suite, not duplicated executions or expected snapshots as independent host tests. Native adapters may map operation and diagnostic labels, never omit differing snapshot fields or exempt the two freshness vectors.

| Area / discoverable checks | Pure local check | Native host obligation | Real external execution |
|---|---|---|---|
| `validation`, schemas and native workflow validation | Closed structures, declarations, types, exact child contracts, guards, bounded loops; diagnostics for invalid workflows | Native semantic case validation, authentic history, current producer/visit, counters, schedule and pin checks | None |
| `transitions`: forms, agent output, parallel branches and joins | Expected snapshots, graph/history consistency, mappings and append-only evidence | Execute every step against independent handlers; compare complete JSON, including no-op failures; race writes and recheck authority | Not needed with labelled test doubles |
| Primary named/inline guards, zero/final boundary, reset and child recovery | Exact graph pins, ordered guard evidence, ledger retention and absence of retired current results | Run both retry contradictions with no expected-failure exemption; stale delivery cannot fill a new visit, only fresh accepted evidence becomes current; preserve independent sibling results | Real child/service recovery if claimed |
| `skill_resolution` | Numerically compare release components, select latest approved match, preserve pins and enforce launch blockers | Independently exercise registry selection/availability and persist pins, including after restart or withdrawal | Historical approved release loading if claimed |
| `dispatch_checks` | Enumerated simulated facts and expected decisions only | Authorization/delegation, receipt reconciliation, uncertain effect handling, no silent substitution, reminder access boundary | Lost acknowledgement after real acceptance, receipt lookup/deduplication and uncertain outcome recovery |
| `boundaries` | Enumerated expectations only | Publication/discovery, denied access, no-effect previews, real renderer and notification observations | Actual notification/external effect only where claimed |
| Revision supplement: correction/repeat/suffix/unsupported feedback, invalid output, stale reviews/runs | Full expected snapshots, typed output mappings, new visit identity and preserved initial evidence | Pin reuse on repeat; rejected obsolete events; new authenticated review; unavailable/withdrawn/missing pin blocks | Approved unattended correction launch, matched output and durable run receipt |
| Revision supplement: `publication-does-not-migrate-v1` | Before/expected v1 document equality | Publish v2 immutably, retrieve exact sources, run v1 and v2 concurrently; no implicit case start or migration | None |
| Revision supplement: `real-correction-requires-native-worker` | Explicit simulation-versus-real gate in fixture | Capability-specific availability and authority checks, not a host-wide enabled flag | Exact approved release and actual execution identity, not helper-only or interactive evidence |
| Date/time formats | Assert RFC 3339, including impossible calendar dates and timezone requirements; tests cover due/reminder/history fields | Configure equivalent assertions in the chosen validator and check computed deadlines/branch schedules | None |

Assert Draft 2020-12 date-time formats, not just annotations. In separate copies of the name case, replace each of `due_at`, `remind_at` and the first history timestamp with each of `not-a-date`, `2026-02-30T09:00:00Z`, `2026-03-02T25:00:00Z` and `2026-03-02T09:00:00`. Reject all twelve for format; accept the unchanged control. Test malformed JSON separately from an unreadable file.

## Revision evidence

Run the [revision suite](../assets/revision-conformance-cases.json) as well as the primary suite. Compare correction snapshots, invalid inputs and outputs, obsolete reviews, repeated corrections, already-suffixed names, unsupported feedback and pin blockers. Use the fixed records, never expectations derived from the implementation. For both named and inline retry routes, remove only the old producer’s current values and preserve its ledger. Test stale V4 before fresh V5 as described below.

Separately verify authorized retrieval of immutable source, concurrent v1/v2 cases, actual pin selection, trusted run matching, atomic stale-event rejection and durable recovery. A real unattended check needs an authorized exact-release launch, durable run identity and provenance, validated output consumed once and a fresh authenticated review. A simulation or interactive call cannot establish it.

## Evidence supplement

Use [evidence-cases.json](../assets/evidence-cases.json) with the [case format](case-format.md). Its six `validation` rows start with a primary instance alias and the pinned parent, or with `before_transition`'s fully patched initial case and pinned graph. First validate the control. Apply the specified patch or copy the listed fields from the named unmodified alias. Require structural success and the indicated semantic refusal, with no mutation.

For **each** indicated revision transition, supply the `trusted_completions` record through the independent trusted child-result reader for that exact visit, child and pin. On V5, after rejecting V4 and before accepting the genuine delivery, exercise each `request_patch` contrast separately against the unmodified trusted completion. Require unchanged refusals even though types and identity match. Then accept the original once and reject the duplicate. Report per transition and contrast ID. Never construct the trusted result from the request.

## History contradictions

Start with `valid-review`. The four `history-` validation cases independently reuse a decision visit, erase tested guards, redirect to a different declared destination or undo spent retries within bounds. All remain schema-valid. The host must reject each against its own pinned graph and trusted evidence. Also test approval, actor and terminal contradictions using native records; a portable document alone cannot authenticate a person.

For each `guard-` transition and its `inline-guard-` counterpart, compare state, loops, data, current results, provenance, tested conditions and selected route. Validate both the actual patched before record and the complete expected after record. In separate copies of each, require rejection of each of these changes:

- Unknown historical source, unknown selected destination, different first guard literal or nonexistent producing visit.
- Different version on the accepted child record, wrong workflow pin or current position inconsistent with history.
- Historical old or new retry count one above the pinned maximum, even when the current count is legal.

For every transition expecting an unchanged refusal, also corrupt the first historical source on its initial record and require rejection. Substitute `pending` history into `inline-guard-unofficial-0-max-2`, matching revision to history length; reject this borrowed history. Test unknown structural properties separately at the review parent root, call and form and at the review case root, template reference and first history entry. Use a fresh copy per check and preserve the original controls.

## Snapshot supplement

Also run [snapshot-cases.json](../assets/snapshot-cases.json) against its [workflow](../../workflow-core/assets/review-snapshot.template.json). This is a focused projection, not a full case suite. `mappings` gives trusted offered values, untrusted submitted fields and expected writes (without `data.`) or an error with no writes. In `sequences`, reject the current proposal for each correction, supplying distinct feedback. Strings stand for synthetic supported outputs; null means **inject a valid unsupported result with a distinct unusable name (the investigator must see the rejected value, not that output)**, not a null output. Compare previous/current pairs, used retries and the destination, including one additional rejection when indicated. At each correction verify the exact rejected proposal and distinct feedback R1, R2, … reach the pinned worker and the feedback returns on the subsequent review. Investigation shows the last rejected offer and its reason. Check findings-only closure and a separate revision D with findings, retained rejected value, one final review and both terminal exits. Require the exact writes and missing-field refusals in the mapping cases. These are not assertions about real skill behaviour.

Native acceptance also requires fresh server evidence per visit, atomically unchanged cases on stale, duplicate, denied or invalid decisions, correct provenance after a sibling commits, two different offers for one attempt (first accepted decision must use its own evidence and close both), and an investigation with either findings-only closure or findings and a revised proposal for one final review. No reset or extra correction. Use the `snapshot-` validation variants for invalid definitions and contrasting legal mappings.

## Composed histories

Run the four [composition cases](../assets/composition-cases.json) through the same handlers as single features, with fresh identities per row. `search` and `extract` are synthetic worker outputs, not case writes. Produce every mapping, route and return independently. Validate genuine stored records before and after reload, including the intermediate checkpoint and terminal state. On detached, schema-valid copies only, substitute a different case’s producing visit in the decision evidence; require semantic refusal and unchanged originals.

- **Parallel:** validate the parent against its exact child. `child` completes the outstanding research call via both agent results and advances through `check_evidence`; `research` and `finance` approve their respective reviews. Follow `order`, restart immediately after `child` and compare both branch states, exact child outcome and values, `expected_research_data`, unchanged `expected_parent_data`, accepted ledger, producer and group visit. The review and child result must survive sibling progress. After joining, compare `expected_final.results` with the join record and verify retained history, counts, unchanged parent data and final state.
- **Agent decision:** apply the two template edits to a fresh copy for each row. Execute search, then `check_match` once. Check `next` and the search visit as producer; call extract once only on the positive route. Compare terminal outcome and exact returned values. The decision visit is not the search visit. Replay must not look for a child call.

These are prescribed controls, not a substitute for [independently generated interactions](compositional-testing.md#three-layers).

## External work

[Inspection](../../workflow-core/assets/inspection.template.json), the `external-` validation variants and mapping cases cover standalone waits, synchronous calls, branches, cycles, typed output and trigger mappings, and rejection of missing or malformed correlation. These are offline checks. Native handlers must separately demonstrate authenticated origin, early completion, redelivery after commit, one start per occurrence, cancellation and stale-visit rejection. Unsupported delivery features are not successful tests.

## Business boundaries

Use the `business-` variants in [validation cases](../assets/validation-cases.json) through [business verification](storage-and-operations.md#business-verification) and the native handler. The fixture’s `business` values describe observed behavior to reproduce, **not** the author’s requirements. Set expectations first: at most two corrections for the count variants; return exactly the approved name for the callable variants. Supply supported results and reject every proposal through exhaustion. Compare **correction visits / retries spent**: gated budget 2 → 2/2; direct first entry then budget 2 → 3/2; direct then budget 1 → 2/1. At zero, gated → 0/0 and direct → 1/0. Record state visits, not transport retries. None of these graphs is intrinsically invalid.

For callable results compare direct approval A, corrected approval B, then reject B, inject an unsupported output U and check that the investigator sees B. Supply findings and revision C. Final review shows C. Check the actual caller return: `business-06` returns C; `business-07` incorrectly returns U by design. Only the former meets the request. Investigation without resolution and rejection of C both return no name. Compare the same expectations with both traces, not with the `meets_request` flag. Never hard-code approval policy in the validator.

## Reporting coverage

For each suite, section and ID report `passed`, `failed`, `unsupported`, or `not run`, with evidence classified as structural, pure semantic, expected-fixture integrity, native handler, native storage/integration, simulated dispatch, or real external execution. Map native diagnostics to vector categories and report any unverified diagnostic comparisons. State adapter limitations, unimplemented operations, omitted boundary/dispatch checks and date/time configuration explicitly. Neither inventory completeness nor applying expected documents establishes a native result.

Report independently:

- Model/document and pure transition results.
- Native persistence, immutable publication/revision round trip, authorization, renderer, concurrency and recovery results.
- Simulated integration and what was substituted.
- Interactive model/tool execution, if tested; it is not unattended execution.
- Real unattended exact-release execution and historical pin/recovery confidence.

A host may pass the primary suite and leave the revision supplement unsupported. It may pass all simulated transitions and still have no real execution capability. Missing coverage is never implicitly passed; production/storage/recovery claims require the corresponding observed evidence. Do not report fixture counts as host acceptance totals.
