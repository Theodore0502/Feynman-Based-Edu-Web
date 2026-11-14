/**
 * File: src/pages/admin/AdminQuickDrillStudio.tsx
 * Mục đích: Trung Tâm Quản Trị Ngân Hàng Câu Hỏi Thử Thách 60 Giây (Admin Quick Drill Studio).
 * Chức năng chính:
 *   1. Quản lý 400 câu hỏi cho 4 Persona AI (100 câu x 4 Personas).
 *   2. Cho phép Admin: Thêm (Create), Sửa (Edit), Xóa (Delete) câu hỏi, tiêu chí trả lời, độ khó và thời gian khởi tạo.
 *   3. Lọc theo từng Agent (Bé Bắp, Chị Mai, Bác Năm, Shark Tuấn), độ khó, và tìm kiếm từ khóa toàn diện.
 *   4. Xem chi tiết tiêu chí đánh giá: Gợi ý ẩn dụ bắt buộc, Bẫy thuật ngữ cấm (Banned Jargons), và hướng dẫn bình dân hóa.
 *   5. Tuân thủ: Quy chuẩn Zero-Icons (hoàn toàn dùng Typography, Badges màu sắc Tailwind và nút bấm typographic chuẩn mực).
 */

import React, { useState, useEffect, useMemo } from "react";
import { toast } from "sonner";
import {
  QuickDrillService,
  DrillFilterOptions,
} from "@/lib/services/quick-drill-service";
import { PersonaDrillQuestion } from "@/data/persona-drill-questions.data";
import { DEFAULT_PERSONAS } from "@/config/personas.config";
import { useModalStore } from "@/hooks/useModalStore";

