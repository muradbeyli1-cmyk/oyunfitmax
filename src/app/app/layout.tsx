import type { ReactNode } from "react";
import AppNav from "@/components/AppNav";
import { getActiveProfile, getProfiles, requireUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function AppLayout({ children }: { children: ReactNode }) {
  const user = await requireUser();
  const profiles = await getProfiles(user.id);
  const active = await getActiveProfile(user.id);
  return (
    <div className="min-h-screen">
      <AppNav
        profiles={profiles.map((p) => ({ id: p.id, name: p.name, avatar: p.avatar }))}
        activeId={active?.id ?? null}
        coins={active?.coins ?? 0}
        userName={user.name}
      />
      <main className="mx-auto max-w-6xl px-4 py-6">{children}</main>
    </div>
  );
}
