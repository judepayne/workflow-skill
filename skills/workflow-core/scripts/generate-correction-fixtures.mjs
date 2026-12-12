// Author deterministic expected documents; this is not a workflow engine.
// Native adapters must execute independently, not import these builders.
import { readFileSync, writeFileSync } from 'node:fs';
const assets = new URL('../assets/', import.meta.url);
const load = file => JSON.parse(readFileSync(new URL(file, assets), 'utf8'));
const save = (file, doc) => writeFileSync(new URL(file, assets), JSON.stringify(doc, null, 2) + '\n');
const copy = structuredClone;
const initial = load('client-name.instance.json');
initial._id = 'correction-case';
initial.template.version = 2;
initial.data.proposed_name = 'ABL Partners';
save('client-name-correction.instance.json', initial);
const releases = [
  { version: '2.0.0', approved: true, available: true },
  { version: '2.0.1', approved: true, available: true },
  { version: '2.0.2', approved: false, available: true }
];
const steps = [];
let before = copy(initial);
const at = hour => `2026-03-02T${hour}:00:00Z`;
function rejected(hour, name, reason = 'Append LLC') {
  const state = before.current_state;
  const shown = { proposed_name: name };
  const fields = { reason };
  const after = copy(before);
  after.revision++;
  after.current_state = 'correct_name';
  after.visit = `root-${after.revision}`;
  delete after.due_at; delete after.remind_at;
  after.data.rejection_reason = reason;
  after.data_provenance.rejection_reason = { step: state, visit: before.visit };
  after.skill_pins.correct_name = '2.0.1';
  after.history.push({ at: at(hour), event: 'rejected', from: state, actor: 'reviewer-alice', reviewed: shown, submitted: fields });
  const step = { operation: 'submit_review', request: { event: 'rejected', expected_revision: before.revision, fields },
    context: { at: at(hour), actor: 'reviewer-alice', authorization: 'allow', entitlements: ['client-name-review'], review: { state, token: before.revision, values: shown }, agent_entry: { step: 'correct_name', releases } },
    expected: { instance: after } };
  steps.push(step); before = copy(after); return step;
}
function invalidCompletion(id, outputs, overrides = {}) {
  return { id, operation: 'accept_agent', request: { event: 'completed', expected_revision: before.revision, outputs },
    context: { at: at('11'), actor: 'worker', authorization: 'allow', agent_run: `correction-${before.revision}`, resolved_skill_version: '2.0.1', outstanding: { state: 'correct_name', token: before.revision }, ...overrides },
    expected: { unchanged: true, error: id } };
}
function completed(hour, name, supported = true) {
  const after = copy(before);
  after.revision++; after.visit = `root-${after.revision}`;
  after.current_state = supported ? 'awaiting_validation' : 'manual_investigation';
  after.data.proposed_name = name; after.data.correction_supported = supported;
  for (const key of ['proposed_name', 'correction_supported']) after.data_provenance[key] = { step: 'correct_name', visit: before.visit };
  const run = `correction-${before.revision}`;
  after.history.push({ at: at(hour), event: 'completed', from: 'correct_name', agent_run: run, resolved_skill_version: '2.0.1',
    template: copy(after.template), result_visit: before.visit,
    tested: [{ index: 0, when: { field: 'data.correction_supported', eq: true }, value: supported, matched: supported }],
    selected_route: { index: supported ? 0 : 1, next: after.current_state } });
  if (supported) {
    after.due_at = `2026-03-04T${hour}:00:00Z`;
    const remind = String(Number(hour) - 4).padStart(2, '0');
    after.remind_at = `2026-03-04T${remind}:00:00Z`;
  }
  const step = { operation: 'accept_agent', request: { event: 'completed', expected_revision: before.revision, outputs: { legal_name: name, supported } },
    context: { at: at(hour), actor: 'worker', authorization: 'allow', agent_run: run, resolved_skill_version: '2.0.1', outstanding: { state: 'correct_name', token: before.revision } }, expected: { instance: after } };
  steps.push(step); before = copy(after); return step;
}
const originalReview = { state: 'awaiting_validation', token: 2, values: { proposed_name: 'ABL Partners' } };
for (const fields of [{ reason: '   ' }, {}, { reason: 'Append LLC', proposed_name: 'forged' }]) {
  steps.push({ operation: 'submit_review', request: { event: 'rejected', expected_revision: 2, fields }, context: { at: at('10'), actor: 'reviewer-alice', authorization: 'allow', entitlements: ['client-name-review'], review: originalReview }, expected: { unchanged: true, error: 'invalid-submission' } });
}
rejected('10', 'ABL Partners');
steps.push(invalidCompletion('missing-output', { legal_name: 'ABL Partners LLC' }));
steps.push(invalidCompletion('wrong-output-type', { legal_name: 42, supported: true }));
steps.push(invalidCompletion('extra-output', { legal_name: 'ABL Partners LLC', supported: true, destination: 'name_validated' }));
steps.push(invalidCompletion('wrong-release', { legal_name: 'ABL Partners LLC', supported: true }, { resolved_skill_version: '2.0.2' }));
steps.push(invalidCompletion('wrong-run', { legal_name: 'ABL Partners LLC', supported: true }, { agent_run: 'obsolete-run', outstanding: { state: 'correct_name', token: 1 } }));
completed('11', 'ABL Partners LLC');
steps.push({ operation: 'submit_review', request: { event: 'approved', expected_revision: 2, fields: {} },
  context: { at: at('12'), actor: 'reviewer-alice', authorization: 'allow', entitlements: ['client-name-review'], review: { state: 'awaiting_validation', token: 2, values: { proposed_name: 'ABL Partners' } } }, expected: { unchanged: true, error: 'stale-review' } });
