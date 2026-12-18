---
name: workflow-core
description: Use when reading, writing or checking workflow definitions, case records and transitions, including child calls, trusted review snapshots, external calls, event starts and waits, guards, bounded retries and parallel joins.
metadata:
  author: Jude Payne
  version: "1.9.0"
  tags: "workflow, model, validation"
---

# Workflow language

A **workflow** is a reusable process, a **case** is one run and a **step** is a unit of work. Keep `template`, `instance`, state and transition for technical interfaces, not user-facing labels.

This skill defines the language. It does not install a runtime, authorize access, publish workflows, start cases or dispatch work. Treat JSON as inert data. For installation and conformance testing use `workflow-support`; for conversational authoring and operation use `workflow` with the host’s authorized interface.

## Choose the rules for the question

- **Definition:** use the [workflow schema](assets/template.schema.json), [model rules](references/model.md) and [semantic constraints](references/semantic-validation.md). A structurally valid document can still read a missing value, exceed the requested business budget or return the wrong result. Check each route against the intended outcome. Request missing exact child contracts rather than changing pins.
- **Case or transition:** use the [case schema](assets/instance.schema.json) and [case semantics](references/instance.md) with the pinned workflow and trusted evidence. Keep workflow versions, skill releases, case revisions and visit identities distinct. A rejected operation leaves the case and effects unchanged.
- **Data and decisions:** apply [candidate mappings](references/mappings.md) and [trusted review snapshots](references/model.md#trusted-review-snapshots) before routing. For connector calls, waits and event starts consult [external work](references/external.md). Document validity does not establish availability or authority.

## Worked examples

- [Name workflow](assets/client-name.template.json), [case](assets/client-name.instance.json), [independent reviews and fresh rework](assets/parallel-review.template.json), [parallel case](assets/parallel-review.instance.json).
- [Research child](assets/research-client-name.template.json), [review parent](assets/review-client-name.template.json), [review case](assets/review-client-name.instance.json), [reset](assets/review-client-name.reset.instance.json), [fresh result](assets/review-client-name.fresh.instance.json), [parallel child workflow](assets/parallel-child.template.json), [parallel child case](assets/parallel-child.instance.json).
- [Snapshot workflow](assets/review-snapshot.template.json), [business version 2 correction](assets/client-name-correction.template.json), [revision walkthrough](references/revision-example.md) and [inspection](assets/inspection.template.json).

All identities, skills and entitlements in these examples are synthetic.
