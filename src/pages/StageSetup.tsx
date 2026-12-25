import { readingFor } from "@/data/lesson-reading";
import { lessonNotes } from "@/data/lesson-notes";
/**
 * File: src/pages/StageSetup.tsx
 * Mục đích: Giao diện Trang Luyện Tập (/stage/new) - Thiết kế Layout 1:1 Khớp Height Màn Hình:
 *   - BÊN TRÁI (50%): Chat đối thoại thời gian thực với Khán Giả AI (Bé Bắp, Chị Mai, Bác Năm, Thầy Tuấn)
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
import { GeminiCurriculumService, buildPersonaFallbackReply } from "@/lib/services/gemini-service";
import { useSpeechToText } from "@/hooks/useSpeechToText";
import { VoiceRecorderButton } from "@/components/shared/VoiceRecorderButton";
import {loadStageLesson} from "@/lib/services/library";
import type {CatalogTopic} from "@/types/catalog.types";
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
  Lightbulb,
  Pin,
  X,
  ChevronDown,
  ChevronUp,
  BookOpen,
  Sparkles,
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
  const [params] = useSearchParams();
  const key = params.get("topic") ?? "";
  const uid = useAuthStore(s=>s.user?.id);
  const remote = /^(private|community)-/.test(key);
  return remote ? <RemoteStage key={key+uid} id={key} uid={uid}/> : <StageContent key={key}/>;
};

function RemoteStage({id,uid}:{id:string;uid?:string}) {
  const [topic,setTopic]=useState<CatalogTopic>();
  const [failed,fail]=useState(false);
  useEffect(()=>{
    let active=true;
    loadStageLesson(id,uid).then(t=>{if(active)setTopic(t)}).catch(()=>{if(active)fail(true)});
    return ()=>{active=false};
  },[id,uid]);
  if(failed)return <p role="alert" className="p-6">Bài không tồn tại hoặc bạn không có quyền đọc. <a className="underline" href="/library">Về kho cá nhân</a></p>;
  if(!topic)return <p className="p-6">Đang mở bài…</p>;
  return <StageContent override={topic}/>;
}

const StageContent: React.FC<{override?:CatalogTopic}> = ({override}) => {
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
    return buildLectureContent(topicQuery, domainQuery, subjectQuery,override);
  }, [topicQuery, domainQuery, subjectQuery,override]);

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
  const baseSpeechInputRef = useRef("");

  const { isListening, toggleListening, isSupported, stopListening } = useSpeechToText(
    (spokenText) => {
      const base = baseSpeechInputRef.current;
      const clean = spokenText.trim();
      if (!clean) return;
      setInputValue(base ? `${base} ${clean}` : clean);
    }
  );

  const handleToggleListening = () => {
    if (!isListening) {
      // Khi chuẩn bị ghi âm, lưu lại nội dung đang có trong input để nối tiếp (không bị lặp từ)
      baseSpeechInputRef.current = inputValue.trim();
    }
    toggleListening();
  };

  // State Thanh Tra Thuật Ngữ Cố Định Ở Đáy (Docked Inspector Bar)
  const [hoveredAnnotationId, setHoveredAnnotationId] = useState<string | null>(null);
  const [pinnedAnnotationId, setPinnedAnnotationId] = useState<string | null>(null);
  const [isInspectorCollapsed, setIsInspectorCollapsed] = useState<boolean>(false);

  // Thuật ngữ đang hiển thị: ưu tiên từ đang hover, nếu không hover thì hiển thị từ đã ghim
  const activeAnnotationId = hoveredAnnotationId || pinnedAnnotationId;
  const activeAnnotation = activeAnnotationId ? lectureData.annotations[activeAnnotationId] : null;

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
      greeting = `Chào bạn, tôi là Thầy Tuấn. Tôi sẽ đóng vai trò phản biện bạn về bài học "${lectureData.topic.title}". Tôi không cần bạn đọc lại định nghĩa sách vở. Hãy giải thích thẳng vào bản chất cơ chế vận hành bên dưới, và trong thực tế khi gặp bài toán tải cao thì kỹ thuật tối ưu ở đây là gì? Trình bày ngắn gọn, mạch lạc xem nào!`;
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

    if (isListening) {
      stopListening();
    }
    const userText = inputValue.trim();
    setInputValue("");
    baseSpeechInputRef.current = "";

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
        lessonContext: JSON.stringify({
          concepts: lectureData.topic.requiredConcepts,
          userProvidedSummary: override?.summary.slice(0,5000),
          notes: lessonNotes[lectureData.topic.id]?.definitions,
          example: lessonNotes[lectureData.topic.id]?.example,
        }),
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
      // Fallback câu hỏi Socratic chuẩn xác theo đúng Persona
      const fallbackReply = buildPersonaFallbackReply(
        currentPersona,
        userText,
        lectureData.topic.title
      );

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

  // Handler rê chuột vào từ highlight (Xem nhanh ở thanh tra đáy)
  const handleTokenMouseEnter = (annotationId?: string) => {
    if (!annotationId) return;
    setHoveredAnnotationId(annotationId);
  };

  // Handler rê chuột ra ngoài
  const handleTokenMouseLeave = () => {
    setHoveredAnnotationId(null);
  };

  // Handler click vào từ để ghim cố định / bỏ ghim
  const handleTokenClick = (annotationId?: string) => {
    if (!annotationId) return;
    if (pinnedAnnotationId === annotationId) {
      setPinnedAnnotationId(null);
    } else {
      setPinnedAnnotationId(annotationId);
      setIsInspectorCollapsed(false);
    }
  };

  const handleUnpin = () => {
    setPinnedAnnotationId(null);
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
                  hidden={topicQuery.startsWith("private-")}
                  className="p-2 rounded-xl text-slate-500 hover:text-[#5066A1] hover:bg-white border border-transparent hover:border-slate-200 transition-all cursor-pointer"
                  title="Mở rộng Giảng Đài toàn màn hình"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Persona Switcher Pills (Bé Bắp, Chị Mai, Bác Năm, Thầy Tuấn) */}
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
              onToggle={handleToggleListening}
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
                Rê chuột hoặc bấm vào từ đóng khung để tra cứu ở thanh công cụ chân trang (không che chữ)
              </span>
            </div>
          </div>

          {/* Vùng Nội Dung Bài Học Cuộn Độc Lập (flex-1 min-h-0 overflow-y-auto, không bị che khuất) */}
          <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-6 space-y-5">
            {/* Thẻ Tóm tắt bản chất Ground Truth */}
            <div className="p-3.5 rounded-2xl bg-[#EEF2FC]/70 border border-[#E2EAFD] space-y-1">
              <div className="text-xs font-bold text-[#5066A1] uppercase tracking-wider">
                TÓM TẮT BÀI HỌC
              </div>
              <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                {lectureData.groundTruthSummary}
              </p>
              {readingFor(lectureData.topic) && <a className="text-xs underline text-blue-700" target="_blank" rel="noopener noreferrer" href={readingFor(lectureData.topic)}>Đọc tài liệu tham khảo</a>}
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

                      const isHovered = hoveredAnnotationId === token.annotationId;
                      const isPinned = pinnedAnnotationId === token.annotationId;
                      const isActive = isHovered || isPinned;

                      return (
                        <button
                          type="button"
                          key={tokIdx}
                          onClick={() => handleTokenClick(token.annotationId)}
                          onMouseEnter={() => handleTokenMouseEnter(token.annotationId)}
                          onMouseLeave={handleTokenMouseLeave}
                          className={`inline-block mx-0.5 my-0.5 px-2 py-0.5 rounded-md font-semibold text-xs border cursor-pointer transition-all ${
                            isPinned
                              ? "bg-amber-100 text-amber-900 border-amber-300 ring-2 ring-amber-300 shadow-xs"
                              : isActive
                              ? "bg-[#DCE6FA] text-[#243A73] border-[#7286D3] ring-2 ring-[#7286D3]/40 shadow-xs"
                              : "bg-[#EEF2FC] hover:bg-[#DCE6FA] text-[#334D8F] border-[#C8D7F7] shadow-2xs hover:border-[#7286D3]"
                          }`}
                          title="Click để ghim xem lâu, rê chuột để xem nhanh"
                        >
                          {token.text}
                          {isPinned && <span className="ml-1 text-[10px]">📌</span>}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ========================================================================= */}
          {/* NGĂN CHÚ THÍCH CỐ ĐỊNH Ở CHÂN CỘT (DOCKED INSPECTOR PANEL)               */}
          {/* 100% không bao giờ che chữ: Nằm độc lập ở đáy cột, ngoài vùng cuộn đọc  */}
          {/* ========================================================================= */}
          <div className="shrink-0 border-t border-slate-200/90 bg-[#F8FAFD] transition-all duration-200">
            {isInspectorCollapsed ? (
              // Trạng thái thu gọn mỏng
              <div className="px-4 py-2 flex items-center justify-between text-xs text-slate-500">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#7286D3]" />
                  <span className="font-medium text-slate-700">
                    {activeAnnotation ? `Thuật ngữ: "${activeAnnotation.term}"` : "Ngăn tra cứu thuật ngữ (Đang thu gọn)"}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsInspectorCollapsed(false)}
                  className="px-2.5 py-1 rounded-lg text-xs font-semibold text-[#5066A1] hover:bg-white hover:shadow-2xs transition-all flex items-center gap-1 cursor-pointer"
                >
                  <span>Mở rộng</span>
                  <ChevronUp className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : activeAnnotation ? (
              // Có thuật ngữ đang được xem (hover hoặc ghim)
              <div className="p-3.5 sm:p-4 space-y-2.5 animate-in fade-in duration-150">
                {/* Thanh tiêu đề của Inspector */}
                <div className="flex items-center justify-between gap-2 border-b border-slate-200/70 pb-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#EEF2FC] text-[#5066A1] shrink-0">
                      Thuật ngữ
                    </span>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                      "{activeAnnotation.term}"
                    </h4>
                    {pinnedAnnotationId === activeAnnotationId ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 border border-amber-200/80 shrink-0">
                        <Pin className="w-2.5 h-2.5" /> Đã ghim
                      </span>
                    ) : (
                      <span className="text-[10px] text-slate-400 italic hidden sm:inline shrink-0">
                        (Bấm vào từ để ghim cố định khi giải thích)
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {pinnedAnnotationId && (
                      <button
                        type="button"
                        onClick={handleUnpin}
                        className="text-[11px] font-medium text-slate-500 hover:text-slate-800 px-2 py-0.5 rounded-md hover:bg-white border border-transparent hover:border-slate-200 transition-all flex items-center gap-1 cursor-pointer"
                        title="Bỏ ghim"
                      >
                        <X className="w-3 h-3" />
                        <span>Bỏ ghim</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setIsInspectorCollapsed(true)}
                      className="p-1 rounded-md text-slate-400 hover:text-slate-600 hover:bg-white transition-all cursor-pointer"
                      title="Thu gọn ngăn chú thích"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Nội dung 2 cột: Khái niệm & Ví von đời thường */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-3 text-xs">
                  {/* Cột 1: Khái niệm & Ý nghĩa cốt lõi */}
                  <div className="p-2.5 rounded-xl bg-white border border-slate-200/80 space-y-1">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                      <BookOpen className="w-3 h-3 text-[#7286D3]" />
                      <span>Khái niệm & Ý nghĩa cốt lõi</span>
                    </div>
                    <p className="text-slate-700 leading-relaxed font-normal text-[11px] sm:text-xs">
                      {activeAnnotation.plainMeaning || "Chưa có định nghĩa đã biên tập cho mục này. Hãy đối chiếu với giáo trình trước khi giảng lại."}
                    </p>
                  </div>

                  {/* Cột 2: Gợi ý ví von đời thường */}
                  <div className="p-2.5 rounded-xl bg-[#EEF2FC]/70 border border-[#DCE6FA] space-y-1">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#334D8F] flex items-center gap-1">
                      <Lightbulb className="w-3 h-3 text-amber-500" />
                      <span>Gợi ý ví von đời thường</span>
                    </div>
                    <p className="text-slate-700 leading-relaxed italic text-[11px] sm:text-xs">
                      {activeAnnotation.analogy || "Bạn gặp khái niệm này trong tình huống nào? Hãy mô tả một trường hợp cụ thể."}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              // Trạng thái chờ khi chưa rê chuột vào từ nào
              <div className="p-3 sm:p-3.5 flex items-center justify-between gap-3 text-xs text-slate-500">
                <div className="flex items-center gap-2">
                  <Lightbulb className="w-4 h-4 text-amber-500 shrink-0" />
                  <span className="leading-snug">
                    Rê chuột hoặc click vào các <span className="font-semibold text-[#5066A1] bg-[#EEF2FC] px-1.5 py-0.5 rounded border border-[#C8D7F7]/60">thuật ngữ đóng khung</span> bên trên để tra cứu tức thì bản chất & ví von mà <span className="font-semibold text-slate-700">không bị che chữ</span>.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsInspectorCollapsed(true)}
                  className="p-1 text-slate-400 hover:text-slate-600 rounded transition-all shrink-0 cursor-pointer"
                  title="Thu gọn"
                >
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StageSetup;
