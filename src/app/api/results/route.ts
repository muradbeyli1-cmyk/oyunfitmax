import { and, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { gameResults, gameProgress, profiles } from "@/db/schema";
import { getActiveProfile, getUser } from "@/lib/auth";
import { GAME_MAP } from "@/lib/games";
import { loadNorms, getNorm } from "@/lib/data";
import {
  ageFromBirth,
  bakuDay,
  calcPoints,
  calcScore,
  calcStars,
  clamp,
  nextLevel,
  peerFactor,
} from "@/lib/scoring";

export async function POST(req: Request) {
  const user = await getUser();
  if (!user) return Response.json({ ok: false, message: "Giriş tələb olunur." }, { status: 401 });
  const profile = await getActiveProfile(user.id);
  if (!profile) return Response.json({ ok: false, message: "Profil yoxdur." }, { status: 400 });

  const b = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const meta = GAME_MAP[String(b.gameKey)];
  if (!meta) return Response.json({ ok: false, message: "Oyun tapılmadı." }, { status: 404 });

  const correct = clamp(Math.round(Number(b.correct) || 0), 0, 1000);
  const wrong = clamp(Math.round(Number(b.wrong) || 0), 0, 1000);
  const target = clamp(Math.round(Number(b.target) || 1), 1, 1000);
  const durationSec = clamp(Math.round(Number(b.durationSec) || 0), 0, 3600);
  const planDate = b.planDate === bakuDay() ? bakuDay() : null;

  const [prog] = await db
    .select()
    .from(gameProgress)
    .where(and(eq(gameProgress.profileId, profile.id), eq(gameProgress.gameKey, meta.key)))
    .limit(1);
  const level = prog?.level ?? 1;
  const score = calcScore(correct, wrong, target);
  const points = calcPoints(score, level);
  const stars = calcStars(score);
  const newLevel = nextLevel(level, score);
  const coinsGain = stars * 5 + (score > 0 ? 1 : 0);

  await db.insert(gameResults).values({
    profileId: profile.id,
    gameKey: meta.key,
    skill: meta.skill,
    level,
    score,
    points,
    correct,
    wrong,
    durationSec,
    stars,
    planDate,
  });
  if (prog) {
    await db
      .update(gameProgress)
      .set({
        level: newLevel,
        plays: prog.plays + 1,
        bestScore: Math.max(prog.bestScore, score),
        bestPoints: Math.max(prog.bestPoints, points),
      })
      .where(eq(gameProgress.id, prog.id));
  } else {
    await db
      .insert(gameProgress)
      .values({ profileId: profile.id, gameKey: meta.key, level: newLevel, plays: 1, bestScore: score, bestPoints: points });
  }
  await db
    .update(profiles)
    .set({ coins: sql`${profiles.coins} + ${coinsGain}` })
    .where(eq(profiles.id, profile.id));

  const nm = await loadNorms();
  const peer = Math.round(getNorm(nm, ageFromBirth(profile.birthDate), profile.gender, meta.skill).mean * peerFactor(meta.key));

  return Response.json({
    ok: true,
    score,
    points,
    stars,
    level,
    newLevel,
    coinsGain,
    peerAvg: peer,
    bestScore: Math.max(prog?.bestScore ?? 0, score),
  });
}
