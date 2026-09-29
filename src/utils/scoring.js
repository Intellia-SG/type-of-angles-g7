/**
 * AngleQuest — Scoring & Gamification Formulas
 */

/**
 * Calculate XP earned for a question
 */
export function calcXP({ isCorrect, hintsUsed = 0, attempt = 1, streak = 0 }) {
  if (!isCorrect) return 0;

  let xp = 10;
  // Penalty for hints
  xp -= hintsUsed * 2;
  // First attempt bonus
  if (attempt === 1) xp += 5;
  // Streak bonuses
  if (streak >= 10) xp += 10;
  else if (streak >= 5) xp += 5;
  else if (streak >= 3) xp += 2;

  return Math.max(5, xp);
}

/**
 * Calculate stars for a world (0 to 3) based on correct answers out of 10
 * 9–10 correct = 3★
 * 7–8 correct = 2★
 * 5–6 correct = 1★
 * < 5 = 0★
 */
export function calcStars(correctCount) {
  if (correctCount >= 9) return 3;
  if (correctCount >= 7) return 2;
  if (correctCount >= 5) return 1;
  return 0;
}
