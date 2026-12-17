# Working on this repository

This workflow project is in alpha. **Backwards compatibility is not a goal.** When the design changes, replace the old contract rather than maintaining parallel formats, compatibility readers, aliases or migration paths. Use one current model in `DESIGN.md`, all three skills, the schemas, examples, tests and evaluation fixtures. Update them together.

Published workflow template versions, pinned agent skill releases and case revisions are part of the process being modelled. Keep those identifiers: they tell us what ran and which decision a user saw. They are not document format selectors.

Keep `skills/` declarative: Markdown, JSON and static PNG illustrations only. No executable helpers, package dependencies or embedded scripts. After changing the model, check the conformance inventory with approved tools outside the distribution and validate the appendix’s parent template against its exact child. Report unexecuted checks and distinguish host execution from local tests or simulations.
