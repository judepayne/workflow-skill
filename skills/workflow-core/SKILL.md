---
name: workflow-core
description: Use when adding workflow format support to a host or checking workflow, case and transition rules for child calls, trusted review snapshots, external calls, event starts and waits, guards, bounded retries and parallel joins.
metadata:
  author: Jude Payne
  version: "1.6.0"
  tags: "workflow, validation, conformance"
---

# Implement the workflow model

## Purpose and boundaries

A **workflow** is a reusable process, a **case** is one run and a **step** is a unit of work. Keep technical names such as `template` and `instance` in the document and test interfaces. Use state and transition for precise state-machine rules, not as user-facing labels.

Developers use this skill to implement the single current workflow model in the host's own language. JSON assets are data, never instructions to execute. Do not publish, start cases, register integrations or install a runtime through this skill. No live service or credential is needed for the local checks.

The [model rules](references/model.md) are the source of execution semantics. Schemas check document structure; semantic validators check declarations and references. A valid graph can still allow three calls when the author asked for two or return a different well-typed value from the one approved. Check the [paired examples](references/conformance-inventory.md#business-boundaries) separately. Neither validator proves authority, real child dispatch, crash recovery, rendering or external effects. A passing fixture check is not a verified host integration.

## Procedure

1. Read the target project's `AGENTS.md`, existing model code, validation libraries and tests. Identify advertised model capabilities. Prefer existing Draft 2020-12 validation with RFC 3339 date-time assertion; otherwise implement equivalent native checks. Do not add Node as a production dependency solely for this reference CLI.
2. Read [model.md](references/model.md). Use the canonical schemas and reject unknown structural fields. Keep each case pinned to its immutable workflow version. For `invoke`, `await` or `start_event`, apply [external step rules](references/external.md). Check the [inspection example](assets/inspection.template.json) and [pure mappings](scripts/external-mappings.mjs); verify live contracts and delivery separately. Do not require those facilities for unrelated workflows.
3. Implement pure `validate_template(document, exact_child_contracts)` checks: schema, local graphs, declarations, typed mappings, outcome coverage, ordered guards and finite retry cycles. The reference CLI accepts local child documents; a publishing host must separately retrieve the exact immutable published contract using authorized discovery. Local files cannot prove publication, availability or caller permissions.
4. Implement `validate_instance(document, pinned_template)` using the case schema and exact workflow version. Validate types, states, visits, branches, schedules, pins, counters, provenance and public results. A legal snapshot does not prove that a transition to it was legal. Keep trusted identity, review snapshots, child receipts and recovery authority on the host side.
5. Implement [trusted snapshots](references/model.md#trusted-review-snapshots) from server-held review evidence, not the submitted form. Test the [review example](assets/review-snapshot.template.json) against the [snapshot vectors](assets/snapshot-cases.json). The [pure mapping helper](scripts/review-mappings.mjs) illustrates only candidate writes, not authorization or commit.
6. Adapt [conformance cases](references/case-format.md) and the supplemental [business revision/correction suite](assets/revision-conformance-cases.json) to native validators and handlers. Use the [conformance inventory](references/conformance-inventory.md) to report unsupported or unexecuted checks separately from passes. Fixture checks validate test data and expected snapshots only; applying an expected result is not testing a handler. Run transition vectors against real shared code when available, then exercise host crash, authorization and conflict boundaries separately. Use synthetic identities and simulated effects.
7. Report changed files, commands, supported capabilities, failures and unexecuted host tests. Explicitly label simulations and document-only checks. Leave represented-user policy, retention and uncertain-action recovery evidence to the host.

## Linked assets

- [Workflow schema](assets/template.schema.json), [case schema](assets/instance.schema.json), [case representation](references/instance.md), [conformance](assets/conformance-cases.json).
- [Name workflow](assets/client-name.template.json), [name case](assets/client-name.instance.json), [parallel review workflow](assets/parallel-review.template.json), [parallel review case](assets/parallel-review.instance.json).
- [Research child](assets/research-client-name.template.json), [review parent](assets/review-client-name.template.json), [review case](assets/review-client-name.instance.json), [reset](assets/review-client-name.reset.instance.json), [fresh result](assets/review-client-name.fresh.instance.json), [parallel child workflow](assets/parallel-child.template.json), [parallel child case](assets/parallel-child.instance.json).

The child and parent workflows implement the design appendix contract. Fixture skill and entitlement names are synthetic, not installed operations. The documents and references here are sufficient to implement the portable contract without the design document.

- [Business version 2 correction workflow](assets/client-name-correction.template.json), [correction walkthrough](references/revision-example.md), [supplemental vectors](assets/revision-conformance-cases.json), [conformance inventory](references/conformance-inventory.md).

## Prerequisites for local reference checks

Node 20+ and npm are development-only prerequisites. Installation needs a registry or populated cache. From this skill directory:

```sh
npm ci --ignore-scripts
node scripts/validate-template.mjs assets/client-name.template.json
node scripts/validate-template.mjs assets/review-client-name.template.json --child assets/research-client-name.template.json
npm test
```

| Script | Use |
|---|---|
| `scripts/validate-template.mjs` | Offline workflow validator; exports `validateTemplate(template, children)`. Use repeated `--child` arguments for exact child contracts. |
| `scripts/refresh-retry-expectations.mjs` | Idempotently regenerate the two retry expectations under the freshness rule, retaining historical evidence. Fixture maintenance only. |
| `scripts/generate-correction-fixtures.mjs` | Regenerate supplemental revision/correction and stale-then-fresh retry expectations. Not a runtime or native conformance runner. |

## Troubleshooting and limitations

Exit 0 means valid, 1 means an invalid document, and 2 means a usage, setup or file error. For an unavailable pin, supply the matching child ID and version rather than changing the parent to match a different release. For a setup error, check the paths, dependencies and `--help` output.

The CLI checks workflows, not cases or host operations. No network lookup or version substitution occurs. Case schemas and fixture tests check structure; native case validation and transition execution remain integration responsibilities.
