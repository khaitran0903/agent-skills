## Kết luận

**Không phát hiện lỗi trọng yếu còn lại trong phạm vi routing của candidate-2 từ mã nguồn được cung cấp.** Có thể đóng các finding về triển khai và tài liệu dưới đây; **chưa kết luận nghiệm thu cuối Passed**, vì full75 và smoke cuối đang chạy, chưa có kết quả trong hồ sơ này.

Đây là rà soát tĩnh nội dung đính kèm; không dùng công cụ, chạy test, ghi tệp hay thực hiện merge/push.

## Đối soát finding trước

### 1. `commandLine` bỏ qua validation binding đã pin — **Đóng**

`PBC/tools/agents/policy.mjs:112-119` gọi `validateBinding` trực tiếp trên binding được truyền vào, **không gọi lại `resolveRole`**.

Tại dòng 35-46, validation:
- Chặn CLI disabled, không cấu hình và ngoài hai CLI được hỗ trợ.
- Kiểm `model` là chuỗi đúng định dạng.
- Giới hạn effort Codex và ép đúng hai cặp Hydrogen; xhigh chỉ dành cho `dev_lead`.

`PBC/tools/agents/tests/routing.test.mjs:112-132` có assertions bảo toàn binding Hydrogen high/high và từ chối CLI/model/effort lỗi. Đây là coverage trong source, không phải tuyên bố các test đã chạy đạt.

### 2. Thiếu source chứng minh `task.execution`, lưu binding/hash và reconcile — **Đóng**

Nguồn hiện cung cấp đủ đường nối:
- `PBC/tools/agents/policy.mjs:183-198`: `validateTask` chuyển `task.execution` vào `resolveRole`.
- Launcher đính kèm, dòng 84, 120-123: lấy binding đã resolve, dựng command, ghi `run.cmd`, lưu binding và `policyHash`.
- Launcher dòng 176-179, 204-208 cùng `policy.mjs:537-544`: đọc record rồi reconcile trạng thái thực tế; không resolve lại model/effort theo default mới.

`agent-cli-quickstart.md:173` cũng phân biệt rõ attempt đã dispatch với task legacy chưa dispatch: muốn giữ baseline phải pin cặp từ revision nguồn, không tự đoán.

Không có bằng chứng về lỗi migration trong luồng này để yêu cầu viết lại launcher không đổi.

### 3. Authorization thiếu chính nó trong scope; thiếu evidence chạy cuối — **Đóng phần scope, giữ chờ phần evidence**

`PBC/docs/development/approvals/devlead-xhigh-20261203-authorization.json:12-26` đã liệt kê chính tệp authorization, các tệp liên quan và quyền implement/verification/commit/merge/synchronize main. Giới hạn của bản chép ủy quyền chat vẫn được ghi rõ.

Smoke ứng viên trước được hồ sơ ghi nhận đã chạy thật qua launcher PBC: đọc đúng mã fixture ngoài task, `Review`, native `SUCCESS`, argv xhigh/xhigh và không thay đổi tệp. **Không dùng kết quả đó thay cho smoke candidate-2.**

Phần còn chờ là kết quả full75 và smoke cuối gắn đúng candidate SHA; đây là evidence chưa hoàn tất, không phải lỗi source mới.

### 4. Model non-string, prototype role, malformed override và mã lỗi cặp AGY — **Đóng**

`policy.mjs:21-22,38` đã chặn role kế thừa prototype, override `null`/array/non-object tại resolver và model non-string. Các ca tương ứng có assertions tại `routing.test.mjs:122-131`.

Giữ `EFFORT_INVALID` cho model/cặp AGY không được hỗ trợ là contract strict có chủ ý, đồng bộ với test dòng 38-46; không còn là lỗi cần mở lại.

## Các điểm bảo toàn

Precedence tại `policy.mjs:26-32` đúng: task override → role khi cùng CLI → default CLI đích. Registry giữ AGY mặc định high/high, FE/UX/UI/Docs high, BA/QA Codex, OpenCode disabled và maintainer human-only.

Bảng hiện hành tại `agent-orchestration.md:73-79` đã đúng Dev Lead xhigh; quickstart dòng 173 đã mô tả đúng **binding/hash trong record, command trong `run.cmd`**.

**Đề xuất chốt:** đóng vòng review source candidate-2, không mở thêm finding trọng yếu; chỉ xác nhận nghiệm thu cuối sau khi nhận evidence full75 và smoke cuối trên đúng candidate.
