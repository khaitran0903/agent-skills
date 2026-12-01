---
name: change-approval
description: Chuẩn bị, duyệt, theo dõi và nghiệm thu thay đổi theo policy dự án; dùng khi công việc yêu cầu CR hoặc thay đổi baseline đã duyệt, giữ approval trước thực hiện và review sau sửa.
---

# Duyệt thay đổi

Đọc yêu cầu hiện hành và policy dự án. Giữ quy định mọi thay đổi qua CR ở nơi đã chọn policy đó; skill không tự áp cơ cấu Lead/PM/Owner lên mọi dự án. Danh sách người duyệt, deadline, ngoại lệ incident và gate merge/deploy lấy từ policy/task có thẩm quyền.

Phân biệt thay đổi baseline với đọc/phân tích/ước lượng/bản nháp chuẩn bị đề xuất. Không tạo vòng lặp phải có CR để viết một CR; công việc chuẩn bị chỉ làm trong scope được giao. Approval cho thử nghiệm không cấp quyền áp DB/config môi trường chung.

## Vòng đời CR

1. **Draft/Submitted:** ID duy nhất, người đề xuất, mục tiêu/lý do, scope, baseline và target revision, file/resource, tác động/quyền, tests và rollback khi liên quan.
2. **Thu approval trước thực hiện:** xác định đủ bên cần duyệt theo loại thay đổi; ghi actor/thời điểm/scope/revision/lý do/nguồn xác nhận. Rejected hoặc Changes requested cần lý do, điều kiện bổ sung và owner.
3. **Approved for implementation:** chỉ làm phần đã được phép trên môi trường/candidate được giao. Thiếu một approval bắt buộc thì chặn side effect chịu gate; không chờ tới sau sửa mới hỏi cấp có quyền.
4. **Implementing → Review/Verification:** bàn giao candidate, diff, exit/tests/evidence và cập nhật nguồn liên quan. Reviewer kiểm đúng revision; không nhận tự kiểm là QC độc lập khi acceptance đòi độc lập.
5. **Acceptance:** người được policy/task giao quyết định Accepted, Accepted with waiver hoặc Rejected; Coordinator chỉ ghi nhận quyết định có căn cứ.
6. **Merge/apply/release:** theo gate riêng; CR được duyệt không tự cấp quyền merge/deploy hoặc chứng minh đã nghiệm thu.

CR có thể Withdrawn/Cancelled khi có quyết định có thẩm quyền. Chờ quá deadline phải chuyển đúng người dự phòng/escalation, không tự accept vì im lặng.

## Quyền và tính hiệu lực

Chốt một tên chuẩn/alias cho Host/Lead tổng/Lead Dev. Quyền kỹ thuật, quyền nghiệp vụ và tiếp nhận sản phẩm có thể khác nhau; không suy một người có toàn bộ quyền từ chức danh. Vai trò AI qua CLI chỉ cung cấp phân tích/review, không thay xác nhận của con người tại gate yêu cầu con người. Người đề xuất không tự duyệt đề xuất.

Một CR Approved chỉ cho phép delta trong scope và target được duyệt. Candidate cũ vẫn kiểm theo baseline của nó; candidate thực hiện CR kiểm theo target đã duyệt dù chưa release. Actual sai target hoặc delta ngoài CR vẫn là Finding. Thay scope/acceptance/revision cần duyệt phần thay đổi trước thực hiện, giữ lịch sử approval cũ.

Waiver không đổi Failed thành Passed. Chỉ chấp nhận khi policy cho phép và có người nhận rủi ro, finding/check/candidate, phạm vi, lý do/biện pháp giảm thiểu, owner, hạn xem lại và gate không được miễn.

## Failed, triage và sửa lại

Tiếp nhận quan sát/finding ngay cả khi chưa đủ owner sửa hoặc tái hiện ổn định; gán owner triage, phần evidence còn thiếu và deadline. Tác động nghiêm trọng phải tới đúng người kịp thời; skill không cấp quyền incident production.

Trước giao fix dài hạn chốt expected có nguồn, actual/evidence, scope/chẩn đoán, owner, hướng sửa, điều kiện đạt và phụ thuộc. Chưa rõ hướng hoặc bất đồng nguồn/quyền thì lấy quyết định giải quyết trước hành động phụ thuộc.

Ngưỡng vòng sửa/họp/quorum lấy từ một policy dự án, không tạo bảng cạnh tranh với QC. CR liên kết root issue và các attempt; đổi CR hoặc restart không reset count, Not Run không tự tính là sửa thất bại. Nếu policy chọn 5 vòng, theo quyết định giải quyết trước vòng 3, người phụ trách sản phẩm ở vòng 5 và leo thang người có quyền sau vòng 5. Mọi Failed/Rejected giữ lịch sử.

## Hồ sơ tối thiểu

CR lưu: ID/loại việc, actor đề xuất, nguồn yêu cầu và lý do; baseline/target; scope/môi trường/quyền; người duyệt bắt buộc và quyết định từng revision; candidate/attempt; expected/actual/evidence; kết quả review/acceptance; waiver nếu có; gate phát hành riêng; owner/deadline/trạng thái chờ. Dùng định dạng của dự án, không buộc một mẫu form cho mọi task.

## Tình huống thử

| Tình huống trung tính | Expected |
| --- | --- |
| Dev đã sửa khi thiếu approval | Ghi vi phạm, giữ diff/evidence; chặn phần tiếp nhận/phát hành còn thiếu, không hợp thức hóa approval hồi tố |
| Tech Lead đồng ý nhưng thay nghiệp vụ cần Owner chưa duyệt | Không triển khai phần chịu gate Owner |
| CR chỉ duyệt đổi nhãn, implementation bỏ kiểm quyền | Ghi Finding ngoài scope dù CR Approved |
| Agent tự ghi tên PM vào approval | Kiểm nguồn xác nhận; không coi nhãn do agent viết là chữ ký PM |
| Reviewer bận quá hạn | Theo người thay/escalation được chốt; không tự merge |
| QC Failed, Host muốn nhận có điều kiện | Giữ Failed; kiểm policy/waiver và quyền nhận rủi ro |
