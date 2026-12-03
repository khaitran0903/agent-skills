# Evidence phối hợp COLLAB-20261203

Đầu ra để Owner đọc: `reports/2026-12-03-de-xuat-hieu-chinh-quy-trinh-phoi-hop.md` và `reports/2026-12-03-bien-ban-phoi-hop.md`.

Đã thử ba CLI, hai CLI có review. `r1-*` là phân tích độc lập; `r2-*` là phản biện chéo; `r2-close-*` là phản hồi tác giả/đóng comment trong cùng vòng 2. OpenCode lỗi xác thực và không có bài review. Không có mô phỏng review của Role B.

- `baseline.json`, `source-snapshot.md`: 13 tệp nguồn, commit và hash do caller tính; snapshot đánh số dòng.
- `*-input.md`: nội dung đã giao cho CLI. AGY được phép đọc đúng input file qua wrapper; Codex nhận stdin. V1 không chứa bài peer; V2 có cả hai bài hợp lệ.
- `*-stdout.jsonl`, `*-stderr.log`, `*-status.json`: capture output và trạng thái caller. Nội dung được lọc đường dẫn máy và URI workspace; không phải transcript nguyên byte từ provider.
- `r1-lock.json`: hash output V1 trước khi đưa sang V2. Không sửa đè V1 sau phản biện.
- `r1-agy.md`, `r1-codex.md`, `r2-agy.md`, `r2-codex.md`, `r2-close-agy.md`, `r2-close-codex.md`: nội dung reviewer được tách từ output. Mọi nhận định trong bài là của tác giả ở revision đó; kiểm fact và disposition cuối ở biên bản.
- `opencode-reconciliation.json`: native session, lỗi, client timeout và xác nhận interrupt. `interrupted: true` không chứng minh toàn bộ khả năng phục hồi adapter.
- `attempt-corrections.json`: sửa nghĩa các state lịch sử chưa được ghi hoàn tất do lỗi launcher. Các `previous-status` giữ trạng thái tại thời điểm lỗi, không dùng làm trạng thái live.
- `diagnostic-minimization.json`: digest/kích thước log chẩn đoán dài đã loại khỏi bộ giao; các quan sát cần thiết còn trong biên bản, stderr, status và response. Các log này chỉ do lượt thử tạo, không phải nguồn hoặc bài reviewer.
- `verification.json`: kiểm source/lock/link, thời gian attempt và giới hạn; `artifact-inventory.json` định danh các artifact cuối, trừ chính inventory.

Các `.cjs` là helper của lượt thử này, **không phải launcher sản phẩm hoặc runtime được cài**. Chúng chỉ dùng các CLI đã có, giữ cấu hình model hiện hành; không tạo package tự động hóa mới, không cấp quyền rollout. Không chạy lại script chuẩn bị trên cùng thư mục vì hồ sơ đã được khóa.

Thời gian lưu trong status ở UTC; verification chuyển thời gian hiển thị sang Asia/Bangkok. Model effective chưa được xác minh cho AGY/Codex; khác CLI không chứng minh model/provider độc lập. Source không đổi không chứng minh mọi hoạt động nội bộ của worker đã được audit.
