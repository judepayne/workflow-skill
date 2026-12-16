import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const core = new URL('../', import.meta.url);
const cli = fileURLToPath(new URL('scripts/validate-template.mjs', core));
const example = () => JSON.parse(readFileSync(new URL('assets/client-name.template.json', core), 'utf8'));
const run = args => spawnSync(process.execPath, [cli, ...args], { encoding: 'utf8', cwd: tmpdir() });
function check(template, expected, pattern) {
  const dir = mkdtempSync(join(tmpdir(), 'workflow-validator-'));
  try {
    const file = join(dir, 'template.json');
    writeFileSync(file, typeof template === 'string' ? template : JSON.stringify(template));
    const result = run([file]);
    assert.equal(result.status, expected, result.stderr);
    if (pattern) assert.match(result.stderr, pattern);
    return result;
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}
function invalid(name, mutate, pattern) {
  test(name, () => {
    const template = example();
    mutate(template);
    check(template, 1, pattern);
  });
}

test('valid ordinary and parallel examples, with schema located relative to script', () => {
  check(example(), 0);
  check(JSON.parse(readFileSync(new URL('assets/parallel-review.template.json', core), 'utf8')), 0);
});
test('usage, missing file and malformed JSON have documented exit codes', () => {
  assert.equal(run([]).status, 2);
  assert.equal(run(['a', 'b']).status, 2);
  assert.equal(run(['--help']).status, 0);
  assert.equal(run([join(tmpdir(), 'nonexistent-workflow-template.json')]).status, 2);
  check('{', 1, /invalid JSON/);
  check({}, 1, /\/start_state:/);
});
invalid('start uses own properties', t => { t.start_state = 'constructor'; }, /\/start_state: unknown local state/);
invalid('destination uses own properties', t => { t.states.gather_name.on.completed = 'toString'; }, /\/on\/completed: unknown destination/);
invalid('closed loops cannot reach terminal', t => { t.states.gather_name.on.completed = 'gather_name'; }, /no path to a terminal/);
invalid('duplicate fields', t => { t.states.awaiting_validation.form.fields.push(t.states.awaiting_validation.form.fields[0]); }, /duplicate field id/);
invalid('duplicate action emits', t => { t.states.awaiting_validation.form.actions.push(t.states.awaiting_validation.form.actions[0]); }, /duplicate action emit/);
invalid('missing action transition', t => { delete t.states.awaiting_validation.on.approved; }, /exactly one matching on/);
invalid('extra action transition', t => { t.states.awaiting_validation.on.other = 'name_validated'; }, /declared action emit/);
invalid('require references editable fields', t => { t.states.awaiting_validation.form.actions[1].require = ['proposed_name']; }, /declared editable field/);
invalid('save references editable fields', t => { t.states.awaiting_validation.form.actions[1].save = { proposed_name: 'data.name' }; }, /declared editable field/);
invalid('version range numeric order', t => { t.states.gather_name.skill_version = '1.10.0-1.9.0'; }, /range lower bound/);
test('numeric order is not lexicographic', () => {
  const t = example();
  t.states.gather_name.skill_version = '1.9.0-1.10.0';
  check(t, 0);
});
invalid('bindings reject inherited input names', t => { t.states.gather_name.inputs.client_ref.from = 'input.constructor'; }, /undeclared start input/);
invalid('optional start input cannot strand a review', t => {
  t.start_inputs.note = { type: 'string', required: false };
  t.states.awaiting_validation.form.fields[0].from = 'input.note';
}, /form\/fields\/0\/from: .*input.note.*optional/);
invalid('optional start input cannot supply a required agent argument', t => {
  t.start_inputs.client_ref.required = false;
}, /input.client_ref.*optional/);
invalid('missing guard value must not silently select otherwise', t => {
  t.start_inputs.flag = { type: 'boolean', required: false };
  t.states.gather_name.on.completed = { routes: [
    { when: { field: 'input.flag', eq: true }, next: 'name_validated' },
    { otherwise: true, next: 'awaiting_validation' },
  ] };
}, /input.flag.*optional/);
invalid('terminal returns cannot promise an optional start value', t => {
  t.start_inputs.note = { type: 'string', required: false };
  t.outcomes = { verified: { note: 'string' } };
  Object.assign(t.states.name_validated, { outcome: 'verified', returns: { note: { from: 'input.note' } } });
}, /returns\/note\/from: .*input.note.*optional/);
test('optional start input can supply an explicitly optional argument', () => {
  const t = example();
  t.start_inputs.client_ref.required = false;
  t.states.gather_name.inputs.client_ref.optional = true;
  check(t, 0);
});
invalid('optional data still needs writer', t => { t.states.gather_name.inputs.reviewer_feedback.from = 'data.missing'; }, /no declared writer/);
invalid('deadline positive', t => { t.states.awaiting_validation.deadline.after_entry = 'P0D'; }, /positive elapsed/);
invalid('reminder before entry rejected', t => { t.states.awaiting_validation.deadline.remind_before = 'P3D'; }, /shorter than after_entry/);
invalid('reminder at entry rejected', t => { t.states.awaiting_validation.deadline.remind_before = 'P2D'; }, /shorter than after_entry/);
invalid('runtime control writes forbidden', t => { t.states.gather_name.outputs.legal_name.save_to = 'current_state'; }, /save_to/);
invalid('nested data paths forbidden', t => { t.states.gather_name.outputs.legal_name.save_to = 'data.case.revision'; }, /save_to/);
test('parallel branch graph checked locally', () => {
  const t = JSON.parse(readFileSync(new URL('assets/parallel-review.template.json', core), 'utf8'));
  const parallel = Object.values(t.states).find(state => state.operator === 'parallel');
  const branch = Object.values(parallel.branches)[0];
  branch.start_state = t.start_state;
  check(t, 1, /\/branches\/[^/]+\/start_state: unknown local state/);
});
