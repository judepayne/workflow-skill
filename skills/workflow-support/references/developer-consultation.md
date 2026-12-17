# Developer consultation

## Discover two environments

Inspect the **host** using [host assessment](host-assessment.md). Separately inspect **development** capabilities: repository instructions, test and CI entry points, available review tools and documented isolation controls. A runtime business agent is not a development reviewer. Do not start another session, inspect other conversations, install tools or incur charges during discovery. A binary on the path proves neither permission nor isolation.

## Ask early, then adapt

After the short recommendation, offer: “Would you prefer to walk through decisions individually, or review my recommended configuration and change individual items?” Allow a preference supplied up front. In guided mode pause after each choice, carrying its implications into the next. In recommended mode show one proposed configuration with individual exceptions, then resolve only exceptions and outstanding explicit permissions. Do not require an extra turn just to choose a format. In either mode:

- Explain established host conventions without asking the developer to rediscover them. Group reversible implementation recommendations for exceptions. For consequential choices give a plain-language example, options, effect and recommendation. Ask one unresolved decision at a time. Record explicit answers; a generic yes to the project is not consent for separate effects.
- Raise [independent verification](independent-review.md) early. First compare available human, coordinator and fresh-agent options with limited handover if declined. Identify the proposed mechanism, model and reasoning level, what each may see or run, isolation, retention, costs, limits and fallback. Then ask for authorization, e.g. “May I use two separate fresh sessions, one to review the tests and one to challenge the completed build?” Ask separately about metered application tests. Neither approval implies the other.
- Use the following decision prompts only where inspection or an existing explicit decision leaves a choice. Never bundle unresolved authority into a single approval.

| Decision | Explain with this contrast |
| --- | --- |
| Functional scope and native facilities | Complete reusable installation vs named deferrals; native app, alerts, jobs and each connector path vs replacements. For native tools agree individual read/write bindings, service identities, approval rules and recovery rights separately from chat access. |
| Authors and publishers | Preparing a draft does not grant publication or permission to start cases. |
| Visibility | Following progress vs seeing protected evidence after a handoff; who may search which reference? |
| Conversation | Ask the mandatory ON/OFF question separately from what may reach a model, be retained or be processed again after revocation. |
| Workers | Dedicated restricted execution vs explicitly represented user; who initiated, who acted, what inputs may leave the case? |
| Automatic starts | Installing support vs activating a particular version and event. |
| Missing capabilities | Hand off to existing skill authoring where available; candidate review is not worker approval. |
| Operations | Inspecting an audited run vs reconciling or resuming it. |
| Test boundary | Local users, data, clocks, alerts and synthetic services vs live inference, cost and irreversible effects. |

Close with the changed plan, specific decisions, unresolved items left disabled, and the approvals still needed. Do not repeat questions already answered. If developer consultation is delegated, record the delegate’s authority and refer anything outside it back to the developer.
