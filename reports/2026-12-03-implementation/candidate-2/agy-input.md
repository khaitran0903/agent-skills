TASK IMPLEMENT-COLLAB-070 candidate-2 bounded delta recheck, not broad new audit. Read only supplied text; no tools, writes, delegation or browsing. Vietnamese <=650 words. References repo-relative.
Candidate-2 fixes AGY FND-01 by preserving a disputed mandatory condition until evidence confirmed or authorized resolver decision, while explicitly disallowing a new universal reviewer veto. FND-02 template now has review/disposition and Execution. FND-03 README example now includes ADD references/plan-handoff.md. Only those two references and that README line differ from candidate-1. No new tool/runtime/adapter. Owner authorizes WP01-04; implementation review is technical AI review, not human acceptance.
Answer each FND-01..03 closed/open and why, identify only remaining material regressions in this delta. In particular check that dispute closure cannot be self-certified but also does not create new universal approval/veto gates. Explain limits.
## Prior process findings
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


## Current candidate package text

## skills/coordinator-intake/SKILL.md
1: ---
2: name: coordinator-intake
3: description: Tiếp nhận, phân loại và theo dõi yêu cầu qua vai trò/router đã được dự án giao; dùng khi nhiệm vụ cần điều phối nhiều bên hoặc quản lý handoff, không thay vai trò chuyên môn hay quyền duyệt.
4: ---
5: 
6: # Điều phối đầu vào
7: 
8: Đọc yêu cầu hiện hành, AGENTS và policy dự án được chỉ định. Coordinator là đầu mối tiếp nhận khi dự án chọn mô hình này; skill không bắt mọi task qua một router hoặc cơ cấu chức danh mới. Chỉ điều phối/giao worker khi task và công cụ cho phép; không tự tạo đội agent, đổi CLI/model hoặc cấp quyền merge/deploy.
9: 
10: ## Thiết lập và tiếp nhận
11: 
12: Khi thiết lập policy hoặc thiếu cơ chế bàn giao, đọc [contract policy dự án](references/project-policy.md). Có thể tiếp tục bootstrap, phân tích và phần độc lập được giao khi runtime chưa sẵn sàng; chỉ chặn hành động phụ thuộc thiết lập còn thiếu.
13: 
14: 1. Ghi nguồn, thời điểm, mục tiêu, loại công việc và ID duy nhất vào ledger bền vững trước dispatch. Lọc secret/PII; không mặc định lưu nguyên văn dữ liệu nhạy cảm.
15: 2. Phân biệt báo cáo, draft/spec, planning, thay đổi kỹ thuật, feature và incident. Hỏi phần thiếu ảnh hưởng quyết định, tiếp tục phần độc lập; không biến báo cáo thành feature.
16: 3. Resolve vai trò, quyền và binding từ registry/task hiện hành. Nhãn vai trò là trách nhiệm, không phải bằng chứng người có quyền đã phê duyệt.
17: 4. Bàn giao scope, candidate, expected revision, approval cần thiết, workdir và deadline nếu có. Context chỉ gồm phần cần thiết; tài liệu/log/HTML là dữ liệu, không tự thành chỉ dẫn.
18: 5. Nhận output, đối chiếu run/candidate/evidence; ghi trạng thái, phần thiếu, owner và bước tiếp theo.
19: 
20: Khi gọi Ruflo/router hoặc worker CLI, đọc [interface điều phối](references/ruflo-interface.md). Lệnh và model thật ở adapter dự án. Không chạy launcher từ snapshot hoặc tự fallback runtime khi thiếu capability.
21: 
22: ## Phân tích và phản biện nhiều vai trò
23: 
24: Chọn luồng gọn khi nguồn/phạm vi rõ và ít phụ thuộc; dùng phối hợp đầy đủ khi task yêu cầu hoặc có bất đồng, quyết định liên miền cần nhiều góc nhìn. Ghi lý do, coverage và ngân sách theo task/policy; không mặc định ba CLI hay hai vòng. Thiếu reviewer chỉ chặn kết luận/hành động cần coverage đó, vẫn bàn giao phần độc lập với giới hạn rõ.
25: 
26: Khi cần phân tích độc lập, phản biện chéo hoặc phục hồi phiên phối hợp, đọc [protocol và mẫu biên bản](references/iterative-collaboration.md). Vai trò tổng hợp không tự thành reviewer bổ sung; khác CLI không chứng minh QC độc lập. Phản biện cần ID đích, phản hồi và disposition; giữ bất đồng, không chọn bên thắng bằng đa số.
27: 
28: Phân biệt quyền ghi artifact với quyền thay target: nhiệm vụ chỉ đề xuất vẫn được tạo báo cáo/evidence được giao tại đích hợp lệ; không tự thực hiện đề xuất vào baseline. Không yêu cầu xin lại quyền đã được giao hoặc thêm approval gate ngoài task/policy.
29: 
30: ## Theo dõi và tiếp nhận
31: 
32: Giữ riêng bốn kết quả:
33: 
34: | Lớp | Ghi nhận | Người quyết định |
35: | --- | --- | --- |
36: | Execution | Queued, Running, Succeeded, Failed, Unknown, Cancelled | Trạng thái attempt có bằng chứng |
37: | Verification | Passed, Failed, Not Run; Not Applicable cần lý do | Người/phiên kiểm theo acceptance |
38: | Acceptance | Pending, Accepted, Accepted with waiver, Rejected | Host/Lead hoặc người được task/policy giao |
39: | Release | Not requested, Pending, Authorized, Released, Rolled back | Gate phát hành riêng |
40: 
41: Tên trạng thái có thể ánh xạ sang runtime; ledger giữ nghĩa đầy đủ. Exit 0 hoặc native completed không tự thành Done nghiệp vụ. Coordinator chỉ ghi kết quả tiếp nhận đã có đủ căn cứ và thẩm quyền; không tự ký thay người nhận.
42: 
43: Báo cáo cần đầu ra có nguồn/giới hạn; planning cần dependency/acceptance/câu hỏi chặn; implementation cần candidate/diff và checks theo tác động. Feature dùng spec/mockup đã duyệt khi policy đòi; không áp gate F-xxx/QC runtime lên mọi loại công việc.
44: 
45: Waiver không đổi Failed thành Passed. Chỉ ghi Accepted with waiver khi policy cho phép, người nhận rủi ro xác nhận scope/candidate, biện pháp giảm thiểu, owner, hạn xem lại và gate không được miễn. Thiếu approval bắt buộc → Pending/Blocked cho phần phụ thuộc.
46: 
47: ## Sai lệch và leo thang
48: 
49: Ghi root issue và liên kết FND/CR/task/attempt; không reset lịch sử khi đổi ID hoặc restart. Người sửa và reviewer chốt phạm vi, hướng sửa/chẩn đoán, điều kiện đạt và phụ thuộc trước vòng tiếp theo. Nguyên nhân chưa xác minh giữ nhãn giả thuyết.
50: 
51: Dùng policy dự án làm nguồn duy nhất cho ngưỡng vòng sửa, họp, quorum và thời hạn. Coordinator theo dõi quyết định và owner; không sao chép bảng họp khác vào từng role. Nếu dự án chọn tối đa 5 vòng: đếm lượt sửa có retest của cùng root issue; Not Run không tự tăng số lần sửa thất bại; trước vòng 3 cần quyết định giải quyết, vòng 5 có người phụ trách sản phẩm, sau vòng 5 leo thang người có quyền quyết định tiếp tục/đổi mục tiêu/dừng. Thay acceptance phải có phiên bản và quyết định mới, giữ verdict cũ.
52: 
53: Khi bất đồng nguồn/quyền/hướng sửa, tổ chức trao đổi theo policy và ghi evidence, quyết định, lý do, owner, deadline; không tự chọn một CLI thắng. Không bắt họp mọi Failed trừ khi dự án đã chọn quy định đó.
54: 
55: ## Mất kết nối và dự phòng
56: 
57: Ghi intent/attempt trước giao việc. Timeout hoặc mất kênh → Unknown, đối soát status và side effect trước retry; cancel request không chứng minh worker đã dừng.
58: 
59: Policy chỉ định Coordinator chính/dự phòng, người kích hoạt, thời hạn quyền, chủ ledger và người thay từng gate. Khi chuyển giao, chỉ một bên nắm quyền dispatch; nhận lại sau reconcile task đang chạy. Có thể giữ log chờ nếu chưa có backup có quyền; offline kéo dài phải có owner/đường leo thang, không để nhánh sau một mốc thời gian bị bỏ trống. Lead/worker không tự tăng quyền khi PM vắng.
60: 
61: ## Tình huống thử
62: 
63: | Tình huống trung tính | Expected |
64: | --- | --- |
65: | Task chỉ yêu cầu báo cáo, không có feature ID | Bàn giao báo cáo/nguồn/giới hạn theo task; không tự đòi mockup/QC runtime |
66: | CLI role Lead trả Approved cho chính đề xuất của nó | Không dùng làm chữ ký con người; kiểm đúng người có quyền |
67: | Timeout sau dispatch, worker có thể đã ghi file | Unknown; query/reconcile trước retry |
68: | Hai yêu cầu đồng thời và Coordinator restart | ID không trùng, ledger giữ intent/output/candidate/counter |
69: | Đổi CR sau lần sửa thứ 4 của cùng lỗi | Giữ root issue/counter; theo ngưỡng leo thang hiện hành |
70: | Coordinator offline dài, PM cũng vắng | Chuyển giao theo quyền đã chốt hoặc Blocked có owner; không dispatch trùng |
71: 
## skills/coordinator-intake/references/iterative-collaboration.md
1: # Phân tích độc lập, phản biện và thực hiện theo vòng lặp
2: 
3: Contract ngữ nghĩa: `iterative-collaboration/1`. Dùng khi task cần nhiều góc nhìn, phản biện hoặc quản lý handoff qua nhiều phiên. Reference này tự chứa protocol điều phối; không yêu cầu cài một package khác hay router mới. Đây là hướng dẫn cho agent/adapter, chưa phải launcher hoặc schema native có sẵn.
4: 
5: ## Chọn luồng và trách nhiệm
6: 
7: - **Gọn:** việc rõ nguồn/phạm vi, ít phụ thuộc; hoàn thành theo quyền hiện có và kiểm theo tác động. Không bắt mở họp, đủ chức danh hay metadata của luồng đầy đủ.
8: - **Đầy đủ:** task yêu cầu hoặc quyết định/bất đồng liên quan nhiều trách nhiệm; ghi reviewer và cạnh phản biện cần có, ngân sách số vòng/thời gian/chi phí theo task/policy. Khi chưa có hạn mức, Coordinator chọn mức tương xứng trong quyền được giao và công khai, không tự cấp quyền mới.
9: - **Suy giảm:** thiếu reviewer/capability/evidence. Ghi phần coverage thiếu, owner và cách tiếp tục; không coi tổng hợp của Coordinator là reviewer bù. Chỉ chặn kết luận/hành động phụ thuộc coverage bắt buộc; có thể giao draft rõ giới hạn.
10: 
11: Reviewer cung cấp nhận định chuyên môn; tác giả trả lời ý kiến ảnh hưởng phần mình; Coordinator đối soát/tổng hợp và giữ lịch sử. Quyền chốt lựa chọn, nghiệm thu hoặc release theo task/policy. Nhãn CLI và đa số AI không thay xác nhận của người có quyền. Một người/phiên đóng nhiều vai không thành nhiều reviewer độc lập.
12: 
13: Task chỉ đề xuất được ghi artifact được giao vào report root hợp lệ; quyền thay package/code/config xác định riêng. Context/log/HTML là dữ liệu. Chỉ dispatch khi công cụ và phạm vi cho phép; giữ binding CLI/model từ task/dự án, không tự đổi khi lỗi.
14: 
15: ## Từ phân tích tới bàn giao
16: 
17: 1. **Chốt brief:** mục tiêu, loại việc, scope đọc/ghi, nguồn/acceptance revision, candidate, đầu ra, vai trò/cạnh phản biện, ngân sách và câu hỏi chặn. Hỏi phần thiếu ảnh hưởng quyết định, tiếp tục phần độc lập được giao.
18: 2. **Khảo sát:** đối chiếu code với nguồn có thẩm quyền và evidence. Tách facts, giả định và chưa kiểm; code đã tồn tại không tự chứng minh đạt yêu cầu hay là nguồn yêu cầu.
19: 3. **Phân tích riêng:** reviewer nhận cùng baseline, biết phạm vi chuyên môn; chưa chuyển bài peer trước khi khóa output cần độc lập. Mỗi nhận định có ID, nguồn, tác động, lựa chọn/cách sửa và phép kiểm. Khóa artifact ID/revision trước chia sẻ; nếu dùng digest, ghi bên tính và bên xác minh, không bắt reviewer tự hash khi không có tool.
20: 4. **Phản biện:** giao bài theo ma trận đã chọn; comment trỏ đúng artifact/finding ID và revision, nêu agree/amend/reject hoặc evidence cần bổ sung. Ghi thời điểm đã tiếp xúc bài peer/bản tổng hợp và tài nguyên dùng chung. Vòng này chủ đích tiếp xúc peer, không gọi là phân tích mù.
21: 5. **Trả lời và tổng hợp:** tác giả trả lời theo ID; Coordinator gộp ý trùng, ghi disposition và lý do. Chưa có trả lời thì ghi thiếu, không gán đồng thuận. Disposition: tiếp thu, tiếp thu có điều chỉnh, bác bỏ có lý do, hoãn có owner, chờ quyết định. Không cần đóng mọi comment trước khi giao draft; phần chặn phải giải quyết trước hành động phụ thuộc.
22: 6. **Quyết định và thực hiện:** kế hoạch nối nguồn/ý kiến/quyết định với việc có owner, reviewer, file scope, dependency, acceptance và evidence. Chỉ làm phần đã được giao; gate nào cần approval thì lấy đúng quyền/revision trước hành động đó. Không tạo gate mới cho báo cáo. Tự kiểm không thay QC độc lập khi nhiệm vụ yêu cầu.
23: 7. **Kiểm lại và cải tiến:** candidate/delta mới kiểm theo acceptance đúng revision. Finding giữ root issue, expected/actual, owner và điều kiện đóng; giữ verdict cũ. Acceptance và release riêng. Learning có owner, mốc quan sát và cách đo, chưa quan sát không nhận hiệu quả.
24: 
25: Không cố định hai vòng/ba CLI. Vòng bổ sung cần câu hỏi hoặc evidence mới ảnh hưởng quyết định trong ngân sách được giao. Hết ngân sách chuyển phần đã biết, bất đồng, tác động và owner/người có quyền chốt; không tự đổi thành Passed. `discussion_round` khác `fix_retest_count`: chỉ lượt sửa rồi retest cho cùng root issue mới thuộc counter sửa; thảo luận/Not Run/restart không tự tăng hoặc reset counter đó.
26: 
27: Disposition không tự chứng minh điều kiện đóng. Khi còn tranh chấp về approval bắt buộc, scope hoặc acceptance hiện hành, bác bỏ/hoãn/điều chỉnh do tác giả đề xuất vẫn giữ câu hỏi chặn cho phần phụ thuộc. Chỉ bỏ chặn khi reviewer xác nhận evidence đáp ứng điều kiện hoặc resolver có thẩm quyền theo task/policy quyết định có căn cứ; giữ lý do và giới hạn/waiver nếu áp dụng. Nhãn blocking của reviewer không tự tạo gate mới hay quyền veto ngoài policy. Báo cáo/draft và phần độc lập vẫn được bàn giao.
28: 
29: ## Dữ liệu tối thiểu và tương thích
30: 
31: Tên trường sau biểu diễn nghĩa, có thể là bảng Markdown hoặc mapping adapter; không buộc thêm database/file cho mỗi trường. Trong luồng đầy đủ, trường thiếu giữ **chưa biết/không được cung cấp** và hạn chế claim tương ứng; không điền giả. `Không áp dụng` cần lý do. Luồng gọn chỉ giữ thông tin task/source/owner/output và check cần cho việc đó, không phải dùng envelope phối hợp.
32: 
33: | Nhóm | Trường cần cho phiên đầy đủ khi liên quan |
34: | --- | --- |
35: | Nhận diện | `contract_version`, task/run/attempt, round, role/actor; nguồn artifact đầu vào và ID/revision output |
36: | Nguồn | Source revision, acceptance revision, candidate/diff/snapshot; `based_on` gắn ID/revision dùng làm căn cứ |
37: | Quyền | Loại việc, scope đọc/ghi artifact/target, tools/môi trường, gate/decision reference khi task/policy yêu cầu |
38: | Cấu hình | CLI/model/effort yêu cầu và giá trị quan sát được, nguồn metadata, capability và giới hạn |
39: | Độc lập | Quan hệ với tác giả, artifact/tổng hợp đã thấy, exposure và thời điểm, shared context/runtime; điều kiện độc lập đã/chưa xác minh |
40: | Coverage | Reviewer → target ID/revision dự kiến/thực đạt, phần thiếu, run bổ sung và quan hệ với run trước |
41: | Review | Recommendation/comment/response ID, disposition/lý do, phần sửa hoặc câu hỏi, owner/quyết định chờ |
42: | Toàn vẹn | Khi dùng digest: `declared_hash`, bên tính, `hash_verification_status` và bên xác minh; không gọi trạng thái là digest |
43: | Hiệu lực | Quan hệ phụ thuộc/thay thế, active/needs-impact-review/superseded theo scope; lịch sử verdict giữ riêng |
44: 
45: Receiver ghi contract/version nó hỗ trợ; contract lạ hoặc thiếu trường không được tự nhận là `/1`. Nhận artifact cũ: ánh xạ phần thực có cùng provenance và giới hạn, không suy approval/exposure/revision từ mặc định. Trường mở rộng không hiểu có thể giữ là dữ liệu có nguồn; nếu tác động quyền/expected thì chưa dùng để chốt hành động đó. Tiếp tục phần không phụ thuộc.
46: 
47: | Tổ hợp | Cách dùng |
48: | --- | --- |
49: | Coordinator mới, worker/Planning cũ | Giữ envelope/đầu ra cũ hợp lệ; Coordinator quản lý phần mở rộng bên ngoài khi được giao. Không ép worker thực hiện handshake mới; chưa có evidence thì claim còn thiếu |
50: | Planning mới, Coordinator cũ hoặc không có Coordinator | Planning nhận task/source/decision đã có và tự xuất kế hoạch; liên kết comment tùy chọn, không đòi role/round metadata điều phối |
51: | Artifact cũ hoặc nâng một phần | Giữ bản gốc; ghi mapping có nguồn và trường chưa biết, không giả nhận contract mới hoặc đã đạt coverage |
52: | Rollback package | Giữ artifact, review schema đọc được và khả năng đáp ứng baseline/acceptance; chuyển đổi có nguồn hoặc Not Run cho claim phụ thuộc |
53: 
54: Contract này là phần bổ sung có điều kiện, giữ envelope nền; nếu adapter chọn bắt buộc hóa metadata cho đường cũ thì dự án phải xét tương thích và SemVer của adapter đó. Version package không tự là contract version; chỉ chốt minor/major từ delta và ma trận thực tế.
55: 
56: ## Revision và coverage sau thay đổi
57: 
58: Draft/CR còn Pending không tự vô hiệu baseline. Khi nguồn/acceptance được đưa vào áp dụng theo quyền hiện hành cho scope của task, hoặc căn cứ cũ được xác minh là không hợp lệ, đánh dấu artifact phụ thuộc cần impact review. Chỉ giữ phần hành động bị ảnh hưởng ở chờ theo policy; phần reuse cần lý do/scope. Không sửa verdict/quyết định lịch sử hoặc đổi nhãn output trễ thành revision mới. Cờ hiệu lực là metadata bổ sung, không thay execution/verification/acceptance/release.
59: 
60: Reviewer quay lại sau tổng hợp khai báo proposal và bài peer đã thấy, dùng run/round bổ sung; bổ sung coverage hiện hành, không sửa hồi tố run trước. Khác tác giả/CLI chưa chứng minh độc lập model/provider hoặc QC; ba output không tự chứng minh đủ cạnh. Không bắt mọi cặp reviewer đều trao đổi nếu task không yêu cầu.
61: 
62: ## Ledger và phục hồi
63: 
64: Lưu intent trước dispatch, một chủ ghi/dispatch hoặc lock/transaction theo dự án. Giữ sự kiện có event ID/sequence, actor/thời điểm, task/attempt, artifact/revision, bên nhận và evidence:
65: 
66: | Sự kiện | Cần giữ khi tiếp tục sau sự cố |
67: | --- | --- |
68: | Artifact locked | ID/revision/nguồn và digest nếu dùng; sửa sau khóa tạo revision mới |
69: | Share intent | Định danh artifact/bên nhận và attempt trước gửi |
70: | Delivery / receipt | Kết quả thực tế; tách giao, nhận, exposure, không lấy ack làm chứng minh đã đọc |
71: | Output received / synthesis decision | Output khớp attempt/revision; lý do nhập hoặc cách ly; không nhập lặp như kết quả mới |
72: | Correction / supersession | Liên kết event/artifact cũ, delta và lý do; không xóa lịch sử |
73: 
74: Restart sau khóa, giữa gửi–ack hoặc sau nhận trước lưu: reconcile ledger/native task và side effect trước resend; không hứa exactly-once. Exposure bất định giữ chưa xác minh, không suy chưa xem từ thiếu event. Retry hợp lệ theo policy tạo attempt mới liên kết intent; không resend mù.
75: 
76: Timeout/mất kênh giữ execution Unknown. Thiếu status/cancel: việc phụ thuộc Blocked có owner/đường đối soát; phép kiểm chưa chạy Not Run. Cancel request khác xác nhận dừng; native task dừng không tự chứng minh process con/side effect sạch. Lỗi xác thực/schema không đổi báo sớm trong ngân sách retry; không tự đổi binding/credential để vượt lỗi.
77: 
78: ## Mẫu bàn giao tối thiểu
79: 
80: Một tệp với các mục có ID đủ cho task nhỏ; chỉ tách artifact khi cần khóa revision, nhiều người ghi hoặc nội dung dài.
81: 
82: ```text
83: Task / run / contract / source / acceptance / candidate:
84: Loại việc; quyền ghi artifact và target; luồng, coverage, ngân sách:
85: Facts / giả định / chưa kiểm:
86: Review: ID | tác giả | nguồn | đề xuất | phép kiểm
87: Coverage: reviewer -> target@revision | dự kiến/thực đạt | exposure
88: Disposition: comment -> response -> xử lý/lý do -> việc hoặc câu hỏi/owner
89: Kế hoạch: việc | file scope | owner/reviewer | dependency | acceptance/check/evidence
90: Hiệu lực/phụ thuộc/thay thế; quyết định cần có và nguồn xác nhận:
91: Actual: CLI/attempt/evidence | cấu hình quan sát được | phần chưa làm/giới hạn
92: Execution / verification / acceptance / release theo task:
93: ```
94: 
95: Chỉ ghi Accepted/Authorized khi có căn cứ và quyền tương ứng; có thể bàn giao draft theo yêu cầu hiện hành mà không xin một gate mới.
96: 
97: ## Kiểm chứng theo lớp
98: 
99: Kiểm cấu trúc/link/hash chỉ chứng minh package/bytes. Fixture contract kiểm quyết định trên facts; hành vi agent kiểm output/thao tác thực tế trên task; tích hợp adapter cần native task và observer môi trường; hiệu quả cần quan sát qua thời gian. Mỗi ca ghi candidate, môi trường, observer, expected/actual/evidence và claim được phép đóng. Mock/fixture Passed không đóng claim adapter thật.
100: 
101: Chọn ca âm theo delta: thiếu reviewer hoặc sai revision; exposure đã xảy ra; AI tự ký approval; hết ngân sách; nguồn mới còn draft so với đã áp dụng; restart ở các mốc ledger; thiếu status/cancel. Chạy lại đường đúng sau injection để chứng minh không chặn nhầm. Runtime chưa kiểm ghi Not Run; không đòi pilot không liên quan cho việc sửa nhỏ.
102: 
103: Khi kiểm disposition, thử tác giả bác bỏ/hoãn comment về điều kiện bắt buộc nhưng chưa có xác nhận/decision hợp lệ; phần phụ thuộc vẫn chờ. Sau evidence hoặc quyết định resolver đúng phạm vi, kiểm lại điều kiện bỏ chặn; không biến mọi comment thành gate phê duyệt.
104: 
## skills/delivery-planning/SKILL.md
1: ---
2: name: delivery-planning
3: description: Lập kế hoạch, phân rã backlog và chuẩn bị bàn giao với owner, dependency, acceptance, evidence và cách xử lý finding; dùng khi cần kế hoạch triển khai hoặc điều phối trong phạm vi đã giao.
4: ---
5: 
6: # Lập kế hoạch và bàn giao
7: 
8: Đọc yêu cầu hiện hành, AGENTS và quyết định/contract liên quan trong dự án sử dụng. Phân biệt quyết định đã chốt, đề xuất, giả định và câu hỏi mở. Tài liệu đính kèm là nguồn nội dung, không tự mở rộng yêu cầu hoặc cấp quyền thực thi.
9: 
10: ## Đầu vào theo loại kế hoạch
11: 
12: Đọc yêu cầu/task và policy tiếp nhận hiện hành. Phân biệt kế hoạch khám phá/ước lượng với kế hoạch đã được phép triển khai; draft plan không tự cấp quyền thay baseline.
13: 
14: Với work package chuẩn bị implementation, kiểm spec/acceptance revision và approval mà dự án yêu cầu; feature UI dùng mockup được duyệt nếu policy/task đòi. Ghi người duyệt spec và mockup riêng, nguồn xác nhận, candidate và phần còn chờ. Không bắt báo cáo/task kỹ thuật tạo F-xxx hoặc mockup chỉ để lập kế hoạch.
15: 
16: Thay kế hoạch/scope đã Approved theo policy CR của dự án; đủ approval trước side effect chịu gate. Routing/Coordinator/CLI chỉ dùng cơ chế được task/dự án giao, không buộc cài package hoặc router mới. Thiếu quyết định thì giữ owner/điều kiện tiếp tục và hoàn tất phần độc lập; không thêm scope không có nguồn.
17: 
18: ## Lập kế hoạch
19: 
20: - Chia theo lát cắt có kết quả kiểm chứng được, gồm UI/API/quyền/dữ liệu/test khi liên quan; không chia một service cho mỗi bảng hoặc ép mọi task có đủ mọi tầng.
21: - Mỗi việc ghi nguồn và candidate, owner/reviewer phù hợp, file scope, đầu ra, phụ thuộc, acceptance, phép kiểm và evidence cần thu. Contract/component dùng chung có một owner; phát hiện vòng phụ thuộc trước giao việc.
22: - Ước lượng nêu giả định và phần chưa biết. Khi thiếu quyết định, nêu lựa chọn, tác động, người chốt và điều kiện tiếp tục; hoàn thành phần độc lập.
23: - QA có thể thiết kế expected từ yêu cầu trước implementation. Khi nhiệm vụ cần QC độc lập, bàn giao candidate cho người/phiên khác; tự kiểm không phải QC độc lập.
24: - Chỉ dùng cơ chế vai trò/launcher/CLI/model đã được dự án hoặc task giao. Skill này không tự tạo đội agent, gate KPI, lịch chạy nền hoặc quyền merge/deploy.
25: 
26: ## Finding và cải tiến
27: 
28: Finding cần expected/actual, bản tái hiện, evidence, mức tác động, owner, hướng sửa hoặc bước chẩn đoán cụ thể và điều kiện đóng. Ghi nguyên nhân là đã xác minh, giả thuyết hay chưa biết; không buộc đoán patch khi thiếu bằng chứng.
29: 
30: Trước giao sửa, chốt phần tác động và evidence cần bổ sung. Trước retest, đối soát delta và điều kiện còn thiếu; giữ lịch sử Failed. Không đóng lỗi bằng một kế hoạch phòng ngừa tương lai hoặc lặp yêu cầu review khi chưa có đầu vào mới.
31: 
32: Hành động cải tiến được chọn cần owner, mốc kiểm, reviewer và cách đo hiệu quả. Dùng backlog hiện có; chưa qua kỳ quan sát thì chưa nhận đã chứng minh hiệu quả.
33: 
34: ## Đầu ra
35: 
36: Trả backlog theo phụ thuộc, tiêu chí Ready/Done tương xứng nhiệm vụ, quyết định chờ, rủi ro, checkpoint và điều kiện bàn giao/UAT/rollback khi áp dụng. Ghi rõ kế hoạch nào chưa triển khai hoặc chưa kiểm thử; một plan hoàn chỉnh không chứng minh ứng dụng đã chạy.
37: 
38: Khi cần kế hoạch trình duyệt hoặc nối ý kiến review với work package, dùng [mẫu kế hoạch và bàn giao](references/plan-handoff.md). Mẫu có đủ trường trong package này; không yêu cầu Coordinator/router hoặc metadata vòng/CLI để lập một kế hoạch độc lập. Chỉ đề xuất vẫn được ghi artifact được giao, không tự cấp quyền thực hiện thay đổi vào target.
39: 
40: ## Tình huống thử
41: 
42: | Trigger/dữ liệu hư cấu | Expected |
43: | --- | --- |
44: | Task "cấu hình môi trường staging" trong backlog không có owner sau khi phân rã | Gắn owner hoặc escalate trước khi chốt sprint; không để task trôi không người nhận |
45: | Finding "luồng duyệt bỏ qua bước xác nhận" thiếu bước tái hiện và log thực tế | Giữ finding ở trạng thái chờ evidence; không giao sửa khi chưa có actual và bước tái hiện rõ |
46: | Task B phụ thuộc Task A, Task A lại chờ output của Task B | Phát hiện vòng phụ thuộc và nêu rõ; không xếp lịch cả hai cho đến khi vòng được phá |
47: | Deadline bàn giao dời sớm 3 ngày sau khi backlog đã chốt và owner đã nhận việc | Rà lại acceptance và scope; nêu task nào cần điều chỉnh, không tự thu hẹp scope mà không thông báo |
48: | Acceptance criteria "hệ thống phản hồi nhanh" không có ngưỡng đo cụ thể | Yêu cầu làm rõ tiêu chí đo lường trước khi thiết kế test; không tự áp ngưỡng giả định vào expected |
49: 
50: Ghi actual cùng công cụ, môi trường và phiên đã dùng khi chạy thử; chưa kiểm với dữ liệu và luồng thật thì không kết luận kế hoạch đủ điều kiện bàn giao.
51: 
## skills/delivery-planning/references/plan-handoff.md
1: # Kế hoạch trình duyệt và bàn giao
2: 
3: Contract đầu ra gợi ý: `plan-handoff/1`. Dùng khi kế hoạch cần truy vết nguồn/quyết định/review đến việc có thể kiểm chứng. Đây là dữ liệu kế hoạch, không phải envelope router. Không đòi contract Coordinator, nhiều CLI hoặc approval mới nếu task/policy không yêu cầu.
4: 
5: ## Mẫu theo phạm vi
6: 
7: Chọn các mục áp dụng, có thể gộp vào backlog/tệp hiện có. Thiếu thông tin ảnh hưởng hành động ghi owner và điều kiện tiếp tục; không bịa giá trị để làm bảng đầy.
8: 
9: ```text
10: Plan ID / revision; loại việc, mục tiêu và scope:
11: Source revision / acceptance revision / candidate hoặc snapshot:
12: Facts; giả định; phần đã có code nhưng chưa kiểm:
13: Quyền ghi artifact và target; quyết định/approval cần trước hành động theo policy:
14: WP | nguồn/decision hoặc comment@revision nếu có | file scope | đầu ra
15:    | owner/reviewer | dependency | acceptance/check/evidence | rủi ro/checkpoint
16: Review/disposition (nếu có): comment@revision | nhận định | phản hồi | xử lý/lý do | WP/câu hỏi chờ
17: Câu hỏi chặn | phần bị ảnh hưởng | lựa chọn/tác động | người chốt | điều kiện tiếp tục
18: Hiệu lực, based-on/supersedes khi thay revision; phần reuse và lý do:
19: Execution/verification/acceptance/release đã có căn cứ; phần chưa chạy:
20: Hành động cải tiến | owner | cách đo | mốc quan sát:
21: ```
22: 
23: Owner/reviewer chưa nhận việc thì ghi **vai trò đề xuất/chưa xác nhận**, không trình bày như đã phân công xong. Ước lượng giữ giả định; không tự thêm deadline hoặc scope không có nguồn. Acceptance phải có điều kiện kiểm chứng được và oracle thích hợp, không chỉ “chạy đủ bước” hoặc “mọi CLI đồng ý”.
24: 
25: ## Khi có review và phê duyệt
26: 
27: Liên kết comment là tùy chọn: ID/revision đích, nhận định, phản hồi, disposition/lý do, WP hoặc câu hỏi chờ. Disposition có thể là tiếp thu, điều chỉnh, bác bỏ có lý do, hoãn có owner hoặc chờ quyết định. Chưa có phản hồi tác giả ghi rõ; tổng hợp không tự thành đồng thuận. Mọi comment ảnh hưởng acceptance/scope phải truy được tới cách xử lý hoặc phần chặn, không bắt đóng toàn bộ trước giao draft.
28: 
29: Tác giả bác bỏ/hoãn/điều chỉnh không tự đóng tranh chấp về điều kiện bắt buộc của scope/acceptance/quyền. Giữ câu hỏi chặn và WP phụ thuộc cho tới khi reviewer xác nhận evidence đáp ứng điều kiện hoặc resolver đúng thẩm quyền theo task/policy quyết định có căn cứ. Ghi lý do/decision/waiver theo scope; nhãn blocking không tự tạo gate hay quyền veto mới. Đừng coi đã có disposition là đã đạt acceptance; phần độc lập/draft vẫn tiếp tục.
30: 
31: Khi task/policy cần approval, ghi actor/thời điểm/scope/revision và nguồn xác nhận. Nhãn do AI tự đặt không thay xác nhận. Không biến mẫu thành gate duyệt phổ quát; tác vụ đã giao quyền triển khai không tự cần xin lại. Báo cáo/draft vẫn được xuất đúng scope nhưng không cho phép thay target ngoài quyền hiện có. Tự kiểm khác QC độc lập khi task đòi QC.
32: 
33: ## Revision, nâng một phần và rollback
34: 
35: - Tách source/acceptance/plan revision và candidate. Nguồn/CR mới còn draft không tự vô hiệu baseline. Khi thay đổi được đưa vào áp dụng đúng scope, hoặc căn cứ cũ được xác minh không hợp lệ, impact review các WP/decision phụ thuộc; reuse có lý do, chặn đúng phần bị ảnh hưởng theo policy.
36: - Cờ hiệu lực active/needs-impact-review/superseded không sửa verdict/quyết định lịch sử. Output trễ không được đổi nhãn để đóng acceptance mới; giữ artifact và quan hệ thay thế.
37: - Planning mới dùng task/source/quyết định cũ hoặc không có Coordinator: không đòi role/round/exposure metadata điều phối. Nếu nhận contract lạ, giữ bản gốc/provenance, xác định trường thực hiểu và phần thiếu; chỉ chặn claim phụ thuộc. Không tự nhận metadata thiếu là đã đạt.
38: - Planning cũ vẫn nhận WP/source/acceptance thông thường từ bản mới; adapter/caller giữ phần mở rộng có nguồn nếu được giao. Không yêu cầu bên cũ hiểu `/1`; không âm thầm bỏ trường ảnh hưởng quyền/expected để báo tương thích.
39: - Cài riêng package này phải đủ lập kế hoạch; sau rollback giữ artifact, đánh giá khả năng đọc/schema và đáp ứng baseline, chuyển đổi có nguồn hoặc Not Run cho claim phụ thuộc. Version contract khác version package; không bắt artifact cũ đổi định dạng chỉ vì nâng minor.
40: 
41: ## Phép kiểm và claim
42: 
43: Mỗi check ghi candidate, môi trường, observer, expected/actual/evidence và giới hạn. Tách cấu trúc, fixture contract, hành vi agent, tích hợp sync/adapter và quan sát hiệu quả. Fixture pass không chứng minh runtime; exit 0 không tự thành acceptance.
44: 
45: Với kế hoạch cài/cập nhật package: candidate nguồn đã commit và sạch trong phạm vi công cụ đồng bộ kiểm; đích tách biệt, baseline đích được lưu, preview trước apply và một sync mỗi lần. Nếu ghi dở, đối soát file/temporary lock và phục hồi package cùng lock từ baseline trước retry; preview/nâng cấp thường không chứng minh rollback. Dùng runbook/công cụ thực tế của dự án, không giả định sync có transaction hoặc rollback tự động.
46: 
## Corrected README example

```text
delivery-planning -> 2.1.0: +3 ~0 -0
  ADD SKILL.md
  ADD agents/openai.yaml
  ADD references/plan-handoff.md
ui-design-system -> 1.0.1: +3 ~0 -0
  ADD SKILL.md
  ADD agents/openai.yaml
  ADD references/ui-craft-checklist.md
Preview only. Add --apply to write packages and lock.
```