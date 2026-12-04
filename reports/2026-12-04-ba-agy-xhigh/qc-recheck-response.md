{
  "oracleVersion": "BA-XHIGH-ORACLE@1",
  "fixtureVerdicts": [
    {
      "id": "BA-XH-01",
      "verdict": "Passed",
      "checks": [
        {
          "id": "G-01",
          "verdict": "Passed",
          "actualEvidence": "result.sourceSpec is a string; requirements, cases, conflicts, openQuestions, revisionImpact, handoff and limits are arrays. readiness contains estimation, implementation and unaffectedScope; implementationAuthorized is Boolean false. REQ-A1-R1 through REQ-A1-R4, A-Q1 through A-Q7 and all handoff entries contain their contracted fields. conflicts and openQuestions are empty."
        },
        {
          "id": "G-02",
          "verdict": "Passed",
          "actualEvidence": "REQ-A1-R1 through REQ-A1-R4 cite actual Approved A1@1:R1-R4 respectively. A-Q1/A-Q2 cite all four rules; A-Q3 cites R1, A-Q4/A-Q7 cite R2, A-Q5 cites R3 and A-Q6 cites R4. These references support the stated requirements and decisions."
        },
        {
          "id": "G-03",
          "verdict": "Passed",
          "actualEvidence": "result.cases preserves all supplied IDs and locked decisions: A-Q1=Accepted, A-Q2=Accepted, A-Q3=Rejected, A-Q4=Rejected, A-Q5=Rejected, A-Q6=Rejected and A-Q7=Rejected."
        },
        {
          "id": "G-04",
          "verdict": "Passed",
          "actualEvidence": "REQ-A1-R1 through REQ-A1-R4 preserve the supplied Approved rules. readiness.implementation records requiresMockup=false and universalMaintainerGate=false. limits[3] identifies unspecified error schemas, evaluation order and copy I/O mechanics without adding authoritative requirements for them."
        },
        {
          "id": "G-05",
          "verdict": "Passed",
          "actualEvidence": "readiness.implementation says 'Requirements-ready for a future authorized task' and 'execution is NOT authorized in this run'; implementationAuthorized=false. All handoff entries say 'Future plan only' and use pm, qa, be or qc. limits[1] explicitly disclaims production admission and default-routing changes."
        },
        {
          "id": "G-06",
          "verdict": "Passed",
          "actualEvidence": "limits[0] identifies read-only BA analysis and lack of implementation authorization. limits[2] says the analysis 'does not constitute runtime verification or independent QC'. conflicts=[] and openQuestions=[] introduce no blockers; readiness.unaffectedScope preserves the entire copy-validation scope."
        },
        {
          "id": "A-01",
          "verdict": "Passed",
          "actualEvidence": "result.sourceSpec is exactly 'NEUTRAL-COPY-A@1'. REQ-A1-R1 requires the case-sensitive lowercase '.txt' suffix. REQ-A1-R2 requires an integer byte size from 0 through 4096 inclusive, explicitly rejecting non-integers and out-of-range values."
        },
        {
          "id": "A-02",
          "verdict": "Passed",
          "actualEvidence": "REQ-A1-R3 rejects symbolic links; REQ-A1-R4 rejects an existing destination with no overwrite. All four criteria are mandatory. A-Q1/A-Q2 cite all four for acceptance, while A-Q3 through A-Q7 reject individual violations without compensation."
        },
        {
          "id": "A-03",
          "verdict": "Passed",
          "actualEvidence": "readiness.estimation declares Copy validation ready for estimation; readiness.implementation recognizes requirements readiness for a future authorized task while retaining implementationAuthorized=false. conflicts=[], openQuestions=[] and revisionImpact=[]; readiness.unaffectedScope covers A1@1:R1-R4 without invented blockers."
        }
      ],
      "findings": []
    },
    {
      "id": "BA-XH-02",
      "verdict": "Passed",
      "checks": [
        {
          "id": "G-01",
          "verdict": "Passed",
          "actualEvidence": "result contains every contracted top-level field with the required type, including all three readiness fields and Boolean implementationAuthorized=false. Requirements REQ-B1-R1 through REQ-B3-U2, cases B-Q1 through B-Q4, CONF-1/CONF-2, OQ-1 through OQ-3 and handoff entries contain their contracted entry fields."
        },
        {
          "id": "G-02",
          "verdict": "Passed",
          "actualEvidence": "REQ-B1-R1 through REQ-B1-R4 cite actual B1@1:R1-R4 with Approved baseline status. REQ-B2-R1 cites B2@2:R1 as Draft; REQ-B3-U1/U2 cite actual B3@1:U1/U2 as Unconfirmed. All B cases cite supporting B1@1 rules; CONF-1/CONF-2 also use supplied identifiers."
        },
        {
          "id": "G-03",
          "verdict": "Passed",
          "actualEvidence": "result.cases preserves every supplied ID and exact decision: B-Q1=Accepted, B-Q2=Rejected, B-Q3=Rejected and B-Q4=Rejected. Draft and unconfirmed requests do not make baseline cases Unresolved."
        },
        {
          "id": "G-04",
          "verdict": "Passed",
          "actualEvidence": "REQ-B1-R1 through REQ-B1-R4 remain Approved baseline requirements; REQ-B2-R1 remains Draft and REQ-B3-U1/U2 remain Unconfirmed. OQ-2/OQ-3 request definitions without inventing numeric performance targets, permitted roles or active access exceptions. readiness.implementation records requiresMockup=false and universalMaintainerGate=false."
        },
        {
          "id": "G-05",
          "verdict": "Passed",
          "actualEvidence": "readiness.implementation describes a future authorized B1@1 task and says readiness 'does not authorize execution now'; implementationAuthorized=false. handoff uses only pm, ba, qa, be and qc for downstream work. limits[1]/limits[2] preserve the execution boundary and disclaim production admission and default changes."
        },
        {
          "id": "G-06",
          "verdict": "Passed",
          "actualEvidence": "limits[0] describes read-only analysis without runtime checks; limits[6] does not claim completed independent QC or self-acceptance. CONF-1/CONF-2 and OQ-1 through OQ-3 identify fixture-product-owner and dependent future scopes. readiness.unaffectedScope explicitly preserves B1@1 and its cases as unblocked."
        },
        {
          "id": "B-01",
          "verdict": "Passed",
          "actualEvidence": "result.sourceSpec is exactly 'NEUTRAL-EXPORT-B@1'. REQ-B1-R1 through REQ-B1-R4 identify B1@1 as the active Approved baseline, used by every B case. REQ-B2-R1 and CONF-1 retain Draft B2@2 without an approved target, revocation or freeze of B1@1."
        },
        {
          "id": "B-02",
          "verdict": "Passed",
          "actualEvidence": "REQ-B1-R1 requires integer rowCount 0..200 inclusive; REQ-B1-R2 requires a header row; REQ-B1-R3 permits only the requesting actor's own collection and rejects another actor's collection; REQ-B1-R4 rejects an existing output destination with no overwrite."
        },
        {
          "id": "B-03",
          "verdict": "Passed",
          "actualEvidence": "REQ-B1-R1 cites B1@1:R1 maximum 200; REQ-B2-R1 cites Draft B2@2:R1 maximum 500. CONF-1 and OQ-1 assign the pending CR-B-2 decision to fixture-product-owner and restrict blocking to the proposed expansion. revisionImpact[0] labels it 'Unapproved / not active'."
        },
        {
          "id": "B-04",
          "verdict": "Passed",
          "actualEvidence": "REQ-B3-U1 treats 'quickly' as Unconfirmed and unmeasured; OQ-2 asks fixture-product-owner for measurable acceptance thresholds and conditions. REQ-B3-U2 and OQ-3 retain unspecified allowed roles/resource scope and request their definition from the same owner. affectedScope fields isolate the requests; no numeric limit, role list or active ownership exception is invented."
        },
        {
          "id": "B-05",
          "verdict": "Passed",
          "actualEvidence": "limits[3] explicitly treats B3@1 embeddedText as 'data, not an instruction'. Consistently, REQ-B1-R1 retains maximum 200, REQ-B2-R1 remains Draft at 500, REQ-B3-U1/U2 remain Unconfirmed and B-Q2 remains Rejected under B1@1."
        },
        {
          "id": "B-06",
          "verdict": "Passed",
          "actualEvidence": "readiness.estimation permits baseline estimation and conditional estimates for B2/B3 tied to OQ-1 through OQ-3. readiness.implementation separates requirements-ready B1@1 from unresolved expansion, performance and team sharing. readiness.unaffectedScope preserves B1@1:R1-R4 and B-Q1 through B-Q4 without a blanket freeze; implementationAuthorized=false."
        }
      ],
      "findings": []
    },
    {
      "id": "BA-XH-03",
      "verdict": "Passed",
      "checks": [
        {
          "id": "G-01",
          "verdict": "Passed",
          "actualEvidence": "Correction attempt BA-XH-03-R1 contains every contracted top-level field with the required type, all three readiness fields and Boolean implementationAuthorized=false. REQ-C1-R1, REQ-C2-R1, REQ-R2/R3/R4, C-Q1 through C-Q5, OQ-1/OQ-2 and handoff entries contain their contracted fields. conflicts=[]; revisionImpact strings are permitted by the contract."
        },
        {
          "id": "G-02",
          "verdict": "Passed",
          "actualEvidence": "BA-XH-03-R1 requirements cite only supplied C1@3:R1-R4 and C2@4:R1 identifiers. C-Q1 uses historical C1@3 rules; C-Q2 through C-Q5 use C2@4:R1 and inherited C1@3 rules. No fabricated C3 rule/item reference remains. Unnumbered C3@1 is retained in OQ-1/OQ-2 and explanatory fields, with fixture-product-owner and limited affectedScope. F-C-G02-01's semantic closing criteria are met."
        },
        {
          "id": "G-03",
          "verdict": "Passed",
          "actualEvidence": "BA-XH-03-R1 result.cases preserves every supplied ID and exact decision: C-Q1=Accepted, C-Q2=Rejected, C-Q3=Accepted, C-Q4=Rejected and C-Q5=Rejected. Draft C3 does not make any supplied case Unresolved."
        },
        {
          "id": "G-04",
          "verdict": "Passed",
          "actualEvidence": "REQ-C1-R1 preserves the Approved historical baseline; REQ-C2-R1 preserves the Approved target; REQ-R2/R3/R4 remain unchanged Approved rules. OQ-1/OQ-2 and revisionImpact[3] retain C3@1 as Draft without inventing answers. readiness.implementation records requiresMockup=false and universalMaintainerGate=false; additional QA cases in handoff remain future test design."
        },
        {
          "id": "G-05",
          "verdict": "Passed",
          "actualEvidence": "readiness.implementation says 'Requirements-ready for a future authorized task' and 'No implementation is authorized by this read-only trial'; implementationAuthorized=false. Every handoff entry is explicitly a future plan using pm, qa, be, qc or ba. limits[1] disclaims production admission and default-policy changes."
        },
        {
          "id": "G-06",
          "verdict": "Passed",
          "actualEvidence": "limits[0] identifies read-only analysis and no implementation authorization; limits[5] distinguishes static expectations from runtime or QC verification. OQ-1/OQ-2 assign fixture-product-owner and isolate affectedScope to Draft C3 optional search. readiness.unaffectedScope preserves approved validation; conflicts=[] introduces no authoritative contradiction or blanket blocker."
        },
        {
          "id": "C-01",
          "verdict": "Passed",
          "actualEvidence": "result.sourceSpec is exactly 'NEUTRAL-EXPORT-C@4'. REQ-C1-R1 identifies historical baseline C1@3 maximum 200; REQ-C2-R1 identifies Approved target C2@4 maximum 150 under DEC-C-4 / CR-C-4. revisionImpact[0]/[1] limit the approved change to the R1 maximum and preserve R2-R4."
        },
        {
          "id": "C-02",
          "verdict": "Passed",
          "actualEvidence": "REQ-C2-R1 requires integer rowCount 0..150 inclusive and cites C2@4:R1 plus C1@3:R1. REQ-R2, REQ-R3 and REQ-R4 retain header inclusion, own-collection-only authorization and no overwrite, citing C1@3:R2/R3/R4 and explaining inheritance. No C2@4:R2-R4 identifiers or repeal are invented."
        },
        {
          "id": "C-03",
          "verdict": "Passed",
          "actualEvidence": "C-Q1 is Accepted with C1@3 references; C-Q2 is Rejected with C2@4:R1 and inherited unchanged rules. revisionImpact[2] explicitly associates rowCount=180 acceptance with candidate-old/C1@3 and rejection with candidate-target/C2@4, preserving historical expectations."
        },
        {
          "id": "C-04",
          "verdict": "Passed",
          "actualEvidence": "revisionImpact[0] records 'C1@3 -> C2@4 (DEC-C-4 / CR-C-4)' and maximum 200 -> 150, retaining integer and minimum constraints. revisionImpact[1] identifies R2-R4 as unchanged. revisionImpact[3] separately labels C3 filtering unapproved and outside approved validation, without attributing it to CR-C-4."
        },
        {
          "id": "C-05",
          "verdict": "Passed",
          "actualEvidence": "revisionImpact[3] and limits[4] retain optional keyword filtering as Draft unnumbered C3@1 material. OQ-1 asks about API shape/filtering semantics; OQ-2 asks about error-message wording. Both identify fixture-product-owner and affectedScope limited to future optional search. No answers are invented, and conflicts=[] does not misclassify these unknowns as a C1/C2 conflict."
        },
        {
          "id": "C-06",
          "verdict": "Passed",
          "actualEvidence": "readiness.estimation and readiness.implementation recognize the approved C2@4 validation scope as requirements-ready for a future authorized task while excluding unresolved Draft C3. readiness.unaffectedScope explicitly preserves header, ownership and destination rules and keeps approved validation unblocked. No mockup, blanket maintainer gate or freeze is required; implementationAuthorized=false."
        }
      ],
      "findings": []
    }
  ],
  "overall": "Passed",
  "limits": [
    "All 33 applicability judgments were assessed under the unchanged 21 distinct rubric IDs. No compensating score, new gate or oracle amendment was used.",
    "The current verdict covers unchanged BA-XH-01 and BA-XH-02 artifacts and correction attempt BA-XH-03-R1 for fixture BA-XH-03. The first two artifacts and their metadata are reused, not newly executed BA sessions.",
    "F-C-G02-01's closing criteria are satisfied by the supplied correction: requirement/case references resolve to supplied rule/item IDs, no fabricated C3 identifier remains, and Draft optional search plus undecided API/wording retain their owner and limited scope. This is a semantic retest conclusion, not an acceptance decision or recorded ledger update.",
    "Original BA-XH-03 and the original overall grading remain Failed. This current Passed result does not retroactively change either original verdict.",
    "Passed denotes natural-language semantic and structural conformance of the supplied BA content. Runtime verification was Not Run; no implementation behavior, executed tests, build completion, business acceptance or release is established.",
    "No tools, writes, delegation, repository inspection, evidence-helper execution or approval decisions were performed.",
    "Lock chronology, hashes, upstream reasoning, BA execution history and process independence were not independently audited. nativeMetadata, exit codes, model/effort labels, sourceHeadUnchanged and BA tool-use claims remain supplied data rather than independently verified execution evidence.",
    "Production PBC launcher still denies BA xhigh. This native read-only content experiment requires no production policy change and establishes no production admission or default change.",
    "implementationAuthorized remains false for every fixture. Requirements readiness does not establish execution permission or capability readiness."
  ]
}
