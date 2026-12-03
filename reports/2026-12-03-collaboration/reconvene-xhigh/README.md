# Họp bổ sung OpenCode — xhigh

Nhiệm vụ: `COLLAB-20261203-RECONVENE`, ngày 03/12/2026 (Asia/Bangkok). Owner yêu cầu mời lại OpenCode để bổ sung review kỹ thuật còn thiếu, với mức suy luận `xhigh`.

Giữ nguyên hồ sơ lượt đầu tại `reports/2026-12-03-collaboration/`. Các phát biểu “hai CLI” trong hồ sơ đó mô tả lượt đầu, không bị sửa thành một cuộc họp đủ ba bên trong quá khứ.

`proposal-before.md` và `minutes-before.md` là bytes tài liệu trước họp bổ sung. `baseline.json` định danh 16 tệp nguồn; gồm 13 tệp cũ cùng công cụ sync, cấu hình CI và quy trình cập nhật. OpenCode nhận bản đề xuất tổng hợp và nguồn; chưa nhận các bài peer nguyên văn trước khi chốt bài review đầu tiên. Đây là review độc lập với tác giả, có tiếp xúc chủ đích với đề xuất, không phải ba phân tích mù đồng thời trên cùng baseline.

Binding OpenCode yêu cầu: `9router/gpt-6.1-sol#xhigh`, cùng model đang cấu hình, chỉ chọn variant theo yêu cầu Owner. API model tại dự án công bố variant `xhigh` với `settings.reasoningEffort = xhigh`. `*-native-binding.json` ghi lựa chọn model/variant từ metadata session native; đây không phải audit tham số reasoning tại provider cuối.

AGY và Codex khi phản hồi bài OpenCode cũng được gọi với override effort `xhigh`, không đổi model. Chỉ nhận đã chạy hoặc cấu hình có bằng chứng trong các status/binding; nhãn trong prompt không tự chứng minh effective effort.

Các tệp `opencode-v1-*` là review kỹ thuật ban đầu; `opencode-v1-lock.json` khóa đầu ra trước chia sẻ. `agy-cross-*` và `codex-cross-*` là phản hồi theo finding ID; `opencode-close-*` là trả lời tác giả trong phiên phản biện có giới hạn. Native output được lọc đường dẫn máy và secret patterns, không phải transcript nguyên byte. Source/hash được caller tính; reviewer không tự nhận đã kiểm nếu chỉ đọc snapshot.

Lượt này chỉ thay hồ sơ báo cáo/đề xuất. Không cài hoặc sửa package, không đổi credential/global config và không rollout ITS/PBC/UND. Kiểm nguồn, liên kết và artifact được ghi riêng sau khi tổng hợp.

Inventory/verification của lượt đầu là record lịch sử. Hash của hai báo cáo gốc trong inventory cũ tương ứng `proposal-before.md`/`minutes-before.md` tại đây; sau họp, hai báo cáo chính có revision mới và inventory bổ sung riêng. Không viết lại verdict hoặc evidence cũ để tạo lịch sử thành công.
