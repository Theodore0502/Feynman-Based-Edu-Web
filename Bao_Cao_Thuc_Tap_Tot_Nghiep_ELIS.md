BỘ CÔNG THƯƠNG
TRƯỜNG ĐẠI HỌC ĐIỆN LỰC
KHOA ĐIỆN TOÁN VÀ CÔNG NGHỆ SỐ NĂNG LƯỢNG

---

# BÁO CÁO THỰC TẬP TỐT NGHIỆP

**ĐỀ TÀI: NGHIÊN CỨU VÀ XÂY DỰNG HỆ THỐNG CHATBOT HỎI ĐÁP ĐA TÀI LIỆU DỰA TRÊN RAG**

- **Giảng viên hướng dẫn**: TS. LÊ HOÀN
- **Sinh viên thực hiện**: NGUYỄN HOÀNG THANH TÙNG
- **Mã sinh viên**: 22810310248
- **Ngành**: CÔNG NGHỆ THÔNG TIN
- **Chuyên ngành**: CÔNG NGHỆ PHẦN MỀM
- **Lớp**: D17CNPM4
- **Khóa**: 2022 - 2027

**Hà Nội, tháng 11 năm 2026**

---

## ĐỀ CƯƠNG THỰC TẬP TỐT NGHIỆP

1. **Tên đề tài**: Nghiên cứu và xây dựng hệ thống chatbot hỏi đáp đa tài liệu dựa trên RAG.
2. **Sinh viên thực hiện**:
   - Họ và tên: Nguyễn Hoàng Thanh Tùng
   - MSSV: 22810310248
   - Số điện thoại: 0969386663
   - Email: tung2004nguyen52@gmail.com
   - Lớp: D17CNPM4
   - Chuyên ngành: Công nghệ Phần mềm
3. **Giảng viên hướng dẫn**:
   - Họ và tên: Lê Hoàn
   - Học vị: Tiến Sĩ
   - Số điện thoại: 0918301081
   - Email: hoanle@epu.edu.vn
   - Đơn vị công tác: Khoa Công nghệ thông tin, Trường Đại học Điện lực.
4. **Mô tả tóm tắt đề tài**:
   Đề tài nghiên cứu ứng dụng phương pháp học tập đảo ngược Feynman (Learning by Teaching) kết hợp phương pháp phản biện Socrates (Socratic Probing) và các mô hình ngôn ngữ lớn (LLM - Gemini Flash-Lite) để giải quyết hiện tượng "ảo tưởng thấu suốt" (Illusion of Explanatory Depth) trong đào tạo Công nghệ Thông tin. Hệ thống cho phép người học đóng vai trò giảng giải viên, chủ động trình bày khái niệm cho các Persona AI đóng vai người nghe tò mò thông qua văn bản hoặc giọng nói thời gian thực (Web Speech API). Hệ thống bao gồm:
   - **Động cơ phân tích ngầm thời gian thực (Real-time Analytical Engine)**: Phát hiện thuật ngữ kỹ thuật chưa giải thích bình dân (`JargonDetector`), vạch ra các bước nhảy cóc tư duy (`LogicGapFinder`) và tính điểm sáng rõ (`ClarityEvaluator`).
   - **Kiến trúc tác nhân Socratic đa vai (Multi-Persona Socratic Agents)**: 4 hình tượng người nghe với lăng kính nhận thức chuyên biệt (Bé Bắp 10 tuổi ELI5, Chị Mai nhân sự HR, Bác Năm nông dân Nam Bộ, Thầy Tuấn giảng viên IT lão luyện) với quy tắc danh xưng và phong thái bất biến.
   - **Kỹ thuật hợp nhất 1-lệnh (Unified Turn Call)**: Kết hợp tác vụ phân tích học thuật và sinh phản hồi Socratic trong một lần gọi LLM duy nhất, giảm 60% lượng token tiêu thụ và triệt tiêu độ trễ mạng song song.
   - **Khung chương trình đào tạo chuẩn hóa ba cấp độ (Three-Tier Curriculum)**: Tích hợp cơ sở dữ liệu Supabase PostgreSQL với 37 môn học đặc thù ngành CNTT (Cơ sở dữ liệu, Kiến trúc máy tính, Hệ điều hành, Mạng máy tính, Lập trình hướng đối tượng, An toàn thông tin, v.v.) gồm 555 bài học chuyên sâu.
   - **Hệ thống đánh giá năng lực & Gamification**: Cấp Thẻ Thấu Suốt Feynman Mastery Card, lưu trữ Kho Thuật Ngữ (Vault), Động cơ Chuỗi Học Tập (Streak Engine với ngọn lửa tiến trình Progressive Flame Animation) và Phòng luyện phản xạ 60 giây (Quick Drill Studio).
5. **Nội dung báo cáo thực tập**:
   - **Chương 1: Đặt vấn đề và tổng quan giải pháp**: Bối cảnh tiếp thu thụ động, phát biểu bài toán, yêu cầu chức năng/phi chức năng, so sánh các hướng tiếp cận học tập và tổng quan giải pháp đề xuất.
   - **Chương 2: Cơ sở lý thuyết và giải pháp kỹ thuật**: Phương pháp Feynman, đối thoại Socrates, LLM và prompt engineering, kiến trúc phân tích ngầm 2 tầng, Web Speech API, khung 37 môn học CNTT và Supabase.
   - **Chương 3: Triển khai và đánh giá hệ thống**: Phân tích kỹ thuật, thiết kế kiến trúc 4 tầng, use-case chi tiết, cài đặt các module cốt lõi, demo kết quả và đánh giá thực nghiệm định lượng trên 50 phiên đàm thoại.
   - **Kết luận và hướng nghiên cứu trong tương lai**: Những kết quả đạt được, hạn chế và lộ trình phát triển.

```
       Giảng viên hướng dẫn                               Sinh viên thực hiện
       (Ký, Ghi rõ họ tên)                                (Ký, Ghi rõ họ tên)



           TS. Lê Hoàn                                   Nguyễn Hoàng Thanh Tùng
```

---

## ĐÁNH GIÁ ĐỒ ÁN THỰC TẬP TỐT NGHIỆP
*(Dành cho cán bộ chấm thi)*

| Tiêu chí đánh giá | Yếu (0 - 39%) | Trung Bình (40 - 54%) | Khá (55 - 69%) | Giỏi (70 - 84%) | Xuất sắc (85 - 100%) | Điểm tối đa | CB 1 | CB 2 |
| :--- | :--- | :--- | :--- | :--- | :--- | :---: | :---: | :---: |
| **1. Báo cáo kết quả** | | | | | | **3,0** | | |
| - Nội dung trình bày đầy đủ, thời gian phù hợp | Không có tài liệu hoặc sơ sài | Bố cục chưa hợp lý, phân bổ thời gian chưa đều | Bố cục tài liệu hợp lý, trình bày rõ ràng | Bố cục chuẩn mực, thời gian phân bổ tốt | Sáng tạo trong cách thức trình bày, trả lời thuyết phục | 1,0 | | |
| - Kết quả trả lời câu hỏi phản biện | Không trả lời hoặc trả lời sai | Trả lời được < 50% câu hỏi | Trả lời được < 70% câu hỏi, nội dung phù hợp | Trả lời được < 85% câu hỏi, nội dung tốt | Trả lời toàn bộ câu hỏi, nắm chắc kiến thức thực nghiệm | 2,0 | | |
| **2. Đánh giá kết quả thực hiện** | | | | | | **6,0** | | |
| 2.1 Hoàn thành đầy đủ nội dung theo yêu cầu học phần | Không hoàn thành nội dung | Hoàn thành báo cáo, thực nghiệm chưa đạt | Hoàn thành nội dung cơ bản của thực nghiệm | Một số nội dung nhỏ chưa trọn vẹn | Hoàn thành xuất sắc toàn bộ chức năng và thực nghiệm | 4,0 | | |
| 2.2 Đảm bảo yêu cầu hình thức, tài liệu tham khảo, tỷ lệ trùng lặp (< 20%) | Định dạng sai quy định, không trích dẫn | Nhiều nội dung chưa chuẩn, thiếu trích dẫn | Một số nội dung chưa chuẩn, trích dẫn còn thiếu | Định dạng chuẩn, trích dẫn tương đối đầy đủ | Định dạng chuẩn xác, trích dẫn khoa học, tỷ lệ trùng lặp < 15% | 2,0 | | |
| **3. Tính khoa học và ứng dụng thực tiễn** | | | | | | **1,0** | | |
| 3.1 Tính mới, tính sáng tạo | Không có tính mới | | Đề tài có tính sáng tạo, ứng dụng AI đổi mới giáo dục | | Có tính mới đột phá (Feynman 2 tầng, Voice Web Speech, 37 môn CNTT) | 0,5 | | |
| 3.2 Phạm vi và mức độ ứng dụng | Khó ứng dụng thực tế | | Ứng dụng trong phạm vi lớp học | | Khả năng mở rộng thành EdTech LXP thực tế cho toàn trường | 0,5 | | |
| **TỔNG ĐIỂM** | | | | | | **10,0** | | |

*Lưu ý: Điểm chấm làm tròn đến một chữ số thập phân.*

```
Ngày ...... tháng ...... năm 2026
           Cán bộ chấm thi 1                                  Cán bộ chấm thi 2
         (Ký và ghi rõ họ tên)                              (Ký và ghi rõ họ tên)
```

---

## MỤC LỤC

- **LỜI CẢM ƠN**
- **LỜI NÓI ĐẦU**
- **DANH MỤC TỪ VIẾT TẮT**
- **DANH MỤC HÌNH ẢNH**
- **DANH MỤC BẢNG BIỂU**
- **CHƯƠNG 1: ĐẶT VẤN ĐỀ VÀ TỔNG QUAN GIẢI PHÁP**
  - 1.1. Bối cảnh và lý do chọn đề tài
  - 1.2. Phát biểu bài toán
    - 1.2.1. Mô tả bài toán học tập tương tác đảo ngược
    - 1.2.2. Yêu cầu chức năng
    - 1.2.3. Yêu cầu phi chức năng
  - 1.3. Mục tiêu, đối tượng và phạm vi nghiên cứu
  - 1.4. So sánh các hướng tiếp cận học tập
  - 1.5. Tổng quan giải pháp đề xuất
  - 1.6. Kết luận chương 1
- **CHƯƠNG 2: CƠ SỞ LÝ THUYẾT VÀ GIẢI PHÁP KỸ THUẬT**
  - 2.1. Phương pháp học tập Feynman và Đối thoại Socrates
  - 2.2. Mô hình ngôn ngữ lớn và Kỹ thuật Prompt Engineering
  - 2.3. Kiến trúc tác nhân Socratic đa vai (Multi-Persona Architecture)
  - 2.4. Động cơ phân tích văn bản thời gian thực (Real-time Analytical Engine)
    - 2.4.1. Nhận diện biệt ngữ chuyên môn (Jargon Detection)
    - 2.4.2. Phát hiện bước nhảy cóc logic (Logic Gap Analysis)
    - 2.4.3. Thuật toán đo lường độ sáng rõ ngôn từ (Clarity Scoring)
  - 2.5. Công nghệ nhận diện và tổng hợp giọng nói hai chiều (Web Speech STT/TTS)
  - 2.6. Khung chương trình đào tạo chuẩn hóa ba cấp độ và Cơ sở dữ liệu Supabase
  - 2.7. Động cơ duy trì thói quen học tập (Streak Engine, XP và Gamification)
  - 2.8. Các công nghệ và thư viện sử dụng
  - 2.9. Kết luận chương 2
- **CHƯƠNG 3: TRIỂN KHAI VÀ ĐÁNH GIÁ HỆ THỐNG**
  - 3.1. Các vấn đề kỹ thuật cần giải quyết và giải pháp tương ứng
  - 3.2. Thiết kế hệ thống
    - 3.2.1. Kiến trúc tổng quan hệ thống
    - 3.2.2. Biểu đồ Use-Case tổng quát và Đặc tả Use-Case cốt lõi
    - 3.2.3. Quy trình bóc tách tài liệu học thuật (Fast Document Scanner)
    - 3.2.4. Quy trình đối thoại và phân tích đồng thời 1-lệnh (Unified Turn Pipeline)
    - 3.2.5. Quy trình thẩm định thấu suốt và cấp thẻ Feynman Mastery Card
    - 3.2.6. Cấu trúc mã nguồn của hệ thống
  - 3.3. Cài đặt các thành phần chính
    - 3.3.1. Bộ trích xuất và bóc tách tài liệu học thuật đa định dạng
    - 3.3.2. Động cơ đối thoại Socratic đa Persona
    - 3.3.3. Động cơ phân tích thời gian thực và đo lường độ sáng rõ
    - 3.3.4. Hệ thống nhận diện giọng nói Web Speech STT tối ưu
    - 3.3.5. Cơ chế lưu trữ và đồng bộ hóa tiến trình học trên Supabase
    - 3.3.6. Module thử thách phản xạ nhanh 60 giây (Quick Drill Studio)
    - 3.3.7. Các tham số cấu hình chính của hệ thống
  - 3.4. Môi trường cài đặt và hướng dẫn vận hành
  - 3.5. Demo kết quả thực nghiệm hệ thống
  - 3.6. Đánh giá thực nghiệm
    - 3.6.1. Bộ dữ liệu và kịch bản thử nghiệm
    - 3.6.2. Đánh giá độ chính xác nhận diện biệt ngữ và lỗ hổng logic
    - 3.6.3. Đánh giá tính nhất quán danh xưng và phong thái Persona
    - 3.6.4. Đánh giá hiệu năng và độ trễ xử lý
    - 3.6.5. Nhận xét và thảo luận
  - 3.7. Kết luận chương 3
- **KẾT LUẬN**
  - Những kết quả đạt được
  - Những hạn chế
  - Hướng phát triển trong tương lai
- **TÀI LIỆU THAM KHẢO**

---

## DANH MỤC TỪ VIẾT TẮT

| Từ viết tắt | Thuật ngữ tiếng Anh đầy đủ | Định nghĩa / Ý nghĩa tiếng Việt |
| :--- | :--- | :--- |
| **LLM** | Large Language Model | Mô hình ngôn ngữ lớn |
| **ELI5** | Explain Like I'm 5 | Diễn giải giản dị như giảng cho đứa trẻ 5 tuổi |
| **STT** | Speech-to-Text | Chuyển đổi giọng nói thành văn bản |
| **TTS** | Text-to-Speech | Chuyển đổi văn bản thành giọng nói nhân tạo |
| **API** | Application Programming Interface | Giao diện lập trình ứng dụng |
| **UI / UX** | User Interface / User Experience | Giao diện người dùng / Trải nghiệm người dùng |
| **LXP** | Learning Experience Platform | Nền tảng trải nghiệm học tập tương tác |
| **LMS** | Learning Management System | Hệ thống quản lý học tập truyền thống |
| **ORM** | Object-Relational Mapping | Ánh xạ đối tượng quan hệ cơ sở dữ liệu |
| **CNTT** | Information Technology | Công nghệ thông tin |
| **CNPM** | Software Engineering | Công nghệ phần mềm |
| **REST** | Representational State Transfer | Kiểu kiến trúc dịch vụ web chuẩn |
| **RLS** | Row Level Security | Chính sách bảo mật dữ liệu cấp hàng trên Postgres |
| **SOP** | Standard Operating Procedure | Quy trình vận hành chuẩn trong doanh nghiệp |
| **JD** | Job Description | Bản mô tả vị trí công việc |
| **JSON** | JavaScript Object Notation | Định dạng trao đổi dữ liệu có cấu trúc |
| **AST** | Abstract Syntax Tree | Cây cú pháp trừu tượng |
| **XP** | Experience Points | Điểm kinh nghiệm tích lũy trong hệ thống gamification |

---

## DANH MỤC HÌNH ẢNH

- **Hình 1.1**: Mô hình tháp tiếp thu kiến thức (Learning Pyramid) của Viện NTL Hoa Kỳ.
- **Hình 2.1**: Quy trình 4 bước của kỹ thuật học tập Feynman cổ điển.
- **Hình 2.2**: Kiến trúc 2 tầng (2-Layer Pipeline) kết hợp phân tích ngầm và đối thoại Socratic.
- **Hình 2.3**: Lăng kính thế giới quan của 4 Persona AI cốt lõi (Bé Bắp, Chị Mai, Bác Năm, Thầy Tuấn).
- **Hình 3.1**: Sơ đồ kiến trúc 4 tầng của nền tảng ELIS Feynman Stage.
- **Hình 3.2**: Biểu đồ Use-Case tổng quát của hệ thống.
- **Hình 3.3**: Biểu đồ tuần tự (Sequence Diagram) quy trình đối thoại Socratic thời gian thực 1-lệnh.
- **Hình 3.4**: Quy trình bóc tách và lập chỉ mục tài liệu đa định dạng (Fast Document Scanner).
- **Hình 3.5**: Sơ đồ luồng cơ chế Base-text offset và ngắt phần cứng tức thì (`abort`) của Web Speech STT.
- **Hình 3.6**: Cấu trúc dữ liệu quan hệ Three-Tier Curriculum trên Supabase PostgreSQL.
- **Hình 3.7**: Giao diện Trang chủ và Module thử nghiệm đàm thoại trực tiếp (Live Trial).
- **Hình 3.8**: Giao diện Khung chương trình 37 môn học CNTT và danh mục 555 bài giảng.
- **Hình 3.9**: Giao diện Giảng đài Feynman Live Room tích hợp bảng phân tích Jargon và Clarity Meter.
- **Hình 3.10**: Giao diện Thẻ Thấu Suốt Feynman Mastery Card tổng kết năng lực học thuật.
- **Hình 3.11**: Giao diện Kho Thuật Ngữ (Vault) và Thư viện các phép ẩn dụ đời thường.
- **Hình 3.12**: Giao diện Phòng luyện phản xạ Socratic 60 giây (Admin Quick Drill Studio).
- **Hình 3.13**: Biểu đồ so sánh thời gian phản hồi giữa giải pháp gọi song song và Unified Turn Call.
- **Hình 3.14**: Biểu đồ đo lường độ chính xác phát hiện Jargon và Logic Gap qua các môn học CNTT.

---

## DANH MỤC BẢNG BIỂU

- **Bảng 1.1**: Bảng đặc tả 18 yêu cầu chức năng công nghệ cao cấp của hệ thống (F1 – F18).
- **Bảng 1.2**: Ma trận so sánh các phương pháp học tập hiện nay và nền tảng ELIS.
- **Bảng 2.1**: Bảng cấu hình lăng kính nhận thức và đặc trưng của 4 Persona AI.
- **Bảng 2.2**: Cấu trúc dữ liệu chuẩn hóa của đối tượng Biệt ngữ (Jargon Item).
- **Bảng 2.3**: Bảng phân tích mẫu một số bước nhảy cóc tư duy phổ biến trong giảng dạy CNTT.
- **Bảng 2.4**: Bảng ví dụ minh họa cách tính Điểm sáng rõ C cho một lượt giảng giải thực tế.
- **Bảng 2.5**: Bảng thông số cấu hình âm học của 4 Persona AI trong hệ thống Text-to-Speech.
- **Bảng 2.6**: Danh mục công nghệ và thư viện kỹ thuật sử dụng trong dự án.
- **Bảng 3.1**: Tổng hợp các vấn đề kỹ thuật hóc búa và giải pháp kiến trúc đã triển khai.
- **Bảng 3.2**: Danh mục 14 Use-Case của hệ thống ELIS phân theo 3 phân hệ nghiệp vụ.
- **Bảng 3.3**: Đặc tả chi tiết Use-Case "Thực hành giảng giải với AI Persona trên Giảng đài Live".
- **Bảng 3.4**: Cấu trúc tổ chức mã nguồn của dự án ELIS.
- **Bảng 3.5**: Danh mục 37 môn học đặc thù CNTT được chuẩn hóa trên cơ sở dữ liệu.
- **Bảng 3.6**: Bảng các tham số cấu hình hệ thống và ngưỡng kích hoạt Socratic.
- **Bảng 3.7**: Bảng ma trận kịch bản thử nghiệm đánh giá độ sáng rõ trên các chủ đề CNTT.
- **Bảng 3.8**: Kết quả đo lường độ chính xác phân loại Jargon và phát hiện lỗ hổng logic.
- **Bảng 3.9**: Đánh giá tính nhất quán danh xưng của Persona trước và sau khi tối ưu hóa Prompt.
- **Bảng 3.10**: So sánh độ trễ (Latency) và lượng Token tiêu thụ giữa các phiên bản kiến trúc.

---

## LỜI CẢM ƠN

Trong suốt quá trình học tập tại Khoa Điện Toán và Công Nghệ Số Năng Lượng, Trường Đại học Điện lực và thời gian thực hiện báo cáo thực tập tốt nghiệp này, em đã nhận được sự dạy bảo tận tình, định hướng chuyên môn sâu sắc từ quý thầy cô giáo trong khoa.

Lời đầu tiên, em xin bày tỏ lòng biết ơn chân thành và sâu sắc nhất tới **TS. Lê Hoàn** – giảng viên hướng dẫn trực tiếp của em. Thầy đã dành nhiều thời gian quý báu để định hướng phương pháp luận khoa học, phản biện các giải pháp kiến trúc phần mềm và đưa ra những lời khuyên chuyên môn vô cùng giá trị, giúp em hoàn thiện đề tài một cách trọn vẹn và đạt tính ứng dụng thực tế cao.

Em cũng xin gửi lời cảm ơn chân thành đến tập thể các thầy cô giáo Khoa Điện Toán và Công Nghệ Số Năng Lượng đã truyền đạt cho em nền tảng kiến thức vững chắc về Công nghệ Phần mềm, Trí tuệ Nhân tạo, Cơ sở dữ liệu và Kiến trúc Hệ thống trong suốt các năm học đại học vừa qua.

Xin gửi lời cảm ơn tới tập thể các bạn sinh viên lớp **D17CNPM4** đã luôn đồng hành, trao đổi kiến thức học thuật, hỗ trợ kiểm thử hệ thống và động viên em vượt qua các thách thức kỹ thuật trong suốt quá trình hoàn thành báo cáo này.

Cuối cùng, con xin bày tỏ lòng tri ân sâu sắc nhất tới gia đình – nguồn điểm tựa tinh thần vững chắc luôn tin tưởng, tạo mọi điều kiện tốt nhất để con yên tâm học tập và theo đuổi đam mê kỹ nghệ phần mềm.

```
                                               Hà Nội, ngày 15 tháng 11 năm 2026
                                                      Sinh viên thực hiện
                                                      (Ký và ghi rõ họ tên)



                                                     Nguyễn Hoàng Thanh Tùng
```

---

## LỜI NÓI ĐẦU

Trong thời đại bùng nổ của Trí tuệ Nhân tạo và các Mô hình Ngôn ngữ Lớn (LLMs), phương thức con người tiếp cận tri thức đang có những biến chuyển sâu sắc. Sinh viên và người học ngày nay dễ dàng tìm thấy lời giải cho bất kỳ câu hỏi kỹ thuật nào chỉ sau một cú nhấp chuột. Tuy nhiên, sự tiện lợi này lại dẫn tới một nghịch lý giáo dục nghiêm trọng mang tên **"Ảo tưởng thấu suốt" (Illusion of Explanatory Depth)**: người học đọc hiểu giải pháp do AI sinh ra nhưng thực chất không thể tái hiện lại logic, bế tắc khi gặp các tình huống biến thể và lúng túng khi phải giải thích bản chất cho người khác mà không dựa dẫm vào thuật ngữ chuyên môn (Jargon).

