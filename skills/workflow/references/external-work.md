# Direct operations, waits and event starts

Start with the business distinction: **ask a service to do something**, **wait for something to happen**, or **start a case whenever it happens**. A workflow may need all three. If ambiguous, ask “Should that arrival open a new case or update one already in progress?” Do not ask the user to choose a transport.

## Choose the right step

- A direct lookup or action with known inputs and an approved operation needs no agent. Recommend the operation and explain what it reads or changes. Use an agent for judgment, a person for a human decision and a child for a reusable process. A missing connector, event source or grant is not fixed by writing a skill.
- Check the host’s actual operation and execution authority. Is the returned value the answer, or only proof of submission? If it is a ticket, ask what counts as the final result. Show both steps: “Request the inspection; wait for the result for that ticket.” Never treat submission as approval.
- A wait can be independent: “Wait for a signed document for this application.” Establish the exact event and what identifies *this* application or attempt. Check whether a fact already received should count. Distinguish a unique request from a customer with several requests. If correlation is ambiguous, stop that part of the design.
- For automatic starts identify the event, eligible scope, source of every required input and what represents one occurrence. Check whether the workflow could trigger itself. Keep manual start, publication and enabling future starts distinct.

## Bind only verified capabilities

Follow the trusted host’s current schema and typed lookups. Check direct calls, monitoring and automatic starts separately. `invoke` names the approved source, operation, exact contract, read/write effect and mappings. `await` matches the source, event and exact contract, with a required string subject and explicit window: `from_entry` for new facts, `correlated` for a unique request whose completion may arrive early. Both route on a verified `completed` result. Root `start_event` maps start input names to approved event field names. Never invent identifiers, credentials, endpoints, listeners or delivery guarantees.

A host may support a lookup but not a write, or completion for a submitted request but not independent arrivals. If a requirement cannot be met, preserve the draft and explain the specific gap. Offer a manual alternative only as a change for the author to accept. If a separate judgment capability is missing, use the existing [skill-author handoff](capability-handoff.md#create-a-missing-skill).

## Preview and control

Trace a real business example using synthetic values, including early completion, duplicate delivery, a wrong or previous ticket, a valid negative answer and an unknown result. Distinguish business retries from delivery attempts. Preview neither invokes a service nor subscribes, enables, sends or starts anything.

If asked to enable or disable future starts, check for that exact authorized operation and channel. Show the publication, event, scope, mapping, effective boundary and effect on existing work. Obtain separate confirmation and verify the activation receipt or current status. Never imply publishing or starting one test case enabled future cases. Do not impersonate an event to unblock a wait. Unsupported configuration belongs with the authorized host owner.
