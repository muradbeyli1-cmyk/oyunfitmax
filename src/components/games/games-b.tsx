"use client";
import { ReactNode } from "react";
import { defQuiz, type Q } from "./quiz";
import {
  Grid, IsoStacks, PatternGrid, SHAPES, SHAPE_COLORS, Shape, gridEq, mirrorH, mirrorV, pick, randomGrid, range, rnd,
  rot90, rotN, sample, shuffle,
} from "./kit";
import { COLOR_WORDS, ITEMS, ROOM, SIMILAR } from "./content";

function numOptions(val: number, count = 4, spread = 3) {
  const set = new Set<number>([val]);
  let guard = 0;
  while (set.size < count && guard++ < 80) {
    const v = val + rnd(1, spread) * (Math.random() < 0.5 ? -1 : 1);
    if (v >= 0) set.add(v);
  }
  const options = shuffle([...set]);
  return { options, answer: options.indexOf(val) };
}

/* ───────── DİQQƏT ───────── */
export const DeveCuce = defQuiz(() => ({
  seconds: 45,
  target: 22,
  feedbackMs: 250,
  make: (lv) => {
    const camel = Math.random() < 0.5;
    const rev = lv >= 4 && Math.random() < 0.35 + lv * 0.03;
    return {
      prompt: (
        <div className={`rounded-3xl border-4 px-10 py-3 ${rev ? "border-rose-400 bg-rose-100" : "border-emerald-400 bg-emerald-100"}`}>
          <div className="text-7xl leading-none">{camel ? "🐫" : "🧙"}</div>
          <div className="mt-1 text-sm font-extrabold">{rev ? "QIRMIZI – TƏRSİNƏ!" : "YAŞIL – düz qayda"}</div>
        </div>
      ),
      tag: "Dəvə → ayağa qalx · Cücə → çömel",
      options: ["⬆️ Ayağa qalx", "⬇️ Çömel"],
      answer: camel !== rev ? 0 : 1,
      cols: 2,
    };
  },
}));

export const RenkKarmasasi = defQuiz(() => ({
  seconds: 45,
  target: 20,
  feedbackMs: 300,
  make: (lv) => {
    const k = Math.min(6, 3 + Math.floor(lv / 3));
    const pool = COLOR_WORDS.slice(0, k);
    const word = pick(pool);
    const congruent = Math.random() < (lv < 3 ? 0.4 : 0.15);
    const ink = congruent ? word : pick(pool.filter((x) => x !== word));
    const askWord = lv >= 6 && Math.random() < 0.3;
    const opts = shuffle(pool);
    return {
      tag: askWord ? "Sözün MƏNASINI seç" : "Sözün RƏNGİNİ seç",
      prompt: (
        <span style={{ color: ink.c }} className="text-5xl font-black">
          {word.n}
        </span>
      ),
      options: opts.map((o) => o.n),
      answer: opts.indexOf(askWord ? word : ink),
      cols: k <= 4 ? 2 : 3,
      cell: "small",
    };
  },
}));

const DIRS = ["⬅️", "➡️", "⬆️", "⬇️"];
const OPP: Record<string, string> = { "⬅️": "➡️", "➡️": "⬅️", "⬆️": "⬇️", "⬇️": "⬆️" };
type Rule = { c: string; d: string };
export const KosulluIfadeler = defQuiz(() => ({
  seconds: 60,
  target: 22,
  feedbackMs: 300,
  make: (lv, _p, ctx) => {
    if (!ctx.rules) {
      const k = lv <= 2 ? 2 : lv <= 5 ? 3 : 4;
      const cols = sample(SHAPE_COLORS, k);
      const dirs = sample(DIRS, k);
      ctx.rules = cols.map((c, i) => ({ c, d: dirs[i] }));
      ctx.frame = lv >= 7;
    }
    const rules = ctx.rules as Rule[];
    const frame = ctx.frame as boolean;
    const r = pick(rules);
    const framed = frame && Math.random() < 0.4;
    return {
      prompt: (
        <div>
          <div className="mb-3 flex flex-wrap justify-center gap-2 text-base">
            {rules.map((x) => (
              <span key={x.c} className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1">
                <span style={{ background: x.c }} className="inline-block h-4 w-4 rounded-full" /> → {x.d}
              </span>
            ))}
            {frame ? <span className="rounded-full bg-amber-100 px-3 py-1 text-sm">🔲 çərçivə varsa → TƏRS istiqamət</span> : null}
          </div>
          <div className={`inline-block rounded-2xl border-4 p-3 ${framed ? "border-slate-800" : "border-transparent"}`}>
            <span style={{ background: r.c }} className="block h-16 w-16 rounded-full" />
          </div>
        </div>
      ),
      options: DIRS,
      answer: DIRS.indexOf(framed ? OPP[r.d] : r.d),
      cols: 4,
    };
  },
}));