const AGENT_OPTIONS = [
  { id: "ALL", name: "Tất Cả Agents", badgeColor: "bg-slate-800 text-white" },
  { id: "child_10yo", name: "Bé Bắp (10 tuổi)", badgeColor: "bg-rose-100 text-rose-800 border-rose-200" },
  { id: "non_tech", name: "Chị Mai (Nhân sự)", badgeColor: "bg-blue-100 text-blue-800 border-blue-200" },
  { id: "farmer", name: "Bác Năm (Nông dân)", badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-200" },
  { id: "investor", name: "Thầy Tuấn (Giảng viên IT)", badgeColor: "bg-amber-100 text-amber-800 border-amber-200" },
];

export const AdminQuickDrillStudio: React.FC = () => {
  const { openModal } = useModalStore();
  const [questions, setQuestions] = useState<PersonaDrillQuestion[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Filters
  const [selectedAgent, setSelectedAgent] = useState<string>("ALL");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [pageSize, setPageSize] = useState<number>(20);
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Edit / Create Modal State
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingQuestion, setEditingQuestion] = useState<PersonaDrillQuestion | null>(null);

  // Form Fields
  const [formPersonaId, setFormPersonaId] = useState<string>("child_10yo");
  const [formTopic, setFormTopic] = useState<string>("");
  const [formQuestion, setFormQuestion] = useState<string>("");
  const [formRequiredAnalogy, setFormRequiredAnalogy] = useState<string>("");
  const [formBannedJargons, setFormBannedJargons] = useState<string>("");
  const [formRubricGuide, setFormRubricGuide] = useState<string>("");
  const [formDifficulty, setFormDifficulty] = useState<"EASY" | "MEDIUM" | "HARD">("MEDIUM");
  const [formTimeLimit, setFormTimeLimit] = useState<number>(60);

  // Tải danh sách câu hỏi
  const loadQuestions = async () => {
    setIsLoading(true);
    try {
      const data = await QuickDrillService.getQuestions();
      setQuestions(data);
    } catch {
      toast.error("Không thể tải danh sách câu hỏi.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadQuestions();
  }, []);

  // Lọc danh sách câu hỏi
  const filteredQuestions = useMemo(() => {
    let result = [...questions];

    if (selectedAgent !== "ALL") {
      result = result.filter((q) => q.personaId === selectedAgent);
    }

    if (selectedDifficulty !== "ALL") {
      result = result.filter((q) => q.difficulty === selectedDifficulty);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (item) =>
          item.topic.toLowerCase().includes(q) ||
          item.question.toLowerCase().includes(q) ||
          item.personaName.toLowerCase().includes(q) ||
          item.criteria.requiredAnalogy.toLowerCase().includes(q) ||
          item.criteria.bannedJargons.some((j) => j.toLowerCase().includes(q))
      );
    }

    return result;
  }, [questions, selectedAgent, selectedDifficulty, searchQuery]);

  // Phân trang
  const paginatedQuestions = useMemo(() => {
    if (pageSize === -1) return filteredQuestions;
    const startIndex = (currentPage - 1) * pageSize;
    return filteredQuestions.slice(startIndex, startIndex + pageSize);
  }, [filteredQuestions, currentPage, pageSize]);

  const totalPages = pageSize === -1 ? 1 : Math.ceil(filteredQuestions.length / pageSize) || 1;

  // Thống kê nhanh
  const stats = useMemo(() => {
    const bapCount = questions.filter((q) => q.personaId === "child_10yo").length;
    const maiCount = questions.filter((q) => q.personaId === "non_tech").length;
    const namCount = questions.filter((q) => q.personaId === "farmer").length;
    const tuanCount = questions.filter((q) => q.personaId === "investor").length;

    const easyCount = questions.filter((q) => q.difficulty === "EASY").length;
    const medCount = questions.filter((q) => q.difficulty === "MEDIUM").length;
    const hardCount = questions.filter((q) => q.difficulty === "HARD").length;

    return {
      total: questions.length,
      bapCount,
      maiCount,
      namCount,
      tuanCount,
      easyCount,
      medCount,
      hardCount,
    };
  }, [questions]);

  // Mở Modal Thêm mới
  const handleOpenCreate = () => {
    setEditingQuestion(null);
    setFormPersonaId(selectedAgent !== "ALL" ? selectedAgent : "child_10yo");
    setFormTopic("");
    setFormQuestion("");
    setFormRequiredAnalogy("");
    setFormBannedJargons("");
    setFormRubricGuide("");
    setFormDifficulty("MEDIUM");
    setFormTimeLimit(60);
    setIsModalOpen(true);
  };

  // Mở Modal Chỉnh sửa
  const handleOpenEdit = (q: PersonaDrillQuestion) => {
    setEditingQuestion(q);
    setFormPersonaId(q.personaId);
    setFormTopic(q.topic);
    setFormQuestion(q.question);
    setFormRequiredAnalogy(q.criteria.requiredAnalogy);
    setFormBannedJargons(q.criteria.bannedJargons.join(", "));
    setFormRubricGuide(q.criteria.rubricGuide);
    setFormDifficulty(q.difficulty);
    setFormTimeLimit(q.timeLimitSeconds);
    setIsModalOpen(true);
  };

  // Lưu Form (Tạo mới hoặc Sửa)
  const handleSaveForm = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formTopic.trim() || !formQuestion.trim()) {
      toast.error("Vui lòng nhập đầy đủ Chủ đề và Nội dung câu hỏi!");
      return;
    }

    const personaObj = DEFAULT_PERSONAS.find((p) => p.id === formPersonaId);
    const personaName = personaObj ? `${personaObj.name} (${personaObj.age})` : formPersonaId;

    const bannedList = formBannedJargons
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    try {
      if (editingQuestion) {
        // Cập nhật
        await QuickDrillService.updateQuestion(editingQuestion.id, {
          personaId: formPersonaId,
          personaName,
          topic: formTopic.trim(),
          question: formQuestion.trim(),
          criteria: {
            requiredAnalogy: formRequiredAnalogy.trim(),
            bannedJargons: bannedList,
            rubricGuide: formRubricGuide.trim(),
          },
          difficulty: formDifficulty,
          timeLimitSeconds: Number(formTimeLimit),
        });
        toast.success(`Đã cập nhật câu hỏi #${editingQuestion.id}!`);
      } else {
        // Tạo mới
        await QuickDrillService.createQuestion({
          personaId: formPersonaId,
          personaName,
          topic: formTopic.trim(),
          question: formQuestion.trim(),
          criteria: {
            requiredAnalogy: formRequiredAnalogy.trim(),
            bannedJargons: bannedList,
            rubricGuide: formRubricGuide.trim(),
          },
          difficulty: formDifficulty,
          timeLimitSeconds: Number(formTimeLimit),
        });
        toast.success("Đã thêm câu hỏi mới vào ngân hàng thành công!");
      }

      setIsModalOpen(false);
      await loadQuestions();
    } catch {
      toast.error("Có lỗi xảy ra khi lưu câu hỏi.");
    }
  };

  // Xóa câu hỏi
  const handleDeleteQuestion = async (id: string, topic: string) => {
    if (window.confirm(`Bạn có chắc chắn muốn xóa câu hỏi về chủ đề "${topic}" (#${id})?`)) {
      try {
        await QuickDrillService.deleteQuestion(id);
        toast.info(`Đã xóa câu hỏi #${id}`);
        await loadQuestions();
      } catch {
        toast.error("Không thể xóa câu hỏi.");
      }
    }
  };

  // Khôi phục bộ 400 câu hỏi mặc định
  const handleResetDefaults = async () => {
    if (
      window.confirm(
        "Bạn có chắc muốn khôi phục toàn bộ 400 câu hỏi chuẩn (100 câu x 4 agents) ban đầu? Các câu hỏi tự thêm sẽ bị đặt lại."
      )
    ) {
      setIsLoading(true);
      await QuickDrillService.resetToDefaults();
      await loadQuestions();
      toast.success("Đã khôi phục thành công 400 câu hỏi mặc định!");
    }
  };

  return (
    <div className="space-y-4 w-full">
      {/* 1. Header Banner & Stats */}
      <div className="bg-white rounded-3xl p-5 border border-slate-200/90 shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase tracking-wider bg-amber-100 text-amber-800 border border-amber-200">
                QUICK DRILL BANK STUDIO
              </span>
              <span className="text-xs font-bold text-slate-400">•</span>
              <span className="text-xs font-semibold text-slate-500">
                Ngân Hàng 400 Câu Hỏi Thử Thách 60 Giây Cho Khán Giả AI
              </span>
            </div>
            <h1 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
              Quản Trị Câu Hỏi & Tiêu Chí Thử Thách 60 Giây
            </h1>
            <p className="text-xs text-slate-500 leading-relaxed max-w-3xl">
              Cấu hình sẵn 100 câu hỏi đặc thù cho từng Agent (Bé Bắp, Chị Mai, Bác Năm, Shark Tuấn). Admin có thể thêm mới, sửa câu hỏi, tiêu chí ẩn dụ, danh sách từ cấm (Jargon traps), độ khó và thời gian khởi tạo.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleOpenCreate}
              className="px-4 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-black text-xs transition-all shadow-xs cursor-pointer flex items-center gap-1.5"
            >
              <span>+ THÊM CÂU HỎI MỚI</span>
            </button>

            <button
              type="button"
              onClick={() => openModal("QUICK_DRILL")}
              className="px-3 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 font-bold text-xs transition-all cursor-pointer"
              title="Mở popup thử thách thực tế của người học để trải nghiệm"
            >
              [THỬ THÁCH LIVE]
            </button>

            <button
              type="button"
              onClick={handleResetDefaults}
              className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-all cursor-pointer"
              title="Khôi phục lại trọn bộ 400 câu hỏi chuẩn hóa ban đầu"
            >
              [KHÔI PHỤC GỐC]
            </button>
          </div>
        </div>

        {/* 2. Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-2 border-t border-slate-100">
          <div className="p-3 bg-slate-50/80 rounded-2xl border border-slate-200/80">
            <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">
              Tổng Ngân Hàng
            </span>
            <span className="text-lg font-black text-slate-900">{stats.total} câu</span>
            <span className="text-[10px] text-slate-400 block">sẵn sàng rèn luyện</span>
          </div>

          <div className="p-3 bg-rose-50/70 rounded-2xl border border-rose-100">
            <span className="text-[10px] font-black uppercase tracking-wider text-rose-700 block">
              Bé Bắp (10 tuổi)
            </span>
            <span className="text-lg font-black text-rose-900">{stats.bapCount} câu</span>
            <span className="text-[10px] text-rose-600 block">Chuẩn ELI5 cực ngây ngô</span>
          </div>

          <div className="p-3 bg-blue-50/70 rounded-2xl border border-blue-100">
            <span className="text-[10px] font-black uppercase tracking-wider text-blue-700 block">
              Chị Mai (Nhân sự)
            </span>
            <span className="text-lg font-black text-blue-900">{stats.maiCount} câu</span>
            <span className="text-[10px] text-blue-600 block">Trái ngành & Văn phòng</span>
          </div>

          <div className="p-3 bg-emerald-50/70 rounded-2xl border border-emerald-100">
            <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700 block">
              Bác Năm (Nông dân)
            </span>
            <span className="text-lg font-black text-emerald-900">{stats.namCount} câu</span>
            <span className="text-[10px] text-emerald-600 block">Ruộng vườn & Sông nước</span>
          </div>

          <div className="p-3 bg-amber-50/70 rounded-2xl border border-amber-100">
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-700 block">
              Thầy Tuấn (Giảng viên IT)
            </span>
            <span className="text-lg font-black text-amber-900">{stats.tuanCount} câu</span>
            <span className="text-[10px] text-amber-600 block">Boss Cuối & Tối ưu hệ thống</span>
          </div>
        </div>
      </div>

      {/* 3. Lọc Theo Từng Agent & Tìm Kiếm */}
      <div className="bg-white rounded-3xl p-4 border border-slate-200/90 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-black uppercase tracking-wider text-slate-700">
            Lọc Theo Khán Giả AI (Target Agent):
          </span>
          <span className="text-xs font-bold text-purple-700">
            Hiển thị: {filteredQuestions.length} / {questions.length} câu hỏi
          </span>
        </div>

        {/* Agent Tabs */}
        <div className="flex flex-wrap items-center gap-1.5">
          {AGENT_OPTIONS.map((agent) => {
            const isSelected = selectedAgent === agent.id;
            const count =
              agent.id === "ALL"
                ? questions.length
                : questions.filter((q) => q.personaId === agent.id).length;

            return (
              <button
                key={agent.id}
                type="button"
                onClick={() => {
                  setSelectedAgent(agent.id);
                  setCurrentPage(1);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer flex items-center gap-1.5 border ${
                  isSelected
                    ? "bg-purple-700 text-white border-purple-800 shadow-xs"
                    : "bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200"
                }`}
              >
                <span>{agent.name}</span>
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10px] font-black ${
                    isSelected ? "bg-white text-purple-900" : "bg-slate-200 text-slate-700"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Secondary Filter Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 pt-2 border-t border-slate-100 items-center text-xs">
          {/* Search box (8 cols) */}
          <div className="sm:col-span-8 relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Tìm kiếm: Chủ đề, Nội dung câu hỏi, Ẩn dụ, Từ khóa cấm..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 font-bold text-xs"
              >
                [X]
              </button>
            )}
          </div>

          {/* Difficulty select (4 cols) */}
          <div className="sm:col-span-4">
            <select
              aria-label="Lọc theo độ khó thử thách"
              value={selectedDifficulty}
              onChange={(e) => {
                setSelectedDifficulty(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 text-xs font-semibold text-slate-700 outline-none cursor-pointer"
            >
              <option value="ALL">Tất cả Độ Khó</option>
              <option value="EASY">Dễ (EASY)</option>
              <option value="MEDIUM">Trung Bình (MEDIUM)</option>
              <option value="HARD">Thử Thách / Khó (HARD)</option>
            </select>
          </div>
        </div>
      </div>

      {/* 4. Table View */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xs overflow-hidden">
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200/90 text-slate-600 font-black text-[10px] uppercase tracking-wider">
                <th className="py-3 px-3 w-16 text-center">STT</th>
                <th className="py-3 px-3 w-36">Khán Giả AI</th>
                <th className="py-3 px-3 w-48">Chủ Đề</th>
                <th className="py-3 px-3 min-w-[260px]">Nội Dung Câu Hỏi</th>
                <th className="py-3 px-3 min-w-[240px]">Tiêu Chí Trả Lời</th>
                <th className="py-3 px-2 text-center w-28">Độ Khó</th>
                <th className="py-3 px-2 text-center w-24">Thời Gian</th>
                <th className="py-3 px-3 text-center w-36">Thao Tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {paginatedQuestions.length > 0 ? (
                paginatedQuestions.map((q, idx) => {
                  const agentOpt = AGENT_OPTIONS.find((a) => a.id === q.personaId);
                  const displayIndex = (currentPage - 1) * pageSize + idx + 1;

                  let diffBadge = "bg-blue-100 text-blue-800 border-blue-200";
                  let diffLabel = "TRUNG BÌNH";
                  if (q.difficulty === "EASY") {
                    diffBadge = "bg-emerald-100 text-emerald-800 border-emerald-200";
                    diffLabel = "DỄ";
                  } else if (q.difficulty === "HARD") {
                    diffBadge = "bg-rose-100 text-rose-800 border-rose-200";
                    diffLabel = "THỬ THÁCH";
                  }

                  return (
                    <tr key={q.id} className="hover:bg-slate-50/80 transition-colors">
                      {/* STT */}
                      <td className="py-2.5 px-3 text-center font-mono text-slate-400 text-[11px]">
                        {displayIndex}
                      </td>

                      {/* Agent */}
                      <td className="py-2.5 px-3 whitespace-nowrap">
                        <span className={`px-2 py-0.5 rounded-md text-[10px] font-black border tracking-tight ${agentOpt?.badgeColor || "bg-slate-100 text-slate-800"}`}>
                          {q.personaName}
                        </span>
                      </td>

                      {/* Topic */}
                      <td className="py-2.5 px-3 font-bold text-slate-800 text-[11px]">
                        {q.topic}
                      </td>

                      {/* Question */}
                      <td className="py-2.5 px-3">
                        <p className="text-slate-700 italic text-[11px] leading-relaxed">
                          "{q.question}"
                        </p>
                      </td>

                      {/* Criteria */}
                      <td className="py-2.5 px-3 text-[11px] space-y-1">
                        {q.criteria.requiredAnalogy && (
                          <div className="text-purple-800">
                            <span className="font-bold">Ẩn dụ:</span> {q.criteria.requiredAnalogy}
                          </div>
                        )}
                        {q.criteria.bannedJargons && q.criteria.bannedJargons.length > 0 && (
                          <div className="flex flex-wrap items-center gap-1">
                            <span className="text-[10px] font-bold text-rose-600">Từ cấm:</span>
                            {q.criteria.bannedJargons.slice(0, 3).map((j, i) => (
                              <span key={i} className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-rose-50 text-rose-700 border border-rose-100">
                                {j}
                              </span>
                            ))}
                            {q.criteria.bannedJargons.length > 3 && (
                              <span className="text-[9px] text-slate-400">+{q.criteria.bannedJargons.length - 3}</span>
                            )}
                          </div>
                        )}
                      </td>

                      {/* Difficulty */}
                      <td className="py-2.5 px-2 text-center whitespace-nowrap">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase border ${diffBadge}`}>
                          {diffLabel}
                        </span>
                      </td>

                      {/* Time limit */}
                      <td className="py-2.5 px-2 text-center font-black text-slate-700 text-xs">
                        {q.timeLimitSeconds}s
                      </td>

                      {/* Actions */}
                      <td className="py-2.5 px-3 text-center whitespace-nowrap">
                        <div className="flex items-center justify-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleOpenEdit(q)}
                            className="px-2 py-1 rounded-lg bg-purple-50 text-purple-700 hover:bg-purple-100 font-bold text-[10px] border border-purple-200 transition-all cursor-pointer"
                          >
                            [SỬA]
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteQuestion(q.id, q.topic)}
                            className="px-2 py-1 rounded-lg bg-rose-50 text-rose-700 hover:bg-rose-100 font-bold text-[10px] border border-rose-200 transition-all cursor-pointer"
                          >
                            [XÓA]
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-400">
                    <p className="text-xs font-bold mb-2">Không tìm thấy câu hỏi nào phù hợp với bộ lọc.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination & Footer */}
        <div className="p-3 bg-slate-50 border-t border-slate-200/90 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <span className="font-semibold">
              Hiển thị {paginatedQuestions.length} trên tổng số {filteredQuestions.length} câu hỏi
            </span>
            <span className="text-slate-300">|</span>
            <div className="flex items-center gap-1">
              <span className="text-[11px] font-bold">Số dòng:</span>
              <select
                aria-label="Số câu hỏi hiển thị trên mỗi trang"
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="bg-white border border-slate-200 rounded-lg px-2 py-0.5 text-xs font-bold text-slate-800 outline-none"
              >
                <option value={15}>15 dòng</option>
                <option value={20}>20 dòng</option>
                <option value={50}>50 dòng</option>
                <option value={100}>100 dòng</option>
                <option value={-1}>Tất cả</option>
              </select>
            </div>
          </div>

          {totalPages > 1 && (
            <div className="flex items-center gap-1 font-bold">
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="px-2.5 py-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer text-xs"
              >
                [TRƯỚC]
              </button>
              <span className="px-2 py-1 text-slate-700 text-xs">
                Trang {currentPage} / {totalPages}
              </span>
              <button
                type="button"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                className="px-2.5 py-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer text-xs"
              >
                [SAU]
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 5. CREATE / EDIT MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="p-4 sm:p-5 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-purple-700 block">
                  {editingQuestion ? "CẬP NHẬT CÂU HỎI" : "THÊM CÂU HỎI MỚI"}
                </span>
                <h3 className="text-base font-black text-slate-900">
                  {editingQuestion ? `Chỉnh sửa #${editingQuestion.id}` : "Tạo Thử Thách 60 Giây Cho Khán Giả AI"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold flex items-center justify-center text-sm cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSaveForm} className="p-5 overflow-y-auto space-y-3 text-xs scrollbar-thin">
              {/* Row 1: Agent & Difficulty & Time Limit */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Khán Giả AI (Target Agent):
                  </label>
                  <select
                    value={formPersonaId}
                    onChange={(e) => setFormPersonaId(e.target.value)}
                    className="w-full p-2 rounded-xl bg-slate-50 border border-slate-200 font-bold text-slate-800 outline-none"
                  >
                    <option value="child_10yo">Bé Bắp (10 tuổi - ELI5)</option>
                    <option value="non_tech">Chị Mai (Nhân sự - Trái ngành)</option>
                    <option value="farmer">Bác Năm (Nông dân miền Tây)</option>
                    <option value="investor">Thầy Tuấn (Giảng viên IT - Boss Cuối)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Độ Khó (Difficulty):
                  </label>
                  <select
                    value={formDifficulty}
                    onChange={(e) => setFormDifficulty(e.target.value as any)}
                    className="w-full p-2 rounded-xl bg-slate-50 border border-slate-200 font-bold text-slate-800 outline-none"
                  >
                    <option value="EASY">Dễ (EASY)</option>
                    <option value="MEDIUM">Trung Bình (MEDIUM)</option>
                    <option value="HARD">Thử Thách / Khó (HARD)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Thời Gian Khởi Tạo (giây):
                  </label>
                  <select
                    value={formTimeLimit}
                    onChange={(e) => setFormTimeLimit(Number(e.target.value))}
                    className="w-full p-2 rounded-xl bg-slate-50 border border-slate-200 font-bold text-slate-800 outline-none"
                  >
                    <option value={30}>30 giây (Siêu tốc)</option>
                    <option value={45}>45 giây (Nhanh)</option>
                    <option value={60}>60 giây (Tiêu chuẩn)</option>
                    <option value={90}>90 giây (Thư thả)</option>
                  </select>
                </div>
              </div>

              {/* Row 2: Topic */}
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Chủ Đề / Khái Niệm Khoa Học - Công Nghệ:
                </label>
                <input
                  type="text"
                  value={formTopic}
                  onChange={(e) => setFormTopic(e.target.value)}
                  placeholder="Ví dụ: Bản đồ GPS điện thoại, Điện toán đám mây, Pin mặt trời..."
                  className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                />
              </div>

              {/* Row 3: Question */}
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Nội Dung Câu Hỏi (theo giọng điệu nhân vật):
                </label>
                <textarea
                  rows={3}
                  value={formQuestion}
                  onChange={(e) => setFormQuestion(e.target.value)}
                  placeholder="Nhập câu hỏi theo phong cách của nhân vật..."
                  className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-500/20 italic"
                />
              </div>

              {/* Row 4: Required Analogy */}
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Ý Tưởng Ví Von Đời Thường (Gợi ý cho học viên & Chuẩn tham chiếu AI):
                </label>
                <input
                  type="text"
                  value={formRequiredAnalogy}
                  onChange={(e) => setFormRequiredAnalogy(e.target.value)}
                  placeholder="Ví dụ: Ví như cái sân phơi gom nắng đổi thành điện..."
                  className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                />
              </div>

              {/* Row 5: Banned Jargons */}
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Thuật Ngữ Cấm Kỵ / Bẫy Jargons (cách nhau bởi dấu phẩy):
                </label>
                <input
                  type="text"
                  value={formBannedJargons}
                  onChange={(e) => setFormBannedJargons(e.target.value)}
                  placeholder="Ví dụ: GPS, Vệ tinh, Sóng vi ba, Tọa độ không gian..."
                  className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                />
                <span className="text-[10px] text-slate-400 mt-0.5 block">
                  Học viên dùng những từ này sẽ bị trừ điểm Clarity và yêu cầu bình dân hóa lại.
                </span>
              </div>

              {/* Row 6: Rubric Guide */}
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Hướng Dẫn Tiêu Chí Bình Dân Hóa (Rubric Guide):
                </label>
                <textarea
                  rows={2}
                  value={formRubricGuide}
                  onChange={(e) => setFormRubricGuide(e.target.value)}
                  placeholder="Tiêu chí đánh giá câu trả lời đạt điểm tối đa..."
                  className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                />
              </div>

              {/* Modal Actions */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer"
                >
                  Hủy Bỏ
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs cursor-pointer shadow-xs"
                >
                  {editingQuestion ? "Lưu Cập Nhật" : "Tạo Mới"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminQuickDrillStudio;

