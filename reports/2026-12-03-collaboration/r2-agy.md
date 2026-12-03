### 1. Tường trình cộng tác thực tế (Vòng 2)

Phiên Vòng 2 của **Role A (`agy`)** được thực hiện theo chế độ **chỉ đề xuất (`proposal-only`)**, chỉ đọc duy nhất snapshot `reports/2026-12-03-collaboration/r2-agy-input.md`, không chạy công cụ, không ghi tệp, không ủy quyền và không nhắn trực tiếp cho peer.

Theo thông báo vận hành, **Role B (OpenCode)** lỗi xác thực (`401 Invalid token`) và **không tạo bài đánh giá**; không thay thế hay tính thành reviewer hợp lệ. Đây là phiên **cộng tác suy giảm 2 CLI** (`agy` Role A và `codex` Role C phản hồi chéo qua caller handoff); tổng hợp kỹ thuật thuộc Coordinator, không tính là reviewer độc lập thứ 3. Chưa có phê duyệt của Owner.

---

### 2. Phản biện chéo Vòng 1 của `codex`

#### `AGY-R2-01` — Đối với `CODEX-01` (Khóa Vòng 1 và công khai mức độc lập)
- **Disposition:** `amend`
- **Căn cứ & lý do:** Đồng ý khóa đầu ra Vòng 1 theo ID/revision và phân biệt `đã tiếp xúc` với độc lập (`skills/coordinator-intake/references/project-policy.md:19`). Tuy nhiên, thực tế mất Role B cho thấy chuẩn hóa còn thiếu trạng thái **suy giảm hội đồng** và **giới hạn runtime dùng chung** (cùng snapshot, cùng caller handoff, thiếu quan sát runtime). Nếu không ghi rõ, bản tổng hợp dễ ngộ nhận 2 bài viết + 1 tổng hợp là "đủ 3 góc nhìn độc lập".
- **Câu chữ / Kiểm tra nghiệm thu đề xuất:** Bổ sung vào `skills/coordinator-intake/references/iterative-collaboration.md`: *"Mọi tường trình cộng tác phải khai báo: số vai trò dự kiến/thực đạt, trạng thái hội đồng (`đủ` | `suy giảm` | `đơn phiên`), mức tiếp xúc Vòng 1 (`độc lập` | `đã tiếp xúc`), và vai trò tổng hợp của Coordinator không được tính thành reviewer độc lập."* Kiểm tra: thiếu Role B do lỗi `401` bắt buộc ghi `suy giảm (2/3 vai trò)`.

#### `AGY-R2-02` — Đối với `CODEX-02` (Acceptance bác bỏ từng claim)
- **Disposition:** `amend`
- **Căn cứ & lý do:** Đồng ý tách acceptance của *đề xuất* khỏi *triển khai/runtime* và đòi bằng chứng bác bỏ được. Nhưng `CODEX-02` đề xuất sửa `skills/qa-test-design/SKILL.md:36` là dư thừa và gây phình phạm vi: `qa-test-design` sở hữu thiết kế test sản phẩm (`skills/qa-test-design/SKILL.md:8,40`), còn quy trình/đầu ra kế hoạch thuộc `coordinator-intake` và `delivery-planning` (`AGENTS.md:9`, `CONTRIBUTING.md:2`).
- **Câu chữ / Kiểm tra nghiệm thu đề xuất:** Không sửa `skills/qa-test-design/SKILL.md` cho hồ sơ thảo luận; giữ tiêu chí bác bỏ claim đề xuất tại `skills/delivery-planning/SKILL.md:34–36` và `skills/coordinator-intake/references/iterative-collaboration.md`: *"Đề xuất chưa pilot runtime chỉ đạt trạng thái hồ sơ đề xuất; cấm suy diễn là quy trình đã vận hành."*

#### `AGY-R2-03` — Đối với `CODEX-03` (Ràng buộc evidence và đính chính)
- **Disposition:** `amend`
- **Căn cứ & lý do:** `skills/coordinator-intake/references/ruflo-interface.md:23` đã quy định không quan sát được thì ghi `chưa xác minh`. Nếu bắt buộc mọi phiên tự tính/khớp SHA-256 mới được tổng hợp, phiên không cấp tool (như Vòng 1–2 hiện tại) sẽ bị tắc giả tạo.
- **Câu chữ / Kiểm tra nghiệm thu đề xuất:** Bổ sung phân biệt 2 trường metadata: `declared_hash` (bên cấp snapshot ghi) và `verified_hash` (`khớp` | `chưa tự kiểm` | `sai lệch`). Kiểm tra: artifact có `source_revision` khớp nhưng `verified_hash = chưa tự kiểm` vẫn được nạp vào Vòng 2 kèm ghi chú giới hạn; sai `source_revision` bị cách ly.

