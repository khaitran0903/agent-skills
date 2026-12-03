import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { test } from 'node:test';

// Written by the independent QC session from the assigned behavioral requirements.
// Run with cwd set to the exact PBC candidate; no provider or AI CLI is invoked.
const candidateRoot = fs.realpathSync(process.cwd());
const { registry, resolveRole, commandLine, validateTask } = await import(
  pathToFileURL(path.join(candidateRoot, 'tools/agents/policy.mjs')).href
);
const pair = binding => [binding.cli, binding.model, binding.effort];
const expectedDefault = {
  pm: ['codex', 'gpt-6.1-sol', 'max'],
  dev_lead: ['agy', 'gemini-4-hydrogen-xhigh', 'xhigh'],
  architect: ['codex', 'gpt-6.1-sol', 'xhigh'],
  ba: ['codex', 'gpt-6.1-sol', 'max'],
  data: ['codex', 'gpt-6.1-sol', 'xhigh'],
  ux_ui: ['agy', 'gemini-4-hydrogen-high', 'high'],
  be: ['codex', 'gpt-6.1-sol', 'high'],
  fe: ['agy', 'gemini-4-hydrogen-high', 'high'],
  qa: ['codex', 'gpt-6.1-sol', 'xhigh'],
  qc: ['codex', 'gpt-6.1-sol', 'xhigh'],
  security: ['codex', 'gpt-6.1-sol', 'xhigh'],
  platform: ['codex', 'gpt-6.1-sol', 'high'],
  docs: ['agy', 'gemini-4-hydrogen-high', 'high']
};
// Fault injection is confined to the QC harness and never writes candidate files.
// The controller runs QC-01 once with this flag, then reruns with the flag absent.
if (process.env.PBC_QC_NEGATIVE_CONTROL === '1') {
  expectedDefault.dev_lead[1] = 'gemini-4-hydrogen-high';
}
const paths = {
  mode: 'read-only', promptFile: 'fixture/task.md', reportFile: 'fixture/report.md',
  stdoutFile: 'fixture/stdout.json', stderrFile: 'fixture/stderr.log'
};
const expectCode = (fn, code) => assert.throws(fn, error => error.code === code);

test('QC-01: exact default for every worker role and human-only maintainer', () => {
  for (const [role, expected] of Object.entries(expectedDefault)) {
    assert.deepEqual(pair(resolveRole(role)), expected, role);
  }
  assert.deepEqual(Object.keys(registry.roles).sort(), [...Object.keys(expectedDefault), 'maintainer'].sort());
  assert.equal(resolveRole('qc').readOnly, true);
  expectCode(() => resolveRole('maintainer'), 'ROLE_HUMAN_ONLY');
});

test('QC-02: AGY CLI defaults remain high/high independently of the Dev Lead role', () => {
  assert.equal(registry.clis.agy.model, 'gemini-4-hydrogen-high');
  assert.equal(registry.clis.agy.effort, 'high');
  assert.deepEqual(pair(resolveRole('dev_lead', { cli: 'agy' })), expectedDefault.dev_lead);
});

test('QC-03: task > same-CLI role > CLI defaults for model and effort', () => {
  const saved = structuredClone(registry.roles.architect);
  try {
    registry.roles.architect.model = 'qc-role-sentinel';
    registry.roles.architect.effort = 'high';
    assert.deepEqual(pair(resolveRole('architect')), ['codex', 'qc-role-sentinel', 'high']);
    assert.deepEqual(pair(resolveRole('architect', { cli: 'codex' })), ['codex', 'qc-role-sentinel', 'high']);
    assert.deepEqual(pair(resolveRole('architect', { model: 'qc-task-sentinel', effort: 'max' })), ['codex', 'qc-task-sentinel', 'max']);
    assert.deepEqual(pair(resolveRole('architect', { model: 'qc-task-sentinel' })), ['codex', 'qc-task-sentinel', 'high']);
    assert.deepEqual(pair(resolveRole('architect', { effort: 'low' })), ['codex', 'qc-role-sentinel', 'low']);
    delete registry.roles.architect.model;
    delete registry.roles.architect.effort;
    assert.deepEqual(pair(resolveRole('architect')), expectedDefault.architect);
  } finally { registry.roles.architect = saved; }
});

