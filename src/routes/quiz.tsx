import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { QuizPlayer } from "@/components/QuizPlayer";
import { QUESTIONS, SUBJECTS, SUBJECT_EMOJI, pick, type Question } from "@/lib/questions";
import { LEVEL_QUESTIONS, type Difficulty } from "@/lib/level-questions";
import { extractTerms, generateQuiz } from "@/lib/generator";
import { cn } from "@/lib/utils";

const TABS = ["gauntlet", "study", "notes"] as const;
type Tab = (typeof TABS)[number];
const LEVELS: Difficulty[] = ["Easy", "Medium", "Professor"];

export const Route = createFileRoute("/quiz")({
  validateSearch: (s: Record<string, unknown>): { tab?: Tab } => (TABS as readonly unknown[]).includes(s["tab"]) ? { tab: s["tab"] as Tab } : {},
  head: () => ({ meta: [
    { title: "Quiz — ApexQuiz" }, { name: "description", content: "Exam Gauntlet, Deep Study Mode and the Notes-to-Quiz generator." },
    { property: "og:title", content: "Quiz — ApexQuiz" }, { property: "og:description", content: "Exam Gauntlet, Deep Study Mode and the Notes-to-Quiz generator." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: QuizPage,
});

const SAMPLE = "Photosynthesis takes place in the chloroplasts of plant cells. Chlorophyll absorbs light energy, mainly red and blue wavelengths. In the light-dependent reactions, water is split and oxygen is released as a by-product. The Calvin cycle uses carbon dioxide and ATP to build glucose in the stroma. Respiration later breaks glucose down in the mitochondria to release energy.";

function QuizPage() {
  const { tab = "gauntlet" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [subject, setSubject] = useState<string>("All");
  const [difficulty, setDifficulty] = useState<Difficulty>("Easy");
  const [sudden, setSudden] = useState(false);
  const [notes, setNotes] = useState("");
  const [err, setErr] = useState("");
  const [run, setRun] = useState<{ qs: Question[]; mode: "gauntlet" | "study"; sudden: boolean } | null>(null);

  if (run) return <QuizPlayer key={run.qs[0]?.id} questions={run.qs} mode={run.mode} suddenDeath={run.sudden} onExit={() => setRun(null)} />;

  const levelPool: Question[] = difficulty === "Easy" ? QUESTIONS : LEVEL_QUESTIONS.filter((q) => q.difficulty === difficulty);
  const pool = subject === "All" ? levelPool : levelPool.filter((q) => q.subject === subject);
  const terms = notes.length > 40 ? extractTerms(notes, 8) : [];

  return (
    <div className="space-y-5">
      <h1 className="text-3xl font-extrabold">Choose your <span className="text-neon">challenge</span></h1>
      <div className="grid grid-cols-3 gap-1 rounded-2xl bg-muted p-1">
        {TABS.map((t) => (
          <button key={t} onClick={() => navigate({ search: { tab: t }, replace: true })} className={cn("h-11 rounded-xl text-sm font-semibold capitalize transition-all", tab === t ? "bg-card text-primary shadow-glow" : "text-muted-foreground")}>
            {t === "notes" ? "Notes → Quiz" : t === "study" ? "Deep Study" : "Gauntlet"}
          </button>
        ))}
      </div>

      {tab !== "notes" ? (
        <div key={tab} className="animate-card space-y-4">
          <p className="text-muted-foreground">{tab === "gauntlet" ? "⚡ Up to 10 questions, 45 seconds each. Chain correct answers to grow your multiplier up to ×3." : "📖 No timer. Read the deep-dive after every answer and bookmark the tough ones."}</p>
          <div>
            <p className="mb-2 text-sm font-semibold">Subject</p>
            <div className="flex flex-wrap gap-2">
              {["All", ...SUBJECTS].map((s) => (
                <button key={s} onClick={() => setSubject(s)} className={cn("min-h-11 rounded-full border px-4 text-sm font-medium", subject === s ? "border-primary bg-primary/15 text-primary" : "border-border bg-card")}>
                  {s === "All" ? "🌐 All" : `${SUBJECT_EMOJI[s as keyof typeof SUBJECT_EMOJI]} ${s}`}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-2 text-sm font-semibold">Difficulty</p>
            <div className="grid grid-cols-3 gap-2">
              {LEVELS.map((level) => (
                <button key={level} onClick={() => setDifficulty(level)} aria-pressed={difficulty === level} className={cn("min-h-12 rounded-xl border px-3 text-sm font-bold transition-all", difficulty === level ? "border-primary bg-primary/15 text-primary" : "border-border bg-card text-muted-foreground")}>
                  {level === "Professor" ? "🎓 " : level === "Medium" ? "⚡ " : "🌱 "}{level}
                </button>
              ))}
            </div>
            <p className="mt-2 text-xs text-muted-foreground">{pool.length} questions available for this selection.</p>
          </div>
          {tab === "gauntlet" && (
            <label className="flex min-h-14 items-center justify-between gap-3 rounded-2xl border border-border bg-card px-4">
              <span><span className="font-semibold">💀 Sudden Death</span><span className="block text-xs text-muted-foreground">3 strikes and you're out</span></span>
              <input type="checkbox" checked={sudden} onChange={(e) => setSudden(e.target.checked)} className="size-6 accent-[var(--secondary)]" />
            </label>
          )}
          <button disabled={pool.length === 0} onClick={() => setRun({ qs: pick(pool, Math.min(10, pool.length)), mode: tab, sudden: tab === "gauntlet" && sudden })} className="h-16 w-full rounded-2xl bg-neon text-xl font-extrabold text-primary-foreground shadow-glow active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50">
            {tab === "gauntlet" ? "Start Gauntlet ⚡" : "Start Studying 📖"}
          </button>
        </div>
      ) : (
        <div className="animate-card space-y-4">
          <p className="text-muted-foreground">📝 Paste long study notes. ApexQuiz pulls out the key terms and builds fill-in-the-blank and analytical questions.</p>
          <textarea value={notes} onChange={(e) => { setNotes(e.target.value); setErr(""); }} rows={9} placeholder="Paste your notes here…" className="w-full rounded-2xl border border-input bg-card p-4 text-base outline-hidden focus:border-primary" />
          <button onClick={() => setNotes(SAMPLE)} className="text-sm font-semibold text-primary underline-offset-4 hover:underline">Try sample notes</button>
          {terms.length > 0 && <div className="flex flex-wrap gap-2">{terms.map((t) => <span key={t} className="rounded-full bg-secondary/20 px-3 py-1 text-xs font-semibold text-secondary">{t}</span>)}</div>}
          {err && <p className="text-sm text-destructive">{err}</p>}
          <button onClick={() => { const qs = generateQuiz(notes); if (qs.length < 2) setErr("Add more detail — at least 3 full sentences with key terms."); else setRun({ qs, mode: "study", sudden: false }); }} className="h-16 w-full rounded-2xl bg-neon text-xl font-extrabold text-primary-foreground shadow-glow active:scale-[0.98]">
            Generate Quiz ✨
          </button>
        </div>
      )}
    </div>
  );
}
