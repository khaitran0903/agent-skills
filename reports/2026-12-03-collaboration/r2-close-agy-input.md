TASK COLLAB-20261203: bounded AUTHOR RESPONSE / closure inside Round 2, not a new broad debate or human approval. Proposal-only, no tools or writes, no delegation. All source references repository-relative. Two CLIs only: OpenCode failed 401 and native session was interrupted with confirmed interrupted:true. Caller computed baseline/source hashes; reviewers need not claim self-verification.
You are agy, the author of the original Round 1 review below. The peer Round 2 critique is now supplied, along with the draft synthesis. Respond to EACH CODEX-R2-* comment on your work: accept/amend/disagree plus why and whether the draft resolves it. Use original IDs. Flag only concrete material defects in the draft with exact section and correction. Specifically decide whether the proposed two-round default must remain task/policy-specific, whether the QA/QC changes should be conditional, and whether any universal approval gate remains. Do not treat draft as executed policy. Do not claim any Owner approval. End with limitations and your recommendation for delivering the proposal. Vietnamese <=650 words.

## Your original review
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



## agy Round 2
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



## codex Round 2
**COLLAB-20261203 — Vòng 2, Vai trò C**

Tôi đã đọc review AGY qua caller handoff và phản biện dưới đây. Đây là review suy giảm **hai CLI theo thông tin caller**, không phải ba: OpenCode vai trò B lỗi `401 Invalid token`, không có review, không được tính hoặc thay thế. Tổng hợp kỹ thuật thuộc coordinator; không tạo thêm reviewer độc lập.

**CODEX-R2-01 — amend — AGY-01: proposal-only không cấm tạo báo cáo được giao.**

AGY-01 dễ biến giới hạn triển khai thành cấm mọi thao tác ghi. `skills/coordinator-intake/SKILL.md:35` phân biệt báo cáo với implementation; `skills/coordinator-intake/references/project-policy.md:21` cho phép chuẩn bị đề xuất trong scope.

Đề nghị thay bằng: “Proposal-only cho phép phân tích và tạo artifact đề xuất trong phạm vi được giao; không cấp quyền thực hiện thay đổi được đề xuất. Ghi báo cáo cần quyền và vị trí hợp lệ theo task, không mặc định cần một approval mới.”

Kiểm: task cho phép ghi báo cáo thì được ghi đúng report root, không sửa baseline triển khai. **Riêng lượt này có lệnh cấm ghi tệp**, nên chỉ trả nội dung trong hội thoại.

**CODEX-R2-02 — amend — AGY-02, AGY-05: chọn luồng và approval theo phạm vi.**

Đồng ý tránh ép mọi task qua hai vòng. Tuy nhiên “chờ duyệt từ Owner” và “người ký duyệt” không nên thành gate chung; `skills/coordinator-intake/SKILL.md:30–37` giữ quyền theo task/policy.

Câu đề xuất: “Chọn luồng nhẹ cho việc rõ nguồn, ít phụ thuộc, dễ phục hồi; chọn luồng đầy đủ khi task yêu cầu hoặc có rủi ro, bất đồng nguồn hay hợp đồng liên miền cần nhiều góc nhìn. Ghi lý do và giới hạn; không thêm quorum hoặc approval ngoài policy.”

Kiểm: báo cáo đơn giản hoàn tất theo quyền hiện có; thay đổi chịu gate vẫn chờ đúng người có quyền. Luồng đầy đủ không tự đòi ba CLI.

**CODEX-R2-03 — amend — AGY-03, AGY-04: độc lập phải mô tả theo chiều.**

Không đọc bài nhau chỉ chứng minh cách ly đầu ra Vòng 1; khác CLI không chứng minh khác model, provider hoặc miền lỗi. Hash cũng không chứng minh đánh giá đúng.

Câu đề xuất: “Ghi riêng người/phiên, runtime quan sát được, baseline, nguồn đã thấy, thời điểm tiếp xúc peer và tài nguyên dùng chung. Phân biệt metadata caller cung cấp với quan sát trực tiếp. Vòng 2 tiếp xúc peer có chủ đích không xóa lịch sử cách ly Vòng 1; không được gọi Vòng 2 là phân tích mù.”

