# English Practice Platform

Nền tảng học tiếng Anh tập trung vào **Từ vựng (Flashcard SRS)** và **Ngữ pháp + Bài tập**, thiết kế sẵn để mở rộng **Nghe / Nói** ở giai đoạn sau.

## Phân quyền & gói
- **ADMIN / EDITOR**: toàn quyền truy cập nội dung, không cần mua gói.
- **USER (Miễn phí)**: xem chủ đề / bài ngữ pháp `FREE`, giới hạn `FREE_DAILY_REVIEWS` (mặc định 20) lượt ôn flashcard mỗi ngày.
- **USER (Nâng cao)**: mở khóa toàn bộ nội dung `PREMIUM` và ôn tập không giới hạn sau khi thanh toán thành công (hoặc được Admin cấp thủ công).

## Chạy local
1. Bật PostgreSQL (qua Docker):
   ```bash
   cd Infra
   docker compose up -d postgres redis minio
   ```
2. Khởi tạo DB và chạy Backend:
   ```bash
   cd Backend
   cp .env.example .env
   npm install
   npx prisma migrate dev --name init
   npm run db:seed
   npm run dev
   ```
   Tài khoản admin mặc định trong `.env.example`: `admin@example.com` / `Admin@123456`.
3. Chạy Frontend:
   ```bash
   cd Frontend
   npm install
   npm run dev:user   # http://localhost:5173
   npm run dev:admin  # http://localhost:5174
   ```

## Kiểm thử
```bash
cd Backend
npm test
```
