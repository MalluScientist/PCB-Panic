import { GameLevel } from "../game/levels";

interface LearningSummaryProps {
  level: GameLevel;
  onNext: () => void;
  onLevelSelect: () => void;
  hasNextLevel: boolean;
}

export function LearningSummary({ level, onNext, onLevelSelect, hasNextLevel }: LearningSummaryProps) {
  return (
    <main className="workbench-bg min-h-screen px-5 py-8">
      <div className="mx-auto max-w-4xl">
        <section className="rounded-md border border-emerald-200 bg-white p-6 shadow-panel md:p-8">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-emerald-700">Lesson Saved</p>
          <h1 className="mt-3 text-4xl font-black text-slate-950">{level.title}</h1>
          <p className="mt-5 text-xl font-bold leading-8 text-slate-800">{level.learningSummary}</p>
          <div className="mt-6 rounded-md bg-emerald-50 p-5">
            <p className="text-sm font-black uppercase tracking-wide text-emerald-800">Intern notebook</p>
            <p className="mt-2 leading-7 text-slate-700">
              The funny failure messages are jokes, but the rule behind them is real: stable electronics usually come from clear current paths, correct voltage levels, local energy storage, and sensible physical layout.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {hasNextLevel ? (
              <button type="button" onClick={onNext} className="rounded-md bg-slate-950 px-6 py-4 font-black text-white shadow-panel hover:bg-slate-800">
                Continue Career
              </button>
            ) : null}
            <button type="button" onClick={onLevelSelect} className="rounded-md border border-slate-300 bg-white px-6 py-4 font-black text-slate-900 hover:bg-slate-50">
              Level Select
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
