import { and, asc, eq, gte, sql } from "drizzle-orm";
import { db } from "@/db";
import { norms, gameResults, gameProgress, dailyPlans, profiles, users } from "@/db/schema";
import { GAMES, GAME_MAP, SKILL_ORDER, type Skill } from "./games";
import {
  addDays,
  ageFromBirth,
  ageGroup,
  ageGroupLabel,
  bakuDay,
  defaultNorm,
  normalCdf,
  peerFactor,
  rate,
  weekStart,
  type Gender,
} from "./scoring";
import { hashPassword, type Profile } from "./auth";

/* ───────── Normativlər ───────── */
let normsReady = false;
export async function ensureNorms() {
  if (normsReady) return;
  const [row] = await db.select({ c: sql<number>`count(*)::int` }).from(norms);
  if (row.c < 150) {
    const rows: (typeof norms.$inferInsert)[] = [];
    for (let age = 4; age <= 18; age++)
      for (const gender of ["oglan", "qiz"] as Gender[])
        for (const skill of SKILL_ORDER) rows.push({ age, gender, skill, ...defaultNorm(age, gender, skill) });
    await db.insert(norms).values(rows).onConflictDoNothing();
  }
  normsReady = true;
}

export type NormMap = Map<string, { mean: number; sd: number }>;
export async function loadNorms(): Promise<NormMap> {
  await ensureNorms();
  const rows = await db.select().from(norms);
  return new Map(rows.map((r) => [`${r.age}|${r.gender}|${r.skill}`, { mean: r.mean, sd: r.sd }]));
}
export function getNorm(map: NormMap, age: number, gender: string, skill: Skill) {
  const g = ageGroup(age);
  return map.get(`${g}|${gender}|${skill}`) ?? defaultNorm(g, gender as Gender, skill);
}

/* ───────── İlkin istifadəçi ───────── */
export async function ensureSeed() {
  const [row] = await db.select({ c: sql<number>`count(*)::int` }).from(users);
  if (row.c > 0) return;
  const [u] = await db
    .insert(users)
    .values({ email: "admin@oyunfit.az", passwordHash: hashPassword("admin1234"), name: "Admin", role: "admin" })
    .returning();
  await db.insert(profiles).values({ userId: u.id, name: "Aysel", gender: "qiz", birthDate: "2016-05-12", avatar: "🦄" });
}

/* ───────── Gündəlik plan ───────── */
export async function getPlan(profile: Profile) {
  const today = bakuDay();
  const age = ageFromBirth(profile.birthDate);
  const existing = await db
    .select()
    .from(dailyPlans)
    .where(and(eq(dailyPlans.profileId, profile.id), eq(dailyPlans.planDate, today)))
    .limit(1);
  let keys: string[];
  if (existing[0]) {
    keys = JSON.parse(existing[0].gameKeys) as string[];
  } else {
    const prog = await db.select().from(gameProgress).where(eq(gameProgress.profileId, profile.id));
    const plays = new Map(prog.map((p) => [p.gameKey, p.plays]));
    const count = age < 6 ? 6 : 10;
    const pool = GAMES.filter((g) => age >= 6 || g.pre);
    const perSkill = SKILL_ORDER.map((s) => {
      const list = pool.filter((g) => g.skill === s).map((g) => ({ g, r: (plays.get(g.key) ?? 0) + Math.random() * 1.5 }));
      list.sort((a, b) => a.r - b.r);
      return list.map((x) => x.g.key);
    });
    keys = [];
    let i = 0;
    while (keys.length < count && i < 20) {
      for (const list of perSkill) {
        if (keys.length < count && list[i]) keys.push(list[i]);
      }
      i++;
    }
    await db.insert(dailyPlans).values({ profileId: profile.id, planDate: today, gameKeys: JSON.stringify(keys) }).onConflictDoNothing();
  }
  const done = await db
    .select({ gameKey: gameResults.gameKey, stars: gameResults.stars, score: gameResults.score })
    .from(gameResults)
    .where(and(eq(gameResults.profileId, profile.id), eq(gameResults.planDate, today)));
  return {
    date: today,
    items: keys
      .filter((k) => GAME_MAP[k])
      .map((k) => {
        const d = done.filter((x) => x.gameKey === k);
        return { key: k, done: d.length > 0, stars: d.length ? Math.max(...d.map((x) => x.stars)) : 0 };
      }),
  };
}

