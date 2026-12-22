# Workflow design

## 1. Workflows, cases and steps

A **workflow** describes the order in which work takes place and the conditions under which it can proceed. It specifies the information needed to start the process, the work to be done, and the possible outcomes. Publishing a workflow makes a particular version available for use. It does not start any work.

A **case** is one run of a published workflow. Each case has its own inputs, collected data and history. Cases that use the same workflow may be at different points in the process. Publishing a revised workflow does not change the version used by a case already in progress.

A **step** is a unit of work, such as researching a name or reviewing a proposal. Use workflow, case and step in the interface and in conversation. The document keys `template` and `current_state` are technical identifiers.

The underlying state machine represents the process as **states** connected by **transitions**. A state identifies the work in progress or the decision to be made. A transition specifies where the case goes when a particular event occurs. A state at which the process ends is called a **terminal state**.

The distinction between a state and a transition matters when describing work. A human review, for instance, is a state: the case can remain there for some time. Approval is an event. The transition associated with approval determines what happens next. Two workflows can use the same review procedure and have different routes after approval.

### Example: reviewing a client’s legal name

Consider a process in which an agent researches a client’s legal name and a member of a review team checks it. The workflow requires a client reference to start a case. It has two steps and one final outcome:

| Step or outcome | Work | What happens next |
|---|---|---|
| Gather name | An agent uses the client reference to research the legal name. | A valid result sends the case to review. |
| Review name | A reviewer examines the proposed name. | Approval ends the case. Rejection sends it back to research with a reason. |
| Name validated | None. | The case ends. |

The [workflow](skills/workflow-core/assets/client-name.template.json) contains the research instructions, review form, deadline rule and routes. The [case record](skills/workflow-core/assets/client-name.instance.json) contains a reference to the workflow version, the client reference, the proposed name, the current step and the time this particular review is due. It also records the agent run that produced the name. The form and its rules are stored once, in the workflow.

The following entry from the workflow defines the research step:

```json
{
  "gather_name": {
    "operator": "agent",
    "task": "Find the client's official legal entity name",
    "skill": "gather_client_name_skill",
    "skill_version": "1.6.2-1.6.4",
    "inputs": {
      "client_ref": { "from": "input.client_ref" },
      "reviewer_feedback": { "from": "data.rejection_reason", "optional": true }
    },
    "outputs": {
      "legal_name": { "type": "string", "save_to": "data.proposed_name" }
    },
    "on": { "completed": "awaiting_validation" }
  }
}
```

The `inputs` section specifies what the agent receives. The client reference is available from the start. Reviewer feedback is optional because there is none on the first visit. The `outputs` section specifies the expected result and where to save it. The workflow accepts a result only from the run requested for this visit, and only if the result matches the declaration. The `on` section gives the destination after acceptance.

Names such as `input.client_ref` are references to declared values, not expressions to evaluate. A step may save results only to its declared destinations. It cannot use an output to change the case’s identity, state, revision or history.

### Versions and revisions

A case records which process it runs, which instructions an agent used, and how far the case has progressed:

| Identifier | Meaning |
|---|---|
| Workflow version | The published version of the process used by the case. |
| Skill release | The edition of the instructions used by an agent step. |
| Case revision | The number of the current case record, starting at 1 and increasing when a transition is recorded. It distinguishes one review visit from a later one. |

A workflow may specify an exact skill release (`1.6.2`), a minimum (`1.6.2+`), or an inclusive range (`1.6.2-1.6.4`). On a case’s first visit to an agent step, the workflow selects the numerically latest approved match and records it. Retries and later visits to that step use the same release. If it is no longer approved or available, the step cannot run. The history retains the selected release and the identifier of each run.

## 2. Child workflows

When one workflow delegates a step to another, the caller is the **parent** and the workflow it calls is the **child**. The parent specifies the child’s workflow identifier and exact published version. Each visit to the step starts a child case with its own data, state and history. The parent waits for its result.

