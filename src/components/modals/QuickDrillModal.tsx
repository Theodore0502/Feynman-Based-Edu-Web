/**
 * File: src/components/modals/QuickDrillModal.tsx
 * Mục đích: Popup Thử Thách 60 Giây (Quick Drill Flashcards) kết nối trực tiếp với Ngân hàng 400 câu hỏi.
 * Thành phần chính:
 *   - Lựa chọn 4 Persona AI (Bé Bắp, Chị Mai, Bác Năm, Thầy Tuấn).
 *   - Lấy ngẫu nhiên câu hỏi từ ngân hàng 100 câu của Persona đó.
 *   - Đếm ngược theo thời gian khởi tạo được Admin cấu hình (30s, 45s, 60s, 90s).
 *   - Kiểm tra bẫy thuật ngữ cấm (Jargon detection) và chấm điểm phản xạ bình dân hóa.
 *   - Nút [ĐỔI CÂU KHÁC] để luyện tập liên tục.
 * Props/Inputs: useModalStore, QuickDrillService.
 */

/**
 * File: src/components/modals/QuickDrillModal.tsx
 * Mục đích: Giao diện Chat Tin Nhắn Hai Chiều cho Thử Thách 60 Giây (Quick Drill).
 * Trải nghiệm:
 *   - AI đóng vai gửi 1 tin nhắn thắc mắc (kèm bẫy từ cấm).
 *   - Người học gửi tin nhắn trả lời trong khung thời gian 30s - 90s.
 *   - AI hiển thị hiệu ứng "Đang gõ..." rồi nhắn tin phản hồi nhận xét trực tiếp kèm thẻ điểm Feynman.
 * Props/Inputs: useModalStore, QuickDrillService, useGamificationStore.
 */

import React, { useState, useEffect, useRef } from "react";
import { useModalStore } from "@/hooks/useModalStore";
import { useGamificationStore } from "@/hooks/useGamificationStore";
import {
  X,
  Clock,
  RefreshCw,
  Send,
  Lightbulb,
  Sparkles,
  RotateCcw,
  AlertTriangle,
} from "lucide-react";
import { DEFAULT_PERSONAS, getPersonaById } from "@/config/personas.config";
import {
  QuickDrillService,
  QuickDrillEvaluationResult,
} from "@/lib/services/quick-drill-service";
import { PersonaDrillQuestion } from "@/data/persona-drill-questions.data";
import { toast } from "sonner";

