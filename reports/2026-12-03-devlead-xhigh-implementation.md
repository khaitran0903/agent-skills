# Triển khai quy trình phối hợp và Dev Lead Extra high

Ngày 03/12/2026, Asia/Bangkok. Owner đã đồng ý phương án điều phối, cuộc họp thay đổi CLI, rồi giao: “Anh đồng ý! Em chủ trì triển khai xong, merge local + orgin nhánh main nha.” Đây là quyền thực hiện và đồng bộ Git trong phạm vi đã chốt; không phải quyền triển khai ứng dụng hay đổi mọi CLI.

**Đã triển khai và kiểm chứng phần quy trình chung cùng routing Dev Lead xhigh.** Mặc định BA/QA giữ Codex; AGY của BA/QA chỉ được thử bằng override riêng từng task. Mẫu pilot nhỏ chưa đủ để tiếp nhận mặc định hoặc kết luận hơn về chất lượng/chi phí. Trạng thái worker native vẫn `Review`; không sửa record thành `Done` bằng kết quả review ngoài launcher.

## Thay đổi ở hai repo

| Repo | Kết quả | Candidate được kiểm |
| --- | --- | --- |
| `agent-skills/` | Release metadata 0.7.0; Coordinator và Planning 2.1.0. Bổ sung vòng phân tích độc lập → phản biện → disposition → sửa → QC, khóa revision, coverage và mẫu bàn giao tự chứa. | [Manifest 14 tệp](2026-12-03-implementation/candidate-2/manifest.json); bytes cuối giữ đúng manifest đã review |
| `PBC/` | Chỉ Dev Lead mặc định AGY `gemini-4-hydrogen-xhigh/xhigh`; resolver đọc model riêng role, giữ precedence và chặn cặp sai trước dựng command. Đồng bộ test/docs/ủy quyền. | `39db46fb1a1136c2db28468c4d01bbeb1a5cd394`, [manifest 9 tệp](2026-12-03-routing-implementation/candidate-2.json) |

Dev Lead đổi CLI tường minh thì lấy default của CLI đích, không mang model/effort cũ theo. Muốn quay baseline theo task phải ghi cả `gemini-4-hydrogen-high` và `high`; override một nửa bị từ chối. `commandLine` kiểm binding được pin mà không resolve lại theo registry mới. Attempt high/high đã dispatch vẫn render high/high. CLI default AGY, FE/UX/UI/Docs, BA/QA, OpenCode disabled và ranh giới quyền được bảo toàn.

Quy trình chung nằm tại [Coordinator](../skills/coordinator-intake/references/iterative-collaboration.md) và [Planning](../skills/delivery-planning/references/plan-handoff.md). Không sync package 2.1.0 vào ITS/PBC/UND trong task này; thay đổi PBC là delta routing được giao riêng. Nguồn snapshot lịch sử và công cụ sync của kho chung giữ nguyên.

## Đã phối hợp như thế nào

| Bên | Việc thực hiện thực tế | Kết quả / evidence |
| --- | --- | --- |
| Owner | Chọn Dev Lead Extra high, đồng ý điều phối, giao triển khai và merge/đồng bộ main | Tin nhắn trực tiếp; PBC lưu bản chép trung thực trong `docs/development/approvals/devlead-xhigh-20261203-authorization.json`, không tự tạo chữ ký/thời điểm human |
| Coordinator / Host | Khảo sát, khóa candidate, vận hành CLI, xử lý finding, thu logs/hash và chuẩn bị Git | [Cuộc họp](2026-12-03-cli-routing-dev-lead-xhigh.md): 3 CLI, 2 vòng + phản hồi tác giả, 18 nhóm phản biện |
| Codex PM, xhigh | Pre-review độc lập trước sửa PBC, kiểm phạm vi và quyền đã có | [PM pre-review](2026-12-03-routing-implementation/pm-pre-review.md); không thay human approval |
| AGY, xhigh | Rà quy trình/policy; phát hiện renderer thiếu guard, dữ liệu evidence/scope cần làm rõ | [Review](2026-12-03-routing-implementation/r2-agy.md), [đóng source](2026-12-03-routing-implementation/close-agy.md), [đóng evidence](2026-12-03-routing-implementation/evidence-agy.md) |
| OpenCode, xhigh | Review kỹ thuật độc lập, rà precedence/pinning/launcher và hồi quy | [Review](2026-12-03-routing-implementation/r2-opencode.md), [đóng source](2026-12-03-routing-implementation/close-opencode.md), [đóng evidence](2026-12-03-routing-implementation/evidence-opencode.md) |
| QC phiên riêng | Tự xây expected, kiểm exact source, negative control, phát hiện bảng routing/wording chưa đồng bộ | [QC routing](2026-12-03-routing-implementation/qc-independent/report.md): 16/16 routing, 13/13 assertions riêng; ca âm trả exit 1 đúng; không nhận smoke của Host là QC tự chạy |
| BA / QA AGY theo task | BA thiết kế tiêu chí; QA suy oracle từ đặc tả trung tính, không nhận output BA/implementation | Bốn quy tắc và bảy case; kết quả pilot cùng thư mục evidence, không cấp implementation authority |

