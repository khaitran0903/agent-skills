# Phản hồi chéo — AGY (ROLE A: Process/Requirements)

**Task:** `COLLAB-20261203-RECONVENE` | **Phạm vi:** Sửa đề xuất, không triển khai/dùng công cụ; §10 giữ **Pending** (chưa duyệt Owner).

**Kết luận:** Đồng ý với OpenCode cần sửa Đề xuất trước khi chốt baseline WP01–04. AGY tiếp thu 6 vấn đề (**4 Agree, 2 Amend**), giữ 2 điều chỉnh về ranh giới package (`AGY-OC-01`) và ngưỡng kích hoạt impact review (`AGY-OC-02`).

### AGY-OC-01 → OC-XH-01 | Amend
- **Dẫn chứng:** §5–§6 chưa tách trường theo luồng (`Gọn`/`Đầy đủ`/`Suy giảm`). Nhưng `skills/coordinator-intake/references/ruflo-interface.md:7,15,23` đã có `schema version` và quy tắc `chưa xác minh`; `skills/delivery-planning/SKILL.md:16` cấm buộc dùng router/package khác; `docs/governance-adoption.md:30–38` có ma trận tiếp nhận một phần; `AGENTS.md:9,12` đòi package tự chứa, SemVer theo tác động.
- **Sửa đề xuất:** §5–§6 thêm `contract_version`, trường bắt buộc theo luồng, xử lý trường thiếu/lạ (`chưa xác minh`/`không áp dụng`; chỉ chặn claim phụ thuộc) và chuyển tiếp artifact cũ. **Điều chỉnh:** không đưa handshake Coordinator vào `E05` (`delivery-planning`); đặt rule envelope/fallback ở `E04`, bảng trường theo luồng ở `E02`/§6, ma trận tương thích ở `E07` (`docs/governance-adoption.md:30–38`). `E05` chỉ thêm ref tùy chọn tới quyết định/comment ID.
- **Kiểm nhận:** Ma trận hai chiều Coordinator mới/Planning 2.0.0 và luồng `Gọn` chạy độc lập; handoff thiếu trường luồng `Đầy đủ` giữ `Suy giảm`. Chốt minor/major sau diff contract.

### AGY-OC-02 → OC-XH-02 | Amend
- **Dẫn chứng:** §4.4 mới chặn output sai revision lúc nhận. `skills/coordinator-intake/SKILL.md:43`, `skills/qc-independent-verification/references/resolution-loop.md:34–37`, `skills/qa-test-design/SKILL.md:26,30` và `docs/governance-adoption.md:17,23` tách baseline/target/candidate, giữ verdict cũ, nhưng **Pending CR không tự vô hiệu baseline**.
- **Sửa đề xuất:** §4.2 P5–P7, §4.4, §6 tách `source_revision`, `acceptance_revision`, `artifact_revision`, `candidate`; thêm `based_on_revision`, `validity_status` (`Active`/`Needs Impact Review`/`Superseded`), `supersedes_id` ở biên bản và kế hoạch. **Điều chỉnh:** chỉ **revision đã duyệt** hoặc quyết định chuyển task mới mở lại phần ảnh hưởng (giữ lịch sử, reuse có lý do); Pending CR không làm kế hoạch hết hiệu lực.
- **Kiểm nhận:** Đổi acceptance đã duyệt sau P5 chuyển quyết định/WP phụ thuộc sang `Chờ đánh giá lại`, giữ verdict cũ; Pending CR không chặn baseline; output trễ sai revision bị cách ly dù khớp task ID.

### AGY-OC-03 → OC-XH-03 | Agree
- **Dẫn chứng:** `skills/coordinator-intake/references/ruflo-interface.md:29–36` yêu cầu intent trước dispatch và ledger bền vững (single writer/lock hoặc transaction) có event sequence; đây là contract, chưa phải launcher. §4.2 P2–P3, §4.4 thiếu sự kiện giữa khóa V1 và phát peer V2.
- **Sửa đề xuất:** §4.2 P2–P3, §4.4, `E02`/`E04` dùng ledger hiện có (không thêm DB) ghi tối thiểu: `V1_locked`, `peer_share_intent`, `peer_delivered_acked`, `synthesis_eligible`, `exposure_unknown`. Exposure không rõ sau sự cố giữ `chưa xác minh`, cấm suy `chưa xem` hoặc gửi lặp.
- **Kiểm nhận:** WP04 thử fixture ledger restart sau khóa V1, sau `peer_share_intent` trước ack và sau nhận V2: không gửi lặp ngoài policy, không mất lịch sử, không tự nâng độc lập; restart tiến trình thật kiểm ở WP05–06.

