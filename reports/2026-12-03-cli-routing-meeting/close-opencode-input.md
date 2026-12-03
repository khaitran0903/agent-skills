TASK CLI-ROUTING-MEETING-20261203. Bounded author-response closure inside Round 2. You are opencode, author of the original recommendations below. No tools/writes/delegation/browsing/contact. Vietnamese <=850 words; repo-relative references. Respond explicitly to ALL peer comment IDs aimed at your recommendations, grouping duplicates but keeping IDs; accept/amend/disagree and precise final position. Address the high-model/xhigh-effort conflict and role-only scope. State residual dissent, proposed routing/Dev Lead configuration, pilot acceptance, authority and rollback. No new broad round, no claim of human approval or applied production config.
Coordinator closure questions: Owner explicitly chose the Dev Lead xhigh target; do not ask to choose that target again, but do not manufacture implementation approval from meeting authorization. For same-family variants, define task override.model > role.model (only same CLI) > CLI model, and analogous effort. Does an effort-only high override after a new role xhigh model fail pair validation or use an explicitly approved capability mapping? Pick a clear minimal recommendation, include legacy/running task pinning, no silent downgrade. CLI change must ignore the old role model/effort. Numeric pilot sample counts, 1.5x costs etc are proposals, not measured or approved budgets; avoid ungrounded universal thresholds. No mandatory QA role schema or automatic fallback.
## Your original review
## R1-B@1 — Phản biện kỹ thuật độc lập

**Khuyến nghị:** giữ Dev Lead trên AGY, thử `xhigh` ở cấp role, không nâng mặc định toàn AGY; BA và QA design/oracle chỉ nên pilot, chưa remap vĩnh viễn. Giữ model hiện tại.

Đây là đầu ra vòng 1 để chủ tọa khóa và chuyển phản biện. Chưa có bài peer; không suy diễn đồng thuận hoặc coi cuộc họp hai vòng đã hoàn tất. Không dùng công cụ, sửa tệp hay chạy kiểm thử.

### Routing hiện tại → đề xuất

Nguồn hiện trạng: `PBC/config/agent-registry.json:6–26`; `PBC/tools/agents/tests/routing.test.mjs:15–32`.

| Vai trò | Hiện tại | Đề xuất, chưa triển khai |
|---|---|---|
| Dev Lead | AGY/high | AGY/xhigh riêng role, sau kiểm chứng |
| BA | Codex/max | Giữ mặc định; pilot task AGY/high |
| QA | Codex/xhigh | Giữ mặc định; pilot design/oracle AGY/high; execution theo capability runner |
| PM | Codex/max | Giữ |
| QC, architect, data, security | Codex/xhigh | Giữ; QC read-only, process riêng |
| BE, platform | Codex/high | Giữ |
| FE, UX/UI, docs | AGY/high | Giữ |
| maintainer | Human-only | Giữ |
| OpenCode | Disabled | Giữ disabled; reviewer ngoài cho cuộc họp בלבד |

### OPENCODE-01 — Mở `xhigh` tối thiểu, đúng route

**Nguồn:** `PBC/tools/agents/policy.mjs:20–32,98–103`; `PBC/config/agent-registry.json:8–25`.

**Lý do:** whitelist hiện chỉ cho AGY `high`; quan sát caller về `EFFORT_INVALID` phù hợp source. Chỉ thêm effort vào registry vẫn thất bại.

**Sửa đề xuất:** thêm `roles.dev_lead.effort: "xhigh"`; mở whitelist `xhigh` đúng tổ hợp Dev Lead/AGY/model hiện tại. Giữ `clis.agy.effort: "high"`, precedence override và nhánh Codex. `commandLine` đã truyền effort, không cần sửa để hard-code `xhigh`.

**Acceptance:** unit/argv xác nhận Dev Lead mặc định `xhigh`, override `high` còn hợp lệ; FE/UX/docs vẫn `high`; FE `xhigh|max` bị từ chối; chuyển CLI dùng default CLI mới; OpenCode vẫn bị chặn.

### OPENCODE-02 — Pilot BA và QA theo task, không dựng schema mới

**Nguồn:** `PBC/docs/development/role-profiles.md:26–29,51–59`; `PBC/tools/agents/policy.mjs:24–32,167–170`.

**Lý do:** chưa có so sánh chất lượng/capability để biện minh remap vĩnh viễn. Số role không đo token/quota; một task thất bại không chứng minh bất lực tổng quát.

**Lựa chọn:** dùng `task.execution` hiện có để pilot BA và QA design/oracle trên AGY/high khi được giao; không tạo `qa_design`/`qa_runner` như thể schema đã tồn tại. Giữ implementation-heavy roles hiện hành.

