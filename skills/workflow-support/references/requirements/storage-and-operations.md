# Storage and shared operations

Use the approved authorization map and host conventions. Enforce each operation on the server for the verified actor, represented user, channel, action and resource. Unknown authority fails closed. Revisit unexpected gaps with the developer rather than inventing privileges.

## One engine, many consumers

Apply [PR-01 rule ownership](../principles/PR-01.md) and [PR-02 effect-free computation](../principles/PR-02.md).

Implement [workflow semantics](../../../workflow-core/references/model.md) once, in a deterministic component independent of host I/O. This is a responsibility boundary, not a required file layout, API or separate service.

- **Engine:** given a definition, case or start inputs, proposed event and explicit facts (time, identities, releases, evidence), return a refusal or the proposed case, decision evidence and intended effects. Share definitions and evaluators across validation, inspection, transitions and explanations. No database, clock reads, model calls, dispatch or permission grants inside the engine.
- **Host service:** authenticate, authorize, supply trusted facts and filter results for each audience. Preview and confirmation use the same computation as execution without committing or dispatching. Label sample facts; stop at unknowns. At commit recheck authority and freshness, recompute and require fresh confirmation for material changes. Persist atomically, then let workers perform authorized intents.
- **Consumers:** web, chat, maps and workers use service results. Format and translate, but never recompute routes, remaining retries, returns or consequences. Explain history from recorded decisions, not today’s rules.

**One authority per rule.** Identify the owner, facts, callers and enforcement boundary for each business decision. Reuse the host's authorities rather than adding competing ones. Share effective eligibility across discovery, dependency checks, task access, notifications and dispatch, with explicit differences for action, resource, channel and time. Resolve capabilities and pins once per decision from current facts. Bind consequences including newly entered branches. Derive verification observations from actual engine entries, not snapshots of still-active steps. Use one provenance validator for producing operations and visits, one [status projection](#operational-status) and one [map renderer](screens.md#process-map). A recheck calls the same rule with fresh facts; it does not reuse an old grant. Independent test expectations must not call that rule for the answer.

Prove the engine in isolation. With fixed facts, compare preview, confirmation and committed business values, route, budget and intents. Check zero preview effects and independently verify actual delivery. Agreement between consumers does not prove the business result.

## One service, unchanged chat, dedicated Workflows UI

Keep these responsibilities separate ([PR-32](../principles/PR-32.md)):

```text
Existing conversation → workflow skill → authorised host tools ─┐
                                                               ├→ shared host service → engine
Dedicated Workflows application → authenticated operations ─────┘
```

