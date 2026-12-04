# Tiếp nhận BA AGY Hydrogen-xhigh để vận hành thử

Ngày 04/12/2026, Asia/Bangkok. Target `BA-AGY-ADOPTION-20261204-v1`. Owner đã đồng ý phương án chuyển BA và giao: “Anh đồng ý! Em cập nhật và merge lên git luôn nha”.

**Đã cập nhật BA mặc định AGY / `gemini-4-hydrogen-xhigh` / `xhigh` trong PBC cho giai đoạn vận hành thử.** QA/QC giữ Codex, QC process riêng/read-only. Codex/max giữ là phương án quay lại tường minh theo task. Không tự fallback khi lỗi hoặc dùng reasoning mới để cấp thêm quyền.

## Thay đổi và định danh

PBC baseline `22cde395f1fff268425e4ca5bfe631c0e896c8ee`; source candidate đã test/review `3ff7a72408ac13c01e63bedf499754f04699345a`, [manifest chín tệp](2026-12-04-ba-agy-adoption/candidate.json). Checkout task `PBC/worktree/ba-agy-adoption-20261204`; nguồn chuẩn `PBC/`. Báo cáo tại repo chuẩn `agent-skills/reports/`, mọi đích thực được kiểm ngoài `.codex` trước tạo/chạy. Tham chiếu dùng nhãn repo/workspace tương đối.

Registry chỉ đổi binding BA, giữ nguyên năm skill. Policy mở đúng cặp Hydrogen-xhigh/xhigh cho `dev_lead` và `ba`; default CLI AGY high/high cùng các role khác giữ nguyên. Renderer vẫn kiểm binding được pin, không resolve lại theo default mới. Mixed pairs fail trước spawn; QA/QC Codex, QC read-only, OpenCode disabled và maintainer human-only đều được kiểm.

BA quay lại Codex/max khi có chỉ định task:

```json
"execution": { "cli": "codex", "model": "gpt-6.1-sol", "effort": "max" }
```

