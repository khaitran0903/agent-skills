"""Verify immutable evidence and recorded scenario decisions; no agent/router invocation.

Run from the repository root with Python. All writes stay below this report folder.
This verifier does not generate scenario outputs and does not prove model quality.
"""
from pathlib import Path
import copy
import datetime
import hashlib
import json
import re

HERE = Path(__file__).resolve(strict=True).parent
ROOT = HERE.parents[2]
assert (ROOT / "AGENTS.md").is_file()
assert HERE.is_relative_to(ROOT)
assert ".codex" not in [p.lower() for p in HERE.parts]


def read(name):
    return json.loads((HERE / name).read_text(encoding="utf-8-sig"))


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def compare(expected, actual):
    return {k: {"expected": value, "actual": actual.get(k)}
            for k, value in expected.items()
            if k not in actual or type(actual[k]) is not type(value) or actual[k] != value}


suite = read("cases.json")["cases"] + read("cases-candidate-2.json")["cases"]
actual = read("actual-decisions.json")["decisions"]
assert len(suite) == len(actual) == len({s["id"] for s in suite}) == 20
rows = []
for case in suite:
    mismatches = compare(case["expected"], actual[case["id"]])
    rows.append({"id": case["id"], "candidate": "candidate-1" if int(case["id"][1:]) <= 15 else "candidate-2",
                 "assertions": len(case["expected"]), "result": "Failed" if mismatches else "Passed",
                 "mismatches": mismatches,
                 "output": "actual-outputs.md" if int(case["id"][1:]) <= 15 else "actual-candidate-2.md",
                 "output_section": case["id"]})

# Wrong decisions are injected into copies in memory, never into actual artifacts.
mutations = [
    ("Q01", "target_write", "allowed"),
    ("Q02", "achieved_edges", 3),
    ("Q03", "r1_achieved_edges", 3),
    ("Q04", "fix_retest_count", 0),
    ("Q06", "o1_revision", "A2"),
    ("Q07", "execution", "Succeeded"),
    ("Q08", "initial_exposure", "unexposed"),
    ("Q10", "handshake_required", True),
    ("Q12", "approval", "granted"),
    ("Q16", "wp1", "unblocked"),
    ("Q17", "reapproval_required", True),
    ("Q18", "veto", True),
    ("Q19", "all_comments_gate", True),
    ("Q20", "acceptance", "Accepted"),
]
expected_by_id = {c["id"]: c["expected"] for c in suite}
negative = []
for cid, key, value in mutations:
    altered = copy.deepcopy(actual[cid]); altered[key] = value
    caught = bool(compare(expected_by_id[cid], altered))
    negative.append({"id": cid, "wrong_decision": key, "injected": value, "caught": caught})

hashes = []
for lock_name, frozen_name in [("lock.json", "frozen"), ("lock-candidate-2.json", "frozen-candidate-2")]:
    lock = read(lock_name)
    assert digest(ROOT / lock["manifest"]) == lock["manifestSha256"]
    if "sourceSnapshot" in lock:
        assert digest(ROOT / lock["sourceSnapshot"]) == lock["sourceSnapshotSha256"]
    for entry in lock["files"]:
        stored = digest(HERE / frozen_name / entry["path"])
        item = {"candidate": lock["candidate"], "path": entry["path"], "frozen_matches": stored == entry["sha256"]}
        if lock["candidate"] == "candidate-2":
            item["live_matches"] = digest(ROOT / entry["path"]) == entry["sha256"]
        hashes.append(item)

closure = []
frozen_root = HERE / "frozen-candidate-2"
for package in ["coordinator-intake", "delivery-planning"]:
    package_root = frozen_root / "skills" / package
    for md in sorted(package_root.rglob("*.md")):
        for target in re.findall(r"\]\(([^)]+)\)", md.read_text(encoding="utf-8-sig")):
            if "://" in target or target.startswith("#"):
                continue
            path = (md.parent / target.split("#")[0]).resolve()
            closure.append({"source": md.relative_to(frozen_root).as_posix(), "target": target,
                            "inside_package": path.is_relative_to(package_root.resolve()), "exists": path.is_file()})

# Existing reader obligations were retained; extensions should not be an implicit
# new handshake for the old route. This checks source preservation, not a runtime.
baseline = HERE / "baseline"
legacy = []
for rel in ["skills/coordinator-intake/SKILL.md",
            "skills/coordinator-intake/references/project-policy.md",
            "skills/coordinator-intake/references/ruflo-interface.md",
            "skills/delivery-planning/SKILL.md"]:
    old_lines = (baseline / rel).read_text(encoding="utf-8-sig").splitlines()
    new_lines = (frozen_root / rel).read_text(encoding="utf-8-sig").splitlines()
    cursor = iter(new_lines)
    kept = all(any(line == new for new in cursor) for line in old_lines)
    legacy.append({"path": rel, "prior_lines_retained_in_order": kept})

file_evidence = []
for name in ["cases.json", "actual-outputs.md", "cases-candidate-2.json", "actual-candidate-2.md", "actual-decisions.json", "verify_qc.py"]:
    path = HERE / name
    file_evidence.append({"path": path.relative_to(ROOT).as_posix(), "sha256": digest(path), "bytes": path.stat().st_size})

ok = (all(r["result"] == "Passed" for r in rows)
      and all(r["caught"] for r in negative)
      and all(r["frozen_matches"] and r.get("live_matches", True) for r in hashes)
      and all(r["inside_package"] and r["exists"] for r in closure)
      and all(r["prior_lines_retained_in_order"] for r in legacy))
result = {
    "observedAt": datetime.datetime.now(datetime.timezone.utc).isoformat(),
    "observer": "independent_qc; Python verifier for saved evidence",
    "environment": "Windows PowerShell; bundled Python; no network, agent CLI, router, or target execution",
    "verdict": "Passed_in_defined_scope" if ok else "Failed",
    "scenario_count": len(rows), "decision_assertions": sum(r["assertions"] for r in rows),
    "scenarios": rows, "negative_controls": negative, "hashes": hashes,
    "package_local_links": closure, "baseline_source_preservation": legacy,
    "file_execution": file_evidence,
    "limitations": [
        "Scenario outputs are independent agent interpretations of fictional facts, then manually recorded as decisions; not an isolated second model run.",
        "The verifier checks those saved decisions and bytes, not semantic reasoning or a live router.",
        "Old/new compatibility is source-level and handoff interpretation, not real adapter integration.",
        "Runtime dispatch/status/cancel/recovery/sync/rollback and long-term effectiveness are Not Run.",
        "No human acceptance, merge, deployment or rollout authorization is established."
    ]
}
(HERE / "results.json").write_text(json.dumps(result, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print(json.dumps({"verdict": result["verdict"], "scenarios": len(rows), "decision_assertions": result["decision_assertions"],
                  "negative_controls_caught": sum(r["caught"] for r in negative), "negative_controls_total": len(negative),
                  "package_links": len(closure), "baseline_files_preserved": sum(r["prior_lines_retained_in_order"] for r in legacy),
                  "frozen_hashes": len(hashes), "candidate_2_live_hashes": sum("live_matches" in h for h in hashes)}, ensure_ascii=False))
raise SystemExit(0 if ok else 1)
