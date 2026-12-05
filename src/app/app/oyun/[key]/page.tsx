import { notFound } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { gameProgress } from "@/db/schema";
import GameRunner from "@/components/GameRunner";
import { appContext } from "@/lib/ctx";
import { GAME_MAP, testGames } from "@/lib/games";
import { getNorm, getPlan, loadNorms } from "@/lib/data";
import { ageFromBirth, bakuDay, peerFactor } from "@/lib/scoring";

export default async function GamePage({
  params,
  searchParams,
}: {
  params: Promise<{ key: string }>;
  searchParams: Promise<{ plan?: string; test?: string }>;
}) {
  const { key } = await params;
  const sp = await searchParams;
  const meta = GAME_MAP[key];
  if (!meta) notFound();
  const { profile } = await appContext();
  const [prog] = await db
    .select()
    .from(gameProgress)
    .where(and(eq(gameProgress.profileId, profile.id), eq(gameProgress.gameKey, key)))
    .limit(1);
  const nm = await loadNorms();
  const peerAvg = Math.round(getNorm(nm, ageFromBirth(profile.birthDate), profile.gender, meta.skill).mean * peerFactor(key));

  let planDate: string | null = null;
  let nextHref: string | null = null;
  let nextLabel = "Növbəti oyun";
  const step = Number(sp.test);
  if (step >= 1 && step <= 5) {
    // Zəka testi rejimi
    const list = testGames(ageFromBirth(profile.birthDate));
    const ord = ["", "1-ci", "2-ci", "3-cü", "4-cü", "5-ci"];
    nextLabel = step < 5 ? `Testin ${ord[step + 1]} mərhələsi` : "Test nəticələrinə bax";
    nextHref = step < 5 ? `/app/oyun/${list[step]}?test=${step + 1}` : "/app/hesabat";
  } else if (sp.plan === bakuDay()) {
    planDate = sp.plan;
    const plan = await getPlan(profile);
    const idx = plan.items.findIndex((i) => i.key === key);
    if (idx >= 0) {
      const after = plan.items.slice(idx + 1).find((i) => !i.done);
      const before = plan.items.slice(0, idx).find((i) => !i.done);
      const nk = (after ?? before)?.key ?? null;
      if (nk) nextHref = `/app/oyun/${nk}?plan=${planDate}`;
    }
  }
  return (
    <GameRunner
      gameKey={meta.key}
      name={meta.name}
      icon={meta.icon}
      skill={meta.skill}
      abilities={meta.abilities}
      desc={meta.desc}
      how={meta.how}
      level={prog?.level ?? 1}
      plays={prog?.plays ?? 0}
      bestScore={prog?.bestScore ?? 0}
      peerAvg={peerAvg}
      planDate={planDate}
      nextHref={nextHref}
      nextLabel={nextLabel}
    />
  );
}
