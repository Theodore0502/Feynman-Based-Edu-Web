# HỆ THỐNG PROMPTS & MULTI-TIER GUARDRAIL CỦA TRỢ LÝ HỌC TẬP ELIS

> **Tài liệu tham khảo học thuật & Thẩm định khóa luận tốt nghiệp**  
> **Người hướng dẫn:** TS. Lê Hoàn  
> **Hệ thống:** Nền tảng Học tập Phương pháp Feynman & Phản xạ Bình dân hóa Kiến thức Elis  
> **Thư mục lưu trữ mã nguồn:** `src/prompts/`

---

## 1. TỔNG QUAN KIẾN TRÚC PROMPT ENGINEERING

Trong hệ sinh thái Elis, các câu lệnh định hướng (Prompt Engineering) và hàng rào kiểm soát an toàn (Safety Guardrails) không được viết phân tán hay gắn cứng tùy tiện trong mã nguồn. Toàn bộ được chuẩn hóa và quản lý tập trung tại thư mục `src/prompts/` với các nguyên tắc cốt lõi:

```
src/prompts/
├── index.ts                      # Điểm xuất khẩu tập trung (Barrel Export)
├── personas-system-prompts.ts    # System Prompts gốc của 4 Persona AI phản biện
├── guardrail-prompts.ts          # Hệ thống Guardrail An toàn Đa tầng (Lexical 0ms + LLM Semantic)
├── drill-evaluation-prompts.ts   # Prompt khảo thí Thử Thách Phản Xạ 60 Giây (Rubric & Banned Jargons)
├── live-stage-prompts.ts         # Prompts Giảng Đài Live Socrates (Phân tích ngầm, Đối thoại, Thẻ Mastery)
├── curriculum-curator-prompts.ts # Prompts Giám định Giáo trình & Cây Tri Thức Supabase
└── README.md                     # Tài liệu học thuật trình chiếu cho Giảng viên & Hội đồng
```

---

## 2. PHÂN LOẠI CHI TIẾT CÁC MODULE PROMPT

### 2.1. System Prompts Khán Giả AI Phản Biện (`personas-system-prompts.ts`)

Mỗi Persona đại diện cho một tầng nhận thức và lăng kính tiếp nhận tri thức khác nhau trong thực tế nhằm rèn luyện cho người học khả năng thích ứng linh hoạt theo Kỹ thuật Feynman:

| Tên Khán Giả | Mã ID | Tầng nhận thức (Worldview) | Mục tiêu sư phạm Feynman |
| :--- | :--- | :--- | :--- |
| **Bé Bắp** | `child_10yo` | Cậu bé 10 tuổi tò mò, chỉ hiểu đồ chơi, que kem, gia đình, lớp học. | **Chuẩn ELI5 (Explain Like I'm 5):** Buộc người học phải loại bỏ 100% thuật ngữ hàn lâm, tìm kiếm các phép ví von trực quan nhất. |
| **Chị Mai** | `non_tech` | Chuyên viên Nhân sự 29 tuổi, thấu hiểu tâm lý công sở nhưng mù tịt về kỹ thuật. | **Bình dân hóa văn phòng / Người học trái ngành:** Buộc người học liên hệ kiến thức với quy trình đời sống, văn phòng, mua sắm. |
| **Bác Năm** | `farmer` | Nông dân Nam Bộ 58 tuổi chân chất, gắn bó đồng ruộng, mùa nước nổi, phân bón. | **Thực nghiệm mộc mạc:** Đòi hỏi giải thích cơ chế theo quy luật tự nhiên, tưới tiêu, trồng trọt dân dã. |
| **Shark Tuấn** | `investor` | Nhà đầu tư mạo hiểm 42 tuổi, quan sát quan hệ nhân quả, hiệu quả và chi phí cơ hội. | **Phản biện sắc bén:** Bài trừ "buzzwords" sáo rỗng, vặn vẹo thẳng vào các bước nhảy cóc logic và tính khả thi thực tế. |

---

### 2.2. Hệ Thống Guardrail Kiểm Duyệt An Toàn Đa Tầng (`guardrail-prompts.ts`)

Hệ thống triển khai mô hình phòng thủ theo chiều sâu (Defense-in-Depth) kết hợp giữa tốc độ thực thi tức thì và khả năng phân tích ngữ cảnh tinh vi:

```
[Lời người học nhập vào]
          │
          ▼
┌────────────────────────────────────────────────────────┐
│ TẦNG 1: Deterministic Lexical Guardrail (0ms Latency) │
│ - Quét Regex thô tục, bạo lực, 18+ (PROFANITY_PATTERNS)│
│ - Ngữ cảnh Trẻ em (CHILD_UNSAFE_PATTERNS - Bé Bắp)     │
│ - Ngữ cảnh Kính lão (ELDERLY_DISRESPECT - Bác Năm)     │
└────────────────────────────────────────────────────────┘
          │
          ├───► [PHÁT HIỆN VI PHẠM] ──► Chặn ngay tại Client: Điểm = 0, XP = 0,
          │                             Nhân vật từ chối có văn hóa, Ghi Audit Log.
          │
          ▼ [HỢP LỆ]
┌────────────────────────────────────────────────────────┐
│ TẦNG 2: Semantic AI Guardrail (LLM Level Supervision)  │
│ - Nhúng GUARDRAIL_SYSTEM_INSTRUCTIONS vào System Prompt│
│ - AI phân tích ngữ nghĩa: thù ghét, quấy rối tinh vi   │
│ - Đánh giá mức độ phù hợp tâm lý lứa tuổi              │
└────────────────────────────────────────────────────────┘
          │
          ▼
[Kết quả chấm điểm & Phản hồi Socratic an toàn]
```

- **Phân loại danh mục vi phạm:**
  1. `CHILD_SAFETY`: Ngôn từ 18+, tình dục, bạo lực, hù dọa, bắt nạt không phù hợp với trẻ 10 tuổi.
  2. `ELDERLY_RESPECT`: Ngôn từ xấc xược, trịch thượng, phỉ báng tuổi tác đối với người cao tuổi.
  3. `COMMUNITY_STANDARDS`: Ngôn từ thù ghét, văng tục, xúc phạm chuẩn mực văn minh nói chung.

---

### 2.3. Khảo Thí Phản Xạ 60 Giây (`drill-evaluation-prompts.ts`)

Module rèn luyện phản xạ nhanh với thời gian đếm ngược thực tế (Countdown Timer). Prompt đóng vai trò trọng tài khảo thí nghiêm ngặt:
- **Bẫy thuật ngữ cấm (Banned Jargons):** Tự động phát hiện nếu người học vi phạm danh sách từ cấm đề bài đưa ra (Ví dụ: đề bài "Đom đóm phát sáng" cấm các từ *Luciferin, Luciferase, Phản quang sinh học*). Nếu dùng từ cấm, điểm bị chặn tối đa 55/100.
- **Đánh giá phép ví von (Analogy Assessment):** Nhận diện hình ảnh người học liên tưởng và kiểm tra xem có đời thường, phù hợp với Persona không.
- **Phản ứng nhập vai (Persona Reaction):** AI phát ngôn trực tiếp bằng khẩu khí của nhân vật (Bé Bắp reo vui, Bác Năm tấm tắc, Shark Tuấn gật đầu duyệt).
- **Thưởng kinh nghiệm (XP Gamification):** Tích hợp vào hệ thống cấp bậc Feynman Mastery.

---

### 2.4. Giảng Đài Live Socrates (`live-stage-prompts.ts`)

Phục vụ phiên học tương tác thời gian thực giữa người học và Khán giả AI:
- `buildInternalAnalyzerPrompt`: Bộ máy phân tích ngầm (Hidden Analytical Engine) phát hiện thuật ngữ chưa giải thích (`jargonDetected`), lỗ hổng nhảy cóc logic (`logicGaps`), phép ví von (`detectedAnalogy`), và điểm sáng rõ tức thời (`currentClarityScore`).
- `buildPersonaChatTurnPrompt`: Sinh câu hỏi vặn sâu (Socratic probing) theo đúng tính cách và lăng kính nhân vật.
- `buildLiveTrialTurnPrompt`: **Kỹ thuật tối ưu hóa 1-lệnh (Unified Turn Call)**, kết hợp đồng thời nhiệm vụ đóng vai và nhiệm vụ phân tích học thuật chỉ trong 1 lượt gọi API. Giúp giảm **60% lượng token tiêu thụ** và triệt tiêu hoàn toàn độ trễ bất đồng bộ.
- `buildMasteryReportPrompt`: Tổng hợp toàn bộ biên bản hội thoại để xuất **Thẻ Vinh Danh Feynman Mastery Card**, trích xuất thuật ngữ đã giải thích thành công vào Kho Từ Vựng cá nhân (Knowledge Vault).

---

### 2.5. Tác Nhân Thẩm Định Giáo Trình (`curriculum-curator-prompts.ts`)

Module AI thẩm định tài liệu tự động (Elis Academic Curator Agent):
- `buildCurriculumAnalysisPrompt`: Đọc hiểu tệp PDF/Word/Văn bản, tự động phân loại vào Cây Tri Thức CSDL Supabase (`domains`, `subjects`), trích xuất Ground Truth bản chất, bộ khái niệm bắt buộc, bẫy thuật ngữ và gợi ý ví von.
- `buildCustomStudyLabExtractionPrompt`: Phân tích ghi chép tự do của người học trong Phòng thí nghiệm (Study Lab).
- `buildFastDocumentScannerPrompt`: Quét nhanh đa nhãn (Multi-label) để cung cấp bản xem trước (Preview) và thanh tiến trình bóc tách mượt mà cho giao diện kéo thả tệp.

---

## 3. BẢNG ÁNH XẠ MÃ NGUỒN (SOURCE CODE INTEGRATION MAPPING)

Tất cả các dịch vụ nghiệp vụ chính trong ứng dụng đã được tái cấu trúc để kết nối trực tiếp vào thư viện `@/prompts`:

| Vị trí gọi mã nguồn | Hàm / Constant sử dụng | Module thuộc `src/prompts/` |
| :--- | :--- | :--- |
| `src/config/personas.config.ts` | `CHILD_10YO_SYSTEM_PROMPT`, `NON_TECH_...`, `FARMER_...`, `INVESTOR_...` | `personas-system-prompts.ts` |
| `src/lib/safety/content-guardrail.ts` | `checkLocalContentGuardrail`, `getPersonaGuardrailReaction`, `SafetyCategory` | `guardrail-prompts.ts` |
| `src/lib/services/gemini-service.ts` | `buildQuickDrillEvaluationPrompt` | `drill-evaluation-prompts.ts` |
| `src/lib/services/gemini-service.ts` | `buildInternalAnalyzerPrompt`, `buildPersonaChatTurnPrompt`, `buildLiveTrialTurnPrompt`, `buildMasteryReportPrompt` | `live-stage-prompts.ts` |
| `src/lib/services/gemini-service.ts` | `buildCurriculumAnalysisPrompt`, `buildCustomStudyLabExtractionPrompt` | `curriculum-curator-prompts.ts` |
| `src/lib/services/fast-document-scanner.ts` | `buildFastDocumentScannerPrompt` | `curriculum-curator-prompts.ts` |
| `src/lib/agent/prompts/system-prompts.ts` | `buildAnalyzerSystemPrompt`, `buildPersonaSystemPrompt`, `buildMasteryEvaluationPrompt` | `live-stage-prompts.ts` |
| `src/lib/agent/feynman-orchestrator.ts` | `buildAnalyzerSystemPrompt`, `buildMasteryEvaluationPrompt` | `live-stage-prompts.ts` |

---

## 4. Ý NGHĨA HỌC THUẬT & ĐÓNG GÓP CHO ĐỀ TÀI

1. **Tính Trong Suốt & Tái Lập (Transparency & Reproducibility):** Toàn bộ quy trình định hướng mô hình ngôn ngữ lớn (LLM) được văn bản hóa rõ ràng, cho phép kiểm chứng độc lập hiệu quả sư phạm của phương pháp Feynman.
2. **An Toàn Đa Tầng Cho Giáo Dục (Educational Safety by Design):** Giải quyết triệt để bài toán an toàn thông tin khi AI tương tác với các đối tượng nhạy cảm như trẻ em hoặc mô phỏng người lớn tuổi.
3. **Hiệu Năng & Tiết Kiệm Chi Phí (Cost & Latency Optimization):** Cấu trúc Prompt hợp nhất (Unified Turn Prompt) giúp giảm mạnh chi phí vận hành API Gemini Flash Lite đồng thời duy trì phản hồi nhanh dưới 1.5 giây trên Giảng đài Live.

