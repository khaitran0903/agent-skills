# Biên bản áp dụng thử quy trình phối hợp

Ngày: 03/12/2026, Asia/Bangkok. Nhiệm vụ: `COLLAB-20261203`. Baseline: `8a319d8e326d0957d36f9b624d6a02b6d86a236e`.

Đầu ra chính: [đề xuất hiệu chỉnh](2026-12-03-de-xuat-hieu-chinh-quy-trinh-phoi-hop.md). Đây là biên bản AI/caller handoff thực tế, chưa phải quyết định phê duyệt của Owner.

## 1. Thành phần và giới hạn

| Thành phần | Vai trò được giao | Kết quả thực tế |
| --- | --- | --- |
| Coordinator — phiên Codex hiện tại | Khảo sát, tạo baseline, gọi CLI, chuyển bài, đối soát, viết đề xuất/biên bản | Đã thực hiện; không tính thành reviewer độc lập thứ ba |
| AGY CLI | A — quy trình/yêu cầu, vai trò, quyền và artifact | Có V1, V2 và lượt trả lời tác giả trong V2 |
| Codex CLI | C — kiểm chứng/rủi ro, evidence, độc lập và điều kiện dừng | Có V1, V2 và lượt trả lời tác giả trong V2 |
| OpenCode CLI | B — giải pháp kỹ thuật, compatibility và kế hoạch triển khai | Lỗi provider `401 Invalid token`; không tạo bài; không tham gia V2 |
| Owner | Người yêu cầu và xem xét đề xuất | Chưa có quyết định tiếp nhận nội dung đề xuất |

**Kết luận về mức tham gia: gọi ba CLI, có hai CLI trả review.** Không dùng bài tổng hợp của Coordinator để bù vào số reviewer. Chưa đạt coverage ba CLI/ba vai trò độc lập.

Phiên bản quan sát từ CLI: Codex `0.167.0-alpha.4.1`; OpenCode `v2.4.3`; AGY có executable và lệnh print hoạt động, chưa thu version. Giữ model/effort theo cấu hình có sẵn, không truyền override. Model effective của AGY/Codex chưa được xác minh từ output đã lưu. OpenCode báo tên model/provider trong lỗi, chỉ chứng minh binding được thử, không chứng minh có inference thành công.

Mỗi reviewer có process/phiên riêng; cùng snapshot và caller handoff. V1 được chuẩn bị trước, không chứa bài reviewer khác; khóa output/hash trước tạo input V2. Đây là cách ly đầu ra theo đầu vào do caller quản lý, chưa chứng minh độc lập hoàn toàn về ambient context, model/provider hay lỗi tương quan. AGY đọc tệp input theo ngoại lệ đọc hẹp do caller giao; không coi mọi tự khai “không dùng tools” trong bài là bằng chứng audit công cụ. Codex nhận snapshot qua stdin trong chế độ read-only/ephemeral. AGY được ràng buộc bằng yêu cầu không sửa target; cờ plan có warning không hiệu lực khi tắt slash expansion, nên không nhận đó là sandbox read-only đã được chứng minh.

## 2. Các bước đã phối hợp

