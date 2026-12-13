# Hướng dẫn sử dụng MentalS (Dành cho Người dùng cuối)

**MentalS** là nền tảng hỗ trợ sức khỏe tinh thần học đường với không gian an toàn, riêng tư và bảo mật theo từng trường.

---

## 1. Đăng nhập & Đăng ký (`/login`)
- **Đăng nhập:** Nhập **Mã trường** (VD: `DEMO-HS-01`), **Tên đăng nhập** và **Mật khẩu**.
- **Đăng ký học sinh:** Chuyển sang tab **Đăng ký học sinh** để tự tạo tài khoản `STUDENT` mới (hệ thống không cho tự chọn role khác).
- **Dùng ẩn danh:** Học sinh có thể vào thẳng **Boxchat** (`/chat`) để trò chuyện mà không cần đăng nhập.

---

## 2. Chức năng dành cho Học sinh (`STUDENT`)

### Góc Kiến thức (`/knowledge` & `/knowledge/[slug]`)
- Tìm kiếm bài viết theo từ khóa hoặc lọc theo chủ đề (*Áp lực học tập*, *Cảm xúc & Bản thân*, *Gia đình & Bạn bè*, *Kỹ năng vượt qua khủng hoảng*).
- Đọc bài viết chi tiết định dạng Markdown; cuối bài có nút **Trò chuyện ngay** để kết nối sang Boxchat.

### Boxchat Chuyên gia (`/chat`)
- Kết nối AI (RAG từ 6 tài liệu chuyên môn tâm lý học đường + Few-shot prompting) để trả lời đồng cảm, sát thực tế.
- **Bảo mật & Ẩn danh:** Nội dung trò chuyện chỉ tồn tại trong phiên hiện tại, không lưu DB và không role nào đọc được. Bấm **Làm mới** để xóa phiên.

### Thang đo Tâm lý (`/assessment`)
- Xem **Intro Card** (Tác giả, Số lượng câu hỏi, Mục đích) trước khi bắt đầu.
- Làm bài ở chế độ tập trung (**Focus Mode**, 1 câu/lần, có thanh tiến trình).
- **Trả kết quả tức thì** sau khi nộp bài: hiển thị điểm số, biểu đồ trực quan, phân loại 3 tiểu mục **DASS-21** (*Trầm cảm / Lo âu / Stress*) và 3 gợi ý hành động tiếp theo.

### Đặt lịch Tham vấn 1-1 (`/appointments`)
- Giao diện chọn khung giờ trực quan kiểu đặt vé: ô sáng là giờ trống, ô tối/gạch ngang là **Đã có lịch** (không thể đặt trùng).
- Điền thông tin tối giản (có thể dùng **Biệt danh**) và nhận mã lịch hẹn ngay sau khi xác nhận.

---

## 3. Chức năng dành cho Chuyên viên Tâm lý (`COUNSELOR` tại `/admin`)
- **Tab Góc Kiến thức:** Tạo/chỉnh sửa bài viết, upload ảnh bìa, xem trước (Preview), và gửi duyệt/phê duyệt (`submit` → `approve`).
- **Tab Lịch Tư vấn:**
  - Xem danh sách lịch hẹn của học sinh (chỉ `COUNSELOR` mới xem được thông tin lịch hẹn).
  - Nhận **thông báo real-time (SSE)** khi có lịch hẹn mới và xem danh sách **Nhắc lịch hôm nay**.
  - Xác nhận / Hoàn thành / Hủy lịch hẹn, mở khung giờ trống hoặc khóa lịch bận thủ công.

---

## 4. Chức năng dành cho Quản trị viên (`ADMIN` tại `/admin`)
- **Tab Góc Kiến thức:** Tạo/sửa bài viết, upload ảnh bìa, xem trước, và **Xuất bản** (`PUBLISHED`). Có nút **Hướng dẫn đăng bài** tích hợp.
- **Tab Thang đo Tâm lý:** Bật/ẩn thang đo, sửa tiêu đề/mô tả, và chỉnh sửa/thêm/xóa **bộ câu hỏi + đáp án** (tự động nâng version nếu thang đo đã có người làm bài).
- **Tab Quản lý Tài khoản:** Cấp tài khoản mới, tìm kiếm, đổi Role trực tiếp và Khóa / Mở khóa tài khoản (`ACTIVE` ↔ `SUSPENDED`).

---

## 5. Chức năng dành cho Ban Giám Hiệu (`PRINCIPAL` tại `/dashboard`)
- Xem số liệu tổng hợp toàn trường (tổng học sinh, tổng lịch hẹn, sự kiện an toàn).
- Hệ thống tự động ẩn các nhóm có số lượng `< 5` để chống tái nhận diện học sinh.

---

## 6. Đăng xuất / Đổi tài khoản
- Bấm nút **Đăng xuất (`ROLE`)** ở góc phải thanh điều hướng để thoát phiên hiện tại và quay về `/login`.
