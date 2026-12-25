import React, { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import {
  BookOpen,
  Lock,
  Network,
  UploadCloud,
  Plus,
  History,
  Check,
  ArrowRight,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useAuthStore } from "@/hooks/useAuthStore";
import {
  PersonalLesson,
  Submission,
  preflight,
  requireAccount,
  saveLesson,
} from "@/lib/services/library";

const input =
  "w-full border border-slate-200 rounded-xl p-3 text-sm bg-white focus:ring-2 focus:ring-indigo-300";
const btn =
  "inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border border-indigo-100 bg-white text-indigo-800 hover:border-indigo-400 disabled:opacity-40";
const primary = btn + " !bg-indigo-600 !text-white hover:!bg-indigo-700";
const panel =
  "p-5 rounded-2xl border border-slate-200 bg-white space-y-4 shadow-sm";
const labels = {
  approved: "Đã công khai",
  pending: "Chờ duyệt",
  rejected: "Cần chỉnh sửa",
  withdrawn: "Đã rút",
};
const empty = {
  title: "",
  summary: "",
  course: "",
  keywords: "",
  source: "",
  id: "",
};
export default function Library({ review = false }: { review?: boolean }) {
  const uid = useAuthStore((s) => s.user?.id);
  return <Workspace key={String(uid) + review} uid={uid} review={review} />;
}
function Workspace({ uid, review }: { uid?: string; review: boolean }) {
  const nav = useNavigate();
  const [query] = useSearchParams();
  const [lessons, setLessons] = useState<PersonalLesson[]>([]);
  const [subjects, setSubjects] = useState<{ id: string; name: string }[]>([]);
  const [history, setHistory] = useState<Submission[]>([]);
  const [draft, setDraft] = useState<typeof empty | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);
  const [sharing, share] = useState("");
  const [subject, setSubject] = useState("");
  const [feedback, setFeedback] = useState("");
  const [reason, setReason] = useState<Record<string, string>>({});
  const [search, setSearch] = useState("");
  const [past, setPast] = useState(false);
  const tree = query.get("view") === "graph";
  async function load() {
    await requireAccount(uid);
    const [own, subs, queue] = await Promise.all([
      review
        ? Promise.resolve({ data: [], error: null })
        : supabase
            .from("personal_lessons")
            .select("*")
            .order("created_at", { ascending: false }),
      supabase.from("academic_subjects").select("id,name").order("name"),
      review
        ? supabase
            .from("lesson_submissions")
            .select("*")
            .order("created_at", { ascending: false })
        : supabase
            .from("lesson_submissions")
            .select("*")
            .eq("author_id", uid!)
            .order("created_at", { ascending: false }),
    ]);
    if (own.error || subs.error || queue.error)
      throw own.error || subs.error || queue.error;
    setLessons(own.data ?? []);
    setSubjects(subs.data ?? []);
    setHistory(queue.data ?? []);
    setReady(true);
  }
  async function run(fn: () => Promise<void>) {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      await fn();
    } catch (e: any) {
      setError(
        e.code === "23505"
          ? "Bài đang chờ duyệt. Hãy tải lại danh sách."
          : e.message || "Không thể lưu. Vui lòng thử lại.",
      );
    } finally {
      setBusy(false);
    }
  }
  useEffect(() => {
    void run(load);
  }, []);
  const courseNames = [...new Set(lessons.map((l) => l.course))];
  const match = (s: string) =>
    s.toLowerCase().includes(search.trim().toLowerCase());
  const filtered = lessons.filter((l) =>
    match([l.title, l.course, ...l.concepts].join(" ")),
  );
  async function decide(id: string, action: string) {
    const { error } = await supabase.rpc("decide_lesson", {
      p_id: id,
      p_action: action,
      p_reason: reason[id] ?? "",
    });
    if (error) throw error;
    await load();
    toast.success("Đã cập nhật trạng thái.");
  }
  return (
    <main className="max-w-5xl mx-auto space-y-5 pb-14 text-slate-800">
      <header className="bg-gradient-to-br from-indigo-50 to-sky-50 border border-indigo-100 rounded-3xl p-6 space-y-4">
        <div className="flex items-center gap-2 text-indigo-700 text-xs font-bold uppercase tracking-widest">
          {review ? <Check size={16} /> : <Lock size={16} />}ELIS ·{" "}
          {review ? "Thẩm định" : "Riêng tư"}
        </div>
        <h1 className="font-bold text-2xl">
          {review
            ? "Duyệt bài cộng đồng"
            : tree
              ? "Bản đồ cá nhân"
              : "Kho học liệu của tôi"}
        </h1>
        <p className="text-sm text-slate-600">
          {review
            ? "Đối chiếu nguồn và nội dung trước khi duyệt. Nhận xét AI do người gửi cung cấp chỉ để tham khảo."
            : "Bạn học được ngay sau khi lưu. Mỗi lần gửi duyệt tạo một bản riêng, không thay đổi bài đang công khai."}
        </p>
        <div className="flex flex-wrap gap-2">
          {!review && (
            <>
              <button
                className={primary}
                disabled={!ready || busy}
                onClick={() => {
                  setDraft(empty);
                  share("");
                }}
              >
                <Plus size={16} />
                Tạo bài
              </button>
              <Link className={btn} to="/materials/upload">
                <UploadCloud size={16} />
                Tải tài liệu
              </Link>
              <Link
                className={btn}
                to={tree ? "/library" : "/library?view=graph"}
              >
                <Network size={16} />
                {tree ? "Danh sách" : "Bản đồ cá nhân"}
              </Link>
            </>
          )}
          {review && (
            <button className={btn} onClick={() => setPast(!past)}>
              <History size={16} />
              {past ? "Chờ duyệt" : "Lịch sử duyệt"}
            </button>
          )}
          <Link className={btn} to="/topics">
            Bản đồ chung <ArrowRight size={15} />
          </Link>
          <button
            disabled={busy}
            className={btn}
            onClick={() => {
              share("");
              setFeedback("");
              void run(load);
            }}
          >
            Làm mới
          </button>
        </div>
      </header>
      {error && (
        <div
          role="alert"
          className="rounded-xl bg-rose-50 text-rose-800 p-4 break-words"
        >
          {error}{" "}
          {!ready && (
            <Link className="underline" to="/auth">
              Đăng nhập
            </Link>
          )}
        </div>
      )}
      {busy && (
        <p role="status" className="text-indigo-700">
          Đang xử lý…
        </p>
      )}
      {draft && (
        <form
          className={panel}
          onSubmit={(e) => {
            e.preventDefault();
            void run(async () => {
              const { course, title, summary, keywords, source, id } = draft;
              const concepts = Array.from(
                new Set(
                  keywords
                    .split(",")
                    .map((t) => t.trim())
                    .filter(Boolean),
                ),
              );
              await saveLesson(
                uid!,
                {
                  title: title.trim(),
                  course: course.trim(),
                  summary: summary.trim(),
                  concepts,
                  source: source.trim(),
                },
                id || undefined,
              );
              setDraft(null);
              await load();
              toast.success("Đã lưu bài riêng tư.");
            });
          }}
        >
          <h2 className="font-bold">
            {draft.id ? "Chỉnh sửa bản riêng" : "Bài học mới"}
          </h2>
          <datalist id="courses">
            {courseNames.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
          {(["course", "title", "summary", "keywords", "source"] as const).map(
            (key, i) => {
              const props = {
                value: draft[key],
                className: input,
                required: i < 3,
                maxLength: [150, 240, 20000, 4500, 600][i],
                onChange: (
                  e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
                ) => setDraft({ ...draft, [key]: e.target.value }),
              };
              return (
                <label
                  key={key}
                  className="block text-sm font-semibold space-y-1"
                >
                  <span>
                    {
                      [
                        "Môn cá nhân · chọn hoặc nhập tên mới",
                        "Tên bài",
                        "Nội dung",
                        "Khái niệm, phân cách bằng dấu phẩy",
                        "Nguồn tham khảo",
                      ][i]
                    }
                  </span>
                  {key === "summary" ? (
                    <textarea rows={6} {...props} />
                  ) : (
                    <input list={i === 0 ? "courses" : undefined} {...props} />
                  )}
                </label>
              );
            },
          )}
          <div className="flex gap-2">
            <button className={primary} disabled={busy}>
              Lưu riêng tư
            </button>
            <button
              className={btn}
              type="button"
              onClick={() => setDraft(null)}
            >
              Hủy
            </button>
          </div>
        </form>
      )}
      {ready && (
        <input
          className={input}
          aria-label="Tìm bài"
          placeholder="Tìm bài học…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      )}
      {ready && !review && !filtered.length && (
        <p className={panel}>
          Chưa có bài phù hợp. Bạn có thể tạo bài hoặc tải tài liệu lên.
        </p>
      )}
      {review &&
        ready &&
        !history.some(
          (v) => (v.state === "pending") !== past && match(v.title),
        ) && <p className={panel}>Không có bài trong danh sách này.</p>}
      {review &&
        history
          .filter((v) => (v.state === "pending") !== past && match(v.title))
          .map((v) => (
            <article className={panel} key={v.id}>
              <p className="text-xs font-bold text-indigo-600">
                {subjects.find((s) => s.id === v.subject_id)?.name} · v
                {v.version} · {labels[v.state]}
              </p>
              <h2 className="font-bold text-lg break-words">{v.title}</h2>
              <div className="whitespace-pre-wrap break-words">{v.summary}</div>
              <p className="text-sm break-words">{v.concepts.join(" · ")}</p>
              <p className="text-sm break-words">
                Nguồn — {v.source || "Chưa cung cấp"}
              </p>
              <p className="p-4 bg-indigo-50 rounded-xl text-sm whitespace-pre-wrap break-words">
                {v.ai_feedback}
              </p>
              {v.reason && <p>{v.reason}</p>}
              {v.state === "pending" &&
                (v.author_id === uid ? (
                  <p>Cần một thẩm định viên khác duyệt bài của bạn.</p>
                ) : (
                  <>
                    <textarea
                      className={input}
                      placeholder="Nhận xét, bắt buộc khi từ chối"
                      value={reason[v.id] ?? ""}
                      onChange={(e) =>
                        setReason({ ...reason, [v.id]: e.target.value })
                      }
                    />
                    <div className="flex gap-3">
                      <button
                        className={primary}
                        disabled={busy}
                        onClick={() => run(() => decide(v.id, "approved"))}
                      >
                        Duyệt và công khai
                      </button>
                      <button
                        className={btn}
                        disabled={busy || !reason[v.id]?.trim()}
                        onClick={() => run(() => decide(v.id, "rejected"))}
                      >
                        Trả lại kèm lý do
                      </button>
                    </div>
                  </>
                ))}
            </article>
          ))}
      {!review && tree && (
        <section className={panel}>
          <h2 className="font-bold text-indigo-800">
            Kho cá nhân · {filtered.length} bài
          </h2>
          {courseNames.map((c) => {
            const items = filtered.filter((l) => l.course === c);
            return items.length ? (
              <div key={c} className="border-l-2 border-indigo-200 pl-4 ml-2">
                <h3 className="font-semibold">{c}</h3>
                {items.map((l) => (
                  <div
                    key={l.id}
                    className="my-3 ml-3 border-l border-sky-300 pl-4"
                  >
                    <Link
                      className="font-semibold text-indigo-700 hover:underline"
                      to={"/stage/new?topic=private-" + l.id}
                    >
                      {l.title}
                    </Link>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {l.concepts.map((t, i) => (
                        <button
                          key={i}
                          className="bg-teal-50 text-teal-800 text-xs rounded-full px-3 py-1"
                          onClick={() => setSearch(t)}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : null;
          })}
        </section>
      )}
      {!review &&
        !tree &&
        filtered.map((l) => {
          const versions = history.filter((v) => v.lesson_id === l.id),
            pending = versions.find((v) => v.state === "pending"),
            live = versions.find((v) => v.state === "approved");
          return (
            <article className={panel} key={l.id}>
              <div className="flex gap-3 flex-wrap text-xs font-bold text-indigo-700">
                <span>{l.course}</span>
                <span>
                  {pending
                    ? "Đang chờ duyệt"
                    : labels[versions[0]?.state] || "Riêng tư"}
                </span>
                {live && (
                  <Link
                    to={"/stage/new?topic=community-" + l.id}
                    className="underline"
                  >
                    Xem bản công khai v{live.version}
                  </Link>
                )}
              </div>
              <h2 className="font-bold text-lg break-words">{l.title}</h2>
              <p className="text-sm whitespace-pre-wrap break-words line-clamp-4">
                {l.summary}
              </p>
              <div className="flex gap-2 flex-wrap">
                <button
                  className={primary}
                  onClick={() => nav("/stage/new?topic=private-" + l.id)}
                >
                  <BookOpen size={16} />
                  Học ngay
                </button>
                <button
                  className={btn}
                  onClick={() => {
                    setDraft({ ...l, keywords: l.concepts.join(", ") });
                    share("");
                    window.scrollTo(0, 0);
                  }}
                >
                  Sửa
                </button>
                {pending ? (
                  <button
                    disabled={busy}
                    className={btn}
                    onClick={() => run(() => decide(pending.id, "withdrawn"))}
                  >
                    Rút yêu cầu
                  </button>
                ) : (
                  <button
                    disabled={busy}
                    className={btn}
                    onClick={() => {
                      share(sharing === l.id ? "" : l.id);
                      setSubject("");
                      setFeedback("");
                      setDraft(null);
                    }}
                  >
                    Đề xuất công khai
                  </button>
                )}
                <button
                  className={btn}
                  disabled={busy || !!pending}
                  onClick={() => {
                    if (
                      confirm(
                        "Xóa bản riêng tư? Những phiên bản đã gửi vẫn được lưu trong lịch sử kiểm duyệt.",
                      )
                    )
                      void run(async () => {
                        const r = await supabase
                          .from("personal_lessons")
                          .delete()
                          .eq("id", l.id)
                          .select()
                          .single();
                        if (r.error) throw r.error;
                        await load();
                      });
                  }}
                >
                  Xóa bản riêng
                </button>
              </div>
              {sharing === l.id && !pending && (
                <div className="p-4 rounded-xl bg-indigo-50 space-y-3 text-sm">
                  <p>
                    AI sẽ đọc tên, nội dung, nguồn và khái niệm qua Gemini. Kiểm
                    tra thông tin riêng tư trước khi gửi. Chỉ bản đã duyệt mới
                    xuất hiện trong kho chung.
                  </p>
                  <select
                    className={input}
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                  >
                    <option value="">Chọn môn công khai</option>
                    {subjects.map((s) => (
                      <option value={s.id} key={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                  {l.summary.length < 30 || !l.concepts.length ? (
                    <p>
                      Hãy thêm tối thiểu một khái niệm và 30 ký tự nội dung.
                    </p>
                  ) : (
                    <>
                      <button
                        className={btn}
                        disabled={busy}
                        onClick={() =>
                          run(async () => setFeedback(await preflight(l)))
                        }
                      >
                        Nhờ AI đọc trước
                      </button>
                      {feedback && (
                        <>
                          <p className="whitespace-pre-wrap">{feedback}</p>
                          <button
                            className={primary}
                            disabled={busy || !subject}
                            onClick={() =>
                              run(async () => {
                                const { error } = await supabase.rpc(
                                  "submit_lesson",
                                  {
                                    p_id: l.id,
                                    p_subject: subject,
                                    p_feedback: feedback,
                                    p_snapshot: l,
                                  },
                                );
                                if (error) throw error;
                                share("");
                                await load();
                                toast.success("Đã gửi thẩm định.");
                              })
                            }
                          >
                            Gửi bản này để duyệt
                          </button>
                        </>
                      )}
                    </>
                  )}
                </div>
              )}
              {!!versions.length && (
                <details className="text-sm">
                  <summary className="cursor-pointer text-slate-600">
                    Lịch sử · {versions.length} phiên bản
                  </summary>
                  {versions.map((v) => (
                    <details key={v.id} className="pl-4 my-2">
                      <summary className="cursor-pointer">
                        v{v.version} · {labels[v.state]} · {v.title}
                      </summary>
                      <p className="text-indigo-800">{v.reason}</p>
                      <p className="whitespace-pre-wrap">{v.summary}</p>
                    </details>
                  ))}
                </details>
              )}
            </article>
          );
        })}
    </main>
  );
}