**Acceptance:** cùng nguồn/acceptance revision; chấm độ đúng, truy vết, lỗi bỏ sót và công sức sửa. Oracle có provenance/version ngoài report, không lấy output implementation làm expected. Permanent remap chờ quyết định riêng.

### OPENCODE-03 — Tách reviewer read-only khỏi bằng chứng runner

**Nguồn:** `PBC/docs/development/agent-cli-quickstart.md:167–181`; `PBC/tools/agents/policy.mjs:132–153`.

**Lý do:** AGY `plan`, JSON SUCCESS hay đọc/ghi fixture không chứng minh terminal/build/test hoạt động. Khác CLI không chứng minh độc lập model/provider hoặc QC.

**Sửa đề xuất:** Host/runner kiểm capability thật theo task; QC dùng process riêng, read-only, đúng candidate, không sửa fixture. Không nới permissions để vượt denial. Reviewer đối chiếu observation, exit, assertion và inventory của runner độc lập.

**Acceptance:** Host chạy suite routing hiện có trên candidate; probe tệp và terminal tách biệt; denial được giữ là lỗi, phép kiểm chưa chạy là `Not Run`. Exit 0 không tự thành QC Passed hay Accepted.

### OPENCODE-04 — Kiểm chứng effort qua từng lớp

**Nguồn:** `PBC/docs/development/agent-cli-quickstart.md:175–179`; `agent-skills/reports/2026-12-03-implementation/candidate-2/agy-status.json:3–12`; `agent-skills/reports/2026-12-03-implementation/candidate-2/opencode-native-binding.json:4–17`.

**Lý do:** AGY help quảng bá `xhigh`; status cũ chỉ ghi yêu cầu và execution thành công, không chứng minh effort hiệu lực qua PBC/backend. Metadata OpenCode cũ chứng minh binding/variant được chọn, không audit inference upstream.

**Sửa đề xuất:** probe ghi requested → resolver binding → command thực thi → native metadata, cùng phiên bản CLI/adapter/model và capability. Phân biệt policy cho phép với CLI nhận cờ và backend thực hiện.

**Acceptance:** thiếu effective metadata phải ghi chưa xác minh, không tự chứng nhận. Không silent downgrade/fallback; mismatch chặn kết luận “xhigh end-to-end”.

### OPENCODE-05 — Pilot có ngân sách và rollback rõ

**Nguồn:** `PBC/config/agent-registry.json:5`; `PBC/tools/agents/policy.mjs:10–13`; `PBC/AGENTS.md:39,43`.

**Đề xuất:** sau gate, Dev Lead pilot ba cặp task tương đương `high`/`xhigh`, tối đa 30 phút/lượt. PM/Host chốt trần tổng thời gian, tiền/token và ngưỡng chất lượng trước dispatch; chưa có giá thì không kết luận tiết kiệm. BA/QA là pilot riêng.

**Acceptance:** lưu thời lượng, usage/cost nếu có, lỗi và evidence; dừng khi sai binding, denial hoặc hết ngân sách. Timeout giữ `Unknown`, reconcile trước attempt mới; không retry mù lỗi whitelist.

**Rollback:** theo quyết định được ghi nhận, phục hồi delta registry/whitelist và bỏ override pilot; task mới trở về baseline AGY/high. Không âm thầm hạ effort task đang chạy, không xóa ledger hoặc đụng thay đổi WP01–04.

### OPENCODE-06 — Giữ ranh giới approval, adapter và hai vòng

**Nguồn:** `PBC/docs/development/policies/authority-policy-v1.json:4–8`; `agent-skills/AGENTS.md:7–12`; `agent-skills/skills/coordinator-intake/references/iterative-collaboration.md:19–27,97–101`.

**Lý do:** quyền họp/xhigh cho người tham gia không mặc nhiên duyệt sửa registry. WP01–04 đã review nhưng chưa commit; contract dùng chung không chứng minh adapter PBC đã triển khai.

**Sửa đề xuất:** binding/allowlist/probe ở PBC; phương pháp trung tính ở shared skills. PM rà trước, human gate cho delta governance. Chủ tọa chuyển artifact đã khóa sang vòng 2; phản biện trỏ ID, tác giả trả lời và ghi disposition.

**Acceptance:** mỗi việc có owner, revision, gate, phép kiểm và rollback; OpenCode không được bật worker.

### Lựa chọn và bất đồng cần ghi

- **Ủng hộ có điều kiện:** Dev Lead AGY/xhigh riêng role.
- **Hoãn, chờ dữ liệu:** BA/QA remap vĩnh viễn; owner PM/maintainer.
- **Không ủng hộ:** nâng toàn AGY, đổi model thiếu căn cứ, hoặc lấy đa CLI làm bằng chứng độc lập.
- Disposition trên là đề xuất vòng 1; chưa có phản hồi peer. Mọi kiểm thử/probe trong bản này: **Not Run**.

## Cross-review comments

