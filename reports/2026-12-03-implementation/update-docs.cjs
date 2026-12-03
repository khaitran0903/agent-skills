const fs=require('fs');
function append(p,s){fs.appendFileSync(p,'\n'+s.trim()+'\n');}
append('docs/governance-adoption.md',`
## Bổ sung phối hợp 0.7.0

Coordinator/Planning lên 2.1.0; package khác giữ version. Contract ngữ nghĩa iterative-collaboration/1 và đầu ra plan-handoff/1 không phải API native hay schema catalog/lock. Luồng gọn, envelope nền và kế hoạch độc lập không phải nhận metadata điều phối mới. Không đổi sync/evidence helper.

| Tổ hợp | Cách tiếp nhận |
| --- | --- |
| Coordinator 2.1 / Planning 2.0 | Giữ WP/source/acceptance cũ; caller quản lý review/coverage nếu được giao; không ép Planning handshake; thiếu evidence không chốt claim đầy đủ |
| Coordinator 2.0 hoặc không có / Planning 2.1 | Dùng task/source/quyết định hiện hành; comment tùy chọn, không cần round/CLI metadata |
| Hai package 2.1 | Chọn luồng theo task; không thêm gate/quorum; trường mới chỉ bắt buộc khi claim phụ thuộc |
| Worker/adapter/artifact cũ | Giữ provenance, mapping phần thực có; thiếu chưa biết, không tự gán contract mới; chỉ chặn claim phụ thuộc |
| Rollback một phần | Phục hồi package+lock; giữ artifact, đánh giá schema/acceptance; không reset history hoặc đổi verdict |

Minor áp cho delta giữ đường cũ hợp lệ; dự án bắt buộc hóa metadata mới phải xét compatibility adapter riêng. Task đang chạy chuyển tiếp theo quyền hiện hành; draft/CR Pending không đổi baseline. Revision thực sự áp dụng dẫn tới impact review phần phụ thuộc.

Pilot tách cấu trúc, fixture contract, hành vi agent và tích hợp thật. Ca theo tác động: luồng gọn/đầy đủ/suy giảm, proposal-only ghi report, approval giả, revision đổi hiệu lực, restart sau khóa/chia sẻ/nhận, thiếu status/cancel, cài riêng/nâng một phần/rollback/ghi dở. Fixture không đóng claim native adapter; chưa kiểm Not Run. [Record 0.7.0](../reports/2026-12-03-collaboration-implementation.md) ghi actual và giới hạn, không chứng nhận rollout ITS/PBC/UND.
`);
append('docs/onboarding-checklist.md',`
## Khi tiếp nhận phối hợp 2.1.0

- [ ] Review hai package theo [ma trận 0.7.0](governance-adoption.md); chọn luồng/coverage/ngân sách theo task, không cố định ba CLI/hai vòng.
- [ ] Tách quyền ghi artifact khỏi quyền sửa target; approval chỉ tại gate task/policy yêu cầu.
- [ ] Chốt contract/mapping cũ, hiệu lực revision, events khóa/chia sẻ/nhận và reconcile; exposure/capability chưa rõ giữ giới hạn.
- [ ] Trước sync: candidate commit, sạch trong skills, catalog.json, tools/skills.py; đích tồn tại, không trùng/thuộc/là tổ tiên checkout nguồn. Lưu baseline đích, một sync mỗi lần, phục hồi package+lock nếu ghi dở.
- [ ] Check theo lớp cấu trúc/fixture/hành vi/tích hợp; pilot nhánh định dùng trước mở rộng. Kiểm kho không thay pilot adapter dự án.
`);
append('profiles/project-template.md',`
## Khi chọn phối hợp nhiều vai trò

Ghi gọn/đầy đủ/suy giảm; coverage theo reviewer → artifact/revision và ngân sách thảo luận riêng counter sửa/retest. Chốt contract hỗ trợ/mapping cũ, revision áp dụng/hiệu lực, quyền ghi artifact khác quyền thay target. Ledger giữ khóa/intent/giao/nhận/exposure và reconcile; thiếu capability không suy độc lập hoặc đã dừng. Các trường này chỉ dùng khi nhiệm vụ liên quan, không tự tạo gate hoặc registry mới.
`);
append('docs/roadmap.md',`
## Bổ sung phối hợp 0.7.0 — 03/12/2026

Coordinator/Planning lên 2.1.0 với protocol/mẫu tự chứa theo task. [Record triển khai](../reports/2026-12-03-collaboration-implementation.md) gắn candidate, review, check và giới hạn; lịch sử 0.6.0 ở trên không thay bằng claim pilot mới. Ma trận mới/cũ tại [adoption](governance-adoption.md).

Cần tiếp tục tại dự án: native ledger/restart/đồng thời/status/cancel, quyền/backup, rollout và hiệu quả dài hạn. Fixture/review CLI không đóng các claim này; chưa tiếp nhận vào ITS/PBC/UND.
`);
append('docs/source-map.md',`
## Bổ sung phối hợp 0.7.0

Nguồn yêu cầu: Owner giao chuẩn hóa phối hợp vai trò theo vòng lặp, sau đó đồng ý triển khai WP01–04. [Đề xuất](../reports/2026-12-03-de-xuat-hieu-chinh-quy-trinh-phoi-hop.md) và [biên bản](../reports/2026-12-03-bien-ban-phoi-hop.md) là hồ sơ thiết kế, không phải snapshot bên thứ ba mới.

Coordinator 2.1.0 sở hữu iterative-collaboration/1: chọn luồng/coverage, khóa/phản biện/disposition, ledger events và hiệu lực revision. Planning 2.1.0 sở hữu plan-handoff/1 và kế hoạch độc lập; không phụ thuộc sibling/docs khi cài riêng. Không đổi QA/QC vì expected/triage/retest hiện có đủ cho delta; không đổi sync/evidence schema, nguồn lịch sử hoặc attribution. Runtime/ngưỡng/quyền/nghiệp vụ ở dự án.
`);
let p='catalog.json',j=JSON.parse(fs.readFileSync(p,'utf8'));j.release='0.7.0';
for(const s of j.skills){if(s.name==='coordinator-intake'){s.version='2.1.0';s.adaptation='Add conditional iterative-collaboration/1: coverage/exposure, locked analysis, cross-review/disposition, revision validity and recovery events. Preserve base envelope, scoped authority and old workers; no fixed runtime or sibling dependency.';}if(s.name==='delivery-planning'){s.version='2.1.0';s.adaptation='Add self-contained plan-handoff/1 templates and optional decision/comment traceability, revision impact review and verification layers. Standalone planning and older handoffs remain valid; no Coordinator handshake or new universal gate.';}}
fs.writeFileSync(p,JSON.stringify(j,null,2)+'\n');
p='README.md';let t=fs.readFileSync(p,'utf8').replace('release-0.6.0-blue','release-0.7.0-blue').replace('Bản `0.6.0` ngày **30/11/2026**','Bản `0.7.0` ngày **03/12/2026**').replace('delivery-planning -> 2.0.0: +2 ~0 -0','delivery-planning -> 2.1.0: +3 ~0 -0').replace('  ADD agents/openai.yaml\r\nui-design-system','  ADD agents/openai.yaml\r\n  ADD references/plan-handoff.md\r\nui-design-system');
t=t.replace('## Dùng cho một dự án','Bản 0.7.0 bổ sung phối hợp có điều kiện và mẫu kế hoạch trong Coordinator/Planning 2.1.0; cài riêng vẫn đủ dùng, không bắt ba CLI/hai vòng. [Record triển khai](reports/2026-12-03-collaboration-implementation.md) ghi actual và giới hạn; runtime/rollout dự án cần evidence riêng.\n\n## Dùng cho một dự án');fs.writeFileSync(p,t);
p='CHANGELOG.md';t=fs.readFileSync(p,'utf8');t=t.replace('# Thay đổi','# Thay đổi\n\n## 0.7.0 — 2026-12-03\n\n- Coordinator/Planning lên 2.1.0: phối hợp có điều kiện, khóa artifact, phản biện theo ID/disposition, coverage/exposure; mẫu kế hoạch tự chứa.\n- Tách quyền ghi artifact khỏi quyền thay target, ngân sách thảo luận khỏi counter sửa/retest; thêm tương thích mới/cũ, hiệu lực revision và events phục hồi. Không mặc định CLI/model, quorum hoặc gate mới.\n- Cập nhật adoption/onboarding/profile; không đổi QA/QC, tools/sync, snapshots hoặc adapter dự án. [Record triển khai/kiểm](reports/2026-12-03-collaboration-implementation.md) ghi actual và giới hạn; không suy pilot kho thành rollout ITS/PBC/UND.');fs.writeFileSync(p,t);
console.log('Updated docs and two package versions; source snapshots/tools unchanged.');
