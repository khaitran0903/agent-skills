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

