# Workflow validation

Apply [PR-10 representation integrity](../principles/PR-10.md). Validate exact numbers before any conversion that could erase a fractional part, including definition literals, start inputs and verification samples.

Use the host's approved tools. The [workflow and case contract](../../../workflow-core/SKILL.md) defines validity. Load its two Draft 2020-12 schemas locally with RFC 3339 date-time assertion or equivalent checks. Apply the [semantic rules](../../../workflow-core/references/semantic-validation.md) after structural validation. Keep both deterministic and effect-free. An unavailable child contract is not a reason to substitute a different version.

## Checking guaranteed availability

One implementation is a fixed-point analysis of possible current producers. Scope each producer by graph, branch and step. Include a distinct possibility of absence. An empty set of paths is not a known value.

1. Begin at the root with all data absent. Required start inputs are available; optional inputs never guarantee a required read. Follow every feasible graph edge conservatively, including every outcome and fallback. At a merge take the union of producer possibilities from reachable predecessors, retaining absence. Include the original entry on back-edges. Iterate until no set changes, not for an arbitrary number of visits.
2. On fresh entry to a child call, invocation or wait, replace only possibilities still owned by that step's earlier result with absence. Keep independently rewritten values. Never restore an overwritten value. Check forms, required arguments, wait subjects and terminal returns at entry. A required read fails if absence remains possible on any incoming path.
3. On each outgoing event replace producers only for that event's guaranteed writes: declared successful outputs, mapped child outcome fields, snapshots and required saves. Optional saves add the possible new writer without dropping previous possibilities. Check guards on this candidate, then enter the destination. An optional argument may be omitted, not supplied with an invented default.
4. Check each [branch](../../../workflow-core/references/model.md#independent-parallel-work) once as its own graph with projected inputs and empty data. Check required exports at every terminal. At parent exit keep incoming data unchanged and replace that group’s results with its declared exports. No interleaving analysis.
