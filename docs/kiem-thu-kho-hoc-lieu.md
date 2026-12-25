# Kiểm thử kho học liệu ELIS

## Đăng nhập
Ba tài khoản thử dùng email thuộc miền example.com, đã xác nhận trong Supabase Auth. Các hộp thư này không nhận email khôi phục. Trên máy của Tùng, dùng PowerShell tại D:\ELIS để xem thông tin đăng nhập riêng.

```powershell
.\scratch\Show-ELIS-Accounts.ps1
```

Đăng nhập bằng email ở trang /auth. Các nút tài khoản mẫu cũ chỉ dành cho trải nghiệm học viên cục bộ. Vai trò thật do elis_private.staff quản lý. Người không có mục trong bảng này là learner. Không đọc vai trò từ metadata mà người dùng tự sửa.

## Kịch bản demo
1. Learner mở /library, tạo môn bằng cách nhập tên ở bài đầu tiên hoặc tải tài liệu từ /materials/upload. Bản đồ cá nhân tại /library?view=graph hiển thị môn, bài và các khái niệm.
2. Chọn Đề xuất công khai, chọn môn đích, nhờ AI đọc trước rồi gửi. Gemini nhận nội dung cần thẩm định. Phản hồi do trình duyệt gửi lên chỉ có tính tham khảo.
3. Curator mở /curator/validation. Kiểm tra bản gửi rồi trả lại kèm lý do hoặc duyệt. Tác giả không tự duyệt. Bài được duyệt có ID community- ghép với UUID của bản riêng.
4. Tác giả sửa bản riêng, xem lại lịch sử và gửi phiên bản mới. Admin có thể kiểm duyệt phiên bản mới. Bản đã công khai giữ nguyên đến khi có phê duyệt mới.
5. Khi xóa bản riêng, lịch sử đã gửi và bản đã công khai vẫn được lưu. Rút yêu cầu trước khi xóa bài đang chờ.

## Đã kiểm tra
- Đăng nhập cả ba vai trò bằng Supabase Auth và Chrome.
- Tải DOCX mẫu, tạo bài, mở bài từ bản đồ cá nhân, đọc trước với Gemini, trả bài và xem lịch sử.
- Kiểm thử Data API với ba phiên độc lập và khách. Đã kiểm tra cách ly bản riêng, chặn giả mạo chủ sở hữu, chặn tự duyệt, rút yêu cầu, gửi lại, duyệt hai phiên bản, sửa và xóa bản riêng.
- Sau khi dọn dữ liệu thử còn 1.048 bài công khai. Nhật ký hoạt động chung audit_logs chưa có trên Supabase. Lịch sử duyệt dùng lesson_submissions riêng.

## Triển khai
Migration 20261225_library.sql đã được áp dụng trên dự án Supabase này. Không chạy lại. Khi cài trên dự án khác, cần có schema học liệu dạng TEXT, persona_drill_questions và Supabase Auth. Bảng quyền không được cung cấp qua API công khai. Các tài khoản thử không nằm trong mã frontend.