1. **Khảo sát:** xác minh repo chuẩn, branch/worktree và origin; đọc hướng dẫn. Repo không có `.codegraph`, nên khảo sát bằng đọc/search trực tiếp. Không thay source/package.
2. **Chốt baseline:** lấy 13 tệp nguồn liên quan, ghi path tương đối và SHA-256 tại [manifest](2026-12-03-collaboration/baseline.json), tạo [snapshot đánh số dòng](2026-12-03-collaboration/source-snapshot.md).
3. **V1 độc lập:** gửi cùng snapshot và câu hỏi nhiệm vụ; phân vai A/B/C. Mỗi bên được yêu cầu dùng ID, nguồn, tác động, vị trí sửa và acceptance.
4. **Đối soát lỗi:** sửa cách tìm executable Codex và cách chuyển prompt AGY; không sửa cấu hình toàn máy/model/credential. OpenCode lỗi xác thực, client timeout; native task được interrupt qua API, trả `interrupted: true`.
5. **Khóa V1:** giữ nguyên hai bài hợp lệ và hash trong [r1-lock](2026-12-03-collaboration/r1-lock.json). Không tạo bài giả cho OpenCode.
6. **V2 phản biện chéo:** chuyển V1 của A sang C, V1 của C sang A, cùng câu hỏi điều phối; khai báo thiếu B. A tạo 5 comment, C tạo 6 comment, có ID đích và cách sửa.
7. **Tổng hợp:** Coordinator nối các ý kiến vào đề xuất, rút gọn phạm vi và bổ sung ca thử; giữ lựa chọn còn mở.
8. **Trả lời tác giả trong V2:** gửi peer comments và draft cho mỗi tác giả để trả lời theo ID, kiểm điểm còn thiếu. Đây là đóng comment có giới hạn trong V2, không mở một vòng phân tích mới.
9. **Bàn giao:** hoàn thiện đề xuất/biên bản và kiểm tính toàn vẹn nguồn, artifact, liên kết. Việc triển khai package, kiểm runtime ứng dụng và tiếp nhận của Owner chưa diễn ra.

## 3. Vòng 1 — đóng góp độc lập

| Nguồn | Nội dung đưa vào phối hợp |
| --- | --- |
| `AGY-01` | Làm rõ chế độ proposal-only và giới hạn side effect |
| `AGY-02` | Chọn mức phối hợp theo loại nhiệm vụ, tránh bắt mọi việc qua hai vòng |
| `AGY-03` | Tách reviewer, synthesizer và approver; khai báo mức cộng tác thực tế |
| `AGY-04` | Protocol V1/V2, nguồn chung và giữ bất đồng |
| `AGY-05` | Mẫu biên bản/kế hoạch/tường trình và nối sang thực hiện–kiểm lại |
| `AGY-06` | Package tự chứa, version/adoption và pilot |
| `CODEX-01` | Khóa output V1 và khai báo mức độc lập/exposure |
| `CODEX-02` | Acceptance có khả năng bác bỏ claim thành công giả |
| `CODEX-03` | Ràng buộc task/attempt/revision/evidence và lịch sử đính chính |
| `CODEX-04` | Disposition cho từng comment, giữ ý kiến thiểu số |
| `CODEX-05` | Tách ngân sách thảo luận khỏi counter sửa–retest |
| `CODEX-06` | Pilot có ca âm và learning chưa quan sát không nhận hiệu quả |

Nguồn nguyên văn: [AGY V1](2026-12-03-collaboration/r1-agy.md), [Codex V1](2026-12-03-collaboration/r1-codex.md). Các phát biểu trong bài là nhận định tại thời điểm V1, không phải chính sách đã được tiếp nhận.

## 4. Vòng 2 — phản biện đã làm thay đổi đề xuất

Disposition dưới đây là cách Coordinator xử lý trong **bản đề xuất**; không thay acceptance của Owner. Phản hồi trực tiếp của tác giả được lưu riêng ở mục 5.

