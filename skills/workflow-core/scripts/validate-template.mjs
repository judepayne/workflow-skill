#!/usr/bin/env node
// Reference only: offline checks, no host operations.
import { pathToFileURL } from 'node:url';
// Offline document validation only: supplied children are the exact published documents.
import { readFile } from 'node:fs/promises';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';

const own = (o, k) => Object.hasOwn(o, k);
const ptr = (p, k) => `${p}/${String(k).replaceAll('~', '~0').replaceAll('/', '~1')}`;
const schema = JSON.parse(await readFile(new URL('../assets/template.schema.json', import.meta.url), 'utf8'));
const ajv = new Ajv2020({ allErrors: true, ownProperties: true, allowUnionTypes: true });
addFormats(ajv);
const structural = ajv.compile(schema);
const schemaErrors = () => structural.errors.map(e => ({ path: (e.keyword === 'required' ? ptr(e.instancePath, e.params.missingProperty) : e.keyword === 'additionalProperties' ? ptr(e.instancePath, e.params.additionalProperty) : e.instancePath) || '/', message: e.message }));
const actionTargets = action => [
  ...Object.values(action.save ?? {}), ...Object.values(action.snapshot ?? {})
];
const routes = t => typeof t === 'string' ? [{ next: t }] : t.routes ?? [t];
const compatible = (source, target) => source === target || source === 'integer' && target === 'number';
const literalType = v => typeof v === 'number' && Number.isInteger(v) ? 'integer' : typeof v;

export function validateTemplate(template, children = []) {
  return validate(template, children, false);
}