export const QuickDrillModal: React.FC = () => {
  const { activeModal, closeModal } = useModalStore();
  const { totalXp, getLevelDetails } = useGamificationStore();
  const levelInfo = getLevelDetails();

  const [selectedPersonaId, setSelectedPersonaId] = useState<string>("child_10yo");
  const [currentQuestion, setCurrentQuestion] = useState<PersonaDrillQuestion | null>(null);
  const [timeLeft, setTimeLeft] = useState<number>(60);
  const [totalTime, setTotalTime] = useState<number>(60);
  const [answer, setAnswer] = useState<string>("");
  const [sentAnswer, setSentAnswer] = useState<string>("");
  const [timeSpent, setTimeSpent] = useState<number>(0);
  const [isEvaluating, setIsEvaluating] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [evaluationResult, setEvaluationResult] = useState<QuickDrillEvaluationResult | null>(null);
  const [showHint, setShowHint] = useState<boolean>(false);

  const chatBottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const isOpen = activeModal === "QUICK_DRILL";

  // Tự động cuộn xuống đáy khi có tin nhắn mới
  const scrollToBottom = () => {
    setTimeout(() => {
      chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  // Lấy câu hỏi ngẫu nhiên mới
  const fetchNewQuestion = async (personaId: string) => {
    try {
      const q = await QuickDrillService.getRandomQuestion(personaId);
      setCurrentQuestion(q);
      const limit = q.timeLimitSeconds || 60;
      setTimeLeft(limit);
      setTotalTime(limit);
      setAnswer("");
      setSentAnswer("");
      setTimeSpent(0);
      setIsSubmitted(false);
      setEvaluationResult(null);
      setShowHint(false);
      scrollToBottom();
      setTimeout(() => textareaRef.current?.focus(), 150);
    } catch {
      toast.error("Không thể tải câu hỏi thử thách.");
    }
  };

  // Thử lại câu hỏi hiện tại
  const handleRetrySameQuestion = () => {
    if (!currentQuestion) return;
    const limit = currentQuestion.timeLimitSeconds || 60;
    setTimeLeft(limit);
    setTotalTime(limit);
    setAnswer("");
    setSentAnswer("");
    setTimeSpent(0);
    setIsSubmitted(false);
    setEvaluationResult(null);
    setShowHint(false);
    scrollToBottom();
    setTimeout(() => textareaRef.current?.focus(), 150);
  };

  // Khởi tạo khi modal mở
  useEffect(() => {
    if (isOpen) {
      fetchNewQuestion(selectedPersonaId);
    }
  }, [isOpen]);

  // Bộ đếm thời gian
  useEffect(() => {
    if (isOpen && timeLeft > 0 && !isSubmitted && !isEvaluating) {
      const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
      return () => clearInterval(timer);
    }
  }, [isOpen, timeLeft, isSubmitted, isEvaluating]);

  // Tự động cuộn khi trạng thái chat thay đổi
  useEffect(() => {
    if (isSubmitted || isEvaluating || evaluationResult) {
      scrollToBottom();
    }
  }, [isSubmitted, isEvaluating, evaluationResult]);

  if (!isOpen) return null;

  const currentPersona =
    DEFAULT_PERSONAS.find((p) => p.id === selectedPersonaId) || DEFAULT_PERSONAS[0];

  const handlePersonaChange = (pId: string) => {
    setSelectedPersonaId(pId);
    fetchNewQuestion(pId);
  };

  // Gửi tin nhắn trả lời và kích hoạt AI chấm điểm
  const handleSubmitAnswer = async () => {
    if (!answer.trim() || !currentQuestion || isEvaluating || isSubmitted) return;

    const trimmed = answer.trim();
    const spent = Math.max(1, totalTime - timeLeft);

    setSentAnswer(trimmed);
    setTimeSpent(spent);
    setIsSubmitted(true);
    setIsEvaluating(true);
    scrollToBottom();

    try {
      const pDef = getPersonaById(currentQuestion.personaId);
      const result = await QuickDrillService.evaluateAnswer({
        personaId: currentQuestion.personaId,
        personaName: currentQuestion.personaName,
        topic: currentQuestion.topic,
        question: currentQuestion.question,
        userAnswer: trimmed,
        criteria: {
          requiredAnalogy: currentQuestion.criteria.requiredAnalogy,
          bannedJargons: currentQuestion.criteria.bannedJargons || [],
          rubricGuide: currentQuestion.criteria.rubricGuide || "",
        },
        pronouns: {
          selfPronoun: pDef.selfPronoun,
          userPronoun: pDef.userPronoun,
          forbiddenPronouns: pDef.forbiddenPronouns,
          pronounRule: pDef.pronounRule,
        },
        timeSpentSeconds: spent,
        timeLimitSeconds: totalTime,
      });

      setEvaluationResult(result);

      // Thưởng điểm Gamification & ghi nhận hoàn thành thử thách 60s hôm nay
      useGamificationStore
        .getState()
        .recordQuickDrillComplete(result.score, result.xpEarned);

      if (result.safetyViolation?.isViolated) {
        toast.error(`⚠️ CẢNH BÁO AN TOÀN: ${result.safetyViolation.reason}`, {
          duration: 6000,
        });
      } else if (result.passed) {
        toast.success(
          `${currentPersona.name} chấm bạn ${result.score}/100 điểm! (+${result.xpEarned} XP)`
        );
      } else {
        toast.warning(
          `${currentPersona.name} chấm ${result.score}/100: ${result.verdictTitle}`
        );
      }
    } catch {
      toast.error("Không thể hoàn tất đánh giá bằng AI, vui lòng thử lại.");
    } finally {
      setIsEvaluating(false);
      scrollToBottom();
    }
  };

  // Xử lý phím tắt Enter để gửi
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmitAnswer();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in font-sans antialiased text-slate-800">
      <div
        className={`bg-[#F8FAFD] w-full rounded-3xl border border-slate-200/90 shadow-2xl flex flex-col overflow-hidden transition-all duration-500 ease-out h-[88vh] max-h-[740px] ${
          evaluationResult ? "max-w-4xl lg:max-w-5xl" : "max-w-xl"
        }`}
      >
        {/* Main Body: Single column when chatting, Split 2 columns when evaluated */}
        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden min-h-0">
          {/* LEFT PANEL: 60s Chat Conversation */}
          <div
            className={`flex flex-col h-full overflow-hidden transition-all duration-500 ease-out ${
              evaluationResult
                ? "w-full lg:w-[52%] border-b lg:border-b-0 lg:border-r border-slate-200/90"
                : "w-full"
            }`}
          >
            {/* 1. Messenger Header Bar */}
            <div className="bg-white px-4 py-3 border-b border-slate-200/80 shrink-0 space-y-2.5">
              <div className="flex items-center justify-between">
                {/* Persona Info & Status */}
                <div className="flex items-center gap-2.5">
                  <div className="relative">
                    <img
                      src={currentPersona.avatar}
                      alt={currentPersona.name}
                      className="w-10 h-10 rounded-full object-cover border-2 border-[#D5E4FC] shadow-2xs"
                    />
                    <span
                      className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white"
                      title="Đang hoạt động"
                    />
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5">
                      <h3 className="text-sm font-bold text-slate-800 leading-tight">
                        {currentPersona.name}
                      </h3>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-[#EEF2FC] text-[#5066A1] border border-[#D5E4FC]">
                        Phản xạ 60s
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 font-normal">
                      {currentPersona.badgeText || "Khán giả Socrates"} • Sẵn sàng lắng nghe
                    </p>
                  </div>
                </div>

                {/* Right Controls: Timer, Switch, Close */}
                <div className="flex items-center gap-2">
                  {/* Timer Pill */}
                  <div
                    className={`flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                      timeLeft <= 10 && !isSubmitted
                        ? "bg-rose-50 text-rose-600 border border-rose-200 animate-pulse"
                        : "bg-[#F0F5FD] text-[#5066A1] border border-[#D5E4FC]"
                    }`}
                  >
                    <Clock className="w-3.5 h-3.5" />
                    <span>{timeLeft}s</span>
                  </div>

                  {/* Quick switch button */}
                  <button
                    type="button"
                    onClick={() => fetchNewQuestion(selectedPersonaId)}
                    disabled={isEvaluating}
                    className="p-1.5 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer disabled:opacity-50"
                    title="Đổi sang câu hỏi khác"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>

                  {/* Close button (only shown on left if not in 2-col mode) */}
                  {!evaluationResult && (
                    <button
                      type="button"
                      onClick={closeModal}
                      className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Persona Selection Tabs (Dạng hội thoại liên lạc) */}
              <div className="flex items-center gap-1 bg-slate-100/90 p-1 rounded-2xl text-[11px] font-medium overflow-x-auto scrollbar-none">
                {DEFAULT_PERSONAS.map((p) => {
                  const isSelected = p.id === selectedPersonaId;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => handlePersonaChange(p.id)}
                      disabled={isEvaluating}
                      className={`flex-1 py-1 px-2 rounded-xl transition-all cursor-pointer whitespace-nowrap text-center text-[11px] disabled:opacity-50 ${
                        isSelected
                          ? "bg-white text-[#5066A1] shadow-xs font-bold"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      {p.name.split(" ")[0]} {p.name.split(" ")[1] || ""}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Chat Stream (Message Thread) */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin">
              {/* Timeline Divider */}
              <div className="flex items-center justify-center my-1">
                <span className="text-[10px] font-medium text-slate-500 bg-slate-100 px-3 py-0.5 rounded-full border border-slate-200/60">
                  Thử thách phản xạ • Thích ứng cho {currentPersona.name}
                </span>
              </div>

              {/* MESSAGE 1: AI Question Bubble (Incoming - Left) */}
              {currentQuestion && (
                <div className="flex items-start gap-2.5 max-w-[92%] animate-in fade-in">
                  <img
                    src={currentPersona.avatar}
                    alt={currentPersona.name}
                    className="w-8 h-8 rounded-full object-cover border border-[#D5E4FC] shrink-0 mt-0.5"
                  />

                  <div className="space-y-1.5">
                    <div className="bg-white border border-slate-200/90 rounded-2xl rounded-tl-xs p-3.5 shadow-2xs space-y-2">
                      <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-1.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#EEF2FC] text-[#5066A1] border border-[#D5E4FC]">
                          #{currentQuestion.topic}
                        </span>
                        <span className="text-[10px] text-slate-400 font-normal">Vừa xong</span>
                      </div>

                      <p className="text-[13px] sm:text-sm font-normal text-slate-800 leading-relaxed">
                        "{currentQuestion.question}"
                      </p>

                      {/* Banned Jargons Warning Pin */}
                      {currentQuestion.criteria.bannedJargons &&
                        currentQuestion.criteria.bannedJargons.length > 0 && (
                          <div className="pt-2 border-t border-rose-100/80 flex flex-wrap items-center gap-1 text-[10px]">
                            <span className="font-semibold text-rose-700 shrink-0">
                              Bẫy từ cấm:
                            </span>
                            {currentQuestion.criteria.bannedJargons.map((j, i) => (
                              <span
                                key={i}
                                className="px-1.5 py-0.5 rounded-md bg-rose-50 text-rose-800 font-medium border border-rose-200/70"
                              >
                                {j}
                              </span>
                            ))}
                          </div>
                        )}
                    </div>
                  </div>
                </div>
              )}

              {/* MESSAGE 2: User Answer Bubble (Outgoing - Right) */}
              {isSubmitted && sentAnswer && (
                <div className="flex items-start justify-end gap-2.5 max-w-[90%] ml-auto animate-in fade-in">
                  <div className="space-y-1 text-right">
                    <div className="bg-[#7286D3] text-white rounded-2xl rounded-tr-xs p-3.5 shadow-xs text-[13px] sm:text-sm font-normal leading-relaxed text-left">
                      {sentAnswer}
                    </div>
                    <span className="text-[10px] text-slate-400 font-normal block px-1">
                      Đã gửi trong {timeSpent}s
                    </span>
                  </div>
                </div>
              )}

              {/* TYPING INDICATOR: Persona is evaluating */}
              {isEvaluating && (
                <div className="flex items-center gap-2.5 max-w-[85%] animate-in fade-in">
                  <img
                    src={currentPersona.avatar}
                    alt={currentPersona.name}
                    className="w-7 h-7 rounded-full object-cover border border-[#D5E4FC] shrink-0"
                  />
                  <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-xs px-3.5 py-2.5 shadow-2xs flex items-center gap-2">
                    <div className="flex gap-1">
                      <span className="w-1.5 h-1.5 bg-[#7286D3] rounded-full animate-bounce [animation-delay:-0.3s]" />
                      <span className="w-1.5 h-1.5 bg-[#7286D3] rounded-full animate-bounce [animation-delay:-0.15s]" />
                      <span className="w-1.5 h-1.5 bg-[#7286D3] rounded-full animate-bounce" />
                    </div>
                    <span className="text-xs text-slate-500 font-normal">
                      {currentPersona.name} đang lắng nghe & chấm điểm...
                    </span>
                  </div>
                </div>
              )}

              {/* MESSAGE 3: Persona Authentic Voice Reaction (Incoming - Left) */}
              {evaluationResult && (
                <div className="flex items-start gap-2.5 max-w-[94%] animate-in fade-in">
                  <img
                    src={currentPersona.avatar}
                    alt={currentPersona.name}
                    className="w-8 h-8 rounded-full object-cover border-2 border-[#D5E4FC] shrink-0 mt-0.5"
                  />

                  <div className="space-y-1.5 w-full">
                    <div className="bg-white border border-slate-200/90 rounded-2xl rounded-tl-xs p-3.5 shadow-xs space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-semibold text-slate-500">
                          {currentPersona.name} phản hồi:
                        </span>
                        <span className="text-[10px] text-slate-400 font-normal">Vừa xong</span>
                      </div>

                      <p className="text-[13px] sm:text-sm font-normal text-slate-800 leading-relaxed italic">
                        "{evaluationResult.personaReaction}"
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Anchor to scroll */}
              <div ref={chatBottomRef} />
            </div>

            {/* 3. Bottom Chat Input */}
            <div className="bg-white border-t border-slate-200/80 p-3 shrink-0 space-y-2">
              {/* Hint callout if open */}
              {showHint && currentQuestion?.criteria.requiredAnalogy && (
                <div className="p-2.5 rounded-xl bg-amber-50/90 border border-amber-200/80 text-xs text-amber-900 flex items-start justify-between gap-2 animate-in fade-in">
                  <div className="space-y-0.5">
                    <span className="font-bold text-amber-800 text-[11px]">
                      💡 Ý tưởng ví von đời thường gợi ý:
                    </span>
                    <p className="text-[11px] text-slate-700 italic">
                      {currentQuestion.criteria.requiredAnalogy}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowHint(false)}
                    className="text-slate-400 hover:text-slate-600 font-bold text-xs"
                  >
                    [X]
                  </button>
                </div>
              )}

              {!isSubmitted ? (
                /* Input Bar */
                <div className="flex items-end gap-2">
                  {/* Hint button */}
                  {currentQuestion?.criteria.requiredAnalogy && (
                    <button
                      type="button"
                      onClick={() => setShowHint((prev) => !prev)}
                      className={`p-2.5 rounded-2xl border transition-all cursor-pointer shrink-0 ${
                        showHint
                          ? "bg-amber-100 text-amber-900 border-amber-300"
                          : "bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-200"
                      }`}
                      title="Xem ý tưởng ví von đời thường"
                    >
                      <Lightbulb className="w-4 h-4" />
                    </button>
                  )}

                  {/* Textarea */}
                  <div className="flex-1 relative">
                    <textarea
                      ref={textareaRef}
                      rows={2}
                      value={answer}
                      onChange={(e) => setAnswer(e.target.value)}
                      onKeyDown={handleKeyDown}
                      disabled={isEvaluating || timeLeft === 0}
                      placeholder={`Nhắn tin giải thích cho ${currentPersona.name}... (Enter để gửi)`}
                      className="w-full px-3.5 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-[13px] sm:text-sm font-normal text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#7286D3]/20 focus:border-[#7286D3] resize-none disabled:opacity-50"
                    />
                  </div>

                  {/* Send Button */}
                  <button
                    type="button"
                    onClick={handleSubmitAnswer}
                    disabled={!answer.trim() || timeLeft === 0 || isEvaluating}
                    className="p-2.5 rounded-2xl bg-[#7286D3] hover:bg-[#5066A1] text-white shadow-xs disabled:opacity-40 cursor-pointer transition-all shrink-0 flex items-center justify-center"
                    title="Gửi tin nhắn (Enter)"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                /* Completed Indicator on Left Side */
                <div className="flex items-center justify-between text-xs py-1 text-slate-500">
                  <span className="font-medium">
                    Lượt phản xạ đã gửi thành công ({timeSpent}s)
                  </span>
                  <button
                    type="button"
                    onClick={handleRetrySameQuestion}
                    className="text-[#5066A1] hover:text-[#7286D3] font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Nhắn lại câu này</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT PANEL: Slide-out Scorecard & Feedback Desk (Khi đã có kết quả đánh giá) */}
          {evaluationResult && (
            <div className="w-full lg:w-[48%] flex flex-col h-full bg-white animate-in slide-in-from-right-8 duration-300 overflow-hidden">
              {/* Right Panel Header */}
              <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between bg-slate-50/70 shrink-0">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#7286D3] animate-pulse" />
                  <h4 className="text-xs font-bold uppercase text-slate-800 tracking-wider">
                    Thẩm Định Phản Xạ
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={closeModal}
                  className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Scrollable Result Content */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4 scrollbar-thin">
                {/* CẢNH BÁO VI PHẠM TIÊU CHUẨN CỘNG ĐỒNG NẾU CÓ */}
                {evaluationResult.safetyViolation?.isViolated && (
                  <div className="p-4 rounded-2xl bg-rose-50 border-2 border-rose-300 text-rose-900 shadow-xs space-y-2 animate-in fade-in">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 animate-pulse" />
                        <span className="text-xs font-bold uppercase tracking-wider text-rose-800">
                          Cảnh Báo An Toàn & Chuẩn Mực Giao Tiếp
                        </span>
                      </div>
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-rose-200/80 text-rose-900 border border-rose-300">
                        {evaluationResult.safetyViolation.category === "CHILD_SAFETY"
                          ? "AN TOÀN TRẺ EM"
                          : evaluationResult.safetyViolation.category === "ELDERLY_RESPECT"
                          ? "KÍNH TRỌNG NGƯỜI CAO TUỔI"
                          : "TIÊU CHUẨN CỘNG ĐỒNG"}
                      </span>
                    </div>

                    <p className="text-xs font-semibold text-rose-900 leading-relaxed">
                      {evaluationResult.safetyViolation.reason}
                    </p>

                    <div className="pt-2 border-t border-rose-200/80 text-[11px] text-rose-700 leading-relaxed">
                      Hệ thống Elis áp dụng chính sách an toàn nghiêm ngặt để bảo vệ môi trường học tập văn minh. Câu trả lời này bị tính 0 điểm và không được nhận XP.
                    </div>
                  </div>
                )}

                {/* Score & Verdict Card */}
                <div className="p-4 rounded-3xl bg-linear-to-br from-slate-50 to-[#F8FAFD] border border-slate-200/90 shadow-2xs space-y-3">
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-block text-[10px] font-bold uppercase px-2.5 py-1 rounded-lg ${
                        evaluationResult.safetyViolation?.isViolated
                          ? "bg-rose-600 text-white font-black"
                          : evaluationResult.passed
                          ? "bg-emerald-100 text-emerald-800 border border-emerald-200"
                          : "bg-rose-100 text-rose-800 border border-rose-200"
                      }`}
                    >
                      {evaluationResult.verdictTitle}
                    </span>

                    {evaluationResult.safetyViolation?.isViolated ? (
                      <div className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-rose-100 text-rose-800 text-xs font-bold border border-rose-200">
                        <span>+0 XP (Vi phạm)</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1 px-3 py-1 rounded-xl bg-amber-100 text-amber-900 text-xs font-bold border border-amber-200 shadow-2xs">
                        <Sparkles className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                        <span>+{evaluationResult.xpEarned} XP</span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-baseline justify-between pt-1">
                    <div>
                      <span className={`text-4xl font-extrabold leading-none ${
                        evaluationResult.safetyViolation?.isViolated ? "text-rose-600" : "text-slate-900"
                      }`}>
                        {evaluationResult.score}
                      </span>
                      <span className="text-sm text-slate-400 font-semibold">/100</span>
                    </div>
                    <span className="text-xs font-medium text-slate-600">
                      Tốc độ: {timeSpent}s / {totalTime}s
                    </span>
                  </div>
                </div>

                {/* Level & EXP Progress Bar */}
                <div className="p-3.5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-800">
                      Cấp {levelInfo.level}: <span className="text-[#5066A1]">{levelInfo.title}</span>
                    </span>
                    <span className="text-[11px] font-medium text-slate-500">
                      {totalXp} / {levelInfo.nextLevelXp} XP ({levelInfo.progressPercent}%)
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-linear-to-r from-purple-500 via-indigo-500 to-amber-500 rounded-full transition-all duration-700"
                      style={{ width: `${levelInfo.progressPercent}%` }}
                    />
                  </div>
                </div>

                {/* Section 1: Ý Tưởng Ví Von Ghi Nhận */}
                <div className="p-3.5 rounded-2xl bg-[#F8FAFD] border border-[#E2EAFD] space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#5066A1] block">
                    Ý Tưởng Ví Von Ghi Nhận
                  </span>
                  <p className="text-xs text-slate-800 font-semibold leading-relaxed">
                    {evaluationResult.analogyAssessment.detectedAnalogy || "Chưa phát hiện ví von"}
                  </p>
                  <p className="text-[11px] text-[#5066A1] leading-relaxed italic">
                    {evaluationResult.analogyAssessment.feedback}
                  </p>
                </div>

                {/* Section 2: Bẫy Thuật Ngữ Cấm */}
                <div
                  className={`p-3.5 rounded-2xl border space-y-1.5 ${
                    evaluationResult.bannedWordsUsed.length === 0
                      ? "bg-emerald-50/70 border-emerald-200/80"
                      : "bg-rose-50/70 border-rose-200/80"
                  }`}
                >
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider block ${
                      evaluationResult.bannedWordsUsed.length === 0
                        ? "text-emerald-900"
                        : "text-rose-900"
                    }`}
                  >
                    Bẫy Thuật Ngữ Cấm
                  </span>
                  {evaluationResult.bannedWordsUsed.length === 0 ? (
                    <p className="text-xs text-emerald-800 font-semibold">
                      Xuất sắc! Không dính từ cấm nào.
                    </p>
                  ) : (
                    <p className="text-xs text-rose-800 font-semibold">
                      Đã dùng từ cấm: {evaluationResult.bannedWordsUsed.join(", ")}
                    </p>
                  )}
                </div>

                {/* Section 3: Điểm Mạnh & Góp Ý Cải Thiện */}
                {(evaluationResult.strengths?.length > 0 ||
                  evaluationResult.suggestions?.length > 0) && (
                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
                    {evaluationResult.strengths?.map((s, i) => (
                      <div key={i} className="text-emerald-900 flex items-start gap-1.5">
                        <span className="font-bold text-emerald-600 shrink-0">[+]</span>
                        <p className="text-[11px] leading-relaxed font-normal">{s}</p>
                      </div>
                    ))}
                    {evaluationResult.suggestions?.map((s, i) => (
                      <div key={i} className="text-slate-700 flex items-start gap-1.5">
                        <span className="font-bold text-[#5066A1] shrink-0">[*] Góp ý:</span>
                        <p className="text-[11px] leading-relaxed italic">{s}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Action Buttons at Bottom of Right Panel */}
              <div className="p-4 bg-white border-t border-slate-100 flex items-center justify-between gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => fetchNewQuestion(selectedPersonaId)}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-[#7286D3] hover:bg-[#5066A1] text-white font-bold text-xs shadow-xs cursor-pointer flex items-center justify-center gap-1.5 transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Đổi câu hỏi khác</span>
                </button>

                <button
                  type="button"
                  onClick={handleRetrySameQuestion}
                  className="py-2.5 px-3 rounded-xl bg-[#EEF2FC] hover:bg-[#D5E4FC] text-[#5066A1] border border-[#D5E4FC] font-bold text-xs cursor-pointer flex items-center gap-1.5 transition-colors shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Thử lại câu này</span>
                </button>

                <button
                  type="button"
                  onClick={closeModal}
                  className="py-2.5 px-3 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-semibold text-xs cursor-pointer transition-colors shrink-0"
                >
                  Đóng
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuickDrillModal;
