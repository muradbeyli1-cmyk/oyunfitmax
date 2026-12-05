import { cookies } from "next/headers";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { users, profiles } from "@/db/schema";
import { PROFILE_COOKIE, createSession, destroySession, hashPassword, verifyPassword } from "@/lib/auth";
import { ensureSeed } from "@/lib/data";
import { ageFromBirth } from "@/lib/scoring";

const bad = (message: string, status = 400) => Response.json({ ok: false, message }, { status });

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as Record<string, string>;
  const action = body.action;

  if (action === "logout") {
    await destroySession();
    return Response.json({ ok: true });
  }

  await ensureSeed();
  const email = String(body.email ?? "").trim().toLowerCase();
  const password = String(body.password ?? "");
  if (!/^\S+@\S+\.\S+$/.test(email)) return bad("E-poçt ünvanı düzgün deyil.");

  if (action === "login") {
    const [u] = await db.select().from(users).where(eq(users.email, email)).limit(1);
    if (!u || !verifyPassword(password, u.passwordHash)) return bad("E-poçt və ya şifrə yanlışdır.", 401);
    await createSession(u.id);
    return Response.json({ ok: true });
  }

  if (action === "register") {
    const name = String(body.name ?? "").trim();
    const childName = String(body.childName ?? "").trim();
    const gender = body.gender;
    const birthDate = String(body.birthDate ?? "");
    if (name.length < 2) return bad("Adınızı daxil edin.");
    if (password.length < 6) return bad("Şifrə ən azı 6 simvol olmalıdır.");
    if (childName.length < 2) return bad("Uşağın adını daxil edin.");
    if (gender !== "oglan" && gender !== "qiz") return bad("Cinsi seçin.");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(birthDate) || isNaN(Date.parse(birthDate))) return bad("Doğum tarixi düzgün deyil.");
    const age = ageFromBirth(birthDate);
    if (age < 3 || age > 100) return bad("Doğum tarixi düzgün deyil (yaş 3–100 arası olmalıdır).");
    const [exists] = await db.select({ id: users.id }).from(users).where(eq(users.email, email)).limit(1);
    if (exists) return bad("Bu e-poçt artıq qeydiyyatdan keçib.", 409);
    const [u] = await db
      .insert(users)
      .values({ email, name, passwordHash: hashPassword(password), role: "parent" })
      .returning();
    const [p] = await db
      .insert(profiles)
      .values({ userId: u.id, name: childName, gender, birthDate, avatar: String(body.avatar || "🦊") })
      .returning();
    await createSession(u.id);
    (await cookies()).set(PROFILE_COOKIE, String(p.id), { path: "/", maxAge: 60 * 60 * 24 * 30 });
    return Response.json({ ok: true });
  }

  return bad("Naməlum əməliyyat.");
}
