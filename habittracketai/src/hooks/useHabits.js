import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { getTodayKey } from '../utils/dateUtils';

export function useHabits() {
  const [habits, setHabits] = useLocalStorage('ht_habits', []);
  const [completions, setCompletions] = useLocalStorage('ht_completions', {});

  const addHabit = useCallback((habit) => {
    const newHabit = {
      ...habit,
      id: 'h_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
      createdAt: Date.now(),
      paused: false,
    };
    setHabits(prev => [...prev, newHabit]);
    return newHabit;
  }, [setHabits]);

  const updateHabit = useCallback((id, updates) => {
    setHabits(prev => prev.map(h => h.id === id ? { ...h, ...updates } : h));
  }, [setHabits]);

  const deleteHabit = useCallback((id) => {
    setHabits(prev => prev.filter(h => h.id !== id));
  }, [setHabits]);

  const togglePause = useCallback((id) => {
    setHabits(prev => prev.map(h => h.id === id ? { ...h, paused: !h.paused } : h));
  }, [setHabits]);

  const getCompletion = useCallback((habitId, dateKey) => {
    const key = `${habitId}_${dateKey || getTodayKey()}`;
    return completions[key] || null;
  }, [completions]);

  const completeHabit = useCallback((habitId, value = 1) => {
    const today = getTodayKey();
    const key = `${habitId}_${today}`;
    setCompletions(prev => ({
      ...prev,
      [key]: {
        value,
        completedAt: Date.now(),
        dateKey: today,
      },
    }));
  }, [setCompletions]);

  const incrementHabit = useCallback((habitId, incrementBy = 1) => {
    const today = getTodayKey();
    const key = `${habitId}_${today}`;
    setCompletions(prev => {
      const current = prev[key]?.value || 0;
      return {
        ...prev,
        [key]: {
          value: current + incrementBy,
          completedAt: Date.now(),
          dateKey: today,
        },
      };
    });
  }, [setCompletions]);

  const isHabitCompletedToday = useCallback((habit) => {
    const today = getTodayKey();
    const key = `${habit.id}_${today}`;
    const comp = completions[key];
    if (!comp) return false;
    if (habit.completionType === 'boolean') return comp.value >= 1;
    return comp.value >= habit.target;
  }, [completions]);

  const getHabitProgress = useCallback((habit) => {
    const today = getTodayKey();
    const key = `${habit.id}_${today}`;
    const comp = completions[key];
    if (!comp) return { value: 0, target: habit.target, percentage: 0, completed: false };
    const percentage = Math.min(100, Math.round((comp.value / habit.target) * 100));
    return {
      value: comp.value,
      target: habit.target,
      percentage,
      completed: comp.value >= habit.target,
    };
  }, [completions]);

  const getTodayCompletedCount = useCallback(() => {
    const activeHabits = habits.filter(h => !h.paused);
    return activeHabits.filter(h => isHabitCompletedToday(h)).length;
  }, [habits, isHabitCompletedToday]);

  const getTodayTotalCount = useCallback(() => {
    return habits.filter(h => !h.paused).length;
  }, [habits]);

  const getCompletionDatesForHabit = useCallback((habitId) => {
    const dates = [];
    Object.keys(completions).forEach(key => {
      if (key.startsWith(habitId + '_')) {
        const habit = habits.find(h => h.id === habitId);
        const comp = completions[key];
        if (habit && comp) {
          if (habit.completionType === 'boolean' && comp.value >= 1) {
            dates.push(comp.dateKey);
          } else if (comp.value >= habit.target) {
            dates.push(comp.dateKey);
          }
        }
      }
    });
    return dates;
  }, [completions, habits]);

  const getAllCompletionDates = useCallback(() => {
    const dateMap = {};
    const today = getTodayKey();
    habits.filter(h => !h.paused).forEach(habit => {
      Object.keys(completions).forEach(key => {
        if (key.startsWith(habit.id + '_')) {
          const comp = completions[key];
          if (!comp) return;
          const dateKey = comp.dateKey;
          if (!dateMap[dateKey]) dateMap[dateKey] = { total: 0, completed: 0 };
          dateMap[dateKey].total++;
          const isComplete = habit.completionType === 'boolean'
            ? comp.value >= 1
            : comp.value >= habit.target;
          if (isComplete) dateMap[dateKey].completed++;
        }
      });
    });
    return dateMap;
  }, [habits, completions]);

  return {
    habits,
    setHabits,
    completions,
    addHabit,
    updateHabit,
    deleteHabit,
    togglePause,
    getCompletion,
    completeHabit,
    incrementHabit,
    isHabitCompletedToday,
    getHabitProgress,
    getTodayCompletedCount,
    getTodayTotalCount,
    getCompletionDatesForHabit,
    getAllCompletionDates,
  };
}
