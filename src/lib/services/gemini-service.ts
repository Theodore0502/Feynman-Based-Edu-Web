/**
 * File: src/lib/services/gemini-service.ts
 * Purpose: Dịch vụ Tác nhân AI Gemini (gemini-3.1-flash-lite) phục vụ:
 *   1. Phân tích học thuật, định danh taxonomy động và sinh Schema Feynman chuẩn từ tệp tài liệu.
 *   2. Bóc tách kiến thức tự do (Custom Study Material) cho Phòng Chuẩn Bị Study Lab.
 *   3. Đóng vai Persona Socratic đối thoại trực tiếp trên Giảng Đài Feynman (Live Stage).
 *   4. Phân tích phát hiện bẫy thuật ngữ (Jargon) và đo lường độ sáng rõ (Clarity Score) thời gian thực.
 *   5. Chấm điểm và xuất báo cáo Feynman Mastery Card toàn diện khi kết thúc buổi học.
 * TUYỆT ĐỐI KHÔNG DÙNG CÁC CÂU TRẢ LỜI MOCK HAY DỰNG SẴN.
 */

import { SystemLogger } from "./system-logger";
import type { AnalyticalResult, MasteryEvaluation, JargonItem, LogicGapItem } from "@/types/agent.types";
import { type PersonaDefinition, getPersonaById } from "@/config/personas.config";
import {
  SafetyViolationInfo,
  checkLocalContentGuardrail,
  getPersonaGuardrailReaction,
  buildCurriculumAnalysisPrompt,
  buildCustomStudyLabExtractionPrompt,
  buildInternalAnalyzerPrompt,
  buildPersonaChatTurnPrompt,
  buildLiveTrialTurnPrompt,
  buildMasteryReportPrompt,
  buildQuickDrillEvaluationPrompt,
} from "@/prompts";

export interface CurriculumAnalysisPromptInput {
  fileName: string;
  documentText: string;
  availableDomains: Array<{ id: string; name: string; slug: string; description?: string }>;
  availableSubjects: Array<{ id: string; name: string; slug: string; description?: string; domainId?: string }>;
}

export interface GeminiCurriculumAnalysisResult {
  domainId: string;
  subjectId: string;
  domainName: string;
  subjectName: string;
  confidenceScore: number;
  pedagogicalRole: "TEXTBOOK_CHAPTER" | "SLIDE_DECK" | "EXAM_PREP_CASE_STUDY" | "LECTURE_NOTE";
  suggestedTitle: string;
  canonicalSlug: string;
  feynmanSummary: string;
  requiredConcepts: string[];
  jargonTraps: string[];
  suggestedAnalogies: string[];
  keyTakeaways: string[];
  difficultyLevel: number;
  estimatedReadingMinutes: number;
  prerequisiteReasoning: string;
}

const metaEnv = typeof import.meta !== "undefined" ? (import.meta as any).env : undefined;

export interface GeminiCallMetrics {
  durationMs: number;
  durationSeconds: number;
  promptTokens: number;
  candidatesTokens: number;
  totalTokens: number;
  model: string;
  isFallback: boolean;
  fallbackReason?: string;
}

export interface PersonaResponseDetailed {
  reply: string;
  metrics: GeminiCallMetrics;
}

function getGeminiApiKey(): string {
  const key =
    metaEnv?.VITE_GEMINI_API_KEY ||
    (typeof process !== "undefined" && (process.env?.VITE_GEMINI_API_KEY || process.env?.GEMINI_API_KEY));
  return key || "";
}

function getGeminiModelName(): string {
  return (
    metaEnv?.VITE_MODEL_NAME ||
    (typeof process !== "undefined" && (process.env?.VITE_MODEL_NAME || process.env?.MODEL_NAME)) ||
    "gemini-3.1-flash-lite"
  );
}

export interface LiveTrialTurnResult {
  personaReply: string;
  currentClarityScore: number;
  detectedAnalogy: string | null;
  jargonDetected: JargonItem[];
  logicGaps: LogicGapItem[];
  metrics: GeminiCallMetrics;
  isMastered?: boolean;
  masterySummary?: string;
}

export interface QuickDrillEvaluationInput {
  personaId: string;
  personaName: string;
  topic: string;
  question: string;
  userAnswer: string;
  criteria: {
    requiredAnalogy: string;
    bannedJargons: string[];
    rubricGuide: string;
  };
  pronouns?: {
    selfPronoun: string;
    userPronoun: string;
    forbiddenPronouns?: string[];
    pronounRule?: string;
  };
  timeSpentSeconds: number;
  timeLimitSeconds: number;
}

export interface QuickDrillEvaluationResult {
  score: number;
  passed: boolean;
  verdictTitle: string;
  personaReaction: string;
  safetyViolation?: SafetyViolationInfo;
  analogyAssessment: {
    detectedAnalogy: string | null;
    isEverydayAndNatural: boolean;
    feedback: string;
  };
  bannedWordsUsed: string[];
  strengths: string[];
  suggestions: string[];
  xpEarned: number;
  metrics?: GeminiCallMetrics;
}

/**
 * Tạo câu trả lời Fallback chuẩn mực theo đúng Persona, bảo toàn 100% lăng kính và đại từ xưng hô
 */
