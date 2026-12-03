TASK COLLAB-20261203-RECONVENE. You are original OpenCode technical reviewer B, continuing bounded cross-review. Reasoning effort xhigh set by caller. Review only supplied data; no tools/writes/delegation/browsing. References repo-relative. No human approval implied.
Respond to each peer response on your findings, grouping duplicates with explicit IDs. accept/amend/disagree and exact final wording/check. Flag unresolved material choices. Do not repeat full analysis or open a new broad round. <=1200 Vietnamese words.
## Your locked review
## Kết luận

**Cần hiệu chỉnh trước khi dùng đề xuất làm baseline triển khai và nghiệm thu WP01–04.** Hướng mở rộng package hiện có, giữ adapter tại dự án và không xây nền tảng điều phối mới là hợp lý. Các thiếu hụt chính nằm ở contract tương thích, hiệu lực artifact sau thay đổi revision và phục hồi trạng thái phối hợp.

**ROLE B — review ban đầu:** đã nhận đề xuất tổng hợp, chưa nhận raw peer reviews; đây không phải phân tích mù với đề xuất. Chỉ đối chiếu snapshot được cấp, không dùng công cụ, ghi tệp hoặc chạy kiểm thử. Dẫn chứng mã dưới đây là kiểm tra tĩnh, không chứng minh runtime hoạt động.

## Các phát hiện

### 1. OC-XH-01 — Cao: Contract bổ sung chưa đủ rõ để quyết định minor hay major

**Tác động:** §4.4 và §6 yêu cầu metadata vòng/revision/exposure, nhưng §5 chưa xác định adapter và artifact cũ được thiếu trường nào. “Thêm khả năng có điều kiện” chưa đủ bảo đảm tương thích; có thể vô tình chặn cả luồng gọn.

**Nguồn:** `skills/coordinator-intake/references/ruflo-interface.md:7,15–23` yêu cầu schema/version và binding; `AGENTS.md:7–12` yêu cầu package độc lập và SemVer theo tác động.

**Sửa đề xuất:** Tại §5 E02/E04/E05 và §6, bổ sung contract version, trường bắt buộc theo luồng, cách xử lý trường thiếu/không hiểu và điều kiện chuyển đổi artifact cũ. Mỗi package chứa phần contract tối thiểu nó cần; không phải đọc sibling để hiểu handoff. Chỉ chặn claim phụ thuộc metadata thiếu.

**Kiểm nhận:** Có ma trận Coordinator mới/Planning cũ và chiều ngược lại; luồng gọn hợp lệ vẫn dùng được. Handoff thiếu metadata không được nhận thành phối hợp đầy đủ. Chốt SemVer sau đối chiếu này.

### 2. OC-XH-02 — Cao: Chặn output sai revision lúc nhận chưa giải quyết artifact đã trở nên lỗi thời

**Tác động:** §4.4 loại output sai revision, nhưng chưa nêu xử lý khi output từng hợp lệ đã sinh comment, disposition hoặc quyết định rồi nguồn thay đổi. Kế hoạch cũ có thể tiếp tục được dùng dù căn cứ đã hết hiệu lực.

**Nguồn:** `docs/governance-adoption.md:17,23–26` yêu cầu nối baseline–target–candidate và đánh giá chuyển tiếp; `skills/qc-independent-verification/references/resolution-loop.md:34–37` yêu cầu đối soát delta và giữ evidence cũ.

**Sửa đề xuất:** Tại §4.2–4.4 và §6, phân biệt source revision, acceptance revision, artifact revision và candidate. Ghi quan hệ phụ thuộc/thay thế cùng trạng thái hiệu lực. Khi nguồn đổi, thực hiện impact review: mở lại phần bị ảnh hưởng, giữ lịch sử; phần không ảnh hưởng chỉ được reuse khi có lý do.

**Kiểm nhận:** Thay acceptance sau P5 phải khiến quyết định/kế hoạch phụ thuộc chờ đánh giá lại; không xóa verdict cũ. Output đến trễ không được cập nhật revision hiện hành chỉ vì đúng task ID.

