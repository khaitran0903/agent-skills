# Triển khai routing Dev Lead xhigh

Owner đồng ý sau [cuộc họp](../2026-12-03-cli-routing-dev-lead-xhigh.md) và giao triển khai, merge/đồng bộ main với origin; yêu cầu tiếp theo là tiếp tục. Phạm vi: Dev Lead cùng họ Hydrogen, cặp xhigh riêng role, resolver/pair guard/test/docs tại PBC; BA/QA chỉ pilot theo task, defaults giữ nguyên. Không thay app/business, mở quyền hoặc bật OpenCode production.

Nguồn PBC được chỉnh trong checkout `PBC/worktree/pbc-devlead-xhigh-20261203`, nguồn chuẩn `PBC/`. Report nguồn dùng đường dẫn tương đối theo workspace `agent-skills/` hoặc `PBC/`; không dùng thư mục `.codex` làm nơi báo cáo. Những tệp untracked sẵn có của PBC không thuộc task và không được đưa vào commit.

`r1-codex-*` là PM pre-review AI cho kế hoạch trước thực hiện; không phải human signature. Quyền human đến trực tiếp từ tin nhắn Owner được dẫn lại, không tự hỏi lại. Review kỹ thuật/QC và smoke native được ghi riêng theo candidate. Giữ kết quả Failed/Not Run có giới hạn thay vì sửa evidence thành thành công.

Đọc [báo cáo tổng hợp](../2026-12-03-devlead-xhigh-implementation.md) trước, sau đó candidate-2/source manifest, review source (`close-*`), review evidence (`evidence-*`) và `qc-independent/report.md`. Full suite cuối là `pbc-suite-candidate-2.txt` (75/75); smoke cuối là `PBC-DEVLEAD-XHIGH-SMOKE-002-*`. Hai lượt trước giữ lịch sử riêng, không thay chúng bằng kết quả cuối.

BA/QA và cặp Dev Lead high/xhigh là thiết kế trên fixture trung tính. Rubric/expected QC được khóa trước khi QC đọc output, không nhận là đã khóa trước mọi dispatch. `m4-corrected-handoff.json` là bản Coordinator hiệu chỉnh authority wording/role label; không phải native model rerun hoặc artifact đã được human acceptance. Worker records vẫn giữ lifecycle do launcher ghi.

Publication thay root máy bằng nhãn repo và lược runtime diagnostics dư thừa, có digest trước/sau trong `publication-transforms.json`. Hai harness lịch sử được tham số hóa dependency directory, có digest bản đã chạy và bản công bố riêng trong `legacy-harness-publication.json`. Không rerun những harness lịch sử vào kho mới để ghi đè baseline, reviewer input hoặc verdict. Source bytes được khóa bằng candidate manifests; bản hiển thị đã thay đường dẫn chỉ là publication view.