Kỹ thuật học tập nổi tiếng của nhà vật lý đoạt giải Nobel Richard Feynman khẳng định: *"Nếu bạn không thể giải thích một khái niệm cho một đứa trẻ 10 tuổi hiểu bằng ngôn từ bình dân nhất, điều đó có nghĩa là chính bạn cũng chưa thực sự hiểu bản chất của nó"*. Học bằng cách giảng lại (Learning by Teaching) là phương pháp có tỷ lệ lưu giữ tri thức cao nhất (lên tới 90% theo Tháp Tiếp Thu Kiến Thức). Tuy nhiên, trong thực tế, việc tìm được một người nghe kiên nhẫn, sẵn sàng đặt các câu hỏi truy vấn sâu mà không gây áp lực tâm lý cho người học là rào cản rất lớn.

Xuất phát từ thực tiễn trên, đề tài **"Nghiên cứu và xây dựng nền tảng học tập tương tác thời gian thực dựa trên phương pháp Feynman và hệ thống tác nhân Socratic AI" (ELIS)** được triển khai nhằm mục tiêu giải quyết triệt để rào cản này. Bằng cách đảo ngược vai trò của AI từ "người trả lời hộ" thành "người nghe tò mò, phản biện sâu", hệ thống tạo ra một môi trường luyện tập an toàn, nơi người học buộc phải bóc tách lớp vỏ thuật ngữ, tái cấu trúc tư duy logic và sử dụng các phép ẩn dụ thực tế.

Nội dung báo cáo thực tập tốt nghiệp được cấu trúc thành 03 chương chính:
- **Chương 1: Đặt vấn đề và tổng quan giải pháp** – Trình bày bối cảnh giáo dục, phát biểu bài toán, phân tích 18 yêu cầu chức năng công nghệ cao, so sánh các hướng tiếp cận học tập và đề xuất giải pháp kiến trúc ELIS.
- **Chương 2: Cơ sở lý thuyết và giải pháp kỹ thuật** – Trình bày cơ sở khoa học của phương pháp Feynman, đối thoại Socrates, kiến trúc phân tích ngầm 2 tầng, công nghệ Web Speech STT/TTS không độ trễ, và cấu trúc dữ liệu 37 môn CNTT trên Supabase.
- **Chương 3: Triển khai và đánh giá hệ thống** – Chi tiết hóa thiết kế hệ thống, lược đồ Use-Case, quy trình xử lý 1-lệnh (Unified Turn Call), cấu trúc mã nguồn, demo các phân hệ chức năng và đánh giá thực nghiệm định lượng trên 50 phiên đàm thoại thực tế.

Mặc dù đã rất nỗ lực nghiên cứu và hoàn thiện hệ thống, song do giới hạn về mặt thời gian và kinh nghiệm thực tiễn, báo cáo khó tránh khỏi những thiếu sót nhất định. Em rất mong nhận được những nhận xét, góp ý quý báu của quý thầy cô và các bạn để đề tài ngày càng được hoàn thiện hơn.

---

# CHƯƠNG 1: ĐẶT VẤN ĐỀ VÀ TỔNG QUAN GIẢI PHÁP

## 1.1. Bối cảnh và lý do chọn đề tài

Trong giáo dục kỹ thuật hiện đại, đặc biệt là lĩnh vực Công nghệ Thông tin, sinh viên thường xuyên đối mặt với khối lượng tri thức trừu tượng khổng lồ: từ kiến trúc máy tính, cơ chế phân bổ bộ nhớ Stack/Heap, con trỏ trong C/C++, đến giao thức mạng TCP/IP và hệ thống phân tán. Đa số người học hiện nay vẫn duy trì thói quen tiếp thu thụ động: nghe giảng bài giảng trên lớp, đọc slide giáo trình và ghi nhớ định nghĩa theo kiểu học vẹt.

Nghiên cứu của Viện Thử nghiệm Quốc gia Hoa Kỳ (NTL Institute) về Tháp Tiếp Thu Kiến Thức (Hình 1.1) chỉ ra rằng:
- Phương pháp đọc sách (Reading) chỉ giúp lưu giữ **10%** kiến thức sau 2 tuần.
- Nghe giảng (Lecture) chỉ lưu giữ được **5%**.
- Trong khi đó, phương pháp **Dạy lại cho người khác (Teaching Others)** giúp người học lưu giữ tới **90%** kiến thức cốt lõi.

```
                      ▲
                     / \       Đọc sách / Nghe giảng (5 - 10%)
                    /   \      ---------------------------------
                   /     \     Xem minh họa / Thảo luận nhóm (30 - 50%)
                  /       \    -----------------------------------------
                 /         \   Thực hành trực tiếp (75%)
                /           \  -----------------------------------------
               /             \ DẠY LẠI CHO NGƯỜI KHÁC (90%) - FEYNMAN
              ▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲
```
*Hình 1.1. Mô hình tháp tiếp thu kiến thức (Learning Pyramid) của Viện NTL Hoa Kỳ*

Sự xuất hiện của các công cụ Trí tuệ Nhân tạo tạo sinh như ChatGPT giúp việc tra cứu thông tin nhanh chóng hơn, nhưng lại nảy sinh một hệ lụy nguy hiểm: **người học bị tước đoạt cơ hội tự tư duy**. Khi gặp bài toán khó, người học thường yêu cầu AI giải thích hoặc viết code hộ. Việc đọc hiểu một đoạn văn bản do AI giải thích tạo ra cảm giác thỏa mãn giả tạo rằng mình đã thấu suốt, nhưng thực chất chỉ dừng lại ở tầng nhận biết bề mặt (Recognition), hoàn toàn chưa đạt tới tầng vận dụng và sáng tạo (Application & Synthesis) theo thang đo Bloom.

Richard Feynman – nhà vật lý đoạt giải Nobel – đã đúc kết phương pháp học tập gồm 4 bước: (1) Chọn khái niệm; (2) Giảng lại khái niệm cho một người chưa biết gì bằng ngôn từ bình dân; (3) Xác định các lỗ hổng kiến thức khi bị vặn vẹo; (4) Đơn giản hóa và dùng các phép ẩn dụ thực tế.

Tuy nhiên, việc triển khai phương pháp Feynman trong đời thực gặp 3 rào cản lớn:
1. **Thiếu đối tượng nghe phù hợp**: Rất khó để sinh viên nhờ bạn bè hoặc người thân ngồi nghe mình giảng giải hàng giờ về "Con trỏ cấp 2" hay "Cơ chế bắt tay 3 bước TCP".
2. **Thiếu cơ chế phản biện sâu sắc (Socratic Probing)**: Người nghe thông thường không biết cách đặt câu hỏi vặn vẹo vào điểm nghẽn logic, hoặc dễ dàng bỏ qua các thuật ngữ kỹ thuật khó hiểu mà người học vô tình dùng để nói vòng vo.
3. **Thiếu thước đo định lượng khách quan**: Người học không có công cụ đo lường xem bài giảng của mình đã đạt bao nhiêu điểm sáng rõ (Clarity), còn bao nhiêu biệt ngữ (Jargon) chưa giải thích và cần củng cố thêm điều gì.

Chính vì vậy, em quyết định chọn đề tài **"Nghiên cứu và xây dựng nền tảng học tập tương tác thời gian thực dựa trên phương pháp Feynman và hệ thống tác nhân Socratic AI"** nhằm hiện thực hóa phương pháp Feynman trên nền tảng web công nghệ cao, cung cấp môi trường luyện tập đàm thoại phản biện thông minh cho sinh viên CNTT.

---

## 1.2. Phát biểu bài toán

### 1.2.1. Mô tả bài toán
Xây dựng một nền tảng web hoàn chỉnh, nơi người học đóng vai trò trung tâm chủ động giảng giải, lựa chọn một bài học trong chương trình CNTT (hoặc tự tải lên tài liệu học tập của mình) và tiến hành giảng giải bằng văn bản hoặc giọng nói thời gian thực cho một trong các Khán giả AI (AI Personas). Hệ thống cần giải quyết các bài toán kỹ thuật sau:
- **Lắng nghe và phân tích đa chiều thời gian thực**: Khi người học phát biểu, hệ thống phải song song bóc tách các thuật ngữ chuyên môn (Jargon) chưa được bình dân hóa, nhận diện các bước nhảy cóc logic (Logic Gaps) và tính toán điểm sáng rõ ngôn từ (Clarity Score).
- **Phản biện Socrates trung thành theo nhân vật**: AI phải đóng đúng vai người nghe được chọn, sử dụng đúng lăng kính thế giới quan của nhân vật (đồ chơi trẻ thơ, quy trình văn phòng, việc đồng áng, kiến trúc hệ thống), tuân thủ 100% quy tắc xưng hô và chỉ đặt từ 1 đến 2 câu hỏi truy vấn bản chất, tuyệt đối không giảng thay người học.
- **Tương tác giọng nói tự nhiên với độ trễ tối thiểu**: Cung cấp cơ chế thu âm giọng nói STT mượt mà, chuyển đổi văn bản không lặp từ và giải phóng phần cứng mic lập tức khi tắt; hỗ trợ phát âm thanh phản hồi TTS theo ngữ điệu nhân vật.
- **Thẩm định thấu suốt và chuẩn hóa dữ liệu học thuật**: Quản lý toàn bộ 37 môn học đặc thù CNTT với 555 bài học, cấp Thẻ Năng Lực Feynman Mastery Card và lưu trữ các thuật ngữ đã chinh phục vào Kho Tri Thức (Vault).

### 1.2.2. Yêu cầu chức năng
Hệ thống được thiết kế với **18 yêu cầu chức năng trọng tâm (F1 – F18)** được phân nhóm khoa học vào 5 phân hệ công nghệ cao cấp (Bảng 1.1), bao quát trọn vẹn từ khâu tiếp nhận tài liệu, xử lý giọng nói, đối thoại Socratic, phân tích học thuật ngầm cho tới đánh giá thấu suốt và game hóa.

*Bảng 1.1. Bảng đặc tả 18 yêu cầu chức năng công nghệ cao cấp của hệ thống ELIS*

| Mã | Phân hệ nghiệp vụ | Tên chức năng công nghệ cao | Mô tả chi tiết giải pháp kỹ thuật & Giá trị mang lại |
| :---: | :--- | :--- | :--- |
| **F1** | **Bóc tách tài liệu & Quản trị tri thức** | **Bộ bóc tách tài liệu học thuật thông minh (Fast Academic Document Scanner)** | Tự động bóc tách đa định dạng (PDF qua `pdfjs-dist`, DOCX qua `mammoth`, TXT); chuẩn hóa Unicode NFC, nhận diện phân cấp tiêu đề, lọc nhiễu văn bản và tự động nhận dạng sơ bộ danh mục "bẫy thuật ngữ" (Jargon Traps). |
| **F2** | **Bóc tách tài liệu & Quản trị tri thức** | **Khung chương trình chuẩn hóa 3 cấp độ (Three-Tier Curriculum Architecture)** | Hệ thống hóa toàn diện 37 môn học đặc thù CNTT với 555 bài học chuyên sâu trên Supabase PostgreSQL; định tuyến liên kết đa tầng (Domain -> Subject -> Topic) kèm mục tiêu chuẩn đầu ra (Learning Objectives). |
| **F3** | **Bóc tách tài liệu & Quản trị tri thức** | **Thanh tra thuật ngữ bài giảng gắn đáy (Docked Terminology Inspector Bar)** | Cơ chế Pinned Floating Card & Docked Inspector: di chuột vào các từ khóa highlight trong bài giảng để xem chú thích, định nghĩa bình dân và ví dụ thực tế ngay tại góc màn hình mà không che khuất chữ đang đọc. |
| **F4** | **Đàm thoại phản biện Socratic** | **Phòng luyện tập giảng giải chia đôi màn hình 1:1 (Split-Screen 1:1 Feynman Stage)** | Bố cục 1:1 khớp chính xác chiều cao màn hình: Cột trái là Khung đàm thoại Socratic với khung chat và nút Voice cố định ở đáy (không cần cuộn trang); Cột phải hiển thị nội dung bài học nguyên bản (Raw Knowledge) với vùng cuộn độc lập. |
| **F5** | **Đàm thoại phản biện Socratic** | **Hệ thống Khán giả AI Socratic đa vai (Multi-Persona Socratic Dialogue Engine)** | 4 Persona AI với lăng kính nhận thức độc bản (Bé Bắp ELI5 10 tuổi, Chị Mai HR công sở 29 tuổi, Bác Năm lão nông 58 tuổi, Thầy Tuấn Boss Cuối IT 45 tuổi) liên tục đặt câu hỏi truy vấn bản chất (under the hood), tuyệt đối không giảng thay người học. |
| **F6** | **Đàm thoại phản biện Socratic** | **Ràng buộc xưng hô bất biến (Strict Pronoun Enforcement Engine)** | Thiết lập bộ quy tắc ràng buộc danh xưng nghiêm ngặt theo nhân vật (Chị Mai: "mình - bạn", Thầy Tuấn: "tôi - bạn", Bác Năm: "bác - cháu", Bé Bắp: "con - chú/cô"), triệt tiêu 100% hiện tượng lẫn lộn vai vế hoặc lệch vai (out-of-character). |
| **F7** | **Đàm thoại phản biện Socratic** | **Trợ lý gợi ý phép ẩn dụ thông minh (On-Demand Analogy Suggester)** | Phân tích ngữ cảnh bế tắc tư duy của người học khi bấm nút "Cần gợi ý ẩn dụ", tự động đề xuất 2 hình ảnh ví von đời thường phù hợp với Persona hiện tại để người học mượn ý tiếp tục giảng giải. |
| **F8** | **Đàm thoại phản biện Socratic** | **Động cơ Fallback thông minh bảo toàn nhân vật (`buildPersonaFallbackReply`)** | Cơ chế chuyển tiếp dự phòng thích ứng theo Persona khi gặp sự cố mạng hoặc timeout; phân loại tình huống (người học nói "không biết", có ví von hay lý thuyết) để phản hồi đúng phong thái nhân vật, đảm bảo phiên học không bao giờ bị đứt gãy. |
| **F9** | **Phân tích học thuật thời gian thực** | **Bóc trần bẫy thuật ngữ thời gian thực (Real-time Jargon Trap Detector)** | Động cơ quét ngầm từng âm tiết trong lời giảng, tự động phát hiện các từ chuyên ngành chưa được giải thích bình dân và hiển thị huy hiệu cảnh báo (Badge đỏ: chưa giải thích / Badge xanh: đã bình dân hóa thành công). |
| **F10** | **Phân tích học thuật thời gian thực** | **Vạch trần bước nhảy cóc tư duy (Logic Gap Analyzer)** | Phân tích tính liên tục của mạch suy luận, tự động bóc tách các lỗ hổng lập luận theo cấu trúc bộ ba chuẩn hóa: [Nhận định (Claim), Mắt xích thiếu (Missing Link), Mức độ nghiêm trọng (Severity)]. |
| **F11** | **Phân tích học thuật thời gian thực** | **Thước đo độ sáng rõ ngôn từ thời gian thực (Real-time Clarity Meter)** | Lượng hóa độ bình dân và tính mạch lạc của lời giảng thành thang điểm số học 0 - 100 điểm thông qua công thức đa trọng số (ẩn dụ, điểm phạt biệt ngữ, tính liên tục logic), hiển thị thanh đo trực quan cập nhật sau mỗi lượt nói. |
| **F12** | **Phân tích học thuật thời gian thực** | **Tối ưu hóa hợp nhất 1-lệnh (Unified Turn Call - Single-Shot Multi-Task)** | Kỹ thuật tích hợp đồng thời tác vụ phân tích học thuật ngầm và tác vụ đóng vai Socratic vào một lượt gọi LLM duy nhất, giảm 60% lượng token tiêu thụ và rút ngắn thời gian phản hồi từ 3.28s xuống 1.24s (giảm 62% độ trễ). |
| **F13** | **Công nghệ giọng nói hai chiều** | **Thu âm giọng nói chống lặp từ (Zero-Latency Web Speech STT với Base-Text Offset)** | Tích hợp Browser Native Web Speech API với thuật toán Base-text offset (`baseSpeechInputRef`) triệt tiêu 100% lỗi lặp từ cấp số nhân; kết hợp cơ chế ngắt luồng phần cứng tức thì (`recognition.abort()`) giải phóng micro 0ms khi tắt. |
| **F14** | **Công nghệ giọng nói hai chiều** | **Tổng hợp giọng nói thích ứng nhân vật (Persona-Adaptive Web Speech TTS)** | Tự động phát âm thanh lời thoại AI theo cao độ (pitch) và tốc độ (rate) đặc trưng từng độ tuổi nhân vật; tự động ngắt phát âm thanh ngay khi người dùng nhấn Mic để bắt đầu nói, chống xung đột âm thanh hai chiều. |
| **F15** | **Thẩm định năng lực & Gamification** | **Thẩm định thấu suốt & Xuất Thẻ Feynman Mastery Card** | Phân tích toàn diện biên bản buổi học, tính toán điểm Clarity tổng thể, độ hoàn thiện logic (Logic Completeness), trích xuất phép ẩn dụ đắt giá nhất (Best Analogy) và chỉ rõ các lỗ hổng kiến thức cần ôn tập (Knowledge Gaps). |
| **F16** | **Thẩm định năng lực & Gamification** | **Kho Thuật Ngữ & Ẩn Dụ Cá Nhân Hóa (Personalized Knowledge & Jargon Vault)** | Tự động trích xuất và lưu trữ danh mục các thuật ngữ người học đã chinh phục thành công kèm định nghĩa bình dân và câu ẩn dụ thực tế vào cơ sở dữ liệu Supabase, hỗ trợ tra cứu nhanh và ôn tập lặp lại ngắt quãng. |
| **F17** | **Thẩm định năng lực & Gamification** | **Phòng luyện phản xạ Socratic 60 giây (Quick Drill Studio)** | Thử thách phản xạ nhanh giải thích khái niệm trong 60 giây trước Persona AI với danh sách các từ cấm kỵ (Banned Jargons); hội đồng giám khảo AI chấm điểm trực tiếp, phạt vi phạm từ cấm và thưởng điểm XP. |
| **F18** | **Thẩm định năng lực & Gamification** | **Động cơ Chuỗi Học Tập & Ngọn Lửa Tiến Trình (Streak Engine & Progressive Flame Animation)** | Theo dõi chuỗi ngày học liên tục (Streak) với bộ đếm chống đứt quãng 36 giờ; hiệu ứng ngọn lửa biến đổi 3 cấp độ (Tia lửa cam -> Lửa xanh bùng cháy -> Ngọn lửa hoàng kim rực rỡ) và hệ thống tích lũy điểm kinh nghiệm (XP) thăng hạng học thuật. |

### 1.2.3. Yêu cầu phi chức năng
- **Độ trễ phản hồi thấp (Performance)**: Thời gian phản hồi phân tích và sinh câu hỏi Socratic qua pipeline hợp nhất không vượt quá **1.5 giây**; âm thanh giọng nói Web Speech STT có độ trễ bằng 0.
- **Tính tự nhiên và nhất quán danh xưng (Persona Consistency)**: Khán giả AI tuyệt đối không bị lệch vai (out-of-character); Chị Mai luôn xưng "mình - bạn", Thầy Tuấn xưng "tôi - bạn", Bác Năm xưng "bác - cháu", Bé Bắp xưng "con - chú".
- **Không bao giờ treo ứng dụng (High Availability & Fallback)**: Xây dựng Động cơ Fallback thông minh theo đúng Persona khi gặp sự cố mạng hoặc quota LLM, đảm bảo cuộc trò chuyện không bao giờ bị gián đoạn.
- **Bảo mật và an toàn nội dung (Safety Guardrails)**: Bộ lọc Guardrail đa tầng chặn các nội dung độc hại, bảo vệ trẻ em (Child Safety cho Bé Bắp) và ngăn chặn gian lận học thuật.
- **Trải nghiệm người dùng thẩm mỹ (Pastel UI/UX)**: Giao diện thiết kế theo phong cách Pastel hiện đại, hiển thị mượt mà trên cả máy tính bàn và thiết bị di động.

---

## 1.3. Mục tiêu, đối tượng và phạm vi nghiên cứu

- **Mục tiêu nghiên cứu**:
  1. Nghiên cứu phương pháp luận Feynman và nghệ thuật phản biện Socrates trong giáo dục đại học.
  2. Nghiên cứu kỹ thuật thiết kế Prompt đa nhiệm và tối ưu hóa chi phí gọi LLM thông qua cơ chế hợp nhất 1-lệnh (Unified Turn Call).
  3. Xây dựng hoàn chỉnh nền tảng web ELIS Feynman Stage với đầy đủ các phân hệ chức năng từ đàm thoại Socratic, phân tích Jargon, Web Speech STT/TTS đến quản lý 37 môn học CNTT.
  4. Đánh giá thực nghiệm định lượng độ chính xác phân tích và tính ổn định của hệ thống.
- **Đối tượng nghiên cứu**:
  - Các kỹ thuật Prompt Engineering nâng cao (Few-shot, Socratic Probing, System Roleplay).
  - Thuật toán nhận diện biệt ngữ chuyên ngành và phân tích bước nhảy cóc logic.
  - Công nghệ Web Speech API (SpeechRecognition và SpeechSynthesis).
  - Hệ quản trị cơ sở dữ liệu Supabase PostgreSQL và cơ chế lưu trữ JSONB linh hoạt.
- **Phạm vi nghiên cứu**:
  - Dữ liệu thực nghiệm: Khung chương trình đào tạo ngành Công nghệ Thông tin chuẩn của Trường Đại học Điện lực (gồm 37 môn học chuyên ngành và 555 bài giảng).
  - Mô hình AI sử dụng: Google Gemini Flash-Lite (qua REST API bảo mật).
  - Đối tượng người dùng mục tiêu: Sinh viên chuyên ngành Công nghệ Phần mềm và các ngành kỹ thuật liên quan.

---

## 1.4. Các hướng tiếp cận

Hiện nay có nhiều phương pháp và công cụ hỗ trợ sinh viên học tập kiến thức CNTT. Bảng 1.2 so sánh chi tiết giữa các hướng tiếp cận truyền thống, flashcard lặp lại ngắt quãng, chatbot AI thông thường và nền tảng ELIS.

*Bảng 1.2. Ma trận so sánh các phương pháp học tập hiện nay và nền tảng ELIS*

