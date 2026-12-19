# Author or revise a workflow

Work through the signed-in user’s approved host interface. Defining, publishing and starting are separate requests. Ask one question at a time, only when the answer changes the design. Do not lead with a schema or questionnaire.

## Task-directed discovery

Use the guide’s current capability lookup. Search by purpose or category, then resolve exact matches. Request only relevant detail. Check scope, revision, completeness and pagination. Assess each dependency independently: what is enabled, what the contract promises, where it runs and who can use it. Distinguish eligible reviewer roles from personal grants and case access. Interactive use does not prove unattended support.

Report partial results separately. “I verified inspection. Publication is not visible to me. Worker support is still unknown.” Denied, masked, incomplete, stale or failed discovery never proves absence. Refresh or name the gap; never probe hidden resources.

## Before writing workflow JSON

Use the installed guide’s approved locators. Read the current language specification, definition schema (not the case schema), closest complete example and host validation and preview instructions. Reuse verified material already in context for this release. If missing, incomplete or inconsistent, offer a business outline and identify the gap. Never infer syntax from error messages, search unrelated resources or try guessed operations.

Choose by behaviour: agent handoff, returning review with a snapshot, bounded correction, child and parent returns, independent contributions or external work. Consult the relevant mapping and semantic rules. Examples illustrate structure only. Bind the requested work to discovered roles, releases and operations with their actual input and output contracts. Do not inherit extra requirements, routes or permissions from a sample.

## Revise a published workflow

1. Search by description or ID. On a phrase miss try shorter terms, normalized IDs or authorized browsing. Follow pagination. Resolve namespaces, similar titles and versions. Ask if ambiguous. Respect a specifically requested base even if superseded. Related titles do not imply child calls.
2. Retrieve the complete published source under its own permission. Check ID, business version and full content identity or receipt. Cases, examples and public contracts are not substitutes. If blocked, offer an approved export or permitted user-supplied source with provenance labelled unverified. Start again from scratch only by explicit choice.
3. Inspect the current route and data flow. Does feedback already return to the gathering step? Can that release apply the correction in the required context? Do not relabel an existing simulation as a new live capability.
4. Propose a minimal before/after change. Preserve unrelated forms, deadlines, mappings, guards, role requirements, selectors, outcomes and supported unfamiliar fields. A new version does not change existing cases. Recheck the base and proposed version for conflicts before publication. Never silently rebase, overwrite or assume the newest version is selected for every start.

## Start with a story, not a questionnaire

Use a representative case and an exception. Prefer synthetic examples. Reuse answers already given.

- **Start and finish:** what triggers work, identifies the subject and counts as completion? Which inputs are mandatory? Is escalation a notification, terminal result or an assigned investigation?
- **Human decisions:** what existing entitlement is required? What information, choices and consequences must the person see? Which fields are required and saved for each choice? Ask what rejection means here.
- **External work:** follow [direct calls and waits](external-work.md) before recommending an agent for deterministic work. Separate a human alert from an event that starts or advances a case.
- **Agent results:** what business result must the skill produce? Who checks it? Trace every material flag, negative outcome and technical failure. For any rework, comparison or resubmission follow [corrections](corrections.md) before claiming feasibility.
- **Parallel work:** ask what each participant should receive and return. Freeze the same proposal for everyone. Give each branch explicit `inputs`, private `data` and declared `outputs` such as decision and notes. A rejection completes a contribution. Join once after all finish; route with parent rules reading `joined.GROUP.BRANCH.KEY`. Revise the proposal only after the join and request fresh reviews from everyone. If one step needs another’s work or they could change the same record, sequence them. No nested groups.
- **Time and delivery:** use elapsed days/hours/minutes, not business calendars. Use approved host notifications where available. Check reminder offset, supported audience, destination and optional escalation recipient. If required delivery is unavailable, flag it rather than promising a channel. Overdue work stays actionable. Expiry never approves, transfers or advances a step.

Decide process, authority and safety issues now. Use established host conventions for local details. Defer optional features with a clear condition for enabling them. Missing or contradictory policy on authorization, delegation, recovery or evidence access goes to its owner, not the process author.

## Business expectations

Before drafting or revising, capture the requested outcomes independently of the design. Reuse answers; show a short summary, not a test form. Ask only about material ambiguity. For example: “One lookup, at most two corrections, then investigation. Return the exact approved name or no name if unresolved.”

Choose an ordinary example and relevant exceptions. Separate what happens (inputs, simulated results and decisions) from what must be observed (visits, displayed values, effects and returns). Map these to actual steps after drafting. Preserve expectations with the draft, not in its JSON. On revision keep unaffected requirements; change an expectation only when the author changes or clarifies the request. No extra confirmation for restating clear instructions.

## Recommend skills

Recommend verified matches for new or changed steps while the author can still shape the design. Say what you checked.

