"use client";
import { useState } from "react";
import { SKILLS, SKILL_ORDER, type Skill } from "@/lib/games";

type TP = { label: string; plays: number; overall: number | null; skills: Record<Skill, number | null> };
type Data = { daily: TP[]; weekly: TP[]; monthly: TP[] };

export default function Timeline({ data }: { data: Data }) {
  const [period, setPeriod] = useState<"daily" | "weekly" | "monthly">("daily");
  const [series, setSeries] = useState<"overall" | Skill>("overall");
  const pts = data[period];
  const vals = pts.map((p) => (series === "overall" ? p.overall : p.skills[series]));
  const color = series === "overall" ? "#6366f1" : SKILLS[series].color;
  const W = 640;
  const H = 250;
  const L = 36;
  const R = 30;
  const T = 14;
  const B = 34;
  const n = pts.length;
  const x = (i: number) => L + (i * (W - L - R)) / Math.max(1, n - 1);
  const y = (v: number) => T + (1 - v / 100) * (H - T - B);
  let d = "";
  vals.forEach((v, i) => {
    if (v === null) return;
    d += `${i > 0 && vals[i - 1] !== null ? "L" : "M"}${x(i)},${y(v)} `;
  });
  const maxPlays = Math.max(1, ...pts.map((p) => p.plays));
  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1 rounded-full bg-slate-100 p-1">
          {(
            [
              ["daily", "Günlük"],
              ["weekly", "Həftəlik"],
              ["monthly", "Aylıq"],
            ] as const
          ).map(([k, l]) => (
            <button key={k} onClick={() => setPeriod(k)} className={`rounded-full px-4 py-1 text-sm font-bold ${period === k ? "bg-white text-indigo-600 shadow" : "text-slate-500"}`}>
              {l}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-1">
          <button onClick={() => setSeries("overall")} className={`rounded-full border px-3 py-1 text-xs font-bold ${series === "overall" ? "border-indigo-500 bg-indigo-50 text-indigo-700" : "border-slate-200 text-slate-500"}`}>
            Ümumi
          </button>
          {SKILL_ORDER.map((s) => (
            <button
              key={s}
              onClick={() => setSeries(s)}
              className="rounded-full border px-3 py-1 text-xs font-bold"
              style={series === s ? { borderColor: SKILLS[s].color, background: SKILLS[s].soft, color: SKILLS[s].color } : { borderColor: "#e2e8f0", color: "#64748b" }}
            >
              {SKILLS[s].icon} {SKILLS[s].name.split(" ")[0]}
            </button>
          ))}
        </div>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
        {[0, 25, 50, 75, 100].map((g) => (
          <g key={g}>
            <line x1={L} x2={W - R} y1={y(g)} y2={y(g)} stroke="#e2e8f0" />
            <text x={L - 6} y={y(g) + 4} textAnchor="end" fontSize="11" fill="#94a3b8">
              {g}
            </text>
          </g>
        ))}
        {pts.map((p, i) => (
          <g key={i}>
            <rect x={x(i) - 7} y={H - B - (p.plays / maxPlays) * 28} width="14" height={(p.plays / maxPlays) * 28} rx="3" fill="#e0e7ff" />
            <text x={x(i)} y={H - 16} textAnchor="middle" fontSize="10" fill="#64748b" fontWeight="700">
              {p.label}
            </text>
            <text x={x(i)} y={H - 4} textAnchor="middle" fontSize="9" fill="#94a3b8">
              {p.plays ? `${p.plays} oyun` : ""}
            </text>
          </g>
        ))}
        <path d={d} fill="none" stroke={color} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        {vals.map((v, i) =>
          v === null ? null : (
            <g key={i}>
              <circle cx={x(i)} cy={y(v)} r="5" fill="#fff" stroke={color} strokeWidth="3" />
              <text x={x(i)} y={y(v) - 10} textAnchor="middle" fontSize="11" fontWeight="800" fill={color}>
                {Math.round(v)}
              </text>
            </g>
          ),
        )}
      </svg>
      {vals.every((v) => v === null) ? <p className="py-2 text-center text-sm text-slate-500">Bu dövr üçün hələ nəticə yoxdur.</p> : null}
    </div>
  );
}
