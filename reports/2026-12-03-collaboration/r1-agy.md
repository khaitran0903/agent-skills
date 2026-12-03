**VÒNG 1 — ROLE A (Chủ trì quy trình & yêu cầu)**  
*Phạm vi: Đánh giá độc lập bản chụp được cung cấp cho nhiệm vụ `COLLAB-20261203` (chế độ chỉ đề xuất).*

---

### 1. Đánh giá hiện trạng và khoảng trống

Bộ tài liệu hiện tại (đặc biệt `skills/coordinator-intake/SKILL.md` và `skills/delivery-planning/SKILL.md`) đã đặt nền tảng tốt về phân tách 4 lớp kết quả (*Execution, Verification, Acceptance, Release*), tách nhãn vai trò CLI khỏi chữ ký con người, chống tự ý đổi baseline khi đang ở bản nháp, và tách kiểm chứng độc lập khỏi người thực thi (`skills/qc-independent-verification/references/resolution-loop.md`).

Tuy nhiên, đối chiếu với quy trình cộng tác lặp mà Owner yêu cầu (*khảo sát baseline → Vòng 1 phân tích độc lập → Vòng 2 phản biện chéo → tổng hợp biên bản & kế hoạch chờ duyệt → thực thi, kiểm chứng độc lập, làm lại, nghiệm thu, rút kinh nghiệm*), vẫn còn 5 khoảng trống trọng yếu:

1. **Sứ mệnh & ranh giới proposal-only:** Đã tách draft/estimate khỏi baseline (`skills/delivery-planning/SKILL.md` dòng 12, `docs/governance-adoption.md` dòng 13), nhưng chưa có trạng thái/chế độ điều phối tường minh cho phiên *chỉ thảo luận/đề xuất* so với phiên *thực thi có ủy quyền*.
2. **Chọn lọc quy trình (Workflow selection):** `skills/coordinator-intake/SKILL.md` (dòng 8, 35) tránh ép mọi việc vào khung feature/mockup, nhưng chưa có ma trận tiêu chí quyết định khi nào dùng luồng đơn giản, khi nào kích hoạt thảo luận 2 vòng đa vai trò.
3. **Vai trò & thẩm quyền trong cộng tác:** Đã cấm chọn bừa một CLI thắng khi bất đồng (`skills/coordinator-intake/SKILL.md` dòng 45), nhưng chưa định nghĩa vai trò *Facilitator/Synthesizer* (tổng hợp trung lập), quyền *Minority Dissent* (bảo lưu ý kiến khác biệt), và nghĩa vụ báo cáo trung thực về mức độ cộng tác thực tế vs suy giảm/đơn phiên.
4. **Cơ chế thảo luận 2 vòng:** Chưa có quy định chống neo bám ở Vòng 1 (cách ly đầu ra ngang hàng, cố định baseline snapshot có hash/revision), cấu trúc phản biện chéo ở Vòng 2, và điều kiện dừng/hội tụ trước khi trình Owner.
5. **Artifact đầu ra dùng chung:** Biên bản giải quyết bất đồng mới nằm rải rác ở nhánh sửa lỗi QC (`skills/qc-independent-verification/references/resolution-loop.md` dòng 22), chưa có mẫu hợp đồng chuẩn tự chứa cho *Biên bản tổng hợp*, *Kế hoạch chờ duyệt* và *Tường trình cộng tác thực tế*.

---

### 2. Đề xuất sửa đổi cụ thể

#### **AGY-01: Tách chế độ nhiệm vụ `proposal-only` khỏi `authorized-execution`**
- **Tham chiếu nguồn:** `skills/coordinator-intake/SKILL.md` (dòng 14–18, 24–37); `skills/coordinator-intake/references/ruflo-interface.md` (dòng 15–16, 25).
- **Tác động:** Ngăn agent/worker tự sửa mã nguồn, ghi file ngoài phạm vi hoặc coi kết luận thảo luận là lệnh triển khai khi chưa có phê duyệt của Owner.
- **Vị trí sửa đổi:** `skills/coordinator-intake/SKILL.md` (mục *Thiết lập và tiếp nhận*) và `skills/coordinator-intake/references/ruflo-interface.md` (bảng *Envelope input/output*, trường `Mục tiêu` và `Quyền`).
- **Kiểm tra nghiệm thu:** Bổ sung tình huống thử trung tính: yêu cầu đánh dấu `proposal-only` dù có đề xuất sửa file cụ thể vẫn bị chặn side-effect ghi/sửa repo mục tiêu và trả về trạng thái chờ duyệt từ Owner.

