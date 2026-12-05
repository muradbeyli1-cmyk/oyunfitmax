"use client";
import { ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { GameResult, useTimer } from "./kit";

export type Q = {
  prompt?: ReactNode;
  tag?: string;
  options: ReactNode[];
  /** tək cavab (indeks) və ya çoxlu cavab (indekslər) */
  answer: number | number[];
  ordered?: boolean; // ardıcıllıqla daxil etmə
  unique?: boolean; // hər seçim yalnız bir dəfə
  check?: (sel: number[]) => "ok" | "bad" | "more";
  cols?: number;
  cell?: "big" | "grid" | "small";
  study?: { content: ReactNode; ms: number; label?: string };
  neutral?: boolean; // xal hesablanmayan keçid
};

export type QuizProps = {
  level: number;
  onFinish: (r: GameResult) => void;
  make: (level: number, prev: Q[], ctx: Record<string, unknown>) => Q;
  seconds?: number;
  rounds?: number;
  target: number;
  feedbackMs?: number;
  top?: (s: { correct: number; wrong: number; n: number }) => ReactNode;
};

function evalSel(q: Q, sel: number[]): "ok" | "bad" | "more" {
  if (q.check) return q.check(sel);
  if (typeof q.answer === "number") return sel[0] === q.answer ? "ok" : "bad";
  const ans = q.answer;
  if (q.ordered) {
    for (let i = 0; i < sel.length; i++) if (sel[i] !== ans[i]) return "bad";
    return sel.length === ans.length ? "ok" : "more";
  }
  for (const s of sel) if (!ans.includes(s)) return "bad";
  return sel.length === ans.length ? "ok" : "more";
}

export function Quiz({ level, onFinish, make, seconds, rounds, target, feedbackMs = 450, top }: QuizProps) {
  const ctx = useRef<Record<string, unknown>>({});
  const hist = useRef<Q[]>([]);
  const stats = useRef({ correct: 0, wrong: 0, n: 0 });
  const done = useRef(false);
  const started = useRef(false);
  const [view, setView] = useState({ correct: 0, wrong: 0, n: 0 });
  const [q, setQ] = useState<Q | null>(null);
  const [phase, setPhase] = useState<"study" | "ask">("ask");
  const [sel, setSel] = useState<number[]>([]);
  const [fb, setFb] = useState<null | { ok: boolean }>(null);
  const [round, setRound] = useState(0);

  const finish = useCallback(() => {
    if (done.current) return;
    done.current = true;
    onFinish({ correct: stats.current.correct, wrong: stats.current.wrong, target });
  }, [onFinish, target]);

  const nextQ = useCallback(() => {
    if (done.current) return;
    const x = make(level, hist.current, ctx.current);
    hist.current.push(x);
    setQ(x);
    setSel([]);
    setFb(null);
    setRound((r) => r + 1);
    setPhase(x.study ? "study" : "ask");
  }, [make, level]);

  useEffect(() => {
    if (!started.current) {
      started.current = true;
      nextQ();
    }
  }, [nextQ]);

  useEffect(() => {
    if (!q || phase !== "study" || !q.study) return;
    const t = setTimeout(() => setPhase("ask"), q.study.ms);
    return () => clearTimeout(t);
  }, [q, phase]);

  const left = useTimer(seconds ?? 0, finish, !!seconds);

  const resolve = (ok: boolean, nextSel: number[], neutral: boolean) => {
    setSel(nextSel);
    setFb({ ok });
    if (!neutral) {
      if (ok) stats.current.correct++;
      else stats.current.wrong++;
      stats.current.n++;
      setView({ ...stats.current });
    }
    setTimeout(
      () => {
        if (done.current) return;
        if (rounds && stats.current.n >= rounds) {
          finish();
          return;
        }
        nextQ();
      },
      neutral ? 0 : feedbackMs,
    );
  };

  const onPick = (i: number) => {
    if (!q || fb || phase !== "ask" || done.current) return;
    if (q.unique && sel.includes(i)) return;
    const next = [...sel, i];
    const r = evalSel(q, next);
    if (r === "more") setSel(next);
    else resolve(r === "ok", next, !!q.neutral);
  };

  const answerSet = q ? (Array.isArray(q.answer) ? q.answer : [q.answer]) : [];
  const cellBase =
    q?.cell === "grid"
      ? "aspect-square text-xl sm:text-3xl"
      : q?.cell === "small"
        ? "min-h-12 text-xl px-2"
        : "min-h-16 text-2xl sm:text-3xl px-3";

  return (
    <div className="mx-auto w-full max-w-2xl select-none">
      <div className="mb-3 flex items-center justify-between rounded-2xl bg-white px-4 py-2 text-sm font-bold shadow-sm">
        <span className="text-slate-600">
          {seconds ? `⏱ ${left} san` : rounds ? `Tapşırıq ${Math.min(view.n + 1, rounds)}/${rounds}` : ""}
        </span>
        <span className="flex gap-3">
          <span className="text-emerald-600">✔ {view.correct}</span>
          <span className="text-rose-500">✖ {view.wrong}</span>
        </span>
      </div>
      {seconds ? (
        <div className="mb-3 h-2 overflow-hidden rounded-full bg-slate-200">
          <div className="h-full rounded-full bg-indigo-500 transition-all duration-200" style={{ width: `${(left / seconds) * 100}%` }} />
        </div>
      ) : null}
      {top?.(view)}

      {q && phase === "study" && q.study ? (
        <div className="rounded-3xl bg-white p-5 text-center shadow-md">
          <div className="mb-3 text-lg font-extrabold text-indigo-600">{q.study.label ?? "👀 Diqqətlə bax və yadda saxla!"}</div>
          <div key={round} className="flex min-h-40 items-center justify-center">
            {q.study.content}
          </div>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-200">
            <div key={round} className="study-bar h-full rounded-full bg-amber-400" style={{ animationDuration: `${q.study.ms}ms` }} />
          </div>
        </div>
      ) : q ? (
        <div className="rounded-3xl bg-white p-4 shadow-md">
          {q.tag ? <div className="mb-2 text-center text-sm font-bold text-slate-500">{q.tag}</div> : null}
          {q.prompt ? <div className="mb-4 flex min-h-20 items-center justify-center text-center text-2xl font-extrabold text-slate-800">{q.prompt}</div> : null}
          <div
            className={`mx-auto grid gap-2 ${q.cell === "grid" ? "max-w-md" : ""}`}
            style={{ gridTemplateColumns: `repeat(${q.cols ?? Math.min(q.options.length, 4)}, minmax(0, 1fr))` }}
          >
            {q.options.map((o, i) => {
              const picked = sel.includes(i);
              let cls = "border-slate-200 bg-slate-50 hover:border-indigo-300 hover:bg-indigo-50 active:scale-95";
              if (fb) {
                if (picked) cls = fb.ok ? "border-emerald-500 bg-emerald-100" : "border-rose-500 bg-rose-100";
                else if (!fb.ok && !q.check && !q.ordered && answerSet.includes(i)) cls = "border-emerald-500 bg-emerald-50";
              } else if (picked) cls = "border-indigo-500 bg-indigo-100";
              return (
                <button
                  key={i}
                  onClick={() => onPick(i)}
                  className={`flex items-center justify-center rounded-2xl border-2 font-bold leading-none text-slate-800 transition ${cellBase} ${cls}`}
                >
                  {o}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}

/** Quiz əsaslı oyun komponenti yaradan köməkçi */
export function defQuiz(cfg: (level: number) => Omit<QuizProps, "level" | "onFinish">) {
  const QuizGame = function QuizGame({ level, onFinish }: { level: number; onFinish: (r: GameResult) => void }) {
    const [c] = useState(() => cfg(level));
    return <Quiz level={level} onFinish={onFinish} {...c} />;
  };
  QuizGame.cfg = cfg;
  return QuizGame;
}
