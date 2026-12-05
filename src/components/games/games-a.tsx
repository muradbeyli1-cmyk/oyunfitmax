"use client";
import { defQuiz } from "./quiz";
import { clampN, pick, range, rnd, sample, shuffle } from "./kit";
import { ANALOGIES, ANT, AZ_LETTERS, DESCS, ITEMS, CATS, SYN, WORDS } from "./content";

/* ───────── Riyazi köməkçilər ───────── */
type Ar = { a: number; b: number; op: string; val: number };
const calc = (a: number, op: string, b: number) => (op === "+" ? a + b : op === "−" ? a - b : op === "×" ? a * b : a / b);
function arith(level: number, ops?: string[]): Ar {
  const avail = ops ?? ["+", "−", ...(level >= 3 ? ["×"] : []), ...(level >= 5 ? ["÷"] : [])];
  const op = pick(avail);
  const max = 6 + level * 3;
  const m = 3 + level;
  let a: number;
  let b: number;
  if (op === "+") {
    a = rnd(1, max);
    b = rnd(1, max);
  } else if (op === "−") {
    a = rnd(2, max);
    b = rnd(1, a);
  } else if (op === "×") {
    a = rnd(2, m);
    b = rnd(2, m);
  } else {
    b = rnd(2, 2 + Math.ceil(level / 2));
    a = b * rnd(2, m);
  }
  return { a, b, op, val: calc(a, op, b) };
}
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

/* ───────── MƏNTİQ / RİYAZİYYAT ───────── */
export const UzayYolculugu = defQuiz(() => ({
  seconds: 60,
  target: 14,
  top: (s) => (
    <div className="relative mb-3 h-14 overflow-hidden rounded-2xl bg-slate-900 text-white">
      <div className="absolute top-2 text-3xl transition-all duration-500" style={{ left: `${Math.min(84, 2 + s.correct * 5)}%` }}>
        🚀
      </div>
      <span className="absolute right-3 top-2 text-3xl">🪐</span>
    </div>
  ),
  make: (lv) => {
    const x = arith(lv);
    const o = numOptions(x.val);
    return { prompt: `${x.a} ${x.op} ${x.b} = ?`, options: o.options.map(String), answer: o.answer, cols: 4 };
  },
}));

export const IslemiDogrula = defQuiz(() => ({
  seconds: 45,
  target: 18,
  feedbackMs: 300,
  make: (lv) => {
    const x = arith(lv);
    const t = Math.random() < 0.5;
    let shown = x.val;
    if (!t) {
      let g = 0;
      do {
        shown = x.val + pick([-3, -2, -1, 1, 2, 3, 10, -10]);
      } while ((shown === x.val || shown < 0) && g++ < 30);
    }
    return { prompt: `${x.a} ${x.op} ${x.b} = ${shown}`, options: ["✔ Doğru", "✘ Yanlış"], answer: t ? 0 : 1, cols: 2 };
  },
}));

export const IslemiBul = defQuiz(() => ({
  seconds: 60,
  target: 14,
  make: (lv) => {
    const ops = ["+", "−", "×", "÷"];
    let x = arith(lv);
    let t = 0;
    while (t++ < 40 && ops.some((o) => o !== x.op && calc(x.a, o, x.b) === x.val)) x = arith(lv);
    return { prompt: `${x.a}  ?  ${x.b}  =  ${x.val}`, tag: "Boşluğa hansı əməliyyat işarəsi gəlir?", options: ops, answer: ops.indexOf(x.op), cols: 4 };
  },
}));

export const IliskiselOperatorler = defQuiz(() => ({
  seconds: 60,
  target: 14,
  make: (lv) => {
    const e1 = arith(lv);
    let e2: Ar;
    if (Math.random() < 0.34) {
      const s = rnd(0, e1.val);
      e2 = { a: s, b: e1.val - s, op: "+", val: e1.val };
    } else e2 = arith(lv);
    const d = e1.val - e2.val;
    return {
      prompt: (
        <span className="text-xl sm:text-3xl">
          {e1.a} {e1.op} {e1.b} <span className="mx-2 rounded-lg bg-indigo-100 px-3 text-indigo-600">?</span> {e2.a} {e2.op} {e2.b}
        </span>
      ),
      options: ["<", "=", ">"],
      answer: d < 0 ? 0 : d === 0 ? 1 : 2,
      cols: 3,
    };
  },
}));

