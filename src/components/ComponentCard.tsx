import { GameComponent } from "../game/components";

interface ComponentCardProps {
  component: GameComponent;
  count: number;
  onAdd: () => void;
}

const categoryLabel: Record<GameComponent["category"], string> = {
  power: "Power",
  input: "Input",
  output: "Output",
  passive: "Passive",
  mcu: "MCU",
  driver: "Driver",
  protection: "Protection",
  connector: "Connector",
  layout: "Layout",
};

export function ComponentCard({ component, count, onAdd }: ComponentCardProps) {
  return (
    <button
      type="button"
      onClick={onAdd}
      className="group w-full rounded-md border border-slate-200 bg-white p-3 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-teal-400 hover:shadow-md"
      aria-label={`Add ${component.name}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-bold text-slate-900">{component.name}</p>
          <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-teal-700">{categoryLabel[component.category]}</p>
        </div>
        <div className="rounded-full bg-amber-100 px-2 py-1 text-xs font-bold text-amber-800">${component.cost}</div>
      </div>
      <p className="mt-2 text-sm leading-5 text-slate-600">{component.description}</p>
      <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
        <span>{component.tags.slice(0, 2).join(" / ")}</span>
        {count > 0 ? <span className="font-bold text-emerald-700">Added x{count}</span> : <span>Add to board</span>}
      </div>
    </button>
  );
}