/* ───────── Hesabat ───────── */
const avg = (a: number[]) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0);
const r1 = (n: number) => Math.round(n * 10) / 10;

export type SkillStat = {
  skill: Skill;
  plays: number;
  avgPoints: number | null;
  normMean: number;
  normSd: number;
  z: number | null;
  percentile: number | null;
  label: string;
  color: string;
};
export type TimePoint = { label: string; plays: number; overall: number | null; skills: Record<Skill, number | null> };

export async function buildReport(profile: Profile) {
  const nm = await loadNorms();
  const age = ageFromBirth(profile.birthDate);
  const grp = ageGroup(age);
  const rows = await db
    .select()
    .from(gameResults)
    .where(eq(gameResults.profileId, profile.id))
    .orderBy(asc(gameResults.playedAt));
  const progress = await db.select().from(gameProgress).where(eq(gameProgress.profileId, profile.id));

  const skills: SkillStat[] = SKILL_ORDER.map((skill) => {
    const rs = rows.filter((r) => r.skill === skill);
    const last = rs.slice(-20);
    const a = last.length >= 1 ? r1(avg(last.map((r) => r.points))) : null;
    const n = getNorm(nm, age, profile.gender, skill);
    const z = a === null ? null : (a - n.mean) / n.sd;
    const rt = rate(rs.length >= 3 ? z : null);
    return {
      skill,
      plays: rs.length,
      avgPoints: a,
      normMean: n.mean,
      normSd: n.sd,
      z: z === null ? null : r1(z * 100) / 100,
      percentile: z === null || rs.length < 3 ? null : Math.round(normalCdf(z) * 100),
      label: rt.label,
      color: rt.color,
    };
  });

  const withData = skills.filter((s) => s.avgPoints !== null && s.plays >= 3);
  const overallAvg = withData.length ? r1(avg(withData.map((s) => s.avgPoints as number))) : null;
  const overallNorm = r1(avg(skills.map((s) => s.normMean)));
  const overallZ = withData.length ? avg(withData.map((s) => s.z as number)) : null;
  const overallRate = rate(overallZ);

  // Zehni yaş: eyni cinsdən olan normativ ortalamaların hansı yaşa uyğun gəldiyi
  let mentalAge: number | null = null;
  if (overallAvg !== null) {
    const curve: [number, number][] = [];
    for (let a = 4; a <= 18; a++) curve.push([a, avg(SKILL_ORDER.map((s) => getNorm(nm, a, profile.gender, s).mean))]);
    if (overallAvg <= curve[0][1]) mentalAge = 4;
    else if (overallAvg >= curve[curve.length - 1][1]) mentalAge = 18;
    else
      for (let i = 0; i < curve.length - 1; i++) {
        const [a0, v0] = curve[i];
        const [, v1] = curve[i + 1];
        if (overallAvg >= v0 && overallAvg <= v1) mentalAge = r1(a0 + (overallAvg - v0) / (v1 - v0));
      }
  }

  // Zaman qrafikləri
  const dayOf = (d: Date) => bakuDay(d);
  const today = bakuDay();
  const mk = (keys: string[], labelOf: (k: string) => string, keyOf: (day: string) => string): TimePoint[] =>
    keys.map((k) => {
      const rs = rows.filter((r) => keyOf(dayOf(r.playedAt)) === k);
      const sk = {} as Record<Skill, number | null>;
      for (const s of SKILL_ORDER) {
        const x = rs.filter((r) => r.skill === s);
        sk[s] = x.length ? r1(avg(x.map((r) => r.points))) : null;
      }
      return { label: labelOf(k), plays: rs.length, overall: rs.length ? r1(avg(rs.map((r) => r.points))) : null, skills: sk };
    });
  const short = (k: string) => `${k.slice(8, 10)}.${k.slice(5, 7)}`;
  const daily = mk(Array.from({ length: 14 }, (_, i) => addDays(today, i - 13)), short, (d) => d);
  const wk0 = weekStart(today);
  const weekly = mk(Array.from({ length: 8 }, (_, i) => addDays(wk0, (i - 7) * 7)), short, weekStart);
  const MONTHS = ["Yan", "Fev", "Mar", "Apr", "May", "İyn", "İyl", "Avq", "Sen", "Okt", "Noy", "Dek"];
  const monthKeys: string[] = [];
  {
    let y = Number(today.slice(0, 4));
    let m = Number(today.slice(5, 7));
    for (let i = 0; i < 6; i++) {
      monthKeys.unshift(`${y}-${String(m).padStart(2, "0")}`);
      m--;
      if (m === 0) {
        m = 12;
        y--;
      }
    }
  }
  const monthly = mk(monthKeys, (k) => MONTHS[Number(k.slice(5, 7)) - 1], (d) => d.slice(0, 7));

  // Oyunlar üzrə
  const games = progress
    .filter((p) => GAME_MAP[p.gameKey])
    .map((p) => {
      const rs = rows.filter((r) => r.gameKey === p.gameKey);
      const last = rs[rs.length - 1];
      const meta = GAME_MAP[p.gameKey];
      const n = getNorm(nm, age, profile.gender, meta.skill);
      return {
        key: p.gameKey,
        plays: p.plays,
        level: p.level,
        bestScore: p.bestScore,
        avgScore: Math.round(avg(rs.slice(-5).map((r) => r.score))),
        avgPoints: r1(avg(rs.slice(-5).map((r) => r.points))),
        peerAvg: Math.round(n.mean * peerFactor(p.gameKey)),
        last: last ? dayOf(last.playedAt) : "",
      };
    })
    .sort((a, b) => b.plays - a.plays);

  // Ardıcıl gün (streak)
  const days = new Set(rows.map((r) => dayOf(r.playedAt)));
  let streak = 0;
  let cur = days.has(today) ? today : addDays(today, -1);
  while (days.has(cur)) {
    streak++;
    cur = addDays(cur, -1);
  }

  const ranked = [...withData].sort((a, b) => (b.z as number) - (a.z as number));
  return {
    age,
    grp,
    ageLabel: ageGroupLabel(grp),
    skills,
    overall: { avg: overallAvg, norm: overallNorm, z: overallZ, label: overallRate.label, color: overallRate.color },
    mentalAge,
    timeline: { daily, weekly, monthly },
    games,
    totals: {
      plays: rows.length,
      seconds: rows.reduce((s, r) => s + r.durationSec, 0),
      activeDays: days.size,
      streak,
      stars: rows.reduce((s, r) => s + r.stars, 0),
      coins: profile.coins,
    },
    strong: ranked[0]?.skill ?? null,
    weak: ranked.length > 1 ? ranked[ranked.length - 1].skill : null,
  };
}

/* ───────── Liderlər cədvəli ───────── */
export async function leaderboard(groupFilter: number | null) {
  const since = new Date(Date.now() - 7 * 24 * 3600 * 1000);
  const rows = await db
    .select({
      id: profiles.id,
      name: profiles.name,
      avatar: profiles.avatar,
      birthDate: profiles.birthDate,
      gender: profiles.gender,
      pts: sql<number>`coalesce(sum(${gameResults.points}),0)::int`,
      plays: sql<number>`count(${gameResults.id})::int`,
    })
    .from(gameResults)
    .innerJoin(profiles, eq(gameResults.profileId, profiles.id))
    .where(gte(gameResults.playedAt, since))
    .groupBy(profiles.id)
    .orderBy(sql`sum(${gameResults.points}) desc`)
    .limit(200);
  const list = rows
    .map((r) => ({ ...r, grp: ageGroup(ageFromBirth(r.birthDate)) }))
    .filter((r) => groupFilter === null || r.grp === groupFilter);
  return list.slice(0, 30);
}
