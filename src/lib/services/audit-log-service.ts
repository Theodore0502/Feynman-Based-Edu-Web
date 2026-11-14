/**
 * File: src/lib/services/audit-log-service.ts
 * Mục đích: Dịch vụ Thu thập & Ghi nhận Toàn bộ Hoạt động & AI Telemetry (Audit & Activity Logging Engine).
 * Đặc điểm:
 *   1. Múi giờ chuẩn xác: Tất cả bản ghi đều gắn nhãn thời gian GMT+7 (Asia/Ho_Chi_Minh).
 *   2. Thu thập mọi đối tượng: Learner, Curator, Admin, Guest/Anonymous.
 *   3. Ghi nhận chi tiết: Token In (Prompt), Token Out (Output), Thời gian xử lý, Prompts, Outputs, Lỗi.
 *   4. Lưu trữ đa tầng (Multi-tier Storage): Supabase PostgreSQL + IndexedDB không giới hạn + LocalStorage xoay vòng + Memory Ring Buffer.
 *   5. Xuất đồng thời lên Console DevTools trình duyệt với huy hiệu định dạng trực quan.
 *   6. Tuân thủ: Tuyệt đối không dùng Icon trong UI.
 */

import { supabase, supabaseAdmin } from "@/lib/supabase";
import { AuditLogIndexedDB } from "./audit-log-indexeddb";

export type AuditCategory =
  | "AI_TELEMETRY"    // Cuộc gọi AI Gemini (Prompt, Output, Token in/out, Latency, Model)
  | "CURATION"        // Tải tài liệu, quét nhanh Fast Scan, bóc tách Feynman, thẩm định duyệt bài
  | "LEARNING"        // Phiên giảng Feynman, gửi lời giải thích, phản hồi AI, thấu suốt
  | "AUTH"            // Đăng nhập, đăng xuất, chuyển role, đăng ký
  | "UI_INTERACTION"  // Click nút bấm, tương tác modal, đóng mở panel, sao chép
  | "NAVIGATION"      // Chuyển trang, xem màn hình, điều hướng URL
  | "ERROR"           // Lỗi runtime, lỗi mạng, lỗi LLM timeout, exception
  | "SYSTEM";         // Đồng bộ CSDL, quản trị rubric, tác vụ nền

export interface AuditLogData {
  id?: string;
  userId?: string | null;
  userEmail?: string | null;
  userRole?: string;
  userName?: string | null;
  action: string;
  category: AuditCategory;
  path?: string;
  component?: string;
  details?: Record<string, any>;
  status?: "SUCCESS" | "FAILED" | "WARNING" | "PENDING";
  ipAddress?: string;
  userAgent?: string;
  createdAt?: string;
  createdAtGmt7?: string;
  skipConsole?: boolean;

  // Trường Đo Lường AI Telemetry & Inspection Cốt Lõi
  tokenIn?: number;          // Prompt tokens (Token In)
  tokenOut?: number;         // Completion/Candidates tokens (Token Out)
  totalTokens?: number;      // Tổng số tokens
  durationMs?: number;       // Thời gian xử lý (milliseconds)
  durationSeconds?: number;  // Thời gian xử lý (seconds)
  model?: string;            // Tên mô hình AI (gemini-3.1-flash-lite, etc.)
  prompt?: string;           // Toàn văn Prompt gửi đi
  output?: string;           // Toàn văn Output nhận về / kết quả
  errorSnippet?: string;     // Thông điệp lỗi rút gọn nếu có
}

export interface FormattedGMT7Time {
  iso: string;        // "2026-11-14T02:30:00.000+07:00"
  formatted: string;  // "14/11/2026 02:30:00 (GMT+7)"
  timeOnly: string;   // "02:30:00 GMT+7"
  timestampMs: number;
}

/**
 * Tính toán thời gian theo múi giờ Việt Nam (GMT+7)
 */