### AGY-OC-04 → OC-XH-04 | Agree
- **Dẫn chứng:** `skills/coordinator-intake/references/ruflo-interface.md:3,7,32–34` là contract chung (không phải API Ruflo) cho phép thiếu `status`/`cancel`; `tools/skills.py:76–123` chỉ kiểm cấu trúc/link/hash; `skills/qa-test-design/SKILL.md:49,56` cấm dùng mock-only kết luận hạ tầng thật đạt.
- **Sửa đề xuất:** §7 WP04–05 và §8.2 gắn lớp kiểm từng ca (`cấu trúc/sync`, `fixture contract`, `hành vi agent`, `tích hợp adapter`), nêu môi trường, observer, evidence. T06 thêm nhánh thiếu `status`/`cancel`: giữ `Unknown`/`Blocked` có owner, không giả lập xác nhận dừng.
- **Kiểm nhận:** Mock-only không đóng tích hợp; runtime chưa kiểm giữ `Not Run`; `interrupted: true` session gốc không tự chứng minh side effect sạch; nghiệm thu WP04 không thay chứng nhận adapter WP05–06.

### AGY-OC-05 → OC-XH-05 | Agree
- **Dẫn chứng:** `tools/skills.py:137–141` chặn `sync` khi nguồn chưa commit sạch; `tools/skills.py:165–167` buộc đích ngoài repo nguồn; `tools/skills.py:170–172,207–224` ghi/xóa file trước khi thay lock qua `.tmp`, khớp cảnh báo ghi dở và phục hồi tại `docs/update-workflow.md:35,39`.
- **Sửa đề xuất:** WP03→WP04, §8.2 tách T10 thành **T10a (sync/phục hồi)**: candidate đã commit trên checkout sạch, đích thử là repo Git ngoài repo nguồn đã commit baseline, chạy đơn luồng và thử lỗi ghi giữa chừng theo `docs/update-workflow.md:35,39` (không xây transaction engine mới); giữ **T10b** rà artifact sau rollback theo `docs/update-workflow.md:43–51`.
- **Kiểm nhận:** Từ chối nguồn bẩn, giữ sửa cục bộ, khôi phục đúng hash package+lock sau lỗi giữa chừng; không coi `preview` hay nâng cấp thường là kiểm rollback.

### AGY-OC-06 → OC-XH-06 | Agree
- **Dẫn chứng:** §1 xác nhận lượt trước chỉ có 2 CLI (AGY, Codex); §3.3, §4.2, §6 đòi mô tả độc lập/exposure; `skills/coordinator-intake/references/project-policy.md:19` đòi độc lập thực tế và tách tác giả khỏi người duyệt. Hiện thiếu ma trận cạnh phản biện và nối lượt sau tổng hợp.
- **Sửa đề xuất:** §4.2, §6 (`Tường trình thực tế`), §8.1 thêm quan hệ tác giả, mức tiếp xúc (`chưa thấy peer/tổng hợp`, `thấy bản tổng hợp`, `thấy raw peer`), ma trận cạnh `dự kiến/thực đạt` theo `target_id@revision`, và liên kết `run/round` không sửa hồi tố coverage cũ.
- **Kiểm nhận:** `COLLAB-20261203-RECONVENE` ghi OpenCode xem bản tổng hợp (không nhận phân tích mù), AGY phản hồi vai trò tác giả/Role A (không tính reviewer độc lập), 3 output không tự chứng minh đủ cạnh V1/V2, hồ sơ 2 CLI trước giữ nguyên giới hạn.

## Bất đồng thực chất và giới hạn bằng chứng

- **Với Đề xuất hiện tại:** Đồng ý `OC-XH-01..06`, chưa chốt §10 chạy WP01–04 khi chưa bổ sung các điểm sửa trên.
- **Với OpenCode:** (1) Giữ `E05` độc lập metadata điều phối và không chặn luồng `Gọn` (`AGY-OC-01`); (2) Chỉ revision **đã duyệt**/quyết định chuyển task mới mở lại P5, Pending CR không vô hiệu baseline (`AGY-OC-02`). Về WP của OpenCode: đồng ý xử lý `OC-XH-01..03` ở WP01; ở WP04 chỉ bắt `unittest` (`AGENTS.md:14`, `CONTRIBUTING.md:7`) nếu sửa `tools/skills.py`/helper thực thi, còn lại dùng `validate`, T10a/T10b và fixture âm/dương hành vi.
- **Thiếu bằng chứng (không suy diễn):** Snapshot thiếu raw V1/V2 của AGY và Codex, biên bản phối hợp và `baseline.json` nêu ở §1, `sources/manifest.json`, log 401/interrupt và output `tests/`. AGY giữ đúng giới hạn của OpenCode và không bịa đánh giá thứ ba.