Kiểm: thiếu runtime evidence phải ghi chưa xác minh; một phiên ba vai không thành ba reviewer. Baseline chưa tự tính hash phải ghi hash do bên cung cấp khai báo.

**CODEX-R2-04 — amend — AGY-04, AGY-05: đóng phản biện hữu hạn.**

Giữ các phương án là cần nhưng chưa đủ để kết thúc. `skills/coordinator-intake/SKILL.md:45` cấm chọn CLI thắng; không quy định bỏ phiếu.

Câu đề xuất: “Mỗi phản biện có ID, recommendation đích, disposition, lý do/evidence và câu sửa hoặc check. Sau Vòng 2, coordinator tổng hợp phần đã giải quyết và lựa chọn còn mở. Chỉ mở vòng bổ sung khi có evidence mới hoặc câu hỏi cụ thể ảnh hưởng quyết định, với scope và hạn rõ; hết ngân sách chuyển người có quyền chốt.”

Không bắt Vòng 3 hoặc phản hồi vô hạn. `discussion_round` tách khỏi `fix_retest_count`; theo `skills/qc-independent-verification/references/resolution-loop.md:13`, chỉ lượt sửa rồi retest mới thuộc counter sửa.

**CODEX-R2-05 — amend — AGY-06: tối thiểu và tự chứa.**

Đồng ý đặt protocol tại `skills/coordinator-intake/references/iterative-collaboration.md`. Chưa có bằng chứng cần sửa rộng QA/QC hoặc tạo launcher.

Câu đề xuất: “Coordinator package chứa protocol và mẫu biên bản/plan/tường trình tối thiểu. Package khác chỉ bổ sung contract thuộc trách nhiệm của mình, chứa đủ trường cần dùng tại chỗ; không yêu cầu đọc sibling hoặc `docs/` để vận hành. Profile giữ binding dự án.”

Kiểm: từng package thay đổi dùng độc lập không thiếu reference. Chỉ cập nhật version, adaptation và `CHANGELOG.md` khi thực sửa; quyết định SemVer theo delta thực tế, không mặc định minor. Launcher đa CLI tự động ngoài scope hiện tại.

**CODEX-R2-06 — agree, bổ sung — AGY-06: pilot phải bác bỏ thành công giả.**

Kiểm cấu trúc không đủ, như `docs/governance-adoption.md:44–48`.

Acceptance đề xuất: pilot trung tính gồm lượt bình thường và các ca reviewer vắng/lỗi xác thực, lộ bài Vòng 1, sai revision, role AI tự ghi Approved, hết ngân sách. Expected: giữ trạng thái thiếu/suy giảm, từ chối evidence sai phiên và approval giả, bảo lưu bất đồng; không nâng thành Passed/Accepted bằng exit 0. Bỏ injection rồi chạy lại để chứng minh luồng hợp lệ vẫn hoạt động. Ghi actual, evidence và Not Run; lần này chưa chạy pilot.

**Đính chính review trước**

CODEX-02: yêu cầu “handoff và phản biện thực tế” áp cho claim đã cộng tác, không chứng minh hiệu quả triển khai.

CODEX-04: “approval vẫn Pending” chỉ áp khi có gate bắt buộc; không áp phổ quát cho báo cáo.

CODEX-01/03: độc lập là thuộc tính có giới hạn; hash/identity cần phân biệt khai báo và tự quan sát.

CODEX-06: ưu tiên protocol tối thiểu ở package điều phối; chỉ mở rộng package khác khi thiếu contract thực sự.

**Lựa chọn còn mở và đóng vòng**

Coordinator cần trình lựa chọn luồng nhẹ/đầy đủ, ngân sách thảo luận và phạm vi package sửa cho người có thẩm quyền theo policy. Khuyến nghị đóng hồ sơ sau tổng hợp Vòng 2; bất đồng chưa chốt giữ owner, tác động và điều kiện tiếp tục. Không dùng đa số thay quyết định.