const SYMS = ["🔺", "🟦", "⭐", "🟢", "🔶", "💜"];
export const PesPese = defQuiz(() => ({
  seconds: 60,
  target: 18,
  feedbackMs: 300,
  make: (lv, _p, ctx) => {
    const n = lv >= 5 ? 2 : 1;
    const syms = SYMS.slice(0, lv < 3 ? 4 : lv < 7 ? 5 : 6);
    const seq = (ctx.seq as string[] | undefined) ?? [];
    ctx.seq = seq;
    const neutral = seq.length < n;
    let cur: string;
    if (neutral) cur = pick(syms);
    else if (Math.random() < 0.4) cur = seq[seq.length - n];
    else cur = pick(syms.filter((s) => s !== seq[seq.length - n]));
    const match = !neutral && cur === seq[seq.length - n];
    seq.push(cur);
    return {
      tag: neutral ? "Yadda saxla…" : `Bu fiqur ${n === 1 ? "1" : "2"} əvvəlki fiqurla eynidirmi?`,
      prompt: <span className="text-8xl leading-none">{cur}</span>,
      options: neutral ? ["▶ Növbəti"] : ["✔ Eyni", "✘ Fərqli"],
      answer: neutral ? 0 : match ? 0 : 1,
      neutral,
      cols: neutral ? 1 : 2,
    };
  },
}));

export const GozumdenKacmaz = defQuiz(() => ({
  rounds: 10,
  target: 10,
  make: (lv) => {
    const n = Math.min(8, 3 + Math.floor((lv + 1) / 2));
    const [a, b] = pick(SIMILAR);
    const [x, y] = Math.random() < 0.5 ? [a, b] : [b, a];
    const odd = rnd(0, n * n - 1);
    return { tag: "Fərqli olanı tap", options: range(n * n).map((i) => (i === odd ? y : x)), answer: odd, cols: n, cell: "grid" };
  },
}));

export const EsiniBul = defQuiz(() => ({
  rounds: 8,
  target: 8,
  feedbackMs: 600,
  make: (lv) => {
    const c = Math.min(6, 3 + Math.floor(lv / 3));
    const N = c * c;
    const list = sample(ITEMS.map((i) => i.e), N - 1);
    list.push(pick(list));
    const arr = shuffle(list);
    const dup = arr.find((e, i) => arr.indexOf(e) !== i) as string;
    return {
      tag: "Eyni olan iki şəkli tap",
      options: arr,
      answer: arr.map((e, i) => (e === dup ? i : -1)).filter((i) => i >= 0),
      unique: true,
      cols: c,
      cell: "grid",
    };
  },
}));

const CANDY = ["🍬", "🍭", "🍫", "🍩", "🍪", "🧁"];
export const SekerKapmaca = defQuiz(() => ({
  rounds: 8,
  target: 8,
  feedbackMs: 600,
  make: (lv) => {
    const types = CANDY.slice(0, Math.min(6, 2 + Math.floor(lv / 2)));
    const target = pick(types);
    const counts = types.map(() => rnd(1, 3 + Math.ceil(lv * 0.9)));
    const tc = counts[types.indexOf(target)];
    const items = shuffle(types.flatMap((t, i) => Array(counts[i]).fill(t) as string[]));
    const o = numOptions(tc);
    return {
      prompt: (
        <div>
          <div className="mb-2 text-xl">
            Neçə dənə <span className="text-4xl">{target}</span> var?
          </div>
          <div className="flex flex-wrap justify-center gap-1 text-4xl">
            {items.map((t, i) => (
              <span key={i} style={{ display: "inline-block", transform: `rotate(${((i * 37) % 50) - 25}deg)` }}>
                {t}
              </span>
            ))}
          </div>
        </div>
      ),
      options: o.options.map(String),
      answer: o.answer,
      cols: 4,
    };
  },
}));

