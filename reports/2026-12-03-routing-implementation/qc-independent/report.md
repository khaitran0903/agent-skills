**QC độc lập routing Dev Lead xhigh — Passed trong phạm vi unit/static**

Target: `PBC-DEVLEAD-XHIGH-20261203-v1`. Candidate cuối được thực kiểm: `39db46fb1a1136c2db28468c4d01bbeb1a5cd394`, nhánh `codex/worktree/pbc-devlead-xhigh-20261203`, checkout `PBC/worktree/pbc-devlead-xhigh-20261203`. Working tree sạch; hash của 13 tệp liên quan và HEAD không đổi giữa đầu/cuối lượt retest lúc `2026-12-03T14:53:46Z`. Môi trường Node `v26.13.0`, Windows. `git diff --check` trả exit 0.

QC do phiên độc lập với implementation thực hiện, chỉ đọc source; không sửa registry, runner, lease hoặc ledger. Đọc AGENTS và hai skill QC áp dụng trước kiểm; dùng CodeGraph tại repo chính để định vị, sau đó kiểm bytes thực của candidate không có index riêng. Đích báo cáo đã được kiểm realpath ngoài thư mục dữ liệu người dùng bị cấm trước tạo. Tất cả tham chiếu dùng nhãn gốc `PBC/` hoặc `agent-skills/`.

**Expected, actual và bằng chứng**

| Check | Expected và actual đã quan sát | Verdict / loại |
| --- | --- | --- |
| Default Dev Lead | `agy`, `gemini-4-hydrogen-xhigh`, `xhigh`; registry và resolver khớp. | Passed / unit + static |
| Default các role khác | PM/BA Codex max; Architect/Data/QA/QC/Security Codex xhigh; BE/Platform Codex high; FE/UX/UI/Docs AGY high/high. Không thêm role. | Passed / unit |
| Precedence | Task override thắng role; role model/effort thắng CLI default khi cùng CLI. Assertions sentinel trong bộ nhớ được phục hồi sau ca, không ghi source. | Passed / unit |
| Đổi CLI | Dev Lead sang Codex nhận default Codex; các role Codex sang AGY nhận high/high, không mang model/effort role của CLI cũ. | Passed / unit |
| Mismatch | Chỉ override một nửa high/xhigh hoặc tạo cặp lệch bị `EFFORT_INVALID`; cặp high/high explicit vẫn hợp lệ. Admission gọi resolver trước reserve/spawn. | Passed / unit + static |
| Pair xhigh riêng Dev Lead | Tất cả role worker khác bị từ chối AGY xhigh/xhigh. | Passed / unit |
| BA/QA pilot | Mặc định Codex giữ nguyên; task có override AGY high/high có thể resolve, không đổi registry hay tạo role/schema oracle mới. Đây là kiểm routing, không chứng minh chất lượng oracle/pilot. | Passed / unit + static |
| Renderer | Argv chứa model/effort đã resolve, plan hoặc accept-edits theo mode và timeout đúng budget. Binding lưu sẵn sai cặp cũng bị từ chối trước dựng command. | Passed / unit |
| Binding cũ | Binding Dev Lead high/high lưu sẵn vẫn render high/high, không bị resolve lại thành xhigh; object record không đổi. `reconcileTask`/`reconcileRecord` đọc/persist record, không gọi resolver lại. | Passed / unit + static; không chạy reconcile thật |
| Type/prototype guard | Non-string model, execution sai kiểu và các role kế thừa `constructor`/`toString`/`__proto__` trả policy error; model có ký tự dựng lệnh bị từ chối. | Passed / unit |
| OpenCode / human-only / QC mode | OpenCode giữ disabled, maintainer không dispatch; QC vẫn read-only. | Passed / unit + routing suite |
| Tài liệu và assertion governance | Bảng current routing tách Dev Lead xhigh khỏi AGY high; kế hoạch RBAC current được đồng bộ, dòng history được giữ. Diff governance chỉ cập nhật expected model cho Dev Lead, giữ các assertions còn lại. | Passed / static delta review |

Chạy lại `node --test tools/agents/tests/routing.test.mjs`: **16 passed, 0 failed, 0 skipped, exit 0**. Không đọc source/expected của routing suite do implementation viết; chỉ chạy suite và ghi observation thực. Bộ độc lập do QC viết từ yêu cầu được giao: **13 passed, 0 failed, 0 skipped, exit 0**, gồm 11 ca ban đầu và 2 ca guard bổ sung khi có delta cuối. Source bộ QC và controller nằm tại `agent-skills/reports/2026-12-03-routing-implementation/qc-independent/independent-routing.test.mjs` và `agent-skills/reports/2026-12-03-routing-implementation/qc-independent/run-independent-qc.mjs`.

Negative control dùng cùng Node test entrypoint/controller: chỉ đổi expected model của QC-01 sang high trong bộ nhớ harness, không sửa candidate. Assertion in rõ actual xhigh so với expected high, 1 failed, native exit 1. Bỏ biến injection rồi chạy lại toàn bộ được 13/13 và exit 0. Controller chỉ trả Passed khi negative control fail đúng, hai suite đều pass và candidate hash/HEAD ổn định. Điều này kiểm đường báo lỗi của bộ QC, không chứng minh mọi assertion của bộ implementation là đầy đủ.

