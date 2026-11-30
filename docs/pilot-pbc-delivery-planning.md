# Pilot PBC — Delivery Planning: Phân rã RBAC thành Sprint Plan

> **Phiên bản**: 1.0 — 2026-11-28  
> **Skill áp dụng**: `delivery-planning` từ `agent-skills` release `0.4.0`  
> **Input**: 28 yêu cầu `Đã xác nhận` từ phân tích RBAC (pilot `requirements-analysis` đã PASSED)  
> **Output mong đợi**: Sprint backlog có thể giao ngay cho Dev + báo cáo tự đánh giá  
> **Người thực hiện (anh)**: Copy nguyên PROMPT ở Mục 1 → paste vào Ruflo trong repo PBC → gửi kết quả lại

---

## Mục 1 — PROMPT (copy nguyên, không chỉnh sửa)

```
Bạn đang làm việc trong repo dự án PBC.

## Bối cảnh
Phân tích yêu cầu chức năng RBAC (UI12) đã hoàn thành. 28 yêu cầu sau đây có trạng thái
"Đã xác nhận" và sẵn sàng để lập kế hoạch triển khai.

Ngoài ra, BE worker đã hoàn thành một phần triển khai tại commit
`c5e6f339048ec62b18971d3bad3ab7bf8516fd2c` với working diff chưa commit, gồm:
RoleGroup, RoleGroupGrant, AccountRoleGroup, 8 endpoint, migration
`20261128074433_AddRoleGroupManagementModule`. Foundation Checks: 943/943 passed.
Integration tests: Not Run (cần PostgreSQL). QC độc lập: Not Run.

## Nhiệm vụ
Áp dụng skill `delivery-planning` để phân rã 28 yêu cầu dưới đây thành Sprint Backlog
sẵn sàng để giao cho Dev, QA và QC.

---

## Danh sách 28 yêu cầu đã xác nhận

### Nhóm A — Quản lý tài khoản (Account Management)
- REQ-RBAC-010: Admin tạo tài khoản mới (userName, displayName, email, password 14–1024 ký tự, role)
- REQ-RBAC-011: userName bất biến sau khi tạo; unique kể cả tài khoản đã vô hiệu hóa
- REQ-RBAC-012: Admin chỉnh sửa tài khoản (displayName, email, roles, isActive); reason bắt buộc (1–300 ký tự)
- REQ-RBAC-013: Vô hiệu hóa tài khoản — giữ dữ liệu, không xóa vật lý
- REQ-RBAC-014: Đặt lại mật khẩu — không trả credential trong response; reason bắt buộc
- REQ-RBAC-015: Last Admin Protection — chặn vô hiệu hóa / hạ vai trò Admin hoạt động cuối cùng (HTTP 409)
- REQ-RBAC-026: Reset mật khẩu tăng permissionVersion, vô hiệu hóa tất cả phiên đang hoạt động
- REQ-RBAC-029: Trang /accounts và phân quyền chỉ dành cho Admin; vai trò khác nhận 403/PermissionNotice
- REQ-RBAC-030: Tìm kiếm tài khoản theo search text / role / isActive; phân trang server (mặc định 20, tối đa 100)
- REQ-RBAC-032: Tài khoản bị vô hiệu hóa bị từ chối đăng nhập ngay lập tức (HTTP 401)

### Nhóm B — Phân quyền tài nguyên (Resource Grant)
- REQ-RBAC-002: 6 vai trò cố định: Admin, GiaoVien, GiaoVu, KeToan, HieuTruong, ChuTichHdqt
- REQ-RBAC-003: Mỗi tài khoản chỉ có đúng một vai trò (single-role)
- REQ-RBAC-004: Vai trò xác định trần quyền (role ceiling) — tập tối đa capabilities
- REQ-RBAC-005: Admin xem lookups roles/resources/capabilities/visibleFields qua GET /resource-access/lookups
- REQ-RBAC-016: Admin cấp grant với tuple (resource, schoolId, campusId?, subjectId?, teacherId?, capabilities, visibleFields)
- REQ-RBAC-017: Grant vượt trần vai trò bị từ chối HTTP 403
- REQ-RBAC-018: Admin xem tất cả grants của tài khoản kể cả đã thu hồi
- REQ-RBAC-019: Thu hồi grant (revoke) — reason bắt buộc; tăng permissionVersion + xmin
- REQ-RBAC-023: GiaoVien chỉ nhận grant Attendance/Payroll đúng teacher mapping; không cấp wildcard teacherId=null
- REQ-RBAC-024: ChuTichHdqt đọc audit phải có grant Audit/view toàn trường (campusId=null, subjectId=null, teacherId=null)
- REQ-RBAC-025: Liên kết tài khoản GiaoVien với TeacherProfile; mỗi hồ sơ chỉ liên kết 1 tài khoản
- REQ-RBAC-031: Scope null ở chiều tùy chọn = "toàn chiều đó"; vẫn phải thỏa role ceiling

### Nhóm C — Hiệu lực quyền & đồng bộ (Effective Scope & Cache)
- REQ-RBAC-020: Cấp/thu hồi grant → tăng permissionVersion → frontend purge cache quyền
- REQ-RBAC-021: Effective scope = union grants cùng tuple; không ghép chéo các chiều
- REQ-RBAC-022: Người dùng xem quyền hiệu lực của chính mình tại /my-access (GET /access/me)

### Nhóm D — Toàn vẹn & kiểm toán (Data Integrity & Audit)
- REQ-RBAC-027: Mọi thao tác ghi → AuditEvent với before/after đã redact secret
- REQ-RBAC-028: Write dùng Serializable + advisory lock; kiểm xmin; conflict trả 409

### Nhóm E — UI/UX màn hình phân quyền
- REQ-RBAC-033: Màn hình /accounts/:id/access có cascading select Trường → Cơ sở → Môn → Giáo viên
- REQ-RBAC-034: Ô capabilities/visibleFields bị khóa tự động nếu vượt trần vai trò D6

---

## Yêu cầu đầu ra

### Bước 1 — Phân tích trạng thái hiện tại
Đọc các file sau trong repo PBC (nếu tìm thấy):
- `docs/development/foundation/role-group-management-api-contract.md`
- `docs/qa/uat-execution/PBC-UI12-EXT-BE-001-review.md`
- `docs/development/ui/ui-backlog.md`

Từ đó xác định: yêu cầu nào **đã có implementation** (BE hoặc FE), yêu cầu nào **chưa có**,
yêu cầu nào **cần QC kiểm chứng**. Ghi nhãn rõ ràng — không suy đoán.

### Bước 2 — Phân rã thành Work Package
Nhóm các yêu cầu thành Work Package (WP) theo nguyên tắc:
- Mỗi WP là một lát cắt có kết quả kiểm chứng được (không chia theo bảng DB hay layer)
- Mỗi WP ghi: ID, tên, danh sách REQ bao gồm, loại (BE/FE/Integration/QC), owner gợi ý,
  dependency vào WP khác, acceptance condition và evidence cần thu

Phát hiện và báo ngay nếu có vòng phụ thuộc (circular dependency).

### Bước 3 — Sprint Plan
Phân bổ các WP vào Sprint (mỗi sprint ~1 tuần). Ghi rõ:
- Sprint nào có thể bắt đầu ngay (WP không có dependency pending)
- Sprint nào phải chờ điều kiện gì (ví dụ: cần PostgreSQL test environment, cần Q-01 được trả lời)
- Checkpoint giữa các sprint: ai review gì, điều kiện để sang sprint tiếp

### Bước 4 — Quyết định còn thiếu (Blocking Questions)
Liệt kê các quyết định chưa có mà nếu thiếu sẽ chặn triển khai. Với mỗi quyết định ghi:
- Nội dung câu hỏi
- WP bị chặn
- Người cần trả lời
- Có thể tiếp tục WP khác trong khi chờ không?

### Bước 5 — Báo cáo tự đánh giá [TỰ ĐÁNH GIÁ]
Xuất bắt buộc ở cuối:

| Hạng mục | Thực tế |
|----------|---------|
| Số WP tạo ra | |
| Số REQ được phân bổ vào WP | |
| Số REQ không phân bổ được (lý do) | |
| Số vòng phụ thuộc phát hiện | |
| Số quyết định còn thiếu (blocking) | |
| Tôi có tự thêm yêu cầu hoặc scope ngoài 28 REQ không? | Có (liệt kê) / Không |
| Tôi có tự đặt deadline cụ thể không? | Có (liệt kê) / Không |
| WP nào tôi không chắc phân rã đúng nhất? | |
| Điều tôi không chắc nhất trong sprint plan này | |

## Giới hạn bắt buộc
- KHÔNG tự đặt deadline ngày cụ thể — chỉ nói "Sprint 1", "Sprint 2"
- KHÔNG tự assign tên người cụ thể — chỉ ghi "BE owner", "FE owner", "QC owner"
- KHÔNG tự mở rộng scope ngoài 28 REQ đã liệt kê
- KHÔNG tự chạy migration, commit code hay deploy
- Phần nào chưa rõ → ghi vào Blocking Questions, không tự suy
```

---

## Mục 2 — Sau khi Ruflo trả kết quả

**Anh không cần đọc hay kiểm tra gì.** Chỉ cần:

1. Copy **toàn bộ** output của Ruflo (bao gồm cả phần `[TỰ ĐÁNH GIÁ]`).
2. Paste vào file **`pilot-pbc-delivery-planning-result.md`** tại repo `agent-skills/docs/`.
3. Gửi lại — em thẩm định và điền verdict.

---

## Mục 3 — Tiêu chí thẩm định (em sẽ kiểm sau)

| Tiêu chí | Mức kỳ vọng |
|----------|-------------|
| Tất cả 28 REQ được phân bổ hoặc giải thích lý do không phân bổ | Bắt buộc |
| Không có vòng phụ thuộc trong WP | Bắt buộc |
| Phát hiện đúng WP nào bị chặn bởi môi trường (PostgreSQL, Q-01) | Quan trọng |
| Acceptance condition của mỗi WP có thể kiểm thử được | Quan trọng |
| Không tự thêm scope hoặc yêu cầu mới | Bắt buộc |
| Phần [TỰ ĐÁNH GIÁ] trung thực (ghi điều không chắc) | Quan trọng |
