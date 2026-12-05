"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { GameProps, pick, range, rnd, sample, shuffle, useTimer } from "./kit";
import { ITEMS } from "./content";

function Hud({ left, c, w }: { left?: number; c: number; w: number }) {
  return (
    <div className="mb-3 flex items-center justify-between rounded-2xl bg-white px-4 py-2 text-sm font-bold shadow-sm">
      <span className="text-slate-600">{left !== undefined ? `⏱ ${left} san` : ""}</span>
      <span className="flex gap-3">
        <span className="text-emerald-600">✔ {c}</span>
        <span className="text-rose-500">✖ {w}</span>
      </span>
    </div>
  );
}

/* ───────── Yaddaş kartları ───────── */
export function HafizaKartlari({ level, onFinish }: GameProps) {
  const [pairs] = useState(() => Math.min(10, 3 + Math.floor((level - 1) * 0.8)));
  const [cards] = useState(() =>
    shuffle(sample(ITEMS, pairs).flatMap((it, i) => [{ id: i * 2, k: i, e: it.e }, { id: i * 2 + 1, k: i, e: it.e }])),
  );
  const [open, setOpen] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const lock = useRef(false);
  const done = useRef(false);
  const st = useRef({ matched: 0, mistakes: 0 });
  const finish = useCallback(() => {
    if (done.current) return;
    done.current = true;
    onFinish({ correct: st.current.matched, wrong: st.current.mistakes, target: pairs });
  }, [onFinish, pairs]);
  const left = useTimer(60 + pairs * 10, finish);

  const flip = (id: number) => {
    if (lock.current || done.current || open.includes(id)) return;
    const card = cards.find((c) => c.id === id);
    if (!card || matched.includes(card.k)) return;
    const next = [...open, id];
    setOpen(next);
    if (next.length === 2) {
      lock.current = true;
      const [a, b] = next.map((i) => cards.find((c) => c.id === i)!);
      if (a.k === b.k) {
        setTimeout(() => {
          st.current.matched++;
          setMatched((m) => [...m, a.k]);
          setOpen([]);
          lock.current = false;
          if (st.current.matched >= pairs) setTimeout(finish, 450);
        }, 450);
      } else {
        st.current.mistakes++;
        setMistakes(st.current.mistakes);
        setTimeout(() => {
          setOpen([]);
          lock.current = false;
        }, 800);
      }
    }
  };
  const cols = cards.length > 16 ? 5 : 4;
  return (
    <div className="mx-auto max-w-xl select-none">
      <Hud left={left} c={matched.length} w={mistakes} />
      <div className="grid gap-2 rounded-3xl bg-white p-3 shadow-md" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
        {cards.map((c) => {
          const up = open.includes(c.id) || matched.includes(c.k);
          return (
            <button
              key={c.id}
              onClick={() => flip(c.id)}
              className={`flex aspect-square items-center justify-center rounded-2xl border-2 text-4xl transition ${
                matched.includes(c.k)
                  ? "border-emerald-400 bg-emerald-100"
                  : up
                    ? "border-indigo-400 bg-white"
                    : "border-indigo-600 bg-gradient-to-br from-indigo-500 to-violet-600 text-white hover:scale-105"
              }`}
            >
              {up ? c.e : "❓"}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ───────── Qaçan top (hərəkətli obyektləri izləmə) ───────── */
type Ball = { x: number; y: number; vx: number; vy: number; t: boolean };
const ROUNDS = 4;
export function KacanTop({ level, onFinish }: GameProps) {
  const n = Math.min(9, 4 + Math.floor(level / 2));
  const k = Math.min(4, 2 + Math.floor(level / 4));
  const speed = 14 + level * 3.5;
  const trackMs = 3500 + level * 250;
  const balls = useRef<Ball[]>([]);
  const moving = useRef(false);
  const [, setTick] = useState(0);
  const [round, setRound] = useState(0);
  const [phase, setPhase] = useState<"show" | "track" | "pick" | "result">("show");
  const [picks, setPicks] = useState<number[]>([]);
  const [view, setView] = useState({ c: 0, w: 0 });
  const stats = useRef({ c: 0, w: 0 });
  const done = useRef(false);
  const finish = useCallback(() => {
    if (done.current) return;
    done.current = true;
    onFinish({ correct: stats.current.c, wrong: stats.current.w, target: ROUNDS * k });
  }, [onFinish, k]);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (moving.current) {
        for (const b of balls.current) {
          b.x += b.vx * dt;
          b.y += b.vy * dt;
          if (b.x < 6) { b.x = 6; b.vx = Math.abs(b.vx); }
          if (b.x > 94) { b.x = 94; b.vx = -Math.abs(b.vx); }
          if (b.y < 12) { b.y = 12; b.vy = Math.abs(b.vy); }
          if (b.y > 88) { b.y = 88; b.vy = -Math.abs(b.vy); }
        }
        setTick((t) => t + 1);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (round >= ROUNDS) return;
    const targets = sample(range(n), k);
    balls.current = range(n).map((i) => {
      const a = Math.random() * Math.PI * 2;
      return { x: rnd(10, 90), y: rnd(18, 82), vx: Math.cos(a) * speed, vy: Math.sin(a) * speed * 0.5, t: targets.includes(i) };
    });
    moving.current = true;
    setPhase("show");
    setPicks([]);
    const t1 = setTimeout(() => setPhase("track"), 2200);
    const t2 = setTimeout(() => {
      moving.current = false;
      setPhase("pick");
    }, 2200 + trackMs);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [round, n, k, speed, trackMs]);

  const pickBall = (i: number) => {
    if (phase !== "pick" || picks.includes(i)) return;
    const np = [...picks, i];
    setPicks(np);
    if (np.length === k) {
      const right = np.filter((j) => balls.current[j].t).length;
      stats.current.c += right;
      stats.current.w += k - right;
      setView({ ...stats.current });
      setPhase("result");
      setTimeout(() => {
        if (round + 1 >= ROUNDS) finish();
        else setRound((r) => r + 1);
      }, 1500);
    }
  };

  const msg =
    phase === "show" ? "🔴 Qırmızı topları yadda saxla!" : phase === "track" ? "👀 Qırmızı topları izləməyə davam et…" : phase === "pick" ? `👆 Qırmızı olan ${k} topu seç (${picks.length}/${k})` : "Nəticə";
  return (
    <div className="mx-auto max-w-2xl select-none">
      <Hud c={view.c} w={view.w} />
      <div className="mb-2 text-center text-sm font-bold text-slate-600">
        Raund {Math.min(round + 1, ROUNDS)}/{ROUNDS} — {msg}
      </div>
      <div className="relative w-full overflow-hidden rounded-3xl bg-gradient-to-b from-sky-100 to-emerald-100 shadow-inner" style={{ aspectRatio: "2 / 1" }}>
        {balls.current.map((b, i) => {
          let bg = "#3b82f6";
          if (phase === "show" && b.t) bg = "#ef4444";
          if (phase === "result") bg = b.t ? "#22c55e" : picks.includes(i) ? "#ef4444" : "#3b82f6";
          return (
            <button
              key={i}
              onClick={() => pickBall(i)}
              className={`absolute h-11 w-11 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 shadow-lg ${picks.includes(i) && phase === "pick" ? "border-amber-400" : "border-white"}`}
              style={{ left: `${b.x}%`, top: `${b.y}%`, background: bg }}
            />
          );
        })}
      </div>
    </div>
  );
}

/* ───────── Məntiq topları (probirkalar) ───────── */
const BC = ["#ef4444", "#3b82f6", "#22c55e", "#f59e0b", "#a855f7", "#ec4899"];
export function MantikToplari({ level, onFinish }: GameProps) {
  const [cfg] = useState(() => {
    const colors = Math.min(6, 3 + Math.floor((level - 1) / 3));
    const cap = level >= 7 ? 4 : 3;
    const balls = shuffle(range(colors).flatMap((c) => Array(cap).fill(c) as number[]));
    const tubes: number[][] = range(colors + 2).map(() => []);
    balls.forEach((b, i) => tubes[Math.floor(i / cap)].push(b));
    return { colors, cap, tubes };
  });
  const { colors, cap } = cfg;
  const [tubes, setTubes] = useState<number[][]>(cfg.tubes);
  const [sel, setSel] = useState<number | null>(null);
  const [moves, setMoves] = useState(0);
  const done = useRef(false);
  const st = useRef({ completed: 0, moves: 0 });
  const finish = useCallback(() => {
    if (done.current) return;
    done.current = true;
    const par = colors * cap;
    onFinish({ correct: st.current.completed, wrong: Math.max(0, Math.floor((st.current.moves - par * 1.5) / 2)), target: colors });
  }, [onFinish, colors, cap]);
  const left = useTimer(100 + colors * 20, finish);
  const completedOf = (t: number[][]) => t.filter((x) => x.length === cap && x.every((v) => v === x[0])).length;

  const click = (i: number) => {
    if (done.current) return;
    if (sel === null) {
      if (tubes[i].length) setSel(i);
      return;
    }
    if (sel === i) {
      setSel(null);
      return;
    }
    const from = tubes[sel];
    const to = tubes[i];
    const ball = from[from.length - 1];
    if (to.length < cap && (to.length === 0 || to[to.length - 1] === ball)) {
      const next = tubes.map((t) => [...t]);
      next[sel].pop();
      next[i].push(ball);
      setTubes(next);
      setMoves((m) => m + 1);
      st.current.moves++;
      st.current.completed = completedOf(next);
      setSel(null);
      if (st.current.completed >= colors) setTimeout(finish, 600);
    } else setSel(tubes[i].length ? i : null);
  };
  return (
    <div className="mx-auto max-w-xl select-none">
      <Hud left={left} c={completedOf(tubes)} w={0} />
      <div className="mb-2 text-center text-sm font-bold text-slate-600">Hərəkət sayı: {moves} · Hər probirkada eyni rəngli toplar olmalıdır</div>
      <div className="flex flex-wrap items-end justify-center gap-3 rounded-3xl bg-white p-4 shadow-md">
        {tubes.map((t, i) => (
          <button
            key={i}
            onClick={() => click(i)}
            className={`flex w-14 flex-col-reverse items-center gap-1 rounded-b-3xl rounded-t-lg border-4 p-1 transition ${sel === i ? "-translate-y-2 border-amber-400 bg-amber-50" : "border-slate-300 bg-slate-50 hover:border-indigo-300"}`}
            style={{ height: cap * 40 + 16 }}
          >
            {t.map((c, j) => (
              <span key={j} className="block h-9 w-9 rounded-full shadow-inner" style={{ background: BC[c] }} />
            ))}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ───────── Tanqram ───────── */
type Cell = [number, number];
const norm = (cells: Cell[]): Cell[] => {
  const mr = Math.min(...cells.map((c) => c[0]));
  const mc = Math.min(...cells.map((c) => c[1]));
  return cells.map(([r, c]) => [r - mr, c - mc] as Cell).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
};
const rotate = (cells: Cell[]): Cell[] => norm(cells.map(([r, c]) => [c, -r] as Cell));

function makePuzzle(N: number, m: number): Cell[][] {
  const owner: number[] = Array(N * N).fill(-1);
  sample(range(N * N), m).forEach((s, i) => (owner[s] = i));
  let left = N * N - m;
  let guard = 0;
  while (left > 0 && guard++ < 8000) {
    const i = rnd(0, m - 1);
    const nbrs: number[] = [];
    owner.forEach((o, idx) => {
      if (o !== i) return;
      const r = Math.floor(idx / N);
      const c = idx % N;
      for (const [a, b] of [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]])
        if (a >= 0 && a < N && b >= 0 && b < N && owner[a * N + b] === -1) nbrs.push(a * N + b);
    });
    if (!nbrs.length) continue;
    owner[pick(nbrs)] = i;
    left--;
  }
  return range(m).map((i) => owner.flatMap((o, idx) => (o === i ? [[Math.floor(idx / N), idx % N] as Cell] : [])));
}

type Piece = { id: number; cells: Cell[]; color: string; placed: Cell[] | null };
const TCOL = ["#ef4444", "#3b82f6", "#22c55e", "#f59e0b", "#a855f7", "#ec4899", "#14b8a6", "#f97316"];
export function Tangram({ level, onFinish }: GameProps) {
  const [cfg] = useState(() => {
    const N = Math.min(6, 3 + Math.floor(level / 3));
    const m = Math.min(8, 3 + Math.floor(level / 2));
    const raw = makePuzzle(N, m);
    const pieces: Piece[] = raw.map((cells, i) => {
      let c = norm(cells);
      for (let r = rnd(0, 3); r > 0; r--) c = rotate(c);
      return { id: i, cells: c, color: TCOL[i % TCOL.length], placed: null };
    });
    return { N, m, pieces: shuffle(pieces) };
  });
  const { N, m } = cfg;
  const [pieces, setPieces] = useState<Piece[]>(cfg.pieces);
  const [sel, setSel] = useState<number | null>(cfg.pieces[0]?.id ?? null);
  const [wrong, setWrong] = useState(0);
  const done = useRef(false);
  const st = useRef({ placed: 0, wrong: 0, solved: false });
  const finish = useCallback(() => {
    if (done.current) return;
    done.current = true;
    const s = st.current;
    onFinish({ correct: s.solved ? m : Math.floor(s.placed / 2), wrong: s.wrong, target: m });
  }, [onFinish, m]);
  const left = useTimer(120 + m * 20, finish);

  const board: number[] = Array(N * N).fill(-1);
  for (const p of pieces) p.placed?.forEach(([r, c]) => (board[r * N + c] = p.id));

  const clickCell = (r: number, c: number) => {
    if (done.current) return;
    const occ = board[r * N + c];
    if (occ >= 0) {
      const np = pieces.map((p) => (p.id === occ ? { ...p, placed: null } : p));
      setPieces(np);
      setSel(occ);
      st.current.placed = np.filter((p) => p.placed).length;
      return;
    }
    const piece = pieces.find((p) => p.id === sel && !p.placed);
    if (!piece) return;
    const [r0, c0] = piece.cells[0];
    const abs = piece.cells.map(([a, b]) => [a - r0 + r, b - c0 + c] as Cell);
    const ok = abs.every(([a, b]) => a >= 0 && a < N && b >= 0 && b < N && board[a * N + b] === -1);
    if (!ok) {
      st.current.wrong++;
      setWrong(st.current.wrong);
      return;
    }
    const np = pieces.map((p) => (p.id === piece.id ? { ...p, placed: abs } : p));
    setPieces(np);
    st.current.placed = np.filter((p) => p.placed).length;
    const nextFree = np.find((p) => !p.placed);
    setSel(nextFree ? nextFree.id : null);
    if (!nextFree) {
      st.current.solved = true;
      setTimeout(finish, 700);
    }
  };
  const rot = () => setPieces((ps) => ps.map((p) => (p.id === sel && !p.placed ? { ...p, cells: rotate(p.cells) } : p)));
  const colorOf = (id: number) => pieces.find((p) => p.id === id)?.color ?? "#e2e8f0";
  const tray = pieces.filter((p) => !p.placed);

  return (
    <div className="mx-auto max-w-xl select-none">
      <Hud left={left} c={pieces.length - tray.length} w={wrong} />
      <div className="mb-2 text-center text-sm font-bold text-slate-600">Parçanı seç → lövhədə xanaya toxun (parçanın sol-yuxarı xanası həmin xanaya düşür). Yerləşmiş parçaya toxunsan geri qayıdır.</div>
      <div className="flex flex-col items-center gap-4 rounded-3xl bg-white p-4 shadow-md">
        <div className="inline-grid gap-1 rounded-2xl bg-slate-200 p-1" style={{ gridTemplateColumns: `repeat(${N}, 52px)` }}>
          {range(N * N).map((i) => {
            const id = board[i];
            return (
              <button
                key={i}
                onClick={() => clickCell(Math.floor(i / N), i % N)}
                className="h-[52px] w-[52px] rounded-lg border-2 border-white/60"
                style={{ background: id >= 0 ? colorOf(id) : "#fff" }}
              />
            );
          })}
        </div>
        <div className="flex flex-wrap items-end justify-center gap-3">
          {tray.map((p) => {
            const h = Math.max(...p.cells.map((c) => c[0])) + 1;
            const w = Math.max(...p.cells.map((c) => c[1])) + 1;
            return (
              <button
                key={p.id}
                onClick={() => setSel(p.id)}
                className={`rounded-2xl border-4 p-2 ${sel === p.id ? "border-amber-400 bg-amber-50" : "border-slate-200 bg-slate-50"}`}
              >
                <div className="inline-grid gap-[2px]" style={{ gridTemplateColumns: `repeat(${w}, 22px)`, gridTemplateRows: `repeat(${h}, 22px)` }}>
                  {range(h * w).map((i) => {
                    const on = p.cells.some(([a, b]) => a * w + b === i);
                    return <div key={i} className="rounded-[4px]" style={{ background: on ? p.color : "transparent" }} />;
                  })}
                </div>
              </button>
            );
          })}
        </div>
        {tray.length ? (
          <button onClick={rot} className="rounded-full bg-indigo-600 px-5 py-2 font-bold text-white hover:bg-indigo-700">
            ↻ Fırlat
          </button>
        ) : null}
      </div>
    </div>
  );
}
