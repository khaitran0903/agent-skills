# Chốt Phản biện Vòng 2 — AGY (`CLI-ROUTING-MEETING-20261203`)

Bản chốt tác giả từ `agy` cho `AGY-01`–`AGY-06`, chỉ dựa trên tài liệu Vòng 2 và quan sát mới. Không mở vòng mới, chưa sửa cấu hình thật (`productionPbcModified: false`), mọi phép kiểm đều `Not Run`. Chủ dự án đã chọn đích `xhigh` cho `dev_lead` (`selectedMeetingVariant: gemini-4-hydrogen-xhigh`) nên không hỏi lại mục tiêu; quyền họp không thay thế phê duyệt triển khai.

## 1. Phản hồi toàn bộ comment Vòng 2 nhắm tới AGY

1. **`OPENCODE-R2-01` & `CODEX-R2-02` → `AGY-01` (`Chấp nhận và sửa`):**
   - *Xung đột biến thể & phạm vi role:* `gemini-4-hydrogen-high` + `--effort=xhigh` lỗi `FailedBeforeInference` (`exit: 1`, `numTurns: 0`). Giữ `clis.agy`, `ux_ui`, `fe`, `docs` ở `gemini-4-hydrogen-high`/`high`; chỉ đặt riêng `roles.dev_lead` là `gemini-4-hydrogen-xhigh`/`xhigh`. Không mở `medium`/`low`, không suy hậu tố chuỗi, không fallback.
   - *Ưu tiên & đổi CLI:* Chốt `override.model ?? (cli === item.cli ? item.model : undefined) ?? base.model` và tương tự cho `effort` (`PBC/tools/agents/policy.mjs:24-31`). Sửa nháp Vòng 2 của `agy`: khi đổi CLI (như `dev_lead` sang `codex`), bỏ qua **cả `item.model` lẫn `item.effort`**, dùng mặc định `clis.codex` trừ khi `override` chỉ định.
   - *Override `{effort: 'high'}` & pin task:* Khuyến nghị tối giản là **fail pair validation (`EFFORT_INVALID`)**, không dùng bảng ánh xạ tự hạ effort. Khi `dev_lead` kế thừa model `-xhigh`, override chỉ truyền `{effort: 'high'}` bị từ chối; muốn về `high` phải truyền đủ cặp `gemini-4-hydrogen-high` + `high`. Task cũ/đang chạy **pin snapshot** `{cli, model, effort}` lúc điều phối, không tự hạ cấp.

2. **`OPENCODE-R2-02` → `AGY-03`, `AGY-04` (`Chấp nhận`):**
   - Không thêm schema `qa_design`/`qa_runner` vào `PBC/config/agent-registry.json`. Giữ `qa` mặc định `codex/xhigh`; tách thiết kế và thực thi qua `task.execution` (`PBC/tools/agents/policy.mjs:169`).
   - Oracle pilot thiết kế QA (`agy/high`, thuần tệp) trích độc lập từ nguồn chuẩn ngoài report (`PBC/AGENTS.md:12`, `PBC/docs/development/role-profiles.md:52-57`), không chép từ BA đang đánh giá hay implementation, khóa trước code. Execution vẫn chạy trên runner `codex`/CI thu `observation/exit/inventory` strict `Passed`-only; `denied_actions` giữ `Failed`/`Not Run`.

3. **`CODEX-R2-04` → `AGY-02`, `AGY-04` (`Chấp nhận`):**
   - Bỏ suy diễn số role (`9/13` Codex, `4/13` AGY) ra tương quan lỗi, tải hay chi phí; reviewer `agy` (`--mode plan`) cho `be`/`security` chỉ tăng coverage, không thay `qc-verdict` độc lập (`PBC/tools/agents/policy.mjs:132-154`).
   - Giữ `ba` mặc định `codex/max`, chưa remap; chỉ pilot hẹp `agy/high` qua `task.execution` cùng revision chuẩn, rubric khóa trước và người chấm độc lập (đo lỗi bỏ sót/bịa đặt, công sức sửa, latency và usage/cost nếu có).

4. **`OPENCODE-R2-03` & `CODEX-R2-05` → `AGY-05` (`Chấp nhận và sửa`):**
   - Rút dùng `agent-skills/reports/2026-12-03-implementation/candidate-2/agy-status.json` (~152s, thiếu model/effort/usage thật) làm căn cứ `3-5` task; bỏ điều kiện cứng `2` probe + `3-5` task khi nghiệm thu patch router.
   - Các mức `2-3`/`3-5` task, `6` lượt, `1,5x`, `1800000` ms chỉ là đề xuất, không phải ngân sách duyệt hay ngưỡng chung; thiếu telemetry ghi `"chưa xác minh"`. Tách nghiệm thu router, smoke launcher sau gate, và pilot hiệu quả do `pm`/`Host` chốt quy mô/ngân sách trước (tránh task Giai đoạn 2 đang `Blocked`).

## 2. Cấu hình, Nghiệm thu, Bất đồng còn lại, Thẩm quyền & Rollback

- **Cấu hình đề xuất:** Giữ `clis.agy` (`gemini-4-hydrogen-high`/`high`), `ux_ui`/`fe`/`docs` (`-high`/`high`), `ba` (`codex/max`), `qa` (`codex/xhigh`), các role Codex khác, `maintainer` (`humanOnly: true`), `opencode` (`disabledClis`). Đặt riêng `roles.dev_lead` là `gemini-4-hydrogen-xhigh`/`xhigh`; sửa `PBC/tools/agents/policy.mjs:24-31` theo precedence và kiểm cặp AGY trên.
- **Nghiệm thu:** (1) *Router (`Not Run`):* ca dương `dev_lead` `-xhigh/xhigh`, `ux_ui`/`fe`/`docs` `-high/high`, override `-high/high` đủ cặp, đổi CLI lấy default CLI đích; ca âm ném `EFFORT_INVALID`/`CLI_DISABLED` (mismatch hai chiều, `{effort:'high'}` lẻ trên `dev_lead`, `xhigh` ngoài `dev_lead`, model lạ, `opencode`, `maintainer`). (2) *Launcher & Pilot:* sau gate, 1 smoke read-only (`plan`) kiểm argv và `denied_actions` (write probe trên fixture hư cấu chỉ chạy nếu cần kiểm đường ghi đúng scope); `Unknown` chờ `reconcile`, cấm fallback/retry.
- **Bất đồng còn lại:** Không còn bất đồng kỹ thuật giữa `agy`, `opencode` (`OPENCODE-R2@1`) và `codex` (`C-R2@1`). Phần mở chỉ là bằng chứng chưa chạy (launcher PBC, backend effort, usage/cost) và quyết định probe ghi hoặc remap BA/QA sau pilot.
- **Thẩm quyền & Rollback:** Delta `PBC/` chờ `pmPreReview` và human JSON gate từ `khaitran0903` (`PBC/docs/development/policies/authority-policy-v1.json:4-8`, `PBC/AGENTS.md:37-40`); giữ `stage2AppCodingAuthorized: false`, không đụng WP01–04, giữ `agent-skills/` trung tính (`agent-skills/AGENTS.md:7-8`). Rollback 1 commit trả **cả `model` và `effort`** trên `PBC/config/agent-registry.json`, `PBC/tools/agents/policy.mjs`, `PBC/tools/agents/tests/routing.test.mjs`, `PBC/docs/development/agent-cli-quickstart.md`, `PBC/docs/development/role-profiles.md` và gỡ override pilot; chạy `node --test tools/agents/tests/*.test.mjs`, kiểm task mới về `-high/high`, giữ nguyên ledger/verdict và snapshot task đang chạy.