## agy cross-review
# Phản biện Vòng 2 — AGY (`dev_lead` / Quy trình)

**Ngữ cảnh:** Đầu ra Vòng 2 `CLI-ROUTING-MEETING-20261203` (biến thể phiên họp `gemini-4-hydrogen-xhigh`), đã xem bài Vòng 1 của `opencode` (`R1-B@1`) và `codex` (`C-R1@1`). Chưa có phản hồi của peer cho các comment mới dưới đây. `productionPbcModified: false`; quyền họp không hàm ý duyệt sửa registry, mở rộng rollout hay gỡ `Blocked` cho code ứng dụng Giai đoạn 2 (`stage2AppCodingAuthorized: false`, `PBC/AGENTS.md:40`).

**Quan sát mới:** `agy --model gemini-4-hydrogen-high --effort xhigh` lỗi `FailedBeforeInference` (`exit: 1`, `numTurns: 0`), trong khi `agy models` có `gemini-4-hydrogen-xhigh`. Ngoài ra `PBC/tools/agents/policy.mjs:28` bỏ qua `item.model` (`override.model ?? base.model`) và dòng `31` khóa `agy` ở `['high']`.

## 1. Phản biện chéo

### Tới `opencode` (`R1-B@1`)

- **AGY-R2-01 → `R1-B@1/OPENCODE-01` (`Reject/Amend`):**
  - *Bằng chứng:* Giữ `gemini-4-hydrogen-high` khi bật `dev_lead.effort: "xhigh"` sai thực chứng vì cặp này lỗi `FailedBeforeInference`; bỏ qua `policy.mjs:28` cũng khiến `item.model` vô tác dụng; tiêu chí `"override high còn hợp lệ"` bị hở nếu không đổi đồng bộ `model`.
  - *Sửa cuối:* Giữ `clis.agy` (`gemini-4-hydrogen-high`/`high`); đặt `roles.dev_lead` là `model: "gemini-4-hydrogen-xhigh"`, `effort: "xhigh"`. Sửa `policy.mjs:28` thành `override.model ?? (cli === item.cli ? item.model : undefined) ?? base.model` và dòng `31` kiểm cặp `agy` (`-high`↔`high`, `-xhigh`↔`xhigh`).
  - *Nghiệm thu:* `PBC/tools/agents/tests/routing.test.mjs` đạt ca dương (`dev_lead` `-xhigh`/`xhigh`; `ux_ui`/`fe`/`docs` giữ `-high`/`high`) và ca âm (`-high`+`xhigh`, `-xhigh`+`high`, `dev_lead` chỉ truyền `{effort:'high'}`, `fe`+`xhigh` đều ném `EFFORT_INVALID`).

- **AGY-R2-02 → `R1-B@1/OPENCODE-02` (`Agree/Amend`):**
  - *Bằng chứng:* Đồng ý dùng `task.execution` (`policy.mjs:169`) để pilot BA và QA design/oracle trên `agy/high` mà không bịa schema `qa_design`/`qa_runner` vào `PBC/config/agent-registry.json`. Tuy nhiên `OPENCODE-02` chưa khóa độc lập giữa QA oracle và tài liệu BA; nếu cả BA lẫn QA cùng chạy `agy` trên cùng feature sẽ trùng điểm mù (`agent-skills/skills/coordinator-intake/references/iterative-collaboration.md:60`).
  - *Sửa cuối:* Giữ mặc định `ba` (`codex/max`) và `qa` (`codex/xhigh`). Oracle của QA trích thẳng từ nguồn chuẩn/duyệt ngoài report (`PBC/AGENTS.md:12`, `PBC/docs/development/role-profiles.md:52`), độc lập cả BA lẫn implementation; không pilot đồng thời BA và QA bằng `agy` trên cùng feature nếu thiếu rà chéo `codex`.
  - *Nghiệm thu:* Oracle gắn `baselineRevision`/`targetRevision` trước code; execution test chạy bằng `codex`/CI runner thật.

- **AGY-R2-03 → `R1-B@1/OPENCODE-05` (`Amend`):**
  - *Bằng chứng:* Gộp `"PM/Host chốt ... ngưỡng chất lượng"` lẫn `Host` vận hành ngoài CLI (`PBC/docs/development/role-profiles.md:6`) với `pm`/gate (`PBC/docs/development/policies/authority-policy-v1.json:4-8`). Đòi trần `"tiền/token"` trước dispatch cũng thiếu cơ sở vì `agent-skills/reports/2026-12-03-implementation/candidate-2/agy-status.json` chỉ ghi thời gian, `exitCode`, `stdoutBytes`; ép 6 lượt đối đầu `high/xhigh` vượt nhu cầu giai đoạn.
  - *Sửa cuối:* `pm` chốt ngưỡng chất lượng, `Host` chạy launcher/lease/inventory; pilot `dev_lead` gồm 2 probe launcher + 2–3 task điều phối (`<= 1800000` ms/lượt, không retry mù), chỉ xét chi phí nếu telemetry CLI thật cung cấp.
  - *Nghiệm thu:* Log đủ `requested -> resolved -> argv -> denied_actions`; thiếu usage/reasoning backend ghi `"chưa xác minh"`.