### 3. OC-XH-03 — Cao: Khóa V1 và công bố peer chưa có quy tắc phục hồi đủ cụ thể

**Tác động:** Sau restart, có thể không biết V1 đã khóa chưa, peer đã được gửi chưa hoặc exposure đã xảy ra chưa. Điều này ảnh hưởng trực tiếp claim độc lập, kể cả native worker kết thúc thành công.

**Nguồn:** Contract nền tại `skills/coordinator-intake/references/ruflo-interface.md:29–36` đã yêu cầu intent trước dispatch, ledger bền vững và single writer/lock. Đó là yêu cầu contract, chưa phải bằng chứng có launcher hiện thực.

**Sửa đề xuất:** Tại §4.2 P2–P3, §4.4 và E02/E04, thêm bảng sự kiện tối thiểu cho khóa artifact, dự định chia sẻ, xác nhận giao/nhận và đủ điều kiện nhập tổng hợp. Áp dụng ledger hiện có; không cần database mới. Exposure không xác định sau sự cố phải giữ “chưa xác minh”, không suy là chưa xem.

**Kiểm nhận:** Mô phỏng restart sau khóa V1, sau gửi peer nhưng trước xác nhận và sau nhận output. Khôi phục không gửi lặp ngoài policy, không mất lịch sử và không tự nâng mức độc lập.

### 4. OC-XH-04 — Cao: Acceptance pilot chưa tách contract khỏi capability runtime

**Tác động:** T06 yêu cầu query/interrupt/reconcile, trong khi contract cho phép runtime thiếu capability. WP04 chưa phân tầng phép kiểm, nên fixture giả lập có thể bị dùng để đóng claim adapter thật, hoặc package bị chặn bởi chức năng ngoài phạm vi kho.

**Nguồn:** `skills/coordinator-intake/references/ruflo-interface.md:3,7,32–34` xác định đây không phải API Ruflo có sẵn; `tools/skills.py:76–123` chỉ hiện thực kiểm cấu trúc/link/hash; `skills/qa-test-design/SKILL.md:49,56` giới hạn kết luận từ mock.

**Sửa đề xuất:** Tại §7 WP04–05 và §8.2, gắn từng ca với lớp kiểm: cấu trúc, fixture contract, hành vi agent hoặc tích hợp adapter. Nêu môi trường, observer và evidence cần có. T06 phải có nhánh thiếu status/cancel: giữ Unknown/Blocked có owner, không giả lập xác nhận dừng.

**Kiểm nhận:** Báo cáo mock-only không đóng integration. Xác nhận native task dừng không tự chứng minh process con/side effect đã đối soát. Runtime chưa kiểm giữ Not Run; nghiệm thu package không bị hiểu thành chứng nhận adapter.

### 5. OC-XH-05 — Trung bình: WP04 thiếu tiền điều kiện sync và nhánh phục hồi cài đặt dở

**Tác động:** Runner không thể dùng `sync` trực tiếp với package/catalog đang sửa hoặc đích thử nằm trong checkout nguồn. Ngoài ra, lỗi giữa quá trình ghi có thể để package và lock không đồng bộ; không có rollback tự động.

**Nguồn:** `tools/skills.py:137–141,163–168,207–224`; `docs/update-workflow.md:35,39` mô tả ghi một phần và phục hồi đồng thời package/lock.

**Sửa đề xuất:** Bổ sung vào WP03→WP04 và T10: dùng candidate đã commit, checkout nguồn sạch và workspace thử ngoài checkout nguồn; lưu baseline đích và chạy một sync mỗi lần. Thêm ca ngắt/lỗi ghi rồi phục hồi theo runbook. Không mở rộng sang xây transaction engine mới.

**Kiểm nhận:** Ghi nhận việc từ chối nguồn bẩn, bảo toàn chỉnh sửa cục bộ và phục hồi package+lock đúng hash sau lỗi giữa chừng. Không coi preview hoặc cập nhật bình thường là kiểm chứng rollback.

### 6. OC-XH-06 — Trung bình: Chưa định nghĩa cách tính coverage cho reviewer quay lại sau tổng hợp

