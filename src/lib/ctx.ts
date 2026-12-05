import { redirect } from "next/navigation";
import { getActiveProfile, requireUser } from "./auth";

/** Giriş etmiş istifadəçi və aktiv uşaq profili (yoxdursa profil yaratma səhifəsinə yönləndirir) */
export async function appContext() {
  const user = await requireUser();
  const profile = await getActiveProfile(user.id);
  if (!profile) redirect("/app/profil");
  return { user, profile };
}
