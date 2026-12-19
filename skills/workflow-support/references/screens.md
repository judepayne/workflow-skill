# Workspace and review screens

This is the screen contract for workspace, preview and trusted chat cards. Adapt the host’s components, theme and spacing, not the information hierarchy or behaviour. Use [authorized service projections](storage-and-operations.md#expose-one-service) and [channel controls](channels.md). Never reconstruct business rules in the renderer or send hidden data to the browser.

## Design references

During assessment open each desktop and phone illustration at full size. These synthetic specimens illustrate layout, not permissions, fixed colours, business defaults or test results. If images are inaccessible use this text and record the gap.

| View | Desktop | Phone | Compare |
|---|---|---|---|
| Cases | [1100](../assets/case-1100.png) | [390](../assets/case-390.png) | Returning review above process and activity |
| Decision branches | [1100](../assets/dispatch-1100.png) | [390](../assets/dispatch-390.png) | Before and after approval; separate marker examples below |
| Both active | [1100](../assets/parallel-active-1100.png) | [390](../assets/parallel-active-390.png) | One current step per active lane |
| One complete | [1100](../assets/parallel-1100.png) | [390](../assets/parallel-390.png) | Private appendix rework, unchanged payment details |
| Workflows | [1100](../assets/definitions-1100.png) | [390](../assets/definitions-390.png) | Draft preview, publication and separate start |
| Chat | [1100](../assets/chat-1100.png) | [390](../assets/chat-390.png) | Confirmation, edit and cancel; the card detail omits the required map below it |

Read local UI and accessibility guidance. Trace an authenticated list/detail route and maintained form to the actual layout, controls, styles, required-field errors, keyboard and focus handling. Cite these sources, map the regions below to an annotated proposal and identify deviations before approval. If guidance conflicts with practice or no precedent exists, ask the developer. Reuse one renderer, not a new framework or per-workflow components, routes or CSS.

## Cases and monitoring

Use one [Workflows entry](optional-facilities.md#application-integration), **Workflows** heading and tabs **Workflows**, **Cases** in that order. Call units of work steps. Show environment, simulation status, permitted destinations, alerts and refresh. Keep unrelated conversation lists out of the work area.

Agree relevance beyond the inbox: starters, eligible reviewers, past participants and other monitors can have different rights. Map summary, detail, step labels, actors, decisions, evidence and child links separately. A monitor need not see source or private child records. Opening an overview never claims, decides or launches work.

- **All:** one row per relevant visible case. Show workflow title, version, safe reference, current step or outcome, responsible role, visible branches, status and due/overdue information. Use the publication’s designated reference and audience, including for children, otherwise an opaque ID. Never infer a reference from field order or type. Apply the same disclosure limits to search, cards, chat and alerts.
- **Waiting on me:** at least one review actionable now under the same case, entitlement, visit and action checks as submission. Overdue work can qualify. Starting, receiving an alert or having acted previously is insufficient. Show mixed cases here, including other visible waits or blockers.
- **Waiting elsewhere:** active cases without an action for this user. Identify who or what is awaited. Distinguish submission from result, ordinary waits from failed observation, blocked work, failure, unknown outcomes and unverified eligibility. Give reasons only where allowed.
- **Finished:** show the actual outcome and no pending controls or implied work. An investigation outcome is not an assigned investigation step.

Filter before counts and pagination. Show scoped counts where known and mark partial results. Support authorized business-reference lookup, multiple matches and no visible matches without disclosing hidden records. Use stable ordering and case identities. Keep lists current after decisions, rework, completion and permission changes. Clear revoked detail.

Wide: 30–35% keyboard-operable list, flexible detail, visible and programmatic selection. Narrow: list → detail with labelled Back, or expand directly under the selected row, never below unrelated cases. Preserve search, filter, cursor and scroll across selection, refresh, back and review. If a case leaves the filter, remove the row, retain the receipt with “No longer waiting on you” and offer return. Never reset to All or open a different case automatically.

**Detail order:** reference, version and status → current work and authorized action → entire permitted process → activity. Keep the map immediately below the action through review, preparation, editing, confirmation and receipt, including on phones and below chat cards rather than in assistant prose.

## Process map

Draw the pinned workflow with recorded visits and service-supplied choices. Never re-evaluate historical guards. Mark restricted or partial views. Provide a keyboard-readable equivalent; a text dump, colour or icons alone cannot replace the diagram.

1. **Vertical route.** Connect actual visits in order, current steps and still-required work. Stop at unresolved decisions; resume below a merge only for common work. A terminal ends its path. Never insert bypassed outcomes into the main line or list nodes in depth-first order.
2. **Side exits.** From each decision line draw a short horizontal connector and hollow dot before each alternative: `├── ○ If approved → Cleared`. Use normal text for pending choices. After commitment show the chosen action on the route and mute each unused exit with “Not taken” for that visit only. Distinguish actions even when destinations coincide. Do not repeat a shared outcome on the main line.
3. **Who and why.** Label each transition with its action or condition. Give each step a visible actor: person/team and role, AI and skill, workflow engine, service and operation, child workflow, or expected event and source. Attached exits share the displayed actor unless labelled otherwise. Show actual permitted attribution for completed visits and responsibility, not guessed people, for future work. Use business labels, not raw keys or generic “Automatic”. Label simulations and restricted actors. An outcome is not an actor.
4. **Parallel and returning work.** Fork into labelled lanes; stack on narrow screens, keeping the fork and join. Keep completed siblings visible. Rejoin once, naming outstanding work and verified counts. Draw private retries inside their lane. Connect a future return with a hollow node and plain text naming the step and actor. Never use a panel, button or link styling for a route. A changed common proposal requires a fresh round after collection. Expand recorded visits, not infinite future loops. Distinguish review ordinals, operation visits, retries spent and remaining, exhaustion and resets by cycle. Never use revisions or tokens as business counts. Show a child’s wait or permitted result; link only if authorized.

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

Render the [trusted offer](channels.md#one-service-two-surfaces) as a labelled region, not another case. Show subject even for identical proposals, team, verified stage, deadline and supplied references. Render field values as text. Use labelled read-only values, not disabled inputs. Preview uses the same renderer with submission disabled.

Distinguish requested, original research, previous rejection, current proposal and previous feedback. Compare previous/current side by side on desktop, stacked in that order on phones. Say “Unchanged since last review” only for a genuine prior offer with matching authorized values. Use presentation metadata or verified visits, never guessed keys or unrelated equal fields. Otherwise preserve labels and order, read-only before edits, and report missing context.

Show fresh editable fields and action-specific requirements (“Required to reject”). No preselected decision. Flag a prefilled new reason for author correction rather than changing the definition. Never expose snapshot controls. Retain edits on validation error, identify the remedy inline and focus the first error. Allow back to edit before commitment. Disable stale actions on conflict, offer refresh and identify the winner only if permitted. Never carry edits or decisions to another attempt.

Use verb labels and [bound confirmation](channels.md#open-is-not-confirm). Show subject, choice, relevant values, entered reason and engine-proposed consequence together. Preserve exact numbers, significant spaces and line breaks through receipt. State next actor **and** action or final outcome on form, confirmation and receipt. Show exhaustion, unsupported routes and uncertain alternatives conditionally. Confirm only a branch’s contribution; explain how the parent decides later. Flag conflicting labels in preview; never rewrite them to promise an outcome. Omit empty groups, avoid redundant clicks and put technical details behind accessible disclosure unless needed to distinguish cases. Replace committed controls with the receipt.

## Workflows tab

- **Find:** separate drafts and publications. Search phrases and IDs across case, spaces, hyphens and underscores. Show version, lifecycle and authorized open, resume, revise and export controls. Distinguish empty results from failure.
- **Preview:** show the exact proposed map before saving, on reopening and through confirmation, in chat and workspace. Identify title, version, base, diff and worker mode. Distinguish validity, dependencies and [business checks](storage-and-operations.md#business-verification). Lead with mismatches and link to the visit. Mark stale or incomplete checks. Show sample forms, visits, retry charges and actual simulated returns on ordinary and exceptional paths. Separate sample navigation from disabled submission. Label static outlines. Hide source and internal IDs behind disclosure.
- **Publish:** show exact version and full copyable content identity or verified host comparison. Display the designated reference or opaque ID and audience in preview and confirmation. Bind publication to the reviewed draft and disclosure choice even if source digest is unchanged. Return ID, version, digest and link.
- **Start:** select a published version explicitly. Give typed inputs distinct accessible labels, required indicators and reference audience. Show input summary and first step, separate Start action, then receipt and case link. Show event activation separately with exact scope and version before enabling or disabling. Show safe alert destinations, not service details. Use [channel handoffs and reconciliation](channels.md) rather than blind retries.

## Browser evidence

Run [E5.9 and E5.10](../assets/acceptance.json) and the following checks. Measure at least two full cycles under normal motion (mean period within 10% of target); inspect the live shape and accessible name with motion disabled. Record each deviation, capture locator and untested view. Compare the actual reference form and two unrelated workflows at wide and 390 px, reflow at 320 px, supported themes, 200% zoom and keyboard only. Inspect captures, focus return, required errors and associations, labels, contrast, long translations and wrapping. Check loading, no matches, restricted, stale, overdue, blocked, unknown and retryable read errors.

Compare eligible reviewer and observer lists, actions and permitted history. Test identical proposals, short supported searches, multiple eligible steps, restricted children, hidden later-page cases, direct links and revocation. Inspect responses and accessibility tree for leakage. Check each filter, selection and scroll through refresh, back and a colleague’s decision, including departure from the filter.

Exercise initial and returning reviews with changed and equal proposals on separate visits, blank new feedback, cancelled edits, competing submissions, lost replies and a finished exception. Inspect bypassed and later choices reaching the same outcome. Check the route changes only after commitment. Publish another version and verify the older case still shows its own route. Screenshots alone cannot establish motion, submission, keyboard behaviour or durable effects.
