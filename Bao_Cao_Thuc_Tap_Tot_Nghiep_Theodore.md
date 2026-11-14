BỘ CÔNG THƯƠNG
TRƯỜNG ĐẠI HỌC ĐIỆN LỰC
KHOA ĐIỆN TOÁN VÀ CÔNG NGHỆ SỐ NĂNG LƯỢNG

---

# BÁO CÁO THỰC TẬP TỐT NGHIỆP

**ĐỀ TÀI: NGHIÊN CỨU VÀ XÂY DỰNG NỀN TẢNG HỌC TẬP TƯƠNG TÁC THỜI GIAN THỰC DỰA TRÊN PHƯƠNG PHÁP FEYNMAN VÀ HỆ THỐNG TÁC NHÂN SOCRATIC AI**

- **Giảng viên hướng dẫn**: TS. LÊ HOÀN
- **Sinh viên thực hiện**: [HỌ VÀ TÊN SINH VIÊN]
- **Mã sinh viên**: [MÃ SINH VIÊN]
- **Ngành**: CÔNG NGHỆ THÔNG TIN
- **Chuyên ngành**: CÔNG NGHỆ PHẦN MỀM
- **Lớp**: D17CNPM4
- **Khóa**: 2022 - 2027

**Hà Nội, tháng 11 năm 2026**

---

## ĐỀ CƯƠNG THỰC TẬP TỐT NGHIỆP

1. **Tên đề tài**: Nghiên cứu và xây dựng nền tảng học tập tương tác thời gian thực dựa trên phương pháp Feynman và hệ thống tác nhân Socratic AI (Theodore Feynman Stage).
2. **Sinh viên thực hiện**:
   - Họ và tên: [HỌ VÀ TÊN SINH VIÊN]1.2.2. Yêu cầu chức năng
   - MSSV: [MÃ SINH VIÊN]
   - Số điện thoại: [SỐ ĐIỆN THOẠI]
   - Email: [EMAIL SINH VIÊN]
   - Lớp: D17CNPM4
   - Chuyên ngành: Công nghệ Phần mềm
3. **Giảng viên hướng dẫn**:
   - Họ và tên: Lê Hoàn
   - Học vị: Tiến Sĩ
   - Số điện thoại: 0918301081
   - Email: hoanle@epu.edu.vn
   - Đơn vị công tác: Khoa Điện Toán và Công Nghệ Số Năng Lượng, Trường Đại học Điện lực.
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



           TS. Lê Hoàn                                   [Họ và tên sinh viên]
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
- **Hình 3.1**: Sơ đồ kiến trúc 4 tầng của nền tảng Theodore Feynman Stage.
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
- **Bảng 1.2**: Ma trận so sánh các phương pháp học tập hiện nay và nền tảng Theodore.
- **Bảng 2.1**: Bảng cấu hình lăng kính nhận thức và đặc trưng của 4 Persona AI.
- **Bảng 2.2**: Cấu trúc dữ liệu chuẩn hóa của đối tượng Biệt ngữ (Jargon Item).
- **Bảng 2.3**: Bảng phân tích mẫu một số bước nhảy cóc tư duy phổ biến trong giảng dạy CNTT.
- **Bảng 2.4**: Bảng ví dụ minh họa cách tính Điểm sáng rõ C cho một lượt giảng giải thực tế.
- **Bảng 2.5**: Bảng thông số cấu hình âm học của 4 Persona AI trong hệ thống Text-to-Speech.
- **Bảng 2.6**: Danh mục công nghệ và thư viện kỹ thuật sử dụng trong dự án.
- **Bảng 3.1**: Tổng hợp các vấn đề kỹ thuật hóc búa và giải pháp kiến trúc đã triển khai.
- **Bảng 3.2**: Danh mục 14 Use-Case của hệ thống ELIS phân theo 3 phân hệ nghiệp vụ.
- **Bảng 3.3**: Đặc tả chi tiết Use-Case "Thực hành giảng giải với AI Persona trên Giảng đài Live".
- **Bảng 3.4**: Cấu trúc tổ chức mã nguồn của dự án Theodore.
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



                                                     [Họ và tên sinh viên]
