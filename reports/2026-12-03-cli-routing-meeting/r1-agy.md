# Đóng góp Vòng 1 — Vai trò A (Dev Lead / Quy trình & Bàn giao)

Tài liệu chuẩn bị kỹ thuật/bàn giao; thẩm quyền phê duyệt thuộc `khaitran0903` (`PBC/docs/development/policies/authority-policy-v1.json`). Phân biệt rõ cấu hình đang triển khai (`deployed`) với đề xuất (`proposed`).

## 1. Bảng phân tuyến (`current -> proposed`)

| Vai trò | Hiện tại (`deployed`) | Đề xuất (`proposed`) | Ghi chú / Ràng buộc |
|---|---|---|---|
| `dev_lead` | `agy` (`gemini-4-hydrogen-high`, `high`) | `agy` (`gemini-4-hydrogen-xhigh`, `xhigh`) | D1: nâng theo vai trò sau sửa `policy.mjs` + duyệt governance |
| `ba` | `codex` (`gpt-6.1-sol`, `max`) | Giữ `codex/max`; pilot hẹp sang `agy` | D2: chưa remap vĩnh viễn; pilot UI spec có đối chứng |
| `qa` | `codex` (`gpt-6.1-sol`, `xhigh`) | Giữ `codex/xhigh`; pilot hẹp design trên `agy` | D3: không bịa schema mới; runner giữ `codex`/CI thật |
| `ux_ui`, `fe`, `docs` | `agy` (`gemini-4-hydrogen-high`, `high`) | Giữ nguyên | D1: không tăng effort AGY toàn cục |
| `pm` | `codex` (`gpt-6.1-sol`, `max`) | Giữ nguyên | D4: giữ `pmPreReview` và điều phối |
| `architect`, `data`, `security` | `codex` (`gpt-6.1-sol`, `xhigh`) | Giữ nguyên | D4: cân nhắc thêm reviewer `agy` `plan` ca trọng yếu |
| `be`, `platform` | `codex` (`gpt-6.1-sol`, `high`) | Giữ nguyên | D4: cần sandbox/lệnh terminal ổn định |
| `qc` | `codex` (`gpt-6.1-sol`, `xhigh`, `readOnly`) | Giữ nguyên + runner độc lập | D4: tách `pid`, `read-only`, `validateInventory` |
| `maintainer` | `humanOnly: true` | Giữ nguyên | Không dispatch CLI |
| `opencode` | `disabledClis` (`CLI_DISABLED`) | Giữ `Disabled` | D6: chỉ phản biện cuộc họp này |

## 2. Khuyến nghị (`AGY-01` đến `AGY-06`)

### AGY-01 — Nâng `dev_lead` lên `xhigh` theo vai trò (D1, D5)
- **Nguồn:** `PBC/config/agent-registry.json:9,14`; `PBC/tools/agents/policy.mjs:28-31,103`; `PBC/tools/agents/tests/routing.test.mjs:16,31,63`; quan sát runtime trước a2.
- **Lý do:** `policy.mjs:28` bỏ qua `item.model`, dòng 31 khóa AGY ở `['high']` nên `resolveRole('dev_lead',{effort:'xhigh'})` ném `EFFORT_INVALID`. Chạy `--model gemini-4-hydrogen-high --effort xhigh` lỗi trước suy luận do xung đột biến thể; cùng họ hiện có `gemini-4-hydrogen-xhigh`.
- **Phương án:** Giữ `clis.agy` (`-high`/`high`); đặt riêng cho `roles.dev_lead` `model: "gemini-4-hydrogen-xhigh"` và `effort: "xhigh"` (sau duyệt `governance`). Sửa `policy.mjs:28` đọc `item.model` khi `cli === item.cli`, mở whitelist dòng 31 kèm kiểm cặp `model`-`effort` fail-fast (cấm tự hạ effort/fallback); đồng bộ `PBC/tools/agents/tests/routing.test.mjs`, `PBC/docs/development/agent-cli-quickstart.md:167`, `PBC/docs/development/role-profiles.md:8`.
- **Nghiệm thu:** `routing.test.mjs` đạt ca dương (`dev_lead` `xhigh`, `ux_ui`/`fe`/`docs` `high`) và ca âm (`-high`+`xhigh` fail-fast); probe launcher thật ghi argv đúng, rỗng `denied_actions`.

