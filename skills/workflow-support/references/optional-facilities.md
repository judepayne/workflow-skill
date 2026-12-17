# Reuse optional host facilities

Look for **behaviour**, not product names. During assessment trace one existing consumer through registration, authorization and execution. Use only inspection, contracts and existing evidence until scope is approved. Record each capability independently in the host guide, including combinations that do not work. A declaration, sample implementation or library dependency is not proof of an installed service. Do not build a platform feature to fill a gap without separate agreement.

## Scope decisions

For each facility, show **host evidence → proposed workflow use → isolated proof → policy decision or specific blocker**. Inspect test consumers, sample services, disabled registrations and default-deny configuration as well as the running catalogue. Distinguish an absent interface from one awaiting configuration, a grant, a recipient rule or an approved test binding. A working host demo proves neither workflow integration nor permission to run it.

- Propose the strongest safe development path the host supports. Separate implementing the adapter, exercising it with synthetic identities and enabling it for real users. Ask for the narrowest missing decision, with a recommended test arrangement and its limits. Do not bundle unrelated authorities. Never create grants, activate starts or infer consent from silence.
- Treat navigation, human delivery, synchronous calls, submission, correlated completion, independent arrivals and automatic starts separately. Also account for child cases, agent workers, scheduled work and the skill-authoring round trip. Missing agent launch authority does not by itself prevent a deterministic operation, local child transition or inbox integration. Each needs its own authority check.
- For every omission name the missing prerequisite, explicit exclusion or unverified assumption, and what would resolve it. If only live operation is barred, propose integration behind disabled defaults with an approved isolated test. If no safe test exists, distinguish implemented but unproved from not implemented. Continue unrelated approved work.

## Application integration

If the host has an application or module convention, register **one Workflows application**. Reuse its entry points, navigation, routing, page lifecycle, availability configuration, accessibility and access checks. Keep the workflow implementation together behind those boundaries. Use the host’s link builder for a specific authorized case or review, including return navigation. Do not add a duplicate main menu link or a module per workflow. Without that convention use the normal authenticated workspace or approved handoff. Hiding a link never protects the destination. Check application, case, evidence and action rights separately, including after access changes.

## Human notifications

Use the native human notification service for required alerts, reminders and escalations where the approved audience can be expressed. Resolve current eligible recipients or an approved shared destination, not names copied from a draft. If only individual delivery exists, propose a specific approved synthetic recipient mapping for the trial; agree the recipient policy before expanding a role. Do not assume a shared address is required. Respect user preferences and host delivery policy. Minimize content and recheck audience on delivery and destination access on open. Bind each delivery to the visit, purpose and intended destination so retries do not duplicate it. Never give a stale link decision authority.

No service? Identify approved alternatives or block only the required alert. Do not build a parallel inbox, invent email delivery or use software events as a substitute for human communication. A missing, read or dismissed alert has no effect on case state. A user can always find authorized pending work through the case surface independently of delivery.

## Operations and events

Assess each row independently. Report read, write, asynchronous submission, monitoring and automatic start support separately. An agent tool list, a deterministic validator and a connector client do not establish general native invocation support.

### Native tools

Trace how the host defines, registers, resolves, authorizes and runs its own tools outside an agent turn. Identify any caller context tied to interactive sessions. Show the developer eligible operations, recommended exclusions, execution identities, resource boundaries, required human decisions and evidence for recovery. Agree explicit per-operation bindings; default to none. Never inherit the whole chat tool list or impersonate the initiator.

