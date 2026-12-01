# Phương án xử lý và bổ sung sau đánh giá quy trình phối hợp

Ngày: 30/11/2026, Asia/Bangkok. Căn cứ: [báo cáo 28 phát hiện](2026-11-30-ruflo-governance-review.md) và [evidence](2026-11-30-ruflo-governance-evidence.json). Đã đối chiếu lại: SHA-256 của cả 20 tệp trong candidate vẫn khớp đợt đánh giá trước.

Đây là hướng dẫn triển khai và các nội dung đề xuất để review; chưa áp dụng thay đổi vào skill, công cụ hoặc dự án sử dụng. Các mẫu trạng thái, trường dữ liệu và cấp duyệt bên dưới là thiết kế đề xuất, không phải API hiện có của Ruflo và không tự cấp quyền cho người/agent.

## 1. Phương án khuyến nghị

Xử lý theo năm đợt: **khôi phục khả năng kiểm → thống nhất quyền và trạng thái → chuẩn hóa nguồn/CR/mockup → bổ sung contract điều phối → pilot và phát hành có kiểm soát**. Ưu tiên chốt các quy tắc có ảnh hưởng chéo trước khi biên tập từng skill.

Giữ phân chia trách nhiệm sau:

| Nơi sở hữu | Nội dung nên đặt |
| --- | --- |
| Skill chung | Phương pháp phân tích, handoff, kiểm chứng, ghi evidence; nguyên tắc xác định quyền và giữ phạm vi |
| Profile/policy của dự án | Ai duyệt gì; CR áp dụng cho công việc nào; Ready/Done; ngưỡng họp; người dự phòng; nơi lưu artifact |
| Registry/adapter dự án | Lệnh thật, runtime, role, model/effort, workdir, capability, schema được runtime hỗ trợ |
| Hồ sơ của từng task | Yêu cầu người dùng, phạm vi được giao, candidate, nguồn expected, approval, attempt, output và kết quả tiếp nhận |

**Giữ yêu cầu duyệt mọi thay đổi tại các dự án đã lựa chọn policy đó.** Với kho dùng chung, không mặc định mọi dự án khác phải có cùng chức danh, router, HTML tool hoặc chuỗi ký duyệt. Skill phải làm theo policy được dự án/task chỉ định và chỉ dẫn có thẩm quyền trong phiên; một mẫu profile chưa được tiếp nhận không tự trở thành quy định bắt buộc.

Không chọn phương án “bỏ validator”, chép toàn bộ reference QC sang mọi package, thêm một lớp điều phối mới, hoặc bắt mọi báo cáo phải tạo feature spec. Những cách đó không giải quyết nguyên nhân của các phát hiện.

## 2. Những quyết định cần ghi thành policy

Các quyết định sau cần được chốt trong dự án sử dụng khi triển khai; không cần chờ chúng để sửa lỗi định dạng, kiểm đường dẫn hoặc chuẩn bị tài liệu ở kho chung.

| Quyết định | Khuyến nghị | Người có thẩm quyền cần xác nhận tại dự án |
| --- | --- | --- |
| Lead tổng và Host có phải một vai trò? | Dùng một tên chuẩn cho người chấp nhận bàn giao; nếu khác phải ghi ranh giới | Owner/PM theo ủy quyền hiện hành |
| Ai được phê duyệt đề xuất của agent? | Các gate yêu cầu con người phải có xác nhận từ người được chỉ định; output CLI chỉ là đầu vào review | Owner |
| Khi nào phải tạo CR? | Giữ policy “mọi thay đổi” nếu đã chốt; làm rõ ranh giới bản nháp, công việc đọc/phân tích và thay đổi vào baseline | Owner/PM + Tech Lead |
| Ai duyệt spec và mockup? | Spec và mockup là hai đối tượng duyệt riêng; mockup không tự duyệt lại nghiệp vụ | Người phụ trách nghiệp vụ + PM/BA Lead theo policy |
| Có chấp nhận lỗi đã biết không? | Nếu có, giữ verdict Failed và ghi quyết định tiếp nhận có điều kiện riêng | Người có quyền nhận rủi ro; Owner cho phần không được ủy quyền |
| Quy tắc tối đa 5 vòng áp vào đâu? | Một root issue, cộng dồn các attempt sửa của cùng vấn đề | Lead/Host + QA/QC |
| Ai điều phối khi mất Coordinator hoặc vắng người duyệt? | Người/ứng dụng dự phòng có quyền và thời hạn cụ thể; chỉ một điều phối đang nắm quyền dispatch | Owner/Host |
| Policy áp dụng cho dự án nào, từ phiên bản nào? | Ghi quyết định tiếp nhận, compatibility và task đang chạy được xử lý thế nào | Chủ dự án nhận nâng cấp |

## 3. Đợt 1 — Sửa lỗi có thể kiểm ngay

### A01 — Khôi phục frontmatter tương thích

**Chọn phương án ít thay đổi nhất:** giữ parser hiện tại; đưa năm entrypoint về đúng định dạng đang được repo hỗ trợ. Chưa cần thêm YAML parser hoặc dependency chỉ để nhận header mới.