export const TekMiCiftMi = defQuiz(() => ({
  seconds: 45,
  target: 22,
  feedbackMs: 250,
  make: (lv) => {
    let val: number;
    let txt: string;
    if (lv < 4) {
      val = rnd(1, 20 + lv * 5);
      txt = String(val);
    } else if (lv < 8) {
      const a = rnd(5, 40);
      const b = rnd(5, 40);
      val = a + b;
      txt = `${a} + ${b}`;
    } else {
      const a = rnd(3, 19);
      const b = rnd(3, 15);
      val = a * b;
      txt = `${a} × ${b}`;
    }
    return { prompt: <span className="text-5xl">{txt}</span>, options: ["Tək", "Cüt"], answer: val % 2 === 0 ? 1 : 0, cols: 2 };
  },
}));

/* ───────── SÖZLÜ ZƏKA ───────── */
const ALLW = [...new Set([...SYN.flat(), ...ANT.flat()])];
export const EsAnlamZitAnlam = defQuiz(() => ({
  rounds: 10,
  target: 10,
  make: () => {
    const isSyn = Math.random() < 0.5;
    const pool = isSyn ? SYN : ANT;
    const [w, a0] = pick(pool);
    const swap = Math.random() < 0.5;
    const q = swap ? a0 : w;
    const ans = swap ? w : a0;
    const wrong = sample(
      ALLW.filter((x) => x !== q && x !== ans && !pool.some((p) => (p[0] === q && p[1] === x) || (p[1] === q && p[0] === x))),
      3,
    );
    const opts = shuffle([ans, ...wrong]);
    return {
      tag: isSyn ? "Mənaca YAXIN söz (sinonim)" : "Mənaca ƏKS söz (antonim)",
      prompt: <span className="text-2xl">«{q}» sözünün {isSyn ? "sinonimi" : "antonimi"} hansıdır?</span>,
      options: opts,
      answer: opts.indexOf(ans),
      cols: 2,
      cell: "small",
    };
  },
}));

const up = (s: string) => s.toLocaleUpperCase("tr");
export const KelimeyiTamamla = defQuiz(() => ({
  rounds: 10,
  target: 10,
  make: (lv) => {
    const w = pick(WORDS.filter((x) => x.length >= (lv >= 5 ? 5 : 4)));
    const letters = [...w];
    const miss = lv >= 5 ? 2 : 1;
    const pos = sample(range(letters.length), miss).sort((a, b) => a - b);
    const shown = up(letters.map((c, i) => (pos.includes(i) ? "_" : c)).join(" "));
    const correct = pos.map((i) => letters[i]).join("");
    const set = new Set<string>([correct]);
    let g = 0;
    while (set.size < 4 && g++ < 80) {
      set.add(miss === 1 ? pick(AZ_LETTERS) : pos.map((i) => (Math.random() < 0.6 ? pick(AZ_LETTERS) : letters[i])).join(""));
    }
    const arr = shuffle([...set]).map(up);
    return {
      tag: "Boşluğa hansı hərf(lər) gəlməlidir?",
      prompt: <span className="tracking-widest">{shown}</span>,
      options: arr,
      answer: arr.indexOf(up(correct)),
      cols: 4,
    };
  },
}));

