# Workflow skills

**Your agentic platform needs workflows. Here are the skills to add them and run them.** Built for multi-user chat applications where people and agents share work across sessions, with human reviews along the way.

At **development time**, use [`workflow-support`](skills/workflow-support/SKILL.md) to integrate workflows and [`workflow-core`](skills/workflow-core/SKILL.md) for the rules, examples and tests. For the full integration, we recommend a frontier model that can read the included diagrams. At **runtime**, people use [`workflow`](skills/workflow/SKILL.md) in chat to author workflows, start cases and review steps. The host runs the workflow.

- **Host prerequisites:** Authentication, authorization, skill discovery, tool calling, web forms, durable storage.
- **For automation:** Background jobs, service identities, versioned skills.
- **Reused when available:** App registration, human notifications, connector operations, event delivery, skill authoring.

[Design](DESIGN.md) · [MIT License](LICENSE)
