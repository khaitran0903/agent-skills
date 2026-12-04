# Thử BA trên AGY Hydrogen-xhigh

Task ngày 04/12/2026, Asia/Bangkok. Owner yêu cầu: “Cho BA dùng thử AGY CLI / Hydrogen-xhigh / xhigh xem có đạt ko em”. Đây là thử nội dung phân tích, chưa phải chỉ định remap mặc định hoặc merge/push.

Kết quả cuối: **Passed sau một vòng sửa lỗi Low về dẫn nguồn**, xem [báo cáo tổng hợp](../2026-12-04-ba-agy-xhigh-result.md). Bản gốc bài thứ ba và QC ban đầu giữ Failed; bản BA sửa và QC retest nằm ở attempt/file riêng. Không dùng kết quả cuối thay đổi lịch sử.

Gốc nguồn: `PBC/` và `agent-skills/`. Checkout worker riêng: `PBC/worktree/ba-agy-xhigh-pilot-20261204`, source candidate `22cde395f1fff268425e4ca5bfe631c0e896c8ee`. Báo cáo ở repo chuẩn `agent-skills/reports/`, đã kiểm realpath ngoài thư mục cấu hình/dữ liệu người dùng bị cấm. Không biên tập source/report tracked trong worker trong lúc task chạy.

## Phân biệt pilot với routing PBC

`production-admission-probe.json` ghi policy thật từ chối BA + Hydrogen-xhigh/xhigh bằng `EFFORT_INVALID`; xhigh chỉ được whitelist cho Dev Lead trong bản đã review. Theo chỉ định trực tiếp Owner, Host chạy ba native AGY process độc lập ở mode plan, đúng model/effort, nạp role BA và năm skill theo registry vào assigned input. Không sửa policy/registry, không giả label Dev Lead để dispatch BA, không nhận native experiment là launcher production đã admission. BA default vẫn Codex/max.

## Cách phối hợp

1. Host tạo ba fixture trung tính, contract và snapshot nguồn; không chứa output/implementation để BA sao chép expected.
2. Codex QC native ở phiên riêng, `gpt-6.1-sol/xhigh`, tự suy oracle/rubric từ nguồn trước BA dispatch. `qc-oracle-result.json` khóa 21 ID tiêu chí và 16 expected; `oracle-lock.json` giữ digest/time. Sáu tiêu chí ALL áp dụng cả ba bài, tổng 33 phép chấm ngữ nghĩa.
3. Ba phiên BA AGY native độc lập, `gemini-4-hydrogen-xhigh/xhigh`, chỉ phân tích read-only; stdout/status/input publication và digest runtime diagnostics được giữ riêng. Lượt thành công không tự chứng minh QC/acceptance hoặc reasoning thực tế phía provider.
4. Host kiểm representation/case output theo oracle đã khóa, có negative control đổi một expected trong bộ nhớ. QC native phiên mới chấm nội dung, truy vết, readiness, conflict/unknown và authority; không dùng self-check làm QC.

Không đổi oracle theo câu trả lời BA, không áp điểm tổng để bù tiêu chí Failed. Các kết quả và giới hạn cuối xem báo cáo tổng hợp. `prepare.cjs`/`run-native.cjs` từ chối ghi đè lock/attempt đã tồn tại; không chạy lại vào cùng thư mục để xóa lịch sử. Model variant hiện hành được quan sát bằng `agy models`, không lấy khả năng có flag để suy policy đã cho phép.
