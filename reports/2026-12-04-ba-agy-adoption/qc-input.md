Bạn là QC/reviewer kỹ thuật độc lập, Codex gpt-6.1-sol/xhigh, phiên mới không tham gia sửa. Chỉ dùng stdin; không tools/writes/delegate. Rà exact candidate trong manifest và diff, phản biện correctness/migration/scope/test/docs, trả JSON {verdict:Passed|Changes requested, candidate, checks:[{id,verdict,evidence}], findings:[{id,severity,actual,expected,owner,nextStep,closingCriterion}], pendingEvidence,limits}. Không suy tests đã pass từ source; Host sẽ đối soát full77/smoke riêng trước merge. Đây là independent static/source review, không nhận tự chạy unit/provider. Nếu source đúng, verdict Passed cho source với pending evidence còn phải giao; không mở gate mới.

Owner đã đồng ý chuyển BA AGY/Hydrogen-xhigh/xhigh trong giai đoạn vận hành thử task requirements/spec/acceptance, QC giữ Codex độc lập, Codex/max fallback tường minh. User: "Anh đồng ý! Em cập nhật và merge lên git luôn nha". Codex PM/max pre-review Approved trước source edits. Ba bài neutral trước đạt16case,33QC sau1sửaLow; không suy model superiority.

Acceptance source: chỉ BA binding và exact allow-list ba/dev_lead xhigh; role/CLI defaults/skills/quyền khác giữ. Task override precedence không đổi; mixed pair fail trước spawn; explicit fallback codex/model/max và CLI-only codex→xhigh; old BA codexmax/AGYhigh records still pinned not re-resolved. Check disabledOpenCode/human-only/QCread-only, launcher command unchanged sandbox/permissions. SourceRefs guidance scoped to task contract, no fabricated item IDs or new universal business gate. Docs/bảng hiện hành consistent, historical records unchanged. Report linked docs/development/evidence/2026-12-04-ba-agy-xhigh.md sẽ được thêm trong docs-only final evidence commit sau smoke; hiện chưa có, ghi pendingEvidence, không gọi đây là chứng cứ đã pass.

# Identity
{
  "candidate": "3ff7a72408ac13c01e63bedf499754f04699345a",
  "baseline": "22cde395f1fff268425e4ca5bfe631c0e896c8ee",
  "files": [
    {
      "path": "config/agent-registry.json",
      "sha256": "87bc5f335084c96c48b622fd4a59ff6fb9634fb4871624e6cf59fb9f2122537e"
    },
    {
      "path": "docs/development/agent-cli-quickstart.md",
      "sha256": "2c8b589d32f157ee20bc83f73d33ddd9f4d292680aa2f2c440d12616acb97cd0"
    },
    {
      "path": "docs/development/agent-orchestration.md",
      "sha256": "c089743ae168b0ad87233ed3a18452404ac8facff5fa73f04e9f0fbfc19ed736"
    },
    {
      "path": "docs/development/approvals/ba-agy-xhigh-20261204-authorization.json",
      "sha256": "58dfb0cfa5d3962e32257b53bbccf737f7404a28244ac602e82926feb93132ab"
    },
    {
      "path": "docs/development/rbac-matrix-execution-evaluation-acceptance-plan.md",
      "sha256": "d6187b49cbd0504a36116e3c2a5758a3bd89f76bfc50d4eea37a8bfee9e9457c"
    },
    {
      "path": "docs/development/role-profiles.md",
      "sha256": "9d2eeb500af7e1d2705196cd889de7fc6dd94d94535bd082600c3c3dbc67ea6c"
    },
    {
      "path": "tools/agents/policy.mjs",
      "sha256": "fce37e7c76e1c6897fe8acdbb5766c13c0c034e14ad0bbdef7d69ed4bdd4d474"
    },
    {
      "path": "tools/agents/tests/governance.test.mjs",
      "sha256": "e0db820d841303a5e39cec1c0cba96a1928c0fc205b6b347c1abb4f6f27d6949"
    },
    {
      "path": "tools/agents/tests/routing.test.mjs",
      "sha256": "c9247a54f9953cf8525d3479c74cc6755a1e612018d3892980f58513fbd6b124"
    }
  ],
  "workerStatus": ""
}
# Exact patch
diff --git a/config/agent-registry.json b/config/agent-registry.json
index 4c8a61b..8668841 100644
--- a/config/agent-registry.json
+++ b/config/agent-registry.json
@@ -13,7 +13,7 @@
     "pm": { "cli": "codex", "effort": "max", "skills": ["pbc-delivery-planning", "delivery-planning"] },
     "dev_lead": { "cli": "agy", "model": "gemini-4-hydrogen-xhigh", "effort": "xhigh", "skills": ["pbc-delivery-planning", "delivery-planning"] },
     "architect": { "cli": "codex", "skills": ["pbc-dotnet-clean-architecture", "pbc-ui-design-system"] },
-    "ba": { "cli": "codex", "effort": "max", "skills": ["pbc-delivery-planning", "delivery-planning", "pbc-requirements-analysis", "requirements-analysis", "ba-mockup-review"] },
+    "ba": { "cli": "agy", "model": "gemini-4-hydrogen-xhigh", "effort": "xhigh", "skills": ["pbc-delivery-planning", "delivery-planning", "pbc-requirements-analysis", "requirements-analysis", "ba-mockup-review"] },
     "data": { "cli": "codex", "skills": ["pbc-dotnet-clean-architecture", "pbc-qa-test-design", "qa-test-design"] },
     "ux_ui": { "cli": "agy", "skills": ["pbc-ui-design-system", "ba-mockup-review"] },
     "be": { "cli": "codex", "effort": "high", "skills": ["pbc-dotnet-clean-architecture"] },
