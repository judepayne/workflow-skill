# Conversational assistance is a host setting

## Ask, then verify

At setup and before the first test of **each developer trial**, identify the target environment and show its current setting (or “unknown”). Explain both modes and ask one question:

> For this environment, do you want conversational workflow assistance ON or OFF?

Wait for an explicit choice. An answer for this trial covers all its stages, not a later trial. Record requested and effective mode separately. Do not ask end users this setup question. The answer is neither implementation approval nor admin authority. If the host cannot supply the choice, explain the missing capabilities and agree a narrower test before proceeding. Never silently substitute read-only chat.

| Operation | ON | OFF |
|---|---|---|
| Discover, draft, validate, read safe status | Within caller scope | Only explicitly allowed read-only operations; text drafts are not saved |
| Save, recover or export a private draft | Authorized host draft service in chat | Authorized host surface |
| Render sample preview | Native, effect-free chat card | Host surface |
| Inspect or open current review | User-scoped reads where permitted; authorized, attempt-bound review card | Host surface only |
| Publish, manually start, decide, enable or disable event starts | Separate human confirmations in chat | Host surface only |

An automatic event start uses a separately authorized activation, not a chat confirmation per incoming fact. Neither chat mode authorizes or disables unattended work.

ON is a channel ceiling, not a grant. Report effective support **per operation**. No interface for trusted user confirmation? Keep writes blocked in chat, identify partial support and offer a safe handoff. Neither choice switches on real worker dispatch, creates entitlements or authorizes notifications. Do not confuse an action absent from chat with a denied user.

On a fresh installation, distinguish **requested** from **effective** mode. Keep unset policy closed. If ON was requested, arrange a separately authorized administrator change in the isolated environment using the normal control path. Read back the effective mode and revision as the intended user before the first exercise. Never seed ON silently or treat a disposable test database as evidence about the developer’s workspace.

## Build the control plane

- Use a scoped, durable host policy (environment and tenant where applicable), not workflow data, prompt instructions or a deploy-time constant. Unset, unavailable or uncertain policy blocks protected chat operations. Keep authenticated host pages independently available where authorized.
- Provide a host-native admin control and the equivalent authenticated operation for an **explicitly authorized admin agent**. Show scope, current → proposed mode, effects and reason. Confirm the specific change under admin policy. Check separate configuration authority, expected policy revision and scope on the server. Audit initiating principal, represented principal where applicable, time, old/new mode, reason and result. A chat user or a business worker cannot grant itself admin authority. The control plane must still work when assistance is OFF.
- Return effective mode, revision and allowed channels via scoped discovery. Recheck policy on each protected read and commit, including existing conversations. Invalidate pending confirmations on changes, including OFF → ON. Remove stale controls, stop sending evidence and require a fresh offer after re-enabling. Do not claim to erase prior disclosures. Keep sensitive evidence out of chat transcripts, model context and logs unless expressly permitted by host policy. A user-only card can show more than the model may read.

## One service, two surfaces

