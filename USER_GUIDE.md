# Hướng dẫn sử dụng MentalS (Dành cho Người dùng cuối)

**MentalS** là nền tảng hỗ trợ sức khỏe tinh thần học đường với không gian an toàn, riêng tư và dễ sử dụng.

---

## 1. Đăng nhập hệ thống
1. Truy cập trang chủ và bấm **Đăng nhập** (`/login`).
2. Nhập **Mã trường** (VD: `DEMO-HS-01`), **Tên đăng nhập** và **Mật khẩu** do nhà trường cấp.
3. Sau khi đăng nhập, thanh điều hướng phía trên sẽ hiển thị các chức năng phù hợp với vai trò của bạn.

---

## 2. Luồng sử dụng dành cho Học sinh (`STUDENT`)

### Bước 1: Tìm hiểu qua Góc Kiến thức (`/knowledge`)
- Tìm kiếm bài viết theo từ khóa hoặc lọc theo các chủ đề (*Áp lực học tập*, *Cảm xúc & Bản thân*, *Gia đình & Bạn bè*, *Kỹ năng vượt qua khủng hoảng*).
- Bấm vào từng thẻ bài viết để đọc nội dung chi tiết. Cuối mỗi bài có nút **Trò chuyện ngay** nếu bạn muốn chia sẻ thêm.

### Bước 2: Tâm sự với Boxchat Chuyên gia (`/chat`)
- Chọn nhanh một **Chủ đề gợi ý** hoặc tự gõ điều bạn đang bận tâm.
- **Bảo mật & Ẩn danh:** Nội dung trò chuyện chỉ tồn tại trong phiên hiện tại, không bị lưu trữ và không ai khác (kể cả giáo viên hay admin) có thể đọc.
- Bấm **Làm mới** bất cứ lúc nào để xóa lịch sử phiên trên màn hình.

### Bước 3: Tự đánh giá qua Thang đo Tâm lý (`/assessment`)
- Chọn bài test phù hợp (VD: *DASS-21*, *Căng thẳng học đường*) và bấm **Bắt đầu làm bài**.
- Trả lời từng câu hỏi trong chế độ tập trung (Focus Mode), theo dõi tiến trình qua thanh phần trăm phía trên.
- Xem kết quả tổng quan bằng biểu đồ trực quan cùng 3 gợi ý hành động tiếp theo: đọc bài viết, mở Boxchat hoặc đặt lịch gặp chuyên viên.

### Bước 4: Đặt lịch Tham vấn 1-1 (`/appointments`)
- Chọn **Ngày** và **Khung giờ trống** phù hợp ở cột bên trái.
- Điền thông tin tối giản ở cột bên phải (có thể dùng **Biệt danh** nếu muốn ẩn danh) và phương thức liên hệ ưu tiên.
- Bấm **Xác nhận đặt lịch hẹn** để nhận mã lịch hẹn.

---

## 3. Luồng dành cho Chuyên viên & Quản trị (`COUNSELOR` / `ADMIN`)
- Truy cập mục **Quản trị** (`/admin`) trên thanh điều hướng.
- **Quản lý bài viết (CMS):** Tạo bài viết mới (`DRAFT`), chỉnh sửa nội dung, upload ảnh bìa, và chuyển trạng thái theo quy trình: **Gửi duyệt** (`REVIEW`) → **Duyệt** (`APPROVED`) → **Xuất bản** (`PUBLISHED`, dành cho `ADMIN`).
- **Cấp tài khoản (`ADMIN`):** Tạo tài khoản mới cho học sinh, giáo viên, chuyên viên hoặc ban giám hiệu trong trường.

---

## 4. Luồng dành cho Ban Giám Hiệu (`PRINCIPAL`)
- Truy cập mục **Dashboard** (`/dashboard`) trên thanh điều hướng.
- Xem các chỉ số tổng hợp toàn trường (tổng học sinh, tổng lịch hẹn, sự kiện an toàn). Hệ thống tự động ẩn các nhóm có số lượng `< 5` để bảo vệ quyền riêng tư của học sinh.

---

## 5. Đăng xuất / Đổi tài khoản
- Bấm nút **Đăng xuất (`ROLE`)** ở góc phải thanh điều hướng để thoát phiên hiện tại và quay về trang `/login`.
