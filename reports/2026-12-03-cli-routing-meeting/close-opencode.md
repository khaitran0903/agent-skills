# R2 — Phản hồi tác giả, CLI-ROUTING-MEETING-20261203

**Chốt khuyến nghị: Dev Lead dùng AGY `gemini-4-hydrogen-xhigh/xhigh` riêng role.** Owner đã chọn đích này; không yêu cầu chọn lại. Lựa chọn đích không đồng nghĩa phê duyệt triển khai. Đây là disposition của tôi trong R2, không tuyên bố đồng thuận toàn cuộc họp.

## 1. AGY-R2-01, CODEX-R2-01 — Tiếp thu, sửa OPENCODE-01

Rút “giữ model hiện tại” và “override chỉ `high` vẫn hợp lệ”. Theo quan sát đính kèm, `gemini-4-hydrogen-high` với `xhigh` lỗi trước inference.

Cấu hình đề nghị tại `PBC/config/agent-registry.json`:

- `clis.agy`: giữ `gemini-4-hydrogen-high/high`.
- `roles.dev_lead`: đặt `gemini-4-hydrogen-xhigh/xhigh`.
- FE, UX/UI, docs và các default khác giữ nguyên; BA Codex/max, QA Codex/xhigh. OpenCode vẫn Disabled; maintainer Human-only.

Sửa resolver tại `PBC/tools/agents/policy.mjs:24–31`:

- Model: **task `override.model` > `role.model` chỉ khi cùng CLI > model của CLI đích**.
- Effort: **task `override.effort` > `role.effort` chỉ khi cùng CLI > effort của CLI đích**.

Đổi CLI phải bỏ cả model/effort role cũ; override tường minh vẫn phải hợp lệ với CLI đích. Không suy model từ hậu tố.

**Chọn kiểm cặp nghiêm, không thêm capability mapping:** Dev Lead chỉ override `{effort: "high"}` sẽ kế thừa model `-xhigh`, nên bị `EFFORT_INVALID` trước spawn. Muốn baseline phải chỉ định cả `-high/high`. Cặp `-xhigh/xhigh` chỉ mở cho Dev Lead; không mở toàn AGY hoặc fallback ngầm.

**Legacy/running:** pin CLI, model, effort và revision policy đã resolve. Task cũ thiếu model phải tái dựng/pin binding từ revision gốc trước dispatch; không đủ bằng chứng thì chặn để reconcile. Không áp default mới lên task đang chạy hoặc diễn giải lại bản ghi cũ.

## 2. AGY-R2-02, CODEX-R2-03 — Tiếp thu, bổ sung OPENCODE-02/03

Giữ BA/QA mặc định; pilot qua `task.execution`, không tạo schema `qa_design`/`qa_runner`.

Oracle QA phải suy độc lập từ requirement có thẩm quyền, không sao chép BA hay implementation; có ID/version, source revision, lưu ngoài report và khóa trước code. Người kiểm không tự duyệt output của mình (`PBC/docs/development/role-profiles.md:52–57`).

Không pilot đồng thời BA/QA AGY cùng feature khi thiếu rà chéo độc lập. **Điều chỉnh yêu cầu bắt buộc Codex:** có thể giao Codex rà chéo, nhưng khác CLI không tự chứng minh độc lập.

Runner phải đủ capability và cung cấp observation/exit/assertion/inventory; reviewer/QC read-only, process riêng, đúng candidate. Denial không chứng minh bất lực thiết kế; phép chưa chạy giữ `Not Run`, không nâng thành Passed.

## 3. AGY-R2-03, CODEX-R2-06 — Tiếp thu, sửa OPENCODE-05/06

Tách nghiệm thu routing, pilot chất lượng và rollout. PM xác lập rubric/ngưỡng và đề xuất ngân sách theo thẩm quyền; Host vận hành launcher/lease/inventory, không thay PM hoặc human gate.

Rút yêu cầu cứng ba cặp/30 phút. Hai probe, 2–3 task hay tỷ lệ chi phí 1,5× cũng chỉ là đề xuất, không số đo hoặc ngân sách đã duyệt. Chốt số ca, giới hạn và điều kiện dừng trước dispatch; thiếu telemetry thì chi phí **chưa xác minh**, không tuyên bố tiết kiệm.

## 4. Acceptance cuối

Tại `PBC/tools/agents/tests/routing.test.mjs`, đề nghị kiểm:

- Default Dev Lead đúng cặp mới; FE/UX/UI/docs giữ baseline.
- Hai chiều mismatch, effort-only `high`, xhigh ngoài Dev Lead bị chặn; override đủ cặp baseline hợp lệ.
- Đổi CLI dùng default CLI đích, không mang binding role cũ; giữ chặn OpenCode/maintainer.

Sau gate: smoke read-only qua launcher PBC; probe ghi chỉ khi cần và được phép. Ghi requested → resolved → argv → native metadata, phiên bản/capability và denial. Thiếu effective metadata không đóng claim “xhigh end-to-end”. Pilot chất lượng dùng cùng nguồn/revision, rubric khóa trước, chấm độc lập; không dùng code ứng dụng đang Blocked.

## 5. Thẩm quyền, rollback và bất đồng còn lại

Delta registry/policy/test cùng `PBC/docs/development/agent-cli-quickstart.md`, `PBC/docs/development/role-profiles.md` cần PM pre-review và human JSON đúng scope/revision theo `PBC/docs/development/policies/authority-policy-v1.json:4–8`. Acceptance/release riêng; Giai đoạn 2 vẫn Blocked. Binding ở PBC, không đưa vào shared skills.

Rollback chỉ delta được duyệt, phục hồi **cả model/effort**, policy/test/docs và bỏ override pilot; task mới về baseline. Không hạ task đang chạy, xóa ledger hoặc đụng WP01–04. Sai binding/denial thì dừng; timeout giữ `Unknown`, reconcile trước retry.

**Bất đồng còn lại:** không chấp nhận số mẫu/ngân sách cứng hoặc coi CLI khác là bảo đảm độc lập. Không mở vòng mới. Không dùng công cụ, ghi tệp hay áp cấu hình; mọi kiểm tra đề nghị: **Not Run**.
