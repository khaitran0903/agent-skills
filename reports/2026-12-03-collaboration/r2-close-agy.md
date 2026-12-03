### Phản hồi Vòng 2 (`COLLAB-20261203` — `agy`, Role A)

Chỉ đọc [reports/2026-12-03-collaboration/r2-close-agy-input.md](reports/2026-12-03-collaboration/r2-close-agy-input.md) ở chế độ `proposal-only`, không tool/ghi/ủy quyền. Đây là phiên suy giảm **2 CLI** (`agy`, `codex` qua caller handoff; OpenCode lỗi `401`, phiên native đã ngắt `interrupted:true`). Bản thảo là đề xuất chờ xem xét, **chưa phải policy thực thi** và **chưa có phê duyệt của Owner**.

#### 1. Phản hồi từng `CODEX-R2-*`
- **`CODEX-R2-01` — accept:** Đồng ý `proposal-only` được tạo báo cáo hợp lệ, chỉ chặn sửa baseline (lượt này cấm ghi). Draft giải quyết tại Mục 4.1, 5 (`E01`), 8.2 (`T08`).
- **`CODEX-R2-02` — accept:** Đồng ý chọn luồng và quyền duyệt theo task/policy, không lập gate chung. Draft giải quyết tại Mục 3 (nguyên tắc 2), 4.1, 4.2 (`P5`), 10 (mục 4).
- **`CODEX-R2-03` — accept:** Đồng ý mô tả độc lập theo chiều, tách metadata caller cấp khỏi tự quan sát, không gọi Vòng 2 là mù. Draft mới đáp ứng một phần: Mục 6 thiếu tách hash khai báo/tự kiểm, trạng thái hội đồng, thời điểm tiếp xúc và tài nguyên chung.
- **`CODEX-R2-04` — accept:** Đồng ý đóng phản biện hữu hạn theo ID/disposition, tách `discussion_round` khỏi `fix_retest_count` ([skills/qc-independent-verification/references/resolution-loop.md](skills/qc-independent-verification/references/resolution-loop.md)). Draft giải quyết tại Mục 3 (nguyên tắc 5), 4.3, 8.2 (`T09`).
- **`CODEX-R2-05` — accept:** Đồng ý protocol tự chứa ở [skills/coordinator-intake/references/iterative-collaboration.md](skills/coordinator-intake/references/iterative-collaboration.md), không phụ thuộc sibling/`docs/`, giữ binding ở `profiles/`, SemVer theo delta. Draft đáp ứng ở Mục 3, 5 nhưng Mục 5 còn version suy đoán.
- **`CODEX-R2-06` — accept:** Đồng ý pilot trung tính bác bỏ thành công giả, chạy lại đường đúng sau ca âm và ghi `actual`/`Not Run`. Draft giải quyết tại Mục 8.2 (`T01`–`T12` và lưu ý dưới bảng).

#### 2. Lỗi thực chất trong Draft và cách sửa
1. **Mục 1 (đoạn 2) & Mục 2 (cuối mục):** Liên kết `2026-12-03-bien-ban-phoi-hop.md`, `2026-12-03-collaboration/baseline.json` và `../skills/...` lệ thuộc vị trí thư mục. **Sửa:** Chuyển toàn bộ sang đường dẫn repository-relative.
2. **Mục 4.2 (`P2`) & Mục 6 (Bảng mẫu):** Chưa tách hash khai báo với tự kiểm; thiếu `trạng thái hội đồng` (`đủ`/`suy giảm`/`đơn phiên`), thời điểm tiếp xúc, tài nguyên chung và nguồn metadata. **Sửa:** Thêm các trường này vào Mục 6; cho phép `P2` dùng hash caller cấp kèm trạng thái `chưa tự kiểm` khi thiếu tool.
3. **Mục 5 (cuối mục):** Nêu `2.0.0` lên `2.1.0` dù snapshot không chứa [catalog.json](catalog.json). **Sửa:** Xóa cặp số này; xác định SemVer theo version hiện hành trong [catalog.json](catalog.json) và delta thực tế.
4. **Mục 8.1 (dòng 3) & Mục 10 (mục 2):** Mục 8.1 ghi *"phản hồi tác giả chưa thu ở đâu"* đã lỗi thời; Mục 10 xin duyệt `WP01–04` nhưng thiếu điều kiện cho `E06`. **Sửa:** Cập nhật Mục 8.1 đã thu phản hồi `agy`/`codex` (thiếu Role B); thêm điều kiện ở Mục 10 (2) chỉ sửa QA/QC khi delta chứng minh thiếu contract.

#### 3. Chốt 3 quyết định
- **Mặc định 2 vòng:** Giữ **task/policy-specific**, không thành luật chung; việc nhỏ dùng luồng gọn, còn số vòng/quorum do task hoặc [skills/coordinator-intake/references/project-policy.md](skills/coordinator-intake/references/project-policy.md) định.
- **Thay đổi QA/QC:** **Có điều kiện** — chỉ sửa `skills/qa-test-design/` hoặc `skills/qc-independent-verification/` khi review delta `WP01–02` chứng minh thiếu contract chưa được Coordinator/Planning phủ.
- **Universal approval gate:** **Không còn.** Gate chỉ áp theo task/policy với sửa baseline/triển khai; `proposal-only` xuất báo cáo hợp lệ không cần thêm gate.

#### 4. Giới hạn và khuyến nghị
- **Giới hạn:** Không tự kiểm repo, dùng hash caller tính, chưa chạy [tools/skills.py](tools/skills.py) (`validate`), unittest hay pilot `T01`–`T12`; cộng tác suy giảm `2/3` CLI.
- **Khuyến nghị:** Đóng Vòng 2, không mở Vòng 3; sửa 4 lỗi trên rồi trình Owner bản **Draft — Pending** kèm tường trình 2 CLI để quyết định Mục 10 (phạm vi `WP01–04` và khôi phục OpenCode ở `WP05`).