diff --git a/docs/development/agent-cli-quickstart.md b/docs/development/agent-cli-quickstart.md
index d404419..09bc2bc 100644
--- a/docs/development/agent-cli-quickstart.md
+++ b/docs/development/agent-cli-quickstart.md
@@ -164,15 +164,25 @@ Các mã lỗi kiểm soát chính tại `policy.mjs`: `APPROVAL_REQUIRED_MISSIN
 
 Codex dùng `codex.exe exec --model <model> -c model_reasoning_effort=<effort> --sandbox <mode> --ephemeral --json -o <report> -` và đọc prompt bằng stdin trên runner CMD. Không dùng `.ps1`, provider prefix `9router/`, variant hoặc cờ bỏ sandbox.
 
-agy dùng `agy.exe --dangerously-skip-permissions --model <resolved-model> --effort <resolved-effort> --mode plan|accept-edits --output-format json --print-timeout <task-timeout-seconds>s -p <chỉ dẫn đọc task>`. Dev Lead dùng riêng `gemini-4-hydrogen-xhigh/xhigh`; FE/UX/UI/Docs và mặc định CLI AGY vẫn `gemini-4-hydrogen-high/high`. Không kết hợp model `-high` với effort `xhigh` hoặc ngược lại. Cờ `--dangerously-skip-permissions` cho agy headless đã được tiếp nhận tại commit `b2287b0`; không áp dụng cho Codex. Thời hạn print đồng bộ ngân sách task, mặc định 1800s; không còn giới hạn riêng 180s. Plan dùng cho read-only nhưng vẫn phải đối chiếu output và hành vi; không coi exit0/JSON SUCCESS là công cụ đã được cấp. `denied_actions` làm task Failed. Không tự thêm cờ quyền khác hoặc sửa permissions để vượt denial.
+agy dùng `agy.exe --dangerously-skip-permissions --model <resolved-model> --effort <resolved-effort> --mode plan|accept-edits --output-format json --print-timeout <task-timeout-seconds>s -p <chỉ dẫn đọc task>`. Dev Lead và BA (vận hành thử) dùng `gemini-4-hydrogen-xhigh/xhigh`; FE/UX/UI/Docs và mặc định CLI AGY vẫn `gemini-4-hydrogen-high/high`. Không kết hợp model `-high` với effort `xhigh` hoặc ngược lại. Cờ `--dangerously-skip-permissions` cho agy headless đã được tiếp nhận tại commit `b2287b0`; không áp dụng cho Codex. Thời hạn print đồng bộ ngân sách task, mặc định 1800s; không còn giới hạn riêng 180s. Plan dùng cho read-only nhưng vẫn phải đối chiếu output và hành vi; không coi exit0/JSON SUCCESS là công cụ đã được cấp. `denied_actions` làm task Failed. Không tự thêm cờ quyền khác hoặc sửa permissions để vượt denial.
 
-### Dev Lead xhigh và task đã tồn tại
+<a id="dev-lead-ba-xhigh-va-task-da-ton-tai"></a>
 
-Model/effort có thứ tự task override → role nếu vẫn cùng CLI → default của CLI đích. Đổi CLI không mang model/effort role cũ. Chỉ cặp Hydrogen xhigh/xhigh của `dev_lead` được thêm vào policy; BA/QA chưa đổi mặc định, OpenCode vẫn disabled. Pilot BA hoặc QA design/oracle bằng AGY/high dùng `task.execution` được giao, không giả có role/schema QA mới. Expected phải có nguồn độc lập cả diễn giải BA lẫn implementation; execution/terminal cần capability riêng.
+### Dev Lead, BA xhigh và task đã tồn tại
 
-Không tự suy variant từ effort: muốn Dev Lead về baseline high phải override **cả** `model: gemini-4-hydrogen-high` và `effort: high`. Override mỗi effort high hoặc mỗi model high khi nửa còn lại kế thừa xhigh bị từ chối `EFFORT_INVALID` trước spawn. Không hạ effort/fallback để vượt lỗi. Task đã dispatch giữ binding/policyHash trong record và command trong `run.cmd`, không resolve lại bằng default mới khi reconcile; task legacy chưa dispatch cần pin cặp từ revision nguồn nếu muốn giữ baseline. Thiếu nguồn thì giữ câu hỏi migration có owner, không tự đoán.
+Model/effort có thứ tự task override → role nếu vẫn cùng CLI → default của CLI đích. Đổi CLI không mang model/effort role cũ. Policy cho cặp Hydrogen xhigh/xhigh đúng hai role `dev_lead` và `ba`; BA mặc định AGY xhigh trong giai đoạn vận hành thử từ 04/12/2026 theo [quyết định Owner](approvals/ba-agy-xhigh-20261204-authorization.json). QA/QC giữ Codex; OpenCode vẫn disabled. Pilot QA design/oracle bằng AGY/high dùng `task.execution` được giao, không giả có role/schema QA mới. Expected phải có nguồn độc lập cả diễn giải BA lẫn implementation; execution/terminal cần capability riêng.
 
-Nghiệm thu routing gồm regression/argv và smoke read-only qua launcher, đúng candidate và fixture hư cấu có mã ngoài prompt. Chuỗi bằng chứng: yêu cầu → resolver → argv → native response/metadata; CLI nhận cờ không chứng minh backend reasoning thực tế hoặc chất lượng tăng. Probe write/command/build/DB chỉ khi cần và có quyền; đọc/ghi file không chứng minh terminal. Rollback chỉ delta đã review, phục hồi cả cặp high/high cùng policy/tests/docs; giữ ledger/task đang chạy và không replay Unknown trước reconcile. Không dùng số vai trò hoặc exit 0 làm bằng chứng tiết kiệm quota; benchmark có rubric/ngân sách/observer trước chạy.
+Không tự suy variant từ effort: muốn Dev Lead hoặc BA về Hydrogen-high phải override **cả** `model: gemini-4-hydrogen-high` và `effort: high`. Override mỗi effort high hoặc mỗi model high khi nửa còn lại kế thừa xhigh bị từ chối `EFFORT_INVALID` trước spawn. Không hạ effort/fallback để vượt lỗi. Task đã dispatch giữ binding/policyHash trong record và command trong `run.cmd`, không resolve lại bằng default mới khi reconcile; task legacy chưa dispatch cần pin cặp từ revision nguồn nếu muốn giữ baseline. Thiếu nguồn thì giữ câu hỏi migration có owner, không tự đoán.
+
+Phương án quay lại BA Codex/max phải được chỉ định tường minh theo scope được giao:
+
+```json
+"execution": { "cli": "codex", "model": "gpt-6.1-sol", "effort": "max" }
+```
+
+Chỉ `{ "cli": "codex" }` nhận CLI default Codex/xhigh, không tự khôi phục max của BA trước đây. Binding BA Codex/max và AGY/high đã lưu vẫn render đúng cặp đã pin; không replay task đang chạy/Unknown. Theo dõi task thực tế về tài liệu/mockup, lỗi truy vết, số vòng sửa và usage trước khi đánh giá hiệu quả lâu dài. BA dùng rule/item ID nguồn đã tồn tại; đoạn văn chưa có ID được truy vết bằng nguồn/vị trí rõ trong phần giải thích/câu hỏi theo contract của task, không tự tạo rule ID như đã được cấp. QC độc lập kiểm cả ngữ nghĩa và traceability; 16/16 case đúng không thay kiểm nội dung. [Evidence](evidence/2026-12-04-ba-agy-xhigh.md) giữ nguyên Failed ban đầu và Passed sau sửa.
+
+Nghiệm thu routing gồm regression/argv và smoke read-only qua launcher, đúng candidate và fixture hư cấu có mã ngoài prompt. Chuỗi bằng chứng: yêu cầu → resolver → argv → native response/metadata; CLI nhận cờ không chứng minh backend reasoning thực tế hoặc chất lượng tăng. Probe write/command/build/DB chỉ khi cần và có quyền; đọc/ghi file không chứng minh terminal. Rollback chỉ delta đã review: BA về Codex/max, Dev Lead về high/high chỉ khi rollback riêng thay đổi Dev Lead; phục hồi policy/tests/docs tương ứng, giữ ledger/task đang chạy và không replay Unknown trước reconcile. Không dùng số vai trò hoặc exit 0 làm bằng chứng tiết kiệm quota; benchmark có rubric/ngân sách/observer trước chạy.
 
 ## Kiểm chứng
 
diff --git a/docs/development/agent-orchestration.md b/docs/development/agent-orchestration.md
index f99c2bc..4e96c2e 100644
--- a/docs/development/agent-orchestration.md
+++ b/docs/development/agent-orchestration.md
@@ -72,14 +72,16 @@ Nguồn chuẩn là [registry](../../config/agent-registry.json). CLI theo chỉ
 
 | Vai trò | CLI mặc định | Model | Effort |
 | --- | --- | --- | --- |
-| PM, BA | Codex | gpt-6.1-sol | max |
+| PM | Codex | gpt-6.1-sol | max |
 | Architect, Data, QA, QC, Security | Codex | gpt-6.1-sol | xhigh |
 | BE, Platform | Codex | gpt-6.1-sol | high |
-| Dev Lead | agy | gemini-4-hydrogen-xhigh | xhigh |
+| Dev Lead, BA (vận hành thử) | agy | gemini-4-hydrogen-xhigh | xhigh |
 | UX/UI, FE, Docs | agy | gemini-4-hydrogen-high | high |
 
 Docs khi được chỉ định Codex dùng xhigh. Maintainer là human-only. Mỗi lần chạy ghi CLI/model/effort thực tế và hash policy/prompt; tên vai trò không chứng minh đã chạy công cụ.
 
+BA được Chủ dự án chấp thuận ngày 04/12/2026 dùng AGY xhigh trong giai đoạn vận hành thử task phân tích yêu cầu/spec/acceptance. QA/QC giữ Codex và QC dùng process read-only riêng. Khi cần quay lại BA Codex/max, chỉ định `task.execution` đủ `{ "cli": "codex", "model": "gpt-6.1-sol", "effort": "max" }` theo quyền task; không auto-fallback hoặc suy hiệu quả dài hạn từ fixture. Attempt đã dispatch giữ binding/policyHash/command cũ, không đổi giữa chừng theo default mới. Xem [quickstart](agent-cli-quickstart.md#dev-lead-ba-xhigh-va-task-da-ton-tai) và [evidence tiếp nhận](evidence/2026-12-04-ba-agy-xhigh.md).
+
 ## Luồng Ruflo
 
 `Ruflo:` bắt buộc dùng `scripts\ruflo.cmd`. Ruflo 3.71.4 native quản lý agent/task ở `.local/ruflo-state`; launcher PBC gọi Codex/agy thực thi. Không dùng native `agent_execute`, không dùng API key/9Router hay snapshot ITS. Phiên bản native được kiểm trước gọi. Đây là luồng `pbc-ruflo-native-cli`, khác runtime `its-9router` được mô tả trong tài liệu ITS.
diff --git a/docs/development/approvals/ba-agy-xhigh-20261204-authorization.json b/docs/development/approvals/ba-agy-xhigh-20261204-authorization.json
new file mode 100644
index 0000000..437cde8
--- /dev/null
+++ b/docs/development/approvals/ba-agy-xhigh-20261204-authorization.json
@@ -0,0 +1,25 @@
+{
+  "schemaVersion": 1,
+  "recordType": "owner-chat-authorization-transcription",
+  "targetRevision": "BA-AGY-ADOPTION-20261204-v1",
+  "actorId": "khaitran0903",
+  "actorType": "human",
+  "authorizationSource": "Direct Owner reply to the recommendation to adopt BA AGY Hydrogen-xhigh/xhigh for a real-task operating trial, retaining independent Codex QC and explicit Codex/max fallback",
+  "statement": "Anh đồng ý! Em cập nhật và merge lên git luôn nha",
+  "scope": [
+    "config/agent-registry.json",
+    "tools/agents/policy.mjs",
+    "tools/agents/tests/routing.test.mjs",
+    "tools/agents/tests/governance.test.mjs",
+    "docs/development/agent-cli-quickstart.md",
+    "docs/development/agent-orchestration.md",
+    "docs/development/role-profiles.md",
+    "docs/development/rbac-matrix-execution-evaluation-acceptance-plan.md",
+    "docs/development/approvals/ba-agy-xhigh-20261204-authorization.json",
+    "docs/development/evidence/2026-12-04-ba-agy-xhigh.md"
+  ],
+  "authorizedActions": ["adopt BA AGY Hydrogen-xhigh/xhigh as default for operating trial", "run checks and neutral read-only native launcher smoke", "commit scoped source and evidence", "merge and synchronize main with origin"],
+  "constraints": ["independent Codex QC retained", "explicit Codex/max fallback; no automatic downgrade", "other roles, CLI defaults, skills and permissions unchanged", "no application or production deployment authority added", "preserve unrelated untracked files and historical attempts/verdicts"],
+  "pmPreReview": "Native Codex/gpt-6.1-sol/max Approved target BA-AGY-ADOPTION-20261204-v1 before source edits; output retained at agent-skills/reports/2026-12-04-ba-agy-adoption/pm-response.md",
+  "limitations": "Faithful transcription of session authorization, not an independently signed approval or final runtime acceptance. No human decidedAt or signature is invented. Original native trial failure remains Failed; corrected pilot is separate."
+}
diff --git a/docs/development/rbac-matrix-execution-evaluation-acceptance-plan.md b/docs/development/rbac-matrix-execution-evaluation-acceptance-plan.md
index 3a2f679..bf3047d 100644
--- a/docs/development/rbac-matrix-execution-evaluation-acceptance-plan.md
+++ b/docs/development/rbac-matrix-execution-evaluation-acceptance-plan.md
@@ -52,8 +52,8 @@ flowchart LR
 
 ### 3 Nguyên tắc Bất biến (Non-negotiable Rules)
 1. **Phân định CLI & Vai trò nghiêm ngặt:** Tuân thủ tuyệt đối [agent-registry.json](PBC/config/agent-registry.json):
-   - **Codex CLI (`gpt-6.1-sol`, Effort `max`):** Phụ trách Quản trị (PM), Thiết kế Kiến trúc (Architect), Lập trình Backend (BE Lead), Kiểm thử Độc lập (QC Lead), An ninh Bảo mật (Security Lead), Nền tảng (Platform Lead).
-   - **agy CLI:** Dev Lead dùng riêng `gemini-4-hydrogen-xhigh/xhigh`; UI/UX, FE Lead và Docs Writer giữ `gemini-4-hydrogen-high/high`. Bổ sung Dev Lead xhigh theo quyết định Chủ dự án ngày 03/12/2026; các bản ghi/evidence thẩm định trước đó giữ nguyên model/effort lịch sử.
+   - **Codex CLI (`gpt-6.1-sol`, effort theo registry):** PM dùng `max`; Architect, QC Lead và Security Lead dùng `xhigh`; BE Lead và Platform Lead dùng `high`.
+   - **agy CLI:** Dev Lead và BA (vận hành thử từ 04/12/2026) dùng `gemini-4-hydrogen-xhigh/xhigh`; UI/UX, FE Lead và Docs Writer giữ `gemini-4-hydrogen-high/high`. Dev Lead theo quyết định Chủ dự án ngày 03/12/2026; BA theo [quyết định tiếp nhận 04/12/2026](approvals/ba-agy-xhigh-20261204-authorization.json), QC vẫn Codex độc lập. Các bản ghi/evidence thẩm định trước đó giữ nguyên model/effort lịch sử.
 2. **Kiểm chứng Độc lập (Không nhận Self-report làm Bằng chứng):** Mọi gói việc phải qua quy trình kiểm thử độc lập của QC Lead chạy trong process riêng biệt, quyền Read-only, trên môi trường thực tế (PostgreSQL 18.7 + Docker UAT). Exit code 0 của Dev chỉ là điều kiện cần để vào Đánh giá, không phải kết quả nghiệm thu.
 3. **Bảo toàn Quy tắc Nghiệp vụ Cốt lõi:**
    - **BR-01 (Đa Nhóm Quyền):** Một tài khoản có thể được phân bổ vào nhiều nhóm quyền; hệ thống tự động hợp quyền theo cơ chế Union Aggregation.
diff --git a/docs/development/role-profiles.md b/docs/development/role-profiles.md
index 8b8a55f..35c2735 100644
--- a/docs/development/role-profiles.md
+++ b/docs/development/role-profiles.md
@@ -24,6 +24,8 @@ Giữ ranh giới nguyên khối .NET/React, schema/contract và tương thích
 Finding thiết kế nêu lựa chọn/hệ quả, hướng xử lý hoặc phép xác minh còn thiếu theo [quy trình chung](agent-orchestration.md#finding-resolution). Đóng góp bài học thiết kế, cập nhật ADR/contract theo thẩm quyền và kiểm hiệu quả được giao; báo cáo theo [ba nhóm](agent-cli-quickstart.md#report-checklist).
 
 ## ba
+Binding mặc định trong giai đoạn vận hành thử từ 04/12/2026: AGY `gemini-4-hydrogen-xhigh/xhigh` theo chỉ định Chủ dự án. Phạm vi BA là phân tích yêu cầu, spec và acceptance/design; QC giữ Codex độc lập. CLI/reasoning không cấp thêm quyền terminal, triển khai hoặc duyệt. Phương án Codex/max dùng override tường minh theo [quickstart](agent-cli-quickstart.md#dev-lead-ba-xhigh-va-task-da-ton-tai), không tự fallback khi lỗi. Task đã chạy giữ binding cũ. Khi contract phân biệt rule/item ID với vị trí văn bản, chỉ dẫn ID thật đã có; đoạn chưa có ID ghi rõ nguồn/vị trí và trạng thái trong câu hỏi/giải thích, không giả định được duyệt.
+
 Đặc tả actor, kỳ công/lương, giá có hiệu lực, dạy thay, xác nhận/khóa/duyệt, quyền và ngoại lệ theo nguồn nghiệp vụ (`pbc-requirements-analysis` cùng `requirements-analysis` 2.0.0 và `ba-mockup-review` 2.0.0 khi task/policy yêu cầu mockup). Phân biệt đề xuất với quyết định đã chốt, phân biệt `Ready` ước lượng với `Ready` triển khai; làm acceptance có thể kiểm và truy vết. Không tự kết luận chính sách thuế/BHXH. [Phụ lục 02/12/2026](foundation/pbc-business-decisions.md#addendum-2026-12-02) đã ghi nhận hướng chốt của `khaitran0903` cho `F06` (RBAC toàn trường tách dữ liệu cơ sở), `F07` (cấm Giáo vụ xem/in phiếu lương, Kế toán in phiếu), `D7` (4 sheet, chỉ `Quản nhiệm ∩ (Q6 ∪ Phú Nhuận) = ∅`; riêng 1 GVTG dạy cả 2 cơ sở chờ chốt trước code Excel Giai đoạn 2) và `F08` (khóa tuần mặc định Giáo vụ, Admin chuyển sang BGH trong Thiết lập nhóm quyền); **code ứng dụng Giai đoạn 2 vẫn `Blocked` chờ duyệt riêng**.
 
 Với sai lệch/thiếu nghĩa nghiệp vụ hoặc xung đột nguồn chưa được chốt, nêu nguồn, tác động, câu hỏi hoặc phương án và người có thẩm quyền chốt theo [xử lý finding](agent-orchestration.md#finding-resolution); không tự chọn theo ngày mới hơn. Khi bàn giao mockup manifest, tách biệt approval UI khỏi duyệt nghiệp vụ/quyền/API. Đề xuất cải tiến requirement/acceptance và truy vết khi có căn cứ; báo cáo theo [ba nhóm](agent-cli-quickstart.md#report-checklist).
diff --git a/tools/agents/policy.mjs b/tools/agents/policy.mjs
index 481df76..da1ab42 100644
--- a/tools/agents/policy.mjs
+++ b/tools/agents/policy.mjs
@@ -41,8 +41,8 @@ function validateBinding(role, cli, model, effort) {
   } else if (cli === 'agy') {
     // Only the reviewed Hydrogen pairs are enabled; CLI support alone is not policy.
     const baseline = model === 'gemini-4-hydrogen-high' && effort === 'high';
-    const leadXhigh = role === 'dev_lead' && model === 'gemini-4-hydrogen-xhigh' && effort === 'xhigh';
-    if (!baseline && !leadXhigh) fail('EFFORT_INVALID');
+    const roleXhigh = ['dev_lead', 'ba'].includes(role) && model === 'gemini-4-hydrogen-xhigh' && effort === 'xhigh';
+    if (!baseline && !roleXhigh) fail('EFFORT_INVALID');
   } else fail('CLI_NOT_CONFIGURED');
 }
 export function shellPath(value) {
diff --git a/tools/agents/tests/governance.test.mjs b/tools/agents/tests/governance.test.mjs
index 53562fc..10c363b 100644
--- a/tools/agents/tests/governance.test.mjs
+++ b/tools/agents/tests/governance.test.mjs
@@ -35,7 +35,7 @@ test('AS060-AC02-01 candidate prompt loading across checkouts',async()=>{
  }
 });
 test('AS060-AC02-02 runtime binding and independent read-only QC',()=>{
- for(const role of Object.keys(p.registry.roles).filter(r=>r!=='maintainer')){const b=p.resolveRole(role);assert.equal(b.model,b.cli==='agy'?(role==='dev_lead'?'gemini-4-hydrogen-xhigh':'gemini-4-hydrogen-high'):'gpt-6.1-sol');}
+ for(const role of Object.keys(p.registry.roles).filter(r=>r!=='maintainer')){const b=p.resolveRole(role);assert.equal(b.model,b.cli==='agy'?(['dev_lead','ba'].includes(role)?'gemini-4-hydrogen-xhigh':'gemini-4-hydrogen-high'):'gpt-6.1-sol');}
  assert.throws(()=>p.validateTask({...task,ownerRole:'qc'}),{code:'MODE_NOT_ALLOWED'});assert.throws(()=>p.resolveRole('maintainer'),{code:'ROLE_HUMAN_ONLY'});assert.throws(()=>p.resolveRole('fe',{cli:'opencode'}));
 });
 test('AS060-AC03-01 governance mapping readiness and authority',()=>{
diff --git a/tools/agents/tests/routing.test.mjs b/tools/agents/tests/routing.test.mjs
index af4b663..ab4a258 100644
--- a/tools/agents/tests/routing.test.mjs
+++ b/tools/agents/tests/routing.test.mjs
@@ -12,12 +12,12 @@ test('prefix selects the actual runtime and keeps the requested work', () => {
   for (const input of ['Ruflo:', 'ITS: sửa', 'tài liệu ghi Ruflo: sửa']) assert.throws(() => routeRequest(input));
 });
 
-test('Dev Lead alone uses Hydrogen xhigh; other adopted bindings stay unchanged', () => {
-  const expected = { pm: ['codex', 'max'], ba: ['codex', 'max'], be: ['codex', 'high'], platform: ['codex', 'high'], architect: ['codex', 'xhigh'], data: ['codex', 'xhigh'], qa: ['codex', 'xhigh'], qc: ['codex', 'xhigh'], security: ['codex', 'xhigh'], dev_lead: ['agy', 'xhigh'], ux_ui: ['agy', 'high'], fe: ['agy', 'high'], docs: ['agy', 'high'] };
+test('Dev Lead and BA use Hydrogen xhigh; other adopted bindings stay unchanged', () => {
+  const expected = { pm: ['codex', 'max'], ba: ['agy', 'xhigh'], be: ['codex', 'high'], platform: ['codex', 'high'], architect: ['codex', 'xhigh'], data: ['codex', 'xhigh'], qa: ['codex', 'xhigh'], qc: ['codex', 'xhigh'], security: ['codex', 'xhigh'], dev_lead: ['agy', 'xhigh'], ux_ui: ['agy', 'high'], fe: ['agy', 'high'], docs: ['agy', 'high'] };
   for (const [role, values] of Object.entries(expected)) {
     const binding = resolveRole(role);
     assert.deepEqual([binding.cli, binding.effort], values, role);
-    assert.equal(binding.model, binding.cli === 'codex' ? 'gpt-6.1-sol' : role === 'dev_lead' ? 'gemini-4-hydrogen-xhigh' : 'gemini-4-hydrogen-high');
+    assert.equal(binding.model, binding.cli === 'codex' ? 'gpt-6.1-sol' : ['dev_lead', 'ba'].includes(role) ? 'gemini-4-hydrogen-xhigh' : 'gemini-4-hydrogen-high');
   }
   assert.throws(() => resolveRole('maintainer'), { code: 'ROLE_HUMAN_ONLY' });
 });
@@ -31,7 +31,7 @@ test('role model and effort apply only on the same CLI; task overrides must form
   assert.deepEqual([codex.cli, codex.model, codex.effort], ['codex', 'gpt-6.1-sol', 'xhigh']);
   const taskOverride = resolveRole('dev_lead', { cli: 'codex', model: 'gpt-6.1-sol', effort: 'high' });
   assert.deepEqual([taskOverride.model, taskOverride.effort], ['gpt-6.1-sol', 'high']);
-  for (const role of ['ba', 'qa']) {
+  for (const role of ['qa']) {
     const pilot = resolveRole(role, { cli: 'agy' });
     assert.deepEqual([pilot.model, pilot.effort], ['gemini-4-hydrogen-high', 'high']);
   }
@@ -42,13 +42,27 @@ test('role model and effort apply only on the same CLI; task overrides must form
     { model: 'gemini-4-hydrogen-medium', effort: 'medium' },
     { model: 'unsupported-model', effort: 'high' }, { effort: 'max' },
   ]) assert.throws(() => resolveRole('dev_lead', override), { code: 'EFFORT_INVALID' });
-  for (const role of ['ux_ui', 'fe', 'docs', 'ba', 'qa', 'platform']) {
+  for (const role of ['ux_ui', 'fe', 'docs', 'pm', 'be', 'architect', 'data', 'qa', 'qc', 'security', 'platform']) {
     assert.throws(() => resolveRole(role, { cli: 'agy', model: 'gemini-4-hydrogen-xhigh', effort: 'xhigh' }), { code: 'EFFORT_INVALID' });
   }
   assert.throws(() => resolveRole('dev_lead', { cli: 'opencode' }), { code: 'CLI_DISABLED' });
   assert.throws(() => resolveRole('dev_lead', { model: 'gpt&whoami' }), { code: 'MODEL_INVALID' });
 });
 
+test('BA operating trial uses explicit fallback and rejects mixed pairs before admission', () => {
+  const ba = resolveRole('ba');
+  assert.deepEqual([ba.cli, ba.model, ba.effort], ['agy', 'gemini-4-hydrogen-xhigh', 'xhigh']);
+  const fallback = resolveRole('ba', { cli: 'codex', model: 'gpt-6.1-sol', effort: 'max' });
+  assert.deepEqual([fallback.cli, fallback.model, fallback.effort], ['codex', 'gpt-6.1-sol', 'max']);
+  assert.deepEqual([resolveRole('ba', { cli: 'codex' }).model, resolveRole('ba', { cli: 'codex' }).effort], ['gpt-6.1-sol', 'xhigh']);
+  const high = resolveRole('ba', { model: 'gemini-4-hydrogen-high', effort: 'high' });
+  assert.deepEqual([high.model, high.effort], ['gemini-4-hydrogen-high', 'high']);
+  for (const execution of [{ effort: 'high' }, { model: 'gemini-4-hydrogen-high' }, { model: 'gemini-4-hydrogen-high', effort: 'xhigh' }, { model: 'gemini-4-hydrogen-xhigh', effort: 'high' }, { effort: 'max' }]) {
+    assert.throws(() => validateTask({ ...task(), ownerRole: 'ba', execution }), { code: 'EFFORT_INVALID' });
+  }
+  assert.equal(validateTask({ ...task(), ownerRole: 'ba' }).cli, 'agy');
+});
+
 test('an explicit CLI uses defaults of that CLI, not overrides for the old CLI', () => {
   assert.equal(resolveRole('be', { cli: 'agy' }).effort, 'high');
   assert.equal(resolveRole('docs', { cli: 'codex' }).effort, 'xhigh');
@@ -90,6 +104,7 @@ test('commands pass resolved model and effort as actual CLI flags with file-base
   assert.match(agy, /--model gemini-4-hydrogen-high --effort high --mode plan/u);
   assert.match(commandLine(resolveRole('dev_lead'), files), /--model gemini-4-hydrogen-xhigh --effort xhigh --mode plan/u);
   assert.match(commandLine(resolveRole('dev_lead'), { ...files, mode: 'workspace-write' }), /--model gemini-4-hydrogen-xhigh --effort xhigh --mode accept-edits/u);
+  assert.match(commandLine(resolveRole('ba'), files), /--model gemini-4-hydrogen-xhigh --effort xhigh --mode plan/u);
   // b2287b0 adopted this flag for agy headless only; Codex keeps its sandbox.
   for (const role of Object.keys(registry.roles).filter(role => !registry.roles[role].humanOnly)) {
     const binding = resolveRole(role);
@@ -119,6 +134,18 @@ test('a recorded high binding stays pinned when rendering an existing attempt af
   assert.equal(resolveRole('dev_lead').effort, 'xhigh');
 });
 
+test('old BA Codex max and AGY high bindings stay pinned across BA default migration', () => {
+  const recorded = { ownerRole: 'ba', cli: 'codex', model: 'gpt-6.1-sol', effort: 'max', executable: 'codex.exe', readOnly: false, skills: [] };
+  const before = structuredClone(recorded);
+  const command = commandLine(recorded, files);
+  assert.match(command, /--model gpt-6\.1-sol -c model_reasoning_effort=max --sandbox read-only/u);
+  assert.doesNotMatch(command, /agy|hydrogen/u);
+  assert.deepEqual(recorded, before);
+  const oldPilot = { ...recorded, cli: 'agy', model: 'gemini-4-hydrogen-high', effort: 'high', executable: 'agy.exe' };
+  assert.match(commandLine(oldPilot, files), /--model gemini-4-hydrogen-high --effort high --mode plan/u);
+  assert.equal(resolveRole('ba').effort, 'xhigh');
+});
+
 test('malformed roles, overrides and recorded bindings fail before command construction', () => {
   for (const role of ['constructor', '__proto__', 'toString']) assert.throws(() => resolveRole(role, { cli: 'codex' }), { code: 'ROLE_UNKNOWN' });
   for (const override of [null, [], 'high']) assert.throws(() => resolveRole('dev_lead', override), { code: 'EXECUTION_INVALID' });
# Relevant final source
## config/agent-registry.json

{
  "version": 1,
  "source": "ITS agent-registry.yaml / OPS-006, adopted 2026-11-17",
  "defaultRole": "pm",
  "execution": { "defaultTimeoutMs": 1800000, "maxTimeoutMs": 7200000, "worktreeDirectory": "worktree" },
  "disabledClis": ["opencode"],
  "clis": {
    "codex": { "executable": "codex.exe", "model": "gpt-6.1-sol", "effort": "xhigh" },
    "agy": { "executable": "agy.exe", "model": "gemini-4-hydrogen-high", "effort": "high" }
  },
  "ruflo": { "version": "3.71.4", "runtime": "pbc-ruflo-native-cli", "nativeExecution": false },
  "roles": {
    "pm": { "cli": "codex", "effort": "max", "skills": ["pbc-delivery-planning", "delivery-planning"] },
    "dev_lead": { "cli": "agy", "model": "gemini-4-hydrogen-xhigh", "effort": "xhigh", "skills": ["pbc-delivery-planning", "delivery-planning"] },
    "architect": { "cli": "codex", "skills": ["pbc-dotnet-clean-architecture", "pbc-ui-design-system"] },
    "ba": { "cli": "agy", "model": "gemini-4-hydrogen-xhigh", "effort": "xhigh", "skills": ["pbc-delivery-planning", "delivery-planning", "pbc-requirements-analysis", "requirements-analysis", "ba-mockup-review"] },
    "data": { "cli": "codex", "skills": ["pbc-dotnet-clean-architecture", "pbc-qa-test-design", "qa-test-design"] },
    "ux_ui": { "cli": "agy", "skills": ["pbc-ui-design-system", "ba-mockup-review"] },
    "be": { "cli": "codex", "effort": "high", "skills": ["pbc-dotnet-clean-architecture"] },
    "fe": { "cli": "agy", "skills": ["pbc-react-typescript-vite", "pbc-ui-design-system"] },
    "qa": { "cli": "codex", "skills": ["pbc-qa-test-design", "qa-test-design"] },
    "qc": { "cli": "codex", "readOnly": true, "independentFrom": ["implementation", "qa", "security"], "skills": ["pbc-qc-independent-verification", "qc-independent-verification"] },
    "security": { "cli": "codex", "skills": ["pbc-application-security"] },
    "platform": { "cli": "codex", "effort": "high", "skills": ["pbc-platform-release"] },
    "docs": { "cli": "agy", "skills": ["pbc-user-documentation"] },
    "maintainer": { "humanOnly": true, "skills": [] }
  }
}


## tools/agents/policy.mjs resolver/guard lines20-47

20: export function resolveRole(role, override = {}) {
21:   if (!Object.hasOwn(registry.roles, role)) fail('ROLE_UNKNOWN');
22:   if (!override || typeof override !== 'object' || Array.isArray(override)) fail('EXECUTION_INVALID');
23:   const item = registry.roles[role];
24:   if (!item) fail('ROLE_UNKNOWN');
25:   if (item.humanOnly) fail('ROLE_HUMAN_ONLY');
26:   const cli = override.cli ?? item.cli;
27:   if (registry.disabledClis.includes(cli)) fail('CLI_DISABLED');
28:   const base = registry.clis[cli];
29:   if (!base) fail('CLI_NOT_CONFIGURED');
30:   const model = override.model ?? (cli === item.cli ? item.model : undefined) ?? base.model;
31:   const effort = override.effort ?? (cli === item.cli ? item.effort : undefined) ?? base.effort;
32:   validateBinding(role, cli, model, effort);
33:   return { ownerRole: role, cli, model, effort, executable: base.executable, readOnly: !!item.readOnly, skills: item.skills };
34: }
35: function validateBinding(role, cli, model, effort) {
36:   if (registry.disabledClis.includes(cli)) fail('CLI_DISABLED');
37:   if (!Object.hasOwn(registry.clis, cli)) fail('CLI_NOT_CONFIGURED');
38:   if (typeof model !== 'string' || !/^[a-z0-9][a-z0-9._/-]{0,99}$/iu.test(model)) fail('MODEL_INVALID');
39:   if (cli === 'codex') {
40:     if (!['none', 'minimal', 'low', 'medium', 'high', 'xhigh', 'max'].includes(effort)) fail('EFFORT_INVALID');
41:   } else if (cli === 'agy') {
42:     // Only the reviewed Hydrogen pairs are enabled; CLI support alone is not policy.
43:     const baseline = model === 'gemini-4-hydrogen-high' && effort === 'high';
44:     const roleXhigh = ['dev_lead', 'ba'].includes(role) && model === 'gemini-4-hydrogen-xhigh' && effort === 'xhigh';
45:     if (!baseline && !roleXhigh) fail('EFFORT_INVALID');
46:   } else fail('CLI_NOT_CONFIGURED');
47: }

## tools/agents/policy.mjs commandLine lines112-120

112: export function commandLine(binding, { promptFile, reportFile, stdoutFile, stderrFile, mode, timeoutMs: requestedTimeout }) {
113:   // Validate the pinned binding itself, without resolving it against new defaults.
114:   validateBinding(binding.ownerRole, binding.cli, binding.model, binding.effort);
115:   if (!['read-only', 'workspace-write'].includes(mode) || (binding.readOnly && mode !== 'read-only')) fail('MODE_NOT_ALLOWED');
116:   const executable = shellPath(binding.path ?? binding.executable);
117:   const timeoutMs = resolveTimeoutMs(requestedTimeout);
118:   if (binding.cli === 'codex') return `${executable} exec --model ${binding.model} -c model_reasoning_effort=${binding.effort} --sandbox ${mode} --ephemeral --json -o ${shellPath(reportFile)} - < ${shellPath(promptFile)} > ${shellPath(stdoutFile)} 2> ${shellPath(stderrFile)}`;
119:   return `${executable} --dangerously-skip-permissions --model ${binding.model} --effort ${binding.effort} --mode ${mode === 'read-only' ? 'plan' : 'accept-edits'} --output-format json --print-timeout ${Math.ceil(timeoutMs / 1000)}s -p "Read AGENTS.md and the assigned worker task at ${shellPath(promptFile).slice(1, -1)}. Execute only that task; do not delegate or switch role." > ${shellPath(stdoutFile)} 2> ${shellPath(stderrFile)}`;
120: }

## tools/agents/tests/routing.test.mjs

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { registry, routeRequest, resolveRole, resolveTimeoutMs, commandLine, hasDeniedActions, cliEnvironment, agyResult, codexRuntimeFailed, validateTask, validateAcceptance, validateWorkdir, changedFiles, git, inScope } from '../policy.mjs';

test('prefix selects the actual runtime and keeps the requested work', () => {
  assert.deepEqual(routeRequest('Ruflo: Xử lý lỗi import'), { project: 'PBC', runtime: 'pbc-ruflo-native-cli', ownerRole: 'pm', request: 'Xử lý lỗi import' });
  assert.equal(routeRequest('  rUfLo : kiểm tra\nluồng công ').runtime, registry.ruflo.runtime);
  assert.equal(routeRequest('PBC: Review công').runtime, 'native-cli');
  for (const input of ['Ruflo:', 'ITS: sửa', 'tài liệu ghi Ruflo: sửa']) assert.throws(() => routeRequest(input));
});

test('Dev Lead and BA use Hydrogen xhigh; other adopted bindings stay unchanged', () => {
  const expected = { pm: ['codex', 'max'], ba: ['agy', 'xhigh'], be: ['codex', 'high'], platform: ['codex', 'high'], architect: ['codex', 'xhigh'], data: ['codex', 'xhigh'], qa: ['codex', 'xhigh'], qc: ['codex', 'xhigh'], security: ['codex', 'xhigh'], dev_lead: ['agy', 'xhigh'], ux_ui: ['agy', 'high'], fe: ['agy', 'high'], docs: ['agy', 'high'] };
  for (const [role, values] of Object.entries(expected)) {
    const binding = resolveRole(role);
    assert.deepEqual([binding.cli, binding.effort], values, role);
    assert.equal(binding.model, binding.cli === 'codex' ? 'gpt-6.1-sol' : ['dev_lead', 'ba'].includes(role) ? 'gemini-4-hydrogen-xhigh' : 'gemini-4-hydrogen-high');
  }
  assert.throws(() => resolveRole('maintainer'), { code: 'ROLE_HUMAN_ONLY' });
});

test('role model and effort apply only on the same CLI; task overrides must form a supported pair', () => {
  const lead = resolveRole('dev_lead');
  assert.deepEqual([lead.cli, lead.model, lead.effort], ['agy', 'gemini-4-hydrogen-xhigh', 'xhigh']);
  const baseline = resolveRole('dev_lead', { model: 'gemini-4-hydrogen-high', effort: 'high' });
  assert.deepEqual([baseline.model, baseline.effort], ['gemini-4-hydrogen-high', 'high']);
  const codex = resolveRole('dev_lead', { cli: 'codex' });
  assert.deepEqual([codex.cli, codex.model, codex.effort], ['codex', 'gpt-6.1-sol', 'xhigh']);
  const taskOverride = resolveRole('dev_lead', { cli: 'codex', model: 'gpt-6.1-sol', effort: 'high' });
  assert.deepEqual([taskOverride.model, taskOverride.effort], ['gpt-6.1-sol', 'high']);
  for (const role of ['qa']) {
    const pilot = resolveRole(role, { cli: 'agy' });
    assert.deepEqual([pilot.model, pilot.effort], ['gemini-4-hydrogen-high', 'high']);
  }
  for (const override of [
    { effort: 'high' }, { model: 'gemini-4-hydrogen-high' },
    { model: 'gemini-4-hydrogen-high', effort: 'xhigh' },
    { model: 'gemini-4-hydrogen-xhigh', effort: 'high' },
    { model: 'gemini-4-hydrogen-medium', effort: 'medium' },
    { model: 'unsupported-model', effort: 'high' }, { effort: 'max' },
  ]) assert.throws(() => resolveRole('dev_lead', override), { code: 'EFFORT_INVALID' });
  for (const role of ['ux_ui', 'fe', 'docs', 'pm', 'be', 'architect', 'data', 'qa', 'qc', 'security', 'platform']) {
    assert.throws(() => resolveRole(role, { cli: 'agy', model: 'gemini-4-hydrogen-xhigh', effort: 'xhigh' }), { code: 'EFFORT_INVALID' });
  }
  assert.throws(() => resolveRole('dev_lead', { cli: 'opencode' }), { code: 'CLI_DISABLED' });
  assert.throws(() => resolveRole('dev_lead', { model: 'gpt&whoami' }), { code: 'MODEL_INVALID' });
});

test('BA operating trial uses explicit fallback and rejects mixed pairs before admission', () => {
  const ba = resolveRole('ba');
  assert.deepEqual([ba.cli, ba.model, ba.effort], ['agy', 'gemini-4-hydrogen-xhigh', 'xhigh']);
  const fallback = resolveRole('ba', { cli: 'codex', model: 'gpt-6.1-sol', effort: 'max' });
  assert.deepEqual([fallback.cli, fallback.model, fallback.effort], ['codex', 'gpt-6.1-sol', 'max']);
  assert.deepEqual([resolveRole('ba', { cli: 'codex' }).model, resolveRole('ba', { cli: 'codex' }).effort], ['gpt-6.1-sol', 'xhigh']);
  const high = resolveRole('ba', { model: 'gemini-4-hydrogen-high', effort: 'high' });
  assert.deepEqual([high.model, high.effort], ['gemini-4-hydrogen-high', 'high']);
  for (const execution of [{ effort: 'high' }, { model: 'gemini-4-hydrogen-high' }, { model: 'gemini-4-hydrogen-high', effort: 'xhigh' }, { model: 'gemini-4-hydrogen-xhigh', effort: 'high' }, { effort: 'max' }]) {
    assert.throws(() => validateTask({ ...task(), ownerRole: 'ba', execution }), { code: 'EFFORT_INVALID' });
  }
  assert.equal(validateTask({ ...task(), ownerRole: 'ba' }).cli, 'agy');
});

test('an explicit CLI uses defaults of that CLI, not overrides for the old CLI', () => {
  assert.equal(resolveRole('be', { cli: 'agy' }).effort, 'high');
  assert.equal(resolveRole('docs', { cli: 'codex' }).effort, 'xhigh');
  assert.equal(resolveRole('pm', { effort: 'high' }).effort, 'high');
  assert.throws(() => resolveRole('fe', { cli: 'opencode' }), { code: 'CLI_DISABLED' });
  assert.throws(() => resolveRole('pm', { model: 'gpt&whoami' }), { code: 'MODEL_INVALID' });
  assert.throws(() => resolveRole('fe', { effort: 'max' }), { code: 'EFFORT_INVALID' });
});

const task = () => ({ id: 'PBC-TEST-001', ownerRole: 'be', mode: 'read-only', inputCommit: 'a'.repeat(40), description: 'Review input', scope: { read: ['docs'], write: [] }, acceptance: ['Report concrete evidence'] });
test('task admission rejects traversal and QC write modes before execution', () => {
  assert.equal(validateTask(task()).cli, 'codex');
  for (const scope of ['../outside', 'docs/../outside', 'D:/outside', '/outside', 'docs\\..\\file']) assert.throws(() => validateTask({ ...task(), scope: { read: [scope], write: [] } }), { code: 'SCOPE_INVALID' });
  assert.throws(() => validateTask({ ...task(), ownerRole: 'qc', mode: 'workspace-write', scope: { read: ['docs'], write: ['docs'] } }), { code: 'MODE_NOT_ALLOWED' });
  assert.throws(() => validateTask({ ...task(), inputCommit: 'HEAD' }), { code: 'EXACT_COMMIT_REQUIRED' });
  assert.throws(() => validateTask({ ...task(), timeoutMs: 999999999 }), { code: 'TIMEOUT_INVALID' });
});

const files = { promptFile: 'D:\\PBC space\\task.md', reportFile: 'D:\\PBC space\\report.md', stdoutFile: 'D:\\PBC space\\events.jsonl', stderrFile: 'D:\\PBC space\\stderr.log', mode: 'read-only' };
test('long tasks default to thirty minutes and accept explicit budgets up to two hours', () => {
  assert.equal(resolveTimeoutMs(), 30 * 60 * 1000);
  for (const timeoutMs of [1000, 300000, 1800000, 3600000, 7200000]) {
    assert.equal(resolveTimeoutMs(timeoutMs), timeoutMs);
    assert.doesNotThrow(() => validateTask({ ...task(), timeoutMs }));
  }
  for (const timeoutMs of [0, 999, -1, 7200001, 1800000.5, '1800000', NaN, Infinity]) assert.throws(() => resolveTimeoutMs(timeoutMs), { code: 'TIMEOUT_INVALID' });
});

test('agy print timeout uses the same task budget as the launcher', () => {
  assert.match(commandLine(resolveRole('fe'), files), /--print-timeout 1800s /u);
  assert.match(commandLine(resolveRole('fe'), { ...files, timeoutMs: 3600000 }), /--print-timeout 3600s /u);
  assert.match(commandLine(resolveRole('fe'), { ...files, timeoutMs: 1501 }), /--print-timeout 2s /u);
});
test('commands pass resolved model and effort as actual CLI flags with file-based input', () => {
  const codex = commandLine(resolveRole('be'), files);
  assert.match(codex, /--model gpt-6\.1-sol -c model_reasoning_effort=high --sandbox read-only/u);
  assert.match(codex, /- < "D:\\PBC space\\task.md"/u);
  const agy = commandLine(resolveRole('fe'), files);
  assert.match(agy, /--model gemini-4-hydrogen-high --effort high --mode plan/u);
  assert.match(commandLine(resolveRole('dev_lead'), files), /--model gemini-4-hydrogen-xhigh --effort xhigh --mode plan/u);
  assert.match(commandLine(resolveRole('dev_lead'), { ...files, mode: 'workspace-write' }), /--model gemini-4-hydrogen-xhigh --effort xhigh --mode accept-edits/u);
  assert.match(commandLine(resolveRole('ba'), files), /--model gemini-4-hydrogen-xhigh --effort xhigh --mode plan/u);
  // b2287b0 adopted this flag for agy headless only; Codex keeps its sandbox.
  for (const role of Object.keys(registry.roles).filter(role => !registry.roles[role].humanOnly)) {
    const binding = resolveRole(role);
    for (const mode of binding.readOnly ? ['read-only'] : ['read-only', 'workspace-write']) {
      const command = commandLine(binding, { ...files, mode });
      if (binding.cli === 'agy') {
        assert.equal(command.match(/ --dangerously-skip-permissions /gu)?.length, 1, role);
        assert.ok(command.includes(`--mode ${mode === 'read-only' ? 'plan' : 'accept-edits'} `), role);
        assert.doesNotMatch(command.replace(' --dangerously-skip-permissions ', ' '), /dangerously|skip-permissions/u);
      } else {
        assert.ok(command.includes(`--sandbox ${mode} `), role);
        assert.doesNotMatch(command, /dangerously|skip-permissions/u);
      }
      assert.doesNotMatch(command, /9router\//u);
    }
  }
  assert.throws(() => commandLine(resolveRole('be'), { ...files, promptFile: 'D:\\%injection%\\file' }), { code: 'UNSAFE_SHELL_PATH' });
});

test('a recorded high binding stays pinned when rendering an existing attempt after the default changes', () => {
  const recorded = { ownerRole: 'dev_lead', cli: 'agy', model: 'gemini-4-hydrogen-high', effort: 'high', executable: 'agy.exe', readOnly: false, skills: [] };
  const before = structuredClone(recorded);
  const command = commandLine(recorded, files);
  assert.match(command, /--model gemini-4-hydrogen-high --effort high --mode plan/u);
  assert.doesNotMatch(command, /xhigh/u);
  assert.deepEqual(recorded, before);
  assert.equal(resolveRole('dev_lead').effort, 'xhigh');
});

test('old BA Codex max and AGY high bindings stay pinned across BA default migration', () => {
  const recorded = { ownerRole: 'ba', cli: 'codex', model: 'gpt-6.1-sol', effort: 'max', executable: 'codex.exe', readOnly: false, skills: [] };
  const before = structuredClone(recorded);
  const command = commandLine(recorded, files);
  assert.match(command, /--model gpt-6\.1-sol -c model_reasoning_effort=max --sandbox read-only/u);
  assert.doesNotMatch(command, /agy|hydrogen/u);
  assert.deepEqual(recorded, before);
  const oldPilot = { ...recorded, cli: 'agy', model: 'gemini-4-hydrogen-high', effort: 'high', executable: 'agy.exe' };
  assert.match(commandLine(oldPilot, files), /--model gemini-4-hydrogen-high --effort high --mode plan/u);
  assert.equal(resolveRole('ba').effort, 'xhigh');
});

test('malformed roles, overrides and recorded bindings fail before command construction', () => {
  for (const role of ['constructor', '__proto__', 'toString']) assert.throws(() => resolveRole(role, { cli: 'codex' }), { code: 'ROLE_UNKNOWN' });
  for (const override of [null, [], 'high']) assert.throws(() => resolveRole('dev_lead', override), { code: 'EXECUTION_INVALID' });
  for (const model of [123, ['gpt-6.1-sol'], {}, 'gpt&whoami', 'gpt%PATH%']) {
    assert.throws(() => resolveRole('be', { model }), { code: 'MODEL_INVALID' });
    assert.throws(() => commandLine({ ...resolveRole('be'), model }, files), { code: 'MODEL_INVALID' });
  }
  assert.throws(() => commandLine({ ...resolveRole('be'), cli: 'opencode' }, files), { code: 'CLI_DISABLED' });
  for (const cli of ['unknown', undefined, 'constructor']) assert.throws(() => commandLine({ ...resolveRole('be'), cli }, files), { code: 'CLI_NOT_CONFIGURED' });
  for (const effort of ['high & whoami', undefined, ['high']]) assert.throws(() => commandLine({ ...resolveRole('be'), effort }, files), { code: 'EFFORT_INVALID' });
});

test('denied actions and sibling paths cannot pass verification', () => {
  assert.equal(hasDeniedActions({ status: 'SUCCESS', result: { denied_actions: ['command'] } }), true);
  assert.equal(hasDeniedActions({ denied_actions: [] }), false);
  assert.equal(inScope('src/Payroll.cs', ['src']), true);
  assert.equal(inScope('src-other/Payroll.cs', ['src']), false);
});

test('Done requires passed acceptance and independent QC of the exact write candidate', () => {
  const record = { id: 'BUILD-001', state: 'Review', mode: 'workspace-write', inputCommit: 'a'.repeat(40) };
  const evidence = { candidateCommit: 'b'.repeat(40), summary: 'Host checked actual output and QC evidence', checks: [{ name: 'Acceptance', status: 'Passed' }] };
  const reviewer = { id: 'QC-001', binding: { ownerRole: 'qc' }, mode: 'read-only', state: 'Review', inputCommit: evidence.candidateCommit };
  assert.doesNotThrow(() => validateAcceptance(record, evidence, reviewer));
  assert.throws(() => validateAcceptance(record, evidence), { code: 'INDEPENDENT_QC_REQUIRED' });
  assert.throws(() => validateAcceptance(record, evidence, { ...reviewer, inputCommit: record.inputCommit }), { code: 'INDEPENDENT_QC_REQUIRED' });
  assert.throws(() => validateAcceptance({ ...record, state: 'Failed' }, evidence, reviewer), { code: 'ACCEPT_REQUIRES_REVIEW' });
  assert.throws(() => validateAcceptance(record, { ...evidence, checks: [{ name: 'Build', status: 'Failed' }] }, reviewer), { code: 'ACCEPTANCE_CHECKS_NOT_PASSED' });
});

test('standalone Codex does not inherit desktop-only sandbox registration', () => {
  const inherited = { PATH: 'existing', CODEX_WINDOWS_REGISTERED_CORE: '1', CODEX_WINDOWS_SANDBOX_PACKAGE_FAMILY: 'desktop', OTHER: 'preserved' };
  const env = cliEnvironment('codex', inherited, { PBC_WORKER_ROLE: 'be' });
  assert.equal(env.CODEX_WINDOWS_REGISTERED_CORE, undefined);
  assert.equal(env.CODEX_WINDOWS_SANDBOX_PACKAGE_FAMILY, undefined);
  assert.equal(env.PATH, 'existing'); assert.equal(env.OTHER, 'preserved');
  assert.equal(inherited.CODEX_WINDOWS_REGISTERED_CORE, '1');
  assert.equal(cliEnvironment('agy', inherited, {}).CODEX_WINDOWS_REGISTERED_CORE, '1');
});

test('agy native response schema is parsed and failures do not become reports', () => {
  assert.equal(agyResult({ status: 'SUCCESS', response: 'Evidence' }), 'Evidence');
  assert.equal(agyResult({ result: 'Legacy evidence' }), 'Legacy evidence');
  assert.equal(agyResult({ status: 'SUCCESS' }), '');
  assert.throws(() => agyResult({ status: 'ERROR', response: 'Failure detail' }), { code: 'CLI_OUTPUT_FAILED' });
});

test('runtime error text read from source is data; a failed tool is classified separately', () => {
  const event = { type: 'item.completed', item: { type: 'command_execution', status: 'completed', exit_code: 0, aggregated_output: 'const message = "windows sandbox failed";' } };
  assert.equal(codexRuntimeFailed([event]), false);
  assert.equal(codexRuntimeFailed([{ ...event, item: { ...event.item, status: 'failed', exit_code: -1, aggregated_output: 'registered Core launch requires an installed app' } }]), true);
});

test('real Git rejects subdirectory write bypass and retains committed changes since the input SHA', t => {
  const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'pbc-routing-test-'));
  t.after(() => {
    const target = path.resolve(fixture);
    if (path.dirname(target) !== path.resolve(os.tmpdir()) || !path.basename(target).startsWith('pbc-routing-test-')) throw Error('Unsafe fixture cleanup');
    fs.rmSync(target, { recursive: true, force: true });
  });
  git(fixture, ['init', '--quiet']);
  fs.mkdirSync(path.join(fixture, 'src'));
  fs.writeFileSync(path.join(fixture, 'outside.txt'), 'baseline\n');
  git(fixture, ['add', '.']);
  const commit = () => git(fixture, ['-c', 'user.name=PBC Test', '-c', 'user.email=pbc-test@example.invalid', '-c', 'commit.gpgsign=false', 'commit', '--quiet', '-m', 'Synthetic routing fixture']);
  commit(); const input = git(fixture, ['rev-parse', 'HEAD']);
  assert.equal(validateWorkdir(fixture, 'read-only', fixture), fs.realpathSync(fixture));
  assert.throws(() => validateWorkdir(fixture, 'workspace-write', fixture), { code: 'WRITE_REQUIRES_ASSIGNED_WORKTREE' });
  assert.throws(() => validateWorkdir(path.join(fixture, 'src'), 'workspace-write', fixture), { code: 'WORKDIR_MUST_BE_REPOSITORY_ROOT' });
  fs.writeFileSync(path.join(fixture, 'outside.txt'), 'committed worker change\n');
  git(fixture, ['add', '.']); commit();
  assert.deepEqual(changedFiles(fixture), []);
  assert.deepEqual(changedFiles(fixture, input), ['outside.txt']);
  fs.writeFileSync(path.join(fixture, 'src', 'untracked.txt'), 'untracked\n');
  assert.deepEqual(changedFiles(fixture, input).sort(), ['outside.txt', 'src/untracked.txt']);
  assert.equal(changedFiles(fixture, input).every(file => inScope(file, ['src'])), false);
});


## tools/agents/tests/governance.test.mjs affected lines

});
test('AS060-AC02-02 runtime binding and independent read-only QC',()=>{
 for(const role of Object.keys(p.registry.roles).filter(r=>r!=='maintainer')){const b=p.resolveRole(role);assert.equal(b.model,b.cli==='agy'?(['dev_lead','ba'].includes(role)?'gemini-4-hydrogen-xhigh':'gemini-4-hydrogen-high'):'gpt-6.1-sol');}
 assert.throws(()=>p.validateTask({...task,ownerRole:'qc'}),{code:'MODE_NOT_ALLOWED'});assert.throws(()=>p.resolveRole('maintainer'),{code:'ROLE_HUMAN_ONLY'});assert.throws(()=>p.resolveRole('fe',{cli:'opencode'}));
});
test('AS060-AC03-01 governance mapping readiness and authority',()=>{

## Human authorization transcription

{
  "schemaVersion": 1,
  "recordType": "owner-chat-authorization-transcription",
  "targetRevision": "BA-AGY-ADOPTION-20261204-v1",
  "actorId": "khaitran0903",
  "actorType": "human",
  "authorizationSource": "Direct Owner reply to the recommendation to adopt BA AGY Hydrogen-xhigh/xhigh for a real-task operating trial, retaining independent Codex QC and explicit Codex/max fallback",
  "statement": "Anh đồng ý! Em cập nhật và merge lên git luôn nha",
  "scope": [
    "config/agent-registry.json",
    "tools/agents/policy.mjs",
    "tools/agents/tests/routing.test.mjs",
    "tools/agents/tests/governance.test.mjs",
    "docs/development/agent-cli-quickstart.md",
    "docs/development/agent-orchestration.md",
    "docs/development/role-profiles.md",
    "docs/development/rbac-matrix-execution-evaluation-acceptance-plan.md",
    "docs/development/approvals/ba-agy-xhigh-20261204-authorization.json",
    "docs/development/evidence/2026-12-04-ba-agy-xhigh.md"
  ],
  "authorizedActions": ["adopt BA AGY Hydrogen-xhigh/xhigh as default for operating trial", "run checks and neutral read-only native launcher smoke", "commit scoped source and evidence", "merge and synchronize main with origin"],
  "constraints": ["independent Codex QC retained", "explicit Codex/max fallback; no automatic downgrade", "other roles, CLI defaults, skills and permissions unchanged", "no application or production deployment authority added", "preserve unrelated untracked files and historical attempts/verdicts"],
  "pmPreReview": "Native Codex/gpt-6.1-sol/max Approved target BA-AGY-ADOPTION-20261204-v1 before source edits; output retained at agent-skills/reports/2026-12-04-ba-agy-adoption/pm-response.md",
  "limitations": "Faithful transcription of session authorization, not an independently signed approval or final runtime acceptance. No human decidedAt or signature is invented. Original native trial failure remains Failed; corrected pilot is separate."
}

# Host acceptance observations (not independent QC unit)
Baseline prior to edit failed BA default assertion, exit1 as expected; final37assertions Passed. Routing18/18 process exit0. Full suite and real BA default/nooverride launcher smoke đang chạy song song trên exactcandidate; chưa dùng làmQC source output.
