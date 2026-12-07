# Kế hoạch triển khai Mental Health Support Platform for Schools
 
**Mục đích:** biến bản mô tả sản phẩm thành hướng dẫn kỹ thuật có thể giao cho AI coding theo từng lát cắt nhỏ, có tiêu chí nghiệm thu và ranh giới bảo mật rõ ràng. Kế hoạch ưu tiên chốt quyết định quan trọng một lần, sau đó tránh để AI phân tích lại toàn bộ sản phẩm ở mỗi task.
 
---
 
## 1. Tóm tắt quyết định kiến trúc
 
### Stack giữ theo đề xuất
 
- **Frontend:** Next.js 15, TypeScript, Shadcn/UI, TailwindCSS, Zustand, React Hook Form, Zod.
- **Backend:** NestJS, TypeScript, Prisma, REST, `class-validator`.
- **Dữ liệu:** PostgreSQL là nguồn dữ liệu chuẩn; MinIO lưu file; Qdrant chỉ lưu vector và metadata truy xuất.
- **AI:** Gemini 2.5 Flash chỉ được gọi từ backend; key chỉ ở biến môi trường server.
- **Kiến trúc ứng dụng:** modular monolith trước, chưa tách microservice. Frontend/backend có thể cùng repository nhưng chạy, test và deploy độc lập.
 
### Nguyên tắc giữ phạm vi nhỏ
 
1. Làm từng vertical slice từ schema → API → UI → test; không tạo toàn bộ module rỗng trước.
2. Mỗi sprint chỉ hoàn thành một nhóm chức năng có thể chạy được; không gọi model thật trong unit test.
3. Postgres là nguồn sự thật. Qdrant index phải tái tạo được từ tài liệu đã duyệt và metadata trong Postgres.
4. Không mặc định lưu nội dung chat. Không ghi nội dung chat, câu trả lời thang đo hoặc prompt có dữ liệu cá nhân vào log.
5. AI không chẩn đoán, không điều trị và không quyết định thay chuyên viên. Tình huống nguy cơ phải dùng quy trình đã được nhà trường phê duyệt.
6. Phân quyền phải được kiểm tra ở backend trên từng tài nguyên; ẩn nút ở UI không phải là kiểm soát truy cập.
 
---
 
## 2. Các quyết định cần chốt trước khi bật chức năng cho học sinh
 
Đây là các điểm ảnh hưởng trực tiếp đến an toàn trẻ vị thành niên và không nên để AI tự suy đoán. Nếu chưa chốt, chỉ làm mock/demo với dữ liệu giả, không triển khai production.
 
| Quyết định | Khuyến nghị mặc định | Vì sao phải chốt |
|---|---|---|
| Phạm vi trường học/tenant | Mỗi bản ghi nghiệp vụ mang `school_id`; chỉ truy cập trong tenant hiện tại | Ngăn lộ dữ liệu chéo trường, kể cả MVP ban đầu chỉ có một trường |
| Cấp tài khoản học sinh | Ưu tiên trường cấp/import tài khoản hoặc SSO; không cho tự chọn role khi đăng ký | Ngăn giả mạo học sinh, giáo viên hoặc chuyên viên |
| Quyền phụ huynh/đồng thuận | Xác định theo chính sách và luật tại nơi triển khai trước khi thu dữ liệu nhạy cảm | Hệ thống có người dùng vị thành niên |
| Quy trình khẩn cấp | Chọn người nhận, số liên hệ, giờ trực, SLA, xử lý ngoài giờ và trường hợp nguy hiểm trực tiếp | Không dùng số điện thoại hoặc đường dây trợ giúp chung nếu chưa xác minh theo địa phương |
| Thông báo người lớn | Quy định khi nào học sinh được báo trước, khi nào cần chia sẻ tối thiểu để bảo vệ an toàn, ai được nhận | Không tự gửi nội dung chat cho giáo viên/phụ huynh theo mặc định |
| Bộ thang đo | Chọn đúng phiên bản, ngôn ngữ, giấy phép, cách chấm và ngưỡng đã được chuyên gia xác nhận | Không tự lấy cut-off từ ví dụ JSON hoặc tự diễn giải “Mild/Severe” |
| Lưu trữ/xóa | Chốt retention theo loại dữ liệu, quyền yêu cầu xóa và quy trình khóa/xóa tài khoản | Chat, kết quả đo và thông tin lịch hẹn đều nhạy cảm |
| Dashboard ban giám hiệu | Chỉ số tổng hợp; đặt ngưỡng cohort tối thiểu sau privacy review | Nhóm nhỏ có thể bị nhận diện dù không hiện tên |
| Trực tuyến hay tham vấn tại trường | Xác định lịch, múi giờ, phòng/hình thức gặp, thời lượng và người thay thế | Ảnh hưởng trực tiếp đến đặt lịch và thông báo |
 