function validate(template, children, called) {
  if (!structural(template)) return { valid: false, errors: schemaErrors() };
  const errors = [];
  const report = (path, message) => errors.push({ path: path || '/', message });
  if (template.start_event) {
    const { inputs } = template.start_event;
    for (const key of Object.keys(inputs)) if (!own(template.start_inputs, key)) report(ptr('/start_event/inputs', key), 'unknown event start input');
    for (const [key, input] of Object.entries(template.start_inputs)) {
      if (input.required && !own(inputs, key)) report('/start_event/inputs', `missing required event start input ${key}`);
    }
  }
  const writers = new Map();
  const scopes = [];
  const write = (binding, type, path) => {
    if (writers.has(binding) && writers.get(binding) !== type) report(path, `conflicting types for ${binding}`);
    writers.set(binding, type);
  };
  if (called && !template.outcomes) report('/outcomes', 'called template must declare outcomes');
  function collect(graph, path, branch = false) {
    const record = { graph, path, branch, edges: [], calls: new Map() };
    scopes.push(record);
    for (const [name, state] of Object.entries(graph.states)) {
      const here = ptr(ptr(path, 'states'), name);
      const targets = new Set();
      for (const [key, out] of Object.entries(state.outputs ?? {})) {
        const at = ptr(ptr(here, 'outputs'), key);
        if (state.operator !== 'agent' && targets.has(out.save_to)) report(at, 'duplicate external output target');
        targets.add(out.save_to);
        write(out.save_to, out.type, at);
      }
      if (state.operator === 'person') for (const action of state.form.actions) for (const binding of actionTargets(action)) write(binding, 'string', here);
      if (state.operator === 'parallel') for (const [key, sub] of Object.entries(state.branches)) collect(sub, ptr(ptr(here, 'branches'), key), true);
      if (state.operator === 'workflow') {
        if (called) report(here, 'a called template may not itself call another child');
        if (state.template.id === template.id) report(ptr(here, 'template'), 'self-calls are forbidden');
        const matches = children.filter(c => c?.id === state.template.id && c?.version === state.template.version);
        if (matches.length !== 1) { report(ptr(here, 'template'), 'exact published child pin unavailable or ambiguous in supplied documents'); continue; }
        const child = matches[0];
        const result = validate(child, [], true);
        for (const e of result.errors) report(ptr(here, 'template'), `invalid child ${child.id}: ${e.path}: ${e.message}`);
        if (!result.valid) continue;
        record.calls.set(name, child);
        for (const outcome of Object.keys(child.outcomes)) if (!own(state.on, outcome)) report(ptr(here, 'on'), `missing child outcome ${outcome}`);
        for (const [outcome, transition] of Object.entries(state.on)) {
          if (!own(child.outcomes, outcome)) { report(ptr(ptr(here, 'on'), outcome), 'unknown child outcome'); continue; }
          for (const [field, binding] of Object.entries(transition.save ?? {})) {
            if (!own(child.outcomes[outcome], field)) report(ptr(ptr(here, 'on'), outcome), `field ${field} absent from this outcome`);
            else write(binding, child.outcomes[outcome][field], ptr(ptr(here, 'on'), outcome));
          }
        }
      }
    }
  }
  collect(template, '');
  const assignments = new Map();
  // Track possible CURRENT producers, including absence (null), for each path.
  // Overwrites retire the old producer; invalidation must never restore it.
  const empty = () => new Map([...writers.keys()].map(b => [b, new Set()]));
  const copy = values => new Map([...values].map(([b, owners]) => [b, new Set(owners)]));
  const merge = values => {
    const result = empty();
    for (const value of values) for (const [b, owners] of value) for (const owner of owners) result.get(b).add(owner);
    return result;
  };
  const producer = owner => owner?.inherited ? producer(owner.owner) : owner;
  // Unlike retiring an inherited value on branch entry, retiring a fresh
  // branch write may erase a sibling's earlier write in some commit orders.
  const retiredHere = Symbol('retired within this branch');
  const enter = (state, values, branch, retirements) => {
    const result = copy(values);
    if (['workflow', 'invoke', 'await'].includes(state?.operator)) for (const [binding, owners] of result) {
      for (const owner of owners) if (producer(owner) === state) {
        retirements?.get(binding).add(owner);
        owners.delete(owner);
        owners.add(branch && owner === state ? retiredHere : null);
      }
    }
    return result;
  };
  function definite(graph, initial, branch = false, retirements) {
    const names = Object.keys(graph.states);
    const localEdges = Object.entries(graph.states).flatMap(([from, state]) =>
      (state.routes ? [['routes', { routes: state.routes }]] : Object.entries(state.on ?? {})).flatMap(([event, transition]) =>
        routes(transition).map(route => ({ from, to: route.next, event, transition }))));
    const reachable = new Set([graph.start_state]);
    for (const name of reachable) for (const edge of localEdges) if (edge.from === name) reachable.add(edge.to);
    const incoming = new Map(names.map(n => [n, empty()]));
    const transfer = edge => {
      const state = graph.states[edge.from];
      const result = copy(incoming.get(edge.from) ?? empty());
      const save = b => { if (writers.has(b)) result.set(b, new Set([state])); };
      for (const out of Object.values(state.outputs ?? {})) save(out.save_to);
      if (state.operator === 'workflow') for (const b of Object.values(edge.transition.save ?? {})) save(b);
      if (state.operator === 'person') {
        const action = state.form.actions.find(a => a.emit === edge.event);
        for (const b of Object.values(action?.snapshot ?? {})) save(b);
        for (const [id, b] of Object.entries(action?.save ?? {})) {
          if (action.require?.includes(id)) save(b);
          else result.get(b).add(state); // Omission preserves every prior possibility.
        }
      }
      if (state.operator === 'parallel') {
        // Analyze effects against a tagged inherited value. An unchanged sibling
        // cannot resurrect a retired value. Fresh sibling writes can replace
        // inherited inputs but may themselves precede a local write and retirement.
        for (const [b, owners] of result) {
          const joined = new Set();
          for (const owner of owners) {
            const inherited = { inherited: true, owner };
            const entry = copy(incoming.get(edge.from));
            entry.set(b, new Set([inherited]));
            const exits = Object.values(state.branches).map(sub => definite(sub, entry, true).exit.get(b));
            for (const exit of exits) for (const value of exit) {
              if (value === retiredHere) joined.add(null);
              else if (value !== inherited && value !== null) joined.add(value);
            }
            if (exits.every(exit => exit.has(inherited))) joined.add(owner);
            if (exits.every(exit => exit.has(inherited) || exit.has(null)) && exits.some(exit => exit.has(null))) joined.add(null);
          }
          result.set(b, joined);
        }
      }
      return result;
    };
    let changed = true;
    while (changed) {
      changed = false;
      for (const name of names) {
        const predecessors = localEdges.filter(e => e.to === name && reachable.has(e.from)).map(transfer);
        if (name === graph.start_state) predecessors.push(initial);
        const next = enter(graph.states[name], merge(predecessors), branch, retirements);
        if ([...next].some(([b, owners]) => owners.size !== incoming.get(name).get(b).size || [...owners].some(owner => !incoming.get(name).get(b).has(owner)))) { incoming.set(name, next); changed = true; }
      }
    }
    // A sibling may be read mid-retry, before a later write repairs the join.
    // Track retirement separately from exit effects. A fresh write can overwrite
    // any sibling first; an inherited producer can only retire its own value.
    for (const name of names) if (graph.states[name].operator === 'parallel') {
      const entry = copy(incoming.get(name));
      for (const [b, owners] of entry) entry.set(b, new Set([...owners].map(owner => owner === null ? null : { inherited: true, owner })));
      const lanes = Object.values(graph.states[name].branches).map(sub => {
        const retired = empty();
        return { retired, reads: definite(sub, entry, true, retired).incoming };
      });
      for (const lane of lanes) for (const other of lanes) if (lane !== other) {
        for (const [b, owners] of other.retired) for (const owner of owners) {
          for (const reads of lane.reads.values()) if (!owner.inherited || reads.get(b).has(owner)) reads.get(b).add(null);
        }
      }
    }
    const terminals = names.filter(n => reachable.has(n) && graph.states[n].terminal).map(n => incoming.get(n));
    const exit = merge(terminals);
    const result = { incoming, transfer, exit };
    // Temporary join probes (including guard checks) must not replace final reads.
    if (!branch || retirements) assignments.set(graph, result);
    return result;
  }
  definite(template, new Map([...writers.keys()].map(b => [b, new Set([null])])));
  for (const { graph, path, branch, edges, calls } of scopes) {
    const statesPath = ptr(path, 'states');
    const names = Object.keys(graph.states);
    const loops = graph.loops ?? {};
    const bindingType = (binding, location) => {
      if (binding.startsWith('loop.')) {
        const name = binding.split('.')[1];
        if (!own(loops, name)) report(location, `unknown local loop ${name}`);
        return 'integer';
      }
      const [space, key] = binding.split('.');
      if (space === 'input') {
        if (!own(template.start_inputs, key)) report(location, `undeclared start input ${key}`);
        return template.start_inputs[key]?.type;
      }
      if (!writers.has(binding)) report(location, `no declared writer for ${binding}`);
      return writers.get(binding);
    };
    const read = (binding, expected, location) => {
      const type = bindingType(binding, location);
      if (type && expected && !compatible(type, expected)) report(location, `incompatible types: ${type} cannot supply ${expected}`);
    };
    if (!own(graph.states, graph.start_state)) report(ptr(path, 'start_state'), 'unknown local state');
    const entries = new Set();
    for (const [loop, declaration] of Object.entries(loops)) {
      const location = ptr(ptr(path, 'loops'), loop);
      if (!own(graph.states, declaration.entry)) report(location, 'unknown local loop entry');
      if (entries.has(declaration.entry)) report(location, 'loop entry states must be unique');
      entries.add(declaration.entry);
    }
    for (const [name, state] of Object.entries(graph.states)) {
      const here = ptr(statesPath, name);
      const transitions = state.routes ? [['routes', { routes: state.routes }]] : Object.entries(state.on ?? {});
      const human = state.operator === 'person';
      if (state.operator === 'await') {
        const at = ptr(here, 'subject');
        read(state.subject, 'string', at);
        if (state.subject.startsWith('input.') && !template.start_inputs[state.subject.slice(6)]?.required) report(at, 'wait subject requires a mandatory correlation value');
      }
      for (const [event, transition] of transitions) {
        const location = state.routes ? ptr(here, 'routes') : ptr(ptr(here, 'on'), event);
        const choice = routes(transition);
        if (typeof transition !== 'string' && transition.routes) {
          choice.forEach((route, i) => {
            if (i === choice.length - 1 ? route.otherwise !== true : !route.when) report(ptr(location, i), 'choice needs ordered when routes and exactly one final otherwise');
          });
        }
        choice.forEach((route, i) => {
          const at = choice.length > 1 ? ptr(location, i) : location;
          const edge = { from: name, to: route.next, human, route, at, event, transition, choice, index: i };
          edges.push(edge);
          if (!own(graph.states, route.next)) report(at, `unknown destination ${route.next} in this scope`);
          if (route.retry && route.reset) report(at, 'retry and reset cannot be combined');
          for (const annotation of ['retry', 'reset']) if (route[annotation]) {
            const loop = own(loops, route[annotation]) && loops[route[annotation]];
            if (!loop) report(at, 'unknown local loop');
            else if (route.next !== loop.entry) report(at, `${annotation} must target loop entry`);
          }
          if (route.reset && !human) report(at, 'reset requires an authorized human action');
          if (route.retry) {
            const exhausted = choice.slice(0, i).filter(r => r.when?.exhausted === route.retry);
            if (!transition.routes || i !== choice.length - 1 || !route.otherwise || !exhausted.length) report(at, 'retry must be final otherwise after an exhausted guard for the same loop');
          }
          if (route.when?.field) {
            const type = bindingType(route.when.field, at);
            if (type && !compatible(literalType(route.when.eq), type)) report(at, 'guard literal must match declared field type');
          }
          if (route.when?.exhausted && !own(loops, route.when.exhausted)) report(at, 'unknown local loop in exhausted guard');
        });
      }
      if (state.terminal) {
        if (branch || !template.outcomes) {
          if (state.outcome || state.returns) report(here, 'branch/non-callable terminal must be plain success');
        } else {
          if (!own(template.outcomes, state.outcome ?? '')) report(here, 'terminal must name a declared outcome');
          else {
            const contract = template.outcomes[state.outcome];
            if (Object.keys(contract).some(k => !own(state.returns ?? {}, k)) || Object.keys(state.returns ?? {}).some(k => !own(contract, k))) report(here, 'terminal returns must exactly match outcome fields');
            for (const [key, value] of Object.entries(state.returns ?? {})) read(value.from, contract[key], ptr(ptr(here, 'returns'), key));
          }
        }
      }
      for (const [key, input] of Object.entries(state.inputs ?? {})) {
        const location = ptr(ptr(here, 'inputs'), key);
        read(input.from, calls.get(name)?.start_inputs[key]?.type, location);
        if (state.operator === 'workflow' && calls.has(name)) {
          const declaration = calls.get(name).start_inputs[key];
          if (!own(calls.get(name).start_inputs, key)) report(location, 'unknown child input');
          if (declaration?.required && (input.optional || input.from.startsWith('input.') && !template.start_inputs[input.from.slice(6)]?.required)) report(location, 'optional binding cannot supply required child input');
        }
      }
      if (calls.has(name)) for (const [key, declaration] of Object.entries(calls.get(name).start_inputs)) if (declaration.required && !own(state.inputs, key)) report(ptr(here, 'inputs'), `missing required child input ${key}`);
      if (state.operator === 'agent') {
        const parts = state.skill_version.replace('+', '').split('-');
        if (parts.length === 2) {
          const a = parts[0].split('.').map(BigInt), b = parts[1].split('.').map(BigInt);
          const i = a.findIndex((n, j) => n !== b[j]);
          if (i !== -1 && a[i] > b[i]) report(ptr(here, 'skill_version'), 'range lower bound must not exceed upper bound');
        }
      }
      if (human) {
        const fields = new Map();
        for (const field of state.form.fields) {
          if (fields.has(field.id)) report(here, 'duplicate field id');
          fields.set(field.id, field);
          if (field.from) read(field.from, 'string', here);
        }
        const events = new Set();
        for (const [index, action] of state.form.actions.entries()) {
          const at = `${here}/form/actions/${index}`;
          const targets = actionTargets(action);
          if (new Set(targets).size !== targets.length) report(at, 'duplicate action write target');
          for (const [id, target] of Object.entries(action.snapshot ?? {})) {
            const field = fields.get(id);
            const location = ptr(`${at}/snapshot`, id);
            if (!field?.read_only || !field.from?.startsWith('data.')) {
              report(location, 'snapshot requires a read-only field bound to data');
            } else if (target === field.from) {
              report(location, 'snapshot must use a distinct destination');
            }
          }
          if (events.has(action.emit)) report(here, 'duplicate action emit');
          events.add(action.emit);
          if (!own(state.on, action.emit)) report(here, 'action emit needs exactly one matching on transition');
          for (const id of [...action.require ?? [], ...Object.keys(action.save ?? {})]) if (!fields.has(id) || fields.get(id).read_only) report(here, 'action must reference declared editable field');
        }
        for (const event of Object.keys(state.on)) if (!events.has(event)) report(here, 'transition must correspond to declared action emit');
      }
      if (state.deadline) {
        const minutes = value => {
          const m = /^P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?)?$/.exec(value);
          return m ? BigInt(m[1] ?? 0) * 1440n + BigInt(m[2] ?? 0) * 60n + BigInt(m[3] ?? 0) : 0n;
        };
        const after = minutes(state.deadline.after_entry);
        if (!after) report(ptr(here, 'deadline'), 'expected positive elapsed duration');
        if (state.deadline.remind_before) {
          const before = minutes(state.deadline.remind_before);
          if (!before || before >= after) report(ptr(here, 'deadline'), 'reminder must be positive and shorter than after_entry');
        }
      }
    }
    const reach = (start, allowed = () => true) => {
      const seen = new Set([start]);
      for (const current of seen) for (const edge of edges) if (edge.from === current && allowed(edge)) seen.add(edge.to);
      return seen;
    };
    const reachable = reach(graph.start_state);
    for (const name of names) if (![...reach(name)].some(n => graph.states[n]?.terminal)) report(ptr(statesPath, name), 'state has no path to a terminal in this scope');
    if (!branch && template.outcomes) for (const outcome of Object.keys(template.outcomes)) if (!names.some(n => reachable.has(n) && graph.states[n].terminal && graph.states[n].outcome === outcome)) report('/outcomes', `outcome ${outcome} needs a reachable terminal`);
    const visiting = new Set(), visited = new Set();
    const visit = name => {
      if (visiting.has(name)) { report(ptr(statesPath, name), 'unbounded automatic cycle'); return; }
      if (visited.has(name)) return;
      visiting.add(name);
      for (const edge of edges) if (edge.from === name && !edge.human && !edge.route.retry) visit(edge.to);
      visiting.delete(name); visited.add(name);
    };
    names.forEach(visit);
    for (const [loop, declaration] of Object.entries(loops)) {
      const automatic = reach(declaration.entry, e => !e.human);
      for (const edge of edges) {
        if (automatic.has(edge.from) && !edge.human && edge.to === declaration.entry && edge.route.retry !== loop) report(edge.at, `automatic return to loop ${loop} entry must carry retry`);
        if (edge.route.when?.exhausted === loop && reach(edge.to, e => !e.human).has(declaration.entry)) report(edge.at, 'exhaustion escape can return to loop entry without a human decision');
      }
    }
    const { incoming, transfer } = assignments.get(graph);
    const available = (binding, set, location) => {
      if (binding.startsWith('input.') && template.start_inputs[binding.slice(6)]?.required === false) report(location, `binding ${binding} is optional but this read requires a value`);
      if (binding.startsWith('data.') && writers.has(binding) && (!set.get(binding)?.size || set.get(binding).has(null) || set.get(binding).has(retiredHere))) report(location, `binding ${binding} is not available on every incoming outcome/path`);
    };
    for (const edge of edges) if (reachable.has(edge.from) && edge.route.when?.field) available(edge.route.when.field, transfer(edge), edge.at);
    for (const name of names) if (reachable.has(name)) {
      const state = graph.states[name], here = ptr(statesPath, name), set = incoming.get(name);
      if (state.operator === 'await') available(state.subject, set, ptr(here, 'subject'));
      for (const [key, value] of Object.entries(state.returns ?? {})) available(value.from, set, `${here}/returns/${key}/from`);
      for (const [i, field] of (state.form?.fields ?? []).entries()) if (field.from) available(field.from, set, `${here}/form/fields/${i}/from`);
      for (const [key, value] of Object.entries(state.inputs ?? {})) if (!value.optional) available(value.from, set, `${here}/inputs/${key}/from`);
    }
  }
  return { valid: errors.length === 0, errors };
}

