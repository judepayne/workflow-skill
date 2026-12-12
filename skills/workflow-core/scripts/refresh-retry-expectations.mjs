// Repair the two retry expectations at their source, retaining the entire ledger/history.
// This is fixture maintenance, NOT a transition implementation or conformance runner.
import { readFileSync, writeFileSync } from 'node:fs';
const file = new URL('../assets/conformance-cases.json', import.meta.url);
const suite = JSON.parse(readFileSync(file, 'utf8'));
for (const id of ['guard-unofficial-0-max-2', 'inline-guard-unofficial-0-max-2']) {
  const sequence = suite.transitions.find(c => c.id === id);
  if (!sequence) throw new Error(`Missing sequence: ${id}`);
  for (const { expected } of sequence.steps) {
    const after = expected.instance;
    if (after?.current_state !== 'research_name') continue;
    if (after.visit !== 'V5' || after.child_calls.V4.status !== 'accepted') throw new Error(`Unexpected retry: ${id}`);
    delete after.current_results.research_name;
    for (const [key, producer] of Object.entries(after.data_provenance)) {
      if (producer.step !== 'research_name') continue;
      delete after.data[key];
      delete after.data_provenance[key];
    }
  }
}
writeFileSync(file, JSON.stringify(suite, null, 2) + '\n');
