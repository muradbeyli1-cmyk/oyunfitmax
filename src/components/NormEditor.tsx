"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { SKILLS, SKILL_ORDER } from "@/lib/games";

export default function NormEditor() {
  const router = useRouter();
  const [age, setAge] = useState(8);
  const [gender, setGender] = useState("oglan");
  const [skill, setSkill] = useState("dikkat");
  const [mean, setMean] = useState("45");
  const [sd, setSd] = useState("12");
  const [msg, setMsg] = useState("");
  const post = async (body: Record<string, unknown>) => {
    const r = await fetch("/api/admin/norms", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const d = await r.json();
    setMsg(d.ok ? "✔ Yadda saxlanıldı" : d.message || "Xəta");
    if (d.ok) router.refresh();
  };
  const sel = "rounded-xl border-2 border-slate-200 bg-white px-3 py-2 font-bold";
  return (
    <div className="rounded-3xl border-2 border-dashed border-amber-300 bg-amber-50 p-5">
      <h3 className="text-lg font-black text-amber-900">🛠 Admin: normativi dəyişdir</h3>
      <p className="mb-3 text-sm text-amber-800">Seçilmiş yaş, cins və bacarıq üçün normativ ortalama (bal) və standart sapmanı yeniləyin.</p>
      <div className="flex flex-wrap items-end gap-3">
        <label className="text-xs font-bold text-slate-600">
          Yaş
          <select className={`${sel} block`} value={age} onChange={(e) => setAge(Number(e.target.value))}>
            {Array.from({ length: 15 }, (_, i) => 4 + i).map((a) => (
              <option key={a} value={a}>
                {a >= 18 ? "18+ (böyüklər)" : `${a} yaş`}
              </option>
            ))}
          </select>
        </label>
        <label className="text-xs font-bold text-slate-600">
          Cins
          <select className={`${sel} block`} value={gender} onChange={(e) => setGender(e.target.value)}>
            <option value="oglan">Oğlan</option>
            <option value="qiz">Qız</option>
          </select>
        </label>
        <label className="text-xs font-bold text-slate-600">
          Bacarıq
          <select className={`${sel} block`} value={skill} onChange={(e) => setSkill(e.target.value)}>
            {SKILL_ORDER.map((s) => (
              <option key={s} value={s}>
                {SKILLS[s].name}
              </option>
            ))}
          </select>
        </label>
        <label className="text-xs font-bold text-slate-600">
          Orta bal
          <input className={`${sel} block w-24`} value={mean} onChange={(e) => setMean(e.target.value)} inputMode="decimal" />
        </label>
        <label className="text-xs font-bold text-slate-600">
          Sapma (SD)
          <input className={`${sel} block w-24`} value={sd} onChange={(e) => setSd(e.target.value)} inputMode="decimal" />
        </label>
        <button onClick={() => post({ age, gender, skill, mean: Number(mean), sd: Number(sd) })} className="rounded-full bg-amber-500 px-5 py-2 font-extrabold text-white hover:bg-amber-600">
          Saxla
        </button>
        <button
          onClick={() => {
            if (confirm("Bütün normativlər standart dəyərlərə qaytarılsın?")) post({ action: "reset" });
          }}
          className="rounded-full bg-white px-5 py-2 font-bold text-slate-600 hover:bg-slate-100"
        >
          Standarta qaytar
        </button>
      </div>
      {msg ? <div className="mt-2 text-sm font-bold text-amber-900">{msg}</div> : null}
    </div>
  );
}
