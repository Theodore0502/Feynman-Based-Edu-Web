/**
 * File: src/components/modals/QuickDrillModal.tsx
 * Mục đích: Popup Thử Thách 60 Giây (Quick Drill Flashcards) kết nối trực tiếp với Ngân hàng 400 câu hỏi.
 * Thành phần chính:
 *   - Lựa chọn 4 Persona AI (Bé Bắp, Chị Mai, Bác Năm, Shark Tuấn).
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
} from "lucide-react";
import { DEFAULT_PERSONAS } from "@/config/personas.config";
import {
  QuickDrillService,
  QuickDrillEvaluationResult,
} from "@/lib/services/quick-drill-service";
import { PersonaDrillQuestion } from "@/data/persona-drill-questions.data";
import { toast } from "sonner";

export const QuickDrillModal: React.FC = () => {
  const { activeModal, closeModal } = useModalStore();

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
        timeSpentSeconds: spent,
        timeLimitSeconds: totalTime,
      });

      setEvaluationResult(result);

      // Thưởng điểm Gamification
      if (result.passed) {
        useGamificationStore.getState().recordSessionComplete(result.score);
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
      <div className="bg-[#F8FAFD] w-full max-w-xl h-[88vh] max-h-[720px] rounded-3xl border border-slate-200/90 shadow-2xl flex flex-col overflow-hidden">
        {/* 1. Messenger Header Bar */}
        <div className="bg-white px-4 py-3 border-b border-slate-200/80 shrink-0 space-y-2.5">
          <div className="flex items-center justify-between">
            {/* Persona Info & Status */}
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <img
                  src={currentPersona.avatar}
                  alt={currentPersona.name}
                  className="w-10 h-10 rounded-full object-cover border-2 border-purple-200 shadow-2xs"
                />
                <span
                  className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white"
                  title="Đang hoạt động"
                />
              </div>

              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="text-sm font-black text-slate-800 leading-tight">
                    {currentPersona.name}
                  </h3>
                  <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-md bg-purple-100 text-purple-800 border border-purple-200">
                    Phản xạ 60s
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 font-medium">
                  {currentPersona.badgeText || "Khán giả Socrates"} • Sẵn sàng lắng nghe
                </p>
              </div>
            </div>

            {/* Right Controls: Timer, Switch, Close */}
            <div className="flex items-center gap-2">
              {/* Timer Pill */}
              <div
                className={`flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-black transition-all ${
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

              {/* Close button */}
              <button
                type="button"
                onClick={closeModal}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Persona Selection Tabs (Dạng hội thoại liên lạc) */}
          <div className="flex items-center gap-1 bg-slate-100/90 p-1 rounded-2xl text-[11px] font-bold overflow-x-auto scrollbar-none">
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
                      ? "bg-white text-purple-900 shadow-xs font-black"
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
            <span className="text-[10px] font-semibold text-slate-600 bg-slate-200/60 px-3 py-0.5 rounded-full">
              Thử thách phản xạ • Bình dân hóa cho {currentPersona.name}
            </span>
          </div>

          {/* MESSAGE 1: AI Question Bubble (Incoming - Left) */}
          {currentQuestion && (
            <div className="flex items-start gap-2.5 max-w-[92%] animate-in fade-in">
              <img
                src={currentPersona.avatar}
                alt={currentPersona.name}
                className="w-8 h-8 rounded-full object-cover border border-purple-200 shrink-0 mt-0.5"
              />

              <div className="space-y-1.5">
                <div className="bg-white border border-slate-200/90 rounded-2xl rounded-tl-xs p-3.5 shadow-2xs space-y-2">
                  <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-1.5">
                    <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-md bg-purple-50 text-purple-700 border border-purple-100">
                      #{currentQuestion.topic}
                    </span>
                    <span className="text-[10px] text-slate-500 font-medium">Vừa xong</span>
                  </div>

                  <p className="text-xs font-semibold text-slate-800 leading-relaxed">
                    "{currentQuestion.question}"
                  </p>

                  {/* Banned Jargons Warning Pin */}
                  {currentQuestion.criteria.bannedJargons &&
                    currentQuestion.criteria.bannedJargons.length > 0 && (
                      <div className="pt-2 border-t border-rose-100/80 flex flex-wrap items-center gap-1 text-[10px]">
                        <span className="font-bold text-rose-700 shrink-0">
                          Bẫy từ cấm:
                        </span>
                        {currentQuestion.criteria.bannedJargons.map((j, i) => (
                          <span
                            key={i}
                            className="px-1.5 py-0.2 rounded-md bg-rose-50 text-rose-800 font-semibold border border-rose-200/70"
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
                <div className="bg-purple-700 text-white rounded-2xl rounded-tr-xs p-3.5 shadow-xs text-xs font-medium leading-relaxed text-left">
                  {sentAnswer}
                </div>
                <span className="text-[10px] text-slate-500 font-semibold block px-1">
                  Đã gửi trong {timeSpent}s • Khán giả đang xem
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
                className="w-7 h-7 rounded-full object-cover border border-purple-200 shrink-0"
              />
              <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-xs px-3.5 py-2.5 shadow-2xs flex items-center gap-2">
                <div className="flex gap-1">
                  <span className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                  <span className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                  <span className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-bounce" />
                </div>
                <span className="text-xs text-slate-500 font-medium">
                  {currentPersona.name} đang lắng nghe & chấm điểm...
                </span>
              </div>
            </div>
          )}

          {/* MESSAGE 3: AI Reply & Evaluation Scorecard (Incoming - Left) */}
          {evaluationResult && (
            <div className="flex items-start gap-2.5 max-w-[96%] animate-in fade-in">
              <img
                src={currentPersona.avatar}
                alt={currentPersona.name}
                className="w-8 h-8 rounded-full object-cover border-2 border-emerald-300 shrink-0 mt-0.5"
              />

              <div className="space-y-2 w-full">
                {/* Persona Reaction Speech Bubble */}
                <div className="bg-white border border-slate-200/90 rounded-2xl rounded-tl-xs p-3.5 shadow-xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-slate-500">
                      {currentPersona.name} phản hồi:
                    </span>
                    <span className="text-[10px] text-slate-500">Vừa xong</span>
                  </div>

                  <p className="text-xs font-semibold text-slate-800 leading-relaxed italic">
                    "{evaluationResult.personaReaction}"
                  </p>
                </div>

                {/* Scorecard Box attached right below message */}
                <div className="bg-white rounded-2xl border border-slate-200/90 p-3.5 shadow-xs space-y-2.5">
                  {/* Score & Verdict Row */}
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                    <div className="space-y-0.5">
                      <span
                        className={`inline-block text-[10px] font-black uppercase px-2 py-0.5 rounded-md ${
                          evaluationResult.passed
                            ? "bg-emerald-100 text-emerald-800 border border-emerald-200"
                            : "bg-rose-100 text-rose-800 border border-rose-200"
                        }`}
                      >
                        {evaluationResult.verdictTitle}
                      </span>
                      <p className="text-[10px] text-slate-600 font-medium">
                        Tốc độ phản xạ: {timeSpent}s / {totalTime}s
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="text-right">
                        <span className="text-2xl font-black text-slate-900 leading-none">
                          {evaluationResult.score}
                        </span>
                        <span className="text-[11px] text-slate-400 font-bold">/100</span>
                      </div>
                      <div className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-100 text-amber-900 text-xs font-black border border-amber-200 shadow-2xs">
                        <Sparkles className="w-3 h-3 fill-amber-500 text-amber-500" />
                        <span>+{evaluationResult.xpEarned} XP</span>
                      </div>
                    </div>
                  </div>

                  {/* Analogy & Banned Jargon Analysis */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {/* Analogy analysis */}
                    <div className="p-2.5 rounded-xl bg-purple-50/70 border border-purple-200/80 space-y-1">
                      <span className="text-[10px] font-black uppercase text-purple-900 block">
                        Ý Tưởng Ví Von Ghi Nhận
                      </span>
                      <p className="text-[11px] text-slate-800 font-semibold leading-tight">
                        {evaluationResult.analogyAssessment.detectedAnalogy || "Chưa phát hiện ví von"}
                      </p>
                      <p className="text-[10px] text-purple-700 italic">
                        {evaluationResult.analogyAssessment.feedback}
                      </p>
                    </div>

                    {/* Banned words analysis */}
                    <div
                      className={`p-2.5 rounded-xl border space-y-1 ${
                        evaluationResult.bannedWordsUsed.length === 0
                          ? "bg-emerald-50/70 border-emerald-200/80"
                          : "bg-rose-50/70 border-rose-200/80"
                      }`}
                    >
                      <span
                        className={`text-[10px] font-black uppercase block ${
                          evaluationResult.bannedWordsUsed.length === 0
                            ? "text-emerald-900"
                            : "text-rose-900"
                        }`}
                      >
                        Bẫy Thuật Ngữ Cấm
                      </span>
                      {evaluationResult.bannedWordsUsed.length === 0 ? (
                        <p className="text-[11px] text-emerald-800 font-bold">
                          Xuất sắc! Không dính từ cấm nào.
                        </p>
                      ) : (
                        <p className="text-[11px] text-rose-800 font-bold">
                          Đã dùng: {evaluationResult.bannedWordsUsed.join(", ")}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Strengths & Suggestions */}
                  {(evaluationResult.strengths?.length > 0 ||
                    evaluationResult.suggestions?.length > 0) && (
                    <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                      {evaluationResult.strengths?.map((s, i) => (
                        <p key={i} className="text-[11px] text-emerald-800 flex items-start gap-1">
                          <span className="font-bold shrink-0">[+]</span>
                          <span>{s}</span>
                        </p>
                      ))}
                      {evaluationResult.suggestions?.map((s, i) => (
                        <p key={i} className="text-[11px] text-slate-600 flex items-start gap-1">
                          <span className="font-bold shrink-0">[*] Góp ý:</span>
                          <span>{s}</span>
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Anchor to scroll */}
          <div ref={chatBottomRef} />
        </div>

        {/* 3. Bottom Chat Input & Action Bar */}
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
                  className="w-full px-3.5 py-2 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 resize-none disabled:opacity-50"
                />
              </div>

              {/* Send Button */}
              <button
                type="button"
                onClick={handleSubmitAnswer}
                disabled={!answer.trim() || timeLeft === 0 || isEvaluating}
                className="p-2.5 rounded-2xl bg-purple-700 hover:bg-purple-800 text-white shadow-xs disabled:opacity-40 cursor-pointer transition-all shrink-0 flex items-center justify-center"
                title="Gửi tin nhắn (Enter)"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          ) : (
            /* Quick Actions After Submission */
            <div className="flex items-center justify-between gap-2 pt-1 animate-in fade-in">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => fetchNewQuestion(selectedPersonaId)}
                  className="px-3.5 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs shadow-xs cursor-pointer flex items-center gap-1.5 transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Đổi câu hỏi khác</span>
                </button>

                <button
                  type="button"
                  onClick={handleRetrySameQuestion}
                  className="px-3.5 py-2 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-900 border border-purple-200 font-bold text-xs cursor-pointer flex items-center gap-1.5 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Thử lại câu này</span>
                </button>
              </div>

              <button
                type="button"
                onClick={closeModal}
                className="px-3 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-bold text-xs cursor-pointer transition-colors"
              >
                Đóng
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuickDrillModal;
