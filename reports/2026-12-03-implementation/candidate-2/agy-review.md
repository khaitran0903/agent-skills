**Kết luận delta `candidate-2`:** **FND-01, FND-02 và FND-03 đều ĐÓNG (Closed)**. Không phát hiện hồi quy nghiêm trọng (`material regression`) trong phần delta.

### 1. Trạng thái từng finding

- **FND-01 — ĐÓNG:**
  - `skills/coordinator-intake/references/iterative-collaboration.md:27,103` và `skills/delivery-planning/references/plan-handoff.md:29,31` đã xử lý khe hở đóng bất đồng chặn chỉ bằng phản hồi tác giả.
  - **Không tự chứng nhận đóng tranh chấp:** Cả hai tệp khẳng định `Disposition không tự chứng minh điều kiện đóng` (`skills/coordinator-intake/references/iterative-collaboration.md:27`); khi còn tranh chấp về `approval bắt buộc`, `scope` hoặc `acceptance` hiện hành, `bác bỏ/hoãn/điều chỉnh` do tác giả đề xuất không đóng tranh chấp mà giữ câu hỏi chặn và WP/hành động phụ thuộc ở trạng thái chờ. Chỉ bỏ chặn khi `reviewer xác nhận evidence đáp ứng điều kiện` hoặc `resolver có thẩm quyền theo task/policy quyết định có căn cứ`. Kết hợp `skills/coordinator-intake/references/iterative-collaboration.md:11` và `skills/delivery-planning/references/plan-handoff.md:31` (`Nhãn do AI tự đặt không thay xác nhận`, `Tự kiểm khác QC độc lập`), tác giả hoặc AI không thể tự ký đóng tranh chấp hay thay xác nhận của người có quyền. `skills/coordinator-intake/references/iterative-collaboration.md:103` cũng đã bổ sung ca thử âm/dương cho kiểm tra disposition.
  - **Không tạo gate phê duyệt/veto phổ quát:** Cả `skills/coordinator-intake/references/iterative-collaboration.md:27,103` và `skills/delivery-planning/references/plan-handoff.md:29,31` nêu rõ nhãn `blocking` không tự tạo gate hay quyền veto mới ngoài policy, không biến mọi comment hay mẫu handoff thành gate duyệt phổ quát, không bắt tác vụ đã giao quyền triển khai xin lại quyền, và vẫn cho phép bàn giao báo cáo, draft, phần độc lập đúng scope.

- **FND-02 — ĐÓNG:**
  - Mẫu `plan-handoff/1` trong `skills/delivery-planning/references/plan-handoff.md:16,19` đã bổ sung: (1) dòng tùy chọn `Review/disposition (nếu có): comment@revision | nhận định | phản hồi | xử lý/lý do | WP/câu hỏi chờ` khớp đủ 5 trường tại `skills/delivery-planning/references/plan-handoff.md:27`; và (2) dòng `Execution/verification/acceptance/release đã có căn cứ; phần chưa chạy:`, tách bạch đủ 4 lớp trạng thái theo `skills/coordinator-intake/SKILL.md:32-41` và `skills/coordinator-intake/references/iterative-collaboration.md:92`.

- **FND-03 — ĐÓNG:**
  - Ví dụ dry-run `sync` của `README.md` (trích đoạn tại `reports/2026-12-03-implementation/candidate-2/agy-input.md:340-344`) cho `delivery-planning -> 2.1.0: +3 ~0 -0` đã thêm dòng `ADD references/plan-handoff.md` sau `ADD agents/openai.yaml`, khớp tổng `+3` và nhất quán với mục `ui-design-system -> 1.0.1: +3 ~0 -0` liền dưới (`reports/2026-12-03-implementation/candidate-2/agy-input.md:345-348`).

### 2. Hồi quy còn lại trong delta

- **Không có hồi quy nghiêm trọng nào** trong phần sửa của hai reference và `README.md`: luồng `Gọn`, phân tách quyền ghi artifact/báo cáo với quyền sửa target, và khả năng cài độc lập `delivery-planning` không phụ thuộc `coordinator-intake` (`skills/delivery-planning/references/plan-handoff.md:3,37,39`) đều được bảo toàn.
- *Lưu ý nhỏ không phải hồi quy:* `skills/delivery-planning/SKILL.md:40-48` và `skills/delivery-planning/references/plan-handoff.md:41-45` chưa nhân bản ca thử âm/dương riêng về disposition như `skills/coordinator-intake/references/iterative-collaboration.md:103`, dù quy tắc hành vi đã đầy đủ tại `skills/delivery-planning/references/plan-handoff.md:29,31`.

### 3. Giới hạn kiểm tra

- Chỉ đọc duy nhất `reports/2026-12-03-implementation/candidate-2/agy-input.md` theo phạm vi được cấp; không kiểm tra git diff, `catalog.json`, `CHANGELOG.md`, `tools/skills.py`, `tests/` hay các tệp báo cáo dẫn chiếu (dựa trên mô tả đầu vào rằng ngoài hai reference và dòng `README.md`, phần còn lại giữ nguyên từ `candidate-1`).
- Chưa chạy `python tools/skills.py validate`, `python -m unittest discover -s tests -v`, hay `python tools/skills.py sync` để đối chiếu output CLI thực tế với `README.md` (`Not Run`).
- Đây là rà soát kỹ thuật có giới hạn của AI trên văn bản quy trình, không phải nghiệm thu con người (`human acceptance`), kiểm chứng hành vi runtime agent hoặc phê duyệt rollout tại `ITS/PBC/UND`.

