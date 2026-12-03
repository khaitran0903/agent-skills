Đánh giá độc lập hồ sơ triển khai ứng viên `dev_lead` Hydrogen `xhigh` từ [r2-agy-input.md](reports/2026-12-03-routing-implementation/r2-agy-input.md) (chỉ đọc tĩnh nguồn và diff được cung cấp, không chạy công cụ/test).

### Tổng quan theo 6 trọng tâm
- **Thứ tự ưu tiên (precedence):** Đạt tại `tools/agents/policy.mjs:24-29`: `override → role (chỉ khi cli === item.cli) → clis[cli]`. Đổi CLI không kéo `model`/`effort` của role cũ (`dev_lead` sang `codex` dùng `gpt-6.1-sol`/`xhigh`; `ba`/`qa` pilot sang `agy` dùng `gemini-4-hydrogen-high`/`high`).
- **Ép cặp model/effort:** Đạt cho `agy` tại `tools/agents/policy.mjs:33-37` — chỉ cho phép `gemini-4-hydrogen-high/high` (mọi role) hoặc `gemini-4-hydrogen-xhigh/xhigh` (riêng `dev_lead`); tách lẻ `model` hoặc `effort` trên `dev_lead` đều bị chặn trước spawn.
- **Vai trò không bị ảnh hưởng:** Đạt. Theo diff tại `config/agent-registry.json:14`, chỉ `dev_lead` đổi; `clis.agy` mặc định (`high/high`), `disabledClis` (`["opencode"]`), `maintainer` (`humanOnly`) và toàn bộ 12 role AI khác giữ nguyên.
- **Migration binding cũ/đang chạy, xử lý model/override lỗi, phạm vi & bằng chứng trung thực:** Còn 4 điểm cần xử lý bên dưới.

---

### Các lỗi / thiếu sót cần khắc phục

#### 1. [Trung bình] `commandLine` bỏ qua kiểm tra CLI bị tắt/lạ và nội suy thô `model`/`effort` với binding đã ghi
- **Trigger:** Gọi trực tiếp `commandLine(binding, ...)` bằng một record đã lưu (bỏ qua `resolveRole`, đúng theo mô hình giữ nguyên binding cũ) khi `binding.cli` là `'opencode'`, giá trị lạ, hoặc `undefined`; hoặc khi `binding.model` / `binding.effort` bị thiếu (`undefined`) hay chứa khoảng trắng / ký tự shell (`&`, `%`, `"`).
- **Source:** `tools/agents/policy.mjs:105-111` (chỉ kiểm `if (binding.cli === 'codex')`, nhánh còn lại mặc định xuất cờ của `agy` mà không kiểm `registry.disabledClis`, không kiểm `binding.cli === 'agy'`, không kiểm định dạng `binding.model`/`binding.effort`); mô hình truyền record trực tiếp vào `commandLine` nằm tại `tools/agents/tests/routing.test.mjs:112-120`.
- **Correction:** Trong `commandLine`, kiểm tra `if (registry.disabledClis.includes(binding.cli)) fail('CLI_DISABLED');` và chỉ chấp nhận `'codex'` hoặc `'agy'` (ngược lại `fail('CLI_NOT_CONFIGURED')`); xác thực `typeof binding.model === 'string'` khớp `/^[a-z0-9][a-z0-9._/-]{0,99}$/iu` và `typeof binding.effort === 'string'` khớp token hợp lệ (`['none','minimal','low','medium','high','xhigh','max']` hoặc giá trị đã ghi hợp lệ cho `agy`) trước khi ghép lệnh `cmd.exe`. Bổ sung unit test cho các ca lỗi này trong `tools/agents/tests/routing.test.mjs`.

#### 2. [Trung bình] Thiếu mã nguồn và test thực thi cơ chế migration / `policyHash` / `task.execution`
- **Trigger:** Đối chiếu cam kết quy trình trong tài liệu ("Task đã dispatch giữ `binding/argv/policyHash` trong record, không resolve lại bằng default mới khi reconcile; task legacy chưa dispatch cần pin cặp từ revision nguồn", "Pilot BA hoặc QA ... dùng `task.execution`") với phần mã nguồn và diff được nộp.
- **Source:** `docs/development/agent-cli-quickstart.md:171,173`; `tools/agents/tests/routing.test.mjs:112-120` (chỉ kiểm chứng `commandLine(recorded)` không bị `resolveRole` ghi đè trên một object giả lập tĩnh); `tools/agents/policy.mjs` trong gói review bị cắt tại dòng 144 (thiếu `validateTask`) và `## Diff` không chứa code/test của launcher, `reconcile`, `policyHash`, hay `task.execution`.
- **Correction:** Bổ sung phần mã nguồn và regression test cho `validateTask` cùng luồng launcher (`dispatch`, `reconcile`, lưu/kiểm `policyHash`, từ chối hoặc pin legacy `dev_lead` chưa dispatch, nối `task.execution` vào `resolveRole`) để chứng minh migration thực sự vận hành chứ không chỉ dừng ở mô tả tài liệu.

