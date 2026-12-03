# Tiếp nhận governance và tương thích 0.6.0

Bản 0.6.0 chỉnh contract của bảy package workflow/governance lên 2.0.0. Đây là thay đổi phá tương thích với draft 1.x của bộ governance, không phải xác nhận đã triển khai tại ITS/PBC/UND. Không gán lại cùng version cho bytes đã phân phối; kiểm cả lock/adapter và bản sao thủ công tại dự án nhận.

## Ranh giới áp dụng

Skill nền dùng yêu cầu hiện hành và policy dự án, không tự bắt mỗi task có Coordinator, PM, F-xxx hoặc HTML. Dự án đã chọn mọi thay đổi baseline qua CR tiếp tục giữ quy định đó. Profile trong kho mô tả phần cần tiếp nhận, không sửa registry/quyền tại dự án bằng việc cập nhật Markdown.

Policy dự án là nguồn duy nhất cho named approvers, scope CR, ngưỡng/quorum họp, deadline, waiver và backup. Các package giữ phương pháp theo trách nhiệm, reference cần thiết ngay trong package; không phụ thuộc sibling hoặc docs của kho. Bản mẫu profile và contract mới cần được review trước dùng đường vận hành có side effect.

## Thứ tự quyền và trạng thái

Thu đủ người duyệt trước side effect chịu gate. Review sau sửa nghiệm thu kết quả, không hợp thức hóa quyền trước đó. Draft/ước lượng chuẩn bị CR trong scope được giao không tự thành thay đổi baseline.

Execution, verification, acceptance và release là bốn kết quả riêng. Exit 0/native completed không tự chốt Done. Host/Lead là alias hay hai vai trò phải do dự án chỉ định; role AI chuẩn bị/review không thay người phê duyệt tại gate con người. Waiver giữ Failed, có người nhận rủi ro đúng quyền, phạm vi/candidate, owner/hạn và gate không được miễn.

Baseline hiện hành, target đã duyệt và candidate được kiểm phải nối được. Candidate thực hiện CR kiểm theo target trước release; candidate cũ vẫn theo baseline của nó. CR chỉ bao phủ delta đúng scope; Pending CR không tự vô hiệu baseline. Freeze cần quyết định có phạm vi/lý do/thời hạn. Mockup chỉ làm oracle UI thuộc scope; nghiệp vụ/quyền/API lấy từ nguồn có thẩm quyền tương ứng.

## Chuyển tiếp và task đang chạy

1. Kiểm lock/commit/hash/adapter và policy từng task; lưu thay đổi trước nhận nâng cấp. Không sửa hash để vượt bảo vệ sync.
2. So sánh bản đã nhận với target 2.0.0; ghi quyền/gate nào đổi và người tiếp nhận policy.
3. Task đang chạy giữ policy/source revision đã giao; muốn chuyển giữa chừng cần quyết định và impact review, không reset root issue/attempt.
4. Preview rồi apply tại workspace thử, commit package + lock và adapter theo quy trình dự án.
5. Pilot nhánh cần dùng; chỉ mở rộng phần đã đạt. Capability runtime chưa kiểm phải giữ Not Run.
6. Rollback đồng bộ package/lock; giữ artifact và kiểm lại schema/oracle/candidate trước dùng evidence cho gate cũ.

## Ma trận tiếp nhận một phần

| Tổ hợp | Điều kiện dùng |
| --- | --- |
| Chỉ QA 2.0 | Test plan gắn source revision; không tự thêm gate/CLI; adapter chuyển metadata cũ nếu cần |
| Chỉ QC 2.0 | Acceptance/context/observation tương thích evidence contract hiện có; policy quyết định gate |
| BA/mockup 2.0 với QA/QC 1.x | Review adapter về manifest/revision, CR và gate cũ trước dùng; chưa tương thích thì chặn phần handoff |
| Governance 2.0, worker cũ | Adapter phải ánh xạ envelope/status/quyền; metadata role đơn lẻ chưa đủ bằng chứng binding |
| Skill nền không governance | Dùng source/task/policy đã có; không phải cài router/CR mới |
| Task cũ chuyển policy mới | Quyết định chuyển, source/acceptance delta và history; không đổi verdict cũ |
| Rollback 2.0 → 1.x | Khôi phục lock/baseline, review artifact format và gate; không tự hoàn tác code/DB |

