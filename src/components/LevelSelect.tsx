import { GameLevel } from "../game/levels";

interface LevelSelectProps {
  levels: GameLevel[];
  completedLevelIds: string[];
  onSelectLevel: (levelId: string) => void;
  onBack: () => void;
}

export function LevelSelect({ levels, completedLevelIds, onSelectLevel, onBack }: LevelSelectProps) {
  return (
    <main className="workbench-bg min-h-screen px-5 py-8">
      <div className="mx-auto max-w-6xl">
        <button type="button" onClick={onBack} className="rounded-md border border-slate-300 bg-white px-4 py-2 font-bold text-slate-800 hover:bg-slate-50">
          Back
        </button>
        <header className="mt-8">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-teal-700">Career Mode</p>
          <h1 className="mt-2 text-4xl font-black text-slate-950 md:text-5xl">Choose your next controlled disaster</h1>
        </header>
        <section className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {levels.map((level, index) => {
            const completed = completedLevelIds.includes(level.id);
            return (
              <button
                type="button"
                key={level.id}
                onClick={() => onSelectLevel(level.id)}
                className="rounded-md border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:border-teal-400 hover:shadow-panel"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm font-black uppercase tracking-wide text-slate-500">Level {index + 1}</p>
                  <span className={`rounded-full px-3 py-1 text-xs font-black ${completed ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-600"}`}>
                    {completed ? "Completed" : "Open"}
                  </span>
                </div>
                <h2 className="mt-4 text-2xl font-black text-slate-950">{level.title}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-600">{level.learningObjective}</p>
                <div className="mt-5 flex items-center justify-between text-sm font-bold text-slate-700">
                  <span>Budget ${level.budget}</span>
                  <span>{level.boardSizeLimit}</span>
                </div>
              </button>
            );
          })}
        </section>
      </div>
    </main>
  );
}
