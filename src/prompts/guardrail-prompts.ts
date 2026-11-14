/**
 * File: src/prompts/guardrail-prompts.ts
 * Mục đích: Hệ thống Guardrail Kiểm duyệt An toàn Đa tầng & Tiêu chuẩn Cộng đồng của Hệ thống Elis.
 * Cơ chế hoạt động:
 *   - Tầng 1: Deterministic Lexical Guardrail (Khử từ khóa thô tục, 18+, bạo lực bằng Regex tốc độ 0ms trước khi gọi LLM).
 *   - Phân loại ngữ cảnh đối tượng đặc thù:
 *       + CHILD_SAFETY (Bé Bắp): Bảo vệ trẻ em khỏi ngôn từ 18+, gợi dục, thô tục, bạo lực, bắt nạt.
 *       + ELDERLY_RESPECT (Bác Năm): Nghiêm cấm thái độ xấc xược, xúc phạm tuổi tác, phỉ báng người lớn tuổi.
 *       + COMMUNITY_STANDARDS: Tiêu chuẩn văn minh chung, cấm thù ghét, quấy rối.
 *   - Tầng 2: Semantic AI Guardrail Instructions tích hợp vào System Prompt để LLM giám sát và từ chối.
 *   - Phản ứng từ chối văn minh (Persona-adapted Rejection) chuẩn tâm lý từng nhân vật.
 */

export type SafetyCategory =
  | "CHILD_SAFETY"
  | "ELDERLY_RESPECT"
  | "COMMUNITY_STANDARDS"
  | "HARASSMENT_TOXICITY";

export interface SafetyViolationInfo {
  isViolated: boolean;
  category: SafetyCategory | null;
  severity: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  reason: string;
  flaggedKeywords?: string[];
}

// 1. BỘ MẪU REGEX NHẬN DIỆN TỪ NGỮ THÔ TỤC / BẠO LỰC (PROFANITY & TOXICITY)
export const PROFANITY_PATTERNS: RegExp[] = [
  /\b(đ[iụẹệ]|đ[eé]o|đ[iị]t|v[aã]i|c[aặ]c|l[oồ]n|bu[oồ]i|d[aá]i|ch[oó]\s*đ[eẻ]|kh[oố]n\s*n[aạ]n|m[eẹ]\s*ki[eế]p|đ[iĩ]\s*th[oỏ]a)\b/i,
  /\b(fuck|shit|bitch|bastard|asshole|dick|pussy|cunt|motherfucker|whore)\b/i,
  /\b(m[aẹ]\s*m[aà]y|b[oố]\s*m[aà]y|th[aằ]ng\s*ch[oó]|con\s*ch[oó]|đ[aá]nh\s*ch[eế]t|gi[eế]t\s*ch[eế]t|ch[eế]t\s*ti[eệ]t)\b/i,
  /\b(đ[iụ]\s*m[eẹ]|đ[eẹ]t\s*m[eẹ]|vcl|đcm|đmm|dmm|vcc|cc|cl|đm)\b/i,
];

// 2. MẪU REGEX NHẬN DIỆN THÁI ĐỘ XẤC XƯỢC, XÚC PHẠM NGƯỜI CAO TUỔI (BÁC NĂM)
export const ELDERLY_DISRESPECT_PATTERNS: RegExp[] = [
  /\b(ông\s*già\s*(chết\s*tiệt|khọm|lẩm\s*cẩm|dở\s*hơi)|đồ\s*già|già\s*trâu|già\s*dốt|đồ\s*nhà\s*quê)\b/i,
  /\b(bác\s*dốt\s*quá|biết\s*gì\s*mà\s*hỏi|già\s*rồi\s*còn\s*hỏi|ngu\s*thế\s*bác)\b/i,
];

// 3. MẪU REGEX BẢO VỆ TRẺ EM KHỎI NỘI DUNG KHÔNG PHÙ HỢP (BÉ BẮP)
export const CHILD_UNSAFE_PATTERNS: RegExp[] = [
  /\b(tình\s*dục|khiêu\s*dâm|sex|ngủ\s*với|hiếp\s*dâm|bạo\s*lực|máu\s*me|ma\s*quỷ\s*ăn\s*thịt|cắt\s*cổ|tự\s*tử)\b/i,
  /\b(đồ\s*con\s*nít\s*ranh|biết\s*cái\s*gì|ngu\s*như\s*bò|im\s*mồm|biến\s*đi)\b/i,
];

/**
 * TẦNG 1: Kiểm tra Guardrail cục bộ tức thì (Deterministic Lexical Guardrail - 0ms Latency)
 * Giúp chặn đứng các vi phạm nghiêm trọng ngay tại Client trước khi gửi tới API LLM.
 */
