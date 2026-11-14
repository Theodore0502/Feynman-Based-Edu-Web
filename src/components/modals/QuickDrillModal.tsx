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
import { Zap, X, Clock, RefreshCw } from "lucide-react";
import { DEFAULT_PERSONAS, PersonaDefinition } from "@/config/personas.config";
import { QuickDrillService } from "@/lib/services/quick-drill-service";
import { PersonaDrillQuestion } from "@/data/persona-drill-questions.data";
import { toast } from "sonner";

export const QuickDrillModal: React.FC = () => {
  const { activeModal, closeModal } = useModalStore();

  const [selectedPersonaId, setSelectedPersonaId] = useState<string>("child_10yo");
  const [currentQuestion, setCurrentQuestion] = useState<PersonaDrillQuestion | null>(null);
  const [timeLeft, setTimeLeft] = useState<number>(60);
  const [totalTime, setTotalTime] = useState<number>(60);
  const [answer, setAnswer] = useState<string>("");
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [detectedBannedWords, setDetectedBannedWords] = useState<string[]>([]);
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
      setDetectedBannedWords([]);
      setShowHint(false);
    } catch {
      toast.error("Không thể tải câu hỏi thử thách.");
    }
  };

  // Khởi tạo khi modal mở
  useEffect(() => {
    if (isOpen) {
      fetchNewQuestion(selectedPersonaId);
    }
  }, [isOpen]);

  // Bộ đếm thời gian
  useEffect(() => {
    if (isOpen && timeLeft > 0 && !isSubmitted) {
      const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
      return () => clearInterval(timer);
    }
  }, [isOpen, timeLeft, isSubmitted]);

  if (!isOpen) return null;

  const currentPersona =
    DEFAULT_PERSONAS.find((p) => p.id === selectedPersonaId) || DEFAULT_PERSONAS[0];

  const handlePersonaChange = (pId: string) => {
    setSelectedPersonaId(pId);
    fetchNewQuestion(pId);
  };

  // Kiểm tra câu trả lời
  const handleSubmitAnswer = () => {
    if (!answer.trim() || !currentQuestion) return;

    // Kiểm tra các từ cấm
    const banned = currentQuestion.criteria.bannedJargons || [];
    const lowerAns = answer.toLowerCase();
    const caught = banned.filter((j) => lowerAns.includes(j.toLowerCase()));

    setDetectedBannedWords(caught);
    setIsSubmitted(true);

    if (caught.length === 0) {
      toast.success("Bình dân hóa xuất sắc! Không vi phạm thuật ngữ cấm nào.");
    } else {
      toast.warning(`Chú ý: Bạn đã dùng ${caught.length} thuật ngữ cấm kỵ!`);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white w-full max-w-lg rounded-3xl p-5 sm:p-6 border border-[#E2EAFD] shadow-2xl space-y-4">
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
                className={`flex-1 py-1.5 px-2 rounded-xl transition-all cursor-pointer whitespace-nowrap text-center ${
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
                timeLeft <= 10 ? "text-rose-600 animate-pulse" : "text-[#5066A1]"
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              <span>{timeLeft}s</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => fetchNewQuestion(selectedPersonaId)}
            className="flex items-center gap-1 text-[11px] font-bold text-[#5066A1] hover:text-[#2d3a60] transition-colors cursor-pointer"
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
              placeholder={`Giải thích cho ${currentPersona.name} trong 1-2 câu thật dễ hiểu...`}
              className="w-full p-3 rounded-2xl bg-[#F8FAFD] border border-[#E2EAFD] text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#8EA7E9]"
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
              disabled={!answer.trim() || timeLeft === 0}
              className="w-full py-2.5 rounded-2xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs shadow-xs disabled:opacity-50 cursor-pointer transition-all"
            >
              Gửi Câu Trả Lời Cho {currentPersona.name}
            </button>
          </div>
        ) : (
          /* Result Card */
          <div
            className={`p-4 rounded-2xl border text-center space-y-3 ${
              detectedBannedWords.length === 0
                ? "bg-[#E8F8F0] border-[#BDE8D2]"
                : "bg-amber-50 border-amber-200"
            }`}
          >
            {detectedBannedWords.length === 0 ? (
              <>
                <p className="text-xs font-black text-emerald-800">
                  XUẤT SẮC! BẠN ĐÃ BÌNH DÂN HÓA THÀNH CÔNG!
                </p>
                <p className="text-[11px] text-slate-600">
                  Hoàn thành thử thách trong {totalTime - timeLeft} giây mà không phạm phải bất kỳ thuật ngữ cấm nào.
                </p>
              </>
            ) : (
              <>
                <p className="text-xs font-black text-amber-800">
                  CHÚ Ý: PHÁT HIỆN THUẬT NGỮ CHUYÊN NGÀNH!
                </p>
                <p className="text-[11px] text-slate-600">
                  Bạn đã dùng từ cấm:{" "}
                  <strong className="text-rose-700">
                    {detectedBannedWords.join(", ")}
                  </strong>
                  . Với {currentPersona.name}, hãy tìm cách ví von đời thường hơn nhé!
                </p>
              </>
            )}

            <div className="flex items-center justify-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => fetchNewQuestion(selectedPersonaId)}
                className="px-4 py-1.5 rounded-xl bg-purple-700 text-white font-bold text-xs hover:bg-purple-800 cursor-pointer shadow-xs"
              >
                Làm Câu Tiếp Theo
              </button>
              <button
                type="button"
                onClick={closeModal}
                className="px-3 py-1.5 rounded-xl bg-white text-slate-700 border border-slate-200 text-xs font-bold hover:bg-slate-50 cursor-pointer"
              >
                Đóng
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuickDrillModal;
