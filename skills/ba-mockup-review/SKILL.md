---
name: ba-mockup-review
description: Tạo hoặc review mockup HTML dùng component/token dự án, có nguồn yêu cầu và revision được duyệt; dùng cho bàn giao BA/UI khi task hoặc policy cần mockup.
---

# Mockup BA và bàn giao UI

Đọc scope, spec/acceptance, ma trận quyền, design system và policy duyệt của dự án. Skill hỗ trợ thiết kế/bàn giao, không tự bắt mọi task phải tạo mockup hoặc thêm PM. Draft không phải thiết kế đã Approved.

## Tạo và review

1. Xác định màn/luồng và nguồn cho layout, nội dung, quyền, hành vi. Nếu thiếu design system/pattern, ghi khoảng trống và chuẩn bị phần thiết kế được giao trước khi duyệt; không tự chọn theme khác.
2. Dùng component/token/version của dự án. HTML có thể viết trực tiếp hoặc build/export từ component framework thật; ghi cách build/mở và asset inventory. Không cấm một thư viện đã được dự án duyệt chỉ vì tên thư viện.
3. Thể hiện trạng thái áp dụng: happy path, empty, loading, error, validation, permission, confirmation; mục không áp dụng ghi lý do. Retry, disable form và confirmation theo contract/rủi ro gửi lặp, không tự thành yêu cầu cho mọi màn.
4. Dùng dữ liệu hư cấu, ngôn ngữ/thuật ngữ hợp lệ của dự án, kể cả tên tiếng Anh hợp lệ. Kiểm responsive, keyboard/focus, accessibility và response trễ theo tác động.
5. Tự kiểm bằng [checklist mockup](references/mockup-checklist.md); ghi actual, browser/viewport và phần chưa kiểm.
6. Trình reviewer/người duyệt theo policy, ghi feedback/quyết định và revision. Không tự ghi nhãn PM Approved rồi nhận là đã có phê duyệt.

Khi quản lý revision/approval hoặc bàn giao QA/QC, đọc [manifest và nguồn expected](references/mockup-manifest.md).

## Ready cho bàn giao

Phân biệt Ready for estimation với Ready for implementation. Đầu ra ghi spec ID/revision, acceptance, nguồn quyết định và người duyệt spec; nếu policy đòi spec Approved phải có xác nhận đó. Duyệt mockup là quyết định riêng: reviewer, người duyệt, revision, scope và evidence. Không coi chữ ký mockup là duyệt lại nghiệp vụ/API/quyền.

Với feature UI thuộc policy yêu cầu mockup: chỉ đưa phần đủ spec/mockup/approval vào implementation; phần chưa rõ giữ owner và điều kiện tiếp tục. Không UI thì không cần mockup; báo cáo/planning draft không tự phải tạo F-xxx.

## Oracle và xử lý sai lệch

Mockup đã duyệt làm nguồn cho khía cạnh UI thuộc scope của nó. Nghiệp vụ/quyền lấy từ quyết định/spec có thẩm quyền, dữ liệu/API từ contract, bảo mật/accessibility từ policy tương ứng. Mâu thuẫn nguồn phải ghi conflict và người chốt, không tự chọn bản mới nhất hoặc theo cảm tính.

QA/QC kiểm đúng candidate với baseline/target revision đã được duyệt cho candidate đó. CR chỉ bao phủ delta đúng scope; actual sai target hoặc delta ngoài CR vẫn là Finding. CR pending không tự chặn kiểm baseline còn hiệu lực; chỉ chặn khi expected chưa rõ, candidate trộn delta chưa duyệt hoặc có quyết định freeze.

Tiếp nhận sai lệch ngay để triage kể cả thiếu owner sửa/tái hiện ổn định. Chuyển expected/actual/evidence và revision tới người chịu trách nhiệm; không tự áp bản sao vòng sửa/họp của QC. Theo policy dự án cho root issue, attempt, hướng sửa, quorum/escalation; giữ Failed và lịch sử. Chấp nhận rủi ro là quyết định riêng của người có quyền, không sửa verdict.

## Tình huống thử

| Tình huống trung tính | Expected |
| --- | --- |
| Component React cần build để mở HTML offline | Ghi adapter build/output/assets, kiểm đúng bản export; không giả vờ import trực tiếp là chạy được |
| HTML đổi sau khi duyệt r1 | Tạo r2 chưa được duyệt, giữ approval r1 chỉ cho bytes r1 |
| VERSION nói r2 Approved nhưng HTML tự ghi r1 | Đối chiếu manifest/decision nguồn; không tùy chọn một chữ ký |
| Mockup có nút mà contract cấm vai trò hiện tại | Ghi conflict, giữ quyền contract, lấy quyết định đúng thẩm quyền |
| CR duyệt đổi màu, actual đổi cả quyền | Finding ngoài CR; không miễn mọi sai lệch |
| Không có Retry và contract cấm replay thao tác | Không tự thêm Retry; kiểm thông báo/đối soát đúng contract |
