/**
 * File: src/pages/StageSetup.tsx
 * Mục đích: Giao diện Trang Luyện Tập (/stage/new) - Thiết kế Layout 1:1 Side-by-Side:
 *   - Breadcrumb chứa đầy đủ Tên Ngành > Tên Môn > Tên Bài Học.
 *   - Cột Trái (50%): Kiến thức nguyên bản (Raw Knowledge) với các từ khóa, từ bẫy, nội dung khó có dấu (*).
 *   - Cột Phải (50%): Chú thích & Tóm tắt gọn (Chỉ mở thẻ giải thích chi tiết khi click vào từ highlight).
 *   - Khối Khởi động Luyện tập: Chọn Khán giả AI (Bé Bắp, Chị Mai, Bác Năm, Shark Tuấn) & Bắt đầu lên Giảng Đài Socrates.
 */

import React, { useState, useEffect, useMemo } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { getAllPersonas, type PersonaDefinition } from "@/config/personas.config";
import { SupabaseService } from "@/lib/services/supabase-service";
import {
  buildLectureContent,
  type LectureAnnotation,
} from "@/lib/services/lecture-content-builder";
import {
  BookOpen,
  ChevronRight,
  Sparkles,
  ArrowRight,
  FileText,
  AlertTriangle,
  Lightbulb,
  X,
  GraduationCap,
  Clock,
  Compass,
  CheckCircle2,
  ArrowLeft,
} from "lucide-react";

