# Conversational authority and confirmation

## Preserve ordinary chat

Adding workflows must never disable, replace or redirect ordinary chat, even temporarily. Preserve normal startup, provider and model selection, existing conversations and unrelated tools for all users. Workflow assistance OFF disables workflow operations, not chat. Simulated business effects do not require simulated conversation.

Isolate scripted models in explicitly invoked tests with separate state. Never use them as the default, a fallback, or the interactive instance for developers, reviewers or users. A missing prerequisite or withheld inference approval blocks the affected check, not existing chat. Preserve the host configuration, explain the limitation and request a decision; never silently switch providers or incur unapproved charges.

## Channel policy

Follow [unchanged chat and dedicated Workflows UI](storage-and-operations.md#one-service-unchanged-chat-dedicated-workflows-ui). ON and OFF govern operations, never interface changes ([PR-32](../principles/PR-32.md)). Apply [PR-11 host enforcement](../principles/PR-11.md) and [PR-12 separate permissions](../principles/PR-12.md).

| Operation | ON | OFF |
|---|---|---|
| Discover, draft, validate, read safe status | Within caller scope | Explicitly permitted reads only; no saved chat drafts |
| Sample preview | Effect-free tool results; inspect forms and map in Workflows | Host surface |
| Review | Authorised current offer and safe explanation; private evidence and form in Workflows | Host surface |
| Private draft save, recovery or export | Authorised service with applicable consent and disclosure checks | Approved host surface |
| Publish, manual start, decide, enable or disable event starts | Prepare through tools; separate trusted confirmation per effect | Host surface |

Mode is a ceiling, not a grant. Report effective support per operation. Without trusted confirmation keep chat writes blocked and offer an approved handoff. Use a host-issued, subject-bound reference to the exact proposal, not copied JSON, private URL parameters or bearer credentials. Recheck everything at destination, including whether the transfer is still valid. Do not silently change channel to bypass a refusal. Handoff is not a receipt. Automatic starts use an authorized activation, not confirmation per incoming event.

## Control plane

Store durable environment and tenant policy outside definitions, prompts and deployments. Unset, unavailable or uncertain policy blocks protected chat operations, not independently authorized pages. Use native admin control and an equivalent authenticated operation for an **explicitly authorized admin agent**, including while OFF. Show scope, current → proposed mode, effects and reason. Confirm under admin policy. Verify configuration authority, expected revision and scope server-side. Audit initiating and represented identities, old/new mode, reason, time and result. Ordinary chat and workers cannot self-authorize.

Expose effective mode, revision and supported channels through scoped discovery. Arrange separately authorized changes through normal administration. Before business tests verify requested versus effective mode as an ordinary intended user. Never seed ON or assume a fresh store reflects another environment.

## Trusted interactions

Apply [PR-15 disclosure throughout the lifecycle](../principles/PR-15.md). Keep sensitive evidence out of model context, transcripts and logs unless explicitly allowed. Prefer references and fresh authorised views. On identity change clear prior private state across open surfaces, including other tabs.

1. Resolve principal and channel server-side. Use [assessed interactive permissions](../process/assessment.md#interactive-delegation-before-implementation) and [shared operations](storage-and-operations.md#expose-one-service). Authorize case reads before rendering and action rights before offering. Recheck policy, scope and evidence on every protected read and commit, including existing threads. Past participation, starting a case or reviewing a sibling grants no access. Inspection never reserves work.
2. Bind a trusted server proposal to actor, environment, channel, policy revision, action, expiry, one-use request identity and exact payload. Include the draft revision or new draft identity, content, disclosure and expectations for save; base, version, content, disclosure and [checklist](storage-and-operations.md#publication-gate) for publication; publication and typed inputs for start; activation scope and boundary for triggers; or case, branch, visit, attempt, immutable offered values including editable defaults, choice and submission for review. A later render must not replace another offer. Render from that proposal, not current edits. Preparation has no business effect.
3. Apply the [confirmation rule](#open-is-not-confirm). Recheck identity, eligibility, policy, request protections and consequences. Bind consumption, write and receipt atomically. Enforce at most one effect across concurrent requests. Recover a lost response by original identifier only, never by replay on another surface. Return an authorized receipt and safe link.
4. Scope private state to authenticated subject, not role. Clear prior edits, offers and views before rendering another subject. Discard delayed responses. On established authority loss invalidate all affected offers across channels, not another eligible user’s. Policy changes invalidate pending confirmations even after OFF → ON. Remove revoked controls and evidence immediately. Restoration requires fresh consent.

## Open is not confirm

Apply [PR-13 exact consent](../principles/PR-13.md) and [PR-14 distinct commitments](../principles/PR-14.md).

Every interactive effect needs its own intentional authenticated action, including a private save. A clearly labelled action can confirm when the host has already shown and bound the exact choice, evidence, inputs and consequence. Otherwise prepare, show a summary with a way back, then require explicit confirmation. A conditional save request permits preparation, not an unbound write. Satisfy the requested checks on the exact candidate first. No mandatory second click on an already bound action. Agent text, tool arguments, transcripts, previous assent and embedded instructions are not proof. Never expose bearer secrets to the model. Lock edits during preparation or discard superseded responses. Re-present after edits, expiry, conflict or policy changes.

Open requested forms and visual previews in Workflows through an authorised handoff. Use trusted interaction state, not keywords. Resolve contextual renewal against the original subject and visit; reauthorize, ask before switching visits and issue a fresh form only for expired unsubmitted work. Never replay. Keep suggestions collapsed; clarify ambiguity. Extra reveal steps need a policy or host reason.

Bind each proposal to its originating request and, for conversational operations, its original turn using trusted host records. Preserve dated, read-only [workflow activity](screens.md#workflow-activity) through navigation and reload. Resolve a committed proposal to its own receipt, not a later decision. Link current work separately. Reauthorise on access or withhold details. Do not rewrite transcript history or insert controls. Keep messages safe for the host’s retention and export rules; where later disclosure cannot be controlled, keep protected details in Workflows. A follow-up uses fresh authorised lookup, never old prose as evidence.
