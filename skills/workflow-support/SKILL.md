---
name: workflow-support
description: Assess an agent host and, after developer approval, integrate and test shared workflow support. Use for initial setup, upgrades, or repair in development.
metadata:
  author: Jude Payne
  version: "1.9.0"
  tags: "workflow, host-integration, developer-setup"
---

# Add workflow support to a host

Build once. A second workflow needs only a definition, not another page, job, endpoint or deployment. Use host-native code, identity, storage, UI and operations. Work in development only: no deployment, production migrations, live jobs, real recipients or external business writes. Verify isolation before exercising approved effects.

Keep one plan. At each gate report **Proved / Still missing / Next**. Resume after clarification or interruption from the last verified gate, reconciling uncertain effects first. Return to approval if scope, authority or risks change.

## I. Discover — read only

Confirm the checkout, project instructions and whether this is the target or a stand-in. Locate [workflow-core](../workflow-core/SKILL.md) 1.9.0; request it if missing. Follow the [host assessment](references/host-assessment.md), including [optional facilities](references/optional-facilities.md), [channel policy](references/channels.md) and skill authoring. Compare the [screens](references/screens.md) and [illustrations](references/visual-reference.md) with a maintained host form.

Separately inventory development tools for [regression checks](references/host-regression.md) and [independent review](references/independent-review.md). Do not change files, run tests or launch reviewers yet. Cite paths, symbols or supplied contracts. Distinguish verified reuse, proposed additions, blockers and unknowns.

## II. Plan

Propose the complete reusable installation unless asked for less. Optional facilities vary by host; include each available one or agree an exclusion. For every capability link **host evidence → files and adaptation → authority → tests and expected observations**. Cover the [native suites](references/conformance-inventory.md), every [E assertion](assets/acceptance.json), [generated interactions](references/compositional-testing.md), R1–R15 and reviews A and B. Include layout, installed client, migrations, recovery, demonstration, test effects and costs. Identify substitutes and blocked prerequisites.

## III. Consult

Follow [developer consultation](references/developer-consultation.md). Show the journey, plan and authorization map in conversation. Ask early about reviewer access and costs. Obtain this trial’s explicit [ON/OFF choice](references/channels.md) before implementation or testing. Record decisions separately from approval. Stop here for assessment only.

## IV. Agree

Update scope, map, tests, exclusions and reviewer arrangements. **Wait for explicit developer approval of the plan, authority, test effects and exit conditions.** Answers can include approval if nothing material changes. Neither a setup request nor mode choice suffices.

## V. Implement and review

Record the approved [unchanged-host baseline](references/host-regression.md) before editing. Then persist the agreed plan, map and evidence links in host documentation. For upgrades inspect existing cases, pins, identities, schedules and ledgers first. Preserve immutable history and local adaptations; prove resumption and rollback or stop.

Build one working review early, then complete the agreed scope:

1. Implement [validation](references/validation-procedure.md) and [shared operations](references/storage-and-operations.md). Keep code and native tests in the host. No runtime dependency on developer skills or fixtures.
2. Use one [channel policy](references/channels.md), [review renderer](references/review-renderer.md) and [case monitor](references/case-monitor.md) across the workspace and trusted chat cards. Verify effective mode before business tests.
3. Connect [workers](references/web-and-workers.md), alerts and [external execution](references/optional-facilities.md#shared-execution) through the agreed host interfaces.
4. Publish a safe host-owned `docs/workflow-interface.md` or advertised equivalent from the [template](assets/workflow-interface.template.md), even for partial support. Verify claims. Tailor only the installed `workflow` copy with verified terminology, navigation and guide discovery. Document the delta; no embedded grants, secrets or example answers.

Build the [acceptance command](references/acceptance-and-release.md#review-and-repair-pass) and generated scenarios alongside the implementation. Self-review all changes, including delegated files, from caller through permission, commit, recovery and presentation. Repair defects and check normal startup. Obtain [Review A](references/independent-review.md) of test quality; recheck repaired proofs before crediting them.

## VI. Evaluate, repair and rerun

Run native suites, installed journeys, generated scenarios and host regression comparison on the same candidate. Inspect wide and narrow captures. Exercise the installed assistant uncoached where authorized. Obtain independent [Review B](references/independent-review.md) of the implementation, including fresh challenges designed before candidate access.

Reproduce defects, add regressions, repair in V, repeat affected reviews and rerun VI. Continue until proved or specifically blocked. Ask for consequential decisions; continue unrelated approved checks. Missing independent review permits documented self-review and limited handover only.

## VII. Hand over

Give separate verdicts, the [partial results report](references/acceptance-and-release.md#developer-report-of-partial-results), evidence and operator runbook. Unless declined, offer a [guided demonstration](references/acceptance-and-release.md#developer-walkthrough-with-the-production-skill) in isolation with fresh approval for effects. Watching is optional. Stop after handover or demonstration; do not deploy.