```yaml
---
name: ten-skill
description: Mô tả một dòng, nêu rõ trigger và đầu ra.
---
```

Thực hiện ở `coordinator-intake`, `change-approval`, `ba-mockup-review`, `qa-test-design`, `qc-independent-verification`: đưa description về một dòng, bỏ trường version khỏi frontmatter theo schema hiện hành, lưu UTF-8 không BOM và newline phù hợp validator. Version tiếp tục được quản lý trong `catalog.json`. Nếu có nhu cầu chính đáng hỗ trợ metadata mở rộng, tách thành một thay đổi công cụ riêng với tương thích và kiểm thử tương ứng.

**Đóng A01 khi:** validator nhận đủ 15 package; suite không còn lỗi do header che mất kiểm nguồn. Không chỉ sửa entrypoint đầu tiên mà validator báo.

### A02 — Giữ package tự chứa, bỏ phụ thuộc chéo

Sửa bốn liên kết đã chỉ ra trong báo cáo. Với Coordinator, đưa danh sách trường policy tối thiểu vào reference ngay trong `skills/coordinator-intake/references/`; profile đầy đủ ở kho chỉ là tài liệu hỗ trợ tác giả. Mỗi package cài riêng phải đọc được hướng dẫn cần thiết từ nội dung của nó và policy thật của dự án được giao.

Phân trách nhiệm thay vì sao chép cùng một quy trình:

| Package | Giữ trong package | Bỏ yêu cầu phụ thuộc bắt buộc |
| --- | --- | --- |
| `coordinator-intake` | Intake, ledger, dispatch, theo dõi và chuyển quyết định leo thang | Không đòi profile của kho nguồn hoặc reference của package QC |
| `change-approval` | Vòng đời CR, thu approval, bàn giao review và quyết định | Không bắt cài QC chỉ để đọc quy trình CR |
| `ba-mockup-review` | Mockup, manifest, review và chuyển sai lệch có nguồn | Không sở hữu bản sao đầy đủ quy trình sửa lỗi QC |
| `qc-independent-verification` | Observation, evidence, retest, root issue và hướng dẫn resolution của QC | Reference QC nằm ngay trong package QC |

Ngưỡng họp và người ký cụ thể lấy từ policy dự án. Nếu một quy tắc thật sự phải có trong package thì mô tả đủ tại package đó theo trách nhiệm của nó; không thay liên kết hỏng bằng câu “xem skill khác” rồi vẫn thiếu nội dung bắt buộc.

**Đóng A02 khi:** mỗi package được sao chép/cài vào thư mục thử riêng, không có sibling hoặc `docs/` của kho, vẫn có đủ reference và qua kiểm boundary. Không bổ sung dependency resolver vào sync trong đợt sửa này.

### V03 và D01 — Encoding và metadata

Ở `tests/test_sync.py`, chỉ định `encoding='utf-8'` khi đọc/ghi catalog JSON; rà các lượt đọc/ghi text liên quan để cùng quy ước. `-X utf8` chỉ là phép chẩn đoán hoặc lựa chọn môi trường, không thay việc sửa chỗ đọc sai encoding.

Sửa README, catalog, CHANGELOG và roadmap: thống nhất release thực tế, giữ mục lịch sử `0.4.0`, sửa số nhóm và số quy tắc, nêu đúng phần chưa kiểm. Không ghi phát hiện đã “Resolved” chỉ vì đã viết khuyến nghị. Bước CI bổ sung không được thay kiểm package boundary đang có bằng kiểm đường dẫn tồn tại trong repo.

**Đóng V03/D01 khi:** encoding test chạy được dưới môi trường mặc định không phải UTF-8; metadata nhất quán và không còn tuyên bố vượt evidence.

## 4. Đợt 2 — Thống nhất quyền, Ready và Done

### G01 — Một ma trận thẩm quyền, phân biệt người với worker

Chuẩn hóa tên vai trò trong `profiles/project-template.md`, profile ITS/PBC, `coordinator-intake` và `change-approval`. Bảng sau là cấu trúc đề xuất; tên người và phần ủy quyền phải điền từ quyết định thật của dự án.

| Loại quyết định | Người chuẩn bị | Người quyết định trước thực hiện | Người kiểm sau |
| --- | --- | --- | --- |
| Sửa code trong phạm vi đã duyệt | Dev/Tech Lead | Lead kỹ thuật có thẩm quyền | Reviewer phù hợp; QC khi acceptance đòi độc lập |
| Kiến trúc/DB/API contract | Tech Lead | Các bên bắt buộc theo policy, kể cả Owner/PM nếu cần | Tech reviewer + QA/QC theo tác động |
| Spec/acceptance nghiệp vụ | BA | Chủ sở hữu yêu cầu hoặc người được ủy quyền | BA/QA đối chiếu nguồn và acceptance |
| Mockup | BA/Designer | BA Lead review; người được chỉ định duyệt sản phẩm | QA/QC đối chiếu đúng revision |
| Tiếp nhận bàn giao | Coordinator tổng hợp, QC cung cấp verdict | Host/Lead được chỉ định | Lưu quyết định tiếp nhận và giới hạn |
| Merge/deploy/release | Người phụ trách kỹ thuật/vận hành | Gate riêng của dự án | Smoke/rollback theo runbook |

