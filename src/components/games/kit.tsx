"use client";
import { useEffect, useRef, useState } from "react";

export type GameResult = { correct: number; wrong: number; target: number };
export type GameProps = { level: number; onFinish: (r: GameResult) => void };

export const rnd = (a: number, b: number) => Math.floor(Math.random() * (b - a + 1)) + a;
export const pick = <T,>(arr: readonly T[]): T => arr[Math.floor(Math.random() * arr.length)];
export function shuffle<T>(arr: readonly T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
export const sample = <T,>(arr: readonly T[], n: number): T[] => shuffle(arr).slice(0, n);
export const range = (n: number) => Array.from({ length: n }, (_, i) => i);
export const clampN = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/** Geri sayım taymeri (saniyə) */
export function useTimer(seconds: number, onEnd: () => void, active = true) {
  const [left, setLeft] = useState(seconds);
  const endRef = useRef(onEnd);
  useEffect(() => {
    endRef.current = onEnd;
  });
  useEffect(() => {
    if (!active || seconds <= 0) return;
    const end = Date.now() + seconds * 1000;
    const id = setInterval(() => {
      const l = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setLeft(l);
      if (l <= 0) {
        clearInterval(id);
        endRef.current();
      }
    }, 200);
    return () => clearInterval(id);
  }, [seconds, active]);
  return left;
}

/* ───────── Səs ───────── */
let audioCtx: AudioContext | null = null;
export function tone(freq: number, dur = 0.25, type: OscillatorType = "sine", when = 0, vol = 0.18) {
  try {
    if (typeof window === "undefined") return;
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    if (!audioCtx) audioCtx = new AC();
    if (audioCtx.state === "suspended") void audioCtx.resume();
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.type = type;
    o.frequency.value = freq;
    const t = audioCtx.currentTime + when;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(audioCtx.destination);
    o.start(t);
    o.stop(t + dur + 0.05);
  } catch {
    /* səs dəstəklənmir */
  }
}

/* ───────── Fiqurlar ───────── */
export type ShapeKind = "circle" | "square" | "triangle" | "diamond" | "star" | "hexagon";
export const SHAPES: ShapeKind[] = ["circle", "square", "triangle", "diamond", "star", "hexagon"];
export const SHAPE_COLORS = ["#ef4444", "#3b82f6", "#22c55e", "#f59e0b", "#a855f7", "#ec4899"];

export function Shape({
  kind,
  color,
  fill = true,
  size = 56,
  rot = 0,
  opacity = 1,
}: {
  kind: ShapeKind;
  color: string;
  fill?: boolean;
  size?: number;
  rot?: number;
  opacity?: number;
}) {
  const p = { fill: fill ? color : "none", stroke: color, strokeWidth: 6, fillOpacity: opacity };
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ transform: `rotate(${rot}deg)` }}>
      {kind === "circle" && <circle cx="50" cy="50" r="38" {...p} />}
      {kind === "square" && <rect x="14" y="14" width="72" height="72" rx="4" {...p} />}
      {kind === "triangle" && <polygon points="50,10 92,88 8,88" {...p} />}
      {kind === "diamond" && <polygon points="50,6 94,50 50,94 6,50" {...p} />}
      {kind === "star" && <polygon points="50,6 62,38 94,38 68,58 78,92 50,72 22,92 32,58 6,38 38,38" {...p} />}
      {kind === "hexagon" && <polygon points="50,6 90,28 90,72 50,94 10,72 10,28" {...p} />}
    </svg>
  );
}

/* ───────── Piksel naxışları ───────── */
export type Grid = boolean[][];
export const gridEq = (a: Grid, b: Grid) => JSON.stringify(a) === JSON.stringify(b);
export const mirrorH = (g: Grid): Grid => g.map((r) => [...r].reverse());
export const mirrorV = (g: Grid): Grid => [...g].reverse().map((r) => [...r]);
export const rot90 = (g: Grid): Grid => g[0].map((_, c) => g.map((r) => r[c]).reverse());
export const rotN = (g: Grid, n: number): Grid => {
  let x = g;
  for (let i = 0; i < n; i++) x = rot90(x);
  return x;
};
export function randomGrid(n: number, density = 0.45): Grid {
  return range(n).map(() => range(n).map(() => Math.random() < density));
}
export function PatternGrid({ g, cell = 20, color = "#6366f1" }: { g: Grid; cell?: number; color?: string }) {
  return (
    <div
      className="inline-grid gap-[2px] rounded-lg bg-slate-300 p-[2px]"
      style={{ gridTemplateColumns: `repeat(${g[0].length}, ${cell}px)` }}
    >
      {g.flat().map((v, i) => (
        <div key={i} style={{ width: cell, height: cell, background: v ? color : "#fff" }} className="rounded-[3px]" />
      ))}
    </div>
  );
}

/* ───────── İzometrik kub qüllələri ───────── */
export function IsoStacks({ heights, scale = 1 }: { heights: number[][]; scale?: number }) {
  const W = 40;
  const H = 20;
  const C = 22;
  const n = heights.length;
  const m = heights[0].length;
  const maxH = Math.max(...heights.flat(), 1);
  const cubes: { x: number; y: number; z: number }[] = [];
  heights.forEach((row, y) =>
    row.forEach((h, x) => {
      for (let z = 0; z < h; z++) cubes.push({ x, y, z });
    }),
  );
  cubes.sort((a, b) => a.x + a.y - (b.x + b.y) || a.z - b.z);
  const minX = (-(n - 1) * W) / 2 - W / 2 - 4;
  const maxX = ((m - 1) * W) / 2 + W / 2 + 4;
  const minY = -(maxH - 1) * C - 4;
  const maxY = ((m - 1 + (n - 1)) * H) / 2 + H + C + 4;
  const vw = maxX - minX;
  const vh = maxY - minY;
  return (
    <svg viewBox={`${minX} ${minY} ${vw} ${vh}`} width={vw * scale} height={vh * scale}>
      {cubes.map((c, i) => {
        const X = ((c.x - c.y) * W) / 2;
        const Y = ((c.x + c.y) * H) / 2 - c.z * C;
        return (
          <g key={i} stroke="#312e81" strokeWidth="1" strokeLinejoin="round">
            <polygon points={`${X},${Y} ${X + W / 2},${Y + H / 2} ${X},${Y + H} ${X - W / 2},${Y + H / 2}`} fill="#c7d2fe" />
            <polygon points={`${X - W / 2},${Y + H / 2} ${X},${Y + H} ${X},${Y + H + C} ${X - W / 2},${Y + H / 2 + C}`} fill="#818cf8" />
            <polygon points={`${X + W / 2},${Y + H / 2} ${X},${Y + H} ${X},${Y + H + C} ${X + W / 2},${Y + H / 2 + C}`} fill="#4f46e5" />
          </g>
        );
      })}
    </svg>
  );
}
