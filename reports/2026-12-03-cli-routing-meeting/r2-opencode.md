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