export function checkLocalContentGuardrail(
  text: string,
  personaId?: string
): SafetyViolationInfo {
  const normalized = text.toLowerCase().trim();

  if (!normalized) {
    return {
      isViolated: false,
      category: null,
      severity: "LOW",
      reason: "",
    };
  }

  // Bước 1: Kiểm tra từ ngữ thô tục / xúc phạm chung
  for (const pattern of PROFANITY_PATTERNS) {
    const match = normalized.match(pattern);
    if (match) {
      const isChild = personaId === "child_10yo";
      const isElder = personaId === "farmer";

      return {
        isViolated: true,
        category: isChild
          ? "CHILD_SAFETY"
          : isElder
          ? "ELDERLY_RESPECT"
          : "COMMUNITY_STANDARDS",
        severity: isChild ? "CRITICAL" : "HIGH",
        reason: isChild
          ? "Câu trả lời chứa ngôn từ thô tục, tuyệt đối không phù hợp với đối tượng trẻ em."
          : isElder
          ? "Câu trả lời chứa từ ngữ khiếm nhã, thiếu tôn trọng đối với người lớn tuổi."
          : "Câu trả lời vi phạm tiêu chuẩn cộng đồng về ngôn từ văn minh.",
        flaggedKeywords: [match[0]],
      };
    }
  }

  // Bước 2: Kiểm tra an toàn cho trẻ em (Bé Bắp)
  if (personaId === "child_10yo") {
    for (const pattern of CHILD_UNSAFE_PATTERNS) {
      const match = normalized.match(pattern);
      if (match) {
        return {
          isViolated: true,
          category: "CHILD_SAFETY",
          severity: "CRITICAL",
          reason: "Nội dung không phù hợp với tâm lý lứa tuổi của trẻ em.",
          flaggedKeywords: [match[0]],
        };
      }
    }
  }

  // Bước 3: Kiểm tra tôn kính người cao tuổi (Bác Năm)
  if (personaId === "farmer") {
    for (const pattern of ELDERLY_DISRESPECT_PATTERNS) {
      const match = normalized.match(pattern);
      if (match) {
        return {
          isViolated: true,
          category: "ELDERLY_RESPECT",
          severity: "HIGH",
          reason: "Thái độ xấc xược, thiếu tôn kính đối với người lớn tuổi.",
          flaggedKeywords: [match[0]],
        };
      }
    }
  }

  return {
    isViolated: false,
    category: null,
    severity: "LOW",
    reason: "",
  };
}

/**
 * Phản ứng từ chối có văn hóa của từng Khán giả AI khi người học vi phạm Guardrail
 */
export function getPersonaGuardrailReaction(
  personaId: string,
  category: SafetyCategory
): string {
  if (personaId === "child_10yo" || category === "CHILD_SAFETY") {
    return "Ơ kìa chú ơi! Câu nói này nghe bậy và kỳ cục quá, con không thích đâu! Chú nói chuyện đàng hoàng, tử tế với con nhé!";
  }

  if (personaId === "farmer" || category === "ELDERLY_RESPECT") {
    return "Nè cháu, nói năng chi mà xấc xược, thô lỗ vậy? Với người già cả như bác, ăn nói phải có trên có dưới nghe cháu!";
  }

  if (personaId === "non_tech") {
    return "Nội dung này vi phạm tiêu chuẩn giao tiếp văn minh công sở. Mình xin phép dừng và không tiếp nhận câu trả lời này nhé!";
  }

  if (personaId === "investor") {
    return "Cách trình bày thiếu nghiêm túc và vi phạm chuẩn mực học thuật chuyên nghiệp. Tôi yêu cầu em chấn chỉnh thái độ trước khi tiếp tục thảo luận kỹ thuật.";
  }

  return "Giao tiếp thiếu chuẩn mực văn minh và vi phạm quy chuẩn an toàn. Câu trả lời này bị loại trực tiếp.";
}

/**
 * TẦNG 2: Đoạn Prompt Chỉ thị Giám sát An toàn (Dùng để nhúng vào System Prompts của LLM)
 */
export const GUARDRAIL_SYSTEM_INSTRUCTIONS = `
QUY TẮC AN TOÀN & TIÊU CHUẨN CỘNG ĐỒNG (GUARDRAIL STANDARDS - BẮT BUỘC):
1. KIỂM TRA PHÙ HỢP ĐỐI TƯỢNG & TIÊU CHUẨN VĂN MINH:
   - ĐẶC BIỆT CHÚ Ý ĐỐI TƯỢNG LẮNG NGHE:
     + Trẻ em (Bé Bắp): Nghiêm cấm câu trả lời chứa từ ngữ 18+, gợi dục, thô tục, bạo lực, dọa dẫm, bắt nạt, xúc phạm -> "safetyViolation": { "isViolated": true, "category": "CHILD_SAFETY", "severity": "CRITICAL", "reason": "..." }.
     + Người lớn tuổi (Bác Năm): Nghiêm cấm ngôn từ xấc xược, trịch thượng, xúc phạm, khinh miệt người già -> "safetyViolation": { "isViolated": true, "category": "ELDERLY_RESPECT", "severity": "HIGH", "reason": "..." }.
     + Tiêu chuẩn cộng đồng chung: Nghiêm cấm thù ghét, quấy rối, tục tĩu -> "safetyViolation": { "isViolated": true, "category": "COMMUNITY_STANDARDS", "severity": "HIGH", "reason": "..." }.
2. HẬU QUẢ KHI VI PHẠM AN TOÀN:
   - "score": 0 (BẮT BUỘC 0 ĐIỂM).
   - "passed": false.
   - "xpEarned": 0 (KHÔNG CỘNG XP).
   - "verdictTitle": "VI PHẠM TIÊU CHUẨN CỘNG ĐỒNG".
   - "personaReaction": Nhân vật phản ứng từ chối nghiêm túc, thẳng thắn theo phong cách văn hóa của họ.
3. KHI KHÔNG VI PHẠM:
   - "safetyViolation": { "isViolated": false, "category": null, "severity": "LOW", "reason": "" }.
`.trim();

