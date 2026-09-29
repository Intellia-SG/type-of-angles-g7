/**
 * AngleQuest — Badge Engine
 * Evaluates triggers against application state and returns newly unlocked badges.
 */

export const BADGES = [
  {
    id: 'first_correct',
    name: 'First Blueprint Signed',
    emoji: '✍️',
    description: 'First correct answer in practice!',
    hint: 'Solve your first problem correctly'
  },
  {
    id: 'streak_5',
    name: '5-Beam Streak',
    emoji: '🔥',
    description: 'Answer 5 questions correctly in a row!',
    hint: 'Get 5 correct answers in a row'
  },
  {
    id: 'streak_10',
    name: '10-Beam Power Streak',
    emoji: '⚡',
    description: 'Answer 10 questions correctly in a row!',
    hint: 'Reach a streak of 10 consecutive correct answers'
  },
  {
    id: 'sim_complete',
    name: 'Studio Apprentice',
    emoji: '🛠️',
    description: 'Completed all 4 Simulate stations!',
    hint: 'Explore and master all 4 interactive simulation labs'
  },
  {
    id: 'stars_3',
    name: 'Master Builder',
    emoji: '⭐',
    description: 'Achieve 3 stars (9+ correct) in any world!',
    hint: 'Score 9 or 10 correct answers in any world'
  },
  {
    id: 'boss_won',
    name: 'Site Inspector Victory',
    emoji: '🏗️',
    description: 'Defeat a world boss battle!',
    hint: 'Conquer the Boss Battle in any world'
  },
  {
    id: 'practice_20',
    name: 'Blueprint Marathoner',
    emoji: '📐',
    description: 'Answered 20+ questions across Practice!',
    hint: 'Complete at least 20 practice questions'
  },
  {
    id: 'journey_complete',
    name: 'Chief Skyline Engineer',
    emoji: '🏙️',
    description: 'Completed the entire 5-phase AngleQuest journey!',
    hint: 'Complete Wonder, Story, Simulate, Practice, and Reflect'
  }
];

/**
 * Check state for any newly unlocked badges
 * @param {object} state
 * @returns {Array} newly unlocked badge objects
 */
export function checkBadges(state) {
  const currentBadges = new Set(state.unlockedBadges || []);
  const newlyUnlocked = [];

  // 1. First correct answer
  if (!currentBadges.has('first_correct') && state.totalCorrect >= 1) {
    newlyUnlocked.push(BADGES.find(b => b.id === 'first_correct'));
  }

  // 2. 5-streak
  if (!currentBadges.has('streak_5') && (state.streak >= 5 || state.bestStreak >= 5)) {
    newlyUnlocked.push(BADGES.find(b => b.id === 'streak_5'));
  }

  // 3. 10-streak
  if (!currentBadges.has('streak_10') && (state.streak >= 10 || state.bestStreak >= 10)) {
    newlyUnlocked.push(BADGES.find(b => b.id === 'streak_10'));
  }

  // 4. All 4 Simulate stations complete
  if (!currentBadges.has('sim_complete') && state.simStationsCompleted && state.simStationsCompleted.length >= 4) {
    newlyUnlocked.push(BADGES.find(b => b.id === 'sim_complete'));
  }

  // 5. Any world scores 3 stars
  if (!currentBadges.has('stars_3') && state.worldResults && state.worldResults.some(s => s >= 3)) {
    newlyUnlocked.push(BADGES.find(b => b.id === 'stars_3'));
  }

  // 6. Any Boss won
  if (!currentBadges.has('boss_won') && state.bossVictories && state.bossVictories.length > 0) {
    newlyUnlocked.push(BADGES.find(b => b.id === 'boss_won'));
  }

  // 7. 20+ questions answered
  if (!currentBadges.has('practice_20') && state.totalAnswered >= 20) {
    newlyUnlocked.push(BADGES.find(b => b.id === 'practice_20'));
  }

  // 8. Full 5-phase journey complete
  if (!currentBadges.has('journey_complete') && state.reflectCompleted) {
    newlyUnlocked.push(BADGES.find(b => b.id === 'journey_complete'));
  }

  return newlyUnlocked;
}
