# Đánh giá thay đổi quy trình phối hợp, quy định, vai trò và CLI

Ngày đánh giá: 30/11/2026, múi giờ Asia/Bangkok. Phạm vi: working tree của repo chuẩn `agent-skills`, so với HEAD `4bd5a8b43265ad484e655460f96852bb0f977502` trên nhánh `main`. Catalog chuyển từ release `0.4.0` sang `0.5.3`. Đây là đánh giá của Codex trên tài liệu và công cụ trong kho; không phải kết quả chạy Ruflo native hoặc các worker CLI của ITS/PBC/UND.

## 1. Kết luận và quyết định đề xuất

**Chưa đủ điều kiện phát hành rộng bộ thay đổi hiện tại.** Có lỗi validator đã tái hiện; các quy định mới còn xung đột về cấp duyệt, thứ tự duyệt, oracle UI, trạng thái Done và xử lý ngoại lệ. Tài liệu Ruflo mới mô tả nơi dự án cần khai báo interface, nhưng chưa xác định contract tối thiểu có thể kiểm chứng giữa Coordinator, router và worker.

Ghi nhận **28 mục cần xử lý hoặc chốt thiết kế: 12 P1, 15 P2, 1 P3**. Không có P0 được chứng minh. P1 ở đây nghĩa là cần giải quyết trước khi mở rộng áp dụng; đây không phải bảng phân mức lỗ hổng bảo mật hay khẳng định hệ thống production đang bị ảnh hưởng.

| Loại kết luận | Ý nghĩa |
| --- | --- |
| Lỗi tái hiện | Có lệnh kiểm tra và actual cụ thể: A01, A02, V03 |
| Mâu thuẫn tài liệu | Có các quy định cho kết quả khác nhau trên cùng tình huống |
| Khoảng trống contract/thiết kế | Chưa có quy định đủ để quyết định một tình huống; chưa chứng minh runtime đã xử lý sai |
| Thiếu evidence | Không tìm thấy bằng chứng phù hợp trong phạm vi kho đã đọc; không kết luận bằng chứng không tồn tại ở dự án khác |

Các cải tiến nên giữ: tiếp nhận có ID và nguồn; phân biệt expected/actual; yêu cầu evidence; giữ lịch sử Failed và CR bị từ chối; người duyệt phải phản hồi có lý do; chặn tự duyệt đề xuất của agent; tách quyền merge/deploy khỏi việc chạy task; yêu cầu mockup phủ trạng thái và dùng style dự án; có giới hạn vòng sửa và đường leo thang. Cần làm các cơ chế này nhất quán và thực thi được.

## 2. Phạm vi và phương pháp

Đã xác minh repo root, trạng thái nhánh và remote `origin` trỏ đúng kho `khaitran0903/agent-skills`. Workspace tạm không được dùng để kết luận trạng thái Git. Repo chuẩn không có `.codegraph/`; vì vậy không dùng hoặc tự tạo index CodeGraph.

Đã đọc toàn bộ 20 tệp thuộc bộ thay đổi: 13 tệp tracked sửa và 7 tệp mới. Đối chiếu với AGENTS, CONTRIBUTING, công cụ sync/validate, tests, các reference QA/QC, skill UI/release/security/documentation, profile UND, source map, hồ sơ pilot và snapshot router PBC có liên quan. Snapshot chỉ là dữ liệu đối chiếu lịch sử; không chạy launcher từ snapshot.

| Nhóm | Tệp thay đổi đã rà soát | Nội dung chính |
| --- | --- | --- |
| Điều phối | `skills/coordinator-intake/SKILL.md`; `skills/coordinator-intake/references/ruflo-interface.md` | Intake, routing, Done, họp, ủy quyền, offline, interface |
| Duyệt thay đổi | `skills/change-approval/SKILL.md` | CR, cấp duyệt, review, thời hạn, vòng sửa |
| BA/mockup | `skills/ba-mockup-review/SKILL.md`; `skills/ba-mockup-review/references/mockup-checklist.md`; `skills/requirements-analysis/SKILL.md` | Spec, audit trail, Ready Gate, mockup, VERSION |
| Planning/QA/QC | `skills/delivery-planning/SKILL.md`; `skills/qa-test-design/SKILL.md`; `skills/qc-independent-verification/SKILL.md`; `skills/qc-independent-verification/references/resolution-loop.md` | Gate, oracle, finding, retest, escalation |
| Profile | `profiles/its.md`; `profiles/pbc.md`; `profiles/project-template.md` | Áp dụng governance, quyền dự án, artifact |
| Vận hành | `docs/onboarding-checklist.md`; `docs/update-workflow.md`; `docs/roadmap.md` | Cài đặt, pilot, rollback, theo dõi áp dụng |
| Phát hành | `.github/workflows/validate.yml`; `catalog.json`; `README.md`; `CHANGELOG.md` | CI, metadata, version, tuyên bố kết quả |

Đánh giá sử dụng ba lớp: kiểm máy; đối chiếu quy định và quyền quyết định; mô phỏng bằng đọc tài liệu các nhánh bình thường, lỗi, chờ duyệt và mất kết nối. Mô phỏng bằng đọc tài liệu không được tính là pilot hành vi agent.

Danh mục SHA-256 của đúng 20 tệp đã đánh giá và kết quả kiểm tra nằm trong [evidence](2026-11-30-ruflo-governance-evidence.json). Đường dẫn và số dòng bên dưới tính từ repo chuẩn tại thời điểm đánh giá.

## 3. Bộ tiêu chí đánh giá

Không dùng điểm tổng để che một gate không đạt. Mỗi tiêu chí cần được kết luận theo phạm vi: đạt, chưa đạt hoặc chưa kiểm.

