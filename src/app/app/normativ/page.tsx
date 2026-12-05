import Link from "next/link";
import { appContext } from "@/lib/ctx";
import { getNorm, loadNorms } from "@/lib/data";
import { SKILLS, SKILL_ORDER } from "@/lib/games";
import { ageFromBirth, ageGroup, ageGroupLabel } from "@/lib/scoring";
import NormEditor from "@/components/NormEditor";

export const metadata = { title: "Normativ – Oyunfit" };

export default async function NormPage({ searchParams }: { searchParams: Promise<{ cins?: string }> }) {
  const { user, profile } = await appContext();
  const sp = await searchParams;
  const gender = sp.cins === "qiz" || sp.cins === "oglan" ? sp.cins : profile.gender;
  const nm = await loadNorms();
  const myGroup = ageGroup(ageFromBirth(profile.birthDate));
  const ages = Array.from({ length: 15 }, (_, i) => 4 + i);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black">📐 Normativ cədvəli</h1>
        <p className="text-slate-600">
          Hər bacarıq üzrə yaşa və cinsə görə <b>orta bal ± standart sapma</b>. Uşağın nəticəsi məhz öz yaşı və cinsi üzrə normativlə müqayisə olunur.
        </p>
      </div>
      <div className="flex gap-2">
        {(
          [
            ["oglan", "👦 Oğlan normativi"],
            ["qiz", "👧 Qız normativi"],
          ] as const
        ).map(([k, l]) => (
          <Link key={k} href={`/app/normativ?cins=${k}`} className={`rounded-full px-5 py-2 font-extrabold shadow-sm ${gender === k ? "bg-indigo-600 text-white" : "bg-white text-slate-600 hover:bg-indigo-50"}`}>
            {l}
          </Link>
        ))}
      </div>

      <div className="overflow-x-auto rounded-3xl bg-white p-4 shadow-md">
        <table className="w-full min-w-[640px] text-center text-sm">
          <thead>
            <tr className="border-b-2 border-slate-100">
              <th className="py-3 text-left">Yaş qrupu</th>
              {SKILL_ORDER.map((s) => (
                <th key={s} className="py-3" style={{ color: SKILLS[s].color }}>
                  {SKILLS[s].icon} {SKILLS[s].name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ages.map((a) => {
              const mine = a === myGroup && gender === profile.gender;
              return (
                <tr key={a} className={`border-b border-slate-50 ${mine ? "bg-amber-50 font-bold" : ""}`}>
                  <td className="py-2 text-left font-extrabold">
                    {ageGroupLabel(a)} {mine ? <span className="ml-1 rounded-full bg-amber-400 px-2 py-0.5 text-xs text-amber-950">{profile.name}</span> : null}
                  </td>
                  {SKILL_ORDER.map((s) => {
                    const n = getNorm(nm, a, gender, s);
                    return (
                      <td key={s}>
                        {n.mean} <span className="text-xs text-slate-400">± {n.sd}</span>
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl bg-white p-5 shadow-md">
          <h2 className="mb-2 text-lg font-black">Qiymətləndirmə şkalası</h2>
          <table className="w-full text-sm">
            <tbody>
              {[
                ["z ≥ +1,00", "Yaşıdlarından çox yüksək", "#16a34a"],
                ["+0,35 … +1,00", "Yaşıdlarından yüksək", "#65a30d"],
                ["−0,35 … +0,35", "Yaşıdları ilə eyni səviyyədə", "#0ea5e9"],
                ["−1,00 … −0,35", "Yaşıdlarından bir az geridə", "#f59e0b"],
                ["z ≤ −1,00", "İnkişaf etdirilməlidir", "#ef4444"],
              ].map(([a, b, c]) => (
                <tr key={a} className="border-b border-slate-50">
                  <td className="py-2 font-mono text-xs text-slate-500">{a}</td>
                  <td className="py-2 font-bold" style={{ color: c }}>
                    ● {b}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-2 text-xs text-slate-500">z = (uşağın balı − normativ orta) ÷ standart sapma</p>
        </div>
        <div className="rounded-3xl bg-white p-5 text-sm text-slate-600 shadow-md">
          <h2 className="mb-2 text-lg font-black text-slate-800">Cinsə görə fərqlər</h2>
          <p>
            Normativlər oğlan və qız üçün ayrıca müəyyən edilib. Məsələn, sözlü zəka və yaddaş üzrə qızların, vizual zəka və məntiq üzrə oğlanların normativ ortalaması bir qədər fərqlənir. Bu fərqlər uşağın nəticəsinin ədalətli müqayisə olunması üçün nəzərə alınır.
          </p>
          <p className="mt-2">18 və yuxarı yaşlar «Böyüklər» qrupunda birləşdirilir, 4–17 yaş isə hər yaş üçün ayrıca qiymətləndirilir.</p>
        </div>
      </div>

      {user.role === "admin" ? <NormEditor /> : null}
    </div>
  );
}
