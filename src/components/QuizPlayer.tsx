import { useEffect, useRef, useState } from "react";
import { Bookmark, BookmarkCheck, Flame, Heart, Timer, X } from "lucide-react";
import { SUBJECT_EMOJI, type Question } from "@/lib/questions";
import { multiplier, points, recordAnswer, recordSession, toggleBookmark, useProgress, dayKey } from "@/lib/progress";
import { cn } from "@/lib/utils";

const TIME = 45;
type Props = { questions: Question[]; mode: "gauntlet" | "study"; suddenDeath?: boolean; onExit: () => void };

export function QuizPlayer({ questions, mode, suddenDeath = false, onExit }: Props) {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [combo, setCombo] = useState(0);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [strikes, setStrikes] = useState(0);
  const [left, setLeft] = useState(TIME);
  const [done, setDone] = useState(false);
  const [gain, setGain] = useState(0);
  const saved = useRef(false);
  const { bookmarks } = useProgress();
  const q = questions[i];
  const timed = mode === "gauntlet";

  useEffect(() => {
    if (!timed || picked !== null || done) return;
    if (left <= 0) { answer(-1); return; }
    const t = setTimeout(() => setLeft((l) => l - 1), 1000);
    return () => clearTimeout(t);
  });

  useEffect(() => {
    if (done && !saved.current) { saved.current = true; recordSession({ date: dayKey(), mode, score, correct, total: i + 1 }); }
  }, [done]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!q) return null;
  const isBook = bookmarks.some((b) => b.id === q.id);

  function answer(idx: number) {
    if (!q || picked !== null) return;
    setPicked(idx);
    const ok = idx === q.answer;
    recordAnswer(q.subject, ok);
    if (ok) {
      const g = timed ? points(combo, left) : 100;
      setGain(g); setScore((s) => s + g); setCombo((c) => c + 1); setCorrect((c) => c + 1);
    } else {
      setGain(0); setCombo(0); setStrikes((s) => s + 1);
    }
  }
  const out = suddenDeath && strikes >= 3;
  function next() {
    if (out || i + 1 >= questions.length) { setDone(true); return; }
    setI(i + 1); setPicked(null); setLeft(TIME);
  }

  if (done) {
    const total = i + 1;
    return (
      <div className="animate-card space-y-5 rounded-3xl border border-border bg-card p-6 text-center">
        <div className="text-5xl">{correct / total >= 0.7 ? "🏆" : correct / total >= 0.4 ? "💪" : "🧠"}</div>
        <h2 className="text-2xl font-extrabold">{out ? "Struck out!" : "Session complete"}</h2>
        <p className="font-mono text-5xl font-bold text-neon">{score}</p>
        <p className="text-muted-foreground">{correct} / {total} correct · {Math.round((correct / total) * 100)}% accuracy</p>
        <button onClick={onExit} className="h-14 w-full rounded-2xl bg-neon text-lg font-bold text-primary-foreground shadow-glow active:scale-[0.98]">Back to modes</button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <button onClick={onExit} aria-label="Quit" className="grid size-11 place-items-center rounded-full bg-muted"><X className="size-5" /></button>
        <span className="font-mono text-sm text-muted-foreground">{i + 1} / {questions.length}</span>
        {timed ? (
          <div className="flex items-center gap-3 font-mono text-sm">
            <span className="flex items-center gap-1 text-accent"><Flame className="size-4" />×{multiplier(combo)}</span>
            {suddenDeath && <span className="flex items-center gap-0.5 text-secondary">{[0, 1, 2].map((k) => <Heart key={k} className={cn("size-4", k < 3 - strikes ? "fill-current" : "opacity-30")} />)}</span>}
          </div>
        ) : <span className="font-mono text-sm text-primary">{score} pts</span>}
      </div>

      {timed && (
        <div className="space-y-1">
          <div className="h-2 overflow-hidden rounded-full bg-muted">
            <div className={cn("h-full rounded-full transition-all duration-1000 ease-linear", left <= 10 ? "bg-destructive" : "bg-neon")} style={{ width: `${(left / TIME) * 100}%` }} />
          </div>
          <div className={cn("flex items-center justify-end gap-1 font-mono text-xs", left <= 10 ? "text-destructive" : "text-muted-foreground")}><Timer className="size-3" />{left}s</div>
        </div>
      )}

      <div key={q.id + i} className="animate-card space-y-4 rounded-3xl border border-border bg-card p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">{SUBJECT_EMOJI[q.subject]} {q.subject}</span>
          <button onClick={() => toggleBookmark(q)} aria-label={isBook ? "Remove from Review Later" : "Save to Review Later"} className={cn("grid size-11 shrink-0 place-items-center rounded-full", isBook ? "bg-secondary text-secondary-foreground shadow-glow-pink" : "bg-muted")}>
            {isBook ? <BookmarkCheck className="size-5" /> : <Bookmark className="size-5" />}
          </button>
        </div>
        <p className="text-lg font-semibold leading-snug">{q.q}</p>
        <div className="space-y-3">
          {q.choices.map((c, k) => {
            const state = picked === null ? "idle" : k === q.answer ? "right" : k === picked ? "wrong" : "dim";
            return (
              <button key={k} disabled={picked !== null} onClick={() => answer(k)}
                className={cn("flex min-h-14 w-full items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left font-medium transition-all active:scale-[0.98]",
                  state === "idle" && "border-border bg-muted hover:border-primary",
                  state === "right" && "border-success bg-success/15 text-success",
                  state === "wrong" && "border-destructive bg-destructive/15 text-destructive",
                  state === "dim" && "border-border opacity-50")}>
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-background font-mono text-sm">{"ABCD"[k]}</span>
                <span className="min-w-0">{c}</span>
              </button>
            );
          })}
        </div>
      </div>

      {picked !== null && (
        <div className="animate-card space-y-3 rounded-3xl border border-primary/30 bg-card p-5">
          <p className="font-bold">{picked === q.answer ? `✅ Correct! +${gain}` : picked === -1 ? "⏰ Time's up!" : "❌ Not quite"}</p>
          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-accent">Deep-Dive Explanation</p>
            <p className="text-sm leading-relaxed text-muted-foreground">{q.explain}</p>
          </div>
          <button onClick={next} className="h-14 w-full rounded-2xl bg-neon text-lg font-bold text-primary-foreground shadow-glow active:scale-[0.98]">
            {out ? "See results" : i + 1 >= questions.length ? "Finish" : "Next question →"}
          </button>
        </div>
      )}
    </div>
  );
}