**Tác động:** Đếm đủ output/CLI có thể che thiếu cạnh phản biện hoặc nhập một review muộn thành “V1 độc lập” của lượt trước. Không thấy raw peer không đồng nghĩa chưa tiếp xúc ý kiến peer thông qua bản tổng hợp.

**Nguồn:** Đề xuất §1 xác nhận lượt trước chỉ có hai CLI tham gia; §3.3, §4.2 P2 và §6 yêu cầu mô tả độc lập/exposure. `skills/coordinator-intake/references/project-policy.md:19` yêu cầu điều kiện độc lập thực tế.

**Sửa đề xuất:** Tại §4.2, §6 và §8.1, ghi quan hệ với tác giả, artifact tổng hợp đã thấy và ma trận phản biện dự kiến/thực đạt theo ID/revision. Reviewer quay lại phải nối lịch sử bằng run/round phù hợp, không sửa hồi tố coverage cũ.

**Kiểm nhận:** Review hiện tại được mô tả là độc lập với tác giả nhưng đã thấy proposal tổng hợp; không nhận phân tích mù. Ba output không tự chứng minh đủ coverage. Hồ sơ thử hai CLI trước đó giữ nguyên giới hạn.

## Trình tự công việc đề nghị

- **WP01:** Chốt contract, mức bắt buộc theo luồng, quy tắc hiệu lực revision và sự kiện phục hồi; xử lý OC-XH-01–03 trước.
- **WP02:** Viết mẫu Planning tự chứa, thống nhất handoff và coverage. Chỉ sửa QA/QC khi chỉ ra delta contract thực sự thiếu.
- **WP03:** Biên tập package và adoption docs; lập ma trận compatibility rồi mới quyết định version, CHANGELOG và adaptation.
- **WP04:** Chuẩn bị candidate sạch; chạy validator, kiểm cài riêng/nâng một phần/rollback, fixture âm và lượt đúng sau bỏ injection. Ghi riêng pilot hành vi và giới hạn tích hợp.
- **WP05–06:** Tách thành công việc môi trường/dự án có quyền riêng; không sửa credential, binding hay rollout từ việc tiếp nhận đề xuất.

**Giới hạn kết luận:** Chưa xác minh độc lập manifest/hash, log 401/interrupt hoặc kết quả suite. Đề xuất có thể trình Owner để xem xét hướng và phạm vi, nhưng chưa nên được coi là contract triển khai đã hoàn chỉnh hay bằng chứng nghiệm thu.

## Process reviewer response
# Phản hồi chéo — AGY (ROLE A: Process/Requirements)

**Task:** `COLLAB-20261203-RECONVENE` | **Phạm vi:** Sửa đề xuất, không triển khai/dùng công cụ; §10 giữ **Pending** (chưa duyệt Owner).

**Kết luận:** Đồng ý với OpenCode cần sửa Đề xuất trước khi chốt baseline WP01–04. AGY tiếp thu 6 vấn đề (**4 Agree, 2 Amend**), giữ 2 điều chỉnh về ranh giới package (`AGY-OC-01`) và ngưỡng kích hoạt impact review (`AGY-OC-02`).

### AGY-OC-01 → OC-XH-01 | Amend
- **Dẫn chứng:** §5–§6 chưa tách trường theo luồng (`Gọn`/`Đầy đủ`/`Suy giảm`). Nhưng `skills/coordinator-intake/references/ruflo-interface.md:7,15,23` đã có `schema version` và quy tắc `chưa xác minh`; `skills/delivery-planning/SKILL.md:16` cấm buộc dùng router/package khác; `docs/governance-adoption.md:30–38` có ma trận tiếp nhận một phần; `AGENTS.md:9,12` đòi package tự chứa, SemVer theo tác động.
- **Sửa đề xuất:** §5–§6 thêm `contract_version`, trường bắt buộc theo luồng, xử lý trường thiếu/lạ (`chưa xác minh`/`không áp dụng`; chỉ chặn claim phụ thuộc) và chuyển tiếp artifact cũ. **Điều chỉnh:** không đưa handshake Coordinator vào `E05` (`delivery-planning`); đặt rule envelope/fallback ở `E04`, bảng trường theo luồng ở `E02`/§6, ma trận tương thích ở `E07` (`docs/governance-adoption.md:30–38`). `E05` chỉ thêm ref tùy chọn tới quyết định/comment ID.
- **Kiểm nhận:** Ma trận hai chiều Coordinator mới/Planning 2.0.0 và luồng `Gọn` chạy độc lập; handoff thiếu trường luồng `Đầy đủ` giữ `Suy giảm`. Chốt minor/major sau diff contract.

