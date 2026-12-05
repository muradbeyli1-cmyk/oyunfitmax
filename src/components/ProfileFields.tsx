"use client";
import { AVATARS } from "@/lib/games";

export type ProfileValue = { name: string; gender: "oglan" | "qiz" | ""; birthDate: string; avatar: string };

export function ProfileFields({
  value,
  onChange,
  nameLabel = "Uşağın adı",
}: {
  value: ProfileValue;
  onChange: (v: ProfileValue) => void;
  nameLabel?: string;
}) {
  const set = (p: Partial<ProfileValue>) => onChange({ ...value, ...p });
  const today = new Date().toISOString().slice(0, 10);
  return (
    <div className="space-y-4">
      <label className="block">
        <span className="mb-1 block text-sm font-bold text-slate-600">{nameLabel}</span>
        <input
          value={value.name}
          onChange={(e) => set({ name: e.target.value })}
          className="w-full rounded-2xl border-2 border-slate-200 px-4 py-3 outline-none focus:border-indigo-400"
          placeholder="Məsələn: Aysel"
        />
      </label>
      <div>
        <span className="mb-1 block text-sm font-bold text-slate-600">Cins (normativ buna görə müəyyən edilir)</span>
        <div className="grid grid-cols-2 gap-2">
          {(
            [
              ["oglan", "👦 Oğlan"],
              ["qiz", "👧 Qız"],
            ] as const
          ).map(([k, l]) => (
            <button
              type="button"
              key={k}
              onClick={() => set({ gender: k })}
              className={`rounded-2xl border-2 py-3 font-extrabold transition ${value.gender === k ? "border-indigo-500 bg-indigo-50 text-indigo-700" : "border-slate-200 text-slate-500 hover:border-indigo-200"}`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>
      <label className="block">
        <span className="mb-1 block text-sm font-bold text-slate-600">Doğum tarixi (yaş qrupu buna görə müəyyən edilir)</span>
        <input
          type="date"
          max={today}
          min="1920-01-01"
          value={value.birthDate}
          onChange={(e) => set({ birthDate: e.target.value })}
          className="w-full rounded-2xl border-2 border-slate-200 px-4 py-3 outline-none focus:border-indigo-400"
        />
      </label>
      <div>
        <span className="mb-1 block text-sm font-bold text-slate-600">Avatar</span>
        <div className="flex flex-wrap gap-2">
          {AVATARS.map((a) => (
            <button
              type="button"
              key={a}
              onClick={() => set({ avatar: a })}
              className={`h-12 w-12 rounded-2xl border-2 text-2xl transition ${value.avatar === a ? "scale-110 border-indigo-500 bg-indigo-50" : "border-slate-200 hover:border-indigo-200"}`}
            >
              {a}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