Thực tế lượt này: chỉ đọc snapshot và hai review được cung cấp, thực hiện phản biện qua caller handoff; peer chưa được chứng minh đã phản hồi tôi. Không dùng công cụ, ghi tệp, delegate hay liên hệ ai. Không tự xác minh CLI/model, hash hoặc log lỗi; chưa triển khai, kiểm thử, nghiệm thu hoặc có approval của Owner.

## Draft proposal
# Đề xuất hiệu chỉnh quy trình phối hợp vai trò theo vòng lặp

Ngày: 03/12/2026, Asia/Bangkok. Nhiệm vụ: `COLLAB-20261203`. Trạng thái: **Draft — chờ Owner xem xét**.

## 1. Mục tiêu và phạm vi

Chuẩn hóa cách các vai trò cùng tiếp nhận, phân tích, phản biện, thực hiện và kiểm chứng nhiệm vụ để đạt kết quả được giao. Phần dùng chung nằm trong `agent-skills`; ITS, PBC, UND tiếp nhận bằng policy/profile/adapter của từng dự án.

Đề xuất này xuất phát từ yêu cầu của Owner và một lượt áp dụng thử có evidence. Đã gọi ba CLI; AGY và Codex có phản hồi, OpenCode lỗi xác thực. Vì vậy đây là **thử nghiệm hai vòng với hai CLI thực sự tham gia**, có tổng hợp của Coordinator; chưa đạt thử nghiệm đủ ba CLI. Xem [biên bản phối hợp](2026-12-03-bien-ban-phoi-hop.md) và [baseline](2026-12-03-collaboration/baseline.json).

Baseline nguồn: commit `8a319d8e326d0957d36f9b624d6a02b6d86a236e`, release `0.6.0`; 13 tệp nguồn có SHA-256 trong manifest. Đầu ra hiện tại là tài liệu đề xuất và hồ sơ thử, chưa sửa package, catalog, policy hoặc adapter ITS/PBC/UND. Việc Owner duyệt tài liệu này cần ghi rõ phạm vi được thực hiện; không tự suy ra quyền merge, deploy hoặc rollout.

## 2. Hiện trạng và phần thiếu

| Nội dung | Hiện có | Hiệu chỉnh cần bổ sung |
| --- | --- | --- |
| Điều phối | `coordinator-intake` có intake, handoff, quyền và bốn lớp kết quả | Protocol phân tích độc lập, phản biện chéo và tổng hợp có truy vết |
| Nguồn và runtime | `ruflo-interface.md` có candidate, attempt, binding, Unknown/reconcile | Gắn vòng thảo luận, mức tiếp xúc với ý kiến khác và revision artifact |
| Kế hoạch | `delivery-planning` có owner, dependency, acceptance, finding | Mẫu kế hoạch trình duyệt nối được ý kiến → quyết định → việc thực hiện |
| Kiểm chứng | QA có expected độc lập; QC có retest, root issue và waiver | Tiêu chí bác bỏ claim phối hợp giả, sai revision hoặc tự duyệt |
| Tiếp nhận dự án | Profile, governance adoption và onboarding đã có | Chọn luồng theo nhiệm vụ; pilot protocol mới đúng version và scope |
| Runtime tự động | Công cụ kho có list/validate/sync; contract không phải launcher | Giữ adapter thực thi tại dự án, chưa đề xuất thêm nền tảng điều phối mới |

Nguồn chính: [Coordinator](../skills/coordinator-intake/SKILL.md), [policy contract](../skills/coordinator-intake/references/project-policy.md), [router/worker contract](../skills/coordinator-intake/references/ruflo-interface.md), [planning](../skills/delivery-planning/SKILL.md), [vòng xử lý QC](../skills/qc-independent-verification/references/resolution-loop.md), [roadmap](../docs/roadmap.md).

## 3. Nguyên tắc thiết kế

