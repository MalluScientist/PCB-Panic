import { useEffect, useMemo, useState } from "react";
import { ClientBrief } from "./components/ClientBrief";
import { DesignScreen } from "./components/DesignScreen";
import { HomeScreen } from "./components/HomeScreen";
import { HowToPlay } from "./components/HowToPlay";
import { LearningSummary } from "./components/LearningSummary";
import { LevelSelect } from "./components/LevelSelect";
import { getLevel, levels } from "./game/levels";

type Screen = "home" | "levels" | "brief" | "design" | "summary" | "how";

const progressStorageKey = "pcb-panic-completed-levels";

function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [activeLevelId, setActiveLevelId] = useState(levels[0].id);
  const [completedLevelIds, setCompletedLevelIds] = useState<string[]>(() => {
    try {
      const stored = window.localStorage.getItem(progressStorageKey);
      return stored ? (JSON.parse(stored) as string[]) : [];
    } catch {
      return [];
    }
  });

  const activeLevel = useMemo(() => getLevel(activeLevelId), [activeLevelId]);
  const activeLevelIndex = levels.findIndex((level) => level.id === activeLevelId);
  const hasNextLevel = activeLevelIndex >= 0 && activeLevelIndex < levels.length - 1;

  useEffect(() => {
    window.localStorage.setItem(progressStorageKey, JSON.stringify(completedLevelIds));
  }, [completedLevelIds]);

  function selectLevel(levelId: string) {
    setActiveLevelId(levelId);
    setScreen("brief");
  }

  function startCareer() {
    const firstIncomplete = levels.find((level) => !completedLevelIds.includes(level.id));
    setActiveLevelId(firstIncomplete?.id ?? levels[0].id);
    setScreen("brief");
  }

  function markPassed() {
    setCompletedLevelIds((current) => (current.includes(activeLevelId) ? current : [...current, activeLevelId]));
  }

  function goToSummary() {
    markPassed();
    setScreen("summary");
  }

  function goToNextLevel() {
    if (!hasNextLevel) {
      setScreen("levels");
      return;
    }

    setActiveLevelId(levels[activeLevelIndex + 1].id);
    setScreen("brief");
  }

  if (screen === "levels") {
    return <LevelSelect levels={levels} completedLevelIds={completedLevelIds} onSelectLevel={selectLevel} onBack={() => setScreen("home")} />;
  }

  if (screen === "brief") {
    return <ClientBrief level={activeLevel} onStartDesign={() => setScreen("design")} onBack={() => setScreen("levels")} />;
  }

  if (screen === "design") {
    return (
      <DesignScreen
        level={activeLevel}
        levelNumber={activeLevelIndex + 1}
        totalLevels={levels.length}
        onBack={() => setScreen("brief")}
        onPassed={markPassed}
        onNextLevel={goToSummary}
      />
    );
  }

  if (screen === "summary") {
    return <LearningSummary level={activeLevel} onNext={goToNextLevel} onLevelSelect={() => setScreen("levels")} hasNextLevel={hasNextLevel} />;
  }

  if (screen === "how") {
    return <HowToPlay onBack={() => setScreen("home")} />;
  }

  return <HomeScreen onStartCareer={startCareer} onLevelSelect={() => setScreen("levels")} onHowToPlay={() => setScreen("how")} />;
}

export default App;
