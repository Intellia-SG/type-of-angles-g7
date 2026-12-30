/**
 * AngleQuest — Badge Engine
 * Evaluates triggers against application state and returns newly unlocked badges.
 */

export const BADGES = [
  {
    id: 'first_correct',
    name: 'First Blueprint Signed',
    emoji: '✍️',
    icon: '✍️',
    description: 'First correct answer in Play phase!',
    hint: 'Solve your first problem correctly'
  },
  {
    id: 'streak_5',
    name: '5-Beam Streak',
    emoji: '🔥',
    icon: '🔥',
    description: 'Answer 5 questions correctly in a row!',
    hint: 'Get 5 correct answers in a row'
  },
  {
    id: 'streak_10',
    name: '10-Beam Power Streak',
    emoji: '⚡',
    icon: '⚡',
    description: 'Answer 10 questions correctly in a row!',
    hint: 'Reach a streak of 10 consecutive correct answers'
  },
  {
    id: 'sim_complete',
    name: 'Studio Apprentice',
    emoji: '🛠️',
    icon: '🛠️',
    description: 'Completed all 3 Simulate stations (A, B, and C)!',
    hint: 'Explore and complete Stations A, B, and C'
  },
  {
    id: 'stars_3',
    name: 'Master Builder',
    emoji: '⭐',
    icon: '⭐',
    description: 'Achieve 3 stars in any world!',
    hint: 'Score 3 stars in any Skyline world'
  },
  {
    id: 'boss_won',
    name: 'Site Inspector Victory',
    emoji: '🏗️',
    icon: '🏗️',
    description: 'Defeat a world boss battle!',
    hint: 'Conquer the Boss Battle in any world'
  },
  {
    id: 'practice_20',
    name: 'Blueprint Marathoner',
    emoji: '📐',
    icon: '📐',
    description: 'Answered 20+ questions across Play worlds!',
    hint: 'Complete at least 20 Play questions'
  },
  {
    id: 'journey_complete',
    name: 'Chief Skyline Engineer',
    emoji: '🏙️',
    icon: '🏙️',
    description: 'Completed the entire 5-phase AngleQuest journey!',
    hint: 'Complete Wonder, Story, Simulate, Play, and Reflect'
  }
];

export function checkBadges(state) {
  const existing = state.badges || state.unlockedBadges || [];
  const currentBadges = new Set(existing);
  const newlyUnlocked = [];

  if (!currentBadges.has('first_correct') && state.totalCorrect >= 1) {
    newlyUnlocked.push(BADGES.find((b) => b.id === 'first_correct'));
  }

  if (!currentBadges.has('streak_5') && (state.streak >= 5 || state.bestStreak >= 5)) {
    newlyUnlocked.push(BADGES.find((b) => b.id === 'streak_5'));
  }

  if (!currentBadges.has('streak_10') && (state.streak >= 10 || state.bestStreak >= 10)) {
    newlyUnlocked.push(BADGES.find((b) => b.id === 'streak_10'));
  }

  const simDone = Array.isArray(state.simCompleted)
    ? state.simCompleted.slice(0, 3).every(Boolean)
    : Array.isArray(state.simStationsCompleted) && state.simStationsCompleted.length >= 3;

  if (!currentBadges.has('sim_complete') && simDone) {
    newlyUnlocked.push(BADGES.find((b) => b.id === 'sim_complete'));
  }

  if (!currentBadges.has('stars_3') && state.worldResults && state.worldResults.some((s) => s >= 3)) {
    newlyUnlocked.push(BADGES.find((b) => b.id === 'stars_3'));
  }

  const bossWon =
    (typeof state.bossesDefeated === 'number' && state.bossesDefeated > 0) ||
    (Array.isArray(state.bossVictories) && state.bossVictories.length > 0);

  if (!currentBadges.has('boss_won') && bossWon) {
    newlyUnlocked.push(BADGES.find((b) => b.id === 'boss_won'));
  }

  if (!currentBadges.has('practice_20') && state.totalAnswered >= 20) {
    newlyUnlocked.push(BADGES.find((b) => b.id === 'practice_20'));
  }

  if (!currentBadges.has('journey_complete') && (state.journeyComplete || state.reflectCompleted)) {
    newlyUnlocked.push(BADGES.find((b) => b.id === 'journey_complete'));
  }

  return newlyUnlocked.filter(Boolean);
}
