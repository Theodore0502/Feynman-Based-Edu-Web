/**
 * File: src/lib/services/quick-drill-service.ts
 * Mục đích: Tầng dịch vụ quản lý Ngân Hàng Câu Hỏi Thử Thách 60 Giây (Quick Drill Service).
 * Chức năng chính:
 *   - Quản lý 400 câu hỏi cho 4 Persona AI (100 câu x 4 Personas).
 *   - Thực thi các thao tác CRUD: Thêm, Sửa, Xóa câu hỏi, tiêu chí trả lời, độ khó, thời gian khởi tạo.
 *   - Đồng bộ 2 chiều giữa Supabase PostgreSQL và LocalStorage bền vững (Single Source of Truth + Fallback).
 *   - Tự động ghi nhận nhật ký kiểm toán (Audit Logs) khi Admin thao tác thêm/sửa/xóa.
 * Ghi chú/Phụ thuộc: supabase, AuditLogService, INITIAL_PERSONA_DRILL_QUESTIONS.
 */

import { supabase, supabaseAdmin } from "@/lib/supabase";
import { AuditLogService } from "./audit-log-service";
import {
  GeminiCurriculumService,
  QuickDrillEvaluationInput,
  QuickDrillEvaluationResult,
} from "./gemini-service";
import {
  PersonaDrillQuestion,
  INITIAL_PERSONA_DRILL_QUESTIONS,
} from "@/data/persona-drill-questions.data";

export type { QuickDrillEvaluationInput, QuickDrillEvaluationResult };

import { upgradeDrills } from "@/data/upgrade-drills";

const STORAGE_DRILL_KEY = "ELIS_DRILL_QUESTIONS_V5";

export interface DrillFilterOptions {
  personaId?: string;
  difficulty?: string;
  search?: string;
}

