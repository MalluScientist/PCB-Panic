import { TestResult } from "../game/rules";

interface ResultPanelProps {
  result: TestResult;
  onRetry: () => void;
  onNext: () => void;
  hasNextLevel: boolean;
}

const resultStyles = {
  success: "border-emerald-300 bg-emerald-50 text-emerald-950",
  warning: "border-amber-300 bg-amber-50 text-amber-950",
  failure: "border-rose-300 bg-rose-50 text-rose-950",
};

export function ResultPanel({ result, onRetry, onNext, hasNextLevel }: ResultPanelProps) {
  return (
    <section className={`rounded-md border p-4 shadow-sm ${resultStyles[result.severity]}`} aria-live="polite">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-wide">{result.passed ? "Lab Report" : "Debug Report"}</p>
          <h3 className="mt-1 text-2xl font-black">{result.title}</h3>
          <p className="mt-2 text-lg font-bold">{result.funnyMessage}</p>
        </div>
        <div className="rounded-md bg-white/70 px-4 py-3 text-center shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wide">Score</p>
          <p className="text-3xl font-black">{result.score}</p>
        </div>
      </div>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        <div>
          <p className="text-xs font-black uppercase tracking-wide">Explanation</p>
          <p className="mt-1 text-sm leading-6">{result.technicalExplanation}</p>
        </div>
        <div>
          <p className="text-xs font-black uppercase tracking-wide">What went wrong</p>
          <p className="mt-1 text-sm leading-6">{result.whatWentWrong ?? "Nothing critical. The board behaved like it read the datasheet."}</p>
        </div>
        <div>
          <p className="text-xs font-black uppercase tracking-wide">Fix</p>
          <p className="mt-1 text-sm leading-6">{result.howToFix ?? "Keep this design and explain it confidently."}</p>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap gap-3">
        {result.passed && hasNextLevel ? (
          <button type="button" onClick={onNext} className="rounded-md bg-slate-950 px-5 py-3 font-black text-white shadow-sm hover:bg-slate-800">
            Next Level
          </button>
        ) : null}
        <button type="button" onClick={onRetry} className="rounded-md border border-slate-300 bg-white px-5 py-3 font-black text-slate-900 shadow-sm hover:bg-slate-50">
          {result.passed ? "Replay Level" : "Retry Design"}
        </button>
      </div>
    </section>
  );
}
