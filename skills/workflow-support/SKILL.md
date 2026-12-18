---
name: workflow-support
description: Assess an agent host and, after developer approval, integrate and test shared workflow support. Use for initial setup, upgrades, or repair in development.
metadata:
  author: Jude Payne
  version: "1.8.0"
  tags: "workflow, host-integration, developer-setup"
---

# Add workflow support to a host

Build the shared capability, not a bespoke process. A second workflow must run without a new page, job, endpoint or deployment. Use the host’s own language, authorization, UI and operational conventions. This development skill does not run business workflows in production. Do not deploy, register live jobs, run production migrations, notify real recipients or make external business writes. Propose exercising real host interfaces with isolated synthetic recipients, test services and local consumers. Get approval for the test boundary and effects first; never assume a test label guarantees isolation.

Explain the route: **discover → plan → consult → agree → implement → verify and repair → hand over**. Keep one plan, initially in conversation. A phase gate requires evidence, not a pause for permission at every step. At milestones report **Proved / Still missing / Next**. After interruption resume from the last verified gate, reconciling any uncertain effects first.

## I. Discover the host and development environment — read only

Distinguish the application from the tools available to build and independently review it. Follow [developer consultation](references/developer-consultation.md); inventory [host regression checks](references/host-regression.md) and [independent review options](references/independent-review.md) without launching tests or reviewers.

Confirm the checkout and whether it is the target or a stand-in. Ask for missing access or conventions; never guess APIs. Inspect [channel policy](references/channels.md), current mode and authenticated control paths.

Read project instructions. Follow [host assessment](references/host-assessment.md) and the [workflow-core](../workflow-core/SKILL.md) 1.8.0 contract. If installed separately, locate the supplied core release. If absent, request it; do not reconstruct it. Keep the choice and map in conversation until approval. Do not install, scaffold, provision or change files during assessment.