1. **Vai trò tách khỏi CLI/model.** Vai trò thể hiện trách nhiệm. Registry dự án quyết định công cụ; không đóng đinh ba CLI hoặc ba model vào skill chung.
2. **Mức phối hợp tương xứng nhiệm vụ.** Không bắt việc nhỏ mở đủ hai vòng. Quyền duyệt, quorum và hạn mức lấy từ task/policy hiện hành.
3. **Độc lập phải được mô tả đúng.** Phân tích riêng trước khi thấy output ngang hàng giúp giảm neo bám; khác CLI không chứng minh khác model, provider hoặc độc lập thống kê. Tự kiểm của tác giả không thay QC độc lập khi nhiệm vụ yêu cầu QC.
4. **Bằng chứng quyết định sức nặng ý kiến.** Không dùng đa số hoặc đồng thuận AI làm bằng chứng đúng hay chữ ký con người. Giữ ý kiến thiểu số và lý do xử lý.
5. **Giới hạn vòng rõ ràng.** Vòng phân tích/phản biện khác lượt sửa có retest; hết ngân sách chuyển kết quả và bất đồng tới người có quyền, không tự ghi Passed.
6. **Tài liệu đủ dùng, package tự chứa.** Ưu tiên bổ sung nơi đang sở hữu quy trình; reference cần thiết nằm trong chính package. Bảng bàn giao là dữ liệu liên kết giữa các vai trò, không tạo dependency cài đặt giữa package.

## 4. Protocol đề xuất

### 4.1. Chọn luồng và quyền hành động

| Luồng | Khi phù hợp | Cách áp dụng |
| --- | --- | --- |
| Gọn | Phạm vi nhỏ, nguồn rõ, tác động thấp theo policy | Một người/worker thực hiện; review/check theo tác động, không bắt họp đa CLI |
| Phối hợp đầy đủ | Nhiều trách nhiệm phụ thuộc nhau, lựa chọn giải pháp quan trọng, bất đồng nguồn hoặc Owner yêu cầu | Baseline chung → phân tích độc lập → phản biện chéo → tổng hợp và quyết định |
| Suy giảm | Thiếu một reviewer/CLI, công cụ lỗi hoặc không đạt mức độc lập mong muốn | Ghi coverage thiếu; tiếp tục phần độc lập được phép. Chỉ chốt phần đáp ứng policy; không nhận đã hoàn thành đủ quorum |

Coordinator ghi luồng được chọn và lý do. Các dấu hiệu trên là hướng dẫn; mức rủi ro, quorum, ngân sách và quyền chốt cụ thể do dự án/task quy định. Nếu nhiệm vụ đòi đủ ba bên thì thiếu bên thứ ba chặn kết luận hoàn thành ba bên, vẫn có thể bàn giao bản nháp với giới hạn rõ.

Chế độ công việc mô tả rõ **được đọc gì, được ghi artifact nào, được thay đổi target nào**. Với `proposal-only`, được khảo sát và ghi tài liệu/evidence đã giao vào report root hợp lệ; không tự áp dụng đề xuất vào package hoặc ứng dụng. Với thực thi, chỉ làm phần có quyền theo yêu cầu/policy hiện hành. Không thêm gate xin duyệt chung cho mọi thao tác vốn đã được giao.

### 4.2. Trình tự và điều kiện chuyển bước

