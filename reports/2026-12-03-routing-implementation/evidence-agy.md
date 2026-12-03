### Đóng mục bằng chứng rà soát còn lại (`candidate-2`)

Dựa trên quan sát host, bản ghi launcher và log thô trong [evidence-agy-input.md](reports/2026-12-03-routing-implementation/evidence-agy-input.md) cho ứng viên `39db46fb1a1136c2db28468c4d01bbeb1a5cd394`, **không phát hiện sai lệch**. Với vai trò reviewer độc lập (không tự chạy kiểm thử và không kiểm toán suy luận phía provider thượng nguồn), tôi **đóng mục #5 ("Bằng chứng thực thi & smoke cuối trên `candidate-2`")** từ vòng rà soát trước.

---

### Đối soát bằng chứng đã đóng

- **Toàn vẹn nguồn & SHA (`2026-12-03T15:00:52.702Z`):** Toàn bộ 12 cờ kiểm tra của host đều `true` (`candidateIsHead`, `sourceHashesMatch`, `workerTrackedClean`, `suite75`, `shared47`, `smokeCandidate`, `markerHash`, `markerAbsentTask`, `nativeResponseMarker`, `nativeReportHash`, `smokeSucceeded`, `pilots`). Cả 9 tệp trong `source` đều khớp `sha256 === actual`, và SHA-256 của `config/agent-registry.json` (`bd1b0db10def9c3543d0bd69f5d0db441dfd5ff97e30487b8ef5a0867cca3b69`) khớp đúng `policyHash` trong bản ghi launcher.
- **Bộ kiểm thử đầy đủ (`suite75`):** Log kết thúc với `process exit 0` (`tests 75`, `pass 75`, `fail 0`, `cancelled 0`, `skipped 0`, `todo 0`, `duration_ms 212026.9633`).
- **Native smoke trên `39db46fb1a1136c2db28468c4d01bbeb1a5cd394` (`PBC-DEVLEAD-XHIGH-SMOKE-002`):**
  - `binding` (`dev_lead` / `agy` / `gemini-4-hydrogen-xhigh` / `xhigh`) khớp `requestedPair` và lệnh thực thi (`--model gemini-4-hydrogen-xhigh --effort xhigh --mode plan --output-format json --print-timeout 300s`).
  - Chế độ `read-only` (`scope.write: []`), `exitCode: 0`, `timedOut: false`, `state: "Review"`, `nativeStatus: "SUCCESS"`, `errorCode: null`, `inputCommit === outputCommit === 39db46fb1a1136c2db28468c4d01bbeb1a5cd394`, `changedFiles: []`.
  - Kết quả phản hồi đọc đúng marker `068809e84e18b8b24b827eb7b9b3` từ fixture (`markerMatched`, `argvPairMatches`, `markerHash`, `markerAbsentTask`, `nativeResponseMarker`, `nativeReportHash` đều `true`).

---

### Pilot thiết kế BA/QA & các giới hạn cần giữ nguyên

- **Pilot đã ghi nhận:** `PBC-XHIGH-BA-DESIGN-PILOT-002` (`role: "ba"`) và `PBC-XHIGH-QA-DESIGN-PILOT-001` (`role: "qa"`) đều chạy `read-only` trên `39db46fb1a1136c2db28468c4d01bbeb1a5cd394` với override `agy` / `gemini-4-hydrogen-high` / `high`, `exit: 0`, `state: "Review"`, `changedFiles: []`, `covered: true`, `sourceMatched: true` (`NEUTRAL-COPY-1@1`).
- **Bảo toàn giới hạn pilot & host:**
  - Lần chạy BA đầu tiên trả `exit 1` do harness chặt kỳ vọng chuỗi chính xác không được chỉ rõ trong prompt — **không** phải bằng chứng lỗi ngữ nghĩa của BA.
  - Ngữ nghĩa tiêu chí BA vẫn cần người review diễn giải; QA chỉ kiểm giá trị `expected` khai báo từ nguồn khóa, **không** chạy thao tác sao chép tệp thực tế (`implementationAuthorized: false`, verification `Not Run`).
  - Không thay đổi mặc định vai trò; không dùng dữ liệu này để suy diễn hay so sánh chất lượng/chi phí giữa các cấu hình hoặc model.
- **Giới hạn thẩm quyền reviewer:** Phản hồi này chỉ xác nhận và đóng mục bằng chứng suite 75 test và native smoke trên góc độ rà soát độc lập dựa vào dữ liệu host công bố; **không** thay thế bước phê duyệt của con người (`Acceptance` vẫn là `Pending`), không phải QC độc lập hay kiểm thử triển khai ứng dụng, và không thực hiện thao tác ghi/merge.

