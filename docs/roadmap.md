# Ý tưởng hoàn thiện

## Nên làm sớm

- Hoàn thành pilot tiếp nhận [evidence contract/helper QA/QC](evidence-pilot.md) tại task có scope: bản `0.4.0` đã có helper và ca kiểm lỗi trong repo, chưa chứng minh hiệu quả tại ITS/PBC/UND. Lấy acceptance/context/observation từ nguồn được dự án quản lý; đo báo Passed thiếu căn cứ, công sức review/làm lại và xung đột tùy chỉnh trước mở rộng.
- ~~Pilot tại một task PBC: chọn planning~~ ✅ **Hoàn thành 28/11/2026** — `delivery-planning` PASSED trên RBAC UI12 (29 REQ → 9 WP, finding JWT invalidation gap, 4 blocking questions). Xem `docs/pilot-pbc-delivery-planning-result.md`.
- Pilot `delivery-planning` tại một task ITS: so thời gian nhận nâng cấp và số lỗi do tùy chỉnh. Tiếp theo: `qa-test-design` trên WP-01 RBAC (đã có code committed).
- Chỉ mở rộng sang `qc-independent-verification` khi `PBC_POSTGRES_ADMIN_CONNECTION` có sẵn từ DevOps.
- Chốt license phần tự viết và quyền phân phối tài liệu gốc. Giữ attribution riêng cho nguồn bên thứ ba; không gán một license tùy ý cho toàn bộ snapshot.
- Phát hành tag và release note sau review; dự án pin commit/tag. Có thể dùng PR nhắc cập nhật, để dự án kiểm và tiếp nhận.
- Profile thứ ba [UND](../profiles/und.md) đã có từ `0.2.0`, cùng 5 phần đóng góp và fixture hư cấu. Tiếp theo pilot một task có scope tại UND để kiểm cách giữ component/contract riêng và xử lý tên skill trùng; chưa ghi nhận pilot ứng dụng.

## Sau khi có dữ liệu sử dụng

- Mở rộng tình huống đánh giá hành vi từ pilot QA/QC: chọn đúng skill, chỉ đọc reference cần thiết, giữ phạm vi, không tự chọn CLI hay làm sai oracle. Ghi candidate/model/công cụ và giới hạn; không chỉ chấm câu trả lời chứa từ khóa hoặc ép mỗi task chỉ dùng một skill.
- Chỉ tách thêm skill khi có trigger/đầu ra chung độc lập và lợi ích so với bổ sung skill hiện có. Nghiệp vụ chuyên ngành tiếp tục ở dự án, không nằm trong lộ trình kho chung. `0.3.0` giữ phương pháp đối soát trong QA và bổ sung quy trình phân tích yêu cầu riêng.
- Đóng gói điều phối nhiều CLI thành bộ riêng gồm schema/launcher/preflight đã kiểm chứng, không chỉ chép router `SKILL.md`.
- Công cụ xem diff ba chiều và báo dự án nào đang dùng commit cũ. Mọi cập nhật vẫn qua review, giữ phần riêng và không gửi source lên dịch vụ ngoài mặc định.
- Gắn owner, ngày review gần nhất và kết quả pilot cho từng skill; loại quy tắc trùng/lỗi thời thay vì chỉ cộng thêm checklist.

Ưu tiên hiện tại là một nguồn rõ ràng, provenance đủ dùng và quy trình tiếp nhận có thể kiểm lại. Chưa cần package registry, daemon hay đồng bộ nền cho mọi dự án.