Nguyên tắc cần bổ sung: role AI `Lead` không tự có quyền của Lead con người; người đề xuất không tự duyệt đề xuất; đổi nhãn hoặc đổi phiên không chứng minh đã có QC độc lập. Quyết định phê duyệt phải đối chiếu được với nguồn xác nhận có thẩm quyền và revision được duyệt.

### G02 — Duyệt đúng phần việc trước side effect

Thay luồng CR bằng:

```text
Draft → Submitted → Approved for implementation → Implementing
                                      ↓
                             Review / Verification
                                      ↓
                    Accepted / Accepted with waiver / Rejected
                                      ↓
                    Merge / apply / release theo gate riêng
```

`Submitted` có thể chuyển `Changes requested`, `Rejected` hoặc `Withdrawn`; trạng thái chờ người duyệt phải có owner và hạn phản hồi. Lập đủ danh sách người cần duyệt ở bước Submitted, lấy đủ approval trước phần triển khai chịu gate đó. Xác nhận sau review dùng để nghiệm thu kết quả, không thay approval trước thực hiện.

Tách **draft/proposal** khỏi việc cập nhật baseline: đọc tài liệu, phân tích, ước lượng và tạo đề xuất trong phạm vi được giao có thể là công việc chuẩn bị CR. Nếu policy dự án quản lý cả bản nháp thì theo policy đó. Giải thích rõ để không tạo vòng “muốn viết CR phải có một CR khác”. Việc ghi file trong sandbox, thay DB, đổi config, merge hay deploy có mức quyền khác nhau; approval cho thử nghiệm không cấp quyền apply vào môi trường dùng chung.

### G03 — Ready Gate phải tạo đầu ra Planning nhận được

Ở `requirements-analysis`, bổ sung: spec ID + revision; người duyệt spec; nguồn quyết định duyệt; trạng thái Approved; acceptance có thể kiểm; câu hỏi còn mở kèm phần công việc bị chặn. Với UI thêm mockup revision, review và approval tương ứng. Planning kiểm cùng các trường đó.

Phân biệt `Ready for estimation` và `Ready for implementation`: ước lượng/khám phá có thể xử lý phần thiếu và rủi ro theo scope được giao; không phải đã được phép implement. Chỉ phần work package có đủ quyết định cần thiết mới chuyển sang triển khai. Feature không UI không bị bắt tạo mockup; work item không phải feature không tự phải tạo F-xxx.

### G04 và Q05 — Tách chạy, kiểm, tiếp nhận và phát hành

| Lớp | Trạng thái đề xuất | Quy tắc |
| --- | --- | --- |
| Execution | Queued, Running, Succeeded, Failed, Unknown, Cancelled | Kết quả tiến trình/attempt; timeout có thể là Unknown |
| Verification | Passed, Failed, Not Run; Not Applicable có lý do | Giữ đúng quan sát của từng check; không sửa Failed vì muốn chấp nhận rủi ro |
| Acceptance | Pending, Accepted, Accepted with waiver, Rejected | Do người có quyền quyết định; waiver là artifact riêng |
| Release | Not requested, Pending, Authorized, Released, Rolled back | Theo gate môi trường/phát hành; không suy từ exit 0 |

Coordinator hiển thị Done nghiệp vụ khi có acceptance phù hợp với loại công việc; trạng thái có waiver phải hiện rõ điều kiện. Nếu native runtime chỉ hỗ trợ một tập trạng thái hẹp hơn, adapter giữ ánh xạ và ledger giữ chi tiết. Chưa giả định runtime có API cho các trạng thái đề xuất này.

| Loại công việc | Đầu ra tối thiểu để xem xét tiếp nhận |
| --- | --- |
| Phân tích/báo cáo | Đúng scope, có nguồn, phát hiện/giới hạn và file bàn giao; người nhận theo task |
| Spec/mockup draft | Có phiên bản, nguồn, phần chưa chốt; không nhận draft là thiết kế đã Approved |
| Planning | Work package, dependency, acceptance, rủi ro và câu hỏi chặn; không nhận plan là đã triển khai |
| Thay đổi code/config/DB | Đúng authorization, candidate/diff, kiểm theo tác động và acceptance dự án |
| Feature có UI | Spec/mockup đã duyệt theo policy, QA/QC đúng candidate và các gate liên quan |
| Incident | Ghi nhận, khoanh vùng/khôi phục trong quyền được giao, evidence và kế hoạch xử lý còn lại |

Waiver tối thiểu có: finding/check liên quan; candidate và phạm vi; Failed còn tồn tại; lý do/rủi ro; biện pháp giảm thiểu; người nhận rủi ro; owner xử lý; ngày hết hạn hoặc mốc xem lại; gate không được waive. Không mặc định mọi Critical/High đều có thể được Lead/PM chấp nhận.

