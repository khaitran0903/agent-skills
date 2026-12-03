"""Verify final documentation/package delta without repeating unaffected sync suite."""
import hashlib
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile

root = Path.cwd().resolve()
report = (root / 'reports/2026-12-03-implementation').resolve()
assert report.is_relative_to(root) and '.codex' not in [p.lower() for p in report.parts]
env = os.environ.copy()
env.update(PYTHONUTF8='1', PYTHONIOENCODING='utf-8', PYTHONPATH=os.environ.get('AGENT_SKILLS_VALIDATION_DEPS', ''))
checks = []


def run(label, args, cwd=root):
    p = subprocess.run(args, cwd=cwd, env=env, capture_output=True, text=True, encoding='utf-8')
    out = p.stdout + p.stderr
    for absolute in (str(root), str(Path.home()), sys.executable):
        out = out.replace(absolute, '[environment]')
    (report / (label + '.log')).write_text(out, encoding='utf-8')
    assert p.returncode == 0, out
    checks.append({'check': label, 'exit': 0, 'passed': True, 'evidence': 'reports/2026-12-03-implementation/' + label + '.log'})
    return p.stdout


run('delta-validator', [sys.executable, 'tools/skills.py', 'validate'])
for name in ('coordinator-intake', 'delivery-planning'):
    run('delta-' + name + '-quick-validate', [sys.executable, '-X', 'utf8', str(Path.home() / '.codex/skills/.system/skill-creator/scripts/quick_validate.py'), str(root / 'skills' / name)])
with tempfile.TemporaryDirectory(prefix='collaboration-delta-') as tmp:
    scratch = Path(tmp).resolve()
    assert '.codex' not in [p.lower() for p in scratch.parts]
    source, project = scratch / 'source', scratch / 'project'
    source.mkdir()
    project.mkdir()
    for name in ('skills', 'tools'):
        shutil.copytree(root / name, source / name, ignore=shutil.ignore_patterns('__pycache__'))
    shutil.copy2(root / 'catalog.json', source / 'catalog.json')
    def git(*args):
        return subprocess.check_output(['git', '-C', str(source), *args], stderr=subprocess.STDOUT, text=True)
    git('init', '-q')
    git('config', 'user.name', 'Isolated Delta Pilot')
    git('config', 'user.email', 'pilot@example.invalid')
    git('config', 'core.autocrlf', 'false')
    git('add', '.')
    git('commit', '-qm', 'Final candidate fixture')
    args = [sys.executable, str(source / 'tools/skills.py'), 'sync', '--project', str(project), '--skill', 'delivery-planning', '--skill', 'ui-design-system']
    preview = run('delta-readme-preview', args, cwd=source)
    readme = (root / 'README.md').read_text(encoding='utf-8')
    example = readme.split('```text\n', 1)[1].split('```', 1)[0].strip()
    assert preview.strip() == example, 'README example differs from actual preview'
    assert not (project / '.agents').exists(), 'Preview wrote a package'
    # Independent installation of changed packages with exact final bytes.
    for name in ('coordinator-intake', 'delivery-planning'):
        isolated = scratch / ('isolated-' + name)
        isolated.mkdir()
        run('delta-install-' + name, [sys.executable, str(source / 'tools/skills.py'), 'sync', '--project', str(isolated), '--skill', name, '--apply'], cwd=source)
        packages = isolated / '.agents/skills'
        assert [p.name for p in packages.iterdir()] == [name]
        lock = json.loads((isolated / '.agents/agent-skills.lock.json').read_text(encoding='utf-8'))
        for relative, digest in lock['skills'][name]['files'].items():
            content = (packages / name / relative).read_bytes()
            assert content == (root / 'skills' / name / relative).read_bytes()
            assert hashlib.sha256(content).hexdigest() == digest
        assert not (isolated / 'docs').exists() and not (isolated / 'profiles').exists()
checks.append({'check': 'delta-readme-and-isolated-byte-assertions', 'passed': True,
               'observed': 'README preview matches actual stdout; both final packages installed alone with exact source and lock hashes; no sibling/docs/profile dependency'})
(report / 'delta-checks.json').write_text(json.dumps({'candidate': 'candidate-2', 'checks': checks, 'limits': 'No agent/adapter runtime claims from filesystem checks'}, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
print(json.dumps({'checks': len(checks), 'passed': True}))
