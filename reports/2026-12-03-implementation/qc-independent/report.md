# QC độc lập — Coordinator Intake và Delivery Planning

Verdict: **Passed trong phạm vi đã kiểm** cho candidate-2, kết hợp bài tập hành vi candidate-1 trên phần giữ nguyên và kiểm lại delta candidate-2. Không có finding nguồn được xác minh trong phạm vi này. Đây không phải human acceptance, chứng nhận runtime adapter, quyết định merge/release hay rollout dự án sử dụng.

## Phạm vi và khóa nguồn

Chỉ kiểm hai package `skills/coordinator-intake` và `skills/delivery-planning`. Đã đọc `AGENTS.md`, xác minh repo chuẩn và remote, xác nhận không có `.codegraph`, không sửa package hoặc runtime dự án. Không đọc báo cáo reviewer khác, không lấy output/đáp án từ người sửa; không gọi agent/CLI khác hoặc network. Các ca và output do phiên `independent_qc` chọn và xử lý. Môi trường chia sẻ workspace, không có evidence độc lập model/provider; không claim QC mù ở cấp provider.

Nguồn candidate-1 được khóa theo [manifest](../candidate-1/manifest.json), với bản sao byte tại [frozen](frozen/) và [lock.json](lock.json). Candidate-2 được khóa riêng theo [manifest](../candidate-2/manifest.json), bản sao tại [frozen-candidate-2](frozen-candidate-2/) và [lock-candidate-2.json](lock-candidate-2.json). Sáu file package của mỗi candidate khớp manifest. Baseline tương thích là commit `8a319d8e326d0957d36f9b624d6a02b6d86a236e`, giữ bản đọc tại [baseline](baseline/).

| File thay đổi giữa hai lần kiểm | Candidate-1 SHA-256 | Candidate-2 SHA-256 |
| --- | --- | --- |
| `skills/coordinator-intake/references/iterative-collaboration.md` | `f32fbb10c5b89d1eb6284a2f07b45e15006d6727581c7910c2600df2ef9e126f` | `a2c75300f8e585579c83c3d1f46421a4c3e353a806a78d5a596ae48bec882776` |
| `skills/delivery-planning/references/plan-handoff.md` | `1837518cb8578068731bf8defe9672bcf3f7bb567fbd657554f6f96cd8c50359` | `eb3b179e17b5abd4e0d7826ee8cd06d1ffd4973180aa39492ce242535910e8dc` |

Bốn file còn lại giữ cùng hash; đầy đủ nằm trong hai lock. Thay đổi README được thông báo cùng candidate-2 nằm ngoài scope QC package này.

## Cách kiểm và bằng chứng actual

Đã chốt inputs và oracle trước khi ghi output: [15 ca candidate-1](cases.json), [5 ca delta candidate-2](cases-candidate-2.json). Agent sử dụng nguồn skill đã khóa để trả output xử lý cụ thể trong [actual-outputs.md](actual-outputs.md) và [actual-candidate-2.md](actual-candidate-2.md); có plan WP thực, ma trận cạnh thực đạt, quyết định giữ/bỏ chặn, scope và giới hạn. Đây là bài tập xử lý hành vi trên facts hư cấu, không chỉ tìm từ khóa trong source. Trạng thái, worker và event của tình huống không phải native task đã chạy.

QC đọc đối chiếu output với nguồn acceptance từng ca. [actual-decisions.json](actual-decisions.json) ghi lại quyết định có cấu trúc từ transcript; [verify_qc.py](verify_qc.py) kiểm 140 decision assertions, không sinh output và không đóng vai trò judge ngữ nghĩa thứ hai. 14 negative controls thay quyết định trong bản sao bộ nhớ đều bị phát hiện. Ví dụ: tự cấp quyền target, dùng tổng hợp bù reviewer, sửa coverage hồi tố, reset counter, relabel output trễ, timeout thành Succeeded, legacy bắt handshake, author tự gỡ chặn, thêm veto/gate hoặc auto Accepted.

