**CLI-ROUTING-MEETING-20261203 / C-R1@1 — ý kiến PM/QC, khóa vòng 1.** Phân tích chỉ dựa trên dữ liệu được cung cấp, chưa tiếp xúc bài peer. Chưa có phản biện vòng 2 hoặc đồng thuận để ghi nhận. Bảng dưới là khuyến nghị; quyền tổ chức họp và dùng xhigh cho người tham gia không đồng nghĩa phê duyệt sửa registry.

| Vai trò | Hiện hành theo registry | Đề xuất |
|---|---|---|
| Dev Lead | AGY/high | AGY/xhigh riêng `dev_lead`; giữ model |
| BA | Codex/max | Giữ mặc định; pilot AGY/high theo task, chưa remap vĩnh viễn |
| QA | Codex/xhigh | Pilot thiết kế/oracle bằng AGY/high; thực thi bằng runner đủ capability, ưu tiên binding Codex hiện hành |
| PM; QC | Codex/max; Codex/xhigh | Giữ nguyên; QC read-only, process riêng |
| Architect, Data, Security | Codex/xhigh | Giữ nguyên |
| BE, Platform | Codex/high | Giữ nguyên |
| UX/UI, FE, Docs | AGY/high | Giữ nguyên |
| Maintainer | Human-only | Giữ nguyên |
| OpenCode | DISABLED | Giữ DISABLED; chỉ reviewer kỹ thuật ngoài registry sản xuất trong cuộc họp |

**CODEX-01 — Triển khai xhigh đúng cấp vai trò.**  
Nguồn: `PBC/config/agent-registry.json:8–20`, `PBC/tools/agents/policy.mjs:20–32,98–104`, `PBC/tools/agents/tests/routing.test.mjs:15–32`. Quan sát caller xác nhận Dev Lead hiện AGY/high và override xhigh bị `EFFORT_INVALID`; launcher đã có chỗ truyền effort. Đề xuất: sau gate thay đổi, thêm `dev_lead.effort: "xhigh"`, giữ AGY mặc định high và model hiện tại; whitelist chỉ mở capability đã kiểm cho binding AGY/model tương ứng. Owner tooling cập nhật policy, registry, test và recipe. **Nghiệm thu:** Dev Lead resolve xhigh; UX/UI, FE, Docs vẫn high; argv đúng model/effort; giá trị ngoài whitelist và OpenCode vẫn bị từ chối. Test route chưa chứng minh backend thực thi xhigh.

**CODEX-02 — BA chỉ chuyển qua pilot có đối chứng.**  
Nguồn: `PBC/docs/development/role-profiles.md:26–29`, `PBC/tools/agents/policy.mjs:24–29`. Chưa có bằng chứng BA trên AGY tốt hơn Codex/max; số vai trò cố định không đo tải, token hoặc quota. Chọn AGY/high qua override từng task vì policy hiện hỗ trợ mức này; không suy từ xhigh của Dev Lead sang BA. **Nghiệm thu:** so sánh cùng nguồn/revision, rubric ngoài report về truy vết, xung đột nguồn, acceptance và quyết định còn chờ; reviewer riêng chấm chất lượng cùng thời gian/chi phí thực. Remap vĩnh viễn là quyết định tiếp theo, chưa được duyệt.

**CODEX-03 — Tách công việc QA, không tuyên bố có schema vai trò mới.**  
Nguồn: `PBC/docs/development/role-profiles.md:51–59`, `PBC/tools/agents/policy.mjs:132–153`. Có thể giao task thiết kế/oracle cho `ownerRole: qa` với override AGY và task thực thi riêng bằng binding hiện hành. Đây là phân chia task đề xuất, không phải `qa_design`/`qa_runner` đã triển khai. Oracle phải lấy từ requirement có thẩm quyền, version/ID ngoài report, khóa trước khi xem kết quả implementation. **Nghiệm thu:** runner riêng có observation, exit, inventory và exact candidate; chứng minh capability thực sự cần dùng. QC process riêng read-only đối chiếu evidence, không sửa fixture/expected. Thiếu runner giữ `Not Run`; PM không thay verdict QC.

**CODEX-04 — Giữ giới hạn bằng chứng và độc lập.**  
Nguồn: `PBC/docs/development/agent-cli-quickstart.md:175–181`, `agent-skills/reports/2026-12-03-implementation/candidate-2/agy-status.json`, `agent-skills/reports/2026-12-03-implementation/candidate-2/opencode-native-binding.json`. Status AGY thuộc task trước chỉ ghi yêu cầu xhigh và thành công; help quảng cáo capability không chứng minh PBC launcher/backend áp dụng. Metadata OpenCode ghi binding/variant được chọn, đồng thời giới hạn kiểm chứng backend. **Sửa:** lưu riêng requested, resolved route, argv đã loại dữ liệu nhạy cảm và native metadata; giá trị effective không được cung cấp giữ “chưa xác minh”. **Nghiệm thu:** không lấy tự khai, exit 0 hoặc khác CLI làm chứng nhận reasoning hay độc lập upstream/model/QC. OpenCode không được kích hoạt làm worker; một task thất bại không thành kết luận năng lực phổ quát.

**CODEX-05 — Pilot hữu hạn, rollback kiểm được.**  
Nguồn: `PBC/config/agent-registry.json:5`, `PBC/AGENTS.md:39,43`, `agent-skills/skills/coordinator-intake/references/iterative-collaboration.md:97–103`. Đề xuất Dev Lead chạy ba cặp task tương đương high/xhigh trên cùng snapshot, rubric chốt trước. Ngân sách đề nghị: tối đa 30 phút/lượt, không retry tự động; tổng chi phí xhigh không quá 1,5 lần baseline theo cùng cách tính. PM xác lập trần tiền trước chạy; thiếu telemetry chưa đóng tiêu chí chi phí. **Nghiệm thu:** không sai route, downgrade, mất cách ly hoặc bỏ sót nghiêm trọng theo oracle; ghi latency, usage/cost, lỗi/denial. Một lỗi capability hoặc timeout dừng mở rộng; timeout giữ `Unknown`, reconcile trước retry. Rollback trả Dev Lead về high, gỡ override pilot, phục hồi delta policy/config tương ứng; giữ lịch sử và không ghi đè WP01–04 chưa commit.

**CODEX-06 — Chốt quyền, phạm vi và disposition thật ở vòng 2.**  
Nguồn: `PBC/docs/development/policies/authority-policy-v1.json:4–8`, `agent-skills/AGENTS.md:7–12`, `agent-skills/skills/coordinator-intake/references/iterative-collaboration.md:19–27`. Phương pháp phối hợp dùng chung ở shared skills; binding, whitelist, capability và rollout thuộc PBC. WP01–04 đã được báo triển khai/review nhưng chưa commit; không chứng minh adapter PBC đã triển khai. **Đề xuất:** PM pre-review delta governance cụ thể, maintainer duyệt đúng revision trước side effect chịu gate; Host chạy pilot, QC thẩm định candidate. **Nghiệm thu:** vòng 2 có comment trỏ `C-R1@1/CODEX-*`, câu trả lời tác giả, disposition/lý do, owner và điều kiện đóng; thiếu trả lời ghi thiếu, không gán đồng thuận.

Bất đồng hiện tại của C: chưa chọn remap BA/QA vĩnh viễn, tăng mặc định toàn AGY hoặc bật OpenCode. Disposition đề nghị: tiếp thu hướng Dev Lead xhigh có kiểm chứng; BA/QA giữ ở pilot; các quyết định persistent chờ đúng thẩm quyền và evidence. Chưa có kết quả runtime PBC mới cho cuộc họp này.