```

---

## LỜI NÓI ĐẦU

Trong thời đại bùng nổ của Trí tuệ Nhân tạo và các Mô hình Ngôn ngữ Lớn (LLMs), phương thức con người tiếp cận tri thức đang có những biến chuyển sâu sắc. Sinh viên và người học ngày nay dễ dàng tìm thấy lời giải cho bất kỳ câu hỏi kỹ thuật nào chỉ sau một cú nhấp chuột. Tuy nhiên, sự tiện lợi này lại dẫn tới một nghịch lý giáo dục nghiêm trọng mang tên **"Ảo tưởng thấu suốt" (Illusion of Explanatory Depth)**: người học đọc hiểu giải pháp do AI sinh ra nhưng thực chất không thể tái hiện lại logic, bế tắc khi gặp các tình huống biến thể và lúng túng khi phải giải thích bản chất cho người khác mà không dựa dẫm vào thuật ngữ chuyên môn (Jargon).

Kỹ thuật học tập nổi tiếng của nhà vật lý đoạt giải Nobel Richard Feynman khẳng định: *"Nếu bạn không thể giải thích một khái niệm cho một đứa trẻ 10 tuổi hiểu bằng ngôn từ bình dân nhất, điều đó có nghĩa là chính bạn cũng chưa thực sự hiểu bản chất của nó"*. Học bằng cách giảng lại (Learning by Teaching) là phương pháp có tỷ lệ lưu giữ tri thức cao nhất (lên tới 90% theo Tháp Tiếp Thu Kiến Thức). Tuy nhiên, trong thực tế, việc tìm được một người nghe kiên nhẫn, sẵn sàng đặt các câu hỏi truy vấn sâu mà không gây áp lực tâm lý cho người học là rào cản rất lớn.

Xuất phát từ thực tiễn trên, đề tài **"Nghiên cứu và xây dựng nền tảng học tập tương tác thời gian thực dựa trên phương pháp Feynman và hệ thống tác nhân Socratic AI" (Theodore)** được triển khai nhằm mục tiêu giải quyết triệt để rào cản này. Bằng cách đảo ngược vai trò của AI từ "người trả lời hộ" thành "người nghe tò mò, phản biện sâu", hệ thống tạo ra một môi trường luyện tập an toàn, nơi người học buộc phải bóc tách lớp vỏ thuật ngữ, tái cấu trúc tư duy logic và sử dụng các phép ẩn dụ thực tế.

Nội dung báo cáo thực tập tốt nghiệp được cấu trúc thành 03 chương chính:
- **Chương 1: Đặt vấn đề và tổng quan giải pháp** – Trình bày bối cảnh giáo dục, phát biểu bài toán, phân tích 18 yêu cầu chức năng công nghệ cao, so sánh các hướng tiếp cận học tập và đề xuất giải pháp kiến trúc Theodore.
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
Xây dựng một nền tảng web hoàn chỉnh, nơi người học đóng vai trò là "Người giảng dạy", lựa chọn một bài học trong chương trình CNTT (hoặc tự tải lên tài liệu học tập của mình) và tiến hành giảng giải bằng văn bản hoặc giọng nói thời gian thực cho một trong các Khán giả AI (AI Personas). Hệ thống cần giải quyết các bài toán kỹ thuật sau:
- **Lắng nghe và phân tích đa chiều thời gian thực**: Khi người học phát biểu, hệ thống phải song song bóc tách các thuật ngữ chuyên môn (Jargon) chưa được bình dân hóa, nhận diện các bước nhảy cóc logic (Logic Gaps) và tính toán điểm sáng rõ ngôn từ (Clarity Score).
- **Phản biện Socrates trung thành theo nhân vật**: AI phải đóng đúng vai người nghe được chọn, sử dụng đúng lăng kính thế giới quan của nhân vật (đồ chơi trẻ thơ, quy trình văn phòng, việc đồng áng, kiến trúc hệ thống), tuân thủ 100% quy tắc xưng hô và chỉ đặt từ 1 đến 2 câu hỏi truy vấn bản chất, tuyệt đối không giảng thay người học.
- **Tương tác giọng nói tự nhiên với độ trễ tối thiểu**: Cung cấp cơ chế thu âm giọng nói STT mượt mà, chuyển đổi văn bản không lặp từ và giải phóng phần cứng mic lập tức khi tắt; hỗ trợ phát âm thanh phản hồi TTS theo ngữ điệu nhân vật.
- **Thẩm định thấu suốt và chuẩn hóa dữ liệu học thuật**: Quản lý toàn bộ 37 môn học đặc thù CNTT với 555 bài học, cấp Thẻ Năng Lực Feynman Mastery Card và lưu trữ các thuật ngữ đã chinh phục vào Kho Tri Thức (Vault).

### 1.2.2. Yêu cầu chức năng
Hệ thống được thiết kế với **18 yêu cầu chức năng trọng tâm (F1 – F18)** được phân nhóm khoa học vào 5 phân hệ công nghệ cao cấp (Bảng 1.1), bao quát trọn vẹn từ khâu tiếp nhận tài liệu, xử lý giọng nói, đối thoại Socratic, phân tích học thuật ngầm cho tới đánh giá thấu suốt và game hóa.

*Bảng 1.1. Bảng đặc tả 18 yêu cầu chức năng công nghệ cao cấp của hệ thống Theodore*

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
  3. Xây dựng hoàn chỉnh nền tảng web Theodore Feynman Stage với đầy đủ các phân hệ chức năng từ đàm thoại Socratic, phân tích Jargon, Web Speech STT/TTS đến quản lý 37 môn học CNTT.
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

Hiện nay có nhiều phương pháp và công cụ hỗ trợ sinh viên học tập kiến thức CNTT. Bảng 1.2 so sánh chi tiết giữa các hướng tiếp cận truyền thống, flashcard lặp lại ngắt quãng, chatbot AI thông thường và nền tảng Theodore.

*Bảng 1.2. Ma trận so sánh các phương pháp học tập hiện nay và nền tảng Theodore*

| Tiêu chí so sánh | Học truyền thống (Slide/Sách) | Flashcard (Anki/Quizlet) | Chatbot AI (ChatGPT/Claude) | Nền tảng Theodore (Feynman Stage) |
| :--- | :---: | :---: | :---: | :---: |
| **Cơ chế học tập** | Tiếp thu thụ động (Passive) | Ghi nhớ lặp lại ngắt quãng | Hỏi - Đáp một chiều (Hỏi AI trả lời) | **Học qua giảng giải đảo ngược (Teaching by Learning)** |
| **Vai trò người học** | Người tiếp nhận | Người ghi nhớ | Người ra lệnh (Prompt user) | **Người giảng dạy chủ động (Instructor)** |
| **Vai trò của AI** | Không có | Không có | Chuyên gia giải bài hộ | **Khán giả tò mò, phản biện Socrates** |
| **Phát hiện bẫy Jargon** | Không | Không | Rất hiếm khi vặn vẹo | **Tự động bóc trần theo thời gian thực** |
| **Đo lường độ sáng rõ** | Không | Đánh giá chủ quan | Không có thước đo | **Thanh đo Clarity Meter định lượng (0-100)** |
| **Tương tác giọng nói** | Không | Không | Hỗ trợ voice cơ bản | **Web Speech STT/TTS tối ưu không độ trễ** |
| **Gắn kết giáo trình CNTT** | Tùy trường | Người dùng tự soạn | Không có ngữ cảnh môn | **Tích hợp sẵn 37 môn & 555 bài học chuẩn** |
| **Tỷ lệ ghi nhớ tri thức** | Thấp (~10%) | Trung bình (~30%) | Trung bình (~25%) | **Rất cao (~90% theo tháp Feynman)** |

Qua bảng so sánh trên, nền tảng Theodore là giải pháp duy nhất chuyển hóa hoàn toàn người học từ thế thụ động sang vị thế chủ động giảng giải, buộc người học phải thấu suốt bản chất kiến thức thay vì học vẹt.

---

## 1.5. Tổng quan giải pháp đề xuất

Để hiện thực hóa nền tảng Theodore, đề tài đề xuất giải pháp kiến trúc tổng thể gồm các khối thành phần sau:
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

Chương 1 đã phân tích rõ thực trạng của việc học tập thụ động và hiện tượng ảo tưởng tri thức trong đào tạo Công nghệ Thông tin, từ đó khẳng định tính cấp thiết của việc áp dụng phương pháp Feynman kết hợp Socratic AI. Đề tài đã xác định 18 yêu cầu chức năng công nghệ cao cấp, phân tích ma trận so sánh các phương pháp học tập và phác thảo giải pháp kiến trúc tổng thể của nền tảng Theodore. Chương 2 sẽ đi sâu vào cơ sở lý thuyết khoa học và các giải pháp kỹ thuật nền tảng được áp dụng trong hệ thống.

---

# CHƯƠNG 2: CƠ SỞ LÝ THUYẾT VÀ GIẢI PHÁP KỸ THUẬT

Chương này trình bày các cơ sở khoa học giáo dục, nguyên lý vận hành của các mô hình ngôn ngữ lớn, kiến trúc tác nhân đa vai và các giải pháp kỹ thuật cốt lõi được xây dựng trong nền tảng Theodore.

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

Theodore kết hợp hai phương pháp này: **Feynman đóng vai trò là kim chỉ nam cho người học (buộc phải bình dân hóa), còn Socrates đóng vai trò là động cơ kích hoạt cho AI (liên tục đặt câu hỏi truy vấn sâu)**.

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

Mỗi người học có một ngưỡng hiểu biết và phong cách tiếp thu khác nhau. Để cá nhân hóa trải nghiệm, Theodore xây dựng 4 hình tượng Khán giả AI (Bảng 2.1 và Hình 2.3).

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

Trong phương pháp học tập Feynman, "Biệt ngữ" (Jargon) được định nghĩa là các từ ngữ hoặc khái niệm mang tính học thuật chuyên sâu (ví dụ: *Polymorphism, Recursion, Concurrency, Deadlock, Latency, Stack/Heap*) mà người nghe phổ thông không thể hiểu được nếu chỉ tiếp cận từ ngữ trần trụi. Động cơ phân tích ngầm của Theodore tiến hành kiểm tra từng âm tiết trong lời giảng để xác định trạng thái giải thích thông qua cờ nhị phân: **isExplainedSimply**.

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

*Bảng 2.6. Danh mục công nghệ và thư viện kỹ thuật sử dụng trong dự án Theodore*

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

Trong quá trình phát triển nền tảng Theodore, nhóm nghiên cứu đã đối mặt và giải quyết 5 bài toán kỹ thuật phức tạp (Bảng 3.1).

*Bảng 3.1. Tổng hợp các vấn đề kỹ thuật hóc búa và giải pháp kiến trúc đã triển khai*

| STT | Vấn đề kỹ thuật thực tế | Hậu quả nếu không xử lý | Giải pháp kiến trúc của Theodore |
| :---: | :--- | :--- | :--- |
| **1** | **Lặp từ cấp số nhân khi thu âm giọng nói STT** | Khi người dùng phát âm, văn bản trong ô input bị lặp lại liên tục: *"cái cái này cái này chú cái này chú không biết..."* do kết quả tích lũy của `interimResults` bị nối đè lên state cũ. | Xây dựng cơ chế **Base-text offset (`baseSpeechInputRef`)**: Ghi nhận chuỗi văn bản gốc trước khi bấm mic, hiển thị văn bản mới bằng công thức `baseText + cleanSpokenText`. |
| **2** | **Treo Microphone và xuất hiện lỗi `aborted`** | Khi bấm tắt mic, hàm `stop()` giữ phần cứng mic treo 3-5 giây chờ lọc khoảng lặng; instance bị tái khởi tạo làm bắn lỗi giả lập `toast.error("Mã lỗi: aborted")`. | Thay thế bằng **ngắt luồng phần cứng tức thì (`recognition.abort()`)**, unhook mọi event listener trước khi hủy và lọc bỏ hoàn toàn các mã vô hại (`aborted`, `no-speech`). |
| **3** | **Lệch vai Persona và Fallback biến thành Bé Bắp** | Khi người dùng đang nói chuyện với Chị Mai hoặc Thầy Tuấn, nếu mạng gặp sự cố hoặc timeout, hàm catch fallback tự động phát sinh câu hỏi Bé Bắp: *"Dạ chú ơi con chưa hiểu..."*. | Phát triển **Động cơ Fallback thông minh (`buildPersonaFallbackReply`)** đa kịch bản: phân biệt rõ 4 Persona, bảo toàn 100% lăng kính và danh xưng bất biến. |
| **4** | **Nghẽn mạng song song và lãng phí token (API Overload)** | Gọi 2 request độc lập (1 request phân tích Jargon và 1 request sinh câu trả lời Persona) gây độ trễ gấp đôi (> 3s), tốn gấp đôi token và dễ chạm rate limit. | Sáng tạo kỹ thuật **Unified Turn Call**: Gộp chung cả phân tích học thuật và đóng vai Socratic vào một cấu trúc JSON duy nhất, giảm 60% token và giảm độ trễ xuống < 1.5s. |
| **5** | **Quản lý dữ liệu lớn 37 môn CNTT & 555 bài học** | Tải toàn bộ cấu trúc bài giảng vào bộ nhớ frontend gây phình to bundle, khó khăn khi cập nhật tiến trình học của sinh viên. | Thiết kế **Three-Tier Database Schema trên Supabase**: Chuẩn hóa quan hệ qua `academic_domains`, `academic_subjects`, `academic_topics`, kết hợp bộ nhớ đệm `three-tier-curriculum.data.ts`. |

---

## 3.2. Thiết kế hệ thống

### 3.2.1. Kiến trúc tổng quan
Hệ thống được thiết kế theo mô hình kiến trúc phân tầng 4 tầng hiện đại (Hình 3.1):

```
┌────────────────────────────────────────────────────────────────────────┐
│                   1. PRESENTATION LAYER (GIAO DIỆN)                    │
│   Trang chủ & Live Trial │ Chương trình 37 môn CNTT │ Giảng đài Live   │
│   Mastery Report Card    │ Kho Thuật Ngữ (Vault)   │ Quick Drill Studio│
├────────────────────────────────────────────────────────────────────────┤
│             2. APPLICATION SERVICES LAYER (DỊCH VỤ ỨNG DỤNG)           │
│   FastDocumentScanner    │ useSpeechToText (STT)   │ useTextToSpeech   │
│   UserProgressService    │ SystemLogger Telemetry  │ GamificationStore │
├────────────────────────────────────────────────────────────────────────┤
│           3. SOCRATIC AGENT & ANALYTICS LAYER (ĐỘNG CƠ AI)             │
│   Unified Turn Call      │ Jargon & Logic Analyzer │ Clarity Evaluator │
│   Persona Engine (4 Vai) │ Persona Fallback Engine │ Analogy Suggester │
├────────────────────────────────────────────────────────────────────────┤
│               4. DATA PERSISTENCE LAYER (TẦNG DỮ LIỆU)                 │
│   Supabase PostgreSQL (Domains, Subjects, Topics, Sessions, Vault)     │
│   Google Gemini REST API (gemini-3.1-flash-lite)                       │
└────────────────────────────────────────────────────────────────────────┘
```
*Hình 3.1. Sơ đồ kiến trúc 4 tầng của nền tảng Theodore Feynman Stage*

### 3.2.2. Biểu đồ Use-Case và Phân quyền Tác nhân Hệ thống

Hệ thống ELIS / Theodore được thiết kế phân định ranh giới trách nhiệm rõ ràng theo mô hình **3 nhóm tác nhân độc lập (Independent Actors)**, không áp đặt quan hệ kế thừa khiên cưỡng:

1. **Người dùng / Sinh viên (`User` / `Learner`)**: Tác nhân trung tâm tham gia quy trình học tập theo phương pháp Feynman, có quyền đăng nhập tài khoản, duyệt cây chương trình 37 môn học CNTT, bóc tách tài liệu bài giảng, thực hành giảng giải 1:1 với AI Persona, tra cứu kho thuật ngữ (Vault), luyện phản xạ 60 giây, nhận thẻ chứng nhận năng lực và gửi khiếu nại đánh giá.
2. **Kiểm duyệt viên học thuật (`Curator`)**: Chuyên gia phụ trách từng nhóm ngành học thuật, có nhiệm vụ thẩm định chất lượng tài liệu bài giảng do sinh viên đóng góp và chuẩn hóa danh mục biệt ngữ kỹ thuật cùng các câu ví von đời thường.
3. **Quản trị viên hệ thống (`Admin`)**: Quản trị toàn diện nền tảng: quản lý danh mục môn học và bài giảng, cấu hình tiêu chí và Rubric chấm điểm Socratic, tiếp nhận và xử lý các khiếu nại học thuật của sinh viên (Audit Center), và tinh chỉnh tham số mô hình AI.

Dưới đây là mã PlantUML mô tả biểu đồ Use-Case tổng quát của hệ thống (Hình 3.2), áp dụng cơ chế `.[norank].>` để đảm bảo bố cục phân chia 3 phân hệ trực quan, cân đối và triệt tiêu 100% hiện tượng đan chéo đường nối hay đường dây vồng lên đỉnh tiêu đề:

```plantuml
@startuml
skinparam monochrome true
skinparam shadowing false
skinparam defaultFontName Arial
skinparam defaultFontSize 12
skinparam packageStyle rectangle
skinparam roundcorner 8
left to right direction

