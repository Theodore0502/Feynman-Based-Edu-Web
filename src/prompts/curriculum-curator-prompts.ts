/**
 * File: src/prompts/curriculum-curator-prompts.ts
 * Mục đích: Lưu trữ toàn bộ Prompt cho module Thẩm định Học thuật & Giám định Tài liệu (Elis Academic Curator Agent).
 * Bao gồm:
 *   1. buildCurriculumAnalysisPrompt: Phân tích giáo trình, slide, đề cương để bóc tách Schema chuẩn Feynman, ánh xạ Cây Tri thức Supabase (Domain & Subject).
 *   2. buildCustomStudyLabExtractionPrompt: Trích xuất bản chất Ground Truth từ đoạn ghi chú tự do trong Phòng Thí Nghiệm Học Tập (Study Lab).
 *   3. buildFastDocumentScannerPrompt: Quét nhanh đa nhãn (Multi-label) tài liệu tải lên phục vụ thanh tiến trình và xem trước cấu trúc chương mục.
 */

export interface CurriculumAnalysisPromptInput {
  fileName: string;
  documentText: string;
  availableDomains: Array<{ id: string; name: string; description?: string }>;
  availableSubjects: Array<{ id: string; name: string; domainId?: string }>;
}

export interface FastDocumentScannerPromptParams {
  domains: Array<{ id: string; name: string; slug: string }>;
  subjects: Array<{ id: string; name: string; domainId?: string }>;
  fullText: string;
}

/**
 * 1. Prompt thẩm định tài liệu học thuật toàn diện theo phương pháp Feynman
 */
export function buildCurriculumAnalysisPrompt(input: CurriculumAnalysisPromptInput): {
  systemPrompt: string;
  userMessage: string;
  fullPrompt: string;
} {
  const truncatedText = input.documentText.slice(0, 18000);

  const domainListStr = input.availableDomains
    .map((d) => `- [${d.id}] "${d.name}" (${d.description || ""})`)
    .join("\n");

  const subjectListStr = input.availableSubjects
    .map((s) => `- [${s.id}] "${s.name}" (Thuộc domain: ${s.domainId || "Chung"})`)
    .join("\n");

  const systemPrompt = `Bạn là Elis Academic Curator Agent - Tác nhân AI thẩm định và phân loại tài liệu học thuật theo phương pháp Feynman.
Nhiệm vụ: Phân tích TOÀN BỘ nội dung văn bản dưới đây để:
1. Chọn chính xác Nhóm Ngành (domainId) và Môn Học (subjectId) từ danh sách hợp lệ có sẵn trong hệ thống (Supabase).
   LƯU Ý ĐẶC BIỆT: Nếu tài liệu nói về Phương pháp học tập, Kỹ thuật Feynman, Kỹ năng sinh viên, Siêu nhận thức (Metacognition) -> Hãy chọn Môn học và Ngành học về Kỹ năng / Phương pháp học tập (dom-edu / sub-feynman-technique), TUYỆT ĐỐI KHÔNG gán ép vào Toán rời rạc hay CNTT.
2. Xác định vai trò sư phạm: TEXTBOOK_CHAPTER (Giáo trình), SLIDE_DECK (Slide), EXAM_PREP_CASE_STUDY (Đề ôn/Bài tập), LECTURE_NOTE (Ghi chép bài giảng).
3. Bóc tách Schema chuẩn Feynman:
   - feynmanSummary: Bản tóm tắt bản chất dễ hiểu làm Ground Truth.
   - requiredConcepts: 4-6 khái niệm cốt lõi bắt buộc phải nắm.
   - jargonTraps: 3-5 thuật ngữ hoặc ngộ nhận phổ biến người học dễ mắc bẫy.
   - suggestedAnalogies: 1-2 phép ẩn dụ đời thường trực quan cho trẻ 10 tuổi.
   - keyTakeaways: 2-3 điểm mấu chốt.
   - difficultyLevel: Độ khó từ 1 đến 5.
   - prerequisiteReasoning: Giải thích rõ ràng kiến thức tiên quyết thực tế cần có trước khi học tài liệu này.

YÊU CẦU: Trả về DUY NHẤT một JSON hợp lệ (không kèm markdown \`\`\`json hay bất kỳ chữ nào khác) theo schema:
{
  "domainId": "string (chọn từ danh sách)",
  "subjectId": "string (chọn từ danh sách)",
  "confidenceScore": number (50 - 99),
  "pedagogicalRole": "TEXTBOOK_CHAPTER" | "SLIDE_DECK" | "EXAM_PREP_CASE_STUDY" | "LECTURE_NOTE",
  "suggestedTitle": "string",
  "canonicalSlug": "string",
  "feynmanSummary": "string",
  "requiredConcepts": ["string", "string"],
  "jargonTraps": ["string", "string"],
  "suggestedAnalogies": ["string"],
  "keyTakeaways": ["string", "string"],
  "difficultyLevel": number (1 - 5),
  "estimatedReadingMinutes": number,
  "prerequisiteReasoning": "string"
}`;

  const userMessage = `DANH SÁCH NHÓM NGÀNH TRÊN SUPABASE:
${domainListStr}

DANH SÁCH MÔN HỌC TRÊN SUPABASE:
${subjectListStr}

TÊN TỆP: ${input.fileName}
NỘI DUNG TỆP TRÍCH XUẤT THỰC TẾ:
${truncatedText}`;

  return {
    systemPrompt,
    userMessage,
    fullPrompt: `${systemPrompt}\n\n---\n${userMessage}`,
  };
}