## 5. Đợt 3 — Chuẩn hóa spec, mockup, CR và vòng sửa

### Q01–Q04 — Một nguồn expected cho đúng candidate

Mỗi lần kiểm phải định danh ba đối tượng khác nhau:

1. **Baseline đang có hiệu lực** cho phiên bản/hệ thống hiện tại.
2. **Target revision đã được duyệt** cho thay đổi sắp triển khai.
3. **Candidate thực tế đang kiểm**, gắn với baseline hoặc target tương ứng.

CR Approved cho phép thực hiện nội dung đã duyệt; nó không chứng minh implementation đúng, cũng không tự thay expected của mọi candidate cũ. Candidate mới thực hiện CR được kiểm theo target đã duyệt của CR, kể cả phiên bản mới chưa được phát hành. Cách này tránh vòng lặp “chỉ cập nhật expected sau nghiệm thu nhưng phải có expected mới để nghiệm thu”.

Quy tắc đề xuất thay câu “có CR Approved thì không ghi Finding”:

> QC đối chiếu actual với source revision được duyệt cho candidate đang kiểm. CR chỉ giải thích delta nằm trong scope của CR đó. Actual không đạt target hoặc có delta ngoài scope vẫn là Finding. Pending CR không tự làm mất hiệu lực của baseline hiện tại; phần chỉ bị chặn khi thiếu expected hợp lệ, candidate trộn thay đổi chưa duyệt hoặc có quyết định freeze cụ thể.

**Q02:** lập bảng nguồn theo loại nội dung: nghiệp vụ/quyền từ quyết định và spec có thẩm quyền; API/dữ liệu từ contract đã chốt; layout/tương tác từ mockup được duyệt trong scope; accessibility/bảo mật từ policy tương ứng. Khi hai nguồn mâu thuẫn, ghi conflict, phạm vi bị chặn và người chốt; không dùng quy tắc “mới nhất thắng” hoặc “PM ký HTML nên mọi chú thích đều là quyết định nghiệp vụ”.

**Q03:** chọn manifest phiên bản làm nguồn chính cho mockup; có thể giữ tên `VERSION` để chuyển tiếp nếu dự án đã dùng. `index.html` chỉ hiển thị trạng thái từ manifest, không giữ một chữ ký độc lập khác. Manifest nên có:

```json
{
  "schema_version": 1,
  "feature_id": "F-example",
  "revision": "r2",
  "spec_revision": "spec-r3",
  "content_snapshot": "snapshot-example",
  "change_request": "CR-example",
  "status": "Approved",
  "approval": {
    "actor_id": "project-approver",
    "decision_ref": "decisions/approval-example.md",
    "approved_revision": "r2"
  }
}
```

Đây là mẫu cấu trúc. Implementation cần thêm thời điểm, file inventory/digest và resolver thực tế. Hash phải định danh nội dung/asset được duyệt, không hash vòng cả chữ ký chứa chính hash đó. Sửa nội dung sau duyệt tạo revision mới; approval cũ chỉ có hiệu lực với revision cũ. Chuỗi `actor_id` tự ghi chưa chứng minh người đó đã phê duyệt: phải kiểm nguồn `decision_ref` theo cơ chế của dự án.

**Đóng Q01–Q04 khi:** CR đổi màu không che delta đổi quyền; CR pending không làm ngừng kiểm baseline hợp lệ ngoài quyết định freeze; manifest/HTML không đồng nhất được phát hiện; candidate cũ và candidate mới dùng đúng expected riêng.

### L01 — Một policy họp, quy định tại nơi sở hữu

Coordinator theo dõi việc triệu tập và biên bản; Lead cung cấp hướng sửa; QC giữ evidence/attempt. Các skill không lặp nguyên bảng quorum với nội dung khác nhau.

Khuyến nghị họp/trao đổi giải quyết khi có mâu thuẫn nguồn, chưa rõ hướng xử lý, tác động rộng hoặc hết ngưỡng sửa của dự án. Nếu quy trình 5 vòng được giữ, trước vòng 3 cần quyết định giải quyết được ghi; vòng 5 có PM/người được chỉ định; sau đó chuyển Owner. Nếu dự án chủ ý cần họp mọi vòng Failed, ghi rõ lựa chọn đó và bỏ bảng mặc định mâu thuẫn. Trao đổi bất đồng bộ được chấp nhận hay không cũng phải nói rõ.

### L02 — Đếm theo root issue, không theo ID CR mới

Lưu `root_issue_id`, `finding_ids`, `change_request_ids`, `attempt_no`, candidate, kết quả và quyết định chuyển vòng. Một vòng là một lượt thực hiện hướng sửa đã được phép và có retest kết luận về cùng vấn đề. Not Run do môi trường được ghi là lượt bị chặn, không tự tính thành một vòng sửa thất bại; gửi lại cùng output cũng không tạo vòng mới.

