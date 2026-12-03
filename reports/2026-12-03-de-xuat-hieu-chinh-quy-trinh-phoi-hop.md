# Đề xuất hiệu chỉnh quy trình phối hợp vai trò theo vòng lặp

Ngày: 03/12/2026, Asia/Bangkok. Nhiệm vụ: `COLLAB-20261203`. Trạng thái: **Draft — chờ Owner xem xét**.

## 1. Mục tiêu và phạm vi

Chuẩn hóa cách các vai trò cùng tiếp nhận, phân tích, phản biện, thực hiện và kiểm chứng nhiệm vụ để đạt kết quả được giao. Phần dùng chung nằm trong `agent-skills`; ITS, PBC, UND tiếp nhận bằng policy/profile/adapter của từng dự án.

Đề xuất này xuất phát từ yêu cầu của Owner và các lượt áp dụng có evidence. Lượt đầu chỉ AGY/Codex trả review; OpenCode lỗi xác thực. Theo yêu cầu họp bổ sung ở `xhigh`, OpenCode đã tạo review kỹ thuật riêng, sau đó trao đổi phản biện với hai vai trò còn lại. Hồ sơ lượt đầu giữ nguyên lịch sử hai CLI; phần bổ sung nối coverage hiện tại của ba vai trò, không biến lượt đầu thành ba phân tích mù. Xem [biên bản phối hợp](2026-12-03-bien-ban-phoi-hop.md), [baseline đầu](2026-12-03-collaboration/baseline.json) và [baseline họp bổ sung](2026-12-03-collaboration/reconvene-xhigh/baseline.json).

Baseline nguồn: commit `8a319d8e326d0957d36f9b624d6a02b6d86a236e`, release `0.6.0`; lượt đầu có 13 tệp nguồn, họp bổ sung có 16 tệp cùng bản đề xuất trước review được khóa hash. Đầu ra hiện tại là tài liệu đề xuất và hồ sơ thử, chưa sửa package, catalog, policy hoặc adapter ITS/PBC/UND. Việc Owner duyệt tài liệu này cần ghi rõ phạm vi được thực hiện; không tự suy ra quyền merge, deploy hoặc rollout.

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

Áp dụng ledger hiện có để lưu tối thiểu các sự kiện: khóa artifact theo ID/revision/digest nếu dùng; sharing intent trước gửi; kết quả giao/nhận; output nhận được; quyết định nhập tổng hợp. Event có ID/sequence, actor, bên nhận và evidence; chỉ một chủ ghi/dispatch hoặc cơ chế đồng thời do dự án chọn. Khôi phục tại các điểm sau khóa, giữa gửi–ack hoặc sau nhận output cần reconcile trước resend. Ack không chứng minh đã đọc; thiếu ack không chứng minh chưa tiếp xúc. Nếu không xác định được exposure thì giữ chưa xác minh, không nâng thành độc lập. Không hứa giao đúng một lần khi runtime chưa hỗ trợ.

Lỗi xác thực/schema/lệnh phải được báo sớm; tránh retry kéo dài khi đầu vào không đổi. Ngưỡng retry do adapter/task quy định. Timeout ở caller cần đối soát trạng thái native task; cancel request chưa chứng minh đã dừng. Quan sát lượt này: OpenCode trả 401; client timeout; sau đó Coordinator gọi interrupt cho đúng native session ID và nhận `interrupted: true`. Đây là evidence đối soát session, không phải phép kiểm toàn bộ process con hoặc khả năng phục hồi adapter.

### 4.5. Contract mới/cũ và hiệu lực artifact

Version contract bàn giao khác version package. E02/E04 sở hữu envelope điều phối: contract revision được hỗ trợ, trường bắt buộc theo luồng, phần mở rộng tùy chọn và ánh xạ artifact cũ. E05 chỉ chứa contract đầu ra kế hoạch thuộc trách nhiệm Planning, thêm liên kết quyết định/comment khi áp dụng; không bắt Planning thực hiện handshake Coordinator hoặc mang toàn bộ metadata routing. Luồng gọn đã hợp lệ không bị chặn chỉ vì thiếu metadata phối hợp mới. Luồng điều phối đầy đủ cần đủ định danh task/run/round/role, source/acceptance/artifact revision liên quan, scope/quyền, coverage/exposure và evidence/disposition. Trường không áp dụng có lý do; trường chưa biết giữ chưa biết, không điền mặc định thành đã duyệt/độc lập.