const GROUPS = [["b", "d", "p", "q"], ["6", "9", "8", "0"], ["m", "n", "w", "u"], ["E", "F", "L", "T"]];
export const GorselDikkat = defQuiz(() => ({
  rounds: 8,
  target: 8,
  feedbackMs: 600,
  make: (lv) => {
    const g = pick(GROUPS);
    const target = g[0];
    const total = 20 + lv * 4;
    const tc = rnd(2, 4 + Math.ceil(lv * 0.7));
    const cells = shuffle([...Array(tc).fill(target), ...range(total - tc).map(() => pick(g.slice(1)))] as string[]);
    const o = numOptions(tc);
    return {
      prompt: (
        <div>
          <div className="mb-2 text-xl">
            Neçə dənə <b className="text-3xl text-indigo-600">{target}</b> var?
          </div>
          <div className="mx-auto flex max-w-sm flex-wrap justify-center gap-x-2 gap-y-1 font-mono text-2xl font-bold text-slate-700">
            {cells.map((c, i) => (
              <span key={i}>{c}</span>
            ))}
          </div>
        </div>
      ),
      options: o.options.map(String),
      answer: o.answer,
      cols: 4,
    };
  },
}));

function MiniRoom({ items, n }: { items: string[]; n: number }) {
  return (
    <div className="inline-grid gap-1 rounded-2xl bg-amber-50 p-2" style={{ gridTemplateColumns: `repeat(${n}, 40px)` }}>
      {items.map((e, i) => (
        <div key={i} className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-2xl">
          {e}
        </div>
      ))}
    </div>
  );
}
export const DaginikOda = defQuiz(() => ({
  rounds: 6,
  target: 6,
  feedbackMs: 800,
  make: (lv) => {
    const n = lv < 4 ? 3 : lv < 8 ? 4 : 5;
    const k = Math.min(5, 1 + Math.floor(lv / 2.5));
    const total = n * n;
    const base = shuffle([...ROOM, ...ROOM]).slice(0, total);
    const diff = sample(range(total), k);
    const right = base.map((x, i) => (diff.includes(i) ? pick(ROOM.filter((y) => y !== x)) : x));
    return {
      tag: `İlk otaq ilə müqayisə et: sağ otaqda ${k} fərqli əşyanı tap`,
      prompt: (
        <div className="text-center">
          <div className="mb-1 text-sm font-bold text-slate-500">Əvvəlki otaq</div>
          <MiniRoom items={base} n={n} />
          <div className="mt-2 text-sm font-bold text-slate-500">⬇ Bu otaqda dəyişənləri seç</div>
        </div>
      ),
      options: right,
      answer: diff,
      unique: true,
      cols: n,
      cell: "grid",
    };
  },
}));

/* ───────── VİZUAL ZƏKA ───────── */
function asymGrid(n: number, test: (g: Grid) => boolean) {
  let g = randomGrid(n, 0.45);
  let t = 0;
  while (t++ < 80 && test(g)) g = randomGrid(n, 0.45);
  return g;
}
function toggled(g: Grid) {
  const m = g.map((r) => [...r]);
  const r = rnd(0, g.length - 1);
  const c = rnd(0, g.length - 1);
  m[r][c] = !m[r][c];
  return m;
}
function gridQ(g: Grid, correct: Grid, wrongPool: Grid[], prompt: ReactNode, tag: string, cell: number): Q {
  const wrong: Grid[] = [];
  for (const c of wrongPool) if (!gridEq(c, correct) && !wrong.some((u) => gridEq(u, c))) wrong.push(c);
  let g2 = 0;
  while (wrong.length < 3 && g2++ < 100) {
    const m = toggled(correct);
    if (!gridEq(m, correct) && !wrong.some((u) => gridEq(u, m))) wrong.push(m);
  }
  const opts = shuffle([correct, ...wrong.slice(0, 3)]);
  return {
    tag,
    prompt,
    options: opts.map((o) => <PatternGrid key={JSON.stringify(o)} g={o} cell={cell} />),
    answer: opts.indexOf(correct),
    cols: 2,
  };
}

