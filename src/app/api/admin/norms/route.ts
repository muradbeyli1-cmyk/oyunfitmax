import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { norms } from "@/db/schema";
import { getUser } from "@/lib/auth";
import { SKILL_ORDER } from "@/lib/games";
import { ensureNorms } from "@/lib/data";
import { defaultNorm, type Gender } from "@/lib/scoring";

export async function POST(req: Request) {
  const user = await getUser();
  if (!user || user.role !== "admin") return Response.json({ ok: false, message: "İcazə yoxdur." }, { status: 403 });
  await ensureNorms();
  const b = (await req.json().catch(() => ({}))) as Record<string, unknown>;

  if (b.action === "reset") {
    for (let age = 4; age <= 18; age++)
      for (const gender of ["oglan", "qiz"] as Gender[])
        for (const skill of SKILL_ORDER) {
          const d = defaultNorm(age, gender, skill);
          await db
            .update(norms)
            .set(d)
            .where(and(eq(norms.age, age), eq(norms.gender, gender), eq(norms.skill, skill)));
        }
    return Response.json({ ok: true });
  }

  const age = Number(b.age);
  const gender = String(b.gender);
  const skill = String(b.skill);
  const mean = Number(b.mean);
  const sd = Number(b.sd);
  if (!(age >= 4 && age <= 18) || !["oglan", "qiz"].includes(gender) || !SKILL_ORDER.includes(skill as never))
    return Response.json({ ok: false, message: "Parametrlər düzgün deyil." }, { status: 400 });
  if (!(mean >= 0 && mean <= 100) || !(sd >= 1 && sd <= 40))
    return Response.json({ ok: false, message: "Orta 0–100, sapma 1–40 arası olmalıdır." }, { status: 400 });
  await db
    .update(norms)
    .set({ mean, sd })
    .where(and(eq(norms.age, age), eq(norms.gender, gender), eq(norms.skill, skill)));
  return Response.json({ ok: true });
}