/**
 * 2. Prompt bóc tách bản chất kiến thức từ ghi chú tự do trong Study Lab
 */
export function buildCustomStudyLabExtractionPrompt(title: string, rawText: string): string {
  return `Bạn là trợ lý AI học tập phương pháp Feynman của Elis.
Nhiệm vụ: Phân tích đoạn tài liệu học tập của người dùng để:
1. Đặt lại tiêu đề cô đọng, chuẩn học thuật.
2. Trích xuất 3-5 khái niệm cốt lõi bắt buộc phải thấu hiểu.
3. Nhận diện 2-4 bẫy thuật ngữ chuyên môn hoặc từ khó mà người học cần tránh lạm dụng khi giải thích.
4. Viết 1 đoạn tóm tắt bản chất (Ground Truth) ngắn gọn khoảng 2-3 câu bằng ngôn ngữ bình dân.
5. Gợi ý 1 phép ẩn dụ đời thường trực quan cho trẻ 10 tuổi.

Trả về DUY NHẤT một JSON hợp lệ:
{
  "title": "string",
  "extractedConcepts": ["string", "string"],
  "extractedJargons": ["string", "string"],
  "generatedSummary": "string",
  "suggestedAnalogies": ["string"]
}

TIÊU ĐỀ NGƯỜI DÙNG NHẬP: ${title || "Chưa có tiêu đề"}
NỘI DUNG TÀI LIỆU:
${rawText.slice(0, 8000)}`;
}

/**
 * 3. Prompt quét nhanh đa nhãn tài liệu (Fast Document Inspection Agent)
 */