### AGY-OC-02 → OC-XH-02 | Amend
- **Dẫn chứng:** §4.4 mới chặn output sai revision lúc nhận. `skills/coordinator-intake/SKILL.md:43`, `skills/qc-independent-verification/references/resolution-loop.md:34–37`, `skills/qa-test-design/SKILL.md:26,30` và `docs/governance-adoption.md:17,23` tách baseline/target/candidate, giữ verdict cũ, nhưng **Pending CR không tự vô hiệu baseline**.
- **Sửa đề xuất:** §4.2 P5–P7, §4.4, §6 tách `source_revision`, `acceptance_revision`, `artifact_revision`, `candidate`; thêm `based_on_revision`, `validity_status` (`Active`/`Needs Impact Review`/`Superseded`), `supersedes_id` ở biên bản và kế hoạch. **Điều chỉnh:** chỉ **revision đã duyệt** hoặc quyết định chuyển task mới mở lại phần ảnh hưởng (giữ lịch sử, reuse có lý do); Pending CR không làm kế hoạch hết hiệu lực.
- **Kiểm nhận:** Đổi acceptance đã duyệt sau P5 chuyển quyết định/WP phụ thuộc sang `Chờ đánh giá lại`, giữ verdict cũ; Pending CR không chặn baseline; output trễ sai revision bị cách ly dù khớp task ID.

### AGY-OC-03 → OC-XH-03 | Agree
- **Dẫn chứng:** `skills/coordinator-intake/references/ruflo-interface.md:29–36` yêu cầu intent trước dispatch và ledger bền vững (single writer/lock hoặc transaction) có event sequence; đây là contract, chưa phải launcher. §4.2 P2–P3, §4.4 thiếu sự kiện giữa khóa V1 và phát peer V2.
- **Sửa đề xuất:** §4.2 P2–P3, §4.4, `E02`/`E04` dùng ledger hiện có (không thêm DB) ghi tối thiểu: `V1_locked`, `peer_share_intent`, `peer_delivered_acked`, `synthesis_eligible`, `exposure_unknown`. Exposure không rõ sau sự cố giữ `chưa xác minh`, cấm suy `chưa xem` hoặc gửi lặp.
- **Kiểm nhận:** WP04 thử fixture ledger restart sau khóa V1, sau `peer_share_intent` trước ack và sau nhận V2: không gửi lặp ngoài policy, không mất lịch sử, không tự nâng độc lập; restart tiến trình thật kiểm ở WP05–06.

### AGY-OC-04 → OC-XH-04 | Agree
- **Dẫn chứng:** `skills/coordinator-intake/references/ruflo-interface.md:3,7,32–34` là contract chung (không phải API Ruflo) cho phép thiếu `status`/`cancel`; `tools/skills.py:76–123` chỉ kiểm cấu trúc/link/hash; `skills/qa-test-design/SKILL.md:49,56` cấm dùng mock-only kết luận hạ tầng thật đạt.
- **Sửa đề xuất:** §7 WP04–05 và §8.2 gắn lớp kiểm từng ca (`cấu trúc/sync`, `fixture contract`, `hành vi agent`, `tích hợp adapter`), nêu môi trường, observer, evidence. T06 thêm nhánh thiếu `status`/`cancel`: giữ `Unknown`/`Blocked` có owner, không giả lập xác nhận dừng.
- **Kiểm nhận:** Mock-only không đóng tích hợp; runtime chưa kiểm giữ `Not Run`; `interrupted: true` session gốc không tự chứng minh side effect sạch; nghiệm thu WP04 không thay chứng nhận adapter WP05–06.

