// Fixture-specific walkthroughs, not a second validator or a transition engine.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { validateTemplate } from '../scripts/validate-template.mjs';
import { reviewMappings } from '../scripts/review-mappings.mjs';

const fixture = () => JSON.parse(readFileSync(new URL('../assets/review-snapshot.template.json', import.meta.url)));

// Follow the longest path in this fixture: every result supported, every proposal rejected.
for (const [first, budget, visits, spent] of [
  ['budget', 2, 2, 2], ['correct', 2, 3, 2], ['correct', 1, 2, 1],
  ['budget', 0, 0, 0], ['correct', 0, 1, 0]
]) test(`first rejection → ${first}, budget ${budget}: ${visits} correction visits`, () => {
  const t = fixture();
  t.states.review.on.rejected = first;
  t.loops.corrections.max_retries = budget;
  assert.deepEqual(validateTemplate(t), { valid: true, errors: [] });
  const counts = { corrections: 0 };
  let calls = 0, step = t.states.review.on.rejected;
  while (step !== 'investigate') {
    if (step === 'budget') {
      const route = t.states.budget.routes.find(r => r.otherwise ||
        counts[r.when.exhausted] >= t.loops[r.when.exhausted].max_retries);
      if (route.retry) counts[route.retry]++;
      step = route.next;
    }
    if (step === 'investigate') break;
    assert.equal(step, 'correct');
    assert.ok(++calls <= visits, 'extra correction');
    const next = t.states.correct.on.completed.routes.find(r => r.otherwise ||
      (r.when.field === 'data.supported' && r.when.eq === true));
    assert.equal(next.next, 'return_review');
    step = t.states[next.next].on.rejected;
  }
  assert.deepEqual([calls, counts.corrections], [visits, spent]);
});

function callable() {
  const t = fixture();
  t.outcomes = { verified: { legal_name: 'string' }, unresolved: {} };
  const verified = from => ({ terminal: true, outcome: 'verified', returns: { legal_name: { from } } });
  t.states.approved = verified('data.name');
  t.states.manual_approval = verified('data.revised');
  t.states.final_review.on.approved = 'manual_approval';
  t.states.unresolved = { terminal: true, outcome: 'unresolved', returns: {} };
  return t;
}

function result(t, step, action, data) {
  const terminal = t.states[t.states[step].on[action]];
  assert.equal(terminal.terminal, true);
  return Object.fromEntries(Object.entries(terminal.returns).map(([key, binding]) =>
    [key, data[binding.from.slice('data.'.length)]]));
}

test('follow each approval to its return; unresolved exits return no candidate', () => {
  const t = callable();
  assert.deepEqual(validateTemplate(t), { valid: true, errors: [] });
  const data = { name: 'A' };
  assert.deepEqual(result(t, 'review', 'approved', data), { legal_name: 'A' });
  data.name = 'B';
  assert.deepEqual(result(t, 'return_review', 'approved', data), { legal_name: 'B' });
  Object.assign(data, reviewMappings(t.states.return_review.form, 'rejected', { proposal: 'B' }, { reason: 'Other' }));
  data.name = 'U'; // Unsupported output overwrites the agent slot, not the trusted rejection.
  const prior = t.states.investigate.form.fields.find(f => f.id === 'prior');
  assert.equal(data[prior.from.slice(5)], 'B');
  assert.deepEqual(result(t, 'investigate', 'unresolved', data), {});
  Object.assign(data, reviewMappings(t.states.investigate.form, 'resolved', {}, { findings: 'Checked', revision: 'C' }));
  const proposal = t.states.final_review.form.fields.find(f => f.id === 'proposal');
  assert.equal(data[proposal.from.slice(5)], 'C');
  assert.deepEqual(result(t, 'final_review', 'approved', data), { legal_name: 'C' });
  assert.deepEqual(result(t, 'final_review', 'rejected', data), {});
});

test('a type-valid shared approval terminal can still return the wrong business value', () => {
  const t = callable();
  delete t.states.manual_approval;
  t.states.final_review.on.approved = 'approved';
  assert.deepEqual(validateTemplate(t), { valid: true, errors: [] });
  const data = { name: 'U', revised: 'C' };
  const shown = t.states.final_review.form.fields.find(f => f.id === 'proposal');
  assert.equal(data[shown.from.slice(5)], 'C');
  assert.deepEqual(result(t, 'final_review', 'approved', data), { legal_name: 'U' });
});
