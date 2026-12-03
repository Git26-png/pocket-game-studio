import { useEffect, useState } from "react";
import type { Question } from "./questions";

export type Session = { date: string; mode: "gauntlet" | "study"; score: number; correct: number; total: number };
export type Progress = {
  sessions: Session[];
  subjects: Record<string, { c: number; t: number }>;
  streak: { last: string; count: number; best: number };
  bookmarks: Question[];
};
const KEY = "apexquiz-progress-v1";
const empty = (): Progress => ({ sessions: [], subjects: {}, streak: { last: "", count: 0, best: 0 }, bookmarks: [] });
const listeners = new Set<() => void>();

export function load(): Progress {
  if (typeof window === "undefined") return empty();
  try { return { ...empty(), ...(JSON.parse(localStorage.getItem(KEY) ?? "null") ?? {}) }; } catch { return empty(); }
}
function save(p: Progress) { localStorage.setItem(KEY, JSON.stringify(p)); listeners.forEach((l) => l()); }

export const dayKey = (d = new Date()) => d.toISOString().slice(0, 10);
export function nextStreak(s: Progress["streak"], today: string): Progress["streak"] {
  if (s.last === today) return s;
  const y = new Date(today); y.setUTCDate(y.getUTCDate() - 1);
  const count = s.last === dayKey(y) ? s.count + 1 : 1;
  return { last: today, count, best: Math.max(s.best, count) };
}
export function recordAnswer(subject: string, correct: boolean) {
  const p = load(); const s = p.subjects[subject] ?? { c: 0, t: 0 };
  p.subjects[subject] = { c: s.c + (correct ? 1 : 0), t: s.t + 1 };
  p.streak = nextStreak(p.streak, dayKey()); save(p);
}
export function recordSession(s: Session) { const p = load(); p.sessions = [s, ...p.sessions].slice(0, 50); save(p); }
export function toggleBookmark(q: Question) {
  const p = load();
  p.bookmarks = p.bookmarks.some((b) => b.id === q.id) ? p.bookmarks.filter((b) => b.id !== q.id) : [q, ...p.bookmarks];
  save(p);
}
export function resetProgress() { save(empty()); }

export function useProgress(): Progress {
  const [p, setP] = useState<Progress>(empty);
  useEffect(() => { const f = () => setP(load()); f(); listeners.add(f); return () => { listeners.delete(f); }; }, []);
  return p;
}

/** Gauntlet points: 100 base × combo multiplier (+0.5 per 2-answer streak, capped ×3) + time bonus. */
export function multiplier(combo: number) { return Math.min(3, 1 + Math.floor(combo / 2) * 0.5); }
export function points(combo: number, secondsLeft: number) { return Math.round(100 * multiplier(combo) + secondsLeft * 2); }