### AGY-02 — Pilot `ba` sang AGY có giới hạn, chưa remap vĩnh viễn (D2)
- **Nguồn:** `PBC/config/agent-registry.json:16`; `PBC/docs/development/role-profiles.md:27-29`; `agent-skills/skills/coordinator-intake/references/iterative-collaboration.md:60`.
- **Lý do:** `pm` và `ba` cùng `codex/max`, nhưng chuyển hẳn `ba` sang `agy` lại dồn `ba`, `ux_ui`, `fe`, `dev_lead` về cùng họ `gemini-4-hydrogen`, làm mất phản biện chéo spec–UI trong khi chưa có số đo chất lượng/quota PBC.
- **Phương án:** Giữ `ba` mặc định `codex/max`; chạy pilot ngắn bằng override `--cli agy` cho `ba-mockup-review`/UI spec, giữ rà soát lương/RBAC (`F06`–`F08`, `D7`) đối chiếu chéo `codex`.
- **Nghiệm thu:** Đối chứng cùng baseline giữa `codex/max` và pilot `agy` (lỗi bắt được, độ chuẩn tiếng Việt, độ trễ) được `pm` và `khaitran0903` thẩm định trước khi đổi registry.

### AGY-03 — Tách QA design/oracle và QA runner, không bịa schema mới (D3)
- **Nguồn:** `PBC/AGENTS.md:12`; `PBC/config/agent-registry.json:21`; `PBC/docs/development/role-profiles.md:52`; `PBC/docs/development/agent-cli-quickstart.md:179`.
- **Lý do:** Quyền command của `agy` headless là capability riêng dễ gặp `denied_actions` (`Failed`/`Not Run`); chuyển toàn bộ `qa` sang `agy` vừa có nguy cơ tắc thực thi test vừa trùng họ model với `fe` (`agy`).
- **Phương án:** Không thêm schema role mới vào `PBC/config/agent-registry.json`. Giữ `qa` mặc định `codex/xhigh`; chỉ pilot hẹp `agy` cho viết test/oracle thuần tệp (không command), còn thực thi kiểm thử giữ `codex` hoặc runner CI thật thu `observation/exit/inventory`.
- **Nghiệm thu:** Oracle chốt theo `baselineRevision`/`targetRevision` trước code; runner đạt `check_evidence.py`/`node_evidence.py` strict `Passed`-only; `denied_actions` giữ `Failed`/`Not Run`.

### AGY-04 — Giảm đơn văn hóa cụm `codex`, giữ provenance oracle và `qc` (D4)
- **Nguồn:** `PBC/config/agent-registry.json:13-25`; `PBC/tools/agents/policy.mjs:132-154`; `PBC/docs/development/role-profiles.md:57`; `agent-skills/skills/coordinator-intake/references/iterative-collaboration.md:60`.
- **Lý do:** 9/13 vai trò AI (`pm`, `ba`, `architect`, `data`, `be`, `qa`, `qc`, `security`, `platform`) cùng dùng `codex`/`gpt-6.1-sol`, dễ trùng điểm mù dù `qc` đã tách `pid` và `readOnly`.
- **Phương án:** Giữ `be`/`platform`/`qc` trên `codex` để ổn định sandbox/lệnh; tách provenance oracle khỏi diff code, bổ sung tùy chọn reviewer chéo `agy` (`--mode plan`) cho thay đổi `be`/`security` rủi ro cao trước khi `qc` ra `qc-verdict`.
- **Nghiệm thu:** `validateAcceptance` khớp `candidateCommit`, khác `pid`, đủ `inventoryRef`; không dùng tự kiểm hay đa số AI thay `qc-verdict`.

