# Onboard dự án và tiếp nhận skill

Dùng profile/quyền thực tế. Checklist không cấm tiếp nhận yêu cầu thiết lập chính hệ thống; bootstrap/phân tích được làm trong scope đã giao, chỉ dispatch có side effect khi đủ readiness.

## 1. Chuẩn bị và bootstrap

- [ ] Xác minh checkout, thay đổi hiện có, nguồn release/commit sẽ nhận; dùng [profile](../profiles/project-template.md) làm mẫu.
- [ ] Chốt loại work item/policy, người duyệt và người thay theo phạm vi, phân biệt human gate với role AI.
- [ ] Chốt document/report root ngoài nơi bị cấm; ledger bền vững, ID/đồng thời và backup.
- [ ] Xác định stack/component/token và render/build mockup nếu dùng UI.
- [ ] Chốt registry/adapter/capability thực tế cho role cần dùng; runtime chưa có không cản phần độc lập.
- [ ] Review [governance và compatibility](governance-adoption.md); chọn đúng package độc lập.

## 2. Kiểm và cài thử

Chạy từ checkout agent-skills sạch tại commit/tag đã review, bằng interpreter Python thực trong môi trường. Project pilot là thư mục đã tồn tại ngoài checkout.

```powershell
# Nếu clone mới: git clone https://github.com/khaitran0903/agent-skills.git agent-skills
# Sau đó Set-Location agent-skills; chọn commit/tag đã review trước các lệnh sau.
$pilotProject = '../project-pilot'
python tools/skills.py list
python tools/skills.py validate
python -m unittest discover -s tests -v
python tools/skills.py sync --project $pilotProject --skill coordinator-intake --skill change-approval
# Review preview trước apply trong phạm vi tiếp nhận được giao:
python tools/skills.py sync --project $pilotProject --skill coordinator-intake --skill change-approval --apply
```

Không cần cài mọi skill: BA/plan/QA/QC theo task; công nghệ theo stack; UI trước hoặc trong thiết kế khi cần; security/release/doc theo scope. Sync không cài launcher, sửa AGENTS/registry hoặc cấp quyền runtime.

## 3. Smoke và pilot phần định dùng

- [ ] Adapter/AGENTS dự án chỉ rõ policy và role; gọi thử task trung tính trước production.
- [ ] Input/output đúng schema, candidate/workdir/quyền và effective CLI/model/runtime có căn cứ.
- [ ] Kiểm đường thiếu approval, Failed/waiver và pending CR/baseline theo tác động.
- [ ] Với điều phối: kiểm timeout/reconcile, restart/ID đồng thời, backup/approver vắng.
- [ ] Với UI: spec/mockup revision, approval và render thực đúng scope.
- [ ] Ghi version/hash, task/candidate/tool, expected/actual/evidence/verdict/giới hạn.

Chưa chạy runtime thì ghi Not Run và chưa mở đường vận hành tương ứng. Pilot là bắt buộc cho policy/adapter mới trước mở rộng phần đó; không suy một pilot skill bản cũ đã chứng minh cả bộ mới.

## 4. Xác nhận tiếp nhận

- [ ] Người có quyền tiếp nhận policy/package, ghi phần còn chặn và owner.
- [ ] Commit package + lock và adapter theo quy trình dự án; không giả hash lock.
- [ ] Task đang chạy có policy/source revision rõ; chuyển tiếp không xóa history/counter.
- [ ] Có rollback package/lock và cách đánh giá lại artifact theo [update workflow](update-workflow.md).
- [ ] Chỉ đưa task thật vào đường đã có readiness/pilot phù hợp.

[Bản đồ nguồn](source-map.md) giữ provenance; [roadmap](roadmap.md) ghi evidence còn thiếu, không là quyền triển khai.

## Khi tiếp nhận phối hợp 2.1.0

- [ ] Review hai package theo [ma trận 0.7.0](governance-adoption.md); chọn luồng/coverage/ngân sách theo task, không cố định ba CLI/hai vòng.
- [ ] Tách quyền ghi artifact khỏi quyền sửa target; approval chỉ tại gate task/policy yêu cầu.
- [ ] Chốt contract/mapping cũ, hiệu lực revision, events khóa/chia sẻ/nhận và reconcile; exposure/capability chưa rõ giữ giới hạn.
- [ ] Trước sync: candidate commit, sạch trong skills, catalog.json, tools/skills.py; đích tồn tại, không trùng/thuộc/là tổ tiên checkout nguồn. Lưu baseline đích, một sync mỗi lần, phục hồi package+lock nếu ghi dở.
- [ ] Check theo lớp cấu trúc/fixture/hành vi/tích hợp; pilot nhánh định dùng trước mở rộng. Kiểm kho không thay pilot adapter dự án.