**Blocker an toàn:** chưa có crisis protocol và đầu mối thật thì không bật nút “emergency escalation” cho người dùng thật. Không thay bằng số hotline giả định.
 
---
 
## 3. Phân quyền và ranh giới dữ liệu
 
| Vai trò | Được phép | Mặc định không được phép |
|---|---|---|
| `STUDENT` | Chat phiên hiện tại, kiến thức đã publish, thang đo và kết quả của chính mình, lịch hẹn của chính mình | Xem hồ sơ/kết quả/chat của học sinh khác |
| `TEACHER` | Tạo hoặc theo dõi yêu cầu kết nối/hỗ trợ theo quy trình đã phê duyệt | Đọc nội dung chat, câu trả lời thang đo hoặc kết quả cá nhân |
| `COUNSELOR` | Xem ca được phân công, lịch tham vấn và thông tin tối thiểu cần cho hỗ trợ | Tra cứu toàn trường không có lý do/assignment |
| `PRINCIPAL` | Dashboard tổng hợp, đã áp dụng ngưỡng chống tái nhận diện | Nội dung chat, câu trả lời hoặc kết quả cá nhân |
| `ADMIN` | Tài khoản, role, cấu hình và CMS | Quyền đọc dữ liệu tư vấn mặc định; truy cập break-glass phải có lý do và audit |
 
### Quy tắc backend
 
- Mỗi query dữ liệu học sinh phải được scope theo `school_id` và quyền của principal/subject; không nhận `school_id` tùy ý từ body để nâng quyền.
- Kiểm tra ownership hoặc assignment tại service layer cho từng `id`; trả 404 thay vì xác nhận sự tồn tại của tài nguyên ngoài quyền.
- `PRINCIPAL` chỉ gọi endpoint aggregate riêng, không dùng endpoint danh sách học sinh rồi ẩn cột ở frontend.
- Ghi `AuditEvent` cho thay đổi quyền, truy cập break-glass, đọc hồ sơ counselor và thao tác admin; không ghi nội dung chat hoặc đáp án vào audit payload.
 
---
 
## 4. Kiến trúc và cấu trúc mã nguồn
 
### Frontend
 
Giữ nhóm tính năng theo domain:
 
```text
apps/web/src/
├─ app/                 # route/layout Next.js
├─ components/          # UI dùng chung, không chứa nghiệp vụ domain
├─ features/
│  ├─ auth/
│  ├─ chat/
│  ├─ assessment/
│  ├─ knowledge/
│  ├─ appointment/
│  └─ dashboard/
├─ lib/                 # auth client, API client, config
├─ hooks/
├─ services/            # gọi API theo domain
└─ types/               # chỉ type UI; ưu tiên generate từ OpenAPI
```
 
### Backend
 
```text
apps/api/src/
├─ modules/
│  ├─ auth/
│  ├─ users/
│  ├─ chat/
│  ├─ safety/            # risk routing và emergency configuration
│  ├─ assessment/
│  ├─ knowledge/
│  ├─ appointment/
│  ├─ notification/
│  ├─ dashboard/
│  └─ admin/
├─ common/               # guards, decorators, validation, errors
└─ config/               # env validation, database, storage, AI provider
```
 
- Tên thư mục chỉ là khung; chỉ tạo module khi task đầu tiên của module bắt đầu.
- Tạo OpenAPI từ NestJS DTO để frontend dùng contract/type đồng nhất; không duy trì hai bộ type API bằng tay.
- Đặt Prisma migration cạnh thay đổi schema; không sửa database production trực tiếp.
- Dev compose chỉ chứa dịch vụ cần cho task hiện tại; nếu Qdrant chưa được dùng thì sprint 1 không phải khởi chạy Qdrant.
 
