"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

type P = { id: number; name: string; avatar: string };
const LINKS = [
  { href: "/app", label: "🏠 Ana səhifə" },
  { href: "/app/oyunlar", label: "🎮 Oyunlar" },
  { href: "/app/test", label: "🧪 Zəka testi" },
  { href: "/app/hesabat", label: "📊 Hesabat" },
  { href: "/app/normativ", label: "📐 Normativ" },
  { href: "/app/liderlik", label: "🏆 Liderlər" },
  { href: "/app/profil", label: "👨‍👩‍👧 Profillər" },
];

export default function AppNav({ profiles, activeId, coins, userName }: { profiles: P[]; activeId: number | null; coins: number; userName: string }) {
  const path = usePathname();
  const router = useRouter();
  const select = async (id: number) => {
    await fetch("/api/profiles", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "select", id }) });
    router.refresh();
  };
  const logout = async () => {
    await fetch("/api/auth", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "logout" }) });
    router.push("/");
    router.refresh();
  };
  return (
    <header className="sticky top-0 z-30 border-b border-indigo-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2">
        <Link href="/app" className="flex items-center gap-2 text-2xl font-black text-indigo-600">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-xl text-white">🧠</span>
          Oyunfit
        </Link>
        <nav className="order-3 flex w-full gap-1 overflow-x-auto lg:order-none lg:w-auto lg:flex-1">
          {LINKS.map((l) => {
            const active = l.href === "/app" ? path === "/app" : path.startsWith(l.href);
            return (
              <Link key={l.href} href={l.href} className={`whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-bold transition ${active ? "bg-indigo-600 text-white" : "text-slate-600 hover:bg-indigo-50"}`}>
                {l.label}
              </Link>
            );
          })}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-extrabold text-amber-700" title="Sikkələr">
            🪙 {coins}
          </span>
          {profiles.length ? (
            <select
              value={activeId ?? ""}
              onChange={(e) => select(Number(e.target.value))}
              className="rounded-full border-2 border-indigo-100 bg-white px-3 py-1.5 text-sm font-bold text-slate-700"
              aria-label="Profil seç"
            >
              {profiles.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.avatar} {p.name}
                </option>
              ))}
            </select>
          ) : null}
          <button onClick={logout} className="rounded-full bg-slate-100 px-3 py-1.5 text-sm font-bold text-slate-600 hover:bg-rose-50 hover:text-rose-600" title={userName}>
            Çıxış
          </button>
        </div>
      </div>
    </header>
  );
}
