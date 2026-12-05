import Link from "next/link";
import { appContext } from "@/lib/ctx";
import { buildReport, getPlan } from "@/lib/data";
import { GAME_MAP, SKILLS, SKILL_ORDER } from "@/lib/games";
import { fmtMinutes } from "@/lib/scoring";
import { Stars } from "@/components/charts";

export const metadata = { title: "Ana səhifə – Oyunfit" };

const OFFSETS = [0, 36, 60, 36, 0, -36, -60, -36];

export default async function Dashboard() {
  const { profile } = await appContext();
  const plan = await getPlan(profile);
  const report = await buildReport(profile);
  const doneCount = plan.items.filter((i) => i.done).length;
  const next = plan.items.find((i) => !i.done);
  const badges = [
    { icon: "🎮", t: "İlk oyun", ok: report.totals.plays >= 1 },
    { icon: "🔟", t: "10 oyun", ok: report.totals.plays >= 10 },
    { icon: "💯", t: "50 oyun", ok: report.totals.plays >= 50 },
    { icon: "🔥", t: "3 gün ardıcıl", ok: report.totals.streak >= 3 },
    { icon: "🌈", t: "5 bacarıq sınandı", ok: report.skills.every((s) => s.plays > 0) },
    { icon: "⭐", t: "25 ulduz", ok: report.totals.stars >= 25 },
    { icon: "🏅", t: "Plan tamamlandı", ok: doneCount === plan.items.length && doneCount > 0 },
    { icon: "🚀", t: "Səviyyə 5+", ok: report.games.some((g) => g.level >= 5) },
  ];
  const hour = new Date().getUTCHours() + 4;
  const greet = hour >= 5 && hour < 12 ? "Sabahın xeyir" : hour >= 12 && hour < 18 ? "Günün xeyir" : "Axşamın xeyir";

  return (
    <div className="space-y-6">
      <section className="flex flex-wrap items-center gap-5 rounded-[2rem] bg-gradient-to-r from-indigo-600 to-violet-600 p-6 text-white shadow-lg">
        <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white/20 text-5xl">{profile.avatar}</div>
        <div className="flex-1">
          <h1 className="text-3xl font-black">
            {greet}, {profile.name}! 👋
          </h1>
          <p className="text-indigo-100">
            Bu gün {plan.items.length} oyunluq planın var · {report.ageLabel} · {profile.gender === "qiz" ? "Qız" : "Oğlan"} normativi
          </p>
        </div>
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="rounded-2xl bg-white/15 px-4 py-2">
            <div className="text-2xl font-black">🔥 {report.totals.streak}</div>
            <div className="text-xs font-bold text-indigo-100">Ardıcıl gün</div>
          </div>
          <div className="rounded-2xl bg-white/15 px-4 py-2">
            <div className="text-2xl font-black">⭐ {report.totals.stars}</div>
            <div className="text-xs font-bold text-indigo-100">Ulduz</div>
          </div>
          <div className="rounded-2xl bg-white/15 px-4 py-2">
            <div className="text-2xl font-black">🪙 {profile.coins}</div>
            <div className="text-xs font-bold text-indigo-100">Sikkə</div>
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="rounded-[2rem] bg-white p-6 shadow-md lg:col-span-2">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-2xl font-black">📅 Gündəlik plan</h2>
            <span className="rounded-full bg-indigo-50 px-4 py-1 text-sm font-extrabold text-indigo-600">
              {doneCount}/{plan.items.length} tamamlandı
            </span>
          </div>
          <div className="mb-4 h-3 overflow-hidden rounded-full bg-slate-100">
            <div className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-emerald-500 transition-all" style={{ width: `${(doneCount / plan.items.length) * 100}%` }} />
          </div>
          {next ? (
            <Link href={`/app/oyun/${next.key}?plan=${plan.date}`} className="btn-primary mb-4 w-full text-center text-lg">
              ▶ {doneCount === 0 ? "Gündəlik planı başla" : "Növbəti oyuna keç"}: {GAME_MAP[next.key].name}
            </Link>
          ) : (
            <div className="mb-4 rounded-2xl bg-emerald-50 p-4 text-center font-extrabold text-emerald-700">🎉 Bugünkü plan tamamlandı! Əla iş! Hesabata baxa bilərsən.</div>
          )}
          <div className="flex flex-col items-center gap-3 py-2">
            {plan.items.map((it, i) => {
              const g = GAME_MAP[it.key];
              const sk = SKILLS[g.skill];
              const isNext = next?.key === it.key;
              return (
                <Link
                  key={it.key}
                  href={`/app/oyun/${it.key}?plan=${plan.date}`}
                  style={{ transform: `translateX(${OFFSETS[i % OFFSETS.length]}px)` }}
                  className={`flex w-64 items-center gap-3 rounded-2xl border-4 bg-white p-2 pr-4 shadow transition hover:scale-105 ${it.done ? "border-emerald-300" : isNext ? "border-amber-400 ring-4 ring-amber-100" : "border-slate-100"}`}
                >
                  <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-xl text-3xl" style={{ background: sk.soft }}>
                    {g.icon}
                    {it.done ? <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-xs text-white">✓</span> : null}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-extrabold">
                      {i + 1}. {g.name}
                    </span>
                    <span className="block text-xs font-bold" style={{ color: sk.color }}>
                      {sk.name}
                    </span>
                    {it.done ? <Stars n={it.stars} size="text-sm" /> : <span className="text-xs text-slate-400">{isNext ? "Növbəti ▶" : "Gözləyir"}</span>}
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <aside className="space-y-6">
          <section className="rounded-[2rem] bg-gradient-to-br from-sky-500 to-indigo-600 p-6 text-white shadow-md">
            <h2 className="text-xl font-black">🧪 Zəka testi</h2>
            <p className="mt-1 text-sm text-sky-100">5 bacarıq sahəsini yaşıdlarınla müqayisə et.</p>
            <Link href="/app/test" className="mt-3 inline-block rounded-full bg-white px-5 py-2 font-extrabold text-indigo-600 hover:bg-sky-50">
              Testə başla →
            </Link>
          </section>
          <section className="rounded-[2rem] bg-white p-6 shadow-md">
            <h2 className="mb-3 text-xl font-black">🏅 Nişanlar ({badges.filter((b) => b.ok).length}/{badges.length})</h2>
            <div className="grid grid-cols-4 gap-2 text-center">
              {badges.map((b) => (
                <div key={b.t} title={b.t} className={`rounded-2xl p-2 ${b.ok ? "bg-amber-50" : "bg-slate-50 opacity-40 grayscale"}`}>
                  <div className="text-2xl">{b.icon}</div>
                  <div className="mt-1 text-[10px] font-bold leading-tight text-slate-600">{b.t}</div>
                </div>
              ))}
            </div>
          </section>
          <section className="rounded-[2rem] bg-white p-6 shadow-md">
            <h2 className="mb-3 text-xl font-black">📊 Bacarıq xülasəsi</h2>
            {SKILL_ORDER.map((s) => {
              const st = report.skills.find((x) => x.skill === s)!;
              return (
                <div key={s} className="mb-3">
                  <div className="mb-1 flex justify-between text-sm font-bold">
                    <span>
                      {SKILLS[s].icon} {SKILLS[s].name}
                    </span>
                    <span className="text-slate-500">{st.avgPoints ?? "—"}</span>
                  </div>
                  <div className="relative h-3 rounded-full bg-slate-100">
                    <div className="h-3 rounded-full" style={{ width: `${st.avgPoints ?? 0}%`, background: SKILLS[s].color }} />
                    <div className="absolute -top-0.5 h-4 w-1 rounded bg-slate-600" style={{ left: `${st.normMean}%` }} />
                  </div>
                </div>
              );
            })}
            <div className="mt-1 text-xs text-slate-500">▎ — yaşıdların normativ ortalaması</div>
            <Link href="/app/hesabat" className="mt-4 block rounded-full bg-indigo-50 py-2 text-center font-extrabold text-indigo-600 hover:bg-indigo-100">
              Tam hesabata bax →
            </Link>
          </section>
          <section className="rounded-[2rem] bg-white p-6 shadow-md">
            <h2 className="mb-3 text-xl font-black">⏱ Ümumi</h2>
            <div className="grid grid-cols-2 gap-2 text-center text-sm">
              <div className="rounded-2xl bg-slate-50 p-3"><div className="text-xl font-black text-indigo-600">{report.totals.plays}</div><div className="font-bold text-slate-500">Oynanan oyun</div></div>
              <div className="rounded-2xl bg-slate-50 p-3"><div className="text-xl font-black text-emerald-600">{fmtMinutes(report.totals.seconds)}</div><div className="font-bold text-slate-500">Vaxt</div></div>
              <div className="rounded-2xl bg-slate-50 p-3"><div className="text-xl font-black text-amber-600">{report.totals.activeDays}</div><div className="font-bold text-slate-500">Aktiv gün</div></div>
              <div className="rounded-2xl bg-slate-50 p-3"><div className="text-xl font-black text-pink-600">{report.mentalAge ?? "—"}</div><div className="font-bold text-slate-500">Zehni yaş</div></div>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
