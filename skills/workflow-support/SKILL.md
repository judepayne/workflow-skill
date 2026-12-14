---
name: workflow-support
description: Assess an agent host and, after developer approval, integrate and test shared workflow support. Use for initial setup, upgrades, or repair in development.
metadata:
  author: Jude Payne
  version: "1.6.1"
  tags: "workflow, host-integration, developer-setup"
---

# Add workflow support to a host

Build the shared capability, not a bespoke process. A second workflow must run without a new page, job, endpoint or deployment. Use the host’s own language, authorization, UI and operational conventions. This development skill does not run business workflows in production. Do not deploy, register live jobs, run production migrations, notify real recipients or make external business writes. Propose exercising real host interfaces with isolated synthetic recipients, test services and local consumers. Get approval for the test boundary and effects first; never assume a test label guarantees isolation.

## 1. Establish the target and channel choice

Explain the route: **assess → agree the full development scope → prove one review → integrate and exercise the remaining capabilities → review, repair and retest → hand over**. Confirm the checkout and whether it is the target or a stand-in. Ask for missing access or conventions; never guess APIs. Read the current [channel policy](references/channels.md). Show the current mode or “unknown” and explain ON (authorized help and human-confirmed actions in chat) versus OFF (protected work on host pages).

**Ask before implementation and before the first test of every developer trial: “For this environment, do you want conversational workflow assistance ON or OFF?”** Wait for an explicit answer. Carry it through that trial only. Record the choice; it is not permission to change settings or implement code. For assessment-only requests, assess read-only first and include the question in the proposal. This gate is for host trials, not offline reference tests. If ON cannot be delivered, identify the blockers and ask before narrowing the trial. Neither mode authorizes unattended execution.

## 2. Assess read-only, then stop for approval

Read project instructions. Follow [host assessment](references/host-assessment.md) and the [workflow-core](../workflow-core/SKILL.md) 1.6.0 contract. This support patch does not change the portable format. If installed separately, locate the supplied core release. If absent, request it; do not reconstruct it. Do not install, scaffold, provision or change files during assessment.

