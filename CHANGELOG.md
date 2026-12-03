# Thay đổi

## 0.7.0 — 2026-12-03

- Coordinator/Planning lên 2.1.0: phối hợp có điều kiện, khóa artifact, phản biện theo ID/disposition, coverage/exposure; mẫu kế hoạch tự chứa.
- Tách quyền ghi artifact khỏi quyền thay target, ngân sách thảo luận khỏi counter sửa/retest; thêm tương thích mới/cũ, hiệu lực revision và events phục hồi. Không mặc định CLI/model, quorum hoặc gate mới.
- Cập nhật adoption/onboarding/profile; không đổi QA/QC, tools/sync, snapshots hoặc adapter dự án. [Record triển khai/kiểm](reports/2026-12-03-collaboration-implementation.md) ghi actual và giới hạn; không suy pilot kho thành rollout ITS/PBC/UND.

## 0.6.0 — 2026-11-30

- Thực hiện remediation: package tự chứa, header tương thích validator; fixes encoding tests và CI metadata.
- Bảy package lên 2.0.0: coordinator-intake, change-approval, ba-mockup-review, requirements-analysis, delivery-planning, qa-test-design, qc-independent-verification. Major phản ánh thay contract so với draft governance 1.x; không gán lại version cho bytes đã phân phối.
- Governance theo policy/task: đủ approval trước side effect; execution/verification/acceptance/release riêng; Ready theo loại việc; waiver giữ Failed và có quyền/owner/hạn.
- Baseline/target/candidate và approval revision rõ; CR chỉ bao phủ scope; Pending CR không tự vô hiệu baseline; manifest mockup và render adapter theo dự án.
- Coordinator có contract self-contained về input/output, effective binding, ledger bền vững, Unknown/reconcile/retry và backup. Không hiện thực hoặc tự cài runtime/launcher ở ITS/PBC/UND.
- Triage nhận quan sát chưa đủ hồ sơ; root issue/attempt giữ qua đổi CR/restart; ngưỡng họp/vòng sửa do policy dự án chọn.
- Thêm migration/compatibility, sửa onboarding/rollback/pilot claims và profile. [Kết quả triển khai và kiểm](reports/2026-12-01-remediation-result.md) liên kết candidate, actual và giới hạn. [PM CLI vòng 1](reports/2026-11-30-pm-codex-review.md) yêu cầu sửa 2 P2 và 1 P3; trạng thái sửa và thẩm định lại theo record kết quả. Pilot runtime dự án chưa được nhận là đạt.

Các mục 0.5.x bên dưới là lịch sử dự thảo trước remediation, không mô tả policy hiện hành hoặc chứng minh đã phát hành/pilot. Chưa tự tạo tag hoặc triển khai ở dự án sử dụng.

## 0.5.3 — 2026-11-30

### Phân tích và tái cấu trúc hệ thống phối hợp (Ruflo audit)

Dự thảo này từng đề xuất xử lý 4 nhóm vấn đề; các tuyên bố chưa có evidence được thay thế trong 0.6.0: ranh giới vai trò (G), tích hợp Ruflo CLI (I), vòng lặp leo thang (L), và kiến thức dùng chung (K).

#### Tài liệu mới

- **`skills/coordinator-intake/references/ruflo-interface.md`** (MỚI): Mô tả interface tối thiểu Ruflo — tiền điều kiện trước khi nhận task đầu tiên, tín hiệu báo CLI không khả dụng, mẫu routing-matrix.md. Giải quyết I1–I5.
- **`docs/onboarding-checklist.md`** (MỚI): Checklist 4 giai đoạn onboard dự án — thiết lập nền, cài skill, pilot, vận hành. Bảng thứ tự cài skill, checklist vai trò bắt buộc. Giải quyết K4.

#### `coordinator-intake` nâng lên 1.6.0