- **Conversation stays native.** Install the skill and register tools through existing extension points. Do not change the conversation interface, layout, navigation, composer, transcript, history renderer or styles. No workflow button, mode, panel, embedded app or custom message type, even for eligible users or only while ON. Preserve ordinary model selection, unrelated tools and conversations. A workflow request starts with the user's intent, not a UI switch.
- **Tools provide capability.** Expose the permitted [operations](#expose-one-service) to the existing assistant, not just help, references or catalogue search. Include scoped case participation and actionable work, progress, history and receipt lookup; enable authoring, checks and preparation under [channel policy](channels.md#channel-policy). Return structured, disclosure-safe facts and limits. The assistant answers in ordinary language. A link can supplement an answer; it cannot replace an available authorised read.
- **Workflows owns workflow UI.** Put lists, diagrams, private evidence, forms, activity and receipts here. Use an existing generic trusted confirmation only if it already meets the full contract without conversation changes. Otherwise transfer the exact proposal to the authenticated application for review and confirmation. Never interpret model output or a chat message as consent.

Both paths call the same service with independently verified caller and channel. If an extension point, safe disclosure or trusted handoff is missing, report that operation as limited and consult the developer. Do not build a replacement chat experience or widen access.

## Capability discovery

Apply [PR-05 capability evidence](../principles/PR-05.md), [PR-06 complete prerequisites](../principles/PR-06.md) and [PR-08 revalidation](../principles/PR-08.md).

Give chat, pages and dependency checks one read-only, structured view over existing catalogues, permissions and operation contracts. No duplicate registry or entitlement system. Support focused queries by category, purpose or exact identifier, with details and pagination on demand. Derive identity and scope server-side. Never probe by invocation.

Return environment, revision or as-of time, scope and completeness per source. For each visible match distinguish installation, enablement, typed contract and limits, channel, execution mode, exact release support and current resource authority. Separate review eligibility from personal grants and interactive from unattended use. Give safe reasons and next checks. Preserve independent results on partial failure. Incomplete, denied, stale or failed discovery cannot establish absence. Never leak hidden entries through counts, errors or suggestions.

During validation and preview, resolve **every declared dependency and its mandatory operational prerequisites**, even if the assistant skipped discovery. Trace actual host execution, including indirect prerequisites the definition omits. Check effective identities, native contracts, eligible reviewers, required producers as well as consumers, delivery and correlation. Reuse authoritative host facts; neither authors nor models supply readiness verdicts. Distinguish missing evidence from confirmed incompatibility and facts knowable only at runtime from known blockers. Do not promise future uptime. Report per step: verified fit, incompatible, unavailable, restricted or unverified. Do not infer technical suitability from a name. Check child versions, skill selectors, destinations, triggers and operations in their intended contexts. Refresh at publication and reauthorize at use; a discovery result neither pins a release nor grants access.

## Business verification

Apply [PR-27 business intent](../principles/PR-27.md).

Keep one host-owned publication proposal alongside the executable definition: exact base and candidate revision, requirements, scenarios, reports, disclosure choice and author acceptance. Default to opaque case IDs. A searchable reference needs an approved start-input key and audience, never a guessed label. Preserve the proposal through private save, recovery, authorized transfer, preview and confirmation. Pin disclosure to the immutable publication, subject to current access. Carry expectations into revisions, not consent; recheck the key and audience. Bind reports to exact candidate content and revision, expectation and scenario versions, and relevant dependency facts. Changes make old proof historical. Recheck on resume and before publication; protect evidence like the draft.

Use the host’s preview interface, not a new programming language. A scenario has a business label, synthetic stimuli and separate expected observations. Bind observations to unambiguous steps, branches and visits; flag broken references after edits. Run [core simulation](../../../workflow-core/references/model.md#simulation) without giving expectations to the engine. Compare the trace deterministically. Support only outcome, exact returned fields or absence, values presented at a named visit, visit counts or limits and intended effects with their arguments and counts. Distinguish omitted, empty and false. No expressions or scripts. A promised return cannot be inferred from stored data.

Report **pass, mismatch or unverified** with expected, observed and visit. A third correction breaches a limit of two even if its result is missing. Never count missing, partial, stale or blocked evidence as a pass. Passing samples prove neither all paths nor provider behavior.

### Publication gate

Beyond validity and host authorization, require all three for the exact candidate:

1. Every mandatory direct and indirect prerequisite [verified](#capability-discovery) for its intended mode. Recompute at confirmation. Refuse without publishing if incompatible, unavailable, restricted or unverified; explain safely. A simulation is not evidence of operational readiness.
2. Every agreed executable expectation passed by the verifier. Recompute or check host-held proof, never imported pass flags.
3. Every other agreed requirement explicitly reviewed and accepted by the author against the actual proposal (e.g. intended team versus assigned team). This can be part of bound publication confirmation, not another ceremony. Human review cannot override 1 or 2.

Only explicitly advisory observations are nonblocking. Preserve the agreed checklist on transfer and revision. Missing coverage, disagreement or uncertainty keeps the draft editable but unpublished. Only the author may change requirements; changes invalidate prior proof and consent.

## Store

Use [core case semantics](../../../workflow-core/references/instance.md) and [native validation](validation.md). Keep host receipts, delegation, protected offers and recovery metadata separate. Use repeatable migrations, unique case and operation IDs, and immutable unique `(id, version)` publications. Preserve referenced releases and test existing case resumption. Check query plans for authorized lists, outstanding work, expiring claims and scheduled visits including branches.

## Expose one service

Use the host’s registry or approved equivalent. Document real inputs, outputs, authority, errors and retry guarantees. Chat, pages and jobs use these operations, never raw storage. Each operation requires its own permission, not necessarily a separate endpoint. Apply [channel and confirmation rules](channels.md#trusted-interactions) to interactive requests.

| Operation | Server obligation |
|---|---|
| Find workflows | Search visible publications by ID and supported descriptions. Disambiguate names and versions. Document ordering, pagination and incomplete results. Filter counts and errors too. |
| Find my work | Resolve the authenticated person's evidenced relationships (started, participated, actionable now) independently of monitoring rights. Return permitted cases once, visible branches, current responsibility and scope/completeness across pages. Do not infer participation from visibility or grant access from participation. |
| Read source | Return the exact authorized publication with content identity. A child contract, example or case cannot substitute. Distinguish missing access, unavailable read and technical failure without disclosing hidden resources. |
| Draft and validate | Validate before saving when requested. Bind the exact revision, content and checks to the original save receipt. Recover or transfer only under explicit authority. Report changed bases and precise errors. |
| Preview and verify | Draw readable blocked drafts with safe remedies. Show scoped dependency and scenario results without effects. |
| Publish | Require [confirmation](channels.md) of exact base, content and version. Revalidate dependencies, entitlements, selectors, deployed operation contracts and resource scope. Reject duplicate versions and silent rebases. Return immutable readback; do not start. |
| Project process | Supply a read-only, version-bound [map](screens.md#process-map) without requiring source access. Filter actors, actions, conditions, destinations, prior evidence and child details before delivery. Authorize what the route itself reveals: suppress or collapse sensitive paths, selection, bypasses, counts and downstream clues into a neutral partial view if they would reveal a hidden decision. Apply the same limits to explanations and accessible alternatives. Recheck on revision, subject or authority change. Never expose private source or grant execution through this read. |
| Start | Recheck current readiness for the selected publication, typed inputs, resources and pins before accepting work. Create one revision-1 case with entry schedules and work intents per confirmed request. |
| Activate, invoke, consume | Use [shared execution](execution-and-recovery.md#shared-execution). Discovery and publication grant neither activation nor runtime permission. |
| List, inspect, open | Filter queries, history and evidence per caller. Compute current eligibility using the [monitor](screens.md#cases-and-monitoring); reading neither reserves nor decides work. |
| Apply event | Require an eligible reviewer and trusted offer, matched run or trusted delivery. Enforce host request protections. Accept only declared editable fields, event and freshness identifiers from the reviewer, never actor, destination or evidence. Commit as below. |
| Child contract and execution | The host validates the exact private definition, including calls inside branches. Return only the permitted public signature and callability verdict. Contract readers need no source permission. Block unresolved eligibility. Separately authorize parent and child execution; persist start intent and verify child, version, visit and typed outcome. |
| Reconcile | Audit the authorized decision and evidence for the affected operation under [recovery rules](execution-and-recovery.md#durable-dispatch). |

## Review context

Apply [PR-16 provenance](../principles/PR-16.md) and [PR-26 previous versus current work](../principles/PR-26.md).

For each returning review use the immutable offer behind the **immediately preceding committed review** of that decision, never an expired, superseded or losing offer. Establish the exact values by verified field lineage or a trusted snapshot of that commitment. Match the case, pinned definition, logical step and group/branch across ordered visits, including a fresh parallel round. Verify each offer against its own producing visit and attempt. Reused lane names, equal values, matching labels or a prior receipt alone establish no relationship. Across steps require an explicit link. Do not substitute the latest edit, current case data, another lane, an older visible visit or another reviewer’s private evidence.

Establish which fields represent the reviewed subject from verified form bindings or an explicit host mapping, including multi-field offers and different review steps. Check this during authoring. Resolve ambiguities with the author before relying on a comparison; never infer correspondence from position or matching values.

Reauthorize prior and current evidence separately for this viewer, action and channel, including at confirmation, reload and delayed delivery. Compare authorized values exactly. Distinguish first visit, comparable, missing and restricted context without revealing hidden facts. Never claim equality from missing or redacted values. If required decision evidence cannot be shown, withhold the action. Bind the comparison to the [trusted offer](channels.md#trusted-interactions); never carry over consent. This is a host projection, not a new workflow field, permission or automatic snapshot write.

## Operational status

Apply [PR-22 evidence-backed status](../principles/PR-22.md). A live poll is not proof of delivery coverage. Account for required source, transport and consumer health. Show an established interruption on affected work even while polls continue. If attribution is uncertain, do not infer a cause or report a healthy wait without evidence.

Return one authorized status per visible current visit through list, detail, map and chat. This is a projection, not a new workflow state or transition. Resolve the pinned step, case, group visit, branch, visit and attempt against [execution evidence](execution-and-recovery.md#operational-evidence) for the exact operation or run. Include activity, exceptional condition if any, safe reason and observation time with freshness limit. Never send raw diagnostics. Apply disclosure to the status itself as well as its reason.

Use the latest authoritative evidence for this visit, not the furthest stage ever seen. Never infer trouble from elapsed time.

| Activity | Required evidence |
|---|---|
| Human review | Current person step, even if overdue. This does not imply viewer eligibility. |
| Agent queued | Fresh queue membership for this agent operation, not just an intent or claim. |
| Agent running | Fresh executing status from the executor for the matched run and release. Neither a launch receipt nor a worker heartbeat suffices. |
| External wait | Active `await` with verified monitoring coverage, or an invocation confirmed awaiting its response. Registration intent or an earlier submission ticket alone is insufficient. |
| Child wait | Confirmed dispatched child still outstanding, not an intended start or completed child awaiting parent acceptance. |
| Neutral current | Other current steps, stale or insufficient activity evidence and results awaiting acceptance. Never revive a superseded queue signal. |

- Persist exceptions independently of display rights. If only the reason is restricted, keep the authorized exception with “Details restricted.” If status is restricted, use neutral. If visit access is lost, remove it. Recheck before display, including delayed responses.
- For the same affected work, unresolved effect uncertainty takes precedence over a confirmed failed attempt, then a known current blocker, then ordinary activity. Use only applicable, unresolved evidence. A stopped attempt does not mean the case ended. Never label business rejection, deadline expiry, viewer ineligibility or an unrelated delivery failure as step failure. Keep notification issues on their deliveries, even after case completion.
- Reauthorize on refresh. Replace superseded observations; discard out-of-order responses. Reconcile before clearing uncertainty. Never transfer status to a new attempt or sibling. An unavailable status read is not evidence of an unknown effect. Keep confirmed outstanding exceptions until resolved, not merely until a live signal expires. Show committed visits from history.

## Conditional event commit

Apply [PR-17 atomic changes](../principles/PR-17.md) and [PR-20 independent contributions](../principles/PR-20.md).

1. Read the pinned workflow and prior case. Check current authority and trusted evidence. Match root revision or group visit, branch, local visit and attempt. Sibling progress alone cannot invalidate a valid offer.
2. Ask the engine for the complete candidate using the original verified offer and actual entry time. Commit last completion and join together.
3. Validate before and after. Commit atomically with append-only evidence, schedules, counters, pins and recoverable intents. Protect every mutable record contributing to the candidate, including child-ledger updates that leave business revision unchanged. Use transactional locks, storage versions or equivalent conflict detection across all writers. On conflict reread, reauthorize and recompute against the original request; never repeat external effects. Refusal leaves the case unchanged.
