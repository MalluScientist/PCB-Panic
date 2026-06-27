interface MeterProps {
  label: string;
  value: number;
  tone: "smoke" | "happy" | "budget" | "score";
  caption?: string;
}

const toneClasses: Record<MeterProps["tone"], string> = {
  smoke: "bg-rose-500",
  happy: "bg-emerald-500",
  budget: "bg-amber-500",
  score: "bg-sky-500",
};

export function Meter({ label, value, tone, caption }: MeterProps) {
  const clampedValue = Math.max(0, Math.min(100, value));

  return (
    <div className="min-w-0">
      <div className="mb-1 flex items-center justify-between gap-3 text-xs font-bold uppercase tracking-wide text-slate-600">
        <span>{label}</span>
        <span>{clampedValue}%</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full border border-slate-200 bg-white">
        <div className={`meter-fill h-full ${toneClasses[tone]}`} style={{ width: `${clampedValue}%` }} />
      </div>
      {caption ? <p className="mt-1 text-xs text-slate-500">{caption}</p> : null}
    </div>
  );
}
