# Host regression contract

A successful new workflow does not establish that existing functionality still works. Keep R results separate from scenario assertions. Map each ID to actual host suites, commands, environments and expected observations. One command can cover several IDs. Include **all** applicable host-required checks even when not listed below.

| ID | Check unchanged host behaviour |
| --- | --- |
| R1 | Complete backend unit suite, not only changed packages. |
| R2 | Complete frontend unit suite. |
| R3 | Existing integration suites, including shared service boundaries. |
| R4 | Existing browser journeys and supported layouts. |
| R5 | Static types across application, tests and affected packages. |
| R6 | Lint and formatting in check-only mode. |
| R7 | Compilation and production builds, without deploying. |
| R8 | Clean install and upgrade on disposable synthetic stores; existing records, active work and recovery survive. |
| R9 | Authentication, existing profile resolution, resource authorization and denial behaviour. |
| R10 | Skill catalogue by profile, discovery, loading and execution, including users without workflow access. |
| R11 | [Unchanged conversation UI and working interactive model route](channels.md#ordinary-conversation) before and after tests, ordinary replies, model selection, tools, persistence, history and recovery for workflow-enabled and other users. |
| R12 | Existing apps, navigation, direct links and accessibility. |
| R13 | Existing jobs, alerts, connectors and event processing still work independently. |
| R14 | Dependency, repository security and remaining CI checks under approved conditions. |
| R15 | Normal host startup without trial configuration, fixtures, credentials or unintended grants. |

**I–IV.** Discover commands from the repository and CI, not guesses. Establish isolation, dependencies, applicable stores and costs. Agree exclusions and additional tests for affected behaviour without an existing suite. Distinguish no such facility (not applicable) from missing test prerequisites (blocked). Never run destructive, privileged or external stages merely because CI does.

**VI, before editing host source or configuration.** After design approval, run applicable existing checks on the unchanged checkout in an isolated environment. Store the baseline outside tested sources. Record source identity, environment, command, collected test identities, results, skips, failures and evidence. For new regression tests record the original behaviour where observable. If a baseline cannot run, identify the gap before proceeding. Never reconstruct a baseline by resetting the working tree.

**VII.** Repeat equivalent checks on the final build and compare identities, not just totals. Investigate removed, newly skipped, narrowed, flaky and newly failing tests. Verify that checks actually scanned the intended files. For an intentional change, preserve the original invariant with an approved revised expectation and a control for unaffected users. Never discard an assertion merely to turn the suite green. Repair regressions and repeat. Report pre-existing failures separately; unchanged failures do not establish a clean host. Missing baselines, blocked required stages and unexplained differences preclude full regression sign-off.
