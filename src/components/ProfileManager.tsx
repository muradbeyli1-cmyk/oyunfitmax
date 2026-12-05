"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ProfileFields, type ProfileValue } from "./ProfileFields";

type P = { id: number; name: string; gender: string; birthDate: string; avatar: string; coins: number; age: number };

export default function ProfileManager({ profiles, activeId }: { profiles: P[]; activeId: number | null }) {
  const router = useRouter();
  const [editing, setEditing] = useState<number | "new" | null>(profiles.length ? null : "new");
  const [val, setVal] = useState<ProfileValue>({ name: "", gender: "", birthDate: "", avatar: "🦊" });
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const call = async (body: Record<string, unknown>) => {
    setBusy(true);
    setErr("");
    const r = await fetch("/api/profiles", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const d = await r.json();
    setBusy(false);
    if (!d.ok) {
      setErr(d.message || "Xəta");
      return false;
    }
    router.refresh();
    return true;
  };
  const startEdit = (p: P | "new") => {
    setErr("");
    if (p === "new") {
      setVal({ name: "", gender: "", birthDate: "", avatar: "🦊" });
      setEditing("new");
    } else {
      setVal({ name: p.name, gender: p.gender as "oglan" | "qiz", birthDate: p.birthDate, avatar: p.avatar });
      setEditing(p.id);
    }
  };
  const save = async () => {
    const ok = await call(editing === "new" ? { action: "create", ...val } : { action: "update", id: editing, ...val });
    if (ok) setEditing(null);
  };

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {profiles.map((p) => (
        <div key={p.id} className={`rounded-3xl border-4 bg-white p-5 shadow-sm ${p.id === activeId ? "border-indigo-400" : "border-transparent"}`}>
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-4xl">{p.avatar}</div>
            <div className="flex-1">
              <div className="text-xl font-black">{p.name}</div>
              <div className="text-sm font-bold text-slate-500">
                {p.gender === "qiz" ? "👧 Qız" : "👦 Oğlan"} · {p.age} yaş · 🪙 {p.coins}
              </div>
            </div>
            {p.id === activeId ? <span className="rounded-full bg-indigo-600 px-3 py-1 text-xs font-bold text-white">Aktiv</span> : null}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {p.id !== activeId ? (
              <button onClick={() => call({ action: "select", id: p.id })} className="rounded-full bg-indigo-600 px-4 py-2 text-sm font-bold text-white">
                Seç
              </button>
            ) : null}
            <button onClick={() => startEdit(p)} className="rounded-full bg-slate-100 px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-200">
              ✏️ Redaktə
            </button>
            {profiles.length > 1 ? (
              <button
                onClick={() => {
                  if (confirm(`"${p.name}" profili və bütün nəticələri silinsin?`)) call({ action: "delete", id: p.id });
                }}
                className="rounded-full bg-rose-50 px-4 py-2 text-sm font-bold text-rose-600 hover:bg-rose-100"
              >
                🗑 Sil
              </button>
            ) : null}
          </div>
        </div>
      ))}

      {editing === null ? (
        <button onClick={() => startEdit("new")} className="flex min-h-40 items-center justify-center rounded-3xl border-4 border-dashed border-indigo-200 text-lg font-extrabold text-indigo-500 hover:bg-indigo-50">
          ➕ Yeni profil əlavə et
        </button>
      ) : (
        <div className="rounded-3xl bg-white p-5 shadow-md md:col-span-2">
          <h3 className="mb-4 text-xl font-black">{editing === "new" ? "Yeni profil" : "Profili redaktə et"}</h3>
          <ProfileFields value={val} onChange={setVal} />
          {err ? <div className="mt-3 rounded-2xl bg-rose-50 px-4 py-3 text-sm font-bold text-rose-600">{err}</div> : null}
          <div className="mt-4 flex gap-2">
            <button disabled={busy} onClick={save} className="btn-primary disabled:opacity-60">
              Yadda saxla
            </button>
            {profiles.length ? (
              <button onClick={() => setEditing(null)} className="rounded-full bg-slate-100 px-6 py-3 font-bold text-slate-600">
                Ləğv et
              </button>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
