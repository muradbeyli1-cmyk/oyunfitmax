import Link from "next/link";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { gameProgress } from "@/db/schema";
import { appContext } from "@/lib/ctx";
import { GAMES, SKILLS, SKILL_ORDER, type Skill } from "@/lib/games";

export const metadata = { title: "Oyunlar – Oyunfit" };

export default async function GamesPage({ searchParams }: { searchParams: Promise<{ bacariq?: string }> }) {
  const { profile } = await appContext();
  const sp = await searchParams;
  const filter = SKILL_ORDER.includes(sp.bacariq as Skill) ? (sp.bacariq as Skill) : null;
  const prog = await db.select().from(gameProgress).where(eq(gameProgress.profileId, profile.id));
  const pm = new Map(prog.map((p) => [p.gameKey, p]));
  const list = GAMES.filter((g) => !filter || g.skill === filter);

  return (
    <div>
      <h1 className="text-3xl font-black">🎮 Bütün oyunlar</h1>
      <p className="text-slate-600">Cəmi {GAMES.length} oyun. İstədiyin oyunu seçib istənilən vaxt oyna – nəticələr hesabata əlavə olunur.</p>
      <div className="my-5 flex flex-wrap gap-2">
        <Link href="/app/oyunlar" className={`rounded-full px-4 py-2 text-sm font-extrabold ${!filter ? "bg-indigo-600 text-white" : "bg-white text-slate-600 shadow-sm hover:bg-indigo-50"}`}>
          Hamısı ({GAMES.length})
        </Link>
        {SKILL_ORDER.map((s) => (
          <Link
            key={s}
            href={`/app/oyunlar?bacariq=${s}`}
            className="rounded-full px-4 py-2 text-sm font-extrabold shadow-sm"
            style={filter === s ? { background: SKILLS[s].color, color: "#fff" } : { background: "#fff", color: SKILLS[s].color }}
          >
            {SKILLS[s].icon} {SKILLS[s].name} ({GAMES.filter((g) => g.skill === s).length})
          </Link>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((g) => {
          const sk = SKILLS[g.skill];
          const p = pm.get(g.key);
          return (
            <Link key={g.key} href={`/app/oyun/${g.key}`} className="group rounded-3xl bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="flex items-center gap-4">
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-4xl transition group-hover:scale-110" style={{ background: sk.soft }}>
                  {g.icon}
                </span>
                <div className="min-w-0">
                  <div className="text-lg font-black leading-tight">{g.name}</div>
                  <div className="text-xs font-extrabold" style={{ color: sk.color }}>
                    {sk.icon} {sk.name}
                  </div>
                </div>
              </div>
              <p className="mt-3 text-sm text-slate-600">{g.desc}</p>
              <p className="mt-2 text-xs text-slate-500">
                <b>Gəlişdirir:</b> {g.abilities.join(", ")}
              </p>
              <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-bold">
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-indigo-600">Səviyyə {p?.level ?? 1}</span>
                <span className="text-slate-500">{p ? `Ən yaxşı: ${p.bestScore} · ${p.plays}× oynanıb` : "Hələ oynanmayıb"}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
