TASK ROUTING-IMPLEMENT-20261203 PM pre-review before implementation. Human user approved after completed three-CLI meeting: Anh đồng ý! Em chủ trì triển khai xong, merge local + orgin nhánh main nha. They then said tiếp tục đi em. This authorizes scoped implementation and merge/push main; do not ask for repeat approval. Scope PBC Dev Lead same-family model xhigh+effort xhigh only; preserve other defaults, BA/QA pilot-only, OpenCode disabled, no app/business changes, no permissions widening. Preserve unrelated untracked PBC files and existing shared-skills WP01-04.
You are PM reviewer. Review the approved concrete proposal below against authority/scope, dependencies, acceptance and rollback. No tools/writes/delegation. Return concise JSON with role pm, decision Approved or Changes requested, targetRevision PBC-DEVLEAD-XHIGH-20261203-v1, scope, source human authorization (do not fabricate signature), rationale, requiredChecks, limits. This is AI PM review, not human signature.
# Họp thay đổi CLI và nâng Dev Lead lên Extra high

Task: `CLI-ROUTING-MEETING-20261203`. Ngày 03/12/2026, Asia/Bangkok. Chủ trì: Coordinator của phiên hiện tại. **Đã hoàn tất hai vòng và phản hồi tác giả: 3 CLI, 18 nhóm phản biện được trả lời.** Kiến nghị chốt là Dev Lead AGY `gemini-4-hydrogen-xhigh/xhigh` riêng role; BA/QA chỉ pilot trước, các default khác giữ nguyên. Đây là kết luận đề xuất kỹ thuật, chưa ghi vào registry/launcher PBC.

## Phạm vi và yêu cầu

Owner yêu cầu chủ trì cuộc họp về routing CLI theo vai trò và nâng Dev Lead từ high lên Extra high (`xhigh`). Phiên này thực hiện phân tích độc lập, phản biện chéo, phản hồi tác giả và tạo kế hoạch có thể triển khai/review. Quyền họp và dùng xhigh cho người tham gia không tự biến mọi phương án remap thành cấu hình đã được áp dụng.

Workspace nguồn có hai repo, định danh trong báo cáo bằng `PBC/` và `agent-skills/`; không dùng đường dẫn máy. PBC sở hữu registry/policy/launcher, `agent-skills` sở hữu phương pháp chung. Không đổi source PBC, không chạm bộ thay đổi WP01–04 hoặc commit/push trong nhiệm vụ họp.

## Hiện trạng và phát hiện thực tế trước phản biện

1. `PBC/config/agent-registry.json`: Dev Lead, FE, UX/UI, Docs dùng AGY với mặc định model `gemini-4-hydrogen-high`, effort high. BA dùng Codex/max; QA/QC dùng Codex/xhigh, QC read-only. OpenCode bị disable trong registry PBC, chỉ tham gia như reviewer kỹ thuật bên ngoài cuộc họp được Owner giao.
2. `PBC/tools/agents/policy.mjs:31` chỉ cho các CLI ngoài Codex dùng high. Probe gọi `resolveRole` thật xác nhận Dev Lead override xhigh bị `EFFORT_INVALID`, kể cả truyền model variant xhigh phù hợp. Probe không dispatch launcher hoặc thay registry.
3. `PBC/tools/agents/policy.mjs:28` chỉ chọn model từ override task hoặc CLI default; chưa đọc model ở role. Vì vậy thêm `roles.dev_lead.effort=xhigh` đơn lẻ không đủ cho variant riêng role.
4. Lượt AGY đầu thực sự từ chối `--model gemini-4-hydrogen-high --effort xhigh` trước inference, exit 1, num_turns 0. Đây là **xung đột model variant–effort**, khác lỗi whitelist PBC.
5. `agy models` công bố `gemini-4-hydrogen-xhigh` cùng họ. Caller dùng variant này cộng `--effort xhigh` cho Dev Lead tham gia cuộc họp; giữ record lỗi trước đó, không âm thầm hạ effort hoặc chuyển họ model.