#### **AGY-02: Ma trận tiêu chí chọn quy trình (Workflow Selection)**
- **Tham chiếu nguồn:** `skills/coordinator-intake/SKILL.md` (dòng 8, 35); `skills/coordinator-intake/references/project-policy.md` (dòng 10–15).
- **Tác động:** Tránh cồng kềnh hóa các tác vụ báo cáo/sửa nhỏ, đồng thời kích hoạt đúng quy trình cộng tác 2 vòng cho thay đổi kiến trúc, đa miền hoặc có mâu thuẫn nguồn.
- **Vị trí sửa đổi:** `skills/coordinator-intake/SKILL.md` (bước 2 mục *Thiết lập và tiếp nhận*) và `skills/coordinator-intake/references/project-policy.md` (dòng *Phạm vi áp dụng* và *Gate*).
- **Kiểm tra nghiệm thu:** Đủ 2 ca thử đối nghịch: (a) tác vụ báo cáo đơn tuyến không bị ép qua thảo luận 2 vòng; (b) tác vụ xung đột hợp đồng liên miền kích hoạt luồng 2 vòng với đầy đủ lý do chọn.

#### **AGY-03: Định nghĩa vai trò cộng tác và nghĩa vụ minh bạch thực thi**
- **Tham chiếu nguồn:** `skills/coordinator-intake/SKILL.md` (dòng 16, 45, 58); `skills/coordinator-intake/references/ruflo-interface.md` (dòng 9, 23); `profiles/project-template.md` (dòng 10–12, 27).
- **Tác động:** Làm rõ ranh giới giữa *Role Reviewer* (phân tích chuyên môn), *Synthesizer* (tổng hợp không tự quyết thay Owner), và *Approver* (con người có thẩm quyền); bắt buộc khai báo trung thực khi không chạy đủ CLI độc lập.
- **Vị trí sửa đổi:** `skills/coordinator-intake/references/project-policy.md` (mục *Vai trò*, *Thẩm quyền*); `skills/coordinator-intake/references/ruflo-interface.md` (đoạn *Output*, dòng 23); `profiles/project-template.md` (bảng *Vai trò chuẩn/alias*).
- **Kiểm tra nghiệm thu:** Nếu chỉ chạy 1 CLI hoặc thiếu bằng chứng runtime của peer, báo cáo bắt buộc ghi "chưa xác minh cộng tác đa CLI" thay vì gắn nhãn hoàn thành đa vai trò; nhãn Lead CLI không qua được kiểm tra phê duyệt.

#### **AGY-04: Chuẩn hóa cơ chế thảo luận 2 vòng chống neo bám**
- **Tham chiếu nguồn:** `skills/coordinator-intake/SKILL.md` (dòng 43–45); `AGENTS.md` (dòng 9); `CONTRIBUTING.md` (mục 2).
- **Tác động:** Đảm bảo tính độc lập thực chất ở Vòng 1 (cùng một bản chụp baseline bất biến có revision/SHA-256, không đọc bài nhau) và phản biện có truy vết ở Vòng 2 (xác nhận đồng thuận, đối chất bất đồng, bảo lưu ý kiến thiểu số).
- **Vị trí sửa đổi:** Tạo reference tự chứa mới `skills/coordinator-intake/references/iterative-collaboration.md` và dẫn chiếu có điều kiện từ `skills/coordinator-intake/SKILL.md` (mục *Sai lệch và leo thang* / mục quy trình cộng tác).
- **Kiểm tra nghiệm thu:** Kiểm tra bằng fixture trung tính có 2 reviewer bất đồng: Vòng 1 không trích dẫn đầu ra chéo; Vòng 2 giữ nguyên cả 2 phương án kèm lập luận thay vì tự gộp thành "đồng thuận giả".

#### **AGY-05: Chuẩn hóa bộ artifact tổng hợp, phê duyệt và vòng sau duyệt**
- **Tham chiếu nguồn:** `skills/delivery-planning/SKILL.md` (dòng 20–36); `skills/qc-independent-verification/references/resolution-loop.md` (dòng 13–22, 34–40); `skills/qa-test-design/SKILL.md` (dòng 24–28).
- **Tác động:** Nối liền mượt mà pha thảo luận (*Minutes + Approval-ready Plan + Honest Collaboration Account*) sang pha *Execution → Independent Verification → Rework → Acceptance → Learning* mà không đổi chéo định nghĩa trạng thái.
- **Vị trí sửa đổi:** `skills/coordinator-intake/references/iterative-collaboration.md` (mục mẫu artifact), `skills/delivery-planning/SKILL.md` (mục *Đầu ra* và *Finding và cải tiến*), `skills/qc-independent-verification/references/resolution-loop.md` (liên kết mã quyết định kế hoạch đã duyệt).
- **Kiểm tra nghiệm thu:** Bản kế hoạch trình duyệt bắt buộc chứa: ID đề xuất, vị trí sửa, rủi ro, điểm bất đồng còn mở, tiêu chí nghiệm thu, người ký duyệt, và tường trình các bước thực tế đã/chưa diễn ra.

