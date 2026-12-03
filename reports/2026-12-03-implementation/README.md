# Evidence triển khai phối hợp 0.7.0

Report chính: `reports/2026-12-03-collaboration-implementation.md`. Phạm vi WP01–04, không thay runtime/registry/adapter ITS/PBC/UND.

- `candidate-1/`: snapshot/hash 14 tệp trước review, input/output/status của OpenCode và AGY, native binding OpenCode. `tracked.patch` riêng lẻ không chứa các reference chưa tracked; snapshot và manifest có đầy đủ bytes/định danh.
- `candidate-2/`: snapshot sau sửa các finding, input delta recheck và kết quả. Hai CLI dùng xhigh được yêu cầu; native OpenCode ghi variant/outcome, không audit tham số provider cuối. AGY chỉ được đọc một input theo quyền hẹp caller giao; output tự khai không dùng tool khác không thay audit toàn bộ tool.
- `checks.json`/logs và `validate-candidate.py`: validator, suite 47 tests, quick validator, release metadata và pilot filesystem thực trong source/project fixture tách biệt. Chỉ commit fixture, không commit repo chuẩn. Scratch đã dọn.
- `delta-checks.json`/logs và `validate-delta.py`: kiểm lại delta cuối, preview README khớp thực tế và hai package cài riêng đúng bytes/hash; không chạy lại suite không liên quan.
- `qc-independent/`: bài tập hành vi/decision assertions của phiên QC riêng, facts/oracle/output/hash và verdict có scope. Không xem fixture hoặc xử lý facts là native router runtime.
- `implementation.patch`, `final-verification.json`, `artifact-inventory.json`: patch gồm cả reference mới, định danh candidate cuối, actual checks, review states và hash artifact (inventory không hash chính nó).

Các helper trong thư mục là script task-local, không cài cùng package và không phải launcher sản phẩm. Không chạy lại helper chuẩn bị/docs vì chúng tạo snapshot mới hoặc append tài liệu. Log output đã lọc đường dẫn máy; không phải native transcript nguyên byte. Log chẩn đoán AGY dài được bỏ sau khi giữ digest, status/response/stderr cần thiết. Không sửa output reviewer gốc sau finding; recheck có artifact riêng.

Các hồ sơ họp tại `reports/2026-12-03-collaboration/` là baseline thiết kế trước triển khai, giữ nguyên hash/lịch sử; version/source hiện hành trong repo đã đổi sau khi Owner giao WP01–04. Không chạy finalizer họp cũ để giả nhận source vẫn như trước triển khai.
