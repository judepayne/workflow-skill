# Conformance inventory

Use both [primary](../assets/conformance-cases.json) and [revision](../assets/revision-conformance-cases.json) suites. Each uses one current document contract. Business versions, skill releases and case revisions are not format selectors. IDs and section membership in the JSON are the machine-readable inventory; record results per ID, not only a total. Error labels are diagnostic categories, not required host error strings.

| Suite | Validation | Transition sequences | Release selection | Dispatch | Boundaries |
|---|---:|---:|---:|---:|---:|
| Primary | 71 | 39 | 10 | 8 | 8 |
| Revision supplement | 6 | 5 | 5 | 0 | 2 |

Counts inventory obligations, not independently executed host tests. Native adapters may map operation and diagnostic labels, never omit differing snapshot fields or exempt the two freshness vectors.

| Area / discoverable checks | Pure local check | Native host obligation | Real external execution |
|---|---|---|---|
| `validation`, schemas and template CLI | Closed structures, declarations, types, exact child contracts, guards, bounded loops; template negative diagnostics | Native semantic instance validation, authentic history, current producer/visit, counters, schedule and pin checks | None |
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

## Reporting coverage

For each suite, section and ID report `passed`, `failed`, `unsupported`, or `not run`, with evidence classified as structural, pure semantic, expected-fixture integrity, native handler, native storage/integration, simulated dispatch, or real external execution. Map native diagnostics to vector categories and report any unverified diagnostic comparisons. State adapter limitations, unimplemented operations, omitted boundary/dispatch checks and date/time configuration explicitly. Neither inventory completeness nor applying expected documents establishes a native result.

Report independently:

- Model/document and pure transition results.
- Native persistence, immutable publication/revision round trip, authorization, renderer, concurrency and recovery results.
- Simulated integration and what was substituted.
- Interactive model/tool execution, if tested; it is not unattended execution.
- Real unattended exact-release execution and historical pin/recovery confidence.

A host may pass the primary suite and leave the revision supplement unsupported. It may pass all simulated transitions and still have no real execution capability. Missing coverage is never implicitly passed; production/storage/recovery claims require the corresponding observed evidence. Do not inherit this repository's local test totals as host acceptance totals.
