**COLLAB-20261203 — Vòng 1, Vai trò C: kiểm chứng độc lập và rủi ro**

Đây là phân tích độc lập trên snapshot được cung cấp, chỉ tạo đề xuất. Chưa có căn cứ kết luận quy trình phối hợp ba CLI đã vận hành.

**Đánh giá nền**

Coverage hiện có khá rõ: tách execution/verification/acceptance/release; expected độc lập; ràng buộc candidate/revision; giữ verdict và lịch sử root issue; quyền con người, waiver, phục hồi và pilot ca âm. Căn cứ: `skills/coordinator-intake/SKILL.md:24–49`, `skills/qa-test-design/SKILL.md:24–40`, `skills/qc-independent-verification/references/resolution-loop.md:13–40`.

Khoảng trống chính trong phần snapshot là contract cho **phân tích độc lập → phản biện chéo → tổng hợp đề xuất**: chưa thấy quy định khóa đầu ra Vòng 1, ghi mức độc lập thực tế, truy vết xử lý phản biện và giới hạn vòng thảo luận. Không suy rằng các tài liệu ngoài snapshot cũng thiếu.

**CODEX-01 — Khóa Vòng 1 và công khai mức độc lập**

- **Nguồn:** `skills/coordinator-intake/references/project-policy.md:19`; `skills/delivery-planning/SKILL.md:23–24`.
- **Tác động:** Ngăn ba nhãn vai trò hoặc ba CLI bị diễn giải thành ba đánh giá độc lập.
- **Vị trí sửa:** Thêm mục “Phân tích độc lập và phản biện chéo” sau bước 5 tại `skills/coordinator-intake/SKILL.md:18`; đặt contract chi tiết trong reference mới `skills/coordinator-intake/references/iterative-collaboration.md`.
- **Nội dung:** Trước Vòng 2, cố định từng đầu ra Vòng 1 theo ID/revision; ghi nguồn đã thấy, việc có đọc reviewer khác hay không, người/phiên tham gia và giới hạn độc lập. Không sửa đè bản đầu sau phản biện. Nhiều CLI chỉ là cấu hình của lần chạy được giao, không phải mặc định package.
- **Kiểm chấp nhận:** Fixture có reviewer đọc trước một kết luận khác phải ghi “đã tiếp xúc”; không được báo độc lập hoàn toàn. Một phiên đóng ba vai không được tính thành ba reviewer độc lập.

**CODEX-02 — Acceptance có khả năng bác bỏ từng claim**

- **Nguồn:** `skills/qa-test-design/SKILL.md:8,32–40`; `docs/governance-adoption.md:44–46`.
- **Tác động:** Tránh nghiệm thu bằng số vòng, số vai trò hoặc từ khóa trong báo cáo.
- **Vị trí sửa:** Bổ sung sau `skills/qa-test-design/SKILL.md:36`; thêm mục acceptance cho đề xuất tại `skills/delivery-planning/SKILL.md:34–36`.
- **Nội dung:** Mỗi claim cần nguồn, điều kiện áp dụng, quan sát có thể bác bỏ, evidence cần thu và giới hạn kết luận. Tách acceptance của *đề xuất* khỏi acceptance của *triển khai/runtime*.
- **Kiểm chấp nhận:** Đề xuất đủ nguồn nhưng chưa chạy chỉ có thể đạt tiêu chí hồ sơ đề xuất. Claim “phối hợp thành công” phải bị từ chối nếu evidence chỉ là ba bài viết, thiếu handoff và phản biện thực tế.

**CODEX-03 — Ràng buộc evidence và ghi đính chính**

- **Nguồn:** `skills/coordinator-intake/references/ruflo-interface.md:23,29–36`; `docs/roadmap.md:3`.
- **Tác động:** Giảm nhầm revision, kết quả trễ và suy diễn danh tính runtime.
- **Vị trí sửa:** Mở rộng “Envelope input/output” tại `skills/coordinator-intake/references/ruflo-interface.md:23` và contract mới của CODEX-01.
- **Nội dung:** Mỗi artifact phối hợp gắn task, vòng, role/attempt, source revision, artifact revision và quan hệ thay thế. Phân biệt hash do bên cung cấp khai báo với hash tự tính; hash chỉ hỗ trợ nhận diện bytes, không chứng minh nội dung đúng. Metadata dự kiến không chứng minh effective CLI/model.
- **Kiểm chấp nhận:** Output đúng task nhưng sai source revision phải được giữ riêng, không nhập vào tổng hợp hiện hành. Trường runtime không quan sát được ghi “chưa xác minh”; đính chính giữ liên kết tới bản cũ.

