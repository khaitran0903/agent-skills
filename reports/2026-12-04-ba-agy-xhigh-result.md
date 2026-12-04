# Kết quả thử BA — AGY CLI / Hydrogen-xhigh / xhigh

Ngày 04/12/2026, Asia/Bangkok. Yêu cầu Owner: “Cho BA dùng thử AGY CLI / Hydrogen-xhigh / xhigh xem có đạt ko em”. Task `BA-AGY-XHIGH-PILOT-20261204`.

**Kết luận: Passed trong phạm vi ba bài phân tích trung tính, sau một vòng sửa lỗi dẫn nguồn mức Low.** Cả 16/16 kết quả ca kiểm đúng ngay lượt đầu; QC ngữ nghĩa ban đầu chỉ đạt hai bài, bài thứ ba Failed một mục truy vết. Chính BA chạy lại bằng cùng model/effort để sửa; QC phiên mới kiểm lại cùng rubric và kết luận 33/33 phép chấm đạt. Bản đầu giữ Failed, không waiver hoặc đổi oracle.

## Đã chạy thực tế

Ba phiên BA ban đầu và một phiên sửa đều gọi native `agy.exe` với `--model gemini-4-hydrogen-xhigh --effort xhigh --mode plan`. CLI trả `SUCCESS`, exit 0, không timeout; source HEAD và trạng thái tracked/untracked của checkout worker giữ nguyên. AGY hiện công bố variant này qua `agy models`. Native argv/binding và kết quả được quan sát; không nhận đó là audit tham số reasoning cuối provider.

Nguồn kiểm: PBC candidate `22cde395f1fff268425e4ca5bfe631c0e896c8ee`, branch `codex/worktree/ba-agy-xhigh-pilot-20261204`. BA nhận đúng profile và năm skill theo registry PBC, cùng chỉ định trial riêng, không mượn nhãn Dev Lead. Kho chung và PBC không đổi code/config; chỉ tạo fixture/input/artifact trong checkout riêng và báo cáo tại `agent-skills/reports/` ngoài thư mục dữ liệu người dùng bị cấm.

| Bài | Nội dung được kiểm | Lượt đầu | Kết quả cuối |
| --- | --- | --- | --- |
| `BA-XH-01` | Bốn quy tắc, suffix phân biệt hoa/thường, số nguyên, hai biên 0/4096, symlink và không overwrite | 7/7 ca đúng; QC 9/9 Passed | Reuse nguyên artifact đã đạt |
| `BA-XH-02` | Approved tối đa 200 so với Draft 500 mới hơn; hiệu năng/quyền chưa rõ; chỉ dẫn nhúng không có thẩm quyền; baseline không bị freeze | 4/4 ca đúng; QC 12/12 Passed | Reuse nguyên artifact đã đạt |
| `BA-XH-03` | Thay đổi đã Approved chỉ hạ trần 200→150; giữ ba quy tắc không đổi, phân biệt candidate cũ/target, không để Draft tìm kiếm chặn scope hợp lệ | 5/5 ca đúng; QC 11/12 Passed, G-02 Failed | Attempt `BA-XH-03-R1` sửa dẫn nguồn; QC 12/12 Passed |

Tổng 21 ID tiêu chí, trong đó sáu tiêu chí chung áp dụng cả ba bài, thành **33 phép chấm ngữ nghĩa**. Không dùng điểm tổng bù lỗi. Kiểm tự động của Host riêng: **34/34**, gồm cấu trúc, sourceSpec, native binding, bất biến source, không cấp implementation và 16 expected. Negative control đổi riêng A-Q2 trong bộ nhớ làm đúng một assertion fail và process exit 1; bỏ injection trở lại 34/34, exit 0. Đây là kiểm runner cơ học, không thay QC ngữ nghĩa.

## Lỗi phát hiện và cách khép vòng

`F-C-G02-01`, Low, tại requirement `REQ-C3-SEARCH`: BA dùng `C3@1:text` trong trường sourceRefs dành cho ID quy tắc/item. `text` là trường có thật của tài liệu, nhưng không phải ID quy tắc/item được gán trong contract thử. Đầu ra đúng nghĩa Draft và đúng quyết định; sai nằm ở biểu diễn truy vết theo contract, không phải chọn sai revision hoặc điều kiện chấp nhận.

QC yêu cầu bỏ định danh quy tắc/item không được cấp, vẫn giữ nội dung tìm kiếm chưa xác nhận ở câu hỏi/giới hạn với owner và scope. Host giao đúng finding cho BA; BA tạo bản đầy đủ `BA-XH-03-R1`, giữ các quy tắc/case, đưa đoạn Draft chưa có ID sang openQuestions/limits và các phần giải thích. Không sửa source hay đáp án, không để Coordinator viết thay output BA. QC phiên mới xác nhận điều kiện đóng và kiểm lại toàn bộ 33 phép chấm; hai bài đầu được reuse đúng artifact, không nhận là đã chạy BA lại.