test('QC-04: switching CLI drops the previous role model and effort', () => {
  assert.deepEqual(pair(resolveRole('dev_lead', { cli: 'codex' })), ['codex', 'gpt-6.1-sol', 'xhigh']);
  assert.deepEqual(pair(resolveRole('dev_lead', { cli: 'codex', effort: 'max' })), ['codex', 'gpt-6.1-sol', 'max']);
  for (const role of ['pm', 'ba', 'qa', 'be', 'platform']) {
    assert.deepEqual(pair(resolveRole(role, { cli: 'agy' })), ['agy', 'gemini-4-hydrogen-high', 'high'], role);
  }
  const saved = structuredClone(registry.roles.architect);
  try {
    registry.roles.architect.model = 'qc-old-cli-sentinel';
    registry.roles.architect.effort = 'max';
    assert.deepEqual(pair(resolveRole('architect', { cli: 'agy' })), ['agy', 'gemini-4-hydrogen-high', 'high']);
  } finally { registry.roles.architect = saved; }
});

test('QC-05: Dev Lead baseline high requires the explicit matched pair', () => {
  assert.deepEqual(pair(resolveRole('dev_lead', { model: 'gemini-4-hydrogen-high', effort: 'high' })), ['agy', 'gemini-4-hydrogen-high', 'high']);
  for (const override of [
    { model: 'gemini-4-hydrogen-high' }, { effort: 'high' },
    { model: 'gemini-4-hydrogen-high', effort: 'xhigh' },
    { model: 'gemini-4-hydrogen-xhigh', effort: 'high' },
    { model: 'gemini-4-hydrogen-xhigh', effort: 'max' }
  ]) expectCode(() => resolveRole('dev_lead', override), 'EFFORT_INVALID');
});

test('QC-06: the xhigh AGY pair is denied to all other worker roles', () => {
  for (const role of Object.keys(expectedDefault).filter(role => role !== 'dev_lead')) {
    expectCode(() => resolveRole(role, { cli: 'agy', model: 'gemini-4-hydrogen-xhigh', effort: 'xhigh' }), 'EFFORT_INVALID');
  }
  expectCode(() => resolveRole('dev_lead', { model: 'gemini-4-unreviewed', effort: 'xhigh' }), 'EFFORT_INVALID');
});

test('QC-07: BA and QA remain Codex defaults and accept only explicit AGY high pilot routing', () => {
  for (const role of ['ba', 'qa']) {
    assert.deepEqual(pair(resolveRole(role)), expectedDefault[role]);
    assert.deepEqual(pair(resolveRole(role, { cli: 'agy', model: 'gemini-4-hydrogen-high', effort: 'high' })), ['agy', 'gemini-4-hydrogen-high', 'high']);
    expectCode(() => resolveRole(role, { cli: 'agy', effort: 'xhigh' }), 'EFFORT_INVALID');
    assert.deepEqual(pair(resolveRole(role)), expectedDefault[role]);
  }
});

test('QC-08: admission rejects mismatched pairs before task execution is possible', () => {
  const task = {
    id: 'QC-ROUTING-NEUTRAL', ownerRole: 'dev_lead', mode: 'read-only',
    description: 'Read a neutral routing fixture.', acceptance: ['Return the declared routing pair.'],
    scope: { read: ['config/agent-registry.json'], write: [] }, inputCommit: '213933f2cd7022e64943e47e676a1838c08e7267'
  };
  assert.deepEqual(pair(validateTask(task)), expectedDefault.dev_lead);
  expectCode(() => validateTask({ ...task, execution: { effort: 'high' } }), 'EFFORT_INVALID');
  expectCode(() => validateTask({ ...task, execution: { model: 'gemini-4-hydrogen-high' } }), 'EFFORT_INVALID');
});

