"""Task-local verification; no changes to distributed tools or consuming projects."""
import hashlib
import importlib.util
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import time
from unittest.mock import patch

ROOT = Path.cwd().resolve()
REPORT = (ROOT / 'reports/2026-12-03-implementation').resolve()
assert REPORT.is_relative_to(ROOT) and '.codex' not in [p.lower() for p in REPORT.parts]
os.environ['PYTHONUTF8'] = '1'
os.environ['PYTHONIOENCODING'] = 'utf-8'
records = []


def clean(value):
    for name in [str(ROOT), ROOT.as_posix(), str(Path.home()), Path.home().as_posix(), sys.executable]:
        value = value.replace(name, '[environment]')
    return value


def run(label, args, cwd=ROOT, expected=0):
    start = time.monotonic()
    p = subprocess.run(args, cwd=cwd, capture_output=True, text=True, encoding='utf-8', errors='replace')
    output = clean(p.stdout + p.stderr)
    (REPORT / (label + '.log')).write_text(output, encoding='utf-8')
    records.append({'check': label, 'exit': p.returncode, 'expected_exit': expected,
                    'passed': p.returncode == expected, 'seconds': round(time.monotonic() - start, 3),
                    'evidence': 'reports/2026-12-03-implementation/' + label + '.log'})
    if p.returncode != expected:
        raise AssertionError(label + ': ' + output[-1500:])
    return p


def digest_files(folder):
    return {p.relative_to(folder).as_posix(): hashlib.sha256(p.read_bytes()).hexdigest()
            for p in folder.rglob('*') if p.is_file()}


