{
  "role": "pm",
  "decision": "Approved",
  "targetRevision": "PBC-DEVLEAD-XHIGH-20261203-v1",
  "scope": [
    "PBC Dev Lead: AGY gemini-4-hydrogen-xhigh/xhigh riêng role; bổ sung resolver model, kiểm cặp, regression và tài liệu liên quan.",
    "Giữ các default khác, BA/QA chỉ pilot theo task, OpenCode disabled; không đổi ứng dụng/nghiệp vụ hoặc mở quyền.",
    "Triển khai, merge local main và push origin/main trong phạm vi đã duyệt; bảo toàn file PBC untracked không liên quan và shared-skills WP01–04."
  ],
  "source": {
    "type": "human authorization",
    "provenance": "Ủy quyền của người dùng được dẫn trực tiếp trong yêu cầu hiện tại.",
    "statements": [
      "Anh đồng ý! Em chủ trì triển khai xong, merge local + orgin nhánh main nha.",
      "tiếp tục đi em"
    ],
    "interpretation": "Đã cho phép triển khai và merge/push main đúng phạm vi; không yêu cầu phê duyệt lặp lại."
  },
  "rationale": [
    "Đề xuất đáp ứng mục tiêu xhigh bằng cặp model–effort cùng họ riêng Dev Lead, giữ ranh giới quyền và các default khác.",
    "Đã xác định phụ thuộc resolver/schema, kiểm cặp trước dispatch, migration task cũ và evidence launcher; phân biệt routing với chất lượng/backend.",
    "Rollback có phạm vi, giữ lịch sử và binding task đang chạy; không phụ thuộc việc BA/QA phải hoàn tất pilot."
  ],
  "requiredChecks": [
    "Kiểm schema/loader/validator thực tế chấp nhận role.model; định danh candidate SHA và diff, xác nhận chỉ có delta được duyệt.",
    "Regression dùng expected độc lập: task override > role cùng CLI > CLI default; đổi CLI bỏ binding role cũ; high/high và xhigh/xhigh hợp lệ; mismatch hai chiều, override effort high đơn lẻ và cấu hình unsupported phải fail trước spawn, không fallback.",
    "Xác nhận khả năng AGY xhigh mới chỉ áp dụng Dev Lead; các role/default khác, OpenCode disabled, human-only, mode, sandbox và quyền giữ đúng policy.",
    "Kiểm task/attempt đã đóng gói giữ binding/argv/revision cũ; rà migration rõ ràng, không resolve lại hoặc phát lại attempt Unknown chưa reconcile.",
    "Chạy kiểm tra PBC phù hợp và smoke trung tính read-only qua launcher trên candidate: fixture có mã ngoài prompt, requested/resolved/argv, denial, exit và metadata thực tế; QC riêng read-only kiểm đúng candidate. Thiếu metadata backend phải ghi chưa xác minh.",
    "Trước merge/push, xác nhận candidate đã kiểm không bị thay đổi, không stage file ngoài scope, không ghi đè thay đổi khác; tuân thủ authority policy và lưu nguồn ủy quyền thật.",
    "Xác nhận rollback phục hồi Dev Lead high/high cùng resolver/pair-policy/tests/docs tương ứng; chỉ revert commit nếu delta cô lập, giữ ledger và task đang chạy, kiểm lại task mới cùng các role không đổi."
  ],
  "limits": [
    "Đây là AI PM pre-review cho proposal, không phải chữ ký người dùng, chứng nhận implementation đã đạt hoặc acceptance runtime.",
    "Không tự mở rộng BA/QA default, bật OpenCode, triển khai code ứng dụng đang Blocked hoặc nới quyền để probe pass.",
    "M3 chỉ cần khi capability thực thi thuộc yêu cầu; pilot chất lượng cần rubric, nguồn, ngân sách và reviewer phù hợp trước dispatch. Không suy hiệu quả, chi phí hay reasoning backend từ flag hoặc exit 0."
  ]
}