Các finding về source đã sửa và được kiểm lại: guard cho pinned binding; model/override sai kiểu và role kế thừa prototype; scope bản chép ủy quyền; bảng hiện hành còn high; vị trí lưu binding/hash so với command. Không nới oracle để làm test đạt. Review cuối AGY/OpenCode đã đóng mục còn chờ full-suite và native smoke trên đúng candidate.

## Kiểm chứng và các lần không đạt

| Kiểm | Actual | Giới hạn |
| --- | --- | --- |
| Kho chung | Validator đạt 15 package/60 source files; full suite **47/47**, 38.749 giây | Kiểm cấu trúc/công cụ; không chứng minh rollout adapter |
| PBC final candidate | Full suite **75/75**, 0 failed/skipped, 212.027 giây | Dùng upstream fixture clean ở baseline 0.6.0 cho AS060, không trỏ vào kho 0.7.0 đang sửa |
| QC riêng | 16 routing + 13 assertions độc lập đạt; negative control fail đúng; hash ổn định | Unit/static, không phải smoke/provider hoặc reconcile thật |
| Dev Lead native smoke | Launcher thật, candidate đúng; `xhigh/xhigh`, native `SUCCESS`, exit 0, không timeout; marker ngoài prompt được đọc đúng; không có tracked changes | Xác minh binding/argv, nguồn/report hash; chưa audit reasoning cuối provider hoặc quyền terminal/write cưỡng chế |
| BA pilot | Lượt 002 đủ R1–R4, source ID đúng, read-only/Review | Reviewer vẫn phải xét ngữ nghĩa; một mẫu nhỏ |
| QA pilot | Lượt 001 khớp **7/7** expected đã khóa, độc lập từ source | Thiết kế oracle, không thực thi copy hay kiểm code ứng dụng |
| Cặp Dev Lead high/xhigh | Cả hai đúng 4/4 quy tắc và 7/7 expected; high đạt rubric thiết kế; xhigh002 **Failed** mục authority-scope vì thêm blanket maintainer gate | Draft Coordinator sửa wording và được QC đóng delta; original native verdict vẫn Failed, không waiver hoặc nhận là ưu thế xhigh |

Evidence chính: [PBC 75 tests](2026-12-03-routing-implementation/pbc-suite-candidate-2.txt), [shared validator](2026-12-03-routing-implementation/shared-validator-final.txt), [shared 47 tests](2026-12-03-routing-implementation/shared-unittest-final.txt), [smoke result](2026-12-03-routing-implementation/PBC-DEVLEAD-XHIGH-SMOKE-002-result.json), [đối soát hash/native](2026-12-03-routing-implementation/final-evidence-verification.json).

Giữ nguyên lịch sử không đạt:

- Probe AGY đầu cuộc họp dùng Hydrogen-high với xhigh bị CLI từ chối trước inference. Đã chọn đúng variant cùng họ Hydrogen-xhigh, không silently hạ effort.
- Full suite PBC đầu đạt 69/74: bốn ca thiếu upstream fixture sạch và một assertion governance vẫn kỳ vọng mọi AGY high. Bổ sung fixture đúng revision, cập nhật riêng expected Dev Lead theo requirement; lượt cuối đạt 75/75 sau thêm guard case. [Log đầu](2026-12-03-routing-implementation/pbc-suite-initial.txt), [lượt 74/74 trung gian](2026-12-03-routing-implementation/pbc-suite-final.txt) được giữ riêng.
- BA lượt 001 đúng bốn tiêu chí và nguồn dạng object, nhưng harness ngầm đòi chuỗi không được prompt chỉ rõ. Native exit 0, harness exit 1; không suy thành lỗi ngữ nghĩa BA. Lượt 002 là attempt mới với prompt nêu rõ kiểu chuỗi, không ghi đè lượt đầu hoặc sửa expected.
- Dev Lead xhigh comparison lượt 001 bị launcher `WRITE_OUTSIDE_SCOPE`: Host tạo chính file biên bản PBC trong lúc task read-only chạy; native exit 0 nhưng task giữ `Failed`. Không nhận đây là lỗi model hoặc waiver lên Passed. Host chuyển bản nháp ra ngoài worker, chạy attempt 002 trên cùng source sạch, nhận `Review`, exit 0, `changedFiles: []`; chỉ sau khi task kết thúc mới đưa bản nháp về. Phòng ngừa: không biên tập ngay cả report trong worktree của task read-only đang chạy.