### Tới `codex` (`C-R1@1`)

- **AGY-R2-04 → `C-R1@1/CODEX-01` (`Reject/Amend`):**
  - *Bằng chứng:* Đề xuất giữ `"model hiện tại"` (`gemini-4-hydrogen-high`) khi bật `dev_lead` `xhigh` gây lỗi `FailedBeforeInference`; `CODEX-01` cũng quên sửa `policy.mjs:28` đọc `item.model`, quên cập nhật `PBC/docs/development/role-profiles.md:8` (đang ghi `dev_lead` dùng `gemini-4-hydrogen-high`) và thiếu ca âm/rollback.
  - *Sửa cuối:* Đặt riêng `roles.dev_lead` (`gemini-4-hydrogen-xhigh`, `xhigh`); sửa `policy.mjs:28,31`, đồng bộ `PBC/docs/development/agent-cli-quickstart.md:167` (bỏ hardcode `--effort high`), `role-profiles.md:8` và `routing.test.mjs`, qua `pmPreReview` và duyệt `khaitran0903` (domain `governance`/`delivery`, `PBC/docs/development/policies/authority-policy-v1.json:6,8`).
  - *Nghiệm thu:* Suite dương/âm `routing.test.mjs` đạt và revert 1 commit trả `dev_lead` về `-high`/`high` vẫn xanh suite.

- **AGY-R2-05 → `C-R1@1/CODEX-03` (`Agree/Amend`):**
  - *Bằng chứng:* Đồng ý tách task QA design (`agy/high` qua `task.execution`) khỏi runner (`codex`/CI), không thêm schema mới. Tuy nhiên `CODEX-03` chưa khóa độc lập oracle với tài liệu BA và chưa gắn ràng buộc strict `Passed`-only (`PBC/AGENTS.md:12`, `PBC/docs/development/role-profiles.md:57`).
  - *Sửa cuối:* Ràng buộc oracle QA độc lập cả BA lẫn implementation; runner áp dụng `check_evidence.py` v1 / `node_evidence.py` strict `Passed`-only, giữ `denied_actions` là `Failed`/`Not Run`.
  - *Nghiệm thu:* Oracle trỏ trực tiếp nguồn/manifest ngoài report; `qc-verdict` khớp `candidateCommit`, khác `pid` và `inventoryRef` (`policy.mjs:132-154`).

- **AGY-R2-06 → `C-R1@1/CODEX-05` (`Amend`):**
  - *Bằng chứng:* Trần `"chi phí xhigh <= 1,5 lần baseline"` và `"trần tiền trước chạy"` chưa đo được vì `agy-status.json` và `agyResult()` (`policy.mjs:119-122`) không có token/cost; 6 lượt snapshot cho 1 role điều phối chưa cân xứng giai đoạn (`agent-skills/skills/coordinator-intake/references/iterative-collaboration.md:7,101`).
  - *Sửa cuối:* Dùng ngân sách vận hành kiểm được: 2 probe + 2–3 task pilot điều phối, trần `1800000` ms/lượt, cấm retry tự động khi `Unknown`/`EFFORT_INVALID`, chỉ tính tỷ lệ chi phí khi có usage thật.
  - *Nghiệm thu:* Ghi đủ thời lượng, exit, `denied_actions`, telemetry thật (hoặc `"chưa xác minh"`); dừng ngay khi sai binding/denial, sẵn rollback 1 commit.

## 2. Điều chỉnh khuyến nghị AGY (`AGY-01`..`AGY-06`)

