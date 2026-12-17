# Workflow skills

<a href="img/museum-loan.svg"><img align="right" width="46%" src="img/museum-loan.svg" alt="Museum loan workflow: an AI agent reads the file, an automatic rule routes missing paperwork to the registrar, and a curator decides whether to approve courier collection."></a>

**Your agentic platform needs workflows! Here are the skills to add them and run them.** Built for multi-user chat applications where people and agents share work across sessions, with human reviews along the way.

At **development time**, use [`workflow-support`](skills/workflow-support/SKILL.md) to integrate workflows and [`workflow-core`](skills/workflow-core/SKILL.md) for the rules, examples and tests. For the full integration, we recommend a frontier model that can read the included diagrams. At **runtime**, people use [`workflow`](skills/workflow/SKILL.md) in chat to author workflows, start cases and review steps. The host runs the workflow.

A workflow is modelled as a state machine (stored as JSON). Steps in the flow can be:
- Human steps (the workflow skill will generate UI's for you)
- Agentic steps (an Agentic step maps to a skill. Helpful if your application has a skill-authoring skill!)
- guards (automatic rules)
- Other workflows
- tool calls (which can wrap for example calling an API on some other system)
- Receiving async events from tools (e.g. the system calling you back).

<br clear="right">

## Getting Started

The three directories under [`skills/`](skills/) contain Markdown instructions, JSON schemas and examples, test data and static PNG illustrations. No executable scripts, package dependencies or runtime are bundled. The coding agent builds the validators, tests and workflow engine using your platform’s approved tools.

Open your coding agent in the repo of your agentic platform. Tell the agent, using the workflow-support, workflow-core and workflow skills, please add workflows to my app!

The agent will explore the codebase, outline its approach and ask you key questions. Once that is done, the addition of workflow functionality is usually autonomous and takes several hours. Once the implementation is complete, independently reviewed (see below), tested and defects fixed, the agent will tell you if there are any outstanding defects that require your attention and offer to walk you through the new functionality that's been added to your agentic platform.

## Pre-reqs

- **Host prerequisites:** Authentication, authorization, skill discovery, tool calling, web forms, durable storage.
- **For automation:** Background jobs, service identities, versioned skills.
- **Reused when available:** App registration, human notifications, native tools, connector operations, event delivery, skill authoring.
- **For your coding harness:** The ability to fire off subagents (to independently review code added by the main implementing agent).

## Testing combinations

Alongside prescribed scenarios, the builder designs tests for risky interactions, such as a parallel review changing the value that another person approved. An independent reviewer designs fresh challenges. The [coverage matrix](skills/workflow-support/references/compositional-testing.md#coverage-matrix) records what was tested, what was not and why.

## Direct tool calls

A workflow can call an approved tool directly, without asking an AI agent to relay the call. The same `invoke` step works for a host’s own tools and for operations supplied by other systems. In the [notice publication example](skills/workflow-core/assets/native-publication.template.json), the host reads a notice, AI checks its clarity, an editor decides and the host publishes the approved revision. Approval alone is not publication.

[Design](DESIGN.md) · [MIT License](LICENSE)
