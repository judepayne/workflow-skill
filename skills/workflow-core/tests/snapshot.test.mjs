import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { validateTemplate } from '../scripts/validate-template.mjs';
import { reviewMappings } from '../scripts/review-mappings.mjs';

const load = name => JSON.parse(readFileSync(new URL(`../assets/${name}`, import.meta.url)));
const suite = load('snapshot-cases.json');
const template = load(suite.template);
const reject = t => t.states.review.form.actions[1];

test('snapshot template and action-specific definite assignment', () => {
  assert.deepEqual(validateTemplate(template), { valid: true, errors: [] });
  const t = structuredClone(template);
  t.states.review.on.approved = 'return_review';
  assert.ok(validateTemplate(t).errors.some(e => /data.previous is not available/.test(e.message)));
});

test('omitting an optional save preserves old data but cannot guarantee a first write', () => {
  const t = structuredClone(template);
  const later = t.states.return_review.form;
  delete later.actions[1].require;
  assert.equal(validateTemplate(t).valid, true);
  const old = { feedback: 'old' };
  const writes = reviewMappings(later, 'rejected', { proposal: 'B' }, {});
  assert.deepEqual({ ...old, ...writes }, { feedback: 'old', previous: 'B' });
  delete reject(t).require;
  assert.ok(validateTemplate(t).errors.some(e => /data.feedback is not available/.test(e.message)));
});

test('an accepted action can snapshot several offered values before its guards run', () => {
  const t = structuredClone(template);
  const s = t.states.return_review;
  s.form.actions[1].snapshot.feedback = 'data.earlier_feedback';
  s.on.rejected = { routes: [
    { when: { field: 'data.earlier_feedback', eq: 'investigate' }, next: 'investigate' },
    { otherwise: true, next: 'budget' }
  ] };
  assert.deepEqual(validateTemplate(t), { valid: true, errors: [] });
  const offer = { proposal: 'B', feedback: 'investigate' };
  const writes = reviewMappings(s.form, 'rejected', offer, { reason: 'new reason' });
  assert.deepEqual(writes, { previous: 'B', earlier_feedback: 'investigate', feedback: 'new reason' });
  assert.throws(() => reviewMappings(s.form, 'rejected', { proposal: 'B' }, { reason: 'new reason' }), /evidence/);
  s.form.actions[1].snapshot.feedback = 'data.previous';
  assert.ok(validateTemplate(t).errors.some(e => /duplicate action write/.test(e.message)));
});

test('mapping uses the supplied trusted offer, not a later presentation', () => {
  const form = template.states.review.form;
  const first = Object.freeze({ proposal: 'original' });
  const later = Object.freeze({ proposal: 'different' });
  const submit = offer => reviewMappings(form, 'rejected', offer, { reason: 'why' });
  assert.equal(submit(later).previous, 'different');
  assert.equal(submit(first).previous, 'original');
});

for (const [name, edit, message] of [
  ['empty', a => a.snapshot = {}, /properties/],
  ['missing field', a => a.snapshot = { absent: 'data.previous' }, /read-only/],
  ['editable', a => a.snapshot = { reason: 'data.previous' }, /read-only/],
  ['input', a => a.snapshot = { client: 'data.previous' }, /bound to data/],
  ['unbound', (_, t) => delete t.states.review.form.fields[1].from, /bound to data/],
  ['self copy', a => a.snapshot.proposal = 'data.name', /distinct/],
  ['control target', a => a.snapshot.proposal = 'revision', /pattern/],
  ['duplicate destination', a => a.snapshot.proposal = 'data.feedback', /duplicate action write/],
  ['type conflict', a => a.snapshot.proposal = 'data.supported', /conflicting types/],
  ['missing first writer', (_, t) => t.start_state = 'review', /data.name is not available/]
]) test(`snapshot rejects ${name}`, () => {
  const t = structuredClone(template);
  edit(reject(t), t);
  const { valid, errors } = validateTemplate(t);
  assert.equal(valid, false);
  assert.ok(errors.some(e => message.test(e.message)), JSON.stringify(errors));
});