#### **AGY-06: Đóng gói tương thích, giữ tính tự chứa và lộ trình pilot cho ITS/PBC/UND**
- **Tham chiếu nguồn:** `AGENTS.md` (dòng 7–12); `catalog.json` (dòng 6–13, 41–49); `docs/governance-adoption.md` (dòng 9, 44–48); `docs/roadmap.md` (dòng 11–17).
- **Tác động:** Bảo toàn tính cài đặt độc lập của từng package khi nâng cấp, không kéo phụ thuộc `docs/` hay CLI cố định vào `skills/`, và buộc pilot trên fixture trung tính trước khi ITS/PBC/UND tiếp nhận.
- **Vị trí sửa đổi:** `catalog.json` (tăng minor version cho `coordinator-intake` và `delivery-planning`, cập nhật trường `adaptation`), `CHANGELOG.md`, `docs/governance-adoption.md` (bổ sung ca pilot cộng tác 2 vòng), và `profiles/project-template.md`.
- **Kiểm tra nghiệm thu:** Gói `coordinator-intake` cài riêng sang dự án trống không lỗi thiếu file ngoài package; kiểm tra `validate` đạt và không chứa tên CLI/model hay nghiệp vụ riêng ITS/PBC/UND.

---

### 3. Bất đồng tiềm ẩn và phương án thay thế

- **Tích hợp vào package hiện có vs Tách skill mới:** Phương án thay thế là tạo skill mới (ví dụ `iterative-collaboration`). Tuy nhiên theo `AGENTS.md` (dòng 9) và `CONTRIBUTING.md` (mục 2), không nên tách skill mới khi `coordinator-intake` và `delivery-planning` đã sở hữu điều phối/kế hoạch; đặt vào reference có điều kiện trong `coordinator-intake` giảm phân mảnh và tránh phụ thuộc chéo.
- **Cố định 2 vòng bắt buộc vs Chọn theo ngưỡng rủi ro:** Ép mọi tác vụ qua 2 vòng đa CLI gây chậm và tốn chi phí; chọn theo ma trận rủi ro/bất đồng (AGY-02) linh hoạt hơn cho ITS/PBC/UND.
- **Xử lý khi thiếu CLI độc lập:** Thay vì giả lập nhiều vai trò trong một phiên rồi báo cáo như đã đối chất thật, phương án bắt buộc là ghi rõ trạng thái đơn phiên/chưa xác minh ở phần tường trình.

---

### 4. Ưu tiên triển khai

1. **Ưu tiên cao (P0 — Chặn rủi ro quyền & sai quy trình):** `AGY-01` (ranh giới proposal-only), `AGY-03` (thẩm quyền & tính trung thực thực thi), `AGY-04` (cơ chế Vòng 1/Vòng 2).
2. **Ưu tiên trung bình (P1 — Chuẩn hóa bàn giao & chọn luồng):** `AGY-02` (tiêu chí chọn quy trình), `AGY-05` (mẫu artifact & nối vòng sau duyệt).
3. **Ưu tiên hoàn thiện (P2 — Đóng gói & tiếp nhận):** `AGY-06` (cập nhật `catalog.json`, `CHANGELOG.md`, tài liệu pilot).

---

### 5. Giới hạn của đánh giá Vòng 1

- Chỉ phân tích trên bản chụp tĩnh tại `reports/2026-12-03-collaboration/r1-agy-input.md`; chưa đọc nội dung đầy đủ của `CHANGELOG.md`, `skills/change-approval/SKILL.md`, hoặc cấu hình adapter/registry thực tế tại ITS/PBC/UND.
- Chưa đọc nhận định Vòng 1 của các reviewer khác (tuân thủ nguyên tắc cách ly).
- Chưa chạy công cụ kiểm tra (`tools/skills.py validate`, unittest) hay thử nghiệm runtime; kiểm tra cấu trúc văn bản không thay thế được pilot hành vi thực tế.

