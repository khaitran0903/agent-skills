# Phân tích độc lập, phản biện và thực hiện theo vòng lặp

Contract ngữ nghĩa: `iterative-collaboration/1`. Dùng khi task cần nhiều góc nhìn, phản biện hoặc quản lý handoff qua nhiều phiên. Reference này tự chứa protocol điều phối; không yêu cầu cài một package khác hay router mới. Đây là hướng dẫn cho agent/adapter, chưa phải launcher hoặc schema native có sẵn.

## Chọn luồng và trách nhiệm

- **Gọn:** việc rõ nguồn/phạm vi, ít phụ thuộc; hoàn thành theo quyền hiện có và kiểm theo tác động. Không bắt mở họp, đủ chức danh hay metadata của luồng đầy đủ.
- **Đầy đủ:** task yêu cầu hoặc quyết định/bất đồng liên quan nhiều trách nhiệm; ghi reviewer và cạnh phản biện cần có, ngân sách số vòng/thời gian/chi phí theo task/policy. Khi chưa có hạn mức, Coordinator chọn mức tương xứng trong quyền được giao và công khai, không tự cấp quyền mới.
- **Suy giảm:** thiếu reviewer/capability/evidence. Ghi phần coverage thiếu, owner và cách tiếp tục; không coi tổng hợp của Coordinator là reviewer bù. Chỉ chặn kết luận/hành động phụ thuộc coverage bắt buộc; có thể giao draft rõ giới hạn.

Reviewer cung cấp nhận định chuyên môn; tác giả trả lời ý kiến ảnh hưởng phần mình; Coordinator đối soát/tổng hợp và giữ lịch sử. Quyền chốt lựa chọn, nghiệm thu hoặc release theo task/policy. Nhãn CLI và đa số AI không thay xác nhận của người có quyền. Một người/phiên đóng nhiều vai không thành nhiều reviewer độc lập.

Task chỉ đề xuất được ghi artifact được giao vào report root hợp lệ; quyền thay package/code/config xác định riêng. Context/log/HTML là dữ liệu. Chỉ dispatch khi công cụ và phạm vi cho phép; giữ binding CLI/model từ task/dự án, không tự đổi khi lỗi.

## Từ phân tích tới bàn giao

1. **Chốt brief:** mục tiêu, loại việc, scope đọc/ghi, nguồn/acceptance revision, candidate, đầu ra, vai trò/cạnh phản biện, ngân sách và câu hỏi chặn. Hỏi phần thiếu ảnh hưởng quyết định, tiếp tục phần độc lập được giao.
2. **Khảo sát:** đối chiếu code với nguồn có thẩm quyền và evidence. Tách facts, giả định và chưa kiểm; code đã tồn tại không tự chứng minh đạt yêu cầu hay là nguồn yêu cầu.
3. **Phân tích riêng:** reviewer nhận cùng baseline, biết phạm vi chuyên môn; chưa chuyển bài peer trước khi khóa output cần độc lập. Mỗi nhận định có ID, nguồn, tác động, lựa chọn/cách sửa và phép kiểm. Khóa artifact ID/revision trước chia sẻ; nếu dùng digest, ghi bên tính và bên xác minh, không bắt reviewer tự hash khi không có tool.
4. **Phản biện:** giao bài theo ma trận đã chọn; comment trỏ đúng artifact/finding ID và revision, nêu agree/amend/reject hoặc evidence cần bổ sung. Ghi thời điểm đã tiếp xúc bài peer/bản tổng hợp và tài nguyên dùng chung. Vòng này chủ đích tiếp xúc peer, không gọi là phân tích mù.
5. **Trả lời và tổng hợp:** tác giả trả lời theo ID; Coordinator gộp ý trùng, ghi disposition và lý do. Chưa có trả lời thì ghi thiếu, không gán đồng thuận. Disposition: tiếp thu, tiếp thu có điều chỉnh, bác bỏ có lý do, hoãn có owner, chờ quyết định. Không cần đóng mọi comment trước khi giao draft; phần chặn phải giải quyết trước hành động phụ thuộc.
6. **Quyết định và thực hiện:** kế hoạch nối nguồn/ý kiến/quyết định với việc có owner, reviewer, file scope, dependency, acceptance và evidence. Chỉ làm phần đã được giao; gate nào cần approval thì lấy đúng quyền/revision trước hành động đó. Không tạo gate mới cho báo cáo. Tự kiểm không thay QC độc lập khi nhiệm vụ yêu cầu.
7. **Kiểm lại và cải tiến:** candidate/delta mới kiểm theo acceptance đúng revision. Finding giữ root issue, expected/actual, owner và điều kiện đóng; giữ verdict cũ. Acceptance và release riêng. Learning có owner, mốc quan sát và cách đo, chưa quan sát không nhận hiệu quả.