### AGY-05 — Lộ trình pilot `dev_lead` `xhigh`, ngân sách runtime và rollback (D1, D5)
- **Nguồn:** `PBC/AGENTS.md:26,37,43`; `PBC/config/agent-registry.json:5`; `PBC/docs/development/policies/authority-policy-v1.json:4,6`; `agent-skills/reports/2026-12-03-implementation/candidate-2/agy-status.json`.
- **Lý do:** `agy-status.json` ghi lượt `--effort xhigh` chạy ~152s (`exitCode: 0`) nhưng mới ở mức wrapper; `dev_lead` điều phối nhẹ nên phù hợp `defaultTimeoutMs: 1800000` (tối đa `7200000`) nếu giám sát timeout/lỗi.
- **Phương án:** `pmPreReview` -> duyệt `khaitran0903` (`governance`), chạy 2 probe qua launcher PBC (`plan` và `accept-edits` trong worktree) rồi pilot 3–5 task điều phối thật. Timeout chuyển `Unknown` -> `reconcile`; cấm hạ effort hay fallback CLI.
- **Nghiệm thu:** Probe launcher xác nhận đúng `--model gemini-4-hydrogen-xhigh --effort xhigh`, thời gian/exit/denial trong ngưỡng; sẵn commit rollback.

### AGY-06 — Giữ ranh giới `agent-skills/` vs `PBC/` và khóa `opencode` (D6, D7)
- **Nguồn:** `agent-skills/AGENTS.md:7-8`; `agent-skills/skills/coordinator-intake/references/iterative-collaboration.md:3,52,54`; `PBC/config/agent-registry.json:6`.
- **Lý do:** `agent-skills/` chứa chuẩn chung độc lập CLI/model; WP01-04 mới reviewed chưa commit/deploy sang PBC; `opencode` thuộc `disabledClis`.
- **Phương án:** Đặt toàn bộ binding/whitelist/adapter tại `PBC/`; `agent-skills/` chỉ giữ contract ngữ nghĩa `iterative-collaboration/1`. Không kích hoạt `opencode` trong registry hoặc script PBC.
- **Nghiệm thu:** Diff routing nằm trọn trong `PBC/`; `resolveRole(*, {cli:'opencode'})` ném `CLI_DISABLED`; package `agent-skills` giữ trung tính.

## 3. Lựa chọn, Bất đồng dự kiến, Giới hạn bằng chứng & Rollback

- **Lựa chọn & Bất đồng/Xử lý dự kiến:** Chọn khai báo tường minh `roles.dev_lead.model` + kiểm cặp `model`-`effort` trong `policy.mjs` thay vì tự suy diễn chuỗi `-high -> -xhigh` (tránh lỗi ngầm khi đổi họ model). Nếu Vòng 2 có đề xuất remap ngay `ba`/`qa` sang `agy`, giữ hướng xử lý chặn remap hàng loạt do tăng đồng nhất model chuỗi UI và rủi ro `denied_actions` ở lệnh headless, chỉ chấp nhận pilot hẹp có tiêu chí đo.
- **Giới hạn bằng chứng:** `agy-status.json` và các lượt `agy` trước đây không chứng minh reasoning backend hay thực thi qua launcher PBC (tương tự `limits` tại `agent-skills/reports/2026-12-03-implementation/candidate-2/opencode-native-binding.json`). `routing.test.mjs` chưa đo token/quota (số vai trò cố định ≠ lượng token). Quyền command của `agy` headless và tích hợp WP01-04 vào `PBC/` chưa được kiểm chứng thực tế.
- **Rollback:** Nếu vượt ngưỡng timeout/lỗi hoặc lỗi tương thích launcher, revert 1 commit các file `PBC/config/agent-registry.json`, `PBC/tools/agents/policy.mjs`, `PBC/tools/agents/tests/routing.test.mjs`, `PBC/docs/development/agent-cli-quickstart.md`, `PBC/docs/development/role-profiles.md` (theo duyệt `khaitran0903`); chạy `node --test tools/agents/tests/*.test.mjs`; giữ nguyên lịch sử ledger và verdict đã khóa (`agent-skills/skills/coordinator-intake/references/iterative-collaboration.md:52`).

