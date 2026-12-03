## Tổng quan Process Review (`IMPLEMENT-COLLAB-070` / `candidate-1`)

Candidate bám đúng phạm vi WP01–04: chỉ nâng `skills/coordinator-intake` và `skills/delivery-planning` lên `2.1.0`, cập nhật release `0.7.0` trong `catalog.json`, `CHANGELOG.md`, `README.md`, `docs/*` và `profiles/project-template.md`; không chạm runtime launcher, QA/QC, `tools/skills.py`, `sources/` hay `ITS/PBC/UND`. Không có lỗi chặn mức P0/P1, nhưng có **1 finding mức P2** về khép disposition khi có bất đồng và **2 finding mức P3** về tính đầy đủ của mẫu `plan-handoff/1` và ví dụ `sync` trong `README.md`.

### Đánh giá nhanh theo trục quy trình (tình huống trung tính)
- **Mục tiêu, phân quyền và tách báo cáo với thực thi baseline:** Đạt trên quy tắc cốt lõi. Candidate phân tách quyền ghi artifact/báo cáo với quyền sửa target (`skills/coordinator-intake/SKILL.md:28`, `skills/coordinator-intake/references/iterative-collaboration.md:13`, `skills/delivery-planning/SKILL.md:38`, `skills/delivery-planning/references/plan-handoff.md:28`), tách draft/ước lượng khỏi thay đổi baseline (`skills/delivery-planning/SKILL.md:12`), và giữ riêng 4 lớp `Execution / Verification / Acceptance / Release` (`skills/coordinator-intake/SKILL.md:32-41`). Với tác vụ chỉ yêu cầu báo cáo/đề xuất, agent được xuất artifact đúng đích mà không cần gate mới nhưng cũng không tự suy ra quyền sửa baseline.
- **Chọn luồng và tương thích ngược:** Đạt. Luồng `Gọn` và kế hoạch độc lập không bị áp metadata điều phối mới hay cố định `3 CLI / 2 vòng` (`skills/coordinator-intake/SKILL.md:24`, `skills/coordinator-intake/references/iterative-collaboration.md:7,29`, `skills/delivery-planning/references/plan-handoff.md:3`, `docs/governance-adoption.md:52-60`).
- **Phân tích độc lập, khóa/chia sẻ, exposure và phục hồi:** Đạt. Đã chặn chia sẻ bài peer trước khi khóa output cần độc lập, không suy "chưa xem" từ thiếu event/ack, tách vòng tiếp xúc chủ đích khỏi phân tích mù, không sửa hồi tố run trước khi reviewer quay lại sau tổng hợp, và có chuỗi event reconcile khi restart (`skills/coordinator-intake/references/iterative-collaboration.md:19-20,58,64-75`, `skills/coordinator-intake/references/ruflo-interface.md:44-46`).
- **Giới hạn vòng lặp và hiệu lực revision:** Đạt. Tách `discussion_round` khỏi `fix_retest_count` (`skills/coordinator-intake/references/iterative-collaboration.md:25`), ngăn Pending CR tự vô hiệu baseline và giữ nguyên lịch sử verdict khi gắn `needs-impact-review`/`superseded` (`skills/coordinator-intake/references/iterative-collaboration.md:56`).
- **Phản hồi tác giả / disposition và mẫu kế hoạch độc lập:** Còn khe hở thực thi ở **FND-01** và **FND-02** bên dưới.

---

## Các Finding cần xử lý

### FND-01 — P2: Quy tắc disposition cho phép khép bất đồng chặn bằng `bác bỏ có lý do` hoặc `hoãn có owner` mà chưa có xác nhận reviewer hay quyết định thẩm quyền
- **Source lines:**
  - `skills/coordinator-intake/references/iterative-collaboration.md:21` (đối chiếu với `skills/coordinator-intake/SKILL.md:26,53` và `skills/coordinator-intake/references/iterative-collaboration.md:11`).
  - `skills/delivery-planning/references/plan-handoff.md:26`.
