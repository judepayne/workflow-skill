# Workflow interface

Host-owned contract for production workflow clients. Replace every placeholder with host evidence or an explicit unavailable status; do not advertise template labels as callable operation names. Keep this document available through the approved host discovery surface, including for partial integrations. Do not include secrets, credential references, private infrastructure, internal runbooks, host source paths or command-line/storage fallbacks.

## Human summary

<Briefly state prerequisites versus what this host actually supplies, target versus stand-in, substituted dependencies, what clients can build/do now, blocked journeys and next owner action. Link to detail below; do not imply a local demo proves target readiness.>

## Host and document identity

- Host: <host identifier>
- Environment: <environment; never imply test evidence applies to production>
- Host release/revision: <exact release/revision>
- Document revision / updated: <revision and timestamp>
- Approved document locator: <docs/workflow-interface.md or explicit host-provided locator>
- Host owner / safe support route: <public-to-intended-client contact>
- Model and partial-setup limits: <single alpha workflow model; available, missing and unverified capabilities, blockers and target differences; unavailable operations fail explicitly without ignoring fields>
- Execution scope: <same-host exact child versions, one child level, typed contracts, inline/named decisions, bounded local loops and branch support; explicit capability limits>

## Allowlisted discovery

Clients use only the host-approved locators listed here for the model, schemas and examples. Do not search host code, invoke host commands, read storage directly or follow arbitrary links as a fallback. If a locator is inaccessible or missing, report the affected capability unavailable and request the host-provided locator. Discovery does not grant invocation authority.

| Resource | Identifier / revision | Exact approved locator | Access requirements | Availability and evidence |
| --- | --- | --- | --- | --- |
| Workflow model | <alpha model documentation revision> | <locator> | <requirements> | <status; evidence> |
| Workflow and case schemas | <canonical template.schema.json and instance.schema.json; asset revisions> | <locators> | <requirements> | <status; evidence> |
| Safe examples/conformance | <authorized reference examples including initial/return review snapshots, correction outcomes, parallel and child cases; revisions> | <locators> | <requirements> | <status; evidence> |
| Current scoped capabilities and session facts | <scope, as-of/revision, completeness and execution contexts> | <combined authorized response, or explicit guide-to-catalogue/session lookup mechanisms> | <caller scope; safe restricted-metadata/escalation route> | <per-capability status; evidence> |
| Publication catalogue and versions | <visible workflows, stable IDs, descriptions/titles where supported, exact business versions and lifecycle status> | <authorized search/picker/browse locator or unavailable> | <discovery permission; distinct from case read/initiation> | <status; filters, ordering, pagination and incomplete-result signal> |
| Exact workflow source | <complete source for exact published ID/business version, content identity/receipt where available> | <authorized workflow source read/export locator or unavailable> | <source-read permission; not inferred from contract access> | <status; blocked revision journeys> |
| Published child contracts | <exact workflow ID/version, required/optional inputs and per-outcome returned names/types> | <authorized contract-read operation/locator or unavailable> | <contract discovery permission, distinct from child start/read> | <status; evidence> |

Use synthetic examples without personal data or business secrets. Identify which examples are supported by the current partial setup. No development skill installation is required to consume these resources.

## Channels and evidence

- Effective conversational mode, scope and revision: <authorized current lookup; mode is not a grant>. For each operation identify channel, resource, effective caller permission or unknown, and what is rechecked at commit. Separate review eligibility, initiation, publication, evidence and configuration rights.
- Interactive lookup: <how to match a supplied reference as this user; fields available on list, detail and current offer; multiple matches, restrictions, delegation and refresh>. Distinguish server-only matching from revealing values to the model. Document authorized contextual renewal and what the user sees directly.
- Trusted confirmation: <actual controls and stages, exact binding, expiry, conflicts, deduplication, receipt/readback>. Distinguish displayed digest prefixes from full identity. Explain version selection and first-visit release pinning.
- Draft storage, resume and export: <approved access-checked locator or portable text fallback>. Show how to resume without previous conversation access.
- Evidence: <monitor vs offer vs restricted history; model-visible vs human-only fields; redactions, attribution and source of recorded release/authority>. State whether a result is unknown, restricted or absent. Do not include privileged procedures.
- Presentation: <real page names, navigation and controls; preview forms, diagram, sample scenarios and limitations>. Document only observed interactions, not inferred prompts.
- Model: <trusted action snapshot support, validation and execution separately; approved examples and semantics, not just JSON Schema>. For each release identify normative behaviour vs illustrations and examples.

## Optional host facilities

For each row state supported, restricted, unavailable or unverified, with the authorized discovery route, scope, freshness and evidence. Describe safe user-facing behaviour, not implementation internals.

