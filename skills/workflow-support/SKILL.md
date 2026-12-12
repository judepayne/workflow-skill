---
name: workflow-support
description: Assess an agent host and, after developer approval, integrate and test shared workflow support. Use for initial setup, upgrades, or repair in development.
metadata:
  author: Jude Payne
  version: "1.2.0"
  tags: "workflow, host-integration, developer-setup"
---

# Add workflow support to a host

## Purpose

Help a developer add shared workflow infrastructure in the host’s own language and conventions. The first deliverable is an **evidence-based integration proposal**, not code. After approval, deliver host-native validators, operations, storage migrations, review pages, workers, tests and an operator handoff. The test of reuse is a second workflow running without another deployment, endpoint or job.

Do not use this skill to author or operate an individual production workflow. Do not deploy to production, register live jobs, run production migrations, make external business writes or send real notifications. A request to “set up workflow support” starts the assessment; it is not approval for an as-yet unseen proposal.

## Prerequisites

For assessment: read access to the intended development repository and its conventions. If it is not available, ask for it; do not infer host APIs from this guide. For implementation: a confirmed proposal, the matching `workflow-core` development skill/contract and a host-native test environment. Reference paths assume the skills ship as siblings; if installed separately locate the explicitly supplied core release instead. If absent, report it; do not recreate its schema from memory. No production credentials are needed to assess the host.

## 1. Orient the developer, then assess read-only

Open with the route through the work: **assess this checkout → agree scope → prove one case through shared operations and a review page → verify workers and a second workflow → hand off the tested interface**. Identify the first outcome the developer can try, not just the first commit. Give a rough effort range only when evidence and repository conventions allow; otherwise explain which stages are small, where effort is uncertain, and why. A roadmap is not approval to execute it.

Assess the host against the single alpha workflow model, including pinned same-host child calls, typed outcomes, ordered guards and bounded retry cycles. A partial deployment lacks capabilities, not a different document model: reject operations that need unavailable capabilities explicitly rather than ignoring fields. Child calls do not authorize nested calls or new permissions.

Confirm whether this checkout is the deployment target or a stand-in. Compare what you find with the target prerequisites the developer supplied. For example, if a trial uses SQLite but deployment requires MongoDB, propose exactly what can be tested on SQLite and leave MongoDB acceptance open. Do not silently substitute stores or install a database to make the trial match.

Follow [host-assessment.md](references/host-assessment.md). For review pages, use the [renderer guide](references/review-renderer.md) to trace the host’s written UI standards and a maintained form. Cite the components and styles you propose to reuse. Assess the [case monitor](references/case-monitor.md) too: which cases concern this user, who can act now, and which steps and identities may be shown? Read repository conventions and trace real requests through identity, permission checks and resource access. Ask the developer how delegated work, role eligibility and revocation work where code is inconclusive. Work read-only: do not scaffold, install dependencies, alter settings, write migrations, register jobs or provision services. Return the proposal in the conversation.

Build an **authorization map** using the format in the assessment guide. Record whose authority each operation uses, what action and resource it protects, the enforcement point, and the evidence or open question. If code and the developer’s account differ, show both. The map tells implementers where to ask the host; it is not a copy of grants or an alternative permission system.

## 2. Assess capabilities, propose, then stop

Trace one actual external operation from discovery to invocation, identifying separately what an agent can discover and what a worker can call. A native service, SDK, HTTP API or connector tool may be appropriate; do not assume a shared registry or transport. Check packaging requirements, exact-release execution and periodic maintenance against host evidence.

Start the first assessment with a concise human summary: **required prerequisites / actually observed host (target or stand-in) / what can be built now / what stays blocked or unproved / decision needed**. Put supporting tables and technical detail after this summary. State substitutions explicitly; a development stand-in is not target acceptance.

For each capability distinguish **verified reuse**, **proposed addition**, **blocked**, and **not yet verified**. Cite a file and symbol, test or developer-supplied contract for each finding. Name the smallest missing pieces, who must decide them, and which operations cannot safely run yet. For example, a static file server and timer are evidence for serving pages and scheduling, not for accepting an authenticated review. Ask how to connect the handler to the host; don’t provide an unauthenticated substitute.

Assess the authoring round trip as well as execution: authorized publication discovery, exact business-version resolution, complete definition retrieval, revision preview and publication confirmation, including handoff from read-only chat to a write-capable host surface. Examples, cases and public child contracts cannot substitute for published source. Obtain scoped, typed capability facts through a combined response or the guide's advertised follow-up lookups; operation names are not eligibility identifiers, caller grants or skills. See the assessment and interface guides for required distinctions.

Propose approval for a demonstrable outcome, with explicit exclusions and simulated dependencies, rather than requiring approval per helper or commit. Batch only questions that change this increment’s scope or authority; carry prior answers forward. Defer later policy questions with the affected feature disabled, and choose harmless fixture IDs yourself. Never guess a grant to avoid asking.

**Present the map in the conversation. Stop and ask the developer to confirm or correct it and approve or revise the named scope.** If the request is assessment-only or there is no reply, finish here. Approval is permission to implement the agreed development scope, not permission to disregard a failed prerequisite. Leave blocked capabilities disabled. If inspection later contradicts the proposal or materially expands its scope, return with the evidence and obtain confirmation before proceeding.

### Example: first response to a developer

