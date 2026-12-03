# Triển khai phối hợp 0.7.0 — WP01–04

Ngày 03/12/2026, Asia/Bangkok. Owner đã đồng ý điều phối và triển khai WP01–04 trong kho chung; không cấp rollout ITS/PBC/UND hoặc merge/deploy. Baseline trước sửa: `8a319d8e326d0957d36f9b624d6a02b6d86a236e`.

**Kết quả: WP01–04 đã triển khai và kiểm chứng trong phạm vi kho.** Hai reviewer đã đóng ba finding, QC độc lập Passed trong phạm vi tình huống đã chọn. Acceptance của Owner và pilot/rollout adapter từng dự án giữ riêng. [Đề xuất](2026-12-03-de-xuat-hieu-chinh-quy-trinh-phoi-hop.md) và [họp](2026-12-03-bien-ban-phoi-hop.md) là hồ sơ thiết kế trước sửa.

Phạm vi: hai package Coordinator/Planning và docs/metadata; không đổi sync, QA/QC hoặc snapshot nguồn. Protocol/mẫu có điều kiện, không tạo launcher hoặc gate mới. Candidate/review/pilot lưu tại `reports/2026-12-03-implementation/`.

## Thay đổi có thể review

Release metadata 0.7.0; `coordinator-intake` và `delivery-planning` từ 2.0.0 lên 2.1.0, các package khác giữ version. Minor vì bổ sung có điều kiện, giữ envelope nền và planning độc lập; không buộc adapter/worker cũ đổi contract. Dự án tự bắt buộc hóa metadata mới phải review tương thích riêng.

- [Coordinator entrypoint](../skills/coordinator-intake/SKILL.md) định tuyến luồng gọn/đầy đủ/suy giảm và quyền artifact/target; [protocol tự chứa](../skills/coordinator-intake/references/iterative-collaboration.md) quản lý khóa/phản biện/disposition, coverage/exposure, revision, ledger events và phục hồi.
- [Planning](../skills/delivery-planning/SKILL.md) có [mẫu bàn giao riêng](../skills/delivery-planning/references/plan-handoff.md), liên kết comment/decision tùy chọn và bốn lớp kết quả; cài riêng không cần Coordinator.
- Policy/interface, profile mẫu, adoption/onboarding/roadmap/source-map, catalog/CHANGELOG/README được cập nhật. Không đổi logic sync/evidence helper hoặc đóng gói thêm launcher; không thay nguồn/attribution.

## Candidate và phối hợp thực tế

[Candidate-1 manifest](2026-12-03-implementation/candidate-1/manifest.json) khóa 14 tệp trước review; snapshot có cả hai reference mới vốn chưa nằm trong tracked diff. OpenCode review kỹ thuật và AGY review quy trình bằng hai CLI native, cấu hình yêu cầu `xhigh`, cùng model đang cấu hình; QC là phiên độc lập không nhận reviewer/đáp án của người sửa.

| Bên / lượt | Kết quả | Evidence |
| --- | --- | --- |
| OpenCode kỹ thuật candidate-1 | Không có finding trọng yếu trong contract/chỉ dẫn; giữ giới hạn phân phối/runtime chưa tự kiểm | [Review](2026-12-03-implementation/candidate-1/opencode-review.md), native variant xhigh trong binding record cùng thư mục |
| AGY quy trình candidate-1 | Changes requested: 1 P2 disposition và 2 P3 mẫu Planning/README | [Review](2026-12-03-implementation/candidate-1/agy-review.md) |
| Coordinator sửa | Giữ tranh chấp bắt buộc khi tác giả bác bỏ/hoãn, không tự mở gate/veto mới; thêm review/disposition và Execution vào mẫu; sửa preview README | [Candidate-2 manifest](2026-12-03-implementation/candidate-2/manifest.json) |
| OpenCode recheck candidate-2 | Đóng FND-01–03 ở mức văn bản; không có hồi quy trọng yếu trong delta | [Recheck](2026-12-03-implementation/candidate-2/opencode-review.md) |
| AGY recheck candidate-2 | Đóng FND-01–03, không có hồi quy trọng yếu; không yêu cầu nhân bản test checklist sang mọi package | [Recheck](2026-12-03-implementation/candidate-2/agy-review.md) |
| QC phiên riêng | Passed trong scope đã định: 15 ca candidate-1 và 5 retest candidate-2, 140 decision assertions; 14/14 negative controls bị phát hiện | [Báo cáo QC](2026-12-03-implementation/qc-independent/report.md), [kết quả kiểm](2026-12-03-implementation/qc-independent/results.json), facts/output/lock cùng thư mục |