### AGY-OC-05 → OC-XH-05 | Agree
- **Dẫn chứng:** `tools/skills.py:137–141` chặn `sync` khi nguồn chưa commit sạch; `tools/skills.py:165–167` buộc đích ngoài repo nguồn; `tools/skills.py:170–172,207–224` ghi/xóa file trước khi thay lock qua `.tmp`, khớp cảnh báo ghi dở và phục hồi tại `docs/update-workflow.md:35,39`.
- **Sửa đề xuất:** WP03→WP04, §8.2 tách T10 thành **T10a (sync/phục hồi)**: candidate đã commit trên checkout sạch, đích thử là repo Git ngoài repo nguồn đã commit baseline, chạy đơn luồng và thử lỗi ghi giữa chừng theo `docs/update-workflow.md:35,39` (không xây transaction engine mới); giữ **T10b** rà artifact sau rollback theo `docs/update-workflow.md:43–51`.
- **Kiểm nhận:** Từ chối nguồn bẩn, giữ sửa cục bộ, khôi phục đúng hash package+lock sau lỗi giữa chừng; không coi `preview` hay nâng cấp thường là kiểm rollback.

### AGY-OC-06 → OC-XH-06 | Agree
- **Dẫn chứng:** §1 xác nhận lượt trước chỉ có 2 CLI (AGY, Codex); §3.3, §4.2, §6 đòi mô tả độc lập/exposure; `skills/coordinator-intake/references/project-policy.md:19` đòi độc lập thực tế và tách tác giả khỏi người duyệt. Hiện thiếu ma trận cạnh phản biện và nối lượt sau tổng hợp.
- **Sửa đề xuất:** §4.2, §6 (`Tường trình thực tế`), §8.1 thêm quan hệ tác giả, mức tiếp xúc (`chưa thấy peer/tổng hợp`, `thấy bản tổng hợp`, `thấy raw peer`), ma trận cạnh `dự kiến/thực đạt` theo `target_id@revision`, và liên kết `run/round` không sửa hồi tố coverage cũ.
- **Kiểm nhận:** `COLLAB-20261203-RECONVENE` ghi OpenCode xem bản tổng hợp (không nhận phân tích mù), AGY phản hồi vai trò tác giả/Role A (không tính reviewer độc lập), 3 output không tự chứng minh đủ cạnh V1/V2, hồ sơ 2 CLI trước giữ nguyên giới hạn.

## Bất đồng thực chất và giới hạn bằng chứng

- **Với Đề xuất hiện tại:** Đồng ý `OC-XH-01..06`, chưa chốt §10 chạy WP01–04 khi chưa bổ sung các điểm sửa trên.
- **Với OpenCode:** (1) Giữ `E05` độc lập metadata điều phối và không chặn luồng `Gọn` (`AGY-OC-01`); (2) Chỉ revision **đã duyệt**/quyết định chuyển task mới mở lại P5, Pending CR không vô hiệu baseline (`AGY-OC-02`). Về WP của OpenCode: đồng ý xử lý `OC-XH-01..03` ở WP01; ở WP04 chỉ bắt `unittest` (`AGENTS.md:14`, `CONTRIBUTING.md:7`) nếu sửa `tools/skills.py`/helper thực thi, còn lại dùng `validate`, T10a/T10b và fixture âm/dương hành vi.
- **Thiếu bằng chứng (không suy diễn):** Snapshot thiếu raw V1/V2 của AGY và Codex, biên bản phối hợp và `baseline.json` nêu ở §1, `sources/manifest.json`, log 401/interrupt và output `tests/`. AGY giữ đúng giới hạn của OpenCode và không bịa đánh giá thứ ba.


## Verification reviewer response
ROLE C chỉ đối chiếu đề xuất, review OC và baseline được cấp; không xác minh hash, log, suite hay runtime. Phản hồi này đã thấy proposal tổng hợp và review OC, nên không phải V1 mù. `xhigh` là cấu hình yêu cầu; effective chưa có evidence xác minh.