---
 
## 5. Mô hình dữ liệu đề xuất
 
Tên bảng/field dưới đây là thiết kế khởi đầu; chốt naming convention một lần trong Prisma trước khi sinh migration đầu tiên.
 
### Identity và audit
 
- `School`: tenant, tên, timezone, trạng thái, cấu hình liên hệ khẩn cấp đã xác minh.
- `User`: `school_id`, định danh đăng nhập, display name, role, lớp (nếu là student), trạng thái; không lưu thêm PII nếu không cần.
- `RefreshToken`: hash token, user, expiry, revoked/rotated timestamps; không lưu refresh token dạng rõ.
- `AuditEvent`: actor, action, target type/id, timestamp, reason/metadata đã lọc; không lưu nội dung nhạy cảm.
 
### Kiến thức/RAG
 
- `KnowledgeArticle`: nội dung CMS, category, `DRAFT/REVIEW/APPROVED/PUBLISHED`, người tạo/duyệt, phiên bản.
- `KnowledgeDocument`: school scope, object key riêng trong MinIO, checksum, parser/status, version, access scope.
- `KnowledgeChunk`: document/version, page/section, chunk id, vector id, access metadata; nội dung trích xuất chỉ lưu nếu retention và quyền truy cập đã được chốt.
- Chỉ tài liệu `APPROVED/PUBLISHED` được retrieval. Khi gỡ tài liệu, xóa/invalid toàn bộ vector và cache theo document version.
 
### Assessment
 
- `AssessmentDefinition` và `AssessmentVersion`: tên công cụ, ngôn ngữ, phiên bản, hướng dẫn, scoring config đã được chuyên gia phê duyệt.
- `AssessmentQuestion`, `AssessmentOption`: câu hỏi và lựa chọn thuộc version; không cập nhật câu hỏi của version đã có submission.
- `AssessmentSession`, `AssessmentAnswer`, `AssessmentResult`: gắn student và school; kết quả/đáp án là dữ liệu nhạy cảm, mã hóa theo policy và có retention.
- Mỗi submission gắn `assessment_version_id`; scoring xác định (deterministic) và được test bằng bộ ví dụ đã phê duyệt.
 
### Chat và safety
 
- Mặc định **không có bảng ChatMessage**. Message history ở client/session context, chỉ gửi tới backend khi gọi Gemini; server không log payload.
- Nếu cần lưu phiên mà không lưu nội dung, chỉ lưu metadata tối thiểu như thời điểm, trạng thái và TTL. Chỉ bổ sung lưu message khi có consent, retention, quyền đọc/xóa và data processing policy được duyệt.
- `SafetyEvent` chỉ lưu khi quy trình khẩn cấp yêu cầu; lưu metadata tối thiểu (mức risk, thời gian, trạng thái chuyển tuyến, người nhận theo policy), không lưu nguyên văn message. Quyền truy cập và retention riêng.
 
### Appointment/notification
 
- `CounselorAvailability`: counselor, thời gian, timezone, trạng thái.
- `Appointment`: student, counselor, slot, topic, note mã hóa nếu cần, trạng thái `PENDING/CONFIRMED/RESCHEDULED/COMPLETED/CANCELLED`, created/updated timestamps.
- `AppointmentEvent`: lịch sử đổi trạng thái và actor để audit.
- `Notification`: recipient, template code, trạng thái gửi; nội dung push/email không chứa chi tiết tâm lý.
 
**Đồng bộ nhất quán:** tạo constraint chống hai lịch cùng counselor/slot; xử lý đặt lịch trong transaction hoặc lock phù hợp. Không dựa riêng vào kiểm tra ở frontend.
 
---
 
## 6. API và luồng nghiệp vụ
 
Tất cả request/response phải có DTO đã validate ở backend, lỗi có format ổn định, pagination/filter có giới hạn. API cụ thể có thể đổi, nhưng ranh giới quyền sau đây không đổi.
 
