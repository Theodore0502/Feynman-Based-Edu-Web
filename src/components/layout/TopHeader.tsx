/**
 * File: src/components/layout/TopHeader.tsx
 * Mục đích: Thanh tiêu đề trên cùng (Floating Breadcrumb Topbar) thiết kế theo phong cách hiện đại 1 dòng:
 *   - Logo linh vật Cú Mèo Elis (ElisOwlMascot) + Tên thương hiệu "Elis".
 *   - Chuỗi Breadcrumb phân cấp theo ngữ cảnh trang hiện tại kèm Badge phiên bản/chuỗi ngày.
 *   - Bộ tiện ích nhanh: Thử thách 60 giây, Chuông thông báo, Avatar người dùng thu gọn & Đổi vai.
 */

import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useModalStore } from "@/hooks/useModalStore";
import { useAuthStore } from "@/hooks/useAuthStore";
import { useGamificationStore } from "@/hooks/useGamificationStore";
import { getTodayDateString } from "@/lib/algorithms/gamification";
import { cn } from "@/lib/utils";
import { NotificationBell } from "@/components/layout/NotificationBell";
import {
  getDomainBySlug,
  getSubjectBySlug,
} from "@/data/three-tier-curriculum.data";
import {
  Zap,
  Flame,
  GraduationCap,
  ShieldCheck,
  LogOut,
  ChevronRight,
  User,
  Sliders,
  Check,
} from "lucide-react";

interface TopHeaderProps {
  title?: string;
  subtitle?: string;
}

