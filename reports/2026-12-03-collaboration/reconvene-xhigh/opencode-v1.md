## Kết luận

**Cần hiệu chỉnh trước khi dùng đề xuất làm baseline triển khai và nghiệm thu WP01–04.** Hướng mở rộng package hiện có, giữ adapter tại dự án và không xây nền tảng điều phối mới là hợp lý. Các thiếu hụt chính nằm ở contract tương thích, hiệu lực artifact sau thay đổi revision và phục hồi trạng thái phối hợp.

**ROLE B — review ban đầu:** đã nhận đề xuất tổng hợp, chưa nhận raw peer reviews; đây không phải phân tích mù với đề xuất. Chỉ đối chiếu snapshot được cấp, không dùng công cụ, ghi tệp hoặc chạy kiểm thử. Dẫn chứng mã dưới đây là kiểm tra tĩnh, không chứng minh runtime hoạt động.

## Các phát hiện

### 1. OC-XH-01 — Cao: Contract bổ sung chưa đủ rõ để quyết định minor hay major

**Tác động:** §4.4 và §6 yêu cầu metadata vòng/revision/exposure, nhưng §5 chưa xác định adapter và artifact cũ được thiếu trường nào. “Thêm khả năng có điều kiện” chưa đủ bảo đảm tương thích; có thể vô tình chặn cả luồng gọn.

**Nguồn:** `skills/coordinator-intake/references/ruflo-interface.md:7,15–23` yêu cầu schema/version và binding; `AGENTS.md:7–12` yêu cầu package độc lập và SemVer theo tác động.

**Sửa đề xuất:** Tại §5 E02/E04/E05 và §6, bổ sung contract version, trường bắt buộc theo luồng, cách xử lý trường thiếu/không hiểu và điều kiện chuyển đổi artifact cũ. Mỗi package chứa phần contract tối thiểu nó cần; không phải đọc sibling để hiểu handoff. Chỉ chặn claim phụ thuộc metadata thiếu.

**Kiểm nhận:** Có ma trận Coordinator mới/Planning cũ và chiều ngược lại; luồng gọn hợp lệ vẫn dùng được. Handoff thiếu metadata không được nhận thành phối hợp đầy đủ. Chốt SemVer sau đối chiếu này.

### 2. OC-XH-02 — Cao: Chặn output sai revision lúc nhận chưa giải quyết artifact đã trở nên lỗi thời

**Tác động:** §4.4 loại output sai revision, nhưng chưa nêu xử lý khi output từng hợp lệ đã sinh comment, disposition hoặc quyết định rồi nguồn thay đổi. Kế hoạch cũ có thể tiếp tục được dùng dù căn cứ đã hết hiệu lực.

**Nguồn:** `docs/governance-adoption.md:17,23–26` yêu cầu nối baseline–target–candidate và đánh giá chuyển tiếp; `skills/qc-independent-verification/references/resolution-loop.md:34–37` yêu cầu đối soát delta và giữ evidence cũ.

**Sửa đề xuất:** Tại §4.2–4.4 và §6, phân biệt source revision, acceptance revision, artifact revision và candidate. Ghi quan hệ phụ thuộc/thay thế cùng trạng thái hiệu lực. Khi nguồn đổi, thực hiện impact review: mở lại phần bị ảnh hưởng, giữ lịch sử; phần không ảnh hưởng chỉ được reuse khi có lý do.

**Kiểm nhận:** Thay acceptance sau P5 phải khiến quyết định/kế hoạch phụ thuộc chờ đánh giá lại; không xóa verdict cũ. Output đến trễ không được cập nhật revision hiện hành chỉ vì đúng task ID.

### 3. OC-XH-03 — Cao: Khóa V1 và công bố peer chưa có quy tắc phục hồi đủ cụ thể

**Tác động:** Sau restart, có thể không biết V1 đã khóa chưa, peer đã được gửi chưa hoặc exposure đã xảy ra chưa. Điều này ảnh hưởng trực tiếp claim độc lập, kể cả native worker kết thúc thành công.

**Nguồn:** Contract nền tại `skills/coordinator-intake/references/ruflo-interface.md:29–36` đã yêu cầu intent trước dispatch, ledger bền vững và single writer/lock. Đó là yêu cầu contract, chưa phải bằng chứng có launcher hiện thực.

**Sửa đề xuất:** Tại §4.2 P2–P3, §4.4 và E02/E04, thêm bảng sự kiện tối thiểu cho khóa artifact, dự định chia sẻ, xác nhận giao/nhận và đủ điều kiện nhập tổng hợp. Áp dụng ledger hiện có; không cần database mới. Exposure không xác định sau sự cố phải giữ “chưa xác minh”, không suy là chưa xem.

**Kiểm nhận:** Mô phỏng restart sau khóa V1, sau gửi peer nhưng trước xác nhận và sau nhận output. Khôi phục không gửi lặp ngoài policy, không mất lịch sử và không tự nâng mức độc lập.

### 4. OC-XH-04 — Cao: Acceptance pilot chưa tách contract khỏi capability runtime

