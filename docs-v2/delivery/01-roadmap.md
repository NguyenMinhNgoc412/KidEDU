# Store Release v1.0 Delivery Roadmap

| Thuộc tính   | Giá trị                                    |
| ------------ | ------------------------------------------ |
| Trạng thái   | `In review`                                |
| Owner        | Product/Technical owner                    |
| Derives from | Product Brief, PRD, Technical Architecture |
| Cập nhật     | 2026-12-01                                 |

Phase là delivery stage, không phải MVP. Public release chỉ xảy ra khi toàn bộ release gate đạt.

## Tiến độ ngày 2026-12-01

KidEDU đang kiểm thử tích hợp local cho Store Release v1.0. Mốc Git là `17f7b80` (2026-11-30). Lát Buổi hôm nay đã triển khai và kiểm thử local, hiện còn trong working tree. Các mục bắt buộc vẫn đang mở trong [checklist phát hành](./03-release-checklist.md).

| Hạng mục                | Tiến độ đã ghi nhận                                                                                                                                                       |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Tập nói                 | Bản local có 32 chủ đề và 640 bài nhận biết mẫu. Android đã kiểm phát một bài dùng giọng VieNeu. Corpus tiếng Việt còn cần nghe duyệt và kiểm độ phù hợp trước phát hành. |
| Trò chơi và quà         | Đã chạy hết ba trò, nhận sticker và thấy quà trong Bộ sưu tập trên Android local. Album local bổ sung 11 sticker và bốn tranh 7–8 mảnh.                                   |
| Phụ huynh               | Tab mới đưa hồ sơ, bài hôm nay và Tiến độ lên trang đầu. Đã kiểm đổi hồ sơ, mở/chọn bài và vào các mục Tiến độ, Nội dung gia đình, Cài đặt trên Android local.            |
| Custom Library thủ công | P7a–P7c có API và giao diện quản lý bản nháp văn bản local. Android đã kiểm tạo, mở, mở bảng chia sẻ JSON và xóa. Kiểm tích hợp PostgreSQL có ca quyền sau khi hết hạn.   |

**Buổi hôm nay** hiển thị mục tiêu, hướng dẫn cho phụ huynh và bài mở đầu. Phụ huynh có thể giữ thứ tự tự chọn hoặc áp dụng gợi ý có lý do. Trên Android 16/API 36, đã mở lại đúng bài 5/14 của phiên cũ và chạy buổi thử hai bài đến bước dừng sớm, tiếp tục nhận xét và xác nhận checkpoint hoàn tất trên API local. Đã chạy typecheck mobile/API, 411 ca Jest mobile, 60 ca native và 16 ca API practice. Cập nhật API trước mobile để hỗ trợ thứ tự nhận xét mới. Không cần migration SQL. [Bằng chứng và rollback](./tasks/C50-four-tabs-daily-games-freemium-ai.md#38-buổi-hôm-nay)

Hai lát local tiếp theo của Custom Library là P7d (gắn media và xem trước) và P7e (kiểm tra bộ mẫu riêng đủ điều kiện sử dụng), theo thứ tự phụ thuộc ở [C50 mục 33](./tasks/C50-four-tabs-daily-games-freemium-ai.md#33-thứ-tự-hoàn-thiện-local).

Các cổng phát hành còn mở gồm duyệt nội dung và đủ độ phủ hoạt động, luồng gói nội dung ký/mã hóa và activation production, staging và diễn tập khôi phục, Apple/Google billing sandbox, quyền riêng tư và kiểm thử trên thiết bị thật. AI Custom Library thuộc v1 và còn chờ C50-D03 / `PRD-TBD-08` về quota, chi phí và dispatcher. Xem [các quyết định cần owner](./07-owner-input-checklist.md).

## Phase 0 — Decisions and proofs

- approve three root SOTs;
- close brand/trial/auth/retention/support matrix decisions needed now;
- POC Expo crypto/key lifecycle, direct StoreKit 2/Google Play Billing + server verification sandbox, Supabase Auth JWT/session, Cloud Run cold-start/revision deploy, Supavisor/Prisma connection budget, logical dump/restore và R2 presigned transfer;
- POC local notification lifecycle trên thiết bị thật;
- POC default media corpus: Veo mouth clip, human/TTS Vietnamese audio, FFmpeg profile, Reanimated/SVG/Lottie motion và device playback/listening QA;
- measure initial content/pack/media corpus;
- resolve design tokens and prototype critical flow;
- anonymize/remove research PII from repository scope.

**Exit:** proof reports, no architecture blocker, cost envelope và ADRs approved.

## Phase 1 — Platform foundation

- target monorepo/workspaces, CI, environment/secrets;
- Docker NestJS/Fastify skeleton, auth, account/family/child;
- PostgreSQL schema/migration and OpenAPI generated client;
- mobile bootstrap, namespace, migrations, API/auth adapters;
- observability, health, isolated Supabase/Cloud Run/R2 staging, daily backup và restore baseline.

**Exit:** login → child profile round-trip staging; deploy/rollback/restore rehearsal.

## Phase 2 — Content platform and secure delivery

- curriculum schema/admin/editorial workflow;
- Node pack builder, signing/encryption, R2 publish;
- manifest/bootstrap/delta, download/resume/verify/atomic install;
- activation grant/content key and cache management;
- content QA fixtures.
- deterministic media normalization/provenance pipeline cho video/audio/image/animation.

**Exit:** signed pack build → publish → mobile ready → expiry lock end-to-end.

## Phase 3 — Learning product

- onboarding/goal discovery/client plan rules;
- Today/lesson overview/session shell/checkpoint;
- all `PRD-ACT-001..010`, controlled Auto Play;
- observation/outbox/progress/recommendation;
- parent-guided transfer.

**Exit:** complete representative curriculum path end-to-end with lifecycle/accessibility tests.

## Phase 4 — Personalization and parent operations

- target search/family media binding;
- capture/import/preview/encryption/local resolver;
- cloud upload/quota/inventory/retention;
- plan controls, progress views, settings, downloads/storage;
- notification preferences, local schedule/resume prompt/deep link;
- privacy inventory/export/delete.

**Exit:** media/account switch/delete/low-storage/privacy scenarios pass.

## Phase 5 — Commercial and release hardening

- direct Apple/Google purchase/restore/server notification/RTDN/reconcile/paywall;
- trial/expiry/grace/refund/revoke;
- store disclosures, privacy/legal, support;
- performance/security/content/accessibility QA;
- staged beta, production runbook, cost/alert tuning;
- store submission and staged rollout.

**Exit:** PRD Release Acceptance và release checklist 100% blocking items pass.

## Dependency critical path

```text
SOT/POC
→ identity/data/API
→ content schema + pack/security
→ learning engine/activities
→ progress/media/subscription
→ hardening/store release
```

UI foundation, admin and content authoring có thể chạy song song sau khi schema/flow approved. Không author toàn bộ content trước khi activity fixtures/usability được xác nhận.

## C50 — Phạm vi bổ sung Store Release v1.0

C50 là task tổng v1 cho bốn tab/free/basic/daily games/rewards/manual và AI authoring. Thực thi theo P0–P10 với dependency/acceptance/rollback riêng; AI không còn phase sau. Các phase core trước đây vẫn bắt buộc. Xem [C50](./tasks/C50-four-tabs-daily-games-freemium-ai.md).
