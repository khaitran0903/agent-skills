import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { spawn, execFileSync } from 'node:child_process';

const reportRoot = fs.realpathSync(path.dirname(fileURLToPath(import.meta.url)));
if (reportRoot.toLowerCase().split(/[\\/]+/).includes('.codex')) throw new Error('Forbidden report destination');
const candidateRoot = fs.realpathSync(process.cwd());
const reportLabel = 'agent-skills/reports/2026-12-03-routing-implementation/qc-independent';
const candidateLabel = 'PBC/worktree/pbc-devlead-xhigh-20261203';
const files = [
  'config/agent-registry.json', 'tools/agents/policy.mjs', 'tools/agents/tests/routing.test.mjs',
  'docs/development/agent-cli-quickstart.md', 'docs/development/role-profiles.md',
  'docs/development/approvals/devlead-xhigh-20261203-authorization.json',
  'tools/agents/cli.mjs', 'tools/agents/ruflo.mjs', 'scripts/pbc-agent.cmd', 'AGENTS.md',
  'docs/development/agent-orchestration.md',
  'docs/development/rbac-matrix-execution-evaluation-acceptance-plan.md',
  'tools/agents/tests/governance.test.mjs'
];
const git = args => execFileSync('git.exe', args, { cwd: candidateRoot, encoding: 'utf8', windowsHide: true }).trim();
const snapshot = () => ({
  targetRevision: 'PBC-DEVLEAD-XHIGH-20261203-v1', head: git(['rev-parse', 'HEAD']),
  branch: git(['branch', '--show-current']), checkout: candidateLabel,
  status: git(['status', '--short', '--branch']), observedAt: new Date().toISOString(),
  node: process.version, platform: process.platform,
  files: files.map(file => ({ path: 'PBC/' + file, sha256: crypto.createHash('sha256').update(fs.readFileSync(path.join(candidateRoot, file))).digest('hex') }))
});
const redact = text => (text ?? '')
  .replaceAll(reportRoot, reportLabel).replaceAll(reportRoot.replaceAll('\\', '/'), reportLabel)
  .replaceAll(candidateRoot, candidateLabel).replaceAll(candidateRoot.replaceAll('\\', '/'), candidateLabel)
  .replaceAll('file:///agent-skills/', 'agent-skills/')
  .replaceAll('..\\..\\..\\agent-skills\\', 'agent-skills/')
  .replace(/\b[A-Z]:[\\/][^\r\n)\]]+/g, '[local-path]');
const save = (name, data) => fs.writeFileSync(path.join(reportRoot, name), JSON.stringify(data, null, 2) + '\n');

function run(name, args, negative = false) {
  return new Promise(resolve => {
    const env = { ...process.env }; delete env.PBC_QC_NEGATIVE_CONTROL;
    if (negative) env.PBC_QC_NEGATIVE_CONTROL = '1';
    const startedAt = new Date().toISOString();
    const child = spawn(process.execPath, args, { cwd: candidateRoot, env, windowsHide: true });
    let stdout = '', stderr = '', error = null, timeout = false;
    const timer = setTimeout(() => { timeout = true; child.kill(); }, 60000);
    child.stdout.setEncoding('utf8').on('data', chunk => { stdout += chunk; });
    child.stderr.setEncoding('utf8').on('data', chunk => { stderr += chunk; });
    child.on('error', cause => { error = redact(cause.message); });
    child.on('close', (exitCode, signal) => {
      clearTimeout(timer);
      const result = {
        command: ['node', ...args.map(arg => redact(arg).replaceAll('\\', '/'))], cwd: candidateLabel,
        pathNote: 'Controller resolves the labeled external harness path.',
        faultInjection: negative ? 'QC-01 oracle expects Dev Lead high instead of xhigh; candidate files are untouched.' : 'None; negative-control environment variable absent.',
        startedAt, finishedAt: new Date().toISOString(), exitCode, signal, timeout, error,
        stdout: redact(stdout), stderr: redact(stderr)
      };
      save(name, result); resolve(result);
    });
  });
}

const before = snapshot(); save('snapshot-final-before.json', before);
const harness = path.join(reportRoot, 'independent-routing.test.mjs');
const negative = await run('negative-control-observation.json', ['--test', '--test-name-pattern', 'QC-01', harness], true);
const results = await Promise.all([
  run('routing-suite-observation.json', ['--test', 'tools/agents/tests/routing.test.mjs']),
  run('independent-suite-observation.json', ['--test', harness])
]);
const after = snapshot(); save('snapshot-final-after.json', after);
const stable = before.head === after.head && JSON.stringify(before.files) === JSON.stringify(after.files);
const summary = {
  candidateCommit: after.head, candidateStableDuringRun: stable,
  negativeControl: { expectedExitCode: 1, observedExitCode: negative.exitCode },
  suites: results.map(result => ({ command: result.command, exitCode: result.exitCode, stdout: result.stdout })),
  verdict: stable && negative.exitCode === 1 && !negative.error && !negative.timeout && results.every(result => result.exitCode === 0 && !result.error && !result.timeout) ? 'Passed' : 'Failed'
};
save('final-test-summary.json', summary);
console.log(JSON.stringify(summary, null, 2));
if (summary.verdict !== 'Passed') process.exitCode = 1;
