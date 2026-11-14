# CHƯƠNG 2: CƠ SỞ LÝ THUYẾT VÀ GIẢI PHÁP KỸ THUẬT

Chương này trình bày các cơ sở khoa học giáo dục, nguyên lý vận hành của các mô hình ngôn ngữ lớn, kiến trúc tác nhân đa vai và các giải pháp kỹ thuật cốt lõi được xây dựng trong nền tảng ELIS.

## 2.1. Phương pháp học tập Feynman và Đối thoại Socrates

### 2.1.1. Bốn bước của Kỹ thuật Feynman
Kỹ thuật Feynman được phát triển dựa trên thói quen tự học của nhà vật lý Richard Feynman. Bản chất của kỹ thuật này gồm 4 giai đoạn tuần hoàn (Hình 2.1):
1. **Bước 1 (Chọn khái niệm)**: Xác định chính xác chủ đề kiến thức cần làm chủ (ví dụ: *Cơ chế cấp phát bộ nhớ Stack và Heap trong C/C++*).
2. **Bước 2 (Dạy lại cho một người chưa biết gì)**: Giảng giải lại khái niệm đó bằng ngôn ngữ đơn giản, mộc mạc nhất có thể, sử dụng giấy trắng hoặc lời nói trực tiếp như đang dạy cho một đứa trẻ 10 tuổi.
3. **Bước 3 (Xác định lỗ hổng kiến thức)**: Khi bị vặn vẹo hoặc khi nhận thấy mình phải dùng một thuật ngữ phức tạp để giải thích vòng vo, người học ngay lập tức nhận ra "điểm nghẽn" (bottleneck) trong tư duy của mình.
4. **Bước 4 (Đơn giản hóa và Dùng phép ẩn dụ)**: Mở lại tài liệu gốc để nghiên cứu lại điểm nghẽn đó, sau đó sáng tạo ra một phép ẩn dụ đời thường (ví dụ: *Bộ nhớ Stack giống như một chồng đĩa thức ăn, đĩa nào để sau cùng sẽ được lấy ra trước*).

![Hình 2.1: Quy trình 4 bước của kỹ thuật học tập Feynman cổ điển](scratch/diagrams/fig_2_1.png)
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

![Hình 2.3: Lăng kính thế giới quan của các Persona AI cốt lõi](scratch/diagrams/fig_2_3.png)
*Hình 2.3. Lăng kính thế giới quan của các Persona AI cốt lõi*

---

## 2.4. Động cơ phân tích văn bản thời gian thực (Real-time Analytical Engine)

Song song với việc sinh câu hỏi đối thoại, hệ thống chạy một động cơ phân tích ngầm để lượng hóa chất lượng bài giảng của người học (Hình 2.2).

![Hình 2.2: Kiến trúc 2 tầng (2-Layer Pipeline) kết hợp phân tích ngầm và đối thoại Socratic](scratch/diagrams/fig_2_2.png)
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