try:
    run('validator', [sys.executable, 'tools/skills.py', 'validate'])
    run('unittest', [sys.executable, '-m', 'unittest', 'discover', '-s', 'tests', '-v'])
    env = os.environ.copy()
    env['PYTHONPATH'] = os.environ.get('AGENT_SKILLS_VALIDATION_DEPS', '')
    for name in ('coordinator-intake', 'delivery-planning'):
        start = time.monotonic()
        p = subprocess.run([sys.executable, '-X', 'utf8', str(Path.home() / '.codex/skills/.system/skill-creator/scripts/quick_validate.py'),
                            str(ROOT / 'skills' / name)], env=env, capture_output=True, text=True, encoding='utf-8')
        (REPORT / (name + '-quick-validate.log')).write_text(clean(p.stdout + p.stderr), encoding='utf-8')
        assert p.returncode == 0, p.stderr
        records.append({'check': name + '-quick-validate', 'passed': True, 'seconds': round(time.monotonic() - start, 3)})
    catalog = json.loads((ROOT / 'catalog.json').read_text(encoding='utf-8'))
    readme = (ROOT / 'README.md').read_text(encoding='utf-8')
    changelog = (ROOT / 'CHANGELOG.md').read_text(encoding='utf-8')
    assert f"/badge/release-{catalog['release']}-" in readme and f"Bản `{catalog['release']}`" in readme
    assert f"/badge/skills-{len(catalog['skills'])}-" in readme
    assert f"## {catalog['release']} — " in changelog
    records.append({'check': 'release-metadata', 'passed': True, 'release': catalog['release'], 'packages': len(catalog['skills'])})

    with tempfile.TemporaryDirectory(prefix='collaboration-pilot-') as scratch_name:
        scratch = Path(scratch_name).resolve()
        assert '.codex' not in [p.lower() for p in scratch.parts]
        source, project = scratch / 'source', scratch / 'project'
        source.mkdir()
        project.mkdir()
        # Create a baseline Git source from committed bytes, then overlay candidate.
        paths = subprocess.check_output(['git', 'ls-tree', '-r', '--name-only', 'HEAD', '--', 'skills', 'tools/skills.py', 'catalog.json'], cwd=ROOT, text=True).splitlines()
        for relative in paths:
            target = source / relative
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(subprocess.check_output(['git', 'show', 'HEAD:' + relative], cwd=ROOT))
        def git(*args):
            return subprocess.check_output(['git', '-C', str(source), *args], stderr=subprocess.STDOUT, text=True).strip()
        git('init', '-q')
        git('config', 'user.name', 'Isolated Candidate Pilot')
        git('config', 'user.email', 'pilot@example.invalid')
        git('config', 'core.autocrlf', 'false')
        git('add', '.')
        git('commit', '-qm', 'Baseline fixture')
        old_commit = git('rev-parse', 'HEAD')
        def sync(label, names=(), apply=False, expected=0, dest=project):
            args = [sys.executable, str(source / 'tools/skills.py'), 'sync', '--project', str(dest)]
            for name in names:
                args.extend(['--skill', name])
            if apply:
                args.append('--apply')
            return run(label, args, cwd=source, expected=expected)
        sync('pilot-baseline-install', ('coordinator-intake', 'delivery-planning'), True)
        old_state = digest_files(project)
        shutil.copytree(ROOT / 'skills', source / 'skills', dirs_exist_ok=True, ignore=shutil.ignore_patterns('__pycache__'))
        shutil.copy2(ROOT / 'catalog.json', source / 'catalog.json')
        sync('pilot-dirty-source-rejected', expected=1)
        assert digest_files(project) == old_state
        git('add', '.')
        git('commit', '-qm', 'Candidate fixture (not a user repository commit)')
        candidate_commit = git('rev-parse', 'HEAD')
        sync('pilot-preview', ('coordinator-intake',))
        assert digest_files(project) == old_state
        sync('pilot-partial-upgrade', ('coordinator-intake',), True)
        lock = json.loads((project / '.agents/agent-skills.lock.json').read_text(encoding='utf-8'))
        assert lock['skills']['coordinator-intake']['version'] == '2.1.0'
        assert lock['skills']['delivery-planning']['version'] == '2.0.0'
        assert lock['skills']['delivery-planning']['upstream_commit'] == old_commit
        sync('pilot-both-upgrade', apply=True)
        good_state = digest_files(project)
        local_file = project / '.agents/skills/delivery-planning/SKILL.md'
        original = local_file.read_bytes()
        local_file.write_bytes(original + b'\nLocal user change\n')
        dirty_state = digest_files(project)
        sync('pilot-local-edit-rejected', apply=True, expected=1)
        assert digest_files(project) == dirty_state
        local_file.write_bytes(original)
        git('checkout', '-q', old_commit)
        sync('pilot-rollback', apply=True)
        assert digest_files(project) == old_state
        git('checkout', '-q', candidate_commit)
        # Exercise a real filesystem write failure after the first package write.
        spec = importlib.util.spec_from_file_location('candidate_tool', source / 'tools/skills.py')
        tool = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(tool)
        from types import SimpleNamespace
        args = SimpleNamespace(project=str(project), skill=None, apply=True)
        before_bytes = {p.relative_to(project): p.read_bytes() for p in project.rglob('*') if p.is_file()}
        actual_write = Path.write_bytes
        call_count = [0]
        def fail_second_write(file, content):
            if file.is_relative_to(project / '.agents/skills'):
                call_count[0] += 1
                if call_count[0] == 2:
                    raise OSError('Injected disk write failure after first package write')
            return actual_write(file, content)
        import contextlib
        import io
        log = io.StringIO()
        with contextlib.redirect_stdout(log):
            try:
                with patch.object(Path, 'write_bytes', fail_second_write):
                    tool.sync(args)
            except OSError as error:
                assert 'Injected' in str(error)
            else:
                raise AssertionError('Write injection did not fire')
        assert call_count[0] == 2 and digest_files(project) != old_state
        (REPORT / 'pilot-partial-write.log').write_text(clean(log.getvalue()) + '\nInjected second write failed; state differed from baseline.\n', encoding='utf-8')
        # Restore exact known fixture baseline; never remove anything outside scratch.
        for file in project.rglob('*'):
            if file.is_file() and file.relative_to(project) not in before_bytes:
                assert file.resolve().is_relative_to(scratch)
                file.unlink()
        for relative, content in before_bytes.items():
            (project / relative).parent.mkdir(parents=True, exist_ok=True)
            (project / relative).write_bytes(content)
        assert digest_files(project) == old_state
        sync('pilot-recovery-positive', apply=True)
        assert digest_files(project) == good_state
        records.append({'check': 'injected-write-and-recovery', 'passed': True, 'layer': 'I-tool',
                        'observed': 'Second package write failed after first succeeded; restored baseline files+lock, then real sync succeeded with expected exact hashes',
                        'fixture_baseline_commit': old_commit, 'fixture_candidate_commit': candidate_commit,
                        'limits': 'Isolated filesystem injection, not power-loss, concurrency or router recovery'})
    records.append({'check': 'scratch-cleanup', 'passed': True, 'location': 'OS temporary directory outside .codex; removed by TemporaryDirectory'})
finally:
    (REPORT / 'checks.json').write_text(json.dumps({'checks': records, 'limits': ['No ITS/PBC/UND runtime or native router recovery pilot']}, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
print(json.dumps({'checks': len(records), 'passed': all(x['passed'] for x in records)}, ensure_ascii=False))
