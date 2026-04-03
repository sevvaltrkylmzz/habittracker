import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { getTodayKey, calculateStreak } from '../utils/dateUtils';
import { getRankForXP, getXPProgress, RANKS } from '../data/ranks';
import { ACHIEVEMENTS } from '../data/achievements';
import { getDailyLoginXP, getStreakBonus, getPerfectDayBonus } from '../utils/xpCalculator';

const INITIAL_GAME_STATE = {
  xp: 0,
  totalHabitsCompleted: 0,
  totalHabitsCreated: 0,
  perfectDays: 0,
  challengesJoined: 0,
  challengesCompleted: 0,
  challengeDaysCompleted: 0,
  rewardsOpened: 0,
  hasLegendaryReward: false,
  loginDays: [],
  completionDays: [],
  unlockedAchievements: [],
  equippedBadge: null,
  equippedTitle: null,
  equippedFrame: null,
  lastLoginDate: null,
  longestStreak: 0,
};

export function useGameState() {
  const [gameState, setGameState] = useLocalStorage('ht_game_state', INITIAL_GAME_STATE);

  const addXP = useCallback((amount) => {
    setGameState(prev => {
      const newXP = prev.xp + amount;
      const oldRank = getRankForXP(prev.xp);
      const newRank = getRankForXP(newXP);
      const rankedUp = oldRank.id !== newRank.id;
      return { ...prev, xp: newXP, _rankedUp: rankedUp ? newRank : null };
    });
  }, [setGameState]);

  const recordLogin = useCallback(() => {
    const today = getTodayKey();
    setGameState(prev => {
      if (prev.lastLoginDate === today) return prev;
      const loginDays = [...(prev.loginDays || [])];
      if (!loginDays.includes(today)) loginDays.push(today);
      return {
        ...prev,
        loginDays,
        lastLoginDate: today,
        xp: prev.xp + getDailyLoginXP(),
      };
    });
  }, [setGameState]);

  const recordHabitComplete = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      totalHabitsCompleted: prev.totalHabitsCompleted + 1,
    }));
  }, [setGameState]);

  const recordHabitCreated = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      totalHabitsCreated: prev.totalHabitsCreated + 1,
    }));
  }, [setGameState]);

  const recordPerfectDay = useCallback((habitCount) => {
    const today = getTodayKey();
    setGameState(prev => {
      const completionDays = [...(prev.completionDays || [])];
      if (!completionDays.includes(today)) completionDays.push(today);
      const streak = calculateStreak(completionDays);
      const longestStreak = Math.max(prev.longestStreak || 0, streak);
      const bonus = getPerfectDayBonus(habitCount) + getStreakBonus(streak);
      return {
        ...prev,
        perfectDays: prev.perfectDays + 1,
        completionDays,
        longestStreak,
        xp: prev.xp + bonus,
      };
    });
  }, [setGameState]);

  const recordCompletionDay = useCallback(() => {
    const today = getTodayKey();
    setGameState(prev => {
      const completionDays = [...(prev.completionDays || [])];
      if (!completionDays.includes(today)) completionDays.push(today);
      const streak = calculateStreak(completionDays);
      const longestStreak = Math.max(prev.longestStreak || 0, streak);
      return { ...prev, completionDays, longestStreak };
    });
  }, [setGameState]);

  const recordChallengeJoined = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      challengesJoined: prev.challengesJoined + 1,
    }));
  }, [setGameState]);

  const recordChallengeCompleted = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      challengesCompleted: prev.challengesCompleted + 1,
    }));
  }, [setGameState]);

  const recordChallengeDayCompleted = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      challengeDaysCompleted: prev.challengeDaysCompleted + 1,
    }));
  }, [setGameState]);

  const recordRewardOpened = useCallback((isLegendary = false) => {
    setGameState(prev => ({
      ...prev,
      rewardsOpened: prev.rewardsOpened + 1,
      hasLegendaryReward: prev.hasLegendaryReward || isLegendary,
    }));
  }, [setGameState]);

  const unlockAchievement = useCallback((achievementId) => {
    setGameState(prev => {
      if (prev.unlockedAchievements.includes(achievementId)) return prev;
      const achievement = ACHIEVEMENTS.find(a => a.id === achievementId);
      return {
        ...prev,
        unlockedAchievements: [...prev.unlockedAchievements, achievementId],
        xp: prev.xp + (achievement?.xpReward || 0),
      };
    });
  }, [setGameState]);

  const equipItem = useCallback((type, itemId) => {
    setGameState(prev => {
      const key = type === 'badge' ? 'equippedBadge' : type === 'title' ? 'equippedTitle' : 'equippedFrame';
      return { ...prev, [key]: prev[key] === itemId ? null : itemId };
    });
  }, [setGameState]);

  const checkAchievements = useCallback(() => {
    const newlyUnlocked = [];
    const state = gameState;
    const currentStreak = calculateStreak(state.completionDays || []);
    const currentRank = getRankForXP(state.xp);

    ACHIEVEMENTS.forEach(a => {
      if (state.unlockedAchievements.includes(a.id)) return;
      const c = a.condition;
      let unlocked = false;

      switch (c.type) {
        case 'habits_completed': unlocked = state.totalHabitsCompleted >= c.value; break;
        case 'habits_created': unlocked = state.totalHabitsCreated >= c.value; break;
        case 'streak': unlocked = currentStreak >= c.value; break;
        case 'perfect_days': unlocked = state.perfectDays >= c.value; break;
        case 'perfect_day': unlocked = state.perfectDays >= c.value; break;
        case 'challenges_joined': unlocked = state.challengesJoined >= c.value; break;
        case 'challenges_completed': unlocked = state.challengesCompleted >= c.value; break;
        case 'challenge_days': unlocked = state.challengeDaysCompleted >= c.value; break;
        case 'rewards_opened': unlocked = state.rewardsOpened >= c.value; break;
        case 'legendary_reward': unlocked = state.hasLegendaryReward; break;
        case 'login_days': unlocked = (state.loginDays || []).length >= c.value; break;
        case 'rank':
          const rankIdx = RANKS.findIndex(r => r.id === c.value);
          const currentIdx = RANKS.findIndex(r => r.id === currentRank.id);
          unlocked = currentIdx >= rankIdx;
          break;
        default: break;
      }

      if (unlocked) newlyUnlocked.push(a.id);
    });

    newlyUnlocked.forEach(id => unlockAchievement(id));
    return newlyUnlocked.map(id => ACHIEVEMENTS.find(a => a.id === id));
  }, [gameState, unlockAchievement]);

  const currentStreak = calculateStreak(gameState.completionDays || []);
  const xpProgress = getXPProgress(gameState.xp);

  return {
    gameState,
    setGameState,
    addXP,
    recordLogin,
    recordHabitComplete,
    recordHabitCreated,
    recordPerfectDay,
    recordCompletionDay,
    recordChallengeJoined,
    recordChallengeCompleted,
    recordChallengeDayCompleted,
    recordRewardOpened,
    unlockAchievement,
    equipItem,
    checkAchievements,
    currentStreak,
    xpProgress,
  };
}
