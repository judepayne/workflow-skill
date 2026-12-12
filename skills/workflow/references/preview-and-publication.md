# Preview and publish

Use after [authoring.md](authoring.md). Resolve operation names, current model/example and capability contracts through the authorized host-published workflow interface guide (default `docs/workflow-interface.md`) and discoverable operations. Do not load development skills or access storage directly.

## Validate and preview without effects

1. Call the installed template validator on the exact draft against the current model. For cooperating workflows, validate the child itself and the parent against the exact published child contract, including required/optional inputs, all outcomes, returned fields/types, mappings and routes. A draft child supports only provisional pair checks until separately published and retrieved. Explain field-specific errors and propose corrections. Unsupported features are blockers, not permission to reinterpret the process. Validation proves internal consistency, not deployment readiness or execution authority.
2. Use the installed **non-effectful** preview operation with clearly labelled sample data. Preview must not publish, create any case or child, dispatch work, invoke external writes, launch agents or send notifications. Check the operation's contract before calling; if non-effectful preview is unavailable or denied, report that limitation. A labelled conversational walkthrough is not a verified host-rendered preview.
3. Walk ordinary and difficult paths: completion, rejection and resubmission, missing required values, overdue review, and any parallel correction while siblings continue. Check that every reviewer sees the intended values and that declared actions require and save the right fields. For parallel work, show that all-success joins once, not on any one submission.
4. For supported child/decision/retry designs, preview parent and child together with synthetic public results. Cover every outcome, overlapping guards (first match), final permitted retry with both qualifying and nonqualifying results, zero retries, fallback, and human reset. Compare inline routing with a named decision where applicable. Show one new cycle/child and fresh result after correction; the old completion and review are stale even if the returned text is identical. Include a new outcome that omits a previously saved field: the old field must not remain usable. Missing/wrong-type data and unknown technical results pause or error, never take a business otherwise. Show sibling progress preserved during rework, and parent-only visibility without child notes. Sample results are simulations, not proof of host execution or recovery.
5. Explain role inbox behavior, shared reminders, optional escalation and decision evidence. Expiry does not approve, reassign or advance a task. A reminder recipient is not necessarily authorized to read the case.
6. Confirm specific skills/releases, entitlements and external operations using authorized discovery, never trial effects. Record missing, denied and unverified dependencies separately. Keep required unresolved dependencies in draft; an internally valid template is not automatically publishable.

## Confirm the exact publication

Show the template ID, proposed business version and a concise process summary or changes from the prior published version. Include start inputs, agent skills/selectors, reviewer entitlements, forms/decisions, external effects, deadlines/destinations and unresolved gates. Distinguish a frozen skill selector from each case's later exact release pin. For a parent include exact child ID/version, input bindings, every public outcome and returned-field mapping, ordered decisions, retry limit/exhaustion and reset behavior. Flag what is host-validated versus simulated or unverified.

Ask explicitly whether to **publish this exact version** or leave it as a draft. Confirmation covers the reviewed content and version, not arbitrary later edits and not starting a case. After any edit, revalidate, repeat affected previews and checks, show the revised content/changes, and obtain fresh confirmation. If the proposed version changes, reconfirm it too.

Obtain separate confirmation and publication receipts for each child and parent. Publish the child first if needed, retrieve its exact published contract, then revalidate and repeat affected parent previews before asking to publish the parent. A changed child version requires a changed parent reference and fresh checks/confirmation; publishing a child never revises a parent or starts either case. Do not claim publication-readiness when the host lacks model/pair validation or required dependencies.

Invoke only the authorized publication operation with the confirmed draft and its documented version/concurrency token. Publication creates an immutable version; never overwrite an old one, migrate active cases or update their template pins. Existing cases retain their original process. Permission to publish does not grant permission for later agent or integration dispatch.

## Read-only channel and host-surface handoff

Chat need not own writes. When publication belongs in an authenticated workspace, use only its advertised draft/import/handoff facility. Bind the handoff to the exact reviewed document (host draft ID/revision or digest), proposed business version, exact base and unresolved gates. Explain which surface supplies final confirmation and how the user returns with an authorized receipt/locator. Do not use arbitrary filesystem/database access or an invented URL as a workaround.

A handoff, import acknowledgement or user saying “done” is not proof of publication. Through the documented authorized read/receipt path, confirm the committed ID/version and content identity match the reviewed draft. If content changed in that surface, inspect the new diff, revalidate/repreview affected paths and require fresh confirmation; do not claim the changed publication was the approved one. If verification is unavailable, report **publication unverified**, not success. Publication authority and case initiation remain separate even across channels; no implicit start or migration.

## Conflicts and uncertain responses

- A version conflict is not permission to overwrite or silently choose another version. Read authorized publication state, explain the race, prepare the next proposal and obtain confirmation again.
- On timeout or interrupted publication, the outcome may be unknown. Use documented request lookup or deduplication to determine whether the exact version/content was committed. Do not blindly republish, allocate another version or start a case. If unresolved, report uncertainty and the host's reconciliation path.
- Treat permission denial or unverifiable authorization as a stop for the affected operation. Do not switch identities, patch storage or install missing support.

Report the confirmed published ID/version only from an authoritative receipt or read. Otherwise say draft, blocked or outcome unknown. End at publication unless the user separately requests a case start; then use [case-operations.md](case-operations.md).