- Application entry: <actual navigation path, access-checked case links, return route or alternate surface; separate app, case and action rights>
- Human notification: <supported purposes, audience resolution, shared or individual delivery, preferences, safe destinations and fallback; reading is not deciding>
- Direct operations: <scoped author lookup by purpose; for each eligible native or connector binding give source kind, source and operation keys, exact contract, read/write, typed arguments and results, approval requirements, receipt vs final result, execution context, availability and safe status lookup. Distinguish discovery, chat use and deterministic execution. Do not expose credentials or callable internals.>
- Event waits: <source/event contracts, authorized fields and subject, supported windows, recovery bounds, status and limits; separate from human alerts>
- Event starts: <eligible contracts and mappings, authority, activation and disablement controls, exact-version binding, receipts, status and replacement behaviour; publication alone does not enable>

## Typed capability facts

<Supply these together or through the explicit authorized next lookups above. State scope, environment/revision, freshness and completeness; do not require a fixed number of calls. Mark example documents as examples.>

| Fact category | Required distinctions |
| --- | --- |
| Host operations | <actual names, purposes, typed contracts, supported channels, authorized lookup and verification status; not skills or entitlements> |
| Review eligibility | <identifiers workflows may require, separately from role labels, current caller grants and eligible individuals; avoid unnecessary people disclosure> |
| Agent skills/releases | <approved identifiers/releases, purpose, typed inputs/outputs, particular operations, supported execution contexts, who may invoke and worker authority; real/simulated/disabled/unknown per capability> |
| Execution guarantees | <model availability versus interactive execution versus unattended approval versus exact historical release launch; evidence and unresolved gates separately> |

For narrow transformations give a worked example per relevant pinned release: exact input, instruction, output, support flag and route for a first request, repeated input on the prior result and an unsupported instruction. Show what is unspecified. Identify documented behaviour, actual execution evidence and any host-enforced postcondition separately. Never present a sample as the current case result.

## Skill authoring route

<Describe how this caller can create an agent skill for a missing step. This is not workflow drafting. If unavailable, restricted or unverified, state which, the scope of that finding and the safe alternative. Do not invent a tool or expose a hidden capability.>

- Discovery: <trusted locator or scoped lookup by purpose, freshness, actual skill/service identifier, version and instruction or guide locator where permitted>
- Invocation: <same-session activation, delegated operation, user-only switch, approved surface or manual brief; exact approved invocation and how to return to workflow assistance; constraints of the workflow chat profile>
- Example: <one synthetic request and response using actual supported fields; show how to pass purpose, audience, input and output types, examples, failure handling, execution context and a safe return reference; identify unsupported fields>
- Boundaries: <caller and channel checks, permitted content and dependencies, disclosure limits, draft operations, tests and metering, confirmations, unknown-outcome lookup>
- Return: <how to retrieve the candidate, revision, scope, contract, test inputs/results and limitations; distinguish draft, save, review preparation, submission and receipt>
- Promotion if available: <allowed scope changes, approved process locator, reviewer access and decision authority, confirmation and status lookup, what approval actually does, separate release controls; otherwise record the manual boundary>
- Reuse: <how to rediscover the actual release, verify correspondence to the candidate, typed operation, audience, execution mode and worker grants; blockers and approved resumption route>

## Operations

Inventory scoped capability and channel lookup, publication search/version resolution, exact workflow source read, draft save/resume/export, validate, preview, publish, manual start, event activation/status/disablement where supported, case read/list, authorized evidence, review offer, confirmation and event/review submission capabilities, plus child-contract lookup and child execution/result acceptance with explicit availability for each. Use actual installed names and approved invocation locators, not assumed names. For a missing capability, write `unavailable` and its blocker; do not invent an invocation. Identify worker-only operations as not client-callable.

| Capability | Actual operation name and approved locator | Caller (client/worker) | Status | Evidence / remaining check |
| --- | --- | --- | --- | --- |
| <capability> | <installed name + locator, or unavailable> | <caller> | <verified / simulated / unavailable> | <safe evidence reference; limits> |

Repeat this contract block for each operation, including partial or unavailable ones:

### <Actual operation name, or unavailable capability>