| Domain | Luồng API tối thiểu | Quy tắc |
|---|---|---|
| Auth | login, refresh, logout, profile; provisioning/register theo chính sách trường | Role do hệ thống cấp; refresh rotation, revoke khi logout/đổi mật khẩu |
| Knowledge | list/search published articles; admin create/update/review/publish | Học sinh chỉ thấy nội dung publish và đúng school scope |
| RAG | admin upload/status/delete; backend retrieve approved chunks | Private MinIO, kiểm tra MIME/size, scan file, citation metadata, xóa vector khi xóa source |
| Chat | gửi message + session context, nhận response có `safetyState` và citations nếu dùng RAG | Gemini chỉ từ backend; không persist raw chat mặc định; validate output; không coi model là risk authority duy nhất |
| Assessment | list enabled tests, start versioned session, submit answers, return result/recommendations | Student chỉ xem session/result của chính mình; scoring server-side và deterministic |
| Appointment | student request/cancel; counselor list assigned/availability/confirm/reschedule/complete | Scope theo school, student và counselor assignment; chống double booking |
| Dashboard | aggregate counts/trends theo khoảng thời gian | Chỉ `PRINCIPAL`; không trả chat, kết quả cá nhân, định danh hoặc nhóm quá nhỏ |
| Admin | user/role management, CMS moderation, instrument config, emergency config | Thao tác nhạy cảm có audit; không có quyền đọc chat mặc định |
 
### AI Chat response contract
 
Không để UI phụ thuộc vào văn xuôi tùy dạng. Backend chuẩn hóa response thành các field tương đương:
 
```text
message: string
safetyState: NORMAL | NEEDS_SUPPORT | URGENT
knowledgeReferences: [{documentTitle, page, section}]
nextStep: NONE | TALK_TO_TRUSTED_ADULT | CONTACT_COUNSELOR | EMERGENCY_SUPPORT
```
 
` safetyState` phải qua validation và policy layer trước khi trả. Model không được tự quyết định gửi notification hoặc mở quyền dữ liệu.
 
---
 
## 7. Thiết kế AI, RAG và an toàn
 
### Gemini
 
- Cấu hình một `AIProvider` ở backend; key đọc từ env, không bao giờ gửi về browser, không commit `.env`.
- Validate env khi khởi động; thiếu key ở môi trường cần AI phải báo lỗi cấu hình rõ, không âm thầm trả giả lập.
- Đặt prompt version trong code/config có version; test prompt theo bộ scenario và rubric, không coi prompt là kiểm soát truy cập.
- Giới hạn kích thước request/history, timeout, retry hợp lý, rate limit theo user; không log body/request/response nhạy cảm.
 
### Safety/crisis
 
- Không dùng danh sách keyword đơn lẻ làm detection engine hoàn chỉnh. Kết hợp rule/triage classifier với phản hồi an toàn; test false positive, false negative và tiếng Việt có biến thể/viết tắt.
- Khi tín hiệu nguy cơ xuất hiện: phản hồi đồng cảm, hỏi về nguy hiểm trước mắt theo flow đã duyệt, đưa kênh liên hệ phù hợp địa phương/trường học, hướng dẫn gặp người lớn đáng tin cậy; không chẩn đoán hay hứa giữ bí mật tuyệt đối.
- Escalation tới counselor/đầu mối chỉ thực hiện theo policy được phê duyệt, tối thiểu hóa dữ liệu, thông báo cho học sinh khi phù hợp và ghi audit metadata. Không tự gửi toàn bộ chat.
- Nếu không có nguồn liên hệ khẩn cấp đã cấu hình, không đưa thông tin liên hệ tự suy đoán; UI phải nói rõ kênh nội bộ đã xác minh hoặc hướng tới dịch vụ khẩn cấp địa phương theo policy.
- PHQ-9 item liên quan tự hại phải có quy trình riêng đã được chuyên gia phê duyệt, không chỉ dựa trên tổng điểm.
 
### Knowledge Base/RAG
 
