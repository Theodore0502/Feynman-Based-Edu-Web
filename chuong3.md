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

### 3.2.4. Đặc tả chi tiết các chức năng chính (kèm Biểu đồ hoạt động phân làn)

Dưới đây là đặc tả chi tiết 8 chức năng chính của hệ thống ELIS, được sắp xếp ưu tiên từ các chức năng đột phá AI và công nghệ giọng nói ấn tượng nhất, mỗi chức năng gồm bảng đặc tả nghiệp vụ và Biểu đồ hoạt động phân làn (Activity Diagram with Swimlanes) tương ứng:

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

![Hình 3.2. Biểu đồ hoạt động phân làn chức năng Giảng đài thực hành Feynman Live 1:1 (UC-CORE-01)](scratch/diagrams/fig_3_2.png)
*Hình 3.2. Biểu đồ hoạt động phân làn chức năng Giảng đài thực hành Feynman Live 1:1 (UC-CORE-01)*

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

![Hình 3.3. Biểu đồ hoạt động phân làn chức năng Giao tiếp giọng nói hai chiều STT & TTS (UC-CORE-02)](scratch/diagrams/fig_3_3.png)
*Hình 3.3. Biểu đồ hoạt động phân làn chức năng Giao tiếp giọng nói hai chiều STT & TTS (UC-CORE-02)*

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

![Hình 3.4. Biểu đồ hoạt động phân làn chức năng Bóc trần Jargon & Lỗ hổng logic thời gian thực (UC-CORE-03)](scratch/diagrams/fig_3_4.png)
*Hình 3.4. Biểu đồ hoạt động phân làn chức năng Bóc trần Jargon & Lỗ hổng logic thời gian thực (UC-CORE-03)*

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

![Hình 3.5. Biểu đồ hoạt động phân làn chức năng Thước đo độ sáng rõ ngôn từ & Gợi ý phép ẩn dụ (UC-CORE-04)](scratch/diagrams/fig_3_5.png)
*Hình 3.5. Biểu đồ hoạt động phân làn chức năng Thước đo độ sáng rõ ngôn từ & Gợi ý phép ẩn dụ (UC-CORE-04)*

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

![Hình 3.6. Biểu đồ hoạt động phân làn chức năng Thẩm định mức độ thấu suốt & Xuất Thẻ Feynman (UC-CORE-05)](scratch/diagrams/fig_3_6.png)
*Hình 3.6. Biểu đồ hoạt động phân làn chức năng Thẩm định mức độ thấu suốt & Xuất Thẻ Feynman (UC-CORE-05)*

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

![Hình 3.7. Biểu đồ hoạt động phân làn chức năng Đấu trường luyện phản xạ Socratic 60 giây (UC-CORE-06)](scratch/diagrams/fig_3_7.png)
*Hình 3.7. Biểu đồ hoạt động phân làn chức năng Đấu trường luyện phản xạ Socratic 60 giây (UC-CORE-06)*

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

![Hình 3.8. Biểu đồ hoạt động phân làn chức năng Bóc tách tài liệu học thuật tự động (UC-CORE-07)](scratch/diagrams/fig_3_8.png)
*Hình 3.8. Biểu đồ hoạt động phân làn chức năng Bóc tách tài liệu học thuật tự động (UC-CORE-07)*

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

![Hình 3.9. Biểu đồ hoạt động phân làn chức năng Khám phá cây chương trình 37 môn học và 555 bài giảng (UC-CORE-08)](scratch/diagrams/fig_3_9.png)
*Hình 3.9. Biểu đồ hoạt động phân làn chức năng Khám phá cây chương trình 37 môn học và 555 bài giảng (UC-CORE-08)*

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

![Hình 3.10. Biểu đồ hoạt động phân làn chức năng Đăng ký, Đăng nhập & Xác thực tài khoản (UC-SUB-01)](scratch/diagrams/fig_3_10.png)
*Hình 3.10. Biểu đồ hoạt động phân làn chức năng Đăng ký, Đăng nhập & Xác thực tài khoản (UC-SUB-01)*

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

![Hình 3.11. Biểu đồ hoạt động phân làn chức năng Bàn chỉ huy tiến độ học tập (UC-SUB-02)](scratch/diagrams/fig_3_11.png)
*Hình 3.11. Biểu đồ hoạt động phân làn chức năng Bàn chỉ huy tiến độ học tập (UC-SUB-02)*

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