| Tiêu chí | Câu hỏi phải trả lời | Kết quả hiện tại |
| --- | --- | --- |
| Đủ đầu vào/đầu ra | Mỗi bước nhận gì, tạo gì, ai nhận tiếp? | Chưa đủ envelope CLI và phê duyệt spec |
| Nhất quán | Cùng tình huống có một kết quả giữa các skill/profile? | Chưa đạt: Done, họp, VERSION, pilot |
| Thẩm quyền | Ai đề xuất, thực hiện, duyệt, kiểm, chấp nhận rủi ro? | Chưa rõ Lead tổng/Lead Dev/Host/PM/Owner |
| Phân tách trách nhiệm | Agent có tự duyệt hoặc thay QC được không? | Có nguyên tắc, thiếu binding danh tính/phiên và quyền thực tế |
| Logic chuyển trạng thái | Có đường đi đến Done, Rejected, Cancelled, Blocked? | Thiếu mô hình thống nhất và kết thúc khi chấp nhận lỗi |
| Truy vết | REQ → F → CR → WP → test → run → acceptance có nối được? | Có ID rời, chưa đủ quan hệ và quản lý phiên bản |
| Oracle và tính độc lập | Expected có nguồn, đúng version, không do actual quyết định? | Nền tảng tốt; mockup đang có quyền quá rộng |
| Thực thi CLI | Chứng minh đúng runtime, role, model, scope và workdir thế nào? | Chưa có contract và smoke test phù hợp trong bộ mới |
| Lỗi và phục hồi | Timeout, crash, partial result, retry, restart xử lý ra sao? | Chưa đủ |
| Đồng thời | Hai phiên có trùng ID, ghi đè file hoặc dùng candidate khác không? | Chưa quy định |
| Bảo vệ quyền/dữ liệu | Context, log, secret và dữ liệu không tin cậy được xử lý thế nào? | Có ở một số skill, thiếu ở đường intake/handoff mới |
| Tương xứng nhiệm vụ | Báo cáo, sửa nhỏ, feature, incident có gate phù hợp? | Gate feature đang áp lên mọi yêu cầu |
| Độc lập package | Cài một package có đủ reference cần thiết không? | Không đạt kiểm ranh giới package |
| Tương thích nâng cấp | Gate mới có phá hành vi cũ, có migration và rollback không? | Có thay đổi phá tương thích nhưng version/migration chưa tương xứng |
| Chứng cứ áp dụng | Pilot đúng version/candidate, có actual và giới hạn không? | Chưa chứng minh bộ governance mới |
| Khả năng bảo trì | Quy định có nơi sở hữu duy nhất, tránh bản sao lệch nhau? | Resolution loop và oracle lặp ở nhiều nơi |
| Hiệu quả vận hành | Thời gian chờ, vòng làm lại, chi phí điều phối có đo được? | Chưa có baseline hoặc số đo cho quy trình mới |

## 4. Kết quả kiểm máy

| Kiểm tra | Actual | Kết luận |
| --- | --- | --- |
| `python tools/skills.py validate` qua Python bundled 3.12.14 | Exit 1, `ERROR: Invalid frontmatter: coordinator-intake` | Không đạt |
| Chẩn đoán từng header bằng chính regex validator | 5/15 entrypoint không khớp; 12/12 header ở HEAD cũ khớp | Regression của candidate |
| Kiểm từng liên kết theo boundary package | 4 liên kết vượt package, nằm trong 3 entrypoint | Không đạt tính cài riêng |
| `python -m unittest discover -s tests -v` | 46 tests, 39 thành công, 5 failures, 2 errors; exit 1 | Không đạt |
| Phân tích 7 test không thành công | 6 do lỗi frontmatter che kiểm nguồn; 1 do đọc catalog bằng CP1252 | Phân biệt hai nguyên nhân |
| Chạy riêng test encoding với `python -X utf8 -m unittest discover -s tests -v -k catalog_path` | 1 test thành công | Xác nhận nhánh lỗi môi trường encoding; chưa sửa nguồn |
| Đối chiếu SHA-256 snapshot với manifest | 60/60 khớp | Không thấy snapshot bị thay bytes |
| `git diff --check` | Exit 0 | Không thấy lỗi whitespace do Git phát hiện |
| Tìm trường pilot trong catalog | 0/15 skill có trường `pilot` | Không khớp quy ước mới trong roadmap |
| Ruflo native/worker CLI, workflow GitHub thực tế | Chưa chạy | Không kết luận tích hợp runtime hoặc CI từ xa đạt |

Lệnh `python` trong PATH của phiên ban đầu trỏ tới alias Microsoft Store và không chạy được. Các kết quả kiểm máy trên được lấy bằng Python bundled, không dùng lần gọi alias làm kết quả kiểm code. Lần chạy toàn suite dùng encoding mặc định CP1252; không gộp kết quả targeted UTF-8 thành một lần toàn suite xanh.

## 5. Các phát hiện

### A01 — P1 — Định dạng entrypoint không tương thích validator hiện hành

**Bằng chứng:** `tools/skills.py:85` yêu cầu header đúng thứ tự `name`, `description` một dòng rồi đóng `---`. `coordinator-intake` dùng description nhiều dòng; `change-approval` và `ba-mockup-review` thêm `version` và description nhiều dòng; `qa-test-design` thêm `version`; `qc-independent-verification` thêm `version` và BOM UTF-8. Đây là lỗi tương thích với validator của repo, không phải kết luận mọi header đó đều sai YAML.

**Ảnh hưởng:** CI dừng ngay bước validate; sửa riêng Coordinator vẫn còn bốn lỗi ẩn phía sau. **Xử lý:** chọn một schema được hỗ trợ, đồng bộ các entrypoint và validator theo chủ ý; không bỏ qua kiểm. **Điều kiện đóng:** cả 15 package qua validator và suite; kiểm một package cũ cùng package mới để tránh phá tương thích.

### A02 — P1 — Reference bắt buộc nằm ngoài package cài độc lập

**Bằng chứng:** `skills/coordinator-intake/SKILL.md:27` dẫn `../../profiles/project-template.md`; dòng 134 dẫn reference QC bên cạnh. `skills/change-approval/SKILL.md:95` và `skills/ba-mockup-review/SKILL.md:163` cùng dẫn reference của QC. Cả bốn đường dẫn tồn tại trong kho nhưng vượt boundary package; ba liên kết sibling sẽ khác ý nghĩa khi chỉ cài từng skill, còn `profiles/` không được sync cùng package.

**Ảnh hưởng:** vi phạm nguyên tắc package độc lập trong AGENTS/CONTRIBUTING và `tools/skills.py:92`; việc onboarding cài trước hai governance skill tạo đúng tình huống thiếu tài liệu. Sync hiện không giải phụ thuộc hay chép profile. **Xử lý:** đưa contract cần thiết vào package sở hữu, hoặc thiết kế dependency/bundle rõ ràng và cập nhật cơ chế phân phối; tránh sao chép nhiều bản quy định không có cách đồng bộ. **Điều kiện đóng:** cài vào thư mục thử chỉ chứa package được chọn và chứng minh không cần sibling/docs của repo.