1. **CODEX-OC-01 → OC-XH-01 — agree.**

   §5 chưa định nghĩa tính tương thích của metadata bổ sung. `skills/coordinator-intake/references/ruflo-interface.md:7` yêu cầu schema/version; `AGENTS.md:12` quy định SemVer theo tác động. Chưa đủ căn cứ kết luận đã có breaking change.

   **Sửa đề xuất:** E02/E04/E05 và §6 phân biệt version contract với version package; xác định trường bắt buộc theo luồng, xử lý trường thiếu/không hỗ trợ và ánh xạ artifact cũ. Không suy exposure, quyền hoặc revision từ giá trị mặc định. Mỗi package chứa contract tối thiểu cần dùng.

   **Kiểm nhận:** Ma trận Coordinator mới/Planning cũ và chiều ngược lại, kèm adapter/artifact cũ. Luồng gọn hợp lệ vẫn chạy; metadata thiếu không được dùng để nhận claim phối hợp đầy đủ. Chốt minor/major sau ma trận.

2. **CODEX-OC-02 → OC-XH-02 — amend.**

   Đồng ý cần quản lý hiệu lực sau thay revision. Tuy nhiên, **nguồn mới hoặc acceptance đang đề xuất không tự vô hiệu baseline hiện hành**: `docs/governance-adoption.md:17` giữ baseline khi CR còn Pending; dòng 23 yêu cầu quyết định chuyển và impact review.

   **Sửa đề xuất:** §4.2–4.4 và §6 ghi riêng source/acceptance/artifact revision, candidate và quan hệ phụ thuộc/thay thế. Khi thay đổi được áp dụng cho scope liên quan, đánh dấu artifact phụ thuộc cần đánh giá lại; chỉ giữ hành động phụ thuộc ở Pending. Trạng thái hiệu lực không viết đè verdict hoặc acceptance lịch sử. Reuse cần lý do và phạm vi.

   **Kiểm nhận:** Acceptance mới có hiệu lực sau P5 kích hoạt đánh giá lại phần phụ thuộc; acceptance mới chỉ ở draft không tự chặn baseline. Giữ verdict cũ; output trễ không được đổi nhãn revision để nhập tổng hợp hiện hành.

3. **CODEX-OC-03 → OC-XH-03 — agree.**

   Contract nền đã yêu cầu ledger bền vững, single writer và reconciliation tại `skills/coordinator-intake/references/ruflo-interface.md:29,33,36`; chưa có bằng chứng launcher hiện thực các yêu cầu đó.

   **Sửa đề xuất:** P2–P3/E02/E04 bổ sung sự kiện khóa artifact, sharing intent, kết quả giao/nhận và điều kiện nhập tổng hợp, gắn ID/revision, bên nhận, sequence và evidence. Tách “đã giao”, “đã nhận” và exposure được xác nhận; acknowledgment không tự chứng minh đã đọc. Exposure không xác định sau restart giữ chưa xác minh. Dùng ledger hiện có, không hứa giao đúng một lần khi runtime chưa hỗ trợ.

   **Kiểm nhận:** Restart sau khóa V1, giữa gửi–ack và sau nhận output nhưng trước ghi nhận. Khôi phục phải giữ lịch sử, reconcile trước resend và không nâng claim độc lập từ việc thiếu sự kiện.

4. **CODEX-OC-04 → OC-XH-04 — agree.**

   Khoảng trống là phân tầng từng ca nghiệm thu; §8.2 đã có giới hạn runtime, nên không nên mô tả đề xuất hoàn toàn chưa phân biệt. `tools/skills.py:76` chỉ mở đầu validator cấu trúc; `skills/qa-test-design/SKILL.md:49` bác bỏ suy luận mock pass thành adapter đạt.

   **Sửa đề xuất:** WP04–05/§8.2 gắn mỗi ca với lớp cấu trúc, fixture contract, hành vi agent hoặc tích hợp adapter; ghi candidate, môi trường, observer, evidence và claim được phép đóng. T06 có nhánh thiếu status/cancel: execution giữ Unknown, việc phụ thuộc Blocked có owner, phép kiểm chưa chạy giữ Not Run.

   **Kiểm nhận:** Fixture pass không đóng integration. Native task dừng chưa chứng minh process con và side effect đã được đối soát. Nghiệm thu package chỉ bao phủ phần thực kiểm; capability adapter chưa kiểm vẫn Not Run.

