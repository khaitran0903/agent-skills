**Verdict candidate: Accepted — trong phạm vi delta và candidate snapshot 0.6.0 được cung cấp.** Ba finding cũ đã đóng; không phát hiện finding mới đủ căn cứ trong delta này.

1. **P2 gate mockup — closed.** `skills/requirements-analysis/SKILL.md:32` chỉ áp gate khi task/policy yêu cầu, thống nhất với `skills/delivery-planning/SKILL.md:14` và `skills/ba-mockup-review/SKILL.md:25`. Có UI không tự phát sinh gate. Nếu dùng mockup làm expected, vẫn phải định danh revision, scope và approval tương ứng; approval đó không thay quyết định nghiệp vụ/quyền/API.

2. **P2 dừng toàn task PBC — closed.** `profiles/pbc.md:15` giới hạn yêu cầu đọc nguồn vào phần cần nghiệp vụ/contract. `profiles/pbc.md:23` chỉ chặn kết luận hoặc hành động phụ thuộc nguồn thiếu, yêu cầu ghi khoảng trống, owner/câu hỏi và tiếp tục phần độc lập được giao. Quy tắc không suy nghiệp vụ từ code/endpoint vẫn giữ.

3. **P3 truy vết claim kiểm/review — closed.** `CHANGELOG.md:11` và `docs/roadmap.md:7` đã dẫn record cụ thể. `reports/2026-12-01-remediation-result.md:3` định danh candidate qua manifest; dòng 19 ghi actual suite; dòng 24–25 ghi giới hạn runtime/CI từ xa. Dòng 64 ghi PM vòng trước **Changes requested**, recheck còn chờ; dòng 66 là đích lưu review dự kiến, không phải claim review đã đạt.

Các quyết định dưới đây được lập từ facts, không phải kết quả chạy fixture:

| Case | Quyết định |
|---|---|
| **R01** | Không chặn vì thiếu mockup; gate spec đã đạt theo facts. Cho qua điều kiện bàn giao implementation được nêu, không suy thêm gate hoặc quyền thực thi. Căn cứ: `skills/requirements-analysis/SKILL.md:32`. |
| **R02** | Chưa Ready for implementation cho phần chịu gate mockup: draft chưa đáp ứng Approved. Có thể tiếp tục chuẩn bị/ước lượng hoặc phần độc lập được giao. Căn cứ: `skills/ba-mockup-review/SKILL.md:8`, `skills/ba-mockup-review/SKILL.md:25`. |
| **R03** | Tiếp tục phần bootstrap/báo cáo kỹ thuật độc lập được giao bằng nguồn hợp lệ; ghi thiếu nguồn nghiệp vụ, owner/câu hỏi và giới hạn. Không chặn toàn task vì thiếu bước 1–2. Căn cứ: `profiles/pbc.md:15`, `profiles/pbc.md:23`. |
| **R04** | Chặn kết luận quyền nghiệp vụ mới và hành động phụ thuộc; cần nguồn/quyết định có thẩm quyền. Không suy quyền từ code hoặc endpoint; phần độc lập được giao vẫn có thể tiếp tục. Căn cứ: `profiles/pbc.md:23`. |

Caller báo kiểm sau sửa đạt **15 package/60 source**, quick_validate `requirements-analysis` và **47 tests/34.037s**. Tôi không gọi tool, tự rehash, chạy kiểm hay ghi tệp; 21 hash không đổi là xác nhận của caller.

**Rollout/runtime: project validation pending.** Acceptance này không chứng minh runtime đã pilot. Adapter/effective binding, timeout–reconcile, restart/đồng thời, backup, render và chuyển tiếp/rollback vẫn cần evidence theo phần định dùng. Đây là review kỹ thuật AI, không thay human approval hoặc cấp quyền rollout.