- Trace real host requests from authenticated identity to resource checks. Produce the authorization map, including configuration, chat, review evidence, service identities, represented users, revocation and recovery. Compare what a signed-in user can do on a page and through an existing interactive tool. Reuse those checks. Explain and get agreement on any new restriction or disclosure before building it. Separate model processing and retention from user authorization; never extend interactive delegation to unattended work by inference.
- Assess [optional host facilities](references/optional-facilities.md): application registration, human notifications, and connector operations with event delivery. Prefer the host’s own interfaces. Check direct invocation, waits and event starts independently. Trace one external operation from discovery to invocation without executing it. Distinguish catalogue visibility, callable operations, reviewer grants, release selection, exact worker launch and authorized delivery. Compare actual storage, migrations, scheduler and recovery facilities to target requirements.
- Trace the complete authoring round trip: find publications by description, retrieve exact source, revise, retain drafts, preview, confirm, verify receipts and resume in another session. Cases, examples and child contracts are not source.
- Check for [host skill authoring](references/host-assessment.md#host-skill-authoring). Show whether the workflow assistant can hand off a missing step, recover the candidate and verify a usable release. Report absent or restricted routes explicitly; do not build a skill author by default.
- Open the [screen contract](references/screens.md) and [visual reference](assets/workspace.html). Map its layouts to the host’s design system and a maintained authenticated form using the [renderer guide](references/review-renderer.md). Include the proposed screen layout, evidence boundaries and any deviations in the proposal. Do not defer interface design to implementation.

**Propose the complete reusable installation by default.** Optional means a host need not supply a facility, not that an available one can be silently omitted. Include each usable facility in the proposed build and demonstration, even if the first example does not need it. Follow the [scope decisions](references/optional-facilities.md#scope-decisions). A first review is a milestone, not the default deliverable. Respect an explicitly narrower request.

Lead with **target, observed evidence, usable first outcome, blockers, decision needed**. For each capability cite a path and symbol, test or supplied contract. Mark verified reuse, proposed addition, blocked or unverified. Separate simulation from real execution and stand-in acceptance from target acceptance. Include the map, affected files, tests, exclusions and a practical demonstration. Ask only questions that change the proposed outcome, one policy decision at a time.

**Present the proposal in the conversation. Stop for developer approval of this scope and map.** A setup request or channel choice is not approval. If assessment-only, finish here. Leave unresolved capabilities disabled. If later evidence contradicts the map or expands scope, return for approval before proceeding.

## 3. Implement the approved scope

Record the map in host development documentation. Reuse working facilities; implement only missing shared operations. Keep code and tests in the host, not these skills. No production dependency on development skills, fixture files or a second model.

1. **Model and operations.** Follow [storage and operations](references/storage-and-operations.md) and core for schemas, semantic checks, immutable versions, exact source, trusted review snapshots, child calls, ordered guards, budgets, parallel joins and conditional writes. Reject unsupported features explicitly. Keep departmental names and group mappings out of shared code.
2. **Channels.** Implement [admin policy and confirmations](references/channels.md) using the same server operations for chat and pages. Expose the effective mode, caller scope, operation availability and safe handoffs. Provide draft recovery or portable delivery. Do not implement access control in prompts. Show requested forms inline, including renewals. Require an intentional human action per interactive effect, not a fixed number of clicks. Activation and disablement of automatic starts each need their own authority and confirmation.
3. **Workspace.** Build [the specified screens](references/screens.md), [case monitor](references/case-monitor.md) and [shared review renderer](references/review-renderer.md). Register one **Workflows** entry using native application integration if present, otherwise normal navigation. Use **Workflows** for the heading, with **Workflows** and **Cases** tabs. Call each unit of work a **step**. Use the same labels, evidence and action requirements in preview, protected chat cards and live pages. Adapt layout primitives and styling, not the required behaviours.
4. **Execution.** Follow [web and workers](references/web-and-workers.md) for shared submissions, durable dispatch, exact releases, evidence, reminders and reconciliation. Follow [shared execution](references/optional-facilities.md#shared-execution) for approved operations, waits and triggers. Use native human alerts where supported. Never probe an integration with a real business write.

For upgrades, first compare existing operations, schedules, storage, pinned cases, provenance, child links and loop cycles. Preserve local adaptations, historical evidence and work identities. Test active-case resumption and recovery/rollback. Stop rather than rewriting immutable records or inventing a migration.

## 4. Prove it, review your work and hand over

Use [acceptance and release](references/acceptance-and-release.md). Verify the chosen mode before testing. Run core and snapshot vectors through native handlers. Test both channels, two workflows, the parent/child pair, denials, stale actions, races and restarts. Inspect desktop and narrow screenshots alongside keyboard and browser tests. Verify real pinned worker behaviour on repeated inputs and verify delegation and form delivery in the actual chat profile. Record actual commands and outcomes; a static prototype, fixture pass or simulated launch is not host acceptance.

**Review and fix your own implementation before handover.** Follow the [review and repair pass](references/acceptance-and-release.md#review-and-repair-pass) at each milestone and across the final integrated changes. You own the result even when work was delegated. Passing tests or another reviewer’s approval do not replace this pass.

Generate or refresh the safe host-owned `docs/workflow-interface.md` (or advertised locator) from the [interface template](assets/workflow-interface.template.md), including for partial installations. Record [optional facilities](assets/workflow-interface.template.md#optional-host-facilities), including absent or partial support. Include the [skill-authoring route](assets/workflow-interface.template.md#skill-authoring-route) even when unavailable. Verify its claims against installed operations. Where supported, [prove the round trip](references/acceptance-and-release.md#missing-skill-round-trip) from the actual workflow chat profile. Keep internal recovery procedures, secrets and developer commands out of it. Supply a separate operator runbook.

When `workflow` is installed, guide an isolated author through discovery, a new draft, validation, preview, separately confirmed publication and start, two reviewers, monitoring and a fresh-session revision. Run uncoached first; record assistance separately. Obtain approval for each effect. A missing client need not block runtime tests.

At milestones report **Proved / Still missing / Next**. Separate model, storage, UI, interactive tools, simulation, real unattended exact-release launch and recovery evidence. Continue within approved scope without per-commit approvals. Reconcile the result against every proposed capability, including exclusions. If an unresolved decision prevents further progress, ask the next specific question rather than silently ending the installation. Respect explicit exclusions. Label a partial handover as partial; never describe the installation as complete while approved work is outstanding.
