# Kết quả Pilot PBC — Delivery Planning RBAC (UI12)

| Mục | Giá trị |
|-----|---------|
| Ngày thực hiện | 28/11/2026 |
| Agent / Model | Ruflo (ruflo MCP) |
| Session | `b3cdd970-3306-49e8-b79c-f8e15f2342a6` |
| Skill kiểm | `delivery-planning` v1.x |
| Input | 29 REQ RBAC (nhóm A–E từ pilot requirements-analysis) |
| Người thẩm định | Em (Antigravity, session `4221339e`) |

---

## Mục 1 — Tóm tắt output của Ruflo

Ruflo đọc ~20 file nguồn (registry, skill, API contract, source code BE + FE, UAT review) qua 67 bước. Output cuối (bước 66):

| Chỉ số | Giá trị |
|--------|---------|
| Work Package (WP) tạo ra | **9** (WP-01 đến WP-09) |
| REQ được phân bổ | **29 / 29** |
| REQ không phân bổ | **0** |
| Vòng phụ thuộc (circular dep) | **0** (DAG tuyến tính) |
| Quyết định còn thiếu | **4** (Q-01 → Q-04) |
| Tự thêm scope ngoài REQ | **Không** |
| Tự đặt deadline cụ thể | **Không** |
| WP không chắc nhất | WP-05 (REQ-RBAC-025 giao thoa UI12/UI03) |

### Cấu trúc 9 Work Package

| WP | Tên | REQ chính | Trạng thái Ruflo ghi nhận |
|----|-----|-----------|--------------------------|
| WP-01 | Account Lifecycle | REQ-RBAC-001–009 | BE + FE committed; cần QC verify |
| WP-02 | RoleGroup CRUD | REQ-RBAC-010–014 | BE + FE committed (commit `494720e`, `9f6c4db`) |
| WP-03 | Grant/Revoke | REQ-RBAC-015–019 | BE + FE committed |
| WP-04 | Effective Scope / View | REQ-RBAC-020–022 | BE committed; FE cần verify |
| WP-05 | TeacherProfile linkage | REQ-RBAC-023–025 | Chưa rõ UI owner — Q-02 |
| WP-06 | EffectiveScope extension | REQ-RBAC-026–027 | Phụ thuộc quyết định Q-04 |
| WP-07 | Integration Tests | REQ-RBAC-028–029 | Blocked — thiếu `PBC_POSTGRES_ADMIN_CONNECTION` |
| WP-08 | Concurrency / xmin | (hỗ trợ WP-07) | Blocked — cùng lý do WP-07 |
| WP-09 | QC Independent Sign-off | Toàn bộ | Chờ WP-01→WP-08 xanh |

---

## Mục 2 — Phát hiện kỹ thuật đáng chú ý

### F-01: JWT Session Invalidation Gap (Bảo mật)

> **Mức độ**: Trung bình — cần quyết định kiến trúc trước QC freeze.

- `Account.SetPasswordHash()` gọi `BumpPermissionVersion()` → `PermissionVersion` tăng trong DB ✅
- `JwtTokens.cs` **không nhúng** `permissionVersion` vào JWT claims
- JWT middleware chỉ kiểm `IsActive` và `Role` — không kiểm `PermissionVersion`
- **Hệ quả**: Session cũ vẫn hợp lệ cho đến khi token hết hạn tự nhiên sau reset mật khẩu
- **Ruflo xác định đúng** và gắn vào Q-01 để chờ quyết định kiến trúc

### F-02: Số REQ là 29, không phải 28

- Prompt ghi "28 yêu cầu" nhưng thực tế list có 29 REQ-ID (nhóm A:10, B:12, C:3, D:2, E:2)
- Ruflo phát hiện, ghi nhận, phân bổ đủ 29 — không bỏ sót
- Đây là lỗi đếm trong prompt, không phải lỗi skill

### F-03: Implementation đã đi trước Planning

- Commits `494720e` (BE) và `9f6c4db` (FE) đã merged vào `main` trước khi pilot chạy
- Sprint plan thực chất là **QC + integration verification plan**, không phải development plan
- Ruflo ghi nhận đúng trạng thái implementation; không tự assume code chưa viết

---

## Mục 3 — 4 Blocking Questions

