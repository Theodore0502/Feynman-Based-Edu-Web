# ELIS — Tiến độ làm sạch

- [x] 1. Sao lưu 20 tệp local và kiểm tra tính toàn vẹn SQLite. Danh sách lỗi ban đầu nằm trong elis-data-review-local.csv.
- [x] 2. Chuẩn hóa tên 8 lĩnh vực, 74 môn. Khôi phục 3 môn vào CNTT theo seed cũ dưới dạng tự chọn.
- [x] 3. Dùng three-tier-curriculum.data.ts làm chuẩn cho ID chung, kể cả 95 tiêu đề khác seed cũ. Bổ sung 72 bài cho 6 môn trống. Biên tập 80 bài mẫu. Không chuyển điểm từ ID cũ sang nội dung khác.
- [x] 4. Thay 206 câu lặp. Giữ investor làm ID của Thầy Tuấn. Chuyển bộ nhớ V3 sang V4 khi đọc lần đầu, giữ nguyên V3.
- [x] 5. Kiểm tra 40 nút của đồ thị tĩnh. Giữ 31 cạnh, lưu riêng 88 cạnh thiếu nút ở elis-graph-unresolved.json.
- [x] 6. Đồng bộ seed_data.json và frontend. Kiểm tra schema riêng prisma/curriculum.prisma theo migration, không dùng db push với schema một phần.
- [x] 7. Kiểm tra truy xuất bài, persona, dữ liệu cũ, giao dịch PostgreSQL cục bộ và build.
- [ ] Sao lưu và đối chiếu Supabase khi DNS của dự án hoạt động. Schema chính của Prisma vẫn khác migration. Nếu dữ liệu có cùng ID nhưng khác nội dung, cần đối chiếu với lịch sử trước khi cập nhật.
- [ ] Duyệt chuyên môn và nguồn tham khảo từng bài, kiểm tra câu gần nghĩa và liên kết đồ thị với chương trình mới.
- [ ] Kiểm thử trình duyệt với Supabase và Gemini thực.

Chạy `npm run data:test` để kiểm tra. `npm run data:export` kiểm tra rồi tạo `scratch/elis-import.sql` mà không kết nối máy chủ. SQL nhập dữ liệu mới và thay câu lặp nếu khớp nội dung cũ. Dữ liệu khác xung đột sẽ khiến giao dịch hủy. Các migration lịch sử có lệnh xóa bảng, không dùng chúng để làm mới cơ sở dữ liệu đang có người học.