export const TopHeader: React.FC<TopHeaderProps> = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const pathname = location.pathname;

  const { openModal } = useModalStore();
  const { user, switchRole, logout } = useAuthStore();
  const { streakCount, currentLevel, totalXp, getLevelDetails, lastQuickDrillDate } = useGamificationStore();
  const levelInfo = getLevelDetails();
  const isDrillDoneToday = lastQuickDrillDate === getTodayDateString();

  const [showUserMenu, setShowUserMenu] = useState(false);
  const isAdmin = user?.role === "admin";

  const handleLogout = () => {
    logout();
    navigate("/auth");
  };

  // Tạo chuỗi Breadcrumbs động theo đúng mục Sidebar người dùng click
  const getBreadcrumbs = () => {
    const parts: { label: string; href?: string; active?: boolean }[] = [];

    if (pathname === "/dashboard" || pathname === "/") {
      parts.push({ label: "Tổng quan", active: true });
    } else if (pathname.startsWith("/lectures")) {
      const segments = pathname.split("/").filter(Boolean);
      parts.push({
        label: "Bài giảng",
        href: segments.length > 1 ? "/lectures" : undefined,
        active: segments.length === 1,
      });
      if (segments.length === 2) {
        const domain = getDomainBySlug(segments[1]);
        parts.push({
          label: domain ? domain.name : "Nhóm Ngành",
          active: true,
        });
      } else if (segments.length >= 3) {
        const domain = getDomainBySlug(segments[1]);
        const subject = getSubjectBySlug(segments[2]);
        parts.push({
          label: domain ? domain.name : "Nhóm Ngành",
          href: `/lectures/${segments[1]}`,
        });
        parts.push({
          label: subject ? subject.name : "Môn Học",
          active: true,
        });
      }
    } else if (pathname.startsWith("/study")) {
      parts.push({ label: "Bài giảng", href: "/lectures" });
      parts.push({ label: "Soạn bài giảng", active: true });
    } else if (pathname.startsWith("/stage")) {
      const isRootStage = pathname === "/stage" || pathname === "/stage/new";
      parts.push({
        label: "Luyện tập",
        href: isRootStage ? undefined : "/stage/new",
        active: isRootStage,
      });
      if (pathname.includes("/report")) {
        parts.push({ label: "Báo cáo Feynman", active: true });
      } else if (!isRootStage) {
        parts.push({ label: "Bục giảng Live", active: true });
      }
    } else if (pathname === "/personas") {
      parts.push({ label: "Thư viện AI", active: true });
    } else if (pathname === "/topics") {
      parts.push({ label: "Bản đồ kiến thức", active: true });
    } else if (pathname === "/vault") {
      parts.push({ label: "Sổ tay", active: true });
    } else if (pathname === "/about") {
      parts.push({ label: "Giới thiệu", active: true });
    } else if (pathname === "/settings") {
      parts.push({ label: "Cài đặt", active: true });
    } else if (pathname.startsWith("/admin")) {
      if (pathname.includes("rubrics")) parts.push({ label: "Cấu hình Rubric", active: true });
      else if (pathname.includes("audits")) parts.push({ label: "Kiểm duyệt", active: true });
      else if (pathname.includes("curriculum")) parts.push({ label: "Kho tri thức", active: true });
      else if (pathname.includes("ai-config")) parts.push({ label: "Cài đặt AI", active: true });
      else parts.push({ label: "Quản trị", active: true });
    } else {
      parts.push({ label: "Tổng quan", active: true });
    }

    return parts;
  };

  const breadcrumbs = getBreadcrumbs();

  return (
    <header className="relative z-40 bg-white/95 backdrop-blur-md rounded-2xl border border-[#E8EEF8] shadow-xs px-3.5 sm:px-4 py-2 flex items-center justify-between gap-3 mb-0 transition-all">
      {/* 1. Left: Single-line Breadcrumbs */}
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        {/* Breadcrumb Path (Single-line Dynamic Breadcrumbs) */}
        <nav className="flex items-center gap-1.5 text-xs font-semibold overflow-x-auto scrollbar-none whitespace-nowrap">
          {breadcrumbs.map((crumb, idx) => (
            <React.Fragment key={idx}>
              {idx > 0 && (
                <ChevronRight className="w-3.5 h-3.5 text-slate-300 shrink-0" />
              )}
              {crumb.active ? (
                <span
                  title={crumb.label}
                  className="font-extrabold text-[#5066A1] bg-[#EEF2FC] px-2.5 py-0.5 rounded-lg max-w-[160px] sm:max-w-xs md:max-w-md truncate inline-block align-middle"
                >
                  {crumb.label}
                </span>
              ) : (
                <Link
                  to={crumb.href || "#"}
                  title={crumb.label}
                  className="text-slate-400 hover:text-[#5066A1] transition-colors max-w-[120px] sm:max-w-[180px] truncate inline-block align-middle"
                >
                  {crumb.label}
                </Link>
              )}
            </React.Fragment>
          ))}
        </nav>
      </div>

      {/* 2. Right: Quick Actions + Avatar Menu */}
      <div className="flex items-center gap-2 shrink-0">
        {/* Nút Thử thách 60 giây (Quick Drill) - Nhấp nháy & Animation nếu hôm nay chưa làm để giữ chuỗi */}
        <button
          onClick={() => openModal("QUICK_DRILL")}
          className={cn(
            "relative flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-2xs",
            isDrillDoneToday
              ? "bg-[#F0FDF4] border border-[#DCFCE7] text-emerald-700 hover:bg-[#DCFCE7]"
              : "bg-gradient-to-r from-amber-50 via-orange-50 to-amber-100 border border-amber-300 text-amber-800 hover:border-amber-400 animate-drill-pulse"
          )}
          title={
            isDrillDoneToday
              ? "Đã hoàn thành thử thách 60s hôm nay • Chuỗi rèn luyện an toàn!"
              : "Hôm nay bạn chưa làm thử thách 60s! Bấm để hoàn thành và giữ chuỗi"
          }
        >
          {/* Beacon nhấp nháy phát sáng nếu hôm nay chưa làm */}
          {!isDrillDoneToday && (
            <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5 pointer-events-none">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500 border border-white" />
            </span>
          )}

          {isDrillDoneToday ? (
            <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
          ) : (
            <Zap className="w-3.5 h-3.5 fill-amber-500 text-amber-600 shrink-0 animate-bounce" />
          )}

          <span className="hidden md:inline">
            {isDrillDoneToday ? "Đã Giữ Chuỗi" : "Thử Thách 60s"}
          </span>
        </button>

        {/* Thanh EXP & Cấp độ người dùng */}
        <div
          className="hidden lg:flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs shadow-2xs cursor-default"
          title={`Cấp ${levelInfo.level}: ${levelInfo.title} • ${totalXp}/${levelInfo.nextLevelXp} XP (${levelInfo.progressPercent}%)`}
        >
          <span className="font-black text-purple-700 text-[11px] shrink-0">Lv.{levelInfo.level}</span>
          <div className="w-16 h-1.5 bg-slate-200 rounded-full overflow-hidden shrink-0">
            <div
              className="h-full bg-linear-to-r from-purple-500 via-indigo-500 to-amber-500 rounded-full transition-all duration-500"
              style={{ width: `${levelInfo.progressPercent}%` }}
            />
          </div>
          <span className="text-[10px] font-bold text-slate-500 shrink-0">{totalXp} XP</span>
        </div>

        {/* Huy hiệu ngọn lửa Streak */}
        <div
          className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs font-bold text-slate-700 shadow-2xs"
          title={`Chuỗi rèn luyện liên tục: ${streakCount} ngày`}
        >
          <Flame className="w-3.5 h-3.5 text-[#FFA929] fill-[#FFA929]" />
          <span>{streakCount}d</span>
        </div>

        {/* Chuông Thông Báo (Tầng 2 - Notification Center) */}
        <NotificationBell />

        {/* Avatar Người Dùng & Dropdown Menu */}
        <div className="relative">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex items-center gap-1.5 p-0.5 rounded-full ring-2 ring-[#7286D3]/20 hover:ring-[#7286D3]/50 transition-all cursor-pointer"
            title={`${user?.fullName} (${isAdmin ? "Quản Trị Viên" : "Người Giảng"})`}
          >
            <img
              src={
                user?.avatarUrl ||
                (isAdmin
                  ? "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
                  : "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80")
              }
              alt="Avatar"
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover"
            />
          </button>

          {/* User Popup Dropdown */}
          {showUserMenu && (
            <>
              {/* Invisible Backdrop để click ra ngoài là tự động đóng popup */}
              <div
                className="fixed inset-0 z-40"
                onClick={() => setShowUserMenu(false)}
              />
              <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-2xl p-3 border border-[#E2EAFD] shadow-2xl z-50 animate-in fade-in space-y-2">
                <div className="p-2 border-b border-slate-100">
                  <span className="block text-xs font-extrabold text-slate-800 truncate">
                    {user?.fullName}
                  </span>
                  <span className="block text-[11px] text-slate-400 truncate">
                    @{user?.username} • Cấp {currentLevel}
                  </span>
                  <span
                    className={`inline-block mt-1 text-[10px] font-bold px-2 py-0.5 rounded-md ${
                      isAdmin
                        ? "bg-purple-100 text-purple-700"
                        : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {isAdmin ? "🛡️ Quản Trị Viên (Admin)" : "🎓 Người Giảng (Learner)"}
                  </span>
                </div>

                {/* Quick Role Switcher */}
                <button
                  onClick={() => {
                    switchRole(isAdmin ? "learner" : "admin");
                    setShowUserMenu(false);
                  }}
                  className="w-full flex items-center justify-between p-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-[#EEF2FC] hover:text-[#5066A1] transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <Sliders className="w-3.5 h-3.5 text-[#7286D3]" />
                    <span>Đổi sang {isAdmin ? "Người Giảng" : "Quản Trị"}</span>
                  </div>
                  <span className="text-[10px] text-slate-400">1-click</span>
                </button>

                {/* Logout */}
                <button
                  onClick={() => {
                    setShowUserMenu(false);
                    handleLogout();
                  }}
                  className="w-full flex items-center gap-2 p-2 rounded-xl text-xs font-bold text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Đăng xuất tài khoản</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default TopHeader;
