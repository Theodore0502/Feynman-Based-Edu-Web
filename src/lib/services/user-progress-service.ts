/**
 * File: src/lib/services/user-progress-service.ts
 * Purpose: Quản lý tiến trình hoàn thành bài học biệt lập theo từng người dùng (Per-User JSON State).
 *          - Lưu trữ dưới dạng JSON state theo key: elis_user_progress_{userId}
 *          - Người dùng khác nhau (hoặc tài khoản mới) có dữ liệu tiến trình hoàn toàn độc lập.
 *          - Tự động phát sự kiện (CustomEvent) để giao diện cập nhật thời gian thực khi có thay đổi.
 */

import {
  THREE_TIER_DOMAINS,
  THREE_TIER_SUBJECTS,
  THREE_TIER_DOMAIN_SUBJECTS,
  THREE_TIER_LECTURES,
} from "@/data/three-tier-curriculum.data";
import type { CatalogTopic, AcademicSubject, DomainCategory, LectureStatus } from "@/types/catalog.types";

export interface UserTopicProgress {
  topicSlug: string;
  status: LectureStatus;
  highestClarityScore: number | null;
  lastPracticedAt: string;
  activeSessionId?: string | null;
  timesPracticed?: number;
}

export type UserProgressMap = Record<string, UserTopicProgress>;

const PROGRESS_STORAGE_PREFIX = "elis_user_progress_";
const PROGRESS_UPDATE_EVENT = "elis-progress-updated";

function getStorageKey(userId?: string): string {
  const safeId = (userId || "guest").trim().replace(/[^a-zA-Z0-9_-]/g, "_");
  return `${PROGRESS_STORAGE_PREFIX}${safeId}`;
}

export const UserProgressService = {
  /**
   * Lấy toàn bộ bản đồ tiến trình của một user cụ thể (dạng JSON State)
   */
  getUserProgress(userId?: string): UserProgressMap {
    if (typeof window === "undefined") return {};
    try {
      const key = getStorageKey(userId);
      const raw = localStorage.getItem(key);
      if (!raw) return {};
      return JSON.parse(raw) as UserProgressMap;
    } catch (err) {
      console.warn("Lỗi đọc tiến trình người dùng:", err);
      return {};
    }
  },

  /**
   * Lưu hoặc cập nhật tiến trình của một bài học cho user cụ thể
   */
  recordTopicProgress(
    userId: string | undefined,
    topicIdentifier: string,
    update: Partial<UserTopicProgress> & { status: LectureStatus }
  ): UserTopicProgress {
    const progressMap = this.getUserProgress(userId);
    const normalizedKey = topicIdentifier.trim().toLowerCase();

    // Tìm bài học tương ứng trong hệ thống để lấy đúng topicSlug
    const foundTopic = THREE_TIER_LECTURES.find(
      (l) =>
        l.slug.toLowerCase() === normalizedKey ||
        l.title.toLowerCase() === normalizedKey ||
        l.id.toLowerCase() === normalizedKey
    );

    const targetKey = foundTopic ? foundTopic.slug : normalizedKey;
    const existing = progressMap[targetKey];

    const currentScore = update.highestClarityScore ?? null;
    const previousScore = existing?.highestClarityScore ?? null;
    const bestScore =
      currentScore !== null && previousScore !== null
        ? Math.max(currentScore, previousScore)
        : currentScore ?? previousScore;

    const updatedEntry: UserTopicProgress = {
      topicSlug: targetKey,
      status: update.status,
      highestClarityScore: bestScore,
      lastPracticedAt: update.lastPracticedAt || new Date().toISOString(),
      activeSessionId: update.activeSessionId !== undefined ? update.activeSessionId : existing?.activeSessionId,
      timesPracticed: (existing?.timesPracticed || 0) + 1,
    };

    progressMap[targetKey] = updatedEntry;

    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(getStorageKey(userId), JSON.stringify(progressMap));
        // Phát sự kiện toàn cục để UI các trang phản hồi tức thì
        window.dispatchEvent(
          new CustomEvent(PROGRESS_UPDATE_EVENT, {
            detail: { userId, topicSlug: targetKey, progress: updatedEntry },
          })
        );
      } catch (err) {
        console.warn("Lỗi lưu tiến trình người dùng:", err);
      }
    }

    return updatedEntry;
  },

  /**
   * Làm giàu danh sách bài giảng với tiến trình cá nhân của người dùng hiện tại
   */
  enrichLectures(lectures: CatalogTopic[], userId?: string): CatalogTopic[] {
    const progressMap = this.getUserProgress(userId);

    return lectures.map((lec) => {
      const userProg = progressMap[lec.slug] || progressMap[lec.id] || progressMap[lec.title.toLowerCase()];
      if (!userProg) {
        return {
          ...lec,
          status: "NOT_STARTED",
          highestClarityScore: null,
          activeSessionId: null,
        };
      }

      return {
        ...lec,
        status: userProg.status,
        highestClarityScore: userProg.highestClarityScore,
        activeSessionId: userProg.activeSessionId ?? null,
      };
    });
  },

  /**
   * Tính toán lại metrics của Môn học theo tiến trình của user hiện tại
   */
  enrichSubject(subject: AcademicSubject, userId?: string): AcademicSubject {
    const subLectures = THREE_TIER_LECTURES.filter(
      (l) => l.subjectSlug === subject.slug || l.subjectId === subject.id
    );
    const enrichedLectures = this.enrichLectures(subLectures, userId);
    const completedCount = enrichedLectures.filter((l) => l.status === "COMPLETED").length;
    const topicCount = subLectures.length > 0 ? subLectures.length : (subject.topicCount ?? 12);

    return {
      ...subject,
      topicCount,
      completedCount,
    };
  },

  /**
   * Tính toán lại metrics của Nhóm ngành theo tiến trình của user hiện tại
   */
  enrichDomain(domain: DomainCategory, userId?: string): DomainCategory {
    const subjectLinks = THREE_TIER_DOMAIN_SUBJECTS.filter((ds) => ds.domain_id === domain.id);
    const domLectures = THREE_TIER_LECTURES.filter((l) =>
      subjectLinks.some((sl) => sl.subject_id === l.subjectId)
    );
    const enrichedLectures = this.enrichLectures(domLectures, userId);
    const completedLectures = enrichedLectures.filter((l) => l.status === "COMPLETED").length;
    const totalLectures = domLectures.length > 0 ? domLectures.length : (domain.totalLectures ?? 0);
    const completionRate = totalLectures > 0 ? Math.round((completedLectures / totalLectures) * 100) : 0;

    return {
      ...domain,
      totalLectures,
      completedLectures,
      completionRate,
      topicCount: totalLectures,
    };
  },

  /**
   * Reset sạch tiến trình của một user cụ thể
   */
  resetUserProgress(userId?: string): void {
    if (typeof window === "undefined") return;
    try {
      localStorage.removeItem(getStorageKey(userId));
      window.dispatchEvent(
        new CustomEvent(PROGRESS_UPDATE_EVENT, { detail: { userId, reset: true } })
      );
    } catch (err) {
      console.warn("Lỗi reset tiến trình người dùng:", err);
    }
  },

  /**
   * Đăng ký lắng nghe sự kiện thay đổi tiến trình
   */
  subscribe(callback: () => void): () => void {
    if (typeof window === "undefined") return () => {};
    const handler = () => callback();
    window.addEventListener(PROGRESS_UPDATE_EVENT, handler);
    return () => window.removeEventListener(PROGRESS_UPDATE_EVENT, handler);
  },
};