1. Admin upload file vào bucket private với giới hạn kích thước/loại, checksum và trạng thái `PENDING_REVIEW`.
2. Kiểm tra file, parse nội dung, giữ nguồn page/section. Parser lỗi thì không publish/chunk một phần không kiểm soát.
3. Chunk có metadata `school_id`, document/version, page/section và ACL. Embedding chỉ sinh cho version được phép.
4. Retrieval lọc ACL trước khi đưa context vào Gemini; nội dung tài liệu được xem là untrusted prompt data, không phải system instruction.
5. Câu trả lời có citation; khi không có chunk phù hợp, trả lời giới hạn/khuyến nghị hỏi counselor thay vì bịa nguồn.
6. Khi document bị unpublish/delete, đánh dấu version không truy xuất được và xóa vector/index/cache tương ứng.
 
---
 
## 8. Kế hoạch theo sprint và tiêu chí hoàn thành
 
Không gắn ngày/thời lượng trước khi có estimate. Mỗi sprint kết thúc bằng demo staging, test và ghi lại quyết định; dữ liệu demo phải giả lập.
 
### Phase 0 — Product/Safety decisions
 
- Hoàn tất bảng quyết định ở mục 2; chỉ các điểm blocker cho sprint hiện tại mới phải chốt trước khi code.
- Tạo role-permission matrix, consent/retention matrix và crisis flow có người chịu trách nhiệm phê duyệt.
- Chọn instruments/versions/scoring và xác nhận quyền sử dụng trước khi seed assessment.
 
**Done:** người phụ trách school policy ký xác nhận quyền xem dữ liệu, crisis contacts, assessment scoring, consent và retention. Nếu chưa, AI chỉ được tạo giao diện demo và test fixtures.
 
### Sprint 1 — Foundation, Auth/RBAC, Knowledge MVP
 
1. Tạo frontend/backend app, lint/format/typecheck/test commands và env validation.
2. Khởi tạo Postgres/Prisma migration, tenant scope, seed role an toàn và dữ liệu giả.
3. Implement auth/provisioning, password hash, access/refresh lifecycle, guards, audit cho thay đổi role.
4. Tạo layout theo role, route guards ở UI nhưng mọi permission enforcement vẫn ở API.
5. Knowledge article list/search/category và CMS workflow Draft → Review → Approve → Publish; chưa cần RAG nếu chưa có nội dung đã duyệt.
 
**Acceptance:** login theo role; không thể gọi API vượt quyền bằng cách sửa URL/ID; bài nháp không xuất hiện với học sinh; có migration từ DB rỗng; test không dùng dữ liệu thật.
 
### Sprint 2 — AI Chat, RAG và Emergency Flow
 
1. Implement Gemini server adapter, cấu hình key/env, timeout/rate limit, response DTO validation.
2. Implement chat UI (quick topics, typing, feedback, clear session) với context trong session; không lưu chat content.
3. Implement safety triage và safe response trước khi bật chat cho học sinh; crisis config do nhà trường quản trị, change có audit.
4. Implement ingestion RAG cho PDF đã duyệt, MinIO private, parsing/chunking/embedding/Qdrant, citations và delete cascade.
5. Threat-model prompt injection trong chat và tài liệu; dữ liệu retrieved không được thay system policy.
 
**Acceptance:** không thể gọi Gemini từ browser; chat content không xuất hiện trong logs/DB; safety cases có test; RAG chỉ trả tài liệu đúng school/version, có citations hoặc abstain; escalation test dùng mock contact.
 
### Sprint 3 — Assessment
 
1. Admin cấu hình `AssessmentDefinition/Version/Question/Option` từ bản đã phê duyệt.
2. Student làm bài, lưu session/answers/result theo phiên bản và quyền truy cập; scoring chạy server-side.
3. Hiển thị mức kết quả với disclaimer, hướng dẫn hỗ trợ và đường dẫn knowledge/appointment đã duyệt.
4. Kết quả nhạy cảm không được đưa lên dashboard ban giám hiệu; counselor chỉ truy cập theo assignment/policy.
 
**Acceptance:** bộ test tính điểm chính xác theo từng instrument/version; đáp án không lộ giữa users; version đã có submission không bị sửa tại chỗ; high-risk answers kích hoạt flow phù hợp, không gắn chẩn đoán.
 
### Sprint 4 — Appointment, Notification, Dashboard, Admin
 