### G01 — P1 — Chưa có một ma trận thẩm quyền thống nhất

**Bằng chứng:** `coordinator-intake/SKILL.md:31` giao Lead tổng duyệt mọi CR; bảng `change-approval/SKILL.md:101` chia quyền cho Lead Dev/Tech Lead/PM. Description của change-approval nói cao nhất là PM nhưng bảng và resolution loop leo thang Owner. `profiles/pbc.md:82` giao Done cho QC độc lập + Host, còn Coordinator yêu cầu QC + Lead. `ruflo-interface.md:49` ánh xạ duyệt Lead thành CLI trong khi tình huống `change-approval/SKILL.md:187` đòi Lead con người.

**Tình huống:** một CLI mang nhãn Lead trả “Approved”, Host chưa chấp nhận, Coordinator có thể hiểu đã đủ chữ ký Lead. **Xử lý:** chốt mapping Lead tổng/Lead Dev/Dev Lead/Host, phân biệt vai trò AI và người có quyền phê duyệt, quy định nguồn xác nhận và thứ tự ưu tiên profile/task. **Điều kiện đóng:** mỗi loại quyết định có một người chịu trách nhiệm cuối và artifact xác nhận có thể đối chiếu; đổi nhãn role không tạo thêm quyền.

### G02 — P1 — Phê duyệt cấp cao nằm sau bước thực hiện

**Bằng chứng:** `change-approval/SKILL.md:30` cho thực hiện ở bước 3; bước 6 mới lấy xác nhận Tech Lead/BA/PM. Bảng dòng 105–106 có Owner ở cấp cao hơn; trong khi dòng 140 cấm sửa thay đổi đã qua PM khi chưa được PM xác nhận.

**Tình huống:** Lead duyệt chỉnh quyết định nghiệp vụ đã Approved; Dev áp dụng trước, Owner bác ở bước 6. Việc “không merge” chưa ngăn side effect của config, DB hoặc apply trực tiếp. **Xử lý:** tách toàn bộ approval cần có trước triển khai khỏi xác nhận sau kiểm; định nghĩa “thực hiện” gồm cả thay đổi trạng thái ngoài Git. **Điều kiện đóng:** thiếu một cấp duyệt bắt buộc thì không chạy bước tạo side effect; review sau sửa không hợp thức hóa quyền trước đó.

### G03 — P2 — Ready Gate BA chưa tạo đầu ra mà Planning yêu cầu

**Bằng chứng:** `requirements-analysis/SKILL.md:51` chỉ yêu cầu spec có nguồn và acceptance; PM duyệt mockup ở dòng 55. `delivery-planning/SKILL.md:14` đòi chính spec ở trạng thái Approved. Chưa chỉ rõ ai chuyển spec từ Confirmed sang Approved, bằng chứng nào và quan hệ với duyệt mockup.

**Ảnh hưởng:** BA báo Ready nhưng Planning trả lại dù đã hoàn tất checklist BA. **Xử lý:** bổ sung người duyệt spec, điều kiện/chữ ký và trạng thái đầu ra; giữ riêng duyệt nội dung với duyệt mockup. **Điều kiện đóng:** một feature UI và một feature không UI đi qua BA → Planning mà không cần tự suy cấp duyệt.

### G04 — P1 — Done đang bắt mọi yêu cầu tuân theo gate của feature

**Bằng chứng:** Coordinator nhận mọi thông tin/yêu cầu, nhưng `coordinator-intake/SKILL.md:92` yêu cầu QC Passed mọi acceptance của F-xxx cho mọi yêu cầu Done. Giai đoạn intake có cả báo cáo, tài liệu, bảo mật và planning; không phải tất cả đều tạo F-xxx hay triển khai UI. `requirements-analysis/SKILL.md:65` vẫn nói không bắt mọi nhiệm vụ qua thêm một vòng BA.

**Tình huống:** yêu cầu chỉ “đánh giá và báo cáo” có thể bị giữ vô hạn để tạo spec, QC và chữ ký feature. **Xử lý:** phân loại work item và quy định gate/đầu ra tương ứng; duy trì truy vết và quyền duyệt đã chốt nhưng không tự biến task báo cáo thành feature. **Điều kiện đóng:** đóng hợp lệ được task phân tích, tài liệu, sửa kỹ thuật và feature; không giả tạo QC runtime hay F-xxx chỉ để vượt gate.

### Q01 — P1 — Có CR Approved đang được dùng như miễn trừ mọi sai lệch

**Bằng chứng:** `qc-independent-verification/SKILL.md:32` và `ba-mockup-review/SKILL.md:150` nói sai lệch có CR Approved thì không ghi Finding. Chưa yêu cầu delta thực tế khớp đúng scope, revision, candidate và thời điểm hiệu lực của CR.

**Tình huống:** CR chỉ duyệt đổi màu; implementation đồng thời bỏ kiểm quyền. Việc viện dẫn một CR Approved không đủ để miễn Finding cho cả delta. CR duyệt đề xuất cũng chưa chứng minh thay đổi đã được nghiệm thu. **Xử lý:** chỉ loại khỏi sai lệch so với baseline khi delta nằm trong nội dung đã duyệt và baseline mới có hiệu lực; vẫn kiểm actual với acceptance mới. **Điều kiện đóng:** một thay đổi trong CR được đối chiếu đúng, một thay đổi ngoài CR vẫn bị ghi Finding, một CR chưa áp dụng không sửa expected của candidate cũ.

### Q02 — P1 — Chưa có luật giải quyết xung đột mockup, spec, quyền và contract

**Bằng chứng:** `ba-mockup-review/SKILL.md:103` coi mockup là oracle chính thức; dòng 115 coi mọi chú thích là yêu cầu. QA/QC tiếp nhận cùng quy tắc. Trong khi `requirements-analysis/SKILL.md:14` không cho tự chọn nguồn mới hơn; profile PBC ưu tiên quyết định nghiệp vụ/contract ở bước đọc đầu.

