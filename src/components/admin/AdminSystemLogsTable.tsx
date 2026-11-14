/**
 * File: src/components/admin/AdminSystemLogsTable.tsx
 * Mục đích: Bảng Kiểm Tra Nhật Ký Hệ Thống & AI Telemetry Toàn Sàn dành riêng cho Ban Quản Trị (Admin Moderator).
 * Chức năng chính:
 *   1. Hiển thị dạng bảng (Table view) tất cả các sự kiện xảy ra trên web (Toàn bộ Log).
 *   2. Kiểm tra chi tiết: Token In (Prompt Tokens), Token Out (Output Tokens), Thời gian (GMT+7 & Latency), User, Prompts và Outputs.
 *   3. Bộ lọc cụm đặc thù (Specialized Cluster Filters): AI Telemetry, Tài liệu & Bóc tách, Giảng đài Feynman, Người dùng & Xác thực, Tương tác UI, Điều hướng, Lỗi.
 *   4. Bộ lọc phụ trợ: Tìm kiếm từ khóa toàn văn, lọc theo Vai trò, Trạng thái, Khoảng thời gian, Lọc có Token.
 *   5. Hộp kiểm tra toàn diện (Inspection Desk): Xem toàn văn Prompts, Outputs, Thông số mạng, và xuất JSON/CSV.
 *   6. Tuân thủ: Quy chuẩn Zero-Icons (hoàn toàn dùng Typography, Badges màu Tailwind và ký tự phân cách chuẩn mực).
 */

import React, { useState, useEffect, useMemo, useRef } from "react";
import { toast } from "sonner";
import { AuditLogService, AuditLogData, AuditCategory } from "@/lib/services/audit-log-service";
import { useAuthStore } from "@/hooks/useAuthStore";

type ClusterFilterType = "ALL" | AuditCategory;

interface ClusterPreset {
  key: ClusterFilterType;
  label: string;
  badgeColor: string;
  desc: string;
}

const CLUSTER_PRESETS: ClusterPreset[] = [
  { key: "ALL", label: "TẤT CẢ NHẬT KÝ", badgeColor: "bg-slate-800 text-white", desc: "Mọi sự kiện trên toàn sàn" },
  { key: "AI_TELEMETRY", label: "AI & LLM TELEMETRY", badgeColor: "bg-purple-700 text-white", desc: "Đo lường Token In/Out, Gemini Prompts & Outputs" },
  { key: "CURATION", label: "TÀI LIỆU & BÓC TÁCH", badgeColor: "bg-blue-700 text-white", desc: "Upload, Fast Scan, Multi-label, Curation" },
  { key: "LEARNING", label: "GIẢNG ĐÀI FEYNMAN", badgeColor: "bg-emerald-700 text-white", desc: "Lượt đối thoại Socratic, Độ sáng rõ, Thấu suốt" },
  { key: "AUTH", label: "NGƯỜI DÙNG & XÁC THỰC", badgeColor: "bg-amber-700 text-white", desc: "Đăng nhập, Đăng xuất, Chuyển vai trò" },
  { key: "UI_INTERACTION", label: "TƯƠNG TÁC GIAO DIỆN", badgeColor: "bg-indigo-700 text-white", desc: "Clicks, Nút bấm, Modals, Bảng điều khiển" },
  { key: "NAVIGATION", label: "ĐIỀU HƯỚNG TRANG", badgeColor: "bg-cyan-700 text-white", desc: "Chuyển trang, Page Views, Route changes" },
  { key: "ERROR", label: "LỖI & BẤT THƯỜNG", badgeColor: "bg-rose-700 text-white", desc: "Runtime errors, Exception, LLM timeout" },
  { key: "SYSTEM", label: "QUẢN TRỊ & HỆ THỐNG", badgeColor: "bg-slate-600 text-white", desc: "Cấu hình Rubric, CSDL, Tác vụ nền" },
];