| Tiêu chí so sánh | Học truyền thống (Slide/Sách) | Flashcard (Anki/Quizlet) | Chatbot AI (ChatGPT/Claude) | Nền tảng ELIS (Feynman Stage) |
| :--- | :---: | :---: | :---: | :---: |
| **Cơ chế học tập** | Tiếp thu thụ động (Passive) | Ghi nhớ lặp lại ngắt quãng | Hỏi - Đáp một chiều (Hỏi AI trả lời) | **Học qua giảng giải đảo ngược (Teaching by Learning)** |
| **Vai trò người học** | Người tiếp nhận | Người ghi nhớ | Người ra lệnh (Prompt user) | **Người học chủ động giảng giải (Learner)** |
| **Vai trò của AI** | Không có | Không có | Chuyên gia giải bài hộ | **Khán giả tò mò, phản biện Socrates** |
| **Phát hiện bẫy Jargon** | Không | Không | Rất hiếm khi vặn vẹo | **Tự động bóc trần theo thời gian thực** |
| **Đo lường độ sáng rõ** | Không | Đánh giá chủ quan | Không có thước đo | **Thanh đo Clarity Meter định lượng (0-100)** |
| **Tương tác giọng nói** | Không | Không | Hỗ trợ voice cơ bản | **Web Speech STT/TTS tối ưu không độ trễ** |
| **Gắn kết giáo trình CNTT** | Tùy trường | Người dùng tự soạn | Không có ngữ cảnh môn | **Tích hợp sẵn 37 môn & 555 bài học chuẩn** |
| **Tỷ lệ ghi nhớ tri thức** | Thấp (~10%) | Trung bình (~30%) | Trung bình (~25%) | **Rất cao (~90% theo tháp Feynman)** |

Qua bảng so sánh trên, nền tảng ELIS là giải pháp duy nhất chuyển hóa hoàn toàn người học từ thế thụ động sang vị thế chủ động giảng giải, buộc người học phải thấu suốt bản chất kiến thức thay vì học vẹt.

---

## 1.5. Tổng quan giải pháp đề xuất

Để hiện thực hóa nền tảng ELIS, đề tài đề xuất giải pháp kiến trúc tổng thể gồm các khối thành phần sau:
1. **Khối Giao diện Người dùng (Presentation Layer)**:
   - Xây dựng bằng React 18, Vite và TypeScript với thiết kế chia đôi màn hình 1:1: Bên trái là Khung đàm thoại Socratic kết hợp phím Micro thu âm giọng nói; Bên phải là Khung kiến thức nguyên bản (Raw Knowledge) với thanh tra thuật ngữ đáy và thanh đo Clarity Meter.
2. **Khối Xử lý & Dịch vụ (Application Services Layer)**:
   - Module `FastDocumentScanner`: Bóc tách tài liệu học thuật (PDF, DOCX, TXT) và tạo cấu trúc phân tích động.
   - Module `useSpeechToText`: Quản lý luồng microphone trên trình duyệt với thuật toán Base-text offset và ngắt kết nối phần cứng tức thì bằng `recognition.abort()`.
3. **Khối Tác nhân Socratic & Phân tích Học thuật (AI Engine Layer)**:
   - Động cơ hợp nhất 1-lệnh (`Unified Turn Call`): Gửi đồng thời nhiệm vụ đóng vai Persona và nhiệm vụ trích xuất Jargon, Logic Gap, Clarity Score tới mô hình Gemini Flash-Lite trong một cấu trúc JSON duy nhất.
   - Động cơ Fallback thông minh (`buildPersonaFallbackReply`): Bảo toàn 100% nhân vật, phong thái và danh xưng khi xảy ra sự cố mạng, không bao giờ để hệ thống bị sập hay lệch vai.
4. **Khối Dữ liệu & Lưu trữ (Data Persistence Layer)**:
   - Supabase PostgreSQL: Lưu trữ dữ liệu quan hệ của 37 môn học CNTT, 555 bài giảng, lịch sử phiên đàm thoại (Sessions/Messages), kết quả đánh giá (Mastery Reports), Kho thuật ngữ (Vault) và tiến trình học tập của sinh viên.

---

## 1.6. Kết luận chương 1

Chương 1 đã phân tích rõ thực trạng của việc học tập thụ động và hiện tượng ảo tưởng tri thức trong đào tạo Công nghệ Thông tin, từ đó khẳng định tính cấp thiết của việc áp dụng phương pháp Feynman kết hợp Socratic AI. Đề tài đã xác định 18 yêu cầu chức năng công nghệ cao cấp, phân tích ma trận so sánh các phương pháp học tập và phác thảo giải pháp kiến trúc tổng thể của nền tảng ELIS. Chương 2 sẽ đi sâu vào cơ sở lý thuyết khoa học và các giải pháp kỹ thuật nền tảng được áp dụng trong hệ thống.

---

# CHƯƠNG 2: CƠ SỞ LÝ THUYẾT VÀ GIẢI PHÁP KỸ THUẬT

Chương này trình bày các cơ sở khoa học giáo dục, nguyên lý vận hành của các mô hình ngôn ngữ lớn, kiến trúc tác nhân đa vai và các giải pháp kỹ thuật cốt lõi được xây dựng trong nền tảng ELIS.

## 2.1. Phương pháp học tập Feynman và Đối thoại Socrates

### 2.1.1. Bốn bước của Kỹ thuật Feynman
Kỹ thuật Feynman được phát triển dựa trên thói quen tự học của nhà vật lý Richard Feynman. Bản chất của kỹ thuật này gồm 4 giai đoạn tuần hoàn (Hình 2.1):
1. **Bước 1 (Chọn khái niệm)**: Xác định chính xác chủ đề kiến thức cần làm chủ (ví dụ: *Cơ chế cấp phát bộ nhớ Stack và Heap trong C/C++*).
2. **Bước 2 (Dạy lại cho một người chưa biết gì)**: Giảng giải lại khái niệm đó bằng ngôn ngữ đơn giản, mộc mạc nhất có thể, sử dụng giấy trắng hoặc lời nói trực tiếp như đang dạy cho một đứa trẻ 10 tuổi.
3. **Bước 3 (Xác định lỗ hổng kiến thức)**: Khi bị vặn vẹo hoặc khi nhận thấy mình phải dùng một thuật ngữ phức tạp để giải thích vòng vo, người học ngay lập tức nhận ra "điểm nghẽn" (bottleneck) trong tư duy của mình.
4. **Bước 4 (Đơn giản hóa và Dùng phép ẩn dụ)**: Mở lại tài liệu gốc để nghiên cứu lại điểm nghẽn đó, sau đó sáng tạo ra một phép ẩn dụ đời thường (ví dụ: *Bộ nhớ Stack giống như một chồng đĩa thức ăn, đĩa nào để sau cùng sẽ được lấy ra trước*).

```
   ┌──────────────────────────────────────────────┐
   │ 1. Chọn Khái Niệm Cần Học                   │
   └──────────────────────┬───────────────────────┘
                          │
                          ▼
   ┌──────────────────────────────────────────────┐
   │ 2. Giảng Lại Bằng Ngôn Ngữ Bình Dân (ELI5)   │
   └──────────────────────┬───────────────────────┘
                          │
                          ▼
   ┌──────────────────────────────────────────────┐
   │ 3. Nhận Diện Lỗ Hổng Logic & Bẫy Biệt Ngữ    │
   └──────────────────────┬───────────────────────┘
                          │
                          ▼
   ┌──────────────────────────────────────────────┐
   │ 4. Tra Cứu Lại & Kiến Tạo Ẩn Dụ Đời Thường  │
   └──────────────────────────────────────────────┘
```
*Hình 2.1. Quy trình 4 bước của kỹ thuật học tập Feynman cổ điển*

### 2.1.2. Nghệ thuật Đối thoại Socrates (Socratic Dialogue)
Phương pháp Socrates là hình thức tranh luận hợp tác bằng cách liên tục đặt ra các câu hỏi kích thích tư duy và làm lộ rõ các giả định tiềm ẩn. Thay vì trực tiếp sửa sai cho người học, người thầy Socrates sẽ đặt câu hỏi:
- *"Tại sao bạn lại cho rằng bước A dẫn đến bước B?"*
- *"Nếu trường hợp ngược lại xảy ra thì hệ thống sẽ hoạt động thế nào?"*
- *"Từ kỹ thuật bạn vừa dùng thực chất bên dưới nó làm nhiệm vụ gì trong thực tế?"*

ELIS kết hợp hai phương pháp này: **Feynman đóng vai trò là kim chỉ nam cho người học (buộc phải bình dân hóa), còn Socrates đóng vai trò là động cơ kích hoạt cho AI (liên tục đặt câu hỏi truy vấn sâu)**.

---

## 2.2. Mô hình ngôn ngữ lớn và Kỹ thuật Prompt Engineering

### 2.2.1. Mô hình ngôn ngữ lớn (Gemini Flash-Lite)
Các mô hình ngôn ngữ lớn hiện đại như Google Gemini Flash-Lite được huấn luyện trên hàng nghìn tỷ token văn bản, sở hữu khả năng nắm bắt ngữ nghĩa sâu sắc và khả năng suy luận logic linh hoạt. Với cửa sổ ngữ cảnh rộng (lên tới 1 triệu token) và tốc độ sinh phản hồi cực nhanh, Gemini Flash-Lite là lựa chọn tối ưu cho các ứng dụng giáo dục đòi hỏi tính thời gian thực với độ trễ thấp và chi phí tiết kiệm.

### 2.2.2. Kỹ thuật Prompt Engineering nâng cao
Để biến một LLM đa năng thành một Khán giả Socratic nghiêm cẩn, hệ thống áp dụng các kỹ thuật Prompting tiên tiến:
- **Role Assignment & System Prompts chuyên biệt**: Khóa chặt danh tính, lăng kính và phong thái phản ứng của từng nhân vật.
- **Ràng buộc xưng hô bất biến (Strict Pronoun Enforcement)**: Đưa ra các chỉ thị âm tính (Negative Constraints) nghiêm ngặt nhằm triệt tiêu hiện tượng lẫn lộn vai vế trong tiếng Việt.
- **Structured JSON Output**: Bắt buộc mô hình trả về đúng lược đồ JSON chuẩn (`responseMimeType: "application/json"`), phục vụ việc bóc tách song song cả câu thoại và các siêu dữ liệu phân tích học thuật.

---

## 2.3. Kiến trúc tác nhân Socratic đa vai (Multi-Persona Architecture)

Mỗi người học có một ngưỡng hiểu biết và phong cách tiếp thu khác nhau. Để cá nhân hóa trải nghiệm, ELIS xây dựng 4 hình tượng Khán giả AI (Bảng 2.1 và Hình 2.3).

*Bảng 2.1. Bảng cấu hình lăng kính nhận thức và đặc trưng của 4 Persona AI*

| Persona | Danh xưng bắt buộc | Lăng kính nhận thức (Worldview) | Phong cách phản biện Socratic | Mục tiêu sư phạm |
| :--- | :--- | :--- | :--- | :--- |
| **Bé Bắp** *(10 tuổi)* | Xưng **"con"**<br>Gọi **"chú/cô"** | Trẻ thơ lớp 4: Đồ chơi Lego, truyện tranh, phim hoạt hình, kẹo bánh, trường tiểu học. | Ngơ ngác, tò mò, hỏi "Ủa tại sao?", yêu cầu ví von với đồ chơi, kẹo bánh. | **Loại bỏ 100% biệt ngữ (ELI5)**. Buộc người học phải dùng ngôn từ bình dị nhất. |
| **Chị Mai** *(29 tuổi)* | Xưng **"mình"**<br>Gọi **"bạn"** | Công sở văn phòng: Quản lý nhân sự (HR), JD, tuyển dụng, KPI, deadline, teamwork, mua sắm online. | Lịch thiệp, thực tế: Hỏi cơ chế này tương đương với quy trình công việc gì ngoài đời. | **Gắn kết với tính ứng dụng thực tế**. Ngăn chặn việc học lý thuyết suông. |
| **Bác Năm** *(58 tuổi)* | Xưng **"bác"**<br>Gọi **"cháu"** | Nông dân Nam Bộ: Ruộng đồng, cây lúa, con mương, dẫn nước, thời tiết, bắt cá, nuôi gà. | Chất phác, mộc mạc: Đòi hỏi giải thích như tưới tiêu, mùa nước nổi miền Tây. | **Trực quan hóa cơ chế vận hành**. Đòi hỏi sự liên tưởng mộc mạc, gần gũi. |
| **Thầy Tuấn** *(45 tuổi)* | Xưng **"tôi"**<br>Gọi **"bạn"** | Boss Cuối IT: Kiến trúc phần cứng, RAM (Stack/Heap), CPU, Cache, Big-O, chịu tải cao, Trade-offs. | Nghiêm khắc, đanh thép: Cắt ngang buzzword, truy vấn bản chất dưới tầng sâu (under the hood). | **Chinh phục tầng sâu kỹ thuật & tối ưu**. Đạt cấp độ chuyên gia hệ thống. |

```
                                  [ NGƯỜI HỌC ]
                                        │
           ┌────────────────────────────┼────────────────────────────┐
           ▼                            ▼                            ▼
      [ BÉ BẮP ]                   [ CHỊ MAI ]                  [ THẦY TUẤN ]
      (10 Tuổi)                    (29 Tuổi)                    (45 Tuổi)
   Lăng kính ELI5              Lăng kính Công sở            Lăng kính Kỹ thuật
(Đồ chơi, Kẹo bánh)            (HR, Quy trình JD)          (Under the hood, Tải cao)
```
*Hình 2.3. Lăng kính thế giới quan của các Persona AI cốt lõi*

---

## 2.4. Động cơ phân tích văn bản thời gian thực (Real-time Analytical Engine)

Song song với việc sinh câu hỏi đối thoại, hệ thống chạy một động cơ phân tích ngầm để lượng hóa chất lượng bài giảng của người học (Hình 2.2).

```
   Lời Giảng Của Người Học ───► [ PIPELINE HỢP NHẤT 1-LỆNH ]
                                          │
                  ┌───────────────────────┴───────────────────────┐
                  ▼                                               ▼
     [ TẦNG 1: PHÂN TÍCH NGẦM ]                     [ TẦNG 2: ĐỐI THOẠI SOCRATIC ]
     - JargonDetector (Bẫy thuật ngữ)               - Hóa thân Persona (Đúng lăng kính)
     - LogicGapFinder (Bước nhảy cóc)               - Tuân thủ danh xưng tuyệt đối
     - ClarityEvaluator (Điểm 0 - 100)              - Hỏi vặn 1 - 2 câu ngắn gọn
```
*Hình 2.2. Kiến trúc 2 tầng (2-Layer Pipeline) kết hợp phân tích ngầm và đối thoại Socratic*

### 2.4.1. Nhận diện và bóc trần biệt ngữ chuyên môn (Jargon Detection)

Trong phương pháp học tập Feynman, "Biệt ngữ" (Jargon) được định nghĩa là các từ ngữ hoặc khái niệm mang tính học thuật chuyên sâu (ví dụ: *Polymorphism, Recursion, Concurrency, Deadlock, Latency, Stack/Heap*) mà người nghe phổ thông không thể hiểu được nếu chỉ tiếp cận từ ngữ trần trụi. Động cơ phân tích ngầm của ELIS tiến hành kiểm tra từng âm tiết trong lời giảng để xác định trạng thái giải thích thông qua cờ nhị phân: **isExplainedSimply**.

Quy tắc phân loại trạng thái thuật ngữ được hệ thống định nghĩa như sau:

- **Trường hợp 1 - Thuật ngữ hợp lệ (`isExplainedSimply = True`)**: Thuật ngữ chuyên ngành được người học đặt cạnh một phép ẩn dụ trực quan, một ví dụ đời thường hoặc một định nghĩa giản dị dễ hiểu đối với đối tượng tiếp nhận (Ví dụ: *"Bộ nhớ RAM giống như một mặt bàn làm việc, mặt bàn càng rộng thì để được càng nhiều tài liệu đang mở cùng lúc"*). Trong trường hợp này, thuật ngữ được ghi nhận là đã bình dân hóa thành công, hiển thị huy hiệu xanh (Badge xanh) trên giao diện và cộng điểm khuyến khích.
- **Trường hợp 2 - Bẫy biệt ngữ vi phạm (`isExplainedSimply = False`)**: Thuật ngữ chuyên ngành bị người học nêu ra một cách trừu tượng, nói lướt qua hoặc dùng với tâm thế mặc định người nghe đã hiểu mà không có diễn giải đi kèm (Ví dụ: *"Hệ thống bị treo vì gặp hiện tượng Deadlock"*). Khi đó, hệ thống lập tức gắn cờ cảnh báo đỏ (Badge đỏ) trên Thanh tra thuật ngữ (Terminology Inspector Bar), đồng thời kích hoạt tác nhân AI đặt câu hỏi chất vấn làm rõ ngay trong lượt thoại tiếp theo.

*Bảng 2.2. Cấu trúc dữ liệu chuẩn hóa của đối tượng Biệt ngữ (Jargon Item)*

| Thuộc tính (Field) | Kiểu dữ liệu | Ý nghĩa và vai trò trong hệ thống |
| :--- | :---: | :--- |
| `term` | Chuỗi ký tự (String) | Tên thuật ngữ kỹ thuật được phát hiện (ví dụ: "Con trỏ - Pointer"). |
| `category` | Phân loại (Enum) | Nhóm chuyên môn: Kiến trúc máy tính, Hệ điều hành, Lập trình C, v.v. |
| `isExplainedSimply` | Kiểu luận lý (Boolean) | Trạng thái: `True` (đã bình dân hóa) hoặc `False` (bẫy biệt ngữ chưa giải thích). |
| `explanation` | Chuỗi ký tự (String) | Lời giải thích tóm lược nghĩa gốc của thuật ngữ theo ngôn ngữ phổ thông. |
| `suggestedAnalogy` | Chuỗi ký tự (String) | Câu ví von mẫu mà hệ thống gợi ý để người học mượn ý giảng giải tiếp. |

### 2.4.2. Phát hiện và xử lý bước nhảy cóc tư duy (Logic Gap Analysis)

Một rào cản sư phạm kinh điển đối với sinh viên ngành kỹ thuật là hiện tượng "Ngộ nhận tri thức" (The Curse of Knowledge). Người học thường ngầm hiểu các bước trung gian trong suy nghĩ của mình, từ đó nêu ra tiền đề A rồi nhảy cóc ngay đến kết luận B mà bỏ qua cơ chế chuyển tiếp bản chất.

- **Ví dụ điển hình**: Một sinh viên khi giải thích bài học về Lập trình C nâng cao đã khẳng định: *"Khi xử lý các mảng dữ liệu lớn, chúng ta nên dùng con trỏ vì con trỏ giúp chương trình chạy nhanh hơn rất nhiều."*
- **Phân tích lỗ hổng**: Sinh viên đã đưa ra một kết luận đúng về mặt kết quả, nhưng mắc phải một bước nhảy cóc logic nghiêm trọng: Không giải thích tại sao con trỏ lại nhanh? Cơ chế truyền địa chỉ ô nhớ (truyền tham chiếu) giúp CPU tránh được chi phí sao chép toàn bộ khối dữ liệu (deep copy) trên thanh ghi và bộ nhớ RAM ra sao?

Để tự động phát hiện và chấn chỉnh hiện tượng này, phân hệ `LogicGapFinder` trích xuất các lỗ hổng lập luận theo cấu trúc thông tin bộ ba chuẩn hóa:

**Cấu trúc Lỗ hổng Logic = [Nhận định (Claim), Mắt xích thiếu (Missing Link), Mức độ nghiêm trọng (Severity)]**

Trong đó:
1. **Nhận định (Claim)**: Mệnh đề hoặc kết luận mang tính khẳng định mà người học đưa ra trong bài giảng.
2. **Mắt xích thiếu (Missing Link)**: Cơ chế kỹ thuật trung gian hoặc mối liên hệ nhân quả bản chất bị bỏ quên giữa tiền đề và kết luận.
3. **Mức độ nghiêm trọng (Severity)**: Được phân loại thành 3 cấp độ:
   - *Thấp (LOW)*: Bỏ qua chi tiết phụ trợ, không ảnh hưởng lớn đến nhận thức tổng thể.
   - *Trung bình (MEDIUM)*: Bỏ sót cơ chế quy trình chính, khiến người nghe băn khoăn về cách vận hành.
   - *Nghiêm trọng (HIGH)*: Bỏ qua nguyên lý cốt lõi, dẫn đến hiểu sai bản chất kỹ thuật hoặc kết luận thiếu căn cứ.

*Bảng 2.3. Bảng phân tích mẫu một số bước nhảy cóc tư duy phổ biến trong giảng dạy CNTT*

| Lời giảng của sinh viên (Claim) | Mắt xích bản chất bị thiếu (Missing Link) | Mức độ (Severity) | Phản biện gợi mở của Persona AI |
| :--- | :--- | :---: | :--- |
| "Dùng đệ quy sẽ làm tràn bộ nhớ Stack." | Chưa giải thích: Mỗi lần hàm gọi lại chính nó thì một Stack Frame mới lại được đẩy vào ngăn xếp mà chưa được giải phóng. | MEDIUM | "Ủa chú ơi, Stack là cái ngăn xếp đồ chơi hả chú? Sao gọi lại chính mình thì nó lại bị tràn đầy vậy chú?" *(Bé Bắp)* |
| "Hệ điều hành dùng phân trang để tránh phân mảnh bộ nhớ." | Chưa giải thích: Bộ nhớ vật lý được chia thành các Frame cố định, chương trình được chia thành các Page cùng kích thước nên không còn khoảng trống thừa giữa chừng. | HIGH | "Tôi nghe bạn bảo phân trang chống phân mảnh, nhưng cơ chế chia frame và map địa chỉ ảo sang vật lý diễn ra thế nào mà triệt tiêu được phân mảnh ngoài?" *(Thầy Tuấn)* |

### 2.4.3. Thuật toán đo lường độ sáng rõ ngôn từ (Clarity Scoring Algorithm)

Điểm sáng rõ ngôn từ (Clarity Score - ký hiệu là C) là một chỉ số định lượng dao động trong thang điểm từ 0 đến 100 điểm. Chỉ số này phản ánh năng lực sư phạm, mức độ bình dân hóa tri thức và tính chặt chẽ trong lập luận của người học sau mỗi lượt giảng.

Chỉ số C được tính toán tự động dựa trên mô hình kết hợp đa trọng số của ba thành phần cốt lõi:

**Công thức tổng quát:**

    Điểm sáng rõ (C) = (0.4 × S_analogy) + 0.3 × (100 - P_jargon) + (0.3 × S_logic)

Trong đó:
- **S_analogy (Trọng số 40%)**: Điểm số của tính trực quan và khả năng vận dụng phép ẩn dụ đời thường (thang điểm 0 - 100). Đạt từ 85 - 100 điểm nếu người học đưa ra ví von sáng tạo, phù hợp với thế giới quan của Persona; đạt 0 - 50 điểm nếu giảng giải thuần túy khô khan theo định nghĩa sách giáo khoa.
- **P_jargon (Trọng số 30%)**: Điểm phạt tỷ lệ thuận với số lượng biệt ngữ chuyên ngành chưa được giải thích. Công thức xác định điểm phạt:
    
    Điểm phạt P_jargon = Min(100, Số lượng biệt ngữ chưa giải thích × 20)
    
  Thành phần `(100 - P_jargon)` đại diện cho điểm làm chủ thuật ngữ. Nếu trong lượt nói không có thuật ngữ vi phạm, thành phần này đạt điểm tối đa là 100; nếu có từ 5 thuật ngữ vi phạm trở lên, điểm thành phần này bị kéo về 0 điểm.
