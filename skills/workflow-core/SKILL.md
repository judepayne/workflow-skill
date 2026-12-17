---
name: workflow-core
description: Use when adding workflow format support to a host or checking workflow, case and transition rules for child calls, trusted review snapshots, native and connector calls, event starts and waits, guards, bounded retries and parallel joins.
metadata:
  author: Jude Payne
  version: "1.7.0"
  tags: "workflow, validation, conformance"
---

# Implement the workflow model

## Purpose and boundaries

A **workflow** is a reusable process, a **case** is one run and a **step** is a unit of work. Keep `template`, `instance`, state and transition for technical interfaces, not user-facing labels.

This skill supplies a specification and test data, not executable tools. Use the host's language, approved libraries and testing framework. Treat JSON as inert data. Do not publish, start cases, contact providers, register integrations or install a runtime through this skill. No service or credential is needed for document checks.

## Procedure

1. Read the target project's instructions, existing model code, validation libraries and tests. Identify advertised capabilities. Use Draft 2020-12 with RFC 3339 date-time assertion or equivalent native checks. Load the [workflow schema](assets/template.schema.json) and [case schema](assets/instance.schema.json) locally.
2. Read the [model rules](references/model.md) and [semantic validation procedure](references/semantic-validation.md). Implement pure, deterministic validation. Exercise [validation cases](assets/validation-cases.json) including controls, optional reads, branch retirement, guards and bounded loops. For unavailable dependencies, request the exact version rather than changing pins. A local child document cannot establish authorized discovery or publication.
3. Implement [case and transition checks](references/instance.md) against trusted evidence, separately from schema validation. Keep skill pins, case revisions and business versions distinct. Preserve history, current producers, branch scope and visit-specific scheduling. Compare whole records on refusal.
4. Implement [candidate mappings](references/mappings.md) including [trusted review snapshots](references/model.md#trusted-review-snapshots) and [direct operations and events](references/external.md). Run [mapping](assets/mapping-cases.json) and [snapshot](assets/snapshot-cases.json) cases. Check [native publication](assets/native-publication.template.json) with its [operation cases](assets/native-operation-cases.json) and [inspection](assets/inspection.template.json) independently of live delivery. Do not require optional integrations for unrelated workflows.
5. Build host-native tests for **all** [inventory sections](references/conformance-inventory.md) following the [case format](references/case-format.md). Read [primary](assets/conformance-cases.json) and [revision](assets/revision-conformance-cases.json) fixtures as expected evidence. Derive actual results by calling the host's shared validators and handlers, never by applying expected outputs. Test the [business boundaries](references/conformance-inventory.md#business-boundaries) separately: a valid graph can still make too many calls or return the wrong well-typed value.
6. Report files, commands, results and limitations per ID. Distinguish document checks, simulated effects and native execution. Test authority, concurrency, storage, recovery and actual worker dispatch separately within agreed scope. Leave represented-user policy, retention and uncertain-action recovery evidence to the host. If tooling is unavailable, report what remains unexecuted; do not invent passes.

## Worked examples

- [Name workflow](assets/client-name.template.json), [case](assets/client-name.instance.json), [parallel review](assets/parallel-review.template.json), [parallel case](assets/parallel-review.instance.json).
- [Research child](assets/research-client-name.template.json), [review parent](assets/review-client-name.template.json), [review case](assets/review-client-name.instance.json), [reset](assets/review-client-name.reset.instance.json), [fresh result](assets/review-client-name.fresh.instance.json), [parallel child workflow](assets/parallel-child.template.json), [parallel child case](assets/parallel-child.instance.json).
- [Snapshot workflow](assets/review-snapshot.template.json), [business version 2 correction](assets/client-name-correction.template.json) and [revision walkthrough](references/revision-example.md).

Fixture identities, skills and entitlements are synthetic. No external design document or reference implementation is required.
