import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { resolveRole } from '../../../PBC/tools/agents/policy.mjs';

const reportRoot = fs.realpathSync(path.dirname(fileURLToPath(import.meta.url)));
if (reportRoot.split(/[\\/]/u).some(p => p.toLowerCase() === '.codex')) throw Error('Unsafe report root');
const requests = [
  ['dev_lead', {}], ['dev_lead', { effort: 'xhigh' }],
  ['dev_lead', { model: 'gemini-4-hydrogen-xhigh', effort: 'xhigh' }],
  ['ba', {}], ['ba', { cli: 'agy', effort: 'high' }],
  ['qa', {}], ['qa', { cli: 'agy', effort: 'high' }],
  ['qc', {}], ['fe', { cli: 'opencode' }],
];
const results = requests.map(([role, override]) => {
  try {
    const b = resolveRole(role, override);
    return { role, override, state: 'Resolved', binding: { cli: b.cli, model: b.model, effort: b.effort, readOnly: b.readOnly } };
  } catch (e) {
    return { role, override, state: 'Rejected', code: e.code };
  }
});
fs.writeFileSync(path.join(reportRoot, 'current-routing-probe.json'), JSON.stringify({
  observedAt: new Date().toISOString(), source: 'PBC/tools/agents/policy.mjs', results,
  limits: 'Called resolveRole only; no launcher dispatch, registry mutation, native task, permission change or backend inference',
}, null, 2) + '\n');
console.log(JSON.stringify({ requests: results.length, resolved: results.filter(x => x.state === 'Resolved').length, rejected: results.filter(x => x.state === 'Rejected').length }));