export const StageSetup: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Đọc query parameters từ URL
  const topicQuery = searchParams.get("topic") || "";
  const domainQuery = searchParams.get("domain") || "";
  const subjectQuery = searchParams.get("subject") || "";

  // Nạp toàn bộ dữ liệu nội dung bài học và chú thích tương tác
  const lectureData = useMemo(() => {
    return buildLectureContent(topicQuery, domainQuery, subjectQuery);
  }, [topicQuery, domainQuery, subjectQuery]);

  // State quản lý từ/nội dung highlight đang được click chọn
  const [selectedAnnotationId, setSelectedAnnotationId] = useState<string | null>(null);

  // State cấu hình phiên luyện tập
  const [availablePersonas, setAvailablePersonas] = useState<PersonaDefinition[]>([]);
  const [selectedPersonaId, setSelectedPersonaId] = useState<string>("child_10yo");
  const [difficulty, setDifficulty] = useState<"EASY" | "MEDIUM" | "HARD">("MEDIUM");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Nạp danh sách Persona AI
  useEffect(() => {
    const list = getAllPersonas();
    setAvailablePersonas(list);
    if (list.length > 0 && !selectedPersonaId) {
      setSelectedPersonaId(list[0].id);
    }
  }, []);

  // Lấy dữ liệu chú thích đang active
  const activeAnnotation: LectureAnnotation | null = useMemo(() => {
    if (!selectedAnnotationId) return null;
    return lectureData.annotations[selectedAnnotationId] || null;
  }, [selectedAnnotationId, lectureData]);

  // Handler khi click vào một từ/cụm từ highlight
  const handleTokenClick = (annotationId?: string) => {
    if (!annotationId) return;
    if (selectedAnnotationId === annotationId) {
      // Toggle nếu click lại vào từ đang chọn
      setSelectedAnnotationId(null);
    } else {
      setSelectedAnnotationId(annotationId);
    }
  };

  // Handler bắt đầu phiên luyện tập trên Giảng Đài Live
  const handleStartPractice = async () => {
    setIsSubmitting(true);
    const sessionParams = new URLSearchParams({
      topic: lectureData.topic.title,
      persona: selectedPersonaId,
      diff: difficulty,
    });
    if (lectureData.domainSlug) sessionParams.set("domain", lectureData.domainSlug);
    if (lectureData.subjectSlug) sessionParams.set("subject", lectureData.subjectSlug);

    try {
      const createdSession = await SupabaseService.createSession(
        lectureData.topic.title,
        selectedPersonaId,
        difficulty
      );
      navigate(`/stage/${createdSession.id}?${sessionParams.toString()}`);
    } catch (err) {
      console.error("Create session error fallback:", err);
      const fallbackId = `ses_${Date.now()}`;
      navigate(`/stage/${fallbackId}?${sessionParams.toString()}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedPersona = availablePersonas.find((p) => p.id === selectedPersonaId) || availablePersonas[0];

  return (
    <div className="w-full space-y-6 pb-16 font-sans">
      {/* ========================================================================= */}
      {/* 1. BREADCRUMB ĐẦU TRANG CÓ TÊN BÀI HỌC VÀ NÚT CHUYỂN BÀI                   */}
      {/* ========================================================================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3.5 sm:p-4 rounded-2xl border border-[#E8EEF8] shadow-xs">
        <nav className="flex items-center gap-1.5 text-xs text-slate-500 overflow-x-auto scrollbar-none py-0.5">
          <Link
            to="/dashboard"
            className="hover:text-[#5066A1] transition-colors shrink-0 font-medium"
          >
            Trang chủ
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-300 shrink-0" />

          <Link
            to="/lectures"
            className="hover:text-[#5066A1] transition-colors shrink-0 font-medium"
          >
            Khám phá bài giảng
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-300 shrink-0" />

          <Link
            to={`/lectures/${lectureData.domainSlug}`}
            className="hover:text-[#5066A1] transition-colors shrink-0 font-medium hidden md:inline"
          >
            {lectureData.domainName}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-300 shrink-0 hidden md:inline" />

          <Link
            to={`/lectures/${lectureData.domainSlug}/${lectureData.subjectSlug}`}
            className="hover:text-[#5066A1] transition-colors shrink-0 font-medium max-w-[140px] truncate"
            title={lectureData.subjectName}
          >
            {lectureData.subjectName}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-300 shrink-0" />

          {/* TÊN BÀI HỌC TRÊN BREADCRUMB */}
          <span className="font-bold text-slate-800 shrink-0 max-w-[220px] sm:max-w-[320px] truncate">
            {lectureData.topic.title}
          </span>
        </nav>

        {/* Nút đổi bài học khác */}
        <Link
          to={
            lectureData.domainSlug && lectureData.subjectSlug
              ? `/lectures/${lectureData.domainSlug}/${lectureData.subjectSlug}`
              : "/lectures"
          }
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 hover:bg-[#EEF2FC] text-slate-700 hover:text-[#5066A1] text-xs font-semibold border border-slate-200/80 transition-all shrink-0 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Đổi bài học khác</span>
        </Link>
      </div>

      {/* ========================================================================= */}
      {/* 2. TIÊU ĐỀ BÀI HỌC & METADATA BANNER                                      */}
      {/* ========================================================================= */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#EEF2FC] via-[#F6F4FD] to-[#FFF5F5] border border-[#E2EAFD] p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#7286D3] text-white">
                {lectureData.subjectName}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-white/90 text-slate-700 border border-slate-200">
                Độ khó: {lectureData.topic.difficultyLevel <= 2 ? "Cơ bản" : lectureData.topic.difficultyLevel === 3 ? "Trung cấp" : "Nâng cao"}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/80 text-slate-600 border border-slate-200">
                <Clock className="w-3 h-3 text-slate-400" />
                ~{lectureData.topic.estimatedReadingMinutes || 10} phút đọc
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-800 tracking-tight leading-snug">
              {lectureData.topic.title}
            </h1>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">
              Nghiên cứu kiến thức nguyên bản ở cột bên trái và bấm vào các từ được highlight để mở chú thích bóc tách, bẫy thuật ngữ và ví von đời thường trước khi lên bục giảng.
            </p>
          </div>

          {/* Quick CTA to scroll down or directly launch */}
          <div className="flex items-center gap-3 shrink-0 pt-2 md:pt-0">
            <button
              onClick={handleStartPractice}
              disabled={isSubmitting}
              className="px-5 py-2.5 rounded-2xl bg-[#7286D3] hover:bg-[#5066A1] text-white text-xs sm:text-sm font-bold shadow-xs hover:shadow-subtle transition-all cursor-pointer inline-flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>{isSubmitting ? "Đang khởi tạo..." : "Luyện tập ngay"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. LAYOUT CHIA 1:1 (SIDE-BY-SIDE: RAW KNOWLEDGE vs CHÚ THÍCH FEYNMAN)    */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        {/* --------------------------------------------------------------------- */}
        {/* CỘT TRÁI (50%): KIẾN THỨC RAW & CÁC TỪ KHÓA, TỪ BẪY, ĐIỂM KHÓ (*)     */}
        {/* --------------------------------------------------------------------- */}
        <div className="bg-white rounded-3xl border border-[#E8EEF8] shadow-subtle p-5 sm:p-6 space-y-6">
          {/* Header Cột Trái */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#EEF2FC] text-[#5066A1] flex items-center justify-center shrink-0">
                <FileText className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-base font-black text-slate-800">
                  Kiến Thức Nguyên Bản (Raw Content)
                </h2>
                <p className="text-[11px] text-slate-500">
                  Nhấp vào từ được highlight để mở chú thích bóc tách ở cột bên phải
                </p>
              </div>
            </div>

            {/* Thống kê nhanh */}
            <span className="text-[11px] font-bold px-2.5 py-1 rounded-xl bg-slate-100 text-slate-600 self-start sm:self-auto">
              {lectureData.annotationList.length} điểm chú thích
            </span>
          </div>

          {/* Legend / Bảng chú giải màu sắc */}
          <div className="flex flex-wrap items-center gap-2 p-2.5 rounded-2xl bg-[#F8FAFD] border border-[#E8EEF8] text-[11px]">
            <span className="font-bold text-slate-600 mr-1">Phân loại:</span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-blue-50 text-blue-700 border border-blue-200/80 font-medium">
              🔑 Khái niệm cốt lõi
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-rose-50 text-rose-700 border border-rose-200/80 font-medium">
              🚨 Bẫy thuật ngữ
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-amber-50 text-amber-800 border border-amber-200/80 font-medium">
              ⚠️ Điểm khó & ngộ nhận (*)
            </span>
          </div>

          {/* Văn bản Raw bài học chia thành các Section */}
          <div className="space-y-6 text-sm text-slate-700 leading-relaxed">
            {lectureData.sections.map((sec, secIdx) => (
              <div key={secIdx} className="space-y-2">
                <h3 className="text-xs font-black uppercase tracking-wider text-slate-500">
                  {sec.heading}
                </h3>
                <p className="leading-relaxed bg-white rounded-xl p-3 border border-slate-100/80 hover:border-slate-200 transition-colors">
                  {sec.tokens.map((token, tokIdx) => {
                    if (!token.annotationId) {
                      return <span key={tokIdx}>{token.text}</span>;
                    }

                    const isSelected = selectedAnnotationId === token.annotationId;
                    const type = token.type;

                    // Style tương ứng theo từng loại
                    let colorClasses = "bg-blue-50 text-blue-700 border-blue-200/80 hover:bg-blue-100";
                    if (type === "JARGON_TRAP") {
                      colorClasses = "bg-rose-50 text-rose-700 border-rose-200/80 hover:bg-rose-100";
                    } else if (type === "DIFFICULT_NUANCE" || token.hasStar) {
                      colorClasses = "bg-amber-50 text-amber-800 border-amber-200/80 hover:bg-amber-100";
                    }

                    return (
                      <span
                        key={tokIdx}
                        onClick={() => handleTokenClick(token.annotationId)}
                        title="Bấm để mở chú thích bóc tách ở cột bên phải"
                        className={`inline-flex items-center mx-1 my-0.5 px-2 py-0.5 rounded-lg border text-xs font-semibold cursor-pointer transition-all select-none ${colorClasses} ${
                          isSelected
                            ? "ring-2 ring-[#7286D3] ring-offset-1 font-bold shadow-xs scale-105"
                            : "hover:shadow-2xs"
                        }`}
                      >
                        {token.text}
                      </span>
                    );
                  })}
                </p>
              </div>
            ))}
          </div>

          {/* Footer Cột Trái */}
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span className="flex items-center gap-1.5">
              <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
              <span>Gợi ý: Click trực tiếp vào từ để xem bản chất đời thường</span>
            </span>
            <span className="font-mono text-[11px] text-slate-400">
              Trích xuất từ Cây Tri Thức
            </span>
          </div>
        </div>

        {/* --------------------------------------------------------------------- */}
        {/* CỘT PHẢI (50%): CHÚ THÍCH / TÓM TẮT GỌN (CHỈ HIỂN THỊ KHI CLICK TỪ)   */}
        {/* --------------------------------------------------------------------- */}
        <div className="bg-white rounded-3xl border border-[#E8EEF8] shadow-subtle p-5 sm:p-6 space-y-6 lg:sticky lg:top-20">
          {/* Header Cột Phải */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-purple-50 text-[#7286D3] flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-base font-black text-slate-800">
                  Chú Thích & Bóc Tách Feynman
                </h2>
                <p className="text-[11px] text-slate-500">
                  {selectedAnnotationId
                    ? "Đang hiển thị chú thích chi tiết cho từ được chọn"
                    : "Tóm tắt tổng quan bài học (Chọn từ ở cột trái để xem chi tiết)"}
                </p>
              </div>
            </div>

            {selectedAnnotationId && (
              <button
                onClick={() => setSelectedAnnotationId(null)}
                className="px-2.5 py-1 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-semibold transition-all inline-flex items-center gap-1 cursor-pointer"
                title="Đóng chú thích và trở về tóm tắt chung"
              >
                <X className="w-3 h-3" />
                <span>Đóng</span>
              </button>
            )}
          </div>

          {/* TRƯỜNG HỢP 1: NGƯỜI DÙNG ĐÃ CLICK VÀO TỪ HIGHLIGHT -> MỞ THẺ CHÚ THÍCH */}
          {activeAnnotation ? (
            <div className="space-y-4 animate-in fade-in duration-200">
              {/* Thẻ Header Chú Thích */}
              <div
                className={`p-4 rounded-2xl border ${
                  activeAnnotation.type === "JARGON_TRAP"
                    ? "bg-rose-50/70 border-rose-200 text-rose-900"
                    : activeAnnotation.type === "DIFFICULT_NUANCE"
                    ? "bg-amber-50/70 border-amber-200 text-amber-900"
                    : "bg-blue-50/70 border-blue-200 text-blue-900"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-white/90 shadow-2xs">
                    {activeAnnotation.badgeLabel}
                  </span>
                  {activeAnnotation.hasStar && (
                    <span className="text-xs font-extrabold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">
                      Dấu sao quan trọng (*)
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-black text-slate-900 mt-2">
                  "{activeAnnotation.term}"
                </h3>
              </div>

              {/* 1. Bản chất đời thường (ELI5) */}
              <div className="p-4 rounded-2xl bg-[#F8FAFD] border border-[#E2EAFD] space-y-1.5">
                <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-[#5066A1]" />
                  Bản chất đời thường (ELI5):
                </span>
                <p className="text-xs sm:text-sm text-slate-800 font-medium leading-relaxed">
                  {activeAnnotation.plainMeaning}
                </p>
              </div>

              {/* 2. Cảnh báo bẫy ngộ nhận (Trap Warning) */}
              <div className="p-4 rounded-2xl bg-rose-50/50 border border-rose-100 space-y-1.5">
                <span className="text-xs font-bold text-rose-800 flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
                  Cảnh báo bẫy ngộ nhận / Lạm dụng thuật ngữ:
                </span>
                <p className="text-xs sm:text-sm text-rose-900 leading-relaxed">
                  {activeAnnotation.trapWarning}
                </p>
              </div>

              {/* 3. Phép ví von đời thường (Recommended Analogy) */}
              <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-100 space-y-1.5">
                <span className="text-xs font-bold text-emerald-800 flex items-center gap-1.5">
                  <Lightbulb className="w-3.5 h-3.5 text-emerald-600" />
                  Hình ảnh ví von đời thường trực quan:
                </span>
                <p className="text-xs sm:text-sm text-emerald-950 font-medium leading-relaxed italic">
                  "{activeAnnotation.analogy}"
                </p>
              </div>

              {/* 4. Mẹo phản xạ khi lên Giảng Đài Socrates */}
              <div className="p-4 rounded-2xl bg-purple-50/50 border border-purple-100 space-y-1.5">
                <span className="text-xs font-bold text-purple-800 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#7286D3]" />
                  Mẹo phản xạ khi đối thoại với Khán Giả AI:
                </span>
                <p className="text-xs text-purple-900 leading-relaxed">
                  {activeAnnotation.socraticTip}
                </p>
              </div>
            </div>
          ) : (
            /* TRƯỜNG HỢP 2: KHI CHƯA CLICK VÀO TỪ NÀO -> TÓM TẮT GỌN VÀ HƯỚNG DẪN */
            <div className="space-y-4">
              {/* Thẻ Tóm tắt bản chất Ground Truth */}
              <div className="p-4 rounded-2xl bg-gradient-to-br from-[#EEF2FC]/70 to-[#F6F4FD]/70 border border-[#E2EAFD] space-y-2">
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-[#5066A1]" />
                  <span className="text-xs font-bold text-[#5066A1] uppercase tracking-wider">
                    Tóm Tắt Bản Chất Bài Học (Ground Truth)
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-800 font-medium leading-relaxed">
                  {lectureData.groundTruthSummary}
                </p>
              </div>

              {/* Hộp hướng dẫn trực quan */}
              <div className="p-5 rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 text-center space-y-2">
                <div className="w-10 h-10 rounded-full bg-white text-slate-400 mx-auto flex items-center justify-center shadow-2xs border border-slate-100">
                  <Lightbulb className="w-5 h-5 text-amber-500" />
                </div>
                <h4 className="text-xs sm:text-sm font-bold text-slate-800">
                  Chưa chọn từ khóa nào để chú thích
                </h4>
                <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                  Hãy nhấp chuột vào bất kỳ từ khóa 🔑, từ bẫy 🚨 hoặc điểm khó (*) ở cột bên trái để mở chú thích bóc tách theo Kỹ thuật Feynman.
                </p>
              </div>

              {/* Danh mục từ khóa nhanh (Quick Chip Directory) */}
              <div className="space-y-2 pt-1">
                <span className="text-xs font-bold text-slate-700 block">
                  Danh mục các điểm chú thích có trong bài:
                </span>
                <div className="flex flex-wrap gap-1.5 max-h-48 overflow-y-auto pr-1">
                  {lectureData.annotationList.map((ann) => (
                    <button
                      key={ann.id}
                      onClick={() => handleTokenClick(ann.id)}
                      className={`px-2.5 py-1 rounded-xl text-xs font-semibold border transition-all cursor-pointer flex items-center gap-1.5 ${
                        ann.type === "JARGON_TRAP"
                          ? "bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100"
                          : ann.type === "DIFFICULT_NUANCE"
                          ? "bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100"
                          : "bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100"
                      }`}
                    >
                      <span>
                        {ann.type === "JARGON_TRAP" ? "🚨" : ann.type === "DIFFICULT_NUANCE" ? "⚠️" : "🔑"}
                      </span>
                      <span className="truncate max-w-[180px]">{ann.term}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 4. KHỐI KHỞI ĐỘNG LUYỆN TẬP VỚI KHÁN GIẢ AI (BOTTOM LAUNCH BAR)             */}
      {/* ========================================================================= */}
      <div className="bg-white rounded-3xl border border-[#E8EEF8] shadow-subtle p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <div>
            <h3 className="text-base font-black text-slate-800 flex items-center gap-2">
              <Compass className="w-4 h-4 text-[#5066A1]" />
              Chọn Khán GiẢ AI Lắng Nghe
            </h3>
            <p className="text-xs text-slate-500">
              Mỗi nhân vật có một lăng kính nhận thức và phong cách hỏi vặn Socrates khác nhau
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-600">Độ khó:</span>
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
              {(["EASY", "MEDIUM", "HARD"] as const).map((diff) => (
                <button
                  key={diff}
                  type="button"
                  onClick={() => setDifficulty(diff)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    difficulty === diff
                      ? "bg-white text-slate-800 shadow-2xs"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  {diff === "EASY" ? "Cơ bản" : diff === "MEDIUM" ? "Tiêu chuẩn" : "Gắt gao"}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Danh sách 4 Persona Card rút gọn */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {availablePersonas.map((persona) => {
            const isSelected = selectedPersonaId === persona.id;
            return (
              <div
                key={persona.id}
                onClick={() => setSelectedPersonaId(persona.id)}
                className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center gap-3 ${
                  isSelected
                    ? "bg-[#F0F4FC] border-[#7286D3] ring-2 ring-[#7286D3]/20 shadow-xs"
                    : "bg-white border-slate-200/80 hover:bg-slate-50"
                }`}
              >
                <img
                  src={persona.avatar}
                  alt={persona.name}
                  className="w-12 h-12 rounded-xl object-cover shrink-0 border border-white shadow-xs"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <h4 className="text-xs font-bold text-slate-800 truncate">
                      {persona.name}
                    </h4>
                    {isSelected && (
                      <CheckCircle2 className="w-4 h-4 text-[#7286D3] shrink-0" />
                    )}
                  </div>
                  <p className="text-[11px] text-slate-500 truncate">
                    {persona.title}
                  </p>
                  <span className="text-[10px] text-slate-400 font-medium">
                    {persona.age}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Nút hành động Bắt đầu Lên Giảng Đài */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 bg-[#F8FAFD] p-4 rounded-2xl border border-[#E8EEF8]">
          <div className="text-xs text-slate-600 text-center sm:text-left">
            <span>Sẵn sàng giảng giải chủ đề </span>
            <strong className="text-slate-800 font-bold">"{lectureData.topic.title}"</strong>
            <span> cho </span>
            <strong className="text-[#5066A1] font-bold">{selectedPersona.name}</strong>
            <span> ({selectedPersona.title})</span>
          </div>

          <button
            onClick={handleStartPractice}
            disabled={isSubmitting}
            className="w-full sm:w-auto px-8 py-3 rounded-2xl bg-[#7286D3] hover:bg-[#5066A1] text-white text-sm font-bold shadow-xs hover:shadow-subtle transition-all cursor-pointer inline-flex items-center justify-center gap-2 shrink-0"
          >
            <span>{isSubmitting ? "Đang chuẩn bị phòng học..." : "Bắt Đầu Luyện Tập Với AI (Lên Giảng Đài)"}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default StageSetup;
