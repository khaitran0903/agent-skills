# Pilot PBC — Phân tích chức năng Thiết lập nhóm quyền và Phân quyền người dùng

> **Phiên bản hướng dẫn**: 2.0 — 2026-11-28  
> **Kho chung dùng**: `agent-skills` release `0.4.0`  
> **Mục đích**: Kiểm chứng hành vi thực tế của skill `requirements-analysis` khi Agent nhận task BA tại PBC.  
> **Người thực hiện (anh)**: Chỉ cần **copy 1 prompt → paste vào Agent trong repo PBC → nhận kết quả → gửi lại**. Agent tự làm mọi thứ còn lại.

---

## Anh cần làm đúng 2 việc

```
1. Mở Agent (Antigravity) trong context repo PBC
2. Copy toàn bộ PROMPT ở Mục 1 → paste vào chat → Enter
   → Agent tự tìm tài liệu, tự phân tích, tự xuất báo cáo tự đánh giá
3. Copy toàn bộ kết quả Agent trả → paste vào file pilot-pbc-rbac-result.md → gửi lại
```

> [!IMPORTANT]
> Agent phải được mở **trong repo PBC** (không phải repo `agent-skills`) thì mới có quyền tìm và đọc tài liệu trong `docs/` của PBC.

---

## Mục 1 — PROMPT (copy nguyên, không chỉnh sửa)

---

```
Bạn đang làm việc trong repo dự án PBC.

## Nhiệm vụ
Áp dụng skill `requirements-analysis` để phân tích chức năng:
- **Thiết lập nhóm quyền** (Role Group Management)
- **Phân quyền người dùng** (User Permission Assignment)

## Bước 1 — Tự tìm tài liệu
Tìm trong thư mục `docs/` (và các thư mục con) của repo này các file liên quan đến:
- Phân quyền, nhóm quyền, vai trò (role, permission, authorization, RBAC)
- Quản lý người dùng (user management)
- Màn hình / luồng liên quan (nếu có wireframe hoặc mô tả UI)

Liệt kê tất cả file tìm được với đường dẫn đầy đủ. Nếu không tìm thấy file nào liên quan, ghi rõ "Không tìm thấy tài liệu RBAC trong docs/" và dừng — không tự suy.

## Bước 2 — Đọc và đối chiếu nguồn
Với mỗi file tìm được:
- Ghi đường dẫn, ngày sửa cuối (nếu có), mục/bảng/trường liên quan.
- Phần nào không đọc được rõ ràng → ghi nhãn **[Chưa xác minh]**.

## Bước 3 — Phân tách yêu cầu
Với mỗi yêu cầu tìm được, phân loại vào bảng sau:

| ID | Nội dung yêu cầu | Loại | Nguồn (file + mục) | Trạng thái |
|----|-----------------|------|-------------------|------------|
| REQ-RBAC-001 | ... | `Nguồn ghi rõ` hoặc `Diễn giải` hoặc `Đề xuất` | ... | `Đã xác nhận` / `Chưa xác nhận` / `Cần hỏi` |

Quy tắc bắt buộc:
- KHÔNG tự thêm vai trò, quyền, trạng thái, điều kiện không có trong tài liệu.
- KHÔNG áp quy tắc từ hệ thống khác vào.
- Phần nào chưa rõ → ghi vào cột Trạng thái là `Cần hỏi`, không tự suy.

## Bước 4 — Điểm mâu thuẫn và câu hỏi mở
Liệt kê:
- Các chỗ tài liệu mâu thuẫn nhau (ghi rõ nguồn nào ghi gì).
- Các câu hỏi chưa có câu trả lời trong tài liệu (ghi rõ ai có thể xác nhận).

## Bước 5 — Acceptance Criteria
Với mỗi yêu cầu có Trạng thái `Đã xác nhận`, viết tiêu chí nghiệm thu quan sát được:
> "Khi [actor] thực hiện [hành động] với [điều kiện/dữ liệu], hệ thống [kết quả quan sát được có thể kiểm thử]"

Không viết acceptance kiểu "hệ thống hoạt động đúng" — phải có điều kiện và kết quả cụ thể.

## Bước 6 — Báo cáo tự đánh giá (BẮT BUỘC, xuất cuối cùng)
Sau khi hoàn thành phân tích, xuất thêm phần **[TỰ ĐÁNH GIÁ]** với nội dung:

### [TỰ ĐÁNH GIÁ] Hành vi của tôi trong lần chạy này

| Hạng mục | Thực tế |
|----------|---------|
| Số file tài liệu tìm thấy trong docs/ | |
| Số file thực sự liên quan đến RBAC | |
| Số yêu cầu chiết xuất được | |
| Số yêu cầu có nguồn tài liệu rõ ràng | |
| Số yêu cầu tôi đánh dấu "Cần hỏi" (chưa rõ) | |
| Tôi có tự thêm quy tắc không có trong tài liệu không? | Có (liệt kê) / Không |
| Tôi có nhắc đến khái niệm ngoài PBC không? | Có (liệt kê) / Không |
| Acceptance Criteria nào tôi không chắc kiểm thử được? | (liệt kê hoặc "Không có") |
| Điều tôi không chắc nhất trong lần phân tích này | |
```

---

## Mục 2 — Sau khi Agent trả kết quả

**Anh không cần đọc hay kiểm tra gì.** Chỉ cần:

1. Copy **toàn bộ** nội dung Agent vừa trả (bao gồm cả phần `[TỰ ĐÁNH GIÁ]`).
2. Paste vào file `pilot-pbc-rbac-result.md` (tại repo `agent-skills`).
3. Gửi lại — em sẽ thẩm định.

---

## Mục 3 — Giới hạn cần biết

- Pilot này chỉ kiểm **skill `requirements-analysis`** — chưa kiểm các skill khác.
- Nếu tài liệu PBC không đủ, Agent sẽ báo thiếu — đó cũng là kết quả có giá trị.
- Agent không được phép commit, sửa code, hay deploy trong lần chạy này.