Đổi CR, tách task hoặc restart không reset counter. Một thay đổi mục tiêu/acceptance tạo decision/version mới và liên kết lịch sử; không viết lại các verdict trước. Vượt 5 vòng chỉ được tiếp tục theo quyết định của người có thẩm quyền, có điều kiện và mốc kiểm mới.

### L03 — Cho triage trước khi đủ hồ sơ fix

Thêm nhánh `Observed → Triage → Confirmed/Needs evidence → Authorized fix → Retest`. Người báo phải có thể gửi quan sát ban đầu dù chưa biết root cause, owner sửa hoặc cách tái hiện ổn định. Lead/đầu mối incident nhận owner triage, bổ sung evidence và quyết định xử lý theo quyền đã có.

Giữ yêu cầu hồ sơ đủ trước giao fix dài hạn; dùng giá trị “chưa xác định” kèm owner/deadline thay vì cấm chuyển tiếp. Không mặc định High nếu điều đó hạ thấp tác động Critical đã quan sát; ghi mức tạm thời và căn cứ. Việc dừng tác vụ, cô lập hay rollback khẩn phải theo runbook/quyền incident, không được skill tự cấp quyền production.

## 6. Đợt 4 — Bổ sung contract điều phối và phục hồi

### I01 — Định nghĩa envelope tối thiểu; giữ lệnh thật tại adapter

Đưa contract dùng chung vào `skills/coordinator-intake/references/ruflo-interface.md`; đừng chỉ nói “schema ở registry” mà thiếu danh sách trường và cách đối chiếu. Phân biệt trường bắt buộc theo loại công việc; ví dụ task chỉ đọc không cần scope ghi.

| Nhóm | Trường/ý nghĩa cần có |
| --- | --- |
| Định danh | schema version, REQ/task, root issue nếu có, attempt/run ID, correlation ID |
| Phạm vi | mục tiêu, loại công việc, nguồn context, file/resource được phép đọc/ghi |
| Candidate | repo/workspace, revision hoặc snapshot có định danh, workdir |
| Expected | acceptance/test inventory revision, baseline/target, approval references |
| Binding | role, runtime, CLI, model/effort dự kiến và giá trị effective quan sát được |
| Quyền | tool/môi trường được giao, giới hạn side effect, secret references |
| Vận hành | deadline, timeout, cơ chế status/cancel/retry mà adapter thực sự hỗ trợ |
| Kết quả | execution state, exit khi có, output/artifacts/evidence, phần chưa làm và giới hạn |

Mapping có nhãn BA/Dev/QC chưa chứng minh CLI chạy đúng. Adapter dự án phải lấy được bằng chứng phù hợp từ process/native task/worker report; nếu một giá trị effective không quan sát được, ghi chưa xác minh. Chưa có runtime/capability thì báo phần không chạy được và tiếp tục công việc độc lập trong scope hiện hành; không tự cài launcher hoặc chuyển sang model/runtime khác.

### I02 — Xử lý timeout theo trạng thái chưa biết

Luồng phục hồi cần triển khai:

```text
Lưu dispatch intent + attempt ID
    → Gọi worker
    → Nhận được kết quả: đối chiếu run/candidate/output
    → Timeout/mất kênh: ghi Unknown, query trạng thái theo attempt
        → Còn chạy: theo dõi hoặc yêu cầu cancel theo quyền
        → Đã xong: thu output và kiểm side effect
        → Đã dừng: đánh giá khả năng resume/retry
        → Chưa biết: giữ Blocked, giao owner điều tra
```

Attempt mới luôn có ID mới; lần gửi lại cùng dispatch intent cần cơ chế deduplicate. Chỉ cho replay cùng tác vụ khi adapter xác nhận khả năng idempotent hoặc đã đối soát tác động. Có idempotency key không tự làm một công cụ bất kỳ trở nên idempotent. Cancel request không đồng nghĩa worker/server đã dừng; cần trạng thái xác nhận và kiểm phần đã áp dụng.

### I03 — Ledger bền vững, đủ cho restart và đồng thời

Khuyến nghị ledger trong document/runtime root của dự án, không dùng session memory làm nguồn duy nhất. Có thể là file event với cơ chế single writer/lock hoặc DB transaction tùy dự án; không bắt thêm một nền tảng lưu trữ.

Ghi event trước dispatch và khi chuyển trạng thái: event ID, task/attempt, sequence, thời điểm, actor, candidate, quyết định và artifact ref. Dùng ID duy nhất/namespace; nếu cần số REQ tăng dần để hiển thị thì allocator phải kiểm đồng thời. Quan hệ REQ → F/CR/WP/FND → attempt/test/acceptance cần truy vấn lại được. Sai bản ghi được sửa bằng event đính chính có tham chiếu, không xóa lịch sử.

### I04 — Backup và vắng người duyệt

Trong profile thêm: Coordinator chính/dự phòng; ai kích hoạt chuyển giao; thời điểm/hạn quyền; chủ ledger; cách thu output task đang chạy; người thay cho từng gate con người; thời hạn và cấp leo thang kế tiếp. Mốc dưới/trên 4 giờ là lựa chọn dự án, không để nhánh trên 4 giờ rỗng.