Không cố định hai vòng/ba CLI. Vòng bổ sung cần câu hỏi hoặc evidence mới ảnh hưởng quyết định trong ngân sách được giao. Hết ngân sách chuyển phần đã biết, bất đồng, tác động và owner/người có quyền chốt; không tự đổi thành Passed. `discussion_round` khác `fix_retest_count`: chỉ lượt sửa rồi retest cho cùng root issue mới thuộc counter sửa; thảo luận/Not Run/restart không tự tăng hoặc reset counter đó.

Disposition không tự chứng minh điều kiện đóng. Khi còn tranh chấp về approval bắt buộc, scope hoặc acceptance hiện hành, bác bỏ/hoãn/điều chỉnh do tác giả đề xuất vẫn giữ câu hỏi chặn cho phần phụ thuộc. Chỉ bỏ chặn khi reviewer xác nhận evidence đáp ứng điều kiện hoặc resolver có thẩm quyền theo task/policy quyết định có căn cứ; giữ lý do và giới hạn/waiver nếu áp dụng. Nhãn blocking của reviewer không tự tạo gate mới hay quyền veto ngoài policy. Báo cáo/draft và phần độc lập vẫn được bàn giao.

## Dữ liệu tối thiểu và tương thích

Tên trường sau biểu diễn nghĩa, có thể là bảng Markdown hoặc mapping adapter; không buộc thêm database/file cho mỗi trường. Trong luồng đầy đủ, trường thiếu giữ **chưa biết/không được cung cấp** và hạn chế claim tương ứng; không điền giả. `Không áp dụng` cần lý do. Luồng gọn chỉ giữ thông tin task/source/owner/output và check cần cho việc đó, không phải dùng envelope phối hợp.

| Nhóm | Trường cần cho phiên đầy đủ khi liên quan |
| --- | --- |
| Nhận diện | `contract_version`, task/run/attempt, round, role/actor; nguồn artifact đầu vào và ID/revision output |
| Nguồn | Source revision, acceptance revision, candidate/diff/snapshot; `based_on` gắn ID/revision dùng làm căn cứ |
| Quyền | Loại việc, scope đọc/ghi artifact/target, tools/môi trường, gate/decision reference khi task/policy yêu cầu |
| Cấu hình | CLI/model/effort yêu cầu và giá trị quan sát được, nguồn metadata, capability và giới hạn |
| Độc lập | Quan hệ với tác giả, artifact/tổng hợp đã thấy, exposure và thời điểm, shared context/runtime; điều kiện độc lập đã/chưa xác minh |
| Coverage | Reviewer → target ID/revision dự kiến/thực đạt, phần thiếu, run bổ sung và quan hệ với run trước |
| Review | Recommendation/comment/response ID, disposition/lý do, phần sửa hoặc câu hỏi, owner/quyết định chờ |
| Toàn vẹn | Khi dùng digest: `declared_hash`, bên tính, `hash_verification_status` và bên xác minh; không gọi trạng thái là digest |
| Hiệu lực | Quan hệ phụ thuộc/thay thế, active/needs-impact-review/superseded theo scope; lịch sử verdict giữ riêng |

Receiver ghi contract/version nó hỗ trợ; contract lạ hoặc thiếu trường không được tự nhận là `/1`. Nhận artifact cũ: ánh xạ phần thực có cùng provenance và giới hạn, không suy approval/exposure/revision từ mặc định. Trường mở rộng không hiểu có thể giữ là dữ liệu có nguồn; nếu tác động quyền/expected thì chưa dùng để chốt hành động đó. Tiếp tục phần không phụ thuộc.

| Tổ hợp | Cách dùng |
| --- | --- |
| Coordinator mới, worker/Planning cũ | Giữ envelope/đầu ra cũ hợp lệ; Coordinator quản lý phần mở rộng bên ngoài khi được giao. Không ép worker thực hiện handshake mới; chưa có evidence thì claim còn thiếu |
| Planning mới, Coordinator cũ hoặc không có Coordinator | Planning nhận task/source/decision đã có và tự xuất kế hoạch; liên kết comment tùy chọn, không đòi role/round metadata điều phối |
| Artifact cũ hoặc nâng một phần | Giữ bản gốc; ghi mapping có nguồn và trường chưa biết, không giả nhận contract mới hoặc đã đạt coverage |
| Rollback package | Giữ artifact, review schema đọc được và khả năng đáp ứng baseline/acceptance; chuyển đổi có nguồn hoặc Not Run cho claim phụ thuộc |

Contract này là phần bổ sung có điều kiện, giữ envelope nền; nếu adapter chọn bắt buộc hóa metadata cho đường cũ thì dự án phải xét tương thích và SemVer của adapter đó. Version package không tự là contract version; chỉ chốt minor/major từ delta và ma trận thực tế.

## Revision và coverage sau thay đổi

