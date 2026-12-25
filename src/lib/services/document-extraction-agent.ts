/**
 * File: src/lib/services/document-extraction-agent.ts
 * Mục đích: AI Curriculum Extraction Agent (Tác nhân chuyển hóa tài liệu thô thành bài học chuẩn Feynman).
 * Quy trình:
 *   1. Tiếp nhận tài liệu (DOCX, PDF, PPTX, TXT, MD, JSON).
 *   2. Bóc tách 100% văn bản thực tế từ tệp qua DocumentParser (sử dụng mammoth cho docx).
 *   3. Phân tích ngữ nghĩa chuyên sâu bằng Tác nhân Gemini (gemini-3.1-flash-lite) kết nối trực tiếp Supabase.
 *   4. Bóc tách ranh giới ý niệm (Semantic Chunking) & Tiền đề ngữ cảnh Anthropic Contextual Retrieval.
 *   5. Chiếu xạ Đồ thị Tri thức (Master Knowledge Graph Projection) trên Supabase để xác định vị trí tiên quyết.
 *   6. Trả về bản nháp riêng cho màn hình tải tài liệu.
 *   7. Ghi nhận toàn bộ sự kiện vào SystemLogger.
 */


import { UserProfile } from "@/types/auth.types";
import { CatalogTopic } from "@/types/catalog.types";
import { TaxonomyClassifier } from "@/lib/services/taxonomy-classifier";
import { SemanticChunker, SemanticChunk, PedagogicalRole } from "@/lib/services/semantic-chunker";
import { OntologyProjector, OntologyProjectionResult } from "@/lib/services/ontology-projector";
import { DocumentParser } from "@/lib/services/document-parser";
import { GeminiCurriculumService } from "@/lib/services/gemini-service";
import { SystemLogger } from "@/lib/services/system-logger";

export interface ExtractedLessonDraft {
  id: string; // e.g. "draft-doc-123"
  materialId?: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  rawTextSnippet: string;
  uploadedById: string;
  uploadedByName: string;
  uploadedAt: string;
  updatedAt?: string;

  // AI Structured Output (Chuẩn Feynman Schema)
  title: string;
  slug: string;
  refLink: string;
  confidenceScore: number;
  summary: string;
  domainId: string;
  subjectId: string;
  difficultyLevel: number;
  estimatedReadingMinutes: number;
  requiredConcepts: string[];
  jargonTraps: string[];
  suggestedAnalogies: string[];
  keyTakeaways: string[];

  // Hệ Thống Ranh Giới Ngữ Nghĩa & Đồ Thị Tri Thức Master
  pedagogicalRole: PedagogicalRole;
  pedagogicalRoleLabel: string;
  semanticChunks?: SemanticChunk[];
  ontologyAlignment?: OntologyProjectionResult;
  prerequisiteTopics?: Array<{ id: string; title: string; reason: string }>;
  suggestedRoadmapPosition?: string;

  // Trạng thái thẩm định
  status: "PRIVATE" | "PENDING_VALIDATION" | "VALIDATED" | "REJECTED";
  validationNote?: string;
  validatedBy?: string;
  validatedAt?: string;
}