Chuyển giao phải đánh dấu ai có quyền dispatch hiện tại và ngăn hai bên cùng giao cùng task. Khi Coordinator chính trở lại, reconcile ledger/task trước nhận lại. Trường hợp không có backup có quyền thì giữ Blocked và báo đúng người; không tự nâng quyền cho Lead/worker.

### I05 — Context, log và quyền tối thiểu

Handoff chỉ mang context cần thiết, phân biệt nội dung người dùng đã giao với tài liệu/log/HTML có thể chứa chỉ dẫn không tin cậy. Secret dùng reference, không chép token/connection string vào prompt/evidence. Log nguyên văn khi cần phải có quy tắc lọc, nơi lưu và quyền truy cập; audit không đồng nghĩa công khai dữ liệu thô.

Adapter truyền tham số bằng cấu trúc/argv phù hợp, không ghép nội dung yêu cầu thành shell command. Registry/capability lấy từ nguồn dự án được chỉ định; worker không tự sửa binding, tăng quyền hoặc đổi môi trường để vượt lỗi. Trước lưu report kiểm đích thực, link/junction và rule dự án; với phạm vi công việc này báo cáo luôn nằm ngoài `.codex`.

## 7. Đợt 5 — Tương thích, onboarding, mockup và evidence

### S01 — Chọn version theo trạng thái đã phân phối thật

Khuyến nghị giữ skill nền không bắt thêm governance khi dự án chưa tiếp nhận. Các dự án dùng governance chọn policy rõ và các package governance phù hợp. Nếu vẫn giữ gate mới bắt buộc trong một skill đã phát hành, coi là thay đổi phá tương thích, tăng major và viết migration.

Trước chốt version, đối chiếu release/tag và lock ở dự án đã nhận: candidate chưa commit ở kho chung không chứng minh chưa có ai dùng bản chép tay. Package mới chưa từng phân phối có thể chuẩn hóa version ban đầu; đã phân phối thì không gán lại cùng version cho bytes khác. Không tự sửa lock/hashes để qua bảo vệ sync.

Compatibility matrix cần ít nhất: chỉ nâng QA; chỉ nâng QC; nâng BA/mockup nhưng QA/QC giữ cũ; nâng governance; rollback về baseline trước; task đang chạy theo policy cũ. Mỗi tổ hợp nêu hỗ trợ, adapter cần có hoặc điều kiện dừng phần phụ thuộc.

### S02 — Onboarding có đường bootstrap và pilot trước production

Thứ tự đề xuất:

1. Kiểm repo/root/quyền hiện hành, lưu các thay đổi sẵn có; xác định runtime/project adapter thật.
2. Chuẩn bị profile draft, document root, vai trò và policy. Bootstrap được làm trong scope thiết lập được giao; không bắt hệ thống đã vận hành hoàn chỉnh mới cho phép thiết lập nó.
3. Review và chọn release/commit skill; kiểm cấu trúc; preview danh sách package sẽ nhận.
4. Cài vào project pilot/workspace thử; gắn adapter/profile theo quy trình dự án; gọi smoke test bằng task trung tính, chưa dispatch production.
5. Chạy pilot các nhánh quan trọng; ghi actual/candidate/giới hạn và quyết định tiếp nhận.
6. Chốt policy/named approvers, commit skill + lock và adapter phù hợp; sau đó mở đường công việc thật trong phạm vi đã đạt.

Ví dụ lệnh, chạy **từ checkout nguồn đã review và sạch**, với project pilot đã tồn tại bên ngoài checkout:

```powershell
$pilotProject = '../project-pilot'
python tools/skills.py validate
python -m unittest discover -s tests -v
python tools/skills.py sync --project $pilotProject --skill coordinator-intake --skill change-approval
# Sau review preview, thực hiện trong lượt tiếp nhận đã được giao:
python tools/skills.py sync --project $pilotProject --skill coordinator-intake --skill change-approval --apply
```

Đoạn lệnh chỉ minh họa, chưa được chạy trong lượt hướng dẫn này. Chỉ dùng sau khi A01/A02 đã sửa và các package độc lập. Nếu PATH không có Python thật thì chọn interpreter được môi trường cấp; không tự cài từ alias. Sync không tự sửa registry/AGENTS và không chứng minh routing hoạt động.

### S03 — Rollback giữ artifact, đánh giá lại khả năng dùng

Thay câu “evidence format mới vẫn hợp lệ” bằng: giữ nguyên artifact/provenance; đánh giá riêng tính đọc được theo schema, sự đúng đắn của observation và mức đáp ứng acceptance của baseline nhận rollback. Chỉ dùng lại khi có căn cứ; nếu không thì ghi cần chuyển đổi hoặc Not Run cho gate liên quan. Rollback package + lock đồng bộ theo quy trình repo; không suy rollback skill là đã hoàn tác code/DB/side effect.

### U01 và U02 — Mockup đúng stack, test không tự thêm yêu cầu