- Purpose and side effects: <what changes; validation/preview never create cases/children, dispatch, notify or invoke native or connector steps; publication never starts a case>
- Availability: <verified / simulated / unavailable; environment and scope; blocker or simulation boundaries>
- Invocation: <approved transport, exact operation/route and method where applicable; no host code or command fallback>
- Inputs: <field names, types, required/optional, constraints, resource IDs, freshness/revision and idempotency fields; safe example>
- Outputs: <success shape, identifiers, revisions, durable receipts, pagination where applicable; safe example; child contracts expose public fields only, not private case data>
- Authentication: <approved host mechanism, how caller identity is established; no credential values or internal secret references>
- Authorization: <resource/action scope, represented-user/delegation requirements, execution-time checks and fail-closed behavior; discovery visibility is not permission; parent access does not imply child start/read or private-evidence access>
- Errors: <actual error codes/shapes for invalid document, missing dependency versus denied discovery, invalid result versus stale completion, denied/unavailable authority, missing capability, conflict and unknown outcome; whether anything committed; technical uncertainty never substitutes a declared business outcome>
- Safe retry: <per-error rules; exact idempotency key scope/lifetime or lookup operation if supported; freshness and authorization rechecks; no automatic replay of uncertain effects>
- Unknown outcome: <approved receipt/status lookup and authorized reconciliation route, or unavailable; never invent recovery authority or assume no receipt means no effect>
- Evidence: <test identifier/date, host revision, environment, tested identity class, allowed/denied results, simulated boundaries and untested limits; safe summary or access-controlled production-safe link>

## Authoring and review behaviour

- Returning-author revision: <find visible publication without case access, disambiguate exact base/version, retrieve full source and verify identity, semantic diff, validate/preview, new immutable publication; cases/examples/contracts are not authoring source; existing cases stay pinned>
- Scope and errors: <workflow discovery/source access distinct from publication/initiation/review/operations/case evidence; recheck retrieval and writes; distinguish conflict, superseded base, immutable duplicate, incomplete search, technical failure and unsupported read; masked denial means not visible to caller, not globally absent>
- Surface handoff: <ON confirmation and OFF handoff per action; approved draft/import surface, exact identity and receipt checks; no arbitrary filesystem/storage fallback; no implicit start>
- Missing dependency and resumption: <use the skill authoring route above where appropriate, otherwise an authorized capability request or portable brief. Retain a durable authorized draft reference/user-held summary with exact base and unresolved gates. On return rediscover actual ID/release/contracts/worker authority and revalidate before fresh consent>
- Exact child contracts: <how validation checks the pinned version's inputs, every outcome and per-outcome mappings; no caller-supplied completion or silent version substitution>
- Routing and retries: <supported typed guards, ordered first match/final otherwise, inline/named decision parity, budget/zero-retry semantics, human-only reset and branch-local cycles; no scripts or hidden fallback>
- Freshness and recovery: <host visit/branch tokens, producing-visit result invalidation, duplicate/stale rejection, recover/deduplicate original child start or pause unknown; resets require fresh results and preserve evidence>
- Case monitoring: <approved list and overview locators, relevance and eligibility filters, pagination, branch progress, permitted actor and result fields, read-only links, refresh and partial-view limits>
- Review UI: <approved preview/live rendering operation, shared native form conventions, disabled preview submission, authorized browser/chat submissions, error/focus/keyboard verification; no new styles required of authors>
- Publication/start consent: <confirmation binds exact content/version; edits repeat affected validation/preview and require fresh consent; each publication, manual start and trigger configuration change is separately requested; automatic starts follow verified activation only>

## Verification and readiness

`verified` means the stated operation and boundaries were exercised on the named environment/revision; it is not a blanket production claim. `simulated` identifies substituted dependencies and proves only the stated scope. `unavailable` includes missing, blocked or unverified capabilities; explain why. Never upgrade a status based only on documentation inspection.

- Document verification: <date/result; required fields, actual names, approved locators, access/disclosure checks and consistency with this host revision>
- Evidence tracks per capability: <model-only conformance; persisted simulated integration and substitutions; interactive model/tool invocation; real unattended exact-release execution with trusted run receipt/authority/typed output and fresh human review; historical approved pin and recovery confidence. None implies the others; no overall pass from a demo>
- Native runtime acceptance: <date/result per capability; actual operations, authorization/storage/worker boundaries, child-start/completion crash recovery, counters/freshness, native UI and remaining gaps>
- Actual developer walkthrough with `workflow`: <client release, host revision, date/result or unavailable if absent; guide discovery, a different drafted workflow, validation, preview, separate publication confirmation, separate start request and authorized inspection; actual operations and blocked stages>
- Returning-author uncoached walkthrough: <fresh session/restart; publication deliberately different from starter with no cases; search and exact-source revision; read-only chat plus write-surface variant; actual calls, client behavior, host capability status, evidence type, coaching and what remains unproved>
- Can a caller complete a case through exposed operations without manual storage edits? <yes/no; limitations>
- Second workflow reuse: <evidence or not demonstrated>
- Unavailable capabilities / next owner action: <explicit list>

Document verification is not runtime verification. Native runtime tests do not require the `workflow` client. When that client is installed, separately exercise discovery and a real isolated end-to-end case through it; never relabel a harness test or document check as that result. Maintain this document on setup, upgrade and repair as operation contracts, model capabilities, authorization or availability change. Keep internal deployment, diagnostics, migration and recovery procedures in a separate operator runbook, not here.
