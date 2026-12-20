---
name: workflow-support
description: Assess an agent host and, after developer approval, integrate and test shared workflow support. Use for initial setup, upgrades, or repair in development.
metadata:
  author: Jude Payne
  version: "1.18.0"
  tags: "workflow, host-integration, developer-setup"
---

# Add workflow support to a host

Build once. A second workflow needs only a definition, not another page, job, endpoint or deployment. Use host-native code, identity, storage, UI and operations. Work in development only: no deployment, production migrations, live jobs, real recipients or external business writes. Verify isolation before exercising approved effects.

Use core for language semantics, the linked feature guides for host behaviour and the acceptance material for proof. Examples never override rules. Surface conflicts before implementing the affected capability.

Keep one plan. At each gate report **Proved / Still missing / Next**. Resume after clarification or interruption from the last verified gate, reconciling uncertain effects first. Return to approval if scope, authority or risks change.

## I. Discover — read only

Confirm the checkout, project instructions and whether this is the target or a stand-in. Locate [workflow-core](../workflow-core/SKILL.md) 1.11.1 and, for conversational support, [workflow](../workflow/SKILL.md) 1.13.0. Request missing sources. Identify how the installed assistant can retrieve complete references under ordinary author permissions. Follow the [host assessment](references/host-assessment.md), including [optional facilities](references/optional-facilities.md), [channel policy](references/channels.md) and skill authoring. Compare the [screen references](references/screens.md#design-references) with a maintained host form.

Separately inventory development tools for [regression checks](references/host-regression.md) and [independent browser and code review](references/independent-review.md). No edits, tests or delegation yet. Cite paths, symbols or supplied contracts. Distinguish verified reuse, proposed additions, blockers and unknowns.

## II. Plan

Propose the complete reusable installation unless asked for less. Include each available optional facility or agree an exclusion. Map [rule ownership](references/storage-and-operations.md#one-engine-many-consumers) and identify shared consumers. Use the [coverage matrix](references/independent-review.md#coverage-matrix) as the testable part of the plan, not a second specification. Link **requirement → host evidence and adaptation → authority → demonstration → independent observation**. Account for the [native suites](references/conformance-inventory.md), every [E assertion](assets/acceptance.json), mandatory checks outside E (including screens), interaction risks and R1–R15. Include affected files, layout, installed client, migrations, recovery, test effects and costs.

Agree which actors, operations, failure points and independent readbacks are available [before building](references/host-assessment.md#agree-what-can-be-proved). Show unresolved choices and blockers. A named interface family alone is not a testable agreement.

## III. Consult

Follow [developer consultation](references/host-assessment.md#developer-consultation). Show the journey, plan and authorization map in conversation. Ask early about the independent reviewer, browser and source access, and costs. Obtain this trial’s explicit [ON/OFF choice](references/channels.md) before implementation or testing. Record decisions separately from approval. Stop here for assessment only.

## IV. Agree

Update scope, map, tests, exclusions and role assignments. **Wait for explicit developer approval of the plan, authority, test effects and exit conditions.** Answers can include approval if nothing material changes. Neither a setup request nor mode choice suffices.

## V. Build and demonstrate each capability

Record the approved [unchanged-host baseline](references/host-regression.md) before editing. Then persist the agreed plan, map and evidence links in host documentation. For upgrades inspect existing cases, pins, identities, schedules and ledgers first. Preserve immutable history and local adaptations; prove resumption and rollback or stop.

The implementer builds [host-native tests and interaction checks](references/independent-review.md#construction-and-self-review), [one command](references/acceptance-and-release.md#review-and-repair-pass) and installed journeys **alongside the product**. Exercise approved variants as they become available. Reserve independent challenges and separately authorized exercises for their agreed gates; demonstrate the underlying capabilities with different inputs. Record results and gaps. Builder checks are not independent acceptance.

1. **Rules.** Prove [one deterministic engine](references/storage-and-operations.md#one-engine-many-consumers) with [native validation](references/validation-procedure.md). Compare complete transitions and unchanged refusals. No runtime dependency on developer skills or fixtures.
2. **First handoff (E1).** Verify effective [channel policy](references/channels.md) before business tests. Install the client and [authoring references](#authoring-references). Publish the safe host [guide](assets/workflow-interface.template.md) even for partial support; update as capabilities land. Through the installed service demonstrate [discovery](references/storage-and-operations.md#capability-discovery) → draft → effect-free preview and [business verification](references/storage-and-operations.md#business-verification) → confirmed private save → gated publication → separate start → eligible human review, refusal and correction → receipt and reload. Compare the [pre-start template and case](references/screens.md#process-map), [returning review](references/screens.md#decision-presentation), durable history and actual return. Use a human-only path first; defer optional alerts to step 4, not publication checks.
3. **Workspace and chat.** Reuse the [renderer and monitor](references/screens.md) for a second definition. Apply the [business language rule](references/screens.md#business-language) across surfaces. Check [browser evidence](references/screens.md#browser-evidence) on each enabled surface, including status changes in parallel lanes. Inspect wide and narrow captures against the illustrations; record deviations. Verify revocation at both processing and delivery.
4. **Execution.** Connect [workers, alerts and external execution](references/web-and-workers.md) through approved [host facilities](references/optional-facilities.md). Demonstrate authorized dispatch, denial, restart and original-intent recovery at each applicable boundary, using independent receiver records. Verify sibling progress and a single join. Compare [step status](references/storage-and-operations.md#operational-status) and permitted reasons to independent operational evidence through restart and recovery.
5. **Extend authoring.** Recheck discovery, verification and publication across integrated dependencies. Demonstrate a valid but wrong draft blocked from publication and a corrected revision passing unchanged expectations. Verify reference retrieval; tailor only the installed `workflow` copy with verified terminology, guide discovery and navigation. Document the delta; no embedded grants, secrets or test answers.

**Build gate.** Check normal startup, run the builder checks and complete the [architectural self-review and freeze](references/independent-review.md#construction-and-self-review). Reconcile every planned demonstration, including untested paths. Continue unrelated work around blockers; never claim a missing demonstration.

## VI. Evaluate, repair and rerun

1. **Independent review.** The reviewer conducts [browser walkthroughs first](references/independent-review.md#browser-first), then [inspects code and qualifies tests](references/independent-review.md#qualify-the-tests). Record the baseline before scoring repairs.
2. **Repair only as needed.** Follow the [checkpoint and stopping rules](references/independent-review.md#repair-and-final-review): at most two consolidated repair rounds, each followed by fresh independent review. Track changes from the initial implementation.
3. **Final verification.** Run the full command and independent review on the same final candidate, including [host regressions](references/host-regression.md), challenges, screen evidence and separately authorized [cold-start authoring](references/acceptance-and-release.md#cold-start-authoring). Stop as soon as a checkpoint meets final verification. If the budget is exhausted with outstanding issues or either part of independent review is missing, give limited handover and ask for developer direction.

## VII. Hand over

Give separate verdicts, the [partial results report](references/acceptance-and-release.md#developer-report-of-partial-results), evidence and operator runbook. Unless declined, offer a [guided demonstration](references/acceptance-and-release.md#developer-walkthrough-with-the-production-skill) in isolation with fresh approval for effects. Watching is optional. Stop after handover or demonstration; do not deploy.

## Authoring references

For conversational authoring, derive the installed reference set from the **same core release as the validator**. Package it with the installed assistant or serve equivalent content through an approved host reference facility. Do not require access to the development checkout or maintain another specification.

- Supply the core `references/` language guides, both schemas, complete `assets/*.template.json` examples and any case examples linked from the guides. Distinguish definitions from case records. Keep the technical index for assistant use, not a required reading list for authors.
- Index by behaviour in the [host guide](assets/workflow-interface.template.md#identity-and-approved-references). Point the installed skill directly to that index and its lookup method. Adapt paths, links or containers to host restrictions without changing rules or JSON. Keep local operation contracts separate from portable examples.
- On installation and upgrade, retrieve every indexed item through the assistant’s authorized channel as an ordinary author. Compare complete content against core, accounting for documented packaging changes. Check links, truncation, revision and agreement with installed schemas. Record source, locator and result. Missing or stale material blocks executable authoring, not business discussion.
