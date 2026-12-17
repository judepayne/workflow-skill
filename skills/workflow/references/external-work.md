# Direct operations, waits and event starts

Start with the business distinction: **ask a service to do something**, **wait for something to happen**, or **start a case whenever it happens**. A workflow may need all three. If ambiguous, ask “Should that arrival open a new case or update one already in progress?” Do not ask the user to choose a transport.

## Choose the right step

- Look for approved native tools (the host’s own actions) and connector operations (other services). Prefer a direct call for known inputs and a defined result. If alternatives differ, explain the business consequences, not the plumbing. Use an agent for judgment, a person for a human decision and a child for a reusable process. A skill cannot supply missing data access, write authority or delivery.
- Trace one item end to end. Can the worker retrieve the exact revision, can the reviewer see it, and what actually changes it afterwards? Verify the resulting receipt. If only approval is available, propose that narrower outcome explicitly. In the visual preview distinguish “Host · Read notice”, “AI · Assess clarity”, “Editor · Approve”, “Host · Publish notice” and the final publication. Name the external service for connector calls.
- Check the host’s actual operation and execution authority. Is the returned value the answer, or only proof of submission? If it is a ticket, ask what counts as the final result. Show both steps: “Request the inspection; wait for the result for that ticket.” Never treat submission as approval.
- A wait can be independent: “Wait for a signed document for this application.” Establish the exact event and what identifies *this* application or attempt. Check whether a fact already received should count. Distinguish a unique request from a customer with several requests. If correlation is ambiguous, stop that part of the design.
- For automatic starts identify the event, eligible scope, source of every required input and what represents one occurrence. Check whether the workflow could trigger itself. Keep manual start, publication and enabling future starts distinct.

## Bind only verified capabilities

Follow the trusted host’s current schema and typed lookups. Check direct calls, monitoring and automatic starts separately. Chat access is not authority for unattended invocation. Resolve one exact catalogue entry; never infer the source from a name, invent a native prefix or switch providers silently. `invoke` names the approved source, operation, exact contract, read/write effect and mappings. `await` matches the source, event and exact contract, with a required string subject and explicit window: `from_entry` for new facts, `correlated` for a unique request whose completion may arrive early. Both route on a verified `completed` result. Root `start_event` maps start input names to approved event field names. Never invent identifiers, credentials, endpoints, listeners or delivery guarantees.

A host may support a lookup but not a write, or completion for a submitted request but not independent arrivals. If a requirement cannot be met, preserve the draft and explain the specific gap. Offer a manual alternative only as a change for the author to accept. If a separate judgment capability is missing, use the existing [skill-author handoff](capability-handoff.md#create-a-missing-skill).

## Preview and control

Trace a business example with synthetic values, including refusal and an unknown result. For asynchronous work also cover early completion, duplicate delivery and a wrong or previous ticket. Distinguish business retries from delivery attempts. Preview neither invokes a service nor subscribes, enables, sends or starts anything.

If asked to enable or disable future starts, check for that exact authorized operation and channel. Show the publication, event, scope, mapping, effective boundary and effect on existing work. Obtain separate confirmation and verify the activation receipt or current status. Never imply publishing or starting one test case enabled future cases. Do not impersonate an event to unblock a wait. Unsupported configuration belongs with the authorized host owner.
