import { cookies } from "next/headers";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { profiles } from "@/db/schema";
import { PROFILE_COOKIE, getUser } from "@/lib/auth";
import { ageFromBirth } from "@/lib/scoring";

const bad = (message: string, status = 400) => Response.json({ ok: false, message }, { status });

export async function POST(req: Request) {
  const user = await getUser();
  if (!user) return bad("Giriş tələb olunur.", 401);
  const b = (await req.json().catch(() => ({}))) as Record<string, string | number>;
  const action = String(b.action);
  const id = Number(b.id);
  const jar = await cookies();

  if (action === "select") {
    const [p] = await db.select().from(profiles).where(and(eq(profiles.id, id), eq(profiles.userId, user.id))).limit(1);
    if (!p) return bad("Profil tapılmadı.", 404);
    jar.set(PROFILE_COOKIE, String(p.id), { path: "/", maxAge: 60 * 60 * 24 * 30 });
    return Response.json({ ok: true });
  }

  if (action === "delete") {
    const all = await db.select().from(profiles).where(eq(profiles.userId, user.id));
    if (all.length <= 1) return bad("Ən azı bir profil qalmalıdır.");
    await db.delete(profiles).where(and(eq(profiles.id, id), eq(profiles.userId, user.id)));
    jar.delete(PROFILE_COOKIE);
    return Response.json({ ok: true });
  }

  if (action === "create" || action === "update") {
    const name = String(b.name ?? "").trim();
    const gender = String(b.gender);
    const birthDate = String(b.birthDate ?? "");
    const avatar = String(b.avatar || "🦊");
    if (name.length < 2) return bad("Adı daxil edin.");
    if (gender !== "oglan" && gender !== "qiz") return bad("Cinsi seçin.");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(birthDate) || isNaN(Date.parse(birthDate))) return bad("Doğum tarixi düzgün deyil.");
    const age = ageFromBirth(birthDate);
    if (age < 3 || age > 100) return bad("Doğum tarixi düzgün deyil (yaş 3–100 arası olmalıdır).");
    if (action === "create") {
      const [p] = await db.insert(profiles).values({ userId: user.id, name, gender, birthDate, avatar }).returning();
      jar.set(PROFILE_COOKIE, String(p.id), { path: "/", maxAge: 60 * 60 * 24 * 30 });
    } else {
      await db.update(profiles).set({ name, gender, birthDate, avatar }).where(and(eq(profiles.id, id), eq(profiles.userId, user.id)));
    }
    return Response.json({ ok: true });
  }
  return bad("Naməlum əməliyyat.");
}
