// Pure reference for a validated form and a host-authenticated, current offer.
// Caller owns authorization, attempt matching, routing and the atomic commit.
export function reviewMappings(form, event, reviewed, submitted) {
  const action = form.actions.find(a => a.emit === event);
  if (!action) throw new Error('unknown action');
  const fields = new Map(form.fields.map(f => [f.id, f]));
  for (const [id, value] of Object.entries(submitted)) {
    if (!fields.has(id) || fields.get(id).read_only || typeof value !== 'string') {
      throw new Error(`invalid submission: ${id}`);
    }
  }
  for (const id of action.require ?? []) {
    if (!Object.hasOwn(submitted, id) || !submitted[id].trim()) throw new Error(`required: ${id}`);
  }
  const writes = new Map();
  for (const [id, target] of Object.entries(action.snapshot ?? {})) {
    if (!Object.hasOwn(reviewed, id) || typeof reviewed[id] !== 'string') {
      throw new Error(`invalid review evidence: ${id}`);
    }
    writes.set(target.slice('data.'.length), reviewed[id]);
  }
  for (const [id, target] of Object.entries(action.save ?? {})) {
    if (Object.hasOwn(submitted, id)) writes.set(target.slice('data.'.length), submitted[id]);
  }
  return Object.fromEntries(writes);
}