![Hình 3.12. Biểu đồ hoạt động phân làn chức năng Kho Thuật Ngữ & Ẩn Dụ cá nhân hóa Vault (UC-SUB-03)](scratch/diagrams/fig_3_12.png)
*Hình 3.12. Biểu đồ hoạt động phân làn chức năng Kho Thuật Ngữ & Ẩn Dụ cá nhân hóa Vault (UC-SUB-03)*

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

![Hình 3.13. Biểu đồ hoạt động phân làn chức năng Động cơ Game hóa (UC-SUB-04)](scratch/diagrams/fig_3_13.png)
*Hình 3.13. Biểu đồ hoạt động phân làn chức năng Động cơ Game hóa (UC-SUB-04)*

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

![Hình 3.14. Biểu đồ hoạt động phân làn chức năng Chia sẻ Thẻ Thấu Suốt công khai (UC-SUB-05)](scratch/diagrams/fig_3_14.png)
*Hình 3.14. Biểu đồ hoạt động phân làn chức năng Chia sẻ Thẻ Thấu Suốt công khai (UC-SUB-05)*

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

![Hình 3.15. Biểu đồ hoạt động phân làn chức năng Kiểm duyệt giáo trình học thuật tải lên (UC-SUB-06)](scratch/diagrams/fig_3_15.png)
*Hình 3.15. Biểu đồ hoạt động phân làn chức năng Kiểm duyệt giáo trình học thuật tải lên (UC-SUB-06)*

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

![Hình 3.16. Biểu đồ hoạt động phân làn chức năng Quản trị chương trình đào tạo 37 môn học (UC-SUB-07)](scratch/diagrams/fig_3_16.png)
*Hình 3.16. Biểu đồ hoạt động phân làn chức năng Quản trị chương trình đào tạo 37 môn học (UC-SUB-07)*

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

![Hình 3.17. Biểu đồ hoạt động phân làn chức năng Cấu hình Rubric & Trung tâm kiểm toán khiếu nại (UC-SUB-08)](scratch/diagrams/fig_3_17.png)
*Hình 3.17. Biểu đồ hoạt động phân làn chức năng Cấu hình Rubric & Trung tâm kiểm toán khiếu nại (UC-SUB-08)*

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

![Hình 3.18. Biểu đồ hoạt động phân làn chức năng Cấu hình tham số AI & Cài đặt hệ thống (UC-SUB-09)](scratch/diagrams/fig_3_18.png)
*Hình 3.18. Biểu đồ hoạt động phân làn chức năng Cấu hình tham số AI & Cài đặt hệ thống (UC-SUB-09)*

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

![Hình 3.19. Biểu đồ hoạt động phân làn chức năng Động cơ dự phòng thông minh bảo toàn danh xưng (UC-SUB-10)](scratch/diagrams/fig_3_19.png)
*Hình 3.19. Biểu đồ hoạt động phân làn chức năng Động cơ dự phòng thông minh bảo toàn danh xưng (UC-SUB-10)*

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

## 3.7. Thiết kế kỹ thuật chi tiết: Biểu đồ lớp tổng quát và Mô hình cơ sở dữ liệu

Nhằm hoàn thiện bức tranh thiết kế kỹ thuật từ tầng tương tác người dùng tới tầng lưu trữ vật lý, phần này trình bày chi tiết Biểu đồ lớp tổng quát (General Class Diagram) và Từ điển dữ liệu (Database Schema Dictionary) của nền tảng ELIS.

### 3.7.1. Biểu đồ lớp tổng quát của hệ thống (General Class Diagram)

Biểu đồ lớp tổng quát (Hình 3.27) mô hình hóa cấu trúc hướng đối tượng của nền tảng ELIS, phân tách tường minh giữa **Tầng thực thể dữ liệu (Domain Entities)** và **Tầng dịch vụ xử lý nghiệp vụ (Service Layer)**:

1. **Tầng thực thể dữ liệu (Domain Entities)**: Đại diện cho các đối tượng nghiệp vụ cốt lõi trong hệ thống:
   - `Profile`: Quản lý danh tính người học, điểm thưởng kinh nghiệm (`totalXp`), chuỗi chuyên cần (`streakCount`) và nhật ký hoạt động.
   - `AcademicSubject` & `AcademicTopic`: Cấu trúc cây tri thức 37 môn học và 555 bài giảng, lưu trữ các khái niệm bắt buộc (`requiredConcepts`) và danh mục biệt ngữ cấm (`commonJargons`).
   - `Persona`: Thực thể nhân vật AI phản biện, lưu trữ mức độ tò mò (`curiosityLevel`), Prompt hệ thống và bộ quy tắc ràng buộc danh xưng nghiêm ngặt (`selfPronoun`, `userPronoun`, `forbiddenPronouns`).
   - `LearningSession` & `SessionMessage`: Quản lý phiên đàm thoại Feynman 1:1, lưu trữ nội dung trao đổi, liên kết file âm thanh STT và theo dõi điểm sáng rõ tức thời.
   - `AgentAnalysisLog`: Nhật ký bóc tách chi tiết từng lượt nói, gồm danh sách thuật ngữ Jargon vi phạm, bước nhảy cóc logic và phép ẩn dụ được ghi nhận.
   - `EvaluationReport`: Báo cáo thẩm định sau phiên học, dùng để sinh Thẻ Thấu Suốt (Feynman Mastery Card) và mã chia sẻ công khai (`shareToken`).
   - `JargonVaultCard`: Thẻ ghi nhớ thuật ngữ cá nhân hóa, phục vụ thuật toán ôn tập ngắt quãng (Spaced Repetition).
   - `PersonaDrillQuestion`: Ngân hàng 400 câu hỏi phản xạ nhanh 60 giây có bẫy từ cấm và ẩn dụ bắt buộc.

2. **Tầng dịch vụ & xử lý nghiệp vụ (Service Layer)**: Hiện thực hóa các logic nghiệp vụ thông minh:
   - `UnifiedTurnController`: Bộ điều phối trung tâm tiếp nhận yêu cầu từ người học, gọi động cơ LLM 1-lệnh, cập nhật trạng thái phiên học và kích hoạt âm thanh TTS.
   - `SocraticAgentService`: Động cơ hội thoại Socrates sinh phản hồi theo đúng lăng kính nhân vật và hậu kiểm duyệt bảo toàn danh xưng.
   - `JargonDetectionEngine`: Động cơ quét và đối soát từ vựng cấm kỵ theo ngữ cảnh bài học.
   - `ClarityScorer`: Thuật toán tổng hợp điểm sáng rõ ngôn từ đa trọng số ($C$) và phát hiện lỗ hổng logic.
   - `WebSpeechService`: Điều khiển nhận dạng giọng nói STT với thuật toán Base-text offset và giải phóng micro tức thì bằng lệnh `abort()`.
   - `QuickDrillService`: Quản lý kho câu hỏi phản xạ, chấm điểm tức thì và đồng bộ bộ đệm bền vững.

![Hình 3.27. Biểu đồ lớp tổng quát hệ thống ELIS (General Class Diagram)](scratch/diagrams/fig_3_27.png)
*Hình 3.27. Biểu đồ lớp tổng quát của hệ thống ELIS (General Class Diagram)*

---

### 3.7.2. Sơ đồ cơ sở dữ liệu quan hệ (Relational Database Schema - ERD)