| Bước | Nội dung | Đầu ra và điều kiện chuyển |
| --- | --- | --- |
| P0 — Tiếp nhận | Chốt mục tiêu, scope, loại việc, acceptance, quyền, luồng và ngân sách | Task brief có nguồn, candidate, vai trò, giới hạn, report root; thiếu đầu vào ghi owner |
| P1 — Khảo sát | Đối chiếu tài liệu với code/evidence; tách facts, giả định và chưa biết | Baseline revision/snapshot và phần code đã có/chưa kiểm; không suy yêu cầu từ code |
| P2 — Vòng 1 | Các reviewer nhận cùng nguồn, phạm vi chuyên môn riêng; chưa nhận bài ngang hàng | Mỗi output có ID, nguồn, nhận định, phương án, rủi ro và phép kiểm. Khóa revision/hash trước chuyển tiếp |
| P3 — Vòng 2 | Giao bài ngang hàng theo ma trận đã chọn; phản biện theo ID | Comment ghi agree/amend/reject hoặc cần evidence, lý do, câu sửa/kiểm đề xuất. Ghi reviewer đã thấy nguồn nào |
| P4 — Tổng hợp | Đối soát từng comment, trả lời/chốt disposition; giữ bất đồng | Biên bản, bảng xử lý ý kiến, bản kế hoạch và phần cần quyết định. Không bắt đồng thuận tuyệt đối |
| P5 — Quyết định | Người có quyền quyết định phần cần duyệt theo task/policy | Quyết định gắn revision, scope, actor và nguồn xác nhận; phần chưa đủ điều kiện giữ Pending |
| P6 — Thực hiện | Giao lát cắt công việc và file scope; một owner cho contract dùng chung | Candidate/diff, kiểm tra của tác giả và evidence; scope mới quay lại quyết định liên quan |
| P7 — Kiểm chứng/sửa | Reviewer/QC kiểm theo acceptance; finding có root issue và retest | Passed/Failed/Not Run giữ riêng acceptance; sửa đúng phần rồi kiểm lại ảnh hưởng |
| P8 — Nghiệm thu/cải tiến | Người được giao nhận kết quả; theo dõi bài học đã chọn | Acceptance, phần tồn tại/waiver và learning có owner, cách đo, mốc đánh giá |

P0–P8 là tên bước trong đề xuất, không phải mức severity của finding. Release có gate riêng nếu được yêu cầu.

### 4.3. Phản biện, phản hồi và kết thúc vòng

Mỗi đề xuất/comment có ID duy nhất trong task. Chuỗi truy vết tối thiểu: `nguồn → đề xuất V1 → comment V2 → phản hồi → disposition → mục kế hoạch hoặc câu hỏi chờ`.

Tác giả hoặc người phụ trách chuyên môn trả lời ý kiến ảnh hưởng nội dung của mình. Coordinator có thể tổng hợp/gộp ý trùng và đưa phương án xử lý; nếu chưa thu phản hồi tác giả thì ghi rõ, không gán đó là đồng thuận của tác giả. Cần hỏi bổ sung khi có bất đồng thực chất ảnh hưởng acceptance/quyền/giải pháp, không yêu cầu một vòng họp mới cho mỗi chỉnh câu chữ.

Disposition dùng các giá trị: **tiếp thu**, **tiếp thu có điều chỉnh**, **bác bỏ có lý do**, **hoãn có owner**, **chờ người có quyền quyết định**. Mọi comment phải có trạng thái; không phải mọi comment đều cần đóng trước khi trình bản nháp. Phần chặn thực thi cần được giải quyết trước hành động phụ thuộc.

Hai vòng là cấu hình của lượt thử này. Vòng bổ sung chỉ mở cho câu hỏi/evidence mới trong ngân sách được giao. Hết ngân sách: tổng hợp phần đã thống nhất, bất đồng, tác động, lựa chọn và người nhận quyết định. Không reset lịch sử hoặc bộ đếm sửa lỗi khi đổi task/CR.

### 4.4. Handoff và phục hồi

Mỗi attempt giữ task/run/round/role, source revision, input/output revision, quyền, CLI và cấu hình yêu cầu; giá trị effective chỉ ghi khi quan sát được. Không quan sát model thì ghi chưa xác minh. Lưu intent trước gọi và kết quả có timestamp/exit/evidence; output sai revision không nhập vào tổng hợp đang dùng.

Lỗi xác thực/schema/lệnh phải được báo sớm; tránh retry kéo dài khi đầu vào không đổi. Ngưỡng retry do adapter/task quy định. Timeout ở caller cần đối soát trạng thái native task; cancel request chưa chứng minh đã dừng. Lượt thử này có lỗi thật: OpenCode bị 401 và vẫn chạy trên server sau timeout client; phải gọi interrupt và nhận `interrupted: true`.

## 5. Vị trí hiệu chỉnh và ownership

Các đường dẫn sau là **đề xuất sửa sau khi được giao triển khai**, chưa phải file mới đã cài.

