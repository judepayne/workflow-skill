import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { validateTemplate } from '../scripts/validate-template.mjs';
import { externalWrites, startInputs } from '../scripts/external-mappings.mjs';

const load = () => JSON.parse(readFileSync(new URL('../assets/inspection.template.json', import.meta.url)));
const valid = t => assert.deepEqual(validateTemplate(t), { valid: true, errors: [] });
function reject(label, change, message) {
  test(label, () => {
    const t = load();
    change(t, t.states.wait_for_check, t.states.submit);
    const result = validateTemplate(t);
    assert.equal(result.valid, false);
    assert.match(JSON.stringify(result.errors), message);
  });
}

test('arrival starts an inspection; a ticket is not clearance', () => {
  const t = load();
  valid(t);
  const { submit, wait_for_check: wait } = t.states;
  const event = { ...t.start_event.match, fields: { parcel_code: 'P-1', private_note: 'omit' } };
  assert.deepEqual(startInputs(t, event), { parcel: 'P-1' });
  assert.throws(() => startInputs(t, { ...event, fields: {} }), /missing/);
  assert.throws(() => startInputs(t, { ...event, source: 'other' }), /source/);
  const ticket = externalWrites(submit, { ...submit, fields: { ticket: 'T-1' } });
  assert.deepEqual(ticket, { 'data.ticket': 'T-1' });
  const result = { ...wait.match, subject: 'T-1', fields: { passed: false } };
  assert.deepEqual(externalWrites(wait, result, ticket[wait.subject]), { 'data.passed': false });
  for (const patch of [{ subject: 'T-0' }, { contract: 'later' }, { event: 'started' }, { fields: {} }, { fields: { passed: 'false' } }, { fields: { passed: true, next: 'cleared' } }]) {
    assert.throws(() => externalWrites(wait, { ...result, ...patch }, 'T-1'));
  }
});

test('independent wait and synchronous read need neither trigger nor each other', () => {
  const t = load();
  delete t.start_event;
  t.start_state = 'wait_for_check';
  delete t.states.submit;
  Object.assign(t.states.wait_for_check, { subject: 'input.parcel', window: 'from_entry' });
  valid(t);
  const sync = load();
  delete sync.start_event;
  sync.states = { lookup: { ...sync.states.submit, effect: 'read', operation: 'lookup', on: { completed: 'done' } }, done: { terminal: true } };
  sync.start_state = 'lookup';
  valid(sync);
});

test('a parallel branch may invoke and wait; its routes stay local', () => {
  const t = load();
  const check = { states: t.states, start_state: t.start_state };
  const other = { start_state: 'ok', states: { ok: { terminal: true } } };
  t.start_state = 'group';
  t.states = { group: { operator: 'parallel', branches: { check, other }, on: { completed: 'done' } }, done: { terminal: true } };
  valid(t);
  check.states.submit.on.completed = 'done';
  assert.equal(validateTemplate(t).valid, false);
});

reject('required trigger input not mapped', t => { t.start_event.inputs = {}; }, /missing required event start input/);
reject('trigger cannot inject control fields', t => { t.start_event.inputs.revision = 'version'; }, /unknown event start input/);
reject('no arbitrary endpoint', (_, w, s) => { s.source = 'https://example.invalid'; }, /pattern/);
reject('no connection details in a wait', (_, w) => { w.secret = 'no'; }, /additional properties/);
reject('no implicit replay', (_, w) => { delete w.window; }, /window/);
reject('no loose subject', (_, w) => { w.subject = 'data.undeclared'; }, /no declared writer/);
reject('no optional correlation', (t, w) => { t.start_inputs.parcel.required = false; w.subject = 'input.parcel'; }, /mandatory correlation/);
reject('no numeric ticket coercion', (_, w, s) => { s.outputs.ticket.type = 'integer'; }, /cannot supply string/);
reject('ticket required on every path', t => { t.start_state = 'wait_for_check'; }, /not available/);
reject('no conflicting output targets', (_, w) => { w.outputs.alt = w.outputs.passed; }, /duplicate external output target/);
reject('wait is not a human break in an automatic cycle', (_, w) => { w.on.completed.routes[0].next = 'submit'; }, /cycle/);