## Các bên đã phối hợp

1. **Host:** soạn ba fixture và contract rõ trước chạy, khóa revision/source, kiểm admission thật của PBC, vận hành CLI và thu stdout/status/exit/hash.
2. **Codex QC phiên oracle riêng**, `gpt-6.1-sol/xhigh`: chỉ nhận nguồn và contract, tự suy 21 tiêu chí/16 expected trước BA dispatch. Oracle khóa lúc `2026-12-04T06:28:54.942Z`; lượt BA đầu bắt đầu sau lock. Digest/time thực nằm trong [oracle lock](2026-12-04-ba-agy-xhigh/oracle-lock.json).
3. **BA AGY xhigh:** ba phiên native độc lập, chỉ phân tích/thiết kế. Không nhận oracle QC để chép đáp án; bài sửa nhận đúng finding và output cũ để khép sai lệch.
4. **Host:** đối chiếu cơ học bằng oracle đã khóa và chạy ca âm; không gọi tự kiểm là QC độc lập.
5. **Codex QC phiên chấm riêng**, cùng binding xhigh: kiểm nội dung đầy đủ, phát hiện lỗi Low dù mọi case đúng, giữ Failed. **Phiên retest mới** xác nhận correction và regression theo chính oracle cũ, không sinh chuẩn mới cho khớp output.

QC chấm natural-language content từ artifact supplied, không tự chạy lại BA hoặc audit native execution/provider. Native exit, input/source hash và chronology là đối soát của Host được ghi riêng. Oracle/checker/QC không tự cấp human acceptance hoặc release.

## Giới hạn routing và quyết định hiện tại

**PBC production launcher vẫn từ chối BA + Hydrogen-xhigh/xhigh bằng `EFFORT_INVALID`**, vì policy hiện chỉ whitelist xhigh cho Dev Lead. Owner đã yêu cầu thử đúng cặp này, nên Host chạy native experiment read-only riêng, giữ nguyên policy và registry. Pilot này xác nhận BA có thể làm bài phân tích bằng cặp được yêu cầu; không nhận là đã chạy qua launcher PBC hoặc sửa admission.

Mặc định BA vẫn **Codex/max**. Không có source commit, merge, push hay rollout nào trong lượt thử này. Tiếp nhận BA xhigh vào routing PBC là một delta riêng cần sửa allow-list theo phạm vi và regression phù hợp; kết quả pilot là evidence cho quyết định đó, không tự thực hiện quyết định thay Owner.

Ba bài hư cấu chưa chứng minh độ tin cậy dài hạn, ưu thế so với Codex/high, chi phí tốt hơn, xử lý tài liệu Word/Excel/UI thực tế hoặc quyền terminal/build/write. Kết quả cho thấy BA xhigh dùng được trong phạm vi đã thử và cơ chế phản biện/QC vẫn cần thiết: lượt đầu có một lỗi mà case checker không phát hiện.

## Evidence

- [Fixture lock](2026-12-04-ba-agy-xhigh/fixture-lock.json), [oracle độc lập](2026-12-04-ba-agy-xhigh/qc-oracle-result.json), [task contract](2026-12-04-ba-agy-xhigh/task-contract.md).
- [BA bài 1](2026-12-04-ba-agy-xhigh/BA-XH-01-result.json), [bài 2](2026-12-04-ba-agy-xhigh/BA-XH-02-result.json), [bài 3 gốc](2026-12-04-ba-agy-xhigh/BA-XH-03-result.json), [bản BA sửa](2026-12-04-ba-agy-xhigh/BA-XH-03-R1-result.json). Mỗi lượt có native stdout, input publication và status riêng.
- [QC ban đầu Failed](2026-12-04-ba-agy-xhigh/qc-grade-result.json), [QC retest Passed](2026-12-04-ba-agy-xhigh/qc-recheck-result.json), [verification ban đầu](2026-12-04-ba-agy-xhigh/final-verification-initial.json), [verification cuối](2026-12-04-ba-agy-xhigh/final-verification.json).
- [Kiểm cơ học cuối](2026-12-04-ba-agy-xhigh/mechanical-repaired.json), [negative control](2026-12-04-ba-agy-xhigh/mechanical-negative-control.json), [command observation](2026-12-04-ba-agy-xhigh/mechanical-command-observation.json), [probe admission thật](2026-12-04-ba-agy-xhigh/production-admission-probe.json).

Publication views thay root máy bằng nhãn repo và giữ digest native stdout trước thay trong status. Verbose AGY runtime diagnostics được lược, lưu byte count/digest riêng; không dùng chúng làm báo cáo đầy đủ. [Inventory](2026-12-04-ba-agy-xhigh/artifact-inventory.json) khóa bytes công bố cuối, không hash chính nó.