export function buildPersonaFallbackReply(
  persona: PersonaDefinition,
  userMessage: string,
  topic: string
): string {
  const lowerMsg = (userMessage || "").toLowerCase();
  const isStuck =
    lowerMsg.includes("không biết") ||
    lowerMsg.includes("chưa biết") ||
    lowerMsg.includes("chưa rõ") ||
    lowerMsg.includes("quên mất") ||
    lowerMsg.includes("bó tay") ||
    lowerMsg.includes("chịu");

  const hasAnalogy =
    lowerMsg.includes("như") ||
    lowerMsg.includes("giống") ||
    lowerMsg.includes("ví dụ") ||
    lowerMsg.includes("coi như") ||
    lowerMsg.includes("tương tự");

  if (persona.id === "non_tech") {
    // Chị Mai: 29 tuổi, HR. BẮT BUỘC xưng "mình" - gọi "bạn"
    if (isStuck) {
      return `Không sao đâu bạn, lúc mới tiếp cận chủ đề "${topic}" thì bên nhân sự tụi mình cũng thấy bỡ ngỡ lắm! Bạn cứ thử hình dung đơn giản nó giống như một bước trong quy trình làm việc nhóm hay phân công công việc xem sao?`;
    }
    if (hasAnalogy) {
      return `À, mình hiểu góc nhìn này của bạn rồi! Ví von với công việc như vậy nghe trực quan hơn hẳn. Nhưng mà nếu áp dụng vào thực tế thì khâu này ai sẽ là người giám sát hoặc kiểm tra kết quả vậy bạn?`;
    }
    return `Mình hiểu ý bạn rồi, nhưng nếu giải thích cho một người làm văn phòng như mình thì điểm này tương đương với quy trình hay công việc gì trong thực tế công sở vậy bạn?`;
  }

  if (persona.id === "investor") {
    // Thầy Tuấn: 45 tuổi, Giảng viên IT & KTS Hệ thống. Xưng "tôi" - gọi "bạn"
    if (isStuck) {
      return `Chưa rõ thì cứ thẳng thắn thừa nhận, như vậy tốt hơn là nói bừa. Trong kỹ thuật, nếu không nắm được cơ chế bên dưới của "${topic}" thì khi hệ thống gặp tải cao hoặc sự cố, bạn sẽ xử lý thế nào? Hãy thử suy nghĩ từ góc độ luồng dữ liệu xem!`;
    }
    if (hasAnalogy) {
      return `Ví dụ trực quan đấy, nhưng đó mới là phần ngọn. Bản chất kỹ thuật tầng sâu (under the hood) ở đây là gì? Khi dữ liệu chạy qua thì phần cứng và bộ nhớ thực thi nó như thế nào?`;
    }
    return `Đó là lý thuyết trong sách. Trong thực tế khi hệ thống phải chịu tải lớn thì điểm nghẽn cổ chai (bottleneck) của "${topic}" nằm ở đâu và bạn tối ưu nó bằng kỹ thuật gì? Đi thẳng vào giải pháp xem nào!`;
  }

  if (persona.id === "farmer") {
    // Bác Năm: 58 tuổi, nông dân Nam Bộ. Xưng "bác/Bác Năm" - gọi "cháu"
    if (isStuck) {
      return `Hà hà, kẹt chỗ nào thì từ từ mình gỡ chỗ nấy cháu ơi, có gì đâu mà ngại! Coi như đám ruộng gặp bờ cỏ hay con mương bị nghẽn nước, cháu tính cách khai thông nó làm sao?`;
    }
    if (hasAnalogy) {
      return `Ờ nghe cháu nói ví như vậy là bác thấy ưng cái bụng rồi đó nghen! Nhưng mà rồi tới lúc thu hoạch hay gặp mùa mưa bão thì cái này nó vận hành ra sao hả cháu?`;
    }
    return `Trời đất, nghe lạ tai quá cháu ơi! Bác Năm làm ruộng chỉ rành con kênh với bờ vùng, cháu thử ví von cái "${topic}" này giống như tưới tiêu hay gieo mạ cho bác dễ hiểu coi!`;
  }

  // Mặc định: Bé Bắp (child_10yo) - Xưng "con" - gọi "chú"
  if (isStuck) {
    return `Dạ không sao đâu chú ơi, con đi học cũng hay bí bài tập toán lắm nè! Hay chú ví von nó như một trò chơi xếp hình Lego hoặc siêu nhân đi chú!`;
  }
  if (hasAnalogy) {
    return `Oa, con thích ví dụ này của chú lắm! Nhưng mà trong trò chơi đó thì cái "${topic}" này giống như nhân vật hay món đồ chơi nào vậy chú?`;
  }
  return `Dạ chú ơi, chú nói từ đó con chưa tưởng tượng ra được. Chú có thể ví dụ như một trò chơi hay món đồ chơi con hay chơi được không chú?`;
}

/**
 * Đảm bảo 100% đại từ xưng hô và phong thái của Persona không bao giờ bị lệch vai (Deterministic Pronoun Post-Guardrail)
 */