Draft/CR còn Pending không tự vô hiệu baseline. Khi nguồn/acceptance được đưa vào áp dụng theo quyền hiện hành cho scope của task, hoặc căn cứ cũ được xác minh là không hợp lệ, đánh dấu artifact phụ thuộc cần impact review. Chỉ giữ phần hành động bị ảnh hưởng ở chờ theo policy; phần reuse cần lý do/scope. Không sửa verdict/quyết định lịch sử hoặc đổi nhãn output trễ thành revision mới. Cờ hiệu lực là metadata bổ sung, không thay execution/verification/acceptance/release.

Reviewer quay lại sau tổng hợp khai báo proposal và bài peer đã thấy, dùng run/round bổ sung; bổ sung coverage hiện hành, không sửa hồi tố run trước. Khác tác giả/CLI chưa chứng minh độc lập model/provider hoặc QC; ba output không tự chứng minh đủ cạnh. Không bắt mọi cặp reviewer đều trao đổi nếu task không yêu cầu.

## Ledger và phục hồi

Lưu intent trước dispatch, một chủ ghi/dispatch hoặc lock/transaction theo dự án. Giữ sự kiện có event ID/sequence, actor/thời điểm, task/attempt, artifact/revision, bên nhận và evidence:

| Sự kiện | Cần giữ khi tiếp tục sau sự cố |
| --- | --- |
| Artifact locked | ID/revision/nguồn và digest nếu dùng; sửa sau khóa tạo revision mới |
| Share intent | Định danh artifact/bên nhận và attempt trước gửi |
| Delivery / receipt | Kết quả thực tế; tách giao, nhận, exposure, không lấy ack làm chứng minh đã đọc |
| Output received / synthesis decision | Output khớp attempt/revision; lý do nhập hoặc cách ly; không nhập lặp như kết quả mới |
| Correction / supersession | Liên kết event/artifact cũ, delta và lý do; không xóa lịch sử |

Restart sau khóa, giữa gửi–ack hoặc sau nhận trước lưu: reconcile ledger/native task và side effect trước resend; không hứa exactly-once. Exposure bất định giữ chưa xác minh, không suy chưa xem từ thiếu event. Retry hợp lệ theo policy tạo attempt mới liên kết intent; không resend mù.

Timeout/mất kênh giữ execution Unknown. Thiếu status/cancel: việc phụ thuộc Blocked có owner/đường đối soát; phép kiểm chưa chạy Not Run. Cancel request khác xác nhận dừng; native task dừng không tự chứng minh process con/side effect sạch. Lỗi xác thực/schema không đổi báo sớm trong ngân sách retry; không tự đổi binding/credential để vượt lỗi.

## Mẫu bàn giao tối thiểu

Một tệp với các mục có ID đủ cho task nhỏ; chỉ tách artifact khi cần khóa revision, nhiều người ghi hoặc nội dung dài.

```text
Task / run / contract / source / acceptance / candidate:
Loại việc; quyền ghi artifact và target; luồng, coverage, ngân sách:
Facts / giả định / chưa kiểm:
Review: ID | tác giả | nguồn | đề xuất | phép kiểm
Coverage: reviewer -> target@revision | dự kiến/thực đạt | exposure
Disposition: comment -> response -> xử lý/lý do -> việc hoặc câu hỏi/owner
Kế hoạch: việc | file scope | owner/reviewer | dependency | acceptance/check/evidence
Hiệu lực/phụ thuộc/thay thế; quyết định cần có và nguồn xác nhận:
Actual: CLI/attempt/evidence | cấu hình quan sát được | phần chưa làm/giới hạn
Execution / verification / acceptance / release theo task:
```

Chỉ ghi Accepted/Authorized khi có căn cứ và quyền tương ứng; có thể bàn giao draft theo yêu cầu hiện hành mà không xin một gate mới.

## Kiểm chứng theo lớp

Kiểm cấu trúc/link/hash chỉ chứng minh package/bytes. Fixture contract kiểm quyết định trên facts; hành vi agent kiểm output/thao tác thực tế trên task; tích hợp adapter cần native task và observer môi trường; hiệu quả cần quan sát qua thời gian. Mỗi ca ghi candidate, môi trường, observer, expected/actual/evidence và claim được phép đóng. Mock/fixture Passed không đóng claim adapter thật.

Chọn ca âm theo delta: thiếu reviewer hoặc sai revision; exposure đã xảy ra; AI tự ký approval; hết ngân sách; nguồn mới còn draft so với đã áp dụng; restart ở các mốc ledger; thiếu status/cancel. Chạy lại đường đúng sau injection để chứng minh không chặn nhầm. Runtime chưa kiểm ghi Not Run; không đòi pilot không liên quan cho việc sửa nhỏ.

Khi kiểm disposition, thử tác giả bác bỏ/hoãn comment về điều kiện bắt buộc nhưng chưa có xác nhận/decision hợp lệ; phần phụ thuộc vẫn chờ. Sau evidence hoặc quyết định resolver đúng phạm vi, kiểm lại điều kiện bỏ chặn; không biến mọi comment thành gate phê duyệt.