for (const c of suite.mappings) test(`trusted review: ${c.id}`, () => {
  const map = () => reviewMappings(template.states[c.state].form, c.event, c.reviewed, c.submitted);
  const original = structuredClone(c);
  if (c.error) assert.throws(map, new RegExp(c.error));
  else assert.deepEqual(map(), c.writes);
  assert.deepEqual(c, original);
});

// Exercise this fixture's bindings and ordered routes, not a general host runtime.
for (const c of suite.sequences) test(`snapshot sequence: ${c.id}`, () => {
  const { states, loops } = template;
  const data = { name: c.initial };
  let used = 0, step = states.research.on.completed;
  const read = binding => binding === 'input.client_ref' ? 'X' : data[binding.slice(5)];
  const offer = () => Object.fromEntries(states[step].form.fields.filter(f => f.from).map(f => [f.id, read(f.from)]));
  function rejectCurrent() {
    const writes = reviewMappings(states[step].form, 'rejected', offer(), { reason: `R${used + 1}` });
    Object.assign(data, writes);
    const budget = states[states[step].on.rejected];
    const route = budget.routes.find(r => r.otherwise || used >= loops[r.when.exhausted].max_retries);
    if (route.retry) used++;
    step = route.next;
  }
  const comparisons = [];
  for (const value of c.corrections) {
    const before = offer().proposal;
    rejectCurrent();
    const agent = states[step];
    assert.equal(agent.skill, 'correct_client_name');
    assert.equal(read(agent.inputs.proposed_name.from), before);
    assert.equal(read(agent.inputs.reviewer_feedback.from), `R${used}`);
    const output = { legal_name: value ?? 'unusable candidate', supported: value !== null };
    for (const [key, spec] of Object.entries(agent.outputs)) data[spec.save_to.slice(5)] = output[key];
    step = agent.on.completed.routes.find(r => r.otherwise || read(r.when.field) === r.when.eq).next;
    if (step === 'return_review') {
      const review = offer();
      assert.equal(review.feedback, `R${used}`);
      comparisons.push([review.prior, review.proposal]);
    }
  }
  assert.deepEqual(comparisons, c.comparisons);
  if (c.afterNextReject) rejectCurrent();
  assert.equal(step, c.end ?? c.afterNextReject);
  assert.equal(used, c.used);
  const rejected = c.comparisons.at(-1)?.[1] ?? c.initial;
  const prior = offer();
  assert.deepEqual(prior, { client: 'X', prior: rejected, feedback: `R${c.comparisons.length + 1}` });
  const investigation = states[step];
  for (const event of ['resolved', 'unresolved']) {
    assert.throws(() => reviewMappings(investigation.form, event, prior, {}), /required: findings/);
  }
  const notes = { findings: 'Checked' };
  assert.deepEqual(reviewMappings(investigation.form, 'unresolved', prior, notes), { findings: 'Checked' });
  assert.equal(investigation.on.unresolved, 'unresolved');
  assert.throws(() => reviewMappings(investigation.form, 'resolved', prior, notes), /required: revision/);
  Object.assign(data, reviewMappings(investigation.form, 'resolved', prior, { ...notes, revision: 'D' }));
  step = investigation.on.resolved;
  const final = offer();
  assert.deepEqual(final, { client: 'X', prior: rejected, proposal: 'D', findings: 'Checked' });
  assert.throws(() => reviewMappings(states[step].form, 'rejected', final, {}), /required: reason/);
  assert.deepEqual(reviewMappings(states[step].form, 'rejected', final, { reason: 'No' }), { final_reason: 'No' });
  assert.deepEqual(reviewMappings(states[step].form, 'approved', final, {}), {});
  assert.deepEqual(states[step].on, { approved: 'approved', rejected: 'unresolved' });
  assert.ok(states.approved.terminal && states.unresolved.terminal);
});
