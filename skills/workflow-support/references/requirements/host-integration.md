# Host integration

Apply [PR-03 reusable capabilities](../principles/PR-03.md) and [PR-04 native integration](../principles/PR-04.md).

Follow [one service, unchanged chat, dedicated Workflows UI](storage-and-operations.md#one-service-unchanged-chat-dedicated-workflows-ui). Provide one reusable installation. Use the host’s authenticated identity, storage, navigation and service conventions. New definitions using supported capabilities must not require application code. Separate the installed client and [safe interface guide](../../assets/workflow-interface.template.md) from developer tools, fixtures, grants and operator instructions. Keep synthetic bindings out of normal startup.

## Facility boundaries

Apply [PR-07 native contracts](../principles/PR-07.md) and [PR-10 exact representations](../principles/PR-10.md). Keep business data separate from internal keys. Check native constraints in both directions before accepting work. Use stable, unambiguous mappings preserving original values and correlation across restart, or refuse incompatible inputs without effects. Never silently trim, round or merge distinct business values.

For each [optional facility](optional-facilities.md), identify the approved operation, effect, executing identity, native contract and recovery boundary. Preserve existing defaults and unrelated applications. Document unsupported combinations, blocked actions, known limitations and the authorised route to resolve them.

## Authoring references

For conversational authoring, derive the installed reference set from the **same core release as the validator**. Package it with the installed assistant or serve equivalent content through an approved host reference facility. Do not require access to the development checkout or maintain another specification.

- Supply the core `references/` language guides, both schemas, complete `assets/*.template.json` examples and any case examples linked from the guides. Distinguish definitions from case records. Keep the technical index for assistant use, not a required reading list for authors.
- Index by behaviour in the [host guide](../../assets/workflow-interface.template.md#identity-and-approved-references). Point the installed skill directly to that index and its lookup method. Adapt paths, links or containers to host restrictions without changing rules or JSON. Keep local operation contracts separate from portable examples.
- On installation and upgrade, retrieve every indexed item through the assistant’s authorized channel as an ordinary author. Compare complete content against core, accounting for documented packaging changes. Check links, truncation, revision and agreement with installed schemas. Record source, locator and result. Missing or stale material blocks executable authoring, not business discussion.
