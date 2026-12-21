# Engineering principles

Use the index to identify relevant guidance. Open individual files as needed, not the whole directory. GOOD illustrates a design; AVOID describes a failure or a discriminating counterexample. Neither replaces the requirements or acceptance checks. Follow visual links as needed. Images under `assets/avoid/` are cropped counterexamples from synthetic installations, never designs to copy.

## Architecture
- [PR-01 — One authority for each business rule](PR-01.md)
- [PR-02 — Separate business computation from side effects](PR-02.md)
- [PR-03 — Build capabilities, not individual workflows](PR-03.md)
- [PR-04 — Integrate with the host rather than creating a parallel platform](PR-04.md)
- [PR-05 — Establish capabilities from evidence, not assumptions](PR-05.md)
- [PR-32 — Extend the assistant, not the chat interface](PR-32.md)

## Dependencies and integration
- [PR-06 — Resolve complete operational prerequisites](PR-06.md)
- [PR-07 — Respect native interface contracts](PR-07.md)
- [PR-08 — Revalidate changing facts at the point of use](PR-08.md)
- [PR-09 — Isolate independent work and failures](PR-09.md)
- [PR-10 — Preserve meaning across representation boundaries](PR-10.md)

## Authority and human control
- [PR-11 — Enforce authority outside the conversational agent](PR-11.md)
- [PR-12 — Separate permissions by operation, resource and identity](PR-12.md)
- [PR-13 — Bind human consent to the exact proposed effect](PR-13.md)
- [PR-14 — Keep distinct commitments distinct](PR-14.md)
- [PR-15 — Protect information throughout its lifecycle](PR-15.md)

## Execution and recovery
- [PR-16 — Preserve immutable versions, identities and provenance](PR-16.md)
- [PR-33 — Preserve established facts across changes of context](PR-33.md)
- [PR-17 — Commit related business changes atomically](PR-17.md)
- [PR-18 — Design external effects for interruption and recovery](PR-18.md)
- [PR-19 — Enforce execution ownership at the effect boundary](PR-19.md)
- [PR-20 — Preserve independent parallel contributions](PR-20.md)
- [PR-21 — Distinguish business outcomes from technical outcomes](PR-21.md)

## Operational visibility and user experience
- [PR-22 — Derive operational status from authoritative evidence](PR-22.md)
- [PR-23 — Explain consequences from authoritative behaviour](PR-23.md)
- [PR-24 — Present business meaning without sacrificing precision](PR-24.md)
- [PR-25 — Preserve workflow meaning in every representation](PR-25.md)
- [PR-26 — Separate historical evidence from current obligations](PR-26.md)
- [PR-31 — Compose the business process, not the traversal](PR-31.md)

## Verification
- [PR-27 — Verify business intent independently of technical validity](PR-27.md)
- [PR-28 — Test whether the checks detect plausible mistakes](PR-28.md)
- [PR-29 — Verify interactions and boundaries, not just components](PR-29.md)

## Evidence and independent judgement
- [PR-30 — Make claims proportionate to evidence](PR-30.md)
