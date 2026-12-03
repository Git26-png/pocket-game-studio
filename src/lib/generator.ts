import type { Question } from "./questions";

const STOP = new Set("about above after again against because before being below between could does doing during each from further having here into itself just more most other once only over same should some such than that their them then there these they this those through under until very were what when where which while whom with would your also many much will been have make made like used uses using within without upon among known called".split(" "));

export function extractTerms(text: string, max = 12): string[] {
  const freq = new Map<string, { n: number; display: string }>();
  for (const m of text.matchAll(/\b[A-Za-z][A-Za-z-]{4,}\b/g)) {
    const w = m[0]; const k = w.toLowerCase();
    if (STOP.has(k)) continue;
    const e = freq.get(k) ?? { n: 0, display: w };
    e.n += /^[A-Z]/.test(w) && m.index ? 2 : 1; e.n += w.length > 8 ? 0.5 : 0;
    freq.set(k, e);
  }
  return [...freq.values()].sort((a, b) => b.n - a.n).slice(0, max).map((e) => e.display);
}

const sentencesOf = (t: string) => t.replace(/\s+/g, " ").split(/(?<=[.!?])\s+/).map((s) => s.trim()).filter((s) => s.split(" ").length >= 6);
const shuffle = <T,>(a: T[]) => [...a].sort(() => Math.random() - 0.5);
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export function generateQuiz(text: string): Question[] {
  const terms = extractTerms(text); const sents = sentencesOf(text);
  if (terms.length < 4 || sents.length < 2) return [];
  const out: Question[] = []; const used = new Set<string>();
  for (const s of sents) {
    const term = terms.find((t) => !used.has(t) && new RegExp(`\\b${esc(t)}\\b`, "i").test(s));
    if (!term) continue; used.add(term);
    const wrong = shuffle(terms.filter((t) => t.toLowerCase() !== term.toLowerCase())).slice(0, 3);
    const choices = shuffle([term, ...wrong]);
    out.push({ id: `g${Date.now()}-${out.length}`, subject: "Custom", q: `Fill in the blank: "${s.replace(new RegExp(`\\b${esc(term)}\\b`, "gi"), "_____")}"`, choices, answer: choices.indexOf(term),
      explain: `The original note reads: "${s}" The missing key term is "${term}". The other options (${wrong.join(", ")}) are also key terms from your notes, so check which one actually fits the logic of this sentence, not just the topic.` });
  }
  // Analytical: pick the true statement vs. term-swapped distortions
  for (const s of shuffle(sents).slice(0, 4)) {
    const inS = terms.filter((t) => new RegExp(`\\b${esc(t)}\\b`, "i").test(s));
    const t0 = inS[0]; if (!t0) continue;
    const fakes = shuffle(terms.filter((t) => !inS.includes(t))).slice(0, 3).map((f) => s.replace(new RegExp(`\\b${esc(t0)}\\b`, "i"), f));
    if (fakes.length < 3) continue;
    const choices = shuffle([s, ...fakes]);
    out.push({ id: `a${Date.now()}-${out.length}`, subject: "Custom", q: "Analyse: which statement is fully supported by your notes?", choices, answer: choices.indexOf(s),
      explain: `Only "${s}" appears in your notes as written. The distractors swap "${t0}" for another key term, which keeps them sounding plausible while changing the meaning. Spotting a subtle term swap is exactly the skill hard exams test.` });
  }
  return shuffle(out).slice(0, 12);
}