Disposition FND-01 được tiếp thu có điều chỉnh: không áp quyền veto tuyệt đối của reviewer; evidence đạt hoặc resolver đúng quyền có thể giải quyết, nhãn blocking không tự tạo gate. FND-02/FND-03 tiếp thu. README được sửa trong lúc các reviewer vẫn đọc snapshot candidate-1 đã khóa; report review vẫn giữ original, không đổi lịch sử.

## Kiểm chứng đã chạy

| Lớp | Actual | Giới hạn |
| --- | --- | --- |
| Cấu trúc | Validator đạt 15 portable package, 60 source files, links/hash; quick_validate đạt hai package trong UTF-8 | Không chứng minh hành vi agent |
| Suite công cụ hiện có | 47/47 tests đạt, 38.766 giây tại candidate-1 | Tools/tests không đổi; không chạy lại toàn suite cho delta chỉ dẫn/template |
| I-tool nâng một phần | Cài baseline 2.0; preview không ghi; nâng riêng Coordinator giữ Planning 2.0 và provenance cũ; nâng cả hai đạt | Git commit chỉ tại source fixture tách biệt, không commit repo chuẩn |
| I-tool ca âm | Nguồn bẩn và local edit bị từ chối; snapshot đích không đổi | Không phải kiểm quyền production |
| I-tool ghi dở/rollback | Inject lỗi lần ghi package thứ hai, quan sát trạng thái khác baseline; phục hồi package+lock, sync lại đạt đúng hash; rollback về baseline đúng bytes | Lỗi filesystem có kiểm soát, không phải power-loss/concurrency/router recovery |
| Delta cuối | Validator/quick_validate lại đạt; preview README khớp stdout thực từng dòng; cài riêng hai package cuối đúng bytes/hash và không sibling/docs/profile | Không nâng claim thành adapter đạt |

Nguồn: [15 check ban đầu](2026-12-03-implementation/checks.json), [47 tests](2026-12-03-implementation/unittest.log), [7 check delta](2026-12-03-implementation/delta-checks.json). Harness dùng Python bundled vì `python` trên PATH là Windows Store alias. PyYAML chỉ được cài vào thư mục validation tạm bên ngoài `.codex`, không sửa dependency dự án. Lần quick_validate ban đầu lỗi encoding mặc định Windows; chạy lại bằng UTF-8 đạt, không sửa tool skill-creator.

### QC độc lập — actual và giới hạn

Phiên QC không nhận intended answer/findings của người sửa hay hai reviewer; tự chọn facts/oracle, khóa sáu file package và bản 2.0.0 để đối chiếu. Đã tạo output xử lý 15 tình huống về chọn luồng, quyền, coverage/exposure, revision, capability, recovery và compatibility; sau delta tạo thêm 5 ca giữ/bỏ chặn đúng điều kiện và tách bốn lớp kết quả. Các file output/facts/oracle được ghi thật trong report root được kiểm, source candidate cuối khớp lock QC.

Verifier kiểm 140 quyết định đã lưu và toàn vẹn artifact; không tự chứng minh reasoning hoặc thực thi adapter. Đây là diễn giải hành vi trên facts của một phiên QC riêng, không phải một lần chạy model thứ hai cho mỗi ca. Sync/rollback của QC giữ Not Run; kết quả filesystem của người triển khai được ghi ở bảng riêng, không gán là QC tự chạy. Không có finding nguồn còn mở trong scope đã kiểm; không suy hiệu quả dài hạn từ một lượt.

### Định danh cuối

Candidate cuối là [candidate-2 manifest](2026-12-03-implementation/candidate-2/manifest.json), gồm 14 tệp source/docs/metadata. Package bytes khớp candidate reviewer và lock QC; source snapshots, tools/tests, QA/QC và attribution không đổi. [Patch hoàn chỉnh](2026-12-03-implementation/implementation.patch) bao gồm cả hai reference mới mà tracked diff riêng lẻ chưa hiển thị. [Final verification](2026-12-03-implementation/final-verification.json) giữ kết quả/hash/checks; [inventory](2026-12-03-implementation/artifact-inventory.json) khóa bộ bằng chứng cuối, không hash chính nó. Hồ sơ họp trước triển khai được giữ nguyên, không sửa hồi tố source hash hoặc claim pilot.

## Quyền và phần còn lại

Owner đã giao thực hiện WP01–04; không cần xin lại quyền sửa trong scope này. Review AI và QC không thay acceptance của Owner. Candidate chưa commit/push/tag tại repo chuẩn, chưa sync hoặc rollout ITS/PBC/UND. Artifact diff/new file được giữ để review; commit fixture dùng cho kiểm sync không phải release.

WP05–07 tiếp theo: pilot adapter đúng capability (native ledger/restart/đồng thời/status/cancel, backup và side effect), tiếp nhận riêng từng dự án, quan sát hiệu quả dài hạn. Các claim này giữ Not Run/chưa đo; chỉ review CLI, fixture facts hoặc sync pass không đóng chúng.