export const DocumentExtractionAgent = {
  async extractCurriculumFromFile(params: {
    file: File | { name: string; buffer: Buffer; type?: string };
    domainId?: string;
    subjectId?: string;
    user: UserProfile;
    onProgress?: (stage: number, stageName: string) => void;
  }): Promise<ExtractedLessonDraft> {
    const { file, domainId, subjectId, user, onProgress } = params;
    const startTime = Date.now();
    const fileName = "name" in file ? file.name : "document";

    SystemLogger.info(
      "AGENT_EXTRACTION",
      "START_PIPELINE",
      `Bắt đầu quy trình bóc tách tài liệu học thuật cho tệp [${fileName}] bởi người dùng [${user.displayName || user.email}]`
    );

    // =========================================================================
    // Stage 1: Bóc tách văn bản thực tế từ nhị phân DOCX/PDF/TXT
    // =========================================================================
    onProgress?.(1, "🔍 Đang bóc tách toàn bộ văn bản thực tế từ tệp tài liệu...");
    const parsedDoc = await DocumentParser.parseDocument(file);

    // Đồng bộ taxonomy mới nhất từ Supabase
    const liveTaxonomy = await TaxonomyClassifier.syncSystemTaxonomy();

    // =========================================================================
    // Stage 2: Nhận diện học thuật & Sinh Feynman Schema bằng Gemini LLM
    // =========================================================================
    onProgress?.(2, "🧠 Tác nhân Gemini (gemini-3.1-flash-lite) đang phân tích học thuật & tạo Schema Feynman...");

    const availableDomains = liveTaxonomy.domains.map((d) => ({
      id: d.id,
      name: d.name,
      slug: d.slug,
      description: d.description,
    }));

    const availableSubjects = liveTaxonomy.subjects.map((s) => ({
      id: s.id,
      name: s.name,
      slug: s.slug,
      description: s.description,
      domainId: s.domainId,
    }));

    const geminiAnalysis = await GeminiCurriculumService.analyzeDocument({
      fileName: parsedDoc.fileName,
      documentText: parsedDoc.extractedText,
      availableDomains,
      availableSubjects,
    });

    const finalDomainId = domainId && domainId !== "AUTO" ? domainId : geminiAnalysis.domainId;
    const finalSubjectId = subjectId && subjectId !== "AUTO" ? subjectId : geminiAnalysis.subjectId;

    const metadata = TaxonomyClassifier.generateMetadataForSelection(
      parsedDoc.fileName,
      finalDomainId,
      finalSubjectId,
      parsedDoc.extractedText.slice(0, 500)
    );

    const humanTitle = geminiAnalysis.suggestedTitle || metadata.suggestedTitle;
    const slug = geminiAnalysis.canonicalSlug || metadata.canonicalSlug;
    const refLink = metadata.refLink;

    // =========================================================================
    // Stage 3: Băm theo ranh giới ý niệm (Semantic Chunking & Contextual Prefix)
    // =========================================================================
    onProgress?.(3, "🧩 Bóc tách ngữ nghĩa theo ranh giới ý niệm & gắn tiền đề Anthropic Context...");

    const chunkAnalysis = SemanticChunker.chunkDocument({
      fileName: parsedDoc.fileName,
      rawText: parsedDoc.extractedText,
      subjectName: geminiAnalysis.subjectName,
      domainName: geminiAnalysis.domainName,
    });

    // =========================================================================
    // Stage 4: Chiếu xạ Đồ thị Tri thức Master trên Supabase (Ontology Projection)
    // =========================================================================
    onProgress?.(4, "🌐 Chiếu xạ vào Master Knowledge Graph trên Supabase để xác định vị trí tiên quyết...");

    const ontologyResult = await OntologyProjector.projectToMasterGraph({
      subjectId: finalSubjectId,
      documentTitle: humanTitle,
      extractedConcepts: geminiAnalysis.requiredConcepts,
      rawTextSnippet: parsedDoc.extractedText.slice(0, 1500),
    });

    // Nếu Gemini cung cấp lý giải tiên quyết hợp lý cho môn này, ưu tiên ghi nhận
    if (geminiAnalysis.prerequisiteReasoning && ontologyResult.prerequisiteTopics.length === 0) {
      ontologyResult.prerequisiteTopics.push({
        id: "prereq-foundational",
        title: "Kiến thức nền tảng",
        reason: geminiAnalysis.prerequisiteReasoning,
      });
    }

    // =========================================================================
    // Đóng gói Lesson Draft chuẩn
    // =========================================================================
    const newDraft: ExtractedLessonDraft = {
      id: `draft-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      fileName: parsedDoc.fileName,
      fileType: parsedDoc.fileType,
      fileSize: parsedDoc.fileSizeBytes,
      rawTextSnippet: parsedDoc.extractedText.slice(0, 400),
      uploadedById: user.id,
      uploadedByName: user.displayName || user.email || "Thành viên Elis",
      uploadedAt: new Date().toISOString(),
      title: humanTitle,
      slug,
      refLink,
      confidenceScore: geminiAnalysis.confidenceScore,
      summary: geminiAnalysis.feynmanSummary,
      domainId: finalDomainId,
      subjectId: finalSubjectId,
      difficultyLevel: geminiAnalysis.difficultyLevel || ontologyResult.calculatedDifficulty || 2,
      estimatedReadingMinutes: geminiAnalysis.estimatedReadingMinutes || 15,
      requiredConcepts: geminiAnalysis.requiredConcepts,
      jargonTraps: geminiAnalysis.jargonTraps,
      suggestedAnalogies: geminiAnalysis.suggestedAnalogies,
      keyTakeaways: geminiAnalysis.keyTakeaways,
      pedagogicalRole: geminiAnalysis.pedagogicalRole || chunkAnalysis.pedagogicalRole,
      pedagogicalRoleLabel: chunkAnalysis.pedagogicalRoleLabel,
      semanticChunks: chunkAnalysis.chunks,
      ontologyAlignment: ontologyResult,
      prerequisiteTopics: ontologyResult.prerequisiteTopics,
      suggestedRoadmapPosition: ontologyResult.suggestedRoadmapPosition,
      status: "PRIVATE",
    };

    const duration = Date.now() - startTime;
    SystemLogger.info(
      "AGENT_EXTRACTION",
      "PIPELINE_COMPLETE",
      `Hoàn tất bóc tách & hệ thống hóa tài liệu [${fileName}] trong ${duration}ms (Draft ID: ${newDraft.id})`,
      { draftId: newDraft.id, domainId: newDraft.domainId, subjectId: newDraft.subjectId },
      duration
    );

    return newDraft;
  },
};