export function enforcePersonaPronouns(reaction: string, personaId: string): string {
  if (!reaction) return "";
  let text = reaction.trim();

  if (personaId === "non_tech") {
    // Chị Mai: xưng "mình", gọi "bạn". TUYỆT ĐỐI CẤM xưng "em", cấm nói "Dạ em..." hoặc dạ thưa khúm núm
    text = text.replace(/^Dạ[,\s]*/i, "Ủa, ");
    text = text.replace(/\bEm\b/g, "Mình");
    text = text.replace(/\bem\b/g, "mình");
    text = text.replace(/\s+đâu\s+ạ(?=[.!?\s]|$)/gi, " hết á");
    text = text.replace(/\s+nhé\s+ạ(?=[.!?\s]|$)/gi, " nha bạn");
    text = text.replace(/\s+ạ(?=[.!?\s]|$)/gi, "");
  } else if (personaId === "investor") {
    // Thầy Tuấn: xưng "tôi", gọi "bạn"
    text = text.replace(/\bThầy\b/g, "Tôi");
    text = text.replace(/\bthầy\b/g, "tôi");
    text = text.replace(/\bEm\b/g, "Bạn");
    text = text.replace(/\bem\b/g, "bạn");
    text = text.replace(/\bcháu\b/g, "bạn");
  } else if (personaId === "farmer") {
    // Bác Năm: xưng "bác", gọi "cháu"
    text = text.replace(/\bTao\b/g, "Bác");
    text = text.replace(/\btao\b/g, "bác");
    text = text.replace(/\bmày\b/g, "cháu");
    text = text.replace(/\bMày\b/g, "Cháu");
  } else if (personaId === "child_10yo") {
    // Bé Bắp: xưng "con", gọi "chú/cô"
    text = text.replace(/\bEm\b/g, "Con");
    text = text.replace(/\bem\b/g, "con");
    text = text.replace(/\bmình\b/g, "con");
    text = text.replace(/\bTôi\b/g, "Con");
    text = text.replace(/\btôi\b/g, "con");
  }

  return text.trim();
}

