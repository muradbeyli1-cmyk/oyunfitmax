"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { GAME_COMPONENTS } from "./games";
import type { GameResult } from "./games/kit";
import { SKILLS, type Skill } from "@/lib/games";

type Props = {
  gameKey: string;
  name: string;
  icon: string;
  skill: Skill;
  abilities: string[];
  desc: string;
  how: string;
  level: number;
  plays: number;
  bestScore: number;
  peerAvg: number;
  planDate: string | null;
  nextHref: string | null;
  nextLabel: string;
};
type Res = {
  score: number;
  points: number;
  stars: number;
  level: number;
  newLevel: number;
  coinsGain: number;
  peerAvg: number;
  bestScore: number;
  correct: number;
  wrong: number;
  duration: number;
};

export default function GameRunner(p: Props) {
  const router = useRouter();
  const [stage, setStage] = useState<"intro" | "play" | "saving" | "result" | "error">("intro");
  const [level, setLevel] = useState(p.level);
  const [runId, setRunId] = useState(0);
  const [res, setRes] = useState<Res | null>(null);
  const [err, setErr] = useState("");
  const startedAt = useRef(0);
  const Game = GAME_COMPONENTS[p.gameKey];
  const sk = SKILLS[p.skill];

  const handle = async (r: GameResult) => {
    const duration = Math.round((Date.now() - startedAt.current) / 1000);
    setStage("saving");
    try {
      const resp = await fetch("/api/results", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          gameKey: p.gameKey,
          level,
          correct: r.correct,
          wrong: r.wrong,
          target: r.target,
          durationSec: duration,
          planDate: p.planDate,
        }),
      });
      const d = await resp.json();
      if (!d.ok) throw new Error(d.message || "Xəta baş verdi");
      setRes({ ...d, correct: r.correct, wrong: r.wrong, duration });
      setLevel(d.newLevel);
      setStage("result");
      router.refresh();
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Nəticə saxlanmadı");
      setStage("error");
    }
  };
  const latest = useRef(handle);
  useEffect(() => {
    latest.current = handle;
  });
  const stable = useCallback((r: GameResult) => void latest.current(r), []);

  const start = () => {
    startedAt.current = Date.now();
    setRunId((r) => r + 1);
    setStage("play");
  };

  if (stage === "play")
    return (
      <div>
        <div className="mx-auto mb-4 flex max-w-2xl items-center justify-between">
          <div className="flex items-center gap-2 text-lg font-extrabold">
            <span className="text-3xl">{p.icon}</span> {p.name}
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded-full px-3 py-1 text-sm font-bold" style={{ background: sk.soft, color: sk.color }}>
              Səviyyə {level}
            </span>
            <button onClick={() => setStage("intro")} className="rounded-full bg-slate-200 px-3 py-1 text-sm font-bold hover:bg-slate-300">
              ✖ Çıx
            </button>
          </div>
        </div>
        <Game key={runId} level={level} onFinish={stable} />
      </div>
    );

  if (stage === "saving")
    return <div className="py-24 text-center text-xl font-bold text-slate-500">⏳ Nəticə hesablanır…</div>;

  if (stage === "error")
    return (
      <div className="mx-auto max-w-md rounded-3xl bg-white p-8 text-center shadow-lg">
        <div className="text-5xl">😕</div>
        <p className="mt-3 font-bold text-rose-600">{err}</p>
        <button onClick={() => setStage("intro")} className="mt-4 rounded-full bg-indigo-600 px-6 py-2 font-bold text-white">
          Geri qayıt
        </button>
      </div>
    );

  if (stage === "result" && res) {
    const titles = ["Davam et, alınacaq! 💪", "Yaxşı iş! 👍", "Əla nəticə! 🎉", "Möhtəşəm! 🏆"];
    const diff = res.newLevel - res.level;
    const max = Math.max(res.points, res.peerAvg, 1);
    return (
      <div className="mx-auto max-w-lg rounded-3xl bg-white p-6 text-center shadow-xl">
        <div className="text-6xl">{p.icon}</div>
        <h2 className="mt-1 text-2xl font-black text-slate-800">{titles[res.stars]}</h2>
        <div className="my-3 text-5xl tracking-widest">
          {[0, 1, 2].map((i) => (
            <span key={i} className={i < res.stars ? "" : "opacity-20 grayscale"}>
              ⭐
            </span>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-2 text-sm">
          <div className="rounded-2xl bg-indigo-50 p-3">
            <div className="text-2xl font-black text-indigo-600">{res.score}</div>
            <div className="font-bold text-slate-500">Xal (0–100)</div>
          </div>
          <div className="rounded-2xl bg-amber-50 p-3">
            <div className="text-2xl font-black text-amber-600">{res.points}</div>
            <div className="font-bold text-slate-500">Bal</div>
          </div>
          <div className="rounded-2xl bg-emerald-50 p-3">
            <div className="text-2xl font-black text-emerald-600">+{res.coinsGain} 🪙</div>
            <div className="font-bold text-slate-500">Qazanılan sikkə</div>
          </div>
        </div>
        <div className="mt-3 flex justify-center gap-4 text-sm font-bold text-slate-600">
          <span>✔ Düzgün: {res.correct}</span>
          <span>✖ Səhv: {res.wrong}</span>
          <span>⏱ {res.duration} san</span>
        </div>

        <div className="mt-5 rounded-2xl bg-slate-50 p-4 text-left">
          <div className="mb-2 text-sm font-extrabold text-slate-700">Yaşıdlarınla müqayisə (bal)</div>
          <div className="mb-1 flex items-center gap-2 text-xs font-bold">
            <span className="w-16 text-slate-500">Sən</span>
            <div className="h-4 flex-1 overflow-hidden rounded-full bg-slate-200">
              <div className="h-full rounded-full" style={{ width: `${(res.points / max) * 100}%`, background: sk.color }} />
            </div>
            <span className="w-8 text-right">{res.points}</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold">
            <span className="w-16 text-slate-500">Yaşıdlar</span>
            <div className="h-4 flex-1 overflow-hidden rounded-full bg-slate-200">
              <div className="h-full rounded-full bg-slate-400" style={{ width: `${(res.peerAvg / max) * 100}%` }} />
            </div>
            <span className="w-8 text-right">{res.peerAvg}</span>
          </div>
          <div className="mt-2 text-xs text-slate-500">
            Ən yaxşı xalın: <b>{res.bestScore}</b> ·{" "}
            {diff > 0 ? <b className="text-emerald-600">Səviyyə {res.level} → {res.newLevel} 🎉</b> : diff < 0 ? <b className="text-amber-600">Səviyyə {res.level} → {res.newLevel}</b> : <b>Səviyyə {res.level} saxlanıldı</b>}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <button onClick={start} className="rounded-full bg-indigo-600 px-6 py-3 font-extrabold text-white shadow hover:bg-indigo-700">
            🔁 Yenidən oyna
          </button>
          {p.nextHref ? (
            <Link href={p.nextHref} className="rounded-full bg-emerald-500 px-6 py-3 font-extrabold text-white shadow hover:bg-emerald-600">
              ▶ {p.nextLabel}
            </Link>
          ) : null}
          <Link href="/app" className="rounded-full bg-slate-200 px-6 py-3 font-extrabold text-slate-700 hover:bg-slate-300">
            🏠 Gündəlik plan
          </Link>
          <Link href="/app/hesabat" className="rounded-full bg-amber-400 px-6 py-3 font-extrabold text-amber-950 hover:bg-amber-500">
            📊 Hesabat
          </Link>
        </div>
      </div>
    );
  }

  // Giriş ekranı
  return (
    <div className="mx-auto max-w-lg rounded-3xl bg-white p-6 text-center shadow-xl">
      <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl text-6xl" style={{ background: sk.soft }}>
        {p.icon}
      </div>
      <h1 className="mt-3 text-3xl font-black text-slate-800">{p.name}</h1>
      <div className="mt-1 text-sm font-bold" style={{ color: sk.color }}>
        {sk.icon} {sk.name}
      </div>
      <p className="mt-3 text-slate-600">{p.desc}</p>
      <div className="mt-3 flex flex-wrap justify-center gap-2">
        {p.abilities.map((a) => (
          <span key={a} className="rounded-full px-3 py-1 text-xs font-bold" style={{ background: sk.soft, color: sk.color }}>
            {a}
          </span>
        ))}
      </div>
      <div className="mt-4 rounded-2xl bg-amber-50 p-4 text-left text-sm text-amber-900">
        <b>Necə oynanır?</b>
        <br />
        {p.how}
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2 text-sm">
        <div className="rounded-2xl bg-slate-50 p-2">
          <div className="text-xl font-black text-indigo-600">{level}/10</div>
          <div className="font-bold text-slate-500">Səviyyə</div>
        </div>
        <div className="rounded-2xl bg-slate-50 p-2">
          <div className="text-xl font-black text-emerald-600">{p.bestScore || "—"}</div>
          <div className="font-bold text-slate-500">Ən yaxşı xal</div>
        </div>
        <div className="rounded-2xl bg-slate-50 p-2">
          <div className="text-xl font-black text-slate-600">{p.peerAvg}</div>
          <div className="font-bold text-slate-500">Yaşıdların ort. balı</div>
        </div>
      </div>
      <button onClick={start} className="mt-6 w-full rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 py-4 text-xl font-black text-white shadow-lg transition hover:scale-[1.02]">
        ▶ Başla
      </button>
      <Link href="/app/oyunlar" className="mt-3 inline-block text-sm font-bold text-slate-500 hover:text-indigo-600">
        ← Bütün oyunlar
      </Link>
    </div>
  );
}