const sorted = (s: string) => [...s].sort().join("");
export const KelimeyiBul = defQuiz(() => ({
  rounds: 10,
  target: 10,
  make: (lv) => {
    const len = clampN(3 + Math.ceil(lv / 2), 4, 8);
    let c = WORDS.filter((x) => x.length === len);
    if (c.length < 2) c = WORDS.filter((x) => Math.abs(x.length - len) <= 1 && x.length >= 4);
    const w = pick(c);
    let s = w;
    let g = 0;
    while (s === w && g++ < 30) s = shuffle([...w]).join("");
    const others = sample(
      WORDS.filter((x) => x !== w && Math.abs(x.length - w.length) <= 1 && sorted(x) !== sorted(w)),
      3,
    );
    const opts = shuffle([w, ...others]);
    return {
      tag: "Qarışıq hərflərdən hansı söz alınır?",
      prompt: <span className="tracking-[0.3em]">{up(s)}</span>,
      options: opts.map(up),
      answer: opts.indexOf(w),
      cols: 2,
      cell: "small",
    };
  },
}));

export const Adlandirma = defQuiz(() => ({
  rounds: 10,
  target: 10,
  make: (lv) => {
    const it = pick(ITEMS);
    const k = lv < 4 ? 3 : lv < 8 ? 4 : 6;
    const others = sample(
      ITEMS.filter((x) => x.n !== it.n && (lv < 6 || x.c === it.c)),
      k - 1,
    );
    const opts = shuffle([it, ...others]);
    return {
      tag: "Bu nədir?",
      prompt: <span className="text-8xl leading-none">{it.e}</span>,
      options: opts.map((o) => o.n),
      answer: opts.indexOf(it),
      cols: k === 6 ? 3 : 2,
      cell: "small",
    };
  },
}));

export const Siniflandirma = defQuiz(() => ({
  rounds: 10,
  target: 10,
  make: (lv) => {
    const k = lv < 5 ? 3 : 4;
    const [c1, c2] = sample(CATS, 2);
    const same = sample(
      ITEMS.filter((x) => x.c === c1),
      k,
    );
    const odd = pick(ITEMS.filter((x) => x.c === c2));
    const opts = shuffle([...same, odd]);
    return { prompt: "Hansı artıqdır?", options: opts.map((o) => o.e), answer: opts.indexOf(odd), cols: opts.length };
  },
}));

export const GorselTanimlama = defQuiz(() => ({
  rounds: 10,
  target: 10,
  make: (lv) => {
    const d = pick(DESCS);
    const k = lv < 6 ? 4 : 6;
    const opts = shuffle([d, ...sample(DESCS.filter((x) => x.e !== d.e), k - 1)]);
    return {
      tag: "Bu təsvir hansı şəkilə aiddir?",
      prompt: <span className="text-xl leading-snug sm:text-2xl">{d.d}</span>,
      options: opts.map((o) => o.e),
      answer: opts.indexOf(d),
      cols: k === 4 ? 4 : 3,
    };
  },
}));

export const IliskiyiBul = defQuiz(() => ({
  rounds: 10,
  target: 10,
  make: () => {
    const [a, b, c, d] = pick(ANALOGIES);
    const wrong = sample(
      ANALOGIES.map((x) => x[3]).filter((x) => x !== d && x !== b),
      3,
    );
    const opts = shuffle([d, ...wrong]);
    return {
      tag: "Birinci cütdəki əlaqəni ikinciyə tətbiq et",
      prompt: (
        <span className="text-xl sm:text-3xl">
          {a} : {b} = {c} : ?
        </span>
      ),
      options: opts,
      answer: opts.indexOf(d),
      cols: 2,
      cell: "small",
    };
  },
}));

export const BulBakalim = defQuiz(() => ({
  rounds: 10,
  target: 10,
  make: (lv) => {
    const it = pick(ITEMS);
    const k = lv < 4 ? 3 : lv < 8 ? 4 : 6;
    const opts = shuffle([it, ...sample(ITEMS.filter((x) => x.n !== it.n && (lv < 6 || x.c === it.c)), k - 1)]);
    const blur = 3 + lv * 1.1;
    return {
      tag: "Bulanıq şəkil nədir?",
      prompt: (
        <span className="inline-block p-4 text-8xl leading-none" style={{ filter: `blur(${blur}px)` }}>
          {it.e}
        </span>
      ),
      options: opts.map((o) => o.n),
      answer: opts.indexOf(it),
      cols: k === 6 ? 3 : 2,
      cell: "small",
    };
  },
}));