Evidence: [baseline nguồn](2026-12-03-cli-routing-meeting/baseline.json), [runtime observations](2026-12-03-cli-routing-meeting/runtime-observations.json), [probe routing hiện hành](2026-12-03-cli-routing-meeting/current-routing-probe.json). Nguồn/readiness có hash riêng; metadata/cờ yêu cầu không tự chứng minh tham số reasoning ở provider cuối.

## Phương án dự thảo để phản biện

| Vai trò/loại việc | Hiện hành | Hướng đề xuất |
| --- | --- | --- |
| Dev Lead | AGY / Hydrogen-high / high | Cặp Hydrogen-xhigh + xhigh riêng role; mặc định AGY cho role khác giữ high |
| BA | Codex/max | Pilot AGY/high theo task, giữ default trong khi chưa đủ evidence chất lượng |
| QA thiết kế/oracle | Codex/xhigh | Pilot AGY/high theo task; oracle lấy nguồn độc lập, không chép output BA/implementation |
| QA automation/execution | Codex/xhigh | Dùng binding đã chứng minh capability, runner riêng theo task; không nhận schema role mới đã tồn tại |
| PM, QC | Codex/max; Codex/xhigh | Giữ; PM không thay approval Owner, QC process riêng/read-only trên exact candidate |
| BE/platform; architect/data/security | Codex/high; Codex/xhigh | Giữ trong lúc chưa có pilot đủ bằng chứng để đổi |
| FE/UX/UI/Docs | AGY/high | Giữ defaults; không nâng toàn CLI vì Dev Lead cần xhigh |
| OpenCode | Disabled ở PBC | Giữ disabled; external meeting reviewer không phải kích hoạt worker sản xuất |

Mục tiêu Dev Lead Extra high do Owner trực tiếp chọn, không cần hỏi chọn lại mục tiêu này. Khả năng thực thi đúng binding qua launcher và chất lượng/hiệu quả là những claim khác nhau cần evidence; không nhận registry đã thay đổi từ việc có cuộc họp.

## Thiết kế triển khai cụ thể được đề nghị

### Cặp model–effort riêng Dev Lead

Giữ `clis.agy.model = gemini-4-hydrogen-high`, `clis.agy.effort = high`. Thêm riêng trong `roles.dev_lead`:

```json
{
  "model": "gemini-4-hydrogen-xhigh",
  "effort": "xhigh"
}
```

Đây là fragment **đề xuất**, không phải registry đã ghi. Giữ nguyên CLI, skills và quyền của role. Sửa resolver model cùng quy tắc effort đang có:

```js
const model = override.model
  ?? (cli === item.cli ? item.model : undefined)
  ?? base.model;
const effort = override.effort
  ?? (cli === item.cli ? item.effort : undefined)
  ?? base.effort;
```

Không tự thay chuỗi hậu tố hoặc đoán variant từ effort. Với delta này, capability đã xét là AGY `gemini-4-hydrogen-high/high` và `gemini-4-hydrogen-xhigh/xhigh` riêng Dev Lead; không mở mọi effort cho toàn CLI hoặc mọi model. Quyền override từ chỉ định task/Owner giữ theo policy; cấu hình chưa được hỗ trợ phải fail trước dispatch, không tự fallback/hạ effort.

Khi đổi CLI tường minh, không mang model/effort role thuộc CLI cũ sang CLI mới. Sau khi Dev Lead mặc định xhigh, override chỉ `{effort: high}` sẽ xung đột với model xhigh đang kế thừa; đề xuất **fail-fast** và yêu cầu cặp high/high tường minh. Đây là điều chỉnh cần migration: task/attempt đã đóng gói phải giữ binding/argv/revision đã giao, không resolve lại theo default mới giữa chừng. Task cũ cần chuyển tiếp phải được rà cặp cụ thể, không silently reinterpret.

Giữ nguyên sandbox Codex và ranh giới scope/authority; nâng reasoning không mở quyền command, write, dispatch, accept hoặc release. AGY `plan` không đồng nghĩa sandbox read-only được audit; nếu task đòi cách ly mạnh phải dùng runner/capability đã chứng minh và kiểm side effect. Không thay cờ quyền để làm probe pass.

### Tệp dự kiến thay ở PBC

