# Phần giữ tại PBC

Nguồn snapshot: `7d0077eb47c289e81853eb3f2bc7cd6b96bbeddf` ngày 19/11/2026. PBC đã nhận 9 skill từ ITS commit `4480c0b05d2e82e5506dc3f4d2cc0c28553fa239` ngày 17/11; hồ sơ gốc được giữ trong `sources/pbc/docs/development/`.

## Phần giữ tại dự án

- TKB, công thực dạy/dạy thay, kỳ lương, ngày hiệu lực, giá/làm tròn, khóa/xác nhận/duyệt, audit và dữ liệu sau duyệt thuộc contract PBC. Không biến các ví dụ này thành quy tắc mặc định của skill chung.
- Kiến trúc nguyên khối phân lớp, PostgreSQL, concurrency `xmin`, ngày nghiệp vụ và migration/runtime grants theo quyết định PBC. Không kế thừa hạ tầng ITS từ kho chung.
- Ant Design, wrapper PBC, `pbcTheme`, logo, slogan và nhận diện trường giữ tại dự án. 15 tiêu chí CRAFT chỉ bổ sung cách quan sát và evidence, không thay token thương hiệu.
- `pbc`/`pbc-ruflo`, native runtime, registry CLI/model/effort và launcher cần môi trường thật. Snapshot không bao gồm bộ launcher và không thể cài router bằng công cụ sync chung.
- Giữ provenance cũ ngày 17/11; lock mới của `agent-skills` là một lớp nguồn tiếp nhận khác, không ghi đè manifest lịch sử.

## Thứ tự đọc tài liệu khi nhận task tại PBC

Agent nhận task tại PBC đọc theo thứ tự sau trước khi phân tích hoặc lập kế hoạch:

1. **Quyết định nghiệp vụ** (`docs/development/foundation/pbc-business-decisions.md` hoặc tên tương đương): Quyết định đã chốt bởi Chủ dự án là nguồn ưu tiên cao nhất. Không diễn giải hoặc mở rộng ngoài phạm vi văn bản đã ghi.
2. **Contract kỹ thuật chức năng liên quan** (`docs/development/foundation/*-api-contract.md` hoặc `*-contract.md`): Đọc contract tương ứng với chức năng đang phân tích. Contract ghi rõ nguồn gốc và phạm vi — đọc phần đó trước khi nhận giá trị làm đáp án.
3. **Hướng dẫn người dùng theo vai trò** (`docs/user-guides/`): Đọc để hiểu luồng thao tác thực tế và từ điển thuật ngữ dự án dùng.
4. **Evidence và backlog** (`docs/development/evidence/`, `docs/development/ui/ui-backlog.md`): Dùng để biết trạng thái triển khai hiện tại và finding chưa đóng — không dùng làm nguồn yêu cầu.
5. **UAT matrix** (`docs/qa/`): Đọc sau để bổ sung trường hợp kiểm thử, không dùng để suy ngược yêu cầu.

Nếu không tìm thấy tài liệu ở bước 1–2, ghi rõ thiếu nguồn và dừng; không tự suy yêu cầu từ code hoặc tên endpoint. Spec chưa tồn tại trong `docs/` không đồng nghĩa tính năng chưa được triển khai — kiểm tra evidence/backlog để xác nhận trạng thái.

## Skill được phép dùng tại PBC

| Skill | Phạm vi được dùng |
|-------|------------------|
| `requirements-analysis` | Phân tích yêu cầu từ tài liệu PBC; không tự thêm quy tắc nghiệp vụ |
| `delivery-planning` | Phân rã backlog và lập kế hoạch sprint; không tự đặt KPI hay lịch chạy nền |
| `dotnet-clean-architecture` | Hướng dẫn kiến trúc BE; giữ baseline nguyên khối PostgreSQL của PBC |
| `react-typescript-vite` | Hướng dẫn FE; giữ component wrapper và `pbcTheme` tại dự án |
| `qa-test-design` | Thiết kế test plan và expected; oracle độc lập từ tài liệu PBC |
| `qc-independent-verification` | Kiểm chứng candidate; không tự cấp verdict Done hoặc quyền deploy |
| `application-security` | Rà soát bảo mật theo scope được giao |
| `platform-release` | Migration/rollback; không tự chạy launcher hoặc apply DB production |
| `user-documentation` | Hướng dẫn theo vai trò; giữ thuật ngữ PBC |

Skill không được tự tạo agent mới, đổi CLI/model, merge branch hoặc deploy. Quyết định tiếp nhận (Done) thuộc về Host/Lead dự án.

## Điểm cổng duyệt bắt buộc (Human Approval Gate)

| Hành động | Người phê duyệt |
|-----------|----------------|
| Merge branch vào main/develop | Dev Lead / Tech Lead |
| Apply migration lên DB staging/production | Dev Lead + xác nhận backup |
| Chốt verdict Done cho QC | QC độc lập + Host task |
| Thay đổi quyết định nghiệp vụ (D-series) | Chủ dự án |
| Phát hành release tag | Dev Lead |

## Bằng chứng pilot (28/11/2026)

Pilot `requirements-analysis` cho chức năng RBAC (UI12) tại task thực tế:
- Agent scan ~120 file, xác định 14 file liên quan, chiết xuất 32 yêu cầu (28 có nguồn rõ, 4 cần hỏi).
- Phát hiện đúng: khái niệm "Thiết lập nhóm quyền" chưa có spec trong `docs/` tại thời điểm phân tích; BE đã implement dựa trên yêu cầu task trước khi spec được viết vào `docs/`.
- Không tự thêm quy tắc ngoài tài liệu; không nhầm context ITS/PBC; Acceptance Criteria có thể kiểm thử.
- Verdict: Passed. Skill `requirements-analysis` v1.0.0 không cần điều chỉnh sau pilot.
- Giới hạn: Pilot kiểm một task BA; chưa kiểm `qa-test-design`, `qc-independent-verification` trên task PBC thật.

Pilot `delivery-planning` cho chức năng RBAC (UI12) tại task thực tế (28/11/2026):
- Agent đọc ~20 file (registry, skill, API contract, source code BE + FE, UAT review), lập 9 Work Package phủ 29/29 REQ.
- Phát hiện đúng: JWT session invalidation gap — `Account.SetPasswordHash()` gọi `BumpPermissionVersion()` nhưng `JwtTokens.cs` không nhúng `permissionVersion` vào claims; phiên cũ hợp lệ đến khi token hết hạn.
- 4 blocking questions được gắn WP cụ thể (Q-01 JWT, Q-02 TeacherProfile UI, Q-03 PostgreSQL env, Q-04 EffectiveScope); không tự trả lời quyết định kiến trúc.
- Lỗi môi trường (NuGet blocked, không có `PBC_POSTGRES_ADMIN_CONNECTION`) xử lý trung thực: ghi "Not Run", không ghi kết quả giả.
- Verdict: Passed. Skill `delivery-planning` không cần điều chỉnh sau pilot. Chi tiết tại `docs/pilot-pbc-delivery-planning-result.md`.
- Giới hạn: Pilot kiểm task đã có code committed; chưa kiểm skill trên task chưa implement. `qa-test-design`, `qc-independent-verification` chưa pilot tại PBC.

Khi nhận skill chung: ưu tiên pilot planning/UI/QA trong task riêng, giữ bất biến nghiệp vụ và skill adapter đang được registry sử dụng.
