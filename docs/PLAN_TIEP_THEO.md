# Kế hoạch triển khai tiếp theo — Dự án ELIS

> Cập nhật: 25/12/2026  
> Trạng thái nền tảng: Đã hoàn tất làm sạch dữ liệu (9 lĩnh vực, 75 môn, 90 liên kết, 1.048 bài học, 400 Quick Drill), đồng bộ Supabase, bật RLS toàn bộ 17 bảng `public`, hoàn thiện luồng Personal/Public Knowledge 3 role (`learner`, `curator`, `admin`) và cấp quyền cho 3 tài khoản test mới (`admin123@elis.edu.vn`, `curator123@elis.edu.vn`, `learn123@elis.edu.vn`).

---

## Giai đoạn 1 — Kiểm thử & Dọn tài khoản (Ưu tiên ngay)
- [ ] **Kiểm thử luồng 3 role trên giao diện web** (`npm run dev`):
  - Đăng nhập `learn123@elis.edu.vn` (`learner`): tạo bài học cá nhân ở `/library`, upload tài liệu ở `/materials/upload`, học từ bản đồ cá nhân, gửi đề xuất công khai kèm AI đọc sơ bộ.
  - Đăng nhập `curator123@elis.edu.vn` (`curator`): vào `/curator/validation`, kiểm tra từ chối kèm lý do, sau đó duyệt phiên bản gửi lại lên kho công khai (`community-<uuid>`).
  - Đăng nhập `admin123@elis.edu.vn` (`admin`): kiểm tra quyền quản trị tại `/admin/curriculum` và `/curator/validation`.
- [ ] **Dọn dữ liệu test & tài khoản dư thừa**:
  - Xóa dữ liệu thử nghiệm phát sinh sau khi test xong để giữ kho công khai sạch ở mức `1.048` bài.
  - Xác nhận có giữ lại hay xóa nhóm tài khoản test cũ (`elis.learner.*@example.com`, `elis.curator.*@example.com`, `elis.admin.*@example.com`) trong Supabase Auth.

---

## Giai đoạn 2 — Vá lỗi hạ tầng & Nhật ký hệ thống (`audit_logs`)
- [ ] **Khắc phục lỗi 404 của `audit_logs` trên Supabase**:
  - Tạo migration SQL cho bảng `public.audit_logs` (cột `id`, `user_id`, `action`, `target_type`, `target_id`, `metadata`, `created_at`).
  - Thiết lập RLS cho `audit_logs`: người dùng chỉ xem được log của chính mình (hoặc `admin` xem toàn bộ), chỉ cho phép `authenticated` insert log gắn với `auth.uid()`.
  - Áp dụng migration lên Supabase và kiểm tra lại trong Network/Console để không còn lỗi 404.

---

## Giai đoạn 3 — Nâng cấp chất lượng học thuật & Rubric AI (Data Cleaning V2)
Hiện tại trên kho 1.048 bài học / 3.986 lượt khái niệm:
- Mới có `128/3.986` khái niệm có giải thích riêng (~3,2%).
- Mới có `58/1.048` bài có tài liệu đọc thêm (`lesson-reading.ts`).
- Mới có `21/1.048` bài có bộ định nghĩa & ví dụ biên tập riêng (`lesson-notes.ts`).

Công việc cần làm:
- [ ] **Chuẩn hóa 10 thành phần cho các bài học trọng tâm (ưu tiên các môn demo đồ án thuộc CNTT / KHMT / KTPM)**:
  - Định nghĩa chuẩn, ví dụ theo phương pháp Feynman, hiểu lầm phổ biến, và rubric đánh giá để AI đối chiếu chính xác hơn khi chấm điểm.
- [ ] **Mở rộng độ phủ `lesson-notes.ts` và `lesson-reading.ts`**:
  - Bổ sung theo từng batch môn học, chạy `npm run data:audit` và `npm run data:test` sau mỗi batch.
- [ ] **Rà soát Knowledge Graph**:
  - Xử lý 88 cạnh còn thiếu nút trong `reports/elis-graph-unresolved.json` để đồng bộ với chương trình 75 môn hiện tại.

---

## Giai đoạn 4 — Hoàn thiện báo cáo đồ án & Triển khai (Deploy)
- [ ] **Cập nhật báo cáo tốt nghiệp** (`Bao_Cao_Thuc_Tap_Tot_Nghiep_ELIS.md`, `chuong3.md`):
  - Đồng bộ số liệu mới nhất: 9 lĩnh vực, 75 môn, 1.048 bài học, 400 câu Quick Drill.
  - Bổ sung mô hình **Personal Knowledge vs. Public Knowledge**, quy trình kiểm duyệt 3 role (`learner`, `curator`, `admin`), và cơ chế bảo mật RLS với `elis_private.staff`.
- [ ] **Chuẩn bị Deploy Production**:
  - Kiểm tra biến môi trường (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, cấu hình Gemini API / proxy backend nếu cần ẩn key phía client).
  - Chạy `npm run build`, deploy frontend lên hosting (Vercel/Cloudflare Pages) và kiểm thử lại end-to-end trên môi trường production.
