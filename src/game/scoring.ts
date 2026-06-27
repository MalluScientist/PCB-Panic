export interface ScoreInput {
  passed: boolean;
  cost: number;
  budget: number;
  attempts: number;
  smokeLevel: number;
  clientHappiness: number;
}

export function calculateScore({ passed, cost, budget, attempts, smokeLevel, clientHappiness }: ScoreInput): number {
  if (!passed) {
    return Math.max(0, 35 - attempts * 4 - Math.round(smokeLevel / 5));
  }

  const budgetPenalty = Math.max(0, cost - budget) * 3;
  const attemptPenalty = Math.max(0, attempts - 1) * 7;
  const smokePenalty = Math.round(smokeLevel / 3);
  const happinessBonus = Math.round(clientHappiness / 5);
  return Math.max(45, Math.min(100, 85 + happinessBonus - budgetPenalty - attemptPenalty - smokePenalty));
}
