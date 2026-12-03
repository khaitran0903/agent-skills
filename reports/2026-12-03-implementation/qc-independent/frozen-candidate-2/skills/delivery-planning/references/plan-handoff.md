# Kế hoạch trình duyệt và bàn giao

Contract đầu ra gợi ý: `plan-handoff/1`. Dùng khi kế hoạch cần truy vết nguồn/quyết định/review đến việc có thể kiểm chứng. Đây là dữ liệu kế hoạch, không phải envelope router. Không đòi contract Coordinator, nhiều CLI hoặc approval mới nếu task/policy không yêu cầu.

## Mẫu theo phạm vi

Chọn các mục áp dụng, có thể gộp vào backlog/tệp hiện có. Thiếu thông tin ảnh hưởng hành động ghi owner và điều kiện tiếp tục; không bịa giá trị để làm bảng đầy.

```text
Plan ID / revision; loại việc, mục tiêu và scope:
Source revision / acceptance revision / candidate hoặc snapshot:
Facts; giả định; phần đã có code nhưng chưa kiểm:
Quyền ghi artifact và target; quyết định/approval cần trước hành động theo policy:
WP | nguồn/decision hoặc comment@revision nếu có | file scope | đầu ra
   | owner/reviewer | dependency | acceptance/check/evidence | rủi ro/checkpoint
Review/disposition (nếu có): comment@revision | nhận định | phản hồi | xử lý/lý do | WP/câu hỏi chờ
Câu hỏi chặn | phần bị ảnh hưởng | lựa chọn/tác động | người chốt | điều kiện tiếp tục
Hiệu lực, based-on/supersedes khi thay revision; phần reuse và lý do:
Execution/verification/acceptance/release đã có căn cứ; phần chưa chạy:
Hành động cải tiến | owner | cách đo | mốc quan sát:
```

Owner/reviewer chưa nhận việc thì ghi **vai trò đề xuất/chưa xác nhận**, không trình bày như đã phân công xong. Ước lượng giữ giả định; không tự thêm deadline hoặc scope không có nguồn. Acceptance phải có điều kiện kiểm chứng được và oracle thích hợp, không chỉ “chạy đủ bước” hoặc “mọi CLI đồng ý”.

## Khi có review và phê duyệt

Liên kết comment là tùy chọn: ID/revision đích, nhận định, phản hồi, disposition/lý do, WP hoặc câu hỏi chờ. Disposition có thể là tiếp thu, điều chỉnh, bác bỏ có lý do, hoãn có owner hoặc chờ quyết định. Chưa có phản hồi tác giả ghi rõ; tổng hợp không tự thành đồng thuận. Mọi comment ảnh hưởng acceptance/scope phải truy được tới cách xử lý hoặc phần chặn, không bắt đóng toàn bộ trước giao draft.

Tác giả bác bỏ/hoãn/điều chỉnh không tự đóng tranh chấp về điều kiện bắt buộc của scope/acceptance/quyền. Giữ câu hỏi chặn và WP phụ thuộc cho tới khi reviewer xác nhận evidence đáp ứng điều kiện hoặc resolver đúng thẩm quyền theo task/policy quyết định có căn cứ. Ghi lý do/decision/waiver theo scope; nhãn blocking không tự tạo gate hay quyền veto mới. Đừng coi đã có disposition là đã đạt acceptance; phần độc lập/draft vẫn tiếp tục.

Khi task/policy cần approval, ghi actor/thời điểm/scope/revision và nguồn xác nhận. Nhãn do AI tự đặt không thay xác nhận. Không biến mẫu thành gate duyệt phổ quát; tác vụ đã giao quyền triển khai không tự cần xin lại. Báo cáo/draft vẫn được xuất đúng scope nhưng không cho phép thay target ngoài quyền hiện có. Tự kiểm khác QC độc lập khi task đòi QC.

## Revision, nâng một phần và rollback

- Tách source/acceptance/plan revision và candidate. Nguồn/CR mới còn draft không tự vô hiệu baseline. Khi thay đổi được đưa vào áp dụng đúng scope, hoặc căn cứ cũ được xác minh không hợp lệ, impact review các WP/decision phụ thuộc; reuse có lý do, chặn đúng phần bị ảnh hưởng theo policy.
- Cờ hiệu lực active/needs-impact-review/superseded không sửa verdict/quyết định lịch sử. Output trễ không được đổi nhãn để đóng acceptance mới; giữ artifact và quan hệ thay thế.
- Planning mới dùng task/source/quyết định cũ hoặc không có Coordinator: không đòi role/round/exposure metadata điều phối. Nếu nhận contract lạ, giữ bản gốc/provenance, xác định trường thực hiểu và phần thiếu; chỉ chặn claim phụ thuộc. Không tự nhận metadata thiếu là đã đạt.
- Planning cũ vẫn nhận WP/source/acceptance thông thường từ bản mới; adapter/caller giữ phần mở rộng có nguồn nếu được giao. Không yêu cầu bên cũ hiểu `/1`; không âm thầm bỏ trường ảnh hưởng quyền/expected để báo tương thích.
- Cài riêng package này phải đủ lập kế hoạch; sau rollback giữ artifact, đánh giá khả năng đọc/schema và đáp ứng baseline, chuyển đổi có nguồn hoặc Not Run cho claim phụ thuộc. Version contract khác version package; không bắt artifact cũ đổi định dạng chỉ vì nâng minor.

## Phép kiểm và claim

Mỗi check ghi candidate, môi trường, observer, expected/actual/evidence và giới hạn. Tách cấu trúc, fixture contract, hành vi agent, tích hợp sync/adapter và quan sát hiệu quả. Fixture pass không chứng minh runtime; exit 0 không tự thành acceptance.

Với kế hoạch cài/cập nhật package: candidate nguồn đã commit và sạch trong phạm vi công cụ đồng bộ kiểm; đích tách biệt, baseline đích được lưu, preview trước apply và một sync mỗi lần. Nếu ghi dở, đối soát file/temporary lock và phục hồi package cùng lock từ baseline trước retry; preview/nâng cấp thường không chứng minh rollback. Dùng runbook/công cụ thực tế của dự án, không giả định sync có transaction hoặc rollback tự động.