After approval, reuse the host call path through one adapter for [direct operations](../../workflow-core/references/external.md#invoke). A reviewed binding table is sufficient without a registry. Resolve by exact catalogue identity, not dynamic function lookup. Pass trusted service and approval context separately from mapped business arguments. The tool or its host policy must enforce required decisions even if a different workflow omits the review. No model turn, connector wrapper or separate server is required. If the host cannot enforce these conditions, report the gap instead of bypassing it.

### Capability checks

| Evidence to trace | Required distinction |
|---|---|
| Operation catalogue → approved non-agent call | Exact input/output and effect contract, invocation principal, scope, stable intent, status lookup, deduplication and uncertain-result owner. An interactive tool may not be callable unattended. |
| Source → authenticated event or observable fact | Exact contract, stable occurrence identity, allowed projection, subject and scope. A change hint is not the new value. Establish whether authoritative reads can recover missed completions or every required occurrence. |
| Host delivery → consumer commit | Registration rights, boundary, replay horizon, acknowledgement, redelivery, ordering, cancellation, outage detection and recovery. A transient listener, latest-value poll or job-start hook alone is not a durable wait. |
| Start policy → versioned activation | Separate enable/disable controls, approved caller and permitted input/resource scope, start boundary, replacement policy and protection against feedback across cases. |

Prefer a host event service through its supported interface. If none exists, an existing callback or scheduled reconciliation facility is acceptable **only** where it supplies equivalent guarantees for the declared use. A lookup proving one ticket’s final result need not support independent event starts. A synchronous operation needs neither listening nor an event service. Do not query private broker storage, create a messaging system or prescribe an integration protocol.

### Shared execution

Apply the matching core external rules through the same domain operations as other steps. Use reviewed host bindings, not executable instructions embedded in workflow data.

1. **Invoke:** persist a visit-specific intent and arguments, check effect and current authority, dispatch without an agent, bind the confirmed receipt to that intent. Resume from it after interruption. Do not repeat a write to find out whether it happened.
2. **Await:** persist a recoverable interest and freeze its subject and entry boundary with the step. Arrange registration and catch-up without a gap. A unique request may have completed before its ticket was saved. Reconcile that request; never look up “the latest” for an unrelated visit. An ordinary wait accepts nothing before entry. Retire on transition and reject late deliveries even if unregistration lags.
3. **Event start:** store an independently authorized activation against the exact published version. Do not activate by publishing, opening an app, starting a child or choosing chat mode. Resolve the activation and verify the start grant, scope, producer and input mapping at delivery. A disabled or superseded activation cannot start new work. Preserve old case interests.
4. **Consume:** use one shared consumer or equivalent host handlers, not a process per wait or job per workflow. Route by trusted registration to either start or resume. Validate authority, contract, occurrence, scope and freshness; never trust a payload-supplied case, actor or next step. Commit the consumer key, evidence and case creation or visit transition atomically or through recoverable idempotency. Acknowledge after durable handling. Recover the prior receipt after a crash; classify invalid deliveries for safe disposition under host policy instead of looping. Keep independent branches and consumers isolated.
5. **Operate:** monitor stalled subscriptions, lag, failed deliveries, expired claims and uncertain calls. Distinguish an ordinary wait from inability to observe. The host owns transport retries and credentials; Workflows owns correlation, transition validation and business evidence. Keep worker permissions independent of any person who received an alert.

### Prove the integration

Exercise each approved path **from Workflows**, not just the host’s sample consumer. Use the ordinary development composition so the developer can repeat the demonstration after restart. Keep fixture registrations and identities out of normal deployments.

- Enter a human review. Check one native alert per approved destination, authorized opening, duplicate suppression, revocation and a stale link after completion. Reading must not advance the case. Prove reminders separately with controlled time.
- Exercise native reads and writes separately using the E7.4–5 contrasts. Observe the actual handler, model boundary, effect and case independently; a connector-only pass is not native evidence.
- Invoke an approved synchronous connector test operation where available. Then submit two synthetic requests and complete them in reverse order, one before wait registration. Restart the consumer and redeliver. Verify the correct cases advance once with exact evidence, no duplicate submission and no model deciding correlation.
- Deliver an independent occurrence before and after wait entry. Separately show publication alone creates no case, authorized activation starts one case per eligible occurrence, and disablement stops new starts without breaking existing waits. Test unauthorized and repeated delivery. An operation completion is not proof of independent arrival support.
- Where supported, connect these paths in one demonstration ending in a human review. Inspect durable case history and host receipts as well as the user surface. Record any unsupported leg separately; do not replace a missing service with bespoke workflow infrastructure.