export const QuickDrillService = {
  /**
   * Khởi tạo và lấy toàn bộ danh sách câu hỏi từ bộ nhớ cục bộ
   */
  _getLocalQuestions(): PersonaDrillQuestion[] {
    if (typeof window === "undefined") return INITIAL_PERSONA_DRILL_QUESTIONS;
    try {
      const stored = localStorage.getItem(STORAGE_DRILL_KEY);
      const legacy = stored === null ? (localStorage.getItem("ELIS_DRILL_QUESTIONS_V4") ?? localStorage.getItem("ELIS_DRILL_QUESTIONS_V3")) : null;
      if (stored !== null || legacy !== null) {
        const parsed = JSON.parse(stored ?? legacy!);
        if (Array.isArray(parsed)) {
          if (stored !== null) return parsed;
          const upgraded = upgradeDrills(parsed);
          this._saveLocalQuestions(upgraded);
          return upgraded;
        }
        return INITIAL_PERSONA_DRILL_QUESTIONS;
      }
    } catch {
      return INITIAL_PERSONA_DRILL_QUESTIONS;
    }

    // Khởi tạo mặc định nếu chưa có
    try {
      localStorage.setItem(STORAGE_DRILL_KEY, JSON.stringify(INITIAL_PERSONA_DRILL_QUESTIONS));
    } catch {}

    return INITIAL_PERSONA_DRILL_QUESTIONS;
  },

  /**
   * Lưu danh sách câu hỏi vào LocalStorage
   */
  _saveLocalQuestions(questions: PersonaDrillQuestion[]) {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem(STORAGE_DRILL_KEY, JSON.stringify(questions));
    } catch (e) {
      console.warn("Lỗi lưu trữ local drill questions:", e);
    }
  },

  /**
   * Lấy danh sách câu hỏi (Ưu tiên Supabase, Fallback sang LocalStorage)
   */
  async getQuestions(filters?: DrillFilterOptions): Promise<PersonaDrillQuestion[]> {
    let list: PersonaDrillQuestion[] = [];

    // 1. Thử lấy từ Supabase
    try {
      let query = supabase
        .from("persona_drill_questions")
        .select("*")
        .order("created_at", { ascending: false });

      if (filters?.personaId && filters.personaId !== "ALL") {
        query = query.eq("persona_id", filters.personaId);
      }
      if (filters?.difficulty && filters.difficulty !== "ALL") {
        query = query.eq("difficulty", filters.difficulty);
      }

      const { data, error } = await query;

      if (!error && data && data.length > 0) {
        list = data.map((d: any) => ({
          id: d.id,
          personaId: d.persona_id,
          personaName: d.persona_name,
          topic: d.topic,
          question: d.question,
          criteria: d.criteria || {
            requiredAnalogy: "",
            bannedJargons: [],
            rubricGuide: "",
          },
          difficulty: d.difficulty || "MEDIUM",
          timeLimitSeconds: d.time_limit_seconds || 60,
          createdAt: d.created_at,
          updatedAt: d.updated_at,
        }));
      }
    } catch {
      // Bỏ qua lỗi kết nối
    }

    // 2. Nếu Supabase chưa có dữ liệu hoặc offline, dùng LocalStorage
    if (list.length === 0) {
      list = this._getLocalQuestions();

      if (filters?.personaId && filters.personaId !== "ALL") {
        list = list.filter((q) => q.personaId === filters.personaId);
      }
      if (filters?.difficulty && filters.difficulty !== "ALL") {
        list = list.filter((q) => q.difficulty === filters.difficulty);
      }
    }

    // 3. Lọc theo từ khóa tìm kiếm nếu có
    if (filters?.search && filters.search.trim()) {
      const q = filters.search.toLowerCase().trim();
      list = list.filter(
        (item) =>
          item.topic.toLowerCase().includes(q) ||
          item.question.toLowerCase().includes(q) ||
          item.personaName.toLowerCase().includes(q) ||
          item.criteria.requiredAnalogy.toLowerCase().includes(q) ||
          item.criteria.bannedJargons.some((j) => j.toLowerCase().includes(q))
      );
    }

    return list;
  },

  /**
   * Lấy ngẫu nhiên một câu hỏi cho Thử Thách 60 Giây
   */
  async getRandomQuestion(personaId?: string): Promise<PersonaDrillQuestion> {
    const questions = await this.getQuestions({
      personaId: personaId && personaId !== "ALL" ? personaId : undefined,
    });

    if (questions.length === 0) {
      return INITIAL_PERSONA_DRILL_QUESTIONS[0];
    }

    const randomIndex = Math.floor(Math.random() * questions.length);
    return questions[randomIndex];
  },

  /**
   * Lấy chi tiết một câu hỏi theo ID
   */
  async getQuestionById(id: string): Promise<PersonaDrillQuestion | null> {
    const all = await this.getQuestions();
    return all.find((q) => q.id === id) || null;
  },

  /**
   * Thêm câu hỏi mới (Admin Action)
   */
  async createQuestion(
    data: Omit<PersonaDrillQuestion, "id" | "createdAt" | "updatedAt">
  ): Promise<PersonaDrillQuestion> {
    const now = new Date().toISOString();
    const newId = `drill_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;

    const newQuestion: PersonaDrillQuestion = {
      ...data,
      id: newId,
      createdAt: now,
      updatedAt: now,
    };

    // 1. Lưu LocalStorage
    const currentList = this._getLocalQuestions();
    currentList.unshift(newQuestion);
    this._saveLocalQuestions(currentList);

    // 2. Đồng bộ lên Supabase nếu có thể
    try {
      const client = supabaseAdmin || supabase;
      await client.from("persona_drill_questions").insert({
        id: newQuestion.id,
        persona_id: newQuestion.personaId,
        persona_name: newQuestion.personaName,
        topic: newQuestion.topic,
        question: newQuestion.question,
        criteria: newQuestion.criteria,
        difficulty: newQuestion.difficulty,
        time_limit_seconds: newQuestion.timeLimitSeconds,
        created_at: newQuestion.createdAt,
        updated_at: newQuestion.updatedAt,
      });
    } catch {}

    // 3. Ghi log kiểm toán
    AuditLogService.logAction({
      action: "ADMIN_CREATE_DRILL_QUESTION",
      category: "SYSTEM",
      component: "QuickDrillService",
      status: "SUCCESS",
      details: {
        questionId: newQuestion.id,
        personaId: newQuestion.personaId,
        topic: newQuestion.topic,
        difficulty: newQuestion.difficulty,
        timeLimitSeconds: newQuestion.timeLimitSeconds,
      },
    });

    return newQuestion;
  },

  /**
   * Cập nhật câu hỏi, tiêu chí, độ khó, thời gian khởi tạo (Admin Action)
   */
  async updateQuestion(
    id: string,
    updates: Partial<Omit<PersonaDrillQuestion, "id">>
  ): Promise<PersonaDrillQuestion | null> {
    const now = new Date().toISOString();
    const currentList = this._getLocalQuestions();
    const index = currentList.findIndex((q) => q.id === id);

    if (index === -1) return null;

    const updatedItem: PersonaDrillQuestion = {
      ...currentList[index],
      ...updates,
      updatedAt: now,
    };

    // 1. Cập nhật LocalStorage
    currentList[index] = updatedItem;
    this._saveLocalQuestions(currentList);

    // 2. Cập nhật Supabase
    try {
      const client = supabaseAdmin || supabase;
      await client
        .from("persona_drill_questions")
        .update({
          persona_id: updatedItem.personaId,
          persona_name: updatedItem.personaName,
          topic: updatedItem.topic,
          question: updatedItem.question,
          criteria: updatedItem.criteria,
          difficulty: updatedItem.difficulty,
          time_limit_seconds: updatedItem.timeLimitSeconds,
          updated_at: updatedItem.updatedAt,
        })
        .eq("id", id);
    } catch {}

    // 3. Ghi log kiểm toán
    AuditLogService.logAction({
      action: "ADMIN_UPDATE_DRILL_QUESTION",
      category: "SYSTEM",
      component: "QuickDrillService",
      status: "SUCCESS",
      details: {
        questionId: id,
        updates,
      },
    });

    return updatedItem;
  },

  /**
   * Xóa câu hỏi (Admin Action)
   */
  async deleteQuestion(id: string): Promise<boolean> {
    const currentList = this._getLocalQuestions();
    const target = currentList.find((q) => q.id === id);
    const filtered = currentList.filter((q) => q.id !== id);

    // 1. Lưu LocalStorage
    this._saveLocalQuestions(filtered);

    // 2. Xóa trên Supabase
    try {
      const client = supabaseAdmin || supabase;
      await client.from("persona_drill_questions").delete().eq("id", id);
    } catch {}

    // 3. Ghi log kiểm toán
    AuditLogService.logAction({
      action: "ADMIN_DELETE_DRILL_QUESTION",
      category: "SYSTEM",
      component: "QuickDrillService",
      status: "SUCCESS",
      details: {
        questionId: id,
        topic: target?.topic,
        personaId: target?.personaId,
      },
    });

    return true;
  },

  /**
   * Đánh giá và chấm điểm thực tế câu trả lời Thử Thách 60s bằng Tác nhân AI
   */
  async evaluateAnswer(input: QuickDrillEvaluationInput): Promise<QuickDrillEvaluationResult> {
    const result = await GeminiCurriculumService.evaluateQuickDrillAnswer(input);

    // Ghi nhận Audit Log vi phạm tiêu chuẩn an toàn nếu có
    if (result.safetyViolation?.isViolated) {
      AuditLogService.logAction({
        action: "SAFETY_GUARDRAIL_TRIGGERED",
        category: "LEARNING",
        component: "QuickDrillService",
        status: "WARNING",
        details: {
          personaId: input.personaId,
          topic: input.topic,
          category: result.safetyViolation.category,
          severity: result.safetyViolation.severity,
          reason: result.safetyViolation.reason,
          userAnswer: input.userAnswer,
        },
      });
    }

    // Ghi nhận Audit Log hành động của người học
    AuditLogService.logAction({
      action: "USER_DRILL_ANSWER_EVALUATED",
      category: "LEARNING",
      component: "QuickDrillService",
      status: result.passed ? "SUCCESS" : "WARNING",
      details: {
        personaId: input.personaId,
        topic: input.topic,
        score: result.score,
        passed: result.passed,
        timeSpent: input.timeSpentSeconds,
        bannedWordsUsed: result.bannedWordsUsed,
        safetyViolated: Boolean(result.safetyViolation?.isViolated),
      },
    });

    return result;
  },

  /**
   * Khôi phục toàn bộ 400 câu hỏi chuẩn ban đầu
   */
  async resetToDefaults(): Promise<PersonaDrillQuestion[]> {
    this._saveLocalQuestions(INITIAL_PERSONA_DRILL_QUESTIONS);

    try {
      const client = supabaseAdmin || supabase;
      // Thử upsert lên Supabase nếu có bảng
      const rows = INITIAL_PERSONA_DRILL_QUESTIONS.map((q) => ({
        id: q.id,
        persona_id: q.personaId,
        persona_name: q.personaName,
        topic: q.topic,
        question: q.question,
        criteria: q.criteria,
        difficulty: q.difficulty,
        time_limit_seconds: q.timeLimitSeconds,
        created_at: q.createdAt,
        updated_at: q.updatedAt,
      }));
      await client.from("persona_drill_questions").upsert(rows);
    } catch {}

    AuditLogService.logAction({
      action: "ADMIN_RESET_DRILL_QUESTIONS",
      category: "SYSTEM",
      component: "QuickDrillService",
      status: "SUCCESS",
      details: { count: INITIAL_PERSONA_DRILL_QUESTIONS.length },
    });

    return INITIAL_PERSONA_DRILL_QUESTIONS;
  },
};

export default QuickDrillService;