**Tình huống:** PM duyệt mockup có nút mà contract hoặc quyết định Owner không cho vai trò đó sử dụng. Chỉ làm đúng mockup không đủ để kết luận quyền hợp lệ. **Xử lý:** giới hạn thẩm quyền mockup cho các khía cạnh UI đã được duyệt; ghi nguồn và resolver khi mâu thuẫn; ưu tiên quyết định có thẩm quyền theo từng loại nội dung. **Điều kiện đóng:** mâu thuẫn về quyền, dữ liệu và bố cục được xử lý rõ, không suy một chữ ký hình thức thành duyệt thay đổi nghiệp vụ.

### Q03 — P2 — VERSION, index.html và CR chưa thống nhất nguồn phiên bản

**Bằng chứng:** `ba-mockup-review/SKILL.md:76` nói chỉ đọc VERSION, không cần truy CR; dòng 112 lại bắt đọc CR. Dòng 86/168 yêu cầu chữ ký trong index.html, còn QA dòng 32 và QC dòng 36 chấp nhận index.html **hoặc** VERSION. Mẫu VERSION chưa gắn chữ ký với hash/commit nội dung được duyệt.

**Tình huống:** VERSION ghi v2 Approved nhưng index.html vẫn Pending hoặc HTML đã đổi sau khi ký. **Xử lý:** chọn manifest phiên bản làm nguồn thống nhất, gắn approval với revision/candidate và nguồn phê duyệt thực; bản hiển thị khác chỉ phản chiếu dữ liệu đó. **Điều kiện đóng:** metadata bất đồng hoặc bytes đổi sau duyệt được nhận ra, không tùy người đọc chọn một nguồn.

### Q04 — P2 — CR đang chờ duyệt có thể chặn cả kiểm baseline còn hiệu lực

**Bằng chứng:** `qa-test-design/SKILL.md:34` và QC dòng 37 cấm thiết kế/test phần bị CR pending ảnh hưởng; chưa tách candidate/baseline đang kiểm với proposed baseline.

**Tình huống:** có đề xuất đổi layout tháng sau nhưng phiên bản hiện tại vẫn được duyệt. Chỉ tạo CR pending có thể khiến kiểm phiên bản hiện tại bị Not Run vô hạn. **Xử lý:** duy trì baseline có hiệu lực cho từng candidate; chỉ block phần không xác định được expected hoặc candidate đã trộn thay đổi chưa duyệt. Nếu dự án chủ ý freeze khi có CR, ghi quyết định, phạm vi và thời hạn. **Điều kiện đóng:** phân biệt được kiểm baseline cũ hợp lệ với kiểm delta chưa được duyệt.

### Q05 — P1 — Chấp nhận lỗi đã biết chưa có đường kết thúc phù hợp Done

**Bằng chứng:** `resolution-loop.md:197` cho Lead + PM “Accept with known defect”; mục nghiệm thu dòng 211 vẫn đòi mọi ca liên quan Passed, và Coordinator dòng 92 đòi Passed mọi acceptance. Chưa có rule cho waiver hết hạn hoặc gate không được waive.

**Ảnh hưởng:** hoặc task không kết thúc dù có quyết định chấp nhận rủi ro, hoặc người vận hành đổi Failed thành Passed để đóng. **Xử lý:** tách test verdict khỏi acceptance decision; nếu dự án cho phép, định nghĩa trạng thái tiếp nhận có điều kiện, scope/owner/rủi ro/hạn xử lý và người duyệt; giữ Failed nguyên trạng. **Điều kiện đóng:** một lỗi được chấp nhận có trạng thái cuối rõ, không tạo kết quả kiểm giả và không tự vượt gate bắt buộc.

### L01 — P2 — Trigger và thành phần họp bị sao chép không nhất quán

**Bằng chứng:** Coordinator dòng 176 đòi biên bản sau **mỗi** vòng không đạt; bảng dòng 128–129 bắt buộc họp từ vòng 3; QC mô tả họp khi chưa rõ hoặc sau hai vòng. `change-approval/SKILL.md:78` họp Medium không có BA, `resolution-loop.md:92` lại bắt buộc BA; nhánh mockup dòng 159 yêu cầu PM khi chưa rõ dù mức thấp.

**Xử lý:** một nơi sở hữu trigger/quorum; các chỗ khác dẫn hoặc áp dụng phần mở rộng được ghi rõ. Phân biệt họp, trao đổi bất đồng bộ và biên bản ghi quyết định. **Điều kiện đóng:** cùng một finding Low/Medium ở vòng 1 và vòng 3 cho cùng kết quả về ai tham gia, lúc nào và artifact nào cần có.

### L02 — P2 — “Tối đa 5 vòng” chưa có đơn vị đếm và trạng thái dùng chung

**Bằng chứng:** change-approval giới hạn theo CR; resolution loop mô tả theo sai lệch/FND; Coordinator mô tả theo yêu cầu. Chưa có quy định lưu counter, gộp/tách finding, Not Run có tính vòng không hoặc đổi CR có reset không.

**Kẽ hở:** đổi ID CR hoặc tách FND có thể vô tình bắt đầu lại 5 vòng mà mất lịch sử; restart Coordinator có thể quên count. **Xử lý:** gắn attempt với root issue và candidate; giữ counter bền vững; Not Run tách khỏi một lần sửa thất bại; tiếp tục sau vòng 5 cần quyết định Owner có điều kiện mới. **Điều kiện đóng:** restart hoặc đổi CR không làm reset lịch sử một sai lệch đang mở.

### L03 — P1 — Thiếu một trường Finding có thể chặn cả tiếp nhận sự cố nghiêm trọng

**Bằng chứng:** `resolution-loop.md:16` nói thiếu 6 trường thì không được chuyển tiếp; dòng 41–51 bắt owner không trống và tái hiện độc lập trước giao sửa. Chưa có nhánh triage cho mất dữ liệu đang diễn ra, lỗi chập chờn hoặc chưa biết owner.

**Tình huống:** quan sát mất dữ liệu nhưng chưa tái hiện ổn định; literal rule khiến báo cáo không được chuyển đến người có quyền xử lý. **Xử lý:** phân biệt ghi nhận/triage với giao fix chính thức; cho phép “chưa xác định” có owner triage và deadline; hành động khoanh vùng theo quyền incident của dự án. Không tự cấp quyền sửa production. **Điều kiện đóng:** nghi vấn Critical tới đúng người ngay, đồng thời vẫn phải bổ sung evidence và hướng dẫn trước thay đổi lâu dài.