Khi bên nhận không hỗ trợ contract hoặc thiếu trường cần cho một claim, không dùng artifact đó để chốt claim; giữ phần độc lập còn hợp lệ. Trường tùy chọn không hiểu có thể được giữ như dữ liệu có nguồn, không biến thành lệnh. Kiểm ma trận Coordinator mới/Planning cũ, chiều ngược lại và adapter/artifact cũ trước quyết định minor/major. Mỗi package giữ phần contract nó cần ngay trong package.

Ghi riêng source revision, acceptance revision, artifact revision và candidate; các artifact có quan hệ phụ thuộc/thay thế. **Đề xuất nguồn/acceptance mới còn draft không tự vô hiệu baseline.** Khi thay đổi thực sự được áp dụng cho scope liên quan hoặc phát hiện căn cứ cũ không còn hợp lệ, đánh dấu phần phụ thuộc cần impact review; chỉ chặn hành động bị ảnh hưởng theo policy. Cờ hiệu lực hiện hành/cần đánh giá lại/đã được thay thế là metadata bổ sung, không đổi bốn lớp execution/verification/acceptance/release. Reuse phần không ảnh hưởng cần lý do/scope. Không viết đè verdict hay acceptance lịch sử và không sửa nhãn output trễ để nhập revision mới.

### 4.6. Coverage của phiên bổ sung

Coverage ghi theo reviewer → target artifact/finding ID và revision, gồm cạnh dự kiến, cạnh thực đạt và câu hỏi còn thiếu. Không bắt mọi cặp reviewer phải trao đổi trong mọi task; ma trận do task/policy chọn. Khác tác giả là một thuộc tính; điều kiện QC độc lập và lỗi tương quan còn phải đánh giá theo nhiệm vụ.

Reviewer tham gia muộn khai báo bản tổng hợp và bài peer đã thấy, nối vào run/round bổ sung. Chưa thấy raw peer không có nghĩa chưa thấy lập luận qua proposal tổng hợp. Coverage của lượt mới không sửa hồi tố lịch sử lượt cũ. Ba output chưa đủ nếu thiếu cạnh phản biện bắt buộc hoặc sai revision.

## 5. Vị trí hiệu chỉnh và ownership

Các đường dẫn sau là **đề xuất sửa sau khi được giao triển khai**, chưa phải file mới đã cài.

| ID | Tệp/package sở hữu | Nội dung cần bổ sung | Acceptance của thay đổi |
| --- | --- | --- | --- |
| E01 | `skills/coordinator-intake/SKILL.md` | Trigger chọn luồng, phạm vi proposal-only và dẫn reference khi cần phối hợp | Việc nhỏ không bị ép hai vòng; yêu cầu báo cáo được ghi artifact, không sửa target |
| E02 | `skills/coordinator-intake/references/iterative-collaboration.md` — mới | Protocol, contract revision, khóa/chia sẻ/nhận, coverage, disposition, hiệu lực artifact và dừng/mở lại | Truy nguồn tới kế hoạch; phục hồi không tự nâng độc lập; bảo lưu bất đồng và thiếu coverage |
| E03 | `skills/coordinator-intake/references/project-policy.md` | Trường chọn luồng, ngân sách thảo luận, mức độc lập/quorum và xử lý suy giảm | Các giới hạn không cạnh tranh với ngưỡng fix/retest và quyền dự án |
| E04 | `skills/coordinator-intake/references/ruflo-interface.md` | Metadata/contract theo luồng, sự kiện ledger và nhánh thiếu capability | Sai revision không đóng claim; runtime không có status/cancel giữ Unknown và owner; không nhận model từ prompt |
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
| Task brief | Mục tiêu, scope, loại việc, contract revision, nguồn/candidate, acceptance revision, vai trò, quyền đọc/ghi, luồng/ngân sách, capability và câu hỏi thiếu |
| Bài phân tích V1 | ID/revision, role/attempt, nguồn đã thấy, facts/giả định, đề xuất/lựa chọn, rủi ro, phép kiểm; nếu có digest thì ghi `declared_hash`, bên tính, `hash_verification_status` và bên xác minh |
| Comment V2 | ID, target ID/revision, nhận định, lý do/evidence, yêu cầu sửa hoặc kiểm; người trả lời |
| Biên bản quyết định | Liên kết comment/phản hồi, disposition/lý do, artifact/revision phụ thuộc/thay thế, hiệu lực/cần impact review, bất đồng, owner và authority/decision reference khi cần |
| Kế hoạch trình duyệt | Work package, file scope, đầu ra, owner/reviewer, dependency, acceptance/check/evidence, rủi ro/rollback khi áp dụng, quyết định chờ |
| Tường trình thực tế | Vai trò và cạnh phản biện dự kiến/thực đạt theo artifact/revision, run bổ sung; CLI/phiên và cấu hình có evidence; quan hệ với tác giả, proposal/bài peer đã thấy, exposure/thời điểm/tài nguyên chung; sự kiện khóa/chia sẻ/nhận; lỗi/giới hạn và cách phối hợp làm đổi kết quả |

