import { useMemo, useState } from "react";
import { BoardView } from "./BoardView";
import { ComponentCard } from "./ComponentCard";
import { Meter } from "./Meter";
import { ResultPanel } from "./ResultPanel";
import { GameComponent, getComponent } from "../game/components";
import { GameLevel } from "../game/levels";
import { TestResult, validateDesign } from "../game/rules";

interface DesignScreenProps {
  level: GameLevel;
  levelNumber: number;
  totalLevels: number;
  onBack: () => void;
  onPassed: () => void;
  onNextLevel: () => void;
}

export function DesignScreen({ level, levelNumber, totalLevels, onBack, onPassed, onNextLevel }: DesignScreenProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [result, setResult] = useState<TestResult | null>(null);
  const [attempts, setAttempts] = useState(0);
  const [smokeLevel, setSmokeLevel] = useState(0);
  const [clientHappiness, setClientHappiness] = useState(100);
  const [hintIndex, setHintIndex] = useState(-1);

  const availableComponents = useMemo(() => level.availableComponentIds.map(getComponent), [level.availableComponentIds]);
  const selectedComponents = useMemo(() => selectedIds.map(getComponent), [selectedIds]);
  const selectedCounts = useMemo(() => {
    return selectedIds.reduce<Record<string, number>>((counts, componentId) => {
      counts[componentId] = (counts[componentId] ?? 0) + 1;
      return counts;
    }, {});
  }, [selectedIds]);
  const totalCost = selectedComponents.reduce((sum, component) => sum + component.cost, 0);
  const budgetPercent = Math.min(100, Math.round((totalCost / level.budget) * 100));
  const overBudget = totalCost > level.budget;
  const missingRequirementIds = level.requiredComponentIds.filter((componentId) => !selectedIds.includes(componentId));

  function addComponent(componentId: string) {
    setSelectedIds((current) => [...current, componentId]);
    setResult(null);
  }

  function removeSelected(indexToRemove: number) {
    setSelectedIds((current) => current.filter((_, index) => index !== indexToRemove));
    setResult(null);
  }

  function runTest() {
    const nextAttempts = attempts + 1;
    const testResult = validateDesign(level, selectedIds, nextAttempts, smokeLevel, clientHappiness);
    setAttempts(nextAttempts);
    setResult(testResult);
    setSmokeLevel((current) => Math.min(100, current + testResult.smokeIncrease));
    setClientHappiness((current) => Math.max(0, Math.min(100, current + testResult.clientHappinessChange)));
    if (testResult.passed) {
      onPassed();
    }
  }

  function resetLevel() {
    setSelectedIds([]);
    setResult(null);
    setAttempts(0);
    setSmokeLevel(0);
    setClientHappiness(100);
    setHintIndex(-1);
  }

  function showNextHint() {
    setHintIndex((current) => Math.min(level.hints.length - 1, current + 1));
  }

  const currentHint = hintIndex >= 0 ? level.hints[hintIndex] : null;

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-4 lg:px-6">
      <div className="mx-auto max-w-[1500px]">
        <header className="rounded-md border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <button type="button" onClick={onBack} className="mb-3 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-bold text-slate-800 hover:bg-slate-50">
                Back
              </button>
              <p className="text-xs font-black uppercase tracking-[0.24em] text-teal-700">
                Level {levelNumber} of {totalLevels}
              </p>
              <h1 className="mt-1 text-3xl font-black text-slate-950">{level.title}</h1>
            </div>
            <div className="grid min-w-0 flex-1 gap-3 md:grid-cols-4 xl:max-w-4xl">
              <Meter label="Magic Smoke" value={smokeLevel} tone="smoke" caption={smokeLevel >= 100 ? "Lab evacuated. Learning achieved." : "Keep it below evacuation."} />
              <Meter label="Client Happiness" value={clientHappiness} tone="happy" caption="Falls when reviews get crispy." />
              <Meter label="Budget Used" value={budgetPercent} tone="budget" caption={`$${totalCost} / $${level.budget}`} />
              <Meter label="Attempts" value={Math.min(100, attempts * 20)} tone="score" caption={`${attempts} test${attempts === 1 ? "" : "s"} run`} />
            </div>
          </div>
        </header>

        <section className="mt-4 grid gap-4 xl:grid-cols-[320px_minmax(0,1fr)_340px]">
          <aside className="rounded-md border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-xl font-black text-slate-950">Component Library</h2>
              <span className="rounded-full bg-teal-100 px-3 py-1 text-xs font-black text-teal-800">{availableComponents.length} parts</span>
            </div>
            <div className="mt-4 grid max-h-[690px] gap-3 overflow-y-auto pr-1">
              {availableComponents.map((component) => (
                <ComponentCard
                  key={component.id}
                  component={component}
                  count={selectedCounts[component.id] ?? 0}
                  onAdd={() => addComponent(component.id)}
                />
              ))}
            </div>
          </aside>

          <section className="min-w-0">
            <BoardView selectedComponents={selectedComponents} result={result} />
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={runTest}
                disabled={selectedIds.length === 0}
                className="rounded-md bg-emerald-700 px-5 py-3 font-black text-white shadow-sm hover:bg-emerald-800 disabled:cursor-not-allowed disabled:bg-slate-400"
              >
                Test Circuit
              </button>
              <button type="button" onClick={resetLevel} className="rounded-md border border-slate-300 bg-white px-5 py-3 font-black text-slate-900 hover:bg-slate-50">
                Reset Level
              </button>
              <button type="button" onClick={showNextHint} className="rounded-md border border-amber-300 bg-amber-50 px-5 py-3 font-black text-amber-950 hover:bg-amber-100">
                Hint
              </button>
            </div>
            {result ? (
              <div className="mt-4">
                <ResultPanel result={result} onRetry={() => setResult(null)} onNext={onNextLevel} hasNextLevel={levelNumber < totalLevels} />
              </div>
            ) : null}
          </section>

          <aside className="grid gap-4 content-start">
            <section className="rounded-md border border-slate-200 bg-white p-4 shadow-sm">
              <h2 className="text-xl font-black text-slate-950">Requirements</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{level.learningObjective}</p>
              <div className="mt-4 grid gap-2">
                {level.requiredComponentIds.map((componentId) => {
                  const component = getComponent(componentId);
                  const included = selectedIds.includes(componentId);
                  return (
                    <div key={componentId} className={`rounded-md border px-3 py-2 text-sm font-bold ${included ? "border-emerald-200 bg-emerald-50 text-emerald-900" : "border-slate-200 bg-slate-50 text-slate-700"}`}>
                      {included ? "Done" : "Need"}: {component.name}
                    </div>
                  );
                })}
              </div>
              {missingRequirementIds.length === 0 ? (
                <p className="mt-3 rounded-md bg-emerald-50 p-3 text-sm font-bold text-emerald-900">Checklist complete. The test bench is watching.</p>
              ) : null}
            </section>

            <section className="rounded-md border border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-xl font-black text-slate-950">Selected Parts</h2>
                <span className="text-sm font-black text-slate-600">${totalCost}</span>
              </div>
              {overBudget ? (
                <p className="mt-3 rounded-md border border-amber-200 bg-amber-50 p-3 text-sm font-bold text-amber-950">Budget exceeded. Boss has started removing capacitors.</p>
              ) : null}
              <div className="mt-4 grid max-h-72 gap-2 overflow-y-auto pr-1">
                {selectedComponents.length === 0 ? (
                  <p className="rounded-md bg-slate-100 p-3 text-sm font-bold text-slate-600">No parts selected. The board is peaceful and useless.</p>
                ) : (
                  selectedComponents.map((component: GameComponent, index) => (
                    <button
                      type="button"
                      key={`${component.id}-${index}`}
                      onClick={() => removeSelected(index)}
                      className="flex items-center justify-between gap-3 rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-left text-sm hover:border-rose-300 hover:bg-rose-50"
                      aria-label={`Remove ${component.name}`}
                    >
                      <span className="font-bold text-slate-800">{component.name}</span>
                      <span className="text-xs font-black text-slate-500">Remove</span>
                    </button>
                  ))
                )}
              </div>
            </section>

            <section className="rounded-md border border-slate-200 bg-white p-4 shadow-sm">
              <h2 className="text-xl font-black text-slate-950">Hint Console</h2>
              <p className="mt-3 rounded-md bg-slate-100 p-3 text-sm leading-6 text-slate-700">
                {currentHint ?? "Ask for a hint when the design starts smelling educational."}
              </p>
            </section>
          </aside>
        </section>
      </div>
    </main>
  );
}