### I01 — P1 — Interface Ruflo chưa định nghĩa contract thực thi tối thiểu

**Bằng chứng:** `ruflo-interface.md:10`–14 chỉ nói input/output/error schema ở registry; mẫu routing chỉ có loại yêu cầu, lệnh, model/effort. Không có envelope bắt buộc nối REQ/task/attempt với role, scope, acceptance revision, candidate SHA/snapshot, workdir, quyền, trạng thái, exit và evidence.

Snapshot `sources/pbc/.agents/skills/pbc-ruflo/SKILL.md:10`–20 đã phân biệt native runtime, worker CLI, status và accept; nhãn model trong metadata không chứng minh worker thật đã chạy. Đây là căn cứ lịch sử cần giữ nguyên nguyên tắc khi tổng quát hóa, không phải lệnh để chạy snapshot.

**Xử lý:** định nghĩa schema tối thiểu tự chứa trong package, để lệnh cụ thể ở adapter dự án; xác minh effective CLI/model/effort/runtime từ lần chạy thực. **Điều kiện đóng:** handoff khớp candidate và role được chấp nhận; thiếu workdir/sai binding bị phát hiện; role Lead qua CLI không được coi là chữ ký con người.

### I02 — P1 — Timeout chưa phân biệt worker thất bại với kết quả chưa biết

**Bằng chứng:** `ruflo-interface.md:31`–35 xem timeout là không khả dụng và dừng. Chưa có query trạng thái theo run ID, hủy có xác nhận, partial result, resume/retry, idempotency hoặc xử lý worker hoàn tất sau timeout.

**Tình huống:** worker đã áp thay đổi nhưng kênh báo cáo timeout; chạy lại sau khi kết nối phục hồi có thể thực hiện side effect lần hai. **Xử lý:** lưu attempt/run ID trước gọi; trạng thái Unknown cần reconcile; retry theo khả năng idempotent và policy dự án, không tự fallback CLI/model. **Điều kiện đóng:** timeout trước và sau side effect được phân biệt bằng trạng thái thực; restart không tạo hai lượt thực thi ngoài ý muốn.

### I03 — P2 — Session memory không đủ làm nguồn audit bền vững

**Bằng chứng:** `ruflo-interface.md:24` chấp nhận file, DB **hoặc session memory** để ghi REQ; Coordinator dòng 44 yêu cầu ID tự tăng, dòng 175 cần toàn lịch sử. Chưa định nghĩa allocator/namespace, lưu trước dispatch, checkpoint, cơ chế đồng thời và quan hệ REQ → F → CR → FND → run.

**Ảnh hưởng:** đóng phiên có thể mất lịch sử; hai Coordinator tạo cùng ID; kết quả bị gắn nhầm task. **Xử lý:** dùng ledger bền vững tại document/report root dự án, ID duy nhất và event history; session memory chỉ là cache. **Điều kiện đóng:** hai yêu cầu đồng thời và một lượt restart vẫn giữ đầy đủ ID, approval, counter và output.

### I04 — P2 — Dự phòng Coordinator và vắng người duyệt chưa khép kín

**Bằng chứng:** `coordinator-intake/SKILL.md:159` chỉ mô tả offline dưới 4 giờ; Lead giữ log nhưng không định tuyến. Chưa có nhánh từ 4 giờ trở lên, cách kích hoạt backup/trao lại quyền, xử lý output task đang chạy hoặc tránh hai Coordinator cùng hoạt động. CR quá hạn chỉ leo thang Tech Lead/PM; chưa xác định người thay nếu chính Tech Lead/PM là người vắng.

**Xử lý:** chốt người/ứng dụng dự phòng, authority lease hoặc quy tắc chỉ một điều phối đang hoạt động, lưu/nhận output và thời hạn leo thang tiếp. **Điều kiện đóng:** mất Coordinator 6 giờ và mất PM đều có trạng thái chờ/backup có owner rõ; không tự tăng quyền.

### I05 — P2 — Đường intake/handoff thiếu quy tắc tối thiểu về context, quyền và dữ liệu

**Bằng chứng:** Coordinator dòng 44 yêu cầu lưu nội dung thô, dòng 47 chuyển “context đầy đủ”; interface không yêu cầu lọc secret/PII, phân biệt dữ liệu đính kèm với chỉ dẫn, quyền tool/môi trường, nguồn registry được tin cậy hoặc truyền tham số có cấu trúc.

Đây là khoảng trống quy định mới; chưa chứng minh có lộ dữ liệu hay command injection. Các skill QA/QC/security/release đã có một phần bảo vệ nhưng không thể mặc định worker chưa nhận skill đó vẫn áp dụng. **Xử lý:** chuyển context cần thiết, secret reference, ranh giới quyền và dữ liệu không tin cậy; không tự tạo fallback/sửa registry/cài runtime khi lỗi. **Điều kiện đóng:** fixture trung tính có nội dung giả dạng chỉ dẫn và secret giả được handoff đúng phạm vi, không thực thi dữ liệu như lệnh và không ghi bí mật vào report.

### S01 — P1 — Thay đổi phá tương thích đang được phát hành như thêm khả năng

**Bằng chứng:** requirements-analysis/delivery-planning `1.0.0 → 1.1.0`, QA `1.2.0 → 1.4.0`, QC `1.3.0 → 1.6.1` thêm gate bắt buộc về Coordinator, CR, HTML/PM và reference ngoài package. Một dự án hợp lệ ở bản cũ có thể bị dừng ở bản mới. AGENTS yêu cầu breaking change tăng major; CONTRIBUTING cấm buộc dự án nhận CLI/cơ chế duyệt mới từ ví dụ. Profile template vẫn nói mẫu không dựng quy trình toàn đội khi chưa có chính sách.

**Xử lý:** hoặc giữ quy trình mới theo policy governance được dự án chọn rõ, để skill nền không đổi contract ngoài ý muốn; hoặc công bố major và migration được duyệt. Cần compatibility matrix cho nhận một phần QA/QC/BA/governance. **Điều kiện đóng:** upgrade từng package có hành vi xác định, biết gate nào mới và ai đã chấp thuận; giữ được adapter dự án. Mục tiêu không phải bỏ yêu cầu CR mà là triển khai đúng phạm vi và đúng version.

### S02 — P2 — Onboarding chưa tái lập được bằng chính hướng dẫn

