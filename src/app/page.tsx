import Link from "next/link";
import { GAMES, SKILLS, SKILL_ORDER } from "@/lib/games";
import { getUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

const FEATURES = [
  { icon: "🎯", t: "Diqqət və Yaddaş Təlimləri", d: "Fokuslanmanı, davamlı diqqəti və yaddaş gücünü artıran onlarla oyun." },
  { icon: "🎧", t: "Vizual və Eşitmə Təlimləri", d: "Səs, rəng, fiqur və xəritə ilə vizual-eşitmə qavrayışını inkişaf etdirin." },
  { icon: "🧩", t: "Ümumi Zehni Bacarıqlar", d: "Məntiq, riyaziyyat, söz bilgisi və vizual zəka bir arada." },
  { icon: "🏆", t: "Əyləncəli Yarışlar", d: "Həftəlik liderlər cədvəli, ulduzlar və sikkələr motivasiyanı yüksək saxlayır." },
  { icon: "📊", t: "Ətraflı İnkişaf Hesabatı", d: "Yaş və cinsə görə normativlərlə müqayisə, güclü və inkişaf edəcək tərəflər." },
];

const STEPS = [
  { n: "1", t: "Qeydiyyatdan keç", d: "Uşağın adını, cinsini və doğum tarixini daxil et – normativ avtomatik müəyyən edilir." },
  { n: "2", t: "Gündəlik planı oyna", d: "Hər gün 5 bacarıq sahəsindən seçilmiş 10 oyun (məktəbəqədər üçün 6 oyun), təxminən 20 dəqiqə." },
  { n: "3", t: "İnkişafı izlə", d: "Hesabatda yaşıdları ilə müqayisəni, zehni yaşı və günlük/həftəlik/aylıq irəliləyişi gör." },
];

const FAQ = [
  { q: "Oyunfit hansı yaş qrupu üçündür?", a: "4–13 yaş arası uşaqlar üçün hazırlanıb, lakin böyüklər də istifadə edə bilər. 4–17 yaş hər yaş üçün ayrıca, 18 və yuxarı isə «Böyüklər» qrupu kimi qiymətləndirilir." },
  { q: "Normativ necə müəyyən edilir?", a: "Hər bacarıq üzrə orta bal və standart sapma yaşa və cinsə (oğlan / qız) görə ayrıca müəyyən edilib. Uşağın nəticəsi məhz öz yaşı və cinsi üzrə normativlə müqayisə olunur." },
  { q: "Səviyyələr necə dəyişir?", a: "Hər oyun 1-ci səviyyədən başlayır. Yüksək nəticə göstərdikdə növbəti oyunun çətinliyi avtomatik artır, çətinlik çəkdikdə isə azalır." },
  { q: "Bir neçə uşaq üçün istifadə etmək olar?", a: "Bəli. Bir hesab altında istənilən sayda uşaq profili yarada və aralarında keçid edə bilərsiniz. Hər profilin hesabatı ayrıdır." },
];

export default async function Home() {
  const user = await getUser();
  return (
    <div>
      <header className="sticky top-0 z-30 border-b border-indigo-100 bg-white/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
          <Link href="/" className="flex items-center gap-2 text-2xl font-black text-indigo-600">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-2xl text-white">🧠</span>
            Oyunfit
          </Link>
          <nav className="hidden flex-1 justify-center gap-6 text-sm font-bold text-slate-600 md:flex">
            <a href="#imkanlar" className="hover:text-indigo-600">İmkanlar</a>
            <a href="#oyunlar" className="hover:text-indigo-600">Oyunlar</a>
            <a href="#hesabat" className="hover:text-indigo-600">Hesabat</a>
            <a href="#normativ" className="hover:text-indigo-600">Normativ</a>
            <a href="#faq" className="hover:text-indigo-600">Suallar</a>
          </nav>
          <div className="ml-auto flex items-center gap-2">
            {user ? (
              <Link href="/app" className="btn-primary !px-5 !py-2 text-sm">Proqrama daxil ol →</Link>
            ) : (
              <>
                <Link href="/giris" className="rounded-full px-4 py-2 text-sm font-extrabold text-indigo-600 hover:bg-indigo-50">Giriş</Link>
                <Link href="/qeydiyyat" className="btn-primary !px-5 !py-2 text-sm">Pulsuz başla</Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div>
            <span className="inline-block rounded-full bg-white/15 px-4 py-1 text-sm font-bold">🚀 Əyləncəli və elmi əsaslı</span>
            <h1 className="mt-4 text-4xl font-black leading-tight md:text-6xl">Uşaqların ən sevdiyi təhsil zəka oyunları</h1>
            <p className="mt-5 max-w-xl text-lg text-indigo-100">
              4–13 yaş arası uşaqların (hətta böyüklərin) diqqət, yaddaş, məntiq, vizual və sözlü bacarıqlarını inkişaf etdirən <b>{GAMES.length} oyun</b>, şəxsə özəl gündəlik plan və yaşıdlarla müqayisəli hesabat – hamısı bir proqramda.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={user ? "/app" : "/qeydiyyat"} className="btn-accent text-lg">{user ? "Proqrama keç" : "İndi pulsuz başla"}</Link>
              {!user ? <Link href="/giris" className="rounded-full border-2 border-white/60 px-7 py-3 text-lg font-extrabold hover:bg-white/10">Giriş et</Link> : null}
            </div>
            <div className="mt-8 flex flex-wrap gap-5 text-sm font-bold text-indigo-100">
              <span>✅ Reklamsız</span>
              <span>✅ Təhlükəsiz</span>
              <span>✅ Azərbaycan dilində</span>
            </div>
          </div>
          <div className="relative mx-auto h-80 w-full max-w-md">
            <div className="absolute inset-0 rounded-[2.5rem] bg-white/10 backdrop-blur" />
            <div className="floaty absolute left-4 top-6 flex h-24 w-24 items-center justify-center rounded-3xl bg-white text-6xl shadow-2xl">🎮</div>
            <div className="floaty-2 absolute right-6 top-4 flex h-28 w-28 items-center justify-center rounded-3xl bg-amber-300 text-7xl shadow-2xl">🚀</div>
            <div className="floaty-3 absolute bottom-10 left-10 flex h-28 w-28 items-center justify-center rounded-3xl bg-emerald-300 text-7xl shadow-2xl">🧩</div>
            <div className="floaty absolute bottom-6 right-8 flex h-24 w-24 items-center justify-center rounded-3xl bg-sky-300 text-6xl shadow-2xl">🎷</div>
            <div className="floaty-2 absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-pink-400 text-5xl shadow-2xl">🧠</div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="mx-auto -mt-8 max-w-5xl px-4">
        <div className="grid grid-cols-2 gap-3 rounded-3xl bg-white p-5 text-center shadow-xl md:grid-cols-4">
          {[
            [String(GAMES.length), "Təhsil oyunu"],
            ["5", "Bacarıq sahəsi"],
            ["10", "Çətinlik səviyyəsi"],
            ["4–18+", "Yaş qrupu"],
          ].map(([a, b]) => (
            <div key={b}>
              <div className="text-3xl font-black text-indigo-600">{a}</div>
              <div className="text-sm font-bold text-slate-500">{b}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section id="imkanlar" className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-center text-3xl font-black md:text-4xl">Hamısı bir arada, Oyunfit-də!</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">Oyunlaşdırılmış təlimlər, bacarıqları göstərən hesabatlar və daha çoxu – bir tətbiqdə.</p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {FEATURES.map((f) => (
            <div key={f.t} className="rounded-3xl bg-white p-5 text-center shadow-md transition hover:-translate-y-1 hover:shadow-xl">
              <div className="text-5xl">{f.icon}</div>
              <h3 className="mt-3 font-extrabold text-indigo-700">{f.t}</h3>
              <p className="mt-2 text-sm text-slate-600">{f.d}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid items-center gap-8 md:grid-cols-2">
          <div className="rounded-[2rem] bg-gradient-to-br from-sky-100 to-indigo-100 p-10 text-center text-8xl">🧠✨</div>
          <div>
            <h3 className="text-3xl font-black">Potensialını kəşf et</h3>
            <p className="mt-2 text-slate-600">Oyunfit zehni potensialı effektiv istifadə etməyin ağıllı yoludur!</p>
            <ul className="mt-4 space-y-3 font-bold text-slate-700">
              <li>🧠 Öyrənmə qabiliyyətini inkişaf etdirən yaddaş oyunları</li>
              <li>🎯 Diqqəti saxlamağı və fokuslanmanı təmin edən diqqət təlimləri</li>
              <li>🎨 Yaradıcı düşünməni inkişaf etdirən vizual zəka oyunları</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 grid items-center gap-8 md:grid-cols-2">
          <div className="order-2 md:order-1">
            <h3 className="text-3xl font-black">Zehni inkişafını sürətləndir</h3>
            <p className="mt-2 text-slate-600">Onlarla beyin təlimi, hər gün yeni plan və səviyyələr – inkişafın ən əyləncəli yolu.</p>
            <ul className="mt-4 space-y-3 font-bold text-slate-700">
              <li>⚡ Motivasiyaedici və şəxsə özəl beyin təlimləri</li>
              <li>🧩 Zehni gücləndirən, bir-birindən maraqlı zəka və məntiq oyunları</li>
              <li>📅 Gündəlik vərdiş formalaşdıran 20 dəqiqəlik plan</li>
            </ul>
            <Link href={user ? "/app" : "/qeydiyyat"} className="btn-primary mt-6">Dərhal başla</Link>
          </div>
          <div className="order-1 rounded-[2rem] bg-gradient-to-br from-amber-100 to-pink-100 p-10 text-center text-8xl md:order-2">🚀🎮</div>
        </div>
      </section>

      {/* GAMES */}
      <section id="oyunlar" className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-3xl font-black md:text-4xl">{GAMES.length} oyun · 5 bacarıq sahəsi</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">Hər oyun müəyyən zehni bacarıqları hədəfləyir və uşağın səviyyəsinə görə avtomatik çətinləşir.</p>
          {SKILL_ORDER.map((s) => (
            <div key={s} className="mt-10">
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl text-2xl" style={{ background: SKILLS[s].soft }}>{SKILLS[s].icon}</span>
                <div>
                  <h3 className="text-2xl font-black" style={{ color: SKILLS[s].color }}>{SKILLS[s].name} oyunları</h3>
                  <p className="text-sm text-slate-500">{SKILLS[s].desc}</p>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {GAMES.filter((g) => g.skill === s).map((g) => (
                  <div key={g.key} className="rounded-2xl border-2 border-slate-100 p-4 transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-lg">
                    <div className="flex items-center gap-3">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-3xl" style={{ background: SKILLS[s].soft }}>{g.icon}</span>
                      <div className="font-extrabold leading-tight">{g.name}</div>
                    </div>
                    <p className="mt-2 text-xs text-slate-500">
                      <b>Gəlişdirir:</b> {g.abilities.join(", ")}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* REPORT */}
      <section id="hesabat" className="mx-auto max-w-6xl px-4 py-20">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-black md:text-4xl">Ətraflı inkişaf hesabatları</h2>
            <p className="mt-3 text-slate-600">Hər oyundan sonra nəticə saxlanılır və 5 bacarıq sahəsi üzrə yaşıdlarla müqayisə olunur.</p>
            <ul className="mt-5 space-y-3 font-bold text-slate-700">
              <li>📈 Günlük, həftəlik və aylıq irəliləyiş qrafikləri</li>
              <li>🕸 Güclü və inkişaf etdirilməli sahələri göstərən radar diaqram</li>
              <li>👫 Yaşıdlarla (yaş və cins üzrə) müqayisə, faiz göstəricisi</li>
              <li>🎂 Zehni yaş göstəricisi</li>
              <li>🎮 Hər oyun üzrə səviyyə, ən yaxşı xal və oynama sayı</li>
            </ul>
          </div>
          <div className="rounded-[2rem] bg-white p-6 shadow-xl">
            <div className="mb-3 text-sm font-extrabold text-slate-500">Nümunə hesabat</div>
            {[
              ["🎯 Diqqət", 72, 58, "#f97316"],
              ["🧠 Yaddaş", 64, 60, "#8b5cf6"],
              ["👁️ Vizual Zəka", 55, 57, "#0ea5e9"],
              ["💬 Sözlü Zəka", 81, 59, "#10b981"],
              ["🧩 Məntiq", 60, 61, "#ec4899"],
            ].map(([n, v, p, c]) => (
              <div key={String(n)} className="mb-3">
                <div className="mb-1 flex justify-between text-sm font-bold">
                  <span>{n}</span>
                  <span style={{ color: String(c) }}>{v} bal</span>
                </div>
                <div className="relative h-4 rounded-full bg-slate-100">
                  <div className="h-4 rounded-full" style={{ width: `${v}%`, background: String(c) }} />
                  <div className="absolute -top-1 h-6 w-1 rounded bg-slate-600" style={{ left: `${p}%` }} title="Yaşıdların ortalaması" />
                </div>
              </div>
            ))}
            <div className="text-xs text-slate-500">▎ — yaşıdların normativ ortalaması</div>
          </div>
        </div>
      </section>

      {/* NORMATIV */}
      <section id="normativ" className="bg-gradient-to-br from-indigo-50 to-sky-50 py-20">
        <div className="mx-auto max-w-5xl px-4 text-center">
          <h2 className="text-3xl font-black md:text-4xl">Oğlan və qız normativləri ayrıca</h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600">
            Uşağın nəticəsi yalnız eyni yaşda və eyni cinsdə olan yaşıdlarının normativi ilə müqayisə edilir. Normativ cədvəlinə proqramın içindən baxa bilərsiniz.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-3xl bg-white p-6 shadow"><div className="text-5xl">👦</div><div className="mt-2 font-black">Oğlan normativi</div><div className="text-sm text-slate-500">4–17 yaş hər yaş üçün + böyüklər</div></div>
            <div className="rounded-3xl bg-white p-6 shadow"><div className="text-5xl">👧</div><div className="mt-2 font-black">Qız normativi</div><div className="text-sm text-slate-500">4–17 yaş hər yaş üçün + böyüklər</div></div>
            <div className="rounded-3xl bg-white p-6 shadow"><div className="text-5xl">📐</div><div className="mt-2 font-black">Faiz və zehni yaş</div><div className="text-sm text-slate-500">z-bal, faiz dilimi, zehni yaş</div></div>
          </div>
        </div>
      </section>

      {/* STEPS */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-center text-3xl font-black md:text-4xl">Necə işləyir?</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {STEPS.map((s) => (
            <div key={s.n} className="rounded-3xl bg-white p-6 shadow-md">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-600 text-xl font-black text-white">{s.n}</div>
              <h3 className="mt-3 text-xl font-extrabold">{s.t}</h3>
              <p className="mt-1 text-slate-600">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-3xl px-4 pb-20">
        <h2 className="text-center text-3xl font-black md:text-4xl">Tez-tez verilən suallar</h2>
        <div className="mt-8 space-y-3">
          {FAQ.map((f) => (
            <details key={f.q} className="group rounded-2xl bg-white p-5 shadow-sm">
              <summary className="cursor-pointer list-none font-extrabold text-slate-800">
                <span className="mr-2 text-indigo-500">＋</span>
                {f.q}
              </summary>
              <p className="mt-3 text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-indigo-600 to-fuchsia-600 py-16 text-center text-white">
        <h2 className="text-3xl font-black md:text-4xl">Oyunfit dünyasını indi kəşf et!</h2>
        <p className="mt-2 text-indigo-100">Qeydiyyat 1 dəqiqə çəkir.</p>
        <Link href={user ? "/app" : "/qeydiyyat"} className="btn-accent mt-6 text-lg">{user ? "Proqrama keç" : "Pulsuz sına"}</Link>
      </section>
      <footer className="bg-slate-900 py-8 text-center text-sm text-slate-400">© {new Date().getFullYear()} Oyunfit · Uşaqlar üçün əyləncəli zəka oyunları</footer>
    </div>
  );
}