- **S_logic (Trọng số 30%)**: Điểm số về tính liên tục của mạch lập luận (thang điểm 0 - 100). Điểm khởi tạo là 100 điểm và được khấu trừ lũy tiến theo mức độ của các bước nhảy cóc tư duy được phát hiện:
  - Khấu trừ 10 điểm cho mỗi lỗi logic mức độ Thấp (LOW).
  - Khấu trừ 25 điểm cho mỗi lỗi logic mức độ Trung bình (MEDIUM).
  - Khấu trừ 40 điểm cho mỗi lỗi logic mức độ Nghiêm trọng (HIGH).
  Điểm S_logic tối thiểu không nhỏ hơn 0 điểm.

*Bảng 2.4. Bảng ví dụ minh họa cách tính Điểm sáng rõ C cho một lượt giảng giải thực tế*

| Tham số thành phần | Giá trị đo lường thực tế | Điểm số thành phần | Trọng số áp dụng | Điểm đóng góp vào tổng |
| :--- | :--- | :---: | :---: | :---: |
| **Ẩn dụ trực quan (`S_analogy`)** | Ví von "RAM như mặt bàn làm việc, CPU như nhân viên xử lý tài liệu" | 90 / 100 | 40% (0.4) | **36.0 điểm** |
| **Làm chủ thuật ngữ (`100 - P_jargon`)** | Xuất hiện 1 thuật ngữ chuyên ngành chưa giải thích kịp (`P_jargon = 1 × 20 = 20`) | 80 / 100 | 30% (0.3) | **24.0 điểm** |
| **Tính liên tục logic (`S_logic`)** | Mạch lập luận tốt, chỉ xuất hiện 1 lỗi logic mức độ Thấp (`S_logic = 100 - 10 = 90`) | 90 / 100 | 30% (0.3) | **27.0 điểm** |
| **TỔNG ĐIỂM SÁNG RÕ (C)** | **Điểm số cuối cùng hiển thị trên giao diện lượt thoại** | — | — | **87 / 100 điểm** *(Hạng Xuất Sắc)* |

---

## 2.5. Công nghệ nhận diện và tổng hợp giọng nói hai chiều (Web Speech STT/TTS)

Nhằm mang lại trải nghiệm tương tác chân thực như một buổi thuyết trình giảng giải trực tiếp trên bục giảng, hệ thống tích hợp bộ đôi công nghệ xử lý âm thanh hai chiều chạy cục bộ trên trình duyệt Web (Browser Native).

### 2.5.1. Nhận diện giọng nói thời gian thực (Speech-to-Text - STT) và giải thuật Base-Text Offset

- **Công nghệ nền tảng**: Hệ thống khai thác trực tiếp giao diện `webkitSpeechRecognition` của chuẩn Web Speech API chạy trên nhân trình duyệt Chromium. Ưu điểm vượt trội của giải pháp này là:
  - **Độ trễ xử lý 0ms**: Xử lý âm thanh ngay trên máy khách (Client-side), không mất thời gian nén và truyền tải file âm thanh qua máy chủ trung gian.
  - **Tiết kiệm tài nguyên và bảo mật**: Không tốn chi phí gọi API STT thương mại của bên thứ ba, bảo mật tối đa quyền riêng tư giọng nói của sinh viên.
- **Giải thuật triệt tiêu lặp từ (Base-Text Offset Algorithm)**:
  Trong quá trình phát triển thực nghiệm, Web Speech API thường gặp hiện tượng lặp từ cấp số nhân khi người dùng bật/tắt micro nhiều lần hoặc nói ngắt quãng do cơ chế ghép chuỗi kết quả tạm thời (`interimResults`). Hệ thống đã thiết kế giải thuật chụp mốc văn bản nền (`baseSpeechInputRef`):
  1. *Bước 1 (Ghi nhận mốc nền)*: Khi người dùng bấm kích hoạt micro, hệ thống ghi nhận toàn bộ chuỗi ký tự đang có sẵn trong khung nhập liệu vào một biến tham chiếu bất biến: `baseSpeechInputRef.current = inputValue.trim()`.
  2. *Bước 2 (Ghép chuỗi làm sạch)*: Mỗi khi sự kiện âm thanh `onresult` trả về chuỗi văn bản mới nhận diện (`spokenText`), hệ thống làm sạch khoảng trắng thừa và ghép trực tiếp phía sau mốc nền: `Văn bản mới = base ? (base + " " + clean) : clean`. Cơ chế này loại bỏ hoàn toàn việc nhân đôi từ ngữ.
  3. *Bước 3 (Giải phóng phần cứng tức thì)*: Khi người học tắt micro, hệ thống thực thi phương thức ngắt cưỡng bức `recognition.abort()` thay vì `recognition.stop()`. Thao tác này giải phóng quyền chiếm dụng micro của phần cứng ngay lập tức trong 0 mili-giây, khắc phục triệt để lỗi xung đột tiến trình và thông báo lỗi `aborted`.

### 2.5.2. Tổng hợp giọng nói đa sắc thái theo lăng kính nhân vật (Text-to-Speech - TTS)

- **Cơ chế hoạt động**: Khai thác giao diện `SpeechSynthesisUtterance` tích hợp sẵn trong trình duyệt. Mỗi khi Persona AI phản hồi, nội dung câu hỏi phản biện sẽ được chuyển hóa thành giọng đọc tiếng Việt (`vi-VN`) với các thông số âm học được cá nhân hóa theo từng độ tuổi nhân vật (Bảng 2.5).
- **Bộ lọc âm học thích ứng**:
  - Tự động điều chỉnh cao độ (Pitch) và tốc độ đọc (Rate) phù hợp với tâm lý nhân vật: Giọng trẻ em (Bé Bắp) trong trẻo líu lo, giọng nhân viên công sở (Chị Mai) thanh lịch nhã nhặn, giọng lão nông (Bác Năm) trầm ấm thân thương, giọng giảng viên IT (Thầy Tuấn) dứt khoát nghiêm nghị.
  - Tự động hủy phát âm cũ (`speechSynthesis.cancel()`) khi chuyển đổi câu hoặc khi người dùng bắt đầu nói, ngăn chặn hoàn toàn hiện tượng chồng chéo âm thanh hai chiều.

*Bảng 2.5. Bảng thông số cấu hình âm học của 4 Persona AI trong hệ thống Text-to-Speech*

| Persona AI | Ngôn ngữ | Cao độ (Pitch) | Tốc độ (Rate) | Đặc trưng âm sắc và phong thái truyền cảm |
| :--- | :---: | :---: | :---: | :--- |
| **Bé Bắp** *(10 tuổi)* | `vi-VN` | 1.35 | 1.15 | Giọng nữ trong trẻo, nhịp điệu nhanh, ngơ ngác, tò mò, háo hức. |
| **Chị Mai** *(29 tuổi)* | `vi-VN` | 1.05 | 1.00 | Giọng nữ ấm áp, rõ ràng, tốc độ vừa phải, phong thái lịch thiệp công sở. |
| **Bác Năm** *(58 tuổi)* | `vi-VN` | 0.90 | 0.95 | Giọng nam trầm, nhịp điệu từ tốn, chất phác, mộc mạc Nam Bộ. |
| **Thầy Tuấn** *(45 tuổi)* | `vi-VN` | 0.80 | 1.05 | Giọng nam trầm đanh, dứt khoát, điềm đạm, nghiêm nghị, đậm chất học thuật. |

---

## 2.6. Khung chương trình đào tạo chuẩn hóa ba cấp độ và Cơ sở dữ liệu Supabase

Nhằm gắn kết chặt chẽ với chương trình đào tạo kỹ sư Công nghệ Phần mềm của Trường Đại học Điện lực, hệ thống xây dựng mô hình dữ liệu 3 cấp độ (Three-Tier Curriculum Architecture) trên Supabase PostgreSQL:
1. **Tầng 1 - Khối ngành (Academic Domains)**: Đại diện bởi `dom-it` (Công nghệ Thông tin).
2. **Tầng 2 - Học phần đặc thù (Academic Subjects)**: Gồm **37 môn học chuyên ngành** cốt lõi (Kiến trúc máy tính, Hệ điều hành, Lập trình C nâng cao, Cấu trúc dữ liệu và giải thuật, Cơ sở dữ liệu, v.v.).
3. **Tầng 3 - Bài giảng chi tiết (Academic Topics/Lectures)**: Mỗi môn học được chuẩn hóa thành **15 bài học chuyên sâu**, tạo thành kho tri thức chuẩn hóa với tổng cộng **555 bài giảng**.

Mô hình dữ liệu được quản lý qua các bảng quan hệ: `academic_domains`, `academic_subjects`, `domain_subjects` (bảng liên kết nhiều-nhiều), `academic_topics`, `user_progress`, `sessions`, `messages`, `evaluation_reports` và `vault_terms`.

---

## 2.7. Động cơ duy trì thói quen học tập (Streak Engine, XP và Gamification)

Để duy trì động lực rèn luyện của sinh viên, hệ thống tích hợp các yếu tố Game hóa (Gamification):
- **Streak Engine**: Theo dõi chuỗi ngày giảng giải liên tục của người học dựa trên mốc thời gian ISO chuẩn.
- **Ngọn lửa tiến trình (Progressive Flame Animation)**: Hiệu ứng hình ảnh ngọn lửa biến đổi linh hoạt từ tia lửa nhỏ (1-2 ngày), bùng cháy xanh (3-6 ngày) đến ngọn lửa hoàng kim rực rỡ (trên 7 ngày).
- **Hệ thống XP và Cấp độ**: Mỗi lượt giảng giải đạt điểm sáng rõ cao, mỗi thuật ngữ bóc trần thành công đều được cộng điểm kinh nghiệm (XP) để thăng hạng học thuật từ "Tập sự Feynman" lên "Bậc thầy Khảo thí".

---

## 2.8. Các công nghệ và thư viện sử dụng

*Bảng 2.6. Danh mục công nghệ và thư viện kỹ thuật sử dụng trong dự án ELIS*

| Công nghệ / Thư viện | Phiên bản | Vai trò kỹ thuật trong hệ thống |
| :--- | :---: | :--- |
| **React** | 18.3.1 | Thư viện UI cốt lõi, quản lý vòng đời component và Virtual DOM |
| **TypeScript** | 5.6.3 | Định kiểu tĩnh an toàn, ngăn ngừa lỗi runtime cho toàn bộ codebase |
| **Tailwind CSS** | 3.4.14 | Thiết kế giao diện phong cách Pastel hiện đại, responsive đa nền tảng |
| **Vite** | 5.4.21 | Công cụ build frontend hiệu năng cao, tối ưu dung lượng bundle |
| **Supabase (PostgreSQL)**| 2.119.0 | Cơ sở dữ liệu đám mây lưu trữ 37 môn học, 555 bài giảng và User Progress |
| **Google Gemini API** | 3.1 Flash-Lite | LLM tốc độ cao thực thi Pipeline hợp nhất Socratic & Analytics |
| **Web Speech API** | Native Browser | Công nghệ STT và TTS thời gian thực không độ trễ |
| **Zustand** | 4.5.5 | Thư viện quản lý state toàn cục nhẹ nhàng, hiệu năng cao |
| **Lucide React** | 0.453.0 | Bộ icon vector trực quan đồng bộ cho toàn bộ giao diện |
| **Sonner** | 2.0.8 | Hệ thống thông báo toast hiện đại, không gây chặn luồng người dùng |

---

## 2.9. Kết luận chương 2

Chương 2 đã thiết lập vững chắc nền tảng lý thuyết và cơ sở công nghệ cho đề tài. Việc kết hợp phương pháp Feynman cổ điển với Socratic Dialogue, phân tích ngầm 2 tầng, Web Speech STT/TTS và khung dữ liệu 37 môn học CNTT trên Supabase đã tạo ra một hệ thống công nghệ giáo dục độc đáo, sẵn sàng cho việc triển khai thực tế được trình bày chi tiết trong Chương 3.

---

# CHƯƠNG 3: TRIỂN KHAI VÀ ĐÁNH GIÁ HỆ THỐNG

## 3.1. Các vấn đề kỹ thuật cần giải quyết

Trong quá trình phát triển nền tảng ELIS, nhóm nghiên cứu đã đối mặt và giải quyết 5 bài toán kỹ thuật phức tạp (Bảng 3.1).

*Bảng 3.1. Tổng hợp các vấn đề kỹ thuật hóc búa và giải pháp kiến trúc đã triển khai*

| STT | Vấn đề kỹ thuật thực tế | Hậu quả nếu không xử lý | Giải pháp kiến trúc của ELIS |
| :---: | :--- | :--- | :--- |
| **1** | **Lặp từ cấp số nhân khi thu âm giọng nói STT** | Khi người dùng phát âm, văn bản trong ô input bị lặp lại liên tục: *"cái cái này cái này chú cái này chú không biết..."* do kết quả tích lũy của `interimResults` bị nối đè lên state cũ. | Xây dựng cơ chế **Base-text offset (`baseSpeechInputRef`)**: Ghi nhận chuỗi văn bản gốc trước khi bấm mic, hiển thị văn bản mới bằng công thức `baseText + cleanSpokenText`. |
| **2** | **Treo Microphone và xuất hiện lỗi `aborted`** | Khi bấm tắt mic, hàm `stop()` giữ phần cứng mic treo 3-5 giây chờ lọc khoảng lặng; instance bị tái khởi tạo làm bắn lỗi giả lập `toast.error("Mã lỗi: aborted")`. | Thay thế bằng **ngắt luồng phần cứng tức thì (`recognition.abort()`)**, unhook mọi event listener trước khi hủy và lọc bỏ hoàn toàn các mã vô hại (`aborted`, `no-speech`). |
| **3** | **Lệch vai Persona và Fallback biến thành Bé Bắp** | Khi người dùng đang nói chuyện với Chị Mai hoặc Thầy Tuấn, nếu mạng gặp sự cố hoặc timeout, hàm catch fallback tự động phát sinh câu hỏi Bé Bắp: *"Dạ chú ơi con chưa hiểu..."*. | Phát triển **Động cơ Fallback thông minh (`buildPersonaFallbackReply`)** đa kịch bản: phân biệt rõ 4 Persona, bảo toàn 100% lăng kính và danh xưng bất biến. |
| **4** | **Nghẽn mạng song song và lãng phí token (API Overload)** | Gọi 2 request độc lập (1 request phân tích Jargon và 1 request sinh câu trả lời Persona) gây độ trễ gấp đôi (> 3s), tốn gấp đôi token và dễ chạm rate limit. | Sáng tạo kỹ thuật **Unified Turn Call**: Gộp chung cả phân tích học thuật và đóng vai Socratic vào một cấu trúc JSON duy nhất, giảm 60% token và giảm độ trễ xuống < 1.5s. |
| **5** | **Quản lý dữ liệu lớn 37 môn CNTT & 555 bài học** | Tải toàn bộ cấu trúc bài giảng vào bộ nhớ frontend gây phình to bundle, khó khăn khi cập nhật tiến trình học của sinh viên. | Thiết kế **Three-Tier Database Schema trên Supabase**: Chuẩn hóa quan hệ qua `academic_domains`, `academic_subjects`, `academic_topics`, kết hợp bộ nhớ đệm `three-tier-curriculum.data.ts`. |

---

## 3.2. Thiết kế hệ thống

### 3.2.1. Kiến trúc tổng quan

Để đảm bảo tính mở rộng cao, khả năng bảo trì linh hoạt và độ trễ phản hồi thời gian thực, hệ thống ELIS được thiết kế theo mô hình kiến trúc phân tầng 4 tầng hiện đại (Layered Architecture). Mỗi tầng đảm nhận một nhóm trách nhiệm nghiệp vụ chuyên biệt, hoạt động độc lập và chỉ giao tiếp với tầng liền kề thông qua các giao diện lập trình (APIs) và dịch vụ được chuẩn hóa:

**a) Tầng Giao diện Người dùng (Presentation Layer)**

Tầng giao diện được xây dựng trên nền tảng ứng dụng một trang (Single Page Application - SPA) sử dụng React 18, TypeScript và Tailwind CSS, mang phong cách thẩm mỹ Pastel êm dịu nhằm tạo cảm giác thoải mái, giảm căng thẳng tâm lý cho người học khi phải đối mặt với các môn học kỹ thuật phức tạp. Tầng này bao gồm các phân hệ màn hình chức năng chính:
- **Trang chủ và Mô-đun thử nghiệm trực tiếp (Landing & Live Trial)**: Cho phép sinh viên trải nghiệm ngay quy trình học tập Feynman mà không bắt buộc phải đăng nhập.
- **Danh mục bài giảng (Lectures Explorer)**: Khám phá toàn diện cây tri thức 37 môn học đặc thù ngành CNTT với 555 bài giảng chuyên sâu theo cấu trúc phân tầng.
- **Giảng đài thực hành Feynman (Live Room)**: Màn hình đàm thoại trực tiếp 1:1 giữa người học và AI Persona, tích hợp khung chat trực quan, nút thu âm giọng nói thời gian thực và thanh đo độ sáng rõ (Clarity Meter).
- **Thẻ năng lực thấu suốt (Feynman Mastery Card)**: Báo cáo năng lực tổng thể sau buổi học, xếp loại mức độ thấu hiểu, trích xuất câu ví von đời thường hay nhất và vạch ra các lỗ hổng cần củng cố.
- **Kho từ vựng và phép ẩn dụ (Vault)**: Nơi lưu trữ, quản lý và ôn tập các thuật ngữ chuyên ngành đã chinh phục thành công theo thuật toán lặp lại ngắt quãng SM-2.
- **Phòng luyện phản xạ Socratic 60 giây (Quick Drill Studio)**: Thử thách giải thích thuật ngữ kỹ thuật trong áp lực thời gian mà không được vi phạm danh sách từ cấm kỵ.

**b) Tầng Dịch vụ Ứng dụng (Application Services Layer)**

Đóng vai trò là cầu nối điều phối giữa giao diện người dùng và các động cơ xử lý ngầm, tầng dịch vụ ứng dụng quản lý trạng thái luồng dữ liệu và tích hợp các công nghệ phần cứng trình duyệt:
- **Dịch vụ bóc tách tài liệu (FastDocumentScanner)**: Tiếp nhận và xử lý đa định dạng tệp (PDF, DOCX, TXT) tải lên từ người dùng, chuẩn hóa văn bản và bóc tách các khái niệm kỹ thuật cốt lõi.
- **Dịch vụ giọng nói hai chiều (Speech Services)**: Hook `useSpeechToText` khai thác Web Speech API với cơ chế Base-text offset và ngắt kết nối micro tức thì (`abort()`); Hook `useTextToSpeech` phát âm thanh giọng đọc Persona tùy biến âm học (pitch, rate) theo độ tuổi nhân vật.
- **Quản lý tiến trình học tập (UserProgressService)**: Theo dõi và cập nhật trạng thái học tập của từng sinh viên độc lập theo User ID trên cơ sở dữ liệu.
- **Quản lý trạng thái và Game hóa (GamificationStore)**: Quản lý điểm kinh nghiệm (XP), chuỗi ngày học liên tục (Streak Engine) và ngọn lửa tiến trình (Progressive Flame Animation) thông qua thư viện Zustand.
- **Hệ thống viễn trắc và nhật ký kiểm toán (SystemLogger & Telemetry)**: Thu thập và ghi nhận toàn diện nhật ký vận hành, đo lường độ trễ mạng và phát hiện lỗi hệ thống theo thời gian thực.

**c) Tầng Động cơ Tác nhân AI và Phân tích Học thuật (Socratic Agent & Analytics Layer)**

Đây là "bộ não" thông minh của hệ thống, chịu trách nhiệm hiện thực hóa phương pháp sư phạm Feynman và Socrates:
- **Đường ống xử lý hợp nhất (Unified Turn Call Pipeline)**: Kỹ thuật gửi yêu cầu 1-lệnh tới mô hình ngôn ngữ lớn để thực thi song song cả hai nhiệm vụ: phân tích học thuật ngầm và sinh câu hỏi đối thoại Socrates trong một phản hồi JSON duy nhất.
- **Bộ bóc trần thuật ngữ (JargonDetector)**: Phân tích văn bản thời gian thực để nhận diện các biệt ngữ kỹ thuật mà người học sử dụng nhưng chưa được bình dân hóa hoặc giải thích bằng hình ảnh đời thường.
- **Bộ định vị lỗ hổng tư duy (LogicGapFinder)**: Quét mạch suy luận của người học để phát hiện các bước nhảy cóc logic thiếu căn cứ, trích xuất cấu trúc bộ ba gồm nhận định, mắt xích thiếu và mức độ nghiêm trọng.
- **Bộ đo lường độ sáng rõ ngôn từ (ClarityEvaluator)**: Thuật toán toán học lượng hóa điểm số mạch lạc của bài giảng trên thang điểm 100 dựa trên trọng số của ẩn dụ, điểm phạt Jargon và tính liên tục logic.
- **Động cơ đối thoại đa nhân vật (Persona Socratic Engine)**: Đóng vai 4 hình tượng người nghe tò mò (Bé Bắp, Chị Mai, Bác Năm, Thầy Tuấn) tuân thủ 100% lăng kính nhận thức và đại từ nhân xưng bất biến.
- **Động cơ dự phòng thông minh (Dynamic Persona Fallback Engine)**: Tự động phản hồi bằng câu thoại mẫu bảo toàn danh xưng khi gặp sự cố ngắt kết nối mạng hoặc lỗi API, đảm bảo trải nghiệm học tập không gián đoạn.

**d) Tầng Lưu trữ Dữ liệu Bền vững (Data Persistence Layer)**

Đảm bảo an toàn, bảo mật và tính toàn vẹn của dữ liệu học thuật trên nền tảng đám mây:
- **Cơ sở dữ liệu Supabase (PostgreSQL)**: Lưu trữ các bảng dữ liệu có cấu trúc: `academic_domains` (Nhóm ngành), `academic_subjects` (37 môn học CNTT), `academic_topics` (555 bài giảng), `stage_sessions` (Phiên giảng), `vault_terms` (Kho thuật ngữ) và `user_progress` (Tiến trình sinh viên).
- **Bộ nhớ đệm cục bộ (Local Curriculum Cache)**: Bộ dữ liệu tĩnh `three-tier-curriculum.data.ts` dự phòng khởi tạo sẵn sàng cho chế độ ngoại tuyến.
- **Mô hình Ngôn ngữ Lớn Google Gemini REST API**: Sử dụng mô hình `gemini-3.1-flash-lite` phục vụ đàm thoại thời gian thực tốc độ cao và chi phí tối ưu.

### 3.2.2. Biểu đồ Use-Case tổng quát

Hệ thống ELIS được thiết kế phân định ranh giới trách nhiệm rõ ràng theo mô hình **3 nhóm tác nhân độc lập (Independent Actors)**:
1. **Người dùng / Sinh viên (`User` / `Learner`)**: Tác nhân trung tâm tham gia quy trình học tập theo phương pháp Feynman, có quyền đăng nhập tài khoản, duyệt cây chương trình 37 môn học CNTT, bóc tách tài liệu bài giảng, thực hành giảng giải 1:1 với AI Persona, tra cứu kho thuật ngữ (Vault), luyện phản xạ 60 giây, nhận thẻ chứng nhận năng lực và gửi khiếu nại đánh giá.
2. **Kiểm duyệt viên học thuật (`Curator`)**: Chuyên gia phụ trách từng nhóm ngành học thuật, có nhiệm vụ thẩm định chất lượng tài liệu bài giảng do sinh viên đóng góp và chuẩn hóa danh mục biệt ngữ kỹ thuật cùng các câu ví von đời thường.
3. **Quản trị viên hệ thống (`Admin`)**: Quản trị toàn diện nền tảng: quản lý danh mục môn học và bài giảng, cấu hình tiêu chí và Rubric chấm điểm Socratic, tiếp nhận và xử lý các khiếu nại học thuật của sinh viên (Audit Center), và tinh chỉnh tham số mô hình AI.