#### 3. [Trung bình] Thiếu bằng chứng chạy kiểm chứng thực tế trong gói review và lệch phạm vi tệp authorization
- **Trigger:** Kiểm tra điều kiện nghiệm thu routing tại tài liệu vận hành và danh sách phạm vi trong tệp ghi nhận ủy quyền.
- **Source:** `docs/development/agent-cli-quickstart.md:175` (yêu cầu regression/argv và smoke read-only qua launcher theo chuỗi `yêu cầu → resolver → argv → native response/metadata` với fixture có mã ngoài prompt); `docs/development/approvals/devlead-xhigh-20261203-authorization.json:12-18`. Gói review không kèm kết quả chạy `node --test tools/agents/tests/*.test.mjs` hay log smoke probe `agy.exe` (`gemini-4-hydrogen-xhigh`/`xhigh`); đồng thời tệp `devlead-xhigh-20261203-authorization.json` có trong nguồn PBC nhưng không nằm trong `scope` tự khai của nó và không có trong `## Diff`.
- **Correction:** Đính kèm log chạy `node --test tools/agents/tests/*.test.mjs` trên đúng candidate SHA và bằng chứng smoke probe read-only qua launcher trước khi nghiệm thu; cập nhật `scope` (hoặc trạng thái theo dõi Git) cho `docs/development/approvals/devlead-xhigh-20261203-authorization.json` nếu tệp này nằm trong commit.

#### 4. [Thấp] `resolveRole` ép kiểu non-string cho `model`, trả mã lỗi `EFFORT_INVALID` cho model AGY không hợp lệ, và tra cứu prototype trên `registry.roles`
- **Trigger:**
  - (a) Truyền `model` không phải chuỗi, ví dụ `resolveRole('be', { model: 123 })` hoặc `{ model: ['gpt-6.1-sol'] }` (hoặc trên `agy`: `{ model: ['gemini-4-hydrogen-high'], effort: 'high' }`): `RegExp.test` tự ép kiểu sang chuỗi nên `codex` cho qua thay vì báo `MODEL_INVALID`, còn `agy` báo `EFFORT_INVALID`.
  - (b) Truyền model không được hỗ trợ cho `agy` kèm `effort` hợp lệ, ví dụ `resolveRole('dev_lead', { model: 'unsupported-model', effort: 'high' })`, hệ thống ném `EFFORT_INVALID` thay vì lỗi model/cặp (lưu ý `tools/agents/tests/routing.test.mjs:43-44` hiện khóa cứng kỳ vọng `EFFORT_INVALID`; trong khi `codex` không chặn model lạ miễn khớp regex).
  - (c) Truyền `role` trùng thuộc tính `Object.prototype` (`resolveRole('constructor', { cli: 'codex' })`) vượt qua `!item` với `skills: undefined`, hoặc truyền `override = null` gây `TypeError` thay vì lỗi kiểm soát.
- **Source:** `tools/agents/policy.mjs:20-38`; `tools/agents/tests/routing.test.mjs:42-44`.
- **Correction:** Kiểm tra `Object.hasOwn(registry.roles, role)`; chặn/chuẩn hóa `override` không phải object; thêm `typeof model !== 'string'` trước regex `MODEL_INVALID`; cân nhắc tách mã lỗi riêng cho model AGY ngoài danh sách cho phép (và đồng bộ test nếu đổi mã lỗi).

---

### Ghi chú trung thực về phạm vi & bằng chứng
Tài liệu `docs/development/approvals/devlead-xhigh-20261203-authorization.json:22` và `docs/development/agent-cli-quickstart.md:175` thể hiện trung thực rằng đây chỉ là bản chép ủy quyền chat (không phải chữ ký số độc lập của con người) và việc CLI nhận cờ không chứng nhận backend reasoning thực tế hay hiệu quả tiết kiệm quota. Vì gói review không có output chạy test/smoke launcher, review này chỉ xác nhận logic đọc tĩnh trên 5 tệp trong diff.

