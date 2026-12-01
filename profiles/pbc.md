# Phần giữ tại PBC

Nguồn snapshot: `7d0077eb47c289e81853eb3f2bc7cd6b96bbeddf` ngày 19/11/2026. PBC đã nhận 9 skill từ ITS commit `4480c0b05d2e82e5506dc3f4d2cc0c28553fa239` ngày 17/11; hồ sơ gốc được giữ trong `sources/pbc/docs/development/`.

## Phần giữ tại dự án

- TKB, công thực dạy/dạy thay, kỳ lương, ngày hiệu lực, giá/làm tròn, khóa/xác nhận/duyệt, audit và dữ liệu sau duyệt thuộc contract PBC. Không biến các ví dụ này thành quy tắc mặc định của skill chung.
- Kiến trúc nguyên khối phân lớp, PostgreSQL, concurrency `xmin`, ngày nghiệp vụ và migration/runtime grants theo quyết định PBC. Không kế thừa hạ tầng ITS từ kho chung.
- Ant Design, wrapper PBC, `pbcTheme`, logo, slogan và nhận diện trường giữ tại dự án. 15 tiêu chí CRAFT chỉ bổ sung cách quan sát và evidence, không thay token thương hiệu.
- `pbc`/`pbc-ruflo`, native runtime, registry CLI/model/effort và launcher cần môi trường thật. Snapshot không bao gồm bộ launcher và không thể cài router bằng công cụ sync chung.
- Giữ provenance cũ ngày 17/11; lock mới của `agent-skills` là một lớp nguồn tiếp nhận khác, không ghi đè manifest lịch sử.

## Thứ tự đọc tài liệu khi nhận task tại PBC

Với phần phân tích hoặc kế hoạch tại PBC cần nguồn nghiệp vụ/contract, đọc các nguồn liên quan theo thứ tự sau. Báo cáo, bootstrap hoặc công việc kỹ thuật độc lập không tự phải đủ mọi nguồn nghiệp vụ:

1. **Quyết định nghiệp vụ** (`docs/development/foundation/pbc-business-decisions.md` hoặc tên tương đương): Quyết định đã chốt bởi Chủ dự án là nguồn ưu tiên cao nhất. Không diễn giải hoặc mở rộng ngoài phạm vi văn bản đã ghi.
2. **Contract kỹ thuật chức năng liên quan** (`docs/development/foundation/*-api-contract.md` hoặc `*-contract.md`): Đọc contract tương ứng với chức năng đang phân tích. Contract ghi rõ nguồn gốc và phạm vi — đọc phần đó trước khi nhận giá trị làm đáp án.
3. **Hướng dẫn người dùng theo vai trò** (`docs/user-guides/`): Đọc để hiểu luồng thao tác thực tế và từ điển thuật ngữ dự án dùng.
4. **Evidence và backlog** (`docs/development/evidence/`, `docs/development/ui/ui-backlog.md`): Dùng để biết trạng thái triển khai hiện tại và finding chưa đóng — không dùng làm nguồn yêu cầu.
5. **UAT matrix** (`docs/qa/`): Đọc sau để bổ sung trường hợp kiểm thử, không dùng để suy ngược yêu cầu.

Nếu không tìm thấy tài liệu cần thiết ở bước 1–2, ghi rõ thiếu nguồn, owner/câu hỏi và chặn kết luận hoặc hành động phụ thuộc nguồn đó; tiếp tục phần độc lập được giao. Không tự suy yêu cầu nghiệp vụ từ code hoặc tên endpoint. Spec chưa tồn tại trong `docs/` không đồng nghĩa tính năng chưa được triển khai — kiểm tra evidence/backlog để xác nhận trạng thái.

## Skill được phép dùng tại PBC

| Skill | Phạm vi được dùng |
|-------|------------------|
| `coordinator-intake` | Điều phối đầu vào từ Owner, định tuyến theo CLI và vòng lặp PDCA |
| `change-approval` | Duyệt thay đổi baseline theo policy; đủ approval trước side effect, review sau sửa |
| `ba-mockup-review` | Tạo/review mockup theo policy; Ready triển khai khác ước lượng |
| `requirements-analysis` | Phân tích yêu cầu từ tài liệu PBC; không tự thêm quy tắc nghiệp vụ |
| `delivery-planning` | Phân rã backlog và lập kế hoạch sprint; không tự đặt KPI hay lịch chạy nền |
| `dotnet-clean-architecture` | Hướng dẫn kiến trúc BE; giữ baseline nguyên khối PostgreSQL của PBC |
| `react-typescript-vite` | Hướng dẫn FE; giữ component wrapper và `pbcTheme` tại dự án |
| `qa-test-design` | Thiết kế test plan và expected; oracle độc lập từ tài liệu PBC |
| `qc-independent-verification` | Kiểm chứng candidate; không tự cấp verdict Done hoặc quyền deploy |
| `application-security` | Rà soát bảo mật theo scope được giao |
| `platform-release` | Migration/rollback; không tự chạy launcher hoặc apply DB production |
| `user-documentation` | Hướng dẫn theo vai trò; giữ thuật ngữ PBC; link đến mockup đã duyệt |