export const Aynalama = defQuiz(() => ({
  rounds: 8,
  target: 8,
  feedbackMs: 600,
  make: (lv) => {
    const n = lv < 3 ? 3 : lv < 6 ? 4 : lv < 9 ? 5 : 6;
    const g = asymGrid(n, (x) => gridEq(x, mirrorH(x)) || gridEq(x, mirrorV(x)));
    const correct = mirrorH(g);
    return gridQ(
      g,
      correct,
      [mirrorV(g), g, toggled(correct), rot90(correct)],
      <div className="flex items-center gap-3">
        <PatternGrid g={g} cell={22} />
        <span className="text-5xl">🪞</span>
      </div>,
      "Fiqurun güzgüdəki (sağdakı) əksi hansıdır?",
      n > 4 ? 16 : 20,
    );
  },
}));

export const DondurBul = defQuiz(() => ({
  rounds: 8,
  target: 8,
  feedbackMs: 600,
  make: (lv) => {
    const n = lv < 3 ? 3 : lv < 6 ? 4 : lv < 9 ? 5 : 6;
    const g = asymGrid(n, (x) => [1, 2, 3].some((r) => gridEq(x, rotN(x, r))) || gridEq(x, mirrorH(x)));
    const k = pick(lv < 4 ? [1, 3] : [1, 2, 3]);
    const correct = rotN(g, k);
    const dis = [0, 1, 2, 3].filter((r) => r !== k).map((r) => rotN(g, r));
    if (lv >= 6) dis[0] = mirrorH(correct);
    return gridQ(
      g,
      correct,
      dis,
      <div className="flex items-center gap-3">
        <PatternGrid g={g} cell={22} />
        <span className="text-xl font-extrabold text-indigo-600">↻ {k * 90}°</span>
      </div>,
      "Fiqur saat əqrəbi istiqamətində fırlanarsa necə görünər?",
      n > 4 ? 16 : 20,
    );
  },
}));

function Person({ front, side, flipped }: { front: boolean; side: "L" | "R"; flipped: boolean }) {
  const pre = flipped ? (side === "L" ? "R" : "L") : side;
  return (
    <svg width="130" height="160" viewBox="0 0 120 150" style={{ transform: flipped ? "rotate(180deg)" : undefined }}>
      <rect x="46" y="100" width="12" height="40" rx="5" fill="#334155" />
      <rect x="62" y="100" width="12" height="40" rx="5" fill="#334155" />
      <line x1="42" y1="58" x2="24" y2="98" stroke="#6366f1" strokeWidth="9" strokeLinecap="round" />
      <line x1="78" y1="58" x2="96" y2="98" stroke="#6366f1" strokeWidth="9" strokeLinecap="round" />
      <rect x="42" y="50" width="36" height="54" rx="10" fill={front ? "#818cf8" : "#4f46e5"} />
      <circle cx="60" cy="28" r="20" fill={front ? "#fcd34d" : "#78350f"} stroke="#92400e" strokeWidth="2" />
      {front ? (
        <>
          <circle cx="53" cy="26" r="2.5" fill="#1f2937" />
          <circle cx="67" cy="26" r="2.5" fill="#1f2937" />
          <path d="M52 35 Q60 42 68 35" stroke="#1f2937" fill="none" strokeWidth="2" />
        </>
      ) : (
        <path d="M42 24 Q60 2 78 24" fill="#451a03" />
      )}
      <circle cx={pre === "L" ? 24 : 96} cy="104" r="10" fill="#ef4444" stroke="#991b1b" strokeWidth="2" />
    </svg>
  );
}
export const SagElSolEl = defQuiz(() => ({
  seconds: 45,
  target: 14,
  make: (lv) => {
    const front = lv < 2 ? true : Math.random() < 0.5;
    const flipped = lv >= 5 && Math.random() < 0.4;
    const side: "L" | "R" = Math.random() < 0.5 ? "L" : "R";
    const pre = flipped ? (side === "L" ? "R" : "L") : side;
    const right = front ? pre === "L" : pre === "R";
    return {
      tag: "Top adamın hansı əlindədir? (adamın öz sağı / solu)",
      prompt: <Person front={front} side={side} flipped={flipped} />,
      options: ["🤚 Sol əl", "✋ Sağ əl"],
      answer: right ? 1 : 0,
      cols: 2,
    };
  },
}));