**CODEX-04 — Phản biện phải có disposition và giữ bất đồng**

- **Nguồn:** `skills/coordinator-intake/SKILL.md:45`; `skills/qc-independent-verification/references/resolution-loop.md:26–30`.
- **Tác động:** Ngăn tổng hợp làm mất ý kiến thiểu số hoặc biến đồng thuận AI thành approval.
- **Vị trí sửa:** Contract mới của CODEX-01; bổ sung yêu cầu đầu ra tại `skills/delivery-planning/SKILL.md:36`.
- **Nội dung:** Biên bản nối recommendation → phản biện → phản hồi → disposition: tiếp nhận, bác bỏ có lý do, hoãn hoặc chờ quyết định. Ghi phương án, rủi ro còn lại, người có quyền chốt; tổng hợp không tự ký thay họ.
- **Kiểm chấp nhận:** Phản biện chưa giải quyết phải xuất hiện trong phần quyết định chờ. Không có decision reference thì approval vẫn Pending, kể cả mọi reviewer đồng ý.

**CODEX-05 — Giới hạn vòng thảo luận riêng với vòng sửa**

- **Nguồn:** `skills/coordinator-intake/SKILL.md:41–43`; `skills/qc-independent-verification/references/resolution-loop.md:13–22`.
- **Tác động:** Tránh thảo luận vô hạn hoặc dùng hết ngưỡng sửa khi chưa triển khai.
- **Vị trí sửa:** Thêm trường tại `skills/coordinator-intake/references/project-policy.md:14`; chi tiết trong contract mới.
- **Nội dung:** Policy/task xác định ngân sách vòng, thời gian, điều kiện mở lại và escalation. Phân biệt vòng phân tích/phản biện với lượt sửa có retest. Hết ngân sách thì bàn giao bất đồng, owner và bước tiếp theo; không tự kết luận đạt.
- **Kiểm chấp nhận:** Vòng 2 lặp ý cũ không có evidence mới phải dẫn tới chốt hồ sơ hoặc escalation theo policy; không tăng counter sửa lỗi.

**CODEX-06 — Pilot và learning có phạm vi**

- **Nguồn:** `CONTRIBUTING.md:5–8`; `skills/delivery-planning/SKILL.md:32`; `AGENTS.md:9,12`.
- **Tác động:** Tránh nâng claim rollout từ kiểm cấu trúc.
- **Vị trí sửa:** Thêm checklist tình huống trong contract mới; cập nhật adaptation/version tương ứng ở `catalog.json`, ghi `CHANGELOG.md` khi thực sự sửa.
- **Kiểm chấp nhận:** Pilot tương lai phải gồm thiếu reviewer, lộ Vòng 1, evidence sai revision, giả approval và hết ngân sách; ghi actual/Not Run. Learning có owner, mốc đo; chưa quan sát thì chưa tuyên bố hiệu quả. Reference vận hành phải nằm trong package, không phụ thuộc sibling/docs.

**Ưu tiên và lựa chọn**

P0: CODEX-01–04; P1: CODEX-05–06. Ưu tiên mở rộng package đang sở hữu quy trình. Không bắt ba CLI cho mọi task; khác CLI không tự bảo đảm độc lập. Không đặt số vòng chung thay policy dự án.

**Thực tế cộng tác và giới hạn**

Lần này chỉ có một phản hồi Vai trò C; không đọc reviewer khác, không phản biện chéo, không dùng công cụ, ghi tệp, delegate hay liên hệ ai. SHA-256 chỉ được tiếp nhận như metadata cung cấp, chưa tự kiểm. Chưa thực hiện Vòng 2, tổng hợp liên vai trò, triển khai hay pilot; chưa có approval của Owner.