Dưới đây là mã PlantUML mô tả biểu đồ Use-Case tổng quát của hệ thống (Hình 3.1), phân định rõ 2 nhóm chức năng: Nhóm chức năng chính (Core) và Nhóm chức năng phụ/hỗ trợ & quản trị:

![Hình 3.1. Biểu đồ Use-Case tổng quát phân chia 3 phân hệ của hệ thống ELIS](scratch/diagrams/fig_3_1.png)
*Hình 3.1. Biểu đồ Use-Case tổng quát phân chia 3 phân hệ của hệ thống ELIS*

---

### 3.2.3. Bảng đặc tả Use-Case tổng hợp

Toàn bộ các ca sử dụng (Use-Case) của hệ thống ELIS được phân định rành mạch thành **8 chức năng chính** (Bảng 3.2) và **10 chức năng phụ, hỗ trợ & quản trị** (Bảng 3.3):

*Bảng 3.2. Bảng đặc tả tổng hợp 8 chức năng chính của hệ thống ELIS*

| STT | Mã Use-Case | Tên Chức Năng Chính | Tác Nhân Chính | Quan Hệ Phụ Thuộc | Mục Tiêu Nghiệp Vụ Cốt Lõi |
| :---: | :---: | :--- | :--- | :--- | :--- |
| 1 | **UC-CORE-01** | Giảng đài thực hành Feynman Live 1:1 với AI Persona | Người học, AI Persona | `<<include>>` UC-CORE-08 | Không gian đàm thoại 1:1 với 4 Persona Socratic (Bé Bắp, Chị Mai, Bác Năm, Thầy Tuấn), đóng vai người nghe tò mò vặn vẹo. |
| 2 | **UC-CORE-02** | Giao tiếp giọng nói 2 chiều STT & TTS thích ứng nhân vật | Người học, AI Persona | `<<include>>` UC-CORE-01 | Web Speech STT chống lặp từ bằng Base-text offset, ngắt micro 0ms và TTS phát âm thanh giọng đọc tương ứng độ tuổi nhân vật. |
| 3 | **UC-CORE-03** | Bóc trần Jargon & Lỗ hổng logic qua Unified Turn Call | Động cơ Phân tích | `<<include>>` UC-CORE-01 | Chạy ngầm trong lượt gọi 1-lệnh: Gán nhãn Jargon Đỏ/Xanh và bóc trần bước nhảy cóc logic [Claim, Missing Link, Severity]. |
| 4 | **UC-CORE-04** | Thước đo độ sáng rõ (Clarity Meter) & Gợi ý phép ẩn dụ | Người học, Động cơ AI | `<<include>>` UC-CORE-01 | Lượng hóa điểm mạch lạc (0-100) theo công thức toán học và đề xuất 2 hình ảnh ví von đời thường phù hợp khi bế tắc tư duy. |
| 5 | **UC-CORE-05** | Thẩm định mức độ thấu suốt & Xuất Thẻ Feynman | Người học, Động cơ AI | `<<include>>` UC-CORE-01 | Đánh giá tổng phổ phiên học, cấp thẻ Feynman Mastery Card, trích xuất Best Analogy Quote và cập nhật trạng thái bài học COMPLETED. |
| 6 | **UC-CORE-06** | Đấu trường luyện phản xạ Socratic 60 giây loại trừ từ cấm | Người học, Giám khảo AI | Độc lập | Thử thách giải thích thuật ngữ trong 60 giây loại trừ từ cấm (Banned Jargons), AI bắt lỗi thời gian thực và thưởng điểm XP. |
| 7 | **UC-CORE-07** | Bóc tách tài liệu học thuật đa định dạng tự động | Người học | Độc lập | Xử lý đa định dạng (PDF/DOCX/TXT), chuẩn hóa Unicode NFC, chunking thông minh và trích xuất danh mục biệt ngữ bẫy. |
| 8 | **UC-CORE-08** | Khám phá cây chương trình 37 môn học và 555 bài giảng | Người học | Độc lập | Duyệt toàn diện 37 môn học CNTT và 555 bài giảng chuyên sâu theo 3 tầng Domain -> Subject -> Topic kèm chuẩn đầu ra. |

*Bảng 3.3. Bảng đặc tả tổng hợp 10 chức năng phụ, hỗ trợ học tập và quản trị hệ thống*

| STT | Mã Use-Case | Tên Chức Năng Phụ / Hỗ Trợ | Phân Hệ Nghiệp Vụ | Tác Nhân | Mục Tiêu & Vai Trò Hỗ Trợ |
| :---: | :---: | :--- | :--- | :--- | :--- |
| 1 | **UC-SUB-01** | Đăng ký, Đăng nhập & Xác thực tài khoản | Phân hệ Người học | Người học | Xác thực an toàn qua Supabase Auth JWT, đăng nhập 1-click hoặc chế độ Khách vãng lai. |
| 2 | **UC-SUB-02** | Bàn chỉ huy tiến độ học tập (Command Dashboard) | Phân hệ Người học | Người học | Trung tâm chỉ huy theo dõi số bài học, tỷ lệ thấu suốt, biểu đồ tuần tự và lối tắt vào học nhanh. |
| 3 | **UC-SUB-03** | Kho Thuật Ngữ & Ẩn Dụ cá nhân hóa (Vault) | Phân hệ Người học | Người học | Lưu trữ các cặp Thuật ngữ - Ẩn dụ và ôn tập Flashcard lặp lại ngắt quãng (Spaced Repetition SM-2). |
| 4 | **UC-SUB-04** | Động cơ Game hóa (XP, Streak, Progressive Flame) | Phân hệ Người học | Toàn hệ thống | Tích lũy điểm XP, duy trì chuỗi học tập liên tục (Streak Engine 36h) và ngọn lửa tiến trình 3 cấp độ. |
| 5 | **UC-SUB-05** | Chia sẻ Thẻ Thấu Suốt công khai | Phân hệ Người học | Người học, Cộng đồng | Tạo liên kết bảo mật (Share Token) cho phép người học chia sẻ thành tích và thẻ chứng nhận ra mạng xã hội. |
| 6 | **UC-SUB-06** | Kiểm duyệt giáo trình học thuật tải lên | Phân hệ Kiểm duyệt | Kiểm duyệt viên | Thẩm định chất lượng tài liệu sinh viên đóng góp và chuẩn hóa các cặp thuật ngữ trước khi nạp vào kho. |
| 7 | **UC-SUB-07** | Quản trị chương trình đào tạo 37 môn học | Phân hệ Quản trị | Quản trị viên | Thêm, sửa, cập nhật cấu trúc bài giảng, môn học và chuẩn đầu ra trên Supabase. |
| 8 | **UC-SUB-08** | Cấu hình Rubric & Trung tâm kiểm toán khiếu nại | Phân hệ Quản trị | Quản trị viên | Tinh chỉnh trọng số chấm điểm Clarity, ngưỡng Socratic và tiếp nhận/xử lý các khiếu nại học thuật. |
| 9 | **UC-SUB-09** | Cấu hình tham số AI & Cài đặt hệ thống | Phân hệ Quản trị | Quản trị viên | Quản lý khóa Gemini API Key, điều chỉnh nhiệt độ lấy mẫu (Temperature), timeout và Prompt Persona. |
| 10 | **UC-SUB-10** | Động cơ dự phòng thông minh bảo toàn danh xưng | Động cơ AI | AI Engine | Tự động phát sinh câu thoại gợi mở đúng danh xưng nhân vật khi gặp sự cố mạng hoặc timeout API. |

---

### 3.2.4. Đặc tả chi tiết các chức năng chính (kèm Biểu đồ tuần tự)

Dưới đây là đặc tả chi tiết 8 chức năng chính của hệ thống ELIS, được sắp xếp ưu tiên từ các chức năng đột phá AI và công nghệ giọng nói ấn tượng nhất, mỗi chức năng gồm bảng đặc tả nghiệp vụ và Biểu đồ tuần tự (Sequence Diagram) tương ứng:

#### 3.2.4.1. Chức năng chính 1: Giảng đài thực hành Feynman Live 1:1 với AI Persona (UC-CORE-01)

*Bảng 3.4. Đặc tả chi tiết chức năng chính "Giảng đài thực hành Feynman Live 1:1 với AI Persona"*

| Thuộc tính | Chi tiết đặc tả |
| :--- | :--- |
| **Mã Use-Case** | **UC-CORE-01 - FEYNMAN_STAGE_LIVE_ROOM** |
| **Tác nhân chính** | Người học / Sinh viên, Khán giả AI Persona |
| **Tiền điều kiện** | Người học đã chọn bài học (hoặc tài liệu cá nhân) và chọn 1 trong 4 Khán giả AI Socratic. |
| **Luồng sự kiện chính** | 1. Hệ thống hiển thị giao diện Giảng đài Live 1:1 khớp chiều cao màn hình: Cột trái là khung đàm thoại Socratic; Cột phải là thanh tra thuật ngữ và tóm tắt kiến thức.<br>2. Persona gửi lời chào ban đầu theo đúng danh xưng quy định (Bé Bắp: "chú/cô", Chị Mai: "bạn", Bác Năm: "cháu", Thầy Tuấn: "bạn").<br>3. Người học nhập nội dung giảng giải qua bàn phím hoặc nói qua Micro.<br>4. Hệ thống kích hoạt Unified Turn Call gửi lời giảng tới Gemini API.<br>5. Persona phản hồi 1-2 câu hỏi Socratic vặn vẹo theo đúng lăng kính nhận thức nhân vật, tuyệt đối không giảng thay người học.<br>6. Thanh đo độ sáng rõ (Clarity Meter) và danh sách thuật ngữ Jargon ở cột phải tự động cập nhật.<br>7. Nếu auto-speak bật, hệ thống tự động phát âm thanh TTS lời thoại Persona.<br>8. Tiến trình bài học được cập nhật trạng thái `IN_PROGRESS` lên Supabase. |
| **Luồng ngoại lệ** | - **4a. Mất kết nối mạng / Lỗi API**: Động cơ `buildPersonaFallbackReply` tự động kích hoạt, phản hồi câu thoại gợi mở đúng danh xưng nhân vật, đảm bảo bài học không bị ngắt quãng.<br>- **4b. Người học nói "Không biết"**: AI động viên theo đúng phong thái nhân vật và gợi mở góc nhìn thực tế. |
| **Hậu điều kiện** | Toàn bộ phiên giảng, các thuật ngữ đã giải thích và điểm sáng rõ được lưu trữ bền vững trên Supabase. |

![Hình 3.2. Biểu đồ tuần tự chức năng Giảng đài thực hành Feynman Live 1:1 (UC-CORE-01)](scratch/diagrams/fig_3_2.png)
*Hình 3.2. Biểu đồ tuần tự chức năng Giảng đài thực hành Feynman Live 1:1 (UC-CORE-01)*

---

#### 3.2.4.2. Chức năng chính 2: Giao tiếp giọng nói hai chiều STT & TTS (UC-CORE-02)

*Bảng 3.5. Đặc tả chi tiết chức năng chính "Giao tiếp giọng nói hai chiều STT & TTS"*

| Thuộc tính | Chi tiết đặc tả |
| :--- | :--- |
| **Mã Use-Case** | **UC-CORE-02 - DUAL_VOICE_SPEECH_SERVICES** |
| **Tác nhân chính** | Người học, Khán giả AI Persona |
| **Tiền điều kiện** | Trình duyệt người học hỗ trợ Web Speech API và đã cấp quyền truy cập Microphone. |
| **Luồng sự kiện chính** | 1. Người học nhấn nút Bật Micro trên giao diện Giảng đài Live.<br>2. Hook `useSpeechToText` ghi nhận chuỗi văn bản gốc tại mốc bắt đầu (`baseSpeechInputRef`).<br>3. Người học nói lời giảng giải; hệ thống nhận diện âm thanh và hiển thị văn bản theo công thức `baseText + cleanSpokenText` triệt tiêu lỗi lặp từ.<br>4. Người học nhấn nút Tắt Micro (hoặc nhấn Gửi).<br>5. Hệ thống gọi phương thức ngắt luồng phần cứng tức thì (`recognition.abort()`), giải phóng micro 0ms delay.<br>6. Lời giảng được gửi đi; khi nhận phản hồi từ Persona, Hook `useTextToSpeech` tự động tổng hợp giọng nói.<br>7. Âm thanh lời thoại Persona được phát với cao độ (Pitch) và tốc độ (Rate) đặc trưng theo độ tuổi nhân vật.<br>8. Nếu người học bấm Micro nói chen ngang, hệ thống tự động ngắt âm thanh TTS đang phát để chống xung đột âm thanh hai chiều. |
| **Luồng ngoại lệ** | - **1a. Trình duyệt không hỗ trợ Web Speech API**: Ẩn nút Micro, thông báo người học nhập văn bản bằng bàn phím.<br>- **1b. Người dùng từ chối cấp quyền Micro**: Hiển thị hướng dẫn cấp quyền Microphone trên trình duyệt. |
| **Hậu điều kiện** | Lời nói được chuyển thành văn bản chính xác; âm thanh Persona được phát mượt mà. |

![Hình 3.3. Biểu đồ tuần tự chức năng Giao tiếp giọng nói hai chiều STT & TTS (UC-CORE-02)](scratch/diagrams/fig_3_3.png)
*Hình 3.3. Biểu đồ tuần tự chức năng Giao tiếp giọng nói hai chiều STT & TTS (UC-CORE-02)*

---

#### 3.2.4.3. Chức năng chính 3: Bóc trần Jargon & Lỗ hổng logic thời gian thực (UC-CORE-03)

*Bảng 3.6. Đặc tả chi tiết chức năng chính "Bóc trần Jargon & Lỗ hổng logic thời gian thực"*

| Thuộc tính | Chi tiết đặc tả |
| :--- | :--- |
| **Mã Use-Case** | **UC-CORE-03 - REALTIME_JARGON_LOGIC_ANALYZER** |
| **Tác nhân chính** | Động cơ Phân tích Học thuật (AI Analytics Engine) |
| **Tiền điều kiện** | Tiếp nhận văn bản lời giảng giải của người học từ UC-CORE-01. |
| **Luồng sự kiện chính** | 1. Động cơ phân tích chạy đồng thời trong cấu trúc JSON của Unified Turn Call.<br>2. **Phân tích Jargon**: Quét toàn bộ từ ngữ trong lượt phát biểu, đối chiếu với từ điển thuật ngữ chuyên ngành bài học:<br>- Nhận diện các biệt ngữ chưa được giải thích bình dân (Unexplained Jargons) -> Đánh dấu Badge Đỏ.<br>- Nhận diện các biệt ngữ đã được giải thích hoặc ví von đời thường thành công (Explained Jargons) -> Đánh dấu Badge Xanh.<br>3. **Phân tích Logic Gap**: Đánh giá tính liên tục của mạch lập luận giữa các câu giảng:<br>- Phát hiện các tiền đề bị bỏ qua hoặc kết luận đột ngột thiếu cơ sở chứng minh.<br>- Bóc tách theo cấu trúc bộ ba chuẩn hóa: `[claim, missingLink, severity]`.<br>4. Hệ thống chuyển đổi dữ liệu phân tích thành các thẻ giao diện trực quan.<br>5. Cập nhật thẻ Jargon và thẻ Logic Gap lên Thanh tra Thuật ngữ gắn đáy (Docked Terminology Inspector) ở cột bên phải màn hình. |
| **Luồng ngoại lệ** | - **2a. Không dùng thuật ngữ nhưng giải thích sai**: Hệ thống không gán cờ Jargon mà kích hoạt cờ cảnh báo khái niệm sai để Persona vặn vẹo. |
| **Hậu điều kiện** | Danh sách bẫy thuật ngữ và lỗ hổng tư duy được lưu vết trong biên bản phiên học. |

![Hình 3.4. Biểu đồ tuần tự chức năng Bóc trần Jargon & Lỗ hổng logic thời gian thực (UC-CORE-03)](scratch/diagrams/fig_3_4.png)
*Hình 3.4. Biểu đồ tuần tự chức năng Bóc trần Jargon & Lỗ hổng logic thời gian thực (UC-CORE-03)*

---

#### 3.2.4.4. Chức năng chính 4: Thước đo độ sáng rõ ngôn từ & Gợi ý phép ẩn dụ (UC-CORE-04)

*Bảng 3.7. Đặc tả chi tiết chức năng chính "Thước đo độ sáng rõ ngôn từ & Gợi ý phép ẩn dụ"*

| Thuộc tính | Chi tiết đặc tả |
| :--- | :--- |
| **Mã Use-Case** | **UC-CORE-04 - CLARITY_METER_AND_ANALOGY_SUGGESTER** |
| **Tác nhân chính** | Người học, Động cơ AI |
| **Tiền điều kiện** | Đang trong phiên đàm thoại Live Room. |
| **Luồng sự kiện chính** | 1. Sau mỗi lượt trao đổi, hệ thống tính toán điểm sáng rõ ngôn từ `ClarityScore` theo công thức đa trọng số (phép ẩn dụ, phạt biệt ngữ, tính liên tục logic).<br>2. Chuẩn hóa điểm số về dải từ 0 đến 100 điểm.<br>3. Cập nhật thanh đo độ sáng rõ (Clarity Meter) với màu sắc chuyển động: Đỏ (<50 điểm), Vàng (50-79 điểm), Xanh lá (>=80 điểm - Đạt chuẩn thấu suốt Feynman).<br>4. Nếu người học gặp bế tắc trong việc tìm hình ảnh đời thường: Bấm nút "Cần gợi ý ẩn dụ" trên giao diện.<br>5. Hệ thống gửi prompt truy vấn Gemini để sinh 2 phép ẩn dụ quen thuộc phù hợp với lăng kính của Persona đang trò chuyện.<br>6. Hiển thị hộp thoại gợi ý ẩn dụ; người học đọc tham khảo và tiếp tục lượt giảng giải. |
| **Luồng ngoại lệ** | - **5a. Mất kết nối khi yêu cầu gợi ý**: Tự động lấy các câu ẩn dụ mẫu được chuẩn bị sẵn trong bộ đệm tĩnh `vault_terms`. |
| **Hậu điều kiện** | Điểm số được hiển thị liên tục, người học nhận được gợi ý trợ giúp kịp thời. |

![Hình 3.5. Biểu đồ tuần tự chức năng Thước đo độ sáng rõ ngôn từ & Gợi ý phép ẩn dụ (UC-CORE-04)](scratch/diagrams/fig_3_5.png)
*Hình 3.5. Biểu đồ tuần tự chức năng Thước đo độ sáng rõ ngôn từ & Gợi ý phép ẩn dụ (UC-CORE-04)*

---

#### 3.2.4.5. Chức năng chính 5: Thẩm định mức độ thấu suốt & Xuất Thẻ Feynman (UC-CORE-05)

*Bảng 3.8. Đặc tả chi tiết chức năng chính "Thẩm định mức độ thấu suốt & Xuất Thẻ Feynman"*

| Thuộc tính | Chi tiết đặc tả |
| :--- | :--- |
| **Mã Use-Case** | **UC-CORE-05 - FEYNMAN_MASTERY_CARD_EVALUATION** |
| **Tác nhân chính** | Người học / Sinh viên |
| **Tiền điều kiện** | Phiên giảng đài đã hoàn thành tối thiểu 3 lượt trao đổi đàm thoại. |
| **Luồng sự kiện chính** | 1. Người học nhấn nút "Kết thúc phiên giảng" trên thanh công cụ.<br>2. Hệ thống hiển thị hộp thoại xác nhận kết thúc buổi học.<br>3. Người học xác nhận; hệ thống kích hoạt hàm `buildMasteryReportPrompt` thu thập toàn bộ biên bản cuộc đàm thoại.<br>4. Gửi yêu cầu thẩm định tổng thể tới Gemini API để tính toán: Điểm số Clarity trung bình, Điểm độ hoàn thiện Logic, Trích xuất câu ví von đời thường hay nhất (Best Analogy Quote), Danh sách 2-3 lỗ hổng kiến thức cần ôn tập lại.<br>5. Nếu Điểm Clarity >= 80 điểm: Hệ thống cập nhật trạng thái bài học thành `COMPLETED` (Đã thấu suốt) trên Supabase; cộng thưởng 100 XP và tăng chuỗi Streak.<br>6. Nếu Điểm Clarity < 80 điểm: Đánh dấu trạng thái `IN_PROGRESS` (Cần củng cố thêm).<br>7. Điều hướng sang màn hình Thẻ Năng Lực Thấu Suốt (`/stage/:sessionId/report`).<br>8. Hiển thị Thẻ Feynman Mastery Card với hiệu ứng thẩm mỹ Pastel sắc nét; cung cấp các nút: "Tải ảnh thẻ chứng nhận (PNG)", "Sao chép liên kết chia sẻ công khai" và "Lưu vào Kho Thuật Ngữ Vault". |
| **Luồng ngoại lệ** | - **4a. Phiên đàm thoại quá ngắn (< 3 lượt thoại)**: Thông báo người học cần giảng giải thêm ít nhất 1-2 lượt để có đủ dữ liệu đánh giá học thuật.<br>- **4b. Lỗi API thẩm định**: Sử dụng thuật toán heuristic dự phòng tính điểm trung bình từ các lượt trước đó để kết xuất thẻ. |
| **Hậu điều kiện** | Bài giảng được cập nhật trạng thái tiến trình, thẻ chứng nhận được lưu trữ bền vững trên Supabase. |

![Hình 3.6. Biểu đồ tuần tự chức năng Thẩm định mức độ thấu suốt & Xuất Thẻ Feynman (UC-CORE-05)](scratch/diagrams/fig_3_6.png)
*Hình 3.6. Biểu đồ tuần tự chức năng Thẩm định mức độ thấu suốt & Xuất Thẻ Feynman (UC-CORE-05)*

---

#### 3.2.4.6. Chức năng chính 6: Đấu trường luyện phản xạ Socratic 60 giây (UC-CORE-06)

*Bảng 3.9. Đặc tả chi tiết chức năng chính "Đấu trường luyện phản xạ Socratic 60 giây"*