**Finding và retest**

- `QC-DOC-01`, Low, phát hiện trên candidate-1: `PBC/docs/development/agent-orchestration.md:78` còn gộp Dev Lead với AGY high/high, trái registry/quickstart mới. Nguyên nhân đã xác minh: bảng routing chưa đồng bộ với thay đổi role. Owner implementation đồng bộ bảng; QC kiểm lại dòng 78–79 trên `c54a5fee85d33983643dac88555850cb1f19a032` và final candidate. **Closed**: Dev Lead xhigh/xhigh, các role AGY khác high/high.
- `QC-DOC-02`, Low: quickstart dòng 173 nói argv nằm trong record; source `PBC/tools/agents/cli.mjs:120` lưu command trong `run.cmd`, record chứa binding/policyHash. Owner sửa mô tả. QC kiểm delta và dòng 173 final: binding/policyHash trong record, command trong `run.cmd`. **Closed**.
- Không phát hiện finding còn mở trong phạm vi routing/unit/static đã giao. Không có căn cứ yêu cầu thêm hành động phòng ngừa ngoài đồng bộ tài liệu/regression đã thực hiện.

Giữ lịch sử: candidate-1 ban đầu có HEAD `213933f2cd7022e64943e47e676a1838c08e7267` cùng diff chưa commit; 6/6 hash khớp manifest nguồn `agent-skills/reports/2026-12-03-routing-implementation/candidate-1.json`, routing 15/15, bộ QC 11/11. Retest tài liệu intermediate trên `c54a5fee85d33983643dac88555850cb1f19a032`; sau delta guard và wording, đã thực chạy lại hai suite trên final SHA, không đổi nhãn evidence cũ thành kết quả mới.

**Identity và evidence**

- `agent-skills/reports/2026-12-03-routing-implementation/qc-independent/snapshot-start.json`: hash/HEAD candidate-1.
- `agent-skills/reports/2026-12-03-routing-implementation/qc-independent/snapshot-retest.json`: intermediate revision, phân biệt bytes giữ nguyên và delta.
- `agent-skills/reports/2026-12-03-routing-implementation/qc-independent/snapshot-final-before.json` và `agent-skills/reports/2026-12-03-routing-implementation/qc-independent/snapshot-final-after.json`: final SHA, status, hash đủ 13 tệp source/tài liệu liên quan.
- `agent-skills/reports/2026-12-03-routing-implementation/qc-independent/routing-suite-observation.json`, `agent-skills/reports/2026-12-03-routing-implementation/qc-independent/independent-suite-observation.json`, `agent-skills/reports/2026-12-03-routing-implementation/qc-independent/negative-control-observation.json`: command, cwd, thời gian, stdout/stderr, native exit thực.
- `agent-skills/reports/2026-12-03-routing-implementation/qc-independent/final-test-summary.json`: aggregate từ process quan sát và kiểm candidate ổn định. Các observation candidate-1 được giữ riêng với tiền tố `candidate-1-`.

Hash cuối trọng yếu: `PBC/config/agent-registry.json` = `bd1b0db10def9c3543d0bd69f5d0db441dfd5ff97e30487b8ef5a0867cca3b69`; `PBC/tools/agents/policy.mjs` = `c8baaedce4103875208a282782ed74cd57e7f2ef28258e213368f8393f03db1f`; `PBC/tools/agents/tests/routing.test.mjs` = `12fe2ea34064eb7647b1c5e55bc84fb68cc62efad74f7a58c08c1b45e3825de6`.

**Giới hạn và bước tiếp theo**

Verification unit/static: **Passed**. Provider smoke, backend reasoning thực tế, quota/chất lượng tăng, lệnh terminal của worker, write capability và reconcile ledger thật: **Not Run bởi phiên QC này**; không có claim tương ứng từ bộ kiểm này. Toàn bộ governance/full suite không được QC chạy lại; chỉ review đúng delta assertion được giao. Không đọc báo cáo reviewer khác và không dùng lời báo smoke/full suite của Host để đổi các mục này thành Passed.

Human acceptance: **Pending**; release không thuộc quyết định QC. Host tiếp tục đối chiếu smoke/full suite và bằng chứng riêng trên đúng final SHA theo task đã giao. Nếu source đổi sau snapshot final, verdict này chỉ gắn với hash đã thực kiểm; owner gửi delta và yêu cầu retest trước tái dùng cho candidate khác. QC không ghi trạng thái acceptance/release hoặc sửa record của launcher.

Publication: stack references in the two negative-control observations were normalized to forward-slash `agent-skills/` labels without rerunning source or changing test outcomes. SHA before/after this publication normalization is recorded in `agent-skills/reports/2026-12-03-routing-implementation/qc-independent/publication-redaction-note.json`.
