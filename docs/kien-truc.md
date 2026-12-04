# Đề xuất cấu trúc: Web học tiếng Anh (Từ vựng + Ngữ pháp)

> Dựa trên [cautruc.md](file:///D:/web/english-practice-platform/cautruc.md) (dự án kiểu Trello). **Giữ nguyên** stack & khung hạ tầng (Node/Express/Prisma/PostgreSQL/Redis/BullMQ/MinIO, React+Vite cho User/Admin, Next.js cho Landing, Infra Docker/Nginx/Monitoring). **Thay** phần nghiệp vụ Trello (boards/lists/cards/checklists/labels/customFields/reactions/workspaces) bằng nghiệp vụ học tiếng Anh + gói trả phí.

## 1. Tổng quan

```text
english-practice-platform/
├── .github/workflows/          # deploy.yml, docker-publish-backend.yml, docker-publish-frontend.yml
├── Backend/                    # REST API, Queue (BullMQ), Prisma, thanh toán
├── Frontend/                   # npm workspaces: packages/ui, apps/user, apps/admin, apps/landing
├── Infra/                      # Docker Compose, Nginx gateway, Monitoring (giữ như cũ)
├── .gitignore
└── README.md
```

## 2. Phân quyền & gói

| Vai trò / gói | Quyền |
|---|---|
| `ADMIN` | Toàn quyền, **không cần mua gói**, truy cập mọi nội dung + trang quản trị |
| `EDITOR` *(tùy chọn)* | Soạn/sửa nội dung bài học, không quản lý tiền & user |
| `USER` + gói **FREE** | Nội dung đánh dấu `FREE` (một số chủ đề từ vựng, bài ngữ pháp cơ bản, giới hạn bài/ngày) |
| `USER` + gói **PREMIUM** (đã thanh toán, còn hạn) | Toàn bộ nội dung `PREMIUM`, ôn tập SRS không giới hạn, thống kê nâng cao, (sau này) Nghe/Nói |

Nguyên tắc:
- Mỗi nội dung (Topic, GrammarLesson, Exercise…) có trường `accessTier: FREE | PREMIUM`.
- Quyền PREMIUM **chỉ** được cấp tự động khi webhook thanh toán xác nhận thành công (hoặc admin cấp thủ công, có ghi audit).
- Kiểm tra quyền **ở backend** (middleware), frontend chỉ ẩn/hiện UI.

```mermaid
flowchart LR
  R[Request] --> A[authenticate JWT]
  A --> B{role = ADMIN?}
  B -- có --> OK[Cho phép]
  B -- không --> C{nội dung PREMIUM?}
  C -- không --> OK
  C -- có --> D{Subscription ACTIVE và chưa hết hạn?}
  D -- có --> OK
  D -- không --> X[403 PREMIUM_REQUIRED]
```

## 3. Backend (`Backend/`)

```text
Backend/
├── Dockerfile
├── package.json
├── .env.example                     # + VNPAY_/MOMO_/STRIPE_ keys, PREMIUM_PRICE...
├── prisma/
│   ├── schema.prisma
│   └── migrations/
└── src/
    ├── index.js                     # Khởi chạy server + workers
    ├── app.js                       # Express app, middleware, gắn router
    ├── config/                      # env.js, db.js, redis.js, minio.js (giữ)
    ├── db/
    │   ├── seed.js                  # roles, permissions, plans, tài khoản admin
    │   └── content-seed.js          # Bộ từ vựng/ngữ pháp mẫu
    ├── lib/                         # errors, mailer, emailTemplates (giữ)
    │   ├── srs.js                   # Thuật toán lặp lại ngắt quãng (SM-2)
    │   └── scoring.js               # Chấm điểm bài tập
    ├── middleware/
    │   ├── authenticate.js          # Xác thực JWT (giữ)
    │   ├── authorize.js             # RBAC theo role/permission (giữ)
    │   ├── requirePremium.js        # MỚI: chặn nội dung PREMIUM, ADMIN bỏ qua
    │   ├── rateLimit.js             # MỚI: giới hạn login/register/free quota
    │   ├── sanitize.js
    │   └── errorHandler.js
    ├── modules/                     # mỗi module: *.routes.js / *.controller.js / *.service.js / *.schema.js (Zod)
    │   ├── auth/                    # Đăng ký, đăng nhập, xác thực email, refresh token, quên/đặt lại mật khẩu, (Google login tùy chọn)
    │   ├── me/                      # Hồ sơ, cài đặt, mục tiêu học/ngày, gói hiện tại
    │   ├── vocabulary/              # Topic → Word (nghĩa, phiên âm IPA, loại từ, ví dụ, audio, ảnh)
    │   ├── flashcards/              # Bộ thẻ cá nhân + ôn tập SRS (lịch "due today")
    │   ├── grammar/                 # Level → GrammarLesson (lý thuyết markdown, công thức, ví dụ)
    │   ├── exercises/               # Ngân hàng câu hỏi gắn với Word/GrammarLesson
    │   ├── quizzes/                 # Tạo đề, làm bài, nộp bài, chấm điểm (Attempt)
    │   ├── progress/                # Tiến độ, streak, thống kê, lịch sử
    │   ├── plans/                   # Danh sách gói (FREE/PREMIUM 1/3/12 tháng) – public
    │   ├── payments/                # Tạo đơn hàng, redirect cổng thanh toán, webhook/IPN, lịch sử
    │   ├── subscriptions/           # Trạng thái gói của user, gia hạn, hết hạn
    │   ├── media/                   # Upload audio/ảnh lên MinIO (dùng lại attachments cũ)
    │   ├── notifications/           # Nhắc ôn bài, gói sắp hết hạn
    │   ├── search/                  # Tìm từ vựng / bài ngữ pháp
    │   ├── landing/                 # API public cho landing
    │   ├── admin/                   # Users, cấp/thu hồi gói, nội dung, đơn hàng, doanh thu, audit, settings
    │   ├── backup/                  # Giữ nguyên
    │   ├── rbac/                    # perms.js, audit.js (giữ)
    │   ├── listening/               # (GIAI ĐOẠN SAU) – để trống, chỉ tạo khi làm
    │   └── speaking/                # (GIAI ĐOẠN SAU)
    ├── observability/               # tracing, metrics, logger (giữ)
    ├── queues/
    │   ├── connection.js, index.js
    │   ├── email.queue.js & email.worker.js     # Email xác thực, reset mật khẩu, hóa đơn
    │   ├── reminders.js                         # Nhắc ôn tập SRS hằng ngày
    │   ├── subscription-expiry.js               # Quét gói hết hạn → hạ về FREE, gửi email báo trước
    │   └── backup.queue.js
    └── realtime/                    # (Tùy chọn) bỏ Socket.IO nếu chưa cần; giữ lại cho thông báo/speaking sau
```

### 3.1. Nhóm API

| Prefix | Quyền | Mô tả |
|---|---|---|
| `/api/auth` | public | register, login, verify-email, refresh, logout, forgot/reset password |
| `/api/me` | user | hồ sơ, cài đặt, gói hiện tại |
| `/api/plans` | public | bảng giá |
| `/api/payments` | user | `POST /checkout`, `GET /history` |
| `/api/payments/webhook/:provider` | public (xác minh chữ ký) | IPN từ VNPay/MoMo/Stripe → kích hoạt gói |
| `/api/vocabulary/topics`, `/words` | user + `requirePremium` theo tier | danh sách chủ đề, từ |
| `/api/flashcards`, `/api/flashcards/review` | user (FREE giới hạn số thẻ/ngày) | ôn tập SRS |
| `/api/grammar/lessons` | user + `requirePremium` theo tier | bài ngữ pháp |
| `/api/quizzes`, `/api/attempts` | user + `requirePremium` theo tier | làm bài, nộp, kết quả |
| `/api/progress` | user | streak, thống kê |
| `/api/admin/*` | ADMIN (/EDITOR với nội dung) | quản trị |
| `/health`, `/metrics` | nội bộ | giữ như cũ |

### 3.2. Mô hình dữ liệu (`schema.prisma`)

- **Tài khoản**: `User` (email, passwordHash, emailVerifiedAt, status), `RefreshToken`, `EmailToken`.
- **Phân quyền**: `Role`, `Permission`, `RolePermission`, `UserRole`, `AccessAudit` (giữ).
- **Gói & thanh toán**:
  - `Plan` (code `FREE|PREMIUM_1M|PREMIUM_12M`, price, durationDays, features JSON)
  - `Order` (userId, planId, amount, provider, providerTxnId **unique**, status `PENDING|PAID|FAILED|REFUNDED`)
  - `Subscription` (userId, planId, status `ACTIVE|EXPIRED|CANCELED`, startAt, **expiresAt**, source `PAYMENT|ADMIN_GRANT`)
- **Từ vựng**: `Topic` (level A1–C2, accessTier), `Word` (term, ipa, partOfSpeech, meaningVi, definitionEn, example, audioUrl, imageUrl), `TopicWord`.
- **Flashcard/SRS**: `Deck` (của user hoặc hệ thống), `DeckCard`, `UserWordProgress` (easeFactor, interval, repetitions, **dueAt**, lastReviewedAt).
- **Ngữ pháp**: `GrammarLevel`, `GrammarLesson` (title, slug, contentMd, accessTier, order).
- **Bài tập**: `Question` (type `MULTIPLE_CHOICE|FILL_BLANK|REORDER|MATCHING|TRUE_FALSE` — sau thêm `LISTEN_CHOOSE|DICTATION|SPEAK_REPEAT`; **skill** `VOCAB|GRAMMAR|LISTENING|SPEAKING`; payload JSON; liên kết wordId/lessonId), `Quiz`, `QuizQuestion`, `Attempt`, `AttemptAnswer`.
- **Tiến độ**: `LessonProgress`, `DailyActivity` (streak, xp).
- **Hệ thống**: `MediaAsset`, `Notification`, `Setting`, `BackupRun`, `ActivityLog`.

> [!TIP]
> Trường `skill` + `type` + `payload JSON` của `Question` và bảng `MediaAsset` là “chỗ cắm” để thêm **Nghe/Nói** sau này mà không phải đập lại schema.

### 3.3. Luồng mua gói

```mermaid
sequenceDiagram
  participant U as User
  participant FE as Frontend
  participant API as Backend
  participant PG as Cổng thanh toán
  U->>FE: Chọn gói PREMIUM
  FE->>API: POST /api/payments/checkout
  API->>API: Tạo Order PENDING
  API-->>FE: paymentUrl
  FE->>PG: Redirect thanh toán
  PG->>API: Webhook/IPN (có chữ ký)
  API->>API: Xác minh chữ ký + số tiền, idempotent theo providerTxnId
  API->>API: Order PAID, tạo/gia hạn Subscription
  PG-->>FE: Redirect về trang kết quả
  FE->>API: GET /api/me (đã PREMIUM)
```

> [!IMPORTANT]
> Chỉ kích hoạt gói từ **webhook đã xác minh chữ ký**, không tin trang redirect phía client.

## 4. Frontend (`Frontend/`)

```text
Frontend/
├── package.json                      # workspaces: packages/*, apps/*
├── packages/ui/src/
│   ├── api.js                        # HTTP client + tự refresh token
│   ├── auth.jsx                      # AuthContext: user, role, plan, isPremium
│   ├── permissions.js                # can(), isAdmin(), hasPremium()
│   ├── components.jsx                # Button, Card, Modal, ProgressBar, AudioButton, PremiumBadge, Paywall
│   ├── theme.jsx, tokens.js, index.js
└── apps/
    ├── user/src/
    │   ├── pages/
    │   │   ├── auth/       Login, Register, VerifyEmail, ForgotPassword, ResetPassword
    │   │   ├── Dashboard            # Ôn tập hôm nay, streak, tiếp tục học
    │   │   ├── vocabulary/ Topics, TopicDetail, WordDetail
    │   │   ├── flashcards/ Decks, Review (lật thẻ, đánh giá Again/Hard/Good/Easy)
    │   │   ├── grammar/    Levels, LessonDetail
    │   │   ├── practice/   QuizPlayer, QuizResult
    │   │   ├── Progress             # Thống kê
    │   │   ├── Pricing, Checkout, PaymentResult, Billing
    │   │   ├── Profile, Settings, NotFound
    │   ├── components/     NavBar, FlashCard, QuestionRenderer (switch theo type), WordCard,
    │   │                   PremiumGate, Paywall, StreakBadge, AuthShell
    │   └── lib/            api, vocabData, grammarData, quizData, srs, useHotkeys
    ├── admin/src/
    │   ├── pages/          Dashboard (user mới, doanh thu), Users (cấp/thu hồi gói), Roles,
    │   │                   Topics, Words (import CSV/Excel), GrammarLessons (editor markdown),
    │   │                   Questions, Quizzes, Plans, Orders, Subscriptions, Media,
    │   │                   Audit, Backup, Monitoring, SystemSettings, Login, NotFound
    │   ├── components/     Layout, RequirePermission, Table, MarkdownEditor, CsvImporter
    │   └── lib/
    └── landing/app/        page.jsx (giới thiệu), pricing, Faq, sitemap.js, robots.js
```

## 5. Infra (`Infra/`)

Giữ gần như nguyên. Thay đổi: đổi bucket MinIO `trello` → `english-media` (audio, ảnh); gateway định tuyến `app.`, `admin.`, `api.`, domain chính → landing; mở webhook thanh toán qua HTTPS.

## 6. Lộ trình

| Giai đoạn | Nội dung |
|---|---|
| 1 | Auth (đăng ký/đăng nhập/xác thực email/quên MK), RBAC, seed admin |
| 2 | Từ vựng + Flashcard SRS, admin quản lý từ (import CSV) |
| 3 | Ngữ pháp + bài tập/quiz, tiến độ & streak |
| 4 | Gói, thanh toán, `requirePremium`, job hết hạn gói |
| 5 | Nghe: câu hỏi `LISTEN_CHOOSE`, `DICTATION` (audio từ MinIO / TTS) |
| 6 | Nói: ghi âm → queue → Speech-to-Text → chấm phát âm |
