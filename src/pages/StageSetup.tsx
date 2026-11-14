/**
 * File: src/pages/StageSetup.tsx
 * Mục đích: Giao diện Trang Luyện Tập (/stage/new) - Thiết kế Layout 1:1 Khớp Height Màn Hình:
 *   - BÊN TRÁI (50%): Chat đối thoại thời gian thực với Khán Giả AI (Bé Bắp, Chị Mai, Bác Năm, Shark Tuấn)
 *     kèm tính năng Chat văn bản + Voice thu âm cố định dưới đáy (không cần scroll).
 *   - BÊN PHẢI (50%): Nội dung kiến thức nguyên bản (Raw Knowledge) với Tiêu đề bài học cố định ở trên,
 *     chỉ có vùng nội dung cuộn độc lập.
 *   - GIẢI PHÁP 2 (PINNED FLOATING CARD): Di chuột vào từ highlight sẽ nổi thẻ chú thích cố định ở góc dưới
 *     bên phải của khung bài học (bottom-4 right-4), hoàn toàn không che chữ người dùng đang đọc.
 */

import React, { useState, useEffect, useMemo, useRef } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { getAllPersonas, type PersonaDefinition } from "@/config/personas.config";
import { SupabaseService } from "@/lib/services/supabase-service";
import { GeminiCurriculumService } from "@/lib/services/gemini-service";
import { useSpeechToText } from "@/hooks/useSpeechToText";
import { VoiceRecorderButton } from "@/components/shared/VoiceRecorderButton";
import { useAuthStore } from "@/hooks/useAuthStore";
import { UserProgressService } from "@/lib/services/user-progress-service";
import {
  buildLectureContent,
  type LectureAnnotation,
} from "@/lib/services/lecture-content-builder";
import {
  ArrowLeft,
  Send,
  Maximize2,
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

export const StageSetup: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Đọc query parameters từ URL
  const topicQuery = searchParams.get("topic") || "";
  const domainQuery = searchParams.get("domain") || "";
  const subjectQuery = searchParams.get("subject") || "";

  // Người dùng hiện tại để ghi nhận tiến trình độc lập
  const { user } = useAuthStore();
  const userId = user?.id || user?.email || user?.username || "guest";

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

  // Hook nhận diện giọng nói (Voice to text)
  const { isListening, toggleListening, isSupported } = useSpeechToText(
    (spokenText) => {
      setInputValue((prev) => (prev ? `${prev} ${spokenText}` : spokenText));
    }
  );

  // State Thẻ Chú Thích Ghim Nổi (Giải pháp 2: Pinned Floating Card ở góc dưới phải)
  const [hoveredAnnotation, setHoveredAnnotation] = useState<LectureAnnotation | null>(null);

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

    // Ghi nhận bài giảng đang học (IN_PROGRESS) cho user hiện tại trong JSON state
    const currentTopicSlug = lectureData.topic.slug || lectureData.topic.id || topicQuery;
    UserProgressService.recordTopicProgress(userId, currentTopicSlug, {
      status: "IN_PROGRESS",
      highestClarityScore: clarityScore,
    });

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
      const isNowMastered = Boolean(result.isMastered || (result.currentClarityScore && result.currentClarityScore >= 80));
      if (isNowMastered) {
        setIsMastered(true);
      }

      // Cập nhật tiến trình hoàn thành vào JSON state độc lập của user
      UserProgressService.recordTopicProgress(userId, currentTopicSlug, {
        status: isNowMastered ? "COMPLETED" : "IN_PROGRESS",
        highestClarityScore: result.currentClarityScore,
      });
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

  // Handler rê chuột vào từ highlight (Mouse Enter -> Kích hoạt Thẻ Ghim ở góc dưới phải)
  const handleTokenMouseEnter = (annotationId?: string) => {
    if (!annotationId) return;
    const ann = lectureData.annotations[annotationId];
    if (ann) {
      setHoveredAnnotation(ann);
    }
  };

  // Handler rê chuột ra ngoài (Mouse Leave -> Tắt Thẻ Ghim)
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
    <div className="w-full h-full min-h-0 flex flex-col overflow-hidden font-sans">
      {/* ========================================================================= */}
      {/* LAYOUT 1:1 KHỚP CHIỀU CAO: BÊN TRÁI CHAT VỚI AI - BÊN PHẢI NỘI DUNG       */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-5 flex-1 min-h-0 overflow-hidden">
        {/* --------------------------------------------------------------------- */}
        {/* CỘT BÊN TRÁI (50%): CHAT ĐỐI THOẠI LUYỆN TẬP VỚI KHÁN GIẢ AI          */}
        {/* --------------------------------------------------------------------- */}
        <div className="bg-white rounded-2xl sm:rounded-3xl border border-[#E8EEF8] shadow-xs flex flex-col h-full min-h-0 overflow-hidden">
          {/* Header Khán giả AI & Đổi Persona (Cố định shrink-0) */}
          <div className="p-3.5 sm:p-4 border-b border-slate-100 bg-[#F8FAFD] space-y-2.5 shrink-0">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="relative shrink-0">
                  <img
                    src={currentPersona?.avatar}
                    alt={currentPersona?.name}
                    className="w-10 h-10 rounded-2xl object-cover border-2 border-white shadow-xs"
                  />
                  <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white" />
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
                  <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200">
                    {clarityScore}/100 XP
                  </span>
                )}
                <button
                  type="button"
                  onClick={handleOpenFullScreenLiveStage}
                  className="p-2 rounded-xl text-slate-500 hover:text-[#5066A1] hover:bg-white border border-transparent hover:border-slate-200 transition-all cursor-pointer"
                  title="Mở rộng Giảng Đài toàn màn hình"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Persona Switcher Pills (Bé Bắp, Chị Mai, Bác Năm, Shark Tuấn) */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 scrollbar-none pt-0.5">
              <span className="text-[11px] font-bold text-slate-400 shrink-0 mr-1">
                Đổi người nghe:
              </span>
              {availablePersonas.map((p) => {
                const isActive = selectedPersonaId === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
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

          {/* Vùng Tin Nhắn Chat Cuộn Mượt (Chỉ vùng này cuộn) */}
          <div className="flex-1 min-h-0 p-4 sm:p-5 overflow-y-auto space-y-3.5 bg-gradient-to-b from-white to-[#F8FAFD]/40">
            {messages.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={msg.id}
                  className={`flex gap-2.5 ${isUser ? "justify-end" : "justify-start"}`}
                >
                  {!isUser && (
                    <img
                      src={currentPersona?.avatar}
                      alt={currentPersona?.name}
                      className="w-8 h-8 rounded-xl object-cover shrink-0 mt-0.5 border border-white shadow-xs"
                    />
                  )}

                  <div className="space-y-1.5 max-w-[85%] sm:max-w-[78%]">
                    <div
                      className={`p-3.5 sm:p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                        isUser
                          ? "bg-[#7286D3] text-white rounded-tr-none shadow-xs"
                          : "bg-white text-slate-800 rounded-tl-none border border-[#E8EEF8] shadow-xs"
                      }`}
                    >
                      {msg.content}
                    </div>

                    {/* Ghi nhận ví von nếu có */}
                    {!isUser && msg.detectedAnalogy && (
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 text-[11px] font-medium border border-emerald-200/80">
                        <span>Ghi nhận ví von: "{msg.detectedAnalogy}"</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Indicator khi AI đang phản hồi */}
            {isSending && (
              <div className="flex items-center gap-2.5">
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

          {/* Khung Nhập Lời Giảng Giải & Voice Recorder (Cố định ở đáy, shrink-0) */}
          <form
            onSubmit={handleSendMessage}
            className="p-3 sm:p-3.5 bg-white border-t border-slate-100 flex items-center gap-2 shrink-0"
          >
            {/* Nút thu âm giọng nói trực tiếp */}
            <VoiceRecorderButton
              isListening={isListening}
              onToggle={toggleListening}
              isSupported={isSupported}
            />

            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={isSending}
              placeholder={`Nhắn tin giải thích cho ${currentPersona?.name}... (Enter để gửi)`}
              className="flex-1 px-3.5 py-2.5 rounded-2xl bg-[#F8FAFD] border border-[#E2EAFD] text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#7286D3]"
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
        {/* CỘT BÊN PHẢI (50%): NỘI DUNG KIẾN THỨC BÀI HỌC (RAW KNOWLEDGE)        */}
        {/* --------------------------------------------------------------------- */}
        <div className="relative bg-white rounded-2xl sm:rounded-3xl border border-[#E8EEF8] shadow-xs flex flex-col h-full min-h-0 overflow-hidden">
          {/* Header Cột Phải: Tiêu đề bài học & Nút Đổi bài (Cố định shrink-0) */}
          <div className="p-4 sm:p-5 border-b border-slate-100 bg-[#F8FAFD] shrink-0 space-y-2">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 space-y-1">
                <div className="flex items-center gap-1.5 flex-wrap text-xs text-slate-500 font-medium">
                  <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200/80 text-slate-600 font-medium text-[11px]">
                    {lectureData.domainName || "Chương trình đào tạo"}
                  </span>
                  <span>/</span>
                  <span className="text-slate-600 font-medium text-[11px] truncate max-w-[200px]" title={lectureData.subjectName}>
                    {lectureData.subjectName || "Môn học"}
                  </span>
                </div>
                <h2 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                  {lectureData.topic.title}
                </h2>
              </div>

              {/* Nút Đổi bài học khác */}
              <Link
                to={
                  lectureData.domainSlug && lectureData.subjectSlug
                    ? `/lectures/${lectureData.domainSlug}/${lectureData.subjectSlug}`
                    : "/lectures"
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 hover:text-[#5066A1] text-xs font-semibold border border-slate-200/90 transition-all shrink-0 cursor-pointer shadow-2xs"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Đổi bài học khác</span>
              </Link>
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-500 pt-0.5">
              <span>Thời lượng đọc: ~{lectureData.topic.estimatedReadingMinutes || 10} phút</span>
              <span className="italic text-slate-400">
                Di chuột vào từ được đóng khung để xem giải thích ở góc phải
              </span>
            </div>
          </div>

          {/* Vùng Nội Dung Bài Học Cuộn Độc Lập (flex-1 min-h-0 overflow-y-auto pb-36) */}
          <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-6 space-y-5 pb-36">
            {/* Thẻ Tóm tắt bản chất Ground Truth */}
            <div className="p-3.5 rounded-2xl bg-[#EEF2FC]/70 border border-[#E2EAFD] space-y-1">
              <div className="text-xs font-bold text-[#5066A1] uppercase tracking-wider">
                BẢN CHẤT CỐT LÕI (FEYNMAN GROUND TRUTH)
              </div>
              <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                {lectureData.groundTruthSummary}
              </p>
            </div>

            {/* Các phân đoạn văn bản kiến thức nguyên bản */}
            <div className="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
              {lectureData.sections.map((sec, secIdx) => (
                <div key={secIdx} className="space-y-1.5">
                  <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    {sec.heading}
                  </h3>
                  <div className="p-3.5 sm:p-4 rounded-2xl bg-[#FCFDFF] border border-slate-100 leading-relaxed text-slate-800">
                    {sec.tokens.map((token, tokIdx) => {
                      if (!token.annotationId) {
                        return <span key={tokIdx}>{token.text}</span>;
                      }

                      return (
                        <span
                          key={tokIdx}
                          onMouseEnter={() => handleTokenMouseEnter(token.annotationId)}
                          onMouseLeave={handleTokenMouseLeave}
                          className="inline-block mx-0.5 my-0.5 px-2 py-0.5 rounded-md bg-[#EEF2FC] hover:bg-[#DCE6FA] text-[#334D8F] font-semibold text-xs border border-[#C8D7F7] cursor-pointer transition-colors shadow-2xs hover:border-[#7286D3]"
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

          {/* ========================================================================= */}
          {/* GIẢI PHÁP 2: THẺ GHIM NỔI CỐ ĐỊNH Ở GÓC DƯỚI BÊN PHẢI (PINNED FLOATING CARD) */}
          {/* Không bám theo chuột, không che khuất dòng chữ bạn đang đọc              */}
          {/* ========================================================================= */}
          {hoveredAnnotation && (
            <div className="absolute bottom-4 right-4 z-30 w-[310px] sm:w-[350px] bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border border-slate-200/90 p-4 space-y-2.5 pointer-events-none transition-all duration-200 animate-in fade-in slide-in-from-bottom-2">
              {/* Header: Thuật ngữ & Tên thuật ngữ */}
              <div className="pb-2 border-b border-slate-100 flex items-center justify-between gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#EEF2FC] text-[#5066A1]">
                  Thuật ngữ
                </span>
                <span className="text-[10px] text-slate-400 italic">Chú thích tự động</span>
              </div>

              <div>
                <h4 className="text-sm font-bold text-slate-900 leading-snug">
                  "{hoveredAnnotation.term}"
                </h4>
              </div>

              {/* Phần 1: Giải thích khái niệm, ý nghĩa của thuật ngữ hoặc cụm từ đó */}
              <div className="space-y-1">
                <div className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                  Khái niệm & Ý nghĩa:
                </div>
                <p className="text-xs text-slate-700 leading-relaxed font-normal">
                  {hoveredAnnotation.plainMeaning}
                </p>
              </div>

              {/* Phần 2: Gợi ý giải thích đơn giản đời thường */}
              <div className="space-y-1 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                <div className="text-[11px] font-bold text-slate-800">
                  Gợi ý giải thích đơn giản đời thường:
                </div>
                <p className="text-xs text-slate-700 leading-relaxed italic">
                  "{hoveredAnnotation.analogy}"
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StageSetup;
