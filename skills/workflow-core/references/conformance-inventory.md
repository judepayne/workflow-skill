# Conformance inventory

Use both [primary](../assets/conformance-cases.json) and [revision](../assets/revision-conformance-cases.json) suites. Each uses one current document contract. Business versions, skill releases and case revisions are not format selectors. IDs and section membership in the JSON are the machine-readable inventory; record results per ID, not only a total. Error labels are diagnostic categories, not required host error strings.

| Suite | Validation | Transition sequences | Release selection | Dispatch | Boundaries |
|---|---:|---:|---:|---:|---:|
| Primary | 75 | 39 | 10 | 8 | 8 |
| Revision supplement | 6 | 5 | 5 | 0 | 2 |

Counts inventory obligations, not independently executed host tests. Native adapters may map operation and diagnostic labels, never omit differing snapshot fields or exempt the two freshness vectors.

| Area / discoverable checks | Pure local check | Native host obligation | Real external execution |
|---|---|---|---|
| `validation`, schemas and workflow validation CLI | Closed structures, declarations, types, exact child contracts, guards, bounded loops; diagnostics for invalid workflows | Native semantic case validation, authentic history, current producer/visit, counters, schedule and pin checks | None |
| `transitions`: forms, agent output, parallel branches and joins | Expected snapshots, graph/history consistency, mappings and append-only evidence | Execute every step against independent handlers; compare complete JSON, including no-op failures; race writes and recheck authority | Not needed with labelled test doubles |
| Primary named/inline guards, zero/final boundary, reset and child recovery | Exact graph pins, ordered guard evidence, ledger retention and absence of retired current results | Run both retry contradictions with no expected-failure exemption; stale delivery cannot fill a new visit, only fresh accepted evidence becomes current; preserve independent sibling results | Real child/service recovery if claimed |
| `skill_resolution` | Numerically compare release components, select latest approved match, preserve pins and enforce launch blockers | Independently exercise registry selection/availability and persist pins, including after restart or withdrawal | Historical approved release loading if claimed |
| `dispatch_checks` | Enumerated simulated facts and expected decisions only | Authorization/delegation, receipt reconciliation, uncertain effect handling, no silent substitution, reminder access boundary | Lost acknowledgement after real acceptance, receipt lookup/deduplication and uncertain outcome recovery |
| `boundaries` | Enumerated expectations only | Publication/discovery, denied access, no-effect previews, real renderer and notification observations | Actual notification/external effect only where claimed |
| Revision supplement: correction/repeat/suffix/unsupported feedback, invalid output, stale reviews/runs | Full expected snapshots, typed output mappings, new visit identity and preserved initial evidence | Pin reuse on repeat; rejected obsolete events; new authenticated review; unavailable/withdrawn/missing pin blocks | Approved unattended correction launch, matched output and durable run receipt |
| Revision supplement: `publication-does-not-migrate-v1` | Before/expected v1 document equality | Publish v2 immutably, retrieve exact sources, run v1 and v2 concurrently; no implicit case start or migration | None |
| Revision supplement: `real-correction-requires-native-worker` | Explicit simulation-versus-real gate in fixture | Capability-specific availability and authority checks, not a host-wide enabled flag | Exact approved release and actual execution identity, not helper-only or interactive evidence |
| Date/time formats | Assert RFC 3339, including impossible calendar dates and timezone requirements; tests cover due/reminder/history fields | Configure equivalent assertions in the chosen validator and check computed deadlines/branch schedules | None |

The local Node suite uses Draft 2020-12 Ajv with `ajv-formats` enabled. Merely recognizing the `format` keyword is not assurance that another library asserts it. Test valid timestamps and malformed/impossible dates explicitly; unknown format or annotation-only validation must not silently count as enforcement.

## History contradictions

Start with `valid-review`. The four `history-` validation cases independently reuse a decision visit, erase tested guards, redirect to a different declared destination or undo spent retries within bounds. All remain schema-valid. The local snapshot checker tests these contrasts; the host must reject each against its own pinned graph and trusted evidence. Also test approval, actor and terminal contradictions using native records; a portable document alone cannot authenticate a person.

## Snapshot supplement

Also run [snapshot-cases.json](../assets/snapshot-cases.json) against its [workflow](../assets/review-snapshot.template.json). This is a focused projection, not a full case suite. `mappings` gives trusted offered values, untrusted submitted fields and expected writes (without `data.`) or an error with no writes. In `sequences`, reject the current proposal for each correction, supplying distinct feedback. Strings stand for synthetic supported outputs; null means **inject a valid unsupported result with a distinct unusable name (the investigator must see the rejected value, not that output)**, not a null output. Compare previous/current pairs, used retries and the destination, including one additional rejection when indicated. These are not assertions about real skill behaviour.

Native acceptance also requires fresh server evidence per visit, atomically unchanged cases on stale, duplicate, denied or invalid decisions, correct provenance after a sibling commits, two different offers for one attempt (first accepted decision must use its own evidence and close both), and an investigation with either findings-only closure or findings and a revised proposal for one final review. No reset or extra correction. See [snapshot tests](../tests/snapshot.test.mjs) for invalid workflow variants.

## External work

[Inspection](../assets/inspection.template.json) and `tests/external.test.mjs` cover standalone waits, synchronous calls, branches, cycles, typed output and trigger mappings, and rejection of missing or malformed correlation. These are offline checks. Native handlers must separately demonstrate authenticated origin, early completion, redelivery after commit, one start per occurrence, cancellation and stale-visit rejection. Unsupported delivery features are not successful tests.

## Business boundaries

Use [the paired fixture checks](../tests/business-boundaries.test.mjs) with the snapshot workflow. In the native handler, supply supported results and reject every proposal through exhaustion. Compare **correction visits / retries spent**: gated budget 2 → 2/2; direct first entry then budget 2 → 3/2; direct then budget 1 → 2/1. At zero, gated → 0/0 and direct → 1/0. Record state visits, not transport retries. None of these graphs is intrinsically invalid.

For callable results compare direct approval A, corrected approval B, manual approval C and unresolved with no name. A shared terminal reading the old agent value may be type-valid but fail that business test. Use distinct sentinel values, including an unusable agent output. Do not hard-code the example's approval policy in the validator. The local checks exercise fixture bindings and routes only, not a host transition.

## Reporting coverage

For each suite, section and ID report `passed`, `failed`, `unsupported`, or `not run`, with evidence classified as structural, pure semantic, expected-fixture integrity, native handler, native storage/integration, simulated dispatch, or real external execution. Map native diagnostics to vector categories and report any unverified diagnostic comparisons. State adapter limitations, unimplemented operations, omitted boundary/dispatch checks and date/time configuration explicitly. Neither inventory completeness nor applying expected documents establishes a native result.

Report independently:

- Model/document and pure transition results.
- Native persistence, immutable publication/revision round trip, authorization, renderer, concurrency and recovery results.
- Simulated integration and what was substituted.
- Interactive model/tool execution, if tested; it is not unattended execution.
- Real unattended exact-release execution and historical pin/recovery confidence.

A host may pass the primary suite and leave the revision supplement unsupported. It may pass all simulated transitions and still have no real execution capability. Missing coverage is never implicitly passed; production/storage/recovery claims require the corresponding observed evidence. Do not inherit this repository's local test totals as host acceptance totals.
