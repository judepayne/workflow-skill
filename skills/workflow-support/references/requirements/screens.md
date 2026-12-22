# Workspace and review screens

This screen contract applies to the dedicated Workflows application, including destinations reached from [unchanged chat](storage-and-operations.md#one-service-unchanged-chat-dedicated-workflows-ui). It does not prescribe new conversation UI. Adapt the host’s components, theme and spacing, not the information hierarchy or behaviour. Use [authorized service projections](storage-and-operations.md#expose-one-service) and [channel controls](channels.md). Never reconstruct business rules in the renderer or send hidden data to the browser.

## Business language

Apply [PR-24 business meaning](../principles/PR-24.md).

Across lists, forms, maps, confirmations, results, receipts, chat and activity, let a business user understand what, who, why and what happens next without reading code. Use meaningful labels for roles, actions, outcomes, references, dates and conditions. For example: “Legal requested changes, so the proposal needs revision.” Explain only what authorized evidence establishes; if the reason is restricted, say so without exposing the rule or inventing a cause.

Keep exact business values, required identity, audience, warnings and consequences visible at the decision. Keep internal field names, machine conditions and diagnostic identifiers out of routine labels and explanations. Offer exact records, source and copyable identifiers separately through authorized technical disclosure. Never hide a required business value, warning or approval condition there. Never require interpreting JSON, hashes, internal keys, guard expressions or route numbers. Plain language changes presentation, not binding, precision, audit records or rights. Use a safe distinguishing reference when labels collide.

## Design references

The desktop and phone designs below are **authoritative for visual composition**. Preserve the relative prominence and grouping of information, reading order, diagram connections and responsive relationships. Modest differences in alignment, proportions, lane spacing or connector shape are acceptable without approval when readers can follow the same process just as readily. Changing the basic grouping or visual priority is material; ambiguous routes, missing destinations or unequal accessible meaning are defects, not style choices. Adapt typography, colours, spacing and controls to the host without losing that hierarchy. Match the relevant region and state, not literal pixels, sample data or an entire host shell. Illustrations never grant access, define business rules or prove execution.

Open each pair at full size during assessment. Identify material departures in the proposal and obtain explicit developer agreement before adopting them. Record the constraint, alternative and how it preserves meaning, access and usability. Approval of a general plan is not a waiver. If images are inaccessible, use the text for planning, report the gap and leave [visual verification](../verification/browser.md#visual-fidelity) open.

| View | Desktop | Phone | Compare |
|---|---|---|---|
| Published template | [1100](../../assets/template-1100.png) | [390](../../assets/template-390.png) | Before start: responsibilities and possible routes |
| Same version, active case | [1100](../../assets/revision-1100.png) | [390](../../assets/revision-390.png) | Two contributions and one chosen route; then a later returning review confirmation |
| Case list | [1100](../../assets/case-list-1100.png) | [390](../../assets/case-list-390.png) | Same-name cases, different responsibilities and outcomes |
| Cases | [1100](../../assets/case-1100.png) | [390](../../assets/case-390.png) | Returning review above process and activity. In both images “Same investigation as below” is shorthand, **not** a layout to reproduce. Connect the unsupported and rejected routes to one Investigation step and convey both routes in accessible order. |
| Repeated visits | [1100](../../assets/attempts-1100.png) | [390](../../assets/attempts-390.png) | The same three attempts in process and activity |
| Decision branches | [1100](../../assets/dispatch-1100.png) | [390](../../assets/dispatch-390.png) | Before and after approval; separate marker examples below |
| Both active | [1100](../../assets/parallel-active-1100.png) | [390](../../assets/parallel-active-390.png) | One current step per active lane |
| One complete | [1100](../../assets/parallel-1100.png) | [390](../../assets/parallel-390.png) | Private appendix rework, unchanged payment details |
| Workflows | [1100](../../assets/definitions-1100.png) | [390](../../assets/definitions-390.png) | Draft preview, publication and separate start |
| Workflow activity | [1100](../../assets/activity-1100.png) | [390](../../assets/activity-390.png) | Approval, request for changes and unsubmitted proposal |
| Start in Workflows | [1100](../../assets/start-1100.png) | [390](../../assets/start-390.png) | Confirmation with the published map, edit and cancel |

Read local UI and accessibility guidance. Trace an authenticated list/detail route and maintained form to the actual layout, controls, styles, required-field errors, keyboard and focus handling. Cite these sources, map the regions below to an annotated proposal and identify deviations before approval. If guidance conflicts with practice or no precedent exists, ask the developer. Reuse one renderer, not a new framework or per-workflow components, routes or CSS.

## Cases and monitoring

Use one [Workflows entry](optional-facilities.md#application-integration), **Workflows** heading and tabs **Workflows**, **Cases** in that order. Call units of work steps. Show environment, simulation status, permitted destinations, alerts and refresh. Keep unrelated conversation lists out of the work area.

Agree relevance beyond the inbox: starters, eligible reviewers, past participants and other monitors can have different rights. Map summary, detail, step labels, actors, decisions, evidence and child links separately. A monitor need not see source or private child records. Opening an overview never claims, decides or launches work.

In every filter, including the list beside an open detail, make the permitted business reference and current task or outcome easy to scan. Where references repeat, add a stable, safe distinguishing case reference. If only an opaque identifier is permitted, keep the permitted work context rather than reducing the row to that identifier. Do not expose private values to make cases easier to distinguish.

- **All:** one row per relevant visible case. Show workflow title, version, safe reference, current step or outcome, responsible role, visible branches, status and due/overdue information. Use the publication’s designated reference and audience, including for children, otherwise an opaque ID. Never infer a reference from field order or type. Apply the same disclosure limits to search, cards, chat and alerts.
- **Waiting on me:** at least one review actionable now under the same case, entitlement, visit and action checks as submission. Overdue work can qualify. Starting, receiving an alert or having acted previously is insufficient. Show mixed cases here, including other visible waits or blockers.
- **Waiting elsewhere:** active cases without an action for this user. Identify who or what is awaited. Distinguish submission from result, ordinary waits from failed observation, blocked work, failure, unknown outcomes and unverified eligibility. Give reasons only where allowed.
- **Finished:** show the actual outcome and no pending controls or implied work. When no return is declared, distinguish permitted terminal meanings in list, detail and activity without inventing a return. An investigation outcome is not an assigned investigation step ([PR-21](../principles/PR-21.md)).

Filter before counts and pagination. Show scoped counts where known and mark partial results. Support authorized business-reference lookup, multiple matches and no visible matches without disclosing hidden records. Use stable ordering and case identities. Keep lists current after decisions, rework, completion and permission changes. Clear revoked detail.

Wide: 30–35% keyboard-operable list, flexible detail, visible and programmatic selection. Narrow: list → detail with labelled Back, or expand directly under the selected row, never below unrelated cases. Preserve search, filter, cursor and scroll across selection, refresh, back and review. If a case leaves the filter, remove the row, retain the [authorized receipt](#decision-presentation) for that decision and offer return. Never reset to All or open a different case automatically.

**Detail order:** reference, version and status → current work and authorized action → entire permitted process → activity. Keep the map immediately below the action through review, preparation, editing, confirmation and receipt, including on phones and after a handoff. An assistant summary cannot replace the map.

## Process map

Apply [PR-31 composition](../principles/PR-31.md), [PR-25 visual semantics](../principles/PR-25.md) and [PR-20 independent contributions](../principles/PR-20.md).

Plan visible relationships separately from execution order. For a wide parallel group, favour a centred incoming path above a shared fork and fine connectors. Connect distinct peer lanes back to one shared join. Continue common work below it. The main line must not bypass the group. On narrow screens keep the same connections around stacked lanes. Borders, indentation, glyphs and “Then →” text cannot substitute for connected paths.

Show distinct exits to a shared step converging on **one** destination, not a second visit or a return. Reserve return links for actual loops in the visible structure. Use concise business conditions, not formatted field paths. Combine equivalent consequences only when their meaning, priority, effects and disclosure are preserved; never collapse distinct actions, recorded reasons or visits. A summary should orient the reader, not repeat entire task cards above the diagram.

Use one map renderer with two views of the [authorized process](storage-and-operations.md#expose-one-service). Share layout and styling; apply status through host styles (e.g. CSS), never by hiding unauthorized data. Mark restricted or partial views. Provide a keyboard-readable equivalent; colour, icons or a text dump alone cannot replace the diagram.

- **Template.** Show the selected version before manual start, through confirmation in Workflows, including after transfer from chat. Use the same outline for the exact draft in preview and publication. Show permitted steps, actions, choices, parallel work, returns and outcomes. Use hollow step nodes; no execution markers, animation, visit counts, timestamps, chosen paths or invented assignments. Distinguish labelled sample runs from the outline and from real cases.
- **Case.** Draw the pinned version with actual visits in order, current steps and still-required work. Use recorded choices, never re-evaluate historical guards. At unresolved decisions show alternatives, not a predicted path; resume below a merge only for common work. End each path at its terminal. Never insert bypassed outcomes into the main line or list nodes in depth-first order. Expand recorded visits, not infinite future loops.

### Visual grammar

Label each visible split **where the lines fork**, on both template and case maps, including narrow screens. Use **Choice** for one route and **Parallel** for all required lanes. Keep the words beside their junction symbols, not just in the preceding step, lane headings, join or key. Convey the same distinction in the accessible reading order.

1. **Responsibility is independent of status.** Under the prominent step title use smaller text in one consistent, contrasting colour per theme (e.g. slate blue) for every actor, without icons or badges. Name the person/team and role, AI agent and skill, workflow engine, service and operation, child workflow, or expected event and source. Show the responsible role on open reviews, not an individual assignee. Name people only for authorized recorded actions. Label simulations and restricted actors. Attached exits inherit the actor unless labelled otherwise. An outcome is not an actor.
2. **Choice means one route.** Show **Choice** with a small distinct circle (e.g. copper). Connect each alternative with a line and hollow node; label it by business condition or action. On commitment replace the circle with an arrowhead toward the chosen route and emphasize its line. For multiple or stacked exits place the arrow on the selected connector so its destination is clear. Mute unused exits legibly and mark each “Not taken” for this visit only. Preserve distinct actions even at a common destination; draw shared outcomes once. Neither decision nor status marks are controls.
3. **Parallel means all contributions.** Show **Parallel** with a short horizontal bar (e.g. teal) at the shared fork, including on each fresh round. Group the labelled lanes visually. Connect every lane to the same split and join even when stacked on phones. Keep completed siblings visible and private retries inside their lane. Rejoin once; in cases show verified counts and outstanding work. A completed contribution need not be approval. A changed common proposal requires a fresh round after collection.
4. **Returns.** Connect a future return with a hollow node and plain step and actor text, never button, panel or link styling. Show retries spent and remaining, exhaustion and resets by cycle separately from visit numbers. Show a child’s wait or permitted result; link only if authorized.

### Repeated visits

When a step repeats, append **Attempt 1**, **Attempt 2**, **Attempt 3** and so on to its title, including the first visit. Match the numbers in the case map and activity, including chat and accessible text. Keep **Review 1**, **Review 2** for human reviews and **Round 1**, **Round 2** for parallel groups; never stack labels.

Count actual entries to that logical step in the case and branch, in recorded order. A new business visit counts even with identical values or timestamps. Refresh, transport retries, worker claims and case revisions do not. Never expose restricted counts, renumber filtered history or number hypothetical visits on a template.

### Current step markers

Use the service’s [operational status](storage-and-operations.md#operational-status) independently in every lane. Bold the current title. Keep ordinary steps to their marker and existing step information: no status message, badge or “Here” prefix. **Only blocked, failed and outcome unknown** replace the activity marker with a static exception icon and add one short inline explanation beside the step, wrapping on phones. Example: “Blocked — The required skill was withdrawn.” Never hide the reason in a tooltip.

| Current activity or exception | Steady marker | Halo period |
|---|---|---|
| Human review | Solid blue dot | 2.5 s |
| Agent running | Violet disc with waveform | 1.2 s |
| Agent queued | Violet disc with three queued squares | None |
| External wait | Amber hourglass | 4 s |
| Waiting for a child | Teal nested squares | None |
| Neutral current | Solid slate square | None |
| Blocked | Amber barred circle | None |
| Failed | Red disc with cross | None |
| Outcome unknown | Amber disc with question mark | None |

Markers are noninteractive. Provide an accessible symbol key outside the route. Case filters and join counts are not step messages. Only the soft halo expands and fades. Keep it static for reduced motion or the motion-off control. Stop live animation when evidence expires; refresh or fall back to neutral. Completed visits use green ticks and quieter legible text; pending steps and alternatives stay hollow. Maintain contrast across themes. Give each lane an accessible heading and list, `aria-current="step"` or equivalent and a nonvisual status name including the reason once. Hide decorative icons from assistive technology. Preserve shape distinctions without colour or animation.

**Activity** is a separate chronological log with time and zone, actor, result and visit. Distinguish initiator, reviewer and role, simulated or live skill and recorded release, executor, represented identity where permitted, engine decision and counter change. Expand authorized before/after evidence and feedback. Distinguish restricted, unrecorded and unavailable information.

## Decision presentation

Apply [PR-23 authoritative consequences](../principles/PR-23.md) and [PR-26 historical context](../principles/PR-26.md). Distinguish task prose from verified behaviour of the exact operation and release. Surface conflicts in preview and at decision time. Never present a contradicted instruction as the consequence. Withhold confirmation if the effect cannot be accurately explained; do not rewrite immutable definitions.

Render the [trusted offer](channels.md#trusted-interactions) as a labelled region, not another case. Show subject even for identical proposals, team, verified stage, deadline and supplied references. Render field values as text. Use labelled read-only values, not disabled inputs. Preview uses the same renderer with submission disabled.

For reconsideration, identify the fresh review and show the [authorized comparison](storage-and-operations.md#review-context) **at the choice and through confirmation**, not just in history. Put the verified prior and current proposals side by side on desktop, stacked in that order on phones. Make changes clear without obscuring exact values. Say “Unchanged since last review” only for verified equality. Distinguish requested, original research, previous rejection, current proposal and previous feedback. Group the verified pair once at the first paired field, retaining labels and bindings. Preserve the relative order of other fields, read-only before edits. Report missing context safely; a first review makes no previous-value claim.

Show fresh editable fields and action-specific requirements (“Required to reject”). No preselected decision. Flag a prefilled new reason for author correction rather than changing the definition. Never expose snapshot controls. Retain edits on validation error, identify the remedy inline and focus the first error. Allow back to edit before commitment. Disable stale actions on conflict, offer refresh and identify the winner only if permitted. Clear private state without erasing safe disposition or receipt recovery guidance; do not claim refusal if the effect is uncertain. Never carry edits or decisions to another attempt.

Use verb labels and [bound confirmation](channels.md#open-is-not-confirm). Show subject, choice, relevant values, entered reason and engine-proposed consequence together. Preserve exact numbers, significant spaces and line breaks through receipt. State next actor **and** action or final outcome on form, confirmation and receipt. Show exhaustion, unsupported routes and uncertain alternatives conditionally. Confirm only a branch’s contribution; explain how the parent decides later. Flag conflicting labels in preview; never rewrite them to promise an outcome. Omit empty groups and avoid redundant clicks.

Replace committed controls with the authorized receipt identifying the decision and visit. Scope “No longer waiting on you” to that completed work. When a fresh task appears, move old success to history or clearly separate and label it as previous. Never imply the new task is complete, even on live refresh. Keep permitted proof of submission distinct from current case access; do not imply retry.

## Workflow activity

Make each [historical entry](channels.md#open-is-not-confirm) understandable before opening a receipt, including actions initiated through the assistant or completed without a typed message. Keep this activity in Workflows, not in a new transcript component. Show the permitted workflow, distinguishing case reference, review or attempt where relevant, action, time and recorded consequence or feedback. Keep current work separate. Apply [PR-24](../principles/PR-24.md) and [PR-26](../principles/PR-26.md).

Examples for an authorised viewer, as recorded at the time:

> **Client name review · Willow Ltd — Case 42**\
> Approved the proposed legal name · Review 2\
> Both teams had approved the name.\
> 20 Dec 2026, 23:50 UTC · View receipt

> **Expense description · Case 63**\
> Requested changes · Review 1\
> “Please include the destination.”\
> 20 Dec 2026, 23:49 UTC · View receipt

> **Client name review · North Trading — Case 57**\
> Approval proposed but not submitted.\
> 20 Dec 2026, 23:48 UTC

Only mention both approvals if the recorded evidence already established both. Never turn one contribution into a group result. An unsubmitted proposal has no decision receipt; a missing response alone does not prove non-submission. Recheck disclosure before showing any detail, including names and reasons.

## Workflows tab

Keep [draft identity (PR-16)](../principles/PR-16.md) consistent across navigation, editor, revision, confirmation and receipt. Saving a new draft from another selection must not restore the previous editor or bind a fresh action to it, even on delayed refresh.

- **Find:** separate drafts and publications. Search phrases and IDs across case, spaces, hyphens and underscores. Show version, lifecycle and authorized open, resume, revise and export controls. Distinguish empty results from failure.
- **Preview:** show the [template](#process-map) before saving, on reopening and through confirmation in Workflows, including after a conversational handoff. Identify title, version, base, diff and worker mode. Distinguish validity, dependencies and [business checks](storage-and-operations.md#business-verification). Lead with mismatches and link to the visit. Mark stale or incomplete checks. Show sample forms, visits, retry charges and actual simulated returns on ordinary and exceptional paths. Separate sample navigation from disabled submission. Label static outlines. Hide source and internal IDs behind disclosure.
- **Publish:** show exact version and full copyable content identity or verified host comparison. Display the designated reference or opaque ID and audience in preview and confirmation. Bind publication to the reviewed draft and disclosure choice even if source digest is unchanged. Return ID, version, digest and link.
- **Start:** select a published version explicitly and show its [template](#process-map). Give typed inputs distinct accessible labels, required indicators and reference audience. Show input summary and first step, separate Start action, then receipt and case link. Show event activation separately with exact scope and version before enabling or disabling. Show safe alert destinations, not service details. Use [channel handoffs and reconciliation](channels.md) rather than blind retries.