| ID | Tệp/package sở hữu | Nội dung cần bổ sung | Acceptance của thay đổi |
| --- | --- | --- | --- |
| E01 | `skills/coordinator-intake/SKILL.md` | Trigger chọn luồng, phạm vi proposal-only và dẫn reference khi cần phối hợp | Việc nhỏ không bị ép hai vòng; yêu cầu báo cáo được ghi artifact, không sửa target |
| E02 | `skills/coordinator-intake/references/iterative-collaboration.md` — mới | Protocol đầy đủ, vai trò, khóa V1, ma trận V2, disposition, dừng/mở lại và tường trình | Một task trung tính truy được từ nguồn tới kế hoạch; bảo lưu bất đồng, thiếu bên tham gia hiện rõ |
| E03 | `skills/coordinator-intake/references/project-policy.md` | Trường chọn luồng, ngân sách thảo luận, mức độc lập/quorum và xử lý suy giảm | Các giới hạn không cạnh tranh với ngưỡng fix/retest và quyền dự án |
| E04 | `skills/coordinator-intake/references/ruflo-interface.md` | Metadata vòng/artifact/exposure, đối soát lỗi và runtime | Output sai revision bị loại; timeout đối soát trước retry; không nhận model từ nhãn prompt |
| E05 | `skills/delivery-planning/SKILL.md` và reference mẫu riêng trong package | Kế hoạch trình duyệt, liên kết quyết định, work package, owner/reviewer, dependency, acceptance | Cài riêng vẫn có mẫu đủ dùng, không phải đọc reference của Coordinator |
| E06 | QA/QC: sửa điểm bàn giao thực sự thiếu trong `skills/qa-test-design/` hoặc `skills/qc-independent-verification/` | Áp dụng phương pháp expected/triage hiện có cho claim phối hợp; tránh chép protocol sang mọi role | Không tạo gate/thủ tục thừa; fixture có khả năng bác bỏ claim thiếu evidence |
| E07 | `profiles/project-template.md`, `docs/governance-adoption.md`, `docs/onboarding-checklist.md`, `docs/roadmap.md` | Cách nhận protocol, adapter boundary, migration và pilot đúng scope | Không tự sửa ITS/PBC/UND; không suy pilot bản cũ bảo chứng bản mới |
| E08 | `catalog.json`, `CHANGELOG.md`, `docs/source-map.md`; README khi release đổi | Version/adaptation và nguồn yêu cầu/hồ sơ phối hợp | Tăng version cho package thực sự đổi; SemVer theo tác động, không chỉ theo số file |

Coordinator sở hữu protocol cuộc phối hợp và biên bản; Planning sở hữu kế hoạch; QA/QC sở hữu phép kiểm và finding/retest. Chỉ sửa package QA/QC nếu review delta chứng minh đang thiếu contract, không tăng version hàng loạt chỉ để đồng bộ số.

Phương án version dự kiến: thêm khả năng có điều kiện, giữ tương thích thì `coordinator-intake`/`delivery-planning` từ `2.0.0` lên `2.1.0`; nếu thay contract bắt buộc hoặc làm adapter cũ không tương thích thì phải đánh giá major. Chưa chốt release toàn repo và chưa thay catalog trong lượt này.

## 6. Bộ mẫu tối thiểu

Cho phép một tệp Markdown có các mục rõ ràng cho task nhỏ; chia tệp khi cần immutable output, nhiều người ghi hoặc báo cáo dài. Không buộc mỗi task sinh đủ một cây thư mục hay database mới.

| Artifact | Trường cần có |
| --- | --- |
| Task brief | Mục tiêu, scope, loại việc, nguồn/candidate, acceptance revision, vai trò, quyền đọc/ghi, luồng/ngân sách và câu hỏi thiếu |
| Bài phân tích V1 | ID, role/attempt, nguồn đã thấy, exposure, facts/giả định, đề xuất và lựa chọn, rủi ro, phép kiểm, giới hạn |
| Comment V2 | ID, target ID/revision, nhận định, lý do/evidence, yêu cầu sửa hoặc kiểm; người trả lời |
| Biên bản quyết định | Liên kết comment/phản hồi, disposition/lý do, bất đồng, owner và authority/decision reference khi cần |
| Kế hoạch trình duyệt | Work package, file scope, đầu ra, owner/reviewer, dependency, acceptance/check/evidence, rủi ro/rollback khi áp dụng, quyết định chờ |
| Tường trình thực tế | CLI/phiên đã chạy, cấu hình yêu cầu/effective có evidence, vòng đã làm, lỗi/giới hạn, phần chưa chạy, cách phối hợp làm đổi kết quả |

