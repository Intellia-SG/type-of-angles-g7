/**
 * AngleQuest — Scoring & Gamification Formulas
 */

export function calcXP({ isCorrect = true, hintsUsed = 0, attempt = 1, attempts = 1, streak = 0 }) {
  if (!isCorrect) return 0;

  let xp = 10;
  xp -= hintsUsed * 2;
  if ((attempt || attempts) === 1) xp += 5;
  if (streak >= 10) xp += 10;
  else if (streak >= 5) xp += 5;
  else if (streak >= 3) xp += 2;

  return Math.max(5, xp);
}

export function calcStars(correctCount) {
  if (correctCount >= 9) return 3;
  if (correctCount >= 7) return 2;
  if (correctCount >= 5) return 1;
  return 0;
}

export function calcStarsNormalised(correctCount, totalCount) {
  if (!totalCount || totalCount <= 0) return 0;
  const pct = correctCount / totalCount;
  if (pct >= 0.85) return 3;
  if (pct >= 0.65) return 2;
  if (pct >= 0.5) return 1;
  return 0;
}