- Thêm section "Tiền điều kiện dự án" với bảng vai trò bắt buộc (Lead, Tech Lead, BA Lead, PM, Owner)
- Thêm section "Điều kiện kết thúc vòng lặp (Done criteria)" — 4 điều kiện có evidence
- Sửa section "Ủy quyền tạm thời" — phân biệt loại công việc được/không được ủy quyền, cross-reference change-approval, điều kiện bắt buộc (G3, I1)
- Thêm section "Dự phòng khi Coordinator không khả dụng" (G4)
- Sửa section "Họp giải quyết" — làm rõ Coordinator "tổng hợp nhận định" (không tự phân tích) (I3)
- Thêm 3 tình huống thử mới (khẩn nhưng là code, dự án chưa chốt Lead, Coordinator offline)
- Link tới ruflo-interface.md trong quy tắc bắt buộc

#### `change-approval` nâng lên 1.2.0

- Thêm bảng thời hạn phản hồi mặc định (Low/Medium: 2 ngày; High: 1 ngày; Critical: 4 giờ) (L7)
- Đề xuất giới hạn ủy quyền tạm thời; quy tắc theo scope/quyền được chuẩn hóa trong 0.6.0.

#### `ba-mockup-review` nâng lên 1.3.0

- Thêm file `VERSION` vào cây thư mục mockup bắt buộc — quy ước nội dung và quy tắc cập nhật (K1)
- Thêm mục `VERSION` vào checklist `references/mockup-checklist.md` nhóm E

#### `qa-test-design` nâng lên 1.4.0

- Thêm "Điều kiện đầu vào bắt buộc" đồng bộ với `ba-mockup-review` — 3 điều kiện phải đáp ứng trước khi thiết kế test UI (K1, K2)
- Thêm tình huống thử: CR đang chờ duyệt ảnh hưởng layout → ghi Not Run chờ CR giải quyết

#### `qc-independent-verification` nâng lên 1.6.1

- Thêm "Điều kiện bắt đầu kiểm thử UI" đồng bộ với `ba-mockup-review` và `qa-test-design` (K1, K2)
- Thêm tình huống thử: mockup Approved nhưng có CR đang chờ duyệt → ghi Not Run cho phần liên quan

#### `qc-independent-verification/references/resolution-loop.md` cập nhật

- Thêm section "Phân loại mức tác động (khung khuyến nghị)" — bảng 4 mức với tiêu chí và ví dụ (L1)
- Thêm bảng thời hạn tổ chức họp theo mức Finding (L7)
- Thêm section "Xử lý khi QC và Lead bất đồng verdict" — 4 tình huống bất đồng với xử lý cụ thể (G2, L6)

#### Tài liệu docs/ cập nhật

- **`docs/update-workflow.md`**: Thêm section "Xử lý artifact sau rollback skill" — 5 quy tắc giữ artifact và pilot lại khi cần (K3)
- **`docs/roadmap.md`**: Thêm section "Trạng thái pilot theo skill" — bảng 13 dòng với trạng thái pilot, dự án tham chiếu và ghi chú; quy ước nhãn `pilot: false/true` trong catalog (K4)

#### `catalog.json` cập nhật

- Release: `0.5.0` → `0.5.3`
- `coordinator-intake`: `1.1.0` → `1.6.0`
- `change-approval`: `1.1.0` → `1.2.0`
- `ba-mockup-review`: `1.2.0` → `1.3.0`
- `qa-test-design`: `1.3.0` → `1.4.0`
- `qc-independent-verification`: `1.5.0` → `1.6.1`
- Thêm `adaptation` cho `application-security` (OWASP-aligned, không nhập CVE threshold hay scan tool)
- Thêm `adaptation` cho `user-documentation` (cấu trúc tài liệu chung; branding và format tại dự án)

## 0.5.2 — 2026-11-30

### Skill cập nhật — Vòng lặp giải quyết sai lệch tối đa 5 lần

