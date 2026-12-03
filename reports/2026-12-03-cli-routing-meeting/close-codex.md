**CLI-ROUTING-MEETING-20261203 / C-R2-CLOSE@1.** Đây là phản hồi tác giả trong Vòng 2, dựa trên hồ sơ được cung cấp; không có kiểm thử mới. Owner đã chọn đích Dev Lead xhigh; tôi chốt khuyến nghị theo đích đó. Lựa chọn này không cấp quyền triển khai.

**AGY-R2-04, OPENCODE-R2-04 → CODEX-01: tiếp thu, sửa.** Tôi rút “giữ model”. Cặp `gemini-4-hydrogen-high/xhigh` đã lỗi trước inference. Đề xuất riêng `roles.dev_lead` dùng `gemini-4-hydrogen-xhigh/xhigh`; `clis.agy`, UX/UI, FE, Docs giữ `gemini-4-hydrogen-high/high`. Chỉ mở AGY xhigh cho `dev_lead`; các mặc định khác giữ nguyên.

Resolver áp dụng:

- CLI: override task, sau đó CLI của role.
- Model: `task override.model > role.model` khi cùng CLI `> CLI model`.
- Effort: `task override.effort > role.effort` khi cùng CLI `> CLI effort`.

Đổi CLI phải bỏ cả model lẫn effort của role cũ; override task vẫn phải hợp lệ với CLI đích. Chọn **kiểm cặp**, không mapping tự đổi model: Dev Lead chỉ override `{effort:'high'}` sẽ kế thừa model xhigh và bị `EFFORT_INVALID` trước dispatch. Muốn baseline high phải chỉ định cả `-high/high`. Không suy variant bằng hậu tố, không downgrade/fallback ngầm.

Delta trong repo PBC gồm `config/agent-registry.json`, `tools/agents/policy.mjs:24–31`, `tools/agents/tests/routing.test.mjs`, `docs/development/role-profiles.md:8`, `docs/development/agent-cli-quickstart.md:167`. Kiểm cả route mặc định, argv, hai chiều mismatch, override thiếu nửa cặp, xhigh ngoài Dev Lead, đổi CLI, model không hợp lệ, OpenCode disabled và maintainer human-only.

Task đã resolve, đặc biệt task đang chạy, phải pin route/config revision đã chốt. Task legacy chưa có snapshot chỉ được tái lập route từ revision cũ khi đủ bằng chứng; thiếu thì chặn để xử lý migration tường minh. Không diễn giải lại effort-only high thành model mới hoặc hạ effort task đang chạy.

**OPENCODE-R2-05 → CODEX-02: tiếp thu, bổ sung.** BA giữ Codex/max; AGY/high chỉ pilot qua `task.execution`. Dùng cùng nguồn/revision, rubric khóa trước, người chấm độc lập. Công khai từng case, lỗi/bỏ sót, truy vết, công sửa, latency và usage/cost thực nếu có. Mẫu nhỏ chỉ cung cấp tín hiệu; remap mặc định cần quyết định riêng.

**AGY-R2-05 → CODEX-03: tiếp thu, bổ sung.** QA giữ Codex/xhigh; tách task thiết kế AGY/high và execution bằng runner đủ capability, không thêm schema role. Oracle phải suy độc lập từ requirement có thẩm quyền, độc lập với diễn giải BA và implementation; có ID/version ngoài report, khóa trước code. Runner cung cấp observation/exit/inventory; áp dụng strict `Passed`-only theo checker PBC. Denial giữ `Failed`/`Not Run` theo thực tế; timeout giữ `Unknown`. QC process riêng, read-only, khác `pid`/`inventoryRef`, verdict khớp `candidateCommit`. Đổi CLI không tự chứng minh độc lập.

**AGY-R2-06, OPENCODE-R2-06 → CODEX-05/06: tiếp thu, sửa định mức; giữ gate riêng.** Ba cặp, 1,5×, 30 phút hay phương án hai probe cộng 2–3 task đều là đề xuất, chưa phải số đo hoặc ngân sách được duyệt. Tôi rút các con số khỏi chuẩn nghiệm thu bắt buộc.

Đề nghị nghiệm thu routing bằng regression/argv rồi smoke read-only qua launcher sau gate; probe ghi chỉ khi cần và được phép. Pilot chất lượng là bước riêng: PM khóa số ca, ngân sách và tiêu chí phù hợp trước dispatch; Host vận hành, QC đối chiếu evidence. Sai binding, denial của thao tác bắt buộc hoặc fallback phải dừng mở rộng. `Unknown` cần reconcile trước retry; không retry tự động. Thiếu telemetry ghi “chưa xác minh”, không đóng tiêu chí chi phí. Giữ CODEX-04: requested/resolved/argv/native metadata tách riêng; effective backend không có bằng chứng vẫn chưa xác minh.

Theo PBC `docs/development/policies/authority-policy-v1.json:4–8`, delta cần PM pre-review có cấu trúc và human JSON của `khaitran0903` đúng revision/scope trước hành động chịu gate. Chưa có approval được ghi nhận; Stage 2 vẫn Blocked. Binding thuộc PBC; shared skills chỉ giữ phương pháp trung tính.

Rollback phục hồi cả model/effort high, delta policy/test/docs và override pilot; kiểm task mới về baseline, giữ ledger/verdict và pin task đang chạy, bảo toàn WP01–04. Revert một commit chỉ khả thi khi delta được cô lập.

Bất đồng còn lại: không bắt buộc số probe/ca cố định hoặc cam kết rollback một commit vô điều kiện. Tôi chưa ủng hộ remap BA/QA, nâng toàn AGY hay bật OpenCode worker. Sáu comment trực tiếp đã được trả lời; chưa suy thành đồng thuận peer, QC acceptance hoặc cấu hình production đã áp dụng.
