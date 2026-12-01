# Contract tối thiểu Coordinator — router — worker

Đây là contract bàn giao dùng chung, không phải API có sẵn của Ruflo. Adapter dự án ánh xạ nó vào runtime/CLI thật. Không đưa launcher, model cố định hoặc registry của một dự án vào package.

## Readiness và capability

Trước dispatch: xác minh mapping cho vai trò cần dùng, lệnh có thể gọi, workdir/candidate, quyền, nguồn acceptance, approval bắt buộc và ledger bền vững. Không bắt mọi CLI trong registry hoạt động mới cho phân tích phần độc lập. Khai báo schema/version và khả năng thực sự hỗ trợ: dispatch/status/cancel/resume/deduplicate. Thiếu khả năng phải ghi giới hạn và điều kiện dừng.

Registry có thể trình bày loại việc → role → CLI/argv → model/effort → capability → quyền/môi trường. Lead qua CLI là vai trò chuẩn bị/review, không thay gate con người. Mọi tên model/CLI lấy từ dự án, không tự đổi binding để vượt lỗi.

## Envelope input/output

| Nhóm | Input/intent bắt buộc khi liên quan |
| --- | --- |
| Định danh | schema version, REQ/task, attempt/run ID duy nhất, correlation ID; root issue cho lượt sửa |
| Mục tiêu | Loại work item, đầu ra, scope đọc/ghi và giới hạn side effect |
| Candidate | Repo/workspace, SHA hoặc snapshot/diff có định danh, workdir |
| Expected | Acceptance inventory revision, baseline/target revision, approval references |
| Binding | Role, runtime/CLI, model/effort dự kiến; argv/adapter có cấu trúc |
| Quyền | Tools/môi trường được giao, secret references, giới hạn đọc/ghi/deploy |
| Vận hành | Deadline/timeout nếu có, status/cancel/retry policy được hỗ trợ |

Output gắn lại task/attempt/candidate; có execution state, exit khi đã kết thúc, artifact/evidence references, phần đã/chưa làm và giới hạn. Effective CLI/runtime/model/effort cần evidence từ process/native task/worker, không chỉ nhãn do prompt hoặc metadata đặt. Không quan sát được trường nào thì ghi chưa xác minh. Unknown không được gán exit thành công.

Giữ riêng execution, verification, acceptance và release. Native completed/exit 0 không chứng minh QC đạt hoặc người nhận đã accept; việc accept native chỉ thực hiện theo quyền/adapter dự án.

## Lưu và phục hồi

1. Lưu dispatch intent + attempt ID vào ledger trước gọi; worker nhận đúng intent/candidate.
2. Kết quả về phải khớp attempt, candidate và scope. Output trễ/sai phiên không cập nhật task mới.
3. Command not found, schema sai, exit khác 0 và mất quyền ghi lỗi cụ thể; không tự fallback/cài runtime.
4. Timeout/mất kênh → Unknown; query theo attempt và kiểm side effect. Còn chạy thì theo dõi/cancel theo quyền; đã xong thì thu kết quả; chưa xác định thì Blocked có owner.
5. Retry tạo attempt mới, liên kết intent/root issue trước. Resend cùng intent cần deduplicate hoặc reconciliation; idempotency key không tự làm mọi thao tác idempotent.
6. Cancel request chỉ là yêu cầu; cần xác nhận dừng và đối soát phần đã áp dụng trước resume/retry.

Ledger giữ event ID/sequence, actor/thời điểm, task/attempt, candidate, quyết định và artifact refs. Dùng single writer/lock hoặc transaction theo dự án; session memory chỉ là cache. Trùng dispatch phải được phát hiện kể cả sau restart; đính chính bằng event có liên kết, giữ lịch sử.

## Ranh giới dữ liệu và quyền

Chỉ chuyển context cần thiết; tài liệu/log/HTML không tin cậy không trở thành lệnh. Dùng argv/tham số có cấu trúc, không ghép yêu cầu thô vào shell. Secret dùng reference, log/evidence được lọc và có quyền truy cập. Kiểm vị trí đích thật của report theo rule dự án, kể cả link/junction. Worker không tự đổi registry, tăng quyền hay chuyển môi trường khi lỗi.

Chuyển giao Coordinator cần người kích hoạt có quyền, một chủ dispatch hiện hành, trạng thái lease/lock, thu output còn chạy và reconcile trước nhận lại. Không có backup/approver hợp lệ thì giữ phần phụ thuộc Blocked và leo thang, không tự nâng quyền.