1. **Dev Lead (`AGY-01` sửa đổi):** Chỉ nâng `roles.dev_lead` (`gemini-4-hydrogen-xhigh`, `xhigh`); giữ `clis.agy`, `ux_ui`, `fe`, `docs` ở `gemini-4-hydrogen-high`/`high`. Sửa `policy.mjs:28` (`override.model ?? (cli === item.cli ? item.model : undefined) ?? base.model`) và dòng `31` (chỉ cho cặp `-high`↔`high`, `-xhigh`↔`xhigh`). Ca âm: `-high`+`xhigh`, `-xhigh`+`high`, `dev_lead` chỉ truyền `{effort:'high'}`, `fe`/`ux_ui`/`docs`+`xhigh` -> `EFFORT_INVALID`; `dev_lead`+`{cli:'codex'}` -> `gpt-6.1-sol`/`xhigh`; `opencode` -> `CLI_DISABLED`. Rollback 1 commit 5 file (`PBC/config/agent-registry.json`, `policy.mjs`, `routing.test.mjs`, `agent-cli-quickstart.md`, `role-profiles.md`), chạy `node --test tools/agents/tests/*.test.mjs`.
2. **BA (`AGY-02` sửa đổi):** Chưa remap vĩnh viễn; giữ mặc định `codex/max`. Chỉ pilot `task.execution` (`agy/high`) trên cùng `specRevision`, chấm đối chứng theo rubric ngoài report trước mọi đề xuất đổi registry.
3. **QA (`AGY-03` sửa đổi):** Không thêm schema mới; giữ `qa` mặc định `codex/xhigh`. Tách qua `task.execution`: pilot thiết kế/oracle thuần tệp trên `agy/high` độc lập cả BA lẫn implementation; thực thi giữ `codex`/CI runner thu `observation/exit/inventory` strict `Passed`-only, `denied_actions` giữ `Failed`/`Not Run`.
4. **Nghiệm thu & Benchmark (`AGY-04`, `AGY-05` sửa đổi):** Không lấy native `SUCCESS` (`agy-status.json`) hay số role (`9/13` Codex, `4/13` AGY) làm chất lượng hoặc chi phí/quota. Kiểm theo 3 nấc: unit/negative tests -> 2 probe worktree (`plan`, `accept-edits`) -> 2–3 task pilot (`Unknown` buộc `reconcile`).
5. **Phê duyệt & Shared skills (`AGY-05`, `AGY-06`):** Mọi sửa đổi `PBC/` chờ `pmPreReview` và JSON gate của `khaitran0903` (`PBC/docs/development/policies/authority-policy-v1.json:4-8`), giữ `stage2AppCodingAuthorized: false`. Toàn bộ binding/adapter nằm trong `PBC/`, không tổng quát hóa vào `agent-skills/skills/` (`agent-skills/AGENTS.md:7-8`); giữ `opencode` ở `Disabled`.



## opencode cross-review
# OPENCODE-R2@1 — Phản biện chéo

**Chọn đề xuất Dev Lead AGY `-xhigh/xhigh` riêng role; giữ BA/QA mặc định, chỉ pilot có đối chứng.** Rút lại khuyến nghị R1 “giữ model” cho Dev Lead.

Đã đọc cả hai bài peer trong R2; đây không phải phân tích mù. Chỉ dùng dữ liệu cung cấp, không công cụ/ghi tệp/kiểm thử. Các ý dưới chưa có phản hồi tác giả và không hàm ý phê duyệt.

## Phản biện AGY

### OPENCODE-R2-01 → AGY-01 — Đồng ý, bổ sung precedence và giới hạn role

**Căn cứ:** `PBC/tools/agents/policy.mjs:24–31` chưa đọc `item.model`; AGY-01 đúng khi yêu cầu sửa cả model lẫn effort.

**Sửa cuối:** dùng precedence tại mục hiệu chỉnh dưới; không chỉ mở whitelist AGY toàn cục. `xhigh` chỉ hợp lệ cho `dev_lead` với đúng model tương ứng. Không suy biến thể bằng thay chuỗi.

**Nghiệm thu:** ngoài ca mặc định, kiểm đổi CLI không mang model/effort role cũ; override chỉ một nửa cặp gây mismatch phải bị từ chối. Muốn quay về high bằng override phải chỉ định cả `-high/high`.

### OPENCODE-R2-02 → AGY-03, AGY-04 — Đồng ý tách QA; bổ sung độc lập với BA

**Căn cứ:** `PBC/docs/development/role-profiles.md:52–57` yêu cầu expected từ requirement, ngoài report, không lấy implementation làm oracle. Đổi CLI không bảo đảm độc lập.

**Sửa cuối:** oracle phải có phép suy ra/kiểm tra độc lập từ nguồn có thẩm quyền, không chỉ sao chép acceptance do BA đang được đánh giá tạo ra. Người/phiên kiểm oracle không tự duyệt output BA hoặc implementation của mình.

**Nghiệm thu:** truy vết source revision → expected ID/version → assertion; khóa trước implementation. Task thiết kế AGY không chứng minh execution; runner riêng phải cung cấp observation/exit/inventory. Không thêm schema role.

### OPENCODE-R2-03 → AGY-05 — Điều chỉnh bằng chứng và quy mô pilot

**Căn cứ:** `agent-skills/reports/2026-12-03-implementation/candidate-2/agy-status.json:3–12` không ghi resolved model hay backend effort. Khoảng 152 giây không chứng minh ngân sách phù hợp cho mọi task Dev Lead.

**Sửa cuối:** bỏ suy luận runtime cũ đủ biện minh pilot 3–5 task. Tách kiểm patch, probe launcher và đo chất lượng; probe ghi chỉ khi scope/gate cho phép, bằng fixture hư cấu.