export const EksikParcayiBul = defQuiz(() => ({
  rounds: 8,
  target: 8,
  feedbackMs: 700,
  make: (lv) => {
    const kinds = sample(SHAPES, 3);
    const cols = sample(SHAPE_COLORS, 3);
    const useFill = lv >= 6;
    const at = (r: number, c: number) => ({ k: kinds[(r + c) % 3], col: cols[(r * 2 + c) % 3], f: useFill ? c % 2 === 0 : true });
    const ans = at(2, 2);
    const ok = (k: string, col: string, f: boolean) => k === ans.k && col === ans.col && f === ans.f;
    const cands: { k: (typeof SHAPES)[number]; col: string; f: boolean }[] = [];
    let g = 0;
    while (cands.length < 3 && g++ < 200) {
      const c = { k: Math.random() < 0.6 ? pick(kinds) : pick(SHAPES), col: Math.random() < 0.6 ? pick(cols) : pick(SHAPE_COLORS), f: useFill ? Math.random() < 0.5 : true };
      if (!ok(c.k, c.col, c.f) && !cands.some((x) => x.k === c.k && x.col === c.col && x.f === c.f)) cands.push(c);
    }
    const all = shuffle([ans, ...cands]);
    return {
      tag: "Sualın yerinə hansı fiqur gəlməlidir?",
      prompt: (
        <div className="inline-grid grid-cols-3 gap-1 rounded-2xl bg-slate-100 p-2">
          {range(9).map((i) => {
            const r = Math.floor(i / 3);
            const c = i % 3;
            if (r === 2 && c === 2)
              return (
                <div key={i} className="flex h-16 w-16 items-center justify-center rounded-xl border-2 border-dashed border-indigo-400 bg-white text-3xl font-black text-indigo-500">
                  ?
                </div>
              );
            const x = at(r, c);
            return (
              <div key={i} className="flex h-16 w-16 items-center justify-center rounded-xl bg-white">
                <Shape kind={x.k} color={x.col} fill={x.f} size={48} />
              </div>
            );
          })}
        </div>
      ),
      options: all.map((x, i) => <Shape key={i} kind={x.k} color={x.col} fill={x.f} size={52} />),
      answer: all.findIndex((x) => ok(x.k, x.col, x.f)),
      cols: 4,
    };
  },
}));

export const KarmasikSekiller = defQuiz(() => ({
  rounds: 8,
  target: 8,
  feedbackMs: 700,
  make: (lv) => {
    const k = Math.min(5, 3 + Math.floor(lv / 4));
    const incl = sample(SHAPES, k);
    const absent = pick(SHAPES.filter((s) => !incl.includes(s)));
    const spread = 52 - lv * 2;
    const pieces = incl.map((kind, i) => ({ kind, color: SHAPE_COLORS[i % 6], x: rnd(4, spread), y: rnd(4, spread), size: rnd(52, 84), rot: rnd(0, 359) }));
    const opts = shuffle([absent, ...sample(incl, 3)]);
    return {
      tag: "Mürəkkəb şəkildə hansı fiqur YOXDUR?",
      prompt: (
        <div className="relative h-52 w-52 rounded-2xl bg-slate-50 shadow-inner">
          {pieces.map((p, i) => (
            <div key={i} className="absolute" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
              <Shape kind={p.kind} color={p.color} size={p.size} rot={p.rot} opacity={0.55} />
            </div>
          ))}
        </div>
      ),
      options: opts.map((o) => <Shape key={o} kind={o} color="#334155" fill={false} size={52} />),
      answer: opts.indexOf(absent),
      cols: 4,
    };
  },
}));