- Thêm `skills/qc-independent-verification/references/resolution-loop.md` (reference dùng chung): đặc tả đầy đủ vòng lặp giải quyết sai lệch — mô tả sai lệch bắt buộc 6 trường (ID, Expected có trích dẫn, Actual + evidence, Bước tái hiện, Mức tác động, Owner); hướng dẫn hiệu chỉnh cụ thể bắt buộc từ Lead trước khi giao sửa; họp giải quyết với agenda 7 mục và mẫu biên bản chuẩn; bảng vòng lặp 5 vòng với quy tắc leo thang (vòng 3 bắt buộc biên bản, vòng 5 PM tham gia, sau 5 vòng leo thang Owner); điều kiện nghiệm thu cuối.
- Nâng `qc-independent-verification` lên `1.5.0`: thêm mục "Xử lý sai lệch và vòng lặp hiệu chỉnh" vào phần Kết quả và retest — mô tả 6 trường bắt buộc; Lead phải cung cấp hướng dẫn hiệu chỉnh cụ thể (phạm vi, hướng tiếp cận, điều kiện đạt, phụ thuộc); dấu hiệu cần họp; giới hạn 5 vòng; tham chiếu resolution-loop.md.
- Nâng `ba-mockup-review` lên `1.2.0`: thêm mục "Xử lý sai lệch implement vs mockup" vào phần checklist QC — quy trình 5 bước (mô tả 6 trường → hướng dẫn rõ → họp nếu chưa rõ → thực hiện → leo thang); tham chiếu resolution-loop.md.
- Nâng `change-approval` lên `1.1.0`: thay "Failed: ghi finding, trả về bước 3" bằng mục "Xử lý khi Lead kiểm lại thấy Failed" — hướng dẫn hiệu chỉnh bắt buộc; dấu hiệu cần họp; bảng thành phần họp theo mức tác động; bảng vòng lặp 5 vòng; tham chiếu resolution-loop.md.
- Nâng `coordinator-intake` lên `1.1.0`: thêm mục "Hướng dẫn hiệu chỉnh và vòng lặp giải quyết sai lệch" — Coordinator đảm bảo hướng dẫn rõ trước mỗi vòng; bảng leo thang 5 vòng với vai trò Coordinator từng vòng; leo thang Owner sau vòng 5 kèm toàn bộ lịch sử; tham chiếu resolution-loop.md.



## 0.5.1 — 2026-11-30 (draft)

### Skill cập nhật — Bổ sung vai trò QC/Tester với mockup HTML

- Nâng `ba-mockup-review` lên `1.1.0`: thêm mục "Vai trò của mockup đối với QC và Tester" — quy tắc sử dụng mockup Approved làm oracle chính thức, checklist đối chiếu implement vs mockup 5 nhóm/22 mục (layout, nội dung, 7 trạng thái, hành vi chú thích, phát hiện sai lệch), điều kiện bắt đầu test UI, 4 tình huống thử QC mới.
- Nâng `qc-independent-verification` lên `1.4.0`: thêm mục "Oracle UI: mockup HTML đã được PM duyệt" vào phần Thực kiểm — QC phải đọc mockup Approved trước khi bắt đầu kiểm thử UI; sai lệch vs mockup luôn là Finding (trừ khi có CR Approved); chưa có mockup Approved → Not Run toàn bộ phần UI; 3 tình huống thử QC mới (mockup chưa Approved, tranh luận màu sắc, hai phiên bản mockup).
- Nâng `qa-test-design` lên `1.3.0`: thêm mục "Thiết kế test UI từ mockup" — mockup Approved là oracle; bảng ánh xạ 7 trạng thái mockup → ca kiểm thử tối thiểu; chú thích mockup là yêu cầu không phải gợi ý; khi CR cập nhật mockup phải rà lại test plan; 3 tình huống thử QA mới.



## 0.5.0 — 2026-11-30 (draft)

### Skill mới