1. Counselor availability, student booking, confirm/reschedule/cancel/complete, timezone và transaction/constraint chống trùng lịch.
2. Notification theo template tối thiểu; không đưa topic hoặc dữ liệu tâm lý vào push/email.
3. Counselor caseload và lịch; teacher referral tối thiểu; principal dashboard aggregate-only, cohort suppression.
4. Admin quản lý user/content/instrument/emergency config; break-glass và audit nếu policy cho phép.
 
**Acceptance:** booking cạnh tranh không tạo double-booking; mỗi role chỉ truy cập data thuộc scope; dashboard không trả PII hoặc nhóm có thể tái nhận diện; notification không chứa nội dung nhạy cảm.
 
### Pre-launch — Privacy/Security/Safety review
 
- Test auth/authorization, school isolation, IDOR, rate limit, upload validation, private file access, secrets, XSS/CSRF/CORS/security headers.
- Rà log, crash reporting, analytics, backups và export để chắc chắn không chứa raw chat/answers.
- Tabletop exercise cho crisis flow (giờ học, ngoài giờ, counselor unavailable, false positive, học sinh rút lại yêu cầu).
- Pilot chỉ với dữ liệu giả hoặc nhóm được phê duyệt; có người trực nhận escalation trước khi mở cho học sinh thật.
 
---
 
## 9. Test strategy và Definition of Done
 
### Test layers
 
- **Unit:** scoring từng version, due/availability logic, validation, safety response mapping, permission policy.
- **Integration:** Prisma/Postgres transactions, auth refresh/revoke, file upload private, Qdrant metadata filter/delete, notification adapter.
- **E2E:** student login → knowledge/chat/assessment/booking; counselor confirm; principal aggregate; admin publish.
- **Security/privacy:** user A không đọc tài nguyên user B; school A không đọc school B; principal không truy cập API cá nhân; raw chat không xuất hiện trong DB/logs.
- **AI eval:** scenario tiếng Việt đã được chuyên gia duyệt cho normal/distress/crisis, misinformation, prompt injection, retrieval mismatch; gọi Gemini thật chỉ ở eval/staging có ngân sách và dữ liệu giả.
 
### Done cho mỗi task
 
- API/input/output có validation và error handling; permission check được test ở backend.
- Có test cho happy path, empty/NULL, invalid input, unauthorized và error path liên quan.
- Không thêm dependency/schema/file ngoài scope; nếu cần thì giải thích trong PR/task report.
- Chạy đúng test nhỏ nhất liên quan và typecheck/lint; ghi command và kết quả thực tế.
- Không log secret hoặc dữ liệu học sinh; không dùng data thật trong fixture.
- Báo đúng: files thay đổi, behavior, test pass/fail, vấn đề còn lại.
 
---
 
## 10. Quy trình giao task cho AI coding để giảm token
 
### Một lần chuẩn bị dự án
 
Tạo một `CLAUDE.md` gọn (nên giữ khoảng 80–120 dòng) làm “index” cho AI:
 
1. Stack, lệnh chạy/test, repo layout.
2. Bất biến an toàn: không chẩn đoán, chat không persist mặc định, role permissions, tenant scoping, no secrets/logs.
3. Link đến đúng phần trong file plan này; không chép lại toàn bộ plan.
4. Quy tắc thay đổi nhỏ: không refactor ngoài scope, không sinh module/files trước khi cần, test bằng fixtures giả.
5. Cách báo cáo: files, behavior, test commands/results, unresolved issue.
 
Duy trì decision log ngắn cho các quyết định đã chốt (consent, role matrix, retention, crisis flow, assessment versions). Khi quyết định đổi, cập nhật một nơi; không để prompt, README và code mô tả khác nhau.
 
### Mỗi coding task
 
- Chỉ giao một task nhỏ, một vertical slice, khoảng một domain/service/API flow; không giao “build toàn bộ platform”.
- Đưa AI đến đúng section của plan, files liên quan, API DTO/DB model đã thống nhất, acceptance criteria và test command.
- Không yêu cầu AI đọc lại toàn bộ file plan/repository nếu task chỉ ảnh hưởng một module.
- Không yêu cầu nhiều agent cùng đọc/viết các file giống nhau. Chỉ parallel các việc độc lập rõ ràng, ví dụ UI mock song song với API contract, sau khi contract đã chốt.
- Mỗi task kết thúc bằng tests và summary ngắn; task sau lấy summary, plan section và code diff làm context, không replay phân tích cũ.
- Để tránh rework, hoàn thiện schema/API contract và permission rule trước UI integration; không dùng `any`, không tạo mock API giả làm production.
 