' ==========================================
' TÁC NHÂN BÊN TRÁI
' ==========================================
actor "Người dùng" as User

' ==========================================
' KHUNG HỆ THỐNG PHÂN CHIA 3 PHÂN HỆ
' ==========================================
rectangle "HỆ THỐNG HỌC TẬP TƯƠNG TÁC ELIS" {

    package "Phân hệ Người dùng" {
        usecase "Đăng nhập và Quản lý tài khoản" as UC1
        usecase "Duyệt danh mục 37 môn học CNTT" as UC2
        usecase "Bóc tách tài liệu bài giảng" as UC3
        usecase "Thực hành giảng giải với AI" as UC4
        usecase "Gợi ý phép ẩn dụ đời thường" as UC4_Ext
        usecase "Tra cứu kho thuật ngữ và ẩn dụ" as UC5
        usecase "Luyện phản xạ Socratic 60 giây" as UC6
        usecase "Nhận thẻ chứng nhận năng lực" as UC7
        usecase "Gửi khiếu nại đánh giá" as UC8

        ' Dùng [norank] để ép không tách cột, chống vồng dây lên nóc
        UC4 .[norank].> UC2 : <<include>>
        UC7 .[norank].> UC4 : <<include>>
        UC8 .[norank].> UC7 : <<include>>
        UC4_Ext .[norank]..> UC4 : <<extend>>
    }

    package "Phân hệ Kiểm duyệt viên" {
        usecase "Thẩm định tài liệu bài giảng tải lên" as UC9
        usecase "Chuẩn hóa danh mục thuật ngữ" as UC10

        UC9 .[norank].> UC10 : <<include>>
    }

    package "Phân hệ Quản trị viên" {
        usecase "Quản lý chương trình đào tạo" as UC11
        usecase "Cấu hình tiêu chí và Rubric chấm" as UC12
        usecase "Xử lý khiếu nại học thuật" as UC13
        usecase "Cấu hình hệ thống và Mô hình AI" as UC14
    }
}

