/**
 * File: src/pages/CommandDashboard.tsx
 * Mục đích: [Trang 3] Command Dashboard - Trung tâm điều hành học tập, thống kê điểm Clarity trung bình, chuỗi ngày học và danh sách các phiên giảng gần nhất kết nối trực tiếp với Supabase.
 * Thành phần chính:
 *   - CommandDashboard: Chỉ số tổng quan, ClarityMeter, danh sách phiên học và thẻ Feynman Mastery Card xem nhanh.
 * Props/Inputs: Không có.
 */

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ClarityMeter } from "@/components/shared/ClarityMeter";
import { MasteryCardPreview } from "@/components/shared/MasteryCardPreview";
import { ElisOwlMascot } from "@/components/shared/ElisOwlMascot";
import { useModalStore } from "@/hooks/useModalStore";
import { useGamificationStore } from "@/hooks/useGamificationStore";
import { useNotificationStore } from "@/hooks/useNotificationStore";
import { useAuthStore } from "@/hooks/useAuthStore";
import { supabase } from "@/lib/supabase";
import { getPersonaById } from "@/config/personas.config";
import { SupabaseService } from "@/lib/services/supabase-service";
import type { FeynmanSession, VaultRecord } from "@/types/session.types";
import { 
  ArrowUpRight, 
  ChevronRight,
  Trash2
} from "lucide-react";