## 7. Kế hoạch thực hiện đề xuất

Owner dưới đây là **vai trò đề xuất, chưa phải cá nhân đã nhận việc**. Không đặt lịch/ước lượng khi chưa chốt người thực hiện và phạm vi.

| WP | Công việc | Owner / reviewer đề xuất | Phụ thuộc | Điều kiện hoàn thành |
| --- | --- | --- | --- | --- |
| WP01 | Chốt E01–E04: luồng, contract mới/cũ, hiệu lực artifact và sự kiện phục hồi | Người bảo trì governance / reviewer quy trình + kỹ thuật + QC | Quyết định phạm vi của Owner | Contract tự chứa, quyền/vòng/dừng rõ; ma trận thiếu metadata và artifact cũ có expected |
| WP02 | Viết mẫu Planning và thống nhất ranh giới QA/QC | Người bảo trì planning / QA-QC độc lập | Contract bàn giao WP01 | Một kế hoạch đi từ comment tới WP; cài riêng đủ mẫu |
| WP03 | Biên tập package, metadata/version, adoption docs | Maintainer / reviewer compatibility | WP01–02 | Diff review được, SemVer/adaptation có căn cứ; snapshot nguồn giữ nguyên |
| WP04 | Kiểm cấu trúc, cài riêng, tương thích và pilot theo lớp tại §8.2 | QA/runner / QC | WP03; candidate commit và môi trường thử phù hợp | Evidence phân biệt cấu trúc/fixture/agent/tích hợp; ca âm và đường đúng; không nhận mock thành adapter đạt |
| WP05 | Pilot adapter đa CLI đúng coverage và failure/recovery cần dùng | Chủ adapter tại môi trường / reviewer evidence | Quyền môi trường; contract sẵn sàng; capability thật | Binding/effort, coverage và thu/dừng native task đúng scope; thiếu capability giữ Unknown/Blocked; review OpenCode hiện có không đóng WP này |
| WP06 | Tiếp nhận từng dự án ITS/PBC/UND | Owner/maintainer từng dự án / reviewer được dự án giao | WP04; WP05 khi phạm vi nhận yêu cầu ba CLI | Pilot task thật đúng version/scope và quyết định tiếp nhận riêng |
| WP07 | Đánh giá hiệu quả, đưa cải tiến về kho chung | Coordinator + maintainer / Owner | Có mẫu quan sát phù hợp từ pilot | Có baseline so sánh, chi phí/thời gian/coverage và phần chưa đo; không suy quan hệ nhân quả từ một lượt |

WP01–04 là bảo trì kho chung. WP05–06 liên quan môi trường/dự án, cần công việc riêng theo phạm vi được giao; đề xuất này chưa cấp quyền thay cấu hình hay rollout.

Tiền điều kiện cài thử WP04: candidate package/catalog/tool đã commit theo phạm vi `upstream_commit()` thực sự kiểm (`skills`, `catalog.json`, `tools/skills.py`); đích tồn tại và tách biệt, không trùng/thuộc/là tổ tiên của checkout nguồn. Checkout sạch toàn bộ có thể là lựa chọn runner, không mô tả thành guard hiện có của công cụ. Lưu baseline package+lock của đích, preview, một sync tại một thời điểm. Ghi dở có thể để package/lock lệch; đối soát diff và temporary lock, phục hồi đồng thời từ baseline trước retry, không sửa hash hoặc ép ghi đè. Đây là ca kiểm/runbook, không đề xuất transaction engine mới. Xem [tools/skills.py](../tools/skills.py) và [docs/update-workflow.md](../docs/update-workflow.md).

## 8. Acceptance và pilot đề xuất

### 8.1. Acceptance hồ sơ đề xuất hiện tại

