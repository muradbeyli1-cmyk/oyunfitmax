"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ProfileFields, type ProfileValue } from "./ProfileFields";

export default function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [child, setChild] = useState<ProfileValue>({ name: "", gender: "", birthDate: "", avatar: "🦊" });
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr("");
    setBusy(true);
    try {
      const body =
        mode === "login"
          ? { action: "login", email, password }
          : { action: "register", name, email, password, childName: child.name, gender: child.gender, birthDate: child.birthDate, avatar: child.avatar };
      const r = await fetch("/api/auth", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const d = await r.json();
      if (!d.ok) {
        setErr(d.message || "Xəta baş verdi");
        setBusy(false);
        return;
      }
      router.push("/app");
      router.refresh();
    } catch {
      setErr("Serverlə əlaqə qurulmadı. Yenidən cəhd edin.");
      setBusy(false);
    }
  };

  const input = "w-full rounded-2xl border-2 border-slate-200 px-4 py-3 outline-none focus:border-indigo-400";
  return (
    <form onSubmit={submit} className="space-y-4">
      {mode === "register" ? (
        <label className="block">
          <span className="mb-1 block text-sm font-bold text-slate-600">Adınız (valideyn / müəllim)</span>
          <input value={name} onChange={(e) => setName(e.target.value)} className={input} placeholder="Ad Soyad" />
        </label>
      ) : null}
      <label className="block">
        <span className="mb-1 block text-sm font-bold text-slate-600">E-poçt</span>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={input} placeholder="ad@nümunə.az" autoComplete="email" />
      </label>
      <label className="block">
        <span className="mb-1 block text-sm font-bold text-slate-600">Şifrə</span>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className={input} placeholder="••••••" autoComplete={mode === "login" ? "current-password" : "new-password"} />
      </label>
      {mode === "register" ? (
        <div className="rounded-3xl bg-indigo-50 p-4">
          <div className="mb-3 font-extrabold text-indigo-700">🧒 Oynayacaq uşağın məlumatları</div>
          <ProfileFields value={child} onChange={setChild} />
        </div>
      ) : null}
      {err ? <div className="rounded-2xl bg-rose-50 px-4 py-3 text-sm font-bold text-rose-600">{err}</div> : null}
      <button disabled={busy} className="btn-primary w-full text-lg disabled:opacity-60">
        {busy ? "Gözləyin…" : mode === "login" ? "Daxil ol" : "Qeydiyyatdan keç"}
      </button>
      <p className="text-center text-sm text-slate-500">
        {mode === "login" ? (
          <>
            Hesabın yoxdur?{" "}
            <Link href="/qeydiyyat" className="font-bold text-indigo-600 hover:underline">
              Qeydiyyatdan keç
            </Link>
          </>
        ) : (
          <>
            Artıq hesabın var?{" "}
            <Link href="/giris" className="font-bold text-indigo-600 hover:underline">
              Daxil ol
            </Link>
          </>
        )}
      </p>
    </form>
  );
}