## Pilot, tiếp nhận và phần chưa mở rộng

M1 routing và M2 native read-only smoke đã có bằng chứng. M3 terminal/build/write không cần cho nhiệm vụ phân tích này, chưa chạy và không nhận là capability đã đạt. M4 có mẫu BA/QA và cặp Dev Lead high/xhigh đã được QC chấm: [grading độc lập](2026-12-03-routing-implementation/qc-independent/m4-design-grading-v1.json), [draft hiệu chỉnh](2026-12-03-routing-implementation/m4-corrected-handoff.json). Rubric/expected khóa trước khi QC đọc output; high đã dispatch trước thời điểm khóa nên không nhận là rubric được preregister trước mọi lượt chạy. Wording future handoff dùng alias `backend` được chuẩn hóa thành role `be` khi chuẩn bị dispatch; không mở role/schema mới.

M4 chưa đạt toàn bộ tiêu chí chất lượng ở original xhigh artifact; việc đóng correction chỉ áp dụng bản draft Coordinator, không thay verdict native gốc. Đây là finding đầu ra thiết kế, đã xử lý trước sử dụng, không phải lỗi resolver/registry hoặc waiver cho test thất bại trên main. M5 áp dụng đúng mục tiêu routing Dev Lead xhigh do Owner chọn sau khi M1/M2 đạt; chưa tiếp nhận default AGY cho BA/QA và không suy xhigh tốt hơn high. Kết quả này củng cố việc phải có phản biện/QC cho cả model xhigh.

WP01–04 của quy trình chung đã hoàn thành trong kho; WP05–07 về adapter thực tế, rollout từng dự án và số liệu dài hạn còn là giai đoạn tiếp theo. Không nhận fixture nhỏ thay cho kiểm native restart/concurrency/cancel, đối chiếu ledger thực tế hoặc hiệu quả dài hạn. App PBC Giai đoạn 2 không nằm trong scope này.

## Bàn giao và Git

Hồ sơ này khóa source đã kiểm cho bước commit/merge/push `main` được Owner giao; kết quả Git được hậu kiểm bằng SHA của local `main`, `origin/main` sau fetch và ref remote thực. Dùng fast-forward khi đồ thị cho phép, giữ lịch sử, không force. PBC có tệp untracked từ công việc khác: giữ nguyên và không đưa vào commit của task.

Các báo cáo họp/triển khai trước được giữ như record tại thời điểm của chúng, kể cả dòng “chưa commit/push”. Không sửa hồi tố thành quyền hoặc kết quả mới. Publication views đã thay root máy bằng nhãn repo; [transforms](2026-12-03-routing-implementation/publication-transforms.json) giữ digest trước/sau. Verbose AGY runtime diagnostics được lược bỏ, native response/status/stderr cần review vẫn được giữ. Source thật được định danh bằng manifest, không lấy hash bản hiển thị đã thay đường dẫn để thay thế.

Hai harness validation lịch sử được bỏ hard-code thư mục dependency máy, nhận `AGENT_SKILLS_VALIDATION_DEPS` từ caller khi cần. [Digest bản đã chạy và bản công bố](2026-12-03-routing-implementation/legacy-harness-publication.json) ghi rõ thay đổi này không phải lượt test mới. Inventory lịch sử vẫn nhận diện bytes ở thời điểm đã khóa; inventory công bố cuối nhận diện bytes sau thay đường dẫn/portability. Không sửa hash source/reviewer/QC hoặc verdict cũ để che thay đổi publication.

[Inventory công bố](2026-12-03-routing-implementation/publication-inventory.json) còn liệt kê hai báo cáo đề xuất/biên bản đã được cập nhật sau cuộc họp lại xhigh so với inventory cuộc họp đầu. Bản trước họp lại được giữ tại `2026-12-03-collaboration/reconvene-xhigh/proposal-before.md` và `minutes-before.md`; đây là diễn tiến có snapshot, không phải hai bản mới giả khớp hash cũ.
