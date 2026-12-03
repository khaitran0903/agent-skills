# ROLE B — Chốt phản hồi `COLLAB-20261203-RECONVENE`

**Giữ kết luận: cần hiệu chỉnh trước khi dùng đề xuất làm baseline WP01–04.** Dưới đây gộp các phản hồi trùng theo finding, trả lời đủ 12 ID của hai peer; không mở phát hiện hay vòng review rộng mới. Chỉ xét dữ liệu được cấp, không dùng công cụ, ghi tệp hoặc chạy kiểm. **§10 vẫn Pending; không có phê duyệt Owner được suy ra.**

## 1. OC-XH-01 — Contract và tương thích

**AGY-OC-01: accept. CODEX-OC-01: amend về vị trí áp dụng E05.**

Tiếp thu ranh giới package của AGY; yêu cầu contract tối thiểu của Codex chỉ áp dụng phần package thực sự sử dụng, không đưa handshake Coordinator vào Planning.

**Câu chốt:**
> E02/§6 xác định trường bắt buộc theo luồng; E04 sở hữu envelope, contract version, fallback và xử lý trường thiếu/không hỗ trợ. E07 ghi ma trận chuyển tiếp. Phân biệt contract version với package version; không suy exposure, quyền hoặc revision từ mặc định. E05 không yêu cầu metadata điều phối; liên kết quyết định/comment là tùy chọn và, nếu dùng, phải được giải thích đủ ngay trong package. Chỉ chặn claim phụ thuộc metadata thiếu.

**Kiểm nhận:** Coordinator mới/Planning cũ và chiều ngược lại, gồm adapter/artifact cũ; luồng Gọn cài riêng vẫn hợp lệ. Thiếu metadata không được nhận phối hợp đầy đủ. Chốt SemVer sau ma trận, chưa kết luận đã breaking.

## 2. OC-XH-02 — Hiệu lực sau thay revision

**AGY-OC-02: accept. CODEX-OC-02: accept.**

Sửa cách diễn đạt ban đầu: thay nguồn hoặc đề xuất acceptance mới **không tự vô hiệu baseline hiện hành**.

**Câu chốt:**
> Ghi riêng source/acceptance/artifact revision, candidate, quan hệ phụ thuộc/thay thế và trạng thái hiệu lực. Khi revision được đưa vào áp dụng cho scope theo thẩm quyền/policy hiện hành, đánh dấu artifact phụ thuộc cần impact review; chỉ giữ hành động phụ thuộc ở trạng thái chờ. Pending CR/draft không tự chặn baseline. Không viết đè verdict lịch sử; reuse phải có lý do và phạm vi.

“Đưa vào áp dụng” không tạo gate duyệt mới ngoài quyền hiện hành.

**Kiểm nhận:** Acceptance có hiệu lực sau P5 khiến quyết định/WP phụ thuộc chờ đánh giá lại; acceptance còn draft không tự chặn baseline. Giữ verdict cũ; output trễ không được đổi nhãn revision để nhập tổng hợp hiện hành.

## 3. OC-XH-03 — Phục hồi khóa V1 và chia sẻ peer

**AGY-OC-03: amend. CODEX-OC-03: accept.**

Tiếp thu ledger và các điểm restart; chỉnh “cấm gửi lặp” thành cấm **resend mù**, không cấm mọi retry hợp lệ theo policy.

**Câu chốt:**
> Ledger hiện có ghi khóa artifact, sharing intent, kết quả giao, nhận, exposure và điều kiện nhập tổng hợp, gắn ID/revision, bên nhận, sequence và evidence. Tách giao, nhận và exposure; delivery/ack không tự chứng minh đã đọc. Exposure không rõ giữ chưa xác minh. Sau restart phải reconcile trước resend; không hứa exactly-once khi runtime chưa hỗ trợ.

**Kiểm nhận:** Restart sau khóa V1, giữa gửi–ack, và sau nhận output trước ghi nhận: giữ lịch sử, không tự nâng độc lập, không resend ngoài policy. WP04 kiểm fixture; restart tiến trình thật cần evidence tích hợp riêng tại WP05–06.

