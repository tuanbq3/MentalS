# MentalS — Nền tảng Hỗ trợ Sức khỏe Tinh thần Học đường

Hệ thống monorepo gồm:
- **Backend (`apps/api`):** NestJS, TypeScript, Prisma, PostgreSQL, REST + Swagger (`/api/docs`).
- **Frontend (`apps/web`):** Next.js 15 (App Router), TypeScript, Tailwind CSS, Zustand, Recharts.

---

## 1. Yêu cầu môi trường (Prerequisites)

- **Node.js:** v20+ (khuyến nghị v24+)
- **PostgreSQL:** PostgreSQL 16+ (local hoặc Docker)

---

## 2. Hướng dẫn Setup lần đầu

### Bước 1: Cài đặt dependencies
Mở terminal tại thư mục gốc `MentalS`:
```powershell
npm.cmd install
```

### Bước 2: Cấu hình biến môi trường (`.env`)
Copy `.env.example` thành `.env` ở thư mục gốc và `apps/api/.env`:
```powershell
Copy-Item .env.example .env
Copy-Item .env.example apps\api\.env
```
Cập nhật `DATABASE_URL` trong cả 2 file cho khớp với PostgreSQL của bạn, ví dụ:
```env
DATABASE_URL="postgresql://postgres:1201@localhost:5432/mentals?schema=public"
JWT_ACCESS_SECRET="change-me-access-secret-min-32-chars"
JWT_REFRESH_SECRET="change-me-refresh-secret-min-32-chars"
PORT=3001
CORS_ORIGIN="http://localhost:3000"
NEXT_PUBLIC_API_URL="http://localhost:3001"
# Tùy chọn (cho AI Chat thật với Gemini 2.5 Flash):
# GEMINI_API_KEY="your-gemini-api-key"
```

### Bước 3: Khởi tạo Database & Seed dữ liệu mẫu
**Cách A — Dùng Prisma migrate + seed:**
```powershell
npm.cmd --workspace=apps/api run prisma:generate
npm.cmd --workspace=apps/api run prisma:migrate -- --name init
npm.cmd --workspace=apps/api run prisma:seed
```

**Cách B — Import trực tiếp từ file backup SQL (`backup_mentals.sql`):**
Tạo database `mentals` trống trong PostgreSQL rồi chạy:
```powershell
psql -h localhost -p 5432 -U postgres -c "CREATE DATABASE mentals;"
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" -h localhost -p 5432 -U postgres -d mentals -f apps\api\prisma\backup_mentals.sql
npm.cmd --workspace=apps/api run prisma:generate
```

---

## 3. Khởi chạy hệ thống

### Cách 1: Chạy đồng thời BE & FE bằng `start.bat`
Double-click vào file **`start.bat`** ở thư mục gốc (hoặc chạy `.\start.bat` trong terminal). Script sẽ mở 2 cửa sổ riêng biệt cho Backend (`http://localhost:3001`) và Frontend (`http://localhost:3000`).

### Cách 2: Chạy thủ công từng phần
```powershell
# Terminal 1 - Backend
npm.cmd run dev:api

# Terminal 2 - Frontend
npm.cmd run dev:web
```

---

## 4. Tài khoản Demo mặc định
- **Mã trường:** `DEMO-HS-01`
- **Mật khẩu chung:** `DemoPass123!`
- **Các tài khoản:**
  - `student1` (`STUDENT`)
  - `teacher1` (`TEACHER`)
  - `counselor1` (`COUNSELOR`)
  - `principal1` (`PRINCIPAL`)
  - `admin1` (`ADMIN`)

---

## 5. Kiểm tra chất lượng code
```powershell
npm.cmd run typecheck
npm.cmd run test:api
```

---

## 6. Import dữ liệu RAG từ 6 file PDF (`backup_pdf_chunks.sql`)
Sau khi đã có schema (từ `prisma:migrate` hoặc `backup_mentals.sql`), chạy lệnh sau để nạp sẵn 1,429 đoạn kiến thức PDF vào bảng `DocumentChunk` mà không cần chạy lại `ingest-pdfs.ts`:
```powershell
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" -h localhost -p 5432 -U postgres -d mentals -f apps\api\prisma\backup_pdf_chunks.sql
```