Chỉ ghi `cli: codex` nhận CLI default xhigh. Binding Codex/max hoặc AGY/high đã lưu vẫn giữ đúng cặp cũ; không đổi giữa lúc chạy, không replay Unknown chưa reconcile. Rollback delta BA không kéo theo Dev Lead. Quickstart, bảng orchestration, role profile và phần hiện hành kế hoạch RBAC đã đồng bộ; hồ sơ lịch sử không sửa hồi tố. [Evidence PBC](https://github.com/khaitran0903/PBC/blob/main/docs/development/evidence/2026-12-04-ba-agy-xhigh.md) được thêm bằng commit chỉ tài liệu sau native smoke.

Kho `agent-skills` chỉ bổ sung pilot/report/evidence, không đổi package dùng chung hoặc version. Báo cáo [trial nội dung](2026-12-04-ba-agy-xhigh-result.md) giữ trạng thái ở thời điểm trước adoption; câu “launcher chưa admission, default Codex” trong record cũ không mô tả registry mới.

## Phối hợp và kiểm chứng thực tế

| Bên / lớp | Actual | Giới hạn |
| --- | --- | --- |
| Owner | Đồng ý chuyển BA để vận hành thử, giao cập nhật và merge Git | Phạm vi source/Git; không deploy app hoặc sửa nghiệp vụ |
| PM native riêng | Codex `gpt-6.1-sol/max`, Approved proposal trước sửa | [Pre-review](2026-12-04-ba-agy-adoption/pm-response.md), không giả human signature |
| Host triển khai | Sửa registry, allow-list, regression/docs; bản chép đúng câu ủy quyền | Không mượn approval/tệp untracked của task khác |
| Routing tests | **18/18**, exit 0 | Unit/regression, không phải provider |
| Host acceptance riêng | **37/37**, exit 0; chạy trên baseline trước sửa fail đúng BA binding, exit 1 | Không gọi đây là QC unit độc lập |
| Full agents suite | **77/77**, exit 0, 0 failed/skipped; 278.010 giây | [Full log](2026-12-04-ba-agy-adoption/full-suite.txt); AS060 dùng fixture clean ở upstream 0.6.0, không build app/DB |
| QC source native riêng | Codex `gpt-6.1-sol/xhigh`, Passed, không findings | [Review](2026-12-04-ba-agy-adoption/qc-response.md), static từ source/patch cung cấp; không nhận tự chạy suite/provider |
| BA smoke launcher thật | Không override execution; default BA AGY xhigh, năm skill đúng, native `SUCCESS`, exit 0, `Review`, đọc đúng marker ngoài prompt, report hash khớp, source không đổi | [14 đối chiếu Host](2026-12-04-ba-agy-adoption/BA-AGY-ADOPTION-SMOKE-001-result.json); metadata/argv không audit reasoning cuối provider |

[Đối soát exact source/native](2026-12-04-ba-agy-adoption/verification.json) xác nhận chín hash source giữ nguyên, fixture/report/marker khớp, candidate input/output đúng và cả 14 nhóm đối soát đạt. Worker native giữ lifecycle của launcher; không sửa thành `Done` bằng report bên ngoài. Thêm hồ sơ PBC sau khi worker kết thúc, không biên tập tracked report/source trong worktree khi read-only task còn chạy.

QC vòng đóng đã kết luận **Passed, không finding** sau khi nhận [evidence cuối](2026-12-04-ba-agy-adoption/close-response.md), full-suite/native records và nội dung hồ sơ PBC; kết quả của lượt này giữ riêng với source review trước đó. Review không thay human acceptance hoặc tự biến smoke thành kiểm write/terminal/build.

## Căn cứ chất lượng và giới hạn vận hành thử

Pilot trước adoption có ba bài phân tích trung tính, **16/16** expected đúng ngay lượt đầu. QC đầu phát hiện Low `C3@1:text` không phải rule/item ID theo contract; tổng ban đầu Failed. Chính BA xhigh sửa, QC phiên mới xác nhận **33/33** phép chấm đạt trên cùng oracle khóa trước dispatch. Original artifact/verdict giữ Failed; không waiver, không sửa đáp án hoặc lấy điểm tổng bù lỗi.

Kết quả đủ để vận hành thử BA trong phạm vi đã duyệt, chưa chứng minh AGY tốt hơn/rẻ hơn Codex, độ tin cậy dài hạn hoặc năng lực Word/Excel/mockup thực tế. Theo dõi task thật về source/ID, acceptance, lỗi/vòng sửa, duration/usage với QC độc lập; không tạo lịch nền hay ngưỡng adoption tự đặt. Nếu gặp mismatch/denial/timeout thì giữ trạng thái thực, chẩn đoán/reconcile và dùng quyết định đúng quyền; không auto-downgrade hoặc đẩy sang CLI khác để che lỗi.

## Git và bàn giao

Owner đã giao commit, merge và đồng bộ `main` với `origin` cho cả delta PBC và evidence tại kho chung. Fetch trước push, giữ lịch sử và hậu kiểm local/tracking/remote SHA. Không force, stash/reset hoặc stage untracked PBC ngoài scope. Kết quả Git thực được lưu trong biên nhận đồng bộ sau push; báo cáo này định danh source đã kiểm, không phải deployment ứng dụng.

[Inventory công bố](2026-12-04-ba-agy-adoption/artifact-inventory.json) giữ digest artifacts cuối; publication views thay root máy bằng nhãn repo, giữ digest trước/sau khi cần. [Trial inventory](2026-12-04-ba-agy-xhigh/artifact-inventory.json) vẫn được xác minh nguyên bytes. Lỗi thử trước và giới hạn môi trường được bảo toàn, không ghi lại lịch sử thành source đã admission ở thời điểm chưa đổi policy.
