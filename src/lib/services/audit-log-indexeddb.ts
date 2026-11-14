/**
 * File: src/lib/services/audit-log-indexeddb.ts
 * Mục đích: Tầng lưu trữ bền vững IndexedDB cho Toàn bộ Nhật ký Kiểm toán & AI Telemetry.
 * Chức năng chính:
 *   - Khởi tạo Database "TheodoreAuditDB" với Object Store "audit_logs".
 *   - Lưu trữ không giới hạn dung lượng (vượt qua rào cản 5MB của LocalStorage).
 *   - Hỗ trợ lưu trữ trọn vẹn Prompt dài và Output JSON của LLM.
 *   - Cung cấp các thao tác CRUD: saveLog, saveLogs, getAllLogs, clearLogs, countLogs.
 * Ghi chú/Phụ thuộc: Tự động fallback an toàn nếu trình duyệt không hỗ trợ IndexedDB hoặc ở Private Mode.
 */

import type { AuditLogData } from "./audit-log-service";

const DB_NAME = "TheodoreAuditDB";
const DB_VERSION = 1;
const STORE_NAME = "audit_logs";

class AuditLogIndexedDBStorage {
  private dbPromise: Promise<IDBDatabase | null> | null = null;

  private isSupported(): boolean {
    return typeof window !== "undefined" && typeof window.indexedDB !== "undefined";
  }

  private async getDB(): Promise<IDBDatabase | null> {
    if (!this.isSupported()) return null;
    if (this.dbPromise) return this.dbPromise;

    this.dbPromise = new Promise((resolve) => {
      try {
        const request = window.indexedDB.open(DB_NAME, DB_VERSION);

        request.onupgradeneeded = (event: IDBVersionChangeEvent) => {
          const db = (event.target as IDBOpenDBRequest).result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            const store = db.createObjectStore(STORE_NAME, { keyPath: "id" });
            store.createIndex("createdAt", "createdAt", { unique: false });
            store.createIndex("category", "category", { unique: false });
            store.createIndex("action", "action", { unique: false });
            store.createIndex("userRole", "userRole", { unique: false });
            store.createIndex("status", "status", { unique: false });
          }
        };

        request.onsuccess = () => {
          resolve(request.result);
        };

        request.onerror = (e) => {
          console.warn("[IndexedDB] Không thể khởi tạo IndexedDB:", e);
          resolve(null);
        };
      } catch (err) {
        console.warn("[IndexedDB] Lỗi mở Database:", err);
        resolve(null);
      }
    });

    return this.dbPromise;
  }

  /**
   * Lưu một bản ghi log vào IndexedDB
   */
  async saveLog(log: AuditLogData): Promise<void> {
    const db = await this.getDB();
    if (!db) return;

    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, "readwrite");
        const store = tx.objectStore(STORE_NAME);
        store.put(log);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
  }

  /**
   * Lưu hàng loạt bản ghi log vào IndexedDB
   */
  async saveLogs(logs: AuditLogData[]): Promise<void> {
    const db = await this.getDB();
    if (!db || logs.length === 0) return;

    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, "readwrite");
        const store = tx.objectStore(STORE_NAME);
        for (const log of logs) {
          store.put(log);
        }
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
  }

  /**
   * Lấy danh sách log gần nhất từ IndexedDB (sắp xếp giảm dần theo thời gian)
   */
  async getAllLogs(limit: number = 500): Promise<AuditLogData[]> {
    const db = await this.getDB();
    if (!db) return [];

    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, "readonly");
        const store = tx.objectStore(STORE_NAME);
        const index = store.index("createdAt");
        const request = index.openCursor(null, "prev"); // Lấy từ mới nhất về cũ nhất
        const results: AuditLogData[] = [];

        request.onsuccess = (event: Event) => {
          const cursor = (event.target as IDBRequest<IDBCursorWithValue>).result;
          if (cursor && results.length < limit) {
            results.push(cursor.value);
            cursor.continue();
          } else {
            resolve(results);
          }
        };

        request.onerror = () => {
          resolve([]);
        };
      } catch {
        resolve([]);
      }
    });
  }

  /**
   * Đếm tổng số bản ghi trong IndexedDB
   */
  async countLogs(): Promise<number> {
    const db = await this.getDB();
    if (!db) return 0;

    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, "readonly");
        const store = tx.objectStore(STORE_NAME);
        const req = store.count();
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(0);
      } catch {
        resolve(0);
      }
    });
  }

  /**
   * Xóa sạch toàn bộ dữ liệu trong IndexedDB
   */
  async clearLogs(): Promise<void> {
    const db = await this.getDB();
    if (!db) return;

    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, "readwrite");
        const store = tx.objectStore(STORE_NAME);
        store.clear();
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
  }
}

export const AuditLogIndexedDB = new AuditLogIndexedDBStorage();
export default AuditLogIndexedDB;