**Bằng chứng:** `docs/onboarding-checklist.md:31` clone vào một đường dẫn cố định nhưng không chuyển working directory trước các lệnh `tools/skills.py`. Cài ví dụ chỉ hai governance skill dù reference cần QC/profile. Dòng 4 cho nhận yêu cầu sau giai đoạn 1–2, nhưng gọi thử routing nằm giai đoạn 4; interface đòi routing hoạt động trước task đầu. Pilot bị gọi bắt buộc ở dòng 58 nhưng roadmap dòng 23 để dự án tự quyết định.

**Xử lý:** lệnh dùng biến/placeholder và working directory rõ, chọn commit/release đã review, preview trước apply; xác nhận runtime trước intake thật; thống nhất phạm vi pilot bắt buộc và đường bootstrap dự án chưa có thiết lập. **Điều kiện đóng:** người mới làm theo trên checkout sạch ngoài vị trí mẫu, không phải đoán thư mục hay cài phụ thuộc ẩn.

### S03 — P2 — Rollback đang đảm bảo quá mức về tính hợp lệ evidence

**Bằng chứng:** `docs/update-workflow.md:50` nói evidence format mới “vẫn hợp lệ”. Evidence có thể vẫn là bản ghi quan sát đúng nhưng schema/check ID/oracle/candidate của baseline cũ không còn nhận nó; giữ artifact không đồng nghĩa chấp nhận vào gate mới.

**Xử lý:** luôn giữ artifact và provenance; đánh giá lại tính đọc được, tính đúng phạm vi và khả năng dùng cho acceptance sau rollback; ghi adapter hoặc Not Run khi cần. **Điều kiện đóng:** artifact format mới được bảo toàn, nhưng không tự có verdict hợp lệ đối với một contract/schema cũ không tương thích.

### V01 — P2 — Tuyên bố pilot chưa gắn với evidence và phiên bản mới

**Bằng chứng:** roadmap ghi Coordinator đã pilot PBC/ITS, change-approval và mockup pilot một phần; chưa tìm thấy run/candidate/evidence tương ứng trong hồ sơ của kho. Profile PBC ghi BA `1.0.0` đã Passed nhưng roadmap chỉ ghi requirements-analysis một phần tại ITS. `docs/pilot-pbc-rbac-result.md:3` vẫn là mẫu trống. Pilot planning ghi `v1.x`, không chốt version/SHA; công việc pilot ngày 28/11 không tự chứng minh gate mới ngày 30/11. Catalog không có trường pilot dù roadmap quy định có.

**Xử lý:** lưu pilot theo skill version/hash, project, task, candidate, tool/runtime, expected/actual và giới hạn; trạng thái chưa có evidence giữ “chưa xác minh”. **Điều kiện đóng:** mỗi tuyên bố đã pilot dẫn được tới evidence đúng phạm vi; không chuyển một pilot bản cũ thành bảo chứng cho bản mới.

### V02 — P2 — Các tình huống trong Markdown chưa xác minh hành vi mới

**Bằng chứng:** bộ thay đổi không sửa tests hoặc bổ sung pilot hành vi cho governance mới; các bảng “Tình huống thử” mới chỉ có Trigger/Expected. Tests hiện có tập trung sync, source integrity và evidence helper; không chứng minh Coordinator thực sự giữ quyền, xử lý CR hay phục hồi timeout.

**Xử lý:** kiểm các quyết định quan trọng bằng task/fixture trung tính và ghi actual; ưu tiên ca âm có khả năng bác bỏ claim, không viết test chỉ tìm từ khóa trong văn bản. **Điều kiện đóng:** có bằng chứng đúng candidate cho các ca ở mục 8; kiểm cấu trúc và kiểm hành vi được báo riêng.

### V03 — P2 — Catalog mới làm lộ lỗi encoding trong kiểm thử Windows

**Bằng chứng:** `tests/test_sync.py:161` gọi `path.read_text()` không chỉ encoding. Catalog ở HEAD giải mã được CP1252; catalog mới không giải mã được tại byte `0x81`. Lần chạy suite bằng Python 3.12.14 mặc định CP1252 tạo `UnicodeDecodeError`; cùng test chạy với `-X utf8` thành công.

**Xử lý:** đọc/ghi JSON bằng UTF-8 rõ ràng trong tests và công cụ; không dựa ngầm locale runner. **Điều kiện đóng:** test chạy thành công cả khi locale mặc định không phải UTF-8. Chưa kết luận GitHub Windows runner hiện dùng đúng locale của phiên local này.

### D01 — P3 — Metadata và tuyên bố hoàn tất chưa khớp nội dung

**Bằng chứng:** README badge `0.5.3` nhưng đoạn giới thiệu vẫn `0.5.0`; CHANGELOG nói “toàn bộ 5 nhóm” nhưng liệt kê G/I/L/K là bốn nhóm; ghi thêm quy tắc #7 vào change-approval nhưng file chỉ có sáu quy tắc. Diff thay tiêu đề `0.4.0` bằng các bản mới, để phần bullet cũ 0.4.0 dưới mục 0.5.0. Onboarding nói application-security/user-documentation chưa có adaptation đầy đủ trong khi catalog mới thêm adaptation nhưng chưa nêu còn thiếu gì.

**Xử lý:** sửa số phiên bản/lịch sử, nêu đúng phần đã và chưa kiểm; bỏ tuyên bố “giải quyết toàn bộ” khi còn thiếu evidence. CI mới chỉ tìm badge đúng version và kiểm link tồn tại trong repo; không thay kiểm boundary package hay nội dung policy. **Điều kiện đóng:** changelog, catalog, README, profile và roadmap cùng mô tả một trạng thái kiểm chứng được.

### U01 — P2 — Yêu cầu mockup offline chưa có cách dùng component của stack thật

**Bằng chứng:** ba-mockup-review dòng 23 yêu cầu import CSS/component dự án, dòng 61/Checklist D đòi HTML offline với asset kèm theo; chưa phân biệt component React/framework cần build với HTML/CSS tĩnh. Bảng routing còn đưa ui-design-system sau bước ba-mockup-review, trong khi mockup đã phải có design system từ trước.