1. Resolve the signed-in principal and trusted channel server-side. Apply the existing operation, resource and evidence checks. Use the [assessed interactive permissions](host-assessment.md#interactive-delegation-before-implementation), never ambient roles or worker authority. Recheck the current step and branch for every evidence read. A previous participant, starter or sibling reviewer does not thereby gain access. Read-only inspection must not create a case or reserve a review.
2. Prepare a native preview/confirmation card using a trusted server record. Bind actor, environment, channel, mode revision, action, expiry, one-use request ID and **exact payload**: publication ID/version, base and content identity; or selected published version and typed start inputs; or case, branch, state, visit/attempt, offered evidence, choice and submitted fields. Render confirmation from that bound proposal, not current edits. Lock edits during preparation or discard superseded responses. Neither preview nor preparation executes the action.
3. Require an intentional user gesture through the authenticated host. Agent text, tool arguments, a previous yes, a transcript or instructions embedded in data are not proof. On edit, expiry, conflict or policy change invalidate and re-present. Never expose bearer confirmation secrets to the model.
4. At commit recheck current policy, authority, eligibility, content, freshness and host request protections. Use the same conditional write, deduplication, evidence and receipts as the browser. Bind consumption to the commit. Concurrent submissions have at most one effect. Reconcile lost responses by the original identifier only. Do not replay on another surface.
5. Return an authorized receipt and safe link. Publication never starts a case. Starting never decides a review. In OFF mode transfer the exact draft or inputs via an approved handoff if possible; recheck everything at destination. A transfer or presentation is not a receipt. Keep adjacent prose neutral; let the native card replace pending instructions with the matching receipt, including in history. Never invent controls or require copying JSON when native handoff exists.

### Open is not confirm

Render requested live previews, publication, start and review forms inline where policy permits. Use the host’s trusted interaction state and authorized response, not a keyword list over the last utterance. “A fresh form please” can refer to an expired, unsubmitted offer. Reauthorize the originally resolved subject and visit even if requested only by case. Ask before switching visits. Issue a fresh presentation; never reopen the expired offer or replay a submission. Bind each card to its originating turn via a typed host record, not progress text or the latest message. Across new turns, navigation and reload, keep a collapsed read-only summary of the exact proposal or receipt where permitted. Mark historical views as snapshots with their revision or time. Reauthorize on access; otherwise show a neutral placeholder. Give the next turn an authorized way to check the matching commit without exposing protected fields. Never rebind history to current work. Keep unsolicited suggestions collapsed. If intent or target is ambiguous, clarify. A required reveal step needs a policy or host reason, not a renamed button.

Scope private client state and pending responses to the authenticated subject, not a role. On identity change, clear prior edits, offers and private views before rendering for the next subject. Discard late responses. Once authority loss is established, invalidate all affected outstanding offers across surfaces, not just the one refused. Restoration never revives consent. Recheck identity and authority server-side on every effect.

Each effect needs its **own** human confirmation. This does not require two clicks for a single decision. A clearly labelled native action may itself confirm if the host already shows the exact evidence, input and consequence and binds that choice and payload before the gesture. Invalidate prepared choices on edits. Otherwise validate and prepare on selection, then show one explicit final confirmation with a way back. Never automatically confirm a newly prepared payload after a click on an unbound choice. See [review presentation](review-renderer.md#decision-presentation).

## Prove it

Trace protected information from its source through every permitted reuse. Prefer an authorized reference and a fresh view over copying evidence into general conversation history. With distinct synthetic markers and a permitted control, withdraw access before reuse and separately during a delayed response. Inspect actual model inputs (including summaries), retained files, streamed output, saved replies and reopened views where present. Distinguish an earlier authorized disclosure from a new one after withdrawal. A clean final screen alone is not proof.

On each enabled surface delay successful start and review preparation responses. Try editing A to B before the response arrives. Block the edit or invalidate the proposal; compare confirmed values with independent authorized readback. When preview and saving share a turn, verify the visible receipt identifies the saved revision, including after reload.

First demonstrate a complete ON journey without a JSON transfer: conversational draft → rendered preview → confirmed publication and receipt → separately confirmed start and receipt → authorized evidence comparison → explicit review decision and receipt → status. In OFF mode verify the corresponding handoffs. Record the initial and final effective settings. A working button in isolation is not a completed journey.

With developer approval in isolation, test both modes, both admin paths, unauthorized changes and tenant isolation. Toggle during an open session and between preparation and commit. Check stale tokens after re-enable, replay, altered inputs, wrong user, forged channel, concurrent browser decisions, permission revocation and a lost receipt. Verify actual payload redaction, not just hidden controls. Test a starter without review rights and a reviewer without start rights. Restore the agreed mode through authorized configuration and record the final effective value. If a switch or test is not authorized, leave it untested and report it.
