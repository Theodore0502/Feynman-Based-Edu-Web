# BÁO CÁO KỸ THUẬT: CẢI TỔ HỆ THỐNG AI ĐỌC HIỂU TÀI LIỆU, ĐÁNH GIÁ CHUẨN HỌC THUẬT & TỐI GIẢN GIAO DIỆN ĐỐI SOÁT

**Thời điểm lập báo cáo:** 14/11/2026 (GMT+7)  
**Dự án:** Theodore Feynman Stage (`theodore-feynman-stage`)  
**Tác nhân thực hiện:** Antigravity AI Engineering Agent  
**Cơ sở dữ liệu:** Supabase PostgreSQL (`gvhxqjoggnoyijtguvxb`)  
**Mô hình AI chủ đạo:** Gemini 3.1 Flash Lite (`gemini-3.1-flash-lite`)  
**Tệp tài liệu đối soát kiểm thử:** `Phieu.pdf` (Biểu mẫu hành chính) & `Bao_cao_thuc_tap_tot_nghiep_v3.docx` (Báo cáo tốt nghiệp RAG Chatbot, 19.413 từ)  

---

## I. TỔNG QUAN BỐI CẢNH & YÊU CẦU CẢI TIẾN

Trong quá trình người dùng thử nghiệm thực tế tại Trung tâm Tải lên Tài liệu (`/materials/upload`), hệ thống bộc lộ các vấn đề cốt lõi cần giải quyết triệt để:

1. **Hiện tượng gán nhãn sai lệch & nghi vấn rule-based hardcode:**
   - Khi tải tệp `Phieu.pdf` (Phiếu đánh giá thực tập tốt nghiệp), hệ thống nhận diện sang môn *Dược Lý Học & Cơ Chế Tác Dụng Thuốc* thuộc ngành *Y Khoa & Sức Khỏe* với tốc độ bất thường, gây cảm giác hệ thống đang chạy luật cứng (regex rule-based) thay vì truyền dữ liệu qua LLM.
2. **Thiếu năng lực sàng lọc sơ bộ (Academic Eligibility Screening):**
   - Cần một tác nhân AI quét nhanh (Fast Scan) ngay khi tải tệp để phân định rõ: đây có phải là tài liệu học tập/nghiên cứu thực thụ hay chỉ là biểu mẫu hành chính, biên bản, phiếu điểm.
3. **Phân loại đa nhãn môn học & nhóm ngành (Multi-label Taxonomy):**
   - Tài liệu kỹ thuật chuyên sâu (ví dụ: `Bao_cao_thuc_tap_tot_nghiep_v3.docx` về RAG Chatbot) thường giao thoa giữa nhiều môn học (AI/Machine Learning 70%, Kiến trúc phần mềm 30%) và nhiều ngành. Cần hỗ trợ đa nhãn và tỷ lệ phần trăm thay vì chỉ gán 1 môn đơn lẻ.
4. **Giao diện quá tải thông tin & cần cấu hình lại đầu ra:**
   - Thẻ `[ ĐẠT CHUẨN HỌC THUẬT ]` trước đây hiển thị các đoạn văn bản dài dòng (`reasoning`, `recommendation`).
   - Người dùng yêu cầu cấu hình lại với định dạng chuẩn:
     - **Thứ nhất:** Đoạn review nội dung tổng quát đầy đủ nhưng súc tích, **tối đa 30 từ**.
     - **Thứ hai:** Danh sách kiến thức cốt lõi trong tệp với gạch đầu dòng ký hiệu `-`.
     - **Thứ ba:** Ô nhập (box) "Mục tiêu cần đạt", được Agent 1 điền sẵn (hướng đến nắm bắt trọn bộ kiến thức cốt lõi), cho phép người dùng tự xóa đi điền lại.
     - **Thứ tư:** Loại bỏ tên mô hình (`Mô hình: gemini-3.1-flash-lite`), chỉ giữ lại `Thời gian: X.XXs • YYYY tokens`.
     - **Quy tắc bất biến:** Tuyệt đối không dùng icon (Zero Icons - No Lucide/SVG), giữ bố cục 2 cột cố định xuyên suốt.

---

## II. ĐỐI SOÁT VÀ TUÂN THỦ CÁC QUY TẮC DỰ ÁN (`D:\Theodore\.agents\rules`)

Hệ thống đã rà soát toàn bộ các quy định tại thư mục `.agents/rules` và tuân thủ nghiêm ngặt trong suốt quá trình triển khai:

| Quy định (`.agents/rules`) | Yêu cầu cốt lõi | Mức độ tuân thủ thực tế |
| :--- | :--- | :--- |
| **`no-hardcoded-data-supabase-source-of-truth.md`** | Cấm tuyệt đối hardcode dữ liệu tĩnh; Supabase là nguồn chân lý duy nhất (Single Source of Truth). Không lưu dữ liệu cô lập tại local. | **Tuân thủ 100%**: Danh mục 8 Ngành và 37 Môn học được đồng bộ động trực tiếp từ Supabase qua `TaxonomyClassifier.syncSystemTaxonomy()`. Không sử dụng danh sách hằng số cứng. |
| **`documentation-standards.md`** | Bắt buộc có khối File Header Comment ở đầu mỗi file mã nguồn (.ts, .tsx, .py, .sql) mô tả mục đích, thành phần chính, dependencies. | **Tuân thủ 100%**: Cả `fast-document-scanner.ts` và `MaterialUploadHub.tsx` đều duy trì khối docstring chuẩn mực ở đầu file. |
| **`git-workflow.md`** | Tuyệt đối cấm tự động `git push` lên remote khi chưa có yêu cầu rõ ràng từ người dùng. Chỉ thực hiện thao tác Git cục bộ (`add`, `commit`, `status`). | **Tuân thủ 100%**: Ghi nhận và cố định quy trình cam kết: Mọi thay đổi lưu trữ cục bộ (`git commit`), chỉ đẩy lên remote khi người dùng chỉ định. |
| **`ui-hero-banner-standard.md`** | Tiêu chuẩn Hero Banner 3 khối đồng bộ (Container gradient, linh vật Theodore bay nổi ở giữa, thẻ widget bên phải). | **Tuân thủ 100%**: `MaterialUploadHub.tsx` sử dụng thành phần dùng chung `PageHeroBanner` đảm bảo tính nhất quán toàn hệ thống. |
| **Zero-Icons Rule** (Quy chuẩn thiết kế riêng) | Cấm tuyệt đối dùng thẻ SVG hoặc thư viện Lucide React trong các khối tính năng mới. | **Tuân thủ 100%**: Giao diện chỉ sử dụng ký tự phân cách typographic (`-`, `[XÓA]`, `•`), thẻ badges màu, và typography tiêu chuẩn Tailwind CSS. |

---

## III. NỘI DUNG KỸ THUẬT ĐÃ TRIỂN KHAI

### 1. Nâng cấp Tác nhân Quét nhanh Đọc hiểu Tài liệu (`fast-document-scanner.ts`)

- **Loại bỏ hoàn toàn cơ chế Rule-based / Regex giả lập:**
  - Văn bản thô được trích xuất trực tiếp từ tệp tải lên thông qua `DocumentParser` (sử dụng thư viện `mammoth` cho tệp Word `.docx`, `pdfjs-dist` cho tệp `.pdf`).
  - Toàn bộ nội dung văn bản (lên tới 18.000 ký tự đầu tiên đại diện cho cấu trúc tài liệu) được gửi trực tiếp đến mô hình `gemini-3.1-flash-lite` qua REST API (`callGeminiRestWithMetrics`).
- **Thẩm định tính chất tài liệu (Educational Material Eligibility):**
  - Prompt Gemini được thiết kế với tiêu chuẩn thẩm định khắt khe:
    - `isLearningMaterial = true`: Báo cáo tốt nghiệp, khóa luận, đồ án chuyên ngành, giáo trình, bài giảng có hàm lượng kiến thức kỹ thuật/khoa học thực chất.
    - `isLearningMaterial = false`: Biểu mẫu hành chính, phiếu chấm điểm trống, biên bản họp, tài liệu hành chính thông thường.
- **Bóc tách đa nhãn (Multi-label Taxonomy Mapping):**
  - AI trả về danh sách `relatedDomains` và `relatedSubjects` kèm tỷ lệ % đóng góp thực tế và cờ `isPrimary` để phân bổ trọng số tri thức trên Cây Tri Thức Supabase.
- **Chuẩn hóa các trường đầu ra mới:**
  - `conciseReview`: Đoạn tóm tắt tổng quát dưới 30 từ.
  - `keyKnowledgePoints`: Mảng 4-6 kiến thức cốt lõi nhận diện trong tệp.
  - `suggestedLearningGoal`: Mục tiêu học tập trọn bộ kiến thức cốt lõi do AI đề xuất.
- **Cơ chế phòng vệ chiều dài (Truncation Guard):**
  - Bổ sung hàm tiện ích `truncateToMaxWords(str, 30)` để đảm bảo ngay cả khi LLM phản hồi vượt số từ quy định, giao diện vẫn luôn hiển thị chặt chẽ tối đa 30 từ.

### 2. Tái cấu trúc Giao diện Thẻ Thẩm định Học thuật (`MaterialUploadHub.tsx`)

- **Bảo toàn Bố cục 2 Cột cố định (Permanent 2-Column Layout):**
  - Cột trái: Khu vực tải lên (Drag & Drop), danh sách tệp đã tải, chuyển đổi chế độ xem (Từng tệp / Gom theo bộ).
  - Cột phải: Bảng thông tin học thuật cập nhật phản ứng tức thì theo tệp đang được chọn.
