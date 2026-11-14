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

import React, { useState, useEffect } from "react";
import { useModalStore } from "@/hooks/useModalStore";
import { useGamificationStore } from "@/hooks/useGamificationStore";
import { Zap, X, Clock, RefreshCw, Loader2 } from "lucide-react";
import { DEFAULT_PERSONAS } from "@/config/personas.config";
import { QuickDrillService, QuickDrillEvaluationResult } from "@/lib/services/quick-drill-service";
import { PersonaDrillQuestion } from "@/data/persona-drill-questions.data";
import { toast } from "sonner";

export const QuickDrillModal: React.FC = () => {
  const { activeModal, closeModal } = useModalStore();

  const [selectedPersonaId, setSelectedPersonaId] = useState<string>("child_10yo");
  const [currentQuestion, setCurrentQuestion] = useState<PersonaDrillQuestion | null>(null);
  const [timeLeft, setTimeLeft] = useState<number>(60);
  const [totalTime, setTotalTime] = useState<number>(60);
  const [answer, setAnswer] = useState<string>("");
  const [isEvaluating, setIsEvaluating] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [evaluationResult, setEvaluationResult] = useState<QuickDrillEvaluationResult | null>(null);
  const [showHint, setShowHint] = useState<boolean>(false);

  const isOpen = activeModal === "QUICK_DRILL";

  // Lấy câu hỏi ngẫu nhiên mới
  const fetchNewQuestion = async (personaId: string) => {
    try {
      const q = await QuickDrillService.getRandomQuestion(personaId);
      setCurrentQuestion(q);
      const limit = q.timeLimitSeconds || 60;
      setTimeLeft(limit);
      setTotalTime(limit);
      setAnswer("");
      setIsSubmitted(false);
      setEvaluationResult(null);
      setShowHint(false);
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
    setIsSubmitted(false);
    setEvaluationResult(null);
    setShowHint(false);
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

  if (!isOpen) return null;

  const currentPersona =
    DEFAULT_PERSONAS.find((p) => p.id === selectedPersonaId) || DEFAULT_PERSONAS[0];

  const handlePersonaChange = (pId: string) => {
    setSelectedPersonaId(pId);
    fetchNewQuestion(pId);
  };

  // Gửi câu trả lời và chấm điểm thực tế bằng AI Agent
  const handleSubmitAnswer = async () => {
    if (!answer.trim() || !currentQuestion || isEvaluating) return;

    setIsEvaluating(true);
    const spent = Math.max(1, totalTime - timeLeft);

    try {
      const result = await QuickDrillService.evaluateAnswer({
        personaId: currentQuestion.personaId,
        personaName: currentQuestion.personaName,
        topic: currentQuestion.topic,
        question: currentQuestion.question,
        userAnswer: answer.trim(),
        criteria: {
          requiredAnalogy: currentQuestion.criteria.requiredAnalogy,
          bannedJargons: currentQuestion.criteria.bannedJargons || [],
          rubricGuide: currentQuestion.criteria.rubricGuide || "",
        },
        timeSpentSeconds: spent,
        timeLimitSeconds: totalTime,
      });

      setEvaluationResult(result);
      setIsSubmitted(true);

      // Thưởng điểm Gamification
      if (result.passed) {
        useGamificationStore.getState().recordSessionComplete(result.score);
        toast.success(
          `Khán giả ${currentPersona.name} chấm bạn ${result.score}/100 điểm! (+${result.xpEarned} XP)`
        );
      } else {
        toast.warning(
          `Khán giả ${currentPersona.name} chấm ${result.score}/100: ${result.verdictTitle}`
        );
      }
    } catch {
      toast.error("Không thể hoàn tất đánh giá bằng AI, vui lòng thử lại.");
    } finally {
      setIsEvaluating(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white w-full max-w-lg rounded-3xl p-5 sm:p-6 border border-[#E2EAFD] shadow-2xl space-y-4 max-h-[92vh] overflow-y-auto scrollbar-thin">
        {/* Header Bar */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#FEF9E7] flex items-center justify-center text-[#E68A00] shrink-0">
              <Zap className="w-4 h-4 fill-[#E68A00]" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-800">Thử Thách 60 Giây</h3>
              <p className="text-xs text-slate-500">Rèn luyện phản xạ bình dân hóa tức thì</p>
            </div>
          </div>
          <button
            onClick={closeModal}
            className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-400 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Persona Selector Tabs */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-2xl text-[11px] font-bold overflow-x-auto scrollbar-none">
          {DEFAULT_PERSONAS.map((p) => {
            const isSelected = p.id === selectedPersonaId;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => handlePersonaChange(p.id)}
                disabled={isEvaluating}
                className={`flex-1 py-1.5 px-2 rounded-xl transition-all cursor-pointer whitespace-nowrap text-center disabled:opacity-50 ${
                  isSelected
                    ? "bg-white text-purple-800 shadow-xs font-black"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {p.name}
              </button>
            );
          })}
        </div>

        {/* Timer Bar & Switch Question */}
        <div className="flex items-center justify-between px-3.5 py-2 rounded-2xl bg-[#F0F5FD] border border-[#D5E4FC]">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-[#5066A1]">Thời gian:</span>
            <div
              className={`flex items-center gap-1.5 text-xs font-black ${
                timeLeft <= 10 && !isSubmitted ? "text-rose-600 animate-pulse" : "text-[#5066A1]"
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              <span>{timeLeft}s</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => fetchNewQuestion(selectedPersonaId)}
            disabled={isEvaluating}
            className="flex items-center gap-1 text-[11px] font-bold text-[#5066A1] hover:text-[#2d3a60] transition-colors cursor-pointer disabled:opacity-50"
            title="Đổi sang một câu hỏi khác trong ngân hàng 100 câu"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Đổi câu khác</span>
          </button>
        </div>

        {/* Persona Question Box */}
        {currentQuestion && (
          <div className="p-4 rounded-2xl bg-[#FFF9F9] border border-[#FFDADA] space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <img
                  src={currentPersona.avatar}
                  alt={currentPersona.name}
                  className="w-7 h-7 rounded-full object-cover border border-rose-200"
                />
                <span className="text-xs font-bold text-slate-800">
                  {currentQuestion.personaName}:
                </span>
              </div>
              <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-md bg-white border border-rose-200 text-rose-700">
                {currentQuestion.topic}
              </span>
            </div>

            <p className="text-xs font-medium text-slate-800 leading-relaxed italic">
              "{currentQuestion.question}"
            </p>

            {/* Banned Jargons Warnings */}
            {currentQuestion.criteria.bannedJargons &&
              currentQuestion.criteria.bannedJargons.length > 0 && (
                <div className="pt-2 border-t border-rose-100 flex flex-wrap items-center gap-1 text-[10px]">
                  <span className="font-bold text-rose-700">Tuyệt đối cấm từ:</span>
                  {currentQuestion.criteria.bannedJargons.map((j, i) => (
                    <span
                      key={i}
                      className="px-1.5 py-0.2 rounded bg-white text-rose-800 font-semibold border border-rose-200"
                    >
                      {j}
                    </span>
                  ))}
                </div>
              )}
          </div>
        )}

        {/* Form Input / Result */}
        {!isSubmitted ? (
          <div className="space-y-2.5">
            <textarea
              rows={3}
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              disabled={isEvaluating}
              placeholder={`Giải thích cho ${currentPersona.name} trong 1-2 câu thật dễ hiểu...`}
              className="w-full p-3 rounded-2xl bg-[#F8FAFD] border border-[#E2EAFD] text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#8EA7E9] disabled:opacity-50"
            />

            {/* Hint toggle */}
            {currentQuestion?.criteria.requiredAnalogy && (
              <div className="text-[11px]">
                {showHint ? (
                  <div className="p-2.5 rounded-xl bg-purple-50 text-purple-900 border border-purple-200">
                    <span className="font-bold">Ý tưởng ví von đời thường:</span>{" "}
                    {currentQuestion.criteria.requiredAnalogy}
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowHint(true)}
                    className="text-purple-700 font-semibold hover:underline cursor-pointer"
                  >
                    Xem ý tưởng ví von
                  </button>
                )}
              </div>
            )}

            <button
              onClick={handleSubmitAnswer}
              disabled={!answer.trim() || timeLeft === 0 || isEvaluating}
              className="w-full py-2.5 rounded-2xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs shadow-xs disabled:opacity-50 cursor-pointer transition-all flex items-center justify-center gap-2"
            >
              {isEvaluating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Đang nhờ {currentPersona.name} chấm điểm thực tế...</span>
                </>
              ) : (
                <span>Gửi Câu Trả Lời Cho {currentPersona.name}</span>
              )}
            </button>
          </div>
        ) : (
          /* Result Card - AI Evaluation Breakdown */
          evaluationResult && (
            <div className="space-y-3 animate-in fade-in">
              {/* Score & Verdict Banner */}
              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="text-left space-y-1">
                  <span
                    className={`inline-block text-[10px] font-black uppercase px-2 py-0.5 rounded-md ${
                      evaluationResult.passed
                        ? "bg-emerald-100 text-emerald-800 border border-emerald-200"
                        : "bg-rose-100 text-rose-800 border border-rose-200"
                    }`}
                  >
                    {evaluationResult.verdictTitle}
                  </span>
                  <p className="text-[11px] text-slate-500">
                    Thời gian phản xạ: {totalTime - timeLeft}s / {totalTime}s
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <div className="text-right">
                    <span className="text-2xl font-black text-slate-900 leading-none">
                      {evaluationResult.score}
                    </span>
                    <span className="text-xs text-slate-400 font-bold">/100</span>
                  </div>
                  <div className="px-2 py-1 rounded-xl bg-amber-100 text-amber-900 text-xs font-black border border-amber-200 shadow-xs">
                    +{evaluationResult.xpEarned} XP
                  </div>
                </div>
              </div>

              {/* Persona Authentic Reaction Box */}
              <div className="p-3.5 rounded-2xl bg-[#FFF9F9] border border-[#FFDADA] text-left space-y-2">
                <div className="flex items-center gap-2">
                  <img
                    src={currentPersona.avatar}
                    alt={currentPersona.name}
                    className="w-7 h-7 rounded-full object-cover border border-rose-200"
                  />
                  <div>
                    <p className="text-xs font-bold text-slate-800">
                      {currentPersona.name} nhận xét:
                    </p>
                    <p className="text-[10px] text-slate-500">
                      {currentPersona.badgeText || "Khán giả phản hồi"}
                    </p>
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-white border border-rose-100 text-xs font-medium text-slate-800 italic leading-relaxed">
                  "{evaluationResult.personaReaction}"
                </div>
              </div>

              {/* Analogy & Jargon Assessment */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-left text-xs">
                {/* Analogy Box */}
                <div className="p-2.5 rounded-xl bg-purple-50/80 border border-purple-200 space-y-1">
                  <span className="text-[10px] font-black uppercase text-purple-900 block">
                    Ý Tưởng Ví Von Ghi Nhận
                  </span>
                  <p className="text-[11px] text-slate-800 font-semibold">
                    {evaluationResult.analogyAssessment.detectedAnalogy || "Chưa dùng ẩn dụ ví von"}
                  </p>
                  <p className="text-[10px] text-purple-800 italic">
                    {evaluationResult.analogyAssessment.feedback}
                  </p>
                </div>

                {/* Banned Words Box */}
                <div
                  className={`p-2.5 rounded-xl border space-y-1 ${
                    evaluationResult.bannedWordsUsed.length === 0
                      ? "bg-emerald-50/80 border-emerald-200"
                      : "bg-rose-50/80 border-rose-200"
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
                      Xuất sắc! Không vi phạm từ cấm nào.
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
                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-left text-xs space-y-1.5">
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

              {/* Action Buttons */}
              <div className="flex items-center justify-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => fetchNewQuestion(selectedPersonaId)}
                  className="px-4 py-2 rounded-xl bg-purple-700 text-white font-bold text-xs hover:bg-purple-800 cursor-pointer shadow-xs transition-colors"
                >
                  Làm Câu Tiếp Theo
                </button>
                <button
                  type="button"
                  onClick={handleRetrySameQuestion}
                  className="px-3.5 py-2 rounded-xl bg-purple-50 text-purple-800 border border-purple-200 text-xs font-bold hover:bg-purple-100 cursor-pointer transition-colors"
                >
                  Thử Lại Câu Này
                </button>
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-3.5 py-2 rounded-xl bg-white text-slate-700 border border-slate-200 text-xs font-bold hover:bg-slate-50 cursor-pointer transition-colors"
                >
                  Đóng
                </button>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default QuickDrillModal;
