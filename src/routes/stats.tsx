import { createFileRoute } from "@tanstack/react-router";
import { resetProgress, useProgress } from "@/lib/progress";
import { SUBJECTS, SUBJECT_EMOJI } from "@/lib/questions";

export const Route = createFileRoute("/stats")({
  head: () => ({ meta: [
    { title: "Stats — ApexQuiz" }, { name: "description", content: "Scores, subject mastery and your daily study streak." },
    { property: "og:title", content: "Stats — ApexQuiz" }, { property: "og:description", content: "Scores, subject mastery and your daily study streak." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Stats,
});

function Stats() {
  const p = useProgress();
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-extrabold">Mastery <span className="text-neon">Dashboard</span></h1>
      <div className="grid grid-cols-3 gap-3 text-center">
        {[["🔥", p.streak.count, "streak"], ["⭐", p.streak.best, "best streak"], ["🔖", p.bookmarks.length, "saved"]].map(([e, v, l]) => (
          <div key={l as string} className="rounded-2xl border border-border bg-card p-3"><p>{e}</p><p className="font-mono text-2xl font-bold">{v}</p><p className="text-[11px] text-muted-foreground">{l}</p></div>
        ))}
      </div>
      <section className="space-y-3 rounded-3xl border border-border bg-card p-5">
        <h2 className="font-bold">Subject accuracy</h2>
        {[...SUBJECTS, "Custom" as const].map((s) => {
          const st = p.subjects[s]; const pct = st ? Math.round((st.c / st.t) * 100) : 0;
          return (
            <div key={s}>
              <div className="flex justify-between gap-2 text-sm"><span className="min-w-0 truncate">{SUBJECT_EMOJI[s]} {s === "Custom" ? "My Notes" : s}</span><span className="shrink-0 font-mono text-muted-foreground">{st ? `${pct}% · ${st.c}/${st.t}` : "—"}</span></div>
              <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-neon transition-all duration-700" style={{ width: `${pct}%` }} /></div>
            </div>
          );
        })}
      </section>
      <section className="space-y-2">
        <h2 className="font-bold">Recent sessions</h2>
        {p.sessions.length === 0 ? <p className="text-sm text-muted-foreground">No sessions yet — go crush a Gauntlet ⚡</p> :
          p.sessions.slice(0, 15).map((s, k) => (
            <div key={k} className="flex items-center justify-between rounded-2xl border border-border bg-card px-4 py-3">
              <div><p className="font-semibold">{s.mode === "gauntlet" ? "⚡ Gauntlet" : "📖 Deep Study"}</p><p className="text-xs text-muted-foreground">{s.date} · {s.correct}/{s.total} correct</p></div>
              <p className="font-mono text-xl font-bold text-primary">{s.score}</p>
            </div>
          ))}
      </section>
      <button onClick={() => { if (confirm("Reset all progress?")) resetProgress(); }} className="h-12 w-full rounded-2xl border border-destructive/50 text-sm font-semibold text-destructive">Reset progress</button>
    </div>
  );
}
