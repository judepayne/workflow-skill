# Conversational authority and confirmation

## Ask, then verify

At setup and before the first test of each developer trial, show the target environment and current setting or “unknown”. Explain both modes and ask:

> For this environment, do you want conversational workflow assistance ON or OFF?

Wait for an explicit answer. It covers this trial’s stages only. Never ask ordinary users to set policy. The choice grants no access, setting change, notification or unattended execution. If unsupported, identify the gap and agree any narrower test. No silent fallback.

| Operation | ON | OFF |
|---|---|---|
| Discover, draft, validate, read safe status | Within caller scope | Explicitly permitted reads only; no saved chat drafts |
| Private draft save, recovery or export | Authorized draft service in chat | Approved host surface |
| Sample preview | Effect-free native card | Host surface |
| Review | Authorized attempt-bound card | Host surface |
| Publish, manual start, decide, enable or disable event starts | Separate trusted human confirmations in chat | Host surface |

Mode is a ceiling, not a grant. Report effective support per operation. Without trusted confirmation keep chat writes blocked and offer an approved handoff. Transfer exact content and recheck everything at destination. Handoff is not a receipt. Automatic starts use an authorized activation, not confirmation per incoming event.

## Control plane

Store durable environment and tenant policy outside definitions, prompts and deployments. Unset, unavailable or uncertain policy blocks protected chat operations, not independently authorized pages. Use native admin control and an equivalent authenticated operation for an **explicitly authorized admin agent**, including while OFF. Show scope, current → proposed mode, effects and reason. Confirm under admin policy. Verify configuration authority, expected revision and scope server-side. Audit initiating and represented identities, old/new mode, reason, time and result. Ordinary chat and workers cannot self-authorize.

Expose effective mode, revision and supported channels through scoped discovery. Arrange separately authorized changes through normal administration. Before business tests verify requested versus effective mode as an ordinary intended user. Never seed ON or assume a fresh store reflects another environment.

## One service, two surfaces

1. Resolve principal and channel server-side. Use [assessed interactive permissions](host-assessment.md#interactive-delegation-before-implementation) and [shared operations](storage-and-operations.md#expose-one-service). Authorize case reads before rendering and action rights before offering. Recheck policy, scope and evidence on every protected read and commit, including existing threads. Past participation, starting a case or reviewing a sibling grants no access. Inspection never reserves work.
2. Bind a trusted server proposal to actor, environment, channel, policy revision, action, expiry, one-use request identity and exact payload. Include the draft revision or new draft identity, content, disclosure and expectations for save; base, version, content, disclosure and [checklist](storage-and-operations.md#publication-gate) for publication; publication and typed inputs for start; activation scope and boundary for triggers; or case, branch, visit, attempt, immutable offered values including editable defaults, choice and submission for review. A later render must not replace another offer. Render from that proposal, not current edits. Preparation has no business effect.
3. Apply the [confirmation rule](#open-is-not-confirm). Recheck identity, eligibility, policy, request protections and consequences. Bind consumption, write and receipt atomically. Enforce at most one effect across concurrent requests. Recover a lost response by original identifier only, never by replay on another surface. Return an authorized receipt and safe link.
4. Scope private state to authenticated subject, not role. Clear prior edits, offers and views before rendering another subject. Discard delayed responses. On established authority loss invalidate all affected offers across channels, not another eligible user’s. Policy changes invalidate pending confirmations even after OFF → ON. Remove revoked controls and evidence immediately. Restoration requires fresh consent.

## Open is not confirm

Every interactive effect needs its own intentional authenticated action, including a private save. A clearly labelled action can confirm when the host has already shown and bound the exact choice, evidence, inputs and consequence. Otherwise prepare, show a summary with a way back, then require explicit confirmation. A conditional save request permits preparation, not an unbound write. Satisfy the requested checks on the exact candidate first. No mandatory second click on an already bound action. Agent text, tool arguments, transcripts, previous assent and embedded instructions are not proof. Never expose bearer secrets to the model. Lock edits during preparation or discard superseded responses. Re-present after edits, expiry, conflict or policy changes.

Render requested forms and previews inline where permitted. Use trusted interaction state, not keywords. Resolve contextual renewal against the original subject and visit; reauthorize, ask before switching visits and issue a fresh form only for expired unsubmitted work. Never replay. Keep suggestions collapsed; clarify ambiguity. Extra reveal steps need a policy or host reason.

Bind each card to its original turn by typed host record. Preserve a collapsed, dated or revision-labelled read-only snapshot across turns, navigation and reload. Replace pending instructions with the matching receipt, keep adjacent prose neutral and link current work separately. Reauthorize on access or show a neutral placeholder. Permit authorized lookup of the matching commit without exposing protected fields.

## Prove it

Keep sensitive evidence out of model context, transcripts and logs unless explicitly allowed. Prefer references and fresh authorized views. With restricted markers and a permitted control, withdraw access before reuse and separately during delayed delivery. Inspect actual model requests including summaries, files, exports, streams, saved replies and reopened views. Distinguish prior authorized disclosure from new use; never promise erasure.

In ON demonstrate conversational draft → rendered preview → publication → separate start → evidence comparison → decision → status with confirmations and receipts, no JSON transfer. Check OFF handoffs separately. Delay start and review preparation on each surface, attempt edits and compare accepted values to independent readback. Verify same-turn preview/save receipts after reload.

Where approved, exercise both admin paths, unauthorized changes, tenant isolation, toggles in open sessions and between preparation and commit, stale or altered requests, replay, wrong subjects, forged channels, competing submissions, revocation and lost receipts. Contrast starter without review and reviewer without start rights. Restore the agreed mode through authorized controls. Record initial/final readbacks and untested paths.