Dự án cần named approvers, registry/capability, lưu ledger và backup thực. Kho chỉ cung cấp contract, không hiện thực launcher/DB của từng dự án.

## Pilot trước mở rộng

Policy mới hoặc adapter mới phải pilot phần định dùng trong môi trường thử trước rollout phần đó. Cập nhật tài liệu nhỏ không tự bắt lại mọi pilot không liên quan. Chọn ca âm có thể bác bỏ claim; ghi actual, không chấm theo từ khóa.

Ca cần có theo tác động: cài riêng; báo cáo/draft/feature; thiếu approval; scope ngoài CR; conflict nguồn/revision; Failed với waiver; triage thiếu evidence; restart/counter; timeout sau side effect; ID đồng thời; backup/approver vắng; upgrade một phần/rollback. Smoke thực tế phải xác nhận đúng CLI/runtime/effective binding và source candidate, không chỉ process exit.

Hồ sơ pilot nằm ở docs/profile hoặc report root được dự án chỉ định, có version/hash, task/candidate, tool/runtime, expected/actual/evidence, verdict và giới hạn. Catalog sở hữu version/phân phối, không có boolean pilot toàn cục để suy mọi phiên bản đã kiểm.

## Bổ sung phối hợp 0.7.0

Coordinator/Planning lên 2.1.0; package khác giữ version. Contract ngữ nghĩa iterative-collaboration/1 và đầu ra plan-handoff/1 không phải API native hay schema catalog/lock. Luồng gọn, envelope nền và kế hoạch độc lập không phải nhận metadata điều phối mới. Không đổi sync/evidence helper.

| Tổ hợp | Cách tiếp nhận |
| --- | --- |
| Coordinator 2.1 / Planning 2.0 | Giữ WP/source/acceptance cũ; caller quản lý review/coverage nếu được giao; không ép Planning handshake; thiếu evidence không chốt claim đầy đủ |
| Coordinator 2.0 hoặc không có / Planning 2.1 | Dùng task/source/quyết định hiện hành; comment tùy chọn, không cần round/CLI metadata |
| Hai package 2.1 | Chọn luồng theo task; không thêm gate/quorum; trường mới chỉ bắt buộc khi claim phụ thuộc |
| Worker/adapter/artifact cũ | Giữ provenance, mapping phần thực có; thiếu chưa biết, không tự gán contract mới; chỉ chặn claim phụ thuộc |
| Rollback một phần | Phục hồi package+lock; giữ artifact, đánh giá schema/acceptance; không reset history hoặc đổi verdict |

Minor áp cho delta giữ đường cũ hợp lệ; dự án bắt buộc hóa metadata mới phải xét compatibility adapter riêng. Task đang chạy chuyển tiếp theo quyền hiện hành; draft/CR Pending không đổi baseline. Revision thực sự áp dụng dẫn tới impact review phần phụ thuộc.

Pilot tách cấu trúc, fixture contract, hành vi agent và tích hợp thật. Ca theo tác động: luồng gọn/đầy đủ/suy giảm, proposal-only ghi report, approval giả, revision đổi hiệu lực, restart sau khóa/chia sẻ/nhận, thiếu status/cancel, cài riêng/nâng một phần/rollback/ghi dở. Fixture không đóng claim native adapter; chưa kiểm Not Run. [Record 0.7.0](../reports/2026-12-03-collaboration-implementation.md) ghi actual và giới hạn, không chứng nhận rollout ITS/PBC/UND.