**Tác động:** T06 yêu cầu query/interrupt/reconcile, trong khi contract cho phép runtime thiếu capability. WP04 chưa phân tầng phép kiểm, nên fixture giả lập có thể bị dùng để đóng claim adapter thật, hoặc package bị chặn bởi chức năng ngoài phạm vi kho.

**Nguồn:** `skills/coordinator-intake/references/ruflo-interface.md:3,7,32–34` xác định đây không phải API Ruflo có sẵn; `tools/skills.py:76–123` chỉ hiện thực kiểm cấu trúc/link/hash; `skills/qa-test-design/SKILL.md:49,56` giới hạn kết luận từ mock.

**Sửa đề xuất:** Tại §7 WP04–05 và §8.2, gắn từng ca với lớp kiểm: cấu trúc, fixture contract, hành vi agent hoặc tích hợp adapter. Nêu môi trường, observer và evidence cần có. T06 phải có nhánh thiếu status/cancel: giữ Unknown/Blocked có owner, không giả lập xác nhận dừng.

**Kiểm nhận:** Báo cáo mock-only không đóng integration. Xác nhận native task dừng không tự chứng minh process con/side effect đã đối soát. Runtime chưa kiểm giữ Not Run; nghiệm thu package không bị hiểu thành chứng nhận adapter.

### 5. OC-XH-05 — Trung bình: WP04 thiếu tiền điều kiện sync và nhánh phục hồi cài đặt dở

**Tác động:** Runner không thể dùng `sync` trực tiếp với package/catalog đang sửa hoặc đích thử nằm trong checkout nguồn. Ngoài ra, lỗi giữa quá trình ghi có thể để package và lock không đồng bộ; không có rollback tự động.

**Nguồn:** `tools/skills.py:137–141,163–168,207–224`; `docs/update-workflow.md:35,39` mô tả ghi một phần và phục hồi đồng thời package/lock.

**Sửa đề xuất:** Bổ sung vào WP03→WP04 và T10: dùng candidate đã commit, checkout nguồn sạch và workspace thử ngoài checkout nguồn; lưu baseline đích và chạy một sync mỗi lần. Thêm ca ngắt/lỗi ghi rồi phục hồi theo runbook. Không mở rộng sang xây transaction engine mới.

**Kiểm nhận:** Ghi nhận việc từ chối nguồn bẩn, bảo toàn chỉnh sửa cục bộ và phục hồi package+lock đúng hash sau lỗi giữa chừng. Không coi preview hoặc cập nhật bình thường là kiểm chứng rollback.

### 6. OC-XH-06 — Trung bình: Chưa định nghĩa cách tính coverage cho reviewer quay lại sau tổng hợp

**Tác động:** Đếm đủ output/CLI có thể che thiếu cạnh phản biện hoặc nhập một review muộn thành “V1 độc lập” của lượt trước. Không thấy raw peer không đồng nghĩa chưa tiếp xúc ý kiến peer thông qua bản tổng hợp.

**Nguồn:** Đề xuất §1 xác nhận lượt trước chỉ có hai CLI tham gia; §3.3, §4.2 P2 và §6 yêu cầu mô tả độc lập/exposure. `skills/coordinator-intake/references/project-policy.md:19` yêu cầu điều kiện độc lập thực tế.

**Sửa đề xuất:** Tại §4.2, §6 và §8.1, ghi quan hệ với tác giả, artifact tổng hợp đã thấy và ma trận phản biện dự kiến/thực đạt theo ID/revision. Reviewer quay lại phải nối lịch sử bằng run/round phù hợp, không sửa hồi tố coverage cũ.

**Kiểm nhận:** Review hiện tại được mô tả là độc lập với tác giả nhưng đã thấy proposal tổng hợp; không nhận phân tích mù. Ba output không tự chứng minh đủ coverage. Hồ sơ thử hai CLI trước đó giữ nguyên giới hạn.

## Trình tự công việc đề nghị

- **WP01:** Chốt contract, mức bắt buộc theo luồng, quy tắc hiệu lực revision và sự kiện phục hồi; xử lý OC-XH-01–03 trước.
- **WP02:** Viết mẫu Planning tự chứa, thống nhất handoff và coverage. Chỉ sửa QA/QC khi chỉ ra delta contract thực sự thiếu.
- **WP03:** Biên tập package và adoption docs; lập ma trận compatibility rồi mới quyết định version, CHANGELOG và adaptation.
- **WP04:** Chuẩn bị candidate sạch; chạy validator, kiểm cài riêng/nâng một phần/rollback, fixture âm và lượt đúng sau bỏ injection. Ghi riêng pilot hành vi và giới hạn tích hợp.
- **WP05–06:** Tách thành công việc môi trường/dự án có quyền riêng; không sửa credential, binding hay rollout từ việc tiếp nhận đề xuất.

**Giới hạn kết luận:** Chưa xác minh độc lập manifest/hash, log 401/interrupt hoặc kết quả suite. Đề xuất có thể trình Owner để xem xét hướng và phạm vi, nhưng chưa nên được coi là contract triển khai đã hoàn chỉnh hay bằng chứng nghiệm thu.
