# BA AGY xhigh — cập nhật và tích hợp

Owner đã đồng ý chuyển BA sang AGY/Hydrogen-xhigh/xhigh để vận hành thử task requirements/spec/acceptance và giao cập nhật, merge Git. Đọc [báo cáo tổng hợp](../2026-12-04-ba-agy-adoption-result.md).

Source baseline PBC `22cde395f1fff268425e4ca5bfe631c0e896c8ee`, candidate `3ff7a72408ac13c01e63bedf499754f04699345a`. `candidate.json` khóa chín tệp nguồn đã test/review. Evidence PBC thêm bằng commit chỉ tài liệu sau smoke; bytes source không đổi.

- `pm-*`: native Codex/max pre-review trước sửa, không phải human signature.
- `qc-*`: native Codex/xhigh source review riêng, không phải QC tự chạy test.
- `close-*`: review đóng full77/smoke/docs evidence, giữ giới hạn tương ứng.
- `full-suite.txt`, `acceptance-final.txt`, `prechange-negative-control.txt`: command observations; acceptance thất bại trên baseline đúng yêu cầu BA mới, exit 1, rồi đạt 37 assertions sau sửa.
- `BA-AGY-ADOPTION-SMOKE-001-*`: launcher thật ownerRole BA, không override execution, read-only default xhigh, năm skill và marker ngoài prompt; native SUCCESS không tự Done.
- `verification.json`: Host đối soát source và native artifacts thực, tách khỏi QC static.

Đích thật trong repo/workspace ngoài `.codex` đã được kiểm. Không chạy lại script vào attempt/review đã tồn tại. Báo cáo trial trước nằm ở thư mục `2026-12-04-ba-agy-xhigh/`, giữ Failed ban đầu và Passed sau BA sửa; không viết lại thành kết quả launcher production của giai đoạn chưa admission.
