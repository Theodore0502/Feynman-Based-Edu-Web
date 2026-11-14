/**
 * File: src/pages/StageSetup.tsx
 * Mục đích: Giao diện Trang Luyện Tập (/stage/new) - Thiết kế Layout 1:1:
 *   - BÊN TRÁI (50%): Chat đối thoại thời gian thực với Khán Giả AI (Bé Bắp, Chị Mai, Bác Năm, Shark Tuấn).
 *   - BÊN PHẢI (50%): Nội dung kiến thức nguyên bản (Raw Knowledge) với các từ khóa, từ bẫy, điểm khó (*).
 *   - CƠ CHẾ POPUP HOVER: Di chuột vào từ highlight ở bên phải sẽ nổi popup chú thích Feynman, di chuột ra ngoài thì tự biến mất.
 *   - Breadcrumb đầu trang có đầy đủ Tên Ngành > Tên Môn > Tên Bài Học.
 */

import React, { useState, useEffect, useMemo, useRef } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { getAllPersonas, type PersonaDefinition } from "@/config/personas.config";
import { SupabaseService } from "@/lib/services/supabase-service";
import { GeminiCurriculumService } from "@/lib/services/gemini-service";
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
  Send,
  RotateCcw,
  Maximize2,
  ShieldAlert,
  Flame,
  Award,
} from "lucide-react";

interface PracticeChatMessage {
  id: string;
  role: "assistant" | "user";
  content: string;
  createdAt: string;
  clarityScore?: number;
  detectedAnalogy?: string | null;
  jargonDetected?: Array<{ term: string; isExplainedSimply: boolean; reason: string }>;
  isMastered?: boolean;
}

