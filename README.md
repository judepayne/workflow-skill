# Workflow skills

<a href="img/museum-loan.svg"><img align="right" width="46%" src="img/museum-loan.svg" alt="Museum loan workflow: an AI agent reads the file, an automatic rule routes missing paperwork to the registrar, and a curator decides whether to approve courier collection."></a>

**Your agentic platform needs workflows! Here are the skills to add them and run them.** Built for multi-user chat applications where people and agents share work across sessions, with human reviews along the way. [The existing assistant uses tools; Workflows owns the screens](skills/workflow-support/references/requirements/storage-and-operations.md#one-service-unchanged-chat-dedicated-workflows-ui). No changes to the chat interface.

At **development time**, use [`workflow-support`](skills/workflow-support/SKILL.md) to integrate and test workflows. [`workflow-core`](skills/workflow-core/SKILL.md) defines the language, with schemas, rules and worked examples. For the full integration, we recommend a frontier model that can read the included diagrams. At **runtime**, people use [`workflow`](skills/workflow/SKILL.md) in chat to author workflows and check progress. Workflows presents private forms and decisions. The host runs the workflow.

A workflow is modelled as a state machine (stored as JSON). Steps in the flow can be:
- Human steps (Workflows renders the review form)
- Agentic steps (an Agentic step maps to a skill. Helpful if your application has a skill-authoring skill!)
- guards (automatic rules)
- Other workflows
- tool calls (which can wrap for example calling an API on some other system)
- Receiving async events from tools (e.g. the system calling you back).

<br clear="right">

## Getting Started

The three directories under [`skills/`](skills/) contain Markdown instructions, JSON schemas and examples, test data and static PNG illustrations. No executable scripts, package dependencies or runtime are bundled. The coding agent builds one [workflow engine](skills/workflow-support/references/requirements/storage-and-operations.md#one-engine-many-consumers) using your platform’s approved tools. Preview and execution apply the same rules. Authors can check [available capabilities](skills/workflow-support/references/requirements/storage-and-operations.md#capability-discovery) and [test a draft against their business expectations](skills/workflow-support/references/requirements/storage-and-operations.md#business-verification) without running a real case.

Start with the [installation procedure](skills/workflow-support/SKILL.md). It routes each role to the current task, the relevant [engineering principles](skills/workflow-support/references/principles/index.md), [host requirements](skills/workflow-support/references/requirements/host-integration.md) and [verification checks](skills/workflow-support/references/verification/acceptance-and-release.md). Read individual principles as needed.

Open your coding agent in the repo of your agentic platform. Tell the agent, using the workflow-support, workflow-core and workflow skills, please add workflows to my app!

The agent will explore the codebase, outline its approach and ask you key questions. Once you approve the installation plan, the agent writes a separate [technical design](skills/workflow-support/references/process/design-review.md) showing how your platform will realise the required functionality and both architectural prescriptions. A fresh reviewer checks completeness and correctness before you approve the design for implementation. Once that is done, the addition of workflow functionality is usually autonomous and takes several hours. Once the implementation is complete, independently reviewed (see below), tested and defects fixed, the agent will tell you if there are any outstanding defects that require your attention and offer to walk you through the new functionality that's been added to your agentic platform.

## Pre-reqs

- **Host prerequisites:** Authentication, authorization, skill discovery, tool calling, web forms, durable storage.
- **For automation:** Background jobs, service identities, versioned skills.
- **Reused when available:** App registration, human notifications, connector operations, event delivery, skill authoring.
- **For full verification:** Independent design review and separate browser-first installed review, using approved fresh sessions or qualified people. The implementer writes the tests.

## Testing combinations

The [acceptance plan](skills/workflow-support/references/verification/acceptance-and-release.md#installed-journeys) has ten business walkthroughs, including a separately authorised live conversation from task discovery through a decision and follow-up. Check presentation during those journeys, not in separate tours. The implementer builds automated engineering controls alongside unit, [conformance](skills/workflow-support/references/verification/conformance-inventory.md) and regression tests. The implementer checks architectural consistency and interactions before handover. A [fresh independent reviewer](skills/workflow-support/references/process/independent-review.md) walks through the installed product in a browser before inspecting the code and tests, then challenges the final installation after repairs. The [coverage matrix](skills/workflow-support/references/verification/evidence.md#coverage-matrix) records what was proved and what remains open.

[Design](DESIGN.md) · [MIT License](LICENSE)