- Thêm `coordinator-intake` `1.0.0`: mô tả vai trò Coordinator (phần mềm desktop AI — Antigravity, ChatGPT, Claude...) tiếp nhận mọi thông tin từ Owner qua khung chat, điều phối Ruflo/router gọi đúng CLI/vai trò, giám sát vòng lặp Tiếp nhận → Phân tích → Kế hoạch → Thực hiện → Kiểm thử → Nghiệp vụ, và tổ chức họp giải quyết khi chưa đạt. Bao gồm quy trình 5 bước, bảng định tuyến mẫu, luồng họp giải quyết và cơ chế ủy quyền tạm thời khi khẩn.
- Thêm `change-approval` `1.0.0`: quy trình duyệt thay đổi bắt buộc cho mọi thay đổi từ nhỏ nhất; Lead có toàn quyền từ chối đề xuất và phải hướng dẫn lại khi từ chối; bảng cấp duyệt 7 loại thay đổi với Lead duyệt đề xuất → Dev thực hiện → Lead kiểm lại → cấp cao hơn xác nhận; mẫu Change Request (CR-xxx) và 5 quy tắc không bypass.
- Thêm `ba-mockup-review` `1.0.0`: BA tạo và review mockup HTML cho mọi chức năng có UI; tiêu chuẩn 4 nhóm (component/token dự án, phủ 7 trạng thái bắt buộc, nội dung/thuật ngữ, kỹ thuật HTML offline); Ready Gate BA bắt buộc PM ký duyệt trước khi chuyển sang planning; kèm `references/mockup-checklist.md` với 5 nhóm/35 mục tự kiểm.

### Skill cập nhật

- Nâng `requirements-analysis` lên `1.1.0`: thêm mục "Bắt buộc: Document và Audit Trail" — mọi chức năng phải có spec F-xxx trước khi implement; audit trail bắt buộc 5 trường (ngày, người quyết định, nội dung, lý do, tham chiếu); thêm "Điều kiện bàn giao BA (Ready Gate)" với 5 tiêu chí bao gồm mockup HTML được PM duyệt.
- Nâng `delivery-planning` lên `1.1.0`: thêm "Điều kiện đầu vào (Pre-planning Gate)" — kiểm tra spec Approved, mockup đã duyệt, Coordinator đã xử lý và CR được Lead duyệt trước khi lập kế hoạch.

### Profile cập nhật

- `profiles/pbc.md`: thêm mục Coordinator (vòng lặp PDCA + ủy quyền tạm thời), Quy định Document tối thiểu (5 artifact bắt buộc), mở rộng bảng Approval Gate (+4 gate: CR, mockup, thay đổi đã qua PM, kiến trúc), cập nhật bảng Skill được phép dùng (thêm 3 skill mới).
- `profiles/its.md`: thêm mục Coordinator, Quy định Document tối thiểu và bảng Approval Gate — đồng bộ với PBC; bảng định tuyến CLI tùy chỉnh tại registry ITS.
- `profiles/project-template.md`: thêm 4 cột mới (Coordinator, Document tối thiểu, Approval gate, Mockup style) và mục "Governance bắt buộc" với 6 nội dung dự án phải chốt.



## 0.4.0 — 2026-11-21

- Nâng `qc-independent-verification` lên `1.3.0`: thêm evidence contract và helper Python đi cùng package; đối chiếu report với acceptance/context ngoài report, observation của runner và artifact/hash. Tách report hợp lệ khỏi acceptance đạt; không chạy command trong report hoặc tự cấp quyền phát hành.
- Nâng `qa-test-design` lên `1.2.0`: giữ inventory acceptance có version bên ngoài report, oracle độc lập và cập nhật plan khi contract đổi. Ca chưa chạy giữ Not Run.
- Sửa tình huống QC mới trên upstream: dirty candidate có snapshot/diff định danh vẫn kiểm được; không buộc commit/revert thay đổi có sẵn hoặc nhận static/mock là runtime.
- Thêm kiểm thử subprocess/negative controls cho helper, chạy từ bản package sao chép độc lập. Kiểm thiếu check, zero/skipped tests, report cũ, sai candidate, timeout, exit bị nuốt và artifact bị thay đổi; từ chối field acceptance lạ thay vì âm thầm bỏ ràng buộc bị viết sai tên.
- Giữ định dạng lock, lệnh sync và 60 file snapshot nguồn; không áp luật tên tiêu đề hoặc field frontmatter mới. Ghi giới hạn pilot và việc tích hợp/thử hành vi tại dự án còn cần làm.
- Sửa ví dụ output sync trong README cho khớp công cụ và đóng code fence đúng.

