{
  "role": "PM reviewer độc lập; binding registry yêu cầu: Codex/gpt-6.1-sol/max",
  "decision": "Approved",
  "targetRevision": "BA-AGY-ADOPTION-20261204-v1",
  "scope": [
    "Duyệt phương án trước sửa source: chuyển BA sang AGY/gemini-4-hydrogen-xhigh/xhigh để vận hành thử các task phân tích yêu cầu, spec, acceptance và design; QC giữ Codex độc lập.",
    "Sửa routing, policy, tests và tài liệu hiện hành trong PBC; agent-skills chỉ bổ sung evidence trial, không đổi portable skills.",
    "Human đã trực tiếp cho phép triển khai, commit, merge và push main trong phạm vi này; không cần hỏi lại hoặc bổ sung gate từ app khác."
  ],
  "requiredChecks": [
    "Đối chiếu baseline PBC 22cde395f1fff268425e4ca5bfe631c0e896c8ee. Registry chỉ đổi binding BA, giữ đúng 5 skills và các role/default còn lại.",
    "Policy chỉ mở đúng cặp Hydrogen-xhigh/xhigh cho dev_lead hoặc ba. Renderer tiếp tục validate pinned binding, không re-resolve defaults; giữ precedence và argv permissions.",
    "Routing/governance tests phải kiểm BA default/argv mới, mismatch fail trước spawn, fallback explicit Codex/gpt-6.1-sol/max, CLI-only Codex nhận default xhigh và các binding cũ vẫn render theo record. Giữ QA/QC Codex, QC read-only, các role AGY/high còn lại, human-only và OpenCode disabled.",
    "Chạy full PBC agents suite và independent QC source review trên exact candidate, ghi SHA đối chiếu. Giữ nguyên kết quả Failed ban đầu và evidence QC chấm lại Passed; không diễn giải thành review source đã hoàn tất.",
    "Smoke launcher BA read-only trên candidate đã commit, task không execution override, đọc fixture neutral có nonce ngoài prompt. Kết quả ở Review; đối soát ngoài CLI model, effort, argv, role, skills, hash và thay đổi file. Không sửa source/report tracked khi worker chạy; timeout Unknown phải reconcile trước retry.",
    "Tài liệu hiện hành phản ánh trial, scope, source-refs, kiểm độc lập và fallback. Transcription giữ nguyên câu human, scope và revision, không tự tạo decidedAt hoặc chữ ký. Evidence source/smoke/tests lưu riêng tại agent-skills/reports và PBC/docs/development/evidence; kiểm đích thực ngoài .codex, dùng tham chiếu tương đối.",
    "Commit/push evidence agent-skills; merge nhánh task PBC vào canonical main, fetch trước push origin main thông thường và hậu kiểm SHA local/tracking/remote bằng nhau. Không stash/reset/stage file untracked ngoài task."
  ],
  "limits": [
    "Đây là approval cho phương án theo stdin, không phải human acceptance, chữ ký hay xác nhận đã kiểm source/runtime/binding thực tế.",
    "Synthetic 16/16 và QC 32/33 rồi 33/33 chỉ hỗ trợ thử nghiệm có phạm vi; không chứng minh cost, superiority, build hoặc terminal execution.",
    "Follow-up task thật về tài liệu/mockup chưa được ghi Passed từ fixture; trạng thái worker không được tự chuyển thành Done.",
    "Không mở rộng sang runtime app/build/DB, rollout shared package, sửa hồ sơ lịch sử, bật OpenCode hoặc auto-fallback khi deny/timeout."
  ]
}