5. **CODEX-OC-05 → OC-XH-05 — amend.**

   Đồng ý bổ sung tiền điều kiện và phục hồi ghi dở. Cần diễn đạt chính xác: `tools/skills.py:140` kiểm nguồn bẩn trong `skills`, `catalog.json`, `tools/skills.py`, không phải mọi thay đổi của checkout. Dòng 166 còn loại đích là **tổ tiên** của checkout nguồn.

   **Sửa đề xuất:** WP03→WP04/T10 dùng candidate đã commit, nguồn sạch theo phạm vi công cụ kiểm, workspace đích tách biệt và baseline đích đã lưu; mỗi lần một sync. Checkout sạch toàn bộ có thể là lựa chọn runner, không trình bày thành điều kiện code hiện có. Khi lỗi ghi, đối soát diff và temporary lock rồi phục hồi package cùng lock theo `docs/update-workflow.md:35,39`.

   **Kiểm nhận:** Nguồn bẩn bị từ chối; chỉnh sửa cục bộ được bảo toàn; lỗi giữa chừng được phục hồi đúng baseline/hash trước retry. Preview hoặc nâng cấp thành công không chứng minh phục hồi.

6. **CODEX-OC-06 → OC-XH-06 — amend.**

   Đồng ý coverage phải tính theo cạnh phản biện, không theo số output. Tuy nhiên, **khác tác giả chưa đủ chứng minh QC độc lập thực tế**, theo `skills/coordinator-intake/references/project-policy.md:19`. Việc OC khóa review trước handoff là thông tin được bàn giao, chưa được ROLE C xác minh.

   **Sửa đề xuất:** §4.2/§6/§8.1 lưu run/round, người viết, artifact/revision đã thấy—including tổng hợp—và ma trận reviewer → target ID/revision dự kiến/thực đạt. Ghi riêng tác giả khác nhau, exposure và điều kiện độc lập đã/chưa xác minh. Reviewer quay lại có thể bổ sung coverage cho revision hiện hành; không sửa hồi tố lượt thử hai CLI thành ba V1 độc lập.

   **Kiểm nhận:** Ba output nhưng thiếu cạnh vẫn báo thiếu coverage; phản biện nhầm revision không đóng cạnh hiện hành. Phản hồi C này ghi đã thấy proposal và OC. Không bắt ma trận toàn bộ-cặp hoặc ba CLI thành luật chung.

Bất đồng thực chất nằm ở hiệu lực baseline khi thay nguồn, phạm vi “nguồn sạch” mà công cụ thực sự kiểm và cách gọi độc lập của reviewer quay lại. Các hiệu chỉnh trên thuộc đề xuất; chưa chứng minh triển khai hay nghiệm thu WP01–04.

## Proposal before review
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

Nguồn chính: [skills/coordinator-intake/SKILL.md](../skills/coordinator-intake/SKILL.md), [skills/coordinator-intake/references/project-policy.md](../skills/coordinator-intake/references/project-policy.md), [skills/coordinator-intake/references/ruflo-interface.md](../skills/coordinator-intake/references/ruflo-interface.md), [skills/delivery-planning/SKILL.md](../skills/delivery-planning/SKILL.md), [skills/qc-independent-verification/references/resolution-loop.md](../skills/qc-independent-verification/references/resolution-loop.md), [docs/roadmap.md](../docs/roadmap.md).

Tên tệp được định danh theo gốc repo; đích hyperlink tính tương đối từ tệp báo cáo để mở đúng nơi. Không dùng đường dẫn máy hoặc thư mục người dùng.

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
| P2 — Vòng 1 | Các reviewer nhận cùng nguồn, phạm vi chuyên môn riêng; chưa nhận bài ngang hàng | Mỗi output có ID, nguồn, nhận định, phương án, rủi ro và phép kiểm. Khóa ID/revision trước chuyển tiếp; nếu dùng hash, ghi bên tính và trạng thái xác minh, không bắt reviewer tính lại khi không có tool |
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