## 0.3.0 — 2026-11-20

- Chốt phạm vi chỉ gồm quy trình, phương pháp kiểm chứng và quy định kỹ thuật dùng chung; nghiệp vụ riêng và ca minh họa nghiệp vụ giữ tại dự án. Không thêm package Data, ledger/KPI, evaluator hay script Git từ ITS.
- Thêm `requirements-analysis` `1.0.0`: đối chiếu nguồn, phân biệt yêu cầu/diễn giải/đề xuất, xử lý mâu thuẫn và truy vết acceptance theo phạm vi.
- Nâng `qa-test-design` lên `1.1.0` với reference đối soát kết quả; `react-typescript-vite` lên `1.2.0` với reference state khi điều hướng; `platform-release` lên `1.1.0` với reference tích hợp Git qua worktrees.
- Nâng `qc-independent-verification` lên `1.2.0`: đối chiếu danh sách acceptance/checks, kiểm phạm vi evidence dùng lại và giới hạn hash, theo policy của dự án.
- Sửa diễn đạt hủy form trong `ui-design-system` `1.0.1`: hủy chờ/đóng form không chứng minh rollback request đã gửi.
- References nằm trong từng package, không tạo dependency tới package khác. Giữ nguyên 60 file snapshot, manifest, định dạng lock và công cụ sync; ghi nguồn tham khảo bổ sung cùng phần giữ/bỏ trong source map.

## 0.2.0 — 2026-11-19

- Tiếp nhận 5 file skill/reference UND dưới dạng snapshot workspace nguyên byte, SHA-256 và provenance không có Git commit; giữ 55 file ITS/PBC đã chụp.
- Thêm `staging-review-ux` và `office-import-export` version `1.0.0`; package Office có 5 fixture hư cấu DOCX/XLSX/input lỗi kèm expected và hash.
- Nâng `react-typescript-vite`, `dotnet-clean-architecture`, `qc-independent-verification` lên `1.1.0`: references form ergonomics, EF Core/Dapper và runner negative control.
- Thêm profile UND, nguồn/adaptation và tình huống thử; không nhập ngưỡng nghiệp vụ, component, endpoint hay quyền thực thi UND vào package chung.
- Validator nhận provenance workspace ngoài Git, giữ kiểm hash/inventory và commit của nguồn Git; bổ sung tests cho metadata sai và snapshot bị đổi/thêm.
- Định dạng lock và lệnh sync giữ tương thích. Chưa cài hoặc chuyển đổi skill tại ITS/PBC/UND; cập nhật package tại dự án cần review diff và commit nguồn đã được chốt.

## 0.1.0 — 2026-11-19

- Tập hợp nguyên bản 12 skill ITS, 11 skill PBC và adapter Claude ITS; 55 file có commit và hash nguồn.
- Biên tập 9 skill dùng chung, mỗi skill version `1.0.0`; tách ràng buộc dự án vào profiles/bản đồ nguồn.
- Đưa phương pháp 15 tiêu chí CRAFT vào reference UI độc lập, giữ attribution và mô tả điều chỉnh.
- Thêm catalog, quy trình cập nhật/rollback, công cụ sync xem trước và lock phát hiện thay đổi cục bộ.
- Thêm CI kiểm cấu trúc, hash nguồn và hành vi sync. Chưa chuyển cấu hình hay cập nhật trực tiếp ITS/PBC.