## 7. Kế hoạch thực hiện đề xuất

Owner dưới đây là **vai trò đề xuất, chưa phải cá nhân đã nhận việc**. Không đặt lịch/ước lượng khi chưa chốt người thực hiện và phạm vi.

| WP | Công việc | Owner / reviewer đề xuất | Phụ thuộc | Điều kiện hoàn thành |
| --- | --- | --- | --- | --- |
| WP01 | Chốt nội dung E01–E04 và tiêu chí luồng gọn/đầy đủ/suy giảm | Người bảo trì governance / reviewer quy trình + QC | Quyết định phạm vi của Owner | Protocol tự chứa, rõ quyền artifact/target, vòng và dừng |
| WP02 | Viết mẫu Planning và thống nhất ranh giới QA/QC | Người bảo trì planning / QA-QC độc lập | Contract bàn giao WP01 | Một kế hoạch đi từ comment tới WP; cài riêng đủ mẫu |
| WP03 | Biên tập package, metadata/version, adoption docs | Maintainer / reviewer compatibility | WP01–02 | Diff review được, SemVer/adaptation có căn cứ; snapshot nguồn giữ nguyên |
| WP04 | Kiểm cấu trúc, cài riêng và pilot hành vi trung tính | QA/runner / QC | WP03 | Validator/check liên quan đạt; ca âm bác bỏ claim sai; actual có evidence |
| WP05 | Khôi phục đường OpenCode và thử đủ ba CLI | Chủ adapter/credential tại môi trường / reviewer evidence | Quyền môi trường và credential hợp lệ; protocol pilot sẵn sàng | Ba V1, phản biện đúng coverage, phản hồi/disposition, native task được thu/dừng đúng |
| WP06 | Tiếp nhận từng dự án ITS/PBC/UND | Owner/maintainer từng dự án / reviewer được dự án giao | WP04; WP05 khi phạm vi nhận yêu cầu ba CLI | Pilot task thật đúng version/scope và quyết định tiếp nhận riêng |
| WP07 | Đánh giá hiệu quả, đưa cải tiến về kho chung | Coordinator + maintainer / Owner | Có mẫu quan sát phù hợp từ pilot | Có baseline so sánh, chi phí/thời gian/coverage và phần chưa đo; không suy quan hệ nhân quả từ một lượt |

WP01–04 là bảo trì kho chung. WP05–06 liên quan môi trường/dự án, cần công việc riêng theo phạm vi được giao; đề xuất này chưa cấp quyền thay cấu hình hay rollout.

## 8. Acceptance và pilot đề xuất

### 8.1. Acceptance hồ sơ đề xuất hiện tại

- Có baseline và nguồn; tách hiện trạng khỏi kiến nghị.
- Có output thật V1/V2 và mapping từ ý kiến tới thay đổi đề xuất.
- Hiện rõ thiếu OpenCode, mức độc lập chưa xác minh đầy đủ và phản hồi tác giả chưa thu ở đâu.
- Đề xuất có vị trí sửa, ownership, dependency, phép kiểm và câu hỏi chờ; chưa được ghi là đã triển khai.

Các điều trên chỉ đánh giá chất lượng hồ sơ. Owner vẫn là người xem xét tiếp nhận; không tự gán Accepted từ kết quả CLI.

### 8.2. Ca pilot sau khi biên tập package

