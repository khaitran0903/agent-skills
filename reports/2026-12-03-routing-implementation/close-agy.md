Dựa trên đọc tĩnh toàn bộ mã nguồn, bộ kiểm thử, tài liệu và launcher hiện hành trong [close-agy-input.md](reports/2026-12-03-routing-implementation/close-agy-input.md) (không dùng công cụ thực thi hay kiểm thử ngoài tệp đầu vào), kết luận cho ứng viên `candidate-2` như sau:

### Kết luận tổng quan
- **Rà soát mã nguồn & tài liệu:** **Đạt**, toàn bộ các lỗi kỹ thuật và tài liệu đã nêu ở vòng trước đều đã được khắc phục đúng bằng chứng; **không phát hiện bug trọng yếu còn sót** trong logic định tuyến, ghim binding hay luồng launcher.
- **Cổng bằng chứng thực thi cuối:** **Chưa đóng** cho tới khi nhận được log kết quả của bộ 75 test và smoke read-only cuối trên đúng SHA `candidate-2` (hiện hai bước chạy này mới ở trạng thái đang thực thi theo mô tả đầu vào).

---

### Đối soát đóng/mở các vấn đề trước đó

1. **`commandLine` xác thực trực tiếp binding đã ghim — ĐÃ ĐÓNG**
   - Tại `PBC/tools/agents/policy.mjs:112-120`, `commandLine` gọi trực tiếp `validateBinding(binding.ownerRole, binding.cli, binding.model, binding.effort)` (`policy.mjs:35-47`) mà không resolve lại qua cấu hình mặc định mới.
   - Các đầu vào sai bị chặn trước khi ghép lệnh: `registry.disabledClis` (`CLI_DISABLED`), CLI lạ hoặc thuộc tính prototype qua `!Object.hasOwn(registry.clis, cli)` (`CLI_NOT_CONFIGURED`), `model` không phải chuỗi hoặc sai regex (`MODEL_INVALID`), và `effort` không hợp lệ (`EFFORT_INVALID`).
   - Nhánh `baseline` (`gemini-4-hydrogen-high` + `high`) vẫn được phép với `ownerRole` bất kỳ, bảo đảm binding `high` đã ghi trước đó của `dev_lead` tiếp tục chạy `high` mà không kéo `xhigh`, được kiểm tại `PBC/tools/agents/tests/routing.test.mjs:112-120`.

2. **Chặn `role` prototype, `override` sai kiểu, `model` non-string và mã lỗi `EFFORT_INVALID` — ĐÃ ĐÓNG**
   - `resolveRole` (`policy.mjs:20-34`) kiểm `Object.hasOwn(registry.roles, role)` (`ROLE_UNKNOWN`) và từ chối `override` dạng `null`, mảng hoặc primitive (`EXECUTION_INVALID`); `validateBinding` (`policy.mjs:38`) kiểm `typeof model !== 'string'` trước regex (`MODEL_INVALID`). Các tình huống này được phủ tại `routing.test.mjs:122-132`.
   - Việc giữ nguyên mã lỗi chặt `EFFORT_INVALID` cho cặp model/effort `agy` không thuộc danh sách hỗ trợ (`routing.test.mjs:43-44`) phù hợp chủ đích chính sách capability.

3. **Đường đi `task.execution -> resolveRole -> record -> reconcile` của launcher — ĐÃ ĐÓNG**
   - Trong `cli.mjs` không đổi: `runTask` (`cli.mjs:57`) và `dispatchTask` (`cli.mjs:84`) gọi `validateTask(task)` (`policy.mjs:185`), nối `task.execution ?? {}` vào `resolveRole`.
   - `dispatchTask` xuất lệnh đã xác thực ra `run.cmd` (`cli.mjs:120-121`), đồng thời ghi `binding`, `promptHash` và `policyHash` vào `record`/ledger (`cli.mjs:122-123`).
   - Khi đối soát, `reconcileTask` (`cli.mjs:204-209`) gọi `reconcileRecord` (`policy.mjs:537-545`) đọc `record` đã lưu từ ledger và chỉ cập nhật `record.reconciliation`, **không** gọi lại `resolveRole` hay ghi đè `binding`/`policyHash`.

4. **Phạm vi `authorization.json` và đồng bộ tài liệu / QC — ĐÃ ĐÓNG**
   - `PBC/docs/development/approvals/devlead-xhigh-20261203-authorization.json:12-22` đã bổ sung chính tệp này cùng toàn bộ 9 tệp sửa đổi vào `scope`.
   - Bảng công cụ tại `PBC/docs/development/agent-orchestration.md:73-80` đã khớp `PBC/config/agent-registry.json:8-27` (`dev_lead`: `agy` / `gemini-4-hydrogen-xhigh` / `xhigh`; 12 vai trò AI còn lại, `clis.agy` mặc định `high/high`, `disabledClis: ["opencode"]` và `maintainer` human-only giữ nguyên).
   - `PBC/docs/development/agent-cli-quickstart.md:173` đã sửa diễn đạt thành `binding/policyHash trong record và command trong run.cmd`, khớp đúng trường dữ liệu tại `cli.mjs:121-122`.
   - `PBC/docs/development/role-profiles.md:8`, `PBC/docs/development/rbac-matrix-execution-evaluation-acceptance-plan.md:56` và `PBC/tools/agents/tests/governance.test.mjs:38` (`AS060-AC02-02`) đã cập nhật `dev_lead` `xhigh`, đồng thời giữ nguyên bản ghi lịch sử (`gemini-3.8-flash-high` tại dòng 258 của kế hoạch RBAC).

5. **Bằng chứng thực thi & smoke cuối trên `candidate-2` — CHỜ BẰNG CHỨNG (`Pending`)**
   - Theo dữ liệu cung cấp, phép smoke ở ứng viên trước đã chạy thật qua launcher PBC (mã fixture ngoài prompt, trạng thái `Review`, `SUCCESS`, cặp argv `xhigh`, không sửa file).
   - Tuy nhiên, kết quả bộ 75 test đầy đủ và smoke cuối của `candidate-2` đang chạy và chưa có log trong đầu vào nên chưa thể xác nhận đã `Passed`.

---

### Hành động chốt trước nghiệm thu / merge
- Không cần sửa thêm mã nguồn hay tài liệu trên `candidate-2`.
- Sau khi hai lượt chạy hoàn tất, đính kèm log đạt của toàn bộ suite 75 test và log smoke read-only qua launcher gắn đúng SHA cuối của `candidate-2` để hoàn tất hồ sơ trước khi merge/push.