- Trace real host requests from authenticated identity to resource checks. Produce the authorization map, including configuration, chat, review evidence, service identities, represented users, revocation and recovery. Compare what a signed-in user can do on a page and through an existing interactive tool. Reuse those checks. Explain and get agreement on any new restriction or disclosure before building it. Trace indirect access too: model-visible files, tool middleware, job parameters, results and exports. Separate model processing and retention from user authorization; never extend interactive delegation to unattended work by inference.
- Assess [optional host facilities](references/optional-facilities.md): application registration, human notifications, and connector operations with event delivery. Prefer the host’s own interfaces. Check direct invocation, waits and event starts independently. Trace one external operation from discovery to invocation without executing it. Distinguish catalogue visibility, callable operations, reviewer grants, release selection, exact worker launch and authorized delivery. Compare actual storage, migrations, scheduler and recovery facilities to target requirements.
- Trace the complete authoring round trip: find publications by description, retrieve exact source, revise, retain drafts, preview, confirm, verify receipts and resume in another session. Cases, examples and child contracts are not source.
- Check for [host skill authoring](references/host-assessment.md#host-skill-authoring). Show whether the workflow assistant can hand off a missing step, recover the candidate and verify a usable release. Report absent or restricted routes explicitly; do not build a skill author by default.
- Open the [screen contract](references/screens.md) and [visual reference](references/visual-reference.md). Map its layouts to the host’s design system and a maintained authenticated form using the [renderer guide](references/review-renderer.md). Include the proposed screen layout, evidence boundaries and any deviations in the proposal. Do not defer interface design to implementation.

**Gate I — separate host and development inventories.** For each capability cite a path and symbol, test or supplied contract. Distinguish verified reuse, proposed addition, blocked and unverified. Separate stand-in evidence from target evidence.

## II. Plan the integration and its tests

**Propose the complete reusable installation by default.** Optional means a host need not supply a facility, not that an available one can be silently omitted. Include each usable facility in the proposed build and demonstration, even if the first example does not need it. Follow the [scope decisions](references/optional-facilities.md#scope-decisions). A first review is a milestone, not the default deliverable. Respect an explicitly narrower request.

Read the [conformance inventory](references/conformance-inventory.md), [exit conditions](assets/acceptance.json) and [acceptance procedure](references/acceptance-and-release.md#review-and-repair-pass) now. Map each capability to **host evidence → proposed adaptation and affected files → actor and authority → test IDs, expected observations and evidence**. Plan the [interaction coverage matrix](references/compositional-testing.md), R1–R15 baseline and reruns, two independent reviews, safe test boundaries, migrations, recovery and an example demonstration. Plan what to adapt in the installed `workflow` client, how it will find the host guide and how to verify the changes.

**Gate II — testable proposal.** Account for every ID. Adapt the test route, not the safety property: e.g. use native alerts if available; if absent, prove the inbox handoff independently and record alert delivery as unavailable. Distinguish proposed exclusions, blocked prerequisites, simulated boundaries and real execution. Do not treat missing permission as missing functionality.

## III. Walk the developer through the proposal

Offer individual guidance or a recommended configuration with exceptions. Use the [decision prompts](references/developer-consultation.md#ask-early-then-adapt) to distinguish established conventions, recommendations and consequential choices. Ask early about independent reviewers, including mechanism, model, access and costs. Present **target, observed evidence, usable first outcome, blockers, decision needed** in conversation. Walk through a concrete user journey and what will change. Show the plan and authorization map. Ask only questions that change the outcome, one policy decision at a time. In plain language explain the options, practical consequences, example and recommendation. Assume no prior workflow knowledge.

Show the current mode or “unknown”. Explain ON (authorized help and human-confirmed actions in chat) versus OFF (protected work on host pages). **Ask for each developer trial: “For this environment, do you want conversational workflow assistance ON or OFF?”** Wait for an explicit answer before implementation or testing. Neither choice changes settings, grants authority nor authorizes unattended work. If ON is blocked ask before narrowing scope. This question is not required for offline reference tests.

**Gate III — decisions.** Record this trial’s choice and decisions separately from approval. For assessment-only requests deliver the proposal and question, then stop. Otherwise keep unapproved paths disabled.

## IV. Refine and agree the plan

Apply decisions to the scope, authority map, client changes, assertion and regression matrices, reviewer arrangements and exclusions. Surface changes and remaining blockers. A developer may approve the presented plan alongside their answers if no material change results.

**Gate IV — explicit approval.** Stop until the developer approves scope, map, test effects and exit conditions. A setup request or mode choice alone is not approval. If evidence later contradicts the agreement, return here for the affected work; never drop a failing check to declare success.

## V. Implement and review

When the developer answers an intermediate policy question, apply and verify the decision, then resume the remaining approved milestones without waiting for another prompt. Treat the answer as a clarification, not a replacement task, unless the developer explicitly changes scope or asks you to pause.

**Before changing host files**, run and record the approved [regression baseline](references/host-regression.md). Then persist the agreed plan, map, progress and evidence links in host development documentation. Prove one review early, then complete the remaining milestones. Reuse working facilities; implement only missing shared operations. Keep code and tests in the host, not these skills. No production dependency on development skills, fixture files or a second model.

1. **Model and operations.** Implement the core contract using the [validation procedure](references/validation-procedure.md) and [storage and operations](references/storage-and-operations.md) for schemas, semantic checks, immutable versions, exact source, trusted review snapshots, child calls, ordered guards, budgets, parallel joins and conditional writes. Reject unsupported features explicitly. Keep departmental names and group mappings out of shared code.
2. **Channels.** Implement [admin policy and confirmations](references/channels.md) using the same server operations for chat and pages. Expose the effective mode, caller scope, operation availability and safe handoffs. Provide draft recovery or portable delivery. Do not implement access control in prompts. Show requested forms inline, including renewals. Require an intentional human action per interactive effect, not a fixed number of clicks. Activation and disablement of automatic starts each need their own authority and confirmation.
3. **Workspace.** Build [the specified screens](references/screens.md), [case monitor](references/case-monitor.md) and [shared review renderer](references/review-renderer.md). Register one **Workflows** entry using native application integration if present, otherwise normal navigation. Use **Workflows** for the heading, with **Workflows** and **Cases** tabs. Call each unit of work a **step**. Use the same labels, evidence and action requirements in preview, protected chat cards and live pages. Keep the complete authorized process map below reviews, confirmations and receipts. Show who acts at every step and handoff. Follow the visual reference’s vertical route, dotted side exits (including “Not taken”), parallel lanes and retry returns; a flat node list fails acceptance. Adapt layout primitives and styling, not the required behaviours.
4. **Execution.** Follow [web and workers](references/web-and-workers.md) for shared submissions, durable dispatch, exact releases, evidence, reminders and reconciliation. Follow [shared execution](references/optional-facilities.md#shared-execution) for approved operations, waits and triggers. Use native human alerts where supported. Never probe an integration with a real business write.

For upgrades, first compare existing operations, schedules, storage, pinned cases, provenance, child links and loop cycles. Preserve local adaptations, historical evidence and work identities. Test active-case resumption and recovery/rollback. Stop rather than rewriting immutable records or inventing a migration.

Build the single acceptance command alongside the implementation. Verify effective mode against the requested choice before business tests. Exercise each journey as it becomes available.

Generate or refresh the safe host-owned `docs/workflow-interface.md` (or advertised locator) from the [interface template](assets/workflow-interface.template.md), including for partial installations. Record [optional facilities](assets/workflow-interface.template.md#optional-host-facilities), including absent or partial support. Include the [skill-authoring route](assets/workflow-interface.template.md#skill-authoring-route) even when unavailable. Verify its claims against installed operations. Where supported, [prove the round trip](references/acceptance-and-release.md#missing-skill-round-trip) from the actual workflow chat profile. Keep internal recovery procedures, secrets and developer commands out of it. Supply a separate operator runbook.

Keep all three shared skills host-neutral. As a finishing touch, tailor only the installed `workflow` copy where useful: verified terminology, navigation, guide locator and operation conventions. Prefer a linked host-owned reference; document the delta. Never embed grants, secrets, sample answers or workflow-specific logic, weaken checks or copy local adaptations upstream.

**Gate V — reviewable build.** Add builder-generated interaction scenarios beyond the supplied assertions. Review the integrated changes including new and delegated files. Trace each approved operation from caller through authorization, storage, recovery and presentation. Repair obvious defects and verify normal startup. Account for anything incomplete; implementation is not acceptance.

**Review A — test quality.** Obtain the [independent test review](references/independent-review.md) against each assertion, generated scenario and regression check. Fix inadequate tests and obtain recheck before crediting them. A missing reviewer permits continued local checks, not independent sign-off.

## VI. Evaluate, repair and rerun

Try to disprove readiness against the agreed plan. Follow the [mandatory E1–E8 procedure](references/acceptance-and-release.md#review-and-repair-pass). Run [all conformance suites](references/conformance-inventory.md) through native handlers, the installed journeys and the full [host regression comparison](references/host-regression.md), not a selected subset. Inspect desktop and narrow screenshots alongside keyboard and browser tests. Verify repeated pinned worker calls, actual chat delegation and form delivery. Never substitute fixture scores for installed execution.

When `workflow` is installed, test an isolated author journey: discovery, new draft, validation, preview, separately confirmed publication and start, two reviewers, monitoring and fresh-session revision. Run uncoached first; record assistance separately. Obtain approval for each effect. A missing client need not block runtime tests.

**Gate VI — evidence, not self-assessment.** Run prescribed and builder-generated scenarios. Compare each ID and planned adaptation with actual observations. On failure reproduce, add a regression, repair in V and repeat VI on the final build. Continue until the agreed checks pass or a specific blocker remains. Never retry an uncertain effect blindly. Ask for decisions that prevent progress; continue independent checks. Report partial scope honestly. Separate model, storage, UI, interactive tools, simulation, real unattended exact-release launch and recovery evidence.

**Review B — implementation.** Obtain a separate [fresh-context acceptance review](references/independent-review.md) of the final build, including independently designed interaction challenges. Return defects to V, repeat affected reviews and rerun VI. If blocked, report partial results rather than approving your own fixes.

## VII. Hand over and offer a demonstration

Report scope and separate verdicts for prescribed assertions, generated interactions, regressions and each independent review. Before offering a demo, give the developer a [report of partial results](references/acceptance-and-release.md#developer-report-of-partial-results) tied to the final build, even if every automated check is green. Supply the full evidence matrix and runbook separately. Only claim success for the scope proved in VI. Unless already declined, ask whether the developer would like a [guided demonstration](references/acceptance-and-release.md#developer-walkthrough-with-the-production-skill). Declining is valid; acceptance never depends on watching a demo. If yes, demonstrate in isolation with fresh approvals for effects. For requested changes return to the affected planning gate and retest.

**Gate VII — handover delivered.** Stop after offering or completing the walkthrough unless further work is requested. Do not deploy.