| Tệp (gốc PBC) | Delta cần chuẩn bị | Acceptance |
| --- | --- | --- |
| `config/agent-registry.json` | Model/effort riêng `dev_lead`, giữ defaults và roles khác | Dev Lead đúng cặp xhigh; FE/UX/Docs high; BA/QA chưa remap |
| `tools/agents/policy.mjs` | Đọc role model khi cùng CLI; whitelist/capability kiểm cặp theo scope đã chọn | Precedence đúng, mismatch/unsupported fail trước spawn; chuyển CLI bỏ binding cũ |
| `tools/agents/tests/routing.test.mjs` | Default/override/pair/disabled CLI/mode/argv và regression | Expected được viết từ yêu cầu, không lấy resolver tính lại oracle |
| `docs/development/agent-cli-quickstart.md` | Thay recipe hardcode effort bằng binding resolved, probe và migration | Hướng dẫn đúng cặp, budget, denial, failure/reconcile; không suy backend từ flag |
| `docs/development/role-profiles.md` | Cập nhật Dev Lead variant; giữ trách nhiệm và human gate | Không thêm quyền hoặc biến AI Lead thành approver con người |

Kiểm các schema/loader/validator liên quan khi triển khai để bảo đảm trường model role không bị bỏ/loại; đừng chỉ sửa JSON và nhận thành công. Patch thực tế phải được review trên candidate SHA và diff, không đổi bộ `agent-skills` WP01–04 đang chờ commit.

## Pilot và quyết định theo từng giai đoạn

| Giai đoạn | Đầu việc | Điều kiện kết luận |
| --- | --- | --- |
| M1 — Delta routing | Chuẩn bị năm tệp trên, regression và argv, PM pre-review đúng scope | Cặp/precedence/guard đạt; không kết luận đã chạy native/backend |
| M2 — Smoke Dev Lead | Sau quyền/gate áp dụng, một task trung tính read-only qua launcher PBC, đúng model/effort và candidate; observer riêng | File fixture có mã không nằm trong prompt được đọc thật, report đúng scope, argv/runtime metadata/denial/exit thu đủ; thiếu metadata backend ghi chưa xác minh |
| M3 — Capability thực thi nếu cần | Probe riêng command/build/test/write trong môi trường task được phép, không dùng code ứng dụng đang Blocked | Mỗi capability có lệnh, exit/assertion/artifact thật; đọc/ghi file không đóng terminal/build/DB; không đòi mode ghi chỉ để nghiệm thu role phân tích |
| M4 — Pilot chất lượng | BA/QA design AGY/high qua `task.execution` hiện có; Dev Lead high/xhigh đối chứng trên case thích hợp | Rubric có nguồn, người chấm khác tác giả, artifact đúng revision; phân biệt chất lượng, chi phí, latency và giới hạn mẫu |
| M5 — Tiếp nhận mặc định | Đánh giá pilot và quyết định scope mở rộng | Không remap BA/QA hàng loạt theo số role hoặc một task 429; rollback sẵn và giữ history |

BA hiện giữ Codex/max. QA giữ Codex/xhigh; phân chia thiết kế/oracle và execution là **task khác nhau**, không dựng `qa_design`/`qa_runner` như schema đã có. QA suy expected từ nguồn có thẩm quyền độc lập với diễn giải BA và output implementation, có ID/version ngoài report; khóa trước khi xem kết quả implementation khi cần kiểm độc lập. QA có thể bổ sung coverage từ contract mới được duyệt; không ép luôn phải có QA trước mọi dòng code đã tồn tại.

Chưa pilot đồng thời BA và QA trên cùng chuỗi feature bằng cùng AGY mà không có kiểm chéo/provenance đáp ứng policy. Tên CLI khác không tự chứng minh độc lập model/provider; PM/QC không tự accept phần mình tạo. Runner thu observations và QC process riêng/read-only kiểm exact candidate; strict evidence helper không bị nới schema hoặc đổi expected để hợp thức hóa lỗi.