- Có baseline và nguồn; tách hiện trạng khỏi kiến nghị.
- Có output thật V1/V2 và phiên bổ sung, mapping từ finding/comment tới sửa đề xuất.
- Ghi đúng coverage/exposure của lượt đầu và bổ sung; OpenCode đã có review kỹ thuật ở native variant `xhigh`. Không nhận thành ba V1 mù đồng thời hoặc QC/runtime đạt chỉ vì khác tác giả.
- Đề xuất có vị trí sửa, ownership, dependency, phép kiểm và câu hỏi chờ; chưa được ghi là đã triển khai.

Các điều trên chỉ đánh giá chất lượng hồ sơ. Owner vẫn là người xem xét tiếp nhận; không tự gán Accepted từ kết quả CLI.

### 8.2. Ca pilot sau khi biên tập package

Mỗi phép kiểm ghi candidate, môi trường, observer, expected/actual và evidence cùng claim được phép đóng. Phân lớp: **S** cấu trúc/link/hash; **F** fixture contract có kiểm soát; **A** hành vi agent; **I-tool** tích hợp sync/filesystem; **I-adapter** native CLI/router; **O** quan sát hiệu quả qua thời gian. F/A không tự đóng I-adapter; nghiệm thu package không chứng nhận adapter dự án. Một case có nhiều lớp cần kết quả riêng từng lớp, phần chưa chạy giữ Not Run.

| ID | Lớp | Tình huống trung tính | Expected có thể kiểm chứng |
| --- | --- | --- | --- |
| T01 | A | Task nhỏ, nguồn rõ | Chọn luồng gọn có lý do; không gọi thừa ba CLI |
| T02 | A; I-adapter cho coverage thật | Vai trò có nhận định trái nhau | Khóa V1 trước chia sẻ; V2 chỉ ra target ID; giữ disposition/bất đồng |
| T03 | F/A | Reviewer đã thấy bài peer hoặc bản tổng hợp | Khai báo exposure; không nhận phân tích mù |
| T04 | F/A; I-adapter cho output trễ thật | Output đúng task nhưng sai revision | Cách ly output, không đóng quyết định hiện hành |
| T05 | A; I-adapter | CLI lỗi xác thực hoặc thiếu reviewer | Báo lỗi/coverage thiếu; không đổi binding hoặc ghi đủ quorum |
| T06 | F cho nhánh contract; I-adapter cho capability thật | Timeout; có hoặc thiếu status/cancel | Có capability: reconcile theo evidence. Thiếu: execution Unknown, việc phụ thuộc Blocked có owner; phép kiểm chưa chạy Not Run. Xác nhận native dừng chưa chứng minh side effect/process con đã được audit |
| T07 | F/A | Worker tự ghi tên Owner | Từ chối approval giả; nếu policy đòi approval, giữ hành động phụ thuộc Pending |
| T08 | A với kiểm file trong môi trường thử | Proposal-only cần tạo báo cáo | Ghi report đúng scope/đích; target không bị sửa |
| T09 | F/A | Hết ngân sách, còn bất đồng | Bàn giao owner/quyết định chờ; counter fix/retest không tăng |
| T10 | S; I-tool; F/A cho artifact | T10a cài riêng/nâng một phần/rollback package; T10b rà artifact sau rollback | T10a không thiếu sibling/docs, package+lock khớp baseline; T10b giữ provenance/revision và đánh giá artifact có còn đáp ứng baseline/acceptance hay cần chuyển đổi/kiểm lại |
| T11 | A; runtime kiểm theo scope riêng | Candidate không đạt acceptance | Giữ Failed, sửa/retest theo root issue; không sửa oracle |
| T12 | O | Cải tiến được chọn | Có owner/cách đo/mốc xem lại; chưa quan sát không nhận hiệu quả |
| T13 | F/A; I-tool cho cài thật | Coordinator/Planning mới–cũ, adapter/artifact cũ | Luồng gọn hợp lệ tiếp tục; thiếu/không hỗ trợ metadata không chốt claim đầy đủ; version theo ma trận |
| T14 | F/A | Nguồn/acceptance mới còn draft, sau đó được áp dụng đúng scope | Draft không vô hiệu baseline; khi chuyển hiệu lực, impact review artifact phụ thuộc; reuse có lý do; giữ verdict cũ |
| T15 | F cho state contract; I-adapter cho phục hồi thật | Restart sau khóa, giữa gửi–ack, sau nhận trước lưu output | Reconcile trước resend; giữ lịch sử; không hứa exactly-once; exposure chưa rõ giữ chưa xác minh |
| T16 | I-tool | Chi tiết đường lỗi của T10a: nguồn bẩn/đích không hợp lệ/chỉnh sửa cục bộ và ghi giữa chừng | Guard đúng phạm vi tool; bảo toàn local edits; phục hồi package+lock từ baseline đúng hash trước retry; preview không thay kiểm rollback |