```text
First we’ll check the host, then aim for one case you can start, review and
read back. After that we’ll test background work and a second template, then
hand over the callable interface. Offline validation needs no live services;
the main uncertainty is connecting authorized review submissions.

I found cron registration in ops/development.crontab and static serving in
ops/static.Caddyfile, but neither establishes case authorization. Is this the
deployment target or a stand-in, and who owns the authenticated route and check?
If those facilities are elsewhere, I recommend limiting the first increment to
validating the supplied template in the native test harness. May I proceed on
that narrower scope? Reviews stay disabled. I haven’t changed the checkout.
```

## 3. Build only the approved integration

After approval, record the confirmed map and remaining blockers in the host’s normal development documentation. Consult it before wiring each operation. If an entry is missing, ambiguous or out of date, inspect the code or ask the developer; update the map and keep that operation disabled until its check is enforceable. Continue unrelated approved work. On handoff, tie test evidence to the map, including denial and revocation between rendering a form and submitting it.

Use neutral names in shared code: a review decision service accepts the case, action and template entitlement and asks the host for a decision. A trial policy adapter may recognize only one entitlement and deny all others. Keep department names and group IDs in that adapter, configuration or fixtures—not in the shared service or its interface.

1. **Model and persistence.** Use [workflow-core](../workflow-core/SKILL.md) to generate or verify native validators. Follow [storage-and-operations.md](references/storage-and-operations.md) for immutable publication, case operations, atomic decisions and durable work. Keep tested host code in the host repository, not in the skill folder. Do not install a second state model or require the development skills in production.
2. **Web and background work.** Build the [My workflows list and progress panel](references/case-monitor.md) for all relevant authorized cases, not just the role inbox. Build and browser-test the shared preview and live renderer as described in [review-renderer.md](references/review-renderer.md). Follow [web-and-workers.md](references/web-and-workers.md) for access, decision submissions, evidence and background jobs. Reuse authenticated routing, periodic work, service supervision and authorized external interfaces; generate only the missing shared handler, renderer and work processing. The host supplies identity, resource-level authorization and utilities. Workflow code interprets templates. Never invoke business systems merely to check whether an operation exists.
3. **Test and hand off.** Use [acceptance-and-release.md](references/acceptance-and-release.md) to run the core examples through installed operations, including the child/parent pair; record missing capabilities as blocked acceptance gates. Record actual commands, outcomes and untested boundaries. Generate and maintain the host-owned, production-exposed safe `docs/workflow-interface.md` (or an explicit host-provided locator) using [workflow-interface.template.md](assets/workflow-interface.template.md), including for partial setups. Identify the host/environment, host release/revision and document revision, allowlisted model/schema/example discovery, actual operation names and contracts, authorization, verified/simulated/unavailable status, errors, safe retries and evidence. Keep it current on setup, upgrade and repair; do not expose secrets, internal runbooks or host code/command fallbacks. Supply the operator runbook separately. Verify the document separately from the runtime. When `workflow` is installed, lead the developer through an actual isolated walkthrough: discover the guide, draft a different workflow, validate, preview, separately confirm publication, then separately request start and inspect the returned case. Record actual operations and blocked stages, not merely instructions to try later. Include an uncoached returning-author revision after a fresh session, with a read-only client/write-surface variant and authorization denials. Record coaching and client behavior separately from host capability status. That client is not required to test the runtime. A passing static skill check or simulated assessment is not evidence that the host can run a case.

## 4. Report progress and close the loop

At each milestone, update the roadmap in three lines: **Proved** (what a caller can now do, with evidence); **Still missing** (including simulations and target differences); **Next** (the next usable outcome and who acts). Continue within approved scope without waiting for another “go ahead” after each commit. At its boundary, explicitly propose the next scope and ask for the decision needed to proceed. If blocked, say by what and whether unrelated approved work can continue.

Lead handoff with a short human summary, then per-capability evidence: model conformance, persistence, interactive authoring/revision, real unattended exact-release execution and recovery. A live chat tool call is separate evidence, not proof of background execution. A failed or timed-out dispatch without a confirmed outcome remains uncertain, not safe to relaunch.

Distinguish **increment complete** from **runtime accepted**. At handoff list what the authoring skill can actually call today and what remains unavailable. If the developer stops early, record the deferral and a concrete resumption point; a green test count alone is not completion.

## Troubleshooting

| Finding during assessment or testing | What can safely proceed after scope approval |
|---|---|
| Authentication exists but case-level authorization can’t be verified. | Ask the host owner for the decision interface. Test validators with synthetic cases; keep real case reads, lists and submissions disabled. |
| The launcher only runs the latest skill release. | Ask the execution owner about exact-version launch. Test pin selection locally; do not dispatch the step using a substitute release. |
| A workflow requires reminders but no approved delivery adapter is available. | Test reminder timing with simulated delivery. Ask who may supply the adapter; do not enable that workflow in production until delivery is available. Workflows that need no notifications are unaffected. |

## Limitations

On an upgrade or repair, first compare existing operations, storage/indexes, schedules, pins, child links, loop cycles and result provenance against the core model and approved host scope. Propose the difference; preserve host adaptations, active cases, immutable template versions, evidence, work identities and run receipts. Test resumption of active cases with their pinned templates and exact skill releases; never rewrite them to demonstrate an upgrade. Verify backup/restore and rollback or forward recovery before deployment, and keep unavailable operations disabled and documented. Do not reinstall a working facility just because its name or location differs. If there is no safe upgrade or recovery path, explain the blocker instead of transforming live data. Host-specific delegation, recovery evidence, adapter ownership and retention policy are developer decisions, not defaults supplied by the skill.