| Comment | Ý kiến được phản biện | Xử lý trong đề xuất và lý do | Đích |
| --- | --- | --- | --- |
| `AGY-R2-01` | `CODEX-01` thiếu trạng thái hội đồng suy giảm | Tiếp thu: khai báo 2/3 vai trò; Coordinator không thay reviewer thứ ba | §1, §3, §4.1, §6 |
| `AGY-R2-02` | `CODEX-02` mở sửa QA quá rộng | Tiếp thu có điều chỉnh: QA/QC chỉ sửa khi contract thực sự thiếu; không cấm áp dụng QA cho claim phối hợp | E06, WP02 |
| `AGY-R2-03` | `CODEX-03` có thể bắt reviewer tự hash dù không có tool | Tiếp thu: phân biệt hash do caller tính với tự kiểm của reviewer; không suy hash thành đúng nội dung | §4.4, §9 và biên bản §1 |
| `AGY-R2-04` | `CODEX-04` dễ tạo approval gate phổ quát | Tiếp thu có điều chỉnh: gate theo task/policy, không chặn bàn giao báo cáo đã được yêu cầu; không khẳng định mọi thay baseline đều phải xin lại | §4.1, §4.2, §8.1 |
| `AGY-R2-05` | `CODEX-05/06` tách counter và ca âm | Tiếp thu phần counter/pilot; chưa áp mặc định hai vòng toàn kho | §4.3, T05–T09 |
| `CODEX-R2-01` | `AGY-01` cấm ghi quá rộng | Tiếp thu: được ghi report/evidence được giao, không tự áp dụng thay đổi vào target | §4.1, E01, T08 |
| `CODEX-R2-02` | `AGY-02/05` có thể sinh quorum và gate thừa | Tiếp thu: chọn luồng theo task/policy; không ép ba CLI hoặc chữ ký Owner cho mọi báo cáo | §4.1, §4.2 |
| `CODEX-R2-03` | `AGY-03/04` coi khác CLI là độc lập | Tiếp thu: ghi nguồn đã thấy, exposure, process/runtime và giới hạn model/provider | §3, §4.4, §9 |
| `CODEX-R2-04` | `AGY-04/05` chưa rõ cách kết thúc | Tiếp thu: comment có disposition, ngân sách theo task, chỉ mở lại cho câu hỏi/evidence cụ thể | §4.3 |
| `CODEX-R2-05` | `AGY-06` sửa rộng và mặc định minor | Tiếp thu: protocol tại Coordinator, mẫu kế hoạch tại Planning; SemVer theo delta thực tế; không xây launcher sản phẩm | §5, E08, WP03 |
| `CODEX-R2-06` | `AGY-06` cần pilot bác bỏ thành công giả | Tiếp thu: có đường đúng, ca âm, actual/Not Run; runtime ứng dụng chưa được kiểm | §8.2 |

Nguồn nguyên văn: [AGY V2](2026-12-03-collaboration/r2-agy.md), [Codex V2](2026-12-03-collaboration/r2-codex.md).

Những thay đổi có giá trị rõ nhất so với V1: sửa giới hạn proposal-only; thu hẹp sửa QA/QC; phân biệt độc lập theo chiều; công khai thiếu một CLI; tách hai bộ đếm; không khóa minor version trước khi có delta; không tự sinh launcher hoặc gate mới.

## 5. Phản hồi tác giả và giới hạn đồng thuận

Đã thu phản hồi trực tiếp của tác giả cho đủ **11 comment V2**. Xem [AGY trả lời 6 comment Codex](2026-12-03-collaboration/r2-close-agy.md) và [Codex trả lời 5 comment AGY](2026-12-03-collaboration/r2-close-codex.md). Đây là phản hồi trên draft trước hiệu chỉnh cuối, không phải review lại bytes cuối hoặc approval của Owner.

| Nội dung đóng comment | Phản hồi tác giả | Xử lý cuối của Coordinator |
| --- | --- | --- |
| Mặc định hai vòng | Codex chỉ tiếp thu phần tách counter, không nhận mặc định toàn kho. AGY đã đổi khuyến nghị sang task/policy-specific | Đề xuất §4.3 giữ ngân sách theo task/policy; hai vòng chỉ là cấu hình lượt thử. Điểm khác biệt ban đầu đã được làm rõ, không còn ghi là cả hai bảo lưu quan điểm cũ |
| Phạm vi QA/QC | Hai bên cùng chốt chỉ sửa khi review delta chứng minh thiếu contract | E06 và §10.2 ghi điều kiện, không mặc định sửa/tăng version QA/QC |
| Gate phổ quát | Codex chỉ ra T07 còn có thể bị hiểu quá rộng; AGY xác nhận báo cáo không cần gate mới | Sửa T07: chỉ Pending hành động khi task/policy thực sự yêu cầu approval; từ chối approval giả |
| Hash và coverage | Cả hai yêu cầu bổ sung metadata nguồn hash, mức tự kiểm, số vai trò thực đạt, exposure/tài nguyên chung | Sửa P2 và mẫu §6; caller tính hash, reviewer không tự nhận đã kiểm. `hash_verification_status` là trạng thái, digest lưu riêng |
| Quy kết lỗi native | Codex yêu cầu không suy timeout client thành cùng một process tiếp tục chạy | §4.4 chỉ ghi chuỗi quan sát: 401, client timeout, interrupt đúng session trả true; không nhận đã audit mọi process con |
| Version | Codex yêu cầu SemVer theo delta; AGY đề nghị bỏ số target suy đoán | Giữ fact current version từ catalog baseline, bỏ số target cụ thể. Không tiếp thu lập luận “catalog chưa có trong snapshot V1”, vì manifest và snapshot thực có tệp này |
| Đường dẫn | Hai bên đề nghị định danh theo gốc repo | Tên tệp nguồn theo gốc repo; đích hyperlink vẫn tương đối từ báo cáo để mở đúng file. Không chuyển link thành đường dẫn hỏng chỉ vì chuẩn hóa label |
| Trạng thái phản hồi | AGY chỉ ra draft còn nói chưa thu phản hồi tác giả | Cập nhật §8.1 và biên bản này theo actual; OpenCode vẫn thiếu |