export function getGMT7Time(date: Date = new Date()): FormattedGMT7Time {
  const tzOffsetMinutes = 7 * 60; // +420 minutes
  const gmt7Date = new Date(date.getTime() + tzOffsetMinutes * 60 * 1000);

  const year = gmt7Date.getUTCFullYear();
  const month = String(gmt7Date.getUTCMonth() + 1).padStart(2, "0");
  const day = String(gmt7Date.getUTCDate()).padStart(2, "0");
  const hours = String(gmt7Date.getUTCHours()).padStart(2, "0");
  const minutes = String(gmt7Date.getUTCMinutes()).padStart(2, "0");
  const seconds = String(gmt7Date.getUTCSeconds()).padStart(2, "0");
  const millis = String(gmt7Date.getUTCMilliseconds()).padStart(3, "0");

  const iso = `${year}-${month}-${day}T${hours}:${minutes}:${seconds}.${millis}+07:00`;
  const formatted = `${day}/${month}/${year} ${hours}:${minutes}:${seconds} (GMT+7)`;
  const timeOnly = `${hours}:${minutes}:${seconds} GMT+7`;

  return {
    iso,
    formatted,
    timeOnly,
    timestampMs: date.getTime(),
  };
}

const STORAGE_AUDIT_KEY = "THEODORE_AUDIT_LOGS_V1";
const MAX_LOCAL_LOGS = 300;
const memoryLogs: AuditLogData[] = [];

// Hàng đợi bộ nhớ đệm phục vụ batch sync lên Supabase
const pendingBatchQueue: any[] = [];
let batchFlushTimer: any = null;
let isFlushing = false;

