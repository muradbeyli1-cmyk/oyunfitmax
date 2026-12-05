import Link from "next/link";
import { appContext } from "@/lib/ctx";
import { GAME_MAP, SKILLS, testGames } from "@/lib/games";
import { ageFromBirth } from "@/lib/scoring";

export const metadata = { title: "Zəka testi – Oyunfit" };

export default async function TestPage() {
  const { profile } = await appContext();
  const list = testGames(ageFromBirth(profile.birthDate));
  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="rounded-[2rem] bg-gradient-to-r from-sky-500 to-indigo-600 p-8 text-white shadow-lg">
        <div className="text-6xl">🧪</div>
        <h1 className="mt-2 text-3xl font-black">Zəka (səviyyə təyini) testi</h1>
        <p className="mt-2 text-sky-100">
          {profile.name} üçün 5 bacarıq sahəsinin hər birindən bir oyun oynanılır (təxminən 5–8 dəqiqə). Nəticələr yaşıdlarla və {profile.gender === "qiz" ? "qız" : "oğlan"} normativi ilə müqayisə olunaraq hesabatda göstərilir.
        </p>
      </div>
      <div className="space-y-3">
        {list.map((k, i) => {
          const g = GAME_MAP[k];
          const sk = SKILLS[g.skill];
          return (
            <div key={k} className="flex items-center gap-4 rounded-3xl bg-white p-4 shadow-sm">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-600 font-black text-white">{i + 1}</div>
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl text-3xl" style={{ background: sk.soft }}>
                {g.icon}
              </div>
              <div className="flex-1">
                <div className="font-extrabold">{g.name}</div>
                <div className="text-xs font-bold" style={{ color: sk.color }}>
                  {sk.icon} {sk.name} · {g.abilities.join(", ")}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="text-center">
        <Link href={`/app/oyun/${list[0]}?test=1`} className="btn-primary text-lg">
          ▶ Testi başla
        </Link>
        <p className="mt-3 text-sm text-slate-500">Test bitdikdən sonra nəticələrə «Hesabat» səhifəsindən baxa bilərsən.</p>
      </div>
    </div>
  );
}