Sơ đồ cơ sở dữ liệu quan hệ (Hình 3.28) mô hình hóa cấu trúc lưu trữ vật lý của hệ thống trên hệ quản trị PostgreSQL (Supabase) theo ký pháp chân quạ (Crow's Foot Notation). Sơ đồ thể hiện trực quan các ràng buộc khóa chính (PK), khóa ngoại (FK), khóa duy nhất (UK) và bản số quan hệ (Cardinality) giữa các bảng:

1. **Phân hệ Người dùng & Quản trị**: Bảng `profiles` đóng vai trò trung tâm liên kết 1-n với các phiên học (`learning_sessions`), kho thuật ngữ (`jargon_vault_cards`), thông báo (`notifications`) và nhật ký kiểm toán (`audit_logs`). Cấu hình giọng nói cá nhân hóa được chuẩn hóa thành quan hệ 1-1 với `user_ai_configs`.
2. **Phân hệ Cây tri thức học thuật**: Cấu trúc phân tầng gồm `academic_domains` (1-n) $\rightarrow$ `academic_subjects` (1-n) $\rightarrow$ `academic_topics`. Mỗi bài học định nghĩa tri thức chuẩn gồm các khái niệm cốt lõi (`required_concepts`) và biệt ngữ bẫy (`common_jargons`) để cung cấp bối cảnh cho các phiên học.
3. **Phân hệ Nhân vật AI phản biện**: Bảng `personas` định hình 4 nhân vật với Prompt hệ thống và ràng buộc danh xưng nghiêm ngặt, liên kết với các phiên học và ngân hàng 400 câu hỏi phản xạ `persona_drill_questions`.
4. **Phân hệ Phiên học Feynman & Phân tích đa chiều**: Mỗi phiên học `learning_sessions` lưu trữ dòng hội thoại trong `session_messages` (1-n). Mỗi tin nhắn của người học được gắn kèm một bản ghi bóc tách 1:1 trong `agent_analysis_logs` (lưu trữ Jargon vi phạm, bước nhảy logic, ẩn dụ). Khi hoàn thành phiên học, hệ thống tạo bản ghi thẩm định duy nhất trong `evaluation_reports` (1-1) để kết xuất Thẻ Thấu Suốt.

![Hình 3.28. Sơ đồ cơ sở dữ liệu quan hệ hệ thống ELIS (Physical Relational Database Schema)](scratch/diagrams/fig_3_28.png)
*Hình 3.28. Sơ đồ cơ sở dữ liệu quan hệ của hệ thống ELIS (Physical Relational Database Schema)*

---

### 3.7.3. Đặc tả chi tiết các bảng cơ sở dữ liệu quan hệ (Database Schema Dictionary)

Hệ thống sử dụng cơ sở dữ liệu quan hệ PostgreSQL trên nền tảng Supabase, được thiết kế chuẩn hóa bậc 3 (3NF) nhằm đảm bảo toàn vẹn dữ liệu, tối ưu hóa tốc độ truy vấn và hỗ trợ bảo mật hàng (Row-Level Security - RLS). Dưới đây là đặc tả chi tiết 10 bảng dữ liệu cốt lõi của hệ thống:

#### 1. Bảng `profiles` (Hồ sơ người học & Game hóa tiến trình)
Lưu trữ thông tin người dùng được liên kết với bảng xác thực `auth.users` của Supabase Auth, tích hợp các chỉ số game hóa (Gamification).

*Bảng 3.29. Cấu trúc bảng profiles*

| Tên cột | Kiểu dữ liệu | Ràng buộc | Diễn giải ý nghĩa |
| :--- | :--- | :---: | :--- |
| `id` | UUID | PK, FK | Khóa chính, tham chiếu tới `auth.users.id` |
| `email` | VARCHAR(255) | UNIQUE, NOT NULL | Địa chỉ thư điện tử đăng nhập của người học |
| `full_name` | VARCHAR(100) | NULL | Họ và tên hiển thị của người học |
| `avatar_url` | TEXT | NULL | Đường dẫn ảnh đại diện cá nhân |
| `primary_domain_id` | UUID | FK, NULL | Tham chiếu ngành học chính trong `academic_domains` |
| `streak_count` | INTEGER | NOT NULL, DEFAULT 0 | Số ngày học tập liên tục không ngắt quãng |
| `total_xp` | INTEGER | NOT NULL, DEFAULT 0 | Tổng điểm kinh nghiệm tích lũy từ các phiên học |
| `last_active_at` | TIMESTAMPTZ | NOT NULL, DEFAULT now() | Thời điểm hoạt động gần nhất để tính chuỗi Streak |
| `created_at` | TIMESTAMPTZ | NOT NULL, DEFAULT now() | Thời điểm khởi tạo tài khoản |

#### 2. Bảng `personas` (Nhân vật AI phản biện & Ràng buộc danh xưng)
Lưu trữ định nghĩa các Persona AI, lăng kính nhận thức, mức độ tò mò và các quy tắc xưng hô bất biến.

*Bảng 3.30. Cấu trúc bảng personas*

| Tên cột | Kiểu dữ liệu | Ràng buộc | Diễn giải ý nghĩa |
| :--- | :--- | :---: | :--- |
| `id` | UUID | PK, DEFAULT gen_random_uuid() | Khóa chính định danh duy nhất nhân vật |
| `slug` | VARCHAR(50) | UNIQUE, NOT NULL | Mã định danh dạng URL (`child_10yo`, `non_tech`, ...) |
| `name` | VARCHAR(100) | NOT NULL | Tên hiển thị đầy đủ (Bé Bắp, Chị Mai, Bác Năm, Thầy Tuấn) |
| `role_badge` | VARCHAR(100) | NOT NULL | Nhãn đại diện vai trò (Học sinh lớp 4, Nhân viên văn phòng, ...) |
| `avatar_url` | TEXT | NULL | Đường dẫn ảnh đại diện hoạt hình của Persona |
| `system_prompt` | TEXT | NOT NULL | Chỉ thị hệ thống định hình tính cách và cách phản biện |
| `curiosity_level` | INTEGER | NOT NULL, DEFAULT 80 | Mức độ tò mò và tần suất vặn vẹo (thang 0 - 100) |
| `self_pronoun` | VARCHAR(20) | NOT NULL, DEFAULT 'mình' | Đại từ nhân vật tự xưng (con, mình, bác, tôi) |
| `user_pronoun` | VARCHAR(20) | NOT NULL, DEFAULT 'bạn' | Đại từ nhân vật gọi người học (chú, bạn, cháu, bạn) |
| `forbidden_pronouns` | JSONB | NOT NULL, DEFAULT '[]' | Danh sách đại từ tuyệt đối cấm sử dụng |
| `pronoun_rule` | TEXT | NULL | Quy tắc chỉ dẫn xưng hô bổ sung cho LLM |
| `is_system_default` | BOOLEAN | NOT NULL, DEFAULT false | Cờ xác định Persona mặc định của hệ thống |
| `created_at` | TIMESTAMPTZ | NOT NULL, DEFAULT now() | Thời điểm tạo nhân vật |

#### 3. Bảng `academic_topics` (Cây bài học & Khái niệm tri thức CNTT)
Lưu trữ 555 bài học thuộc 37 học phần chuyên ngành Công nghệ Thông tin, chứa tri thức chuẩn hóa phục vụ đối soát.

*Bảng 3.31. Cấu trúc bảng academic_topics*

| Tên cột | Kiểu dữ liệu | Ràng buộc | Diễn giải ý nghĩa |
| :--- | :--- | :---: | :--- |
| `id` | UUID | PK, DEFAULT gen_random_uuid() | Khóa chính định danh bài học |
| `domain_id` | UUID | FK, NOT NULL | Tham chiếu khối ngành trong `academic_domains` |
| `subject_id` | UUID | FK, NULL | Tham chiếu học phần môn học trong `academic_subjects` |
| `title` | VARCHAR(255) | NOT NULL | Tiêu đề bài giảng (ví dụ: "Bắt tay 3 bước TCP") |
| `slug` | VARCHAR(255) | UNIQUE, NOT NULL | Chuỗi định danh thân thiện URL |
| `summary` | TEXT | NOT NULL | Tóm tắt lý thuyết ngắn gọn của khái niệm cốt lõi |
| `required_concepts` | JSONB | NOT NULL, DEFAULT '[]' | Danh sách mắt xích khái niệm bắt buộc phải giải thích |
| `common_jargons` | JSONB | NOT NULL, DEFAULT '[]' | Danh sách thuật ngữ kỹ thuật cấm buột miệng nói vẹt |
| `difficulty_level` | INTEGER | NOT NULL, DEFAULT 3 | Mức độ khó của bài học (thang điểm 1 - 5) |
| `order_index` | INTEGER | NOT NULL, DEFAULT 1 | Thứ tự sắp xếp hiển thị trong lộ trình môn học |
| `created_at` | TIMESTAMPTZ | NOT NULL, DEFAULT now() | Thời điểm tạo bài học |

#### 4. Bảng `learning_sessions` (Phiên giảng giải Feynman)
Quản lý vòng đời của một phiên học thực hành giữa người học và một Persona AI cụ thể.

*Bảng 3.32. Cấu trúc bảng learning_sessions*

| Tên cột | Kiểu dữ liệu | Ràng buộc | Diễn giải ý nghĩa |
| :--- | :--- | :---: | :--- |
| `id` | UUID | PK, DEFAULT gen_random_uuid() | Khóa chính định danh phiên học |
| `user_id` | UUID | FK, NOT NULL | Tham chiếu người học trong `profiles.id` |
| `topic_id` | UUID | FK, NULL | Tham chiếu bài học trong `academic_topics.id` |
| `persona_id` | UUID | FK, NOT NULL | Tham chiếu Persona đối thoại trong `personas.id` |
| `custom_topic_title`| VARCHAR(255) | NULL | Tiêu đề tùy chỉnh nếu người học tự nhập chủ đề tự do |
| `difficulty` | VARCHAR(20) | NOT NULL, DEFAULT 'MEDIUM' | Cấp độ thử thách (EASY, MEDIUM, HARD) |
| `status` | VARCHAR(20) | NOT NULL, DEFAULT 'ACTIVE' | Trạng thái phiên (`ACTIVE`, `COMPLETED`, `ABANDONED`) |
| `current_clarity` | INTEGER | NOT NULL, DEFAULT 0 | Điểm sáng rõ ngôn từ tức thời của phiên học |
| `turn_count` | INTEGER | NOT NULL, DEFAULT 0 | Tổng số lượt thoại đã trao đổi |
| `duration_seconds` | INTEGER | NOT NULL, DEFAULT 0 | Tổng thời lượng thực hành tính bằng giây |
| `started_at` | TIMESTAMPTZ | NOT NULL, DEFAULT now() | Thời điểm bắt đầu phiên học |
| `completed_at` | TIMESTAMPTZ | NULL | Thời điểm hoàn thành phiên học |

#### 5. Bảng `session_messages` (Lượt thoại & Lời giảng)
Lưu trữ toàn bộ nội dung đối thoại theo dòng thời gian trong phiên giảng giải, hỗ trợ liên kết tệp ghi âm giọng nói.

*Bảng 3.33. Cấu trúc bảng session_messages*

| Tên cột | Kiểu dữ liệu | Ràng buộc | Diễn giải ý nghĩa |
| :--- | :--- | :---: | :--- |
| `id` | UUID | PK, DEFAULT gen_random_uuid() | Khóa chính định danh tin nhắn |
| `session_id` | UUID | FK, NOT NULL | Tham chiếu phiên học trong `learning_sessions.id` |
| `role` | VARCHAR(20) | NOT NULL | Vai trò phát ngôn (`user`, `assistant`, `system`) |
| `content` | TEXT | NOT NULL | Nội dung văn bản của lời giảng hoặc câu phản biện AI |
| `audio_storage_url` | TEXT | NULL | Đường dẫn file âm thanh lưu trữ trên Supabase Storage |
| `created_at` | TIMESTAMPTZ | NOT NULL, DEFAULT now() | Thời điểm phát ngôn tin nhắn |

#### 6. Bảng `agent_analysis_logs` (Nhật ký bóc tách Jargon & Lỗ hổng logic)
Ghi nhận kết quả phân tích thời gian thực từ giải pháp Unified Turn Call cho mỗi lượt phát biểu của người học.

*Bảng 3.34. Cấu trúc bảng agent_analysis_logs*

| Tên cột | Kiểu dữ liệu | Ràng buộc | Diễn giải ý nghĩa |
| :--- | :--- | :---: | :--- |
| `id` | UUID | PK, DEFAULT gen_random_uuid() | Khóa chính định danh bản ghi phân tích |
| `message_id` | UUID | FK, UNIQUE, NOT NULL | Tham chiếu duy nhất 1:1 tới `session_messages.id` |
| `jargons_detected` | JSONB | NOT NULL, DEFAULT '[]' | Danh sách các thuật ngữ kỹ thuật chưa giải thích kịp |
| `logic_gap_found` | TEXT | NULL | Mô tả chi tiết bước nhảy cóc suy luận bị phát hiện |
| `detected_analogy` | TEXT | NULL | Phép so sánh ẩn dụ đời thường được ghi nhận trong lượt nói |
| `turn_clarity_score`| INTEGER | NOT NULL, DEFAULT 0 | Điểm sáng rõ ngôn từ đạt được trong lượt nói này |
| `concepts_covered` | JSONB | NOT NULL, DEFAULT '[]' | Danh sách khái niệm cốt lõi đã được bao phủ |
| `created_at` | TIMESTAMPTZ | NOT NULL, DEFAULT now() | Thời điểm hoàn tất phân tích |

#### 7. Bảng `evaluation_reports` (Báo cáo Thẩm định & Thẻ Feynman Mastery Card)
Lưu trữ kết quả đánh giá tổng kết toàn diện khi phiên giảng giải kết thúc, phục vụ xuất Thẻ Thấu Suốt và chia sẻ xã hội.

*Bảng 3.35. Cấu trúc bảng evaluation_reports*

| Tên cột | Kiểu dữ liệu | Ràng buộc | Diễn giải ý nghĩa |
| :--- | :--- | :---: | :--- |
| `id` | UUID | PK, DEFAULT gen_random_uuid() | Khóa chính định danh báo cáo |
| `session_id` | UUID | FK, UNIQUE, NOT NULL | Tham chiếu duy nhất 1:1 tới `learning_sessions.id` |
| `clarity_score` | INTEGER | NOT NULL | Điểm sáng rõ ngôn từ tổng kết toàn phiên ($C$) |
| `logic_completeness`| INTEGER | NOT NULL | Điểm độ hoàn thiện và liên tục của lập luận |
| `accuracy_score` | INTEGER | NOT NULL, DEFAULT 80 | Điểm độ chuẩn xác kiến thức kỹ thuật so với giáo trình |
| `best_analogy` | TEXT | NULL | Phép ẩn dụ sáng tạo xuất sắc nhất được vinh danh |
| `knowledge_gaps` | JSONB | NOT NULL, DEFAULT '[]' | Danh sách các mắt xích kiến thức bị hổng cần bổ trợ |
| `summary_feedback` | TEXT | NOT NULL | Nhận xét tổng kết và lộ trình cải thiện cá nhân hóa |
| `share_token` | VARCHAR(64) | UNIQUE, NOT NULL | Mã băm bảo mật ngẫu nhiên để chia sẻ công khai thẻ |
| `created_at` | TIMESTAMPTZ | NOT NULL, DEFAULT now() | Thời điểm tạo báo cáo thẩm định |

#### 8. Bảng `jargon_vault_cards` (Kho thuật ngữ & Flashcard SRS)
Lưu trữ các thuật ngữ người học đã chinh phục kèm phép ẩn dụ cá nhân, tích hợp lịch ôn tập lặp lại ngắt quãng (SM-2).

*Bảng 3.36. Cấu trúc bảng jargon_vault_cards*

| Tên cột | Kiểu dữ liệu | Ràng buộc | Diễn giải ý nghĩa |
| :--- | :--- | :---: | :--- |
| `id` | UUID | PK, DEFAULT gen_random_uuid() | Khóa chính thẻ thuật ngữ |
| `user_id` | UUID | FK, NOT NULL | Tham chiếu người học trong `profiles.id` |
| `topic_id` | UUID | FK, NULL | Tham chiếu chủ đề bài học trong `academic_topics.id` |
| `jargon_term` | VARCHAR(100) | NOT NULL | Từ khóa chuyên ngành (ví dụ: "B-Tree Index") |
| `plain_explanation`| TEXT | NOT NULL | Lời giải thích bình dân của chính người học |
| `analogy_used` | TEXT | NULL | Phép ẩn dụ đời thường đã vận dụng thành công |
| `mastery_level` | INTEGER | NOT NULL, DEFAULT 1 | Cấp độ thấu suốt thuật ngữ (Level 1 đến Level 5) |
| `next_review_at` | TIMESTAMPTZ | NOT NULL, DEFAULT now() | Thời điểm ôn tập tiếp theo theo thuật toán SM-2 |
| `created_at` | TIMESTAMPTZ | NOT NULL, DEFAULT now() | Thời điểm đưa thuật ngữ vào kho Vault |

#### 9. Bảng `persona_drill_questions` (Ngân hàng 400 câu hỏi phản xạ 60 giây)
Kho dữ liệu chuẩn hóa phục vụ phân hệ Quick Drill Studio, phân bổ đồng đều 100 câu hỏi cho 4 Persona AI.

*Bảng 3.37. Cấu trúc bảng persona_drill_questions*

| Tên cột | Kiểu dữ liệu | Ràng buộc | Diễn giải ý nghĩa |
| :--- | :--- | :---: | :--- |
| `id` | TEXT | PK | Khóa chính dạng chuỗi (`child_10yo_001`, `investor_001`) |
| `persona_id` | TEXT | NOT NULL | Mã định danh Persona (`child_10yo`, `investor`, ...) |
| `persona_name` | TEXT | NOT NULL | Tên nhân vật (Bé Bắp, Chị Mai, Bác Năm, Thầy Tuấn) |
| `topic` | TEXT | NOT NULL | Tên chủ đề khái niệm khoa học công nghệ |
| `question` | TEXT | NOT NULL | Câu hỏi phản xạ đầy thách thức theo giọng điệu nhân vật |
| `criteria` | JSONB | NOT NULL | Tiêu chí Rubrics gồm ẩn dụ gợi ý và bẫy từ cấm kỵ |
| `difficulty` | TEXT | NOT NULL, DEFAULT 'MEDIUM' | Độ khó của câu hỏi (`EASY`, `MEDIUM`, `HARD`) |
| `time_limit_seconds`| INTEGER | NOT NULL, DEFAULT 60 | Thời gian giới hạn đếm ngược (45s, 60s, 90s) |
| `created_at` | TIMESTAMPTZ | NOT NULL, DEFAULT now() | Thời điểm khởi tạo câu hỏi |
| `updated_at` | TIMESTAMPTZ | NOT NULL, DEFAULT now() | Thời điểm cập nhật câu hỏi gần nhất |

#### 10. Bảng `audit_logs` (Nhật ký kiểm toán & Giám sát chi phí LLM)
Ghi nhận toàn diện nhật ký hoạt động hệ thống, phục vụ công tác thanh tra, bảo mật và thống kê chi phí API.

*Bảng 3.38. Cấu trúc bảng audit_logs*

| Tên cột | Kiểu dữ liệu | Ràng buộc | Diễn giải ý nghĩa |
| :--- | :--- | :---: | :--- |
| `id` | UUID | PK, DEFAULT gen_random_uuid() | Khóa chính định danh bản ghi kiểm toán |
| `user_id` | TEXT | NULL | Mã người dùng thao tác (hoặc `anonymous`) |
| `user_email` | TEXT | NULL | Email người dùng phục vụ truy vết nhanh |
| `user_role` | VARCHAR(50) | NOT NULL, DEFAULT 'student' | Vai trò người dùng (`student`, `admin`, `system`) |
| `action` | TEXT | NOT NULL | Hành động thực hiện (`GENERATE_REPLY`, `UPDATE_TOPIC`, ...) |
| `category` | VARCHAR(50) | NOT NULL, DEFAULT 'CORE' | Phân loại hành động (`AI_ENGINE`, `DATABASE`, `SECURITY`) |
| `details` | JSONB | NOT NULL, DEFAULT '{}' | Thông tin chi tiết: số token tiêu thụ, tham số gửi nhận |
| `status` | VARCHAR(20) | NOT NULL, DEFAULT 'SUCCESS' | Trạng thái thực thi (`SUCCESS`, `ERROR`, `WARNING`) |
| `ip_address` | VARCHAR(50) | NULL | Địa chỉ IP máy khách truy cập |
| `created_at_gmt7` | VARCHAR(50) | NOT NULL, DEFAULT '' | Thời gian ghi nhận được định dạng múi giờ Việt Nam |
| `created_at` | TIMESTAMPTZ | NOT NULL, DEFAULT now() | Thời điểm chuẩn UTC lưu trữ trong cơ sở dữ liệu |

---

## 3.8. Kết luận chương 3

Chương 3 đã trình bày chi tiết toàn bộ quy trình thiết kế, triển khai và đánh giá thực nghiệm nền tảng ELIS. Hệ thống đã vượt qua các bài kiểm thử nghiêm ngặt về độ chính xác phân loại Jargon (**94.5%**), tính nhất quán danh xưng Persona (**100%**) và tối ưu hóa độ trễ phản hồi (**giảm 62% thời gian chờ**). Toàn bộ 37 môn học CNTT và 555 bài giảng đã được nạp thành công và vận hành trơn tru trên môi trường thực tế.

---