export const AuditLogService = {
  /**
   * Lấy thông tin người dùng hiện tại từ LocalStorage / Auth Store
   */
  getCurrentUserInfo(): {
    userId: string | null;
    userEmail: string | null;
    userRole: string;
    userName: string | null;
  } {
    if (typeof window === "undefined") {
      return {
        userId: "system",
        userEmail: "system@elis.edu.vn",
        userRole: "system",
        userName: "Hệ Thống Máy Chủ",
      };
    }

    try {
      // Đọc từ Zustand persistent store
      const authRaw = localStorage.getItem("elis_auth_user");
      if (authRaw) {
        const parsed = JSON.parse(authRaw);
        const user = parsed?.state?.user || parsed?.user || parsed;
        if (user && (user.email || user.id)) {
          return {
            userId: user.id || null,
            userEmail: user.email || null,
            userRole: user.role || "learner",
            userName: user.fullName || user.displayName || user.username || user.email,
          };
        }
      }
    } catch {
      // Bỏ qua lỗi parse
    }

    return {
      userId: null,
      userEmail: null,
      userRole: "guest",
      userName: "Khách Vãng Lai (Guest)",
    };
  },

  /**
   * Định dạng và in log trực tiếp lên Browser DevTools Console
   */
  printToConsole(entry: AuditLogData, gmt7: FormattedGMT7Time) {
    if (typeof console === "undefined") return;

    const brandStyle =
      "background: #1e1b4b; color: #818cf8; font-weight: 900; font-size: 10px; padding: 2px 6px; border-radius: 3px;";
    
    // Màu badge theo vai trò người dùng (Learner, Curator, Admin, Guest)
    let roleStyle = "background: #0284c7; color: #ffffff; font-weight: 800; font-size: 10px; padding: 2px 5px; border-radius: 3px;";
    const roleUpper = (entry.userRole || "GUEST").toUpperCase();
    if (roleUpper === "ADMIN") {
      roleStyle = "background: #7c3aed; color: #ffffff; font-weight: 900; font-size: 10px; padding: 2px 5px; border-radius: 3px;";
    } else if (roleUpper === "CURATOR") {
      roleStyle = "background: #d97706; color: #ffffff; font-weight: 800; font-size: 10px; padding: 2px 5px; border-radius: 3px;";
    } else if (roleUpper === "GUEST" || roleUpper === "ANONYMOUS") {
      roleStyle = "background: #475569; color: #e2e8f0; font-weight: 700; font-size: 10px; padding: 2px 5px; border-radius: 3px;";
    }

    const timeStyle = "color: #059669; font-weight: 800; font-size: 10px;";
    const catStyle = "color: #4f46e5; font-weight: 700; font-size: 11px;";
    const actionStyle = "color: #0f172a; font-weight: 900; font-size: 11px;";

    const tokenTag =
      entry.totalTokens != null && entry.totalTokens > 0
        ? ` [Tokens: In ${entry.tokenIn ?? 0} / Out ${entry.tokenOut ?? 0} = Total ${entry.totalTokens}]`
        : "";
    const durationTag = entry.durationMs != null ? ` (${entry.durationMs}ms)` : "";

    const logMessage = `%c[ELIS AUDIT]%c %c${gmt7.formatted}%c %c[${roleUpper}]%c %c[${entry.category}]%c %c${entry.action}%c ${entry.path || "/"}${tokenTag}${durationTag}`;

    const payloadObj = {
      ...entry.details,
      prompt: entry.prompt,
      output: entry.output,
      tokens: { in: entry.tokenIn, out: entry.tokenOut, total: entry.totalTokens },
      model: entry.model,
      durationMs: entry.durationMs,
    };

    if (entry.status === "FAILED") {
      console.error(
        logMessage,
        brandStyle,
        "",
        timeStyle,
        "",
        roleStyle,
        "",
        catStyle,
        "",
        "color: #dc2626; font-weight: 900;",
        "",
        payloadObj
      );
    } else if (entry.status === "WARNING") {
      console.warn(
        logMessage,
        brandStyle,
        "",
        timeStyle,
        "",
        roleStyle,
        "",
        catStyle,
        "",
        "color: #d97706; font-weight: 900;",
        "",
        payloadObj
      );
    } else {
      console.log(
        logMessage,
        brandStyle,
        "",
        timeStyle,
        "",
        roleStyle,
        "",
        catStyle,
        "",
        actionStyle,
        "",
        payloadObj
      );
    }
  },

  /**
   * Ghi nhận một hành vi vào Hệ thống Log Kiểm Toán & Telemetry
   */
  async logAction(data: AuditLogData): Promise<AuditLogData> {
    const now = new Date();
    const gmt7 = getGMT7Time(now);
    const currentUser = this.getCurrentUserInfo();

    // Trích xuất hoặc đồng bộ tokens và metrics
    const details = data.details || {};
    const tokenIn = data.tokenIn ?? details.tokenIn ?? details.tokens?.prompt;
    const tokenOut = data.tokenOut ?? details.tokenOut ?? details.tokens?.candidates;
    const totalTokens = data.totalTokens ?? details.totalTokens ?? details.tokens?.total ?? (tokenIn != null && tokenOut != null ? tokenIn + tokenOut : undefined);
    const durationMs = data.durationMs ?? details.durationMs;
    const durationSeconds = data.durationSeconds ?? (durationMs != null ? Number((durationMs / 1000).toFixed(2)) : undefined);
    const model = data.model ?? details.model;
    const prompt = data.prompt ?? details.prompt;
    const output = data.output ?? details.output ?? details.response;
    const errorSnippet = data.errorSnippet ?? (data.status === "FAILED" ? (details.error?.message || String(details.error || "")) : undefined);

    const record: AuditLogData = {
      id: data.id || `audit_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      userId: data.userId !== undefined ? data.userId : currentUser.userId,
      userEmail: data.userEmail !== undefined ? data.userEmail : currentUser.userEmail,
      userRole: data.userRole || currentUser.userRole,
      userName: data.userName !== undefined ? data.userName : currentUser.userName,
      action: data.action,
      category: data.category,
      path: data.path || (typeof window !== "undefined" ? window.location.pathname : "/"),
      component: data.component || "UnknownComponent",
      details,
      status: data.status || "SUCCESS",
      userAgent: typeof navigator !== "undefined" ? navigator.userAgent : "Node.js",
      createdAt: now.toISOString(),
      createdAtGmt7: gmt7.iso,
      tokenIn,
      tokenOut,
      totalTokens,
      durationMs,
      durationSeconds,
      model,
      prompt,
      output,
      errorSnippet,
    };

    // 1. In lên Console Web DevTools với màu sắc và múi giờ GMT+7
    if (!data.skipConsole) {
      this.printToConsole(record, gmt7);
    }

    // 2. Lưu vào Memory Ring Buffer
    memoryLogs.unshift(record);
    if (memoryLogs.length > 500) {
      memoryLogs.pop();
    }

    // 3. Lưu vào IndexedDB (Lưu trữ dung lượng không giới hạn cho prompt/output dài)
    try {
      AuditLogIndexedDB.saveLog(record);
    } catch {
      // Bỏ qua lỗi
    }

    // 4. Lưu trữ xoay vòng vào LocalStorage để xem ngoại tuyến hoặc fallback nhanh
    if (typeof window !== "undefined" && window.localStorage) {
      try {
        const stored = localStorage.getItem(STORAGE_AUDIT_KEY);
        const list: AuditLogData[] = stored ? JSON.parse(stored) : [];
        
        // Tạo bản copy an toàn cho localStorage (giới hạn dung lượng chuỗi nếu quá lớn)
        const safeStorageRecord = {
          ...record,
          prompt: record.prompt && record.prompt.length > 1000 ? record.prompt.slice(0, 1000) + "..." : record.prompt,
          output: record.output && record.output.length > 1000 ? record.output.slice(0, 1000) + "..." : record.output,
        };

        list.unshift(safeStorageRecord);
        if (list.length > MAX_LOCAL_LOGS) list.pop();
        localStorage.setItem(STORAGE_AUDIT_KEY, JSON.stringify(list));
      } catch {
        // Bỏ qua lỗi quota storage
      }
    }

    // 5. Đưa vào hàng đợi để gửi lên Supabase
    this.enqueueForSupabase(record);

    return record;
  },

  /**
   * Phương thức chuyên biệt: Ghi nhận cuộc gọi AI / Gemini Telemetry
   */
  logAITelemetry(data: {
    action: string;
    model: string;
    prompt: string;
    output: string;
    tokenIn: number;
    tokenOut: number;
    durationMs: number;
    status?: "SUCCESS" | "FAILED";
    component?: string;
    path?: string;
    error?: any;
    metadata?: Record<string, any>;
  }): Promise<AuditLogData> {
    const totalTokens = (data.tokenIn || 0) + (data.tokenOut || 0);
    const durationSeconds = Number(((data.durationMs || 0) / 1000).toFixed(2));

    return this.logAction({
      action: data.action,
      category: "AI_TELEMETRY",
      component: data.component || "GEMINI_LLM_SERVICE",
      path: data.path,
      status: data.error ? "FAILED" : (data.status || "SUCCESS"),
      tokenIn: data.tokenIn,
      tokenOut: data.tokenOut,
      totalTokens,
      durationMs: data.durationMs,
      durationSeconds,
      model: data.model,
      prompt: data.prompt,
      output: data.output,
      errorSnippet: data.error ? (data.error.message || String(data.error)) : undefined,
      details: {
        model: data.model,
        tokenIn: data.tokenIn,
        tokenOut: data.tokenOut,
        totalTokens,
        durationMs: data.durationMs,
        durationSeconds,
        prompt: data.prompt,
        output: data.output,
        error: data.error ? { message: data.error.message, stack: data.error.stack } : undefined,
        ...data.metadata,
      },
    });
  },

  /**
   * Đưa bản ghi vào hàng đợi ghi Supabase (Batching 800ms để tối ưu kết nối)
   */
  enqueueForSupabase(record: AuditLogData) {
    const supabasePayload = {
      user_id: record.userId || null,
      user_email: record.userEmail || null,
      user_role: record.userRole || "guest",
      user_name: record.userName || null,
      action: record.action,
      category: record.category,
      path: record.path || null,
      component: record.component || null,
      details: {
        ...record.details,
        token_in: record.tokenIn,
        token_out: record.tokenOut,
        total_tokens: record.totalTokens,
        duration_ms: record.durationMs,
        model: record.model,
        prompt: record.prompt,
        output: record.output,
        error_snippet: record.errorSnippet,
      },
      status: record.status || "SUCCESS",
      user_agent: record.userAgent || null,
      created_at: record.createdAt,
      created_at_gmt7: record.createdAtGmt7,
    };

    pendingBatchQueue.push(supabasePayload);

    // Nếu các hành động đặc biệt quan trọng, flush ngay lập tức
    const highPriorityActions = [
      "UPLOAD_MATERIAL",
      "START_EXTRACTION",
      "FAST_DOCUMENT_SCAN",
      "CURATOR_APPROVE",
      "CURATOR_REJECT",
      "USER_LOGIN",
      "USER_LOGOUT",
      "FEYNMAN_TRIAL_MASTERED",
      "GENERATE_CONTENT_ERROR",
    ];

    if (highPriorityActions.includes(record.action) || record.category === "AI_TELEMETRY" || record.status === "FAILED") {
      this.flushQueueToSupabase();
      return;
    }

    // Với các hành động thông thường, gom lại gửi sau 800ms
    if (batchFlushTimer) clearTimeout(batchFlushTimer);
    batchFlushTimer = setTimeout(() => {
      this.flushQueueToSupabase();
    }, 800);
  },

  /**
   * Đồng bộ hàng đợi lên bảng `audit_logs` trên Supabase
   */
  async flushQueueToSupabase() {
    if (isFlushing || pendingBatchQueue.length === 0) return;
    isFlushing = true;

    const batch = pendingBatchQueue.splice(0, pendingBatchQueue.length);

    try {
      const client = supabaseAdmin || supabase;
      const { error } = await client.from("audit_logs").insert(batch);

      if (error) {
        if (!error.message.includes("Could not find the table") && error.code !== "42P01") {
          console.warn("[ELIS AUDIT] Cảnh báo đồng bộ Supabase:", error.message);
        }
      }
    } catch {
      // Không để lỗi mạng làm gián đoạn ứng dụng
    } finally {
      isFlushing = false;
    }
  },

  /**
   * Lấy danh sách log hợp nhất từ Supabase, IndexedDB, LocalStorage và Memory
   */
  async getRecentLogs(limit: number = 200, category?: AuditCategory): Promise<AuditLogData[]> {
    const logMap = new Map<string, AuditLogData>();

    // 1. Lấy từ In-Memory
    for (const mem of memoryLogs) {
      if (mem.id) logMap.set(mem.id, mem);
    }

    // 2. Lấy từ IndexedDB
    try {
      const idbLogs = await AuditLogIndexedDB.getAllLogs(limit * 2);
      for (const idb of idbLogs) {
        if (idb.id && !logMap.has(idb.id)) {
          logMap.set(idb.id, idb);
        }
      }
    } catch {}

    // 3. Lấy từ LocalStorage
    if (typeof window !== "undefined" && window.localStorage) {
      try {
        const stored = localStorage.getItem(STORAGE_AUDIT_KEY);
        if (stored) {
          const list: AuditLogData[] = JSON.parse(stored);
          for (const l of list) {
            if (l.id && !logMap.has(l.id)) {
              logMap.set(l.id, l);
            }
          }
        }
      } catch {}
    }

    // 4. Lấy từ Supabase (nếu bảng tồn tại)
    try {
      let query = supabase
        .from("audit_logs")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(limit);

      if (category) {
        query = query.eq("category", category);
      }

      const { data, error } = await query;

      if (!error && data && data.length > 0) {
        for (const d of data) {
          const det = d.details || {};
          const record: AuditLogData = {
            id: d.id,
            userId: d.user_id,
            userEmail: d.user_email,
            userRole: d.user_role,
            userName: d.user_name,
            action: d.action,
            category: d.category,
            path: d.path,
            component: d.component,
            details: det,
            status: d.status,
            userAgent: d.user_agent,
            createdAt: d.created_at,
            createdAtGmt7: d.created_at_gmt7,
            tokenIn: d.token_in ?? det.token_in ?? det.tokenIn,
            tokenOut: d.token_out ?? det.token_out ?? det.tokenOut,
            totalTokens: d.total_tokens ?? det.total_tokens ?? det.totalTokens,
            durationMs: d.duration_ms ?? det.duration_ms ?? det.durationMs,
            durationSeconds: det.durationSeconds ?? (det.durationMs ? Number((det.durationMs / 1000).toFixed(2)) : undefined),
            model: d.model ?? det.model,
            prompt: d.prompt ?? det.prompt,
            output: d.output ?? det.output,
            errorSnippet: det.error_snippet || det.errorSnippet,
          };
          logMap.set(d.id, record);
        }
      }
    } catch {}

    // Sắp xếp giảm dần theo thời gian
    let allLogs = Array.from(logMap.values()).sort((a, b) => {
      const timeA = new Date(a.createdAt || 0).getTime();
      const timeB = new Date(b.createdAt || 0).getTime();
      return timeB - timeA;
    });

    if (category) {
      allLogs = allLogs.filter((l) => l.category === category);
    }

    return allLogs.slice(0, limit);
  },

  /**
   * Tạo sẵn một bộ dữ liệu kiểm thử thực tế phong phú nếu hệ thống chưa có đủ log
   */
  async seedSampleLogs(): Promise<void> {
    const samples: AuditLogData[] = [
      {
        action: "FAST_DOCUMENT_SCAN",
        category: "AI_TELEMETRY",
        component: "FastDocumentScanner",
        path: "/materials/upload",
        status: "SUCCESS",
        model: "gemini-3.1-flash-lite",
        durationMs: 4210,
        durationSeconds: 4.21,
        tokenIn: 8120,
        tokenOut: 799,
        totalTokens: 8919,
        prompt: `BẠN LÀ CHUYÊN GIA THẨM ĐỊNH HỌC THUẬT VÀ PHÂN LOẠI TRI THỨC KHOA HỌC...\nNội dung văn bản: Báo cáo thực tập tốt nghiệp: Nghiên cứu Kiến trúc RAG và xây dựng Chatbot hỏi đáp thông minh...`,
        output: JSON.stringify(
          {
            isLearningMaterial: true,
            materialType: "thesis_research",
            materialTypeLabel: "Báo cáo thực tập tốt nghiệp",
            confidenceScore: 0.95,
            suggestedTitle: "Kiến Trúc RAG & Chatbot Hỏi Đáp Thông Minh",
            relatedDomains: [
              { domainId: "dom_it", domainName: "Công Nghệ Thông Tin", percentage: 65, isPrimary: true },
              { domainId: "dom_cs", domainName: "Khoa Học Máy Tính", percentage: 35, isPrimary: false },
            ],
            relatedSubjects: [
              { subjectId: "sub_ai", subjectName: "Trí Tuệ Nhân Tạo & Học Máy", percentage: 70, isPrimary: true },
              { subjectId: "sub_se", subjectName: "Kiến Trúc Phần Mềm & Thiết Kế Hệ Thống", percentage: 30, isPrimary: false },
            ],
            conciseReview: "Báo cáo nghiên cứu kiến trúc RAG, phương pháp hybrid retrieval và kỹ thuật tích hợp LLM nhằm xây dựng chatbot hỏi đáp văn bản chính xác.",
            keyKnowledgePoints: [
              "Kiến trúc Retrieval-Augmented Generation (RAG)",
              "Cơ sở dữ liệu Vector Database & Kỹ thuật Embedding",
              "Kỹ thuật Hybrid Search (Keyword + Semantic)",
              "Mô hình ngôn ngữ lớn (LLM) & Agent Tool Calling",
              "Kỹ thuật Re-ranking với Cross-Encoder",
            ],
            suggestedLearningGoal: "Nắm bắt trọn bộ kiến thức cốt lõi về kiến trúc RAG, cơ chế truy vấn dữ liệu ngữ nghĩa và quy trình triển khai chatbot hỏi đáp thông minh.",
          },
          null,
          2
        ),
        details: {
          fileName: "Bao_cao_thuc_tap_tot_nghiep_v3.docx",
          fileSizeBytes: 248102,
          wordCount: 19413,
        },
      },
      {
        action: "FEYNMAN_STAGE_TURN",
        category: "AI_TELEMETRY",
        component: "FeynmanOrchestrator",
        path: "/stage/live-demo",
        status: "SUCCESS",
        model: "gemini-3.1-flash-lite",
        durationMs: 1450,
        durationSeconds: 1.45,
        tokenIn: 1250,
        tokenOut: 320,
        totalTokens: 1570,
        prompt: `Học viên giải thích: "Mạng nơ-ron tích chập giống như việc rê một chiếc kính lúp nhỏ khắp bức ảnh để tìm các đặc trưng góc cạnh và hoa văn."`,
        output: JSON.stringify(
          {
            personaReply: "Tuyệt vời! Ẩn dụ chiếc kính lúp rất trực quan. Nhưng khi rê kính lúp qua mép ảnh, làm thế nào để kính lúp không bị rơi ra ngoài rìa bức ảnh?",
            currentClarityScore: 88,
            detectedAnalogy: "Chiếc kính lúp nhỏ rê khắp bức ảnh",
            jargonDetected: [],
            logicGaps: [{ gapDescription: "Chưa đề cập cơ chế Padding xử lý viền ảnh" }],
          },
          null,
          2
        ),
        details: {
          turnIndex: 2,
          personaId: "child_10yo",
          clarityScore: 88,
        },
      },
      {
        action: "USER_LOGIN",
        category: "AUTH",
        component: "AuthAndOnboarding",
        path: "/auth",
        status: "SUCCESS",
        details: {
          method: "DEMO_PRECONFIGURED",
          role: "admin",
          email: "admin@elis.edu.vn",
        },
      },
      {
        action: "PAGE_VIEW",
        category: "NAVIGATION",
        component: "RouterNavigation",
        path: "/materials/upload",
        status: "SUCCESS",
        details: {
          pageTitle: "Trung Tâm Tải Lên & Quét Nhanh Tài Liệu | Elis",
        },
      },
      {
        action: "CLICK_BUTTON",
        category: "UI_INTERACTION",
        component: "MaterialUploadHub",
        path: "/materials/upload",
        status: "SUCCESS",
        details: {
          element: "button",
          label: "Quét Lại AI",
        },
      },
      {
        action: "RUNTIME_ERROR",
        category: "ERROR",
        component: "GlobalWindowErrorHandler",
        path: "/topics",
        status: "FAILED",
        errorSnippet: "ResizeObserver loop completed with undelivered notifications",
        details: {
          message: "ResizeObserver loop completed with undelivered notifications",
          lineno: 0,
        },
      },
      {
        action: "ADMIN_SAVE_RUBRIC",
        category: "SYSTEM",
        component: "AdminRubricStudio",
        path: "/admin/rubrics",
        status: "SUCCESS",
        details: {
          rubricKey: "CLARITY_THRESHOLD",
          oldValue: 75,
          newValue: 80,
        },
      },
    ];

    for (const s of samples) {
      await this.logAction(s);
    }
  },

  /**
   * Xóa sạch log trong bộ nhớ đệm và IndexedDB
   */
  async clearAllLogs(): Promise<void> {
    memoryLogs.length = 0;
    pendingBatchQueue.length = 0;

    if (typeof window !== "undefined" && window.localStorage) {
      localStorage.removeItem(STORAGE_AUDIT_KEY);
    }

    try {
      await AuditLogIndexedDB.clearLogs();
    } catch {}

    console.log("%c[ELIS AUDIT] Đã dọn dẹp sạch nhật ký cục bộ và IndexedDB.", "color: #10b981; font-weight: bold;");
  },
};

// Đăng ký tiện ích tra cứu trực tiếp trên Browser DevTools Console
if (typeof window !== "undefined") {
  (window as any).__ELIS_AUDIT__ = {
    getLogs: (limit: number = 100) => AuditLogService.getRecentLogs(limit),
    printTable: async (limit: number = 30) => {
      const logs = await AuditLogService.getRecentLogs(limit);
      const tableData = logs.map((l) => ({
        "GMT+7 Time": l.createdAtGmt7 ? l.createdAtGmt7.split("T")[1]?.slice(0, 8) + " +07" : "-",
        Role: (l.userRole || "GUEST").toUpperCase(),
        User: l.userEmail || l.userName || "anonymous",
        Category: l.category,
        Action: l.action,
        "In/Out Tok": l.totalTokens != null ? `${l.tokenIn ?? 0} / ${l.tokenOut ?? 0}` : "-",
        Duration: l.durationMs != null ? `${l.durationMs}ms` : "-",
        Status: l.status,
      }));
      console.table(tableData);
      return `Hiển thị ${logs.length} bản ghi kiểm toán gần nhất (Múi giờ GMT+7)`;
    },
    exportJSON: async () => {
      const logs = await AuditLogService.getRecentLogs(500);
      const str = JSON.stringify(logs, null, 2);
      console.log(str);
      return str;
    },
    seedSamples: () => AuditLogService.seedSampleLogs(),
    flush: () => AuditLogService.flushQueueToSupabase(),
    clear: () => AuditLogService.clearAllLogs(),
    help: () => {
      console.log(
        "%c[ELIS AUDIT SYSTEM - MÚI GIỜ GMT+7] Hướng dẫn tra cứu trong DevTools Console:",
        "background: #1e1b4b; color: #818cf8; font-weight: bold; padding: 3px 8px; border-radius: 4px;"
      );
      console.log("👉 %c__ELIS_AUDIT__.printTable(limit?)%c : In bảng console.table kèm tokens, time và user", "color: #3b82f6; font-weight: bold;", "");
      console.log("👉 %c__ELIS_AUDIT__.getLogs(limit?)%c : Lấy danh sách Object bản ghi nhật ký", "color: #3b82f6; font-weight: bold;", "");
      console.log("👉 %c__ELIS_AUDIT__.exportJSON()%c : Xuất toàn bộ log ra JSON", "color: #10b981; font-weight: bold;", "");
      console.log("👉 %c__ELIS_AUDIT__.seedSamples()%c : Nạp dữ liệu kiểm thử phong phú", "color: #8b5cf6; font-weight: bold;", "");
      console.log("👉 %c__ELIS_AUDIT__.flush()%c : Ép gửi toàn bộ log tồn đọng lên Supabase", "color: #f59e0b; font-weight: bold;", "");
      console.log("👉 %c__ELIS_AUDIT__.clear()%c : Xóa bộ nhớ log cục bộ và IndexedDB", "color: #ef4444; font-weight: bold;", "");
    },
  };

  console.log(
    "%c[ELIS AUDIT SYSTEM - GMT+7 KÍCH HOẠT]%c Mọi hành động trên web (Token in/out, Gemini Prompt/Output, Clicks, Navigation, Errors) đều được ghi nhận tự động. Gõ %c__ELIS_AUDIT__.printTable()%c để xem.",
    "background: #1e1b4b; color: #34d399; font-weight: 800; font-size: 11px; padding: 3px 8px; border-radius: 4px;",
    "color: #1e293b; font-weight: 600; font-size: 11px; margin-left: 6px;",
    "color: #3b82f6; font-weight: bold; text-decoration: underline;",
    "color: #1e293b;"
  );
}

export default AuditLogService;