Skill không được tự tạo agent mới, đổi CLI/model, merge branch hoặc deploy. Quyết định tiếp nhận (Done) thuộc về Host/Lead dự án.

## Policy governance cần tiếp nhận tại dự án

Đây là mô tả tiếp nhận trong kho chung, không phải bằng chứng đã sửa registry/quyền tại dự án. Named approvers, Host/Lead alias, deadline và backup lấy từ policy hiện hành. Worker/CLI role Lead không thay người ký tại human gate; người đề xuất không tự duyệt.

- Mọi thay đổi baseline đi qua CR khi policy dự án yêu cầu; draft/phân tích/ước lượng trong scope là phần chuẩn bị, không tự tạo CR lồng vô hạn.
- Thu đủ approval kỹ thuật/nghiệp vụ trước side effect chịu gate. Review sau sửa và gate merge/migration/release riêng không thay nhau.
- Spec có revision/người duyệt/decision nguồn; mockup UI có approval riêng khi policy yêu cầu. Ready for estimation khác Ready for implementation; task báo cáo không bắt tạo feature/mockup.
- Host/Lead được chỉ định quyết định acceptance dựa trên evidence/QC theo scope. Coordinator phản chiếu quyết định; QC giữ Passed/Failed/Not Run. Waiver có người nhận rủi ro, candidate/scope, owner/hạn và gate không được miễn, không đổi Failed.
- Baseline/target và candidate gắn nhau; mockup không vượt spec/quyền/API. CR chỉ bao phủ delta đúng scope; pending CR không tự vô hiệu baseline. Freeze cần quyết định rõ.
- Một policy cho ngưỡng/họp/quorum, counter theo root issue; Not Run không tự tăng số lượt sửa thất bại. Triage nhận quan sát thiếu evidence trước khi giao fix dài hạn.
- Ledger bền vững, binding CLI/model thực và quyền theo registry. Timeout → Unknown/reconcile trước retry. Backup/approver vắng có người thay được chỉ định và chỉ một chủ dispatch.
- Báo cáo/artifact theo document root và quyền dữ liệu; không đưa secret vào prompt/log. Package/lock/adapter chỉ nhận sau review và pilot phần định dùng.

Xem [mẫu profile](project-template.md) và [migration/compatibility](../docs/governance-adoption.md). Các gate nghiệp vụ và release đã có của dự án vẫn cần đọc từ tài liệu hiện hành; không lấy bảng ở kho thay quyền thực tế.

## Hồ sơ pilot lịch sử (28/11/2026; không chứng minh bản 2.0.0)

Pilot `requirements-analysis` cho chức năng RBAC (UI12) tại task thực tế:
- Agent scan ~120 file, xác định 14 file liên quan, chiết xuất 32 yêu cầu (28 có nguồn rõ, 4 cần hỏi).
- Phát hiện đúng: khái niệm "Thiết lập nhóm quyền" chưa có spec trong `docs/` tại thời điểm phân tích; BE đã implement dựa trên yêu cầu task trước khi spec được viết vào `docs/`.
- Không tự thêm quy tắc ngoài tài liệu; không nhầm context ITS/PBC; Acceptance Criteria có thể kiểm thử.
- Verdict: Passed. Hồ sơ mô tả skill `requirements-analysis` v1.0.0; mẫu kết quả raw còn trống, cần bổ sung evidence trước coi là pilot tái hiện được.
- Giới hạn: Pilot kiểm một task BA; chưa kiểm `qa-test-design`, `qc-independent-verification` trên task PBC thật.

Pilot `delivery-planning` cho chức năng RBAC (UI12) tại task thực tế (28/11/2026):
- Agent đọc ~20 file (registry, skill, API contract, source code BE + FE, UAT review), lập 9 Work Package phủ 29/29 REQ.
- Phát hiện đúng: JWT session invalidation gap — `Account.SetPasswordHash()` gọi `BumpPermissionVersion()` nhưng `JwtTokens.cs` không nhúng `permissionVersion` vào claims; phiên cũ hợp lệ đến khi token hết hạn.
- 4 blocking questions được gắn WP cụ thể (Q-01 JWT, Q-02 TeacherProfile UI, Q-03 PostgreSQL env, Q-04 EffectiveScope); không tự trả lời quyết định kiến trúc.
- Lỗi môi trường (NuGet blocked, không có `PBC_POSTGRES_ADMIN_CONNECTION`) xử lý trung thực: ghi "Not Run", không ghi kết quả giả.
- Verdict: Passed. Skill `delivery-planning` không cần điều chỉnh sau pilot. Chi tiết tại `docs/pilot-pbc-delivery-planning-result.md`.
- Giới hạn: Pilot kiểm task đã có code committed; chưa kiểm skill trên task chưa implement. `qa-test-design`, `qc-independent-verification` chưa pilot tại PBC.

Khi nhận skill chung: ưu tiên pilot planning/UI/QA trong task riêng, giữ bất biến nghiệp vụ và skill adapter đang được registry sử dụng.
