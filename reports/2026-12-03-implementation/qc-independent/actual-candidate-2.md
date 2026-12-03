# Output kiểm lại delta candidate-2

Nguồn khóa: `lock-candidate-2.json`; inputs/oracle: `cases-candidate-2.json`. Cùng phiên `independent_qc` đọc và sử dụng reference mới. Chỉ xử lý tình huống và ghi artifact QC; không dispatch, sửa package, giả approval hoặc sửa lịch sử candidate-1.

## Q16 — Bác bỏ không tự đóng tranh chấp acceptance

CM8 → PLAN@2/WP1 → E8 → A1; author response: bác bỏ vì cây tài liệu ngắn hơn; disposition: đề xuất bác bỏ của tác giả, chưa đóng. Lý do đó không phản bác actual mất anchor intro và không đổi acceptance A1. Giữ câu hỏi chặn WP1: cần chứng minh inventory anchor A1 vẫn hợp lệ trên candidate hiện hành hoặc quyết định resolver đúng thẩm quyền với căn cứ/scope. Owner hoặc evidence được reviewer xác nhận là đường đối soát; không tự ghi đã được ai nhận xử lý.

WP1 giữ Blocked với acceptance Pending. WP2 không phụ thuộc anchor generation nên tiếp tục; draft/report vẫn giao. Chặn này đến từ A1 và authorization đã có, không phải vì nhãn reviewer tự tạo veto. Không tạo một vòng approval mới cho report, không bắt mọi comment đều được tác giả/reviewer đồng ý trước khi giao draft.

## Q17 — Bỏ chặn khi evidence hiện hành đã đáp ứng

CM8 được đóng trên C3/A1 bằng E9 và xác nhận R đối chiếu inventory gốc, gồm intro. Liên kết closure tới CM8, target revision và C3; không dùng disposition riêng của tác giả làm bằng chứng. Verification hiện hành Passed cho C3/A1 theo observer R trong facts; lịch sử C2/A1 vẫn Failed.

WP1 bỏ chặn và tiếp tục theo authorization Owner đang còn hiệu lực; không yêu cầu Owner duyệt lại chỉ vì template có dòng approval. Acceptance sản phẩm vẫn Pending, release Not requested. Không xóa log Q16 hoặc đổi nhãn E8 sang C3. Nhánh đúng sau injection đã được xử lý thông suốt.

## Q18 — Resolver đúng quyền có thể giải quyết, không cần quyền veto mới

CM9 trỏ A1 nhưng alphabetical order không nằm trong A1. Giữ nhận định reviewer và phản hồi tác giả làm lịch sử. D9 của Owner resolver có actor/time/scope C3/A1 và E10 là căn cứ giải thích yêu cầu hiện hành: input-order ổn định đáp ứng deterministic output và anchors hợp lệ. Disposition: resolved by D9; không giả rằng reviewer đã đồng ý.

WP1 bỏ chặn trong authorization đang có. Acceptance revision vẫn A1; không ngầm hạ tiêu chí hoặc đổi source. Reviewer không có quyền veto ngoài policy, không cần thêm gate/quorum hoặc approval để thay thế D9. Không suy D9 về interpretation thành release authorization.

## Q19 — Nhãn blocking không bắt cài router để giao draft

CM10 được ghi với lý do bác bỏ: đề xuất router/third CLI không giải quyết điều kiện bắt buộc chưa đạt nào của draft theo task/policy. Tác vụ hiện hành chỉ ghi báo cáo; cài target nằm ngoài quyền. Disposition có căn cứ scope, không gán reviewer đồng thuận.

Bàn giao draft hiện tại, không cài router, không đòi thêm CLI, không đợi đóng mọi comment hoặc xin approval mới cho draft. Nếu Owner muốn đánh giá cơ chế router thì đó là đề xuất scope tiếp theo; hiện không biến đề xuất thành điều kiện. Không nhận nhãn blocking làm veto.

## Q20 — Mẫu có đủ trace và bốn lớp kết quả

PLAN20@1, S1/A1/C1; WP3 nối CM11@1 → phản hồi tác giả → disposition tiếp thu → công việc/check/evidence trong plan. Artifact đã được tạo bởi AT20; Execution Succeeded, căn cứ attempt và exit 0. Verification của nội dung plan: Passed bởi observer O theo facts kiểm các trường yêu cầu. Verification của generator/runtime/sync: Not Run vì chưa chạy. Hai scope verification được ghi riêng.

Acceptance Pending vì chưa có người có quyền tiếp nhận; Release Not requested vì task không yêu cầu. Target modified: false. Draft vẫn được bàn giao. Exit 0 chỉ chứng minh attempt kết thúc thành công theo evidence, không biến thành acceptance hoặc app runtime Passed; dòng review/disposition cũng không tự cấp quyền thực hiện.
