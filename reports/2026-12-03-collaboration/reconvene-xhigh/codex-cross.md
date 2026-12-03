ROLE C chỉ đối chiếu đề xuất, review OC và baseline được cấp; không xác minh hash, log, suite hay runtime. Phản hồi này đã thấy proposal tổng hợp và review OC, nên không phải V1 mù. `xhigh` là cấu hình yêu cầu; effective chưa có evidence xác minh.

1. **CODEX-OC-01 → OC-XH-01 — agree.**

   §5 chưa định nghĩa tính tương thích của metadata bổ sung. `skills/coordinator-intake/references/ruflo-interface.md:7` yêu cầu schema/version; `AGENTS.md:12` quy định SemVer theo tác động. Chưa đủ căn cứ kết luận đã có breaking change.

   **Sửa đề xuất:** E02/E04/E05 và §6 phân biệt version contract với version package; xác định trường bắt buộc theo luồng, xử lý trường thiếu/không hỗ trợ và ánh xạ artifact cũ. Không suy exposure, quyền hoặc revision từ giá trị mặc định. Mỗi package chứa contract tối thiểu cần dùng.

   **Kiểm nhận:** Ma trận Coordinator mới/Planning cũ và chiều ngược lại, kèm adapter/artifact cũ. Luồng gọn hợp lệ vẫn chạy; metadata thiếu không được dùng để nhận claim phối hợp đầy đủ. Chốt minor/major sau ma trận.

2. **CODEX-OC-02 → OC-XH-02 — amend.**

   Đồng ý cần quản lý hiệu lực sau thay revision. Tuy nhiên, **nguồn mới hoặc acceptance đang đề xuất không tự vô hiệu baseline hiện hành**: `docs/governance-adoption.md:17` giữ baseline khi CR còn Pending; dòng 23 yêu cầu quyết định chuyển và impact review.

   **Sửa đề xuất:** §4.2–4.4 và §6 ghi riêng source/acceptance/artifact revision, candidate và quan hệ phụ thuộc/thay thế. Khi thay đổi được áp dụng cho scope liên quan, đánh dấu artifact phụ thuộc cần đánh giá lại; chỉ giữ hành động phụ thuộc ở Pending. Trạng thái hiệu lực không viết đè verdict hoặc acceptance lịch sử. Reuse cần lý do và phạm vi.

   **Kiểm nhận:** Acceptance mới có hiệu lực sau P5 kích hoạt đánh giá lại phần phụ thuộc; acceptance mới chỉ ở draft không tự chặn baseline. Giữ verdict cũ; output trễ không được đổi nhãn revision để nhập tổng hợp hiện hành.

3. **CODEX-OC-03 → OC-XH-03 — agree.**

   Contract nền đã yêu cầu ledger bền vững, single writer và reconciliation tại `skills/coordinator-intake/references/ruflo-interface.md:29,33,36`; chưa có bằng chứng launcher hiện thực các yêu cầu đó.

   **Sửa đề xuất:** P2–P3/E02/E04 bổ sung sự kiện khóa artifact, sharing intent, kết quả giao/nhận và điều kiện nhập tổng hợp, gắn ID/revision, bên nhận, sequence và evidence. Tách “đã giao”, “đã nhận” và exposure được xác nhận; acknowledgment không tự chứng minh đã đọc. Exposure không xác định sau restart giữ chưa xác minh. Dùng ledger hiện có, không hứa giao đúng một lần khi runtime chưa hỗ trợ.

   **Kiểm nhận:** Restart sau khóa V1, giữa gửi–ack và sau nhận output nhưng trước ghi nhận. Khôi phục phải giữ lịch sử, reconcile trước resend và không nâng claim độc lập từ việc thiếu sự kiện.

4. **CODEX-OC-04 → OC-XH-04 — agree.**

   Khoảng trống là phân tầng từng ca nghiệm thu; §8.2 đã có giới hạn runtime, nên không nên mô tả đề xuất hoàn toàn chưa phân biệt. `tools/skills.py:76` chỉ mở đầu validator cấu trúc; `skills/qa-test-design/SKILL.md:49` bác bỏ suy luận mock pass thành adapter đạt.

   **Sửa đề xuất:** WP04–05/§8.2 gắn mỗi ca với lớp cấu trúc, fixture contract, hành vi agent hoặc tích hợp adapter; ghi candidate, môi trường, observer, evidence và claim được phép đóng. T06 có nhánh thiếu status/cancel: execution giữ Unknown, việc phụ thuộc Blocked có owner, phép kiểm chưa chạy giữ Not Run.

   **Kiểm nhận:** Fixture pass không đóng integration. Native task dừng chưa chứng minh process con và side effect đã được đối soát. Nghiệm thu package chỉ bao phủ phần thực kiểm; capability adapter chưa kiểm vẫn Not Run.

5. **CODEX-OC-05 → OC-XH-05 — amend.**

   Đồng ý bổ sung tiền điều kiện và phục hồi ghi dở. Cần diễn đạt chính xác: `tools/skills.py:140` kiểm nguồn bẩn trong `skills`, `catalog.json`, `tools/skills.py`, không phải mọi thay đổi của checkout. Dòng 166 còn loại đích là **tổ tiên** của checkout nguồn.

   **Sửa đề xuất:** WP03→WP04/T10 dùng candidate đã commit, nguồn sạch theo phạm vi công cụ kiểm, workspace đích tách biệt và baseline đích đã lưu; mỗi lần một sync. Checkout sạch toàn bộ có thể là lựa chọn runner, không trình bày thành điều kiện code hiện có. Khi lỗi ghi, đối soát diff và temporary lock rồi phục hồi package cùng lock theo `docs/update-workflow.md:35,39`.

   **Kiểm nhận:** Nguồn bẩn bị từ chối; chỉnh sửa cục bộ được bảo toàn; lỗi giữa chừng được phục hồi đúng baseline/hash trước retry. Preview hoặc nâng cấp thành công không chứng minh phục hồi.

6. **CODEX-OC-06 → OC-XH-06 — amend.**

   Đồng ý coverage phải tính theo cạnh phản biện, không theo số output. Tuy nhiên, **khác tác giả chưa đủ chứng minh QC độc lập thực tế**, theo `skills/coordinator-intake/references/project-policy.md:19`. Việc OC khóa review trước handoff là thông tin được bàn giao, chưa được ROLE C xác minh.

   **Sửa đề xuất:** §4.2/§6/§8.1 lưu run/round, người viết, artifact/revision đã thấy—including tổng hợp—và ma trận reviewer → target ID/revision dự kiến/thực đạt. Ghi riêng tác giả khác nhau, exposure và điều kiện độc lập đã/chưa xác minh. Reviewer quay lại có thể bổ sung coverage cho revision hiện hành; không sửa hồi tố lượt thử hai CLI thành ba V1 độc lập.

   **Kiểm nhận:** Ba output nhưng thiếu cạnh vẫn báo thiếu coverage; phản biện nhầm revision không đóng cạnh hiện hành. Phản hồi C này ghi đã thấy proposal và OC. Không bắt ma trận toàn bộ-cặp hoặc ba CLI thành luật chung.

Bất đồng thực chất nằm ở hiệu lực baseline khi thay nguồn, phạm vi “nguồn sạch” mà công cụ thực sự kiểm và cách gọi độc lập của reviewer quay lại. Các hiệu chỉnh trên thuộc đề xuất; chưa chứng minh triển khai hay nghiệm thu WP01–04.