#### `AGY-R2-04` — Đối với `CODEX-04` (Disposition và giữ bất đồng)
- **Disposition:** `amend`
- **Căn cứ & lý do:** Đồng ý giữ ý kiến thiểu số và nối *recommendation → phản biện → disposition*. Tuy nhiên câu *"Không có decision reference thì approval vẫn Pending, kể cả mọi reviewer đồng ý"* dễ tạo **gate phê duyệt phổ quát (universal approval gate)** nếu áp nhầm lên việc giao nộp *báo cáo/đề xuất* không đụng baseline (`skills/coordinator-intake/SKILL.md:35`, `skills/coordinator-intake/references/project-policy.md:21`).
- **Câu chữ / Kiểm tra nghiệm thu đề xuất:** Sửa thành: *"Thiếu decision reference giữ phần **thực thi/thay đổi baseline** ở trạng thái `Pending Approval`, nhưng không chặn bàn giao chính **báo cáo/đề xuất** đã khóa Vòng 1–2 khi tác vụ chỉ yêu cầu phân tích."*

#### `AGY-R2-05` — Đối với `CODEX-05` và `CODEX-06` (Ngân sách vòng & pilot)
- **Disposition:** `agree`
- **Căn cứ & lý do:** Hai đề xuất này vá trực tiếp lỗ hổng ở `AGY-04`/`AGY-05`: `skills/qc-independent-verification/references/resolution-loop.md:13–22` chỉ đếm lượt sửa có retest sau khi có candidate, không được gộp với vòng thảo luận trước duyệt. Ca pilot âm trung tính cũng khớp `docs/governance-adoption.md:44–46`.
- **Kiểm tra nghiệm thu đề xuất:** Thêm trường `discussion_round_budget` (mặc định tối đa 2 vòng trừ khi policy khác) tách biệt hoàn toàn với `fix_retest_count`; pilot phải chạy đủ 5 ca âm của `CODEX-06` với `actual` và `Not Run`.

---

### 3. Tự rà soát và điều chỉnh đề xuất Vòng 1 (`AGY-01`–`AGY-06`)

1. **Sửa `AGY-01` (Sửa lỗi `proposal-only` cấm nhầm viết báo cáo):** Vòng 1 ghi chung "chặn side-effect ghi/sửa repo mục tiêu" dễ khiến cơ chế chặn luôn việc **ghi chính báo cáo đề xuất được Owner yêu cầu** (nếu tác vụ chỉ định report root hợp lệ). Điều chỉnh: tách rành mạch **(a) cấm sửa baseline** (`skills/`, `catalog.json`, code, registry, chạy launcher) với **(b) cho phép xuất artifact đề xuất** vào đường dẫn báo cáo hợp lệ khi caller cho phép (còn khi caller cấm mọi tool ghi như phiên này thì trả văn bản thuần).
2. **Thu gọn `AGY-02` & `AGY-04` (Chống overengineering):** Thay "Ma trận tiêu chí" bằng **quy tắc 2 mức tối giản**; không tạo bộ quy chuẩn rườm rà hay ép đồng thuận. Tiếp thu `CODEX-01`, `CODEX-04`, `CODEX-05` để gắn khóa Vòng 1, disposition Vòng 2 và tách bộ đếm.
3. **Thu gọn `AGY-05` & `AGY-06`:** Chỉ sửa `skills/coordinator-intake/` (thêm `references/iterative-collaboration.md`, cập nhật `SKILL.md`, `references/project-policy.md`, `references/ruflo-interface.md`) và `skills/delivery-planning/SKILL.md`; chưa sửa `qa-test-design` hay `resolution-loop.md` trừ một dòng liên kết `decision_id`.

---

### 4. Trả lời các câu hỏi điều phối (`Q1`–`Q7`)

