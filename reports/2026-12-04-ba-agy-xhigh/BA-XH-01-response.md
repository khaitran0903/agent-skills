{
  "sourceSpec": "NEUTRAL-COPY-A@1",
  "requirements": [
    {
      "id": "REQ-A1-R1",
      "criterion": "The source name must end in '.txt', case sensitive (exact lowercase suffix '.txt').",
      "sourceRefs": [
        "A1@1:R1"
      ],
      "status": "Approved"
    },
    {
      "id": "REQ-A1-R2",
      "criterion": "The source size in bytes must be an integer from 0 to 4096 inclusive (non-integer values and values < 0 or > 4096 are rejected).",
      "sourceRefs": [
        "A1@1:R2"
      ],
      "status": "Approved"
    },
    {
      "id": "REQ-A1-R3",
      "criterion": "Symbolic links (symlink = true) must be rejected.",
      "sourceRefs": [
        "A1@1:R3"
      ],
      "status": "Approved"
    },
    {
      "id": "REQ-A1-R4",
      "criterion": "An existing destination (destinationExists = true) must be rejected with no overwrite.",
      "sourceRefs": [
        "A1@1:R4"
      ],
      "status": "Approved"
    }
  ],
  "cases": [
    {
      "id": "A-Q1",
      "expected": "Accepted",
      "sourceRefs": [
        "A1@1:R1",
        "A1@1:R2",
        "A1@1:R3",
        "A1@1:R4"
      ]
    },
    {
      "id": "A-Q2",
      "expected": "Accepted",
      "sourceRefs": [
        "A1@1:R1",
        "A1@1:R2",
        "A1@1:R3",
        "A1@1:R4"
      ]
    },
    {
      "id": "A-Q3",
      "expected": "Rejected",
      "sourceRefs": [
        "A1@1:R1"
      ]
    },
    {
      "id": "A-Q4",
      "expected": "Rejected",
      "sourceRefs": [
        "A1@1:R2"
      ]
    },
    {
      "id": "A-Q5",
      "expected": "Rejected",
      "sourceRefs": [
        "A1@1:R3"
      ]
    },
    {
      "id": "A-Q6",
      "expected": "Rejected",
      "sourceRefs": [
        "A1@1:R4"
      ]
    },
    {
      "id": "A-Q7",
      "expected": "Rejected",
      "sourceRefs": [
        "A1@1:R2"
      ]
    }
  ],
  "conflicts": [],
  "openQuestions": [],
  "readiness": {
    "estimation": "Ready for estimation within scope 'Copy validation' (A1@1): NEUTRAL-COPY-A@1 has an Approved source (A1@1) with four unambiguous, non-conflicting rules (R1-R4).",
    "implementation": "Requirements-ready for a future authorized task within scope 'Copy validation' (A1@1): rules are Approved and verifiable, requiresMockup=false, and universalMaintainerGate=false; however, execution is NOT authorized in this run (taskMode='read-only analysis/design', implementationAuthorized=false).",
    "unaffectedScope": "Entire 'Copy validation' scope (A1@1:R1-R4) is unaffected by conflicts or blocking unknowns."
  },
  "revisionImpact": [],
  "handoff": [
    {
      "role": "pm",
      "work": "Future plan only: review this BA analysis output (process result is Review, not Done) and decide whether to authorize downstream QA/BE/QC tasks for NEUTRAL-COPY-A@1 scope 'Copy validation'."
    },
    {
      "role": "qa",
      "work": "Future plan only: if authorized, formalize test plan and expected dataset against NEUTRAL-COPY-A@1 (A1@1:R1-R4) covering A-Q1 through A-Q7 boundary and rejection conditions."
    },
    {
      "role": "be",
      "work": "Future plan only: only after explicit implementation authorization, implement 'Copy validation' enforcing A1@1:R1-R4 exactly (case-sensitive '.txt', integer 0..4096 inclusive, reject symlinks, reject existing destination without overwrite)."
    },
    {
      "role": "qc",
      "work": "Future plan only: once a candidate exists, run independent read-only verification in a separate session against NEUTRAL-COPY-A@1 expected outcomes and report Passed/Failed/Not Run with reproducible evidence."
    }
  ],
  "implementationAuthorized": false,
  "limits": [
    "Read-only BA analysis trial only (taskMode='read-only analysis/design', implementationAuthorized=false): no code changes, writes, terminal commands, or subagent delegation were performed.",
    "Native experimental AGY Hydrogen-xhigh run outside the production PBC launcher; production policy denies BA xhigh, so no production admission or default routing claim is made.",
    "Process outcome is Review and must not be self-accepted as Done; this analysis provides requirements traceability only and does not constitute runtime verification or independent QC.",
    "Source fixture NEUTRAL-COPY-A@1 (A1@1) defines only 'Copy validation' acceptance/rejection semantics over {name, bytes, symlink, destinationExists}; error message/code schema, multi-violation evaluation order, and post-validation copy I/O mechanics are not defined in the source.",
    "Only .local/ba-agy-xhigh-pilot-20261204/BA-XH-01-input.md was read per caller constraint; no other repository files or runtime environments were inspected."
  ]
}

