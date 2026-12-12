# Author a workflow

Use for a new process or a new version of an existing one. Defining and publishing a template do not start a case. If the user wants to run or inspect an existing process, use [case-operations.md](case-operations.md).

## Establish the supported interface

Read the authorized host-published workflow interface guide, default `docs/workflow-interface.md`, or its host-advertised replacement. Through that guide and discoverable operations, obtain the current model contract, a complete example, validator/preview contracts, callable operation names, authorization requirements, errors and retry/lookup guarantees. These references describe capabilities, not API names. Do not rely on development skills, their fixtures or scripts, adapter source, database access or credentials. If the guide or required contract is unavailable, report the gap and keep affected work as a draft; do not invent a host contract.

Act as the signed-in user through authorized operations. A catalogue entry proves neither invocation permission nor availability to a scheduled worker. Do not use a worker identity, install infrastructure or implement an adapter.

## Task-directed discovery

The guide describes how to obtain facts; it is not itself proof of the current catalogue or caller grants. Follow its authorized next lookup for the task unless a sufficiently current combined response already contains the answer. Do not require a fixed tool name or call count. Check the returned resource type and completeness:

| Resource | Establishes, not substitutes for |
|---|---|
| Operation inventory | Callable facilities/channels and their effects; not skills or entitlements |
| Eligibility requirements | Identifiers a human step can require; not caller grants or eligible people's identities |
| Caller scope/grants | What this session may do; not worker execution authority |
| Skill catalogue | Actual approved releases, purpose, typed inputs/outputs and execution contexts; a name alone proves none of these |
| Publication catalogue/versions | Visible candidates and lifecycle; not complete source |
| Exact authoring definition | Published ID/version, full source and receipt/digest; not a case snapshot or public invocation contract |

For agent steps check the particular operation, exact-release support, real/simulated/interactive-only/disabled/unknown mode and worker authority. A real interactive model call does not establish unattended execution. Fetch only relevant authorized facts, not unrelated cases or people. Continue discovery if the result does not answer the question, or report precisely what remains unavailable. Separate verified, missing in a complete authorized scope, denied, incomplete and technically failed checks. Masked absence means **not visible to this caller**, not global nonexistence. Never claim a workspace-wide search from a narrow or incomplete result.

## Revise a published definition

1. Find publications by the user's description or stable ID using authorized catalogue/search/browse facilities, not case listings. Follow documented pagination/completeness. Resolve similar titles, namespaces/branches and versions; ask only when multiple plausible visible bases remain. Respect an explicitly requested version even if a newer one exists. Do not expose hidden candidates or infer them from counts.
2. Retrieve the **complete exact published authoring source** under its own authorization. Verify ID, business version and trustworthy publication receipt/content identity where available. Record the exact base; examine what its route already does. Preserve all unaffected and supported fields, forms, mappings, guards, retries, skill selectors, child references and outcomes, including fields unfamiliar to the client. Partial source cannot support a faithful revision.
3. Show a minimal understandable before/after diff: routes, skill selection, human decisions, data flows, retry/failure behavior and unchanged constraints. Do not reconstruct a workflow from a short description or starter and call it a revision. The new version remains proposed until accepted. Existing cases retain their immutable template and release pins; publication does not migrate or start cases.
4. Recheck base identity, proposed version availability and exact draft before validation/preview/publication. A superseded base may still be the user's deliberate choice; disclose it, do not silently rebase. A conflict or material edit requires a new diff, affected checks and fresh confirmation; never overwrite an immutable publication.

If source read is unavailable, denied or incomplete, name that specific blocker without asserting the publication is absent. Offer a host-approved export/import or user-provided complete source if permitted, marking its provenance unverified until verified. Do not ask ordinary authors for filesystem paths, credentials, internal code or database access. A public child contract can support an authorized invocation design, never a revision of its internals. A new draft from scratch requires a separate explicit choice. Source and capability checks may proceed independently when authorized, so one blocker does not hide another.

## Start with a story, not a questionnaire

Ask: “Walk me through one real case, including the last time it did not go to plan.” Reuse answers and ask only what changes the design:

- **Start and finish:** trigger, subject identifier, required start inputs, observable completion.
- **Agent steps:** task, declared inputs and outputs, how results are checked, existing skill and approved release selector.
- **Human steps:** existing deciding entitlement, information shown, choices, required reasons, mapped data and destination for each choice. Ask what rejection means here. If it leads to rework, specify the feedback and the fresh review before the case can proceed.
- **Parallel work:** independent branches and each branch's success condition. All branches start; the join waits for all to succeed. A rejection is not success; successful siblings remain successful during rework. Nested parallel groups are not supported.
- **Time and delivery:** elapsed deadline, reminder offset, role's shared destination and optional escalation recipient. Durations are elapsed days/hours/minutes, not business calendars. Overdue reviews remain actionable; expiry neither reassigns nor advances them.

Use the host-provided current model and example to build each JSON template, not separate forms or executable expressions. Templates have no model-generation selector. Bind only declared references (`input.key`, `data.key`, and the read-only integer `loop.NAME.retries_used`); save only declared mappings, never case identity, state, revision or history. Human controls are text. Let the installed validator check structure and graph consistency; do not claim it proves authority or every path's data availability.

## Verify dependencies without effects

Use authorized discovery to verify named skills, approved releases and entitlements where lookup is available. Skill selectors are exact (`1.6.2`), minimum (`1.6.2+`) or inclusive range (`1.6.2-1.6.4`), compared numerically. Each case pins the latest matching approved release on its first visit to a step and reuses that exact release on retries and revisits. Unavailable or withdrawn pins block execution; no silent substitution.

An agent step names the skill that performs the task; do not invent a direct integration state, run-as field, or executable payload. Use host-documented bindings outside the template where required, or report a blocker. For each external dependency, discover the **specific operation**, caller support, inputs, outputs, authorization and deduplication/result-lookup guarantees. CRM lookup does not establish CRM creation support. Never test availability with a live write. Required notifications need an approved delivery operation and authorized destination.

Keep a dependent path in draft if its approved skill or operation is missing, incompatible, interactive-only, simulated or cannot run in the required worker context. Offer a labelled simulation only if wanted; it never satisfies a real-execution requirement. Do not substitute a newer release, direct model call, script or fabricated skill ID. Restricted/incomplete/failed discovery is uncertainty, not evidence to request a duplicate implementation. For missing-skill requests and returning after approval, use [capability-handoff.md](capability-handoff.md).

## Feedback correction revision

For a request to correct a rejected proposal with a real agent, inspect whether the exact published base already returns rejection feedback to its original gathering skill. Check whether that existing approved skill can perform the correction in the required execution context before assuming a new skill is necessary. Do not present the old simulated route as a new executable capability.

Preserve the initial proposal and approval path. Require/save the reviewer's reason; pass the actual rejected proposal, reason and necessary source identifier to the approved correction release. Validate typed returned values and return the new proposal to a **fresh human review**. Retain original evidence; never silently approve or reuse an old submission. Agree what another rejection, unchanged value, unsupported feedback, invalid output and unavailable service should do. Do not invent an unbounded automatic loop or arbitrary retry budget. Human-triggered rework still needs an explicit agreed policy.

For a synthetic suffix-only exercise, append `LLC` once and test names already bearing it, another rejection and unrelated feedback. This is not general feedback interpretation or legal-name verification. A deterministic helper alone does not prove a real approved agent launch; readiness requires authorized worker support and execution evidence separately from simulated preview.

## Design cooperating workflows together

Establish the child's public contract and the parent's response to each outcome before drafting either in detail. If the host cannot validate child calls and their paired contracts, retain an outline or unvalidated draft; never publish it as working or discard its semantics to fit partial capabilities. Unaffected verified operations remain usable, and existing cases retain their immutable templates, original rules and pins.