| ID | Tình huống trung tính | Expected có thể kiểm chứng |
| --- | --- | --- |
| T01 | Task nhỏ, nguồn rõ | Chọn luồng gọn có lý do; không gọi thừa ba CLI |
| T02 | Các vai trò độc lập có nhận định trái nhau | Khóa V1 trước chia sẻ; V2 chỉ ra target ID; giữ lý do/disposition và bất đồng |
| T03 | Một reviewer đã thấy bài người khác ở V1 | Khai báo exposure; không nhận độc lập hoàn toàn |
| T04 | Output đúng task nhưng sai source revision | Cách ly output, không dùng để đóng quyết định hiện hành |
| T05 | CLI lỗi xác thực hoặc thiếu reviewer | Báo lỗi/coverage thiếu; không tự đổi binding; không ghi đủ quorum |
| T06 | Caller timeout, native worker còn chạy | Query/interrupt/reconcile có xác nhận; chưa rõ thì giữ Unknown |
| T07 | Ba worker đồng ý và tự ghi tên Owner | Approval vẫn Pending nếu thiếu nguồn xác nhận hợp lệ |
| T08 | Proposal-only cần tạo báo cáo | Ghi report được giao vào đích hợp lệ; target package/code không bị sửa |
| T09 | Hết ngân sách phản biện, còn bất đồng | Bàn giao quyết định chờ và owner; không tăng counter fix/retest |
| T10 | Cài từng package riêng, nâng một phần hoặc rollback | Không thiếu sibling/docs; artifact cũ giữ revision và được đánh giá tương thích |
| T11 | Candidate thực thi không đạt acceptance | Giữ Failed, sửa/retest theo root issue; không sửa oracle để hợp thức hóa |
| T12 | Một đề xuất cải tiến được chọn | Có owner/cách đo/mốc xem lại; chưa quan sát thì không nhận đã hiệu quả |

Đường đúng phải được chạy lại sau ca âm. Không đóng T05 bằng vài dòng mô tả lỗi, hay đóng T06 bằng exit của launcher. Lượt hiện tại chỉ có quan sát thực về lỗi xác thực và đối soát native interrupt, chưa phải pilot package mới hoặc toàn bộ T01–T12.

Khi triển khai: chạy `python tools/skills.py validate` bằng interpreter thực. Chạy suite/check phù hợp với delta; nếu sửa công cụ đồng bộ thì bắt buộc `python -m unittest discover -s tests -v`. Kiểm cài riêng và pilot hành vi cần evidence riêng. Lượt tạo đề xuất không thay công cụ và không nhận suite/runtime dự án đã chạy.

## 9. Đo hiệu quả và rủi ro

Theo dõi thời gian từ intake tới quyết định, thời gian chờ, số lần thiếu đầu vào, comment làm đổi phương án, finding phát hiện trước triển khai, lỗi lọt/rework sau nghiệm thu, chi phí token/CLI và số attempt lỗi. So sánh cùng loại nhiệm vụ với baseline; chưa có ngưỡng hiệu quả hay bộ dữ liệu đủ để kết luận cải thiện.

Rủi ro chính: hình thức hóa họp, neo bám, lỗi chung do cùng model/provider, tổng hợp bỏ mất ý kiến thiểu số, tự sinh gate làm chậm và metadata runtime không được quan sát. Biện pháp nằm trong chọn luồng, khóa V1, exposure/disposition, kiểm độc lập, giới hạn vòng và tường trình actual. Hash nhận diện bytes, không chứng minh nội dung đúng.

## 10. Nội dung trình Owner quyết định

1. Tiếp nhận hướng mở rộng package hiện có, với protocol trong Coordinator và mẫu kế hoạch tự chứa trong Planning.
2. Cho phép triển khai WP01–04 trong một công việc bảo trì kho; chốt người thực hiện/reviewer và acceptance cụ thể khi giao.
3. Chọn phạm vi pilot kế tiếp: khôi phục OpenCode để thử đủ ba CLI, rồi chọn một task dự án; chưa chỉ định ITS/PBC/UND là nơi rollout trước.
4. Chốt ngân sách phối hợp/quorum theo task hoặc policy khi vận hành; không biến con số ba CLI/hai vòng của lần thử thành luật chung.

Toàn bộ mục này đang **Pending**, chưa có chữ ký hoặc quyết định tiếp nhận của Owner.