Hai tác giả khuyến nghị đóng V2 và bàn giao đề xuất sau sửa. Coordinator tiếp thu phần có căn cứ, ghi rõ điều chỉnh/không tiếp thu ở bảng trên; không thay phản hồi tác giả bằng chữ ký Owner. Chưa có review kỹ thuật độc lập của Role B và chưa có bằng chứng triển khai/pilot package mới.

## 6. Sự cố và cách xử lý thực tế

| Sự cố | Actual | Xử lý và evidence |
| --- | --- | --- |
| Codex wrapper trỏ executable cũ | Spawn `ENOENT`, chưa có review | Tìm executable hiện có trong cùng bộ cài, gọi trực tiếp; a2 hoàn tất. Không đổi CLI/model |
| AGY prompt vượt giới hạn Windows | `ENAMETOOLONG` trước inference | Thử stdin không nhận đúng prompt; chuyển sang yêu cầu đọc đúng tệp input qua prompt ngắn |
| AGY probe stdin | Prompt `-` được hiểu là nội dung, không thành snapshot | Không tính probe thành review; không dùng kết quả này vào V1 |
| AGY cờ plan | Warning: không hiệu lực khi slash expansion bị tắt | Không nhận plan flag là ràng buộc read-only; scope/no-write nằm trong chỉ dẫn, source được hash đối soát |
| OpenCode credential | Provider trả `401 Invalid token`, tự retry; không sinh review | Client bị timeout sau 300 giây; dừng native session và nhận xác nhận interrupt; V2 B ghi Not Run |
| Codex plugin/hook diagnostics | Có warning plugin auth và hook tên dài nhưng vẫn có review/exit 0 | Không nhầm với lỗi inference OpenCode; không nhận exit 0 là acceptance |

Hồ sơ: [OpenCode reconciliation](2026-12-03-collaboration/opencode-reconciliation.json), các tệp `*-status.json`, `*-stdout.jsonl`, `*-stderr.log` và tường trình attempt trong thư mục evidence. Không thay credential/binding/config máy hoặc registry dự án để vượt lỗi.

## 7. Nội dung chưa làm và bước tiếp theo

- Chưa có review kỹ thuật độc lập từ OpenCode; chưa thử đủ ba CLI.
- Chưa sửa package/công cụ sync, chưa chạy unit suite/validator cho thay đổi package mới.
- Chưa kiểm hành vi T01–T12, persistence/restart/đồng thời của adapter hoặc runtime ITS/PBC/UND.
- Chưa có bằng chứng cải thiện chất lượng/chi phí/thời gian từ một lượt thử.
- Chưa có approval/acceptance của Owner; không commit/push, sync hoặc rollout.

Bản đề xuất đã phân rã WP01–WP07 và nêu câu hỏi cần quyết định. Người phụ trách credential/adapter cần khôi phục đường OpenCode trước lần thử đủ ba CLI; không cần việc đó để Owner đọc và đánh giá bản nháp hiện tại.
