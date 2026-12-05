import ProfileManager from "@/components/ProfileManager";
import { getActiveProfile, getProfiles, requireUser } from "@/lib/auth";
import { ageFromBirth } from "@/lib/scoring";

export const metadata = { title: "Profillər – Oyunfit" };

export default async function ProfilesPage() {
  const user = await requireUser();
  const list = await getProfiles(user.id);
  const active = await getActiveProfile(user.id);
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-3xl font-black">👨‍👩‍👧 Uşaq profilləri</h1>
        <p className="text-slate-600">
          Salam, <b>{user.name}</b>! Hər uşaq üçün ayrıca profil yarat. Normativ uşağın <b>yaşına və cinsinə</b> görə müəyyən edilir.
        </p>
      </div>
      <ProfileManager
        profiles={list.map((p) => ({ id: p.id, name: p.name, gender: p.gender, birthDate: p.birthDate, avatar: p.avatar, coins: p.coins, age: ageFromBirth(p.birthDate) }))}
        activeId={active?.id ?? null}
      />
    </div>
  );
}