Cho dự án chọn một cách render rõ: HTML/CSS tĩnh hoặc build/export từ component thật. Hợp đồng bàn giao có entry HTML, asset inventory, component/token version, lệnh build/mở, chế độ offline khi yêu cầu và các state được thể hiện. Design system tối thiểu cần có trước khi duyệt mockup; skill UI có thể hỗ trợ cả chuẩn bị design system lẫn review sau đó, không bắt chạy sau mockup trong mọi trường hợp.

QA lấy hành vi từ nguồn đã chốt. Retry, disable form, confirmation và permission UI được xác định theo contract và rủi ro gửi lặp; không mặc định mọi Error phải có Retry hoặc mọi Loading phải disable form. Trạng thái không áp dụng ghi lý do. Keyboard/focus, accessibility, responsive và response trễ vẫn được kiểm theo policy/tác động, dù hình mockup không diễn tả đủ.

### V01 và V02 — Pilot theo đúng version, có ca âm

Thay boolean pilot chung chung bằng hồ sơ theo skill version/hash, dự án, task/candidate, runtime/tool, ca kiểm, expected, actual, evidence, verdict và giới hạn. Có thể giữ summary trong roadmap, nhưng summary phải dẫn tới hồ sơ. Nếu catalog không sở hữu dữ liệu pilot thì bỏ quy ước trường `pilot` không tồn tại và chỉ rõ nơi sở hữu hồ sơ. Không cần thêm metadata schema mới chỉ để làm bảng xanh.

Đợt pilot tối thiểu cần bao phủ: cài package riêng; công việc báo cáo và feature; thiếu approval; delta ngoài CR; xung đột mockup/spec; Failed với waiver; giới hạn vòng sửa; timeout sau side effect; restart/đồng thời; Coordinator/approver vắng; upgrade một phần và rollback. Có thể dùng test harness cho phần máy và phiên review độc lập khi task/policy yêu cầu; không cần tạo thêm đội agent chỉ để đủ vai trò trên giấy.

Không đóng V02 bằng kiểm câu chữ. Ca âm phải khiến hệ thống phát hiện thiếu/sai trạng thái; sau bỏ lỗi, đường đúng phải chạy lại được. Nếu không có runtime phù hợp thì ghi Not Run cho phần runtime, vẫn hoàn tất static/schema checks đã được giao.

## 8. Backlog ánh xạ đủ 28 phát hiện

Mỗi dòng là một đầu việc có điều kiện kết thúc. Chủ trì dưới đây là vai trò đề xuất, chưa gán tên người hoặc giao việc ra ngoài.

| ID | Nơi sửa/bổ sung chính | Chủ trì | Điều kiện đóng |
| --- | --- | --- | --- |
| A01 | 5 entrypoint SKILL.md | Maintainer | 15 package validate; không còn lỗi header che kiểm khác |
| A02 | Coordinator/CR/mockup và reference nội bộ tương ứng | Maintainer | Cài riêng không cần sibling/docs; boundary checks đạt |
| G01 | Profile template, ITS/PBC, Coordinator, change-approval | Owner/Host + Maintainer | Một ma trận quyền; phân biệt người duyệt và role CLI |
| G02 | change-approval và bảng gate dự án | Tech Lead + người duyệt nghiệp vụ | Thiếu approval bắt buộc thì chưa có side effect chịu gate |
| G03 | requirements-analysis, delivery-planning | BA Lead + PM | Ready đầu ra khớp đầu vào Planning; spec có người duyệt |
| G04 | Coordinator và policy work item | Host/PM | Báo cáo/plan/feature có gate Done đúng loại |
| Q01 | QC, mockup, policy CR | QA/QC + Lead | CR đúng scope không che delta ngoài phạm vi hoặc actual sai target |
| Q02 | BA/mockup/QA/QC và bảng nguồn dự án | BA Lead + chủ contract | Mâu thuẫn nguồn có resolver theo nội dung/thẩm quyền |
| Q03 | Mockup, VERSION/manifest, QA/QC | BA + QA/QC | Approval gắn revision; HTML/manifest bất đồng bị nhận ra |
| Q04 | QA/QC và policy freeze | PM + QA/QC | Candidate baseline hợp lệ không bị pending CR chặn vô điều kiện |
| Q05 | Resolution loop, Coordinator, acceptance policy | Host/Owner + QC | Waiver có quyền/phạm vi/hạn; Failed giữ nguyên |
| L01 | Resolution loop, CR, Coordinator, mockup | Lead + Maintainer | Một policy trigger/quorum, không còn bảng trái nhau |
| L02 | Resolution loop và ledger dự án | Chủ runtime + QC | Root issue/counter giữ qua restart, tách/gộp CR |
| L03 | Finding/triage policy | Lead/incident owner | Báo sự cố chưa đủ hồ sơ vẫn tới triage đúng quyền |
| I01 | ruflo-interface và adapter dự án | Chủ runtime | Input/output gắn role/candidate/run; effective binding có evidence |
| I02 | Contract status/cancel/retry của adapter | Chủ runtime/DevOps | Timeout được reconcile; không retry mù sau side effect |
| I03 | Contract ledger và lưu trữ dự án | Chủ runtime | Hai request/restart không trùng ID hoặc mất lịch sử |
| I04 | Profile backup/approver và recovery runbook | Host/Owner | Offline dài/vắng PM có đường xử lý và không dispatch trùng |
| I05 | Intake/handoff contract, adapter và log policy | Chủ runtime + Security | Context/secret/quyền và dữ liệu không tin cậy được giữ đúng ranh giới |
| S01 | catalog, adaptation, migration/compatibility | Maintainer + dự án nhận | Version phản ánh tương thích; upgrade một phần có kết quả xác định |
| S02 | Onboarding và profile bootstrap | Maintainer + pilot owner | Làm theo từ working directory khác không phải đoán; routing smoke trước intake thật |
| S03 | update-workflow và rollback policy | Maintainer + QA/QC | Giữ artifact nhưng không tự coi đủ điều kiện acceptance sau rollback |
| V01 | Hồ sơ pilot, roadmap, profile | Pilot owner + reviewer | Mỗi claim dẫn evidence đúng skill version/candidate |
| V02 | Harness/pilot hành vi cần thiết | QA/QC + chủ runtime | Ca âm bác bỏ claim sai, đường đúng xác minh lại; ghi đủ Not Run |
| V03 | tests/test_sync.py và lượt đọc/ghi liên quan | Maintainer | Test JSON tiếng Việt qua môi trường mặc định không UTF-8 |
| D01 | README, CHANGELOG, catalog, roadmap, onboarding | Maintainer | Metadata/lịch sử nhất quán, không tuyên bố đã sửa khi chưa kiểm |
| U01 | Mockup skill/checklist và adapter render | BA/Designer + FE Lead | Mockup mở được, đúng component/token version, assets đầy đủ |
| U02 | QA bảng state và mockup checklist | QA + BA/Designer | Không thêm Retry/disable khi thiếu nguồn; kiểm đúng contract và rủi ro |