export const CommandDashboard: React.FC = () => {
  const { openModal } = useModalStore();
  const { user } = useAuthStore();
  const { streakCount, currentLevel, levelTitle, totalXp } = useGamificationStore();
  const [sessions, setSessions] = useState<FeynmanSession[]>([]);
  const [vaultItems, setVaultItems] = useState<VaultRecord[]>([]);

  useEffect(() => {
    // Tải dữ liệu từ Supabase Cloud
    async function loadData() {
      const currentUser = useAuthStore.getState().user;
      const [fetchedSessions, fetchedVault] = await Promise.all([
        SupabaseService.getSessions(10, currentUser?.id),
        SupabaseService.getVaultItems(),
      ]);
      setSessions(fetchedSessions);
      setVaultItems(fetchedVault);

      // Đồng bộ profile & streak từ Supabase nếu có id hợp lệ
      if (currentUser?.id) {
        try {
          const { data: profile } = await supabase
            .from("profiles")
            .select("streak_count, total_xp")
            .eq("id", currentUser.id)
            .maybeSingle();

          if (profile) {
            useGamificationStore
              .getState()
              .resetForUser(profile.streak_count ?? 0, profile.total_xp ?? 0);
          }
        } catch {
          // ignore error if offline or network fail
        }
      }

      // Kiểm tra và đẩy thông báo tự động (Scheduled/On-load Notification)
      // 1. Thẻ đến hạn ôn tập SM-2
      const now = new Date();
      const dueCards = (fetchedVault || []).filter(
        (v) => v.nextReviewAt && new Date(v.nextReviewAt) <= now
      );
      if (dueCards.length > 0) {
        useNotificationStore.getState().checkSRSDueNotifications(dueCards.length);
      }
    }
    loadData();
  }, []);

  const handleDeleteSession = async (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (window.confirm("Bạn có chắc chắn muốn xóa bản ghi phiên học này không?")) {
      await SupabaseService.deleteSession(id, user?.id);
      setSessions((prev) => prev.filter((s) => s.id !== id));
    }
  };

  // Tính độ thấu suốt trung bình từ các phiên đã hoàn thành thực tế
  const completedSessions = sessions.filter(
    (s) => s.status === "COMPLETED" && s.clarityScore > 0
  );
  const averageClarity =
    completedSessions.length > 0
      ? Math.round(
          completedSessions.reduce((acc, s) => acc + s.clarityScore, 0) /
            completedSessions.length
        )
      : user?.clarityAverage || 0;

  // Lấy báo cáo gần nhất thực tế của người dùng
  const latestSessionWithReport = sessions.find((s) => s.report);
  const latestReport = latestSessionWithReport?.report || null;
  const latestTopic = latestSessionWithReport?.topic || "";

  return (
    <div className="space-y-6">
      {/* Hero Welcome Action Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#F0F4FC] via-[#F6F3FC] to-[#FCF4F7] border border-[#E2EAFD] rounded-3xl p-4 sm:p-6 shadow-xs">
        {/* Dreamy Hero Background Image (mờ nhẹ nhàng) */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          <img
            src="/images/hero-banner-bg.png"
            alt="Hero background"
            className="w-full h-full object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white/50 via-white/30 to-white/50 backdrop-blur-[0.5px]" />
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          {/* Khối 1 (Trái): Card nội dung chính & nút hành động */}
          <div className="max-w-xl lg:max-w-lg xl:max-w-xl space-y-3 p-5 sm:p-6 rounded-3xl bg-white/75 backdrop-blur-md border border-white/80 shadow-xs shrink-0">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-800 tracking-tight leading-snug">
              Hôm nay bạn muốn làm chủ <span className="whitespace-nowrap">khái niệm nào?</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Hãy chọn một chủ đề kỹ thuật hoặc trừu tượng và bắt đầu giảng giải cho AI. Hệ thống sẽ bóc tách các lỗ hổng kiến thức của bạn theo thời gian thực.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/lectures"
                className="px-5 py-2.5 rounded-2xl bg-white/95 hover:bg-white text-[#5066A1] text-xs font-bold border border-[#E8EEF8] shadow-xs transition-all cursor-pointer"
              >
                Khám Phá Bài Giảng
              </Link>
              <Link
                to="/stage"
                className="px-5 py-2.5 rounded-2xl bg-[#7286D3] hover:bg-[#5066A1] text-white text-xs font-bold shadow-xs transition-all cursor-pointer"
              >
                Bắt Đầu Giảng Bài
              </Link>
              <button
                onClick={() => openModal("QUICK_DRILL")}
                className="px-5 py-2.5 rounded-2xl bg-white/95 hover:bg-white text-slate-700 text-xs font-semibold border border-slate-200/80 shadow-xs transition-all cursor-pointer"
              >
                Thử Thách 60 Giây
              </button>
            </div>
          </div>

          {/* Khối 2 (Giữa): Linh vật Cú Mèo Elis bay nổi sinh động ở không gian trung tâm */}
          <div className="flex items-center justify-center flex-1 my-1 lg:my-0 relative">
            <div className="relative group transition-transform duration-300 hover:scale-105">
              <img
                src="/images/theodore-mascot.png"
                alt="Linh vật Cú Mèo Elis"
                className="w-40 h-40 sm:w-52 sm:h-52 lg:w-60 lg:h-60 xl:w-64 xl:h-64 object-contain filter drop-shadow-[0_16px_32px_rgba(114,134,211,0.32)] animate-float select-none pointer-events-none"
              />
            </div>
          </div>

          {/* Khối 3 (Phải): Thẻ đo độ thấu suốt (Clarity Gauge) */}
          <div className="shrink-0 bg-white/80 backdrop-blur-md p-5 rounded-3xl border border-white/80 shadow-xs flex flex-col items-center self-center lg:self-auto">
            <ClarityMeter score={averageClarity} variant="circle" />
            <span className="text-[11px] text-slate-500 font-semibold mt-2">Độ Thấu Suốt Tuần Này</span>
          </div>
        </div>
      </div>

      {/* Grid: 3 Stats Cards - Thiết kế tối giản, sắc nét, chuẩn Typography-first */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-[#E8EEF8] shadow-subtle hover:border-[#8299E0]/40 transition-all flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Số Lần Luyện Tập</span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#EEF2FC] text-[#5066A1]">
              Luyện tập
            </span>
          </div>
          <div className="mt-3">
            <div className="text-3xl font-black text-slate-800 tracking-tight">{sessions.length}</div>
            <p className="mt-1 text-xs text-slate-400 font-medium">Lượt thực hành phản xạ hoàn tất</p>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#E8EEF8] shadow-subtle hover:border-[#8299E0]/40 transition-all flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Chuỗi Kỷ Luật</span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#FFF8EE] text-[#E68A00] border border-[#FFE8CC]">
              Cấp {currentLevel}
            </span>
          </div>
          <div className="mt-3">
            <div className="text-3xl font-black text-slate-800 tracking-tight">
              {streakCount} <span className="text-base font-bold text-slate-500">Ngày</span>
            </div>
            <p className="mt-1 text-xs text-slate-400 font-medium">{levelTitle}</p>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#E8EEF8] shadow-subtle hover:border-[#8299E0]/40 transition-all flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Sổ Tay Khái Niệm</span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#E8F8F5] text-[#1E7E50] border border-[#C6F1E7]">
              Kho từ vựng
            </span>
          </div>
          <div className="mt-3">
            <div className="text-3xl font-black text-slate-800 tracking-tight">{vaultItems.length}</div>
            <p className="mt-1 text-xs text-slate-400 font-medium">Thuật ngữ & ẩn dụ đã tích lũy</p>
          </div>
        </div>
      </div>

      {/* Main Content Grid: Recent Sessions Table + Sample Feynman Mastery Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Recent Sessions (2 cols) */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-[#E8EEF8] shadow-subtle space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-800">Các Phiên Giảng Gần Đây</h3>
              <p className="text-xs text-slate-500">Lịch sử rèn luyện phản xạ bình dân hóa lưu trữ trên đám mây</p>
            </div>
            <Link
              to="/stage/new"
              className="text-xs font-bold text-[#7286D3] hover:text-[#5066A1] flex items-center gap-1"
            >
              <span>Giảng bài mới</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  <th className="py-3 px-3">Chủ đề</th>
                  <th className="py-3 px-3">Khán giả AI</th>
                  <th className="py-3 px-3">Độ thấu suốt</th>
                  <th className="py-3 px-3">Trạng thái</th>
                  <th className="py-3 px-3 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {sessions.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-slate-400">
                      Chưa có phiên học nào. Bấm <span className="font-bold text-[#7286D3]">Giảng bài mới</span> để bắt đầu phiên học đầu tiên!
                    </td>
                  </tr>
                ) : (
                  sessions.map((ses) => {
                    const persona = getPersonaById(ses.personaId);
                    return (
                      <tr key={ses.id} className="hover:bg-[#F8FAFD] transition-colors group">
                        <td className="py-3 px-3 font-bold text-slate-800">{ses.topic}</td>
                        <td className="py-3 px-3">
                          <div className="flex items-center gap-2">
                            <img src={persona.avatar} alt="P" className="w-6 h-6 rounded-full object-cover" />
                            <span className="font-semibold text-slate-700">{persona.name}</span>
                          </div>
                        </td>
                        <td className="py-3 px-3 font-bold text-[#5066A1]">
                          {ses.clarityScore > 0 ? `${ses.clarityScore}%` : "Chưa chấm"}
                        </td>
                        <td className="py-3 px-3">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                            ses.status === "COMPLETED"
                              ? "bg-[#E8F8F0] text-[#1E7E50]"
                              : "bg-[#EEF2FC] text-[#5066A1]"
                          }`}>
                            {ses.status === "COMPLETED" ? "Đã xong" : "Đang học"}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-right">
                          <div className="inline-flex items-center gap-2 justify-end">
                            <Link
                              to={ses.status === "COMPLETED" ? `/stage/${ses.id}/report?topic=${encodeURIComponent(ses.topic)}` : `/stage/${ses.id}?topic=${encodeURIComponent(ses.topic)}&persona=${ses.personaId}`}
                              className="inline-flex items-center gap-1 font-bold text-[#7286D3] hover:underline"
                            >
                              <span>{ses.status === "COMPLETED" ? "Xem báo cáo" : "Vào giảng bài"}</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </Link>
                            <button
                              type="button"
                              onClick={(e) => handleDeleteSession(e, ses.id)}
                              className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg text-slate-300 hover:text-rose-500 hover:bg-rose-50 transition-all cursor-pointer"
                              title="Xóa phiên học này"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: Featured Feynman Mastery Card Preview */}
        <div className="space-y-4">
          {latestReport ? (
            <MasteryCardPreview
              topic={latestTopic || "Bài Giảng Gần Nhất"}
              report={latestReport}
              onShare={() =>
                openModal("SHARE_MASTERY", {
                  topic: latestTopic,
                  score: latestReport.clarityScore,
                })
              }
            />
          ) : (
            <div className="p-6 rounded-3xl bg-white border border-[#E8EEF8] shadow-subtle flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-[#F4F7FD] border border-[#E2EAFD] flex items-center justify-center p-2.5 transition-transform hover:scale-105 shadow-2xs">
                <ElisOwlMascot className="w-10 h-10 drop-shadow-xs" />
              </div>
              <div className="space-y-1">
                <h4 className="text-base font-bold text-slate-800">
                  Chưa Có Thẻ Vinh Danh
                </h4>
                <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
                  Hoàn thành bài giảng đầu tiên với phản xạ bình dân hóa để AI cấp Thẻ Feynman Mastery Card chứng nhận thấu suốt!
                </p>
              </div>
              <Link
                to="/stage"
                className="px-6 py-2.5 rounded-2xl bg-[#7286D3] hover:bg-[#5066A1] text-white text-xs font-bold transition-all shadow-xs"
              >
                Bắt Đầu Giảng Ngay
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CommandDashboard;
