# Workflows → Cases: list and progress panel

Follow the [screen contract](screens.md) and [visual reference](../assets/workspace.html). Build two linked views using the host’s existing navigation, list and detail components. The list answers “Which cases concern me, and which need me now?” The panel answers “What happened, where is the case, and what can follow?” These are shared views of running and finished cases, separate from the catalogue of reusable workflows.

## Establish scope in the assessment

Trace an existing authenticated list and detail page. Check the host’s rules for cases the user started, roles they can act for, and other work they may monitor. Agree any unresolved definition of relevance with the developer. Do not silently limit the list to the initiator’s cases or give everyone access to all cases. A role inbox alone omits work that has passed to someone else. If the host supplies only one of these views, state the gap.

Map permissions separately for case summaries, detail, visible step labels, decisions, identities, evidence and child links. Use the [host’s UI conventions](review-renderer.md). Include the list, progress panel and missing permissions in the existing scope proposal.

## List the caller’s cases

Use one row per relevant, visible case. Designate an authorized business reference per publication, including children; otherwise use an opaque case ID. Never infer it from field order or type. Apply the same disclosure rule to search, cards, chat and alerts. Show the workflow name, safe case reference, current work, who or what is awaited, and any visible deadline or overdue label. Link the row to its progress panel. Provide **All**, **Waiting on me**, **Waiting elsewhere** and **Finished** filters or equivalent host controls. Keep blocked work and uncertain outcomes identifiable, not indistinguishable from normal waiting.

- **Waiting on me** means the caller currently has at least one actionable review on that case. Check case access, current visit, action authority and required entitlement through the same host rules as the inbox. An overdue step can still qualify. A past decision, starting the case or receiving a reminder is insufficient.
- **Waiting elsewhere** covers active cases without an action for this user, such as another role’s review, an agent run, a pending child or an external result. Distinguish submission accepted from final result received. A stopped monitor or missing correlation is a blocker, not normal waiting. Show the reason only when authorized. Where action eligibility cannot be verified, show that limitation rather than guessing who can act. Finished cases show their actual terminal result, which need not be approval.
- If parallel branches include both kinds of work, show the case once under **Waiting on me** and identify all visible current branches. A blocker on one branch must not hide another actionable branch.

Filter by relevance and authorization before counts and pagination. Use stable host ordering, expose incomplete results, and do not leak hidden work in totals, labels, links or errors. Keep the list current after a decision, rework, completion or permission change. Recheck access on every read and submission.

Support business-reference lookup consistently across permitted surfaces. Separate the reference from the internal case key. Test two cases with identical proposals, no match, a hidden reference, a denied case and multiple eligible steps. Mask hidden records; never use a user-supplied reference as authorization.

## Open a read-only overview

Use the case’s exact workflow version, current root and branch visits, accepted history and trusted work status. Return a safe display of the process from the host. Case access need not grant access to full authoring source. Do not send a hidden graph, private results or actor details to the browser and hide them with CSS.

Show the whole permitted process in sequence. Use the connected diagram and an equivalent accessible outline. The text below describes the information, not a substitute for the diagram in a graphical host. This example shows a completed choice, the current handoff and a future choice. Note the hollow dot at the start of every side exit. The checking team makes both decisions; the investigation team performs the intervening correction:

```text
Dispatch clearance · PK-809 · v1
✓  Check the dispatch reference
│  Team · Checking · Reviewer A · 08:30 UTC
│  Decision: Repair requested
│
├── ○ Clear dispatch → Cleared · Not taken
│
◉  HERE · Enter a corrected label
│  Team · Investigation
│  Waiting for correction
│
○  Review the corrected label
   Team · Checking
   │
   ├── ○ If approved → Cleared
   └── ○ If refused → Unresolved
```

- **Counts:** a case revision, branch token or run ID is not a review number. Derive any ordinal from recorded visits with an explicit scope (e.g. Legal, this branch and cycle). Distinguish operation visits from metered retries. One direct correction plus one retry allows two corrections; “0 of 1 retries” alone obscures that. Show business counts where proven, otherwise describe the stage and known next route. Omit unsupported totals. Use the same facts in chat, forms and progress views.
- **Done:** show each completed visit with its recorded result, time and permitted human or agent attribution. A rejection completes a visit, not the case. Distinguish a role from the actual reviewer, and an automatic decision from a human one. If identity is restricted, omit it or say “Reviewer hidden”. Never infer an actor from the current role, initiator or last editor.
- **Here:** mark every current branch, not just the most recent event. Show the step, wait reason and next permitted action. Distinguish running, blocked, failed, overdue and outcome unknown. Link to the authenticated review only where allowed. Opening the overview must not claim work, issue a review decision, launch jobs or change the case.
- **To do:** show remaining required steps in normal host text. Label conditional alternatives with “If …”, mark bypassed paths as not taken for that visit, and show loops as return links rather than infinitely expanding the graph. Use recorded selections, not a fresh evaluation of historical guards. Keep previous visits distinct on retries and resets. Show a parallel join as waiting for the unfinished branches. When the case ends, show the outcome with no pending marker or remaining steps.
- **Child work:** show the parent’s wait or accepted public result. Only offer a separate child view when authorized. Do not disclose hidden steps or notes. Where the host cannot safely supply the full view, label it partial.

Use the host’s subdued, legible text colour for completed visits (for example, a lighter grey). Retain normal foreground colour for future work and an accent plus a text marker for the current position. Maintain accessible contrast in supported themes. Convey status without colour, expose current positions and branch headings to assistive technology, and support keyboard navigation.

## Browser acceptance

Use synthetic identities. Open the same case as an eligible reviewer and a permitted observer. Check their different lists and labels, then have a colleague complete the step. Refresh both views and verify that the action disappears and the recorded result appears with only permitted attribution. Repeat after revocation, with a restricted child and with a hidden case on a later page. Check direct links and response payloads as well as visible text.

Inspect a real case with a bypassed early finish and a later decision that can reach the same outcome. Capture overview → open review → confirmation → receipt on both enabled surfaces. Fail if the map disappears, a side exit has no connector and dot, an untaken outcome interrupts the actual route, or an actor or handoff can only be found in activity, raw source or a tooltip. Verify the selected path changes only after the recorded decision. Check the finished view for phantom future steps.

Exercise rejection and fresh review, simultaneous active branches, one completed sibling, an overdue step, a blocked or uncertain step, conditional alternatives and a finished case. Publish a new workflow version and confirm the old case still displays its own route. Check the outline without colour and with a keyboard. Select from each filter, refresh and return from a review. Assert filter, selection and scroll persist, including when the selected row legitimately leaves the filter. Record the views actually exercised, not just the underlying API results.