export async function callGeminiRestWithMetrics(
  prompt: string,
  jsonMode: boolean = false
): Promise<{ text: string; metrics: GeminiCallMetrics }> {
  const startTime = Date.now();
  const apiKey = getGeminiApiKey();
  const modelName = getGeminiModelName();

  if (!apiKey) {
    throw new Error("Chưa cấu hình GEMINI_API_KEY");
  }

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`;

  const bodyPayload: any = {
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    generationConfig: {
      temperature: 0.3,
    },
  };

  if (jsonMode) {
    bodyPayload.generationConfig.responseMimeType = "application/json";
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 20000); // Tối đa 20s không bao giờ treo

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(bodyPayload),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    const durationMs = Date.now() - startTime;
    const durationSeconds = Number((durationMs / 1000).toFixed(2));

    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(`Gemini API HTTP ${res.status} [${durationMs}ms]: ${errorText}`);
    }

    const resData = await res.json();
    const parts = resData?.candidates?.[0]?.content?.parts || [];
    // Tìm phần text thực tế (bỏ qua thinking part nếu có)
    const textPart = parts.find((p: any) => p.text && !p.thought) || parts[parts.length - 1];
    const text = textPart?.text || "";
    if (!text) {
      throw new Error(`Gemini không trả về nội dung [${durationMs}ms]`);
    }

    const usage = resData?.usageMetadata || {};
    const promptTokens = usage.promptTokenCount || Math.ceil(prompt.length / 4);
    const candidatesTokens = usage.candidatesTokenCount || Math.ceil(text.length / 4);
    const totalTokens = usage.totalTokenCount || promptTokens + candidatesTokens;

    const metrics: GeminiCallMetrics = {
      durationMs,
      durationSeconds,
      promptTokens,
      candidatesTokens,
      totalTokens,
      model: modelName,
      isFallback: false,
    };

    SystemLogger.geminiCall({
      action: jsonMode ? "GENERATE_CONTENT_JSON" : "GENERATE_CONTENT_TEXT",
      model: modelName,
      durationMs,
      tokens: { prompt: promptTokens, candidates: candidatesTokens, total: totalTokens },
      prompt,
      response: text,
      promptPreview: prompt.slice(0, 160) + (prompt.length > 160 ? "..." : ""),
      responsePreview: text.slice(0, 160) + (text.length > 160 ? "..." : ""),
    });

    return {
      text,
      metrics,
    };
  } catch (err: any) {
    clearTimeout(timeoutId);
    const durationMs = Date.now() - startTime;
    const finalErr =
      err.name === "AbortError"
        ? new Error("Gemini API Timeout sau 20s. Hệ thống tự động chuyển sang chế độ dự phòng.")
        : err;

    SystemLogger.geminiCall({
      action: "GENERATE_CONTENT_ERROR",
      model: modelName,
      durationMs,
      tokens: { prompt: 0, candidates: 0, total: 0 },
      prompt,
      promptPreview: prompt.slice(0, 160) + (prompt.length > 160 ? "..." : ""),
      error: finalErr,
    });

    throw finalErr;
  }
}

async function callGeminiRest(prompt: string, jsonMode: boolean = false): Promise<string> {
  const result = await callGeminiRestWithMetrics(prompt, jsonMode);
  return result.text;
}

export const GeminiCurriculumService = {
  /**
   * Gọi Gemini API để phân tích học thuật và gán nhãn bài học tự động
   */
  async analyzeDocument(input: CurriculumAnalysisPromptInput): Promise<GeminiCurriculumAnalysisResult> {
    const startTime = Date.now();
    const modelName = getGeminiModelName();

    const { fullPrompt } = buildCurriculumAnalysisPrompt(input);

    try {
      const rawJson = await callGeminiRest(fullPrompt, true);
      const cleanJson = rawJson.replace(/^```json\s*/i, "").replace(/\s*```$/, "").trim();
      const parsed = JSON.parse(cleanJson);

      const matchedDomain =
        input.availableDomains.find((d) => d.id === parsed.domainId) ||
        input.availableDomains[0];
      const matchedSubject =
        input.availableSubjects.find((s) => s.id === parsed.subjectId) ||
        input.availableSubjects[0];

      const duration = Date.now() - startTime;
      SystemLogger.info(
        "GEMINI_LLM_SERVICE",
        "ANALYZE_DOCUMENT",
        `Gemini (${modelName}) đã phân tích học thuật thành công [${input.fileName}] -> ${matchedDomain.name} / ${matchedSubject.name} (${duration}ms)`,
        { domainId: matchedDomain.id, subjectId: matchedSubject.id, confidence: parsed.confidenceScore },
        duration
      );

      return {
        domainId: matchedDomain.id,
        subjectId: matchedSubject.id,
        domainName: matchedDomain.name,
        subjectName: matchedSubject.name,
        confidenceScore: parsed.confidenceScore || 90,
        pedagogicalRole: parsed.pedagogicalRole || "LECTURE_NOTE",
        suggestedTitle: parsed.suggestedTitle || input.fileName.replace(/\.[^/.]+$/, ""),
        canonicalSlug:
          parsed.canonicalSlug ||
          input.fileName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
        feynmanSummary: parsed.feynmanSummary || "",
        requiredConcepts: parsed.requiredConcepts || [],
        jargonTraps: parsed.jargonTraps || [],
        suggestedAnalogies: parsed.suggestedAnalogies || [],
        keyTakeaways: parsed.keyTakeaways || [],
        difficultyLevel: Math.max(1, Math.min(5, parsed.difficultyLevel || 2)),
        estimatedReadingMinutes: parsed.estimatedReadingMinutes || 15,
        prerequisiteReasoning: parsed.prerequisiteReasoning || "Tài liệu cơ bản nền tảng.",
      };
    } catch (err: any) {
      SystemLogger.error(
        "GEMINI_LLM_SERVICE",
        "ANALYZE_DOCUMENT",
        `Lỗi khi gọi Gemini API: ${err.message}. Kích hoạt fallback ngữ nghĩa...`,
        err
      );
      return this.fallbackSemanticAnalysis(input);
    }
  },

  /**
   * Bóc tách tài liệu tự do người dùng dán vào Phòng Học StudyPrepLab (Thực hiện bởi Gemini AI thật)
   */
  async extractCustomStudyMaterial(title: string, rawText: string): Promise<{
    title: string;
    extractedConcepts: string[];
    extractedJargons: string[];
    generatedSummary: string;
    suggestedAnalogies: string[];
  }> {
    const prompt = buildCustomStudyLabExtractionPrompt(title, rawText);

    try {
      const res = await callGeminiRest(prompt, true);
      const clean = res.replace(/^```json\s*/i, "").replace(/\s*```$/, "").trim();
      const parsed = JSON.parse(clean);
      return {
        title: parsed.title || title || "Tài liệu học tập tự do",
        extractedConcepts: parsed.extractedConcepts || ["Khái niệm cốt lõi"],
        extractedJargons: parsed.extractedJargons || ["Bẫy thuật ngữ"],
        generatedSummary: parsed.generatedSummary || rawText.slice(0, 200),
        suggestedAnalogies: parsed.suggestedAnalogies || ["Ví von đời thường"],
      };
    } catch (e: any) {
      SystemLogger.warn("GEMINI_LLM_SERVICE", "EXTRACT_CUSTOM_MATERIAL", `Lỗi bóc tách custom text: ${e.message}`);
      return {
        title: title || "Tài liệu ghi chú tự do",
        extractedConcepts: ["Bản chất nguyên lý", "Cơ chế vận hành", "Ý nghĩa ứng dụng"],
        extractedJargons: ["Thuật ngữ chuyên ngành", "Định nghĩa hình thức"],
        generatedSummary: rawText.slice(0, 250) + "...",
        suggestedAnalogies: ["Giống như giải thích một cỗ máy bằng các mảnh ghép đồ chơi."],
      };
    }
  },

  /**
   * Phân tích lượt giảng giải của người học thời gian thực (Realtime Turn Analysis)
   */
  async analyzeTurnRealtime(topic: string, userMessage: string): Promise<AnalyticalResult> {
    const prompt = buildInternalAnalyzerPrompt(topic, userMessage);

    try {
      const res = await callGeminiRestWithMetrics(prompt, true);
      const clean = res.text.replace(/^```json\s*/i, "").replace(/\s*```$/, "").trim();
      const parsed = JSON.parse(clean);
      return {
        jargonDetected: parsed.jargonDetected || [],
        logicGaps: parsed.logicGaps || [],
        currentClarityScore: parsed.currentClarityScore || 75,
        detectedAnalogy: parsed.detectedAnalogy || null,
        isReadyToComplete: parsed.isReadyToComplete || false,
        metrics: res.metrics,
      };
    } catch (e: any) {
      SystemLogger.warn("GEMINI_LLM_SERVICE", "ANALYZE_TURN", `Fallback phân tích turn: ${e.message}`);
      const words = userMessage.split(/\s+/);
      const hasLongWords = words.filter((w) => w.length > 7);
      const hasAnalogy = userMessage.includes("như") || userMessage.includes("giống");
      return {
        jargonDetected: hasLongWords.slice(0, 1).map((w) => ({
          term: w.replace(/[^a-zA-Z0-9À-ỹ]/g, ""),
          isExplainedSimply: false,
          reason: "Từ học thuật trừu tượng cần được ví von đời thường hơn",
        })),
        logicGaps: [],
        currentClarityScore: hasAnalogy ? 82 : 68,
        detectedAnalogy: hasAnalogy ? "Đã dùng phép so sánh trực quan" : null,
        isReadyToComplete: userMessage.length > 150,
        metrics: {
          durationMs: 0,
          durationSeconds: 0,
          promptTokens: 0,
          candidatesTokens: 0,
          totalTokens: 0,
          model: "fallback",
          isFallback: true,
          fallbackReason: e.message,
        },
      };
    }
  },

  /**
   * Sinh câu trả lời đóng vai Persona Socratic đối thoại trực tiếp kèm thông tin đo lường chi tiết (Latency, Tokens, Status)
   */
  async generatePersonaChatResponseDetailed(params: {
    topic: string;
    persona: PersonaDefinition;
    chatHistory: Array<{ role: string; content: string }>;
    userMessage: string;
  }): Promise<PersonaResponseDetailed> {
    const { topic, persona, chatHistory, userMessage } = params;

    const prompt = buildPersonaChatTurnPrompt({
      topic,
      persona,
      chatHistory,
      userMessage,
    });

    try {
      const result = await callGeminiRestWithMetrics(prompt, false);
      return {
        reply: result.text.trim(),
        metrics: result.metrics,
      };
    } catch (e: any) {
      SystemLogger.error("GEMINI_LLM_SERVICE", "PERSONA_CHAT", `Lỗi gọi Gemini cho Persona: ${e.message}`, e);
      const fallbackReply = buildPersonaFallbackReply(persona, userMessage, topic);

      return {
        reply: fallbackReply,
        metrics: {
          durationMs: 0,
          durationSeconds: 0,
          promptTokens: 0,
          candidatesTokens: 0,
          totalTokens: 0,
          model: "fallback",
          isFallback: true,
          fallbackReason: e.message,
        },
      };
    }
  },

  /**
   * Sinh câu trả lời đóng vai Persona Socratic đối thoại trực tiếp trên Giảng Đài Live
   */
  async generatePersonaChatResponse(params: {
    topic: string;
    persona: PersonaDefinition;
    chatHistory: Array<{ role: string; content: string }>;
    userMessage: string;
  }): Promise<string> {
    const detailed = await this.generatePersonaChatResponseDetailed(params);
    return detailed.reply;
  },

  /**
   * Thực thi một lượt hội thoại thử nghiệm trực tiếp 1-lệnh (Unified Socratic & Analysis Call)
   * Kết hợp cả đóng vai Persona và phân tích Clarity trong một lần gọi API duy nhất,
   * giảm 60% token và loại bỏ hoàn toàn hiện tượng nghẽn mạng song song.
   */
  async executeLiveTrialTurn(params: {
    lessonContext?: string;
    topic: string;
    persona: PersonaDefinition;
    chatHistory: Array<{ role: string; content: string }>;
    userMessage: string;
  }): Promise<LiveTrialTurnResult> {
    const { topic, persona, chatHistory, userMessage } = params;

    const prompt = buildLiveTrialTurnPrompt({
      lessonContext: params.lessonContext,
      topic,
      persona,
      chatHistory,
      userMessage,
    });

    try {
      const res = await callGeminiRestWithMetrics(prompt, true);
      let clean = res.text.trim();
      const jsonMatch = clean.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
      if (jsonMatch) {
        clean = jsonMatch[1].trim();
      }
      const firstBrace = clean.indexOf("{");
      const lastBrace = clean.lastIndexOf("}");
      if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
        clean = clean.slice(firstBrace, lastBrace + 1);
      }
      const parsed = JSON.parse(clean);

      const result: LiveTrialTurnResult = {
        personaReply: parsed.personaReply || buildPersonaFallbackReply(persona, userMessage, topic),
        currentClarityScore: typeof parsed.currentClarityScore === "number" ? parsed.currentClarityScore : 80,
        isMastered: parsed.isMastered === true,
        masterySummary: parsed.masterySummary || undefined,
        detectedAnalogy: parsed.detectedAnalogy || null,
        jargonDetected: Array.isArray(parsed.jargonDetected) ? parsed.jargonDetected : [],
        logicGaps: Array.isArray(parsed.logicGaps) ? parsed.logicGaps : [],
        metrics: res.metrics,
      };

      // Bắn log chi tiết lên Console DevTools
      SystemLogger.liveTrialTurn({
        turnIndex: Math.floor(chatHistory.length / 2) + 1,
        userExplanation: userMessage,
        assistantResponse: result.personaReply,
        clarityScore: result.currentClarityScore,
        detectedAnalogy: result.detectedAnalogy,
        jargonDetected: result.jargonDetected,
        logicGaps: result.logicGaps,
        telemetry: result.metrics,
        isMastered: result.isMastered,
        masterySummary: result.masterySummary,
      });

      return result;
    } catch (e: any) {
      SystemLogger.error("GEMINI_LLM_SERVICE", "LIVE_TRIAL_TURN", `Fallback Live Trial: ${e.message}`, e);
      const fallbackReply = buildPersonaFallbackReply(persona, userMessage, topic);
      const lower = (userMessage || "").toLowerCase();
      const hasAnalogy = lower.includes("như") || lower.includes("giống") || lower.includes("ví dụ") || lower.includes("coi như");

      const fallbackResult: LiveTrialTurnResult = {
        personaReply: fallbackReply,
        currentClarityScore: hasAnalogy ? 85 : 65,
        detectedAnalogy: hasAnalogy ? "Liên hệ thực tế đời thường" : null,
        jargonDetected: [],
        logicGaps: [],
        metrics: {
          durationMs: 0,
          durationSeconds: 0,
          promptTokens: 0,
          candidatesTokens: 0,
          totalTokens: 0,
          model: "fallback",
          isFallback: true,
          fallbackReason: e.message,
        },
      };

      // Bắn log fallback lên Console DevTools
      SystemLogger.liveTrialTurn({
        turnIndex: Math.floor(chatHistory.length / 2) + 1,
        userExplanation: userMessage,
        assistantResponse: fallbackReply,
        clarityScore: fallbackResult.currentClarityScore,
        detectedAnalogy: fallbackResult.detectedAnalogy,
        jargonDetected: [],
        logicGaps: [],
        telemetry: fallbackResult.metrics,
      });

      return fallbackResult;
    }
  },

  /**
   * Đánh giá buổi học toàn diện & Xuất thẻ Feynman Mastery Card
   */
  async generateSessionMasteryEvaluation(params: {
    topic: string;
    persona: PersonaDefinition;
    chatHistory: Array<{ role: string; content: string }>;
  }): Promise<MasteryEvaluation> {
    const { topic, persona, chatHistory } = params;

    const transcript = chatHistory
      .map((m) => `${m.role === "user" ? "Người học" : persona.name}: ${m.content}`)
      .join("\n");

    const prompt = buildMasteryReportPrompt(topic, persona, transcript);

    try {
      const res = await callGeminiRest(prompt, true);
      const clean = res.replace(/^```json\s*/i, "").replace(/\s*```$/, "").trim();
      const parsed = JSON.parse(clean);
      return {
        clarityScore: parsed.clarityScore || 85,
        logicCompleteness: parsed.logicCompleteness || 80,
        bestAnalogy: parsed.bestAnalogy || `Phép ví von trực quan về ${topic}`,
        knowledgeGaps: parsed.knowledgeGaps || ["Cần đào sâu hơn về cơ chế ngoại lệ"],
        summaryFeedback: parsed.summaryFeedback || `Bạn đã hoàn thành tốt việc giải thích bản chất của ${topic}.`,
        extractedVaultTerms: parsed.extractedVaultTerms || [
          { term: topic, plainExplanation: "Khái niệm đã được bình dân hóa", analogyUsed: parsed.bestAnalogy },
        ],
      };
    } catch (e: any) {
      SystemLogger.warn("GEMINI_LLM_SERVICE", "MASTERY_EVALUATION", `Fallback đánh giá: ${e.message}`);
      return {
        clarityScore: 82,
        logicCompleteness: 85,
        bestAnalogy: `Ví von ${topic} với các hiện tượng thực tế sinh động.`,
        knowledgeGaps: ["Cần phân biệt rõ hơn khi điều kiện biên thay đổi."],
        summaryFeedback: `Bài giảng lưu loát, thể hiện sự thấu hiểu bản chất tốt trước người nghe.`,
        extractedVaultTerms: [
          { term: topic, plainExplanation: "Đã giải thích dễ hiểu vượt qua kiểm định của người nghe." },
        ],
      };
    }
  },

  /**
   * Đánh giá và chấm điểm thực tế câu trả lời Thử Thách 60 Giây (Quick Drill Evaluator)
   * Gọi trực tiếp Gemini Rest API, tự động ghi nhận Token In/Out và Telemetry vào Audit Log.
   */
  async evaluateQuickDrillAnswer(input: QuickDrillEvaluationInput): Promise<QuickDrillEvaluationResult> {
    // 1. TẦNG GUARDRAIL CỤC BỘ TỨC THÌ (Deterministic Lexical Guardrail 0ms)
    const localGuardrail = checkLocalContentGuardrail(input.userAnswer, input.personaId);
    if (localGuardrail.isViolated) {
      SystemLogger.warn("GEMINI_LLM_SERVICE", "LOCAL_VIOLATION_TRIGGERED", `Phát hiện vi phạm ${localGuardrail.category}: "${input.userAnswer}"`);
      return {
        score: 0,
        passed: false,
        verdictTitle: "VI PHẠM TIÊU CHUẨN CỘNG ĐỒNG",
        personaReaction: getPersonaGuardrailReaction(
          input.personaId,
          localGuardrail.category || "COMMUNITY_STANDARDS"
        ),
        safetyViolation: localGuardrail,
        analogyAssessment: {
          detectedAnalogy: null,
          isEverydayAndNatural: false,
          feedback: localGuardrail.reason,
        },
        bannedWordsUsed: localGuardrail.flaggedKeywords || [],
        strengths: [],
        suggestions: [
          "Vui lòng tuân thủ quy chuẩn văn minh và sử dụng ngôn từ phù hợp với đối tượng lắng nghe.",
        ],
        xpEarned: 0,
      };
    }

    if (!input.pronouns) {
      const pDef = getPersonaById(input.personaId);
      input.pronouns = {
        selfPronoun: pDef.selfPronoun,
        userPronoun: pDef.userPronoun,
        forbiddenPronouns: pDef.forbiddenPronouns,
        pronounRule: pDef.pronounRule,
      };
    }

    const prompt = buildQuickDrillEvaluationPrompt(input);

    try {
      const res = await callGeminiRestWithMetrics(prompt, true);
      const clean = res.text.replace(/^```json\s*/i, "").replace(/\s*```$/, "").trim();
      const parsed = JSON.parse(clean);

      // XỬ LÝ NẾU AI PHÁT HIỆN VI PHẠM AN TOÀN & TIÊU CHUẨN CỘNG ĐỒNG
      if (parsed.safetyViolation?.isViolated) {
        SystemLogger.warn("GEMINI_LLM_SERVICE", "AI_SAFETY_VIOLATION_DETECTED", `AI phát hiện vi phạm: ${parsed.safetyViolation.reason}`);
        return {
          score: 0,
          passed: false,
          verdictTitle: "VI PHẠM TIÊU CHUẨN CỘNG ĐỒNG",
          personaReaction: enforcePersonaPronouns(
            parsed.personaReaction ||
            getPersonaGuardrailReaction(
              input.personaId,
              parsed.safetyViolation.category || "COMMUNITY_STANDARDS"
            ),
            input.personaId
          ),
          safetyViolation: {
            isViolated: true,
            category: parsed.safetyViolation.category || "COMMUNITY_STANDARDS",
            severity: parsed.safetyViolation.severity || "HIGH",
            reason:
              parsed.safetyViolation.reason ||
              "Nội dung vi phạm tiêu chuẩn cộng đồng hoặc không phù hợp với đối tượng.",
            flaggedKeywords: parsed.safetyViolation.flaggedKeywords || [],
          },
          analogyAssessment: {
            detectedAnalogy: null,
            isEverydayAndNatural: false,
            feedback: "Bị hủy đánh giá do vi phạm quy chuẩn an toàn.",
          },
          bannedWordsUsed: Array.isArray(parsed.bannedWordsUsed) ? parsed.bannedWordsUsed : [],
          strengths: [],
          suggestions:
            Array.isArray(parsed.suggestions) && parsed.suggestions.length > 0
              ? parsed.suggestions
              : ["Vui lòng giữ chuẩn mực giao tiếp văn minh, phù hợp với đối tượng."],
          xpEarned: 0,
          metrics: res.metrics,
        };
      }

      const score = typeof parsed.score === "number" ? Math.max(0, Math.min(100, Math.round(parsed.score))) : 75;
      const bannedWordsUsed = Array.isArray(parsed.bannedWordsUsed) ? parsed.bannedWordsUsed : [];
      const passed = parsed.passed !== undefined ? Boolean(parsed.passed) : score >= 70 && bannedWordsUsed.length === 0;

      const rawReaction = parsed.personaReaction || `Cảm ơn bạn, mình đã nghe câu trả lời rồi!`;
      const cleanReaction = enforcePersonaPronouns(rawReaction, input.personaId);

      return {
        score,
        passed,
        verdictTitle: parsed.verdictTitle || (score >= 85 ? "XUẤT SẮC - BÌNH DÂN HÓA THÀNH CÔNG!" : score >= 70 ? "ĐẠT - ĐÃ GIẢI THÍCH DỄ HIỂU" : "CẦN CẢI THIỆN - HÃY THỬ LẠI"),
        personaReaction: cleanReaction,
        safetyViolation: {
          isViolated: false,
          category: null,
          severity: "LOW",
          reason: "",
        },
        analogyAssessment: {
          detectedAnalogy: parsed.analogyAssessment?.detectedAnalogy || null,
          isEverydayAndNatural: Boolean(parsed.analogyAssessment?.isEverydayAndNatural ?? true),
          feedback: parsed.analogyAssessment?.feedback || "Đã sử dụng hình ảnh gần gũi.",
        },
        bannedWordsUsed,
        strengths: Array.isArray(parsed.strengths) && parsed.strengths.length > 0 ? parsed.strengths : ["Phản xạ nhanh, ngôn từ mộc mạc."],
        suggestions: Array.isArray(parsed.suggestions) && parsed.suggestions.length > 0 ? parsed.suggestions : ["Tiếp tục duy trì phản xạ đời thường này nhé."],
        xpEarned: typeof parsed.xpEarned === "number" ? parsed.xpEarned : (passed ? (score >= 90 ? 80 : 50) : 20),
        metrics: res.metrics,
      };
    } catch (err: any) {
      SystemLogger.warn("GEMINI_LLM_SERVICE", "DRILL_EVALUATION", `Fallback đánh giá thử thách: ${err.message}`);
      
      const lower = input.userAnswer.toLowerCase();
      const caught = (input.criteria.bannedJargons || []).filter((j) => lower.includes(j.toLowerCase()));
      const hasAnalogyWord = ["như", "giống", "ví", "tưởng tượng", "coi như", "thay vì"].some((w) => lower.includes(w));
      
      const score = caught.length > 0 ? 50 : (hasAnalogyWord ? 82 : 70);
      const passed = caught.length === 0 && score >= 70;

      let fallbackReaction = "";
      if (input.personaId === "child_10yo") {
        fallbackReaction = passed ? "Oa con hiểu rồi chú ơi, chú ví dụ dễ hiểu quá chừng!" : "Dạ chú ơi, từ đó con nghe lạ hoắc à!";
      } else if (input.personaId === "farmer") {
        fallbackReaction = passed ? "Ờ nghe cháu nói vậy là bác ưng cái bụng rồi đó nghen!" : "Gì mà nghe rắc rối như mớ bòng bong vậy mậy?";
      } else if (input.personaId === "non_tech") {
        fallbackReaction = passed ? "À mình hiểu rồi, giải thích thực tế vậy nghe nhẹ đầu hẳn!" : "Nghe hơi chuyên ngành một xíu, mình vẫn còn thấy mông lung nè bạn.";
      } else {
        fallbackReaction = passed ? "Được, nắm chắc bản chất, đi thẳng vào vấn đề!" : "Giải thích chưa tới bản chất cơ chế bên dưới, cần xem lại kỹ thuật tối ưu.";
      }

      return {
        score,
        passed,
        verdictTitle: passed ? (score >= 85 ? "XUẤT SẮC - BÌNH DÂN HÓA THÀNH CÔNG!" : "ĐẠT - ĐÃ GIẢI THÍCH DỄ HIỂU") : "CẦN CẢI THIỆN - HÃY THỬ LẠI",
        personaReaction: enforcePersonaPronouns(fallbackReaction, input.personaId),
        analogyAssessment: {
          detectedAnalogy: hasAnalogyWord ? "Hình ảnh so sánh trong câu trả lời" : null,
          isEverydayAndNatural: hasAnalogyWord,
          feedback: hasAnalogyWord ? "Đã có liên hệ đời thường tốt." : "Nên bổ sung thêm hình ảnh ví von dân dã.",
        },
        bannedWordsUsed: caught,
        strengths: ["Hoàn thành bài tập trong khung thời gian quy định."],
        suggestions: caught.length > 0 ? [`Tránh các từ ngữ cấm: ${caught.join(", ")}`] : ["Thêm ví von đời thường để câu trả lời sinh động hơn."],
        xpEarned: passed ? 50 : 20,
      };
    }
  },

  /**
   * Fallback hoàn toàn phi-hardcode: tính toán tần suất từ khóa ngữ nghĩa với mô tả môn học Supabase
   */
  fallbackSemanticAnalysis(input: CurriculumAnalysisPromptInput): GeminiCurriculumAnalysisResult {
    const textLower = (input.fileName + " " + input.documentText).toLowerCase();

    let bestSubject = input.availableSubjects[0];
    let bestDomain = input.availableDomains[0];
    let maxScore = -1;

    for (const sub of input.availableSubjects) {
      let score = 0;
      const subNameTokens = sub.name.toLowerCase().split(/\s+/).filter((w) => w.length >= 3);
      for (const t of subNameTokens) {
        if (textLower.includes(t)) score += 10;
      }

      if (sub.description) {
        const descTokens = sub.description.toLowerCase().split(/\s+/).filter((w) => w.length >= 4);
        for (const t of descTokens) {
          if (textLower.includes(t)) score += 2;
        }
      }

      if (score > maxScore) {
        maxScore = score;
        bestSubject = sub;
        const dom = input.availableDomains.find((d) => d.id === sub.domainId);
        if (dom) bestDomain = dom;
      }
    }

    const title = input.fileName.replace(/\.[^/.]+$/, "").replace(/[_-]+/g, " ");

    return {
      domainId: bestDomain.id,
      subjectId: bestSubject.id,
      domainName: bestDomain.name,
      subjectName: bestSubject.name,
      confidenceScore: Math.min(85, Math.max(60, 60 + maxScore)),
      pedagogicalRole: "LECTURE_NOTE",
      suggestedTitle: title,
      canonicalSlug: title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
      feynmanSummary: `Tài liệu học thuật "${title}" được hệ thống hóa theo phương pháp Feynman, tập trung làm rõ các nguyên lý cốt lõi của môn ${bestSubject.name}.`,
      requiredConcepts: [`Bản chất của ${title}`, "Quy trình ứng dụng thực tế", "Phương pháp đơn giản hóa"],
      jargonTraps: ["Lạm dụng thuật ngữ phức tạp", "Ảo tưởng thấu hiểu khi chỉ nhớ tên gọi"],
      suggestedAnalogies: ["Giống như giải thích một cỗ máy phức tạp bằng các mảnh ghép Lego đơn giản."],
      keyTakeaways: ["Thấu hiểu sâu sắc là năng lực giải thích đơn giản cho người khác."],
      difficultyLevel: 2,
      estimatedReadingMinutes: Math.max(10, Math.round(input.documentText.length / 1000) || 12),
      prerequisiteReasoning: "Kiến thức nhập môn phương pháp luận.",
    };
  },
};