- **Straightforward matches:** group them in one short proposal. Give each step, skill name, release or selection rule, and the reason it fits. For example, after verifying both: “I found two matches: **Find the record → Registry Search 2.0.0** looks up the client reference; **Read the name → Name Extractor 1.0.0** extracts the legal name from that record. Use both, or change either?” Use actual catalogue names and versions. Allow individual substitutions.
- **Choices or limitations:** take one material decision at a time. Recommend the best fit and explain the trade-off in business terms. “This corrector can append LLC but cannot fix spelling. Would you accept that limit and route other requests to investigation, or look for a broader solution?” Never bury a limitation in a group approval.
- **No fit:** distinguish a confirmed gap in the visible catalogue from an incomplete lookup. Check [host skill authoring](capability-handoff.md#create-a-missing-skill) before asking the user to find a developer. Where a new skill could fill the gap, offer to draft it through the host, not to implement it yourself. If an existing skill only needs approval or a different execution grant, address that instead. Do not replace a missing connector, service or permission with instructions.

Treat recommendations as provisional until accepted. Respect choices already made, including unchanged steps on revision. Carry them into the draft and preview; recheck on resumption and reopen only changed choices or material new constraints. Keep agreement in the authoring context, not invented workflow fields. A request to explore or save a draft need not wait for all choices; label unresolved steps explicitly.

## Verify dependencies without effects

Check the **specific operation**, not just the connector. Lookup does not imply creation. Verify caller and worker permissions separately, typed results, approved destinations, deduplication and receipt lookup. Do not test with a live write. Never embed scripts, integration credentials, execution identities or direct external calls in a workflow.

Selectors are exact (`1.6.2`), minimum (`1.6.2+`) or inclusive (`1.6.2-1.6.4`). At first visit to each agent step the case pins the numerically latest matching approved release. It reuses that pin, including after restart. An unavailable or withdrawn pin blocks dispatch; do not substitute a newer release, script or model call.

Separate actual worker support from interactive-only, simulated, disabled or unknown execution. A simulator can support an explicitly agreed sandbox test, with separate publication and start confirmations. It cannot satisfy a real-worker request. Keep unsupported paths in draft and offer a [capability brief](capability-handoff.md). Continue independent work without dropping blocked requirements.

## Bind the data

Use the current host contract; there is no document-generation selector. Bind literal declared `input.key`, `data.key`, parent `joined.GROUP.BRANCH.KEY` and read-only integer `loop.NAME.retries_used` only where allowed. Human controls are text. `require` and `save` reference editable fields. An omitted optional save does not guarantee a value. Where supported, a trusted action `snapshot` copies a bound read-only value from the actual review offer, never the user’s submission. Do not assume that history is a binding source. Never map into case identity, state, revision or history.

## Design cooperating workflows together

- Agree the public inputs, outcomes and parent response together. Use exact published versions on one host. No self/circular calls, children calling children, attachment to an existing case or cross-case cancellation. A draft child needs its own confirmation and publication before the parent can be verified.
- A callable child needs host-confirmed eligibility, not just nonempty `outcomes`. For each outcome declare primitive fields (`string`, `boolean`, `integer`, `number`) or none. Every outcome needs a reachable root terminal returning exactly its fields. Branch terminals complete local contributions, not public results.
- Supply compatible inputs. No unknown keys or optional-only source for a required input. Route each outcome exactly once. Save only needed returned fields. Each event must write each destination at most once. Verify required values on each path. Never read a name on a reason-only result.
- A child’s business failure can have its own parent route. A timeout, denied access or malformed result is not such an outcome. Only a valid accepted completion advances the parent. A new visit needs a fresh child; invalidate that step’s old result mappings without erasing independent writes, history or explicitly carried feedback. Reuse the existing start when recovering the same visit.

## Decisions, bounded retries and fresh evidence

1. Inline choices and named decisions use ordered local routes. Candidate mappings apply before guards. Test one or more `when` entries in order, then exactly one `otherwise: true`. Use typed literal equality on an available input, data field or joined result, or test named-loop exhaustion. Missing or mistyped required values are errors, not fallback. A decision evaluates automatically once per visit.
2. Give each automatic loop a unique local name and entry, a nonnegative maximum and an exhaustion exit. A `retry` must target its entry as the final otherwise after an earlier exhaustion test for that loop. No automatic return from exhaustion. Have the validator check every possible automatic cycle, not just likely branches.
3. Count a retry once when its route commits, not when work restarts. Only an explicit authorized human `reset` can return to the entry with a new cycle and count zero. Never combine retry and reset. In parallel scope the budget to its branch and enclosing visit.
4. Every return needs fresh evidence and a new review deadline where configured. Equal text does not make old submissions valid. Evidence records what was shown, submitted, decided, by whom and when. Access and retention belong to the host. A review grants no delegation. A business retry never authorizes replaying an uncertain effect.

Before handoff, [walk the exact candidate](preview-and-publication.md#business-walkthrough), including all approval routes and actual operation counts. Finish with [validation, preview and publication](preview-and-publication.md). State whether the result is an outline, an unvalidated draft or the exact host-validated draft.
