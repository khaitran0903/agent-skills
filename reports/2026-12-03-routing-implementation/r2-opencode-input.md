TASK ROUTING-IMPLEMENT-20261203 independent technical review of implemented PBC Dev Lead xhigh candidate. Human authorized implementation, commit, merge/push main after meeting. Review-only supplied source/diff: NO tools, writes, delegation or browsing. References PBC-relative. No human signature or effective backend inference certification. Scope: Dev Lead same-family xhigh pair only; all other defaults unchanged; BA/QA only pilot via existing task override, OpenCode disabled. Current meeting process completed 18 peer comments; now inspect implementation, not proposal. Focus on precedence, pair enforcement, unaffected roles, old/running binding migration, unknown model/invalid override behavior, scope and honest evidence. Report actionable bugs with trigger/source/correction and severity or no findings. <=1000 Vietnamese words.

## PBC/config/agent-registry.json
1: {
2:   "version": 1,
3:   "source": "ITS agent-registry.yaml / OPS-006, adopted 2026-11-17",
4:   "defaultRole": "pm",
5:   "execution": { "defaultTimeoutMs": 1800000, "maxTimeoutMs": 7200000, "worktreeDirectory": "worktree" },
6:   "disabledClis": ["opencode"],
7:   "clis": {
8:     "codex": { "executable": "codex.exe", "model": "gpt-6.1-sol", "effort": "xhigh" },
9:     "agy": { "executable": "agy.exe", "model": "gemini-4-hydrogen-high", "effort": "high" }
10:   },
11:   "ruflo": { "version": "3.71.4", "runtime": "pbc-ruflo-native-cli", "nativeExecution": false },
12:   "roles": {
13:     "pm": { "cli": "codex", "effort": "max", "skills": ["pbc-delivery-planning", "delivery-planning"] },
14:     "dev_lead": { "cli": "agy", "model": "gemini-4-hydrogen-xhigh", "effort": "xhigh", "skills": ["pbc-delivery-planning", "delivery-planning"] },
15:     "architect": { "cli": "codex", "skills": ["pbc-dotnet-clean-architecture", "pbc-ui-design-system"] },
16:     "ba": { "cli": "codex", "effort": "max", "skills": ["pbc-delivery-planning", "delivery-planning", "pbc-requirements-analysis", "requirements-analysis", "ba-mockup-review"] },
17:     "data": { "cli": "codex", "skills": ["pbc-dotnet-clean-architecture", "pbc-qa-test-design", "qa-test-design"] },
18:     "ux_ui": { "cli": "agy", "skills": ["pbc-ui-design-system", "ba-mockup-review"] },
19:     "be": { "cli": "codex", "effort": "high", "skills": ["pbc-dotnet-clean-architecture"] },
20:     "fe": { "cli": "agy", "skills": ["pbc-react-typescript-vite", "pbc-ui-design-system"] },
21:     "qa": { "cli": "codex", "skills": ["pbc-qa-test-design", "qa-test-design"] },
22:     "qc": { "cli": "codex", "readOnly": true, "independentFrom": ["implementation", "qa", "security"], "skills": ["pbc-qc-independent-verification", "qc-independent-verification"] },
23:     "security": { "cli": "codex", "skills": ["pbc-application-security"] },
24:     "platform": { "cli": "codex", "effort": "high", "skills": ["pbc-platform-release"] },
25:     "docs": { "cli": "agy", "skills": ["pbc-user-documentation"] },
26:     "maintainer": { "humanOnly": true, "skills": [] }
27:   }
28: }
29: 
## PBC/tools/agents/policy.mjs
1: import fs from 'node:fs';
2: import path from 'node:path';
3: import crypto from 'node:crypto';
4: import { fileURLToPath } from 'node:url';
5: import { execFileSync } from 'node:child_process';
6: 
7: export const root = fileURLToPath(new URL('../../', import.meta.url));
8: export const registry = JSON.parse(fs.readFileSync(path.join(root, 'config/agent-registry.json'), 'utf8'));
9: export function fail(code, extra = {}) { throw Object.assign(new Error(code), extra, { code }); }
10: export function resolveTimeoutMs(requested) {
11:   const timeoutMs = requested ?? registry.execution.defaultTimeoutMs;
12:   if (!Number.isInteger(timeoutMs) || timeoutMs < 1000 || timeoutMs > registry.execution.maxTimeoutMs) fail('TIMEOUT_INVALID');
13:   return timeoutMs;
14: }
15: export function routeRequest(text) {
16:   const match = /^\s*(PBC|Ruflo)\s*:\s*([\s\S]*)$/iu.exec(text);
17:   if (!match || !match[2].trim()) fail('REQUEST_PREFIX_OR_CONTENT_REQUIRED');
18:   return { project: 'PBC', runtime: match[1].toLowerCase() === 'ruflo' ? registry.ruflo.runtime : 'native-cli', ownerRole: registry.defaultRole, request: match[2].trim() };
19: }
20: export function resolveRole(role, override = {}) {
21:   const item = registry.roles[role];
22:   if (!item) fail('ROLE_UNKNOWN');
23:   if (item.humanOnly) fail('ROLE_HUMAN_ONLY');
24:   const cli = override.cli ?? item.cli;
25:   if (registry.disabledClis.includes(cli)) fail('CLI_DISABLED');
26:   const base = registry.clis[cli];
27:   if (!base) fail('CLI_NOT_CONFIGURED');
28:   const model = override.model ?? (cli === item.cli ? item.model : undefined) ?? base.model;
29:   const effort = override.effort ?? (cli === item.cli ? item.effort : undefined) ?? base.effort;
30:   if (!/^[a-z0-9][a-z0-9._/-]{0,99}$/iu.test(model)) fail('MODEL_INVALID');
31:   if (cli === 'codex') {
32:     if (!['none', 'minimal', 'low', 'medium', 'high', 'xhigh', 'max'].includes(effort)) fail('EFFORT_INVALID');
33:   } else if (cli === 'agy') {
34:     // Only the reviewed Hydrogen pairs are enabled; CLI support alone is not policy.
35:     const baseline = model === 'gemini-4-hydrogen-high' && effort === 'high';
36:     const leadXhigh = role === 'dev_lead' && model === 'gemini-4-hydrogen-xhigh' && effort === 'xhigh';
37:     if (!baseline && !leadXhigh) fail('EFFORT_INVALID');
38:   } else fail('CLI_NOT_CONFIGURED');
39:   return { ownerRole: role, cli, model, effort, executable: base.executable, readOnly: !!item.readOnly, skills: item.skills };
40: }
41: export function shellPath(value) {
42:   if (typeof value !== 'string' || /["%\r\n\0]/u.test(value)) fail('UNSAFE_SHELL_PATH');
43:   return `"${value}"`;
44: }
45: export function where(executable) {
46:   if (!/^[a-z0-9.-]+$/iu.test(executable)) fail('EXECUTABLE_INVALID');
47:   try { return execFileSync('cmd.exe', ['/d', '/v:off', '/c', `where ${executable}`], { encoding: 'utf8', windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'] }).trim().split(/\r?\n/u)[0]; }
48:   catch { fail('EXECUTABLE_MISSING'); }
49: }
50: export function git(workdir, args) {
51:   return execFileSync('git.exe', ['-C', workdir, ...args], { encoding: 'utf8', windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'] }).replace(/\r?\n$/u, '');
52: }
53: const samePath = (a, b) => process.platform === 'win32' ? a.toLowerCase() === b.toLowerCase() : a === b;
54: export function primaryWorktree(mainRoot = root) {
55:   const first = git(mainRoot, ['worktree', 'list', '--porcelain', '-z']).split('\0').find(item => item.startsWith('worktree '));
56:   if (!first) fail('PRIMARY_WORKTREE_MISSING');
57:   return fs.realpathSync(first.slice('worktree '.length));
58: }
59: export function writeWorktreeRoot(mainRoot = root) {
60:   const directory = registry.execution.worktreeDirectory;
61:   if (typeof directory !== 'string' || !/^[a-z0-9_-]+$/iu.test(directory)) fail('WORKTREE_DIRECTORY_INVALID');
62:   return path.join(primaryWorktree(mainRoot), directory);
63: }
64: export function provisionWorktree(id, ref, mainRoot = root) {
65:   if (!/^[A-Za-z][A-Za-z0-9_-]{2,79}$/u.test(id ?? '')) fail('TASK_ID_INVALID');
66:   if (typeof ref !== 'string' || !/^[a-z0-9][a-z0-9/_.-]*$/iu.test(ref)) fail('WORKTREE_REF_INVALID');
67:   const primary = primaryWorktree(mainRoot);
68:   const directory = writeWorktreeRoot(mainRoot);
69:   // A nested checkout must never appear as application source in its parent.
70:   try { git(primary, ['check-ignore', `${registry.execution.worktreeDirectory}/.pbc-probe`]); }
71:   catch { fail('WORKTREE_ROOT_MUST_BE_IGNORED'); }
72:   const inputCommit = git(primary, ['rev-parse', '--verify', `${ref}^{commit}`]);
73:   const workdir = assertSafePath(path.join(directory, id.toLowerCase()));
74:   if (fs.existsSync(workdir)) fail('WORKTREE_TARGET_EXISTS');
75:   fs.mkdirSync(directory, { recursive: true });
76:   const branch = `codex/worktree/${id.toLowerCase()}`;
77:   git(primary, ['worktree', 'add', '-b', branch, workdir, inputCommit]);
78:   return { workdir: fs.realpathSync(workdir), branch, inputCommit };
79: }
80: export function validateWorkdir(workdir, mode, mainRoot = root) {
81:   assertSafePath(workdir);
82:   const canonical = fs.realpathSync(workdir);
83:   const primary = fs.realpathSync(mainRoot);
84:   const top = fs.realpathSync(git(canonical, ['rev-parse', '--show-toplevel']));
85:   if (!samePath(canonical, top)) fail('WORKDIR_MUST_BE_REPOSITORY_ROOT');
86:   const common = location => fs.realpathSync(git(location, ['rev-parse', '--path-format=absolute', '--git-common-dir']));
87:   if (!samePath(common(canonical), common(primary))) fail('WORKDIR_WRONG_REPOSITORY');
88:   if (mode === 'workspace-write') {
89:     if (samePath(top, primaryWorktree(mainRoot))) fail('WRITE_REQUIRES_ASSIGNED_WORKTREE');
90:     const directory = writeWorktreeRoot(mainRoot);
91:     const base = fs.existsSync(directory) ? fs.realpathSync(directory) : directory;
92:     const relative = path.relative(base, canonical);
93:     if (!relative || relative === '..' || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative)) fail('WRITE_WORKTREE_OUTSIDE_PROJECT_DIRECTORY');
94:   }
95:   return canonical;
96: }
97: export function resolveReportFile(record, controllerRoot = root) {
98:   return path.isAbsolute(record.reportFile) ? record.reportFile : path.resolve(controllerRoot, record.reportFile);
99: }
100: export function changedFiles(workdir, base = 'HEAD') {
101:   const tracked = git(workdir, ['diff', base, '--name-only', '--no-relative', '-z']).split('\0').filter(Boolean);
102:   const untracked = git(workdir, ['ls-files', '--full-name', '--others', '--exclude-standard', '-z']).split('\0').filter(Boolean);
103:   return [...new Set([...tracked, ...untracked])];
104: }
105: export function commandLine(binding, { promptFile, reportFile, stdoutFile, stderrFile, mode, timeoutMs: requestedTimeout }) {
106:   if (!['read-only', 'workspace-write'].includes(mode) || (binding.readOnly && mode !== 'read-only')) fail('MODE_NOT_ALLOWED');
107:   const executable = shellPath(binding.path ?? binding.executable);
108:   const timeoutMs = resolveTimeoutMs(requestedTimeout);
109:   if (binding.cli === 'codex') return `${executable} exec --model ${binding.model} -c model_reasoning_effort=${binding.effort} --sandbox ${mode} --ephemeral --json -o ${shellPath(reportFile)} - < ${shellPath(promptFile)} > ${shellPath(stdoutFile)} 2> ${shellPath(stderrFile)}`;
110:   return `${executable} --dangerously-skip-permissions --model ${binding.model} --effort ${binding.effort} --mode ${mode === 'read-only' ? 'plan' : 'accept-edits'} --output-format json --print-timeout ${Math.ceil(timeoutMs / 1000)}s -p "Read AGENTS.md and the assigned worker task at ${shellPath(promptFile).slice(1, -1)}. Execute only that task; do not delegate or switch role." > ${shellPath(stdoutFile)} 2> ${shellPath(stderrFile)}`;
111: }
112: export function hasDeniedActions(value) {
113:   if (!value || typeof value !== 'object') return false;
114:   return Object.entries(value).some(([key, item]) => (['denied_actions', 'deniedActions'].includes(key) && Array.isArray(item) && item.length > 0) || hasDeniedActions(item));
115: }
116: export function cliEnvironment(cli, inherited, assigned) {
117:   const environment = { ...inherited, ...assigned };
118:   if (cli === 'codex') {
119:     // A standalone CLI process has no desktop package identity. Let its own
120:     // Windows sandbox select the backend instead of inheriting the app bridge.
121:     delete environment.CODEX_WINDOWS_REGISTERED_CORE;
122:     delete environment.CODEX_WINDOWS_SANDBOX_PACKAGE_FAMILY;
123:   }
124:   return environment;
125: }
126: export function agyResult(output) {
127:   if (output.is_error === true || output.error || (output.status && !['SUCCESS', 'success', 'completed'].includes(output.status))) fail('CLI_OUTPUT_FAILED');
128:   return typeof output.response === 'string' ? output.response : typeof output.result === 'string' ? output.result : '';
129: }
130: export function codexRuntimeFailed(events) {
131:   const runtimeError = /registered Core launch requires an installed app|windows sandbox failed/iu;
132:   return events.some(event => {
133:     if (event.type === 'error') return runtimeError.test(event.message ?? '');
134:     const item = event.item;
135:     if (event.type !== 'item.completed' || !['command_execution', 'mcp_tool_call'].includes(item?.type) || item.status !== 'failed') return false;
136:     return runtimeError.test(item.aggregated_output ?? JSON.stringify(item.result ?? item.error ?? ''));
137:   });
138: }
139: export function validateAcceptance(record, evidence, reviewer, policy = {}) {
140:   if (record.state !== 'Review') fail('ACCEPT_REQUIRES_REVIEW');
141:   if (!/^[a-f0-9]{40}$/iu.test(evidence?.candidateCommit ?? '') || typeof evidence.summary !== 'string' || !evidence.summary.trim()) fail('ACCEPTANCE_EVIDENCE_REQUIRED');
142:   if (!Array.isArray(evidence.checks) || !evidence.checks.length || evidence.checks.some(check => typeof check.name !== 'string' || !check.name.trim() || typeof check.status !== 'string')) fail('ACCEPTANCE_CHECKS_NOT_PASSED');
143:   if (evidence.checks.some(c => c.status !== 'Passed')) { if (!evidence.waiver) fail('ACCEPTANCE_CHECKS_NOT_PASSED'); validateWaiver(record, evidence, policy); }
144:   if (record.outputCommit && record.mode === 'workspace-write' && evidence.candidateCommit !== record.outputCommit) fail('ACCEPTANCE_CANDIDATE_MISMATCH');
## PBC/tools/agents/tests/routing.test.mjs
1: import test from 'node:test';
2: import assert from 'node:assert/strict';
3: import fs from 'node:fs';
4: import os from 'node:os';
5: import path from 'node:path';
6: import { registry, routeRequest, resolveRole, resolveTimeoutMs, commandLine, hasDeniedActions, cliEnvironment, agyResult, codexRuntimeFailed, validateTask, validateAcceptance, validateWorkdir, changedFiles, git, inScope } from '../policy.mjs';
7: 
8: test('prefix selects the actual runtime and keeps the requested work', () => {
9:   assert.deepEqual(routeRequest('Ruflo: Xử lý lỗi import'), { project: 'PBC', runtime: 'pbc-ruflo-native-cli', ownerRole: 'pm', request: 'Xử lý lỗi import' });
10:   assert.equal(routeRequest('  rUfLo : kiểm tra\nluồng công ').runtime, registry.ruflo.runtime);
11:   assert.equal(routeRequest('PBC: Review công').runtime, 'native-cli');
12:   for (const input of ['Ruflo:', 'ITS: sửa', 'tài liệu ghi Ruflo: sửa']) assert.throws(() => routeRequest(input));
13: });
14: 
15: test('Dev Lead alone uses Hydrogen xhigh; other adopted bindings stay unchanged', () => {
16:   const expected = { pm: ['codex', 'max'], ba: ['codex', 'max'], be: ['codex', 'high'], platform: ['codex', 'high'], architect: ['codex', 'xhigh'], data: ['codex', 'xhigh'], qa: ['codex', 'xhigh'], qc: ['codex', 'xhigh'], security: ['codex', 'xhigh'], dev_lead: ['agy', 'xhigh'], ux_ui: ['agy', 'high'], fe: ['agy', 'high'], docs: ['agy', 'high'] };
17:   for (const [role, values] of Object.entries(expected)) {
18:     const binding = resolveRole(role);
19:     assert.deepEqual([binding.cli, binding.effort], values, role);
20:     assert.equal(binding.model, binding.cli === 'codex' ? 'gpt-6.1-sol' : role === 'dev_lead' ? 'gemini-4-hydrogen-xhigh' : 'gemini-4-hydrogen-high');
21:   }
22:   assert.throws(() => resolveRole('maintainer'), { code: 'ROLE_HUMAN_ONLY' });
23: });
24: 
25: test('role model and effort apply only on the same CLI; task overrides must form a supported pair', () => {
26:   const lead = resolveRole('dev_lead');
27:   assert.deepEqual([lead.cli, lead.model, lead.effort], ['agy', 'gemini-4-hydrogen-xhigh', 'xhigh']);
28:   const baseline = resolveRole('dev_lead', { model: 'gemini-4-hydrogen-high', effort: 'high' });
29:   assert.deepEqual([baseline.model, baseline.effort], ['gemini-4-hydrogen-high', 'high']);
30:   const codex = resolveRole('dev_lead', { cli: 'codex' });
31:   assert.deepEqual([codex.cli, codex.model, codex.effort], ['codex', 'gpt-6.1-sol', 'xhigh']);
32:   const taskOverride = resolveRole('dev_lead', { cli: 'codex', model: 'gpt-6.1-sol', effort: 'high' });
33:   assert.deepEqual([taskOverride.model, taskOverride.effort], ['gpt-6.1-sol', 'high']);
34:   for (const role of ['ba', 'qa']) {
35:     const pilot = resolveRole(role, { cli: 'agy' });
36:     assert.deepEqual([pilot.model, pilot.effort], ['gemini-4-hydrogen-high', 'high']);
37:   }
38:   for (const override of [
39:     { effort: 'high' }, { model: 'gemini-4-hydrogen-high' },
40:     { model: 'gemini-4-hydrogen-high', effort: 'xhigh' },
41:     { model: 'gemini-4-hydrogen-xhigh', effort: 'high' },
42:     { model: 'gemini-4-hydrogen-medium', effort: 'medium' },
43:     { model: 'unsupported-model', effort: 'high' }, { effort: 'max' },
44:   ]) assert.throws(() => resolveRole('dev_lead', override), { code: 'EFFORT_INVALID' });
45:   for (const role of ['ux_ui', 'fe', 'docs', 'ba', 'qa', 'platform']) {
46:     assert.throws(() => resolveRole(role, { cli: 'agy', model: 'gemini-4-hydrogen-xhigh', effort: 'xhigh' }), { code: 'EFFORT_INVALID' });
47:   }
48:   assert.throws(() => resolveRole('dev_lead', { cli: 'opencode' }), { code: 'CLI_DISABLED' });
49:   assert.throws(() => resolveRole('dev_lead', { model: 'gpt&whoami' }), { code: 'MODEL_INVALID' });
50: });
51: 
52: test('an explicit CLI uses defaults of that CLI, not overrides for the old CLI', () => {
53:   assert.equal(resolveRole('be', { cli: 'agy' }).effort, 'high');
54:   assert.equal(resolveRole('docs', { cli: 'codex' }).effort, 'xhigh');
55:   assert.equal(resolveRole('pm', { effort: 'high' }).effort, 'high');
56:   assert.throws(() => resolveRole('fe', { cli: 'opencode' }), { code: 'CLI_DISABLED' });
57:   assert.throws(() => resolveRole('pm', { model: 'gpt&whoami' }), { code: 'MODEL_INVALID' });
58:   assert.throws(() => resolveRole('fe', { effort: 'max' }), { code: 'EFFORT_INVALID' });
59: });
60: 
61: const task = () => ({ id: 'PBC-TEST-001', ownerRole: 'be', mode: 'read-only', inputCommit: 'a'.repeat(40), description: 'Review input', scope: { read: ['docs'], write: [] }, acceptance: ['Report concrete evidence'] });
62: test('task admission rejects traversal and QC write modes before execution', () => {
63:   assert.equal(validateTask(task()).cli, 'codex');
64:   for (const scope of ['../outside', 'docs/../outside', 'D:/outside', '/outside', 'docs\\..\\file']) assert.throws(() => validateTask({ ...task(), scope: { read: [scope], write: [] } }), { code: 'SCOPE_INVALID' });
65:   assert.throws(() => validateTask({ ...task(), ownerRole: 'qc', mode: 'workspace-write', scope: { read: ['docs'], write: ['docs'] } }), { code: 'MODE_NOT_ALLOWED' });
66:   assert.throws(() => validateTask({ ...task(), inputCommit: 'HEAD' }), { code: 'EXACT_COMMIT_REQUIRED' });
67:   assert.throws(() => validateTask({ ...task(), timeoutMs: 999999999 }), { code: 'TIMEOUT_INVALID' });
68: });
69: 
70: const files = { promptFile: 'D:\\PBC space\\task.md', reportFile: 'D:\\PBC space\\report.md', stdoutFile: 'D:\\PBC space\\events.jsonl', stderrFile: 'D:\\PBC space\\stderr.log', mode: 'read-only' };
71: test('long tasks default to thirty minutes and accept explicit budgets up to two hours', () => {
72:   assert.equal(resolveTimeoutMs(), 30 * 60 * 1000);
73:   for (const timeoutMs of [1000, 300000, 1800000, 3600000, 7200000]) {
74:     assert.equal(resolveTimeoutMs(timeoutMs), timeoutMs);
75:     assert.doesNotThrow(() => validateTask({ ...task(), timeoutMs }));
76:   }
77:   for (const timeoutMs of [0, 999, -1, 7200001, 1800000.5, '1800000', NaN, Infinity]) assert.throws(() => resolveTimeoutMs(timeoutMs), { code: 'TIMEOUT_INVALID' });
78: });
79: 
80: test('agy print timeout uses the same task budget as the launcher', () => {
81:   assert.match(commandLine(resolveRole('fe'), files), /--print-timeout 1800s /u);
82:   assert.match(commandLine(resolveRole('fe'), { ...files, timeoutMs: 3600000 }), /--print-timeout 3600s /u);
83:   assert.match(commandLine(resolveRole('fe'), { ...files, timeoutMs: 1501 }), /--print-timeout 2s /u);
84: });
85: test('commands pass resolved model and effort as actual CLI flags with file-based input', () => {
86:   const codex = commandLine(resolveRole('be'), files);
87:   assert.match(codex, /--model gpt-6\.1-sol -c model_reasoning_effort=high --sandbox read-only/u);
88:   assert.match(codex, /- < "D:\\PBC space\\task.md"/u);
89:   const agy = commandLine(resolveRole('fe'), files);
90:   assert.match(agy, /--model gemini-4-hydrogen-high --effort high --mode plan/u);
91:   assert.match(commandLine(resolveRole('dev_lead'), files), /--model gemini-4-hydrogen-xhigh --effort xhigh --mode plan/u);
92:   assert.match(commandLine(resolveRole('dev_lead'), { ...files, mode: 'workspace-write' }), /--model gemini-4-hydrogen-xhigh --effort xhigh --mode accept-edits/u);
93:   // b2287b0 adopted this flag for agy headless only; Codex keeps its sandbox.
94:   for (const role of Object.keys(registry.roles).filter(role => !registry.roles[role].humanOnly)) {
95:     const binding = resolveRole(role);
96:     for (const mode of binding.readOnly ? ['read-only'] : ['read-only', 'workspace-write']) {
97:       const command = commandLine(binding, { ...files, mode });
98:       if (binding.cli === 'agy') {
99:         assert.equal(command.match(/ --dangerously-skip-permissions /gu)?.length, 1, role);
100:         assert.ok(command.includes(`--mode ${mode === 'read-only' ? 'plan' : 'accept-edits'} `), role);
101:         assert.doesNotMatch(command.replace(' --dangerously-skip-permissions ', ' '), /dangerously|skip-permissions/u);
102:       } else {
103:         assert.ok(command.includes(`--sandbox ${mode} `), role);
104:         assert.doesNotMatch(command, /dangerously|skip-permissions/u);
105:       }
106:       assert.doesNotMatch(command, /9router\//u);
107:     }
108:   }
109:   assert.throws(() => commandLine(resolveRole('be'), { ...files, promptFile: 'D:\\%injection%\\file' }), { code: 'UNSAFE_SHELL_PATH' });
110: });
111: 
112: test('a recorded high binding stays pinned when rendering an existing attempt after the default changes', () => {
113:   const recorded = { ownerRole: 'dev_lead', cli: 'agy', model: 'gemini-4-hydrogen-high', effort: 'high', executable: 'agy.exe', readOnly: false, skills: [] };
114:   const before = structuredClone(recorded);
115:   const command = commandLine(recorded, files);
116:   assert.match(command, /--model gemini-4-hydrogen-high --effort high --mode plan/u);
117:   assert.doesNotMatch(command, /xhigh/u);
118:   assert.deepEqual(recorded, before);
119:   assert.equal(resolveRole('dev_lead').effort, 'xhigh');
120: });
121: 
122: test('denied actions and sibling paths cannot pass verification', () => {
123:   assert.equal(hasDeniedActions({ status: 'SUCCESS', result: { denied_actions: ['command'] } }), true);
124:   assert.equal(hasDeniedActions({ denied_actions: [] }), false);
125:   assert.equal(inScope('src/Payroll.cs', ['src']), true);
126:   assert.equal(inScope('src-other/Payroll.cs', ['src']), false);
127: });
128: 
129: test('Done requires passed acceptance and independent QC of the exact write candidate', () => {
130:   const record = { id: 'BUILD-001', state: 'Review', mode: 'workspace-write', inputCommit: 'a'.repeat(40) };
131:   const evidence = { candidateCommit: 'b'.repeat(40), summary: 'Host checked actual output and QC evidence', checks: [{ name: 'Acceptance', status: 'Passed' }] };
132:   const reviewer = { id: 'QC-001', binding: { ownerRole: 'qc' }, mode: 'read-only', state: 'Review', inputCommit: evidence.candidateCommit };
133:   assert.doesNotThrow(() => validateAcceptance(record, evidence, reviewer));
134:   assert.throws(() => validateAcceptance(record, evidence), { code: 'INDEPENDENT_QC_REQUIRED' });
135:   assert.throws(() => validateAcceptance(record, evidence, { ...reviewer, inputCommit: record.inputCommit }), { code: 'INDEPENDENT_QC_REQUIRED' });
136:   assert.throws(() => validateAcceptance({ ...record, state: 'Failed' }, evidence, reviewer), { code: 'ACCEPT_REQUIRES_REVIEW' });
137:   assert.throws(() => validateAcceptance(record, { ...evidence, checks: [{ name: 'Build', status: 'Failed' }] }, reviewer), { code: 'ACCEPTANCE_CHECKS_NOT_PASSED' });
138: });
139: 
140: test('standalone Codex does not inherit desktop-only sandbox registration', () => {
141:   const inherited = { PATH: 'existing', CODEX_WINDOWS_REGISTERED_CORE: '1', CODEX_WINDOWS_SANDBOX_PACKAGE_FAMILY: 'desktop', OTHER: 'preserved' };
142:   const env = cliEnvironment('codex', inherited, { PBC_WORKER_ROLE: 'be' });
143:   assert.equal(env.CODEX_WINDOWS_REGISTERED_CORE, undefined);
144:   assert.equal(env.CODEX_WINDOWS_SANDBOX_PACKAGE_FAMILY, undefined);
145:   assert.equal(env.PATH, 'existing'); assert.equal(env.OTHER, 'preserved');
146:   assert.equal(inherited.CODEX_WINDOWS_REGISTERED_CORE, '1');
147:   assert.equal(cliEnvironment('agy', inherited, {}).CODEX_WINDOWS_REGISTERED_CORE, '1');
148: });
149: 
150: test('agy native response schema is parsed and failures do not become reports', () => {
151:   assert.equal(agyResult({ status: 'SUCCESS', response: 'Evidence' }), 'Evidence');
152:   assert.equal(agyResult({ result: 'Legacy evidence' }), 'Legacy evidence');
153:   assert.equal(agyResult({ status: 'SUCCESS' }), '');
154:   assert.throws(() => agyResult({ status: 'ERROR', response: 'Failure detail' }), { code: 'CLI_OUTPUT_FAILED' });
155: });
156: 
157: test('runtime error text read from source is data; a failed tool is classified separately', () => {
158:   const event = { type: 'item.completed', item: { type: 'command_execution', status: 'completed', exit_code: 0, aggregated_output: 'const message = "windows sandbox failed";' } };
159:   assert.equal(codexRuntimeFailed([event]), false);
160:   assert.equal(codexRuntimeFailed([{ ...event, item: { ...event.item, status: 'failed', exit_code: -1, aggregated_output: 'registered Core launch requires an installed app' } }]), true);
161: });
162: 
163: test('real Git rejects subdirectory write bypass and retains committed changes since the input SHA', t => {
164:   const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'pbc-routing-test-'));
165:   t.after(() => {
166:     const target = path.resolve(fixture);
167:     if (path.dirname(target) !== path.resolve(os.tmpdir()) || !path.basename(target).startsWith('pbc-routing-test-')) throw Error('Unsafe fixture cleanup');
168:     fs.rmSync(target, { recursive: true, force: true });
169:   });
170:   git(fixture, ['init', '--quiet']);
171:   fs.mkdirSync(path.join(fixture, 'src'));
172:   fs.writeFileSync(path.join(fixture, 'outside.txt'), 'baseline\n');
173:   git(fixture, ['add', '.']);
174:   const commit = () => git(fixture, ['-c', 'user.name=PBC Test', '-c', 'user.email=pbc-test@example.invalid', '-c', 'commit.gpgsign=false', 'commit', '--quiet', '-m', 'Synthetic routing fixture']);
175:   commit(); const input = git(fixture, ['rev-parse', 'HEAD']);
176:   assert.equal(validateWorkdir(fixture, 'read-only', fixture), fs.realpathSync(fixture));
177:   assert.throws(() => validateWorkdir(fixture, 'workspace-write', fixture), { code: 'WRITE_REQUIRES_ASSIGNED_WORKTREE' });
178:   assert.throws(() => validateWorkdir(path.join(fixture, 'src'), 'workspace-write', fixture), { code: 'WORKDIR_MUST_BE_REPOSITORY_ROOT' });
179:   fs.writeFileSync(path.join(fixture, 'outside.txt'), 'committed worker change\n');
180:   git(fixture, ['add', '.']); commit();
181:   assert.deepEqual(changedFiles(fixture), []);
182:   assert.deepEqual(changedFiles(fixture, input), ['outside.txt']);
183:   fs.writeFileSync(path.join(fixture, 'src', 'untracked.txt'), 'untracked\n');
184:   assert.deepEqual(changedFiles(fixture, input).sort(), ['outside.txt', 'src/untracked.txt']);
185:   assert.equal(changedFiles(fixture, input).every(file => inScope(file, ['src'])), false);
186: });
187: 
## PBC/docs/development/agent-cli-quickstart.md
161: Các mã lỗi kiểm soát chính tại `policy.mjs`: `APPROVAL_REQUIRED_MISSING`, `IMPLEMENTATION_NOT_READY`, `REVISION_CONFLICT`, `BASELINE_FROZEN`, `MOCKUP_APPROVAL_INVALID`, `CR_SCOPE_EXCEEDED`, `TARGET_REVISION_MISMATCH`, `WAIVER_DISABLED`, `WAIVER_INVALID`, `ACCEPTANCE_AUTHORITY_REQUIRED`, `INDEPENDENT_QC_REQUIRED`, `ESCALATION_REQUIRED`, `UNSAFE_PATH`.
162: 
163: ## Recipe thực thi
164: 
165: Codex dùng `codex.exe exec --model <model> -c model_reasoning_effort=<effort> --sandbox <mode> --ephemeral --json -o <report> -` và đọc prompt bằng stdin trên runner CMD. Không dùng `.ps1`, provider prefix `9router/`, variant hoặc cờ bỏ sandbox.
166: 
167: agy dùng `agy.exe --dangerously-skip-permissions --model <resolved-model> --effort <resolved-effort> --mode plan|accept-edits --output-format json --print-timeout <task-timeout-seconds>s -p <chỉ dẫn đọc task>`. Dev Lead dùng riêng `gemini-4-hydrogen-xhigh/xhigh`; FE/UX/UI/Docs và mặc định CLI AGY vẫn `gemini-4-hydrogen-high/high`. Không kết hợp model `-high` với effort `xhigh` hoặc ngược lại. Cờ `--dangerously-skip-permissions` cho agy headless đã được tiếp nhận tại commit `b2287b0`; không áp dụng cho Codex. Thời hạn print đồng bộ ngân sách task, mặc định 1800s; không còn giới hạn riêng 180s. Plan dùng cho read-only nhưng vẫn phải đối chiếu output và hành vi; không coi exit0/JSON SUCCESS là công cụ đã được cấp. `denied_actions` làm task Failed. Không tự thêm cờ quyền khác hoặc sửa permissions để vượt denial.
168: 
169: ### Dev Lead xhigh và task đã tồn tại
170: 
171: Model/effort có thứ tự task override → role nếu vẫn cùng CLI → default của CLI đích. Đổi CLI không mang model/effort role cũ. Chỉ cặp Hydrogen xhigh/xhigh của `dev_lead` được thêm vào policy; BA/QA chưa đổi mặc định, OpenCode vẫn disabled. Pilot BA hoặc QA design/oracle bằng AGY/high dùng `task.execution` được giao, không giả có role/schema QA mới. Expected phải có nguồn độc lập cả diễn giải BA lẫn implementation; execution/terminal cần capability riêng.
172: 
173: Không tự suy variant từ effort: muốn Dev Lead về baseline high phải override **cả** `model: gemini-4-hydrogen-high` và `effort: high`. Override mỗi effort high hoặc mỗi model high khi nửa còn lại kế thừa xhigh bị từ chối `EFFORT_INVALID` trước spawn. Không hạ effort/fallback để vượt lỗi. Task đã dispatch giữ binding/argv/policyHash trong record, không resolve lại bằng default mới khi reconcile; task legacy chưa dispatch cần pin cặp từ revision nguồn nếu muốn giữ baseline. Thiếu nguồn thì giữ câu hỏi migration có owner, không tự đoán.
174: 
175: Nghiệm thu routing gồm regression/argv và smoke read-only qua launcher, đúng candidate và fixture hư cấu có mã ngoài prompt. Chuỗi bằng chứng: yêu cầu → resolver → argv → native response/metadata; CLI nhận cờ không chứng minh backend reasoning thực tế hoặc chất lượng tăng. Probe write/command/build/DB chỉ khi cần và có quyền; đọc/ghi file không chứng minh terminal. Rollback chỉ delta đã review, phục hồi cả cặp high/high cùng policy/tests/docs; giữ ledger/task đang chạy và không replay Unknown trước reconcile. Không dùng số vai trò hoặc exit 0 làm bằng chứng tiết kiệm quota; benchmark có rubric/ngân sách/observer trước chạy.
176: 
177: ## Kiểm chứng
178: 
179: ```bat
180: node --test tools/agents/tests/*.test.mjs
181: ```
182: 
183: Test cấu hình/route không chứng minh CLI/model đã thực chạy. Probe runtime dùng file hư cấu có mã không nằm trong prompt, yêu cầu CLI đọc bằng công cụ rồi trả mã; kiểm report/events/denial và exit. Báo riêng Codex, agy và Ruflo native task. Không nhận model tự khai hoặc HTTP200 là bằng chứng reasoning upstream.
184: 
185: Sau thay đổi đường dẫn, probe agy bằng mode accept-edits trong worktree mới dưới thư mục quy định: đọc fixture cục bộ có mã ngẫu nhiên, ghi đầu ra hư cấu trong scope, đối chiếu nội dung thật và denied_actions. Probe Codex/QC kiểm riêng mode read-only và đúng candidate. Mỗi probe có ID riêng và giữ runtime đã giao; chưa chạy/đang bị chặn ghi Not Run, không chuyển sang CLI khác để nhận kết quả đạt.
186: 
187: Đặt tệp trong worktree giải quyết phạm vi đường dẫn; quyền command/Bash của agy headless là capability riêng. Khi command bị denied, giữ Failed/Not Run cho phép kiểm cần command và ghi công cụ bị chặn; không suy thành lỗi đường dẫn, không tự mở allow-rule hoặc chuyển FE sang Codex. Probe bằng công cụ tệp chỉ chứng minh đọc/ghi tệp, không chứng minh git/build/test qua terminal đã được phép.
188: 
189: Suite đầy đủ có ca tạo Git repository hư cấu trong thư mục tạm rồi dọn đúng fixture đó. Host chạy suite trong môi trường cho phép tạo fixture. QC read-only giữ nguyên sandbox, dùng source/probe không ghi để kiểm độc lập và ghi Not Run nếu fixture bị EPERM; host bổ sung kết quả suite đủ trên đúng SHA. Bằng chứng đợt thiết lập tại [hồ sơ kiểm chứng](evidence/2026-11-17-agent-routing.md).
190: 
## PBC/docs/development/role-profiles.md
1: # Vai trò PBC
2: 
3: Đọc đúng mục vai trò được giao. CLI/model/effort chỉ duy trì trong [registry](../../config/agent-registry.json); bảng dưới mô tả trách nhiệm, không tự cấp quyền ngoài task.
4: 
5: **Ranh giới `Host` vs `dev_lead` vs `pm` vs `maintainer` (`humanOnly`):**
6: - **`Host`** là tác nhân điều hành ngoài CLI chạy launcher (`scripts\pbc-agent.cmd` / `scripts\ruflo.cmd`, gồm `lease-init`, `renew`, `reconcile`, `handoff`, `qc-verdict`, `accept`), kiểm đích thật ngoài `.codex`, duy trì lease TTL 2 giờ (`7200000` ms, `khaitran0903-primary`/`khaitran0903-backup`, activator `khaitran0903`, không daemon) theo [lease policy](policies/lease-policy-v1.json), đối soát inventory nghiệm thu/hồ sơ và gọi `accept` khi đủ gate; không phải một AI role trong registry và tách biệt với `dev_lead`.
7: - **`pm`** (`codex` / `max`) tiếp nhận, phân loại, rà trước có cấu trúc (`pmPreReview` khi được bật theo [authority policy](policies/authority-policy-v1.json): `pmPreReviewThenHumanGate: true`) trước khi trình `khaitran0903`, chốt phạm vi/acceptance/Ready trong quyền được giao, chủ trì xử lý khi chạm ngưỡng escalation **3/1/2** theo [escalation policy](policies/escalation-policy-v1.json) (lịch **24/7 liên tục UTC+7**, cùng quorum theo tác động) và thẩm định kết quả trước khi Host gọi `accept`; không tự ký thay gate con người hoặc thay quyền nghiệp vụ/D5 (vẫn giữ 2 cấp Hiệu trưởng → Chủ tịch HĐQT).
8: - **`dev_lead`** (`agy` / `gemini-4-hydrogen-xhigh`, effort `xhigh` riêng role) điều phối kỹ thuật, chốt phương án/bước chẩn đoán, thứ tự task và readiness; tách biệt với `Host`, không giả định headless agy có quyền command và **không** tự nâng quyền để dispatch/accept/release hoặc vượt trạng thái `Blocked` khi thiếu authority/lease hoặc chạm escalation. FE/UX/UI/Docs và default AGY giữ Hydrogen-high/high; nâng reasoning không mở thêm quyền. Nhãn chữ ký AI CLI trong Markdown (`PM (Codex CLI)`, `Lead (agy CLI)`) không thay xác nhận của con người tại human gate.
9: - **`maintainer`** (`humanOnly: true`, `khaitran0903`, `actorType: "human"`) duyệt các cửa nhạy cảm (`governance`, `business`, `delivery`), chấp nhận rủi ro từng ca UAT hợp lệ theo [waiver policy](policies/waiver-policy-v1.json) (`Production`/`main` cấm cứng `allowWaiver: false`), làm activator/backup policy của lease và giữ quyền merge/phát hành (`release` gate), tách biệt hoàn toàn với `accept`; không dispatch qua CLI.
10: 
11: ## pm
12: Tiếp nhận yêu cầu, phân loại (báo cáo, draft/spec, planning, thay đổi kỹ thuật, feature, incident), chốt phạm vi, `Ready` ước lượng vs `Ready` triển khai và acceptance từ yêu cầu đã giao; thực hiện `pmPreReview` trước human gate `khaitran0903` khi task/policy yêu cầu. Ghi nguồn, phụ thuộc, quyết định chờ và điều kiện Ready/Done. Không tự thêm phê duyệt người dùng cho quyền đã có hoặc thêm cấp duyệt lương mới; phần cần quyết định mới nêu cụ thể và tiếp tục việc độc lập.
13: 
14: Yêu cầu finding còn mơ hồ có hướng xử lý/chẩn đoán, owner và điều kiện đóng theo [quy trình chung](agent-orchestration.md#finding-resolution); xử lý scope/ưu tiên/quyết định trong quyền và chủ trì xử lý với quorum theo [escalation policy](policies/escalation-policy-v1.json) (ngưỡng 3/1/2, lịch 24/7 liên tục UTC+7). Đưa hành động cải tiến được chọn vào backlog, chốt mốc rà soát và người tiếp nhận; phân biệt tiếp nhận task nguồn với hiệu quả còn chờ đo theo [vòng cải tiến](agent-orchestration.md#improvement-loop). Giữ quyền verdict của QC và quyền nghiệp vụ/phát hành hiện hành; chữ ký AI CLI không thay human gate; dùng [ba nhóm báo cáo](agent-cli-quickstart.md#report-checklist).
15: 
16: ## dev_lead
17: Phân rã task, xác định owner, CLI, workdir, thứ tự phụ thuộc và reviewer theo [registry](../../config/agent-registry.json) và [delivery-planning 2.0.0](../../.agents/skills/delivery-planning/SKILL.md). Host thực thi các launcher theo kế hoạch; lead không giả định headless agy có quyền command và không thay Host vận hành hoặc human gate. Theo dõi finding/retest và điều kiện bàn giao, tránh giao đồng thời vào cùng checkout.
18: 
19: Điều phối khắc phục đến kết quả có thể kiểm chứng: cùng owner chọn phương án hoặc bước chẩn đoán, vùng tác động, `rootIssueId`, evidence và điều kiện đóng trước giao sửa theo [xử lý finding](agent-orchestration.md#finding-resolution). Đối soát [ba câu hỏi giao việc](agent-cli-quickstart.md#dispatch-checklist) (bao gồm `Ready` ước lượng vs triển khai), tự kiểm delta/điều kiện đóng trước bàn giao QC. Theo [ma trận phối hợp](agent-orchestration.md#coordination-matrix), chủ trì bài học, giao mỗi hành động cải tiến một owner, thời hạn/mốc kiểm và reviewer, theo dõi [hiệu quả](agent-orchestration.md#improvement-loop); không ký thay verdict QC và không tự tăng quyền khi Coordinator/PM vắng. Báo cáo theo [ba nhóm](agent-cli-quickstart.md#report-checklist).
20: 
21: ## architect
22: Giữ ranh giới nguyên khối .NET/React, schema/contract và tương thích theo quyết định PBC. Xem thay đổi có cần abstraction hoặc ADR không, không kéo hệ phân tán ITS sang PBC.
23: 
24: Finding thiết kế nêu lựa chọn/hệ quả, hướng xử lý hoặc phép xác minh còn thiếu theo [quy trình chung](agent-orchestration.md#finding-resolution). Đóng góp bài học thiết kế, cập nhật ADR/contract theo thẩm quyền và kiểm hiệu quả được giao; báo cáo theo [ba nhóm](agent-cli-quickstart.md#report-checklist).
## PBC/docs/development/approvals/devlead-xhigh-20261203-authorization.json
1: {
2:   "schemaVersion": 1,
3:   "recordType": "owner-chat-authorization-transcription",
4:   "targetRevision": "PBC-DEVLEAD-XHIGH-20261203-v1",
5:   "actorId": "khaitran0903",
6:   "actorType": "human",
7:   "authorizationSource": "Direct user messages in the Codex chat that chaired CLI-ROUTING-MEETING-20261203",
8:   "statements": [
9:     "Anh đồng ý! Em chủ trì triển khai xong, merge local + orgin nhánh main nha.",
10:     "tiếp tục đi em"
11:   ],
12:   "scope": [
13:     "config/agent-registry.json",
14:     "tools/agents/policy.mjs",
15:     "tools/agents/tests/routing.test.mjs",
16:     "docs/development/agent-cli-quickstart.md",
17:     "docs/development/role-profiles.md"
18:   ],
19:   "authorizedActions": ["implement scoped Dev Lead xhigh model-effort routing", "run neutral read-only launcher pilot and verification", "commit scoped changes", "merge and synchronize main with origin"],
20:   "preservedDefaults": ["BA and QA remain pilot-only for AGY", "OpenCode stays disabled as PBC worker", "FE/UX/UI/Docs keep AGY high", "no application, business, permission or production deployment changes"],
21:   "pmPreReview": "AI PM Approved PBC-DEVLEAD-XHIGH-20261203-v1 before source edits; full output retained in agent-skills/reports/2026-12-03-routing-implementation/pm-pre-review.md",
22:   "limitations": "This file records actual chat authorization, not an independently signed approval or retroactive acceptance. No user-message timestamp is invented. Existing application approvals and unrelated work are unchanged."
23: }
24: 
## Diff
diff --git a/config/agent-registry.json b/config/agent-registry.json
index c98f13f..4c8a61b 100644
--- a/config/agent-registry.json
+++ b/config/agent-registry.json
@@ -11,7 +11,7 @@
   "ruflo": { "version": "3.71.4", "runtime": "pbc-ruflo-native-cli", "nativeExecution": false },
   "roles": {
     "pm": { "cli": "codex", "effort": "max", "skills": ["pbc-delivery-planning", "delivery-planning"] },
-    "dev_lead": { "cli": "agy", "skills": ["pbc-delivery-planning", "delivery-planning"] },
+    "dev_lead": { "cli": "agy", "model": "gemini-4-hydrogen-xhigh", "effort": "xhigh", "skills": ["pbc-delivery-planning", "delivery-planning"] },
     "architect": { "cli": "codex", "skills": ["pbc-dotnet-clean-architecture", "pbc-ui-design-system"] },
     "ba": { "cli": "codex", "effort": "max", "skills": ["pbc-delivery-planning", "delivery-planning", "pbc-requirements-analysis", "requirements-analysis", "ba-mockup-review"] },
     "data": { "cli": "codex", "skills": ["pbc-dotnet-clean-architecture", "pbc-qa-test-design", "qa-test-design"] },
diff --git a/docs/development/agent-cli-quickstart.md b/docs/development/agent-cli-quickstart.md
index 505cd84..3d160c4 100644
--- a/docs/development/agent-cli-quickstart.md
+++ b/docs/development/agent-cli-quickstart.md
@@ -164,7 +164,15 @@ Các mã lỗi kiểm soát chính tại `policy.mjs`: `APPROVAL_REQUIRED_MISSIN
 
 Codex dùng `codex.exe exec --model <model> -c model_reasoning_effort=<effort> --sandbox <mode> --ephemeral --json -o <report> -` và đọc prompt bằng stdin trên runner CMD. Không dùng `.ps1`, provider prefix `9router/`, variant hoặc cờ bỏ sandbox.
 
-agy dùng `agy.exe --dangerously-skip-permissions --model <model> --effort high --mode plan|accept-edits --output-format json --print-timeout <task-timeout-seconds>s -p <chỉ dẫn đọc task>`. Cờ `--dangerously-skip-permissions` cho agy headless đã được tiếp nhận tại commit `b2287b0`; không áp dụng cho Codex. Thời hạn print đồng bộ ngân sách task, mặc định 1800s; không còn giới hạn riêng 180s. Plan dùng cho read-only nhưng vẫn phải đối chiếu output và hành vi; không coi exit0/JSON SUCCESS là công cụ đã được cấp. `denied_actions` làm task Failed. Không tự thêm cờ quyền khác hoặc sửa permissions để vượt denial.
+agy dùng `agy.exe --dangerously-skip-permissions --model <resolved-model> --effort <resolved-effort> --mode plan|accept-edits --output-format json --print-timeout <task-timeout-seconds>s -p <chỉ dẫn đọc task>`. Dev Lead dùng riêng `gemini-4-hydrogen-xhigh/xhigh`; FE/UX/UI/Docs và mặc định CLI AGY vẫn `gemini-4-hydrogen-high/high`. Không kết hợp model `-high` với effort `xhigh` hoặc ngược lại. Cờ `--dangerously-skip-permissions` cho agy headless đã được tiếp nhận tại commit `b2287b0`; không áp dụng cho Codex. Thời hạn print đồng bộ ngân sách task, mặc định 1800s; không còn giới hạn riêng 180s. Plan dùng cho read-only nhưng vẫn phải đối chiếu output và hành vi; không coi exit0/JSON SUCCESS là công cụ đã được cấp. `denied_actions` làm task Failed. Không tự thêm cờ quyền khác hoặc sửa permissions để vượt denial.
+
+### Dev Lead xhigh và task đã tồn tại
+
+Model/effort có thứ tự task override → role nếu vẫn cùng CLI → default của CLI đích. Đổi CLI không mang model/effort role cũ. Chỉ cặp Hydrogen xhigh/xhigh của `dev_lead` được thêm vào policy; BA/QA chưa đổi mặc định, OpenCode vẫn disabled. Pilot BA hoặc QA design/oracle bằng AGY/high dùng `task.execution` được giao, không giả có role/schema QA mới. Expected phải có nguồn độc lập cả diễn giải BA lẫn implementation; execution/terminal cần capability riêng.
+
+Không tự suy variant từ effort: muốn Dev Lead về baseline high phải override **cả** `model: gemini-4-hydrogen-high` và `effort: high`. Override mỗi effort high hoặc mỗi model high khi nửa còn lại kế thừa xhigh bị từ chối `EFFORT_INVALID` trước spawn. Không hạ effort/fallback để vượt lỗi. Task đã dispatch giữ binding/argv/policyHash trong record, không resolve lại bằng default mới khi reconcile; task legacy chưa dispatch cần pin cặp từ revision nguồn nếu muốn giữ baseline. Thiếu nguồn thì giữ câu hỏi migration có owner, không tự đoán.
+
+Nghiệm thu routing gồm regression/argv và smoke read-only qua launcher, đúng candidate và fixture hư cấu có mã ngoài prompt. Chuỗi bằng chứng: yêu cầu → resolver → argv → native response/metadata; CLI nhận cờ không chứng minh backend reasoning thực tế hoặc chất lượng tăng. Probe write/command/build/DB chỉ khi cần và có quyền; đọc/ghi file không chứng minh terminal. Rollback chỉ delta đã review, phục hồi cả cặp high/high cùng policy/tests/docs; giữ ledger/task đang chạy và không replay Unknown trước reconcile. Không dùng số vai trò hoặc exit 0 làm bằng chứng tiết kiệm quota; benchmark có rubric/ngân sách/observer trước chạy.
 
 ## Kiểm chứng
 
diff --git a/docs/development/role-profiles.md b/docs/development/role-profiles.md
index 7f474f4..8b8a55f 100644
--- a/docs/development/role-profiles.md
+++ b/docs/development/role-profiles.md
@@ -5,7 +5,7 @@
 **Ranh giới `Host` vs `dev_lead` vs `pm` vs `maintainer` (`humanOnly`):**
 - **`Host`** là tác nhân điều hành ngoài CLI chạy launcher (`scripts\pbc-agent.cmd` / `scripts\ruflo.cmd`, gồm `lease-init`, `renew`, `reconcile`, `handoff`, `qc-verdict`, `accept`), kiểm đích thật ngoài `.codex`, duy trì lease TTL 2 giờ (`7200000` ms, `khaitran0903-primary`/`khaitran0903-backup`, activator `khaitran0903`, không daemon) theo [lease policy](policies/lease-policy-v1.json), đối soát inventory nghiệm thu/hồ sơ và gọi `accept` khi đủ gate; không phải một AI role trong registry và tách biệt với `dev_lead`.
 - **`pm`** (`codex` / `max`) tiếp nhận, phân loại, rà trước có cấu trúc (`pmPreReview` khi được bật theo [authority policy](policies/authority-policy-v1.json): `pmPreReviewThenHumanGate: true`) trước khi trình `khaitran0903`, chốt phạm vi/acceptance/Ready trong quyền được giao, chủ trì xử lý khi chạm ngưỡng escalation **3/1/2** theo [escalation policy](policies/escalation-policy-v1.json) (lịch **24/7 liên tục UTC+7**, cùng quorum theo tác động) và thẩm định kết quả trước khi Host gọi `accept`; không tự ký thay gate con người hoặc thay quyền nghiệp vụ/D5 (vẫn giữ 2 cấp Hiệu trưởng → Chủ tịch HĐQT).
-- **`dev_lead`** (`agy` / `gemini-4-hydrogen-high`) điều phối kỹ thuật, chốt phương án/bước chẩn đoán, thứ tự task và readiness; tách biệt với `Host`, không giả định headless agy có quyền command và **không** tự nâng quyền để dispatch/accept/release hoặc vượt trạng thái `Blocked` khi thiếu authority/lease hoặc chạm escalation. Nhãn chữ ký AI CLI trong Markdown (`PM (Codex CLI)`, `Lead (agy CLI)`) không thay xác nhận của con người tại human gate.
+- **`dev_lead`** (`agy` / `gemini-4-hydrogen-xhigh`, effort `xhigh` riêng role) điều phối kỹ thuật, chốt phương án/bước chẩn đoán, thứ tự task và readiness; tách biệt với `Host`, không giả định headless agy có quyền command và **không** tự nâng quyền để dispatch/accept/release hoặc vượt trạng thái `Blocked` khi thiếu authority/lease hoặc chạm escalation. FE/UX/UI/Docs và default AGY giữ Hydrogen-high/high; nâng reasoning không mở thêm quyền. Nhãn chữ ký AI CLI trong Markdown (`PM (Codex CLI)`, `Lead (agy CLI)`) không thay xác nhận của con người tại human gate.
 - **`maintainer`** (`humanOnly: true`, `khaitran0903`, `actorType: "human"`) duyệt các cửa nhạy cảm (`governance`, `business`, `delivery`), chấp nhận rủi ro từng ca UAT hợp lệ theo [waiver policy](policies/waiver-policy-v1.json) (`Production`/`main` cấm cứng `allowWaiver: false`), làm activator/backup policy của lease và giữ quyền merge/phát hành (`release` gate), tách biệt hoàn toàn với `accept`; không dispatch qua CLI.
 
 ## pm
diff --git a/tools/agents/policy.mjs b/tools/agents/policy.mjs
index 522f1b3..e320af2 100644
--- a/tools/agents/policy.mjs
+++ b/tools/agents/policy.mjs
@@ -25,10 +25,17 @@ export function resolveRole(role, override = {}) {
   if (registry.disabledClis.includes(cli)) fail('CLI_DISABLED');
   const base = registry.clis[cli];
   if (!base) fail('CLI_NOT_CONFIGURED');
-  const model = override.model ?? base.model;
+  const model = override.model ?? (cli === item.cli ? item.model : undefined) ?? base.model;
   const effort = override.effort ?? (cli === item.cli ? item.effort : undefined) ?? base.effort;
   if (!/^[a-z0-9][a-z0-9._/-]{0,99}$/iu.test(model)) fail('MODEL_INVALID');
-  if (!(cli === 'codex' ? ['none', 'minimal', 'low', 'medium', 'high', 'xhigh', 'max'] : ['high']).includes(effort)) fail('EFFORT_INVALID');
+  if (cli === 'codex') {
+    if (!['none', 'minimal', 'low', 'medium', 'high', 'xhigh', 'max'].includes(effort)) fail('EFFORT_INVALID');
+  } else if (cli === 'agy') {
+    // Only the reviewed Hydrogen pairs are enabled; CLI support alone is not policy.
+    const baseline = model === 'gemini-4-hydrogen-high' && effort === 'high';
+    const leadXhigh = role === 'dev_lead' && model === 'gemini-4-hydrogen-xhigh' && effort === 'xhigh';
+    if (!baseline && !leadXhigh) fail('EFFORT_INVALID');
+  } else fail('CLI_NOT_CONFIGURED');
   return { ownerRole: role, cli, model, effort, executable: base.executable, readOnly: !!item.readOnly, skills: item.skills };
 }
 export function shellPath(value) {
diff --git a/tools/agents/tests/routing.test.mjs b/tools/agents/tests/routing.test.mjs
index 236c2a1..8957af6 100644
--- a/tools/agents/tests/routing.test.mjs
+++ b/tools/agents/tests/routing.test.mjs
@@ -12,16 +12,43 @@ test('prefix selects the actual runtime and keeps the requested work', () => {
   for (const input of ['Ruflo:', 'ITS: sửa', 'tài liệu ghi Ruflo: sửa']) assert.throws(() => routeRequest(input));
 });
 
-test('every active role uses the adopted ITS CLI and effort', () => {
-  const expected = { pm: ['codex', 'max'], ba: ['codex', 'max'], be: ['codex', 'high'], platform: ['codex', 'high'], architect: ['codex', 'xhigh'], data: ['codex', 'xhigh'], qa: ['codex', 'xhigh'], qc: ['codex', 'xhigh'], security: ['codex', 'xhigh'], dev_lead: ['agy', 'high'], ux_ui: ['agy', 'high'], fe: ['agy', 'high'], docs: ['agy', 'high'] };
+test('Dev Lead alone uses Hydrogen xhigh; other adopted bindings stay unchanged', () => {
+  const expected = { pm: ['codex', 'max'], ba: ['codex', 'max'], be: ['codex', 'high'], platform: ['codex', 'high'], architect: ['codex', 'xhigh'], data: ['codex', 'xhigh'], qa: ['codex', 'xhigh'], qc: ['codex', 'xhigh'], security: ['codex', 'xhigh'], dev_lead: ['agy', 'xhigh'], ux_ui: ['agy', 'high'], fe: ['agy', 'high'], docs: ['agy', 'high'] };
   for (const [role, values] of Object.entries(expected)) {
     const binding = resolveRole(role);
     assert.deepEqual([binding.cli, binding.effort], values, role);
-    assert.equal(binding.model, binding.cli === 'codex' ? 'gpt-6.1-sol' : 'gemini-4-hydrogen-high');
+    assert.equal(binding.model, binding.cli === 'codex' ? 'gpt-6.1-sol' : role === 'dev_lead' ? 'gemini-4-hydrogen-xhigh' : 'gemini-4-hydrogen-high');
   }
   assert.throws(() => resolveRole('maintainer'), { code: 'ROLE_HUMAN_ONLY' });
 });
 
+test('role model and effort apply only on the same CLI; task overrides must form a supported pair', () => {
+  const lead = resolveRole('dev_lead');
+  assert.deepEqual([lead.cli, lead.model, lead.effort], ['agy', 'gemini-4-hydrogen-xhigh', 'xhigh']);
+  const baseline = resolveRole('dev_lead', { model: 'gemini-4-hydrogen-high', effort: 'high' });
+  assert.deepEqual([baseline.model, baseline.effort], ['gemini-4-hydrogen-high', 'high']);
+  const codex = resolveRole('dev_lead', { cli: 'codex' });
+  assert.deepEqual([codex.cli, codex.model, codex.effort], ['codex', 'gpt-6.1-sol', 'xhigh']);
+  const taskOverride = resolveRole('dev_lead', { cli: 'codex', model: 'gpt-6.1-sol', effort: 'high' });
+  assert.deepEqual([taskOverride.model, taskOverride.effort], ['gpt-6.1-sol', 'high']);
+  for (const role of ['ba', 'qa']) {
+    const pilot = resolveRole(role, { cli: 'agy' });
+    assert.deepEqual([pilot.model, pilot.effort], ['gemini-4-hydrogen-high', 'high']);
+  }
+  for (const override of [
+    { effort: 'high' }, { model: 'gemini-4-hydrogen-high' },
+    { model: 'gemini-4-hydrogen-high', effort: 'xhigh' },
+    { model: 'gemini-4-hydrogen-xhigh', effort: 'high' },
+    { model: 'gemini-4-hydrogen-medium', effort: 'medium' },
+    { model: 'unsupported-model', effort: 'high' }, { effort: 'max' },
+  ]) assert.throws(() => resolveRole('dev_lead', override), { code: 'EFFORT_INVALID' });
+  for (const role of ['ux_ui', 'fe', 'docs', 'ba', 'qa', 'platform']) {
+    assert.throws(() => resolveRole(role, { cli: 'agy', model: 'gemini-4-hydrogen-xhigh', effort: 'xhigh' }), { code: 'EFFORT_INVALID' });
+  }
+  assert.throws(() => resolveRole('dev_lead', { cli: 'opencode' }), { code: 'CLI_DISABLED' });
+  assert.throws(() => resolveRole('dev_lead', { model: 'gpt&whoami' }), { code: 'MODEL_INVALID' });
+});
+
 test('an explicit CLI uses defaults of that CLI, not overrides for the old CLI', () => {
   assert.equal(resolveRole('be', { cli: 'agy' }).effort, 'high');
   assert.equal(resolveRole('docs', { cli: 'codex' }).effort, 'xhigh');
@@ -61,6 +88,8 @@ test('commands pass resolved model and effort as actual CLI flags with file-base
   assert.match(codex, /- < "D:\\PBC space\\task.md"/u);
   const agy = commandLine(resolveRole('fe'), files);
   assert.match(agy, /--model gemini-4-hydrogen-high --effort high --mode plan/u);
+  assert.match(commandLine(resolveRole('dev_lead'), files), /--model gemini-4-hydrogen-xhigh --effort xhigh --mode plan/u);
+  assert.match(commandLine(resolveRole('dev_lead'), { ...files, mode: 'workspace-write' }), /--model gemini-4-hydrogen-xhigh --effort xhigh --mode accept-edits/u);
   // b2287b0 adopted this flag for agy headless only; Codex keeps its sandbox.
   for (const role of Object.keys(registry.roles).filter(role => !registry.roles[role].humanOnly)) {
     const binding = resolveRole(role);
@@ -80,6 +109,16 @@ test('commands pass resolved model and effort as actual CLI flags with file-base
   assert.throws(() => commandLine(resolveRole('be'), { ...files, promptFile: 'D:\\%injection%\\file' }), { code: 'UNSAFE_SHELL_PATH' });
 });
 
+test('a recorded high binding stays pinned when rendering an existing attempt after the default changes', () => {
+  const recorded = { ownerRole: 'dev_lead', cli: 'agy', model: 'gemini-4-hydrogen-high', effort: 'high', executable: 'agy.exe', readOnly: false, skills: [] };
+  const before = structuredClone(recorded);
+  const command = commandLine(recorded, files);
+  assert.match(command, /--model gemini-4-hydrogen-high --effort high --mode plan/u);
+  assert.doesNotMatch(command, /xhigh/u);
+  assert.deepEqual(recorded, before);
+  assert.equal(resolveRole('dev_lead').effort, 'xhigh');
+});
+
 test('denied actions and sibling paths cannot pass verification', () => {
   assert.equal(hasDeniedActions({ status: 'SUCCESS', result: { denied_actions: ['command'] } }), true);
   assert.equal(hasDeniedActions({ denied_actions: [] }), false);
