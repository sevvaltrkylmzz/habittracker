import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, ChevronRight, Gift, Trophy } from 'lucide-react';
import ProgressRing from '../components/ProgressRing';
import XPBar from '../components/XPBar';
import StreakCounter from '../components/StreakCounter';
import HabitCard from '../components/HabitCard';
import Confetti from '../components/Confetti';
import Toast from '../components/Toast';
import EmptyState from '../components/EmptyState';
import { useHabits } from '../hooks/useHabits';
import { useGameState } from '../hooks/useGameState';
import { useChallenges } from '../hooks/useChallenges';
import { useRewards } from '../hooks/useRewards';
import { getFormattedDate, getGreeting } from '../utils/dateUtils';
import { getHabitXP } from '../utils/xpCalculator';
import { getDailyQuote } from '../data/quotes';
import { CHALLENGE_CATALOG } from '../data/sampleChallenges';

export default function HomePage() {
  const navigate = useNavigate();
  const { habits, isHabitCompletedToday, getHabitProgress, completeHabit, incrementHabit, getTodayCompletedCount, getTodayTotalCount } = useHabits();
  const { gameState, addXP, recordHabitComplete, recordPerfectDay, recordCompletionDay, recordLogin, checkAchievements, xpProgress, currentStreak } = useGameState();
  const { activeChallenges } = useChallenges();
  const { canClaimDaily } = useRewards();

  const [showConfetti, setShowConfetti] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: '', icon: '✨' });
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const p = localStorage.getItem('habittracker_profile');
    if (p) setProfile(JSON.parse(p));
    recordLogin();
  }, [recordLogin]);

  const completedCount = getTodayCompletedCount();
  const totalCount = getTodayTotalCount();
  const dayProgress = totalCount > 0 ? completedCount / totalCount : 0;
  const isPerfectDay = totalCount > 0 && completedCount === totalCount;
  const quote = getDailyQuote();
  const activeHabits = habits.filter(h => !h.paused);

  const handleCompleteHabit = useCallback((habitId) => {
    const habit = habits.find(h => h.id === habitId);
    if (!habit || isHabitCompletedToday(habit)) return;

    completeHabit(habitId, habit.target || 1);
    const xp = getHabitXP(habit);
    addXP(xp);
    recordHabitComplete();
    recordCompletionDay();

    setToast({ visible: true, message: `+${xp} XP kazanıldı!`, icon: '⚡' });

    // Check if perfect day after this completion
    const newCompleted = getTodayCompletedCount() + 1;
    if (newCompleted === totalCount && totalCount > 0) {
      setTimeout(() => {
        setShowConfetti(true);
        recordPerfectDay(totalCount);
        setToast({ visible: true, message: 'Mükemmel Gün! 🎉 Bonus XP kazanıldı!', icon: '🏆' });
        setTimeout(() => setShowConfetti(false), 3500);
      }, 500);
    }

    const newAchievements = checkAchievements();
    if (newAchievements.length > 0) {
      setTimeout(() => {
        setToast({ visible: true, message: `Başarı Kilidi Açıldı: ${newAchievements[0].name}!`, icon: newAchievements[0].icon });
      }, 1500);
    }
  }, [habits, isHabitCompletedToday, completeHabit, addXP, recordHabitComplete, recordCompletionDay, getTodayCompletedCount, totalCount, recordPerfectDay, checkAchievements]);

  const handleIncrementHabit = useCallback((habitId, amount) => {
    const habit = habits.find(h => h.id === habitId);
    if (!habit) return;

    const progress = getHabitProgress(habit);
    const wasCompleted = progress.completed;

    incrementHabit(habitId, amount);

    if (!wasCompleted && progress.value + amount >= habit.target) {
      const xp = getHabitXP(habit);
      addXP(xp);
      recordHabitComplete();
      recordCompletionDay();
      setToast({ visible: true, message: `+${xp} XP kazanıldı!`, icon: '⚡' });

      const newCompleted = getTodayCompletedCount() + 1;
      if (newCompleted === totalCount && totalCount > 0) {
        setTimeout(() => {
          setShowConfetti(true);
          recordPerfectDay(totalCount);
          setToast({ visible: true, message: 'Mükemmel Gün! 🎉 Bonus XP kazanıldı!', icon: '🏆' });
          setTimeout(() => setShowConfetti(false), 3500);
        }, 500);
      }

      const newAchievements = checkAchievements();
      if (newAchievements.length > 0) {
        setTimeout(() => {
          setToast({ visible: true, message: `Başarı Kilidi Açıldı: ${newAchievements[0].name}!`, icon: newAchievements[0].icon });
        }, 1500);
      }
    }
  }, [habits, getHabitProgress, incrementHabit, addXP, recordHabitComplete, recordCompletionDay, getTodayCompletedCount, totalCount, recordPerfectDay, checkAchievements]);

  return (
    <div className="page home-page">
      <Confetti active={showConfetti} />
      <Toast {...toast} onHide={() => setToast(t => ({ ...t, visible: false }))} />

      {/* Header */}
      <div className="home-header">
        <div className="home-greeting">
          <h1 className="greeting-text">{getGreeting()}, {profile?.name || 'Şampiyon'} 👋</h1>
          <p className="greeting-date">{getFormattedDate()}</p>
        </div>
        <div className="home-header-right">
          <StreakCounter streak={currentStreak} />
        </div>
      </div>

      {/* XP Bar */}
      <XPBar xpProgress={xpProgress} />

      {/* Daily Progress Ring */}
      <div className="home-progress-section">
        <div className="home-progress-ring-wrap">
          <ProgressRing progress={dayProgress} size={120} strokeWidth={10} color={isPerfectDay ? '#22c55e' : '#6366f1'}>
            <div className="progress-ring-inner">
              <span className="progress-pct">{Math.round(dayProgress * 100)}%</span>
              <span className="progress-sub">Bugün</span>
            </div>
          </ProgressRing>
        </div>
        <div className="home-progress-stats">
          <div className="stat-item">
            <span className="stat-value">{completedCount}</span>
            <span className="stat-label">Tamamlanan</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-value">{totalCount - completedCount}</span>
            <span className="stat-label">Kalan</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-value">{gameState.xp}</span>
            <span className="stat-label">Toplam XP</span>
          </div>
        </div>
      </div>

      {/* Daily Reward Banner */}
      {canClaimDaily() && (
        <div className="daily-reward-banner" onClick={() => navigate('/rewards')}>
          <Gift size={24} className="reward-banner-icon" />
          <div className="reward-banner-text">
            <span className="reward-banner-title">Günlük Gizemli Ödül!</span>
            <span className="reward-banner-sub">Ödülünü almak için dokun</span>
          </div>
          <ChevronRight size={20} />
        </div>
      )}

      {/* Quote of the Day */}
      <div className="quote-card">
        <p className="quote-text">"{quote.text}"</p>
        <span className="quote-author">— {quote.author}</span>
      </div>

      {/* Today's Habits */}
      <div className="section-header">
        <h2 className="section-title">Bugünün Alışkanlıkları</h2>
        <button className="section-action" onClick={() => navigate('/habits/new')}>
          <Plus size={18} /> Ekle
        </button>
      </div>

      {activeHabits.length === 0 ? (
        <EmptyState
          icon="🎯"
          title="Henüz alışkanlık yok"
          message="Efsaneni inşa etmeye başla. İlk alışkanlığını oluştur!"
          actionLabel="Alışkanlık Oluştur"
          onAction={() => navigate('/habits/new')}
        />
      ) : (
        <div className="habits-list">
          {activeHabits.map(habit => (
            <HabitCard
              key={habit.id}
              habit={habit}
              progress={getHabitProgress(habit)}
              onComplete={handleCompleteHabit}
              onIncrement={handleIncrementHabit}
            />
          ))}
        </div>
      )}

      {/* Perfect Day State */}
      {isPerfectDay && (
        <div className="perfect-day-banner">
          <span className="perfect-day-emoji">🏆</span>
          <div>
            <h3 className="perfect-day-title">Mükemmel Gün!</h3>
            <p className="perfect-day-text">Tüm alışkanlıklar tamamlandı. Durdurulamazsın.</p>
          </div>
        </div>
      )}

      {/* Active Challenges */}
      {activeChallenges.length > 0 && (
        <>
          <div className="section-header">
            <h2 className="section-title">Aktif Meydan Okumalar</h2>
            <button className="section-action" onClick={() => navigate('/challenges')}>
              Tümünü Gör <ChevronRight size={16} />
            </button>
          </div>
          {activeChallenges.slice(0, 2).map(enrollment => {
            const challenge = CHALLENGE_CATALOG.find(c => c.id === enrollment.id);
            if (!challenge) return null;
            const progress = enrollment.completedDays.length / challenge.duration;
            return (
              <div key={enrollment.id} className="active-challenge-card" onClick={() => navigate(`/challenges/${challenge.id}`)} style={{ '--card-color': challenge.color }}>
                <div className="active-challenge-left">
                  <span className="active-challenge-emoji">{challenge.emoji}</span>
                  <div>
                    <h3 className="active-challenge-name">{challenge.name}</h3>
                    <span className="active-challenge-day">Gün {enrollment.completedDays.length} / {challenge.duration}</span>
                  </div>
                </div>
                <ProgressRing progress={progress} size={48} strokeWidth={4} color={challenge.color}>
                  <span style={{ fontSize: '0.65rem', fontWeight: 700 }}>{Math.round(progress * 100)}%</span>
                </ProgressRing>
              </div>
            );
          })}
        </>
      )}

      {/* Recent Achievements */}
      {gameState.unlockedAchievements.length > 0 && (
        <div className="section-header" style={{ marginTop: '0.5rem' }}>
          <h2 className="section-title">Son Başarılar</h2>
          <button className="section-action" onClick={() => navigate('/rewards')}>
            <Trophy size={16} /> Tümü
          </button>
        </div>
      )}
    </div>
  );
}
