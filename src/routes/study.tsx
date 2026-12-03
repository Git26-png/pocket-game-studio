import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Trash2 } from "lucide-react";
import { QuizPlayer } from "@/components/QuizPlayer";
import { shuffleQuestion, SUBJECT_EMOJI, type Question } from "@/lib/questions";
import { toggleBookmark, useProgress } from "@/lib/progress";

export const Route = createFileRoute("/study")({
  head: () => ({ meta: [
    { title: "Study Bank — ApexQuiz" }, { name: "description", content: "Your bookmarked hard questions to review later." },
    { property: "og:title", content: "Study Bank — ApexQuiz" }, { property: "og:description", content: "Your bookmarked hard questions to review later." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Study,
});

function Study() {
  const { bookmarks } = useProgress();
  const [open, setOpen] = useState<string | null>(null);
  const [run, setRun] = useState<Question[] | null>(null);
  if (run) return <QuizPlayer questions={run} mode="study" onExit={() => setRun(null)} />;
  return (
    <div className="space-y-5">
      <h1 className="text-3xl font-extrabold">Study <span className="text-neon">Bank</span></h1>
      {bookmarks.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-border p-8 text-center">
          <p className="text-4xl">🔖</p>
          <p className="mt-2 font-semibold">Nothing saved yet</p>
          <p className="text-sm text-muted-foreground">Tap the bookmark on any question to add it to Review Later.</p>
          <Link to="/quiz" search={{ tab: "study" }} className="mt-4 inline-flex h-12 items-center rounded-2xl bg-neon px-6 font-bold text-primary-foreground">Start Deep Study</Link>
        </div>
      ) : (
        <>
          <button onClick={() => setRun(bookmarks.map((q) => shuffleQuestion(q)))} className="h-14 w-full rounded-2xl bg-neon text-lg font-bold text-primary-foreground shadow-glow active:scale-[0.98]">Review all {bookmarks.length} 🔁</button>
          <ul className="space-y-3">
            {bookmarks.map((q) => (
              <li key={q.id} className="animate-card rounded-2xl border border-border bg-card p-4">
                <button onClick={() => setOpen(open === q.id ? null : q.id)} className="w-full text-left">
                  <p className="text-xs font-semibold text-primary">{SUBJECT_EMOJI[q.subject]} {q.subject}</p>
                  <p className="mt-1 font-medium">{q.q}</p>
                </button>
                {open === q.id && (
                  <div className="mt-3 space-y-2 text-sm">
                    <p className="font-semibold text-success">✅ {q.choices[q.answer]}</p>
                    <p className="leading-relaxed text-muted-foreground">{q.explain}</p>
                  </div>
                )}
                <button onClick={() => toggleBookmark(q)} className="mt-3 flex min-h-11 items-center gap-2 text-sm text-destructive"><Trash2 className="size-4" />Remove</button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
