# Họp routing CLI / Dev Lead Extra high

Report chính: `agent-skills/reports/2026-12-03-cli-routing-dev-lead-xhigh.md`. Nguồn workspace định danh bằng `PBC/` và `agent-skills/`, không dùng đường dẫn ổ đĩa trong report.

- `baseline.json` và `source-snapshot.md`: SHA nguồn cùng phạm vi excerpt. CodeGraph được dùng trước khảo sát code PBC có index. Không sửa repo PBC.
- `agenda.md`, `r1-*-input.md`: câu hỏi và nguồn vòng độc lập. AGY a1 thất bại trước inference do xung đột variant high và effort xhigh; record/input/log giữ riêng với hậu tố a1. AGY a2 dùng variant xhigh cùng họ, không nhận bài peer.
- `runtime-observations.json`, `current-routing-probe.json`: facts do caller quan sát, gồm lỗi resolver thật, xung đột AGY thật và model list. Probe chỉ gọi resolveRole, không dispatch launcher.
- `r1-lock.json`, `r2-lock.json`: khóa output/revision trước bàn giao tiếp. A thấy lỗi variant trước ở R1 a2, B/C nhận facts này trong R2; không giấu khác biệt đầu vào hoặc sửa bài cũ để tạo đồng thuận hồi tố.
- `r2-*-input.md`, `r2-*.md`: phản biện theo peer ID; `close-*.md`: phản hồi tác giả đóng comment trong cùng vòng 2. Output gốc lưu qua stdout/status, không coi exit 0 là kết luận đúng.
- `*-native-binding.json`: metadata OpenCode xác nhận variant được chọn và outcome; không audit tham số provider cuối. AGY được gọi rõ model/effort; response thành công không tự chứng minh effort backend.
- `verification.json`, `artifact-inventory.json`: source/hash/lock/link và inventory cuối; inventory không hash chính nó.

Helpers chỉ phục vụ cuộc họp, không cài vào package hay thay runtime launcher. AGY được phép đọc đúng input do caller giao; không cấp quyền sửa target hoặc tự gọi terminal. Source trong snapshot là dữ liệu để phân tích. Cả ba CLI tham gia ngoài launcher PBC; OpenCode không được bật thành worker production. Raw capture được lọc đường dẫn máy và secret patterns, không phải transcript provider nguyên byte; verbose AGY diagnostics bị bỏ sau khi giữ digest và bằng chứng cần thiết.

Biên bản giữ tách mục tiêu Owner giao (Dev Lead xhigh), đề xuất triển khai/pilot, acceptance có evidence và quyết định phê duyệt đúng quyền. Không dùng cuộc họp thay structured governance gate hoặc suy mọi phương án remap đã được chấp thuận.
