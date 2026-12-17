/**
 * Unpublished CMS edits kept in this browser's IndexedDB, which holds far more than localStorage
 * (a long post with images can be several megabytes).
 */
export type Draft = { value: unknown; savedAt: string };

const DB_NAME = "manifest-cms";
const STORE = "drafts";
const LEGACY_PREFIX = "manifest-cms-draft:";

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function run<T>(mode: IDBTransactionMode, op: (store: IDBObjectStore) => IDBRequest): Promise<T> {
  const db = await openDb();
  try {
    return await new Promise<T>((resolve, reject) => {
      const req = op(db.transaction(STORE, mode).objectStore(STORE));
      req.onsuccess = () => resolve(req.result as T);
      req.onerror = () => reject(req.error);
    });
  } finally {
    db.close();
  }
}

export async function readDraft(sectionPath: string): Promise<Draft | null> {
  try {
    const draft = await run<Draft | undefined>("readonly", (s) => s.get(sectionPath));
    if (draft) return draft;
  } catch {
    // IndexedDB unavailable: fall through to the older localStorage copy
  }
  try {
    const raw = window.localStorage.getItem(LEGACY_PREFIX + sectionPath);
    return raw ? (JSON.parse(raw) as Draft) : null;
  } catch {
    return null;
  }
}

export async function saveDraft(sectionPath: string, value: unknown): Promise<boolean> {
  try {
    await run("readwrite", (s) => s.put({ value, savedAt: new Date().toISOString() }, sectionPath));
    window.localStorage.removeItem(LEGACY_PREFIX + sectionPath);
    return true;
  } catch {
    return false;
  }
}

export async function clearDraft(sectionPath: string) {
  try {
    await run("readwrite", (s) => s.delete(sectionPath));
  } catch {
    // nothing stored
  }
  try {
    window.localStorage.removeItem(LEGACY_PREFIX + sectionPath);
  } catch {
    // storage blocked
  }
}
