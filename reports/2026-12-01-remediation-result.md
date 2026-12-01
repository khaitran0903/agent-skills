# Kết quả triển khai remediation governance

Bắt đầu ngày 30/11/2026; cập nhật ngày 01/12/2026, Asia/Bangkok. Thực hiện theo [hướng dẫn](2026-11-30-ruflo-remediation-guide.md). Candidate nguồn được định danh trong [manifest cuối](2026-12-01-remediation-candidate-final.json), gồm 25 tệp thay đổi so với HEAD và các package/docs mới. Không commit, push, cài vào ITS/PBC/UND hoặc phát hành.

## Thay đổi đã thực hiện

- Chuẩn hóa frontmatter và bỏ reference bắt buộc vượt package; Coordinator có reference policy/interface riêng, mockup có manifest/checklist riêng, QC giữ reference retest.
- Cấp duyệt cụ thể theo policy dự án; đủ approval trước side effect chịu gate. Phân biệt Ready ước lượng/triển khai và execution/verification/acceptance/release.
- Spec/mockup/approval gắn revision và candidate. CR chỉ bao phủ scope đã duyệt; Pending CR không tự vô hiệu baseline. Waiver giữ Failed và cần người nhận rủi ro đúng quyền.
- Triage tiếp nhận quan sát chưa đủ hồ sơ fix; counter theo root issue qua đổi CR/restart; trigger/quorum và giới hạn theo một policy dự án.
- Bổ sung contract input/output, effective binding, ledger, Unknown/reconcile/retry, backup và dữ liệu/quyền. Đây là contract, không phải launcher/runtime mới.
- Sửa profile, onboarding, migration/compatibility, rollback, pilot claims, CI metadata, encoding tests. Bảy package lên 2.0.0 trong release candidate 0.6.0; không gán lại version cũ cho bytes mới.

## Kiểm chứng

| Kiểm | Kết quả |
| --- | --- |
| Repository validator | Passed: 15 portable packages, 60 source files, links/hash |
| Unit/integration suite | Passed sau sửa PM: 47 tests, 34.037 giây; lượt trước 47 tests, 41.846 giây |
| Cài package độc lập | Passed: đủ 15 package, không có sibling/docs/profile trong project thử |
| Skill Creator quick_validate | Passed: cả 7 package sửa; dependency YAML chỉ cài local cho lượt kiểm |
| Release metadata | Passed: README/catalog/CHANGELOG, count 15, release 0.6.0 |
| Git whitespace check | Passed |
| Runtime ITS/PBC/UND, migration/deploy | Not Run, ngoài phạm vi sửa kho chung |
| GitHub workflow từ xa | Not Run; cấu hình được sửa, không nhận là CI từ xa đã chạy |

## Ánh xạ phát hiện