In the legal-name example, several review processes might use the same research procedure. The parent can retain the human review and replace its agent step with a reference to a research workflow. The reference below identifies the child. The [implementation appendix](#appendix-workflow-model-reference) shows the complete parent, including its inputs and outcome routes.

```json
{
  "operator": "workflow",
  "template": { "id": "research_client_legal_name", "version": 1 }
}
```

### Inputs and outcomes

The child workflow declares its required and optional inputs. It also declares its **outcomes**: the named results it can return when it reaches a terminal state. Each outcome has its own set of returned fields and types. Together these declarations form the **contract** between the two workflows.

| Declaration in the research workflow | Use in the parent |
|---|---|
| Start inputs: `client_ref` (required text), `reviewer_feedback` and `source_hint` (optional text), `retry_number` (optional integer). | Supply the client reference on every visit. The research procedure can use the retry number to try another source and the reviewer’s feedback to distinguish similarly named clients. |
| `name_found`: returns `legal_name` and `source_type`, both text. | Save the proposed name and its source for this attempt. Use the source to determine whether the name is ready for review. |
| `cannot_verify`: returns `reason` as text. | Save the reason and refer the case for manual investigation. No name is available on this route. |

Each terminal state in the child identifies the outcome it returns and supplies the declared fields. The parent must specify a route for **every outcome** of the child version it references. Before publication, validation checks the input mappings, the outcome routes and the types of the values passed between workflows. A parent route that reads `legal_name` after `cannot_verify`, for example, is invalid. The parent may read the child’s declared results, but not its internal case fields.

A child outcome does not determine the outcome of the parent. One parent might respond to `cannot_verify` by ending its own case. Another might ask an agent to try an alternative source. Even if the child explicitly returns `failed`, the parent may recover without changing the child’s recorded failure. A timeout has a different meaning: until the child’s result is known, there is no outcome on which the parent can act.

### The relationship between cases

The application keeps a lasting record of which child case was started for each visit to a parent step. If processing stops and restarts, it resumes with the same child. Re-entering the step deliberately starts a new child. The parent accepts a result once, for the visit that requested it. Neither the act of starting a child nor a late result from an earlier visit advances the parent.

The application must establish who is authorized to start the child and which results the parent may receive. Access to a parent case does not imply access to the child’s research notes. A user may be able to see that research is pending without having permission to open the research case.

### Calling a service and waiting for a result

Not every automated step needs an agent. An **Invoke** step calls a specific approved operation with declared inputs. A synchronous lookup can return the answer immediately. A request for work may instead return a ticket. In that case it is the *submission* that succeeded, not the work itself.

An **Await** step waits for a particular fact about a particular subject. In this [inspection example](skills/workflow-core/assets/inspection.template.json), a warehouse reports a parcel’s arrival, an inspection service issues a ticket, and the case waits for the result for **that ticket**. Only a verified result can distinguish a pass from a failed inspection. Missing evidence is neither. A wait can also stand alone: a case may be waiting for someone to upload a document without requesting an upload itself.

An event can have two distinct uses. A separately enabled **start trigger** creates a case with mapped inputs. An active wait resumes an existing case at its current visit. Neither a message addressed to a person nor a notification that a resource changed is, by itself, evidence of either business event. The [external step rules](skills/workflow-core/references/external.md) cover early and repeated results, fresh visits and authorized automatic starts.

## 3. Guards, decisions and retries

A **guard** is a condition on a transition. It tests declared data to determine whether the case may take that route. For example, `name_found` establishes that the research returned a name. A guard can test whether the source qualifies that name for review under the parent’s policy.

An author may attach guarded routes directly to an outcome. Alternatively, the workflow can include a **decision state** whose sole purpose is to select a route. A decision state is useful at the start of a process that assigns cases to different paths on the basis of their inputs. Both forms use the same rules:

1. Evaluate the guards in the order given and take the first route whose condition is true.
2. Require a final `otherwise` route specifying what to do if no guard is true.
3. Evaluate guards only on valid data. A missing required value or a value of the wrong type is an error, not grounds for taking the `otherwise` route.

Evaluating a guard does not launch an agent, call an external service, modify data or grant permission. If a route requires further research, the work begins when the case enters the research step.

### Example: selecting a route after research

![Name review steps: the research outcome and source determine whether to retry, investigate, or request human review. The reviewer may approve or request a correction.](img/name-review.svg)

The diamond represents a decision state. The numbered arrows show the order of its guards. The reset label on the correction path describes the effect of that transition; it does not represent a separate step. Manual investigation is shown as a destination without detailing its subsequent procedure.

| Order | Condition after `name_found` | Destination |
|---|---|---|
| 1 | The source is the official registry. | Human review. |
| 2 | The retry limit has been reached. | Manual investigation. |
| 3 | Otherwise. | Another research attempt using a different source. |

Order matters on the final permitted attempt. If that attempt returns an official registry entry, both the first and second conditions are true. The first route sends the name to review. If the final attempt returns only an unofficial source, the second route sends the case to investigation.

### Retry limits and resets

An automatic loop must have a name, a maximum number of retries and a route to take when no further retry is permitted. An unannotated initial attempt does not use a retry. With `max_retries: 2`, a research workflow can therefore make one lookup and two further attempts. A correction workflow can instead spend its first retry entering correction after the initial human review. The counter belongs to that loop and cycle. It increases once when the retry transition is recorded. Restarting a background job does not change it. A retry following a known but inadequate result does not authorize repeating an external action whose result is unknown.

A **reset** is a property of a transition that starts a new cycle for a specified loop. Returning to an earlier state does not by itself reset anything. A reviewer’s request for correction can reset the research loop: the number of retries used returns to zero, the next child receives the reviewer’s reason, and a fresh result is required. The previous result remains available as context. It cannot satisfy the new request.

For example, the initial research may return an unofficial source, followed on retry by a registry entry. If the reviewer finds that the entry belongs to a similarly named company, they can request correction. The next research cycle may return exactly the same spelling with a registry entry for the correct company. The reviewer can approve that result. The history distinguishes the two decisions by the evidence presented, even though the names match.

## 4. Human review and case history

A human step defines the fields a reviewer sees, which fields they may edit, the actions available to them, and the values each action requires or saves. In the name review, the proposed name is read-only and rejection requires a nonblank reason. The form uses text fields. The application in which the workflow runs (the **host**) supplies the page layout and controls.

Reviews appear in a shared inbox for a **role**, an existing host permission group. A member must have access to the case as well as permission to perform the review. There is no individual claim or assignment. The first valid decision recorded for a visit completes the review step for the role.

At submission, the host rechecks the reviewer’s identity, access, required fields and review visit. It determines the next state from the workflow. It does not accept the reviewer’s identity, destination state, or a purported copy of the evidence from the browser. An invalid, stale, duplicate or unauthorized submission leaves the case unchanged.

### Retaining the proposal a person rejected

A rejection can save an editable reason and also take a **trusted snapshot**: `"snapshot":{"proposal":"data.previous"}` copies a bound read-only text field from the host's evidence for this review. It is not a user edit, history query or agent call. This is deliberately narrower than a general assignment language. The [contract](skills/workflow-core/references/model.md#trusted-review-snapshots) defines valid sources, destinations and atomic writes.

The [example](skills/workflow-core/assets/review-snapshot.template.json) has separate first and returning reviews. The first never needs a previous value. Each rejection captures the name actually shown before correction can overwrite it. A → B → C shows A/B then B/C; A → B → B shows B/B on a fresh visit. Unsupported feedback or exhaustion opens a human investigation, not just an outcome named “investigation”. The investigator can close unresolved or submit findings and a new proposal for one final review.

### Monitoring a case

Use **Workflows** for the navigation entry and page heading. Register it in the host’s application area when available; otherwise follow its usual navigation. The **Workflows** tab lists drafts and published versions. The **Cases** tab lists the cases relevant to the signed-in user under the host’s access rules. This includes work the user may monitor after it has passed to another step. The list distinguishes **Waiting on me**, **Waiting elsewhere** and **Finished**. Waiting on me means the user can act on a current review. A case with simultaneous reviews appears once, with an indication of each visible branch. Blocked work, unknown results and unverified eligibility are labelled separately.

One [process map](skills/workflow-support/references/requirements/screens.md#process-map) explains both what could happen and what did happen. Before starting, the [published template](skills/workflow-support/assets/template-1100.png) shows responsibilities, parallel work and choices. Label the junction where the lines fork: **Choice** (circle) for one route, **Parallel** (horizontal bar) for all required lanes. The labels stay at the fork even when lanes stack on a phone. In the [corresponding case](skills/workflow-support/assets/revision-1100.png), the host combines that pinned version with recorded visits, decisions and [operational evidence](skills/workflow-support/references/requirements/storage-and-operations.md#operational-status). A rejection and a later approval are separate visits. Identify [repeated operations](skills/workflow-support/references/requirements/screens.md#repeated-visits) as Attempt 1, Attempt 2 and so on in both the map and activity; these count business visits, not transport retries. Responsibility is independent of status. The diagram explains decisions in business language without changing the underlying rules or enlarging access.

The [screen contract](skills/workflow-support/references/requirements/screens.md#cases-and-monitoring) defines the list, detail view and browser checks. A progress view does not require access to the complete workflow source or private child records. The host limits the information returned to the browser, including identities and counts, before displaying it.

### Deadlines and parallel reviews

Deadlines use elapsed time: `P2D` means 48 hours, not two working days. The due time is calculated on entry to a review and cleared when the visit ends. Each scheduled reminder goes once to the role’s shared destination. Overdue reviews remain available. An escalation notifies a designated recipient without transferring responsibility for the step, advancing the case or granting access to it.

**Parallel steps are independent.** If Finance needs Legal’s answer, put Finance next, not alongside Legal. In the [parallel example](skills/workflow-core/assets/parallel-review.template.json) both teams receive the same frozen proposal. Each returns a decision and a note. Neither can edit the proposal or see the other’s work through a binding.

The **join** collects the declared results once everyone has finished. Rejection is a completed answer. The parent checks `joined.parallel_review.legal.decision` and its Finance counterpart. Two approvals finish the case; otherwise the investigator sees both notes, revises the proposal and requests two fresh reviews. An approval never transfers to a changed proposal.

The [case record](skills/workflow-core/assets/parallel-review.instance.json) keeps inputs, working data and attempts separate. A private retry leaves the other reviewer’s offer valid. The last completion and the [join record](skills/workflow-core/references/instance.md#join-evidence) commit together. See [branch rules](skills/workflow-core/references/model.md#independent-parallel-work) for projections, exports and re-entry. Groups cannot nest.

### Decision evidence

History records each event that affects the course of a case. For a human decision this includes the values shown, the values submitted, any reason given, the verified reviewer, the decision and its time. The host binds each immutable offer to the authenticated viewer and exact attempt; another viewer opening the same review step cannot replace that evidence. The host saves that evidence with the transition. Reading a field later cannot establish what the reviewer originally saw.

For a child step, history identifies the parent visit, child case, outcome and returned values used. For an automatic decision, it identifies the rules evaluated, the relevant values or lasting references to them, and the route selected. Retries and resets identify the loop, cycle and change in count. This allows a reader to establish why a case went to investigation without applying newer rules to old data.

A reset changes which result is current; it does not remove previous results or decisions. The record need not contain every keystroke or a complete agent transcript, and must not contain credentials. Access to evidence and its retention period are matters for the host’s policy.

## 5. Authoring and operating workflows

The production skill, [`workflow`](skills/workflow/SKILL.md), supports two activities: authoring a workflow and working with a case. To create or revise a workflow, the author describes a representative case and an exception to the usual process. The skill asks about decisions that affect either path, such as what a rejection means or when manual investigation is required. It obtains technical details from the host’s published interface.

| Activity | Procedure |
|---|---|
| Draft | Discover the relevant capabilities. Record business expectations before writing the definition: trigger, participants, permitted actions, limits and results. Obtain the [current language, definition schema and a relevant worked example](skills/workflow/references/authoring.md#before-writing-workflow-json). Without them, offer an outline. |
| Validate | Check the exact draft. Verify that the required skill releases, roles, notification destinations and individual external operations are available to the intended callers. Permission to look up a client record does not establish permission to create one. |
| Preview | Use sample data to examine ordinary, correction and failure paths. Show the proposed review form. Preview must not create a case or child, publish a version, launch an agent, call external operations, register listeners, enable triggers or send notifications. If a rendered preview is unavailable, identify any walkthrough as a simulation. |
| Publish | Apply the [publication gate](skills/workflow-support/references/requirements/storage-and-operations.md#publication-gate): verified dependencies, passed executable expectations and explicit author acceptance of remaining requirements against the exact draft. Recheck and reconfirm after edits. Publication creates an immutable version: its contents cannot subsequently change. |
| Start or inspect | Manually start a case only on a separate request, with the required inputs. Enabling future event starts is a separate decision. Report the case identifier returned by the host. A status request uses authorized reads only. Distinguish waiting for work, a known blocker, confirmed failure and uncertainty about an action already attempted. |

A valid definition can still return a rejected name. The host [compares simulated results](skills/workflow-support/references/requirements/storage-and-operations.md#business-verification) with expectations derived from the request, not the definition. For example, supply distinct proposed, rejected and approved names and check what the consumer receives. Count actual correction visits, not retry annotations. Keep scenarios and expectations beside the draft, outside executable documents. Revisions preserve requirements but retire earlier proof. Repair the draft, not the expectation, unless the author changes the requirement. Passing samples prove only the exercised paths.

### Creating a missing agent skill

When an authorized catalogue check finds no suitable operation, `workflow` can [coordinate creation](skills/workflow/references/capability-handoff.md#create-a-missing-skill) through a host’s existing skill author. `workflow-support` discovers the route during assessment and documents [how to invoke it and return](skills/workflow-support/assets/workflow-interface.template.md#skill-authoring-route). A name in a catalogue does not establish that one skill can invoke another. The host may support same-conversation authoring, a user-directed handoff, or neither.

The workflow assistant retains the design. With the user’s agreement it supplies the missing step’s requirements and examples, not a new implementation. The host author creates the candidate under its own rules for content, consent, testing and scope. If no route is available, give the user a recoverable brief. The receiving assistant never gains the originating user’s permissions by assertion in a prompt.

Promotion can itself use an ordinary review workflow if the host offers it. For example, an independent team or firm reviewer considers an identified candidate and its test evidence. Their approval covers that content and target audience, not later edits or automatic worker access. The host must make the exact package available to eligible reviewers and enforce the decision; a reference alone grants no access. Publication and worker eligibility require their own evidence. The original authoring session is not a running parent case. Resume only after rediscovering a compatible release, and recheck the original workflow. No workflow field, new state type or runtime dependency on a skill author is needed.

### Revising a published workflow

An author may need to revise a workflow that has never had a case. The host therefore provides a way to find visible publications by description or identifier, resolve the intended business version and retrieve the complete workflow source with its publication identity. These operations have their own permissions. An example may differ from the published workflow, and a public child contract intentionally omits its implementation. Neither is a substitute for the source.

The authoring skill compares the requested change with the existing behaviour. For example, the [original review](skills/workflow-core/assets/client-name.template.json) sends a rejection back to the gathering agent. In the [revision](skills/workflow-core/assets/client-name-correction.template.json), a correction agent receives the current proposal and the reason, and a fresh human review follows a supported correction. The name remains read-only on the review form. A simulated response can demonstrate the route but cannot establish that a real agent can perform the work.

The skill presents the difference, rechecks the base and validates the proposed version. If publication takes place outside chat, the host must carry the exact reviewed draft to the authorized surface and provide a way to verify what was published. An edit or a conflict requires another comparison and confirmation. Existing cases keep their original workflow version and skill pins.

If a required skill cannot run in the requested context, the proposal remains a draft. Record the base, change, dependency and remaining decisions in an authorized draft service or give the author a summary to retain. When the author returns, check the actual approved release, inputs, outputs and execution authority before resuming. Permission to use a skill is separate from permission to publish or start a workflow.

### Coordinating parent and child workflows

For cooperating workflows, validation covers the parent and child together. The host verifies child eligibility from private source. The authoring skill checks that verdict and the exact public contract against the parent’s inputs, outcomes, returned fields and routes. If the child does not exist, the author may draft it separately. Each publication needs its own confirmation. Preview should include overlapping guards, the last permitted retry, the fallback and a human reset. If the host cannot validate the child contract or run a required step, keep the parent in draft.

If a required operation is missing, retain the draft and offer to prepare a request to Technology identifying the operation, inputs, expected result and recovery requirements. If discovery was denied, report the access limitation instead: it does not establish that the operation is missing. The production skill does not install software, obtain credentials, grant access, query storage directly or act under a background service’s identity.

## 6. Host integration

Use [one deterministic engine](skills/workflow-support/references/requirements/storage-and-operations.md#one-engine-many-consumers) for workflow rules. Given the same definition, case, proposed event and facts, preview and execution compute the same decision, candidate case and intended effects. The engine neither reads host systems nor performs effects.

The host verifies identity, supplies facts, checks permission, commits and dispatches. Pages and chat present authorized results, not separate interpretations of routes or counters. Historical views use recorded evidence. A second workflow reuses the same engine, operations, pages and workers.

Prefer existing facilities where available. Verify each independently; absence limits only the features that depend on it.

| Optional host facility | How Workflows uses it | Without it |
|---|---|---|
| Application registration | Register one workspace with native navigation, availability and direct-link checks. Application access is not case or review authority. | Use the host’s normal authenticated surfaces. |
| Human notifications | Deliver required alerts, reminders and escalations through approved recipient and destination rules. The case remains authoritative. | Use an approved alternative or mark required delivery blocked. Cases without that requirement still work. |
| External operations and event delivery | Call approved operations directly. Use shared authorized consumption for event starts and waiting cases. Discover calls, observation and reliable delivery separately. | A synchronous call needs no event service. A reliable host lookup may support a wait without push. Otherwise leave that path unsupported, not silently replaced by an agent or manual work. |

These are responsibilities, not required product names or interfaces. Human notifications and software events are independent. The host owns external communication and recovery; Workflows owns business matching, case transitions and evidence. A separate host capability for authoring missing agent skills remains useful regardless of these three.

| Skill | Users and responsibility |
|---|---|
| [`workflow-core`](skills/workflow-core/SKILL.md) | Defines the workflow language: schemas, [semantic constraints](skills/workflow-core/references/semantic-validation.md), transitions, mappings and worked examples. Authors and implementers use the same rules. |
| [`workflow-support`](skills/workflow-support/SKILL.md) | The integrating developer assesses the host, agrees the scope and builds or repairs shared code. This skill supplies the [validation procedure](skills/workflow-support/references/verification/validation-procedure.md), test data and verification requirements. The resulting code handles submissions and runs jobs without consulting a skill on each request. |
| [`workflow`](skills/workflow/SKILL.md) | Production users work through installed operations under their own authority. The production skill does not require the development skills or access to the host repository. |

### Assessment and authorization

The first assessment compares each prerequisite with what the checkout actually supplies. It distinguishes a trial substitute from the target deployment and identifies what can be built now, what remains blocked, and which decisions need the developer’s approval.

Before proposing changes, the developer’s agent reads the host’s guidance, including `AGENTS.md` where present, and traces existing operations. For each operation it records who calls it, whom the caller represents, what resource is involved, and how the host decides whether to allow it. This **authorization map** distinguishes observed checks from policy questions that need the developer’s decision. Changes require approval of the proposed scope. Later setup runs should reuse what has already been installed and preserve local adaptations.

Assessment covers storage and conflicting updates; application entry and authenticated routes; periodic jobs and their health checks; human notification and software event delivery; and the ability to launch an exact agent skill release and retrieve its result. For external services, the agent checks individual operations, their inputs and outputs, and their retry guarantees. Discovery and execution may use different interfaces. The design does not require a particular connector protocol, shell, storage engine or directory layout.

The storage technology does not determine whose authority a worker uses after a human handoff. If one person starts a case and another approves it, approval alone does not delegate the approver’s identity. The developer must establish the host’s rule and test it with distinct users and with revoked permission. Where the host cannot establish authority, the affected operation remains disabled.

For interactive assistance, compare the same signed-in user’s existing page and tool permissions. Reuse the host’s delegated model, including permitted business-reference lookup. Separate authorization from disclosure to a provider, transcript retention and authority to commit. Before implementation identify any differences and agree them with the developer. Do not silently invent restrictions or pass restricted evidence to a model. Unattended execution has its own authority decision.

### Channels and presentation

[One service, unchanged chat, dedicated Workflows UI](skills/workflow-support/references/requirements/storage-and-operations.md#one-service-unchanged-chat-dedicated-workflows-ui). Preserve ordinary chat and model routing throughout installation, review and handover. [Scripted models belong only in isolated tests](skills/workflow-support/references/requirements/channels.md#preserve-ordinary-chat), never in the interactive application. The existing assistant uses the workflow skill and authorised tools. It answers questions about participation, tasks and progress in ordinary conversation. Workflows owns all workflow-specific screens and activity. No chat UI changes, special mode or embedded application.

At setup and before each developer trial, explicitly choose ON or OFF for conversational assistance in that environment. Use the [channel policy](skills/workflow-support/references/requirements/channels.md): an authorized administrator or admin agent can change the host setting without deployment. ON enables scoped assistance and action preparation. Use existing trusted confirmation where sufficient, otherwise hand off the exact proposal to Workflows. OFF routes protected work to host pages. Neither grants case rights nor enables autonomous workers. Runtime enforcement, confirmation and evidence belong to the host, not the model prompt.

The [screen specification](skills/workflow-support/references/requirements/screens.md) defines the layout and interactions for a reusable workflow workspace. Adapt components and theme to the host, not the information hierarchy or safety checks. The [desktop and phone designs](skills/workflow-support/references/requirements/screens.md#design-references) define visual composition, not literal pixels or a production dependency. [Compose the business process](skills/workflow-support/references/principles/PR-31.md) rather than displaying a traversal. Check a working renderer early; implementer and independent reviewer each [compare captures against the designs](skills/workflow-support/references/verification/browser.md#visual-fidelity). Allow modest layout differences that preserve hierarchy and legibility. Material adaptations need explicit developer agreement; inaccurate or inaccessible routes remain defects.

Display a requested authorized form in Workflows, including a fresh replacement for an expired unsubmitted form. Opening it has no effect. A clearly labelled action can itself be confirmation if the trusted host has already bound the exact choice, evidence, inputs and consequence shown. Otherwise present the bound summary for a separate gesture. Never treat an earlier request or a different action as confirmation. This includes private draft saves: a conditional request permits checking and preparing the candidate, not saving a different or unconfirmed payload. Isolate client state by authenticated subject. Established loss of authority invalidates every affected offer across channels, even after restoration. Reconfirm changed business consequences, not a guard index change alone. Preserve exact accepted values end to end; refuse unsupported precision before any effect. Show business stages and verified counts, not concurrency tokens as review numbers.

### Review pages

The **renderer** is the shared code that turns a form definition into a page. Workflow authors specify the information and decisions required, not CSS or page components. When asking for a new decision, show [what changed](skills/workflow-support/references/requirements/screens.md#decision-presentation) using [authorized prior evidence](skills/workflow-support/references/requirements/storage-and-operations.md#review-context), not an inference from similar text.

For example, `workflow-support` builds the renderer during setup. Later, an author uses `workflow` to define a review with a read-only name field and Approve and Reject buttons. When a reviewer opens an authorized case, the host loads the review form from the case’s pinned workflow version and the proposed name from the case record. The renderer displays the name and buttons using the host’s controls. If the reviewer selects Reject, the submission handler checks that the reviewer may act, the review is still current and the reviewer supplied a reason. If all three checks pass, it records the decision and returns the case to research as specified by the workflow. Neither displaying the page nor processing the submission requires a skill to run.

Preview and live review use the same renderer, with submission disabled in preview. The renderer treats field values as text, and the submission handler uses the host’s protection against forged requests. Application submissions and any existing trusted host confirmations use the same case operation, with authorization checked for the respective caller. Use the [renderer guide](skills/workflow-support/references/verification/browser.md#browser-evidence) to check two workflow forms in a browser against the host reference. Test the normal page, a required-field error, keyboard navigation and focus without adding workflow-specific code or styles.

### External actions and recovery

Discover the precise contract and intended caller, not just a connector name. An author may select a logical operation or event, never a transport address, credential or runtime identity. The underlying integration may use callbacks, a subscription or periodic reconciliation. The workflow neither runs a listener per case nor reads the host’s messaging tables. Persist the wait and a recoverable matching boundary; a result may arrive before registration finishes.

Publishing never enables an automatic start. Separately authorize the exact version, source, mapping, scope and start boundary. A qualifying event then needs no chat confirmation. Changing the published version does not move that authorization. Disabling new starts does not cancel existing cases.

The host saves the decision, evidence, state and revision together for the current visit. Protect operational changes too: a child receipt can change without advancing business revision. An external action, such as creating a client record or sending a reminder, can succeed even if the host stops before saving its receipt. Before making the call, the workflow therefore records the intended action under a stable identifier for that visit. It restricts which skills, operations and resources a workflow may use and checks authorization again at execution.

The integration responsible for the external service also handles retries. After a timeout it may look up the original request, or repeat it if the service guarantees that the same identifier cannot create a second effect. If neither is possible, the workflow records the outcome as unknown and pauses the affected work for authorized investigation. Neither chat nor a background job may initiate another attempt merely because the receipt is missing. Independent branches can continue. The join needs every contribution; rejection counts, uncertainty does not.

### Published interface

`workflow-support` documents the installed interface in a host-owned Markdown guide. The conventional location is `docs/workflow-interface.md`; a host may advertise another trusted location. The [guide template](skills/workflow-support/assets/workflow-interface.template.md) identifies the host, environment, release, workflow and case schemas, and safe examples. For each operation it lists the actual name, inputs, outputs, permissions, errors, retry rules and verification status. A partial installation should identify unavailable operations. Credentials and private recovery procedures belong in separate operator documentation.

`workflow-core` is the single source of the language and examples. `workflow-support` [makes those references available](skills/workflow-support/references/requirements/host-integration.md#authoring-references) to the installed `workflow` assistant through its package or an approved host facility. The guide maps each use to the correct reference and describes the host’s actual operations. [Cold-start acceptance](skills/workflow-support/references/verification/acceptance-and-release.md#cold-start-authoring) checks that the assistant can construct, validate, save and simulate a new workflow from a business request without a developer supplying JSON.

The guide locates [one scoped discovery interface](skills/workflow-support/references/requirements/storage-and-operations.md#capability-discovery) over the host’s existing sources. Ask by purpose, category or exact identifier. A visible skill may work interactively but not unattended. An incomplete answer is not absence. Validation and preview resolve dependencies even if the assistant skipped lookup. Publication rechecks them. Discovery neither discloses hidden resources nor grants authority; every operation checks access at use.

## 7. Implementation and acceptance

The design explains the system. Within the distributed skills, core defines language semantics. The [process](skills/workflow-support/SKILL.md) separates implementation, independent design review and independent installed assurance. [Numbered principles](skills/workflow-support/references/principles/index.md) explain engineering choices and counterexamples; they are guidance, not a second specification. Requirements own observable behaviour; [verification](skills/workflow-support/references/verification/evidence.md) owns the evidence needed to support a claim. The support guides own [service and storage](skills/workflow-support/references/requirements/storage-and-operations.md), [interactive authority](skills/workflow-support/references/requirements/channels.md), [presentation](skills/workflow-support/references/requirements/screens.md) and [execution and recovery](skills/workflow-support/references/requirements/execution-and-recovery.md). The manifest specifies observable results and [independent review](skills/workflow-support/references/process/independent-review.md) determines whether the evidence proves them. A sample or an unavailable test never changes a product rule.

Plan approval opens a distinct [technical design stage](skills/workflow-support/references/process/design-review.md). The implementer writes a durable host-specific design covering all functionality and both architectural prescriptions. A fresh reviewer independently checks completeness against the requirements and correctness against host contracts. Resolve material findings and obtain independent clearance and developer approval of the resulting revision before coding. Use the design throughout implementation and repair, keeping it separate from the later browser-first encounter.

Before each consequential implementation decision, identify the invariant, independently changing facts, interruption points and recovery obligations. [Preserve established facts](skills/workflow-support/references/principles/PR-33.md) without preserving revoked access. Derive [combined checks](skills/workflow-support/references/verification/evidence.md#interaction-checks) from the actual host path; the reviewer independently challenges omissions.

Before editing, agree scope, authority, test limits and [how each capability can be observed](skills/workflow-support/references/process/assessment.md#agree-what-can-be-proved). Link the [prescribed assertions](skills/workflow-support/assets/acceptance.json) and required checks outside the manifest to demonstrations in one [coverage matrix](skills/workflow-support/references/verification/evidence.md#coverage-matrix). An alternative architecture may rule out a failure state; demonstrate the guarantee and record the unavailable experiment separately.

The [installed journeys](skills/workflow-support/references/verification/acceptance-and-release.md#installed-journeys) organise acceptance around ten business tasks (B), including a live conversation spanning a trusted decision. Observe presentation (V) at the relevant states on those paths. Automate engineering controls (T) at the actual host boundaries, including browser checks where necessary. Each business path specifies setup, ordered actions, numbered expectations, independent evidence and a wrong result to reject. [Check feasibility](skills/workflow-support/references/verification/evidence.md#path-feasibility) on the actual host before implementation. One run can supply evidence for several checks, but each retains its own verdict. None of these layers substitutes for another.

The implementer builds these checks alongside the product, tests [conformance](skills/workflow-support/assets/conformance-cases.json) and compares [host regressions](skills/workflow-support/references/verification/host-regression.md) before and after. The implementer owns the tests and [checks rule ownership and interactions](skills/workflow-support/references/process/implementation.md#construction-and-self-review) before freezing the first candidate.

A fresh independent reviewer sets expectations and private challenges, [uses the installed product](skills/workflow-support/references/process/independent-review.md#browser-first) before inspecting the implementation, then [qualifies the tests](skills/workflow-support/references/process/independent-review.md#qualify-the-tests). Both parts are required. The implementer and reviewer separately assess [implementation correctness, implementation completeness, test quality and test completeness](skills/workflow-support/references/verification/evidence.md#four-assessments) in the same coverage record. The implementer closes feasible gaps before freeze; the reviewer challenges the evidence independently. Version proof corrections separately from product repairs. Allow [at most two consolidated repair rounds](skills/workflow-support/references/process/repair-and-handover.md#repair-and-final-review), each followed by fresh review. Require full verification and independent review on the final candidate; stop early if complete.

For workflows that call another workflow, acceptance tests should also cover these cases:

- A parent omits a child outcome or reads a field that the outcome does not return. Validation rejects the parent. Preview starts no child, and an unavailable child version is never silently replaced.
- Processing stops after child completion but before the parent advances. On restart there is one parent transition and one review. A later visit does not accept the old completion.
- The final permitted lookup obtains an official source in one case and an unofficial source in another. The ordered guards select review and investigation respectively. A human correction resets the retry count and requires fresh research while preserving the earlier evidence.
- A user can read a parent but cannot read the child’s private notes. An unknown technical result, a denied operation or a missing required field cannot trigger a route intended for a declared business outcome.

Exercise the actual pinned worker against its advertised contract in an authorized sandbox. Compare first, repeated and unsupported requests, distinguishing raw results from any explicitly enforced host postcondition and the value accepted by the workflow. A successful model call alone is not sufficient.

Run the [revision checks](skills/workflow-support/references/verification/conformance-inventory.md) as well as the primary suite. In a fresh session, ask an authorized author with no case access to find a changed publication with no runs and revise it without supplying the source. Separately verify that a case already in progress retains its original workflow version. Report which steps required coaching. Keep persistence, simulated execution, interactive chat, real unattended execution and recovery evidence separate.

For a host trial, use synthetic data and a test identity. The developer should be able to use the production skill to discover the guide, draft a different workflow, preview and publish it, then separately start and inspect a case. Record which operations actually ran. A document check and a simulation do not establish that those operations work on the installed host.

Cancellation across cases, the evidence needed to resolve an uncertain external action, and the choice of agent model and reasoning settings are outside this specification.

## Appendix: workflow model reference

Sections A and B give the complete research and review workflows. Section C shows the case records across a reset. Sections D and E specify the execution rules and the results an implementation must produce. The skill and role names in the examples are test fixtures; a deployment must resolve them through its own authorized interface.

### A. Called workflow: research a legal name

The contract appears before the states so another author can use the workflow without reading its implementation. Both research steps are read-only. The first produces a report whether or not it found a record. The second extracts the proposed name only on the path that found one. This avoids putting a fictitious name into a failure result.

```json
{
  "id": "research_client_legal_name", "version": 1,
  "start_inputs": {
    "client_ref": {"type": "string", "required": true},
    "reviewer_feedback": {"type": "string", "required": false},
    "source_hint": {"type": "string", "required": false},
    "retry_number": {"type": "integer", "required": false}
  },
  "outcomes": {
    "name_found": {"legal_name": "string", "source_type": "string"},
    "cannot_verify": {"reason": "string"}
  },
  "start_state": "search",
  "states": {
    "search": {
      "operator": "agent", "task": "Search permitted sources and record the search report",
      "skill": "search_client_records", "skill_version": "1.0.0",
      "inputs": {
        "client_ref": {"from": "input.client_ref"},
        "feedback": {"from": "input.reviewer_feedback", "optional": true},
        "preferred_source": {"from": "input.source_hint", "optional": true},
        "retry_number": {"from": "input.retry_number", "optional": true}
      },
      "outputs": {
        "located": {"type": "boolean", "save_to": "data.located"},
        "report_ref": {"type": "string", "save_to": "data.report_ref"},
        "summary": {"type": "string", "save_to": "data.summary"}
      },
      "on": {"completed": {"routes": [
        {"when": {"field": "data.located", "eq": true}, "next": "extract"},
        {"otherwise": true, "next": "no_record"}
      ]}}
    },
    "extract": {
      "operator": "agent", "task": "Read the name and source from the located record",
      "skill": "extract_client_name", "skill_version": "1.0.0",
      "inputs": {"report_ref": {"from": "data.report_ref"}},
      "outputs": {
        "name": {"type": "string", "save_to": "data.name"},
        "source": {"type": "string", "save_to": "data.source"}
      },
      "on": {"completed": "found"}
    },
    "found": {"terminal": true, "outcome": "name_found", "returns": {
      "legal_name": {"from": "data.name"}, "source_type": {"from": "data.source"}
    }},
    "no_record": {"terminal": true, "outcome": "cannot_verify", "returns": {
      "reason": {"from": "data.summary"}
    }}
  }
}
```

`located: false` means a *completed search* found no qualifying record. An inaccessible source, an interrupted run, or a missing `located` value does not establish that result. No `completed` transition is accepted until the authorized run has supplied valid outputs.

### B. Calling workflow: review the result

The parent uses `save` on each child outcome to import selected public results into its own case. A named decision then checks the source and retry budget. In this example manual investigation is a separate procedure: `referred` closes this case at the handoff; it does not mean that a reviewer approved the name. A deployment that needs to track the investigation would define further states.

```json
{
  "id": "review_client_name", "version": 1,
  "start_inputs": {
    "client_ref": {"type": "string", "required": true},
    "source_hint": {"type": "string", "required": false}
  },
  "outcomes": {"approved": {"legal_name": "string"}, "referred": {}},
  "loops": {"research": {"entry": "research_name", "max_retries": 2}},
  "start_state": "research_name",
  "states": {
    "research_name": {
      "operator": "workflow", "task": "Research the proposed name",
      "template": {"id": "research_client_legal_name", "version": 1},
      "inputs": {
        "client_ref": {"from": "input.client_ref"},
        "source_hint": {"from": "input.source_hint", "optional": true},
        "reviewer_feedback": {"from": "data.feedback", "optional": true},
        "retry_number": {"from": "loop.research.retries_used"}
      },
      "on": {
        "name_found": {"save": {"legal_name": "data.proposed_name", "source_type": "data.source"}, "next": "check_evidence"},
        "cannot_verify": {"save": {"reason": "data.research_reason"}, "next": "refer"}
      }
    },
    "check_evidence": {"operator": "decision", "routes": [
      {"when": {"field": "data.source", "eq": "official_registry"}, "next": "review"},
      {"when": {"exhausted": "research"}, "next": "refer"},
      {"otherwise": true, "next": "research_name", "retry": "research"}
    ]},
    "review": {
      "operator": "person", "task": "Check the proposed legal name",
      "required_entitlement": "client-name-review",
      "form": {
        "fields": [
          {"id": "name", "label": "Proposed legal name", "type": "text", "from": "data.proposed_name", "read_only": true},
          {"id": "source", "label": "Source type", "type": "text", "from": "data.source", "read_only": true},
          {"id": "reason", "label": "Correction required", "type": "text"}
        ],
        "actions": [
          {"label": "Approve", "emit": "approved"},
          {"label": "Request correction", "emit": "correct", "require": ["reason"], "save": {"reason": "data.feedback"}}
        ]
      },
      "on": {"approved": "accept", "correct": {"reset": "research", "next": "research_name"}}
    },
    "accept": {"terminal": true, "outcome": "approved", "returns": {"legal_name": {"from": "data.proposed_name"}}},
    "refer": {"terminal": true, "outcome": "referred", "returns": {}}
  }
}
```

A named decision is not required to check a result. For comparison, the following is a replacement for **only** the `name_found` entry in B. Remove `check_evidence` if it has no other callers. The same checks now run on receipt of the outcome instead of on entry to a decision state. The parent still handles `cannot_verify` separately.

```json
{
  "name_found": {
    "save": {"legal_name": "data.proposed_name", "source_type": "data.source"},
    "routes": [
      {"when": {"field": "data.source", "eq": "official_registry"}, "next": "review"},
      {"when": {"exhausted": "research"}, "next": "refer"},
      {"otherwise": true, "retry": "research", "next": "research_name"}
    ]
  }
}
```

### C. Case records across a reset

These are projections of the same parent case, not three complete case documents. Unchanged inputs, permissions and intervening events are omitted. `visit` is a host-issued identifier for one entry into the calling step; `child` identifies the case created for it. `cycle` starts at 1 and `retries_used` counts retries committed in that cycle. `current_result` below denotes the accepted child result usable in that cycle; equivalent storage is sufficient. History references must resolve to the recorded evidence under the host’s access rules.

```json
[
  {
    "case": "P-42", "current_state": "review", "cycle": 1, "retries_used": 2,
    "current_result": {"visit": "V3", "child": "C-3", "outcome": "name_found", "legal_name": "ABL Partners LLC", "source_type": "official_registry"},
    "history_excerpt": [{"event": "route_selected", "state": "check_evidence", "tested": [{"index": 0, "value": "official_registry", "matched": true}], "next": "review", "result_visit": "V3"}]
  },
  {
    "case": "P-42", "current_state": "research_name", "cycle": 2, "retries_used": 0,
    "current_result": null, "pending_child": {"visit": "V4", "child": "C-4"},
    "history_excerpt": [{"event": "correct", "actor": "reviewer-7", "at": "2026-03-04T09:00:00Z", "shown": {"name": "ABL Partners LLC", "source": "official_registry", "reason": ""}, "submitted": {"reason": "Check the company identifier"}, "reviewed_visit": "V3", "reset": "research", "old_cycle": 1, "new_cycle": 2}]
  },
  {
    "case": "P-42", "current_state": "review", "cycle": 2, "retries_used": 0,
    "current_result": {"visit": "V4", "child": "C-4", "outcome": "name_found", "legal_name": "ABL Partners LLC", "source_type": "official_registry"},
    "history_excerpt": [{"event": "child_result_accepted", "visit": "V4", "child": "C-4", "outcome": "name_found"}, {"event": "route_selected", "state": "check_evidence", "tested": [{"index": 0, "value": "official_registry", "matched": true}], "next": "review", "result_visit": "V4"}]
  }
]
```

The first snapshot is after the initial lookup and two retries. The first guard selected review on the last attempt, so the second guard was not evaluated. The second snapshot follows a human correction. The earlier values remain in history, but a delayed completion for `V3` cannot fill the empty result for `V4`. In the third snapshot the spellings match; the accepted visit and its evidence are different. A restart between any two events must produce the same observable history, children and counters as uninterrupted execution.

### D. Implementation rules

**Scope.** Workflows and cases each have one schema. Reject unknown structural fields. Workflow calls identify exact published workflow versions on one host. A called workflow may not itself call another child. Reject circular calls, self-calls and attachment of an already-running case. Calls and decisions may occur in a parallel branch; loops and destinations stay within their local graph. A branch terminal completes a contribution, including a rejection. It does not return a public outcome for the enclosing case. The join waits for every branch.

**External steps.** The optional root `start_event` maps event fields to declared start inputs. `invoke` and `await` are allowed at root or in a branch. Apply their typed outputs before `on.completed` guards, like agent outputs, but require authenticated operation or event evidence rather than a skill run. Both count as automatic edges. See the [complete example](skills/workflow-core/assets/inspection.template.json) and [portable rules](skills/workflow-core/references/external.md).

**Contracts.** A callable workflow declares a nonempty `outcomes` object at its root. Each key names an outcome; its value maps result names to primitive types (`string`, `boolean`, `integer`, `number`). An empty object means no returned data. Each root terminal supplies exactly the fields of one declared outcome using `returns`, and every declared outcome must have a reachable terminal. Workflows that are not called may omit `outcomes` and use plain terminals. Validate the child against its own declarations and the parent against the exact published child. Reject missing required inputs, an optional binding as the only source of a required input, unknown inputs, uncovered or extra outcomes, misspelled returned fields and incompatible types. All values must satisfy the declared types at execution; do not coerce strings to numbers or treat a missing value as false. The parent need not save every returned field. No caller supplies its own assertion that a child finished.

**Routes and conditions.** A plain destination string names the next state in the local graph. For a single route use `{"next":"state"}`; for conditional routes use `{"routes":[...]}`. A child outcome may also carry `save`, mapping names in *that outcome* to parent `data` fields. Apply only those mappings, then test guards against the resulting candidate values. Agent output mappings and human action mappings likewise precede routing. Commit the mappings, selected route, evidence and any counter change together, or none of them. An inline choice and a decision state share the same ordered route syntax: one or more `when` entries, then exactly one `otherwise: true`. Each entry has one local `next` destination. Initially the two guard forms are `{"field":"data.key","eq":literal}` (also `input.key` and parent `joined.GROUP.BRANCH.KEY`, same primitive type, no coercion) and `{"exhausted":"loop_name"}`. No scripts, external lookups, implicit truth tests or default destinations. A named decision needs no external event: on entry the runtime evaluates it once for that visit and records the result. An external caller cannot submit a fabricated decision event.

**Retries.** `loops` belongs to the graph containing the entry state; names and entry states must be unique there. `max_retries` is a nonnegative integer. Zero permits declaring a guarded `retry` edge but never taking it; a normal unannotated first attempt remains possible. `loop.NAME.retries_used` is a read-only integer usable as an input binding. Initialize each loop at cycle 1, count 0. Only a route with `retry: NAME` can spend a retry; only an explicit authorized human action with `reset: NAME` can start a fresh cycle. Either annotation requires `next` to be that loop’s entry. They cannot be combined. A retry checks and increments the saved count in the same conditional update as the transition. A reset increments the cycle and sets the count to zero. In parallel work, scope these records to the branch and enclosing parallel visit. A retry is a new business attempt, not a replay of a timed-out external request.

**Checking for unbounded loops.** For the initial implementation, use a rule that can be checked from the workflow alone. Form the graph of all possible local destinations, including every guarded and otherwise route. Remove authorized human-action edges and edges explicitly marked `retry`. The remaining graph must have no cycle, even one that the author expects a guard to avoid. Thus every fully automatic cycle spends a finite budget; no automatic route can replenish one. Require a retry to be the final `otherwise` of a choice with an earlier `exhausted` test for that same loop leading out of the loop. Check that the exhaustion path cannot return to the loop entry without an intervening human decision. For each loop, start at its entry and follow all routes except human-action routes. If any reachable automatic edge leads back to that entry, the edge must carry `retry` for that loop. An unannotated first arrival costs nothing. A committed `retry` edge spends one even on the first visit to a correction state. Independently refuse to commit a retry at the limit; a stale counter must not create an extra attempt. These restrictions deliberately favour checks an author can understand over analysis of arbitrary expressions.

**Freshness, evidence and recovery.** Persist the intended child start against the parent case, graph or branch and visit before dispatch. A restart must be able to find the original start or deduplicate it; otherwise pause with an unknown outcome. Accept completion only from the recorded child case and version for the pending visit, verifying authority, outcome and result fields. Concurrent or duplicate delivery must not advance the parent twice. On a new visit invalidate previous result mappings from that step as current inputs to forms, guards and terminal returns; keep prior evidence in history. Retire only the producing visit’s current mappings in its own graph. An omitted mapping on the new outcome must not leave an old name available. Feedback explicitly carried into a new cycle is a separate input. Keep the reviewed values, submitted values, actor and time for human actions. For guarded routes keep the pinned workflow version, evaluated rules in order, tested values or evidence references, chosen route, and any loop change. A parallel branch still uses its own attempt for freshness. Unknown results pause only the affected work and never select a business fallback.

### E. Acceptance examples for the three skills

Each row describes a distinct test. The valid workflows in A and B are the starting fixtures. The negative cases are small changes to those fixtures, not additional workflow formats.

| Test or change | Required result |
|---|---|
| Remove `on.cannot_verify` in B, or move `legal_name` into its `save` map. | Reject publication: missing outcome or field absent from that outcome. |
| Change the child reference to an unpublished version; repeat with discovery denied. | Do not publish or guess another version. Distinguish a missing dependency from lack of access. |
| Return `name_found` without `source_type`, with an extra field, or from another child visit. | No accepted parent transition, data mapping or retry. Distinguish an invalid result from a stale completion. |
| Omit `otherwise`, put it first, or compare `data.located` to the string `"true"`. | Reject the workflow before execution. |
| Set the source to `official_registry` on the last retry; repeat with an unofficial source. | First case goes to review; second is referred. Repeat using the inline replacement in B and compare destinations and counter changes. |
| Set `max_retries` to 0, then return an unofficial source on the first lookup. | Refer after one child; no retry is started. |
| Remove the `retry` annotation from B, add a second unmetered return path, or replace the automatic retry with a reset. | Reject the unbounded cycle or illegal reset. A worker restart never restores retry budget. |
| Reject a name, submit the old review again, then deliver the old child result. | One reset and one fresh child. Neither stale event changes the case. The old review remains readable under its original access policy. |
| Stop after child start, and separately after child completion but before parent acceptance. | Recover the same child and accept its confirmed result once. If the original start cannot be established, pause rather than starting another. |
| Put the call in one parallel branch and complete a sibling during child rework. | Preserve the sibling’s progress. Join once both contributions are complete. |
| Preview B with synthetic inputs, including the final permitted retry. | Show the selected route without creating a child or parent case, dispatching work, sending notifications or writing to an external system. |

Use `workflow-support` to turn these examples into format and transition checks against the `workflow-core` rules. Exercise them through actual host operations, including crash recovery, denied access and rendering through the host’s existing form components. Identify which operations were verified on the host. `workflow` should use the advertised contracts to explain, validate and preview both workflows, including the last retry and the reset, before obtaining separate publication confirmations. Passing the document examples does not on its own demonstrate a working host integration.
