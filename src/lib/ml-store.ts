import { allLessons } from "@/data/ml/modules";
import type { Status } from "@/types";

export const ML_KEYS = { progress: "ml-roadmap-progress-v1", last: "ml-roadmap-last-lesson", notes: "ml-roadmap-notes-v1" } as const;

export interface MlState {
  lessons: Record<string, Exclude<Status, "not-started">>;
  items: Record<string, Exclude<Status, "not-started">>;
  activity: { id: string; status: Status; at: number }[];
  last: string | null;
  notes: Record<string, string>;
}

const empty: MlState = { lessons: {}, items: {}, activity: [], last: null, notes: {} };
const listeners = new Set<() => void>();
let cache: MlState | null = null;

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);

function parse(key: string): unknown {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "null");
  } catch {
    return null;
  }
}

function read(): MlState {
  const progress = parse(ML_KEYS.progress);
  const notes = parse(ML_KEYS.notes);
  const last = parse(ML_KEYS.last);
  const data = isRecord(progress) ? progress : {};
  return {
    lessons: isRecord(data.lessons) ? (data.lessons as MlState["lessons"]) : {},
    items: isRecord(data.items) ? (data.items as MlState["items"]) : {},
    activity: Array.isArray(data.activity) ? (data.activity as MlState["activity"]) : [],
    last: typeof last === "string" ? last : null,
    notes: isRecord(notes) ? (notes as MlState["notes"]) : {},
  };
}

function write(next: MlState) {
  cache = next;
  try {
    localStorage.setItem(ML_KEYS.progress, JSON.stringify({ lessons: next.lessons, items: next.items, activity: next.activity }));
    localStorage.setItem(ML_KEYS.notes, JSON.stringify(next.notes));
    localStorage.setItem(ML_KEYS.last, JSON.stringify(next.last));
  } catch {}
  listeners.forEach((listener) => listener());
}

function withStatus<T extends Record<string, Exclude<Status, "not-started">>>(record: T, id: string, status: Status) {
  const copy: Record<string, Exclude<Status, "not-started">> = { ...record };
  if (status === "not-started") delete copy[id];
  else copy[id] = status;
  return copy;
}

export const mlStore = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    const sync = (event: StorageEvent) => {
      if (event.key === null || Object.values<string>(ML_KEYS).includes(event.key)) {
        cache = null;
        listener();
      }
    };
    window.addEventListener("storage", sync);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", sync);
    };
  },
  get: () => (cache ??= read()),
  server: () => empty,
  setLesson(id: string, status: Status) {
    const state = mlStore.get();
    if ((state.lessons[id] ?? "not-started") === status) return;
    write({ ...state, lessons: withStatus(state.lessons, id, status), activity: [{ id, status, at: Date.now() }, ...state.activity].slice(0, 200) });
  },
  setItem(id: string, status: Status) {
    const state = mlStore.get();
    write({ ...state, items: withStatus(state.items, id, status) });
  },
  visit(id: string) {
    const state = mlStore.get();
    if (state.last !== id) write({ ...state, last: id });
  },
  setNote(id: string, text: string) {
    const state = mlStore.get();
    const notes = { ...state.notes };
    if (text) notes[id] = text;
    else delete notes[id];
    write({ ...state, notes });
  },
  reset() {
    const state = mlStore.get();
    write({ ...empty, notes: state.notes });
  },
};

export function mlStats(state: MlState, ids: string[] = allLessons.map((l) => l.id)) {
  const total = ids.length;
  const done = ids.filter((id) => state.lessons[id] === "completed").length;
  const active = ids.filter((id) => state.lessons[id] === "in-progress").length;
  return { total, done, active, percent: Math.round((done / total) * 100) };
}

export function resumeLesson(state: MlState) {
  const last = allLessons.find((l) => l.id === state.last);
  if (last && state.lessons[last.id] !== "completed") return last;
  const after = last ? allLessons.slice(allLessons.indexOf(last) + 1) : [];
  return after.find((l) => state.lessons[l.id] !== "completed") ?? allLessons.find((l) => state.lessons[l.id] !== "completed") ?? null;
}

export const lessonHref = (lesson: { module: number; id: string }) => `/machine-learning/module-${lesson.module}/#${lesson.id}`;