| ID | Kết quả ở kho | Phần còn phải xác nhận ở dự án sử dụng |
| --- | --- | --- |
| A01 | Header tương thích, validator/quick_validate đạt | Không |
| A02 | Reference tự chứa, cài riêng 15 package đạt | Adapter không được tự thêm dependency ẩn |
| G01 | Thống nhất alias/thẩm quyền và human/AI gate theo policy | Tên người và ủy quyền thật |
| G02 | Approval trước side effect; nghiệm thu/release riêng | Gate thực thi tại adapter/môi trường |
| G03 | Spec approval/revision; Ready ước lượng khác triển khai | Người duyệt spec/mockup |
| G04 | Done theo work type, không ép báo cáo thành feature | Acceptance policy từng task |
| Q01 | CR đúng scope và target, không miễn mọi delta | Đối chiếu candidate thực |
| Q02 | Oracle theo loại nội dung/thẩm quyền | Source resolver nghiệp vụ |
| Q03 | Manifest/revision/decision và HTML phản chiếu | Render/approval storage thực |
| Q04 | Pending CR không tự chặn baseline; freeze có quyết định | Policy freeze nếu dự án chọn |
| Q05 | Verdict riêng acceptance/waiver | Quyền nhận rủi ro, gate không được miễn |
| L01 | Một policy trigger/quorum, bỏ bảng cạnh tranh | Quorum/deadline cụ thể |
| L02 | Root issue/attempt qua restart/đổi CR | Ledger/counter thực |
| L03 | Triage trước hồ sơ fix, giữ mức tác động có căn cứ | Quyền incident/runbook |
| I01 | Contract envelope/effective binding tự chứa | CLI/registry/capability thật |
| I02 | Unknown/reconcile/idempotency/cancel semantics | Status/cancel/retry implementation |
| I03 | Ledger bền vững, namespace/đồng thời | Storage/lock/transaction implementation |
| I04 | Backup/approver vắng có chủ dispatch | Người thay và kích hoạt thực |
| I05 | Context/secret/argv/quyền và report root | Control thực trong adapter |
| S01 | Major 2.0.0, migration và compatibility | Kiểm lock/bản sao thủ công trước nâng cấp |
| S02 | Bootstrap → install thử → smoke/pilot → tiếp nhận | Smoke runtime dự án |
| S03 | Giữ artifact, đánh giá schema/observation/acceptance riêng | Diễn tập rollback theo adapter |
| V01 | Pilot claims gắn version/evidence, bỏ boolean suy rộng | Bổ sung hồ sơ pilot thực |
| V02 | Fixtures cho PM CLI và kiểm máy có ca âm; chưa thay pilot native | Pilot phần runtime định rollout |
| V03 | UTF-8 rõ trong kiểm thử, suite Windows đạt | CI OS khác theo workflow |
| D01 | Metadata/lịch sử/changelog nhất quán, draft 0.5.x ghi rõ | Tag/phát hành theo quyết định riêng |
| U01 | Render/build adapter, asset/component/token revision | Build/export/open thực |
| U02 | Retry/disable theo nguồn và tác động | Luồng UI thực theo contract |

Các mục có phần triển khai riêng ở dự án không được nhận là đã Verified runtime chỉ vì contract ở kho đã sửa.

## Thẩm định PM Codex CLI

**Kết luận cuối: PM Codex CLI Accepted trong phạm vi candidate snapshot 0.6.0; 3 finding vòng đầu đã đóng, không có finding mới có căn cứ trong delta.** [Xem thẩm định lại](2026-12-01-pm-codex-recheck.md).

[PM vòng 1](2026-11-30-pm-codex-review.md) trả Changes requested với 2 P2 (gate mockup và phạm vi dừng trong PBC) và 1 P3 (thiếu liên kết record). Đã sửa cả ba. Tại thời điểm gửi snapshot recheck, kết quả còn chờ; kết luận sau đó là Accepted như ghi ở trên. Lượt đầu bị chặn kênh filesystem và có [báo cáo giới hạn](2026-11-30-pm-codex-access-attempt.md). Caller đã chuyển sang cung cấp source snapshot có dòng và hash qua stdin cho executable Codex CLI cài sẵn, model theo cấu hình mặc định, chế độ read-only/ephemeral. Không sửa wrapper/config toàn máy.

Lượt kiểm lại đã lưu tại [PM recheck](2026-12-01-pm-codex-recheck.md); đây là AI review kỹ thuật, không phải chữ ký Owner/con người hoặc quyền rollout. Kiểm hash nguồn trước/sau review để bảo đảm đúng candidate.


## Kết thúc và giới hạn

Caller kiểm lại 25 hash nguồn sau PM recheck: không đổi so với candidate cuối. Source snapshot lượt đầu và delta lượt sau được truyền trực tiếp qua stdin cho Codex CLI vì kênh filesystem trong phiên CLI không khả dụng. PM đã lập quyết định cho 12 case ban đầu và 4 case bổ sung; đây là kiểm hành vi diễn giải trên facts, không phải chạy native Ruflo/adapter/worker dự án.

Scope repo đã triển khai và qua kiểm/review nêu trên. L02/I01–I04/V02/U01 còn cần project validation về persistence, binding, recovery, backup, pilot và render; named approvers và các control thực tế khác vẫn phải lấy từ dự án sử dụng. Chưa rollout, merge/push hoặc phát hành tag.

[Verification record](2026-12-01-remediation-verification.json) lưu kết quả kiểm, hash/candidate và phương thức PM review. Báo cáo/audit cũ được giữ nguyên để truy vết; snapshot trước sửa lưu local ngoài reports và ngoài .codex.