test('QC-09: renderer emits the resolved AGY xhigh pair and the mode/budget flags', () => {
  const binding = resolveRole('dev_lead');
  const readonly = commandLine(binding, { ...paths, timeoutMs: 1855000 });
  assert.match(readonly, /--model gemini-4-hydrogen-xhigh --effort xhigh(?:\s|$)/);
  assert.match(readonly, /--mode plan(?:\s|$)/);
  assert.match(readonly, /--print-timeout 1855s(?:\s|$)/);
  const writable = commandLine(binding, { ...paths, mode: 'workspace-write' });
  assert.match(writable, /--mode accept-edits(?:\s|$)/);
  const codex = commandLine(resolveRole('dev_lead', { cli: 'codex', effort: 'max' }), paths);
  assert.match(codex, /exec --model gpt-6\.1-sol -c model_reasoning_effort=max --sandbox read-only(?:\s|$)/);
});

test('QC-10: persisted old high/high binding renders unchanged after default promotion', () => {
  const oldRecord = JSON.parse(JSON.stringify({ binding: {
    ownerRole: 'dev_lead', cli: 'agy', model: 'gemini-4-hydrogen-high', effort: 'high',
    executable: 'agy.exe', readOnly: false, skills: ['pbc-delivery-planning', 'delivery-planning']
  }, policyHash: 'old-policy-reference' }));
  const before = JSON.stringify(oldRecord);
  const command = commandLine(oldRecord.binding, paths);
  assert.match(command, /--model gemini-4-hydrogen-high --effort high(?:\s|$)/);
  assert.doesNotMatch(command, /hydrogen-xhigh|--effort xhigh/);
  assert.equal(JSON.stringify(oldRecord), before);
  assert.deepEqual(pair(resolveRole('dev_lead')), expectedDefault.dev_lead);
});

test('QC-11: OpenCode remains disabled across all worker roles', () => {
  for (const role of Object.keys(expectedDefault)) expectCode(() => resolveRole(role, { cli: 'opencode' }), 'CLI_DISABLED');
});

test('QC-12: renderer rejects malformed persisted pairs while preserving valid historical bindings', () => {
  const lead = resolveRole('dev_lead');
  expectCode(() => commandLine({ ...lead, effort: 'high' }, paths), 'EFFORT_INVALID');
  expectCode(() => commandLine({ ...lead, model: 'gemini-4-hydrogen-high' }, paths), 'EFFORT_INVALID');
  expectCode(() => commandLine({ ...lead, ownerRole: 'fe' }, paths), 'EFFORT_INVALID');
  expectCode(() => commandLine({ ...lead, cli: 'opencode' }, paths), 'CLI_DISABLED');
  const pinned = { ...lead, model: 'gemini-4-hydrogen-high', effort: 'high' };
  assert.match(commandLine(pinned, paths), /--model gemini-4-hydrogen-high --effort high(?:\s|$)/);
});

test('QC-13: malformed execution, model types and inherited role names fail with policy errors', () => {
  for (const role of ['constructor', 'toString', '__proto__']) expectCode(() => resolveRole(role), 'ROLE_UNKNOWN');
  for (const execution of [null, [], true, 42, 'agy']) expectCode(() => resolveRole('dev_lead', execution), 'EXECUTION_INVALID');
  for (const model of [42, false, {}, [], new String('gpt-6.1-sol')]) {
    expectCode(() => resolveRole('architect', { model }), 'MODEL_INVALID');
    expectCode(() => commandLine({ ...resolveRole('architect'), model }, paths), 'MODEL_INVALID');
  }
  for (const model of ['', 'gpt-6.1-sol & command', 'gpt-6.1-sol\nother']) {
    expectCode(() => resolveRole('architect', { model }), 'MODEL_INVALID');
  }
});