interface HoveredAnnotationState {
  annotation: LectureAnnotation;
  x: number;
  y: number;
  showAbove: boolean;
}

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

  // State cấu hình Persona
  const [availablePersonas, setAvailablePersonas] = useState<PersonaDefinition[]>([]);
  const [selectedPersonaId, setSelectedPersonaId] = useState<string>("child_10yo");

  // State Chat đối thoại bên trái
  const [messages, setMessages] = useState<PracticeChatMessage[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [clarityScore, setClarityScore] = useState<number | null>(null);
  const [isMastered, setIsMastered] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // State Popup Hover Chú Thích bên phải
  const [hoveredAnnotation, setHoveredAnnotation] = useState<HoveredAnnotationState | null>(null);

  // Nạp danh sách Persona AI
  useEffect(() => {
    const list = getAllPersonas();
    setAvailablePersonas(list);
  }, []);

  const currentPersona = useMemo(() => {
    return availablePersonas.find((p) => p.id === selectedPersonaId) || availablePersonas[0];
  }, [availablePersonas, selectedPersonaId]);

  // Sinh lời chào ban đầu của Persona khi đổi nhân vật hoặc khi load bài
  useEffect(() => {
    if (!currentPersona) return;

    let greeting = "";
    if (currentPersona.id === "child_10yo") {
      greeting = `Dạ chú/cô ơi! Con là Bé Bắp, năm nay con 10 tuổi học lớp 4. Chú giảng giải cho con về "${lectureData.topic.title}" với ạ! Con chỉ biết đồ chơi Lego với truyện tranh thôi, chú đừng dùng từ khó nghe chú!`;
    } else if (currentPersona.id === "non_tech") {
      greeting = `Chào bạn, mình là Mai làm ở phòng Nhân sự. Mình rất tò mò muốn hiểu về "${lectureData.topic.title}" nhưng mình hoàn toàn trái ngành và sợ từ ngữ kỹ thuật lắm. Bạn giải thích cơ chế bằng ví dụ văn phòng hay thực tế dễ hiểu giúp mình nhé!`;
    } else if (currentPersona.id === "farmer") {
      greeting = `Bác Năm chào cháu nghe! Cả đời bác gắn bó với ruộng đồng sông nước miền Tây, nghe người ta nói về "${lectureData.topic.title}" lạ tai quá. Cháu giảng giải mộc mạc xem nó giống gieo mạ hay dẫn nước vô ruộng thế nào cho bác hiểu với nghen!`;
    } else if (currentPersona.id === "investor") {
      greeting = `Chào bạn, tôi là Tuấn. Tôi muốn nghe bạn trình bày về "${lectureData.topic.title}". Hãy đi thẳng vào bản chất cốt lõi và cơ chế vận hành thực tế. Cắt bớt buzzword đi, giải thích ngắn gọn xem nào!`;
    } else {
      greeting = `Chào bạn! Mình đang lắng nghe bạn giảng giải về "${lectureData.topic.title}". Hãy giải thích thật đơn giản theo phương pháp Feynman nhé!`;
    }

    setMessages([
      {
        id: `greeting-${Date.now()}`,
        role: "assistant",
        content: greeting,
        createdAt: new Date().toISOString(),
      },
    ]);
    setClarityScore(null);
    setIsMastered(false);
  }, [selectedPersonaId, lectureData.topic.title, currentPersona]);

  // Cuộn mượt xuống đáy hộp chat khi có tin nhắn mới
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isSending]);

  // Handler gửi tin nhắn giải thích tới AI
  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputValue.trim() || isSending || !currentPersona) return;

    const userText = inputValue.trim();
    setInputValue("");

    const userMsg: PracticeChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: userText,
      createdAt: new Date().toISOString(),
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setIsSending(true);

    try {
      const chatHistory = nextMessages.map((m) => ({
        role: m.role,
        content: m.content,
      }));

      // Gọi API Gemini 1-lệnh thống nhất
      const result = await GeminiCurriculumService.executeLiveTrialTurn({
        topic: lectureData.topic.title,
        persona: currentPersona,
        chatHistory,
        userMessage: userText,
      });

      const assistantMsg: PracticeChatMessage = {
        id: `ai-${Date.now()}`,
        role: "assistant",
        content: result.personaReply,
        createdAt: new Date().toISOString(),
        clarityScore: result.currentClarityScore,
        detectedAnalogy: result.detectedAnalogy,
        jargonDetected: result.jargonDetected,
        isMastered: result.isMastered,
      };

      setMessages((prev) => [...prev, assistantMsg]);
      setClarityScore(result.currentClarityScore);
      if (result.isMastered) {
        setIsMastered(true);
      }
    } catch (err: any) {
      console.warn("Lỗi đối thoại AI Practice:", err);
      // Fallback câu hỏi Socratic nhẹ nhàng
      const fallbackReply =
        currentPersona.id === "child_10yo"
          ? "Dạ chú ơi, chú nói từ đó con chưa tưởng tượng ra được. Chú ví dụ như một món đồ chơi hay cái bánh được không chú?"
          : "Mình hiểu ý bạn rồi, nhưng cơ chế thực tế này diễn ra như thế nào trong đời sống vậy bạn?";

      setMessages((prev) => [
        ...prev,
        {
          id: `ai-fallback-${Date.now()}`,
          role: "assistant",
          content: fallbackReply,
          createdAt: new Date().toISOString(),
          clarityScore: 75,
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  // Handler rê chuột vào từ highlight (Mouse Enter -> Show Popup)
  const handleTokenMouseEnter = (e: React.MouseEvent<HTMLSpanElement>, annotationId?: string) => {
    if (!annotationId) return;
    const ann = lectureData.annotations[annotationId];
    if (!ann) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const showAbove = rect.bottom + 290 > window.innerHeight;

    setHoveredAnnotation({
      annotation: ann,
      x: Math.min(Math.max(rect.left + rect.width / 2, 190), window.innerWidth - 200),
      y: showAbove ? rect.top - 10 : rect.bottom + 10,
      showAbove,
    });
  };

  // Handler rê chuột ra ngoài (Mouse Leave -> Hide Popup)
  const handleTokenMouseLeave = () => {
    setHoveredAnnotation(null);
  };

  // Chuyển sang chế độ toàn màn hình trên Giảng Đài Live
  const handleOpenFullScreenLiveStage = async () => {
    const sessionParams = new URLSearchParams({
      topic: lectureData.topic.title,
      persona: selectedPersonaId,
      diff: "MEDIUM",
    });
    if (lectureData.domainSlug) sessionParams.set("domain", lectureData.domainSlug);
    if (lectureData.subjectSlug) sessionParams.set("subject", lectureData.subjectSlug);

    try {
      const createdSession = await SupabaseService.createSession(
        lectureData.topic.title,
        selectedPersonaId,
        "MEDIUM"
      );
      navigate(`/stage/${createdSession.id}?${sessionParams.toString()}`);
    } catch (err) {
      const fallbackId = `ses_${Date.now()}`;
      navigate(`/stage/${fallbackId}?${sessionParams.toString()}`);
    }
  };

  return (
    <div className="w-full space-y-5 pb-16 font-sans">
      {/* ========================================================================= */}
      {/* 1. BREADCRUMB ĐẦU TRANG CÓ TÊN BÀI HỌC VÀ NÚT ĐỔI BÀI                    */}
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
      {/* 2. LAYOUT 1:1: BÊN TRÁI CHAT VỚI AI - BÊN PHẢI NỘI DUNG KIẾN THỨC         */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* --------------------------------------------------------------------- */}
        {/* CỘT BÊN TRÁI (50%): CHAT ĐỐI THOẠI LUYỆN TẬP VỚI KHÁN GIẢ AI          */}
        {/* --------------------------------------------------------------------- */}
        <div className="bg-white rounded-3xl border border-[#E8EEF8] shadow-subtle flex flex-col h-[740px] overflow-hidden">
          {/* Header Khán giả AI & Đổi Persona */}
          <div className="p-4 sm:p-5 border-b border-slate-100 bg-[#F8FAFD] space-y-3 shrink-0">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative shrink-0">
                  <img
                    src={currentPersona?.avatar}
                    alt={currentPersona?.name}
                    className="w-11 h-11 rounded-2xl object-cover border-2 border-white shadow-xs"
                  />
                  <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 className="text-sm font-bold text-slate-800 truncate">
                      {currentPersona?.name}
                    </h2>
                    <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-[#7286D3] text-white">
                      {currentPersona?.badgeText || currentPersona?.title}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 truncate mt-0.5">
                    {currentPersona?.worldview}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-1.5 shrink-0">
                {clarityScore !== null && (
                  <span className="text-xs font-mono font-bold px-2 py-1 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200">
                    {clarityScore}/100 XP
                  </span>
                )}
                <button
                  onClick={handleOpenFullScreenLiveStage}
                  className="p-2 rounded-xl text-slate-500 hover:text-[#5066A1] hover:bg-white border border-transparent hover:border-slate-200 transition-all cursor-pointer"
                  title="Mở rộng Giảng Đài toàn màn hình"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Persona Switcher Pills (Bé Bắp, Chị Mai, Bác Năm, Shark Tuấn) */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 scrollbar-none pt-1">
              <span className="text-[11px] font-bold text-slate-400 shrink-0 mr-1">
                Đổi người nghe:
              </span>
              {availablePersonas.map((p) => {
                const isActive = selectedPersonaId === p.id;
                return (
                  <button
                    key={p.id}
                    onClick={() => setSelectedPersonaId(p.id)}
                    className={`px-2.5 py-1 rounded-xl text-xs font-semibold transition-all shrink-0 cursor-pointer flex items-center gap-1.5 ${
                      isActive
                        ? "bg-[#7286D3] text-white shadow-xs font-bold"
                        : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/80"
                    }`}
                  >
                    <span>{p.id === "child_10yo" ? "👦" : p.id === "non_tech" ? "👩" : p.id === "farmer" ? "👨‍🌾" : "🦈"}</span>
                    <span>{p.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Vùng Tin Nhắn Chat Cuộn Mượt */}
          <div className="flex-1 p-4 sm:p-5 overflow-y-auto space-y-4 bg-gradient-to-b from-white to-[#F8FAFD]/50">
            {messages.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={msg.id}
                  className={`flex gap-3 ${isUser ? "justify-end" : "justify-start"}`}
                >
                  {!isUser && (
                    <img
                      src={currentPersona?.avatar}
                      alt={currentPersona?.name}
                      className="w-8 h-8 rounded-xl object-cover shrink-0 mt-0.5 border border-white shadow-xs"
                    />
                  )}

                  <div className={`space-y-1.5 max-w-[85%] sm:max-w-[78%]`}>
                    <div
                      className={`p-3.5 sm:p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                        isUser
                          ? "bg-[#7286D3] text-white rounded-tr-none shadow-xs"
                          : "bg-white text-slate-800 rounded-tl-none border border-[#E8EEF8] shadow-xs"
                      }`}
                    >
                      {msg.content}
                    </div>

                    {/* Metadata nếu AI phát hiện ví von hoặc từ cấm */}
                    {!isUser && msg.detectedAnalogy && (
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 text-[11px] font-medium border border-emerald-200/80">
                        <Lightbulb className="w-3 h-3 text-emerald-600 shrink-0" />
                        <span>Ghi nhận ví von: "{msg.detectedAnalogy}"</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Indicator khi AI đang suy nghĩ */}
            {isSending && (
              <div className="flex items-center gap-3">
                <img
                  src={currentPersona?.avatar}
                  alt={currentPersona?.name}
                  className="w-8 h-8 rounded-xl object-cover shrink-0 border border-white shadow-xs animate-pulse"
                />
                <div className="bg-white border border-[#E8EEF8] p-3 rounded-2xl rounded-tl-none text-xs text-slate-500 flex items-center gap-2 shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-[#7286D3] animate-ping" />
                  <span>{currentPersona?.name} đang lắng nghe và suy ngẫm...</span>
                </div>
              </div>
            )}

            {/* Banner thấu suốt khi hoàn thành */}
            {isMastered && (
              <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-center space-y-1.5 shadow-subtle animate-in zoom-in-95 duration-300">
                <Award className="w-6 h-6 mx-auto text-amber-300" />
                <h4 className="text-sm font-black">XUẤT SẮC! BẠN ĐÃ GIẢNG GIẢI THẤU SUỐT!</h4>
                <p className="text-xs text-emerald-100">
                  {currentPersona?.name} đã hoàn toàn hiểu bản chất của chủ đề "{lectureData.topic.title}".
                </p>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Khung Nhập Lời Giảng Giải */}
          <form
            onSubmit={handleSendMessage}
            className="p-3.5 sm:p-4 bg-white border-t border-slate-100 flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={isSending}
              placeholder={`Nhắn tin giải thích cho ${currentPersona?.name}... (Enter để gửi)`}
              className="flex-1 px-4 py-2.5 rounded-2xl bg-[#F8FAFD] border border-[#E2EAFD] text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#7286D3]"
            />

            <button
              type="submit"
              disabled={!inputValue.trim() || isSending}
              className="p-2.5 sm:px-4 sm:py-2.5 rounded-2xl bg-[#7286D3] hover:bg-[#5066A1] disabled:opacity-50 text-white text-xs font-bold shadow-xs transition-all cursor-pointer inline-flex items-center gap-1.5 shrink-0"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Gửi</span>
            </button>
          </form>
        </div>

        {/* --------------------------------------------------------------------- */}
        {/* CỘT BÊN PHẢI (50%): NỘI DUNG KIẾN THỨC RAW & POPUP HOVER CHÚ THÍCH     */}
        {/* --------------------------------------------------------------------- */}
        <div className="bg-white rounded-3xl border border-[#E8EEF8] shadow-subtle p-5 sm:p-6 flex flex-col h-[740px] overflow-hidden">
          {/* Header Cột Phải */}
          <div className="pb-4 border-b border-slate-100 flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#EEF2FC] text-[#5066A1] flex items-center justify-center shrink-0">
                <FileText className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-base font-black text-slate-800">
                  Kiến Thức Bài Học (Raw Knowledge)
                </h2>
                <p className="text-[11px] text-slate-500">
                  Di chuột (hover) vào từ highlight để xem popup chú thích Feynman tức thì
                </p>
              </div>
            </div>

            <span className="text-[11px] font-bold px-2.5 py-1 rounded-xl bg-slate-100 text-slate-600 shrink-0">
              ~{lectureData.topic.estimatedReadingMinutes || 10} phút đọc
            </span>
          </div>

          {/* Vùng Nội Dung Kiến Thức Cuộn Được */}
          <div className="flex-1 overflow-y-auto space-y-5 pt-3 pr-1">
            {/* Thẻ Tóm tắt bản chất Ground Truth nhanh */}
            <div className="p-3.5 rounded-2xl bg-gradient-to-r from-[#EEF2FC]/70 via-[#F6F4FD]/70 to-[#FFF5F5]/70 border border-[#E2EAFD] space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#5066A1]">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>BẢN CHẤT CỐT LÕI (FEYNMAN GROUND TRUTH)</span>
              </div>
              <p className="text-xs text-slate-700 font-medium leading-relaxed">
                {lectureData.groundTruthSummary}
              </p>
            </div>

            {/* Legend chú giải màu sắc */}
            <div className="flex flex-wrap items-center gap-2 p-2 rounded-xl bg-[#F8FAFD] border border-slate-100 text-[10px]">
              <span className="font-bold text-slate-500">Rê chuột xem chú thích:</span>
              <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200 font-medium">
                🔑 Khái niệm cốt lõi
              </span>
              <span className="px-2 py-0.5 rounded-md bg-rose-50 text-rose-700 border border-rose-200 font-medium">
                🚨 Bẫy thuật ngữ
              </span>
              <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200 font-medium">
                ⚠️ Điểm khó (*)
              </span>
            </div>

            {/* Các phân đoạn văn bản Raw */}
            <div className="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
              {lectureData.sections.map((sec, secIdx) => (
                <div key={secIdx} className="space-y-1.5">
                  <h3 className="text-[11px] font-black uppercase tracking-wider text-slate-500">
                    {sec.heading}
                  </h3>
                  <div className="p-3.5 rounded-2xl bg-[#FCFDFF] border border-slate-100 leading-relaxed text-slate-700">
                    {sec.tokens.map((token, tokIdx) => {
                      if (!token.annotationId) {
                        return <span key={tokIdx}>{token.text}</span>;
                      }

                      const type = token.type;
                      let colorClasses = "bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100";
                      if (type === "JARGON_TRAP") {
                        colorClasses = "bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100";
                      } else if (type === "DIFFICULT_NUANCE" || token.hasStar) {
                        colorClasses = "bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100";
                      }

                      return (
                        <span
                          key={tokIdx}
                          onMouseEnter={(e) => handleTokenMouseEnter(e, token.annotationId)}
                          onMouseLeave={handleTokenMouseLeave}
                          className={`inline-flex items-center mx-1 my-0.5 px-2 py-0.5 rounded-lg border text-xs font-semibold cursor-help transition-all select-none ${colorClasses} hover:shadow-2xs hover:scale-105`}
                        >
                          {token.text}
                        </span>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer Cột Phải */}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 shrink-0">
            <span className="flex items-center gap-1.5 text-[11px]">
              <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
              <span>Di chuột vào từ để xem popup giải thích & ẩn dụ</span>
            </span>
            <span className="font-mono text-[11px] text-slate-400">
              {lectureData.annotationList.length} chú thích
            </span>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. POPUP HOVER NỔI TRÊN MÀN HÌNH (FLOATING POPOVER CARD KHI RÊ CHUỘT)     */}
      {/* ========================================================================= */}
      {hoveredAnnotation && (
        <div
          style={{
            position: "fixed",
            top: `${hoveredAnnotation.y}px`,
            left: `${hoveredAnnotation.x}px`,
            transform: hoveredAnnotation.showAbove
              ? "translate(-50%, -100%)"
              : "translate(-50%, 0)",
            zIndex: 9999,
          }}
          className="w-[320px] sm:w-[360px] bg-white rounded-2xl shadow-xl border border-slate-200/90 p-4 space-y-3 pointer-events-none transition-all animate-in fade-in zoom-in-95 duration-150 backdrop-blur-md"
        >
          {/* Header Popup */}
          <div
            className={`p-2.5 rounded-xl border ${
              hoveredAnnotation.annotation.type === "JARGON_TRAP"
                ? "bg-rose-50/80 border-rose-200 text-rose-900"
                : hoveredAnnotation.annotation.type === "DIFFICULT_NUANCE"
                ? "bg-amber-50/80 border-amber-200 text-amber-900"
                : "bg-blue-50/80 border-blue-200 text-blue-900"
            }`}
          >
            <div className="flex items-center justify-between gap-1">
              <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-white shadow-2xs">
                {hoveredAnnotation.annotation.badgeLabel}
              </span>
              {hoveredAnnotation.annotation.hasStar && (
                <span className="text-[10px] font-bold text-amber-700 bg-amber-100 px-1.5 py-0.5 rounded">
                  Lưu ý (*)
                </span>
              )}
            </div>
            <h4 className="text-xs sm:text-sm font-black text-slate-900 mt-1.5 truncate">
              "{hoveredAnnotation.annotation.term}"
            </h4>
          </div>

          {/* 1. Bản chất đời thường (ELI5) */}
          <div className="space-y-1">
            <span className="text-[11px] font-bold text-slate-700 flex items-center gap-1">
              <BookOpen className="w-3 h-3 text-[#5066A1]" />
              Bản chất đời thường:
            </span>
            <p className="text-xs text-slate-800 leading-relaxed">
              {hoveredAnnotation.annotation.plainMeaning}
            </p>
          </div>

          {/* 2. Cảnh báo bẫy ngộ nhận */}
          <div className="space-y-1">
            <span className="text-[11px] font-bold text-rose-700 flex items-center gap-1">
              <AlertTriangle className="w-3 h-3 text-rose-500" />
              Cảnh báo bẫy thuật ngữ:
            </span>
            <p className="text-xs text-rose-900 leading-relaxed">
              {hoveredAnnotation.annotation.trapWarning}
            </p>
          </div>

          {/* 3. Phép ví von đời thường */}
          <div className="space-y-1 bg-emerald-50/60 p-2.5 rounded-xl border border-emerald-100">
            <span className="text-[11px] font-bold text-emerald-800 flex items-center gap-1">
              <Lightbulb className="w-3 h-3 text-emerald-600" />
              Ví von trực quan:
            </span>
            <p className="text-xs text-emerald-950 font-medium italic leading-relaxed">
              "{hoveredAnnotation.annotation.analogy}"
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default StageSetup;
