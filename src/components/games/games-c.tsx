"use client";
import { ReactNode, useEffect, useState } from "react";
import { defQuiz, type Q } from "./quiz";
import { range, rnd, sample, shuffle, tone, pick } from "./kit";
import { BIRDS, FACES, INSTR, ITEMS, LAMPS, PLACES, WORDS } from "./content";

/* ───────── Ardıcıllıq oynadıcısı (alətlər, lampalar, naxış) ───────── */
function SeqPlayer({
  cells, seq, stepMs, cols, tones, grid, lamp,
}: {
  cells: ReactNode[]; seq: number[]; stepMs: number; cols: number;
  tones?: { f: number; t: OscillatorType }[]; grid?: boolean; lamp?: boolean;
}) {
  const [step, setStep] = useState(-1);
  useEffect(() => {
    const ts: ReturnType<typeof setTimeout>[] = [];
    seq.forEach((s, i) => {
      const on = 700 + i * stepMs;
      ts.push(
        setTimeout(() => {
          setStep(i);
          const t = tones?.[s];
          if (t) tone(t.f, (stepMs / 1000) * 0.8, t.t);
        }, on),
      );
      ts.push(setTimeout(() => setStep(-1), on + stepMs * 0.7));
    });
    return () => ts.forEach(clearTimeout);
  }, [seq, stepMs, tones]);
  const lit = step >= 0 ? seq[step] : -1;
  return (
    <div className="mx-auto grid gap-2" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, ${grid ? "64px" : "92px"}))` }}>
      {cells.map((c, i) => (
        <div
          key={i}
          className={`flex items-center justify-center rounded-2xl border-2 transition ${grid ? "aspect-square" : "h-20"} ${
            lit === i
              ? lamp
                ? "scale-110 border-white opacity-100 shadow-xl ring-4 ring-slate-300"
                : "scale-105 border-amber-400 bg-amber-200"
              : lamp
                ? "border-transparent opacity-35"
                : "border-slate-200 bg-slate-50"
          }`}
        >
          {c}
        </div>
      ))}
    </div>
  );
}

export const Enstrumanlarim = defQuiz(() => ({
  rounds: 6,
  target: 6,
  feedbackMs: 700,
  make: (lv) => {
    const k = lv < 4 ? 3 : lv < 8 ? 4 : 6;
    const instr = INSTR.slice(0, k);
    const len = Math.min(8, 2 + Math.floor(lv / 2));
    const seq = range(len).map(() => rnd(0, k - 1));
    const cells = instr.map((i) => <span key={i.n} className="text-4xl">{i.e}</span>);
    const tones = instr.map((i) => ({ f: i.f, t: i.t }));
    return {
      study: {
        content: <SeqPlayer cells={cells} seq={seq} stepMs={900} cols={Math.min(k, 3)} tones={tones} />,
        ms: 700 + len * 900 + 400,
        label: "🎧 Alətlərin sırasını izlə və dinlə!",
      },
      tag: "Alətlərə eyni sırayla toxun",
      options: cells,
      answer: seq,
      ordered: true,
      cols: Math.min(k, 3),
    };
  },
}));

export const RenkliLambalar = defQuiz(() => ({
  rounds: 6,
  target: 6,
  feedbackMs: 700,
  make: (lv) => {
    const k = lv < 4 ? 4 : lv < 8 ? 5 : 6;
    const lamps = LAMPS.slice(0, k);
    const len = Math.min(9, 2 + Math.floor(lv / 1.7));
    const seq = range(len).map(() => rnd(0, k - 1));
    const cells = lamps.map((l, i) => <span key={i} className="block h-12 w-12 rounded-full" style={{ background: l.c }} />);
    const tones = lamps.map((l) => ({ f: l.f, t: "sine" as OscillatorType }));
    return {
      study: {
        content: <SeqPlayer cells={cells} seq={seq} stepMs={750} cols={Math.min(k, 3)} tones={tones} lamp />,
        ms: 700 + len * 750 + 400,
        label: "💡 Lampaların yanma sırasını yadda saxla!",
      },
      tag: "Lampalara eyni sırayla toxun",
      options: cells,
      answer: seq,
      ordered: true,
      cols: Math.min(k, 3),
    };
  },
}));

export const DesenAnimsama = defQuiz(() => ({
  rounds: 6,
  target: 6,
  feedbackMs: 700,
  make: (lv) => {
    const n = lv < 5 ? 3 : 4;
    const len = Math.min(8, 2 + Math.floor((lv + 1) / 2));
    const seq = sample(range(n * n), len);
    const cells = range(n * n).map((i) => <span key={i} className="block h-full w-full" />);
    return {
      study: {
        content: <SeqPlayer cells={cells} seq={seq} stepMs={750} cols={n} grid />,
        ms: 700 + len * 750 + 400,
        label: "🔷 Yanan xanaların sırasını yadda saxla!",
      },
      tag: "Xanalara eyni sırayla toxun",
      options: range(n * n).map(() => ""),
      answer: seq,
      ordered: true,
      unique: true,
      cols: n,
      cell: "grid",
    };
  },
}));

function walk(n: number, len: number): number[] {
  for (let a = 0; a < 60; a++) {
    let cur = rnd(0, n * n - 1);
    const path = [cur];
    while (path.length < len) {
      const r = Math.floor(cur / n);
      const c = cur % n;
      const nb = [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]]
        .filter(([x, y]) => x >= 0 && x < n && y >= 0 && y < n)
        .map(([x, y]) => x * n + y)
        .filter((x) => !path.includes(x));
      if (!nb.length) break;
      cur = pick(nb);
      path.push(cur);
    }
    if (path.length === len) return path;
  }
  return sample(range(n * n), len);
}
export const CizBakalim = defQuiz(() => ({
  rounds: 6,
  target: 6,
  feedbackMs: 700,
  make: (lv) => {
    const n = lv < 4 ? 3 : lv < 8 ? 4 : 5;
    const len = Math.min(9, 3 + Math.floor(lv * 0.6));
    const path = walk(n, len);
    return {
      study: {
        content: (
          <div className="inline-grid gap-1" style={{ gridTemplateColumns: `repeat(${n}, 52px)` }}>
            {range(n * n).map((i) => (
              <div key={i} className={`flex h-[52px] w-[52px] items-center justify-center rounded-xl text-xl font-black ${path.includes(i) ? "bg-amber-300 text-amber-900" : "bg-slate-100"}`}>
                {path.includes(i) ? path.indexOf(i) + 1 : ""}
              </div>
            ))}
          </div>
        ),
        ms: 1500 + len * 700,
        label: "✏️ Yolu yadda saxla (1-dən başla)!",
      },
      tag: "Yolu 1-ci xanadan başlayaraq təkrar çək",
      options: range(n * n).map(() => ""),
      answer: path,
      ordered: true,
      unique: true,
      cols: n,
      cell: "grid",
    };
  },
}));

/* ───────── Sözlər, kartlar, üzlər ───────── */
export const UcanKartlar = defQuiz(() => ({
  rounds: 5,
  target: 5,
  feedbackMs: 1000,
  make: (lv) => {
    const k = Math.min(7, 3 + Math.floor(lv / 2));
    const items = sample(ITEMS, 2 * k);
    const shown = items.slice(0, k);
    const opts = shuffle(items);
    const stagger = 800;
    const dur = 2600;
    return {
      study: {
        content: (
          <div className="relative h-56 w-full overflow-hidden rounded-2xl bg-sky-100">
            {shown.map((it, i) => (
              <div
                key={it.n}
                className="fly-card absolute rounded-2xl bg-white px-3 py-2 text-center shadow-lg"
                style={{ top: `${(i * 41) % 66}%`, animationDelay: `${i * stagger}ms`, animationDuration: `${dur}ms` }}
              >
                <div className="text-4xl">{it.e}</div>
                <div className="text-xs font-bold text-slate-600">{it.n}</div>
              </div>
            ))}
          </div>
        ),
        ms: (k - 1) * stagger + dur + 300,
        label: "🪁 Uçan kartlara diqqət et!",
      },
      tag: `Göstərilən ${k} kartı seç`,
      options: opts.map((o) => <span key={o.n}>{o.e}</span>),
      answer: shown.map((s) => opts.indexOf(s)),
      unique: true,
      cols: 4,
    };
  },
}));

export const KelimeHafizasi = defQuiz(() => ({
  rounds: 4,
  target: 4,
  feedbackMs: 1000,
  make: (lv) => {
    const k = Math.min(8, 3 + Math.floor(lv / 1.5));
    const words = sample(WORDS, 2 * k);
    const shown = words.slice(0, k);
    const opts = shuffle(words);
    return {
      study: {
        content: (
          <div className="flex flex-wrap justify-center gap-2">
            {shown.map((w) => (
              <span key={w} className="rounded-xl bg-indigo-100 px-4 py-2 text-xl font-extrabold text-indigo-700">
                {w}
              </span>
            ))}
          </div>
        ),
        ms: 1500 + k * 900,
        label: "📝 Sözləri oxu və yadda saxla!",
      },
      tag: `Göstərilən ${k} sözü seç`,
      options: opts,
      answer: shown.map((w) => opts.indexOf(w)),
      unique: true,
      cols: 3,
      cell: "small",
    };
  },
}));

export const GordumGormedim = defQuiz((level) => {
  const k = Math.min(8, 4 + Math.floor(level / 2));
  const total = k + Math.ceil(k / 2);
  return {
    rounds: total,
    target: total,
    feedbackMs: 400,
    make: (_lv, _p, ctx) => {
      let queue = ctx.queue as { it: (typeof ITEMS)[number]; seen: boolean }[] | undefined;
      let study: Q["study"];
      if (!queue || queue.length === 0) {
        const items = sample(ITEMS, total);
        const seen = items.slice(0, k);
        queue = shuffle([...seen.map((it) => ({ it, seen: true })), ...items.slice(k).map((it) => ({ it, seen: false }))]);
        ctx.queue = queue;
        study = {
          content: (
            <div className="flex flex-wrap justify-center gap-3 text-5xl">
              {seen.map((it) => (
                <span key={it.n}>{it.e}</span>
              ))}
            </div>
          ),
          ms: 1200 + k * 700,
          label: "🙈 Şəkilləri yadda saxla!",
        };
      }
      const cur = queue.shift() as { it: (typeof ITEMS)[number]; seen: boolean };
      return {
        study,
        tag: "Bu şəkil əvvəl göstərilmişdi?",
        prompt: <span className="text-8xl leading-none">{cur.it.e}</span>,
        options: ["👁 Gördüm", "🙈 Görmədim"],
        answer: cur.seen ? 0 : 1,
        cols: 2,
      };
    },
  };
});

export const YuzTanima = defQuiz((level) => {
  const k = Math.min(6, 3 + Math.floor(level / 3));
  return {
    rounds: k * 2,
    target: k * 2,
    feedbackMs: 500,
    make: (_lv, _p, ctx) => {
      let queue = ctx.queue as typeof FACES | undefined;
      let study: Q["study"];
      if (!queue || queue.length === 0) {
        const fs = sample(FACES, k);
        ctx.faces = fs;
        queue = shuffle(fs);
        ctx.queue = queue;
        study = {
          content: (
            <div className="flex flex-wrap justify-center gap-4">
              {fs.map((f) => (
                <div key={f.n} className="rounded-2xl bg-slate-50 px-3 py-2 text-center">
                  <div className="text-6xl leading-none">{f.e}</div>
                  <div className="mt-1 text-sm font-extrabold text-slate-700">{f.n}</div>
                </div>
              ))}
            </div>
          ),
          ms: 1500 + k * 1300,
          label: "🧑‍🤝‍🧑 Üzləri və adları yadda saxla!",
        };
      }
      const fs = ctx.faces as typeof FACES;
      const cur = queue.shift() as (typeof FACES)[number];
      const opts = shuffle(fs);
      return {
        study,
        tag: "Bu kimdir?",
        prompt: <span className="text-8xl leading-none">{cur.e}</span>,
        options: opts.map((o) => o.n),
        answer: opts.indexOf(cur),
        cols: k <= 4 ? 2 : 3,
        cell: "small",
      };
    },
  };
});

function MapGrid({ n, marks }: { n: number; marks: { c: number; e: string }[] }) {
  return (
    <div className="inline-grid gap-1 rounded-2xl bg-emerald-100 p-2" style={{ gridTemplateColumns: `repeat(${n}, 52px)` }}>
      {range(n * n).map((i) => (
        <div key={i} className="flex h-[52px] w-[52px] items-center justify-center rounded-lg bg-emerald-50 text-3xl">
          {marks.find((m) => m.c === i)?.e ?? ""}
        </div>
      ))}
    </div>
  );
}
export const HaritaAnimsama = defQuiz((level) => {
  const k = Math.min(6, 2 + Math.floor(level / 2.5));
  return {
    rounds: k * 2,
    target: k * 2,
    feedbackMs: 600,
    make: (lv, _p, ctx) => {
      const n = lv < 4 ? 3 : lv < 8 ? 4 : 5;
      let queue = ctx.queue as number[] | undefined;
      let study: Q["study"];
      if (!queue || queue.length === 0) {
        const cells = sample(range(n * n), k);
        const em = sample(PLACES, k);
        const marks = cells.map((c, i) => ({ c, e: em[i] }));
        ctx.marks = marks;
        queue = shuffle(range(k));
        ctx.queue = queue;
        study = { content: <MapGrid n={n} marks={marks} />, ms: 2000 + k * 900, label: "🗺️ Binaların yerini yadda saxla!" };
      }
      const marks = ctx.marks as { c: number; e: string }[];
      const m = marks[queue.shift() as number];
      return {
        study,
        tag: "Binanın olduğu xananı göstər",
        prompt: <span className="text-3xl">{m.e} harada idi?</span>,
        options: range(n * n).map(() => "·"),
        answer: m.c,
        cols: n,
        cell: "grid",
      };
    },
  };
});

/* ───────── Quş səsləri ───────── */
const chirp = (p: [number, number, number][]) => p.forEach(([f, t, d]) => tone(f, d, "triangle", t, 0.2));
function BirdSound({ p }: { p: [number, number, number][] }) {
  useEffect(() => {
    const t = setTimeout(() => chirp(p), 250);
    return () => clearTimeout(t);
  }, [p]);
  return (
    <button onClick={() => chirp(p)} className="rounded-full bg-sky-100 px-6 py-4 text-5xl hover:bg-sky-200">
      🔊
    </button>
  );
}
function BirdTour({ birds }: { birds: typeof BIRDS }) {
  const [i, setI] = useState(-1);
  useEffect(() => {
    const ts = birds.map((b, k) =>
      setTimeout(() => {
        setI(k);
        chirp(b.p);
      }, 300 + k * 1500),
    );
    return () => ts.forEach(clearTimeout);
  }, [birds]);
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {birds.map((b, k) => (
        <div key={b.n} className={`rounded-2xl px-4 py-3 text-center transition ${i === k ? "scale-110 bg-amber-200" : "bg-slate-50 opacity-70"}`}>
          <div className="text-5xl leading-none">{b.e}</div>
          <div className="mt-1 text-sm font-bold">{b.n}</div>
        </div>
      ))}
    </div>
  );
}
export const KusSesleri = defQuiz((level) => {
  const k = Math.min(6, 3 + Math.floor(level / 3));
  return {
    rounds: k * 2,
    target: k * 2,
    feedbackMs: 500,
    make: (_lv, _p, ctx) => {
      let queue = ctx.queue as typeof BIRDS | undefined;
      let study: Q["study"];
      if (!queue || queue.length === 0) {
        const bs = sample(BIRDS, k);
        ctx.birds = bs;
        queue = shuffle(bs);
        ctx.queue = queue;
        study = { content: <BirdTour birds={bs} />, ms: 600 + k * 1500, label: "🐦 Quşların səsini dinlə və yadda saxla!" };
      }
      const bs = ctx.birds as typeof BIRDS;
      const cur = queue.shift() as (typeof BIRDS)[number];
      const opts = shuffle(bs);
      return {
        study,
        tag: "Bu səsi hansı quş çıxarır?",
        prompt: <BirdSound p={cur.p} />,
        options: opts.map((o) => <span key={o.n} className="text-4xl">{o.e}</span>),
        answer: opts.indexOf(cur),
        cols: k <= 4 ? k : 3,
      };
    },
  };
});

/* ───────── Səsli rəqəmlər ───────── */
function DigitSpeaker({ digits }: { digits: number[] }) {
  const [i, setI] = useState(-1);
  const [speech] = useState(() => typeof window !== "undefined" && "speechSynthesis" in window);
  useEffect(() => {
    const ts: ReturnType<typeof setTimeout>[] = [];
    digits.forEach((d, k) => {
      ts.push(
        setTimeout(() => {
          setI(k);
          if (speech) {
            const u = new SpeechSynthesisUtterance(String(d));
            u.lang = "tr-TR";
            u.rate = 0.85;
            window.speechSynthesis.speak(u);
          } else tone(300 + d * 60, 0.3, "sine");
        }, 500 + k * 1100),
      );
    });
    return () => {
      ts.forEach(clearTimeout);
      if (speech) window.speechSynthesis.cancel();
    };
  }, [digits, speech]);
  return (
    <div className="text-center">
      <div className="text-6xl">🔊</div>
      <div className="mt-2 flex justify-center gap-1">
        {digits.map((_, k) => (
          <span key={k} className={`h-3 w-3 rounded-full ${k <= i ? "bg-indigo-500" : "bg-slate-300"}`} />
        ))}
      </div>
      {!speech && i >= 0 ? <div className="mt-2 text-6xl font-black text-indigo-600">{digits[i]}</div> : null}
    </div>
  );
}
export const SesliRakamlar = defQuiz(() => ({
  rounds: 6,
  target: 6,
  feedbackMs: 800,
  make: (lv) => {
    const len = Math.min(8, 3 + Math.floor(lv / 2));
    const digits = range(len).map(() => rnd(0, 9));
    const rev = lv >= 6;
    return {
      study: { content: <DigitSpeaker digits={digits} />, ms: 600 + len * 1100 + 300, label: "🔊 Rəqəmləri dinlə!" },
      tag: rev ? "Rəqəmləri TƏRSİNƏ (sondan əvvələ) daxil et" : "Rəqəmləri eşitdiyin sıra ilə daxil et",
      options: range(10).map(String),
      answer: rev ? [...digits].reverse() : digits,
      ordered: true,
      cols: 5,
      cell: "small",
    };
  },
}));