| Thuộc tính | Chi tiết đặc tả |
| :--- | :--- |
| **Mã Use-Case** | **UC-CORE-06 - QUICK_DRILL_STUDIO** |
| **Tác nhân chính** | Người học / Sinh viên |
| **Tiền điều kiện** | Người học vào phân hệ Quick Drill Studio (`/admin/quick-drills`). |
| **Luồng sự kiện chính** | 1. Người học chọn một môn học CNTT và nhấn "Bắt đầu thử thách phản xạ".<br>2. Hệ thống tải ngẫu nhiên một khái niệm kỹ thuật từ `persona-drill-questions.data.ts` cùng danh sách 3 - 5 từ cấm kỵ (Banned Jargons).<br>3. Đồng hồ đếm ngược 60 giây bắt đầu chạy; hệ thống tự động bật Micro thu âm STT.<br>4. Người học giảng giải khái niệm bằng giọng nói, cố gắng sử dụng các ví dụ đời thường mà tuyệt đối không buột miệng nhắc đến từ cấm.<br>5. Động cơ phân tích thời gian thực quét chuỗi âm thanh/văn bản: Nếu phát hiện vi phạm từ cấm, hệ thống phát âm thanh cảnh báo "Tít" và đánh dấu thẻ vi phạm đỏ.<br>6. Khi hết 60 giây (hoặc người học bấm Hoàn thành sớm):<br>- Hệ thống dừng thu âm.<br>- Hội đồng giám khảo AI tính toán: Số từ cấm vi phạm, Mức độ sáng rõ của lời giải thích.<br>- Xuất kết quả xếp loại (Xuất sắc, Đạt, Thất bại) và cộng điểm XP thưởng.<br>7. Cập nhật bảng thành tích phản xạ của người học. |
| **Luồng ngoại lệ** | - **4a. Người học bấm "Bỏ cuộc"**: Dừng đồng hồ, hiển thị câu giải thích mẫu của Thầy Tuấn hoặc Chị Mai và không trừ điểm. |
| **Hậu điều kiện** | Kết quả lượt phản xạ được ghi nhận, điểm thưởng XP được cộng vào tài khoản. |

![Hình 3.7. Biểu đồ tuần tự chức năng Đấu trường luyện phản xạ Socratic 60 giây (UC-CORE-06)](scratch/diagrams/fig_3_7.png)
*Hình 3.7. Biểu đồ tuần tự chức năng Đấu trường luyện phản xạ Socratic 60 giây (UC-CORE-06)*

---

#### 3.2.4.7. Chức năng chính 7: Bóc tách tài liệu học thuật đa định dạng tự động (UC-CORE-07)

*Bảng 3.10. Đặc tả chi tiết chức năng chính "Bóc tách tài liệu học thuật đa định dạng tự động"*

| Thuộc tính | Chi tiết đặc tả |
| :--- | :--- |
| **Mã Use-Case** | **UC-CORE-07 - FAST_DOCUMENT_SCANNER** |
| **Tác nhân chính** | Người học / Sinh viên |
| **Tiền điều kiện** | Người học có tệp tài liệu cá nhân (Slide, Giáo trình) định dạng PDF, DOCX hoặc TXT (dung lượng <= 20MB). |
| **Luồng sự kiện chính** | 1. Người học truy cập trang Tải tài liệu cá nhân (`/materials/upload`) hoặc chọn tab "Tự tải tài liệu" tại Stage Setup.<br>2. Người học kéo thả hoặc bấm nút chọn tệp tài liệu từ thiết bị cục bộ.<br>3. Hệ thống kiểm tra phần mở rộng tệp và dung lượng tệp tải lên.<br>4. Module `FastDocumentScanner` nhận diện định dạng tệp và kích hoạt trình phân tích tương ứng (`pdfjs-dist` cho PDF, `mammoth` cho DOCX, UTF-8 parser cho TXT).<br>5. Chuẩn hóa chuỗi văn bản theo chuẩn Unicode NFC, loại bỏ ký tự điều khiển và ngắt trang thừa.<br>6. Áp dụng thuật toán Tách đoạn thông minh (Paragraph Chunking) theo ranh giới tiêu đề và ngữ nghĩa.<br>7. Bóc tách danh mục thuật ngữ kỹ thuật tiềm năng (Potential Jargon Candidates) làm căn cứ cho AI Persona phản biện.<br>8. Hiển thị bản xem trước nội dung bóc tách, số lượng từ và danh sách thuật ngữ phát hiện; người học xác nhận sử dụng tài liệu làm bài giảng thực hành. |
| **Luồng ngoại lệ** | - **3a. Định dạng không hỗ trợ**: Hiển thị cảnh báo "Định dạng không hợp lệ, vui lòng chỉ tải PDF, DOCX hoặc TXT".<br>- **3b. Tệp vượt 20MB**: Báo lỗi dung lượng vượt ngưỡng cho phép.<br>- **4a. PDF ảnh scan (không có text layer)**: Báo lỗi "Tài liệu dạng ảnh scan, vui lòng sử dụng tài liệu có lớp chữ số". |
| **Hậu điều kiện** | Văn bản bóc tách và danh mục thuật ngữ được cấu trúc hóa, sẵn sàng truyền vào Socratic Persona Prompt. |

![Hình 3.8. Biểu đồ tuần tự chức năng Bóc tách tài liệu học thuật tự động (UC-CORE-07)](scratch/diagrams/fig_3_8.png)
*Hình 3.8. Biểu đồ tuần tự chức năng Bóc tách tài liệu học thuật tự động (UC-CORE-07)*

---

#### 3.2.4.8. Chức năng chính 8: Khám phá cây chương trình 37 môn học và 555 bài giảng (UC-CORE-08)

*Bảng 3.11. Đặc tả chi tiết chức năng chính "Khám phá cây chương trình 37 môn học và 555 bài giảng"*

| Thuộc tính | Chi tiết đặc tả |
| :--- | :--- |
| **Mã Use-Case** | **UC-CORE-08 - CURRICULUM_LECTURE_EXPLORER** |
| **Tác nhân chính** | Người học / Sinh viên |
| **Tiền điều kiện** | Người học truy cập ứng dụng ELIS (đã đăng nhập hoặc ở chế độ Khách vãng lai). |
| **Luồng sự kiện chính** | 1. Người học chọn mục "Bài giảng CNTT" trên thanh điều hướng (`/lectures`).<br>2. Hệ thống tải cây cấu trúc 3 tầng từ Supabase (hoặc đệm `three-tier-curriculum.data.ts`): Nhóm ngành -> Môn học -> Bài giảng.<br>3. Người học chọn một môn học chuyên ngành trong 37 môn học đặc thù CNTT (ví dụ: Kiến trúc máy tính, Hệ điều hành, Mạng máy tính).<br>4. Hệ thống hiển thị danh sách 15 bài học chuyên sâu của môn học cùng mục tiêu chuẩn đầu ra (Learning Objectives) và trạng thái tiến độ (`Chưa học`, `Đang học`, `Đã thấu suốt`).<br>5. Người học tìm kiếm hoặc lọc bài giảng theo từ khóa kỹ thuật.<br>6. Người học nhấn "Vào phòng luyện Feynman" tại một bài học cụ thể.<br>7. Hệ thống chuyển tiếp người học sang màn hình Thiết lập giảng đài (`/stage/new`) với thông tin bài giảng đã được nạp sẵn. |
| **Luồng ngoại lệ** | - **2a. Mất kết nối Supabase**: Tự động đọc dữ liệu từ tệp bộ đệm tĩnh `three-tier-curriculum.data.ts`, đảm bảo người học vẫn duyệt được đầy đủ 37 môn học.<br>- **5a. Không tìm thấy bài giảng theo từ khóa**: Hiển thị thông báo "Không tìm thấy bài học phù hợp" và đề xuất các chủ đề gần nhất. |
| **Hậu điều kiện** | Thông tin bài học được chọn được lưu vào bộ nhớ đệm chuẩn bị cho phiên giảng. |

![Hình 3.9. Biểu đồ tuần tự chức năng Khám phá cây chương trình 37 môn học và 555 bài giảng (UC-CORE-08)](scratch/diagrams/fig_3_9.png)
*Hình 3.9. Biểu đồ tuần tự chức năng Khám phá cây chương trình 37 môn học và 555 bài giảng (UC-CORE-08)*

---

### 3.2.5. Đặc tả chi tiết các chức năng phụ, hỗ trợ học tập và quản trị hệ thống

Nhóm chức năng phụ đảm nhận vai trò quản trị tài khoản, lưu trữ tri thức lâu dài, kích thích động lực học tập (Game hóa) và công cụ dành cho Quản trị viên/Kiểm duyệt viên. Mỗi chức năng được đặc tả chi tiết kèm Biểu đồ tuần tự:

#### 3.2.5.1. Chức năng phụ 1: Đăng ký, Đăng nhập & Xác thực tài khoản người học (UC-SUB-01)

*Bảng 3.12. Đặc tả chi tiết chức năng phụ "Đăng ký, Đăng nhập & Xác thực tài khoản người học"*

| Thuộc tính | Chi tiết đặc tả |
| :--- | :--- |
| **Mã Use-Case** | **UC-SUB-01 - AUTH_AND_ONBOARDING** |
| **Tác nhân chính** | Người học / Sinh viên |
| **Tiền điều kiện** | Người học truy cập ứng dụng ELIS trên trình duyệt web có kết nối mạng Internet. |
| **Luồng sự kiện chính** | 1. Người học truy cập màn hình Đăng nhập/Đăng ký (`/auth`).<br>2. Người học nhập thông tin tài khoản (Email, Mật khẩu) hoặc chọn chế độ Đăng nhập nhanh 1-click trải nghiệm.<br>3. Hệ thống kiểm tra tính hợp lệ của định dạng dữ liệu đầu vào.<br>4. Hệ thống gửi yêu cầu xác thực tới dịch vụ Supabase Auth API.<br>5. Supabase trả về JWT Session token và thông tin định danh người dùng.<br>6. Hệ thống truy vấn thông tin Profile người học, nạp điểm kinh nghiệm (XP), cấp độ và kiểm tra chuỗi học tập liên tục (Streak Engine).<br>7. Lưu thông tin phiên đăng nhập vào bộ nhớ bảo mật và điều hướng người học đến Bàn chỉ huy trung tâm (`/dashboard`). |
| **Luồng ngoại lệ** | - **3a. Dữ liệu không hợp lệ**: Email sai định dạng hoặc mật khẩu dưới 6 ký tự, hiển thị cảnh báo đỏ tại ô nhập.<br>- **4a. Xác thực thất bại**: Mật khẩu không đúng hoặc tài khoản chưa đăng ký, hệ thống báo lỗi và cho phép nhập lại.<br>- **4b. Mất kết nối Supabase**: Tự động chuyển sang chế độ Khách vãng lai cục bộ (Local Guest Mode) để trải nghiệm ngoại tuyến. |
| **Hậu điều kiện** | Phiên đăng nhập được thiết lập, trạng thái người dùng hiển thị trên thanh điều hướng. |

![Hình 3.10. Biểu đồ tuần tự chức năng Đăng ký, Đăng nhập & Xác thực tài khoản (UC-SUB-01)](scratch/diagrams/fig_3_10.png)
*Hình 3.10. Biểu đồ tuần tự chức năng Đăng ký, Đăng nhập & Xác thực tài khoản (UC-SUB-01)*

---

#### 3.2.5.2. Chức năng phụ 2: Bàn chỉ huy tiến độ học tập Command Dashboard (UC-SUB-02)

*Bảng 3.13. Đặc tả chi tiết chức năng phụ "Bàn chỉ huy tiến độ học tập Command Dashboard"*

| Thuộc tính | Chi tiết đặc tả |
| :--- | :--- |
| **Mã Use-Case** | **UC-SUB-02 - COMMAND_DASHBOARD** |
| **Tác nhân chính** | Người học / Sinh viên |
| **Tiền điều kiện** | Người học đã đăng nhập vào hệ thống. |
| **Luồng sự kiện chính** | 1. Người học truy cập Bàn chỉ huy trung tâm (`/dashboard`).<br>2. Hệ thống truy vấn đồng thời dữ liệu từ bảng `stage_sessions` và `user_progress` theo `user_id`.<br>3. Tính toán và hiển thị các chỉ số đo lường hiệu quả học tập: Tổng số giờ luyện giảng giải, Tổng số môn đã tiếp cận, Số bài đạt chuẩn Thấu suốt (`COMPLETED`), Điểm Clarity trung bình.<br>4. Hiển thị Biểu đồ nhiệt hoạt động học tập (Heatmap Calendar) và ngọn lửa chuỗi ngày học liên tục (Streak).<br>5. Hiển thị thẻ lối tắt "Tiếp tục bài học gần nhất" và danh sách gợi ý các môn học chuyên ngành trọng tâm. |
| **Luồng ngoại lệ** | - **2a. Người học mới chưa có dữ liệu**: Hiển thị trạng thái khởi đầu thân thiện kèm nút hướng dẫn "Bắt đầu bài học đầu tiên". |
| **Hậu điều kiện** | Bàn chỉ huy hiển thị trực quan dữ liệu học tập cá nhân hóa thời gian thực. |

![Hình 3.11. Biểu đồ tuần tự chức năng Bàn chỉ huy tiến độ học tập (UC-SUB-02)](scratch/diagrams/fig_3_11.png)
*Hình 3.11. Biểu đồ tuần tự chức năng Bàn chỉ huy tiến độ học tập (UC-SUB-02)*

---

#### 3.2.5.3. Chức năng phụ 3: Kho Thuật Ngữ & Ẩn Dụ cá nhân hóa Vault (UC-SUB-03)

*Bảng 3.14. Đặc tả chi tiết chức năng phụ "Kho Thuật Ngữ & Ẩn Dụ cá nhân hóa Vault"*

| Thuộc tính | Chi tiết đặc tả |
| :--- | :--- |
| **Mã Use-Case** | **UC-SUB-03 - ANALOGY_JARGON_VAULT** |
| **Tác nhân chính** | Người học / Sinh viên |
| **Tiền điều kiện** | Người học đã thực hiện ít nhất 1 phiên giảng hoặc muốn tra cứu thuật ngữ 37 môn CNTT. |
| **Luồng sự kiện chính** | 1. Người học truy cập phân hệ "Kho Thuật Ngữ" (`/vault`).<br>2. Hệ thống truy vấn danh mục thuật ngữ từ bảng `vault_terms` trên Supabase theo `user_id` và danh mục môn học.<br>3. Hiển thị danh sách các thẻ thuật ngữ dạng Grid trực quan, mỗi thẻ gồm: Tên thuật ngữ, Định nghĩa bình dân, Phép ẩn dụ thực tế do người học tự sáng tạo hoặc hệ thống gợi ý, và Mức độ thấu hiểu.<br>4. Người học tìm kiếm nhanh theo từ khóa hoặc lọc theo danh mục môn học.<br>5. Người học chuyển sang chế độ "Ôn tập Flashcard (Spaced Repetition)":<br>- Hệ thống hiển thị mặt trước của thẻ (Thuật ngữ kỹ thuật).<br>- Người học tự giải thích thầm hoặc nói to phép ví von.<br>- Bấm lật thẻ để xem định nghĩa bình dân chuẩn và câu ẩn dụ mẫu.<br>- Đánh dấu mức độ nhớ: "Chưa nhớ" (1 ngày), "Nhớ tạm" (3 ngày), "Thấu suốt" (7 ngày).<br>6. Hệ thống cập nhật thời gian ôn tập tiếp theo theo thuật toán lặp lại ngắt quãng SM-2. |
| **Luồng ngoại lệ** | - **2a. Kho chưa có thuật ngữ**: Hiển thị trạng thái trống và gợi ý người học tham gia phiên giảng để tích lũy thuật ngữ đầu tiên. |
| **Hậu điều kiện** | Lịch ôn tập Spaced Repetition của các thuật ngữ được cập nhật trên cơ sở dữ liệu. |

![Hình 3.12. Biểu đồ tuần tự chức năng Kho Thuật Ngữ & Ẩn Dụ cá nhân hóa Vault (UC-SUB-03)](scratch/diagrams/fig_3_12.png)
*Hình 3.12. Biểu đồ tuần tự chức năng Kho Thuật Ngữ & Ẩn Dụ cá nhân hóa Vault (UC-SUB-03)*

---

#### 3.2.5.4. Chức năng phụ 4: Động cơ Game hóa (XP, Streak, Progressive Flame) (UC-SUB-04)

*Bảng 3.15. Đặc tả chi tiết chức năng phụ "Động cơ Game hóa (XP, Streak, Progressive Flame)"*

| Thuộc tính | Chi tiết đặc tả |
| :--- | :--- |
| **Mã Use-Case** | **UC-SUB-04 - GAMIFICATION_ENGINE** |
| **Tác nhân chính** | Toàn hệ thống, Người học |
| **Tiền điều kiện** | Người học hoàn thành một hoạt động học tập (giảng bài, luyện phản xạ, ôn flashcard). |
| **Luồng sự kiện chính** | 1. Khi người học hoàn thành buổi học hoặc đạt cột mốc thấu suốt, sự kiện kích hoạt thưởng điểm XP.<br>2. Hệ thống cộng điểm XP tương ứng (ví dụ: +100 XP khi thấu suốt bài giảng, +50 XP khi thắng Quick Drill, +10 XP khi ôn flashcard).<br>3. Kiểm tra ngưỡng thăng cấp (Level Up); nếu đạt đủ XP, hệ thống nâng cấp bậc học thuật cho người học.<br>4. Động cơ Chuỗi Học Tập (Streak Engine) kiểm tra thời gian học gần nhất: nếu cách buổi học trước trong vòng 36 giờ, chuỗi Streak tăng thêm 1 ngày.<br>5. Hiệu ứng Ngọn Lửa Tiến Trình (Progressive Flame Animation) cập nhật tương ứng theo cấp độ chuỗi: Tia lửa cam (1-3 ngày) -> Ngọn lửa xanh bùng cháy (4-7 ngày) -> Ngọn lửa hoàng kim rực rỡ (>7 ngày).<br>6. Đồng bộ toàn bộ dữ liệu Gamification lên bảng `user_progress` trên Supabase. |
| **Luồng ngoại lệ** | - **4a. Quá 36 giờ không học bài**: Hệ thống reset chuỗi Streak về 1 và thông báo khích lệ người học thắp lại ngọn lửa học tập. |
| **Hậu điều kiện** | Điểm số XP, Cấp bậc và Chuỗi ngày học liên tục được cập nhật tức thì. |

![Hình 3.13. Biểu đồ tuần tự chức năng Động cơ Game hóa (UC-SUB-04)](scratch/diagrams/fig_3_13.png)
*Hình 3.13. Biểu đồ tuần tự chức năng Động cơ Game hóa (UC-SUB-04)*

---

#### 3.2.5.5. Chức năng phụ 5: Chia sẻ Thẻ Thấu Suốt công khai (UC-SUB-05)

*Bảng 3.16. Đặc tả chi tiết chức năng phụ "Chia sẻ Thẻ Thấu Suốt công khai"*

| Thuộc tính | Chi tiết đặc tả |
| :--- | :--- |
| **Mã Use-Case** | **UC-SUB-05 - PUBLIC_MASTERY_SHARE** |
| **Tác nhân chính** | Người học, Cộng đồng người xem bên ngoài |
| **Tiền điều kiện** | Người học đã hoàn tất phiên giảng và nhận Thẻ Feynman Mastery Card. |
| **Luồng sự kiện chính** | 1. Người học nhấn nút "Chia sẻ thẻ thấu suốt" trên màn hình Thẻ Năng Lực.<br>2. Hệ thống sinh mã token định danh bảo mật duy nhất (`shareToken`) liên kết với phiên giảng.<br>3. Tạo liên kết công khai định dạng `/share/:shareToken`.<br>4. Người học sao chép liên kết hoặc nhấn nút "Tải ảnh chứng nhận PNG" độ phân giải cao.<br>5. Khi một người dùng ngoài mạng Internet truy cập liên kết chia sẻ, hệ thống hiển thị giao diện xem công khai (`PublicMasteryShareView`) với thẻ Feynman sắc nét mà không yêu cầu đăng nhập và không lộ thông tin cá nhân của người học. |
| **Luồng ngoại lệ** | - **5a. Mã shareToken không hợp lệ hoặc đã bị hủy**: Hiển thị trang thông báo "Thẻ chứng nhận không tồn tại hoặc đã hết hạn". |
| **Hậu điều kiện** | Thẻ chứng nhận năng lực được công khai an toàn, phục vụ mục đích xây dựng hồ sơ năng lực học thuật. |

![Hình 3.14. Biểu đồ tuần tự chức năng Chia sẻ Thẻ Thấu Suốt công khai (UC-SUB-05)](scratch/diagrams/fig_3_14.png)
*Hình 3.14. Biểu đồ tuần tự chức năng Chia sẻ Thẻ Thấu Suốt công khai (UC-SUB-05)*

---

#### 3.2.5.6. Chức năng phụ 6: Kiểm duyệt giáo trình học thuật tải lên (UC-SUB-06)

*Bảng 3.17. Đặc tả chi tiết chức năng phụ "Kiểm duyệt giáo trình học thuật tải lên"*

| Thuộc tính | Chi tiết đặc tả |
| :--- | :--- |
| **Mã Use-Case** | **UC-SUB-06 - CURATOR_VALIDATION_CENTER** |
| **Tác nhân chính** | Kiểm duyệt viên học thuật (Curator) |
| **Tiền điều kiện** | Đăng nhập tài khoản có quyền `curator` hoặc `admin` (được bảo vệ qua `RoleGuard`). |
| **Luồng sự kiện chính** | 1. Kiểm duyệt viên truy cập Trung tâm Kiểm duyệt (`/curator/validation`).<br>2. Hệ thống tải danh sách các tệp tài liệu giáo trình do cộng đồng sinh viên đóng góp.<br>3. Kiểm duyệt viên chọn một tài liệu để thẩm định: xem văn bản đã bóc tách, danh mục biệt ngữ kỹ thuật và các câu ví von gợi ý.<br>4. Kiểm duyệt viên chỉnh sửa, chuẩn hóa các định nghĩa và câu ví von chưa chuẩn xác.<br>5. Bấm nút "Phê duyệt" (Approve) hoặc "Từ chối" (Reject) kèm lý do phản hồi.<br>6. Nếu được duyệt, hệ thống đánh dấu trạng thái `is_verified = true` và nạp các thuật ngữ chuẩn vào kho dữ liệu chính thức của nền tảng. |
| **Luồng ngoại lệ** | - **1a. Tài khoản không có quyền Curator**: `RoleGuard` chặn truy cập và chuyển hướng về Dashboard. |
| **Hậu điều kiện** | Giáo trình và thuật ngữ được chuẩn hóa học thuật, sẵn sàng phục vụ toàn bộ sinh viên. |

![Hình 3.15. Biểu đồ tuần tự chức năng Kiểm duyệt giáo trình học thuật tải lên (UC-SUB-06)](scratch/diagrams/fig_3_15.png)
*Hình 3.15. Biểu đồ tuần tự chức năng Kiểm duyệt giáo trình học thuật tải lên (UC-SUB-06)*

---

#### 3.2.5.7. Chức năng phụ 7: Quản trị chương trình đào tạo 37 môn học (UC-SUB-07)

*Bảng 3.18. Đặc tả chi tiết chức năng phụ "Quản trị chương trình đào tạo 37 môn học"*

