import Link from "next/link";
import { appContext } from "@/lib/ctx";
import { leaderboard } from "@/lib/data";
import { ageFromBirth, ageGroup, ageGroupLabel } from "@/lib/scoring";

export const metadata = { title: "Liderlər – Oyunfit" };

export default async function LeaderPage({ searchParams }: { searchParams: Promise<{ qrup?: string }> }) {
  const { profile } = await appContext();
  const sp = await searchParams;
  const myGroup = ageGroup(ageFromBirth(profile.birthDate));
  const sameAge = sp.qrup === "yas";
  const rows = await leaderboard(sameAge ? myGroup : null);
  const medal = ["🥇", "🥈", "🥉"];
  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div>
        <h1 className="text-3xl font-black">🏆 Həftəlik liderlər cədvəli</h1>
        <p className="text-slate-600">Son 7 gündə qazanılan ümumi bala görə sıralama.</p>
      </div>
      <div className="flex gap-2">
        <Link href="/app/liderlik" className={`rounded-full px-5 py-2 font-extrabold shadow-sm ${!sameAge ? "bg-indigo-600 text-white" : "bg-white text-slate-600"}`}>
          Hamısı
        </Link>
        <Link href="/app/liderlik?qrup=yas" className={`rounded-full px-5 py-2 font-extrabold shadow-sm ${sameAge ? "bg-indigo-600 text-white" : "bg-white text-slate-600"}`}>
          Yalnız {ageGroupLabel(myGroup)}
        </Link>
      </div>
      <div className="overflow-hidden rounded-3xl bg-white shadow-md">
        {rows.length ? (
          rows.map((r, i) => (
            <div key={r.id} className={`flex items-center gap-3 border-b border-slate-50 px-5 py-3 ${r.id === profile.id ? "bg-amber-50" : ""}`}>
              <div className="w-10 text-center text-2xl font-black text-slate-400">{medal[i] ?? i + 1}</div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-3xl">{r.avatar}</div>
              <div className="flex-1">
                <div className="font-extrabold">
                  {r.name} {r.id === profile.id ? <span className="ml-1 rounded-full bg-amber-400 px-2 py-0.5 text-xs text-amber-950">Sən</span> : null}
                </div>
                <div className="text-xs font-bold text-slate-500">
                  {ageGroupLabel(r.grp)} · {r.gender === "qiz" ? "Qız" : "Oğlan"} · {r.plays} oyun
                </div>
              </div>
              <div className="text-right">
                <div className="text-xl font-black text-indigo-600">{r.pts}</div>
                <div className="text-xs font-bold text-slate-400">bal</div>
              </div>
            </div>
          ))
        ) : (
          <div className="p-10 text-center text-slate-500">
            Bu həftə hələ heç kim oynamayıb. İlk sən ol! <Link href="/app" className="font-extrabold text-indigo-600">Oynamağa başla →</Link>
          </div>
        )}
      </div>
    </div>
  );
}