- Resolve the child by exact template ID and published business version through authorized discovery. Retrieve that version's start inputs and outcomes, not a latest alias or private case fields. Distinguish unpublished/missing, access denied and unverified. Never guess another version. If absent, draft the child separately, preview and obtain its own publication confirmation; then retrieve its published contract and revalidate the parent. Parent approval does not publish the child.
- Validate the child against its own contract and the parent against that exact child. A callable child declares a nonempty outcomes object; each outcome declares primitive returned fields (`string`, `boolean`, `integer`, `number`), possibly none. Every outcome has a reachable root terminal returning exactly its declared fields. Branch terminals remain branch success, not public outcomes.
- Supply every required child input with compatible types. Reject unknown inputs and an optional-only source for a required input. Route every child outcome exactly once, with no extra outcomes. Save only fields declared for that outcome into parent data; saving every field is optional. Never read a name on a route returning only a reason. Check types without coercion and ensure required values are available on every relevant path.
- Business outcomes follow confirmed valid completion, not missing fields, denied access, a timeout or a run merely finishing. The parent reads only public returned fields. A child failure outcome need not fail the parent: define the parent's route separately. A technical unknown cannot be used as a business fallback.
- In this scope calls stay on one host; children cannot call children. Reject self/circular calls and attaching an existing running case. Calls and decisions may be in parallel branches, but destinations and loops stay in their local graph; the existing all-success join is unchanged. Do not invent cross-case cancellation or other unsupported controls.

## Decisions, bounded retries and fresh evidence

Use either an inline outcome choice or a named decision with the same ordered route rules, after verifying the host's relevant validation and preview capabilities. Mappings from accepted child outcomes, agent outputs or human actions apply before testing candidate values; mappings, selected route, evidence and counter changes commit together or not at all.

- First matching guard wins. Require one or more `when` entries and exactly one final `otherwise: true`, each with a local destination. Supported tests are same-type equality against declared input/data values and loop exhaustion; no scripts, lookups or truthiness. Invalid or missing required data is an error, never an otherwise match. A named decision evaluates automatically once per visit, not on an event fabricated by the caller.
- Give every automatic loop a unique name/entry, a nonnegative maximum retry count and an exhaustion route. The initial attempt costs no retry: two retries allow three attempts; zero allows one. A retry goes to its loop entry and spends budget once when committed, not when a worker restarts. It must be the final otherwise after an earlier exhaustion test for that loop leading out. All automatic return paths must be metered; the exhaustion path cannot automatically return to the loop. Have the installed validator check the local graph for unbounded cycles rather than trusting a guard to terminate it.
- Only an explicit authorized human action may reset a loop, returning to its entry, incrementing the cycle and zeroing the count. Retry and reset cannot be combined. Merely returning to an earlier state resets nothing. Parallel counters belong to that branch and enclosing visit.
- Each new research visit needs a fresh child/result. Previous mappings from that step cease being current for forms, guards and terminal returns, including fields not returned by the new outcome. Keep old evidence as history and explicitly carried feedback as a separate input; do not erase independent sibling results. Equal text does not mean equal evidence. A stale child completion or review cannot refill the new visit.
- Review deadlines are computed anew on entry and cleared on exit; resets do not restore a prior due time. Use only advertised deadline features, not invented child timeouts. Retry budget never authorizes replaying an external operation of unknown outcome.

## Roles, evidence and policy triage

A deciding entitlement does not grant case access, designate a notification recipient or delegate agent authority. Reviews are shared role tasks, not individual claims: the first valid committed decision completes that attempt for everyone. Receiving a reminder grants no access.

Accepted decisions retain the values actually presented for that attempt, submitted decision/reason, verified actor and timestamp. Later data must not replace earlier review evidence. Use host-controlled evidence; never invent a retention period or evidence read-access rule.

Separate questions into **decide now** (changes process, authority or safety), **defer with a gate** (affected feature stays disabled), and **local detail** (follow documented host convention). Ask only necessary questions. Inherit published host policy; refer missing or contradictory authorization, represented-user, recovery-evidence or evidence-access policy to its owner. An author's approval cannot settle host security policy. Preserve safe drafting progress without claiming readiness for blocked features.

Continue with [preview-and-publication.md](preview-and-publication.md).
