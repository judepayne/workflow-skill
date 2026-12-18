# Build the review renderer in the host’s UI

Use the [screen contract](screens.md) for layout, conditional requirements and returning reviews. The renderer turns a workflow form into a review page. Build it once in the host application. Workflow authors choose fields and actions; they do not choose a web framework or write CSS.

## 1. Find the host’s UI conventions

Do this during the read-only assessment, before proposing a UI or changing files.

- **Read the guidance for the part of the app where reviews will appear.** Start with its developer instructions. Look for a written style guide, design system, component examples and accessibility guidance. Note which guidance applies to this app; a repository may contain several frontends.
- **Trace a comparable form that is still in use.** An authenticated edit or approval page with a required field is a useful reference. Follow its route to the page, then follow its imports or template includes. Identify the layout and the shared controls for labels, inputs, buttons and errors. Check where their styles come from: for example, a shared stylesheet, theme or component library. A framework listed in a package file does not establish which framework or CSS this form uses.
- **Check behaviour as well as appearance.** Find how the form associates an error with its field, how a keyboard user reaches the actions, and where focus goes after validation fails. Use existing examples or tests as evidence. If something can only be checked in a browser, mark it for verification rather than guessing.

## 2. Include the reuse choices in the setup proposal

Cite the applicable guide and the paths for the reference page, controls and styles. A short note is sufficient: “Use the account-edit layout, its labelled text control and its form error summary. Both pages will use the existing theme.” Replace these illustrative names with what you found. If no written standard was found, say where you looked and cite the maintained form instead.

If the guide prescribes one component but the maintained form uses another, show the developer both sources and ask which applies. If there is no suitable precedent, ask for the UI convention to use before introducing one. Include this in the **existing** scope approval; do not ask the developer to rediscover facts the repository establishes.

## 3. Build and check the shared renderer

After approval, map declared fields and actions to the agreed host components. For example, a read-only proposed name uses the host’s read-only field; a required rejection reason uses its labelled input and validation message. Reuse the existing layout and styling method. Do not add a second UI framework or create workflow-specific CSS, page components or routes. Preview uses the same renderer with sample data, submission disabled and no side effects.

In an isolated host, open the reference form and **two different workflow forms** in a browser, using synthetic data. Compare the normal layout, labels and actions. On a live test review, submit an action without its required field: check the error message, its association with the field, and the resulting keyboard focus. Navigate the controls without a mouse. Check the preview separately: it should show the same controls without committing a decision.

Use the same authorized offer and validation in a chat card when enabled. Never expose `snapshot` as an editable input or send hidden evidence for client-side copying. Compare A/B and B/B on separate visits and verify that the new rejection reason starts blank. Keep previous feedback read-only. Flag a workflow that prefills the new reason for revision rather than silently altering its bindings.

Record the forms exercised, the browser or browser test used, and what passed or differed. If the page could not be opened, report UI acceptance as unverified. A screenshot or JSON preview alone does not test keyboard behaviour or submission.

### Decision presentation

Identify the subject even when two cases have the same proposal. Show the action, relevant values, entered reason and verified consequence together. In a parallel review confirm only the reviewer’s contribution, not the parent outcome. Explain how the group decides after collection. Preserve significant spaces, line breaks and exact numeric values through confirmation and receipt. Require a real earlier review before claiming a value is unchanged. Keep actions distinct even where routes converge. Derive the consequence using the pinned routes, applicable writes and remaining budget without committing or dispatching. If a future result is unknown, show the next step and conditional alternatives. Do not promise a retry or rewrite arbitrary authored labels with string substitutions. Flag conflicting labels in preview. Put technical IDs, revisions and branch details behind accessible disclosure unless needed to distinguish cases.

Use [one deliberate gesture per effect where possible](channels.md#open-is-not-confirm). Never insert an intermediate “review details” click. Test editing after preparation, cancellation with retained input, stale offers, concurrent reviewers, and a lost response. A returned receipt should describe the outcome or next work, not just an internal state key.

For case access, trusted review evidence and handling submitted decisions, follow [Renderer and submission handler](web-and-workers.md#renderer-and-submission-handler).
