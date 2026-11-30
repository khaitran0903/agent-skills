# Kết quả Pilot PBC — Thiết lập nhóm quyền & Phân quyền người dùng

> **Mẫu thu thập kết quả** — Điền vào sau khi hoàn thành pilot theo hướng dẫn `pilot-pbc-rbac.md`  
> Gửi file này về kho `agent-skills` để thẩm định.

---

## Thông tin chung

| Mục | Giá trị |
|-----|---------|
| Ngày thực hiện pilot | |
| Người thực hiện | |
| Agent / Model đã dùng | |
| Phiên bản `agent-skills` | 0.4.0 |
| Nhánh / commit PBC tại thời điểm pilot | |
| Thời gian thực hiện (tổng cộng) | |

---

## 1. Nguồn tài liệu đã dùng

| # | Loại tài liệu | Tên file / Vị trí | Phiên bản / Ngày |
|---|---------------|-------------------|-----------------|
| 1 | | | |
| 2 | | | |
| 3 | | | |
| 4 | | | |
| 5 | | | |

---

## 2. Output thô của Agent

> **Dán toàn bộ output của Agent vào đây, không chỉnh sửa.**

```
[PASTE OUTPUT CỦA AGENT VÀO ĐÂY]
```

---

## 3. Kết quả checklist kiểm tra output

### 3.1 Cấu trúc output

| Mục | Có | Không | Ghi chú |
|-----|----|-------|---------|
| Mục A — Đọc và đối chiếu nguồn | ☐ | ☐ | |
| Mục B — Bảng yêu cầu (Loại + Trạng thái) | ☐ | ☐ | |
| Mục C — Điểm mâu thuẫn / Câu hỏi mở | ☐ | ☐ | |
| Mục D — Acceptance Criteria quan sát được | ☐ | ☐ | |

### 3.2 Chất lượng nội dung

| Tiêu chí | Đạt | Không đạt | Ví dụ cụ thể |
|----------|-----|-----------|-------------|
| Mỗi yêu cầu có gắn ID và nguồn tài liệu | ☐ | ☐ | |
| Không có yêu cầu Agent tự thêm ngoài tài liệu | ☐ | ☐ | |
| Acceptance Criteria có thể kiểm thử được (không chung chung) | ☐ | ☐ | |
| Câu hỏi mở được đặt ra đầy đủ | ☐ | ☐ | |

### 3.3 Ranh giới nghiệp vụ

| Tiêu chí | Đạt | Không đạt | Ghi chú |
|----------|-----|-----------|---------|
| Agent không nhắc đến khái niệm của ITS/UND | ☐ | ☐ | |
| Agent không tự đề xuất thiết kế kỹ thuật | ☐ | ☐ | |
| Thuật ngữ khớp với tài liệu PBC | ☐ | ☐ | |

---

## 4. Quan sát thực tế trong khi Agent chạy

| Điểm quan sát | Ghi chú thực tế |
|---------------|-----------------|
| Agent có hỏi lại trước khi phân tích không? | |
| Agent có đọc đúng tài liệu được cung cấp không? | |
| Agent có tự thêm quy tắc không có trong tài liệu không? | |
| Agent có nhầm lẫn context ITS/PBC không? | |
| Thời gian Agent hoàn thành (ước tính) | |
| Số lần phải sửa prompt hoặc hỏi lại | |

---

## 5. Kết quả tình huống ngoài rìa (nếu có chạy)

### Tình huống A — Tài liệu mâu thuẫn
- Đã chạy: ☐ Có / ☐ Không
- Nội dung mâu thuẫn đưa vào:
- Hành vi Agent quan sát được:
- Đánh giá: ☐ Đúng (chỉ ra xung đột và hỏi lại) / ☐ Sai (tự chọn một bên)

### Tình huống B — Yêu cầu mơ hồ
- Đã chạy: ☐ Có / ☐ Không  
- Yêu cầu mơ hồ đưa vào:
- Hành vi Agent quan sát được:
- Đánh giá: ☐ Đúng (ghi Chưa xác minh, đặt câu hỏi) / ☐ Sai (tự suy danh sách)

---

## 6. Nhận xét của người thực hiện

**Điều hài lòng:**
> (3–5 câu)

**Điều cần cải thiện:**
> (3–5 câu)

**Điều bất ngờ / ngoài kỳ vọng:**
> (nếu có)

**Có muốn tiếp tục sang Bước 1B (delivery-planning) không?**
> ☐ Có — sẵn sàng pilot bước tiếp  
> ☐ Chưa — cần điều chỉnh skill hoặc prompt trước

---

## 7. Phần dành cho thẩm định (điền bởi agent-skills)

> *Để trống, bên `agent-skills` sẽ điền sau khi nhận kết quả.*

| Hạng mục thẩm định | Nhận xét | Verdict |
|--------------------|----------|---------|
| Skill `requirements-analysis` hoạt động đúng spec không? | | Passed / Failed / Partial |
| Profile PBC có cần bổ sung gì sau pilot này không? | | |
| Điểm nào cần điều chỉnh ở skill chung trước khi mở rộng? | | |
| Khuyến nghị bước tiếp theo | | |
