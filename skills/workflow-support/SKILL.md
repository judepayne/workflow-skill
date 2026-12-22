---
name: workflow-support
description: Assess an agent host and, after developer approval, integrate and test shared workflow support. Use for initial setup, upgrades, or repair in development.
metadata:
  author: Jude Payne
  version: "3.2.0"
  tags: "workflow, host-integration, developer-setup"
---

# Add workflow support to a host

Build once. A second workflow needs a definition, not another page, job, endpoint or deployment. [Keep chat unchanged](references/requirements/storage-and-operations.md#one-service-unchanged-chat-dedicated-workflows-ui): keep ordinary chat and its model routing working throughout installation, review and handover. Extend the assistant through tools; put workflow UI in Workflows. [Scripted models are test-only](references/requirements/channels.md#preserve-ordinary-chat). Development only: no deployment, production migrations, live jobs, real recipients or external business writes. Verify isolation before exercising approved effects. Stop for developer agreement if authority, scope or risk changes.

## Choose the next reading by role and task

- **Process:** follow the stages below. The implementer owns construction and repeatable tests. A fresh reviewer challenges the [written design](#v-design-and-independently-review) in V. A different independent reviewer starts at [VII](#vii-review-and-repair) with the approved brief, not the installer’s records.
- **Principles:** scan the [index](references/principles/index.md) when planning. Open the linked PR files for the decision at hand; do not preload the directory. GOOD and AVOID explain decisions. The [screen designs](references/requirements/screens.md#design-references) set the required visual composition.
- **Requirements:** [workflow-core](../workflow-core/SKILL.md) owns language semantics. Host obligations live in [integration](references/requirements/host-integration.md), [validation](references/requirements/validation.md), [shared operations](references/requirements/storage-and-operations.md), [channels](references/requirements/channels.md), [screens](references/requirements/screens.md), [execution](references/requirements/execution-and-recovery.md) and [optional facilities](references/requirements/optional-facilities.md). Resolve conflicts before building the affected capability. Examples never override rules.
- **Verification:** follow the [ten installed journeys](references/verification/acceptance-and-release.md#installed-journeys) as capabilities land. Observe presentation during those journeys; automate technical controls in the host suite. All three are required. Selective reading does not narrow required coverage. Track it in [one record](references/verification/evidence.md#coverage-matrix).

At each gate report **Proved / Still missing / Next**. Resume from the last verified gate after interruption or clarification. Reconcile uncertain effects before proceeding.

## I. Assess — read only

Implementer: confirm the checkout, project instructions and whether it is the target or a stand-in. Locate core 1.11.1 and, for conversation, [workflow](../workflow/SKILL.md) 1.14.0. Request missing sources. Follow [assessment](references/process/assessment.md), including ordinary author retrieval, effective channel limits, optional facilities and [screen references](references/requirements/screens.md#design-references). Inventory [regression tools](references/verification/host-regression.md) and independent browser and source access. Cite evidence, proposals, blockers and unknowns. No edits, tests or delegation.

## II. Plan

Implementer: [map the complete installation](references/process/assessment.md#plan-the-installation) and agree observable boundaries. Include rule ownership, prerequisites, affected files and risks. [Check path feasibility](references/verification/evidence.md#path-feasibility) before building: can the approved actors reach each checkpoint and distinguish the wrong result? Keep one plan.

## III. Consult

Implementer and developer: show the journey, plan and authority map in conversation. Follow [consultation](references/process/consultation.md), including independent review arrangements, costs and the explicit [ON/OFF choice](references/process/consultation.md#ask-then-verify) before testing or implementation. Record decisions separately from approval. Stop here for assessment only.

## IV. Agree

Wait for [explicit developer approval](references/process/consultation.md#approval) of the installation plan, authority, test effects, exclusions and exit conditions. This permits design, not construction.

## V. Design and independently review

Implementer: write a [comprehensive technical design](references/process/design-review.md) for all required functionality and both software architecture prescriptions in this host. Save it separately from the plan as the durable implementation reference. A fresh design reviewer assesses **completeness and correctness** independently. Resolve material findings, obtain independent clearance and secure developer approval of the resulting revision before coding.

## VI. Implement and demonstrate

Implementer: follow [construction milestones](references/process/implementation.md). Establish the unchanged baseline before edits. Analyse invariants, changing facts, interruption and recovery before each implementation milestone. Build the first complete human journey early. Check the [working visual prototype](references/process/implementation.md#working-visual-prototype) before extending the renderer across surfaces. Complete workspace, conversation, workers and authoring. Review architecture, implementation correctness and completeness, test quality and test completeness. Close feasible gaps, run the full builder command and freeze the candidate, tests and evidence separately. Hand off safe user instructions without findings.

## VII. Review and repair

Independent reviewer: [browser first, then source and tests](references/process/independent-review.md). Compare fresh captures [side by side with the designs](references/verification/browser.md#visual-fidelity). Independently report the [four assessments](references/verification/evidence.md#four-assessments) at each checkpoint. Record the initial verdict before scoring repairs. Include private challenges, the separately authorised live conversation (B10) and [cold-start authoring](references/verification/acceptance-and-release.md#cold-start-authoring).

Implementer and reviewer: follow [checkpoint and stopping rules](references/process/repair-and-handover.md#repair-and-final-review). At most two consolidated repair rounds, each followed by fresh independent review. Require the full command and complete review on the same final candidate, including host regressions and screen evidence. Stop early when all gates hold. Missing independent assurance permits limited handover only.

## VIII. Hand over

Implementer: give [separate verdicts, evidence, remaining gaps and operator instructions](references/process/repair-and-handover.md#developer-report-of-partial-results). Unless declined, offer a [guided demonstration](references/verification/acceptance-and-release.md#developer-walkthrough-with-the-production-skill) in isolation with fresh approval for effects. Watching is optional. Stop after handover or demonstration; do not deploy.