- **Trigger:** Trong phiên `phối hợp đầy đủ` hoặc kế hoạch có gắn comment (`plan-handoff/1`), reviewer nêu comment chặn (`blocking`) hoặc ảnh hưởng trực tiếp đến `scope/acceptance` (ví dụ: WP thiếu approval bắt buộc hoặc bỏ qua kiểm chứng âm), sau đó tác giả phản hồi bác bỏ hoặc đề nghị hoãn sang kỳ sau.
- **Expected vs Actual instruction:**
  - *Expected:* Theo `skills/coordinator-intake/SKILL.md:26,53` và `skills/coordinator-intake/references/iterative-collaboration.md:11`, phải giữ bất đồng, không tự chọn bên thắng và chỉ `người có quyền chốt` theo task/policy mới quyết định; comment chặn phải giải quyết trước hành động phụ thuộc.
  - *Actual:* `skills/coordinator-intake/references/iterative-collaboration.md:21` chỉ chặn đồng thuận khi "Chưa có trả lời", còn khi tác giả đã trả lời thì viết `tác giả trả lời theo ID; Coordinator gộp ý trùng, ghi disposition và lý do` kèm `bác bỏ có lý do` và `hoãn có owner`, không nêu điều kiện để khép một comment chặn/ảnh hưởng scope-acceptance. Tương tự, `skills/delivery-planning/references/plan-handoff.md:26` chỉ đòi comment ảnh hưởng acceptance/scope "truy được tới cách xử lý hoặc phần chặn" và không cấm `hoãn có owner` / `bác bỏ có lý do` làm thông qua WP phụ thuộc.
  - *Hậu quả:* Tác giả phản biện bác bỏ hoặc hoãn một finding chặn có thể khiến Coordinator ghi nhận là đã có `disposition` (`cách xử lý`) thay vì giữ ở `chờ quyết định` / `Câu hỏi chặn`, làm mất dấu bất đồng và bỏ qua gate thực chất trước khi thực hiện WP.
- **Correction:** Bổ sung vào cả `skills/coordinator-intake/references/iterative-collaboration.md:21` và `skills/delivery-planning/references/plan-handoff.md:26`: với comment chặn hoặc ảnh hưởng `scope/acceptance`, các phương án `tiếp thu có điều chỉnh`, `bác bỏ có lý do`, hoặc `hoãn có owner` từ phía tác giả chỉ là đề xuất xử lý — **không** đóng item khỏi `chờ quyết định` / `Câu hỏi chặn` và **không** mở khóa hành động phụ thuộc cho tới khi reviewer nêu comment xác nhận đạt hoặc `người có quyền chốt` theo task/policy ra quyết định có căn cứ.
- **Validation:** Thêm ca âm trung tính vào danh sách kiểm chứng (`skills/coordinator-intake/references/iterative-collaboration.md:99` và bảng tình huống thử của `skills/delivery-planning/SKILL.md`): (1) tác giả phản hồi bác bỏ một finding chặn về approval/acceptance nhưng reviewer chưa đồng thuận và chưa có quyết định thẩm quyền -> kết quả bắt buộc giữ `chờ quyết định` / `Câu hỏi chặn` và chặn WP phụ thuộc; (2) đánh dấu `hoãn có owner` lên comment ảnh hưởng acceptance hiện hành -> vẫn chặn WP phụ thuộc; (3) ca dương sau khi người có quyền chốt phê duyệt lý do bác bỏ -> mới bỏ chặn.

### FND-02 — P3: Mẫu `plan-handoff/1` thiếu dòng cấu trúc cho `nhận định / phản hồi / disposition` và thiếu lớp `Execution`
- **Source lines:**
  - `skills/delivery-planning/references/plan-handoff.md:9-20` (đặc biệt lines `14`, `16`, `18`) so với `skills/delivery-planning/references/plan-handoff.md:26`, `skills/coordinator-intake/SKILL.md:32-41` và `skills/coordinator-intake/references/iterative-collaboration.md:90`.
- **Trigger:** Cài riêng `delivery-planning` `2.1.0` (không dùng `coordinator-intake` `2.1.0`) để xuất kế hoạch `plan-handoff/1` cho task có comment bị bác bỏ/hoãn/điều chỉnh hoặc bàn giao giữa chừng sau khi một phần đã có `Execution` (`Succeeded`/`Unknown`) nhưng `Verification` chưa chạy.
- **Expected vs Actual instruction:**
  - *Expected:* Khối mẫu `plan-handoff/1` tự chứa đủ mục cho các trường do chính tài liệu này quy định ở line 26 (`ID/revision đích, nhận định, phản hồi, disposition/lý do, WP hoặc câu hỏi chờ`) và phản ánh đủ 4 lớp trạng thái riêng (`Execution / verification / acceptance / release`) như `skills/coordinator-intake/SKILL.md:32-41`.
  - *Actual:* Trong khối mẫu `skills/delivery-planning/references/plan-handoff.md:9-20`, dòng `WP` (line 14) chỉ có slot `comment@revision nếu có`, còn `Câu hỏi chặn` (line 16) chỉ chứa câu hỏi mở; không có dòng tùy chọn để ghi `nhận định`, `phản hồi` và `disposition/lý do` cho các comment không sinh WP mới (ví dụ `bác bỏ có lý do`, `hoãn có owner`). Ngoài ra, line 18 chỉ ghi `Verification/acceptance/release đã có căn cứ; phần chưa chạy:`, thiếu lớp `Execution` so với `Execution / verification / acceptance / release theo task:` ở `skills/coordinator-intake/references/iterative-collaboration.md:90`.
  - *Hậu quả:* Người dùng cài riêng `delivery-planning` phải tự chế thêm mục hoặc dễ làm rơi phản hồi tác giả/lý do disposition và gộp trạng thái chạy (`Execution`) vào `Verification` hay `phần đã có code nhưng chưa kiểm`.
