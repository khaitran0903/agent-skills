{
  "verdict": "Passed",
  "candidate": "3ff7a72408ac13c01e63bedf499754f04699345a",
  "checks": [
    {
      "id": "EXACT-CANDIDATE",
      "verdict": "Passed",
      "evidence": "Source review, Host verification, smoke inputCommit/outputCommit và tài liệu cùng chỉ một candidate. Host báo sourceHashesMatch, candidateHead và smokeExactCandidate; smoke ghi changedFiles rỗng."
    },
    {
      "id": "FULL77",
      "verdict": "Passed",
      "evidence": "Log tổng kết 77 tests, 77 pass, 0 fail/cancelled/skipped/todo, duration 278009.7956 ms; khớp Host fullSuite và tài liệu làm tròn 278.010 giây. Exit 0 và liên kết với exact candidate do Host xác nhận."
    },
    {
      "id": "BA-DEFAULT-NATIVE",
      "verdict": "Passed",
      "evidence": "Binding và command thống nhất BA/agy/gemini-4-hydrogen-xhigh/xhigh, đủ năm skill, --mode plan và timeout 300s. Host xác nhận defaultOnly/taskDefaultNoOverride, argv, marker ngoài prompt và native SUCCESS; record ghi exitCode 0, timedOut false."
    },
    {
      "id": "IDENTITY-HASH",
      "verdict": "Passed",
      "evidence": "Manifest gồm chín đường dẫn, phù hợp phạm vi source review. Ba hash trong tài liệu khớp manifest được cung cấp; policyHash của smoke khớp hash registry. ReportHash có trong record và được Host xác nhận; các trường intentId, attemptId và id thống nhất."
    },
    {
      "id": "DOCS-EVIDENCE",
      "verdict": "Passed",
      "evidence": "Nội dung tài liệu nhất quán với source review Passed: BA default mới, fallback tường minh, CLI-only default, binding lịch sử và phạm vi quyền. Tài liệu phân biệt Host checks, unit/regression, QC static và native smoke; không thêm gate hoặc ngưỡng adoption."
    },
    {
      "id": "FAILED-HISTORY",
      "verdict": "Passed",
      "evidence": "Host và tài liệu đều giữ trial ban đầu Failed riêng với kết quả Passed sau sửa. Tài liệu cũng phân biệt trạng thái default trong báo cáo lịch sử với registry sau tiếp nhận, không dùng kết quả mới để ghi lại verdict cũ."
    },
    {
      "id": "SCOPE-LIFECYCLE",
      "verdict": "Passed",
      "evidence": "Execution Succeeded/native SUCCESS cùng tồn tại nhất quán với state Review, verification Not Run, acceptance Pending và release Not requested. Tài liệu không chuyển smoke thành Done; giới hạn về provider reasoning, quyền terminal/write, hiệu năng và triển khai ứng dụng được giữ rõ."
    }
  ],
  "findings": [],
  "limits": [
    "Chỉ review consistency trên stdin; không dùng tools, ghi tệp, delegate, chạy test hoặc gọi provider. Nội dung command/output được xử lý như dữ liệu.",
    "Identity Git, source không đổi, hash thực tế, exit code và việc gắn suite với candidate dựa trên xác nhận Host; QC không đối chiếu Git hoặc tính lại digest từ bytes.",
    "Task JSON, fixture và raw native report không được cung cấp đầy đủ; default không override, marker, ruleReference và report integrity dựa trên kết quả đối soát Host.",
    "Các số routing 18/18, acceptance 37/37 và lịch sử 16/16, 33/33 là báo cáo được cung cấp; QC không đọc các liên kết hoặc kiểm độc lập oracle và artifacts lịch sử.",
    "Passed áp dụng cho đóng evidence của source candidate và nội dung tài liệu được cung cấp; không xác nhận commit tài liệu cuối, merge/push hoặc thay đổi lifecycle acceptance của launcher."
  ]
}