Rubric đề nghị: độ đúng/truy vết, phát hiện mâu thuẫn và lỗi đã cài trong fixture trung tính, không thêm quyết định nghiệp vụ, coverage acceptance, công sức sửa, thời lượng và usage/cost thật nếu có. Người chịu trách nhiệm chất lượng xác lập tiêu chí trước dispatch; Host vận hành và thu evidence, không tự thay Owner chốt acceptance. Số case, ngân sách tổng và mức chênh chi phí cần chọn theo task/policy trước pilot; các số 3–5 task, 3 cặp hay 1,5 lần xuất hiện trong thảo luận là đề nghị chưa được đo/duyệt, không thành chuẩn chung.

Routing mismatch, denial, mất cách ly hoặc timeout dừng mở rộng phần bị ảnh hưởng. Timeout giữ Unknown và reconcile trước attempt mới. Telemetry không có thì kết luận chi phí/effort backend chưa xác minh; không biến thiếu telemetry thành số 0 hoặc lợi ích tiết kiệm đã chứng minh.

## Rollback và quyền quyết định

Rollback chỉ delta được review: đưa Dev Lead về cặp Hydrogen-high/high, phục hồi resolver/pair-policy/test/docs liên quan, gỡ override pilot khi hợp lệ; giữ mọi ledger/verdict/attempt, không ghi đè thay đổi khác. Không hạ effort của task đang chạy hoặc phát lại task chưa reconcile. Kiểm lại task mới/high và các role không đổi sau rollback. Revert commit riêng có thể dùng khi thực sự đã có commit độc lập; cuộc họp hiện chưa tạo commit đó.

`PBC/docs/development/policies/authority-policy-v1.json` yêu cầu PM rà trước có cấu trúc và approval đúng revision cho delta governance/delivery chịu gate. Mục tiêu xhigh của Owner đã rõ; việc này không tự tạo hồ sơ JSON/PM pre-review còn thiếu hoặc cấp quyền đổi mọi binding. Phiên họp hoàn thành proposal và evidence trước khi trình bước thực thi. Code ứng dụng Giai đoạn 2 vẫn Blocked theo nguồn hiện hành; OpenCode tiếp tục disabled worker. Không dùng gate sản xuất để chặn giao chính bản báo cáo được yêu cầu.

## Ma trận phản biện và disposition

Nguồn nguyên văn: [AGY V1](2026-12-03-cli-routing-meeting/r1-agy.md), [OpenCode V1](2026-12-03-cli-routing-meeting/r1-opencode.md), [Codex V1](2026-12-03-cli-routing-meeting/r1-codex.md); [AGY V2](2026-12-03-cli-routing-meeting/r2-agy.md), [OpenCode V2](2026-12-03-cli-routing-meeting/r2-opencode.md), [Codex V2](2026-12-03-cli-routing-meeting/r2-codex.md).

Ma trận task chọn đầy đủ sáu cạnh có hướng A→B, A→C, B→A, B→C, C→A, C→B. Mỗi cạnh có ba nhóm comment trỏ recommendation ID; tổng **18 nhóm phản biện**. Các bài V1/V2 khóa hash trước bàn giao; V1 AGY a2 có thêm observation lỗi variant, được công khai và đưa cho B/C ở V2. Shared snapshot/caller/provider chưa audit không được nhận là độc lập hoàn toàn.

