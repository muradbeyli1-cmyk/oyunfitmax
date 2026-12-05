import type { Skill } from "./games";

export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

export type Gender = "oglan" | "qiz";
export const GENDER_LABEL: Record<Gender, string> = { oglan: "Oğlan", qiz: "Qız" };

/** Oyun nəticəsinin 0–100 arası xalı */
export function calcScore(correct: number, wrong: number, target: number) {
  if (target <= 0) return 0;
  return clamp(Math.round((100 * (correct - 0.5 * wrong)) / target), 0, 100);
}
/** Səviyyə əmsalı ilə "Bal" – normativlərlə müqayisə bu göstərici ilə aparılır */
export const levelWeight = (level: number) => 0.5 + 0.05 * level;
export const calcPoints = (score: number, level: number) => Math.round(score * levelWeight(level));
export const calcStars = (score: number) => (score >= 85 ? 3 : score >= 60 ? 2 : score >= 30 ? 1 : 0);
export const nextLevel = (level: number, score: number) =>
  score >= 75 ? Math.min(10, level + 1) : score < 35 ? Math.max(1, level - 1) : level;

/** Bakı vaxtı ilə (UTC+4) gün açarı: YYYY-MM-DD */
export function bakuDay(d: Date = new Date()) {
  return new Date(d.getTime() + 4 * 3600 * 1000).toISOString().slice(0, 10);
}
export function addDays(key: string, n: number) {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10);
}
export function weekStart(key: string) {
  const [y, m, d] = key.split("-").map(Number);
  const dow = (new Date(Date.UTC(y, m - 1, d)).getUTCDay() + 6) % 7; // 0 = bazar ertəsi
  return addDays(key, -dow);
}

export function ageFromBirth(birth: string, now: Date = new Date()) {
  const [y, m, d] = birth.split("-").map(Number);
  let age = now.getFullYear() - y;
  if (now.getMonth() + 1 < m || (now.getMonth() + 1 === m && now.getDate() < d)) age--;
  return Math.max(0, age);
}
/** 4–17 yaş ayrı-ayrı, 18+ "Böyüklər" qrupu */
export const ageGroup = (age: number) => clamp(age, 4, 18);
export const ageGroupLabel = (g: number) => (g >= 18 ? "Böyüklər (18+)" : `${g} yaş`);

export function normalCdf(z: number) {
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989423 * Math.exp((-z * z) / 2);
  const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  return z > 0 ? 1 - p : p;
}

/**
 * Standart normativ: yaşa və cinsə görə bacarıq üzrə orta bal və standart sapma.
 * Cinsə görə fərqlər (oğlan / qız) hər bacarıq üçün ayrıca müəyyən edilib
 * və admin tərəfindən "Normativ" səhifəsində dəyişdirilə bilər.
 */
const GENDER_DELTA: Record<Gender, Record<Skill, number>> = {
  oglan: { dikkat: -0.5, hafiza: -1, gorsel: 1.5, sozel: -2, mantiq: 1 },
  qiz: { dikkat: 1, hafiza: 1.5, gorsel: -1, sozel: 2, mantiq: -1 },
};
export function defaultNorm(age: number, gender: Gender, skill: Skill) {
  const a = Math.min(age, 17);
  const base = age >= 18 ? 63 : 34 + 2.2 * (a - 4);
  const sd = age >= 18 ? 9.5 : 13 - 0.25 * (a - 4);
  return { mean: Math.round((base + GENDER_DELTA[gender][skill]) * 10) / 10, sd: Math.round(sd * 10) / 10 };
}

export function rate(z: number | null): { label: string; tone: string; color: string } {
  if (z === null) return { label: "Məlumat yetərli deyil", tone: "none", color: "#94a3b8" };
  if (z >= 1) return { label: "Yaşıdlarından çox yüksək", tone: "great", color: "#16a34a" };
  if (z >= 0.35) return { label: "Yaşıdlarından yüksək", tone: "good", color: "#65a30d" };
  if (z > -0.35) return { label: "Yaşıdları ilə eyni səviyyədə", tone: "avg", color: "#0ea5e9" };
  if (z > -1) return { label: "Yaşıdlarından bir az geridə", tone: "low", color: "#f59e0b" };
  return { label: "İnkişaf etdirilməlidir", tone: "weak", color: "#ef4444" };
}

export function peerFactor(key: string) {
  let h = 0;
  for (const ch of key) h = (h * 31 + ch.charCodeAt(0)) % 997;
  return 0.92 + (h % 17) / 100;
}

export const fmtMinutes = (sec: number) => {
  const m = Math.round(sec / 60);
  return m < 60 ? `${m} dəq` : `${Math.floor(m / 60)} saat ${m % 60} dəq`;
};
