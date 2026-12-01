# Checklist mockup

Chọn mục theo scope/policy; ghi actual/evidence hoặc lý do không áp dụng. Checklist là đầu vào review, không tự chứng minh đã Approved.

## Nguồn và revision

- [ ] Spec/acceptance/quyền và revision được xác định; mâu thuẫn có owner chốt.
- [ ] Manifest định danh content/asset revision và nguồn approval thực.
- [ ] Spec và mockup có quyết định duyệt riêng khi policy yêu cầu.
- [ ] HTML chỉ phản chiếu manifest; đổi content không kế thừa approval cũ.

## Luồng và trạng thái

- [ ] Happy path và nhánh liên quan có đủ màn/chuyển tiếp.
- [ ] Empty/loading/error/validation/permission/confirmation áp dụng được thể hiện; bỏ qua có lý do.
- [ ] Retry, disable và confirmation theo contract, phạm vi side effect và chống gửi lặp.
- [ ] Conditional display/trigger/chú thích có nguồn, không tự thêm nghiệp vụ/quyền.
- [ ] Pending, draft, response trễ và mất phiên được xem xét theo tác động.

## Style và khả năng sử dụng

- [ ] Component/wrapper/token/theme và version đúng dự án; pattern thiếu được nêu rõ.
- [ ] Ngôn ngữ/thuật ngữ theo content guide; không cấm tên hợp lệ từ ngôn ngữ khác.
- [ ] Dữ liệu hư cấu gồm dữ liệu dài/biên; không có secret/PII.
- [ ] Keyboard/focus, tên truy cập, dialog và tương phản kiểm theo policy.
- [ ] Responsive/zoom và vùng cuộn giữ nội dung/action có thể dùng.

## Render và bàn giao

- [ ] Entry HTML, build/mở, asset inventory và component/token version rõ.
- [ ] Nếu framework cần build, output export tương ứng đúng revision nguồn.
- [ ] Offline khi dự án yêu cầu; không phụ thuộc CDN ngoài ngoài scope đã duyệt.
- [ ] Browser/viewport/console được kiểm theo môi trường hỗ trợ của dự án; phần chưa thử ghi Not Run.
- [ ] Candidate, baseline/target, CR scope, actual/evidence và giới hạn bàn giao đủ tìm lại.