| Comment | Recommendation đích | Disposition của Coordinator cho bản kiến nghị |
| --- | --- | --- |
| AGY-R2-01 | OPENCODE-01 | Tiếp thu: bỏ giữ model high khi nâng effort, kiểm cả cặp và role model precedence |
| AGY-R2-02 | OPENCODE-02 | Tiếp thu có điều chỉnh: oracle độc lập cả BA/implementation; reviewer khác CLI là lựa chọn, không tự bảo đảm độc lập |
| AGY-R2-03 | OPENCODE-05 | Tiếp thu tách PM chất lượng/Host vận hành; không chọn số probe/ca cố định thành chuẩn |
| AGY-R2-04 | CODEX-01 | Tiếp thu: sửa variant, resolver model và tài liệu, rollback đủ cặp |
| AGY-R2-05 | CODEX-03 | Tiếp thu provenance/strict evidence; chỉ áp checker đúng scope/schema, không coi thiếu command phủ định thiết kế |
| AGY-R2-06 | CODEX-05 | Tiếp thu bỏ ngưỡng chi phí thiếu số đo; ngân sách cụ thể chốt trước từng pilot |
| OPENCODE-R2-01 | AGY-01 | Tiếp thu: task override > role khi cùng CLI > CLI default; mismatch fail trước spawn |
| OPENCODE-R2-02 | AGY-03/04 | Tiếp thu: giữ oracle có nguồn độc lập BA, runner/evidence riêng; không dựng schema QA mới |
| OPENCODE-R2-03 | AGY-05 | Tiếp thu: bỏ suy luận từ thời gian task cũ và không bắt hai mode/3–5 task cho riêng sửa routing |
| OPENCODE-R2-04 | CODEX-01 | Tiếp thu: cặp Hydrogen-xhigh/xhigh; hội nghị không chứng minh PBC launcher đã sửa |
| OPENCODE-R2-05 | CODEX-02 | Tiếp thu: BA giữ default, pilot có rubric/candidate và công khai giới hạn mẫu |
| OPENCODE-R2-06 | CODEX-05/06 | Tiếp thu: số mẫu/tỷ lệ chi phí là đề xuất, gate và nghiệm thu tách biệt |
| CODEX-R2-01 | OPENCODE-01 | Tiếp thu: rút override effort high đơn lẻ, yêu cầu cặp high/high tường minh |
| CODEX-R2-02 | AGY-01 | Tiếp thu: đổi CLI bỏ model/effort role cũ; giữ model validation và OpenCode disabled |
| CODEX-R2-03 | OPENCODE-02/03 | Tiếp thu: QA design khác execution; expected không chỉ sao BA; task schema hiện có |
| CODEX-R2-04 | AGY-02/04 | Tiếp thu: số vai trò không đo quota/tương quan lỗi; pilot nhỏ không chứng minh ưu thế tổng quát |
| CODEX-R2-05 | AGY-05 | Tiếp thu: smoke read-only trước, ghi khi cần/được phép; rollback chỉ delta cô lập, không hạ task đang chạy |
| CODEX-R2-06 | OPENCODE-05/06 | Tiếp thu: routing/quality/rollout riêng; không remap sản xuất hoặc code ứng dụng từ quyền họp |

Tác giả trả lời theo ID trong [AGY đóng comment](2026-12-03-cli-routing-meeting/close-agy.md), [OpenCode đóng comment](2026-12-03-cli-routing-meeting/close-opencode.md), [Codex đóng comment](2026-12-03-cli-routing-meeting/close-codex.md). Những phản hồi này là lập trường kỹ thuật AI sau phản biện, không thay phê duyệt của Owner và không phải re-review bytes cuối báo cáo do Coordinator biên tập.

## Việc có thể giao tiếp sau cuộc họp

| ID | Việc | Owner/reviewer đề xuất | Kết quả kiểm cần có |
| --- | --- | --- | --- |
| CLI01 | Chuẩn bị delta Dev Lead role model/effort, resolver/pair guard và docs | Maintainer tooling / OpenCode kỹ thuật + AGY quy trình | Diff năm tệp được định danh; không đổi AGY default/BA/QA/QC/quyền |
| CLI02 | Viết/rà oracle regression + ca migration task cũ | QA / QC riêng | Default/explicit override, CLI change, hai chiều mismatch, disabled CLI/human-only; task đang chạy giữ binding cũ |
| CLI03 | PM pre-review và hồ sơ quyết định đúng scope/revision cho đường áp dụng | PM / Owner theo authority policy | Nguồn xác nhận thực; không tự ghi Approved thay con người; chỉ chặn action chịu gate |
| CLI04 | Probe launcher PBC trên candidate được giao | Host/runner / QC read-only | Requested→resolved→argv→native metadata, fixture thật, denied actions/exit/observation; lỗi/Unknown reconcile |
| CLI05 | Pilot BA/QA design và đo Dev Lead xhigh so với baseline khi cần | BA/QA/Dev Lead / reviewer ngoài tác giả | Rubric/source/candidate trước chạy; quality/time/usage và giới hạn; không remap khi chỉ có exit 0 |
| CLI06 | Tiếp nhận hoặc rollback có phạm vi | Maintainer/Host / QC + Owner theo quyền | Task mới theo binding đã chọn; lịch sử và task đang chạy giữ nguyên; quyết định rõ mở rộng nào |