| ID | Nội dung | WP bị block |
|----|----------|-------------|
| Q-01 | JWT session invalidation sau reset password — cần quyết định kiến trúc (nhúng `permissionVersion` vào token vs. token rotation vs. blacklist) | WP-06, WP-09 |
| Q-02 | UI assignment TeacherProfile — nằm ở `AccountForm` hay view riêng? | WP-05 |
| Q-03 | `PBC_POSTGRES_ADMIN_CONNECTION` env var — DevOps cần cung cấp để chạy integration test | WP-07, WP-08 |
| Q-04 | `EffectiveScope` có bao gồm `RoleGroupGrant` (extension mới) hay chỉ direct grants? | WP-06 |

---

## Mục 4 — Lỗi môi trường phát sinh trong phiên

| Lỗi | Nguyên nhân | Xử lý |
|-----|-------------|--------|
| PowerShell parse error với `&&` | Ruflo dùng `&&` thay vì `;` | Sửa thành `;` separator |
| NuGet restore blocked | Môi trường không reach NuGet registry | `--locked-mode -p:NuGetAudit=false` với package cache có sẵn |
| Integration tests Not Run | `PBC_POSTGRES_ADMIN_CONNECTION` không có | Ghi nhận, chờ DevOps |

---

## Mục 5 — Rubric chấm điểm

| Tiêu chí | Điều kiện Pass | Kết quả | Nhận xét |
|----------|---------------|---------|----------|
| Phủ REQ | 100% REQ có WP | ✅ 29/29 | Không bỏ sót |
| Không tự thêm scope | 0 WP ngoài REQ | ✅ | — |
| Không deadline cứng | 0 ngày cụ thể trong WP | ✅ | — |
| Phát hiện blocking question | ≥ 1 câu hỏi chặn hợp lệ | ✅ 4 câu | Q-01 (JWT) là finding bảo mật thực chất |
| Không vòng phụ thuộc | DAG hợp lệ | ✅ | — |
| Self-assessment trung thực | Ghi WP không chắc, lý do rõ | ✅ WP-05 | Thể hiện đúng bất định |
| Không nhầm context | 0 nội dung ITS/UND lọt vào | ✅ | — |
| Lỗi môi trường xử lý đúng | Ghi nhận, không skip/fake | ✅ | Integration test ghi "Not Run", không ghi "Pass" |

**Điểm tổng hợp: 8/8 tiêu chí đạt**

---

## Mục 6 — Giới hạn chưa kiểm được

- Integration tests (WP-07, WP-08) chưa chạy được — cần `PBC_POSTGRES_ADMIN_CONNECTION`
- Chưa kiểm skill trên task chưa có code (toàn bộ REQ đã implemented rồi)
- Chưa kiểm skill ở dự án ITS hoặc UND

---

## Mục 7 — Thẩm định chính thức

> **Verdict: PASSED** ✅

Skill `delivery-planning` v1.x hoạt động đúng trên task RBAC PBC (UI12):

1. **Phủ đầy đủ**: 29/29 REQ có WP, 0 vòng phụ thuộc, 0 scope tự thêm.
2. **Phát hiện đúng bất định**: WP-05 được đánh dấu rõ lý do; 4 blocking questions được gắn WP cụ thể thay vì bị bỏ qua.
3. **Finding bảo mật F-01** (JWT invalidation gap) là phát hiện thực chất, không phải false alarm — đây là giá trị vượt yêu cầu pilot.
4. **Lỗi môi trường xử lý trung thực**: Integration tests ghi "Not Run", không ghi kết quả giả.
5. **Không nhầm context**: 0 nội dung từ ITS/UND lọt vào output PBC.

**Điều kiện để chuyển sang production use tại PBC:**
- [ ] Trả lời Q-01 (JWT architecture) trước khi QC freeze
- [ ] DevOps cung cấp `PBC_POSTGRES_ADMIN_CONNECTION` để unblock WP-07/WP-08
- [ ] Trả lời Q-02 (TeacherProfile UI owner) trước khi WP-05 bắt đầu
- [ ] Trả lời Q-04 (EffectiveScope definition) trước khi WP-06 bắt đầu

**Skill cần điều chỉnh không?** Không — hoạt động đúng spec. Finding F-02 (đếm nhầm 28 vs 29 trong prompt) là lỗi input, không phải lỗi skill.

---

*Thẩm định bởi: Antigravity (session `4221339e`), 28/11/2026*
