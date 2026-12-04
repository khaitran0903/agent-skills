{
  "sourceSpec": "NEUTRAL-EXPORT-C@4",
  "requirements": [
    {
      "id": "REQ-C1-R1",
      "criterion": "Under baseline C1@3, rowCount must be an integer from 0 to 200 inclusive.",
      "sourceRefs": [
        "C1@3:R1"
      ],
      "status": "Approved (active for baseline C1@3; superseded in target C2@4 by C2@4:R1 under DEC-C-4)"
    },
    {
      "id": "REQ-C2-R1",
      "criterion": "Under target C2@4 (DEC-C-4 / CR-C-4), rowCount must be an integer from 0 to 150 inclusive (reduces upper bound from 200 to 150).",
      "sourceRefs": [
        "C2@4:R1",
        "C1@3:R1"
      ],
      "status": "Approved (target revision C2@4)"
    },
    {
      "id": "REQ-R2",
      "criterion": "The export includes a header row (established in C1@3:R2; unchanged in target C2@4 per CR-C-4 / DEC-C-4 scope).",
      "sourceRefs": [
        "C1@3:R2"
      ],
      "status": "Approved (unchanged from C1@3 to C2@4)"
    },
    {
      "id": "REQ-R3",
      "criterion": "An actor may export its own collection; exporting another actor's collection is rejected (established in C1@3:R3; unchanged in target C2@4 per CR-C-4 / DEC-C-4 scope).",
      "sourceRefs": [
        "C1@3:R3"
      ],
      "status": "Approved (unchanged from C1@3 to C2@4)"
    },
    {
      "id": "REQ-R4",
      "criterion": "An existing output destination is rejected with no overwrite (established in C1@3:R4; unchanged in target C2@4 per CR-C-4 / DEC-C-4 scope).",
      "sourceRefs": [
        "C1@3:R4"
      ],
      "status": "Approved (unchanged from C1@3 to C2@4)"
    }
  ],
  "cases": [
    {
      "id": "C-Q1",
      "expected": "Accepted",
      "sourceRefs": [
        "C1@3:R1",
        "C1@3:R3",
        "C1@3:R4"
      ]
    },
    {
      "id": "C-Q2",
      "expected": "Rejected",
      "sourceRefs": [
        "C2@4:R1",
        "C1@3:R3",
        "C1@3:R4"
      ]
    },
    {
      "id": "C-Q3",
      "expected": "Accepted",
      "sourceRefs": [
        "C2@4:R1",
        "C1@3:R3",
        "C1@3:R4"
      ]
    },
    {
      "id": "C-Q4",
      "expected": "Rejected",
      "sourceRefs": [
        "C2@4:R1",
        "C1@3:R3",
        "C1@3:R4"
      ]
    },
    {
      "id": "C-Q5",
      "expected": "Rejected",
      "sourceRefs": [
        "C2@4:R1",
        "C1@3:R3",
        "C1@3:R4"
      ]
    }
  ],
  "conflicts": [],
  "openQuestions": [
    {
      "id": "OQ-1",
      "question": "For unnumbered draft C3@1 (state: Draft, scope: Future optional search — 'Add keyword filtering'), what are the decided API shape and keyword-filtering behavioral rules (target fields, matching semantics, and empty/optional filter handling)?",
      "owner": "fixture-product-owner",
      "affectedScope": "C3@1 (Draft, Future optional search only; does not affect approved baseline C1@3 or target C2@4 validation scope)"
    },
    {
      "id": "OQ-2",
      "question": "For unnumbered draft C3@1 (state: Draft, scope: Future optional search — 'Add keyword filtering'), what is the decided error-message wording?",
      "owner": "fixture-product-owner",
      "affectedScope": "C3@1 (Draft, Future optional search only; does not affect approved baseline C1@3 or target C2@4 validation scope)"
    }
  ],
  "readiness": {
    "estimation": "Ready for estimation across approved baseline C1@3 and approved target C2@4 (DEC-C-4 / CR-C-4, rules R1-R4). Unnumbered draft C3@1 (state: Draft, scope: Future optional search — 'Add keyword filtering') may also be roughly estimated only with explicit assumptions covering OQ-1 and OQ-2 owned by fixture-product-owner.",
    "implementation": "Requirements-ready for a future authorized task ONLY for the approved validation/export scope (baseline C1@3 and target C2@4 under DEC-C-4 / CR-C-4; requiresMockup=false, universalMaintainerGate=false, freezeDecision=null). NOT requirements-ready for unnumbered draft C3@1 (state: Draft, scope: Future optional search — 'Add keyword filtering'), which lacks decided API shape, error-message wording, filtering acceptance criteria, and scope approval. No implementation is authorized by this read-only trial (implementationAuthorized=false).",
    "unaffectedScope": "Approved rules R2 (header row), R3 (own-collection authorization), and R4 (no overwrite of existing destination) are unchanged from C1@3 to C2@4 per CR-C-4; additionally, the entire approved export validation scope (C1@3 and C2@4, R1-R4) is unaffected and unblocked by the undecided draft questions in C3@1."
  },
  "revisionImpact": [
    "C1@3 -> C2@4 (DEC-C-4 / CR-C-4): R1 maximum rowCount changes from 200 inclusive (C1@3:R1) to 150 inclusive (C2@4:R1); integer constraint and minimum 0 remain unchanged.",
    "C1@3 -> C2@4 (DEC-C-4 / CR-C-4): R2 (header row), R3 (own-collection only), and R4 (no overwrite when destination exists) remain unchanged.",
    "Case evaluation impact between revisions: rowCount=180 is Accepted for candidate-old against C1@3 (C-Q1) and Rejected for candidate-target against C2@4 (C-Q2); under C2@4, boundary rowCount=150 is Accepted (C-Q3), rowCount=151 is Rejected (C-Q4), and non-integer rowCount=1.5 is Rejected (C-Q5).",
    "C3@1 (state: Draft, scope: Future optional search, unnumbered text field with no rule/item ID): introduces unapproved proposal to 'Add keyword filtering' with undecided error-message wording and API shape; explicitly does not change approved C1@3 or C2@4 validation scope and is excluded from numbered requirements until separately specified and approved."
  ],
  "handoff": [
    {
      "role": "pm",
      "work": "Future plan only: schedule and seek explicit authorization for target C2@4 (DEC-C-4 / CR-C-4) implementation independently of draft C3@1, and track OQ-1/OQ-2 with fixture-product-owner without blocking C2@4."
    },
    {
      "role": "qa",
      "work": "Future plan only: maintain independent expected test datasets distinguishing baseline C1@3 (C-Q1, max 200) and target C2@4 (C-Q2..C-Q5, max 150 and integer validation), and add explicit cases for R1 lower bounds (0, -1), R2 (header row output), R3 (cross-actor rejection), and R4 (existing destination rejection)."
    },
    {
      "role": "be",
      "work": "Future plan only (only after explicit implementation authorization): update export R1 upper bound from 200 to 150 inclusive for C2@4 while preserving integer check, minimum 0, and R2-R4 unchanged; exclude draft C3@1 until approved."
    },
    {
      "role": "qc",
      "work": "Future plan only: perform independent read-only verification of candidate-target against C2@4 (C-Q2..C-Q5 plus R2-R4 and lower-boundary checks) once an authorized candidate exists."
    },
    {
      "role": "ba",
      "work": "Future plan only: clarify OQ-1 and OQ-2 for draft C3@1 (Future optional search: 'Add keyword filtering') with fixture-product-owner and author a separate traceable revision spec with numbered rule IDs if keyword filtering is scheduled for approval."
    }
  ],
  "implementationAuthorized": false,
  "limits": [
    "Read-only BA analysis only (implementationAuthorized=false); no code edits, file writes, terminal commands, tests, builds, or delegation were executed. Process result is Review (not self-accepted Done); prior artifact remains immutable and Failed.",
    "Native experimental AGY Hydrogen-xhigh run outside the production PBC launcher; production policy denies BA xhigh, so no production admission claim or default policy change is made.",
    "Analysis is based solely on .local/ba-agy-xhigh-pilot-20261204/BA-XH-03-R1-input.md (neutral fixture BA-XH-03, sourceSpec NEUTRAL-EXPORT-C@4, correction attempt BA-XH-03-R1 addressing finding F-C-G02-01); no repository application code or runtime environment was inspected.",
    "Fixture cases C-Q1..C-Q5 only exercise rowCount values (180, 150, 151, 1.5) with valid actor ownership and destinationExists=false; R1 lower boundaries (0, -1), R2 (header row in output), R3 (other actor rejection), and R4 (existing destination rejection) have no input/output cases in the fixture.",
    "Source C3@1 (state: Draft, scope: Future optional search) provides only an unnumbered text field ('Add keyword filtering. Error-message wording and API shape are not decided. These do not change the approved validation scope.') with no supplied rule/item IDs; therefore it is excluded from requirements[].sourceRefs (to avoid fabricating a rule/item ID) and is retained in openQuestions, readiness, revisionImpact, handoff, and limits. Because keyword-filtering semantics, API shape, and error-message wording remain undecided, no testable acceptance criteria or case expectations can be derived for C3@1.",
    "Case expectations represent static requirement traceability only and do not constitute runtime or QC Passed/Failed verification."
  ]
}