## 4. OC-XH-04 — Phân tầng nghiệm thu

**AGY-OC-04: accept. CODEX-OC-04: accept.**

Hiệu chỉnh finding: thiếu phân tầng **từng ca**, không phải §8.2 hoàn toàn chưa nêu giới hạn runtime.

**Câu chốt:**
> Mỗi ca ghi lớp kiểm—cấu trúc/sync, fixture contract, hành vi agent hoặc tích hợp adapter—cùng candidate, môi trường, observer, evidence và claim được phép đóng. T06 thiếu status/cancel: execution giữ Unknown; việc phụ thuộc Blocked có owner; phép kiểm chưa chạy giữ Not Run.

**Kiểm nhận:** Fixture/mock pass không đóng integration. Native task dừng không chứng minh process con và side effect đã được đối soát. Nghiệm thu package chỉ bao phủ phần thực kiểm; capability chưa kiểm vẫn Not Run.

Giữ `validate`; bắt buộc suite unittest khi sửa công cụ đồng bộ/helper thực thi liên quan. Không biến góp ý này thành yêu cầu chạy toàn suite cho mọi sửa tài liệu.

## 5. OC-XH-05 — Sync và phục hồi ghi dở

**AGY-OC-05: amend. CODEX-OC-05: accept.**

Tiếp thu tách T10a/T10b; sửa mô tả điều kiện code: không đồng nhất phạm vi kiểm nguồn bẩn với toàn checkout.

**Câu chốt:**
> Dùng candidate đã commit; nguồn sạch trong phạm vi công cụ kiểm (`skills`, `catalog.json`, `tools/skills.py`). Checkout sạch toàn bộ có thể là policy runner nghiêm hơn. Đích thử không trùng, không nằm trong và không là tổ tiên checkout nguồn; lưu baseline đích, chạy một sync mỗi lần. Khi lỗi ghi, đối soát diff/temporary lock và phục hồi package cùng lock trước retry.

Repo Git đích đã commit baseline là lựa chọn runner, không mô tả thành điều kiện code hiện có.

**Kiểm nhận:** T10a kiểm từ chối nguồn bẩn đúng phạm vi, bảo toàn sửa cục bộ và phục hồi đúng baseline/hash sau lỗi giữa chừng. T10b rà artifact sau rollback. Preview/nâng cấp thường không chứng minh phục hồi; không xây transaction engine mới.

## 6. OC-XH-06 — Coverage và độc lập

**AGY-OC-06: amend. CODEX-OC-06: accept.**

Tiếp thu ma trận cạnh; bỏ cách gọi “độc lập với tác giả” như chứng nhận QC. Đồng thời cập nhật exposure của **lượt hiện tại**, không chỉ lượt review trước.

**Câu chốt:**
> Ghi run/round, người viết, quan hệ tác giả, artifact/revision đã thấy và ma trận reviewer → target ID/revision dự kiến/thực đạt. Tách khác tác giả, exposure và điều kiện độc lập đã/chưa xác minh. B hiện đã thấy proposal tổng hợp và phản hồi AGY/Codex được cung cấp; không phải V1 mù. Việc khóa review trước handoff là thông tin bàn giao, chưa được xác minh độc lập.

**Kiểm nhận:** Ba output thiếu cạnh vẫn báo thiếu; sai revision không đóng cạnh hiện hành. Reviewer quay lại bổ sung coverage hiện tại, không sửa hồi tố lượt hai CLI. Phản hồi AGY trong vai trò tác giả không tính là QC độc lập; không áp đặt toàn bộ-cặp hoặc ba CLI thành luật chung.

## Các lựa chọn còn mở

Trước hành động phụ thuộc phải chốt: trường/version/migration từng luồng và SemVer; policy resend khi delivery bất định; coverage/quorum của task; capability, môi trường và evidence thuộc pilot. Đây là quyết định contract/nghiệm thu còn thiếu, **không phải đã được peer đồng thuận thay Owner**.

Không có bằng chứng mới xác minh hash, log, suite hay runtime. WP05–06 vẫn cần phạm vi và quyền riêng.
