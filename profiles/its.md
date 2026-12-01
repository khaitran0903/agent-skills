# Phần giữ tại ITS

Nguồn snapshot: `80a4f57de21e4bde3cd33fd5d393773703b7eb3e` ngày 19/11/2026. Đây là bản ghi bối cảnh, không là lệnh cập nhật ITS.

- Router `its`, adapter Claude, intake PM, role registry, model/effort, launcher, KPI và worktree thuộc ITS. Giữ tại dự án; không đóng gói chúng vào mọi skill chung.
- Clean Architecture/DDD/CQRS, API envelope, service ownership, BFF/Media/Notification, Outbox/Inbox, cache và event chỉ áp dụng theo ADR/contract ITS.
- Frontend dùng component đã duyệt ở `web/src/shared/components/ui`; quy định GRID/UX, RFC và token do ITS quản lý. Skill UI chung cung cấp phương pháp CRAFT, không thay chuẩn component ITS.
- `its-employment-business-analysis` và `its-survey-data-reporting` cần biểu mẫu/quy trình/định nghĩa chỉ tiêu nguồn. Giữ skill nghiệp vụ tại ITS, snapshot chỉ để truy vết. `requirements-analysis` và quy trình đối soát trong QA chỉ tiếp nhận phương pháp chung; cải tiến nghiệp vụ tiếp tục tại ITS.
- Bản dùng chung không mang version .NET/React hoặc yêu cầu KPI 98% của ITS sang dự án khác.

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

Chưa cài skill, thay registry hoặc chạy launcher ITS trong lần sửa kho này.