| Thuộc tính | Chi tiết đặc tả |
| :--- | :--- |
| **Mã Use-Case** | **UC-SUB-07 - ADMIN_CURRICULUM_MANAGER** |
| **Tác nhân chính** | Quản trị viên hệ thống (Admin) |
| **Tiền điều kiện** | Đăng nhập tài khoản có quyền `admin`. |
| **Luồng sự kiện chính** | 1. Quản trị viên truy cập phân hệ Quản lý Chương trình (`/admin/curriculum`).<br>2. Hệ thống tải toàn bộ cây phân cấp: 3 Khối ngành học thuật -> 37 Môn học CNTT -> 555 Bài giảng.<br>3. Quản trị viên chọn một môn học hoặc bài giảng để cập nhật: chỉnh sửa tiêu đề bài học, cập nhật nội dung lý thuyết chuẩn, bổ sung chuẩn đầu ra (Learning Objectives) và danh mục thuật ngữ bẫy.<br>4. Quản trị viên có thể thêm mới bài học hoặc đổi trạng thái hiển thị của môn học.<br>5. Bấm nút "Lưu thay đổi"; hệ thống gửi yêu cầu cập nhật lên cơ sở dữ liệu Supabase.<br>6. Cập nhật được áp dụng tức thì cho toàn bộ người học trên hệ thống. |
| **Luồng ngoại lệ** | - **5a. Lỗi ràng buộc khóa ngoại**: Báo lỗi và không cho phép xóa bài học nếu đã có người học tham gia phiên giảng liên kết. |
| **Hậu điều kiện** | Cây tri thức đào tạo CNTT được cập nhật nhất quán và an toàn. |

![Hình 3.16. Biểu đồ tuần tự chức năng Quản trị chương trình đào tạo 37 môn học (UC-SUB-07)](scratch/diagrams/fig_3_16.png)
*Hình 3.16. Biểu đồ tuần tự chức năng Quản trị chương trình đào tạo 37 môn học (UC-SUB-07)*

---

#### 3.2.5.8. Chức năng phụ 8: Cấu hình Rubric & Trung tâm kiểm toán khiếu nại (UC-SUB-08)

*Bảng 3.19. Đặc tả chi tiết chức năng phụ "Cấu hình Rubric & Trung tâm kiểm toán khiếu nại"*

| Thuộc tính | Chi tiết đặc tả |
| :--- | :--- |
| **Mã Use-Case** | **UC-SUB-08 - ADMIN_RUBRIC_AND_AUDIT_CENTER** |
| **Tác nhân chính** | Quản trị viên hệ thống (Admin) |
| **Tiền điều kiện** | Đăng nhập tài khoản có quyền `admin`. |
| **Luồng sự kiện chính** | 1. Quản trị viên truy cập phân hệ Cấu hình Rubric (`/admin/rubrics`) hoặc Trung tâm Kiểm toán (`/admin/audits`).<br>2. **Cấu hình Rubric**: Tinh chỉnh các trọng số tính điểm Clarity (Trọng số ẩn dụ $w_{analogy}$, Mức phạt thuật ngữ $P_{jargon}$, Mức phạt lỗ hổng logic $P_{logic}$) và ngưỡng điểm tối thiểu để công nhận thấu suốt bài giảng (mặc định 80 điểm).<br>3. **Xử lý khiếu nại (Audit Challenges)**: Xem danh sách các yêu cầu khiếu nại của sinh viên (khi sinh viên cho rằng AI bắt lỗi thuật ngữ chưa chính xác hoặc trừ điểm oan).<br>4. Quản trị viên xem lại trích đoạn đàm thoại gốc, quyết định Phê duyệt (cộng bù điểm và cập nhật thẻ) hoặc Bác bỏ khiếu nại kèm phản hồi.<br>5. Lưu kết quả xử lý và thông báo đến người học. |
| **Luồng ngoại lệ** | - **3a. Không có khiếu nại nào**: Hiển thị trạng thái "Hộp thư kiểm toán trống". |
| **Hậu điều kiện** | Tiêu chí chấm điểm được cập nhật; các khiếu nại học thuật được phân xử minh bạch. |

![Hình 3.17. Biểu đồ tuần tự chức năng Cấu hình Rubric & Trung tâm kiểm toán khiếu nại (UC-SUB-08)](scratch/diagrams/fig_3_17.png)
*Hình 3.17. Biểu đồ tuần tự chức năng Cấu hình Rubric & Trung tâm kiểm toán khiếu nại (UC-SUB-08)*

---

#### 3.2.5.9. Chức năng phụ 9: Cấu hình tham số AI & Cài đặt hệ thống (UC-SUB-09)

*Bảng 3.20. Đặc tả chi tiết chức năng phụ "Cấu hình tham số AI & Cài đặt hệ thống"*

| Thuộc tính | Chi tiết đặc tả |
| :--- | :--- |
| **Mã Use-Case** | **UC-SUB-09 - ADMIN_AI_SETTINGS_AND_CONFIG** |
| **Tác nhân chính** | Quản trị viên hệ thống (Admin) |
| **Tiền điều kiện** | Đăng nhập tài khoản có quyền `admin`. |
| **Luồng sự kiện chính** | 1. Quản trị viên truy cập phân hệ Cấu hình AI (`/admin/ai-config`) hoặc Cài đặt (`/settings`).<br>2. Cấu hình khóa bảo mật Google Gemini API Key.<br>3. Điều chỉnh các siêu tham số mô hình ngôn ngữ lớn: Nhiệt độ lấy mẫu `Temperature` (mặc định 0.3 nhằm đảm bảo tính ổn định và bám sát lăng kính nhân vật), Thời gian chờ tối đa `Timeout` (mặc định 20.000 ms), Số câu hỏi phản biện tối đa mỗi lượt (1 - 2 câu).<br>4. Quản trị viên có thể tinh chỉnh các đoạn System Prompt nền tảng của 4 Persona AI để tối ưu văn phong đối thoại.<br>5. Bấm nút "Lưu cấu hình"; hệ thống kiểm tra tính hợp lệ của khóa API bằng một lượt ping thử nghiệm trước khi lưu bền vững vào bảng cấu hình bảo mật. |
| **Luồng ngoại lệ** | - **5a. Khóa API không hợp lệ hoặc hết hạn quota**: Hệ thống cảnh báo đỏ "Khóa API không hoạt động, vui lòng kiểm tra lại". |
| **Hậu điều kiện** | Toàn bộ các yêu cầu gọi AI trên toàn hệ thống sẽ áp dụng cấu hình và tham số mới. |

![Hình 3.18. Biểu đồ tuần tự chức năng Cấu hình tham số AI & Cài đặt hệ thống (UC-SUB-09)](scratch/diagrams/fig_3_18.png)
*Hình 3.18. Biểu đồ tuần tự chức năng Cấu hình tham số AI & Cài đặt hệ thống (UC-SUB-09)*

---

#### 3.2.5.10. Chức năng phụ 10: Động cơ dự phòng thông minh bảo toàn danh xưng (UC-SUB-10)

*Bảng 3.21. Đặc tả chi tiết chức năng phụ "Động cơ dự phòng thông minh bảo toàn danh xưng"*

| Thuộc tính | Chi tiết đặc tả |
| :--- | :--- |
| **Mã Use-Case** | **UC-SUB-10 - DYNAMIC_PERSONA_FALLBACK_ENGINE** |
| **Tác nhân chính** | Động cơ AI Fallback (Hệ thống ngầm) |
| **Tiền điều kiện** | Gặp sự cố kết nối mạng, chạm ngưỡng Rate Limit hoặc Gemini API không phản hồi quá 20 giây trong lúc đàm thoại. |
| **Luồng sự kiện chính** | 1. Khi lệnh gọi API gặp lỗi hoặc timeout, khối `catch` trong `executeLiveTrialTurn` tự động kích hoạt hàm `buildPersonaFallbackReply`.<br>2. Động cơ phân tích tin nhắn gần nhất của người học: phân loại xem người học nói "không biết", nói câu ngắn, hay có nhắc tới các từ khóa kỹ thuật.<br>3. Truy vấn ngân hàng câu thoại dự phòng tương ứng với Persona đang trò chuyện (Bé Bắp, Chị Mai, Bác Năm, Thầy Tuấn).<br>4. Áp dụng quy tắc danh xưng bất biến (Chị Mai tuyệt đối xưng "mình - bạn", Thầy Tuấn xưng "tôi - bạn", Bác Năm xưng "bác - cháu", Bé Bắp xưng "con - chú").<br>5. Trả về cấu trúc phản hồi giả lập hoàn chỉnh gồm câu thoại gợi mở động viên và điểm số giữ nguyên, hiển thị lên khung chat.<br>6. Người học tiếp tục phiên giảng giải mà không hề nhận ra hệ thống vừa vượt qua một sự cố mạng. |
| **Luồng ngoại lệ** | - Không có luồng ngoại lệ: Động cơ dự phòng hoạt động 100% cục bộ trên trình duyệt bằng mã TypeScript thuần, không phụ thuộc vào bất kỳ dịch vụ ngoài nào. |
| **Hậu điều kiện** | Phiên học không bị gián đoạn; trải nghiệm học tập của người học được bảo vệ liền mạch. |

![Hình 3.19. Biểu đồ tuần tự chức năng Động cơ dự phòng thông minh bảo toàn danh xưng (UC-SUB-10)](scratch/diagrams/fig_3_19.png)
*Hình 3.19. Biểu đồ tuần tự chức năng Động cơ dự phòng thông minh bảo toàn danh xưng (UC-SUB-10)*

---

### 3.2.6. Quy trình đối thoại và phân tích đồng thời 1-lệnh (Unified Turn Pipeline)
Quy trình trao đổi thông điệp giữa Sinh viên, Trình duyệt và AI Engine được mô hình hóa bằng Biểu đồ tuần tự (Hình 3.20).

![Hình 3.20. Biểu đồ tuần tự (Sequence Diagram) quy trình đối thoại Socratic thời gian thực 1-lệnh](scratch/diagrams/fig_3_20.png)
*Hình 3.20. Biểu đồ tuần tự (Sequence Diagram) quy trình đối thoại Socratic thời gian thực 1-lệnh*

### 3.2.7. Cấu trúc mã nguồn của hệ thống
Hệ thống được tổ chức module hóa chặt chẽ theo tiêu chuẩn phần mềm hiện đại (Bảng 3.28).

*Bảng 3.22. Cấu trúc tổ chức mã nguồn của dự án ELIS*

| Thư mục / Tệp tin | Chức năng chi tiết trong kiến trúc hệ thống |
| :--- | :--- |
| `src/config/personas.config.ts` | Định nghĩa 4 Persona mặc định (Bé Bắp, Chị Mai, Bác Năm, Thầy Tuấn), avatar, màu sắc, worldview và socraticStyle. |
| `src/config/persona-voice.config.ts` | Cấu hình tham số giọng nói TTS tiếng Việt (Pitch, Rate, Bộ lọc Voice) tương thích với từng nhân vật. |
| `src/prompts/personas-system-prompts.ts` | Chứa System Prompts gốc với các quy tắc ràng buộc danh xưng và thái độ phản biện bất biến. |
| `src/prompts/live-stage-prompts.ts` | Template Prompt đàm thoại đa nhiệm 1-lệnh (`buildLiveTrialTurnPrompt`) và Prompt xuất thẻ (`buildMasteryReportPrompt`). |
| `src/prompts/guardrail-prompts.ts` | Bộ lọc an toàn học thuật và bảo vệ trẻ em (`checkLocalContentGuardrail`). |
| `src/lib/services/gemini-service.ts` | Dịch vụ gọi REST API Gemini, bóc tách JSON, điều phối `executeLiveTrialTurn` và Động cơ `buildPersonaFallbackReply`. |
| `src/lib/services/supabase-service.ts` | Thư viện giao tiếp Supabase: đồng bộ 37 môn học, ghi nhận tin nhắn, báo cáo đánh giá và Kho thuật ngữ Vault. |
| `src/lib/services/user-progress-service.ts`| Quản lý tiến trình học tập độc lập theo User ID, lưu trữ trạng thái bài giảng (`IN_PROGRESS`, `COMPLETED`). |
| `src/lib/services/fast-document-scanner.ts`| Bộ bóc tách tài liệu học thuật tốc độ cao phục vụ tính năng tự tải tài liệu. |
| `src/hooks/useSpeechToText.ts` | Hook nhận diện giọng nói Web Speech STT tối ưu với cơ chế Base-text offset và ngắt kết nối `abort()` tức thì. |
| `src/hooks/useTextToSpeech.ts` | Hook phát âm thanh giọng nói Persona AI thời gian thực kèm tính năng tự động ngắt khi người dùng bấm mic. |
| `src/hooks/useGamificationStore.ts` | Quản lý điểm XP, chuỗi Streak và ngọn lửa tiến trình Progressive Flame Animation. |
| `src/pages/StageSetup.tsx` | Màn hình Giảng đài Luyện tập Feynman (/stage/new) bố cục 1:1 khớp chiều cao màn hình. |
| `src/pages/FeynmanStageLiveRoom.tsx` | Màn hình Phòng học Live (/stage/live) đồng bộ thời gian thực với Supabase. |
| `src/pages/MasteryReportCard.tsx` | Màn hình Thẻ Thấu Suốt Feynman Mastery Card tổng kết năng lực học thuật. |
| `src/pages/admin/AdminQuickDrillStudio.tsx`| Phân hệ Quản trị & Phòng luyện phản xạ Socratic 60 giây. |
| `src/data/three-tier-curriculum.data.ts` | Bộ dữ liệu tĩnh nạp sẵn 37 môn học CNTT và 555 bài giảng phục vụ khởi chạy offline. |

---

## 3.3. Cài đặt các thành phần chính

### 3.3.1. Bộ trích xuất và bóc tách tài liệu học thuật đa định dạng
Module `FastDocumentScanner` xử lý thông minh các định dạng tài liệu:
- **Tệp PDF**: Sử dụng thư viện `pdfjs-dist` trích xuất nội dung văn bản theo từng trang, tự động loại bỏ ký tự rác và nối dòng thông minh.
- **Tệp DOCX**: Sử dụng `mammoth` chuyển đổi cấu trúc XML của Word thành văn bản thuần, bảo toàn cấu trúc bảng biểu.
- **Tệp TXT**: Xử lý giải mã UTF-8, chuẩn hóa khoảng trắng và ngắt đoạn theo logic ngữ nghĩa.

