---
name: workflow-support
description: Assess an agent host and, after developer approval, integrate and test shared workflow support. Use for initial setup, upgrades, or repair in development.
metadata:
  author: Jude Payne
  version: "1.12.0"
  tags: "workflow, host-integration, developer-setup"
---

# Add workflow support to a host

Build once. A second workflow needs only a definition, not another page, job, endpoint or deployment. Use host-native code, identity, storage, UI and operations. Work in development only: no deployment, production migrations, live jobs, real recipients or external business writes. Verify isolation before exercising approved effects.

Keep one plan. At each gate report **Proved / Still missing / Next**. Resume after clarification or interruption from the last verified gate, reconciling uncertain effects first. Return to approval if scope, authority or risks change.

## I. Discover — read only

Confirm the checkout, project instructions and whether this is the target or a stand-in. Locate [workflow-core](../workflow-core/SKILL.md) 1.11.1 and, for conversational support, [workflow](../workflow/SKILL.md) 1.12.0. Request missing sources. Identify how the installed assistant can retrieve complete references under ordinary author permissions. Follow the [host assessment](references/host-assessment.md), including [optional facilities](references/optional-facilities.md), [channel policy](references/channels.md) and skill authoring. Compare the [screens](references/screens.md) and [illustrations](references/visual-reference.md) with a maintained host form.

Separately inventory development tools for [regression checks](references/host-regression.md) and [independent test writing and review](references/independent-review.md). No edits, tests or delegation yet. Cite paths, symbols or supplied contracts. Distinguish verified reuse, proposed additions, blockers and unknowns.

## II. Plan

Propose the complete reusable installation unless asked for less. Optional facilities vary by host; include each available one or agree an exclusion. For every capability link **host evidence → files and adaptation → authority → tests and expected observations**. Cover the [native suites](references/conformance-inventory.md), every [E assertion](assets/acceptance.json), [generated interactions](references/compositional-testing.md), R1–R15 and final review. Agree operation contracts and observation points so the test writer can work independently. Include layout, installed client, migrations, recovery, demonstration, test effects and costs. Identify substitutes and blocked prerequisites.

## III. Consult

Follow [developer consultation](references/developer-consultation.md). Show the journey, plan and authorization map in conversation. Ask early about both independent roles, access and costs. Obtain this trial’s explicit [ON/OFF choice](references/channels.md) before implementation or testing. Record decisions separately from approval. Stop here for assessment only.

## IV. Agree

Update scope, map, tests, exclusions and role assignments. **Wait for explicit developer approval of the plan, authority, test effects and exit conditions.** Answers can include approval if nothing material changes. Neither a setup request nor mode choice suffices.

## V. Implement and write acceptance tests separately

Record the approved [unchanged-host baseline](references/host-regression.md) before editing. Then persist the agreed plan, map and evidence links in host documentation. For upgrades inspect existing cases, pins, identities, schedules and ledgers first. Preserve immutable history and local adaptations; prove resumption and rollback or stop.

Give the approved [test writer](references/independent-review.md) the unchanged host and agreed contracts. The writer records expected outcomes before seeing the candidate, then implements E and C. Product development may proceed in parallel under isolation.

1. Build [one deterministic engine](references/storage-and-operations.md#one-engine-many-consumers) with [native validation](references/validation-procedure.md). Prove it offline. Connect [scoped discovery](references/storage-and-operations.md#capability-discovery) and [business verification](references/storage-and-operations.md#business-verification) to the same service. Demonstrate one review early. No runtime dependency on developer skills or fixtures.
2. Use one [channel policy](references/channels.md), [review renderer](references/review-renderer.md) and [case monitor](references/case-monitor.md) across the workspace and trusted chat cards. Verify effective mode before business tests.
3. Connect [workers](references/web-and-workers.md), alerts and [external execution](references/optional-facilities.md#shared-execution) through the agreed host interfaces.
4. Publish a safe host-owned `docs/workflow-interface.md` or advertised equivalent from the [template](assets/workflow-interface.template.md), even for partial support. Verify claims. [Install the authoring references](#authoring-references) and tailor only the installed `workflow` copy with verified guide discovery, terminology and navigation. Document the delta; no embedded grants, secrets or test answers.

Integrate the writer’s tests into [one command](references/acceptance-and-release.md#review-and-repair-pass). Self-review the complete change from caller through recovery and presentation. Check normal startup.

## VI. Evaluate, repair and rerun

Run native suites, installed journeys, generated scenarios and host regression comparison on the same candidate. Inspect wide and narrow captures. Require [cold-start authoring](references/acceptance-and-release.md#cold-start-authoring) for conversational authoring sign-off. Obtain a [fresh final review](references/independent-review.md) of both test quality and implementation, with challenges designed before candidate access.

Return defects to V for reproduction, regression and repair. Repeat VI until proved or blocked. Without both independent roles, give limited handover only.

## VII. Hand over

Give separate verdicts, the [partial results report](references/acceptance-and-release.md#developer-report-of-partial-results), evidence and operator runbook. Unless declined, offer a [guided demonstration](references/acceptance-and-release.md#developer-walkthrough-with-the-production-skill) in isolation with fresh approval for effects. Watching is optional. Stop after handover or demonstration; do not deploy.

## Authoring references

For conversational authoring, derive the installed reference set from the **same core release as the validator**. Package it with the installed assistant or serve equivalent content through an approved host reference facility. Do not require access to the development checkout or maintain another specification.

- Supply the core `references/` language guides, both schemas, complete `assets/*.template.json` examples and any case examples linked from the guides. Distinguish definitions from case records. Keep the technical index for assistant use, not a required reading list for authors.
- Index by behaviour in the [host guide](assets/workflow-interface.template.md#identity-and-approved-references). Point the installed skill directly to that index and its lookup method. Adapt paths, links or containers to host restrictions without changing rules or JSON. Keep local operation contracts separate from portable examples.
- On installation and upgrade, retrieve every indexed item through the assistant’s authorized channel as an ordinary author. Compare complete content against core, accounting for documented packaging changes. Check links, truncation, revision and agreement with installed schemas. Record source, locator and result. Missing or stale material blocks executable authoring, not business discussion.