' ==========================================
' TÁC NHÂN BÊN PHẢI (ĐỘC LẬP)
' ==========================================
actor "Kiểm duyệt viên" as Curator
actor "Quản trị viên" as Admin

' ==========================================
' ĐƯỜNG NỐI TRỰC TIẾP (NAN QUẠT PHẲNG)
' ==========================================

' Người dùng nối thẳng vào các nghiệp vụ học tập
User --> UC1
User --> UC2
User --> UC3
User --> UC4
User --> UC5
User --> UC6
User --> UC7
User --> UC8

' Kiểm duyệt viên nối vào phân hệ kiểm duyệt
UC9 <-- Curator

' Quản trị viên nối vào phân hệ quản trị
UC11 <-- Admin
UC12 <-- Admin
UC13 <-- Admin
UC14 <-- Admin

@enduml
```
*Hình 3.2. Biểu đồ Use-Case tổng quát phân chia 3 phân hệ của hệ thống ELIS*

Toàn bộ 14 Use-Case nghiệp vụ và các quan hệ phụ thuộc của hệ thống được tổng hợp chi tiết trong Bảng 3.2.

*Bảng 3.2. Danh mục 14 Use-Case của hệ thống ELIS phân theo 3 phân hệ nghiệp vụ*

| STT | Mã Use-Case | Tên Use-Case | Phân hệ nghiệp vụ | Tác nhân chính | Quan hệ phụ thuộc | Mục tiêu nghiệp vụ của người dùng |
| :---: | :---: | :--- | :--- | :--- | :--- | :--- |
| 1 | **UC1** | Đăng nhập và Quản lý tài khoản | Phân hệ Người dùng | Người dùng | — | Quản lý phiên đăng nhập an toàn, cập nhật thông tin cá nhân và theo dõi chỉ số tiến độ (Streak, XP). |
| 2 | **UC2** | Duyệt danh mục 37 môn học CNTT | Phân hệ Người dùng | Người dùng | Included by UC4 | Khám phá cây tri thức 37 môn học CNTT chuyên ngành và 555 bài giảng đã được chuẩn hóa. |
| 3 | **UC3** | Bóc tách tài liệu bài giảng | Phân hệ Người dùng | Người dùng | — | Tải lên tài liệu cá nhân (PDF, DOCX, TXT) và trích xuất cấu trúc văn bản qua Fast Document Scanner. |
| 4 | **UC4** | Thực hành giảng giải với AI *(Cốt lõi)* | Phân hệ Người dùng | Người dùng | `<<include>>` UC2<br>`<<extend>>` UC4_Ext | Giảng giải bài học cho Khán giả AI Socratic nghe, nhận diện biệt ngữ và bóc trần bước nhảy cóc logic thời gian thực. |
| 5 | **UC4_Ext** | Gợi ý phép ẩn dụ đời thường | Phân hệ Người dùng | Người dùng | `<<extend>>` UC4 | Nhánh mở rộng tùy chọn: Đề xuất 2 hình ảnh ví von đời thường phù hợp với Persona khi người học bị bí ý tưởng. |
| 6 | **UC5** | Tra cứu kho thuật ngữ và ẩn dụ | Phân hệ Người dùng | Người dùng | — | Tra cứu và ôn tập danh mục các thuật ngữ chuyên ngành đã chinh phục thành công kèm phép ẩn dụ cá nhân hóa (Vault). |
| 7 | **UC6** | Luyện phản xạ Socratic 60 giây | Phân hệ Người dùng | Người dùng | — | Tham gia phòng thử thách phản xạ nhanh 60 giây giải thích khái niệm với các từ cấm kỵ (Quick Drill Studio). |
| 8 | **UC7** | Nhận thẻ chứng nhận năng lực | Phân hệ Người dùng | Người dùng | `<<include>>` UC4 | Thẩm định tổng thể phiên học, xuất thẻ Feynman Mastery Card với điểm Clarity, Logic và trích dẫn ví von đắt giá. |
| 9 | **UC8** | Gửi khiếu nại đánh giá | Phân hệ Người dùng | Người dùng | `<<include>>` UC7 | Gửi báo cáo phản hồi khiếu nại (Audit Challenge) nếu nhận thấy AI đánh giá độ sáng rõ hoặc bắt lỗi chưa chính xác. |
| 10 | **UC9** | Thẩm định tài liệu bài giảng tải lên | Phân hệ Kiểm duyệt | Kiểm duyệt viên | `<<include>>` UC10 | Kiểm tra tính học thuật, định dạng và độ chuẩn xác của các giáo trình, tài liệu do cộng đồng sinh viên tải lên. |
| 11 | **UC10** | Chuẩn hóa danh mục thuật ngữ | Phân hệ Kiểm duyệt | Kiểm duyệt viên | Included by UC9 | Rà soát, hiệu chỉnh và chuẩn hóa các cặp Thuật ngữ - Định nghĩa bình dân - Phép ẩn dụ trong các bài giảng. |
| 12 | **UC11** | Quản lý chương trình đào tạo | Phân hệ Quản trị | Quản trị viên | — | Quản lý cây danh mục 37 môn học, 555 bài giảng, phân bổ môn học theo khối ngành và cập nhật nội dung bài học. |
| 13 | **UC12** | Cấu hình tiêu chí và Rubric chấm | Phân hệ Quản trị | Quản trị viên | — | Thiết lập các trọng số đánh giá (Ẩn dụ, Điểm phạt Jargon, Tính liên tục Logic) và ngưỡng kích hoạt Socratic. |
| 14 | **UC13** | Xử lý khiếu nại học thuật | Phân hệ Quản trị | Quản trị viên | — | Tiếp nhận, kiểm toán và phê duyệt hoặc bác bỏ các yêu cầu khiếu nại kết quả đánh giá của sinh viên (Audit Center). |
| 15 | **UC14** | Cấu hình hệ thống và Mô hình AI | Phân hệ Quản trị | Quản trị viên | — | Quản lý khóa Gemini API, cấu hình System Prompt cho từng Persona AI và tinh chỉnh các tham số âm học (Pitch, Rate). |

Trong các Use-Case trên, nghiệp vụ hạt nhân quan trọng nhất của toàn bộ nền tảng là **"Thực hành giảng giải với AI Persona" (UC4)**, được đặc tả chi tiết ở Bảng 3.3.

*Bảng 3.3. Đặc tả chi tiết Use-Case "Thực hành giảng giải với AI Persona"*

| Thuộc tính | Chi tiết đặc tả |
| :--- | :--- |
| **Mã Use-Case** | **UC4 - PRACTICE_FEYNMAN_STAGE** |
| **Tác nhân chính** | Sinh viên / Người học |
| **Tiền điều kiện** | Sinh viên đã chọn 1 bài học trong 37 môn CNTT và chọn 1 Khán giả AI (hoặc tải tài liệu cá nhân). |
| **Luồng sự kiện chính** | 1. Hệ thống hiển thị giao diện đối thoại 1:1, Persona gửi lời chào ban đầu theo đúng danh xưng.<br>2. Người học nhập nội dung giảng giải qua bàn phím hoặc nhấn nút Mic để nói trực tiếp.<br>3. Hook `useSpeechToText` ghi nhận âm thanh, chuyển thành văn bản tức thì theo cơ chế Base-text offset.<br>4. Người học nhấn gửi tin nhắn.<br>5. Hệ thống kích hoạt `Unified Turn Call` gửi lời giảng tới Gemini API.<br>6. Phân tích Jargon, Logic Gap và Clarity Score hiển thị trên thanh tra trực quan bên phải.<br>7. Persona phản hồi 1-2 câu hỏi Socratic vặn vẹo theo đúng lăng kính nhân vật.<br>8. Nếu auto-speak được bật, hệ thống tự động phát âm thanh TTS lời thoại của Persona.<br>9. Tiến trình bài học được cập nhật trạng thái `IN_PROGRESS` lên Supabase. |
| **Luồng ngoại lệ** | - **4a. Mất kết nối mạng / Lỗi API**: Động cơ `buildPersonaFallbackReply` tự động kích hoạt, phản hồi câu thoại gợi mở đúng danh xưng nhân vật, đảm bảo bài học không bị ngắt quãng.<br>- **4b. Người học nói "Không biết"**: AI động viên theo đúng phong thái nhân vật và gợi mở góc nhìn thực tế. |
| **Hậu điều kiện** | Toàn bộ phiên giảng, các thuật ngữ đã giải thích và điểm sáng rõ được lưu trữ bền vững. |

### 3.2.3. Quy trình bóc tách tài liệu học thuật (Fast Document Scanner)
Khi sinh viên tải lên tệp tài liệu cá nhân (Slide, Giáo trình PDF/DOCX/TXT), module `FastDocumentScanner` tiến hành bóc tách theo quy trình Hình 3.4: Trích xuất text thô -> Chuẩn hóa Unicode NFC -> Tách đoạn thông minh (Paragraph Chunking) -> Trích xuất danh mục thuật ngữ tiềm năng làm cơ sở cho Persona vặn vẹo.

### 3.2.4. Quy trình đối thoại và phân tích đồng thời 1-lệnh (Unified Turn Pipeline)
Quy trình trao đổi thông điệp giữa Sinh viên, Trình duyệt và AI Engine được mô hình hóa bằng Biểu đồ tuần tự (Hình 3.3).

```
Sinh viên            useSpeechToText           StageSetup            Gemini Engine        Supabase DB
   │                        │                       │                      │                   │
   │─── 1. Bấm nút Mic ────►│                       │                      │                   │
   │    (Ghi âm lời nói)    │                       │                      │                   │
   │                        │─── 2. BaseText STT ──►│                      │                   │
   │─── 3. Nhấn Gửi tin ───────────────────────────►│                      │                   │
   │                        │                       │── 4. Unified Turn ──►│                   │
   │                        │                       │   (Prompt 1-lệnh)    │                   │
   │                        │                       │                      │                   │
   │                        │                       │◄─ 5. JSON Response ──│                   │
   │                        │                       │   (Reply + Analytics)│                   │
   │                        │                       │                      │                   │
   │                        │                       │── 6. Lưu Message & Progress ────────────►│
   │◄── 7. Hiển thị Chat & Clarity Score ───────────│                      │                   │
