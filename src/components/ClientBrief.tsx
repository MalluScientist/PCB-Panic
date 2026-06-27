import { GameLevel } from "../game/levels";

interface ClientBriefProps {
  level: GameLevel;
  onStartDesign: () => void;
  onBack: () => void;
}

export function ClientBrief({ level, onStartDesign, onBack }: ClientBriefProps) {
  return (
    <main className="workbench-bg min-h-screen px-5 py-8">
      <div className="mx-auto max-w-5xl">
        <button type="button" onClick={onBack} className="rounded-md border border-slate-300 bg-white px-4 py-2 font-bold text-slate-800 hover:bg-slate-50">
          Back
        </button>
        <section className="mt-8 rounded-md border border-slate-200 bg-white p-6 shadow-panel md:p-8">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-amber-700">Incoming Client Brief</p>
          <h1 className="mt-3 text-4xl font-black text-slate-950">{level.title}</h1>
          <div className="mt-6 rounded-md border-l-4 border-teal-600 bg-teal-50 p-5">
            <p className="text-sm font-black uppercase tracking-wide text-teal-900">{level.clientName} says</p>
            <p className="mt-2 text-2xl font-black leading-snug text-slate-950">"{level.clientRequirement}"</p>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-md bg-slate-100 p-4">
              <p className="text-xs font-black uppercase tracking-wide text-slate-500">Budget</p>
              <p className="mt-1 text-2xl font-black text-slate-950">${level.budget}</p>
            </div>
            <div className="rounded-md bg-slate-100 p-4">
              <p className="text-xs font-black uppercase tracking-wide text-slate-500">Board Limit</p>
              <p className="mt-1 text-lg font-black text-slate-950">{level.boardSizeLimit}</p>
            </div>
            <div className="rounded-md bg-slate-100 p-4">
              <p className="text-xs font-black uppercase tracking-wide text-slate-500">Objective</p>
              <p className="mt-1 text-sm font-bold leading-6 text-slate-800">{level.learningObjective}</p>
            </div>
          </div>
          <button type="button" onClick={onStartDesign} className="mt-8 rounded-md bg-slate-950 px-6 py-4 text-base font-black text-white shadow-panel hover:bg-slate-800">
            Start Design
          </button>
        </section>
      </div>
    </main>
  );
}
