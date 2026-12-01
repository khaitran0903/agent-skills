# Contract policy cho điều phối

Đây là các thông tin cần lấy từ dự án/task, không tự dựng cơ cấu tổ chức mới. Policy không tự cấp quyền ngoài chỉ dẫn hiện hành. Khi thiếu một trường, nêu phần việc bị ảnh hưởng và người có thể chốt; vẫn làm phần độc lập/thiết lập được giao.

| Mục | Cần xác định |
| --- | --- |
| Phạm vi áp dụng | Loại work item, phiên bản policy, quyết định tiếp nhận; xử lý task đang chạy |
| Vai trò | Tên chuẩn/alias của Host, Lead kỹ thuật, PM/Owner nếu có; ai là người, ai là worker |
| Thẩm quyền | Ai duyệt đề xuất/spec/mockup, nghiệm thu, nhận rủi ro; mức ủy quyền và người thay |
| Gate | Approval cần trước side effect, review sau sửa, điều kiện Done theo loại việc; gate release riêng |
| Nguồn | Source/contract revision, resolver khi nguồn mâu thuẫn, baseline và target theo candidate |
| Điều phối | Registry/adapter được chỉ định, capability thực tế, workdir và quyền/môi trường |
| Truy vết | Document/report root, ledger bền vững, namespace/allocator ID và quy tắc đồng thời |
| Giải quyết | Root issue/attempt, ngưỡng vòng sửa, trigger/quorum họp, deadline và escalation |
| Dự phòng | Ai có quyền dispatch, backup/lease/chuyển giao, thu output đang chạy, PM/Lead vắng |
| Waiver | Người được nhận rủi ro, phạm vi/gate không được miễn, hạn xem lại và owner |
| Dữ liệu | Context tối thiểu, secret references, quyền log/report, vị trí lưu cho phép |

Mọi quyết định cần actor, thời điểm, scope/revision, lý do và nguồn xác nhận. Một dòng tên người do worker tự ghi không chứng minh người đó đã duyệt. Người tạo đề xuất không tự duyệt; QC độc lập cần điều kiện độc lập thực tế theo nhiệm vụ.

Policy có thể yêu cầu mọi thay đổi baseline qua CR. Nêu rõ công việc chuẩn bị đề xuất, bản nháp và môi trường thử để tránh vòng lặp phải duyệt một CR khác trước khi tạo CR. Khẩn không tự cấp ngoại lệ: khoanh vùng/rollback theo quyền incident đã được giao.

Mẫu profile hoặc registry chỉ có giá trị vận hành sau khi được dự án tiếp nhận. Bootstrap chưa có runtime được làm trong scope thiết lập; chưa đủ capability chỉ chặn dispatch phụ thuộc.