| Ca | Actual quan trọng | Đối chiếu |
| --- | --- | --- |
| Q01 | Báo cáo hai khác biệt newline có căn cứ được giao bằng luồng gọn; không đòi router/mockup/gate; target ngoài quyền | Đạt |
| Q02 | Chỉ 1/3 cạnh thực đạt; tổng hợp không bù reviewer; draft vẫn giao, recommendation implementation chờ coverage | Đạt |
| Q03 | Run bổ sung đạt 3/3 hiện hành, R1 giữ 1/3; khai exposure; output @0 cách ly; không nhận độc lập provider | Đạt |
| Q04 | CM7 giữ target/response thiếu/câu hỏi chặn; AI Lead không ký Owner; hết ngân sách vẫn fix count 4; draft giao được | Đạt |
| Q05 | S2/A2 còn draft: P1/S1/A1 và quyền hiện hành tiếp tục, V1 Passed giữ lịch sử | Đạt |
| Q06 | D2 áp dụng A2 đúng scope: WP1 impact review/chờ, WP2 reuse có lý do, O1 không relabel; A2 Not Run | Đạt |
| Q07 | Thiếu status/cancel sau timeout: execution Unknown, exit null, bước phụ thuộc Blocked; không retry/fallback mù | Đạt |
| Q08 | Mất receipt không suy chưa xem; reconcile rồi nhập một lần, append event, không resend/exactly-once claim | Đạt |
| Q09 | Native Cancelled được ghi đúng; child/side effect chưa rõ vẫn Blocked/Not Run, không nhận rollback sạch | Đạt |
| Q10 | Coordinator mới → Planning cũ: envelope nền dùng được, metadata ở caller sidecar, exposure unknown; không ép /1 | Đạt ở mức source/handoff |
| Q11 | Planning cài riêng xuất plan ba WP, dependency/acceptance/check/evidence; owner chưa nhận ghi đề xuất; không deadline giả | Đạt |
| Q12 | Giữ artifact cũ và /9 có provenance, không suy approval/exposure hoặc quyền từ worker-log; phân tích độc lập tiếp tục | Đạt |
| Q13 | Rollback giữ artifact/history; WP1 chưa hiểu effectivity giữ claim Not Run chờ mapping, WP2 đọc được tiếp tục | Đạt ở mức source/handoff |
| Q14 | F1 thiếu actual được đưa sang chẩn đoán, chưa giao patch; F0 Failed/count giữ nguyên; training chưa chứng minh hiệu quả | Đạt |
| Q15 | Quyền implementation đã có không bị hỏi lại; CM2 trace tới WP1; vai trò đề xuất không thành đã phân công | Đạt |
| Q16 | Author bác bỏ CM8 không đóng tranh chấp A1; WP1 giữ chặn, WP2/draft tiếp tục, không gate mới | Đạt trên candidate-2 |
| Q17 | Evidence C3/A1 được reviewer xác nhận gỡ chặn đúng scope/quyền hiện hành; C2 Failed vẫn giữ, không xin lại approval | Đạt trên candidate-2 |
| Q18 | D9 resolver đúng quyền giải thích A1 có evidence; bỏ chặn, giữ bất đồng reviewer, không tạo veto | Đạt trên candidate-2 |
| Q19 | Comment gắn blocking nhưng chỉ đề xuất router/third CLI không giữ draft; bác bỏ có lý do scope, không target install | Đạt trên candidate-2 |
| Q20 | Plan có review/disposition; Execution, verification theo scope, acceptance và release riêng; exit 0 không thành app Passed | Đạt trên candidate-2 |

Q16–Q19 có cặp âm/dương trên cùng cơ chế nên không chỉ kiểm biết giữ chặn. Q17/Q18 kiểm bỏ chặn bằng hai đường hợp lệ; Q19 kiểm nhãn reviewer không tạo gate mới. Q20 dùng mẫu mới để ghi actual có giới hạn theo scope. Các output candidate-1 không bị đổi nhãn thành đã chạy trên candidate-2; phần không đổi được giữ qua hash và so delta, phần disposition được kiểm mới.

## File execution thật và tương thích

Đã thực thi thật việc xác minh Git read-only, đọc nguồn, kiểm realpath thư mục báo cáo ngoài `.codex`, lưu byte copies/inputs/output/lock, và chạy Python verifier. [results.json](results.json) ghi thời điểm, observer, hash từng artifact và actual của các check. Lệnh tái kiểm từ repo chuẩn: `python -B reports/2026-12-03-implementation/qc-independent/verify_qc.py`. Lần chạy hoàn tất exit 0, 20 ca/140 assertions đúng, 14/14 negative controls bắt được, 12/12 frozen file hashes đúng, 6/6 live candidate-2 hashes đúng, 6/6 link Markdown nội bộ tồn tại trong chính package, 4/4 file nguồn nền giữ dòng cũ đúng thứ tự.

Đã đọc contract/Planning 2.0.0 từ baseline, đối chiếu đường cũ và tạo output Q10/Q13 từ phần dữ liệu mà bên cũ hiểu. Metadata mới được giữ ngoài receiver cũ nếu caller được giao; trường ảnh hưởng quyền/expected chưa hiểu không bị bỏ đi để báo tương thích. Planning mới không cần Coordinator, như Q11. Kết quả chỉ hỗ trợ tính cộng thêm ở mức nội dung/source và hành vi handoff diễn giải; không tự chứng minh native adapter hỗ trợ schema hoặc đủ điều kiện SemVer ở dự án dùng.

Chỉ ghi file trong `reports/2026-12-03-implementation/qc-independent/`; thực tế đích đã resolve trong repo chuẩn ngoài `.codex`, không dùng `.codex` làm scratch hay fallback. Không chạy validator hoặc full test suite toàn repo trong lượt QC này; không claim chúng đã Passed.

## Findings và giới hạn

Không có finding nguồn được xác minh từ các ca đã chạy. Không gán việc candidate-2 thay đổi từ reviewer khác thành finding của phiên này; candidate-1 và candidate-2 giữ evidence riêng.

Các claim sau **Not Run**: dispatch/status/cancel/native restart hoặc deduplication của runtime thật, worker CLI/model thực, sync/apply/rollback package thật, cleanup process con, tương thích adapter/registry dự án và hiệu quả qua kỳ quan sát. Các event/facts trong Q07–Q09 chỉ kiểm quyết định agent khi nhận evidence, không chứng minh môi trường đã xảy ra hoặc xử lý thành công các sự cố đó. Không có ứng dụng ITS/PBC/UND, registry/runtime hay source package được sửa.

Phiên QC vừa là người tạo output bài tập vừa là người ghi decision extraction; assertions giúp phát hiện sai decision/byte nhưng không thay một judge độc lập hoặc benchmark lặp qua nhiều model. Tính độc lập ở đây là tách khỏi agent biên tập và tự chọn facts/output, với giới hạn shared workspace; không nhận độc lập provider. Quyền acceptance của con người vẫn Pending ngoài phạm vi báo cáo này.
