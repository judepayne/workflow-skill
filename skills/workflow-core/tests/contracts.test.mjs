import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { validateTemplate } from '../scripts/validate-template.mjs';
const asset = name => new URL(`../assets/${name}.template.json`, import.meta.url);
const load = name => JSON.parse(readFileSync(asset(name), 'utf8'));
const parent = () => load('review-client-name');
const child = () => load('research-client-name');
function invalid(name, mutate, pattern) {
  test(name, () => {
    const p = parent(), c = child();
    mutate(p, c);
    const result = validateTemplate(p, [c]);
    assert.equal(result.valid, false);
    if (pattern) assert.match(JSON.stringify(result.errors), pattern);
  });
}
test('canonical child and parent, API and CLI', async () => {
  assert.deepEqual(validateTemplate(child()), { valid: true, errors: [] });
  assert.deepEqual(validateTemplate(parent(), [child()]), { valid: true, errors: [] });
  assert.equal((await validateTemplate(parent(), [child()])).valid, true);
  const cli = fileURLToPath(new URL('../scripts/validate-template.mjs', import.meta.url));
  const result = spawnSync(process.execPath, [cli, fileURLToPath(asset('review-client-name')), '--child', fileURLToPath(asset('research-client-name'))], { encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr);
});
test('unavailable child fails closed without network', () => {
  assert.match(JSON.stringify(validateTemplate(parent()).errors), /pin unavailable/);
});
invalid('self-call', p => { p.states.research_name.template.id = p.id; }, /self-calls/);
invalid('extra child outcome', p => { p.states.research_name.on.typo = 'refer'; }, /unknown child outcome/);
invalid('runtime writes rejected structurally', p => { p.states.research_name.on.name_found.save.legal_name = 'revision'; });
invalid('public outcome types must match returns', (p, c) => { c.outcomes.name_found.legal_name = 'boolean'; }, /incompatible types/);
invalid('automatic reset and retry cannot combine', p => { p.states.check_evidence.routes[2].reset = 'research'; });
invalid('declared writer types cannot conflict', (p, c) => { c.states.search.outputs.located.save_to = 'data.summary'; }, /conflicting types/);
invalid('missing child outcome', p => { delete p.states.research_name.on.cannot_verify; }, /missing child outcome/);
invalid('outcome-specific field names', p => { p.states.research_name.on.cannot_verify.save.legal_name = 'data.bad'; }, /absent from this outcome/);
invalid('unknown input', p => { p.states.research_name.inputs.typo = { from: 'input.client_ref' }; }, /unknown child input/);
invalid('child inputs use only declared own keys', p => { p.states.research_name.inputs.constructor = { from: 'input.client_ref' }; }, /unknown child input/);
invalid('missing required input', p => { delete p.states.research_name.inputs.client_ref; }, /missing required child input/);
invalid('optional mapping cannot satisfy required input', p => { p.states.research_name.inputs.client_ref.optional = true; }, /optional binding/);
invalid('optional start source cannot satisfy required input', p => { p.start_inputs.client_ref.required = false; }, /optional binding/);
invalid('input types', p => { p.start_inputs.client_ref.type = 'boolean'; }, /incompatible types/);
invalid('unknown exact pin', p => { p.states.research_name.template.version = 2; }, /pin unavailable/);
invalid('child terminal contract exact fields', (p, c) => { delete c.states.found.returns.source_type; }, /exactly match/);
invalid('child outcome must be reachable', (p, c) => { c.states.search.on.completed = 'found'; }, /reachable terminal/);
invalid('guard wrong literal type', (p, c) => { c.states.search.on.completed.routes[0].when.eq = 'true'; }, /guard literal/);
invalid('choice missing otherwise', p => { p.states.check_evidence.routes.pop(); }, /final otherwise/);
invalid('choice otherwise first', p => { p.states.check_evidence.routes.reverse(); }, /final otherwise/);
invalid('unknown guard binding', p => { p.states.check_evidence.routes[0].when.field = 'data.typo'; }, /no declared writer/);
invalid('retry budget negative', p => { p.loops.research.max_retries = -1; });
invalid('retry annotation required', p => { delete p.states.check_evidence.routes[2].retry; }, /automatic cycle|must carry retry/);
invalid('reset may only be human', p => { p.states.check_evidence.routes[2].reset = 'research'; delete p.states.check_evidence.routes[2].retry; }, /authorized human/);
invalid('retry must target entry', p => { p.states.check_evidence.routes[2].next = 'refer'; }, /target loop entry/);
invalid('retry requires exhausted test', p => { p.states.check_evidence.routes.splice(1, 1); }, /exhausted guard/);
invalid('escape cannot return to entry', p => { p.states.check_evidence.routes[1].next = 'research_name'; }, /exhaustion escape/);
invalid('duplicate loop entry', p => { p.loops.other = { entry: 'research_name', max_retries: 1 }; }, /unique/);
invalid('wrong local loop input', p => { p.states.research_name.inputs.retry_number.from = 'loop.other.retries_used'; }, /unknown local loop/);
invalid('outcome path cannot use stale result', p => { p.states.research_name.on.cannot_verify.next = 'accept'; }, /not available/);
invalid('inherited duplicate form fields', p => { p.states.review.form.fields.push(p.states.review.form.fields[0]); }, /duplicate field/);
invalid('inherited version range', (p, c) => { c.states.search.skill_version = '1.10.0-1.9.0'; }, /lower bound/);
invalid('no nested child calls', (p, c) => { c.states.search = structuredClone(p.states.research_name); }, /may not itself call/);
test('plain noncallable terminal and malformed documents', () => {
  const t = { id: 'simple', version: 1, start_inputs: {}, start_state: 'done', states: { done: { terminal: true } } };
  assert.deepEqual(validateTemplate(t), { valid: true, errors: [] });
  for (const bad of [null, [], {}, { ...t, unexpected: true }, { ...t, outcomes: {} }]) assert.equal(validateTemplate(bad).valid, false);
});
test('zero retries and inline outcome choice are valid', () => {
  const p = parent();
  p.loops.research.max_retries = 0;
  p.states.research_name.on.name_found.routes = p.states.check_evidence.routes;
  delete p.states.research_name.on.name_found.next;
  delete p.states.check_evidence;
  assert.deepEqual(validateTemplate(p, [child()]), { valid: true, errors: [] });
});
function provenanceTemplate() {
  return {
    id: 'provenance', version: 1,
    start_inputs: child().start_inputs, start_state: 'seed',
    outcomes: { done: { value: 'string' } },
    states: {
      seed: valueWriter('call'),
      call: {
        operator: 'workflow', task: 'Research value', template: { id: child().id, version: 1 },
        inputs: { client_ref: { from: 'input.client_ref' } },
        on: {
          name_found: { save: { legal_name: 'data.value' }, next: 'read' },
          cannot_verify: { next: 'read' }
        }
      },
      read: { terminal: true, outcome: 'done', returns: { value: { from: 'data.value' } } }
    }
  };
}
function valueWriter(next) {
  return {
    operator: 'agent', task: 'Produce a value', skill: 'produce_value', skill_version: '1.0.0',
    inputs: {}, outputs: { value: { type: 'string', save_to: 'data.value' } }, on: { completed: next }
  };
}
function repeatAction(next) {
  const review = structuredClone(parent().states.review);
  review.form.fields = [{ id: 'value', type: 'text', label: 'Value', from: 'data.value', read_only: true }];
  review.form.actions = [{ label: 'Again', emit: 'again' }, { label: 'Finish', emit: 'finish' }];
  review.on = { again: next, finish: 'read' };
  return review;
}
function assertUnavailable(t) {
  const result = validateTemplate(t, [child()]);
  assert.equal(result.valid, false);
  assert.match(JSON.stringify(result.errors), /not available/);
}
test('first-visit agent and child read/update preserve the preceding producer', () => {
  for (const operator of ['agent', 'workflow']) {
    const t = provenanceTemplate();
    if (operator === 'agent') t.states.call = valueWriter('read');
    t.states.call.inputs.reviewer_feedback = { from: 'data.value' };
    assert.deepEqual(validateTemplate(t, [child()]), { valid: true, errors: [] });
  }
});
test('omitted child mapping preserves an independent current producer', () => {
  const t = provenanceTemplate();
  assert.deepEqual(validateTemplate(t, [child()]), { valid: true, errors: [] });
});
test('a producer available on only some incoming paths is insufficient', () => {
  const t = provenanceTemplate();
  t.start_state = 'choose';
  t.states.choose = { operator: 'decision', routes: [
    { when: { field: 'input.client_ref', eq: 'seed' }, next: 'seed' },
    { otherwise: true, next: 'call' }
  ] };
  assertUnavailable(t);
});
test('an intervening independent write remains current when the child is revisited', () => {
  const t = provenanceTemplate();
  t.states.call.on.name_found.next = 'review';
  t.states.review = repeatAction('seed');
  t.states.call.inputs.reviewer_feedback = { from: 'data.value' };
  assert.deepEqual(validateTemplate(t, [child()]), { valid: true, errors: [] });
});
test('revisiting a child retires its result without restoring an overwritten producer', () => {
  const t = provenanceTemplate();
  t.states.review = repeatAction('call');
  t.states.call.on.name_found.next = 'review';
  assertUnavailable(t);
  // Even a required input to the new visit cannot consume that visit's old result.
  t.states.call.inputs.reviewer_feedback = { from: 'data.value' };
  const result = validateTemplate(t, [child()]);
  assert.ok(result.errors.some(e => e.path === '/states/call/inputs/reviewer_feedback/from' && /not available/.test(e.message)));
});
function parallelProvenance() {
  const t = provenanceTemplate();
  const call = t.states.call;
  delete t.states.call;
  call.on.name_found.next = call.on.cannot_verify.next = 'done';
  t.states.seed.on.completed = 'work';
  t.states.work = {
    operator: 'parallel', branches: {
      child: { start_state: 'call', states: { call, done: { terminal: true } } },
      sibling: { start_state: 'done', states: { done: { terminal: true } } }
    }, on: { completed: 'read' }
  };
  return t;
}
test('parallel child omitted mapping preserves independently produced entry value', () => {
  assert.deepEqual(validateTemplate(parallelProvenance(), [child()]), { valid: true, errors: [] });
});
test('parallel join cannot retain an input invalidated in one branch', () => {
  const t = parallelProvenance();
  t.states.work.on.completed = 'review';
  t.states.review = repeatAction('work');
  assertUnavailable(t);
  // A sibling's fresh write supplies a value, unlike an unchanged input.
  t.states.work.branches.sibling = {
    start_state: 'write', states: { write: valueWriter('done'), done: { terminal: true } }
  };
  assert.deepEqual(validateTemplate(t, [child()]), { valid: true, errors: [] });
});
test('retiring an inherited child result cannot invalidate an independent sibling rewrite', () => {
  const t = parallelProvenance();
  t.states.work.on.completed = 'review';
  t.states.review = repeatAction('work');
  const { sibling } = t.states.work.branches;
  sibling.start_state = 'inspect';
  sibling.states.inspect = repeatAction('write');
  sibling.states.inspect.on.finish = 'write';
  sibling.states.write = valueWriter('done');
  assertUnavailable(t);
  // Move the independent write before the read, leaving the same joined result.
  sibling.start_state = 'write';
  sibling.states.write.on.completed = 'inspect';
  sibling.states.inspect.on = { again: 'done', finish: 'done' };
  assert.deepEqual(validateTemplate(t, [child()]), { valid: true, errors: [] });
});
test('retiring a fresh write can strand an active sibling even when every join has a value', () => {
  const t = parallelProvenance();
  const { child: research, sibling } = t.states.work.branches;
  sibling.start_state = 'review';
  sibling.states.review = repeatAction('done');
  sibling.states.review.on.finish = 'done';
  const check = () => validateTemplate(t, [child()]);
  assert.deepEqual(check(), { valid: true, errors: [] });
  research.states.call.on.name_found.next = 'again';
  research.states.again = repeatAction('call');
  research.states.again.on.finish = 'done';
  // Even if a later write guarantees the join, the sibling can open mid-retry.
  research.states.call.on.cannot_verify.next = 'restore';
  research.states.restore = valueWriter('done');
  const path = '/states/work/branches/sibling/states/review/form/fields/0/from';
  for (const reverse of [false, true]) {
    if (reverse) t.states.work.branches = { sibling, child: research };
    assert.ok(check().errors.some(e => e.path === path && /not available/.test(e.message)));
  }
  sibling.states.review.form.fields[0].from = 'input.client_ref';
  assert.deepEqual(check(), { valid: true, errors: [] });
});
test('a sibling snapshot cannot guarantee a join read after local child overwrite and retirement', () => {
  const t = parallelProvenance();
  const branches = t.states.work.branches;
  const snapshot = repeatAction('done');
  snapshot.form.fields[0].from = 'data.source';
  snapshot.form.actions = [{ label: 'Keep', emit: 'keep', snapshot: { value: 'data.value' } }];
  snapshot.on = { keep: 'done' };
  t.states.seed.outputs.value.save_to = 'data.source';
  branches.sibling = { start_state: 'keep', states: { keep: snapshot, done: { terminal: true } } };
  // A single child visit cannot retire a result created during this branch.
  assert.deepEqual(validateTemplate(t, [child()]), { valid: true, errors: [] });
  const local = branches.child.states;
  local.call.on.name_found.next = 'again';
  local.again = repeatAction('call');
  local.again.on.finish = 'done';
  // Snapshot last: present. Snapshot first, then child writes, retries and
  // omits the key: absent. One unsafe order is enough to reject the read.
  assertUnavailable(t);
  t.states.work.branches = { sibling: branches.sibling, child: branches.child };
  assertUnavailable(t);
});
test('independent parallel branch producers remain valid on a later child visit', () => {
  const t = parallelProvenance();
  t.states.work.branches.sibling = {
    start_state: 'write', states: { write: valueWriter('done'), done: { terminal: true } }
  };
  t.states.work.on.completed = 'later';
  t.states.later = structuredClone(t.states.work.branches.child.states.call);
  t.states.later.on.name_found.next = t.states.later.on.cannot_verify.next = 'read';
  t.states.later.inputs.reviewer_feedback = { from: 'data.value' };
  assert.deepEqual(validateTemplate(t, [child()]), { valid: true, errors: [] });
});
test('workflow and decision in branch; branch-local loops and plain terminals', () => {
  const p = parent();
  const branch = { start_state: p.start_state, loops: p.loops, states: p.states };
  branch.states.accept = { terminal: true };
  branch.states.refer = { terminal: true };
  const t = { id: 'parallel', version: 1, start_inputs: p.start_inputs, start_state: 'work', states: {
    work: { operator: 'parallel', branches: { research: branch }, on: { completed: 'done' } }, done: { terminal: true }
  } };
  assert.deepEqual(validateTemplate(t, [child()]), { valid: true, errors: [] });
  branch.states.review.on.approved = 'done';
  assert.equal(validateTemplate(t, [child()]).valid, false);
});
