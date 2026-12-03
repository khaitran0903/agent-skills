# Lộ trình và evidence pilot

Catalog sở hữu version/phân phối; hồ sơ pilot sở hữu kết quả theo version/hash, dự án, task/candidate, tool/runtime, expected/actual/evidence và giới hạn. Không dùng trường boolean pilot chưa có trong catalog để suy tất cả phiên bản đã được kiểm.

## Trạng thái bộ governance 0.6.0

Bảy package 2.0.0 đã được biên tập theo remediation guide. [Record triển khai và kiểm](../reports/2026-12-01-remediation-result.md) có candidate, actual và giới hạn; [PM CLI vòng 1](../reports/2026-11-30-pm-codex-review.md) ghi các sửa cần thiết và record kết quả theo dõi lượt thẩm định lại. Các kiểm này không chứng minh adapter/CLI hoặc luồng ứng dụng của ITS/PBC/UND đã chạy. Trước mở rộng policy/adapter mới phải pilot phần định dùng, theo [onboarding](onboarding-checklist.md).

| Package | Bằng chứng dự án hiện có và giới hạn |
| --- | --- |
| coordinator-intake 2.0.0 | Chưa có pilot runtime đúng version trong kho; cần dispatch/status/timeout/restart/backup |
| change-approval 2.0.0 | Cần pilot đủ approval trước side effect, CR scope và waiver |
| ba-mockup-review 2.0.0 | Cần pilot manifest/revision, render/build adapter và conflict nguồn |
| requirements-analysis 2.0.0 | Profile PBC mô tả pilot 1.0.0; mẫu raw còn trống; không xác minh bản mới |
| delivery-planning 2.0.0 | [Pilot PBC lịch sử](pilot-pbc-delivery-planning-result.md) ghi v1.x, thiếu exact hash; không bảo chứng 2.0.0 |
| qa-test-design 2.0.0 | Cần task thật với baseline/target/CR và expected độc lập |
| qc-independent-verification 2.0.0 | Helper có tests tại kho; policy/waiver/runtime cần pilot riêng |

Không có evidence tại kho không có nghĩa là dự án khác chưa từng thử; cần bổ sung artifact đúng version trước khi nâng claim.

## Tiếp theo

- Pilot bằng fixture trung tính cho hành vi role, approval, oracle và phục hồi, giữ actual và Not Run.
- Thu compatibility của nhận một phần QA/QC/BA/governance và rollback artifact.
- Đo thời gian chờ duyệt, số lượt thiếu đầu vào, sai binding và chi phí làm lại theo cùng loại task.
- Giữ scope riêng ITS/PBC/UND và xử lý xung đột tên theo profile; không tự cài/đổi registry ở dự án khác.
- Chốt quyền phân phối/license phần nguồn; giữ attribution và snapshot nguyên byte.
- Những package kỹ thuật không đổi version vẫn cần pilot theo scope nhận thực tế; không đánh dấu chưa pilot hay đã pilot toàn cục chỉ từ một bảng.

## Bổ sung phối hợp 0.7.0 — 03/12/2026

Coordinator/Planning lên 2.1.0 với protocol/mẫu tự chứa theo task. [Record triển khai](../reports/2026-12-03-collaboration-implementation.md) gắn candidate, review, check và giới hạn; lịch sử 0.6.0 ở trên không thay bằng claim pilot mới. Ma trận mới/cũ tại [adoption](governance-adoption.md).

Cần tiếp tục tại dự án: native ledger/restart/đồng thời/status/cancel, quyền/backup, rollout và hiệu quả dài hạn. Fixture/review CLI không đóng các claim này; chưa tiếp nhận vào ITS/PBC/UND.
