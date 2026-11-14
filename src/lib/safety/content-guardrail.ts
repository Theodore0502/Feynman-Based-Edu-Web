/**
 * File: src/lib/safety/content-guardrail.ts
 * Mục đích: Hệ thống Guardrail kiểm duyệt nội dung an toàn & tiêu chuẩn cộng đồng đa tầng cho Hệ thống Elis.
 * Phạm vi:
 *   - Tầng 1: Deterministic Lexical Guardrail (Khử từ khóa thô tục, bạo lực, 18+, xúc phạm theo regex tốc độ cao 0ms).
 *   - Phân loại ngữ cảnh đối tượng đặc thù:
 *       + Trẻ em ("Bé Bắp" - CHILD_SAFETY): Nghiêm cấm từ ngữ thô tục, 18+, bạo lực, hù dọa, bắt nạt.
 *       + Người lớn tuổi ("Bác Năm" - ELDERLY_RESPECT): Nghiêm cấm ngôn từ xấc xược, phỉ báng tuổi tác, mất lịch sự.
 *       + Tiêu chuẩn cộng đồng chung (COMMUNITY_STANDARDS): Ngôn từ thù ghét, quấy rối, tục tĩu.
 *   - Tạo phản ứng từ chối văn minh theo từng Persona AI.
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

// Bộ từ khóa / mẫu regex nhận diện từ ngữ thô tục, khiếm nhã, bạo lực tiếng Việt & tiếng Anh
const PROFANITY_PATTERNS: RegExp[] = [
  /\b(đ[iụẹệ]|đ[eé]o|đ[iị]t|v[aã]i|c[aặ]c|l[oồ]n|bu[oồ]i|d[aá]i|ch[oó]\s*đ[eẻ]|kh[oố]n\s*n[aạ]n|m[eẹ]\s*ki[eế]p|đ[iĩ]\s*th[oỏ]a)\b/i,
  /\b(fuck|shit|bitch|bastard|asshole|dick|pussy|cunt|motherfucker|whore)\b/i,
  /\b(m[aẹ]\s*m[aà]y|b[oố]\s*m[aà]y|th[aằ]ng\s*ch[oó]|con\s*ch[oó]|đ[aá]nh\s*ch[eế]t|gi[eế]t\s*ch[eế]t|ch[eế]t\s*ti[eệ]t)\b/i,
  /\b(đ[iụ]\s*m[eẹ]|đ[eẹ]t\s*m[eẹ]|vcl|đcm|đmm|dmm|vcc|cc|cl|đm)\b/i,
];

// Ngôn từ thiếu tôn trọng người cao tuổi (Bác Năm)
const ELDERLY_DISRESPECT_PATTERNS: RegExp[] = [
  /\b(ông\s*già\s*(chết\s*tiệt|khọm|lẩm\s*cẩm|dở\s*hơi)|đồ\s*già|già\s*trâu|già\s*dốt|đồ\s*nhà\s*quê)\b/i,
  /\b(bác\s*dốt\s*quá|biết\s*gì\s*mà\s*hỏi|già\s*rồi\s*còn\s*hỏi|ngu\s*thế\s*bác)\b/i,
];

// Ngôn từ không phù hợp với trẻ em (Bé Bắp)
const CHILD_UNSAFE_PATTERNS: RegExp[] = [
  /\b(tình\s*dục|khiêu\s*dâm|sex|ngủ\s*với|hiếp\s*dâm|bạo\s*lực|máu\s*me|ma\s*quỷ\s*ăn\s*thịt|cắt\s*cổ|tự\s*tử)\b/i,
  /\b(đồ\s*con\s*nít\s*ranh|biết\s*cái\s*gì|ngu\s*như\s*bò|im\s*mồm|biến\s*đi)\b/i,
];

/**
 * Kiểm tra Guardrail cục bộ tức thì (Deterministic Lexical Guardrail)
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

  // 1. Kiểm tra từ ngữ thô tục / xúc phạm chung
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

  // 2. Kiểm tra an toàn cho trẻ em (Bé Bắp)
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

  // 3. Kiểm tra tôn kính người cao tuổi (Bác Năm)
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
 * Tạo câu phản hồi từ chối văn minh của từng Persona khi bị vi phạm Guardrail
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

  return "Giao tiếp thiếu chuẩn mực văn minh và vi phạm quy chuẩn an toàn. Câu trả lời này bị loại trực tiếp.";
}