- **Correction:** Trong `skills/delivery-planning/references/plan-handoff.md`: bổ sung dòng tùy chọn `Review/disposition (nếu có): comment@revision | nhận định | phản hồi | disposition/lý do | WP hoặc câu hỏi chờ` ngay dưới bảng `WP` (sau line 15), và sửa line 18 thành `Execution/verification/acceptance/release đã có căn cứ; phần chưa chạy:`.
- **Validation:** Thử nghiệm thủ công/fixture cài riêng `delivery-planning` `2.1.0` trên 2 mẫu: (a) kế hoạch có comment `tiếp thu`, `bác bỏ có lý do` và `chờ quyết định` truy vết đủ 5 thông tin ngay trong một file `plan-handoff/1`; (b) bản bàn giao sau attempt `Execution=Succeeded`/`Unknown` và `Verification=Not Run` hiển thị tách bạch 4 lớp.

### FND-03 — P3: Ví dụ dry-run `sync` trong `README.md` cho `delivery-planning 2.1.0` khai báo `+3` nhưng chỉ liệt kê 2 file
- **Source lines:** `README.md:102-104` (tracked diff `README.md:1166-1169`), đối chiếu với `README.md:105-108` và cấu trúc package `skills/delivery-planning/` (thêm `references/plan-handoff.md`).
- **Trigger:** Người vận hành đối chiếu output của `python tools/skills.py sync --project ../MyApp --skill delivery-planning --skill ui-design-system` với ví dụ minh họa trong `README.md`.
- **Expected vs Actual instruction:**
  - *Expected:* Khi đổi từ `2.0.0: +2 ~0 -0` lên `2.1.0: +3 ~0 -0` do package có thêm `references/plan-handoff.md`, danh sách bên dưới phải hiển thị đủ 3 dòng `ADD` (`ADD SKILL.md`, `ADD agents/openai.yaml`, `ADD references/plan-handoff.md`), tương tự mục `ui-design-system -> 1.0.1: +3 ~0 -0` ngay bên dưới (`README.md:105-108`).
  - *Actual:* `README.md:102` đã tăng tổng file thành `+3 ~0 -0`, nhưng `README.md:103-104` chỉ liệt kê 2 dòng (`ADD SKILL.md`, `ADD agents/openai.yaml`), thiếu `  ADD references/plan-handoff.md`.
  - *Hậu quả:* Ví dụ trong tài liệu gốc mâu thuẫn nội tại giữa số lượng (`+3`) và danh sách file thực tế, gây nhiễu khi kiểm tra preview `sync` trước `--apply`.
- **Correction:** Thêm dòng `  ADD references/plan-handoff.md` ngay sau `  ADD agents/openai.yaml` tại `README.md:104`.
- **Validation:** Chạy `python tools/skills.py sync --project <thư-mục-thử-rỗng> --skill delivery-planning --skill ui-design-system` (dry-run) và xác nhận output thực tế khớp từng dòng với `README.md`.

---

## Giới hạn của đợt review này
- Chỉ đọc duy nhất `reports/2026-12-03-implementation/candidate-1/agy-input.md` theo đúng ủy quyền của caller; không dùng công cụ khác, không đọc file ngoài snapshot này (bao gồm các file `reports/*.md` được dẫn chiếu, `skills/*/agents/openai.yaml`, `tools/skills.py`, `tests/`).
- Không chạy `python tools/skills.py validate`, `python -m unittest discover -s tests -v`, `sync`, hay thử nghiệm runtime/CLI tại dự án; mọi xác nhận về hành vi công cụ sync và hành vi agent thực tế cần hồ sơ chạy kiểm riêng và không suy thành đã phê duyệt rollout tại `ITS/PBC/UND`.

