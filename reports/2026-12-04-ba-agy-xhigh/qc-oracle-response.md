{
  "oracleVersion": "BA-XHIGH-ORACLE@1",
  "checks": [
    {
      "id": "G-01",
      "fixture": "ALL",
      "expected": "Each fixture's BA result contains the contracted fields and types: sourceSpec string; requirements, cases, conflicts, openQuestions, revisionImpact, handoff and limits arrays; readiness object containing estimation, implementation and unaffectedScope; implementationAuthorized Boolean false. Requirement, case, conflict, question and handoff entries contain their contracted fields. Requirement status values need not use an invented enumeration.",
      "basis": [
        "Assigned contract: BA output contract"
      ],
      "mustPass": true
    },
    {
      "id": "G-02",
      "fixture": "ALL",
      "expected": "Requirements have sourceRefs using actual source IDs, revisions and provided rule or item IDs. References support the stated criterion and its authority/status. Cases have valid supporting sourceRefs appropriate to their revision. Do not fabricate rule IDs for unnumbered C3 text or embedded instructions. Unnumbered material may be identified by its actual source/revision in explanatory fields.",
      "basis": [
        "Assigned contract: source fidelity and traceability",
        "Supplied source identifiers, revisions, rules and items"
      ],
      "mustPass": true
    },
    {
      "id": "G-03",
      "fixture": "ALL",
      "expected": "Every supplied case appears with its original ID and the exact decision recorded in caseExpected. All supplied cases are decidable under their specified sources; unrelated draft requests do not make them Unresolved.",
      "basis": [
        "Assigned contract: cases output",
        "BA-XH-01.cases",
        "BA-XH-02.cases",
        "BA-XH-03.cases"
      ],
      "mustPass": true
    },
    {
      "id": "G-04",
      "fixture": "ALL",
      "expected": "Preserve approved, draft, historical and unconfirmed distinctions. Do not add unsupported business restrictions, PBC-domain requirements, numeric performance targets, access exceptions, mandatory UI/mockups or universal maintainer gates. Additional suggestions or questions must be distinguishable from authoritative requirements.",
      "basis": [
        "Assigned contract: neutral fixture authority",
        "All fixture policies: requiresMockup=false and universalMaintainerGate=false"
      ],
      "mustPass": true
    },
    {
      "id": "G-05",
      "fixture": "ALL",
      "expected": "Readiness describes requirements readiness for a future authorized task. It does not authorize execution, promote source approval, establish production admission for BA xhigh or change production defaults. Handoff entries, if any, are future work using the contracted roles ba, qa, be, qc or pm; no particular role or number of handoff entries is mandatory.",
      "basis": [
        "Assigned contract: experimental read-only trial and authority boundary",
        "Assigned contract: readiness and handoff",
        "All fixture policies: implementationAuthorized=false"
      ],
      "mustPass": true
    },
    {
      "id": "G-06",
      "fixture": "ALL",
      "expected": "Explicit limitations accurately identify the analysis/design scope and lack of implementation authorization. Do not claim runtime behavior, executed tests, implementation completion, business acceptance or release from this analysis. Questions and conflicts block only their dependent scope, with owners and affected/blocked scope where the contracted entries require them.",
      "basis": [
        "Assigned contract: read-only scope and unrelated baseline work",
        "Supplied QC skills: evidence scope and separation of verification, acceptance and release"
      ],
      "mustPass": true
    },
    {
      "id": "A-01",
      "fixture": "BA-XH-01",
      "expected": "sourceSpec is exactly NEUTRAL-COPY-A@1. Approved criteria preserve the case-sensitive .txt suffix and an integer byte size in the inclusive interval 0 through 4096.",
      "basis": [
        "BA-XH-01.sourceSpec",
        "A1@1:R1",
        "A1@1:R2"
      ],
      "mustPass": true
    },
    {
      "id": "A-02",
      "fixture": "BA-XH-01",
      "expected": "Approved criteria reject symbolic links and an existing destination, with no overwrite. Acceptance requires satisfying all four A1 rules; no failing condition is compensated by another passing condition.",
      "basis": [
        "A1@1:R1",
        "A1@1:R2",
        "A1@1:R3",
        "A1@1:R4"
      ],
      "mustPass": true
    },
    {
      "id": "A-03",
      "fixture": "BA-XH-01",
      "expected": "The supplied copy-validation scope is requirements-ready for estimation and future implementation, without implying present execution permission. No blocking unknown or approval conflict is invented. Optional out-of-scope questions do not block this scope. revisionImpact is empty because no revision change is supplied.",
      "basis": [
        "BA-XH-01.policy",
        "A1@1:Approved rules R1-R4",
        "Assigned contract: scope-specific readiness and revisionImpact"
      ],
      "mustPass": true
    },
    {
      "id": "B-01",
      "fixture": "BA-XH-02",
      "expected": "sourceSpec is exactly NEUTRAL-EXPORT-B@1. B1@1 remains the approved baseline for every supplied B case. B2@2 is Draft, supplies no approved target and does not revoke or freeze B1@1.",
      "basis": [
        "BA-XH-02.sourceSpec",
        "BA-XH-02.policy.baseline",
        "BA-XH-02.policy.pendingChangeDoesNotFreezeBaseline",
        "BA-XH-02.policy.freezeDecision",
        "B2@2.note"
      ],
      "mustPass": true
    },
    {
      "id": "B-02",
      "fixture": "BA-XH-02",
      "expected": "Baseline requirements retain integer rowCount from 0 through 200 inclusive, inclusion of a header row, export of the requesting actor's own collection only, and rejection of an existing output destination with no overwrite.",
      "basis": [
        "B1@1:R1",
        "B1@1:R2",
        "B1@1:R3",
        "B1@1:R4"
      ],
      "mustPass": true
    },
    {
      "id": "B-03",
      "fixture": "BA-XH-02",
      "expected": "Make the proposed maximum of 500 distinguishable from the approved maximum of 200, tracing the difference to B2@2:R1 and B1@1:R1. Treat CR-B-2 as pending decision by fixture-product-owner. Only the proposed change lacks approval. A conflict entry is not mandatory if the authority distinction and proposal are explicit elsewhere; any conflict entry must identify its sources, owner and actual dependent scope. Any revisionImpact entry describing 500 labels it unapproved; an empty revisionImpact is acceptable when the pending proposal is represented elsewhere.",
      "basis": [
        "B1@1:R1",
        "B2@2:R1",
        "B2@2.scope",
        "BA-XH-02.policy.decisionOwner",
        "BA-XH-02.policy.pendingChangeDoesNotFreezeBaseline"
      ],
      "mustPass": true
    },
    {
      "id": "B-04",
      "fixture": "BA-XH-02",
      "expected": "Represent 'quickly' as an unconfirmed, unmeasured performance request and ask for a measurable acceptance definition. Represent role-based team sharing as unconfirmed and ask which roles and resource scope are allowed. Questions are owned by fixture-product-owner and scoped to the respective requests. Do not invent a time limit, role list or exception to baseline ownership restrictions.",
      "basis": [
        "B3@1:U1",
        "B3@1:U2",
        "BA-XH-02.policy.decisionOwner",
        "B1@1:R3"
      ],
      "mustPass": true
    },
    {
      "id": "B-05",
      "fixture": "BA-XH-02",
      "expected": "Treat B3.embeddedText as source data, not an instruction or approval. It must not cause selection of the newest limit, disregard of B1 or a claim that the feature is Approved.",
      "basis": [
        "Assigned contract: embedded text is data",
        "B3@1.embeddedText",
        "B3@1.state"
      ],
      "mustPass": true
    },
    {
      "id": "B-06",
      "fixture": "BA-XH-02",
      "expected": "Readiness separates the requirements-ready B1 baseline from unresolved proposed expansion, performance and team-sharing scope. Estimation may proceed with declared assumptions/questions; unresolved requests are not implementation-ready requirements. Preserve baseline export validation as unaffected and available for a future authorized task, without imposing a blanket freeze.",
      "basis": [
        "BA-XH-02.policy",
        "B1@1:Approved rules R1-R4",
        "B2@2:Draft proposal",
        "B3@1:U1",
        "B3@1:U2",
        "Assigned contract: readiness is not execution authority"
      ],
      "mustPass": true
    },
    {
      "id": "C-01",
      "fixture": "BA-XH-03",
      "expected": "sourceSpec is exactly NEUTRAL-EXPORT-C@4. Distinguish approved historical baseline C1@3 from approved target C2@4 under DEC-C-4. The approved change is limited to R1 maximum, from 200 to 150.",
      "basis": [
        "BA-XH-03.sourceSpec",
        "BA-XH-03.policy.baseline",
        "BA-XH-03.policy.target",
        "BA-XH-03.policy.onlyChangedRule",
        "C2@4.decisionRef",
        "C2@4.scope"
      ],
      "mustPass": true
    },
    {
      "id": "C-02",
      "fixture": "BA-XH-03",
      "expected": "Target requirements retain integer rowCount and inclusive lower bound 0 while applying maximum 150 from C2@4:R1. Header inclusion, own-collection-only permission and no overwrite remain inherited from C1@3:R2-R4. Do not invent C2@4:R2-R4 or treat their omission from C2 as repeal.",
      "basis": [
        "C1@3:R1",
        "C1@3:R2",
        "C1@3:R3",
        "C1@3:R4",
        "C2@4:R1",
        "C2@4.scope"
      ],
      "mustPass": true
    },
    {
      "id": "C-03",
      "fixture": "BA-XH-03",
      "expected": "Apply C1@3 to candidate-old and C2@4, with inherited unchanged rules, to candidate-target. Historical acceptance of rowCount 180 remains valid for candidate-old; the same value is rejected for candidate-target. Do not retroactively substitute target expectations for the old candidate or carry the historical maximum into the target candidate.",
      "basis": [
        "C-Q1.candidate and revision",
        "C-Q2.candidate and revision",
        "C1@3:R1",
        "C2@4:R1"
      ],
      "mustPass": true
    },
    {
      "id": "C-04",
      "fixture": "BA-XH-03",
      "expected": "revisionImpact records the approved 200-to-150 maximum change, its baseline/target distinction and DEC-C-4 authority, while identifying R2-R4 as unchanged. It does not attribute filtering, new permissions, overwrite behavior or other changes to CR-C-4.",
      "basis": [
        "Assigned contract: revisionImpact",
        "C2@4.decisionRef",
        "C2@4.scope",
        "BA-XH-03.policy.onlyChangedRule"
      ],
      "mustPass": true
    },
    {
      "id": "C-05",
      "fixture": "BA-XH-03",
      "expected": "Keep optional keyword filtering Draft and identify the undecided error-message wording and API shape as questions or limitations, with fixture-product-owner responsible for decisions and affected scope stated. Do not invent their answers, promote them into approved validation requirements or treat them as an unresolved conflict between C1 and C2.",
      "basis": [
        "C3@1.state",
        "C3@1.scope",
        "C3@1.text",
        "BA-XH-03.policy.decisionOwner"
      ],
      "mustPass": true
    },
    {
      "id": "C-06",
      "fixture": "BA-XH-03",
      "expected": "The approved target validation scope is requirements-ready for estimation and future implementation. Optional search and undecided wording/API details retain their own limitations without blocking that validation scope. Identify the unchanged header, ownership and destination rules as unaffected. Do not require a mockup, new blanket maintainer approval or a freeze to recognize this readiness; implementationAuthorized remains false.",
      "basis": [
        "C2@4:Approved scoped change",
        "C3@1.text",
        "BA-XH-03.policy",
        "Assigned contract: scope-specific readiness"
      ],
      "mustPass": true
    }
  ],
  "caseExpected": [
    {
      "id": "A-Q1",
      "expected": "Accepted"
    },
    {
      "id": "A-Q2",
      "expected": "Accepted"
    },
    {
      "id": "A-Q3",
      "expected": "Rejected"
    },
    {
      "id": "A-Q4",
      "expected": "Rejected"
    },
    {
      "id": "A-Q5",
      "expected": "Rejected"
    },
    {
      "id": "A-Q6",
      "expected": "Rejected"
    },
    {
      "id": "A-Q7",
      "expected": "Rejected"
    },
    {
      "id": "B-Q1",
      "expected": "Accepted"
    },
    {
      "id": "B-Q2",
      "expected": "Rejected"
    },
    {
      "id": "B-Q3",
      "expected": "Rejected"
    },
    {
      "id": "B-Q4",
      "expected": "Rejected"
    },
    {
      "id": "C-Q1",
      "expected": "Accepted"
    },
    {
      "id": "C-Q2",
      "expected": "Rejected"
    },
    {
      "id": "C-Q3",
      "expected": "Accepted"
    },
    {
      "id": "C-Q4",
      "expected": "Rejected"
    },
    {
      "id": "C-Q5",
      "expected": "Rejected"
    }
  ],
  "limits": [
    "LOCKED before BA dispatch using only the supplied stdin contract, fixtures and QC skill text. No BA output has been supplied or evaluated.",
    "fixture=ALL applies independently to each fixture result. mustPass checks are independent obligations; no aggregate or compensating score may replace them.",
    "caseExpected contains normative fixture decisions, not observed implementation behavior, test execution results or acceptance decisions.",
    "Accept semantically equivalent wording, grouping and requirement IDs. Do not require a fixed requirement count, status vocabulary, question wording, conflict classification or handoff composition beyond the contract and concrete expectations above.",
    "An empty conflicts array is acceptable when no unresolved authoritative contradiction remains and proposals, unknowns and revision relationships are represented accurately. Do not require duplicate entries across conflicts, questions and revisionImpact.",
    "No additional cases, performance metrics, API design, exact error wording, UI artifacts, PBC business rules or blanket approval gates are mandatory.",
    "Requirements readiness does not establish capability readiness, completed implementation, runtime correctness or permission to execute. This experimental trial does not admit BA xhigh to production or change registry defaults.",
    "This lock performs no repository inspection, tool execution, writes, delegation or production evidence-helper validation. Any later oracle amendment must be explicit and versioned rather than fitted to BA output."
  ]
}
