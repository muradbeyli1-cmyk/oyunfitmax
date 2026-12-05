export function Radar({
  labels,
  colors,
  values,
  peers,
  size = 360,
}: {
  labels: string[];
  colors: string[];
  values: (number | null)[];
  peers: number[];
  size?: number;
}) {
  const cx = size / 2;
  const cy = size / 2;
  const R = size / 2 - 70;
  const n = labels.length;
  const pt = (i: number, v: number): [number, number] => {
    const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
    return [cx + Math.cos(a) * ((R * v) / 100), cy + Math.sin(a) * ((R * v) / 100)];
  };
  const poly = (vals: number[]) => vals.map((v, i) => pt(i, v).join(",")).join(" ");
  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="mx-auto w-full max-w-[420px]">
      {[25, 50, 75, 100].map((r) => (
        <polygon key={r} points={poly(labels.map(() => r))} fill="none" stroke="#e2e8f0" strokeWidth="1.5" />
      ))}
      {labels.map((_, i) => {
        const [x, y] = pt(i, 100);
        return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="#e2e8f0" />;
      })}
      <polygon points={poly(peers)} fill="rgba(148,163,184,0.12)" stroke="#94a3b8" strokeWidth="2" strokeDasharray="6 4" />
      <polygon points={poly(values.map((v) => v ?? 0))} fill="rgba(99,102,241,0.25)" stroke="#6366f1" strokeWidth="3" />
      {values.map((v, i) => {
        if (v === null) return null;
        const [x, y] = pt(i, v);
        return <circle key={i} cx={x} cy={y} r="5" fill={colors[i]} stroke="#fff" strokeWidth="2" />;
      })}
      {labels.map((l, i) => {
        const [x, y] = pt(i, 128);
        return (
          <text key={l} x={x} y={y} textAnchor="middle" dominantBaseline="middle" fontSize="13" fontWeight="800" fill={colors[i]}>
            {l}
          </text>
        );
      })}
    </svg>
  );
}

export function Stars({ n, size = "text-xl" }: { n: number; size?: string }) {
  return (
    <span className={size}>
      {[0, 1, 2].map((i) => (
        <span key={i} className={i < n ? "" : "opacity-20 grayscale"}>
          ⭐
        </span>
      ))}
    </span>
  );
}

/** Şagirdin balı və normativ ortalaması bir zolaqda */
export function NormBar({
  value,
  mean,
  sd,
  color,
}: {
  value: number | null;
  mean: number;
  sd: number;
  color: string;
}) {
  const lo = Math.max(0, mean - 2 * sd);
  const hi = Math.min(100, mean + 2 * sd);
  const pos = (v: number) => `${Math.min(100, Math.max(0, v))}%`;
  return (
    <div className="relative h-6 rounded-full bg-slate-100">
      <div className="absolute top-0 h-6 rounded-full bg-sky-100" style={{ left: pos(lo), width: `${hi - lo}%` }} />
      <div className="absolute top-0 h-6 w-[3px] bg-slate-500" style={{ left: pos(mean) }} title={`Normativ ortalama: ${mean}`} />
      {value !== null ? (
        <div className="absolute -top-1 h-8 w-8 -translate-x-1/2 rounded-full border-4 border-white shadow" style={{ left: pos(value), background: color }} title={`Sənin balın: ${value}`} />
      ) : null}
    </div>
  );
}
