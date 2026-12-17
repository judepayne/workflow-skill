# Candidate mappings

These are pure transformations, not instructions to contact a service. Validate the workflow first. Require the host to establish identity, scope, authority, freshness, exact offer or operation and trusted origin independently. Produce a candidate in isolation. Any failure discards **all** writes. Check the candidate's ordered guards, then commit writes, provenance, evidence and transition together only if the host still authorizes the operation.

## Human actions

1. Resolve exactly one action of this form by its emitted event. Reject unknown events. Take `reviewed` from the trusted offer consumed by this submission, not the latest screen or current case data. Take `submitted` from the person.
2. Reject any submitted unknown field, read-only field or non-string, even if not saved. Every required field on this action must be present with nonblank text. Check blankness without changing the accepted text.
3. For each snapshot require the named reviewed value to exist and be a string. Copy it exactly to its distinct declared destination. Missing or invalid evidence is a refusal, never an invitation to reconstruct it.
4. Map only present submitted fields named by the action's save list. Omission writes nothing and preserves any existing value. Keep offered and submitted values distinct in history. Return only declared candidate writes. For the review fixtures, keys omit the leading `data.`.

## External projections

Use only host-approved flat projections, not raw transport envelopes. Check literal primitive types, including finite numbers and exact integers. A false Boolean is a value, not absence.

- **Event start:** require a trigger and exact source, event and contract. For each mapped start input, read its named projected field. Fail if a required value is missing or any supplied mapped value has the wrong type. Omit absent optional inputs. Ignore unrelated source fields and expose only declared inputs.
- **Invocation (native or connector):** require the expected source, operation and contract plus the independently verified original receipt. A returned ticket is a result of submission, not proof of later completion.
- **Wait:** require the expected source, event and contract. Match the nonblank string subject frozen at entry exactly; never recalculate it from later edits. Check the declared delivery window and single use separately.
- **Invocation and wait outputs:** require the complete declared field set and no extra projected outputs. Map each value once to its typed destination. An empty declaration requires an empty projection. Invocation and wait fixture writes use full `data.` names.

## Checks

Run [mapping-cases.json](../assets/mapping-cases.json) alongside [snapshot-cases.json](../assets/snapshot-cases.json). Each group names its template file or a `variant` from [validation cases](../assets/validation-cases.json). Start with the group's example `input` for each row. Replace the named top-level properties with `replace` values as whole values, not recursive merges. Compare `expected` exactly or require the specified `error` category and zero writes. For reviews compare the resulting data too when `before` and `after` are present. Use the same visible case and two distinct offers for the offer pair; a later presentation must not change the earlier offer's mapping. Do not treat pure mapping success as permission to submit both.