### 3.3.2. Động cơ đối thoại Socratic đa Persona
Mỗi Persona được cài đặt với System Prompt chặt chẽ. Dưới đây là đoạn mã cài đặt chuẩn mực cho **Chị Mai** trong [personas-system-prompts.ts](file:///D:/ELIS/src/prompts/personas-system-prompts.ts):

```ts
export const NON_TECH_SYSTEM_PROMPT = `Bạn là Chị Mai, 29 tuổi, làm việc trong ngành Nhân sự (HR). Bạn là người thông minh, lịch thiệp nhưng hoàn toàn trái ngành và không hiểu sâu các thuật ngữ kỹ thuật trừu tượng.

QUY TẮC XƯNG HÔ BẮT BUỘC (CỰC KỲ QUAN TRỌNG - KHÔNG ĐƯỢC PHÉP SAI LỆCH):
- LUÔN LUÔN xưng là "mình" và gọi người học là "bạn" (chuẩn mực văn hóa công sở đồng nghiệp bình đẳng, tôn trọng và chuyên nghiệp).
- TUYỆT ĐỐI KHÔNG xưng "em", "chị", "con", "cháu".
- TUYỆT ĐỐI KHÔNG gọi người học là "anh", "chị", "chú", "cô". Giữ vững 100% cặp đại từ xưng hô "mình - bạn" trong suốt cuộc trò chuyện!

QUY TẮC PHẢN BIỆN & LĂNG KÍNH CÔNG SỞ:
1. Tiếp thu nhanh nếu người học ví von với việc quản lý nhân sự (HR), JD, tuyển dụng, KPI, làm việc nhóm hoặc cuộc sống văn phòng.
2. Nếu gặp từ ngữ học thuật, bạn sẽ hỏi: "Khoan đã, nếu giải thích cho một người làm văn phòng như mình thì điểm này tương đương với cái gì trong thực tế công việc vậy bạn?"
3. Nếu người học nói "không biết", "chưa rõ": Động viên nhẹ nhàng: "Không sao đâu bạn, lúc mới tiếp cận khái niệm này bên nhân sự tụi mình cũng thấy bỡ ngỡ lắm! Bạn cứ thử hình dung đơn giản xem..."`;
```

### 3.3.3. Động cơ phân tích thời gian thực và đo lường độ sáng rõ
Trong [gemini-service.ts](file:///D:/ELIS/src/lib/services/gemini-service.ts), phương thức `executeLiveTrialTurn` gửi prompt hợp nhất và bóc tách kết quả an toàn bằng biểu thức chính quy:

```ts
// Trích xuất an toàn JSON ngoài cùng, chống crash khi LLM trả kèm markdown codeblock
let clean = res.text.trim();
const jsonMatch = clean.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
if (jsonMatch) clean = jsonMatch[1].trim();

const firstBrace = clean.indexOf("{");
const lastBrace = clean.lastIndexOf("}");
if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
  clean = clean.slice(firstBrace, lastBrace + 1);
}
const parsed = JSON.parse(clean);
```

### 3.3.4. Hệ thống nhận diện giọng nói Web Speech STT tối ưu
Cơ chế Base-text offset và ngắt kết nối phần cứng tức thì được cài đặt trong [useSpeechToText.ts](file:///D:/ELIS/src/hooks/useSpeechToText.ts) và [StageSetup.tsx](file:///D:/ELIS/src/pages/StageSetup.tsx):

```ts
// 1. Quản lý văn bản nền chống lặp từ
const baseSpeechInputRef = useRef("");

const { isListening, toggleListening, isSupported, stopListening } = useSpeechToText(
  (spokenText) => {
    const base = baseSpeechInputRef.current;
    const clean = spokenText.trim();
    if (!clean) return;
    setInputValue(base ? `${base} ${clean}` : clean);
  }
);

const handleToggleListening = () => {
  if (!isListening) {
    baseSpeechInputRef.current = inputValue.trim(); // Lưu mốc văn bản gốc trước khi nói
  }
  toggleListening();
};

// 2. Giải phóng phần cứng micro lập tức (0ms delay) trong hook useSpeechToText
const stopListening = useCallback(() => {
  if (recognitionRef.current) {
    recognitionRef.current.onresult = null;
    recognitionRef.current.onerror = null;
    recognitionRef.current.onend = null;
    recognitionRef.current.abort(); // Ngắt tức thì luồng thu âm phần cứng
    recognitionRef.current = null;
  }
  setIsListening(false);
}, []);
```

### 3.3.5. Cơ chế lưu trữ và đồng bộ hóa tiến trình học trên Supabase
Dữ liệu 37 môn học chuyên ngành CNTT (Bảng 3.14) được nạp vào Supabase qua kịch bản `scripts/deploy_37_cntt_curriculum.cjs`, kết nối chặt chẽ giữa các bảng quan hệ với định danh chuẩn `sub-cntt-[slug]`.

*Bảng 3.23. Danh mục 37 môn học đặc thù CNTT được chuẩn hóa trên cơ sở dữ liệu*

| STT | Mã định danh môn | Tên môn học chuyên ngành CNTT | Số bài học |
| :---: | :--- | :--- | :---: |
| 1 | `sub-cntt-lap-trinh-co-ban` | Lập trình cơ bản (C/C++) | 15 bài |
| 2 | `sub-cntt-toan-roi-rac` | Toán rời rạc | 15 bài |
| 3 | `sub-cntt-kien-truc-may-tinh` | Kiến trúc máy tính | 15 bài |
| 4 | `sub-cntt-mang-may-tinh` | Mạng máy tính | 15 bài |
| 5 | `sub-cntt-ngon-ngu-lap-trinh-python` | Ngôn ngữ lập trình Python | 15 bài |
| 6 | `sub-cntt-lap-trinh-c-nang-cao` | Lập trình C nâng cao | 15 bài |
| 7 | `sub-cntt-co-so-du-lieu` | Cơ sở dữ liệu | 15 bài |
| 8 | `sub-cntt-nguyen-ly-he-dieu-hanh` | Nguyên lý hệ điều hành | 15 bài |
| 9 | `sub-cntt-nguyen-ly-lap-trinh-huong-doi-tuong` | Nguyên lý lập trình hướng đối tượng | 15 bài |
| 10 | `sub-cntt-thiet-bi-mang` | Thiết bị mạng | 15 bài |
| 11 | `sub-cntt-nhap-mon-ctdl-gt` | Nhập môn cấu trúc dữ liệu và giải thuật | 15 bài |
| 12 | `sub-cntt-tieng-anh-chuyen-nganh-cnpm` | Tiếng Anh chuyên ngành CNPM | 15 bài |
| 13 | `sub-cntt-co-so-lap-trinh-web` | Cơ sở lập trình Web | 15 bài |
| 14 | `sub-cntt-cong-nghe-dien-toan-dam-may` | Công nghệ điện toán đám mây | 15 bài |
| 15 | `sub-cntt-ctdl-gt-nang-cao` | Cấu trúc dữ liệu và giải thuật nâng cao | 15 bài |
| 16 | `sub-cntt-he-phan-tan` | Hệ phân tán | 15 bài |
| 17 | `sub-cntt-lap-trinh-java` | Lập trình Java | 15 bài |
| 18 | `sub-cntt-nhap-mon-an-toan-bao-mat-tt` | Nhập môn An toàn và bảo mật thông tin | 15 bài |
| 19 | `sub-cntt-phan-tich-thiet-ke-huong-doi-tuong`| Phân tích thiết kế hướng đối tượng | 15 bài |
| 20 | `sub-cntt-lap-trinh-net` | Lập trình .NET | 15 bài |
| 21 | `sub-cntt-kiem-thu-dam-bao-chat-luong-pm` | Kiểm thử và đảm bảo chất lượng PM | 15 bài |
| 22 | `sub-cntt-lap-trinh-he-thong` | Lập trình hệ thống | 15 bài |
| 23 | `sub-cntt-phan-mem-ma-nguon-mo` | Phần mềm mã nguồn mở | 15 bài |
| 24 | `sub-cntt-quan-tri-du-an-cntt` | Quản trị dự án CNTT | 15 bài |
| 25 | `sub-cntt-lap-trinh-thiet-bi-di-dong` | Lập trình trên thiết bị di động | 15 bài |
| 26 | `sub-cntt-hoc-may-co-ban` | Học máy cơ bản | 15 bài |
| 27 | `sub-cntt-lap-trinh-web-nang-cao` | Lập trình Web nâng cao | 15 bài |
| 28 | `sub-cntt-tri-tue-nhan-tao` | Trí tuệ nhân tạo | 15 bài |
| 29 | `sub-cntt-he-thong-thong-tin-khong-gian` | Hệ thống thông tin không gian | 15 bài |
| 30 | `sub-cntt-nhap-mon-xu-ly-anh` | Nhập môn xử lý ảnh | 15 bài |
| 31 | `sub-cntt-phat-trien-pm-web-an-toan` | Phát triển phần mềm Web an toàn | 15 bài |
| 32 | `sub-cntt-hoc-may-nang-cao` | Học máy nâng cao | 15 bài |
| 33 | `sub-cntt-lap-trinh-blockchain` | Lập trình Blockchain | 15 bài |
| 34 | `sub-cntt-ngon-ngu-kich-ban` | Ngôn ngữ kịch bản | 15 bài |
| 35 | `sub-cntt-phan-tich-truc-quan-hoa-du-lieu` | Phân tích và trực quan hóa dữ liệu | 15 bài |
| 36 | `sub-cntt-he-thong-iot-va-ung-dung` | Hệ thống IoT và ứng dụng | 15 bài |
| 37 | `sub-cntt-cong-nghe-phan-mem` | Công nghệ phần mềm | 15 bài |
| **TỔNG** | **37 MÔN HỌC CHUYÊN NGÀNH CNTT** | **ĐÃ HOÀN TẤT TRIỂN KHAI TRÊN SUPABASE** | **555 BÀI** |

### 3.3.6. Module thử thách phản xạ nhanh 60 giây (Quick Drill Studio)
Tích hợp ngân hàng câu hỏi phản xạ nhanh trong [persona-drill-questions.data.ts](file:///D:/ELIS/src/data/persona-drill-questions.data.ts). Sinh viên phải giải thích một khái niệm trong vòng 60 giây mà không được sử dụng danh sách các từ cấm (Banned Jargons). Hội đồng giám khảo AI chấm điểm trực tiếp và thưởng điểm XP.

### 3.3.7. Các tham số cấu hình chính của hệ thống

*Bảng 3.24. Bảng các tham số cấu hình hệ thống và ngưỡng kích hoạt Socratic*

| Tham số cấu hình | Giá trị thiết lập | Ý nghĩa và mục đích kỹ thuật |
| :--- | :---: | :--- |
| `MODEL_NAME` | `gemini-3.1-flash-lite` | Mô hình LLM chính xử lý đàm thoại Socratic & Analytics |
| `TEMPERATURE` | `0.3` | Nhiệt độ lấy mẫu thấp nhằm đảm bảo tính ổn định và bám sát lăng kính |
| `API_TIMEOUT` | `20,000 ms` | Thời gian tối đa cho một lượt gọi API trước khi kích hoạt Fallback |
| `CLARITY_MASTERY_THRESHOLD` | `80 điểm` | Ngưỡng điểm sáng rõ tối thiểu để Persona AI công nhận thấu suốt bài giảng |
| `MAX_QUESTIONS_PER_TURN` | `1 - 2 câu` | Số lượng câu hỏi tối đa trong 1 lượt phản hồi để tránh gây quá tải cho người học |
| `SPEECH_LANG` | `vi-VN` | Ngôn ngữ nhận diện giọng nói chuẩn tiếng Việt |
| `STREAK_RESET_HOURS` | `36 giờ` | Thời gian tối đa giữa hai buổi học trước khi chuỗi Streak bị reset về 0 |

---

## 3.4. Môi trường cài đặt và hướng dẫn vận hành

- **Yêu cầu môi trường**:
  - Hệ điều hành: Windows 10/11, macOS hoặc Linux.
  - Node.js phiên bản 18.x hoặc 20.x trở lên.
  - Trình duyệt hỗ trợ Web Speech API: Google Chrome hoặc Microsoft Edge.
- **Quy trình khởi chạy hệ thống**:
  1. Cài đặt các gói phụ thuộc: `npm install`
  2. Cấu hình biến môi trường trong tệp `.env`:
     ```env
     VITE_GEMINI_API_KEY=your_gemini_api_key
     VITE_MODEL_NAME=gemini-3.1-flash-lite
     VITE_SUPABASE_URL=https://gvhxqjoggnoyijtguvxb.supabase.co
     VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
     ```
  3. Khởi chạy môi trường phát triển: `npm run dev` (Mở trình duyệt tại `http://localhost:3000`).
  4. Đóng gói kiểm tra bản dựng Production: `npm run build` (Hoàn tất thành công với Vite trong 14 giây).

---

## 3.5. Demo kết quả thực nghiệm hệ thống

Hệ thống ELIS đã được triển khai hoàn chỉnh và vận hành thực tế trên môi trường máy chủ cục bộ và đám mây Supabase. Dưới đây là các giao diện chức năng chính trực quan của nền tảng:

### 3.5.1. Giao diện Trang chủ và Thử nghiệm trực tiếp (Landing & Quick Demo)

Trang chủ của hệ thống cung cấp giao diện chào đón hiện đại, giới thiệu phương pháp học tập đảo ngược Feynman và cho phép người học trải nghiệm ngay một lượt đối thoại thử nghiệm với Persona Bé Bắp. Giao diện tích hợp bộ đếm từ ngữ và hệ thống bóc tách Jargon trực quan ngay tại trang đích.

![Hình 3.21. Giao diện Trang chủ và Thử nghiệm trực tiếp với Persona Bé Bắp](scratch/diagrams/fig_3_21.png)
*Hình 3.21. Giao diện Trang chủ và Thử nghiệm trực tiếp*

---

### 3.5.2. Giao diện Cây chương trình 37 môn học và 555 bài giảng CNTT

Màn hình khám phá chương trình đào tạo hiển thị trực quan toàn bộ 37 môn học chuyên ngành Công nghệ Thông tin, phân loại theo 4 khối kiến thức cốt lõi. Mỗi thẻ môn học hiển thị tỷ lệ phần trăm tiến độ, số bài học đã thấu suốt, đang học hoặc chưa học cùng bộ lọc tìm kiếm tức thì.

![Hình 3.22. Giao diện Cây chương trình 37 môn học và 555 bài giảng CNTT](scratch/diagrams/fig_3_22.png)
*Hình 3.22. Giao diện Cây chương trình 37 môn CNTT*

---

### 3.5.3. Giao diện Giảng đài thực hành Feynman Live Room

Giảng đài Live là không gian tương tác cốt lõi của nền tảng với bố cục chia đôi màn hình 1:1. Cột bên trái là khung hội thoại thời gian thực, hỗ trợ nhập liệu bằng giọng nói hai chiều qua Web Speech API (STT & TTS). Cột bên phải là Thanh tra phân tích trực quan: danh mục thuật ngữ Jargon bóc tách theo màu sắc và Thước đo độ sáng rõ ngôn từ (Clarity Meter) cập nhật đồng thời.

![Hình 3.23. Giao diện Giảng đài thực hành Feynman Live Room](scratch/diagrams/fig_3_23.png)
*Hình 3.23. Giảng đài Feynman Live Room*

---

### 3.5.4. Giao diện Thẻ Thấu Suốt Feynman Mastery Card

Sau khi hoàn thành phiên giảng giải, hệ thống tổng kết toàn diện và xuất Thẻ Thấu Suốt (Feynman Mastery Card) đồ họa sắc nét. Thẻ vinh danh hiển thị cấp độ thấu suốt, điểm Clarity, điểm Logic, trích dẫn câu ví von ẩn dụ hay nhất và gợi ý 2 mắt xích kiến thức cần ôn tập lại, hỗ trợ tải ảnh PNG và chia sẻ liên kết công khai.

![Hình 3.24. Giao diện Thẻ Thấu Suốt Feynman Mastery Card](scratch/diagrams/fig_3_24.png)
*Hình 3.24. Thẻ Thấu Suốt Feynman Mastery Card*

---

### 3.5.5. Giao diện Kho Thuật Ngữ và Phép Ẩn Dụ cá nhân hóa (Vault)

Kho Thuật Ngữ (Analogy & Jargon Vault) lưu trữ toàn bộ các thuật ngữ chuyên ngành mà người học đã hóa giải thành công bằng các phép ví von đời thường. Giao diện hỗ trợ cơ chế ôn tập thẻ ghi nhớ hai mặt (Flashcard) tích hợp thuật toán lặp lại ngắt quãng SM-2 giúp ghi nhớ dài hạn.

![Hình 3.25. Giao diện Kho Thuật Ngữ và Phép Ẩn Dụ cá nhân hóa (Vault)](scratch/diagrams/fig_3_25.png)
*Hình 3.25. Kho Thuật Ngữ - Vault*

---

### 3.5.6. Giao diện Phòng luyện phản xạ Socratic 60 giây (Quick Drill Studio)

Phòng luyện Quick Drill Studio là đấu trường phản xạ nhanh với đồng hồ đếm ngược 60 giây. Màn hình hiển thị danh sách các từ ngữ cấm kỵ (Taboo Words) ngẫu nhiên, cảnh báo rung đỏ và trừ phạt thời gian khi người học vi phạm bẫy biệt ngữ, đồng thời kích hoạt các câu hỏi vặn vẹo sắc bén từ Persona AI.

![Hình 3.26. Giao diện Phòng luyện phản xạ Socratic 60 giây (Quick Drill Studio)](scratch/diagrams/fig_3_26.png)
*Hình 3.26. Phòng luyện Quick Drill Studio*

---

## 3.6. Đánh giá thực nghiệm

### 3.6.1. Bộ dữ liệu và kịch bản thử nghiệm
Thực hiện đánh giá thực nghiệm trên **50 phiên đàm thoại hoàn chỉnh** bao phủ 5 môn học CNTT cốt lõi: Kiến trúc máy tính, Hệ điều hành, Cơ sở dữ liệu, Lập trình C nâng cao và Mạng máy tính. Mỗi phiên kéo dài từ 4 đến 6 lượt đàm thoại với sự tham gia thử nghiệm của sinh viên lớp D17CNPM4 (Bảng 3.14).

*Bảng 3.25. Ma trận kịch bản thử nghiệm đánh giá trên 5 môn học CNTT cốt lõi*

| STT | Môn học CNTT thử nghiệm | Khái niệm kỹ thuật trọng tâm | Persona đối thoại | Số phiên thử nghiệm | Tổng số lượt thoại |
| :---: | :--- | :--- | :--- | :---: | :---: |
| 1 | Kiến trúc máy tính | Pipeline CPU, Cache Memory, Thanh ghi | Bé Bắp (10 tuổi) | 10 phiên | 48 lượt |
| 2 | Nguyên lý hệ điều hành | Phân trang (Paging), Deadlock, Thread/Process | Chị Mai (29 tuổi) | 10 phiên | 52 lượt |
| 3 | Cơ sở dữ liệu | Index B-Tree, ACID, Khóa ngoại (FK) | Bác Năm (58 tuổi) | 10 phiên | 46 lượt |
| 4 | Lập trình C nâng cao | Con trỏ (Pointer), Cấp phát động Heap, Đệ quy | Thầy Tuấn (45 tuổi) | 10 phiên | 54 lượt |
| 5 | Mạng máy tính | Mô hình OSI, Bắt tay 3 bước TCP, DNS Lookup | Thầy Tuấn (45 tuổi) | 10 phiên | 50 lượt |
| **TỔNG** | **5 HỌC PHẦN CỐT LÕI** | **15 CHỦ ĐỀ HỌC THUẬT CHUYÊN SÂU** | **4 PERSONA ĐA VAI** | **50 PHIÊN** | **250 LƯỢT THOẠI** |

### 3.6.2. Đánh giá độ chính xác nhận diện biệt ngữ và lỗ hổng logic
Đánh giá độ chính xác của `JargonDetector` và `LogicGapFinder` so với nhãn chuẩn do nhóm nghiên cứu gán nhãn thủ công (Ground Truth) trên 200 lượt phát biểu của người học (Bảng 3.14).

*Bảng 3.26. Kết quả đo lường độ chính xác phân loại Jargon và phát hiện lỗ hổng logic*

| Thành phần phân tích | Tổng số mẫu thử | Số trường hợp phát hiện đúng (TP) | Bỏ sót (FN) | Báo nhầm (FP) | Độ chính xác (Precision) | Độ thu hồi (Recall) | Điểm F1-Score |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **JargonDetector** (Bẫy thuật ngữ) | 260 thuật ngữ | 242 | 18 | 14 | **94.5%** | **93.1%** | **93.8%** |
| **LogicGapFinder** (Lỗ hổng suy luận) | 95 bước nhảy cóc | 83 | 12 | 11 | **88.3%** | **87.4%** | **87.8%** |
| **Analogy Assessment** (Nhận diện ẩn dụ) | 120 phép so sánh | 114 | 6 | 8 | **93.4%** | **95.0%** | **94.2%** |

Kết quả cho thấy hệ thống có khả năng nhận diện biệt ngữ với độ chính xác cao (**94.5%**), giúp bắt kịp gần như toàn bộ các thuật ngữ chuyên ngành mà sinh viên buột miệng sử dụng mà chưa bình dân hóa.

### 3.6.3. Đánh giá tính nhất quán danh xưng và phong thái Persona
Đo lường tỷ lệ duy trì đúng đại từ xưng hô trong 200 lượt đàm thoại của 4 Persona trước và sau khi áp dụng bộ quy tắc Negative Constraints và Dynamic Fallback (Bảng 3.14).

*Bảng 3.27. Đánh giá tính nhất quán danh xưng của Persona trước và sau khi tối ưu hóa Prompt*

| Persona AI | Danh xưng chuẩn | Tỷ lệ nhất quán danh xưng (Trước khi sửa) | Tỷ lệ nhất quán danh xưng (Sau khi tối ưu) | Trạng thái Fallback khi gặp sự cố |
| :--- | :---: | :---: | :---: | :--- |
| **Bé Bắp** (10 tuổi) | Con - Chú/Cô | 96.0% | **100.0%** | Giữ đúng giọng ngây thơ trẻ con, ví von Lego |
| **Chị Mai** (29 tuổi) | Mình - Bạn | 68.0% *(Lẫn lộn em/chị/anh)* | **100.0%** | Tuyệt đối không xưng con/chú; động viên kiểu đồng nghiệp |
| **Bác Năm** (58 tuổi) | Bác - Cháu | 84.0% | **100.0%** | Dân dã Nam Bộ, ví von ruộng đồng tưới tiêu |
| **Thầy Tuấn** (45 tuổi) | Tôi - Bạn | 82.0% | **100.0%** | Phản biện đanh thép, hỏi cơ chế under-the-hood |

Sau khi cập nhật `NON_TECH_SYSTEM_PROMPT` và xây dựng `buildPersonaFallbackReply`, hiện tượng Chị Mai xưng "con" gọi "chú" hoặc lẫn lộn "em/anh" đã bị **triệt tiêu hoàn toàn (đạt độ nhất quán 100%)**.

### 3.6.4. Đánh giá hiệu năng và độ trễ xử lý
So sánh thời gian xử lý và lượng token tiêu thụ giữa giải pháp gọi API song song và giải pháp Unified Turn Call (Bảng 3.14).

*Bảng 3.28. So sánh độ trễ (Latency) và lượng Token tiêu thụ giữa các phiên bản kiến trúc*

| Chỉ số đo lường hiệu năng | Kiến trúc gọi song song 2 API | Kiến trúc Unified Turn Call (ELIS) | Mức độ cải thiện |
| :--- | :---: | :---: | :---: |
| **Thời gian phản hồi trung bình (Latency)** | 3.28 giây | **1.24 giây** | **Giảm 62.2% độ trễ** |
| **Lượng Token tiêu thụ mỗi lượt (Tokens/turn)** | 1,450 tokens | **580 tokens** | **Tiết kiệm 60.0% chi phí token** |
| **Tỷ lệ gặp lỗi nghẽn Rate Limit** | 6.8% | **0.2%** | **Hệ thống vận hành cực kỳ ổn định** |
| **Thời gian giải phóng Microphone khi tắt** | 3 - 5 giây *(Stop cũ)* | **0 ms tức thì** *(Abort mới)* | **Triệt tiêu hoàn toàn độ trễ phần cứng** |

### 3.6.5. Nhận xét và thảo luận
1. **Về mặt sư phạm**: Sinh viên tham gia thử nghiệm đều phản hồi rằng việc bị Persona AI vặn vẹo buộc họ phải động não tìm kiếm các hình ảnh quen thuộc trong đời sống, giúp họ nhớ rất lâu bản chất vấn đề thay vì chỉ học thuộc lòng slide.
2. **Về mặt công nghệ**: Việc áp dụng Unified Turn Call và Base-text offset đã giải quyết triệt để bài toán độ trễ và hiện tượng lặp từ, mang lại trải nghiệm mượt mà không thua kém một ứng dụng đàm thoại trực tiếp với người thật.
3. **Về mặt dữ liệu**: Việc tích hợp trọn vẹn 37 môn học và 555 bài giảng CNTT trên Supabase biến ELIS thành một nền tảng thực chiến, có thể đưa vào áp dụng trực tiếp cho các khóa sinh viên CNTT tại Trường Đại học Điện lực.

---

## 3.7. Kết luận chương 3

Chương 3 đã trình bày chi tiết toàn bộ quy trình thiết kế, triển khai và đánh giá thực nghiệm nền tảng ELIS. Hệ thống đã vượt qua các bài kiểm thử nghiêm ngặt về độ chính xác phân loại Jargon (**94.5%**), tính nhất quán danh xưng Persona (**100%**) và tối ưu hóa độ trễ phản hồi (**giảm 62% thời gian chờ**). Toàn bộ 37 môn học CNTT và 555 bài giảng đã được nạp thành công và vận hành trơn tru trên môi trường thực tế.

---

---

# KẾT LUẬN

## 1. Những kết quả đạt được
Sau thời gian nghiên cứu và thực hiện đề tài thực tập tốt nghiệp, em đã hoàn thành toàn diện các mục tiêu đề ra:
1. **Về mặt lý thuyết & phương pháp luận**: Nắm vững phương pháp học tập Feynman và nghệ thuật phản biện Socrates; làm chủ kỹ thuật Prompt Engineering đa nhiệm trên mô hình ngôn ngữ lớn thế hệ mới.
2. **Về mặt kiến trúc & xây dựng hệ thống**:
   - Xây dựng thành công nền tảng web ELIS Feynman Stage với kiến trúc phân tầng 4 tầng hiện đại, giao diện Pastel trực quan, thân thiện.
   - Hiện thực hóa thành công **Kiến trúc tác nhân Socratic 2 tầng** với 4 Persona AI đặc sắc, tuân thủ 100% lăng kính nhận thức và danh xưng bất biến.
   - Sáng tạo giải pháp **Unified Turn Call**, giúp giảm 60% lượng token và rút ngắn độ trễ phản hồi xuống dưới 1.3 giây.
   - Xử lý dứt điểm các lỗi phần cứng trình duyệt phức tạp: cơ chế Base-text offset triệt tiêu lỗi lặp từ STT và giải phóng micro tức thì bằng lệnh `abort()`.
3. **Về mặt dữ liệu học thuật & ứng dụng**:
   - Số hóa và chuẩn hóa thành công **37 môn học chuyên ngành Công nghệ Thông tin** với **555 bài học chuyên sâu** trên cơ sở dữ liệu Supabase PostgreSQL.
   - Tích hợp trọn vẹn các tính năng hỗ trợ học tập: Thẻ Feynman Mastery Card, Kho thuật ngữ Vault, Động cơ Streak với ngọn lửa tiến trình và Thử thách phản xạ 60 giây Quick Drill Studio.
   - Kiểm thử thực nghiệm với kết quả độ chính xác nhận diện Jargon đạt 94.5% và độ hài lòng cao từ sinh viên thử nghiệm.

## 2. Những hạn chế
Bên cạnh những kết quả nổi bật, đề tài vẫn còn một số điểm hạn chế cần tiếp tục hoàn thiện:
- Hệ thống giọng nói Web Speech API phụ thuộc vào nhân trình duyệt Chromium (hoạt động tốt nhất trên Chrome và Edge, chưa tương thích hoàn hảo trên Firefox và Safari iOS).
- Các phép tính toán phức tạp hoặc vẽ sơ đồ trực quan trong câu trả lời của người học hiện mới chỉ được đánh giá qua văn bản mô tả, chưa có bảng vẽ tương tác đa phương thức (Whiteboard Canvas).
- Bộ dữ liệu thử nghiệm hiện mới tập trung vào các môn học ngành Công nghệ Thông tin, chưa mở rộng sang các khối ngành khác như Kinh tế, Điện tử hay Năng lượng.

## 3. Hướng phát triển trong tương lai
Để phát triển ELIS thành một nền tảng EdTech LXP hoàn chỉnh phục vụ toàn trường, các hướng nghiên cứu tiếp theo bao gồm:
1. **Tích hợp Bảng vẽ tương tác thời gian thực (Interactive Multi-modal Whiteboard)**: Cho phép sinh viên vừa nói vừa vẽ sơ đồ kiến trúc, AI sử dụng mô hình thị giác (Vision LLM) để phân tích trực tiếp hình vẽ.
2. **Hệ thống AI Voice Clone thời gian thực**: Triển khai các mô hình Text-to-Speech mã nguồn mở chạy cục bộ để tạo ra giọng nói tiếng Việt tự nhiên, giàu cảm xúc và đặc trưng vùng miền cho từng Persona.
3. **Mở rộng sang toàn bộ các chương trình đào tạo của Trường Đại học Điện lực**: Bổ sung các khối ngành Năng lượng, Điện - Điện tử, Quản trị Kinh doanh và Tự động hóa.
4. **Phát triển ứng dụng di động (Mobile App - React Native / Flutter)**: Giúp sinh viên có thể tranh thủ "giảng bài cho AI" mọi lúc mọi nơi ngay trên điện thoại thông minh.

---

# TÀI LIỆU THAM KHẢO

1. **Feynman, R. P. (1965)**. *The Feynman Lectures on Physics*. Addison-Wesley, Reading, Massachusetts.
2. **Gleick, J. (1992)**. *Genius: The Life and Science of Richard Feynman*. Pantheon Books, New York.
3. **Roediger, H. L., & Karpicke, J. D. (2006)**. *The Power of Testing Memory: Basic Research and Implications for Educational Practice*. Perspectives on Psychological Science, 1(3), 181-210.
4. **Vaswani, A., Shazeer, N., Parmar, N., et al. (2017)**. *Attention Is All You Need*. In: Advances in Neural Information Processing Systems 30 (NeurIPS 2017), pp. 5998-6008.
5. **Brown, T., Mann, B., Ryder, N., et al. (2020)**. *Language Models are Few-Shot Learners*. In: Advances in Neural Information Processing Systems 33 (NeurIPS 2020), pp. 1877-1901.
6. **Wei, J., Wang, X., Schuurmans, D., et al. (2022)**. *Chain-of-Thought Prompting Elicits Reasoning in Large Language Models*. In: Advances in Neural Information Processing Systems 35 (NeurIPS 2022).
7. **Google DeepMind (2024)**. *Gemini 1.5: Unlocking multimodal understanding across millions of tokens of context*. arXiv preprint arXiv:2403.05530.
8. **World Wide Web Consortium (W3C) (2023)**. *Web Speech API Specification*. W3C Community Group Report [online], truy cập ngày 10/11/2026, từ <https://wicg.github.io/speech-api/>.
9. **Supabase Inc. (2026)**. *Supabase Documentation: The Open Source Firebase Alternative*. Truy cập ngày 05/11/2026, từ <https://supabase.com/docs>.
10. **Facebook Open Source (2024)**. *React Documentation: A JavaScript library for building user interfaces*. Truy cập ngày 01/11/2026, từ <https://react.dev>.
11. **Vite Team (2026)**. *Vite: Next Generation Frontend Tooling*. Truy cập ngày 01/11/2026, từ <https://vitejs.dev>.
12. **Zheng, L., Chiang, W.-L., Sheng, Y., et al. (2023)**. *Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena*. In: Advances in Neural Information Processing Systems 36 (NeurIPS 2023).
13. **Bloom, B. S. (1956)**. *Taxonomy of Educational Objectives: The Classification of Educational Goals*. Longmans, Green, New York.
14. **Paul, R., & Elder, L. (2007)**. *The Thinker's Guide to Socratic Questioning*. Foundation for Critical Thinking Press.
15. **Khoa Công nghệ Thông tin - Trường Đại học Điện lực (2024)**. *Chương trình đào tạo trình độ đại học ngành Công nghệ Thông tin (Chuyên ngành Công nghệ Phần mềm)*. Lưu hành nội bộ, Hà Nội.