async function main() {
  const args = process.argv.slice(2);
  if (args.length === 1 && (args[0] === '--help' || args[0] === '-h')) {
    console.log('Usage: node scripts/validate-template.mjs <template.json> [--child child.json ...]\nExit codes: 0 valid; 1 invalid JSON/schema/semantics; 2 usage, I/O, or setup error.');
    return 0;
  }
  if (!args.length || args[0].startsWith('-') || args.length % 2 !== 1 || args.slice(1).some((arg, i) => i % 2 === 0 && arg !== '--child')) {
    console.error('Usage: node scripts/validate-template.mjs <template.json> [--child child.json ...]');
    return 2;
  }
  const filename = args[0];
  let text;
  try {
    text = await readFile(filename, 'utf8');
  } catch (error) {
    console.error(`${filename}: cannot read template: ${error.message}`);
    return 2;
  }
  let template;
  try {
    template = JSON.parse(text);
  } catch (error) {
    console.error(`${filename}:/: invalid JSON: ${error.message}`);
    return 1;
  }
  const children = [];
  for (let i = 2; i < args.length; i += 2) {
    let childText;
    try { childText = await readFile(args[i], 'utf8'); }
    catch (error) { console.error(`${args[i]}: cannot read child: ${error.message}`); return 2; }
    try { children.push(JSON.parse(childText)); }
    catch (error) { console.error(`${args[i]}:/: invalid JSON: ${error.message}`); return 1; }
  }
  let result;
  try { result = await validateTemplate(template, children); }
  catch (error) { console.error(`Validator setup failed: ${error.message}. Run npm ci in skills/workflow-core and check schema assets.`); return 2; }
  for (const { path, message } of result.errors) console.error(`${filename}:${path}: ${message}`);
  if (!result.valid) return 1;
  console.log(`${filename}: valid`);
  return 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) process.exitCode = await main();
