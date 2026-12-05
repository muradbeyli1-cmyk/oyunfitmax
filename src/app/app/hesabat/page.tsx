import Link from "next/link";
import { appContext } from "@/lib/ctx";
import { buildReport } from "@/lib/data";
import { GAMES, GAME_MAP, SKILLS, SKILL_ORDER } from "@/lib/games";
import { fmtMinutes } from "@/lib/scoring";
import { NormBar, Radar } from "@/components/charts";
import Timeline from "@/components/Timeline";

export const metadata = { title: "Hesabat – Oyunfit" };

export default async function ReportPage() {
  const { profile } = await appContext();
  const r = await buildReport(profile);
  const genderLabel = profile.gender === "qiz" ? "Qız" : "Oğlan";
  const weakGames = r.weak
    ? GAMES.filter((g) => g.skill === r.weak)
        .map((g) => ({ g, lvl: r.games.find((x) => x.key === g.key)?.level ?? 1 }))
        .sort((a, b) => a.lvl - b.lvl)
        .slice(0, 3)
    : [];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-4xl shadow">{profile.avatar}</div>
        <div className="flex-1">
          <h1 className="text-3xl font-black">📊 {profile.name} üçün inkişaf hesabatı</h1>
          <div className="mt-1 flex flex-wrap gap-2 text-xs font-extrabold">
            <span className="rounded-full bg-indigo-100 px-3 py-1 text-indigo-700">{r.ageLabel}</span>
            <span className="rounded-full bg-pink-100 px-3 py-1 text-pink-700">{genderLabel} normativi</span>
            <Link href="/app/normativ" className="rounded-full bg-white px-3 py-1 text-slate-600 shadow-sm hover:bg-slate-50">
              Normativ cədvəlinə bax →
            </Link>
          </div>
        </div>
      </div>

      {/* Ümumi göstəricilər */}
      <section className="grid gap-4 md:grid-cols-4">
        <div className="rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-600 p-5 text-white shadow-lg md:col-span-2">
          <div className="text-sm font-bold text-indigo-100">Ümumi performans (son 20 oyunun orta balı)</div>
          <div className="mt-1 flex items-end gap-3">
            <span className="text-5xl font-black">{r.overall.avg ?? "—"}</span>
            <span className="pb-1 text-sm text-indigo-100">yaşıd normativi: {r.overall.norm}</span>
          </div>
          <div className="mt-2 inline-block rounded-full bg-white/20 px-3 py-1 text-sm font-extrabold">{r.overall.label}</div>
        </div>
        <div className="rounded-3xl bg-white p-5 shadow-md">
          <div className="text-sm font-bold text-slate-500">Zehni yaş</div>
          <div className="mt-1 text-4xl font-black text-pink-600">{r.mentalAge ?? "—"}</div>
          <div className="text-xs text-slate-500">Təqvim yaşı: {r.age}</div>
        </div>
        <div className="rounded-3xl bg-white p-5 shadow-md">
          <div className="text-sm font-bold text-slate-500">Fəaliyyət</div>
          <div className="mt-1 text-sm font-bold text-slate-700">🎮 {r.totals.plays} oyun</div>
          <div className="text-sm font-bold text-slate-700">⏱ {fmtMinutes(r.totals.seconds)}</div>
          <div className="text-sm font-bold text-slate-700">📅 {r.totals.activeDays} aktiv gün</div>
          <div className="text-sm font-bold text-slate-700">🔥 {r.totals.streak} gün ardıcıl</div>
        </div>
      </section>

      {/* Radar + bacarıqlar */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-[2rem] bg-white p-6 shadow-md">
          <h2 className="text-xl font-black">🕸 Bacarıq xəritəsi</h2>
          <p className="mb-2 text-sm text-slate-500">Bənövşəyi sahə – sənin balın, qırıq xətt – {r.ageLabel}, {genderLabel.toLowerCase()} yaşıdların normativi.</p>
          <Radar
            labels={SKILL_ORDER.map((s) => SKILLS[s].name.split(" ")[0])}
            colors={SKILL_ORDER.map((s) => SKILLS[s].color)}
            values={r.skills.map((s) => s.avgPoints)}
            peers={r.skills.map((s) => s.normMean)}
          />
        </div>
        <div className="rounded-[2rem] bg-white p-6 shadow-md">
          <h2 className="mb-3 text-xl font-black">🎯 Bacarıq üzrə nəticələr</h2>
          <div className="space-y-5">
            {r.skills.map((s) => (
              <div key={s.skill}>
                <div className="mb-1 flex flex-wrap items-center justify-between gap-1">
                  <span className="font-extrabold" style={{ color: SKILLS[s.skill].color }}>
                    {SKILLS[s.skill].icon} {SKILLS[s.skill].name}
                  </span>
                  <span className="rounded-full px-3 py-0.5 text-xs font-extrabold text-white" style={{ background: s.label.startsWith("Məlumat") ? "#94a3b8" : s.color }}>
                    {s.plays >= 3 ? s.label : `Məlumat yetərli deyil (${s.plays}/3 oyun)`}
                  </span>
                </div>
                <NormBar value={s.avgPoints} mean={s.normMean} sd={s.normSd} color={SKILLS[s.skill].color} />
                <div className="mt-1 flex flex-wrap justify-between text-xs font-bold text-slate-500">
                  <span>
                    Sənin balın: <b className="text-slate-800">{s.avgPoints ?? "—"}</b> · Normativ: {s.normMean} ± {s.normSd}
                  </span>
                  <span>{s.percentile !== null ? `Yaşıdların ${s.percentile}%-dən yüksək` : `${s.plays} oyun`}</span>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-slate-400">Qrafikdə qara xətt normativ ortalama, açıq mavi zolaq isə normal diapazon (±2 SD) göstərir.</p>
        </div>
      </section>

      {/* Güclü / inkişaf */}
      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl bg-emerald-50 p-5">
          <h3 className="font-black text-emerald-800">💪 Güclü tərəf</h3>
          {r.strong ? (
            <p className="mt-1 text-emerald-900">
              <b>{SKILLS[r.strong].name}</b> sahəsində yaşıdlarına nisbətən ən yüksək nəticəni göstərirsən. Bu bacarığı qorumaq üçün çətin səviyyələrdə oynamağa davam et!
            </p>
          ) : (
            <p className="mt-1 text-emerald-900">Hesabatın dolması üçün ən azı iki bacarıq sahəsindən 3-ər oyun oyna.</p>
          )}
        </div>
        <div className="rounded-3xl bg-amber-50 p-5">
          <h3 className="font-black text-amber-800">🌱 İnkişaf etdirilə biləcək sahə</h3>
          {r.weak ? (
            <>
              <p className="mt-1 text-amber-900">
                <b>{SKILLS[r.weak].name}</b> sahəsində əlavə məşq faydalı olar. Tövsiyə olunan oyunlar:
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {weakGames.map(({ g }) => (
                  <Link key={g.key} href={`/app/oyun/${g.key}`} className="rounded-full bg-white px-3 py-1 text-sm font-extrabold text-amber-800 shadow-sm hover:bg-amber-100">
                    {g.icon} {g.name}
                  </Link>
                ))}
              </div>
            </>
          ) : (
            <p className="mt-1 text-amber-900">Kifayət qədər məlumat toplandıqdan sonra burada tövsiyələr görünəcək.</p>
          )}
        </div>
      </section>

      {/* Zaman qrafiki */}
      <section className="rounded-[2rem] bg-white p-6 shadow-md">
        <h2 className="mb-3 text-xl font-black">📈 İrəliləyiş qrafiki</h2>
        <Timeline data={r.timeline} />
      </section>

      {/* Oyunlar üzrə */}
      <section className="rounded-[2rem] bg-white p-6 shadow-md">
        <h2 className="mb-3 text-xl font-black">🎮 Oyunlar üzrə nəticələr</h2>
        {r.games.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b-2 border-slate-100 text-xs uppercase text-slate-400">
                  <th className="py-2">Oyun</th>
                  <th>Bacarıq</th>
                  <th className="text-center">Səviyyə</th>
                  <th className="text-center">Oynanma</th>
                  <th className="text-center">Ən yaxşı xal</th>
                  <th className="text-center">Son 5 orta xal</th>
                  <th className="text-center">Orta bal / Yaşıd</th>
                  <th>Son oyun</th>
                </tr>
              </thead>
              <tbody>
                {r.games.map((g) => {
                  const m = GAME_MAP[g.key];
                  return (
                    <tr key={g.key} className="border-b border-slate-50 hover:bg-slate-50">
                      <td className="py-2 font-extrabold">
                        <Link href={`/app/oyun/${g.key}`} className="hover:text-indigo-600">
                          {m.icon} {m.name}
                        </Link>
                      </td>
                      <td className="font-bold" style={{ color: SKILLS[m.skill].color }}>
                        {SKILLS[m.skill].name.split(" ")[0]}
                      </td>
                      <td className="text-center font-bold">{g.level}/10</td>
                      <td className="text-center">{g.plays}</td>
                      <td className="text-center font-bold text-emerald-600">{g.bestScore}</td>
                      <td className="text-center">{g.avgScore}</td>
                      <td className="text-center">
                        <b className={g.avgPoints >= g.peerAvg ? "text-emerald-600" : "text-amber-600"}>{g.avgPoints}</b> / {g.peerAvg}
                      </td>
                      <td className="text-slate-500">{g.last}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="py-6 text-center text-slate-500">
            Hələ oyun oynanmayıb. <Link href="/app" className="font-extrabold text-indigo-600">Gündəlik planı başla →</Link>
          </p>
        )}
      </section>

      <section className="rounded-3xl bg-indigo-50 p-5 text-sm text-indigo-900">
        <b>Hesabat necə hesablanır?</b> Hər oyunun nəticəsi 0–100 xala çevrilir, oyunun səviyyəsinə görə <b>bal</b> hesablanır (bal = xal × (0,5 + 0,05 × səviyyə)). Hər bacarıq üzrə son 20 oyunun orta balı, uşağın <b>yaşına və cinsinə</b> uyğun normativlə (orta və standart sapma) müqayisə edilir. Nəticə yaşıdlarla müqayisədə z-bal və faiz dilimi kimi göstərilir. Bacarıq üzrə qiymətləndirmə üçün ən azı 3 oyun lazımdır.
      </section>
    </div>
  );
}