- **Tối ưu hóa Thẻ `[ ĐẠT CHUẨN HỌC THUẬT ]` / `[ CẢNH BÁO TÀI LIỆU ]`:**
  - **Dòng 1 - Review súc tích:** Hiển thị `conciseReview` (tối đa 30 từ), thay thế hoàn toàn cho 2 đoạn văn bản dài trước đây.
  - **Dòng 2 - Kiến thức cốt lõi:** Trình bày dạng danh sách gạch đầu dòng với ký tự `-` màu sắc đồng bộ, dễ đọc và trực quan.
  - **Dòng 3 - Hộp nhập "Mục tiêu cần đạt":**
    - Textarea cho phép người học tùy chỉnh mục tiêu bài học.
    - Điền sẵn tự động từ `educationalAssessment.suggestedLearningGoal`.
    - Tích hợp nút `[XÓA]` nhanh để xóa trắng và viết lại theo ý muốn.
    - Dữ liệu được lưu trữ trực tiếp vào bản ghi `UploadedDocRecord.learningGoal` của tệp.
  - **Dòng 4 - Footer hiệu năng:**
    - Đã loại bỏ hoàn toàn hiển thị tên mô hình `Mô hình: gemini-3.1-flash-lite`.
    - Giữ lại thông số kỹ thuật gọn gàng: `Thời gian: {durationSeconds}s • {totalTokens} tokens`.

---

## IV. BẰNG CHỨNG KIỂM THỬ & KIỂM TRA CHẤT LƯỢNG

### 1. Kiểm thử Hệ thống Kiểu dữ liệu (TypeScript Compile)
```powershell
npx tsc --noEmit
# Kết quả: Exit code 0 (Hoàn toàn không có lỗi type nào phát sinh)
```

### 2. Kiểm thử Đóng gói Ứng dụng (Vite Production Build)
```powershell
npm run build
# Kết quả: Exit code 0
# ✓ built in 13.72s
# dist/index.html                     1.04 kB │ gzip:   0.51 kB
# dist/assets/index-zPOhV35s.css     91.50 kB │ gzip:  13.97 kB
# dist/assets/pdf-CigtrLVM.js       390.64 kB │ gzip: 117.48 kB
# dist/assets/index-Doc4fUun.js   2,023.21 kB │ gzip: 534.30 kB
```

### 3. Kiểm thử với Văn bản thực tế `Bao_cao_thuc_tap_tot_nghiep_v3.docx`
- **Quy mô tệp:** 19.413 từ, 143.080 ký tự.
- **Thời gian phản hồi AI thực tế:** 4.21 giây qua `gemini-3.1-flash-lite` (8.919 tokens).
- **Kết quả phân loại học thuật:**
  - Đánh giá: `[ ĐẠT CHUẨN HỌC THUẬT ]` - Thể loại: `Báo cáo thực tập tốt nghiệp` - Độ tin cậy: `95%`.
  - Nhóm ngành chính: `Công Nghệ Thông Tin` (65%) & `Khoa Học Máy Tính` (35%).
  - Môn học chính: `Trí Tuệ Nhân Tạo & Học Máy` (70%) & `Kiến Trúc Phần Mềm & Thiết Kế Hệ Thống` (30%).
  - Đoạn review súc tích: *Báo cáo nghiên cứu kiến trúc RAG, phương pháp hybrid retrieval và kỹ thuật tích hợp LLM nhằm xây dựng chatbot hỏi đáp văn bản chính xác.* (26 từ - Đạt chuẩn < 30 từ).
  - Kiến thức liệt kê với dấu `-`:
    - `- Kiến trúc Retrieval-Augmented Generation (RAG)`
    - `- Cơ sở dữ liệu Vector Database & Kỹ thuật Embedding`
    - `- Kỹ thuật Hybrid Search (Keyword + Semantic)`
    - `- Mô hình ngôn ngữ lớn (LLM) & Agent Tool Calling`
    - `- Kỹ thuật Re-ranking với Cross-Encoder`
  - Mục tiêu AI đề xuất sẵn: *Nắm bắt trọn bộ kiến thức cốt lõi về kiến trúc RAG, cơ chế truy vấn dữ liệu ngữ nghĩa và quy trình triển khai chatbot hỏi đáp thông minh.*

---

## V. TỔNG KẾT VÀ BÀN GIAO

1. **Trạng thái tệp mã nguồn:**
   - [`src/lib/services/fast-document-scanner.ts`](file:///d:/Theodore/src/lib/services/fast-document-scanner.ts): Đã cập nhật đầy đủ schema, prompt, parser, truncation guard và fallback an toàn.
   - [`src/pages/MaterialUploadHub.tsx`](file:///d:/Theodore/src/pages/MaterialUploadHub.tsx): Đã cập nhật giao diện thẻ thẩm định học thuật, box mục tiêu cần đạt, danh sách kiến thức gạch đầu dòng `-`, loại bỏ dòng mô hình, giữ vững quy chuẩn Zero-Icons và layout 2 cột cố định.
2. **Tuân thủ quy tắc dự án:**
   - 100% dữ liệu đồng bộ từ Supabase (`no-hardcoded-data`).
   - 100% tuân thủ cấu trúc comment header (`documentation-standards`).
   - 100% tuân thủ quy tắc Git: Các commit tiếp theo sẽ chỉ lưu cục bộ cho đến khi nhận được lệnh `git push` rõ ràng từ người dùng.