- **Q1 (Chọn luồng nhẹ vs đầy đủ không dùng gate phổ quát):** Mặc định dùng **luồng nhẹ** (1 phân tích + 1 rà soát nếu policy yêu cầu) cho báo cáo đơn tuyến, sửa cục bộ không đổi contract. Chỉ bật **cộng tác 2 vòng** khi có >= 1 điều kiện: liên miền/nhiều package, mâu thuẫn nguồn/quyền, thay đổi contract/governance, hoặc policy/Owner chỉ định. Không áp CR, mockup hay approval gate lên báo cáo chỉ-đề-xuất.
- **Q2 (Ghi nhận tính độc lập, tiếp xúc và giới hạn runtime):** Bảng tường trình bắt buộc ghi 5 trường cho mỗi vai trò: `role`, `runtime_evidence` (`verified` | `chưa xác minh`), `r1_exposure` (`độc lập` | `đã tiếp xúc`), `panel_state` (`đủ` | `suy giảm: lý do`), và `shared_limits` (chung snapshot, chung caller handoff, không có tool).
- **Q3 (Đóng phản biện không bỏ phiếu đa số, không Vòng 3 vô hạn):** Dùng **ngân sách 2 vòng cứng** (trừ khi policy dự án đặt khác). Vòng 2 bắt buộc gắn `disposition` (`agree`/`amend`/`reject`/`defer`). Hết Vòng 2 mà còn bất đồng không có evidence mới → đóng phiên bằng **Hồ sơ bất đồng có giới hạn**: phương án đối lập, rủi ro, ý kiến thiểu số, khuyến nghị Coordinator và **đích danh Approver** chốt; tuyệt đối không lấy đa số CLI hay tự mở Vòng 3.
- **Q4 (Phân phối giao thức & mẫu mà vẫn tự chứa):** Đặt toàn bộ contract thảo luận 2 vòng và mẫu *Biên bản + Tường trình* vào một tệp duy nhất `skills/coordinator-intake/references/iterative-collaboration.md`; đặt yêu cầu trường đầu ra kế hoạch chờ duyệt trong `skills/delivery-planning/SKILL.md`. Không tham chiếu chéo `docs/` hay sibling package khi cài lẻ; cấu hình CLI/adapter giữ ở `profiles/`.
- **Q5 (Tách vòng thảo luận khỏi vòng sửa/retest):** Định nghĩa 2 biến đếm độc lập trong ledger: `discussion_round` (chỉ đếm lượt phân tích/phản biện trước duyệt) và `fix_retest_round` (chỉ đếm lượt sửa + retest sau khi có candidate và QC verdict `Failed`). `Not Run` và thảo luận không tăng `fix_retest_round`.
- **Q6 (Pilot trung tính tối thiểu bác bỏ tuyên bố thành công giả):** Dùng dữ liệu trung tính (không chứa nghiệp vụ ITS/PBC/UND) với 5 ca âm: (1) thiếu/lỗi 1 CLI (`401`) → bắt buộc ghi `suy giảm`; (2) lộ bài Vòng 1 → bắt buộc gắn `đã tiếp xúc`; (3) sai `source_revision` → bị loại khỏi tổng hợp; (4) đồng thuận 100% AI nhưng thiếu human decision → thực thi giữ `Pending` nhưng vẫn xuất được báo cáo `proposal-only`; (5) hết ngân sách Vòng 2 → đóng có danh sách bất đồng, `fix_retest_round = 0`.
- **Q7 (Có làm multi-CLI launcher tự động lúc này không?):** **Không thuộc phạm vi hiện tại.** `AGENTS.md:7,10` và `skills/coordinator-intake/references/ruflo-interface.md:3` giữ launcher ở dự án sử dụng; sự cố `OpenCode 401` chứng minh cần ổn định contract bàn giao và pilot thủ công/caller-handoff trước khi viết tự động hóa.

---

### 5. Điểm chưa chốt & đề xuất đóng có giới hạn

**Ba lựa chọn còn mở cần Owner chốt (không tự quyết trong đề xuất):**
1. **Phạm vi sửa package đợt 1:** Chỉ cập nhật `coordinator-intake` + `delivery-planning` (khuyến nghị của `agy`, giảm bề mặt vỡ tương thích) hay mở thêm `qa-test-design` như `CODEX-02`?
2. **Ngưỡng vòng thảo luận mặc định:** Đặt `2 vòng` mặc định có thể điều chỉnh qua `project-policy.md`, hay bắt buộc mỗi dự án tự khai báo mới được chạy? (Khuyến nghị: mặc định `2 vòng` ở mức đề xuất, dự án được quyền ghi đè).
3. **Xử lý phiên suy giảm 2 CLI hiện tại:** Cho phép tổng hợp ngay từ bài của `agy` + `codex` (ghi nhận thiếu Role B) để làm đầu vào sửa file, hay bắt buộc chạy bổ sung một reviewer kỹ thuật trước khi bước vào pha thực thi? (Khuyến nghị: đủ dữ liệu để trình Owner phê duyệt kế hoạch; chỉ bổ sung rà soát kỹ thuật nếu bước thực thi chạm code/adapter phức tạp).

**Đề xuất đóng Vòng 2:** Khóa bộ đề xuất đã điều chỉnh (`AGY-01`–`06` hợp nhất với `CODEX-01`–`06` theo các sửa đổi `AGY-R2-01`–`05`), bàn giao cho **Coordinator** lập *Biên bản tổng hợp + Kế hoạch chờ duyệt*, trình **Owner** quyết định 3 điểm mở trên trước khi cho phép bất kỳ chỉnh sửa nào vào `skills/`, `catalog.json` và `CHANGELOG.md`.

