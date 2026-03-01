export const isPersonalRecord = (
    newSet: { weight: number; reps: number },
    historySets: Array<{ weight: number; reps: number }>
): boolean => {
    if (historySets.length === 0) return true; // First time logging this exercise is always a PR

    // Simple 1RM estimate (Epley formula: w * (1 + r/30))
    // We use this score to compare sets across different rep ranges
    const estimate1RM = (weight: number, reps: number) => weight * (1 + reps / 30);

    const newScore = estimate1RM(newSet.weight, newSet.reps);

    // Find the highest score in history
    const bestHistoricalScore = Math.max(
        ...historySets.map(set => estimate1RM(set.weight, set.reps))
    );

    return newScore > bestHistoricalScore;
};
