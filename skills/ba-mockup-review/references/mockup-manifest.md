# Manifest mockup và nguồn expected

Dự án chọn một manifest làm nguồn revision/approval. Có thể giữ tên VERSION khi đã dùng; index.html chỉ phản chiếu trạng thái, không lưu một chữ ký độc lập cạnh tranh. Dự án không có policy mockup không tự bị áp gate mới từ mẫu này.

Manifest gồm: schema version, feature/work item, revision, spec revision, entry HTML, file/asset inventory và digest/snapshot, component/token version, cách build/mở, approval status, actor/thời điểm, approved revision, scope và decision reference; CR liên quan nếu có. Không bắt hash vòng cả manifest chứa chính hash đó; định danh content inventory tách metadata approval.

Approval phải truy tới xác nhận có thẩm quyền, không chỉ tên PM do tác giả tự ghi. Content đổi sau duyệt tạo revision mới; approval cũ không tự áp bytes mới. VERSION/HTML/CR khác nhau thì giữ conflict, không chọn nguồn theo ngày mới hơn.

Phân biệt:
- Baseline có hiệu lực cho phiên bản hiện tại.
- Target revision đã duyệt cho thay đổi.
- Candidate implementation đang được kiểm, gắn với baseline hoặc target của nó.

Candidate mới có thể kiểm theo target đã duyệt trước release. CR Approved cho phép scope thay đổi, không chứng minh implementation đúng và không đổi expected của candidate cũ. Actual sai target hoặc ngoài scope vẫn là Finding. Pending CR không vô hiệu hóa baseline; freeze cần scope, người quyết định, lý do và thời hạn.

Mockup chỉ làm oracle cho nội dung UI thuộc quyền duyệt. Chú thích thêm yêu cầu nghiệp vụ/quyền/API cần nguồn và approval tương ứng trước khi thành expected chính thức. Khi thiếu nguồn, giữ câu hỏi và Not Run cho claim phụ thuộc, tiếp tục phần độc lập.

Bàn giao entry HTML và assets đầy đủ theo adapter dự án: HTML/CSS tĩnh hoặc build/export framework. Nếu yêu cầu offline thì kiểm không cần CDN/network ngoài; ghi browser/viewport đã thử, không nhận chưa chạy là Passed. Giữ nguồn component, token và output build cùng revision.