**Nghiệm thu:** xác nhận route/argv/capability trước; sau đó mới pilot nhiệm vụ được giao, với ngân sách chốt trước. Không dùng task ứng dụng đang bị chặn làm bài thử.

## Phản biện Codex

### OPENCODE-R2-04 → C-R1@1/CODEX-01 — Bác bỏ phần “giữ model”

**Căn cứ:** quan sát mới xác nhận `gemini-4-hydrogen-high` + `xhigh` thất bại trước inference: exit 1, `numTurns: 0`. Biến thể cùng họ `gemini-4-hydrogen-xhigh` đã được chọn cho cuộc họp.

**Sửa cuối:** đặt riêng `roles.dev_lead.model = "gemini-4-hydrogen-xhigh"` và `effort = "xhigh"`; giữ `clis.agy` nguyên trạng. Sửa resolver đọc model role, không chỉ thêm effort.

**Nghiệm thu:** argv đúng cặp; cặp xung đột bị chặn trước dispatch. Việc chọn biến thể trong cuộc họp không đóng claim launcher PBC/backend đã kiểm chứng.

### OPENCODE-R2-05 → C-R1@1/CODEX-02 — Đồng ý pilot BA, bổ sung điều kiện quyết định

**Căn cứ:** `PBC/docs/development/role-profiles.md:26–29` đòi truy vết, xử lý xung đột và acceptance kiểm được; chưa có số đo để remap ngay.

**Sửa cuối:** giữ Codex/max. Pilot AGY/high qua `task.execution` hiện có, cùng nguồn/revision, rubric khóa trước và người chấm độc lập với tác giả. Đo lỗi nghiêm trọng/bỏ sót, truy vết, công sức sửa, latency và usage/cost thực.

**Nghiệm thu:** công khai kết quả từng case và giới hạn mẫu; không kết luận tiết kiệm từ số role hoặc native SUCCESS. Remap mặc định cần quyết định riêng sau đánh giá.

### OPENCODE-R2-06 → C-R1@1/CODEX-05, CODEX-06 — Điều chỉnh benchmark; giữ gate riêng

**Căn cứ:** `agent-skills/skills/coordinator-intake/references/iterative-collaboration.md:97–101` yêu cầu kiểm tương xứng; không quy định ba cặp hay tỷ lệ 1,5 lần.

**Sửa cuối:** coi các con số đó là đề nghị ngân sách, không phải chuẩn nghiệm thu sẵn có. Patch routing cần regression/argv; claim tích hợp cần probe thật; quyết định mở rộng cần chất lượng pilot. PM xác lập ngưỡng phù hợp trước dispatch.

**Nghiệm thu:** thiếu telemetry không được đóng tiêu chí chi phí. Structured PM pre-review và human gate phải trỏ đúng revision/scope; cuộc họp không thay approval, QC acceptance hoặc release.

## Hiệu chỉnh khuyến nghị của tôi

### 1. Binding và kiểm cặp

Thay phần sai trong OPENCODE-01 bằng:

```js
const model = override.model
  ?? (cli === item.cli ? item.model : undefined)
  ?? base.model;

const effort = override.effort
  ?? (cli === item.cli ? item.effort : undefined)
  ?? base.effort;
```

Theo `PBC/tools/agents/policy.mjs:24–31`, giữ kiểm CLI/model và nhánh Codex. Với AGY đang xét: cho `-high/high`; chỉ `dev_lead` được `-xhigh/xhigh`. Không tự mở low/medium hay fallback.

Owner tooling chuẩn bị delta tại `PBC/config/agent-registry.json`, `PBC/tools/agents/policy.mjs`, `PBC/tools/agents/tests/routing.test.mjs` và tài liệu liên quan.

### 2. Ma trận kiểm và rollback

Đề nghị kiểm:

- Dev Lead mặc định `-xhigh/xhigh`; FE/UX/UI/docs vẫn `-high/high`.
- Đổi Dev Lead sang Codex dùng default Codex; BA sang AGY dùng high.
- Từ chối hai chiều mismatch, `xhigh` ngoài Dev Lead, effort ngoài whitelist, model không hợp lệ, OpenCode và maintainer dispatch.
- High baseline được chọn tường minh bằng cả cặp vẫn hoạt động; argv không hard-code effort.

Rollback chỉ delta đã duyệt: bỏ cặp role/override pilot để trở lại baseline `-high/high`, phục hồi policy/test tương ứng; không ghi đè thay đổi khác, xóa ledger hoặc hạ effort task đang chạy. Timeout giữ `Unknown`, reconcile trước retry.

### 3. Phạm vi giữ nguyên

Giữ QA Codex/xhigh; pilot thiết kế AGY/high và execution bằng runner đủ capability là phân chia task, không schema mới. Binding PBC không đưa vào shared skills (`agent-skills/AGENTS.md:7–10`).