Các vai trò trên là đề xuất thực thi, chưa khẳng định đã nhận/hoàn tất công việc. Cuộc họp đã làm proposal cụ thể để review; những việc sửa source, native pilot và nhận mặc định vẫn cần giao trong scope PBC phù hợp.

## Đóng phiên và các điểm còn mở

Ba lượt trả lời tác giả đã được thu: mỗi tác giả trả lời sáu nhóm comment hướng tới bài mình, có nhóm gộp ID. OpenCode/Codex rút phần “giữ model hiện tại” và override effort high đơn lẻ; cả ba chọn kiểm cặp tường minh thay vì mapping tự đổi variant. AGY rút số probe/task cứng và suy luận hiệu quả từ thời gian task cũ. Codex rút ngưỡng chi phí 1,5 lần; OpenCode rút ba cặp và timeout cố định khỏi tiêu chí nghiệm thu chung. Không còn bất đồng về các quyết định thiết kế chính sau tổng hợp.

Coordinator giữ một giới hạn đối với câu “rollback một commit” còn xuất hiện trong bài AGY: chỉ thực hiện khi delta được cô lập trong commit riêng, có snapshot trước/sau và không đụng việc khác. Nếu chưa có commit hoặc bị trộn thay đổi, phục hồi theo delta có căn cứ; không hứa revert một commit luôn đủ. Đề xuất không thêm ngưỡng ngân sách mới hoặc quyền thao tác từ nhận định này.

Phần chưa chốt là task/candidate thực thi, rubric/ngân sách pilot cụ thể và quyết định nhận mặc định BA/QA nếu pilot đạt. Mục tiêu Dev Lead xhigh đã được Owner chọn, không đặt lại như câu hỏi lựa chọn. Việc sử dụng xhigh trong cuộc họp có output thành công ở cả ba vòng trên variant cùng họ; **chưa chứng minh route production, capability terminal/build/DB hay hiệu quả backend tốt hơn**.

### Actual của cuộc họp

- **V1:** ba bài phân tích riêng, khóa trước chia sẻ. AGY a1 lỗi trước inference; a2 nhận thêm observation variant-conflict nhưng không bài peer. Thay đổi đầu vào được công khai và truyền cho B/C ở V2.
- **V2:** sáu cạnh phản biện có hướng, 18 nhóm comment. Không chọn đa số làm bằng chứng đúng; quan sát lỗi thật làm hai tác giả sửa recommendation cũ.
- **Đóng V2:** ba tác giả trả lời đủ ID hướng vào mình, không mở vòng tranh luận rộng mới. Các bài nguyên văn giữ riêng; đề xuất cuối do Coordinator biên tập, chưa được ba bên review lại từng byte.
- **Execution:** 9 attempt thảo luận thành công; một attempt AGY đầu lỗi xung đột model/effort, không tính thành review. Không dispatch qua PBC launcher, không đổi source/config PBC hoặc global credential.
- **Verification:** [record kiểm nguồn/lock/link](2026-12-03-cli-routing-meeting/verification.json) và [inventory cuối](2026-12-03-cli-routing-meeting/artifact-inventory.json) định danh hồ sơ; kiểm bytes không thay human acceptance hoặc pilot runtime.
- **Acceptance/release:** chưa ghi nhận acceptance triển khai hoặc release; không commit/push. Source/package WP01–04 và evidence họp trước được giữ nguyên.

Họp đã tạo ra thay đổi có giá trị cụ thể: từ đề xuất “mở effort xhigh” sang **cặp variant/effort riêng role + resolver model precedence + kiểm cặp/migration + pilot theo capability**. Không dùng một lần native SUCCESS, số vai trò hay đồng thuận AI làm bằng chứng tiết kiệm quota hoặc chất lượng tăng.