export const AdminSystemLogsTable: React.FC = () => {
  const { user } = useAuthStore();
  const [logs, setLogs] = useState<AuditLogData[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [activeCluster, setActiveCluster] = useState<ClusterFilterType>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedRole, setSelectedRole] = useState<string>("ALL");
  const [selectedStatus, setSelectedStatus] = useState<string>("ALL");
  const [selectedTimeRange, setSelectedTimeRange] = useState<string>("ALL");
  const [onlyTokenCalls, setOnlyTokenCalls] = useState<boolean>(false);
  const [autoRefreshInterval, setAutoRefreshInterval] = useState<number>(0); // 0 = tắt, 5, 10, 30s
  const [pageSize, setPageSize] = useState<number>(25);
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Inspection Drawer & Quick View Modals
  const [inspectingLog, setInspectingLog] = useState<AuditLogData | null>(null);
  const [activeInspectionTab, setActiveInspectionTab] = useState<"OVERVIEW" | "PROMPT" | "OUTPUT" | "RAW_JSON">("OVERVIEW");
  const [quickViewer, setQuickViewer] = useState<{ type: "PROMPT" | "OUTPUT"; title: string; content: string } | null>(null);

  const autoRefreshTimerRef = useRef<any>(null);

  // Tải dữ liệu log
  const loadLogs = async (showToast: boolean = false) => {
    setIsLoading(true);
    try {
      const fetched = await AuditLogService.getRecentLogs(300);
      setLogs(fetched);
      if (showToast) {
        toast.success(`Đã tải ${fetched.length} bản ghi nhật ký hệ thống mới nhất.`);
      }
    } catch {
      toast.error("Không thể tải danh sách log hệ thống.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadLogs(false);
  }, []);

  // Xử lý Auto-refresh
  useEffect(() => {
    if (autoRefreshTimerRef.current) {
      clearInterval(autoRefreshTimerRef.current);
      autoRefreshTimerRef.current = null;
    }

    if (autoRefreshInterval > 0) {
      autoRefreshTimerRef.current = setInterval(() => {
        loadLogs(false);
      }, autoRefreshInterval * 1000);
    }

    return () => {
      if (autoRefreshTimerRef.current) {
        clearInterval(autoRefreshTimerRef.current);
      }
    };
  }, [autoRefreshInterval]);

  // Bộ lọc dữ liệu đa chiều
  const filteredLogs = useMemo(() => {
    let result = [...logs];

    // 1. Lọc theo Cụm đặc thù (Cluster Quick Pill)
    if (activeCluster !== "ALL") {
      result = result.filter((l) => l.category === activeCluster);
    }

    // 2. Lọc theo Vai trò
    if (selectedRole !== "ALL") {
      result = result.filter((l) => (l.userRole || "guest").toLowerCase() === selectedRole.toLowerCase());
    }

    // 3. Lọc theo Trạng thái
    if (selectedStatus !== "ALL") {
      result = result.filter((l) => l.status === selectedStatus);
    }

    // 4. Lọc chỉ tác vụ có Token
    if (onlyTokenCalls) {
      result = result.filter((l) => (l.totalTokens != null && l.totalTokens > 0) || (l.tokenIn != null && l.tokenIn > 0));
    }

    // 5. Lọc theo Khoảng thời gian
    if (selectedTimeRange !== "ALL") {
      const now = Date.now();
      let limitMs = 0;
      if (selectedTimeRange === "15M") limitMs = 15 * 60 * 1000;
      else if (selectedTimeRange === "1H") limitMs = 60 * 60 * 1000;
      else if (selectedTimeRange === "24H") limitMs = 24 * 60 * 60 * 1000;
      else if (selectedTimeRange === "7D") limitMs = 7 * 24 * 60 * 60 * 1000;

      if (limitMs > 0) {
        result = result.filter((l) => {
          const logTime = new Date(l.createdAt || 0).getTime();
          return now - logTime <= limitMs;
        });
      }
    }

    // 6. Tìm kiếm từ khóa toàn diện (Action, Prompt, Output, User, Path, Component, Error)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter((l) => {
        return (
          l.action.toLowerCase().includes(q) ||
          (l.userEmail && l.userEmail.toLowerCase().includes(q)) ||
          (l.userName && l.userName.toLowerCase().includes(q)) ||
          (l.path && l.path.toLowerCase().includes(q)) ||
          (l.component && l.component.toLowerCase().includes(q)) ||
          (l.model && l.model.toLowerCase().includes(q)) ||
          (l.prompt && l.prompt.toLowerCase().includes(q)) ||
          (l.output && l.output.toLowerCase().includes(q)) ||
          (l.errorSnippet && l.errorSnippet.toLowerCase().includes(q)) ||
          (l.details && JSON.stringify(l.details).toLowerCase().includes(q))
        );
      });
    }

    return result;
  }, [logs, activeCluster, selectedRole, selectedStatus, selectedTimeRange, onlyTokenCalls, searchQuery]);

  // Phân trang dữ liệu
  const paginatedLogs = useMemo(() => {
    if (pageSize === -1) return filteredLogs;
    const startIndex = (currentPage - 1) * pageSize;
    return filteredLogs.slice(startIndex, startIndex + pageSize);
  }, [filteredLogs, currentPage, pageSize]);

  const totalPages = pageSize === -1 ? 1 : Math.ceil(filteredLogs.length / pageSize) || 1;

  // Tính toán số liệu thống kê Telemetry
  const stats = useMemo(() => {
    let totalTokenIn = 0;
    let totalTokenOut = 0;
    let totalDurationMs = 0;
    let durationCount = 0;
    let errorCount = 0;

    for (const l of filteredLogs) {
      if (l.tokenIn) totalTokenIn += l.tokenIn;
      if (l.tokenOut) totalTokenOut += l.tokenOut;
      if (l.durationMs) {
        totalDurationMs += l.durationMs;
        durationCount += 1;
      }
      if (l.status === "FAILED") {
        errorCount += 1;
      }
    }

    const avgDuration = durationCount > 0 ? (totalDurationMs / durationCount / 1000).toFixed(2) : "0.00";
    const successRate = filteredLogs.length > 0 ? Math.round(((filteredLogs.length - errorCount) / filteredLogs.length) * 100) : 100;

    return {
      totalLogs: filteredLogs.length,
      totalTokenIn,
      totalTokenOut,
      totalTokens: totalTokenIn + totalTokenOut,
      avgDurationSeconds: avgDuration,
      successRate,
      errorCount,
    };
  }, [filteredLogs]);

  // Thao tác Copy chuỗi an toàn
  const copyToClipboard = (text: string, label: string) => {
    if (!navigator.clipboard) {
      toast.error("Trình duyệt không hỗ trợ clipboard.");
      return;
    }
    navigator.clipboard.writeText(text);
    toast.success(`Đã sao chép ${label} vào bộ nhớ tạm!`);
  };

  // Xuất file JSON
  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(filteredLogs, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `theodore_system_logs_${new Date().toISOString().slice(0, 19).replace(/[:T]/g, "_")}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    toast.success(`Đã xuất ${filteredLogs.length} bản ghi log ra tệp JSON thành công!`);
  };

  // Xuất file CSV
  const handleExportCSV = () => {
    const headers = ["ID", "Thời gian GMT+7", "Vai trò", "Email / User", "Cụm danh mục", "Hành động", "Đường dẫn", "Token In", "Token Out", "Tổng Tokens", "Thời gian xử lý (ms)", "Mô hình", "Trạng thái"];
    const rows = filteredLogs.map((l) => [
      `"${l.id || ""}"`,
      `"${l.createdAtGmt7 || l.createdAt || ""}"`,
      `"${l.userRole || "guest"}"`,
      `"${l.userEmail || l.userName || "anonymous"}"`,
      `"${l.category}"`,
      `"${l.action}"`,
      `"${l.path || ""}"`,
      l.tokenIn ?? 0,
      l.tokenOut ?? 0,
      l.totalTokens ?? 0,
      l.durationMs ?? 0,
      `"${l.model || ""}"`,
      `"${l.status || "SUCCESS"}"`,
    ]);

    const csvContent = "data:text/csv;charset=utf-8,\uFEFF" + [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `theodore_system_logs_${new Date().toISOString().slice(0, 19).replace(/[:T]/g, "_")}.csv`);
    document.body.appendChild(link);
    link.click();
    link.remove();
    toast.success(`Đã xuất ${filteredLogs.length} bản ghi log ra tệp CSV thành công!`);
  };

  // Nạp log mẫu kiểm thử
  const handleSeedSamples = async () => {
    setIsLoading(true);
    await AuditLogService.seedSampleLogs();
    await loadLogs(false);
    toast.success("Đã nạp bộ dữ liệu kiểm thử thực tế phong phú thành công!");
  };

  // Xóa toàn bộ log
  const handleClearLogs = async () => {
    if (window.confirm("Bạn có chắc chắn muốn xóa sạch toàn bộ bản ghi log trong bộ nhớ cục bộ và IndexedDB không?")) {
      await AuditLogService.clearAllLogs();
      await loadLogs(false);
      toast.info("Đã dọn dẹp sạch nhật ký hệ thống.");
    }
  };

  return (
    <div className="space-y-4 w-full">
      {/* 1. Header Bar & Telemetry Overview */}
      <div className="bg-white rounded-3xl p-5 border border-slate-200/90 shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase tracking-wider bg-purple-100 text-purple-800 border border-purple-200">
                ADMIN AUDIT & TELEMETRY
              </span>
              <span className="text-xs font-bold text-slate-400">•</span>
              <span className="text-xs font-semibold text-slate-500">
                Múi giờ chuẩn: GMT+7 (Asia/Ho_Chi_Minh)
              </span>
            </div>
            <h1 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
              Bảng Nhật Ký Hoạt Động & Đo Lường Hệ Thống (System Logs Table)
            </h1>
            <p className="text-xs text-slate-500 leading-relaxed max-w-3xl">
              Thu thập và giám sát toàn diện mọi sự kiện trên web: Token In / Out của LLM, thời gian xử lý, người dùng, toàn văn prompts & outputs, tải tài liệu, xác thực và lỗi hệ thống.
            </p>
          </div>

          {/* Quick Actions Bar */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Auto refresh select */}
            <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-xl border border-slate-200 text-xs">
              <span className="text-[11px] font-bold text-slate-500">Tự động:</span>
              <select
                aria-label="Tần suất tự động làm mới nhật ký"
                value={autoRefreshInterval}
                onChange={(e) => setAutoRefreshInterval(Number(e.target.value))}
                className="bg-transparent font-bold text-slate-800 outline-none cursor-pointer"
              >
                <option value={0}>Tắt</option>
                <option value={5}>5 giây</option>
                <option value={10}>10 giây</option>
                <option value={30}>30 giây</option>
              </select>
            </div>

            <button
              type="button"
              onClick={() => loadLogs(true)}
              className="px-3 py-1.5 rounded-xl bg-purple-50 text-purple-700 hover:bg-purple-100 border border-purple-200 text-xs font-bold transition-all cursor-pointer"
            >
              [LÀM MỚI]
            </button>

            <button
              type="button"
              onClick={handleExportJSON}
              className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all cursor-pointer"
            >
              [XUẤT JSON]
            </button>

            <button
              type="button"
              onClick={handleExportCSV}
              className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all cursor-pointer"
            >
              [XUẤT CSV]
            </button>

            <button
              type="button"
              onClick={handleSeedSamples}
              className="px-3 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-200 text-xs font-bold transition-all cursor-pointer"
              title="Tạo các bản ghi log đa dạng mẫu để kiểm tra tính năng lọc và xem prompt/output"
            >
              [NẠP LOG MẪU]
            </button>

            <button
              type="button"
              onClick={handleClearLogs}
              className="px-2.5 py-1.5 rounded-xl text-rose-600 hover:bg-rose-50 border border-rose-200 text-xs font-bold transition-all cursor-pointer"
            >
              [XÓA SẠCH]
            </button>
          </div>
        </div>

        {/* 2. Telemetry Stat Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-2 border-t border-slate-100">
          <div className="p-3 bg-slate-50/80 rounded-2xl border border-slate-200/80">
            <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">
              Tổng Sự Kiện
            </span>
            <span className="text-lg font-black text-slate-900">{stats.totalLogs}</span>
            <span className="text-[10px] text-slate-400 block">bản ghi phù hợp</span>
          </div>

          <div className="p-3 bg-purple-50/70 rounded-2xl border border-purple-100">
            <span className="text-[10px] font-black uppercase tracking-wider text-purple-700 block">
              Token In (Prompt)
            </span>
            <span className="text-lg font-black text-purple-900">
              {stats.totalTokenIn.toLocaleString()}
            </span>
            <span className="text-[10px] text-purple-600 block">tokens gửi đi</span>
          </div>

          <div className="p-3 bg-emerald-50/70 rounded-2xl border border-emerald-100">
            <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700 block">
              Token Out (Output)
            </span>
            <span className="text-lg font-black text-emerald-900">
              {stats.totalTokenOut.toLocaleString()}
            </span>
            <span className="text-[10px] text-emerald-600 block">tokens phản hồi</span>
          </div>

          <div className="p-3 bg-indigo-50/70 rounded-2xl border border-indigo-100">
            <span className="text-[10px] font-black uppercase tracking-wider text-indigo-700 block">
              Tổng Tokens
            </span>
            <span className="text-lg font-black text-indigo-900">
              {stats.totalTokens.toLocaleString()}
            </span>
            <span className="text-[10px] text-indigo-600 block">tiêu thụ tổng cộng</span>
          </div>

          <div className="p-3 bg-blue-50/70 rounded-2xl border border-blue-100">
            <span className="text-[10px] font-black uppercase tracking-wider text-blue-700 block">
              Độ Trễ Trung Bình
            </span>
            <span className="text-lg font-black text-blue-900">{stats.avgDurationSeconds}s</span>
            <span className="text-[10px] text-blue-600 block">thời gian phản hồi</span>
          </div>

          <div className="p-3 bg-amber-50/70 rounded-2xl border border-amber-100">
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-700 block">
              Tỷ Lệ Thành Công
            </span>
            <span className="text-lg font-black text-emerald-600">
              {stats.successRate}%
            </span>
            <span className="text-[10px] text-rose-500 block">
              {stats.errorCount > 0 ? `${stats.errorCount} lỗi phát hiện` : "Không có lỗi"}
            </span>
          </div>
        </div>
      </div>

      {/* 3. BỘ LỌC CỤM ĐẶC THÙ (Specialized Cluster Filters) */}
      <div className="bg-white rounded-3xl p-4 border border-slate-200/90 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-black uppercase tracking-wider text-slate-700">
            Lọc Theo Cụm Nghiệp Vụ Đặc Thù (Cluster Presets):
          </span>
          <span className="text-xs font-bold text-purple-700">
            Đang lọc: {CLUSTER_PRESETS.find((c) => c.key === activeCluster)?.label} ({filteredLogs.length})
          </span>
        </div>

        {/* Quick Cluster Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          {CLUSTER_PRESETS.map((cluster) => {
            const isSelected = activeCluster === cluster.key;
            const count =
              cluster.key === "ALL"
                ? logs.length
                : logs.filter((l) => l.category === cluster.key).length;

            return (
              <button
                key={cluster.key}
                type="button"
                onClick={() => {
                  setActiveCluster(cluster.key);
                  setCurrentPage(1);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer flex items-center gap-1.5 border ${
                  isSelected
                    ? "bg-purple-700 text-white border-purple-800 shadow-xs"
                    : "bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200"
                }`}
                title={cluster.desc}
              >
                <span>{cluster.label}</span>
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10px] font-black ${
                    isSelected ? "bg-white text-purple-900" : "bg-slate-200 text-slate-700"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Secondary Filter Bar: Search, Role, Status, TimeRange, Tokens */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2 pt-2 border-t border-slate-100 items-center text-xs">
          {/* Search box (5 cols) */}
          <div className="lg:col-span-5 relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Tìm kiếm: Prompts, Outputs, Action, User, Path, Lỗi..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 font-bold text-xs"
              >
                [X]
              </button>
            )}
          </div>

          {/* Role select (2 cols) */}
          <div className="lg:col-span-2">
            <select
              aria-label="Lọc theo vai trò người dùng"
              value={selectedRole}
              onChange={(e) => {
                setSelectedRole(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 text-xs font-semibold text-slate-700 outline-none cursor-pointer"
            >
              <option value="ALL">Tất cả Vai trò</option>
              <option value="admin">Admin (Quản trị)</option>
              <option value="curator">Curator (Kiểm định)</option>
              <option value="learner">Learner (Học viên)</option>
              <option value="guest">Guest / Khách</option>
            </select>
          </div>

          {/* Status select (2 cols) */}
          <div className="lg:col-span-2">
            <select
              aria-label="Lọc theo trạng thái thực thi"
              value={selectedStatus}
              onChange={(e) => {
                setSelectedStatus(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 text-xs font-semibold text-slate-700 outline-none cursor-pointer"
            >
              <option value="ALL">Tất cả Trạng thái</option>
              <option value="SUCCESS">Thành công (SUCCESS)</option>
              <option value="FAILED">Thất bại / Lỗi (FAILED)</option>
              <option value="WARNING">Cảnh báo (WARNING)</option>
            </select>
          </div>

          {/* Time range (2 cols) */}
          <div className="lg:col-span-2">
            <select
              aria-label="Lọc theo khoảng thời gian"
              value={selectedTimeRange}
              onChange={(e) => {
                setSelectedTimeRange(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 text-xs font-semibold text-slate-700 outline-none cursor-pointer"
            >
              <option value="ALL">Mọi lúc</option>
              <option value="15M">15 phút qua</option>
              <option value="1H">1 giờ qua</option>
              <option value="24H">24 giờ qua</option>
              <option value="7D">7 ngày qua</option>
            </select>
          </div>

          {/* Token Checkbox (1 col) */}
          <div className="lg:col-span-1 flex items-center justify-end">
            <label className="flex items-center gap-1.5 cursor-pointer text-[11px] font-bold text-slate-600 select-none">
              <input
                type="checkbox"
                checked={onlyTokenCalls}
                onChange={(e) => {
                  setOnlyTokenCalls(e.target.checked);
                  setCurrentPage(1);
                }}
                className="w-3.5 h-3.5 accent-purple-600 rounded"
              />
              <span>Có Token</span>
            </label>
          </div>
        </div>
      </div>

      {/* 4. MAIN FULL TABLE VIEW */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xs overflow-hidden">
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200/90 text-slate-600 font-black text-[10px] uppercase tracking-wider">
                <th className="py-3 px-3 w-36">Thời Gian (GMT+7)</th>
                <th className="py-3 px-3 w-44">Người Dùng (User)</th>
                <th className="py-3 px-3 w-32">Cụm Phân Loại</th>
                <th className="py-3 px-3 min-w-[160px]">Hành Động & Ngữ Cảnh</th>
                <th className="py-3 px-2 text-center w-24">Token In</th>
                <th className="py-3 px-2 text-center w-24">Token Out</th>
                <th className="py-3 px-2 text-center w-24">Tổng Tokens</th>
                <th className="py-3 px-3 min-w-[180px]">Prompts</th>
                <th className="py-3 px-3 min-w-[180px]">Outputs</th>
                <th className="py-3 px-2 text-center w-24">Trạng Thái</th>
                <th className="py-3 px-3 text-center w-28">Thao Tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {paginatedLogs.length > 0 ? (
                paginatedLogs.map((log, index) => {
                  const hasTokens = log.totalTokens != null && log.totalTokens > 0;
                  const durationSec = log.durationMs ? `${(log.durationMs / 1000).toFixed(2)}s` : null;

                  const isError = log.status === "FAILED";
                  const isWarn = log.status === "WARNING";

                  // Định dạng thời gian GMT+7
                  let timeDisplay = "-";
                  if (log.createdAtGmt7) {
                    const parts = log.createdAtGmt7.split("T");
                    if (parts.length >= 2) {
                      const datePart = parts[0];
                      const timePart = parts[1].slice(0, 8);
                      timeDisplay = `${timePart} ${datePart}`;
                    }
                  } else if (log.createdAt) {
                    timeDisplay = new Date(log.createdAt).toLocaleTimeString("vi-VN");
                  }

                  // Vai trò badge
                  const roleUpper = (log.userRole || "GUEST").toUpperCase();
                  let roleColor = "bg-slate-100 text-slate-700 border-slate-200";
                  if (roleUpper === "ADMIN") roleColor = "bg-purple-100 text-purple-800 border-purple-200";
                  else if (roleUpper === "CURATOR") roleColor = "bg-amber-100 text-amber-800 border-amber-200";
                  else if (roleUpper === "LEARNER") roleColor = "bg-blue-100 text-blue-800 border-blue-200";

                  // Category badge
                  const clusterInfo = CLUSTER_PRESETS.find((c) => c.key === log.category);

                  return (
                    <tr
                      key={log.id || `log-${index}`}
                      className="hover:bg-slate-50/80 transition-colors cursor-pointer group"
                      onClick={() => setInspectingLog(log)}
                    >
                      {/* 1. Thời gian GMT+7 & Latency */}
                      <td className="py-2.5 px-3 whitespace-nowrap">
                        <span className="font-bold text-slate-800 block text-[11px]">
                          {timeDisplay}
                        </span>
                        {durationSec ? (
                          <span className="text-[10px] font-semibold text-purple-600 bg-purple-50 px-1.5 py-0.2 rounded border border-purple-100 inline-block mt-0.5">
                            ⏱ {durationSec}
                          </span>
                        ) : (
                          <span className="text-[10px] text-slate-400">tức thời</span>
                        )}
                      </td>

                      {/* 2. User info */}
                      <td className="py-2.5 px-3">
                        <div className="flex items-center gap-1.5">
                          <span className={`px-1.5 py-0.2 rounded text-[9px] font-black border uppercase tracking-wider ${roleColor}`}>
                            {roleUpper}
                          </span>
                        </div>
                        <span className="font-bold text-slate-800 text-[11px] truncate block max-w-[150px]" title={log.userName || log.userEmail || "anonymous"}>
                          {log.userName || log.userEmail?.split("@")[0] || "Khách"}
                        </span>
                        {log.userEmail && (
                          <span className="text-[10px] text-slate-400 truncate block max-w-[150px]" title={log.userEmail}>
                            {log.userEmail}
                          </span>
                        )}
                      </td>

                      {/* 3. Category / Cluster */}
                      <td className="py-2.5 px-3 whitespace-nowrap">
                        <span className={`px-2 py-0.5 rounded-md text-[10px] font-black tracking-tight inline-block ${clusterInfo?.badgeColor || "bg-slate-700 text-white"}`}>
                          {clusterInfo?.label || log.category}
                        </span>
                      </td>

                      {/* 4. Action & Context */}
                      <td className="py-2.5 px-3">
                        <span className="font-black text-slate-800 text-[11px] block">
                          {log.action}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono truncate block max-w-[180px]" title={log.path || log.component}>
                          {log.path || log.component || "/"}
                        </span>
                      </td>

                      {/* 5. Token In */}
                      <td className="py-2.5 px-2 text-center whitespace-nowrap">
                        {log.tokenIn != null && log.tokenIn > 0 ? (
                          <span className="px-2 py-0.5 rounded-md text-[11px] font-black bg-purple-50 text-purple-700 border border-purple-200">
                            {log.tokenIn.toLocaleString()}
                          </span>
                        ) : (
                          <span className="text-slate-300">-</span>
                        )}
                      </td>

                      {/* 6. Token Out */}
                      <td className="py-2.5 px-2 text-center whitespace-nowrap">
                        {log.tokenOut != null && log.tokenOut > 0 ? (
                          <span className="px-2 py-0.5 rounded-md text-[11px] font-black bg-emerald-50 text-emerald-700 border border-emerald-200">
                            {log.tokenOut.toLocaleString()}
                          </span>
                        ) : (
                          <span className="text-slate-300">-</span>
                        )}
                      </td>

                      {/* 7. Total Tokens */}
                      <td className="py-2.5 px-2 text-center whitespace-nowrap">
                        {hasTokens ? (
                          <span className="px-2 py-0.5 rounded-md text-[11px] font-black bg-indigo-50 text-indigo-800 border border-indigo-200">
                            {log.totalTokens?.toLocaleString()}
                          </span>
                        ) : (
                          <span className="text-slate-300">-</span>
                        )}
                      </td>

                      {/* 8. Prompts Preview */}
                      <td className="py-2.5 px-3 max-w-[220px]">
                        {log.prompt ? (
                          <div className="flex items-center gap-1.5">
                            <span className="text-[11px] text-slate-600 truncate max-w-[130px]" title={log.prompt}>
                              {log.prompt.slice(0, 45)}...
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setQuickViewer({ type: "PROMPT", title: `Prompt: ${log.action}`, content: log.prompt! });
                              }}
                              className="px-1.5 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] font-bold transition-all shrink-0"
                            >
                              [XEM]
                            </button>
                          </div>
                        ) : (
                          <span className="text-slate-400 text-[10px] italic">Không có prompt</span>
                        )}
                      </td>

                      {/* 9. Outputs Preview */}
                      <td className="py-2.5 px-3 max-w-[220px]">
                        {log.output ? (
                          <div className="flex items-center gap-1.5">
                            <span className="text-[11px] text-slate-600 truncate max-w-[130px]" title={log.output}>
                              {log.output.slice(0, 45)}...
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setQuickViewer({ type: "OUTPUT", title: `Output: ${log.action}`, content: log.output! });
                              }}
                              className="px-1.5 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] font-bold transition-all shrink-0"
                            >
                              [XEM]
                            </button>
                          </div>
                        ) : isError ? (
                          <span className="text-rose-600 font-semibold text-[10px] truncate block" title={log.errorSnippet}>
                            Lỗi: {log.errorSnippet || "Không rõ nguyên nhân"}
                          </span>
                        ) : (
                          <span className="text-slate-400 text-[10px] italic">Không có output</span>
                        )}
                      </td>

                      {/* 10. Status */}
                      <td className="py-2.5 px-2 text-center whitespace-nowrap">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                            isError
                              ? "bg-rose-100 text-rose-800 border border-rose-200"
                              : isWarn
                              ? "bg-amber-100 text-amber-800 border border-amber-200"
                              : "bg-emerald-100 text-emerald-800 border border-emerald-200"
                          }`}
                        >
                          {isError ? "THẤT BẠI" : isWarn ? "CẢNH BÁO" : "THÀNH CÔNG"}
                        </span>
                      </td>

                      {/* 11. Actions */}
                      <td className="py-2.5 px-3 text-center whitespace-nowrap">
                        <div className="flex items-center justify-center gap-1">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setInspectingLog(log);
                            }}
                            className="px-2 py-1 rounded-lg bg-purple-50 text-purple-700 hover:bg-purple-100 font-bold text-[10px] border border-purple-200 transition-all cursor-pointer"
                          >
                            [CHI TIẾT]
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={11} className="py-12 text-center text-slate-400">
                    <p className="text-xs font-bold mb-2">Không tìm thấy bản ghi log nào phù hợp với bộ lọc.</p>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveCluster("ALL");
                        setSelectedRole("ALL");
                        setSelectedStatus("ALL");
                        setSelectedTimeRange("ALL");
                        setOnlyTokenCalls(false);
                        setSearchQuery("");
                      }}
                      className="px-3 py-1.5 rounded-xl bg-purple-50 text-purple-700 font-bold text-xs hover:bg-purple-100 border border-purple-200 cursor-pointer"
                    >
                      [ĐẶT LẠI BỘ LỌC]
                    </button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* 5. Pagination & Footer */}
        <div className="p-3 bg-slate-50 border-t border-slate-200/90 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <span className="font-semibold">
              Hiển thị {paginatedLogs.length} trên tổng số {filteredLogs.length} bản ghi
            </span>
            <span className="text-slate-300">|</span>
            <div className="flex items-center gap-1">
              <span className="text-[11px] font-bold">Số dòng:</span>
              <select
                aria-label="Số dòng hiển thị trên mỗi trang"
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="bg-white border border-slate-200 rounded-lg px-2 py-0.5 text-xs font-bold text-slate-800 outline-none"
              >
                <option value={15}>15 dòng</option>
                <option value={25}>25 dòng</option>
                <option value={50}>50 dòng</option>
                <option value={100}>100 dòng</option>
                <option value={-1}>Tất cả</option>
              </select>
            </div>
          </div>

          {totalPages > 1 && (
            <div className="flex items-center gap-1 font-bold">
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="px-2.5 py-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer text-xs"
              >
                [TRƯỚC]
              </button>
              <span className="px-2 py-1 text-slate-700 text-xs">
                Trang {currentPage} / {totalPages}
              </span>
              <button
                type="button"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                className="px-2.5 py-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer text-xs"
              >
                [SAU]
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 6. INSPECTION DESK DRAWER (FULL DETAIL MODAL) */}
      {inspectingLog && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            {/* Drawer Header */}
            <div className="p-4 sm:p-5 border-b border-slate-100 bg-slate-50 flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase bg-purple-100 text-purple-800 border border-purple-200">
                    {inspectingLog.category}
                  </span>
                  <span className="text-xs font-bold text-slate-400">•</span>
                  <span className="text-xs font-mono text-slate-500">
                    ID: {inspectingLog.id}
                  </span>
                </div>
                <h2 className="text-base sm:text-lg font-black text-slate-900">
                  {inspectingLog.action}
                </h2>
                <p className="text-xs text-slate-500">
                  Thời gian: {inspectingLog.createdAtGmt7 || inspectingLog.createdAt} (GMT+7)
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => copyToClipboard(JSON.stringify(inspectingLog, null, 2), "toàn bộ bản ghi log JSON")}
                  className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 text-xs font-bold transition-all cursor-pointer"
                >
                  [COPY JSON]
                </button>
                <button
                  type="button"
                  onClick={() => setInspectingLog(null)}
                  className="w-8 h-8 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold flex items-center justify-center text-sm cursor-pointer"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Inspection Tabs */}
            <div className="flex items-center gap-1.5 px-5 pt-3 border-b border-slate-100 bg-white text-xs font-bold text-slate-600">
              <button
                type="button"
                onClick={() => setActiveInspectionTab("OVERVIEW")}
                className={`px-3 py-2 border-b-2 transition-all cursor-pointer ${
                  activeInspectionTab === "OVERVIEW"
                    ? "border-purple-600 text-purple-700 font-black"
                    : "border-transparent hover:text-slate-900"
                }`}
              >
                1. TỔNG QUAN & METRICS
              </button>
              <button
                type="button"
                onClick={() => setActiveInspectionTab("PROMPT")}
                className={`px-3 py-2 border-b-2 transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeInspectionTab === "PROMPT"
                    ? "border-purple-600 text-purple-700 font-black"
                    : "border-transparent hover:text-slate-900"
                }`}
              >
                <span>2. PROMPT ĐẦU VÀO</span>
                {inspectingLog.prompt && (
                  <span className="w-2 h-2 rounded-full bg-purple-600"></span>
                )}
              </button>
              <button
                type="button"
                onClick={() => setActiveInspectionTab("OUTPUT")}
                className={`px-3 py-2 border-b-2 transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeInspectionTab === "OUTPUT"
                    ? "border-purple-600 text-purple-700 font-black"
                    : "border-transparent hover:text-slate-900"
                }`}
              >
                <span>3. OUTPUT PHẢN HỒI</span>
                {inspectingLog.output && (
                  <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                )}
              </button>
              <button
                type="button"
                onClick={() => setActiveInspectionTab("RAW_JSON")}
                className={`px-3 py-2 border-b-2 transition-all cursor-pointer ${
                  activeInspectionTab === "RAW_JSON"
                    ? "border-purple-600 text-purple-700 font-black"
                    : "border-transparent hover:text-slate-900"
                }`}
              >
                4. RAW JSON
              </button>
            </div>

            {/* Tab Contents */}
            <div className="p-5 overflow-y-auto max-h-[60vh] space-y-4 text-xs scrollbar-thin">
              {activeInspectionTab === "OVERVIEW" && (
                <div className="space-y-4">
                  {/* Top metrics summary grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="p-3 bg-purple-50 rounded-2xl border border-purple-100">
                      <span className="text-[10px] font-black uppercase text-purple-700 block">Token In</span>
                      <span className="text-base font-black text-purple-900">{inspectingLog.tokenIn?.toLocaleString() || "0"}</span>
                    </div>
                    <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-100">
                      <span className="text-[10px] font-black uppercase text-emerald-700 block">Token Out</span>
                      <span className="text-base font-black text-emerald-900">{inspectingLog.tokenOut?.toLocaleString() || "0"}</span>
                    </div>
                    <div className="p-3 bg-indigo-50 rounded-2xl border border-indigo-100">
                      <span className="text-[10px] font-black uppercase text-indigo-700 block">Tổng Tokens</span>
                      <span className="text-base font-black text-indigo-900">{inspectingLog.totalTokens?.toLocaleString() || "0"}</span>
                    </div>
                    <div className="p-3 bg-blue-50 rounded-2xl border border-blue-100">
                      <span className="text-[10px] font-black uppercase text-blue-700 block">Thời Gian Xử Lý</span>
                      <span className="text-base font-black text-blue-900">
                        {inspectingLog.durationMs ? `${inspectingLog.durationMs}ms (${(inspectingLog.durationMs / 1000).toFixed(2)}s)` : "Tức thời"}
                      </span>
                    </div>
                  </div>

                  {/* Metadata key-value table */}
                  <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/80 space-y-2">
                    <h3 className="text-xs font-black uppercase tracking-wider text-slate-700 mb-2">
                      Thông Tin Người Dùng & Phiên Làm Việc
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 block">Người dùng (User):</span>
                        <span className="font-bold text-slate-800">{inspectingLog.userName || "Khách"} ({inspectingLog.userRole || "guest"})</span>
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 block">Email:</span>
                        <span className="font-mono text-slate-800">{inspectingLog.userEmail || "anonymous"}</span>
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 block">User ID:</span>
                        <span className="font-mono text-slate-700">{inspectingLog.userId || "N/A"}</span>
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 block">Mô hình AI:</span>
                        <span className="font-bold text-purple-700">{inspectingLog.model || "N/A"}</span>
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 block">Đường dẫn (Path):</span>
                        <span className="font-mono text-slate-700">{inspectingLog.path || "/"}</span>
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 block">Thành phần (Component):</span>
                        <span className="font-mono text-slate-700">{inspectingLog.component || "N/A"}</span>
                      </div>
                      <div className="sm:col-span-2">
                        <span className="text-[10px] font-bold text-slate-400 block">User Agent:</span>
                        <span className="font-mono text-[11px] text-slate-600 break-all">{inspectingLog.userAgent || "N/A"}</span>
                      </div>
                    </div>
                  </div>

                  {/* Error display if failed */}
                  {inspectingLog.status === "FAILED" && (
                    <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 space-y-1">
                      <span className="text-xs font-black uppercase tracking-wider text-rose-700 block">
                        Thông Tin Lỗi (Error Details):
                      </span>
                      <p className="font-mono text-xs font-semibold">{inspectingLog.errorSnippet || "Phát hiện lỗi không xác định"}</p>
                    </div>
                  )}
                </div>
              )}

              {activeInspectionTab === "PROMPT" && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black uppercase text-slate-700">
                      Toàn Văn Prompt Gửi Đến AI:
                    </span>
                    {inspectingLog.prompt && (
                      <button
                        type="button"
                        onClick={() => copyToClipboard(inspectingLog.prompt!, "câu prompt")}
                        className="px-2.5 py-1 rounded-lg bg-purple-50 text-purple-700 hover:bg-purple-100 font-bold text-[10px] border border-purple-200 cursor-pointer"
                      >
                        [SAO CHÉP PROMPT]
                      </button>
                    )}
                  </div>
                  {inspectingLog.prompt ? (
                    <div className="p-4 rounded-2xl bg-slate-900 text-slate-100 font-mono text-xs leading-relaxed whitespace-pre-wrap max-h-96 overflow-y-auto border border-slate-800">
                      {inspectingLog.prompt}
                    </div>
                  ) : (
                    <div className="p-8 text-center text-slate-400 bg-slate-50 rounded-2xl border border-slate-200">
                      Không có dữ liệu Prompt nào được ghi nhận cho sự kiện này.
                    </div>
                  )}
                </div>
              )}

              {activeInspectionTab === "OUTPUT" && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black uppercase text-slate-700">
                      Toàn Văn Phản Hồi Nhận Về:
                    </span>
                    {inspectingLog.output && (
                      <button
                        type="button"
                        onClick={() => copyToClipboard(inspectingLog.output!, "kết quả output")}
                        className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-bold text-[10px] border border-emerald-200 cursor-pointer"
                      >
                        [SAO CHÉP OUTPUT]
                      </button>
                    )}
                  </div>
                  {inspectingLog.output ? (
                    <div className="p-4 rounded-2xl bg-slate-900 text-emerald-300 font-mono text-xs leading-relaxed whitespace-pre-wrap max-h-96 overflow-y-auto border border-slate-800">
                      {inspectingLog.output}
                    </div>
                  ) : (
                    <div className="p-8 text-center text-slate-400 bg-slate-50 rounded-2xl border border-slate-200">
                      Không có dữ liệu Output nào được ghi nhận cho sự kiện này.
                    </div>
                  )}
                </div>
              )}

              {activeInspectionTab === "RAW_JSON" && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black uppercase text-slate-700">
                      Raw JSON Object:
                    </span>
                    <button
                      type="button"
                      onClick={() => copyToClipboard(JSON.stringify(inspectingLog, null, 2), "raw JSON")}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-[10px] cursor-pointer"
                    >
                      [SAO CHÉP RAW JSON]
                    </button>
                  </div>
                  <pre className="p-4 rounded-2xl bg-slate-900 text-blue-300 font-mono text-[11px] leading-relaxed max-h-96 overflow-y-auto border border-slate-800">
                    {JSON.stringify(inspectingLog, null, 2)}
                  </pre>
                </div>
              )}
            </div>

            {/* Drawer Footer */}
            <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between text-xs">
              <span className="text-slate-500">
                Nhấp vào [X] ở góc hoặc bấm phím Esc để đóng bảng tra cứu.
              </span>
              <button
                type="button"
                onClick={() => setInspectingLog(null)}
                className="px-4 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs cursor-pointer shadow-xs"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 7. QUICK VIEWER MODAL (Prompt / Output Popup) */}
      {quickViewer && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[80vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
              <h3 className="text-xs sm:text-sm font-black text-slate-900 truncate">
                {quickViewer.title}
              </h3>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => copyToClipboard(quickViewer.content, quickViewer.type === "PROMPT" ? "prompt" : "output")}
                  className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-100 cursor-pointer"
                >
                  [SAO CHÉP]
                </button>
                <button
                  type="button"
                  onClick={() => setQuickViewer(null)}
                  className="w-7 h-7 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold flex items-center justify-center text-xs cursor-pointer"
                >
                  ✕
                </button>
              </div>
            </div>
            <div className="p-4 overflow-y-auto max-h-[60vh]">
              <pre className="p-4 rounded-2xl bg-slate-900 text-slate-100 font-mono text-xs leading-relaxed whitespace-pre-wrap">
                {quickViewer.content}
              </pre>
            </div>
            <div className="p-3 border-t border-slate-100 bg-slate-50 text-right">
              <button
                type="button"
                onClick={() => setQuickViewer(null)}
                className="px-4 py-1.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs cursor-pointer"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminSystemLogsTable;