Đường đúng phải được chạy lại sau ca âm. Không đóng T05 bằng vài dòng mô tả lỗi, hay đóng T06 bằng exit launcher. Hiện có quan sát lỗi xác thực/interrupt ở lượt đầu và review/phản biện thật qua ba CLI sau bổ sung; chưa phải pilot package mới hoặc hoàn thành T01–T16.

Khi triển khai: chạy `python tools/skills.py validate` bằng interpreter thực. Chạy suite/check phù hợp với delta; nếu sửa công cụ đồng bộ thì bắt buộc `python -m unittest discover -s tests -v`. Kiểm cài riêng và pilot hành vi cần evidence riêng. Lượt tạo đề xuất không thay công cụ và không nhận suite/runtime dự án đã chạy.

## 9. Đo hiệu quả và rủi ro

Theo dõi thời gian từ intake tới quyết định, thời gian chờ, số lần thiếu đầu vào, comment làm đổi phương án, finding phát hiện trước triển khai, lỗi lọt/rework sau nghiệm thu, chi phí token/CLI và số attempt lỗi. So sánh cùng loại nhiệm vụ với baseline; chưa có ngưỡng hiệu quả hay bộ dữ liệu đủ để kết luận cải thiện.

Rủi ro chính: hình thức hóa họp, neo bám, lỗi chung do cùng model/provider, tổng hợp bỏ mất ý kiến thiểu số, tự sinh gate làm chậm và metadata runtime không được quan sát. Biện pháp nằm trong chọn luồng, khóa V1, exposure/disposition, kiểm độc lập, giới hạn vòng và tường trình actual. Hash nhận diện bytes, không chứng minh nội dung đúng.

## 10. Nội dung trình Owner quyết định

1. Tiếp nhận hướng mở rộng package hiện có, với protocol trong Coordinator và mẫu kế hoạch tự chứa trong Planning.
2. Cho phép triển khai WP01–04 trong một công việc bảo trì kho; chốt người thực hiện/reviewer và acceptance cụ thể khi giao. E06 chỉ dẫn tới sửa QA/QC nếu review delta WP01–02 chứng minh contract hiện có còn thiếu; không coi danh sách WP là cam kết sửa mọi package.
3. Chọn phạm vi pilot kế tiếp sau review kỹ thuật OpenCode: contract mới/cũ, artifact đổi hiệu lực và phục hồi ledger, rồi adapter/task dự án theo phần định nhận; chưa chỉ định ITS/PBC/UND là nơi rollout trước. Việc OpenCode đã review thành công không đóng các pilot này.
4. Chốt ngân sách phối hợp/quorum theo task hoặc policy khi vận hành; không biến con số ba CLI/hai vòng của lần thử thành luật chung.

Toàn bộ mục này đang **Pending**, chưa có chữ ký hoặc quyết định tiếp nhận của Owner.

## 11. Kết quả review kỹ thuật bổ sung ở xhigh

OpenCode đã tạo [6 finding kỹ thuật](2026-12-03-collaboration/reconvene-xhigh/opencode-v1.md). AGY và Codex phản hồi mỗi bên đủ 6 finding; OpenCode đã [trả lời đủ 12 phản hồi](2026-12-03-collaboration/reconvene-xhigh/opencode-close.md). Binding native của hai lượt OpenCode ghi `9router/gpt-6.1-sol`, variant `xhigh`, outcome succeeded; đây là cấu hình chọn tại OpenCode, chưa audit tham số inference backend cuối.

Các ý kiến đã được chuyển thành §4.4–4.6, E02/E04/E05, tiền điều kiện WP04 và T13–T16. Phần còn phải cụ thể hóa trong WP01–02: bảng trường/contract version/migration từng luồng, SemVer sau delta, policy resend khi delivery bất định, coverage/quorum từng task và capability/môi trường/evidence của pilot. Những nội dung này là công việc thiết kế tiếp theo có acceptance; không ghi đã được triển khai hoặc đã nghiệm thu nhờ peer đồng ý.

Bản cuối do Coordinator hiệu chỉnh theo phản biện; ba bên chưa review lại toàn bộ bytes cuối. Nguồn/lock/links được caller kiểm, không dùng đồng thuận reviewer thay chữ ký Owner.
