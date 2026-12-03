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