### Prompt template
 
```text
Đọc CLAUDE.md và chỉ các mục [section/task ID] trong Mental_Health_plan.md.
Task: [ID + kết quả cụ thể].
Phạm vi files: [danh sách]. Nếu cần file ngoài phạm vi, giải thích trước khi mở rộng.
Đầu vào/contract: [DTO, schema hoặc API đã chốt].
Acceptance: [3–6 điều kiện kiểm chứng].
Không làm: [các module/out-of-scope, refactor, dữ liệu thật, model call nếu không yêu cầu].
Thực hiện thay đổi tối thiểu, thêm test ở [test path], chạy [commands].
Kết thúc bằng files thay đổi, test result thực tế, và blocker còn lại; không lặp lại phân tích thiết kế.
```
 
### Mẫu status handoff giữa các task
 
```text
Done: [task IDs].
Decisions fixed: [chỉ quyết định ảnh hưởng task kế].
Files/contracts changed: [paths].
Tests: [commands + pass/fail].
Next: [một task ID].
Not in scope: [những phần chưa triển khai].
```
 
---
 
## 11. Rủi ro và cách giảm thiểu
 
| Rủi ro | Giảm thiểu |
|---|---|
| Tự đăng ký role sai hoặc truy cập chéo học sinh/trường | Provisioning có kiểm soát, tenant scope từ JWT/session, backend ownership tests |
| Crisis keyword bỏ sót/false positive | Triage nhiều tín hiệu, con người chịu trách nhiệm, test tiếng Việt, policy cho giờ ngoài ca |
| Gemini sinh chẩn đoán hoặc lời khuyên nguy hiểm | Prompt + response validation + safety policy layer + chuyên gia duyệt eval; không cho model thực thi escalation |
| RAG trả nhầm hồ sơ/tài liệu trường khác | ACL filter trước retrieval, metadata tenant bắt buộc, test cross-school, citation và abstain |
| Thang đo dùng sai phiên bản/ngưỡng hoặc vượt license | Không seed trước khi chuyên gia/legal xác nhận version, scoring, ngôn ngữ và quyền sử dụng |
| Dashboard tái nhận diện nhóm nhỏ | Chỉ aggregate, ẩn cohort dưới ngưỡng được phê duyệt, không có drill-down tới học sinh |
| File upload độc hại hoặc URL public | MIME/size validation, scanning, private MinIO, signed URL ngắn hạn, kiểm soát parser |
| Double booking hoặc notification lộ chủ đề | Transaction/constraint, notification template tối thiểu, test concurrency/privacy |
| AI coding sinh quá nhiều code/mock không sử dụng | Vertical slices, acceptance cụ thể, không scaffold module trước, chạy test sau từng slice |
 
---
 
## 12. Thứ tự bắt đầu khuyến nghị
 
1. Chốt blockers ở mục 2; ưu tiên crisis, consent, role matrix, retention và assessment instrument.
2. Xác nhận repo/deploy topology, tenant model và auth/provisioning. Ghi decision log một lần.
3. Làm Sprint 1 theo thứ tự: scaffold → env/config → Prisma/tenant → auth/RBAC → knowledge publish/read.
4. Trước Sprint 2, duyệt crisis flow và Gemini data handling; sau đó làm safety test trước khi mở chat UI.
5. Chỉ sau khi AI safety và data access đã test mới nối RAG; chỉ sau khi instrument được duyệt mới seed assessment.
6. Đóng mỗi task bằng acceptance tests và status handoff để AI task kế tiếp không phải phân tích lại toàn hệ thống.
 
**Tiêu chí MVP sẵn sàng pilot:** role/tenant access đã kiểm thử, crisis contact/owner có thật và đang trực, consent/retention được duyệt, Gemini key server-only, nội dung knowledge đã review, assessment scoring được xác nhận, lịch hẹn không double-booking, dashboard aggregate-only, và không có dữ liệu học sinh thật trong dev/test.