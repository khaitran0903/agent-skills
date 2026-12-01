# Vòng xử lý sai lệch của QC

Reference này thuộc package QC: quản lý observation, root issue, evidence và retest. Trigger/quorum họp, thời hạn, cấp duyệt và giới hạn vòng sửa lấy từ một policy dự án; không tạo quyền mới hoặc buộc mọi task có cơ cấu PM/Lead.

## Ghi nhận và triage

Quan sát ban đầu được tiếp nhận ngay, kể cả chưa biết owner sửa, nguyên nhân hoặc chưa tái hiện ổn định. Ghi ID/root issue, candidate, expected/nguồn nếu biết, actual/evidence, tác động tạm thời, phần chưa biết và owner/deadline triage. Không hạ tác động Critical đã quan sát xuống High chỉ vì thiếu bảng dự án. Thiếu evidence không phải Passed; nghi vấn không tự thành Confirmed.

Trước giao fix dài hạn bổ sung nguồn/revision expected, actual/bước/dataset đủ chẩn đoán, scope/owner, hướng sửa hoặc bước điều tra được phép, điều kiện đạt và phụ thuộc. Người có trách nhiệm kỹ thuật chốt hướng sửa; chưa rõ hoặc bất đồng thì lấy quyết định giải quyết trước phần phụ thuộc. Khoanh vùng/rollback khẩn chỉ theo runbook/quyền incident đã giao.

## Root issue và số vòng

Liên kết FND, CR, work item và attempts về cùng root issue. Một vòng là một lượt thực hiện hướng sửa được phép rồi retest kết luận về vấn đề đó. Not Run do môi trường là blocked attempt, không tự tăng số lần sửa thất bại. Restart, đổi CR hoặc tách task không reset counter; gửi lại cùng output không tạo vòng mới.

Nếu dự án chọn tối đa 5 vòng:
- Vòng 1–2: hướng sửa/chẩn đoán rõ → sửa → retest.
- Trước vòng 3: có quyết định giải quyết được ghi, hình thức/quorum theo policy.
- Vòng 4: rà lại nguyên nhân và tác động theo quyết định giải quyết.
- Vòng 5: người phụ trách sản phẩm được policy chỉ định tham gia quyết định.
- Sau vòng 5 vẫn chưa đạt: leo thang người có quyền quyết định tiếp tục với điều kiện mới, đổi mục tiêu hoặc dừng; giữ toàn lịch sử.

Ngưỡng này chỉ áp khi policy chọn. Nếu policy đòi họp mỗi Failed thì theo policy và ghi rõ, không đồng thời áp một bảng mặc định trái nhau. Biên bản/trao đổi bất đồng bộ theo hình thức dự án chấp nhận: evidence, nhận định đã xác minh/giả thuyết, phương án, quyết định/lý do, scope, owner/deadline/acceptance và nguồn xác nhận. Không buộc đoán root cause hoặc đủ hai phương án cho mọi lỗi nhỏ.

## Bất đồng và tiếp nhận

QC giữ verdict quan sát; Host/Lead có thẩm quyền quyết định tiếp nhận theo policy. QC Passed nhưng phát sinh yêu cầu ngoài acceptance → ghi đề xuất/CR mới, không viết lại kết quả cũ. QC Failed và có nhu cầu nhận có điều kiện → giữ Failed, kiểm quyền và waiver, không đổi thành Passed.

Waiver cần finding/check/candidate/scope, tác động/rủi ro, lý do/giảm thiểu, actor có quyền, owner, hạn xem lại và gate không được miễn. Acceptance Pending/Accepted/Accepted with waiver/Rejected tách khỏi verification Passed/Failed/Not Run. Lỗi không được waive hoặc thiếu người duyệt thì chưa tiếp nhận phần chịu gate.

Bất đồng nguồn/phạm vi cần resolver có thẩm quyền và deadline/escalation của dự án. Không tự mở rộng acceptance hoặc tự chọn CLI thắng để đóng issue.

## Retest và điều kiện kết thúc

- Định danh đúng candidate mới, đối soát delta với hướng sửa và acceptance revision.
- QC thực kiểm lại phần ảnh hưởng và regression phù hợp; ghi Failed/Not Run còn lại.
- Giữ evidence/candidate và verdict cũ; reuse có căn cứ, không nhận đã chạy lại.
- Cập nhật spec/mockup/test plan khi nguồn thực sự đổi và có quyết định, không sửa oracle để hợp thức hóa lỗi.
- Người có quyền ghi acceptance; Coordinator phản chiếu quyết định. Merge/deploy/release theo gate riêng.

Kết thúc issue khi quan sát đạt điều kiện đóng hoặc có quyết định xử lý khác được policy cho phép, ghi đúng trạng thái. Unknown/Blocked không được coi là đã sửa xong.