## 9. Cách chia thay đổi và kiểm chứng

Khuyến nghị chia thành các nhóm diff có thể review riêng, vẫn giữ dependency giữa chúng:

1. **Định dạng/encoding/metadata:** A01, V03, D01; không trộn thay policy thẩm quyền vào đây.
2. **Tính tự chứa package:** A02; thu gọn trách nhiệm, reference cục bộ và kiểm cài riêng.
3. **Quyền/gate/nguồn:** G01–G04, Q01–Q05, L01–L03, U01–U02; cập nhật đồng bộ các chỗ mô tả cùng quy tắc.
4. **Contract/runtime:** I01–I05; kho chung sửa contract, dự án sử dụng sửa adapter trong công việc được giao riêng.
5. **Tiếp nhận/phát hành:** S01–S03, V01–V02; khóa version, pilot, compatibility và rollout.

Mỗi nhóm sửa skill phải cập nhật version/catalog/CHANGELOG và adaptation theo thay đổi cuối cùng. Những bước kiểm bắt buộc khi triển khai:

```powershell
python tools/skills.py validate
python -m unittest discover -s tests -v
git diff --check
```

Sau đó kiểm cài riêng và các nhánh hành vi bị thay đổi. Không chạy thêm toàn bộ hạ tầng ITS/PBC/UND để kiểm một lỗi header. Ngược lại, validator xanh không thay pilot role/CLI, timeout hoặc approval.

Hồ sơ đóng từng finding nên ghi `ID | candidate/skill version | thay đổi | phép kiểm | actual | evidence | giới hạn | người chấp nhận`. Chỉ đề xuất trạng thái `Proposed`, `Implemented`, `Verified`, `Accepted risk` hoặc `Deferred` trong backlog hiện có; nếu dự án có schema khác thì dùng schema đó. Tài liệu hướng dẫn này chỉ tương ứng `Proposed`.

## 10. Điều kiện mở rộng áp dụng

Chỉ chuyển sang rollout khi lỗi validator/package boundary/encoding đã hết; quyền và expected không còn mâu thuẫn; CR/waiver/Done có đường kết thúc rõ; các capability CLI cần dùng có bằng chứng đúng runtime; pilot đúng version đã hoàn thành phần bắt buộc của phạm vi rollout. P1 chưa xử lý phải chặn đường triển khai bị ảnh hưởng, không đổi nhãn xuống P2 để qua gate.

Các dữ liệu còn thiếu như tên người duyệt, registry thật, capability status/cancel, cơ chế backup và lock của dự án nhận cần lấy từ dự án đó khi triển khai. Không tự điền từ snapshot lịch sử hoặc giả định CLI có tính năng chưa được kiểm.

Tài liệu được lưu tại `reports/` của repo chuẩn sau khi kiểm đích thực ngoài `.codex`. Lượt này chỉ bổ sung hướng dẫn; chưa thay đổi 20 tệp đã đánh giá, công cụ sync/tests, registry hay policy dự án; chưa chạy lại suite hoặc Ruflo runtime vì chưa áp dụng sửa chữa.
