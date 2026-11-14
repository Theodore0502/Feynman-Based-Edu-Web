/**
 * File: src/prompts/index.ts
 * Mục đích: Thư viện tập trung toàn bộ Prompts & Guardrails của Hệ thống Trợ lý Học tập Elis.
 * Được thiết kế khoa học, dễ bảo trì, phục vụ công tác nghiên cứu, đánh giá khóa luận và thẩm định học thuật.
 *
 * Cấu trúc thư viện:
 *   1. personas-system-prompts: System Prompts gốc của 4 Persona AI (Bé Bắp, Chị Mai, Bác Năm, Shark Tuấn).
 *   2. guardrail-prompts: Hệ thống Guardrail Kiểm duyệt An toàn Đa tầng (Lexical 0ms + LLM Semantic).
 *   3. drill-evaluation-prompts: Prompts khảo thí Thử Thách Phản Xạ 60 Giây (Quick Drill Evaluator).
 *   4. live-stage-prompts: Prompts Giảng đài Live Socrates (Internal Analyzer, Persona Chat, Unified Trial Turn, Mastery Card).
 *   5. curriculum-curator-prompts: Prompts Tác nhân Thẩm định Học thuật (Curriculum & Document Inspection Agent).
 */

export * from "./personas-system-prompts";
export * from "./guardrail-prompts";
export * from "./drill-evaluation-prompts";
export * from "./live-stage-prompts";
export * from "./curriculum-curator-prompts";