rejected('12', 'ABL Partners LLC');
// A newer approved release exists, but the selected pin remains 2.0.1.
steps.at(-1).context.agent_entry.releases = [...releases.slice(0, 2), { version: '2.0.2', approved: true, available: true }];
steps.push({ ...copy(steps.find(s => s.operation === 'accept_agent' && s.expected.instance)), expected: { unchanged: true, error: 'stale-completion' } });
completed('13', 'ABL Partners LLC'); // Appends once, not LLC LLC; still a fresh review.
steps.push({ operation: 'submit_review', request: { event: 'approved', expected_revision: 4, fields: {} }, context: { at: at('14'), actor: 'reviewer-alice', authorization: 'allow', entitlements: ['client-name-review'], review: { state: 'awaiting_validation', token: 4, values: { proposed_name: 'ABL Partners LLC' } } }, expected: { unchanged: true, error: 'stale-corrected-review' } });
const approved = copy(before);
approved.revision++; approved.visit = `root-${approved.revision}`; approved.current_state = 'name_validated';
delete approved.due_at; delete approved.remind_at;
const values = { proposed_name: 'ABL Partners LLC' };
approved.history.push({ at: at('14'), event: 'approved', from: 'awaiting_validation', actor: 'reviewer-alice', reviewed: values, submitted: {} });
steps.push({ operation: 'submit_review', request: { event: 'approved', expected_revision: before.revision, fields: {} }, context: { at: at('14'), actor: 'reviewer-alice', authorization: 'allow', entitlements: ['client-name-review'], review: { state: 'awaiting_validation', token: before.revision, values } }, expected: { instance: approved } });
const transitions = [{ id: 'correction-reject-repeat-fresh-approve', template: 'v2', instance: 'correction_review', steps }];
before = copy(initial); const unsupportedSteps = steps.length;
rejected('10', 'ABL Partners', 'Verify another jurisdiction');
completed('11', 'ABL Partners', false);
transitions.push({ id: 'unsupported-feedback-refers-without-approval', template: 'v2', instance: 'correction_review', steps: steps.splice(unsupportedSteps) });
// A separate case already containing LLC still requires a new accepted run/review.
const suffixed = copy(initial); suffixed._id = 'already-suffixed'; suffixed.data.proposed_name = 'ABL Partners LLC';
save('client-name-correction.suffixed.instance.json', suffixed);
before = copy(suffixed); const start = steps.length;
rejected('10', 'ABL Partners LLC'); completed('11', 'ABL Partners LLC');
transitions.push({ id: 'existing-suffix-is-not-duplicated', template: 'v2', instance: 'suffixed', steps: steps.splice(start) });
const validation = [
  { id: 'old-case-cannot-be-relabelled-v2', operation: 'validate_instance', layer: 'semantic', template: 'v2', instance: 'v1_case', expected: { valid: false, code: 'template-mismatch', path: '/template/version' } },
  { id: 'correction-template-valid', operation: 'validate_template', layer: 'semantic', template: 'v2', expected: { valid: true } },
  { id: 'correction-input-missing-on-first-path', operation: 'validate_template', layer: 'semantic', template: 'v2', template_patch: [{ op: 'replace', path: '/start_state', value: 'correct_name' }], expected: { valid: false, code: 'unavailable-binding', path: '/states/correct_name' } },
  { id: 'correction-output-cannot-write-control', operation: 'validate_template', layer: 'schema', template: 'v2', template_patch: [{ op: 'replace', path: '/states/correct_name/outputs/legal_name/save_to', value: 'revision' }], expected: { valid: false, code: 'invalid-destination', path: '/states/correct_name/outputs/legal_name/save_to' } },
  { id: 'correction-cannot-loop-automatically', operation: 'validate_template', layer: 'semantic', template: 'v2', template_patch: [{ op: 'replace', path: '/states/correct_name/on/completed/routes/0/next', value: 'correct_name' }], expected: { valid: false, code: 'unbounded-cycle', path: '/states/correct_name' } },
  { id: 'correction-guard-requires-boolean', operation: 'validate_template', layer: 'semantic', template: 'v2', template_patch: [{ op: 'replace', path: '/states/correct_name/on/completed/routes/0/when/eq', value: 'true' }], expected: { valid: false, code: 'guard-type', path: '/states/correct_name' } }
];
const skill_resolution = ['unavailable', 'withdrawn', 'missing'].map(status => ({ id: `correction-pin-${status}`, selector: '2.0.0-2.0.2', pin: '2.0.1', releases: [
  ...(status === 'missing' ? [] : [{ version: '2.0.1', approved: status !== 'withdrawn', available: status !== 'unavailable' }]),
  { version: '2.0.2', approved: true, available: true }
], expected: { launch: false, error: status === 'withdrawn' ? 'pinned_release_unapproved' : 'pinned_release_unavailable' } }));
skill_resolution.push(
  { id: 'correction-first-visit-latest-approved', selector: '2.0.0-2.0.2', releases, expected: { version: '2.0.1' } },
  { id: 'correction-revisit-preserves-approved-pin', selector: '2.0.0-2.0.2', pin: '2.0.1', releases: [...releases.slice(0, 2), { version: '2.0.2', approved: true, available: true }], expected: { version: '2.0.1' } }
);
const fixtures = { child: 'research-client-name.template.json', v1: 'client-name.template.json', v1_case: 'client-name.instance.json', v2: 'client-name-correction.template.json', correction_review: 'client-name-correction.instance.json', suffixed: 'client-name-correction.suffixed.instance.json' };
const base = load('conformance-cases.json');
for (const inline of [false, true]) {
  const kind = inline ? 'inline' : 'named';
  const vector = base.transitions.find(c => c.id === `${inline ? 'inline-' : ''}guard-unofficial-0-max-2`);
  const pending = copy(vector.steps[0].expected.instance);
  const alias = `retry_${kind}`;
  fixtures[alias] = `retry-${kind}.instance.json`;
  fixtures[kind] = base.fixtures[inline ? 'inline' : 'parent'];
  save(fixtures[alias], pending);
  const result = { visit: 'V5', child: 'C-5', template: { id: 'research_client_legal_name', version: 1 }, outcome: 'name_found', values: { legal_name: 'Fresh Name LLC', source_type: 'official_registry' } };
  const accepted = copy(pending);
  accepted.revision++; accepted.visit = inline ? 'R5' : 'D5';
  accepted.current_state = inline ? 'review' : 'check_evidence';
  accepted.child_calls.V5 = { ...accepted.child_calls.V5, child: 'C-5', status: 'accepted', result };
  accepted.current_results.research_name = result;
  accepted.data.proposed_name = result.values.legal_name;
  accepted.data.source = result.values.source_type;
  for (const key of ['proposed_name', 'source']) accepted.data_provenance[key] = { step: 'research_name', visit: 'V5' };
  const evidence = { at: '2026-03-04T10:00:00Z', event: 'child_result_accepted', from: 'research_name', ...result };
  if (inline) Object.assign(evidence, { tested: [{ index: 0, when: { field: 'data.source', eq: 'official_registry' }, value: 'official_registry', matched: true }], selected_route: { index: 0, next: 'review' }, result_visit: 'V5' });
  accepted.history.push(evidence);
  const old = pending.child_calls.V4.result;
  const delivery = r => ({ operation: 'accept_child', request: Object.fromEntries(['visit', 'child', 'outcome', 'values'].map(k => [k, r[k]])), context: { at: '2026-03-04T10:00:00Z', authorization: 'allow', recorded_child: { visit: r.visit, child: r.child, template: r.template, confirmed: true } } });
  transitions.push({ id: `${kind}-retry-stale-then-fresh`, template: kind, child: 'child', instance: alias, steps: [
    { ...delivery(old), expected: { unchanged: true, error: 'stale-child' } },
    { ...delivery(result), expected: { instance: accepted } },
    { ...delivery(result), expected: { unchanged: true, error: 'duplicate-child' } }
  ] });
}
save('revision-conformance-cases.json', {
  fixtures,
  validation, transitions, skill_resolution, dispatch_checks: [],
  boundaries: [
    { id: 'publication-does-not-migrate-v1', operation: 'publish', context: { authorization: 'allow', exact_base: { id: initial.template.id, version: 1 }, active_case: load('client-name.instance.json'), draft: load('client-name-correction.template.json') }, expected: { active_case: load('client-name.instance.json'), immutable_base: load('client-name.template.json'), created_cases: 0 } },
    { id: 'real-correction-requires-native-worker', operation: 'dispatch_agent', context: { authorization: 'allow', skill: 'correct_client_name', pin: '2.0.1', execution: 'simulated', required_execution: 'real' }, expected: { dispatch: false, blocked: 'real-execution-unverified' } }
  ]
});