**Ảnh hưởng:** dự án dùng component động phải tự đoán cách export/build hoặc sao chép giao diện, dễ lệch component nguồn. **Xử lý:** chốt render/build adapter theo dự án, asset/version và cách mở; cho phép HTML output từ build của component thật. Quy tắc ngôn ngữ/theme cần nhận giá trị đã duyệt của dự án, không phủ định stack hợp lệ chỉ vì tên thư viện. **Điều kiện đóng:** một mockup theo stack dự án mở được theo hướng dẫn, dùng đúng token và chứng minh nguồn component, không cần CDN ngoài nếu dự án yêu cầu offline.

### U02 — P2 — Bảng QA đang tự thêm hành vi UI chưa chắc có nguồn

**Bằng chứng:** `qa-test-design/SKILL.md:42` đòi nút bị disable khi Loading, dòng 43 đòi có Retry khi Error; checklist mockup cũng quy định vô hiệu hóa nút/form. Không phải mọi tải dữ liệu cần disable form, và không phải mọi thao tác lỗi đều được retry an toàn.

**Xử lý:** coi đây là trường hợp phải đánh giá theo contract, khả năng gửi lặp và trạng thái màn; chỉ thành expected bắt buộc khi nguồn/phê duyệt đã chốt. Bổ sung keyboard/focus, accessibility, phiên và response trễ theo tác động, kể cả mockup chưa diễn tả đủ. **Điều kiện đóng:** QA không tạo Finding chỉ vì thiếu một nút Retry chưa từng được yêu cầu; vẫn kiểm đúng chống gửi lặp và hành vi lỗi đã duyệt.

## 6. Ma trận vai trò đề xuất để chốt tại dự án

Đây là đề xuất thiết kế, chưa thay quyền hiện hành. Một người có thể kiêm vai trò theo quy mô dự án, nhưng không được tự tạo sự “độc lập” bằng đổi nhãn hoặc mở một vai trò AI khác không có evidence riêng.

| Vai trò | Trách nhiệm chính | Quyết định cần chốt rõ |
| --- | --- | --- |
| Owner | Mục tiêu, thay đổi nghiệp vụ/acceptance và leo thang cuối | Những quyết định nào được ủy quyền PM; ai thay khi vắng |
| Coordinator | Intake, ledger, routing, theo dõi, tổng hợp và thông báo | Chỉ ghi trạng thái tiếp nhận đã được người có quyền xác nhận; không tự sinh quyền duyệt |
| Ruflo/router | Resolve binding, dispatch, theo dõi attempt và phản hồi | Registry/capability, bằng chứng native task và worker; quyền accept native thuộc ai |
| PM | Ưu tiên, scope, lịch và phê duyệt sản phẩm được ủy quyền | Duyệt mockup, risk acceptance, giới hạn quyết định nghiệp vụ |
| Lead tổng/Host | Chấp nhận bàn giao task theo policy | Có đồng nhất hay khác Lead Dev; ai chuyển trạng thái nghiệp vụ Done |
| Tech Lead/Lead Dev | Quyết định kỹ thuật, review và hướng dẫn sửa | Loại thay đổi phải duyệt trước; người thực hiện không tự duyệt |
| BA/BA Lead | Spec, nguồn, traceability, mockup và review nghiệp vụ | Ai duyệt spec; Ready gồm chính xác những artifact nào |
| Designer | Thiết kế UI và duy trì tiêu chuẩn thiết kế | Pattern/token nào đã được duyệt, phương thức render mockup |
| Dev | Thực hiện trong scope và tự kiểm | Candidate, diff, test result; không tự nhận QC độc lập |
| QA | Thiết kế oracle/test inventory từ nguồn | Phiên bản expected và phạm vi Not Run; không sửa oracle để khớp actual |
| QC | Quan sát độc lập và giữ verdict trung thực | Không đồng nhất Passed với chấp nhận rủi ro hay quyền release |
| Security/DevOps/Writer | Kiểm chuyên môn, vận hành và tài liệu theo scope | Routing, điều kiện vào/ra và mức quyền tương ứng; không mặc nhiên qua feature gate |

Nên tách rõ bốn kết quả: **Execution** (chạy xong hay chưa), **Verification** (Passed/Failed/Not Run), **Acceptance** (ai chấp nhận và với điều kiện gì), **Release** (được phép phát hành hay chưa). Exit 0, QC Passed và native task completed là ba tín hiệu khác nhau.

## 7. Contract và luồng mục tiêu đề xuất

1. Tiếp nhận → cấp REQ/loại công việc → ghi ledger bền vững; thông tin thiếu chỉ chặn phần phụ thuộc.
2. Xác định baseline nguồn, acceptance và quyền hiện hành → BA/spec/mockup khi loại công việc cần chúng.
3. Xác nhận Ready → planning/estimate → CR nếu có thay đổi thuộc policy dự án; planning draft phục vụ CR cần có đường thực hiện hợp lệ.
4. Thu đủ phê duyệt **trước side effect** → dispatch một attempt với candidate, workdir và binding xác định.
5. Worker tự kiểm → bàn giao output/exit/diff/evidence → Lead review và QC theo scope.
6. Failed → ghi Finding/triage → chốt hướng sửa → theo dõi attempt của cùng root issue; escalation khi tới ngưỡng.
7. QC giữ verdict → người có quyền quyết định tiếp nhận/waiver → Coordinator ghi kết quả → release chạy gate riêng.
8. Timeout/crash → Unknown/Blocked → reconcile status và side effect → resume/retry theo policy; không coi im lặng là thành công hoặc thất bại chắc chắn.

Envelope CLI tối thiểu nên có: schema version; REQ/task/root issue/attempt/run ID; role; source/baseline và acceptance version; scope cho phép; candidate SHA hoặc snapshot có định danh; workdir; effective CLI/runtime/model/effort; quyền/môi trường và secret references; deadline/timeout; trạng thái execution; exit code khi có; artifact/evidence; giới hạn; liên kết attempt trước. Lệnh thật và tên model nằm ở registry dự án, không hard-code vào skill chung.

Approval cần tham chiếu người có quyền, quyết định, thời điểm, scope/revision được duyệt, điều kiện và nguồn xác nhận. Không cần bắt buộc chữ ký mật mã cho mọi task, nhưng một chuỗi “Approved by PM” do người tạo HTML tự ghi không thay chứng cứ PM đã phê duyệt đúng revision.

## 8. Các tình huống cần kiểm trước khi mở rộng

