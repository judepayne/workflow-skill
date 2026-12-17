// Fixture integrity checks, not a runtime, authorization service or transition handler.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync, mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import Ajv from 'ajv/dist/2020.js';
import formats from 'ajv-formats';

const assets = new URL('../assets/', import.meta.url);
const load = name => JSON.parse(readFileSync(new URL(name, assets), 'utf8'));
const primary = load('conformance-cases.json');
const supplemental = load('revision-conformance-cases.json');
const suite = {
  fixtures: { ...primary.fixtures, ...supplemental.fixtures },
  ...Object.fromEntries(['validation', 'transitions', 'skill_resolution', 'dispatch_checks', 'boundaries'].map(key => [key, [...primary[key], ...supplemental[key]]]))
};
const ajv = new Ajv({ ownProperties: true, allErrors: true, allowUnionTypes: true });
formats(ajv);
const schemas = Object.fromEntries(['instance', 'template'].map(kind => [kind, ajv.compile(load(`${kind}.schema.json`))]));
const clone = structuredClone;
function patched(before, ops = []) {
  const after = clone(before);
  for (const { op, path, value } of ops) {
    assert.match(path, /^\//);
    const keys = path.slice(1).split('/').map(k => k.replaceAll('~1', '/').replaceAll('~0', '~'));
    const key = keys.pop();
    const parent = keys.reduce((o, k) => { assert.ok(Object.hasOwn(o, k), path); return o[k]; }, after);
    if (op !== 'add') assert.ok(Object.hasOwn(parent, key), path);
    if (op === 'remove') Array.isArray(parent) ? parent.splice(Number(key), 1) : delete parent[key];
    else if (op === 'add' && Array.isArray(parent)) parent.splice(key === '-' ? parent.length : Number(key), 0, clone(value));
    else { assert.ok(op === 'add' || op === 'replace'); parent[key] = clone(value); }
  }
  return after;
}
const fixture = (kind, c) => patched(load(suite.fixtures[c[kind]]), c[`${kind}_patch`]);
function structure(kind, value) {
  assert.ok(schemas[kind](value), JSON.stringify(schemas[kind].errors));
}
function runTemplate(template, child) {
  const dir = mkdtempSync(join(tmpdir(), 'workflow-fixtures-'));
  try {
    const file = join(dir, 'template.json');
    writeFileSync(file, JSON.stringify(template));
    const args = [file];
    if (child) { const cf = join(dir, 'child.json'); writeFileSync(cf, JSON.stringify(child)); args.push('--child', cf); }
    return spawnSync(process.execPath, [fileURLToPath(new URL('../scripts/validate-template.mjs', import.meta.url)), ...args], { encoding: 'utf8', cwd: tmpdir() });
  } finally { rmSync(dir, { recursive: true, force: true }); }
}
function snapshot(instance, template) {
  structure('instance', instance);
  assert.ok(template, 'exact pinned template required');
  assert.equal(instance.revision, instance.history.length);
  assert.equal(instance.template.id, template.id);
  assert.equal(instance.template.version, template.version);
  const state = template.states[instance.current_state];
  assert.ok(state);
  const scopes = [[instance, template]];
  if (state.operator === 'parallel') {
    assert.ok(instance.parallel_visit);
    assert.deepEqual(Object.keys(instance.branches).sort(), Object.keys(state.branches).sort());
    for (const [key, b] of Object.entries(instance.branches)) {
      assert.ok(b.attempt <= instance.revision);
      assert.ok(state.branches[key].states[b.current_state]);
      scopes.push([b, state.branches[key]]);
    }
    assert.ok(Object.entries(instance.branches).some(([k, b]) => !state.branches[k].states[b.current_state].terminal), 'must already join all-success branches');
  } else { assert.equal(instance.branches, undefined); assert.equal(instance.parallel_visit, undefined); }
  for (const [scope, graph] of scopes) {
    assert.deepEqual(Object.keys(scope.loops).sort(), Object.keys(graph.loops ?? {}).sort());
    for (const [k, l] of Object.entries(scope.loops)) assert.ok(l.retries_used <= graph.loops[k].max_retries);
    for (const [visit, c] of Object.entries(scope.child_calls)) {
      assert.equal(c.visit, visit);
      const step = graph.states[c.state];
      assert.ok(step, `unknown child call state: ${c.state}`);
      assert.equal(step.operator, 'workflow');
      assert.deepEqual(step.template, c.template);
      if (['dispatched', 'completed', 'accepted'].includes(c.status)) assert.ok(c.child);
      if (['completed', 'accepted'].includes(c.status)) {
        assert.equal(c.result.child, c.child); assert.equal(c.result.visit, visit);
        assert.deepEqual(c.result.template, c.template);
      }
    }
    for (const [step, result] of Object.entries(scope.current_results)) {
      const c = scope.child_calls[result.visit];
      assert.equal(c.state, step); assert.equal(c.status, 'accepted'); assert.deepEqual(c.result, result);
    }
  }
  const counters = new Map();
  const positions = new Map();
  const accepted = new Map();
  const decisions = new Set();
  for (const h of instance.history) {
    const graph = h.branch
      ? Object.values(template.states).find(s => s.branches?.[h.branch])?.branches[h.branch]
      : template;
    assert.ok(graph, `unknown history branch: ${h.branch}`);
    const state = h.from === undefined ? undefined : graph.states[h.from];
    if (h.from !== undefined) {
      assert.ok(state, `unknown history state: ${h.from}`);
      assert.equal(h.from, positions.get(graph) ?? graph.start_state, 'history must follow the pinned graph');
    }
    for (const key of ['to', 'next']) if (h[key] !== undefined) assert.ok(graph.states[h[key]], `unknown history ${key}`);
    if (!counters.has(graph)) counters.set(graph, Object.fromEntries(Object.keys(graph.loops ?? {}).map(k => [k, { cycle: 1, retries_used: 0 }])));
    const counts = counters.get(graph);
    const scope = h.branch ? instance.branches?.[h.branch] : instance;
    const resultKey = visit => `${h.branch ?? ''}:${visit}`;
    if (h.event === 'child_result_accepted') {
      assert.equal(state.operator, 'workflow');
      assert.deepEqual(h.template, state.template);
      assert.ok(state.on[h.outcome], 'unknown historical child outcome');
      const result = Object.fromEntries(['visit', 'child', 'template', 'outcome', 'values'].map(k => [k, h[k]]));
      accepted.set(resultKey(h.visit), { state: h.from, result });
      if (scope) {
        const call = scope.child_calls[h.visit];
        assert.ok(call, 'historical child must remain in ledger');
        assert.equal(call.state, h.from);
        assert.equal(call.status, 'accepted');
        assert.deepEqual(call.result, result);
        // The bound retry input is evaluated before the inline route changes the counter.
        for (const [key, binding] of Object.entries(state.inputs)) {
          const match = /^loop\.([^.]+)\.retries_used$/.exec(binding.from);
          if (match) assert.equal(call.input[key], counts[match[1]].retries_used);
        }
      }
    }
    if (h.event === 'route_selected' || h.selected_route) {
      let routes;
      if (h.event === 'route_selected') {
        assert.equal(state.operator, 'decision');
        const visit = JSON.stringify([h.parallel_visit, h.branch, h.visit]);
        assert.ok(!decisions.has(visit), 'decision visit already consumed');
        decisions.add(visit);
        assert.deepEqual(h.template, instance.template);
        routes = state.routes;
      } else if (state.operator === 'agent') {
        assert.equal(h.event, 'completed');
        routes = state.on.completed.routes;
      } else {
        assert.equal(h.event, 'child_result_accepted');
        routes = state.on[h.outcome].routes;
      }
      assert.ok(routes, 'history routes must belong to the pinned graph');
      const producer = accepted.get(resultKey(h.result_visit));
      if (state.operator !== 'agent') assert.ok(producer, 'route must refer to an accepted producing visit');
      assert.ok(h.tested?.length > 0, 'missing guard evidence');
      h.tested.forEach((t, i) => {
        assert.equal(t.index, i);
        assert.deepEqual(t.when, routes[i].when);
        if (t.when.field && producer) {
          const saves = graph.states[producer.state].on[producer.result.outcome].save ?? {};
          const field = Object.keys(saves).find(k => saves[k] === t.when.field);
          if (field) assert.deepEqual(t.value, producer.result.values[field], 'guard evidence must match the producing child');
        }
        if (t.when.exhausted) assert.equal(t.value, counts[t.when.exhausted].retries_used >= graph.loops[t.when.exhausted].max_retries);
        const matched = t.when.exhausted ? t.value : t.when.eq === t.value;
        assert.equal(t.matched, matched);
      });
      const matched = h.tested.find(t => t.matched);
      if (matched) { assert.equal(h.selected_route.index, matched.index); assert.equal(h.tested.at(-1), matched); }
      else { assert.equal(h.selected_route.index, h.tested.length); assert.equal(routes[h.selected_route.index].otherwise, true); }
      const { index, ...selected } = h.selected_route;
      const { when, otherwise, ...route } = routes[index];
      assert.deepEqual(selected, route, 'selected route differs from pinned route');
      assert.ok(graph.states[selected.next], 'unknown historical route target');
      if (state.operator === 'decision') assert.equal(graph.states[producer.state].on[producer.result.outcome].next, h.from);
      else if (state.operator !== 'agent') assert.equal(h.result_visit, h.visit);
      assert.equal(h.loop, selected.retry);
      if (selected.retry) assert.ok(h.old_cycle !== undefined, 'retry requires counter evidence');
    }
    if (h.event === 'correct') {
      assert.equal(h.loop, state.on.correct.reset);
      assert.ok(h.old_cycle !== undefined, 'reset requires counter evidence');
    }
    if (h.old_cycle !== undefined) {
      const loop = graph.loops?.[h.loop];
      assert.ok(loop, `unknown historical loop: ${h.loop}`);
      for (const key of ['old_retries_used', 'new_retries_used']) {
        assert.ok(Number.isInteger(h[key]) && h[key] >= 0 && h[key] <= loop.max_retries, `${key} exceeds pinned loop budget`);
      }
      for (const key of ['old_cycle', 'new_cycle']) assert.ok(Number.isInteger(h[key]) && h[key] >= 1);
      assert.deepEqual({ cycle: h.old_cycle, retries_used: h.old_retries_used }, counts[h.loop], 'historical counters must connect');
      if (h.event === 'correct') {
        assert.equal(state.on.correct.reset, h.loop);
        assert.equal(h.new_cycle, h.old_cycle + 1);
        assert.equal(h.new_retries_used, 0);
      } else {
        assert.equal(h.selected_route.retry, h.loop);
        assert.equal(h.new_cycle, h.old_cycle);
        assert.equal(h.new_retries_used, h.old_retries_used + 1);
      }
      counts[h.loop] = { cycle: h.new_cycle, retries_used: h.new_retries_used };
    }
    if (state) {
      const edge = h.selected_route ?? state.on?.[h.event === 'child_result_accepted' ? h.outcome : h.event];
      if (edge) positions.set(graph, typeof edge === 'string' ? edge : edge.next);
      else if (h.event === 'parallel_entered') positions.set(graph, h.from);
    }
  }
  for (const [scope, graph] of scopes) {
    let position = positions.get(graph) ?? graph.start_state;
    const last = graph.states[position];
    if (last?.operator === 'parallel' && Object.values(last.branches).every(b => b.states[positions.get(b) ?? b.start_state]?.terminal)) {
      const edge = last.on.completed;
      position = typeof edge === 'string' ? edge : edge.next;
    }
    assert.equal(scope.current_state, position, 'current state must follow history');
    assert.deepEqual(scope.loops, counters.get(graph) ?? {}, 'current counters must match history');
    const branch = scope === instance ? '' : Object.keys(instance.branches).find(k => instance.branches[k] === scope);
    for (const call of Object.values(scope.child_calls).filter(c => c.status === 'accepted')) {
      assert.deepEqual(accepted.get(`${branch}:${call.visit}`), { state: call.state, result: call.result }, 'accepted ledger entry requires historical evidence');
    }
    if (graph.states[scope.current_state].operator === 'workflow') {
      assert.equal(scope.child_calls[scope.visit]?.state, scope.current_state, 'current workflow visit requires its durable child call');
      assert.equal(scope.current_results[scope.current_state], undefined, 're-entry must retire the previous current result');
      for (const p of Object.values(instance.data_provenance)) {
        const owner = branch ? `${instance.current_state}.${branch}.${scope.current_state}` : scope.current_state;
        assert.notEqual(p.step, owner, 're-entry must retire data still owned by the previous visit');
      }
    }
    for (const call of Object.values(scope.child_calls).filter(c => c.status !== 'accepted')) {
      for (const [key, binding] of Object.entries(graph.states[call.state].inputs)) {
        const match = /^loop\.([^.]+)\.retries_used$/.exec(binding.from);
        if (match) assert.equal(call.input[key], scope.loops[match[1]].retries_used);
      }
    }
    for (const p of Object.values(scope.data_provenance ?? {})) {
      const [state, branch, step] = p.step.split('.');
      assert.ok(step ? graph.states[state]?.branches?.[branch]?.states[step] : graph.states[state], 'unknown provenance state');
    }
  }
}

test('unknown structural fields are rejected at root and nested boundaries', () => {
  for (const [kind, file, paths] of [
    ['template', 'review-client-name.template.json', [[], ['states', 'research_name'], ['states', 'review', 'form']]],
    ['instance', 'review-client-name.instance.json', [[], ['template'], ['history', 0]]]
  ]) {
    for (const path of paths) {
      const document = load(file);
      const target = path.reduce((value, key) => value[key], document);
      target.unexpected = true;
      assert.equal(schemas[kind](document), false, `${kind}: ${path.join('/')}`);
      assert.ok(schemas[kind].errors.some(e => e.keyword === 'additionalProperties'));
    }
  }
});
test('bundled parent and child examples expose the same pinned contract', () => {
  const child = load('research-client-name.template.json');
  const parent = load('review-client-name.template.json');
  const call = parent.states[parent.start_state];
  assert.deepEqual(call.template, { id: child.id, version: child.version });
  assert.deepEqual(Object.keys(call.on).sort(), Object.keys(child.outcomes).sort());
});
test('fixture aliases resolve and case documents satisfy their pinned examples', () => {
  for (const file of Object.values(suite.fixtures)) load(file);
  const templates = Object.values(suite.fixtures).filter(f => f.endsWith('.template.json')).map(load);
  for (const file of Object.values(suite.fixtures).filter(f => f.endsWith('.instance.json'))) {
    const c = load(file);
    snapshot(c, templates.find(t => t.id === c.template.id && t.version === c.template.version));
  }
});
// Exercise the fixture consistency checker, not a host's native validator.
for (const [id, reason] of [
  ['history-reused-decision-visit', /decision visit already consumed/],
  ['history-missing-tested-guard', /missing guard evidence/],
  ['history-wrong-route-destination', /selected route differs from pinned route/],
  ['history-unearned-retry-reset', /current counters must match history/]
]) {
  test(`history contradiction: ${id}`, () => {
    const c = suite.validation.find(v => v.id === id);
    const base = load(suite.fixtures[c.instance]);
    const template = fixture('template', c);
    snapshot(base, template);
    const mutated = fixture('instance', c);
    assert.equal(c.instance_patch.length, 1);
    assert.equal(c.instance_patch[0].path, c.expected.path);
    for (const doc of [mutated, JSON.parse(JSON.stringify(mutated))]) {
      const original = clone(doc);
      structure('instance', doc);
      assert.throws(() => snapshot(doc, template), reason);
      assert.deepEqual(doc, original);
    }
  });
}
for (const c of suite.validation) {
  test(`validation fixture: ${c.id}`, () => {
    const kind = c.operation === 'validate_instance' ? 'instance' : 'template';
    const doc = fixture(kind, c);
    const valid = schemas[kind](doc);
    assert.equal(valid, c.layer === 'semantic' || c.expected.valid, JSON.stringify(schemas[kind].errors));
    if (kind === 'template') {
      const result = runTemplate(doc, c.child ? fixture('child', c) : undefined);
      assert.equal(result.status, c.expected.valid ? 0 : 1, result.stderr);
    }
    if (kind === 'instance' && c.expected.valid) snapshot(doc, fixture('template', c));
    // Semantic instance negatives require an independent native validator; do not pretend to execute one here.
  });
}
for (const c of suite.transitions) {
  test(`expected snapshot integrity: ${c.id}`, () => {
    const template = fixture('template', c);
    let before = fixture('instance', c);
    snapshot(before, template);
    for (const step of c.steps) {
      snapshot(before, template);
      assert.ok(step.operation && step.context && step.request && step.expected);
      const e = step.expected;
      if (e.unchanged) {
        assert.ok(e.error);
        assert.equal(e.instance, undefined);
        snapshot(before, template); // The actual after document is the unchanged before, not a synthetic expected snapshot.
        continue;
      }
      assert.ok(e.instance, 'complete expected snapshot required');
      const after = e.instance;
      snapshot(after, template);
      for (const key of ['_id', 'input', 'template']) assert.deepEqual(after[key], before[key]);
      for (const [step, pin] of Object.entries(before.skill_pins)) assert.equal(after.skill_pins[step], pin, 'selected releases must survive');
      assert.deepEqual(after.history.slice(0, before.history.length), before.history, 'evidence must survive');
      assert.equal(after.revision - before.revision, after.history.length - before.history.length);
      if (step.operation === 'recover_child_start') {
        assert.equal(after.revision, before.revision);
        assert.deepEqual(after.loops, before.loops);
        assert.equal(e.effects.new_children, 0);
        assert.equal(after.child_calls.V4.operation, before.child_calls.V4.operation);
      }
      for (const h of after.history.slice(before.history.length)) {
        if (h.old_cycle !== undefined) {
          const loop = after.loops[h.loop];
          assert.equal(loop.cycle, h.new_cycle); assert.equal(loop.retries_used, h.new_retries_used);
          if (h.event === 'correct') { assert.equal(h.new_cycle, h.old_cycle + 1); assert.equal(h.new_retries_used, 0); }
          else { assert.equal(h.new_cycle, h.old_cycle); assert.equal(h.new_retries_used, h.old_retries_used + 1); }
        }
        if (h.actor) { assert.ok(h.reviewed && h.submitted); assert.equal(h.actor, step.context.actor); }
      }
      if (step.operation === 'accept_agent') {
        const state = template.states[before.current_state];
        if (state?.operator === 'agent') {
          for (const [key, output] of Object.entries(state.outputs)) {
            const dataKey = output.save_to.slice('data.'.length);
            assert.deepEqual(after.data[dataKey], step.request.outputs[key]);
            assert.deepEqual(after.data_provenance[dataKey], { step: before.current_state, visit: before.visit });
          }
          const evidence = after.history.at(-1);
          assert.equal(evidence.agent_run, step.context.agent_run);
          assert.equal(evidence.resolved_skill_version, before.skill_pins[before.current_state]);
          for (const t of evidence.tested ?? []) assert.deepEqual(t.value, after.data[t.when.field.slice('data.'.length)]);
        }
      }
      if (step.request.branch && after.branches) {
        for (const [key, value] of Object.entries(before.branches)) if (key !== step.request.branch) assert.deepEqual(after.branches[key], value);
      }
      before = clone(after);
    }
  });
}
test('variant pins identify one immutable graph and every bundled template passes the CLI', () => {
  const published = new Map();
  for (const file of Object.values(suite.fixtures).filter(f => f.endsWith('.template.json'))) {
    const template = load(file);
    const pin = `${template.id}@${template.version}`;
    if (published.has(pin)) assert.deepEqual(template, published.get(pin), 'one pin cannot identify different graphs or budgets');
    published.set(pin, template);
    structure('template', template);
    const result = runTemplate(template, load(suite.fixtures.child));
    assert.equal(result.status, 0, `${file}: ${result.stderr}`);
  }
  for (const c of suite.transitions.filter(c => c.template_patch?.length)) assert.notEqual(fixture('template', c).id, load(suite.fixtures[c.template]).id, 'a different published graph requires its own pin');
});
test('history regressions are rejected in actual before and after documents for every guard variant', () => {
  for (const c of suite.transitions.filter(c => /^(inline-)?guard-/.test(c.id))) {
    const template = fixture('template', c);
    for (const document of [fixture('instance', c), c.steps[0].expected.instance]) {
      const corrupt = mutate => { const bad = clone(document); mutate(bad); return bad; };
      const route = d => d.history.find(h => h.selected_route);
      assert.throws(() => snapshot(corrupt(d => { route(d).from = 'missing_state'; }), template), /unknown history state/);
      assert.throws(() => snapshot(corrupt(d => { route(d).selected_route.next = 'missing_target'; }), template));
      assert.throws(() => snapshot(corrupt(d => { route(d).tested[0].when.eq = 'different_guard'; }), template));
      assert.throws(() => snapshot(corrupt(d => { route(d).result_visit = 'missing_visit'; }), template), /producing visit/);
      assert.throws(() => snapshot(corrupt(d => { d.history.find(h => h.event === 'child_result_accepted').template.version++; }), template));
      for (const key of ['old_retries_used', 'new_retries_used']) {
        const bad = corrupt(d => { d.history.find(h => h.old_cycle !== undefined)[key] = template.loops.research.max_retries + 1; });
        assert.throws(() => snapshot(bad, template), new RegExp(`${key} exceeds pinned loop budget`));
      }
      assert.throws(() => snapshot(corrupt(d => { d.template.id = 'wrong_pin'; }), template));
      assert.throws(() => snapshot(corrupt(d => { d.current_state = 'accept'; }), template), /current state must follow history/);
    }
  }
});
test('unchanged-case before documents and borrowed named histories cannot bypass exact-graph checks', () => {
  for (const c of suite.transitions.filter(c => c.steps.some(s => s.expected.unchanged))) {
    const before = fixture('instance', c);
    const template = fixture('template', c);
    snapshot(before, template);
    const bad = clone(before);
    bad.history.find(h => h.from).from = 'missing_state';
    assert.throws(() => snapshot(bad, template), /unknown history state/);
  }
  const inline = suite.transitions.find(c => c.id === 'inline-guard-unofficial-0-max-2');
  const borrowed = fixture('instance', inline);
  borrowed.history = load(suite.fixtures.pending).history;
  borrowed.revision = borrowed.history.length;
  assert.throws(() => snapshot(borrowed, fixture('template', inline)));
});
test('inline and decision vectors agree on routes, counter changes and current values', () => {
  for (const c of suite.transitions.filter(c => c.id.startsWith('guard-'))) {
    const inline = suite.transitions.find(x => x.id === `inline-${c.id}`);
    assert.ok(inline);
    const named = c.steps[0].expected.instance;
    const direct = inline.steps[0].expected.instance;
    for (const key of ['current_state', 'loops', 'data', 'current_results', 'data_provenance']) assert.deepEqual(direct[key], named[key]);
    for (const key of ['tested', 'selected_route']) assert.deepEqual(direct.history.at(-1)[key], named.history.at(-1)[key]);
  }
});
test('reset retains earlier evidence but requires a different producing visit even for identical names', () => {
  const old = load(suite.fixtures.review);
  const reset = load(suite.fixtures.reset);
  const fresh = load(suite.fixtures.fresh);
  assert.equal(reset.data.proposed_name, undefined);
  assert.equal(reset.current_results.research_name, undefined);
  assert.deepEqual(reset.child_calls.V3.result, old.current_results.research_name);
  assert.equal(fresh.data.proposed_name, old.data.proposed_name);
  assert.notEqual(fresh.current_results.research_name.visit, old.current_results.research_name.visit);
  assert.deepEqual(fresh.history.slice(0, old.history.length), old.history);
  const failure = suite.transitions.find(c => c.id === 'cannot-verify-no-old-name').steps[0].expected.instance;
  assert.equal(failure.data.proposed_name, undefined);
  assert.equal(failure.current_results.research_name.outcome, 'cannot_verify');
});
test('revision example preserves v1 and requires fresh review even for an unchanged correction', () => {
  const old = load('client-name.template.json');
  const revised = load('client-name-correction.template.json');
  assert.equal(revised.id, old.id);
  assert.equal(revised.version, 2);
  assert.deepEqual(revised.states.gather_name, old.states.gather_name);
  assert.equal(old.states.awaiting_validation.on.rejected, 'gather_name');
  assert.equal(revised.states.awaiting_validation.on.rejected, 'correct_name');
  const sequence = supplemental.transitions.find(c => c.id === 'correction-reject-repeat-fresh-approve');
  const reviews = sequence.steps.filter(s => s.operation === 'accept_agent' && s.expected.instance).map(s => s.expected.instance);
  assert.equal(reviews.length, 2);
  assert.deepEqual(revised.states.awaiting_validation.form, old.states.awaiting_validation.form);
  assert.equal(reviews[0].data.proposed_name, 'ABL Partners LLC');
  assert.equal(reviews[0].data.proposed_name, reviews[1].data.proposed_name);
  for (const review of reviews) {
    const completion = review.history.at(-1);
    assert.deepEqual(completion.template, review.template);
    assert.equal(completion.result_visit, review.data_provenance.correction_supported.visit);
    assert.equal(completion.tested[0].value, review.data.correction_supported);
    assert.equal(review.current_state, 'awaiting_validation');
  }
  assert.notEqual(reviews[0].visit, reviews[1].visit);
  assert.ok(reviews[1].revision > reviews[0].revision);
  assert.equal(reviews[1].skill_pins.correct_name, '2.0.1');
  const reentry = sequence.steps.filter(s => s.operation === 'submit_review' && s.expected.instance?.current_state === 'correct_name').at(-1).expected.instance;
  assert.equal(reentry.data.proposed_name, 'ABL Partners LLC', 'use the last reviewed proposal as input');
  assert.equal(reentry.history.find(h => h.event === 'rejected').reviewed.proposed_name, 'ABL Partners');
  assert.equal(reentry.history.at(-1).reviewed.proposed_name, reentry.data.proposed_name);
  assert.notEqual(reentry.visit, reentry.data_provenance.proposed_name.visit);
  const publication = supplemental.boundaries.find(c => c.id === 'publication-does-not-migrate-v1');
  assert.deepEqual(publication.context.active_case, publication.expected.active_case);
  assert.deepEqual(publication.expected.immutable_base, old);
});
test('retry re-entry retires V4 but preserves attributable evidence in both route forms', () => {
  for (const id of ['guard-unofficial-0-max-2', 'inline-guard-unofficial-0-max-2']) {
    const c = suite.transitions.find(c => c.id === id);
    const after = c.steps[0].expected.instance;
    const template = fixture('template', c);
    assert.equal(after.visit, 'V5');
    assert.equal(after.child_calls.V5.status, 'intended');
    assert.equal(after.child_calls.V4.status, 'accepted');
    assert.equal(after.child_calls.V4.result.visit, 'V4');
    assert.ok(after.history.some(h => h.visit === 'V4' && h.event === 'child_result_accepted'));
    assert.deepEqual(after.current_results, {});
    assert.deepEqual(after.data, { feedback: 'Check the company identifier' });
    const bad = clone(after);
    bad.current_results.research_name = clone(after.child_calls.V4.result);
    assert.throws(() => snapshot(bad, template), /re-entry must retire/);
  }
});
test('a fresh child result replaces only the pending visit after stale delivery is refused', () => {
  for (const kind of ['named', 'inline']) {
    const seq = supplemental.transitions.find(c => c.id === `${kind}-retry-stale-then-fresh`);
    const pending = fixture('instance', seq);
    const [old, fresh, duplicate] = seq.steps;
    assert.equal(old.request.visit, 'V4');
    assert.equal(old.expected.unchanged, true);
    assert.deepEqual(pending.current_results, {});
    const after = fresh.expected.instance;
    assert.deepEqual(after.child_calls.V4, pending.child_calls.V4);
    assert.deepEqual(after.current_results.research_name, after.child_calls.V5.result);
    assert.equal(after.current_results.research_name.visit, fresh.request.visit);
    assert.deepEqual(after.data_provenance.feedback, pending.data_provenance.feedback);
    assert.deepEqual(duplicate.request, fresh.request);
    assert.equal(duplicate.expected.unchanged, true);
  }
});
test('date-time assertion rejects malformed and impossible dates at every timestamp boundary', () => {
  for (const value of ['not-a-date', '2026-02-30T09:00:00Z', '2026-03-02T25:00:00Z', '2026-03-02T09:00:00']) {
    for (const key of ['due_at', 'remind_at', 'history']) {
      const doc = load('client-name.instance.json');
      if (key === 'history') doc.history[0].at = value;
      else doc[key] = value;
      assert.equal(schemas.instance(doc), false, `${key}: ${value}`);
      assert.ok(schemas.instance.errors.some(e => e.keyword === 'format'));
    }
  }
});
test('boundary vectors specify observable results and unique IDs', () => {
  for (const [alias, file] of Object.entries(supplemental.fixtures)) {
    if (Object.hasOwn(primary.fixtures, alias)) assert.equal(file, primary.fixtures[alias], 'supplemental aliases must not reinterpret primary vectors');
  }
  const ids = [...suite.validation, ...suite.transitions, ...suite.skill_resolution, ...suite.dispatch_checks, ...suite.boundaries].map(c => c.id);
  assert.equal(ids.length, new Set(ids).size);
  for (const c of suite.boundaries) { assert.ok(c.operation && c.context); assert.ok(Object.keys(c.expected).length); }
  const preview = suite.boundaries.find(c => c.id === 'preview-no-effects');
  assert.ok(Object.values(preview.expected.effects).every(n => n === 0));
});