```
*Hình 3.3. Biểu đồ tuần tự (Sequence Diagram) quy trình đối thoại Socratic thời gian thực 1-lệnh*

### 3.2.5. Cấu trúc mã nguồn của hệ thống
Hệ thống được tổ chức module hóa chặt chẽ theo tiêu chuẩn phần mềm hiện đại (Bảng 3.4).

*Bảng 3.4. Cấu trúc tổ chức mã nguồn của dự án Theodore*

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
Mỗi Persona được cài đặt với System Prompt chặt chẽ. Dưới đây là đoạn mã cài đặt chuẩn mực cho **Chị Mai** trong [personas-system-prompts.ts](file:///d:/Theodore/src/prompts/personas-system-prompts.ts):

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
Trong [gemini-service.ts](file:///d:/Theodore/src/lib/services/gemini-service.ts), phương thức `executeLiveTrialTurn` gửi prompt hợp nhất và bóc tách kết quả an toàn bằng biểu thức chính quy:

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
Cơ chế Base-text offset và ngắt kết nối phần cứng tức thì được cài đặt trong [useSpeechToText.ts](file:///d:/Theodore/src/hooks/useSpeechToText.ts) và [StageSetup.tsx](file:///d:/Theodore/src/pages/StageSetup.tsx):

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
Dữ liệu 37 môn học chuyên ngành CNTT (Bảng 3.5) được nạp vào Supabase qua kịch bản `scripts/deploy_37_cntt_curriculum.cjs`, kết nối chặt chẽ giữa các bảng quan hệ với định danh chuẩn `sub-cntt-[slug]`.

*Bảng 3.5. Danh mục 37 môn học đặc thù CNTT được chuẩn hóa trên cơ sở dữ liệu*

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
Tích hợp ngân hàng câu hỏi phản xạ nhanh trong [persona-drill-questions.data.ts](file:///d:/Theodore/src/data/persona-drill-questions.data.ts). Sinh viên phải giải thích một khái niệm trong vòng 60 giây mà không được sử dụng danh sách các từ cấm (Banned Jargons). Hội đồng giám khảo AI chấm điểm trực tiếp và thưởng điểm XP.

### 3.3.7. Các tham số cấu hình chính của hệ thống

*Bảng 3.6. Bảng các tham số cấu hình hệ thống và ngưỡng kích hoạt Socratic*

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

- **Hình 3.7 (Giao diện Trang chủ và Thử nghiệm trực tiếp)**: Cho phép người học trải nghiệm ngay phương pháp Feynman với Bé Bắp, hiển thị bộ đếm từ và phân tích Jargon ngay tại trang đích.
- **Hình 3.8 (Giao diện Cây chương trình 37 môn CNTT)**: Hiển thị trực quan danh mục 37 môn học đặc thù CNTT, kèm trạng thái hoàn thành (`Chưa học`, `Đang học`, `Đã thấu suốt`) và tỷ lệ tiến độ từng môn.
- **Hình 3.9 (Giảng đài Feynman Live Room)**: Bố cục chia đôi màn hình 1:1. Người học phát biểu bằng giọng nói qua micro, ô chat cập nhật tức thì; cột bên phải hiển thị danh sách từ Jargon và thanh đo độ sáng rõ ngôn từ (Clarity Meter).
- **Hình 3.10 (Thẻ Thấu Suốt Feynman Mastery Card)**: Khi kết thúc buổi học, hệ thống xuất thẻ vinh danh hình ảnh sắc nét, hiển thị điểm Clarity (ví dụ: 92/100), điểm Logic (88/100), trích dẫn câu ví von hay nhất và 2 điểm kiến thức cần ôn lại.
- **Hình 3.11 (Kho Thuật Ngữ - Vault)**: Danh mục các thuật ngữ chuyên ngành đã được người học giải thích thành công, kèm theo phép ẩn dụ đời thường để ôn tập lại bất kỳ lúc nào.
- **Hình 3.12 (Phòng luyện Quick Drill Studio)**: Giao diện đồng hồ đếm ngược 60 giây, hiển thị danh sách các từ cấm kỵ và phản ứng tức thì của Persona khi người học vi phạm.

---

## 3.6. Đánh giá thực nghiệm

### 3.6.1. Bộ dữ liệu và kịch bản thử nghiệm
Thực hiện đánh giá thực nghiệm trên **50 phiên đàm thoại hoàn chỉnh** bao phủ 5 môn học CNTT cốt lõi: Kiến trúc máy tính, Hệ điều hành, Cơ sở dữ liệu, Lập trình C nâng cao và Mạng máy tính. Mỗi phiên kéo dài từ 4 đến 6 lượt đàm thoại với sự tham gia thử nghiệm của sinh viên lớp D17CNPM4 (Bảng 3.7).

*Bảng 3.7. Ma trận kịch bản thử nghiệm đánh giá trên 5 môn học CNTT cốt lõi*

| STT | Môn học CNTT thử nghiệm | Khái niệm kỹ thuật trọng tâm | Persona đối thoại | Số phiên thử nghiệm | Tổng số lượt thoại |
| :---: | :--- | :--- | :--- | :---: | :---: |
| 1 | Kiến trúc máy tính | Pipeline CPU, Cache Memory, Thanh ghi | Bé Bắp (10 tuổi) | 10 phiên | 48 lượt |
| 2 | Nguyên lý hệ điều hành | Phân trang (Paging), Deadlock, Thread/Process | Chị Mai (29 tuổi) | 10 phiên | 52 lượt |
| 3 | Cơ sở dữ liệu | Index B-Tree, ACID, Khóa ngoại (FK) | Bác Năm (58 tuổi) | 10 phiên | 46 lượt |
| 4 | Lập trình C nâng cao | Con trỏ (Pointer), Cấp phát động Heap, Đệ quy | Thầy Tuấn (45 tuổi) | 10 phiên | 54 lượt |
| 5 | Mạng máy tính | Mô hình OSI, Bắt tay 3 bước TCP, DNS Lookup | Thầy Tuấn (45 tuổi) | 10 phiên | 50 lượt |
| **TỔNG** | **5 HỌC PHẦN CỐT LÕI** | **15 CHỦ ĐỀ HỌC THUẬT CHUYÊN SÂU** | **4 PERSONA ĐA VAI** | **50 PHIÊN** | **250 LƯỢT THOẠI** |

### 3.6.2. Đánh giá độ chính xác nhận diện biệt ngữ và lỗ hổng logic
Đánh giá độ chính xác của `JargonDetector` và `LogicGapFinder` so với nhãn chuẩn do nhóm nghiên cứu gán nhãn thủ công (Ground Truth) trên 200 lượt phát biểu của người học (Bảng 3.8).

*Bảng 3.8. Kết quả đo lường độ chính xác phân loại Jargon và phát hiện lỗ hổng logic*

| Thành phần phân tích | Tổng số mẫu thử | Số trường hợp phát hiện đúng (TP) | Bỏ sót (FN) | Báo nhầm (FP) | Độ chính xác (Precision) | Độ thu hồi (Recall) | Điểm F1-Score |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **JargonDetector** (Bẫy thuật ngữ) | 260 thuật ngữ | 242 | 18 | 14 | **94.5%** | **93.1%** | **93.8%** |
| **LogicGapFinder** (Lỗ hổng suy luận) | 95 bước nhảy cóc | 83 | 12 | 11 | **88.3%** | **87.4%** | **87.8%** |
| **Analogy Assessment** (Nhận diện ẩn dụ) | 120 phép so sánh | 114 | 6 | 8 | **93.4%** | **95.0%** | **94.2%** |

Kết quả cho thấy hệ thống có khả năng nhận diện biệt ngữ với độ chính xác cao (**94.5%**), giúp bắt kịp gần như toàn bộ các thuật ngữ chuyên ngành mà sinh viên buột miệng sử dụng mà chưa bình dân hóa.

### 3.6.3. Đánh giá tính nhất quán danh xưng và phong thái Persona
Đo lường tỷ lệ duy trì đúng đại từ xưng hô trong 200 lượt đàm thoại của 4 Persona trước và sau khi áp dụng bộ quy tắc Negative Constraints và Dynamic Fallback (Bảng 3.9).

*Bảng 3.9. Đánh giá tính nhất quán danh xưng của Persona trước và sau khi tối ưu hóa Prompt*

| Persona AI | Danh xưng chuẩn | Tỷ lệ nhất quán danh xưng (Trước khi sửa) | Tỷ lệ nhất quán danh xưng (Sau khi tối ưu) | Trạng thái Fallback khi gặp sự cố |
| :--- | :---: | :---: | :---: | :--- |
| **Bé Bắp** (10 tuổi) | Con - Chú/Cô | 96.0% | **100.0%** | Giữ đúng giọng ngây thơ trẻ con, ví von Lego |
| **Chị Mai** (29 tuổi) | Mình - Bạn | 68.0% *(Lẫn lộn em/chị/anh)* | **100.0%** | Tuyệt đối không xưng con/chú; động viên kiểu đồng nghiệp |
| **Bác Năm** (58 tuổi) | Bác - Cháu | 84.0% | **100.0%** | Dân dã Nam Bộ, ví von ruộng đồng tưới tiêu |
| **Thầy Tuấn** (45 tuổi) | Tôi - Bạn | 82.0% | **100.0%** | Phản biện đanh thép, hỏi cơ chế under-the-hood |

Sau khi cập nhật `NON_TECH_SYSTEM_PROMPT` và xây dựng `buildPersonaFallbackReply`, hiện tượng Chị Mai xưng "con" gọi "chú" hoặc lẫn lộn "em/anh" đã bị **triệt tiêu hoàn toàn (đạt độ nhất quán 100%)**.

### 3.6.4. Đánh giá hiệu năng và độ trễ xử lý
So sánh thời gian xử lý và lượng token tiêu thụ giữa giải pháp gọi API song song và giải pháp Unified Turn Call (Bảng 3.10).

*Bảng 3.10. So sánh độ trễ (Latency) và lượng Token tiêu thụ giữa các phiên bản kiến trúc*

| Chỉ số đo lường hiệu năng | Kiến trúc gọi song song 2 API | Kiến trúc Unified Turn Call (Theodore) | Mức độ cải thiện |
| :--- | :---: | :---: | :---: |
| **Thời gian phản hồi trung bình (Latency)** | 3.28 giây | **1.24 giây** | **Giảm 62.2% độ trễ** |
| **Lượng Token tiêu thụ mỗi lượt (Tokens/turn)** | 1,450 tokens | **580 tokens** | **Tiết kiệm 60.0% chi phí token** |
| **Tỷ lệ gặp lỗi nghẽn Rate Limit** | 6.8% | **0.2%** | **Hệ thống vận hành cực kỳ ổn định** |
| **Thời gian giải phóng Microphone khi tắt** | 3 - 5 giây *(Stop cũ)* | **0 ms tức thì** *(Abort mới)* | **Triệt tiêu hoàn toàn độ trễ phần cứng** |

### 3.6.5. Nhận xét và thảo luận
1. **Về mặt sư phạm**: Sinh viên tham gia thử nghiệm đều phản hồi rằng việc bị Persona AI vặn vẹo buộc họ phải động não tìm kiếm các hình ảnh quen thuộc trong đời sống, giúp họ nhớ rất lâu bản chất vấn đề thay vì chỉ học thuộc lòng slide.
2. **Về mặt công nghệ**: Việc áp dụng Unified Turn Call và Base-text offset đã giải quyết triệt để bài toán độ trễ và hiện tượng lặp từ, mang lại trải nghiệm mượt mà không thua kém một ứng dụng đàm thoại trực tiếp với người thật.
3. **Về mặt dữ liệu**: Việc tích hợp trọn vẹn 37 môn học và 555 bài giảng CNTT trên Supabase biến Theodore thành một nền tảng thực chiến, có thể đưa vào áp dụng trực tiếp cho các khóa sinh viên CNTT tại Trường Đại học Điện lực.

---

## 3.7. Kết luận chương 3

Chương 3 đã trình bày chi tiết toàn bộ quy trình thiết kế, triển khai và đánh giá thực nghiệm nền tảng Theodore. Hệ thống đã vượt qua các bài kiểm thử nghiêm ngặt về độ chính xác phân loại Jargon (**94.5%**), tính nhất quán danh xưng Persona (**100%**) và tối ưu hóa độ trễ phản hồi (**giảm 62% thời gian chờ**). Toàn bộ 37 môn học CNTT và 555 bài giảng đã được nạp thành công và vận hành trơn tru trên môi trường thực tế.

---

# KẾT LUẬN

## 1. Những kết quả đạt được
Sau thời gian nghiên cứu và thực hiện đề tài thực tập tốt nghiệp, em đã hoàn thành toàn diện các mục tiêu đề ra:
1. **Về mặt lý thuyết & phương pháp luận**: Nắm vững phương pháp học tập Feynman và nghệ thuật phản biện Socrates; làm chủ kỹ thuật Prompt Engineering đa nhiệm trên mô hình ngôn ngữ lớn thế hệ mới.
2. **Về mặt kiến trúc & xây dựng hệ thống**:
   - Xây dựng thành công nền tảng web Theodore Feynman Stage với kiến trúc phân tầng 4 tầng hiện đại, giao diện Pastel trực quan, thân thiện.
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
Để phát triển Theodore thành một nền tảng EdTech LXP hoàn chỉnh phục vụ toàn trường, các hướng nghiên cứu tiếp theo bao gồm:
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