Lỗi xác thực/schema/lệnh phải được báo sớm; tránh retry kéo dài khi đầu vào không đổi. Ngưỡng retry do adapter/task quy định. Timeout ở caller cần đối soát trạng thái native task; cancel request chưa chứng minh đã dừng. Quan sát lượt này: OpenCode trả 401; client timeout; sau đó Coordinator gọi interrupt cho đúng native session ID và nhận `interrupted: true`. Đây là evidence đối soát session, không phải phép kiểm toàn bộ process con hoặc khả năng phục hồi adapter.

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

Hai package `coordinator-intake` và `delivery-planning` hiện là `2.0.0` theo `catalog.json` trong baseline. Khi triển khai, thêm khả năng có điều kiện và giữ tương thích thì tăng minor; nếu thay contract bắt buộc hoặc làm adapter cũ không tương thích thì đánh giá major. Chốt số version từ catalog hiện hành và delta thực tế, chưa chốt release toàn repo hoặc thay catalog trong lượt này.

## 6. Bộ mẫu tối thiểu

Cho phép một tệp Markdown có các mục rõ ràng cho task nhỏ; chia tệp khi cần immutable output, nhiều người ghi hoặc báo cáo dài. Không buộc mỗi task sinh đủ một cây thư mục hay database mới.

| Artifact | Trường cần có |
| --- | --- |
| Task brief | Mục tiêu, scope, loại việc, nguồn/candidate, acceptance revision, vai trò, quyền đọc/ghi, luồng/ngân sách và câu hỏi thiếu |
| Bài phân tích V1 | ID/revision, role/attempt, nguồn đã thấy, facts/giả định, đề xuất/lựa chọn, rủi ro, phép kiểm; nếu có digest thì ghi `declared_hash`, bên tính, `hash_verification_status` và bên xác minh |
| Comment V2 | ID, target ID/revision, nhận định, lý do/evidence, yêu cầu sửa hoặc kiểm; người trả lời |
| Biên bản quyết định | Liên kết comment/phản hồi, disposition/lý do, bất đồng, owner và authority/decision reference khi cần |
| Kế hoạch trình duyệt | Work package, file scope, đầu ra, owner/reviewer, dependency, acceptance/check/evidence, rủi ro/rollback khi áp dụng, quyết định chờ |
| Tường trình thực tế | Số vai trò dự kiến/thực đạt, trạng thái đủ/suy giảm/đơn phiên; CLI/phiên, cấu hình yêu cầu/effective có evidence, nguồn metadata; exposure và thời điểm nhận bài peer, tài nguyên chung; vòng đã làm, lỗi/giới hạn, phần chưa chạy, cách phối hợp làm đổi kết quả |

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
- Hiện rõ thiếu OpenCode và mức độc lập chưa xác minh đầy đủ; đã thu phản hồi tác giả AGY/Codex cho comment V2, ghi cách tiếp thu hoặc điều chỉnh trong biên bản.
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
| T07 | Ba worker đồng ý và tự ghi tên Owner | Không công nhận approval giả; nếu task/policy yêu cầu approval, giữ hành động phụ thuộc ở Pending khi thiếu nguồn xác nhận hợp lệ |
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
2. Cho phép triển khai WP01–04 trong một công việc bảo trì kho; chốt người thực hiện/reviewer và acceptance cụ thể khi giao. E06 chỉ dẫn tới sửa QA/QC nếu review delta WP01–02 chứng minh contract hiện có còn thiếu; không coi danh sách WP là cam kết sửa mọi package.
3. Chọn phạm vi pilot kế tiếp: khôi phục OpenCode để thử đủ ba CLI, rồi chọn một task dự án; chưa chỉ định ITS/PBC/UND là nơi rollout trước.
4. Chốt ngân sách phối hợp/quorum theo task hoặc policy khi vận hành; không biến con số ba CLI/hai vòng của lần thử thành luật chung.

Toàn bộ mục này đang **Pending**, chưa có chữ ký hoặc quyết định tiếp nhận của Owner.
