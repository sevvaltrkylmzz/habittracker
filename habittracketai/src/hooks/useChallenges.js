import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { getTodayKey, getDateKey } from '../utils/dateUtils';
import { CHALLENGE_CATALOG } from '../data/sampleChallenges';

export function useChallenges() {
  const [activeChallenges, setActiveChallenges] = useLocalStorage('ht_active_challenges', []);
  const [challengeProgress, setChallengeProgress] = useLocalStorage('ht_challenge_progress', {});
  const [completedChallenges, setCompletedChallenges] = useLocalStorage('ht_completed_challenges', []);

  const joinChallenge = useCallback((challengeId) => {
    const challenge = CHALLENGE_CATALOG.find(c => c.id === challengeId);
    if (!challenge) return null;
    if (activeChallenges.find(c => c.id === challengeId)) return null;

    const enrollment = {
      id: challengeId,
      startDate: getTodayKey(),
      currentDay: 1,
      completedDays: [],
      milestonesReached: [],
    };

    setActiveChallenges(prev => [...prev, enrollment]);
    return enrollment;
  }, [activeChallenges, setActiveChallenges]);

  const leaveChallenge = useCallback((challengeId) => {
    setActiveChallenges(prev => prev.filter(c => c.id !== challengeId));
    setChallengeProgress(prev => {
      const newProgress = { ...prev };
      Object.keys(newProgress).forEach(key => {
        if (key.startsWith(challengeId + '_')) delete newProgress[key];
      });
      return newProgress;
    });
  }, [setActiveChallenges, setChallengeProgress]);

  const completeChallengeTask = useCallback((challengeId, taskId) => {
    const today = getTodayKey();
    const key = `${challengeId}_${today}_${taskId}`;
    setChallengeProgress(prev => ({
      ...prev,
      [key]: { completed: true, completedAt: Date.now() },
    }));
  }, [setChallengeProgress]);

  const isChallengeTaskCompleted = useCallback((challengeId, taskId) => {
    const today = getTodayKey();
    const key = `${challengeId}_${today}_${taskId}`;
    return !!challengeProgress[key]?.completed;
  }, [challengeProgress]);

  const getChallengeTasksCompletedToday = useCallback((challengeId) => {
    const today = getTodayKey();
    const challenge = CHALLENGE_CATALOG.find(c => c.id === challengeId);
    if (!challenge) return 0;
    return challenge.dailyTasks.filter(t =>
      challengeProgress[`${challengeId}_${today}_${t.id}`]?.completed
    ).length;
  }, [challengeProgress]);

  const areAllChallengeTasksDone = useCallback((challengeId) => {
    const challenge = CHALLENGE_CATALOG.find(c => c.id === challengeId);
    if (!challenge) return false;
    return getChallengeTasksCompletedToday(challengeId) === challenge.dailyTasks.length;
  }, [getChallengeTasksCompletedToday]);

  const recordChallengeDay = useCallback((challengeId) => {
    const today = getTodayKey();
    setActiveChallenges(prev => prev.map(c => {
      if (c.id !== challengeId) return c;
      if (c.completedDays.includes(today)) return c;

      const completedDays = [...c.completedDays, today];
      const currentDay = completedDays.length;
      const challenge = CHALLENGE_CATALOG.find(ch => ch.id === challengeId);

      // Check milestones
      const newMilestones = [];
      if (challenge) {
        challenge.milestones.forEach(m => {
          if (currentDay >= m.day && !c.milestonesReached.includes(m.day)) {
            newMilestones.push(m.day);
          }
        });
      }

      const updated = {
        ...c,
        completedDays,
        currentDay,
        milestonesReached: [...c.milestonesReached, ...newMilestones],
      };

      // Check if challenge is complete
      if (challenge && currentDay >= challenge.duration) {
        setCompletedChallenges(prev => [...prev, {
          id: challengeId,
          completedAt: Date.now(),
          totalDays: currentDay,
        }]);
        // Remove from active after state update
        setTimeout(() => {
          setActiveChallenges(p => p.filter(ac => ac.id !== challengeId));
        }, 100);
      }

      return updated;
    }));
  }, [setActiveChallenges, setCompletedChallenges]);

  const getActiveChallenge = useCallback((challengeId) => {
    return activeChallenges.find(c => c.id === challengeId);
  }, [activeChallenges]);

  const getChallengeInfo = useCallback((challengeId) => {
    return CHALLENGE_CATALOG.find(c => c.id === challengeId);
  }, []);

  const getDaysInChallenge = useCallback((challengeId) => {
    const active = activeChallenges.find(c => c.id === challengeId);
    if (!active) return 0;
    return active.completedDays.length;
  }, [activeChallenges]);

  return {
    activeChallenges,
    completedChallenges,
    challengeProgress,
    joinChallenge,
    leaveChallenge,
    completeChallengeTask,
    isChallengeTaskCompleted,
    getChallengeTasksCompletedToday,
    areAllChallengeTasksDone,
    recordChallengeDay,
    getActiveChallenge,
    getChallengeInfo,
    getDaysInChallenge,
  };
}
