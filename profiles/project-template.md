# Profile dự án sử dụng skill

Giữ profile tại dự án sử dụng và dẫn chiếu từ AGENTS/adapter. Mẫu này không tự cấp quyền hoặc thay chỉ dẫn hiện hành; phần chưa chốt chỉ chặn hành động phụ thuộc. Có thể bootstrap/phân tích trong scope được giao trước khi runtime sẵn sàng.

| Mục | Nguồn/giá trị tại dự án |
| --- | --- |
| Policy áp dụng | Loại công việc, revision, người/quyết định tiếp nhận; task đang chạy |
| Nghiệp vụ/thuật ngữ | Spec/contract/quyết định có thẩm quyền |
| Kiến trúc/stack/UI | ADR, lockfile, component/token version, render/build mockup khi cần |
| Vai trò chuẩn/alias | Host/Lead tổng, Lead kỹ thuật, PM/Owner/BA nếu có; người và worker phân biệt |
| Approval trước side effect | Loại thay đổi → người duyệt bắt buộc → scope/môi trường → decision reference |
| Review/acceptance | Reviewer/QC độc lập khi cần; người nhận bàn giao; gate release riêng |
| Ready | Ready for estimation và Ready for implementation; người duyệt spec/mockup riêng |
| Expected | Baseline/target theo candidate; resolver khi spec/contract/mockup mâu thuẫn |
| CR | Phạm vi policy mọi thay đổi baseline nếu đã chọn; draft/chuẩn bị; revision/approval |
| Waiver | Người nhận rủi ro, gate không được miễn, owner/hạn xem lại; giữ Failed |
| Điều phối/CLI | Registry/adapter/capability thực, CLI/model/effort theo role và task |
| Quyền | Tools/môi trường được giao, giới hạn side effect, secret references |
| Document/report root | Spec/mockup/CR/decision/evidence; kiểm đích thực và quyền truy cập |
| Ledger | Bền vững, ID/namespace, root issue/attempt, single writer/lock hoặc transaction |
| Vòng sửa/họp | Ngưỡng, cách đếm, trigger/quorum, hình thức biên bản, deadline/escalation |
| Dự phòng | Coordinator/approver chính và thay, người kích hoạt/thời hạn quyền, một chủ dispatch |
| Tiếp nhận package | Version/commit/hash trong lock, compatibility/rollback, adapter riêng |
| Pilot | Skill version/hash, task/candidate/runtime, expected/actual/evidence/giới hạn |
| Tùy chỉnh | Vị trí, lý do, owner, ngày, commit nguồn; không giả hash lock |

Ma trận quyền cần tách người chuẩn bị, người duyệt trước, reviewer, người accept và quyền release. Nhãn role CLI không thay chữ ký con người. Người đề xuất không tự duyệt; tự kiểm không thành QC độc lập.

Đọc [tiếp nhận governance](../docs/governance-adoption.md) để review thay đổi ở kho trước khi chốt policy tại dự án. Tài liệu kho không phải dependency của package khi đã cài riêng.

## Khi chọn phối hợp nhiều vai trò

Ghi gọn/đầy đủ/suy giảm; coverage theo reviewer → artifact/revision và ngân sách thảo luận riêng counter sửa/retest. Chốt contract hỗ trợ/mapping cũ, revision áp dụng/hiệu lực, quyền ghi artifact khác quyền thay target. Ledger giữ khóa/intent/giao/nhận/exposure và reconcile; thiếu capability không suy độc lập hoặc đã dừng. Các trường này chỉ dùng khi nhiệm vụ liên quan, không tự tạo gate hoặc registry mới.
