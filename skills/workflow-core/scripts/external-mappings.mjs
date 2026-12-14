// Pure checks on the host's approved, flat projection, not a raw transport envelope.
// The host verifies origin, identity, scope, visit, freshness and deduplication first.
function value(fields, key, type) {
  if (!Object.hasOwn(fields, key)) throw new Error(`missing field ${key}`);
  const v = fields[key];
  const valid = type === 'integer' ? Number.isInteger(v) : type === 'number' ? Number.isFinite(v) : typeof v === type;
  if (!valid) throw new Error(`wrong type for ${key}`);
  return v;
}

function checkEvent(match, event) {
  for (const key of ['source', 'event', 'contract']) {
    if (match[key] !== event[key]) throw new Error(`unmatched ${key}`);
  }
}

export function startInputs(workflow, event) {
  const trigger = workflow.start_event;
  if (!trigger) throw new Error('no event start declared');
  checkEvent(trigger.match, event);
  const result = [];
  for (const [key, field] of Object.entries(trigger.inputs)) {
    const input = workflow.start_inputs[key];
    if (input.required || Object.hasOwn(event.fields, field)) result.push([key, value(event.fields, field, input.type)]);
  }
  return Object.fromEntries(result);
}

export function externalWrites(step, result, frozenSubject) {
  if (step.operator === 'await') {
    checkEvent(step.match, result);
    if (typeof frozenSubject !== 'string' || !frozenSubject.trim() || frozenSubject !== result.subject) throw new Error('unmatched subject');
  } else if (step.operator === 'invoke') {
    for (const key of ['source', 'operation', 'contract']) {
      if (step[key] !== result[key]) throw new Error(`unmatched ${key}`);
    }
  } else throw new Error('not an external step');
  if (Object.keys(result.fields).some(key => !Object.hasOwn(step.outputs, key))) throw new Error('unknown output');
  return Object.fromEntries(Object.entries(step.outputs).map(([key, out]) => [out.save_to, value(result.fields, key, out.type)]));
}