Theo `PBC/AGENTS.md:37–40` và `PBC/docs/development/policies/authority-policy-v1.json:4–8`, thay đổi chịu gate cần PM rà có cấu trúc rồi human approval đúng phạm vi; code ứng dụng Giai đoạn 2 vẫn `Blocked`. OpenCode vẫn disabled worker, nhưng reviewer ngoài cuộc họp được phép.

**Bản này bàn giao được như phản biện; chưa đóng comment, chưa sửa production, chưa có kết quả kiểm chứng mới do tôi thực hiện.**


## codex cross-review
**CLI-ROUTING-MEETING-20261203 / C-R2@1.** Tôi đã chủ đích đọc cả hai bài peer và quan sát mới. Các disposition dưới đây là đề nghị của Codex; chưa có phản hồi của tác giả cho comment mới, chưa có đồng thuận hay human approval. Các phép kiểm đề xuất đều **Not Run** trong vòng này.

**CODEX-R2-01 → opencode R1-B@1/OPENCODE-01 — bác bỏ “giữ model hiện tại”; đồng ý giới hạn theo role.** Quan sát mới xác nhận `gemini-4-hydrogen-high` + `xhigh` thất bại trước inference, exit 1, zero turns. Vì vậy thêm effort/whitelist đơn thuần vẫn sai.  
**Sửa cuối đề nghị:** riêng `roles.dev_lead` đặt `model: "gemini-4-hydrogen-xhigh"`, `effort: "xhigh"`; giữ `clis.agy` và UX/UI, FE, Docs ở `-high/high`. Override Dev Lead về high phải truyền **cả cặp** `-high/high`; effort `high` riêng không còn mặc nhiên hợp lệ khi model kế thừa là `-xhigh`.  
**Nghiệm thu:** resolver và argv khớp từng cặp; mismatch bị chặn trước spawn. Caller chọn variant xhigh cho cuộc họp không chứng minh launcher PBC đã được sửa hoặc backend effort đã được audit. Nguồn: `PBC/tools/agents/policy.mjs:28`, `PBC/tools/agents/policy.mjs:103`.

**CODEX-R2-02 → agy Vòng 1/AGY-01 — tiếp thu, bổ sung precedence và ca âm.** Đề xuất đọc `item.model` khi cùng CLI sửa đúng chỗ đang bỏ qua model theo role.  
**Sửa cuối đề nghị:** dùng `override.model ?? (cli === item.cli ? item.model : undefined) ?? base.model`; giữ effort theo cùng nguyên tắc. Chỉ định chủ dự án/task được đưa vào override; role chỉ áp dụng khi không đổi CLI. Không tự suy model từ hậu tố effort. Policy AGY cho phép cặp baseline `-high/high`; cặp `-xhigh/xhigh` chỉ mở cho `dev_lead` trong delta này. Không mở thêm low/medium chỉ vì được quảng bá.  
**Nghiệm thu:** kiểm hai chiều mismatch; override thiếu nửa cặp gây mismatch; FE/UX/UI/Docs xhigh bị từ chối; Dev Lead đổi sang Codex dùng default Codex, không mang model/effort AGY; giữ kiểm model độc hại và `CLI_DISABLED`. Nguồn: `PBC/tools/agents/policy.mjs:24`, `PBC/tools/agents/policy.mjs:29`, `PBC/tools/agents/tests/routing.test.mjs:25`.

**CODEX-R2-03 → opencode R1-B@1/OPENCODE-02, OPENCODE-03 — tiếp thu phân task; bổ sung độc lập oracle với BA.** “Không lấy implementation làm expected” vẫn chưa đủ nếu QA chỉ sao chép diễn giải BA.  
**Sửa cuối đề nghị:** giữ `qa` mặc định Codex/xhigh; pilot AGY/high qua `task.execution` hiện có cho thiết kế ngữ nghĩa. QA suy expected độc lập từ requirement có thẩm quyền; đối chiếu diễn giải BA, ghi conflict chưa chốt. Oracle có ID/version ngoài report, reviewer khác BA và implementation, khóa trước code. Không tạo `qa_design`/`qa_runner` như schema sẵn có.  
**Nghiệm thu:** thiết kế được kiểm coverage, expected và provenance; chỉ task execution mới cần capability command thực cùng observation/exit/assertion/inventory. Denial không phủ định toàn bộ năng lực thiết kế; phép chạy thiếu evidence giữ `Not Run`. Nguồn: `PBC/docs/development/role-profiles.md:52`, `PBC/tools/agents/policy.mjs:169`, `PBC/docs/development/agent-cli-quickstart.md:179`.

