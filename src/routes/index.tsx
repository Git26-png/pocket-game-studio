import { createFileRoute, Link } from "@tanstack/react-router";
import { Flame, Target, Trophy, Zap, BookOpen, Sparkles } from "lucide-react";
import { useProgress } from "@/lib/progress";
import { QUESTIONS, SUBJECTS, SUBJECT_EMOJI } from "@/lib/questions";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "ApexQuiz — Hard quizzes for serious students" },
    { name: "description", content: "Train on tough multi-step questions in maths, science, CS & AI and history." },
    { property: "og:title", content: "ApexQuiz — Hard quizzes for serious students" },
    { property: "og:description", content: "Train on tough multi-step questions in maths, science, CS & AI and history." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Home,
});

function Home() {
  const p = useProgress();
  const best = p.sessions.reduce((m, s) => Math.max(m, s.score), 0);
  const tot = Object.values(p.subjects).reduce((a, s) => ({ c: a.c + s.c, t: a.t + s.t }), { c: 0, t: 0 });
  return (
    <div className="space-y-6">
      <header className="animate-card">
        <p className="text-sm text-muted-foreground">Welcome back, scholar 👋</p>
        <h1 className="text-4xl font-extrabold tracking-tight"><span className="text-neon">Apex</span>Quiz</h1>
        <p className="mt-1 text-muted-foreground">{QUESTIONS.length} hard questions. No easy trivia.</p>
      </header>
      <div className="grid grid-cols-3 gap-3">
        {[{ Icon: Flame, v: p.streak.count, l: "day streak", c: "text-accent" }, { Icon: Trophy, v: best, l: "best score", c: "text-secondary" }, { Icon: Target, v: tot.t ? `${Math.round((tot.c / tot.t) * 100)}%` : "—", l: "accuracy", c: "text-primary" }].map(({ Icon, v, l, c }, k) => (
          <div key={l} className="animate-card rounded-2xl border border-border bg-card p-3 text-center" style={{ animationDelay: `${k * 60}ms` }}>
            <Icon className={`mx-auto size-5 ${c}`} />
            <p className="mt-1 font-mono text-xl font-bold">{v}</p>
            <p className="text-[11px] text-muted-foreground">{l}</p>
          </div>
        ))}
      </div>
      <div className="space-y-3">
        <Link to="/quiz" search={{ tab: "gauntlet" }} className="animate-card flex items-center gap-4 rounded-3xl bg-neon p-5 text-primary-foreground shadow-glow active:scale-[0.98]">
          <Zap className="size-9 shrink-0" />
          <div><p className="text-lg font-extrabold">Exam Gauntlet</p><p className="text-sm opacity-80">10 questions · 45s each · combo multipliers</p></div>
        </Link>
        <Link to="/quiz" search={{ tab: "study" }} className="animate-card flex items-center gap-4 rounded-3xl border border-border bg-card p-5 active:scale-[0.98]" style={{ animationDelay: "80ms" }}>
          <BookOpen className="size-9 shrink-0 text-primary" />
          <div><p className="text-lg font-bold">Deep Study Mode</p><p className="text-sm text-muted-foreground">Untimed · full explanations · bookmark</p></div>
        </Link>
        <Link to="/quiz" search={{ tab: "notes" }} className="animate-card flex items-center gap-4 rounded-3xl border border-border bg-card p-5 active:scale-[0.98]" style={{ animationDelay: "160ms" }}>
          <Sparkles className="size-9 shrink-0 text-secondary" />
          <div><p className="text-lg font-bold">Notes → Quiz</p><p className="text-sm text-muted-foreground">Paste notes, get hard questions</p></div>
        </Link>
      </div>
      <section>
        <h2 className="mb-3 font-bold">Subjects</h2>
        <div className="grid grid-cols-2 gap-3">
          {SUBJECTS.map((s) => {
            const st = p.subjects[s];
            return (
              <div key={s} className="rounded-2xl border border-border bg-card p-4">
                <p className="text-2xl">{SUBJECT_EMOJI[s]}</p>
                <p className="mt-1 text-sm font-semibold leading-tight">{s}</p>
                <p className="mt-1 font-mono text-xs text-muted-foreground">{st ? `${Math.round((st.c / st.t) * 100)}% mastery` : "Not started"}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
