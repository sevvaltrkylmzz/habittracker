import { DIFFICULTY_LEVELS } from '../data/sampleHabits';

export function getHabitXP(habit) {
  const diff = DIFFICULTY_LEVELS.find(d => d.id === habit.difficulty) || DIFFICULTY_LEVELS[0];
  return Math.round(habit.baseXP * diff.xpMultiplier);
}

export function getPerfectDayBonus(habitCount) {
  return 25 + (habitCount * 5); // base 25 + 5 per habit
}

export function getStreakBonus(streak) {
  if (streak >= 30) return 100;
  if (streak >= 14) return 50;
  if (streak >= 7) return 25;
  if (streak >= 3) return 10;
  return 0;
}

export function getChallengeCompletionXP(challenge) {
  return challenge.totalXP || 500;
}

export function getMilestoneXP(milestone) {
  return milestone.xp || 50;
}

export function getDailyLoginXP() {
  return 10;
}