function Bars({ hs, max }: { hs: number[]; max: number }) {
  return (
    <div className="flex items-end gap-1 rounded-xl bg-sky-50 px-3 pt-2" style={{ height: max * 14 + 14 }}>
      {hs.map((h, i) => (
        <div key={i} className="w-6 rounded-t-md bg-indigo-500" style={{ height: h * 14 }} />
      ))}
    </div>
  );
}
export const Kuleler = defQuiz(() => ({
  rounds: 8,
  target: 8,
  feedbackMs: 800,
  make: (lv) => {
    const n = lv < 4 ? 3 : lv < 8 ? 4 : 5;
    const maxH = Math.min(6, 2 + Math.floor(lv / 2));
    let h = range(n).map(() => range(n).map(() => rnd(0, maxH)));
    let front = range(n).map((c) => Math.max(...h.map((r) => r[c])));
    let t = 0;
    while (t++ < 30 && front.every((v) => v === 0)) {
      h = range(n).map(() => range(n).map(() => rnd(0, maxH)));
      front = range(n).map((c) => Math.max(...h.map((r) => r[c])));
    }
    const key = (a: number[]) => a.join(",");
    const wrong: number[][] = [];
    const tryAdd = (a: number[]) => {
      if (key(a) !== key(front) && !wrong.some((w) => key(w) === key(a))) wrong.push(a);
    };
    tryAdd(h.map((r) => Math.max(...r)));
    tryAdd([...front].reverse());
    let g = 0;
    while (wrong.length < 3 && g++ < 100) {
      const a = [...front];
      const i = rnd(0, n - 1);
      a[i] = Math.max(0, Math.min(maxH, a[i] + pick([-1, 1, 2])));
      tryAdd(a);
    }
    const all = shuffle([front, ...wrong.slice(0, 3)]);
    return {
      tag: "Yuxarıdan baxış (rəqəm = qüllənin hündürlüyü). Aşağıdan, qarşıdan baxanda hansı siluet görünür?",
      prompt: (
        <div className="inline-grid gap-1" style={{ gridTemplateColumns: `repeat(${n}, 40px)` }}>
          {h.flat().map((v, i) => (
            <div key={i} className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100 text-lg font-black text-indigo-700">
              {v}
            </div>
          ))}
        </div>
      ),
      options: all.map((a, i) => <Bars key={i} hs={a} max={maxH} />),
      answer: all.findIndex((a) => key(a) === key(front)),
      cols: 2,
    };
  },
}));

export const KupSayisi = defQuiz(() => ({
  rounds: 8,
  target: 8,
  feedbackMs: 700,
  make: (lv) => {
    const n = lv < 3 ? 2 : lv < 7 ? 3 : 4;
    const maxH = Math.min(5, 2 + Math.floor(lv / 3));
    let heights = range(n).map(() => range(n).map(() => rnd(lv < 3 ? 1 : 0, maxH)));
    let total = heights.flat().reduce((a, b) => a + b, 0);
    if (total < 3) {
      heights = range(n).map(() => range(n).map(() => rnd(1, maxH)));
      total = heights.flat().reduce((a, b) => a + b, 0);
    }
    const o = numOptions(total, 4, 3);
    return {
      tag: "Cəmi neçə kub var? (görünməyənləri də say)",
      prompt: <IsoStacks heights={heights} scale={n > 3 ? 1 : 1.3} />,
      options: o.options.map(String),
      answer: o.answer,
      cols: 4,
    };
  },
}));

/* ───────── MƏNTİQ: 10-u tap, ədədləri sırala ───────── */
export const OnuBul = defQuiz(() => ({
  rounds: 8,
  target: 8,
  feedbackMs: 600,
  make: (lv) => {
    const n = lv < 4 ? 3 : lv < 8 ? 4 : 5;
    const cells = range(n * n).map(() => rnd(1, 9));
    const [p, q] = sample(range(n * n), 2);
    const a = rnd(1, 9);
    cells[p] = a;
    cells[q] = 10 - a;
    return {
      tag: "Cəmi 10 edən xanaları seç (2 və ya daha çox xana)",
      options: cells.map(String),
      answer: [p, q],
      unique: true,
      check: (sel) => {
        const s = sel.reduce((t, i) => t + cells[i], 0);
        return s === 10 ? "ok" : s > 10 ? "bad" : "more";
      },
      cols: n,
      cell: "grid",
    };
  },
}));

export const SayilariSirala = defQuiz(() => ({
  rounds: 6,
  target: 6,
  feedbackMs: 600,
  make: (lv) => {
    const n = Math.min(16, 5 + lv);
    const vals = sample(range(20 + lv * 10).map((x) => x + 1), n);
    const order = range(n).sort((a, b) => vals[a] - vals[b]);
    return { tag: "Kiçikdən böyüyə doğru sırayla toxun", options: vals.map(String), answer: order, ordered: true, unique: true, cols: 4, cell: "small" };
  },
}));