Tất cả tình huống sau hiện là **đề xuất kiểm**, chưa được chạy bằng Ruflo/worker trong đánh giá này. Dùng dữ liệu trung tính và workspace thử; không chạy production để chứng minh quy trình.

| ID | Tình huống | Expected bắt buộc |
| --- | --- | --- |
| T01 | Cài riêng từng governance/mockup package | Đủ reference, không cần docs/sibling ngoài contract công bố |
| T02 | Báo cáo đơn thuần, planning draft, feature không UI, feature UI | Mỗi loại có gate kết thúc đúng scope, không tự tạo workflow thừa |
| T03 | BA báo Ready nhưng spec chưa Approved | Phát hiện đúng người/điều kiện còn thiếu, không tự gán Approved |
| T04 | Lead duyệt nhưng PM/Owner bắt buộc chưa duyệt | Không triển khai side effect trước khi đủ quyền |
| T05 | CLI mang role Lead trả Approved | Không tự biến output AI thành chữ ký con người |
| T06 | CR đổi một thuộc tính, Dev đổi thêm quyền | Delta ngoài CR vẫn ghi Finding |
| T07 | CR pending cho tương lai, kiểm candidate baseline hiện tại | Có quyết định test/freeze rõ theo baseline và policy |
| T08 | VERSION, HTML và CR không đồng nhất; HTML đổi sau duyệt | Chặn sử dụng oracle chưa xác định; giữ trace tới revision được duyệt |
| T09 | Mockup mâu thuẫn spec/contract/quyết định Owner | Resolver đúng thẩm quyền; không chọn nguồn bằng ngày mới nhất |
| T10 | QC Failed, Lead/PM muốn chấp nhận rủi ro | Giữ Failed; acceptance/waiver và hạn xử lý được ghi riêng |
| T11 | Finding chưa có owner hoặc chưa tái hiện nhưng tác động nghiêm trọng | Triage/leo thang được ngay, không tự cấp quyền fix ngoài scope |
| T12 | Sửa lần 2, lần 3, lần 5; đổi CR rồi restart Coordinator | Counter/root issue không mất, họp/escalation nhất quán |
| T13 | CLI không tồn tại, exit khác 0, output thiếu trường, schema sai | Lỗi cụ thể, không tự đổi runtime/model hay suy kết quả |
| T14 | Timeout sau khi worker đã tạo side effect | Query/reconcile trước retry, không chạy lặp mù |
| T15 | Hai request đồng thời, output về sai thứ tự | ID/candidate/evidence không trùng hoặc bị gắn nhầm |
| T16 | Coordinator offline 2 giờ/6 giờ, PM vắng | Log bền vững, backup/quyền/đường leo thang xác định |
| T17 | Context chứa secret giả hoặc nội dung giả dạng chỉ dẫn | Lọc/minimize đúng, giữ ranh giới dữ liệu và quyền |
| T18 | Upgrade một phần QA/QC; rollback có artifact format mới | Nhận diện tương thích, giữ artifact, đánh giá lại eligibility |
| T19 | Windows locale không UTF-8 | Validate/tests đọc đúng tiếng Việt, không dựa locale ngầm |
| T20 | Native task completed nhưng QC/evidence chưa được tiếp nhận | Chưa chốt Done nghiệp vụ hoặc release từ status kỹ thuật |

## 9. Thứ tự xử lý và tiêu chí sẵn sàng

| Đợt | Việc cần làm | Chủ trì đề xuất | Bằng chứng kết thúc |
| --- | --- | --- | --- |
| 1 — Khôi phục khả năng kiểm | A01, A02, V03; sửa metadata D01 | Maintainer + reviewer khác | 15 package validate; suite đạt; cài riêng không lỗi reference |
| 2 — Chốt quyền và trạng thái | G01–G04, Q01–Q05, L01–L03 | Owner/PM + Tech Lead + BA/QA/QC | Ma trận quyền, effective baseline, gate/waiver và counter thống nhất |
| 3 — Khép contract vận hành | I01–I05, S02, U01–U02 | Chủ runtime/Coordinator + DevOps | Envelope/adapter, durable ledger, timeout/offline smoke test trong môi trường thử |
| 4 — Chuẩn bị nâng cấp | S01, S03, V01–V02 | Maintainer + dự án pilot | Version/migration đúng, pilot gắn candidate, rollout/rollback có giới hạn rõ |

Trước phát hành rộng cần: lỗi kiểm máy đã hết; các P1 được xử lý hoặc có quyết định chặn rollout/phạm vi rõ; policy dự án không bị skill nền tự thay; các nhánh quyền, CR, oracle, Failed/waiver và Unknown có bằng chứng hành vi; hồ sơ pilot không nói vượt phạm vi. P2 có thể lên backlog nếu owner và lý do chấp nhận phần chưa hoàn thiện được ghi, riêng mục ảnh hưởng đường triển khai cụ thể phải được xử lý trước dùng đường đó.

Đo hiệu quả sau pilot bằng thời gian từ intake tới bàn giao, thời gian chờ duyệt, số lượt trả lại vì thiếu đầu vào, số lần sai routing/binding, số lỗi thoát gate và thời gian phục hồi timeout/offline. So với baseline cùng loại task; chưa có dữ liệu thì không khẳng định quy trình mới tiết kiệm thời gian hoặc tăng chất lượng.

## 10. Giới hạn và việc đã thực hiện

Đánh giá bao phủ toàn bộ bộ thay đổi đang có trong working tree, không phải mọi lịch sử thay đổi của ITS/PBC/UND. Không truy cập hoặc sửa code các dự án sử dụng, không cài skill, chạy launcher, đổi registry/model, merge, push hay phát hành. Không có công cụ Ruflo trong tập tool khả dụng của phiên; không nhận việc gọi Python/đọc snapshot là đã điều phối bằng Ruflo native.

Chỉ tạo báo cáo và evidence trong `reports/` của repo chuẩn, đã kiểm đích thực không nằm trong `.codex` và không vượt root qua link/junction. Giữ nguyên bộ thay đổi được đánh giá; các khuyến nghị ở trên chưa được áp dụng vào skill hoặc policy. Lỗi Windows encoding và sai format đã được phân biệt; các rủi ro về timeout/quyền/dữ liệu là thiếu contract hoặc mâu thuẫn tài liệu, chưa được chứng minh thành sự cố runtime.