export function buildFastDocumentScannerPrompt(params: FastDocumentScannerPromptParams): string {
  const domainList = params.domains
    .map((d) => `- [${d.id}] "${d.name}" (slug: ${d.slug})`)
    .join("\n");
  const subjectList = params.subjects
    .map((s) => `- [${s.id}] "${s.name}" (thuộc domainId: ${s.domainId || "Chung"})`)
    .join("\n");

  const textSnippet = params.fullText.slice(0, 18000);

  return `Bạn là Elis AI Curriculum & Educational Document Inspection Agent.
Nhiệm vụ của bạn là đọc hiểu TOÀN BỘ văn bản tài liệu được tải lên, thẩm định học thuật và bóc tách cấu trúc đa nhãn (Multi-label) chuẩn hóa để đưa vào Cây Tri Thức CSDL Supabase.

DANH SÁCH NHÓM NGÀNH HỢP LỆ (DOMAINS TRÊN SUPABASE):
${domainList}

DANH SÁCH MÔN HỌC HỢP LỆ (SUBJECTS TRÊN SUPABASE):
${subjectList}

QUY TẮC THẨM ĐỊNH BẮT BUỘC (TUYỆT ĐỐI TUÂN THỦ):
1. Đánh giá tính học thuật (isLearningMaterial):
   - Báo cáo thực tập tốt nghiệp, Khóa luận tốt nghiệp, Đồ án môn học, Chuyên đề kỹ thuật CÓ NỘI DUNG NGHIÊN CỨU/TRIỂN KHAI KỸ THUẬT (ví dụ: Chatbot RAG, Xây dựng phần mềm, Hệ thống AI, Xử lý dữ liệu, Machine Learning...) LÀ TÀI LIỆU HỌC THUẬT HỢP LỆ (isLearningMaterial: true, materialType: "thesis_research").
   - Chỉ đánh giá isLearningMaterial: false nếu tài liệu là biểu mẫu hành chính thuần túy, phiếu chấm điểm trống, biên bản họp, không chứa kiến thức kỹ thuật/khoa học.
2. Tiêu đề chuẩn hóa (suggestedTitle):
   - Trích xuất tiêu đề chính xác của đề tài/bài học có dấu tiếng Việt chuẩn (ví dụ: "Nghiên cứu và Xây dựng Hệ thống Chatbot Hỏi Đáp Đa Tài Liệu Dựa Trên RAG"). Không dùng tên file chung chung.
3. Đoạn review súc tích (conciseReview):
   - BẮT BUỘC TỐI ĐA 30 TỪ: Viết một đoạn ngắn gọn tổng quát về nội dung tài liệu, đầy đủ ý chính nhưng không lan man (ví dụ: "Báo cáo nghiên cứu kiến trúc RAG, phương pháp hybrid retrieval và kỹ thuật tích hợp LLM nhằm xây dựng chatbot hỏi đáp văn bản chính xác.").
4. Danh sách kiến thức cốt lõi (keyKnowledgePoints):
   - Mảng 4-6 chuỗi liệt kê các kiến thức cốt lõi có trong tệp, ngắn gọn (ví dụ: ["Kiến trúc RAG (Retrieval-Augmented Generation)", "Vector Database & Kỹ thuật Embedding", "Hybrid Search (Keyword + Semantic)", "Mô hình ngôn ngữ lớn (LLM)"]). KHÔNG viết dấu '-' ở đầu chuỗi.
5. Mục tiêu cần đạt AI đề xuất (suggestedLearningGoal):
   - Một câu súc tích xác định mục tiêu nắm bắt trọn bộ kiến thức cốt lõi của tài liệu (ví dụ: "Nắm vững toàn diện kiến trúc RAG, cơ chế truy vấn dữ liệu ngữ nghĩa và quy trình triển khai chatbot thông minh.").
6. Phân loại Đa Nhãn Ngành và Môn học (Multi-label):
   - relatedDomains: Liệt kê các Nhóm Ngành liên quan (1 - 3 ngành), chỉ định isPrimary cho ngành chính và tỷ lệ phần trăm % (tổng = 100%).
   - relatedSubjects: Liệt kê các Môn Học liên quan (1 - 4 môn), chỉ định isPrimary cho môn học cốt lõi nhất và tỷ lệ phần trăm % tương ứng (ví dụ: 65% Trí Tuệ Nhân Tạo & Học Máy, 20% Kiến Trúc Phần Mềm, 15% Phát Triển Web & API).
7. Khái niệm cốt lõi (allowedConcepts) & Bẫy thuật ngữ (allowedJargons):
   - Bóc tách 5-8 khái niệm cốt lõi thực tế xuất hiện trong văn bản.
   - Bóc tách 4-6 thuật ngữ chuyên sâu cần giải thích.
8. Cấu trúc chương mục (detectedChapters):
   - Trích xuất 3-6 chương mục chính có trong văn bản kèm subjectId của môn học phụ trách chương đó (ví dụ: Chương lý thuyết thuộc AI, Chương triển khai thuộc Phần mềm/Web).

HÃY TRẢ VỀ DUY NHẤT ĐỊNH DẠNG JSON NHƯ SAU (không bọc markdown \`\`\`json hoặc text phụ):
{
  "isLearningMaterial": boolean,
  "materialType": "thesis_research" | "lecture" | "textbook" | "exercise_exam" | "administrative_form" | "general_document",
  "materialTypeLabel": string,
  "confidenceScore": number,
  "conciseReview": string,
  "keyKnowledgePoints": string[],
  "suggestedLearningGoal": string,
  "reasoning": string,
  "recommendation": string,
  "suggestedTitle": string,
  "relatedDomains": [
    { "domainId": string, "percentage": number, "isPrimary": boolean, "reason": string }
  ],
  "relatedSubjects": [
    { "subjectId": string, "percentage": number, "isPrimary": boolean, "reason": string }
  ],
  "summary": string,
  "allowedConcepts": string[],
  "allowedJargons": string[],
  "detectedChapters": [
    { "heading": string, "subjectId": string, "percentage": number }
  ]
}

NỘI DUNG VĂN BẢN TÀI LIỆU:
${textSnippet}`;
}

