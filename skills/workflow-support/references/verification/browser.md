# Browser checks

## Visual fidelity

The implementer during construction and the independent reviewer during first encounter each open the [matching designs](../requirements/screens.md#design-references) **beside their own captures**. Compare the same region, state and available width, accounting for the host shell. Include the complete diagram from incoming step through shared next work; use overlapping captures if it scrolls. Compare desktop and phone, then check reflow at 320 px. Use the closest structural example for unfamiliar workflows.

1. **Whole view first.** Compare information hierarchy, density, alignment and grouping. Can you find the case, current responsibility, decision and consequence as readily? Check the list, detail, confirmation and chat where enabled. Extra task panels or repeated technical text must not bury the work.
2. **Trace the lines ([PR-31](../principles/PR-31.md)).** Follow every lane from one fork back to one join without relying on captions. Check both active and one complete. Contrast two routes to the same next step with a true loop. Verify the same relationships in the template, live case and accessible reading order. Reject a decorated list even if all labels, markers and counts are present.
3. **Record the comparison** in the existing coverage record (reviewer: first encounter notes, then reconcile). Pair reference and capture locators with build, state, width, observed differences, verdict and any explicit developer agreement. For E5.11.06 an unapproved material departure fails; unavailable comparisons remain unproved. Recheck after changes. Screenshot counts, pixel equality and passing functional checks do not establish fidelity.

## Browser evidence

Include the [visual comparison](#visual-fidelity) alongside the following checks.

Apply [PR-25 visual semantics](../principles/PR-25.md) and [PR-26 review context](../principles/PR-26.md). Compare the [screen contract](../requirements/screens.md) with the actual next action, business reference, responsible role and destination before and after navigation. At each visible fork check the label and symbol together: **Choice** for one route, **Parallel** for all lanes. Verify the distinction on wide and stacked layouts and in the accessible reading order. Follow each selected exit to its node and each parallel lane to its join. Distinguish a previous receipt from new work without interpreting technical diagnostics.

**Business readability ([PR-24](../principles/PR-24.md)).** Before opening details, identify the intended case among two with the same permitted reference. Explain the current task, responsible party, deadline or outcome from the list alone. Repeat beside an open case and on a phone. Check that the opened case matches. Without technical disclosure, explain the next consequence and reconstruct the result from activity. Compare with authorised exact records. Repeat with reference access withdrawn: no hidden value in search, rows, responses or accessible labels. Record any point where a person must decode a technical key.

For [repeated visits](../requirements/screens.md#repeated-visits), compare three entries with identical results against recorded history. Check Attempt 1–3 in both map and activity after reload, including on a phone. Verify that redelivery does not add an attempt and that an initial entry plus two retries gives three attempts, not three retries.

Run [E5.4 and E5.9–11](../../assets/acceptance.json) and the following checks. Measure at least two full cycles under normal motion (mean period within 10% of target); inspect the live shape and accessible name with motion disabled. Record each deviation, capture locator and untested view. Compare the actual reference form and two unrelated workflows at wide and 390 px, reflow at 320 px, supported themes, 200% zoom and keyboard only. Inspect captures, focus return, required errors and associations, labels, contrast, long translations and wrapping. Check loading, no matches, restricted, stale, overdue, blocked, unknown and retryable read errors.

Compare eligible reviewer and observer lists, actions and permitted history. Test identical proposals, short supported searches, multiple eligible steps, restricted children, hidden later-page cases, direct links and revocation. Inspect responses and accessibility tree for leakage. Check each filter, selection and scroll through refresh, back and a colleague’s decision, including departure from the filter.

Exercise initial and returning reviews with changed and equal proposals on separate visits, blank new feedback, cancelled edits, competing submissions, lost replies and a finished exception. Inspect bypassed and later choices reaching the same outcome. Check the route changes only after commitment. Publish another version and verify the older case still shows its own route. Screenshots alone cannot establish motion, submission, keyboard behaviour or durable effects.
