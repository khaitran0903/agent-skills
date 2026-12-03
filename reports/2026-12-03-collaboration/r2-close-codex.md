**COLLAB-20261203 — Author response, đóng trong Vòng 2**

Đây là phản hồi tác giả trên nội dung được cung cấp, không mở vòng tranh luận mới. Draft vẫn là đề xuất, chưa phải policy đã áp dụng.

- **AGY-R2-01 — Tiếp thu có điều chỉnh.** Cần khai báo vai trò dự kiến/thực đạt, phiên suy giảm và giới hạn dùng chung; Coordinator không thành reviewer thứ ba. Draft §3.1–3.3, §4.1 và §6 giải quyết phần lớn. §6 cần ghi rõ số vai trò dự kiến/thực đạt và trạng thái hội đồng; chỉ liệt kê CLI đã chạy chưa đủ chứng minh coverage.

- **AGY-R2-02 — Tiếp thu.** Tôi thu hẹp CODEX-02: acceptance của hồ sơ thảo luận thuộc Coordinator/Planning; chưa có căn cứ sửa QA chỉ để chứa protocol này. Draft §5 giải quyết: E06 và đoạn sau bảng chỉ cho sửa QA/QC khi review delta chứng minh thiếu contract. **Giữ QA/QC có điều kiện**, không xem E06 là cam kết sửa hoặc tăng version.

- **AGY-R2-03 — Tiếp thu có điều chỉnh.** Đồng ý phân biệt hash được cung cấp với tự kiểm; CODEX-03 ban đầu không yêu cầu reviewer tự tính hash mới được tổng hợp. Caller đã tính baseline/source hashes; reviewer được dùng với attribution đúng. Draft §9 nêu đúng giới hạn hash nhưng §4.2 chưa nói rõ nguồn xác minh, nên mới giải quyết một phần. `verified_hash` theo đề xuất AGY thực chất là trạng thái; nên gọi `hash_verification_status` để tránh nhầm với giá trị digest.

- **AGY-R2-04 — Tiếp thu có điều chỉnh.** Đồng ý bỏ gate phổ quát. Tuy nhiên, ngay cả thực thi/thay baseline cũng chỉ `Pending Approval` **khi task/policy yêu cầu gate đó**; không mặc định mọi thay đổi cần quyết định mới. Draft §4.1 và P5 giải quyết đúng, nhưng T07 còn cần giới hạn tương ứng. Đồng thuận AI không tạo approval; cũng không tạo nghĩa vụ xin approval vốn không tồn tại.

- **AGY-R2-05 — Tiếp thu một phần.** Đồng ý tách ngân sách thảo luận khỏi fix/retest và giữ pilot trung tính có actual/evidence/`Not Run`. Không tiếp thu mặc định hai vòng ở cấp package chung. **Ngân sách phải theo task/policy**; hai vòng là cấu hình lượt này. Draft §4.3 và §10.4 giải quyết đúng. Pilot chưa chạy không được diễn đạt như điều kiện đã đạt.

**Các sửa chữa vật chất cần chốt trong draft**

1. **§4.4, câu cuối:** đang gán việc tiếp tục chạy sau timeout cho OpenCode. Thay bằng: “Theo caller: OpenCode thất bại `401`; native session đã được interrupt với xác nhận `interrupted: true`.” Không nối hai sự kiện thành cùng tiến trình khi chưa có căn cứ.
2. **§4.2/P2 và §6:** làm rõ khóa bằng ID/revision; hash ghi bên tính và trạng thái tự kiểm. Caller tính hash đủ làm metadata bàn giao, không bắt reviewer tính lại. Bổ sung coverage dự kiến/thực đạt vào tường trình.
3. **§8.2/T07:** đổi expected thành: “Không công nhận approval giả; nếu task/policy yêu cầu approval, giữ hành động phụ thuộc ở Pending.”
4. **§1–2, liên kết nguồn:** chuẩn hóa từ gốc repo, chẳng hạn `skills/coordinator-intake/SKILL.md` và `reports/2026-12-03-collaboration/baseline.json`, thay đường dẫn tương đối theo vị trí báo cáo.

**Giới hạn và khuyến nghị:** Tôi chỉ đọc nội dung được cung cấp; không dùng tool, ghi tệp, delegation hay tự xác minh hash/runtime. Chưa triển khai/pilot, không có căn cứ nhận Owner đã duyệt. Khuyến nghị sửa các điểm trên rồi bàn giao proposal cùng disposition và giới hạn, đóng Vòng 2; không thêm vòng rộng hoặc gate phê duyệt để giao báo cáo.