**CODEX-R2-04 → agy Vòng 1/AGY-02, AGY-04 — đồng ý pilot-only; điều chỉnh lập luận về đơn văn hóa.** Số role cùng CLI/model chỉ mô tả cấu hình, chưa đo tương quan lỗi, tải hoặc chi phí. Reviewer khác CLI cũng chưa chứng minh độc lập upstream/QC.  
**Sửa cuối đề nghị:** giữ BA Codex/max; chưa remap mặc định. Pilot BA AGY/high trên một tập nhỏ task đặc tả tương đương, cùng nguồn/revision; chấm độc lập về truy vết, xử lý xung đột, quyết định bịa thêm, lỗi bỏ sót và công sức sửa. Ghi latency, usage/cost khi có. Reviewer AGY bổ sung cho BE/security chỉ là coverage thêm.  
**Nghiệm thu:** rubric và giới hạn pilot chốt trước; không bỏ sót nghiêm trọng theo oracle; thiếu telemetry ghi chi phí chưa biết. Pilot nhỏ chỉ cho tín hiệu, chưa đủ tuyên bố ưu thế tổng quát. Nguồn: `PBC/docs/development/role-profiles.md:27`, `agent-skills/skills/coordinator-intake/references/iterative-collaboration.md:60`.

**CODEX-R2-05 → agy Vòng 1/AGY-05 — điều chỉnh kiểm chứng và rollback theo giai đoạn.** Status cũ khoảng 152 giây không xác nhận cặp model/effort mới. Bắt buộc hai mode rồi 3–5 task thật là quá rộng để nghiệm thu riêng sửa resolver.  
**Sửa cuối đề nghị:** giai đoạn routing dùng suite regression/argv và một smoke read-only qua launcher PBC sau gate; probe ghi chỉ khi cần kiểm đường ghi trong scope được phép. Benchmark hiệu quả là bước riêng.  
**Nghiệm thu:** route đúng, thao tác cần thiết có evidence, không denial/fallback. Rollback phục hồi **cả model và effort**, delta policy/test/docs và override pilot; kiểm task mới về `-high/high`, giữ ledger/verdict, tránh đụng WP01–04. Timeout giữ `Unknown`, reconcile trước retry. Nguồn: `PBC/docs/development/agent-cli-quickstart.md:175`, `PBC/AGENTS.md:43`.

**CODEX-R2-06 → opencode R1-B@1/OPENCODE-05, OPENCODE-06 — tiếp thu ranh giới quyền; điều chỉnh benchmark bắt buộc.** Ba cặp task và 30 phút/lượt không tự là thước đo chất lượng; timeout cấu hình chỉ là giới hạn vận hành.  
**Sửa cuối đề nghị:** tách nghiệm thu routing, pilot chất lượng và rollout. Mỗi pilot chọn số ca/ngân sách tương xứng trước dispatch; native SUCCESS chỉ thuộc bằng chứng execution. Cuộc họp không cấp quyền sửa config hoặc code ứng dụng. Delta governance chịu PM pre-review có cấu trúc rồi human JSON đúng scope/revision; acceptance và release riêng.  
**Nghiệm thu:** chỉ hành động có quyền tương ứng được tiến hành; Giai đoạn 2 vẫn Blocked. OpenCode tiếp tục disabled làm worker PBC nhưng được phản biện ngoài trong cuộc họp. Binding nằm tại PBC; shared skills giữ phương pháp trung tính. Nguồn: `PBC/AGENTS.md:37`, `PBC/AGENTS.md:40`, `PBC/config/agent-registry.json:6`, `agent-skills/AGENTS.md:7`.

Tôi sửa **C-R1@1/CODEX-01**: rút “giữ model”, thay bằng cặp role-specific nêu trên; bổ sung độc lập với BA vào **CODEX-03**. Tôi rút ngưỡng chi phí **1,5 lần** và yêu cầu cứng ba cặp khỏi **CODEX-05** vì chưa có căn cứ đo. Giữ BA/QA ở pilot-only, các default khác nguyên trạng; không nâng native success, số role hoặc disposition thành chất lượng, tiết kiệm hay phê duyệt.

## Verified observations
{
  "task": "CLI-ROUTING-MEETING-20261203",
  "observedAt": "2026-12-03T08:01:06.565Z",
  "pbcRequestedLeadXhigh": "EFFORT_INVALID",
  "agyHighVariantWithXhigh": {
    "state": "FailedBeforeInference",
    "exit": 1,
    "numTurns": 0,
    "error": "gemini-4-hydrogen-high conflicts with --effort=xhigh"
  },
  "advertisedSameFamilyVariants": [
    "gemini-4-hydrogen-high",
    "gemini-4-hydrogen-xhigh",
    "gemini-4-hydrogen-medium",
    "gemini-4-hydrogen-low"
  ],
  "selectedMeetingVariant": "gemini-4-hydrogen-xhigh",
  "productionPbcModified": false
}