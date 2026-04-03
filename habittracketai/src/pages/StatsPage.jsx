import { useState } from 'react';
import { useGameState } from '../hooks/useGameState';
import { useHabits } from '../hooks/useHabits';
import { useChallenges } from '../hooks/useChallenges';
import { getLastNDays, getDayOfWeek, getTodayKey } from '../utils/dateUtils';
import { ACHIEVEMENTS } from '../data/achievements';

const PERIODS = ['Hafta', 'Ay', 'Tüm Zamanlar'];

export default function StatsPage() {
  const [period, setPeriod] = useState('Hafta');
  const { gameState, xpProgress, currentStreak } = useGameState();
  const { habits, completions } = useHabits();
  const { completedChallenges } = useChallenges();

  const completionDays = gameState.completionDays || [];
  const last7 = getLastNDays(7);
  const last30 = getLastNDays(30);

  // Calculate weekly completion rates
  const weeklyData = last7.map(day => {
    const dayCompletions = Object.keys(completions).filter(k => k.endsWith('_' + day)).length;
    const activeCount = habits.filter(h => !h.paused).length || 1;
    return {
      day: getDayOfWeek(day),
      date: day,
      completions: dayCompletions,
      rate: Math.min(100, Math.round((dayCompletions / activeCount) * 100)),
      isToday: day === getTodayKey(),
    };
  });

  const monthlyRate = last30.filter(d => completionDays.includes(d)).length;
  const weeklyRate = last7.filter(d => completionDays.includes(d)).length;

  const totalCompletions = gameState.totalHabitsCompleted;
  const totalPerfectDays = gameState.perfectDays;

  return (
    <div className="page stats-page">
      <div className="page-header-simple">
        <h1 className="page-title-main">İstatistikler</h1>
        <p className="page-subtitle">Gelişimini takip et. Motivasyonunu koru.</p>
      </div>

      {/* Period Toggle */}
      <div className="period-toggle">
        {PERIODS.map(p => (
          <button key={p} className={`period-btn ${period === p ? 'active' : ''}`} onClick={() => setPeriod(p)}>
            {p}
          </button>
        ))}
      </div>

      {/* Key Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-card-icon">🔥</span>
          <span className="stat-card-value">{currentStreak}</span>
          <span className="stat-card-label">Mevcut Seri</span>
        </div>
        <div className="stat-card">
          <span className="stat-card-icon">⚡</span>
          <span className="stat-card-value">{gameState.xp}</span>
          <span className="stat-card-label">Toplam XP</span>
        </div>
        <div className="stat-card">
          <span className="stat-card-icon">✅</span>
          <span className="stat-card-value">{totalCompletions}</span>
          <span className="stat-card-label">Biten Alışkanlık</span>
        </div>
        <div className="stat-card">
          <span className="stat-card-icon">🏆</span>
          <span className="stat-card-value">{totalPerfectDays}</span>
          <span className="stat-card-label">Mükemmel Gün</span>
        </div>
      </div>

      {/* Weekly Bar Chart */}
      <div className="stats-section">
        <h2 className="stats-section-title">Bu Hafta</h2>
        <div className="bar-chart">
          {weeklyData.map(d => (
            <div key={d.date} className={`bar-column ${d.isToday ? 'today' : ''}`}>
              <div className="bar-fill-wrap">
                <div className="bar-fill" style={{ height: `${Math.max(d.rate, 4)}%` }} />
              </div>
              <span className="bar-label">{d.day}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Consistency */}
      <div className="stats-section">
        <h2 className="stats-section-title">Tutarlılık</h2>
        <div className="consistency-row">
          <div className="consistency-item">
            <div className="consistency-ring">
              <svg width="70" height="70">
                <circle cx="35" cy="35" r="30" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="6" />
                <circle cx="35" cy="35" r="30" fill="none" stroke="#6366f1" strokeWidth="6" strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 30}`}
                  strokeDashoffset={`${2 * Math.PI * 30 * (1 - weeklyRate / 7)}`}
                  transform="rotate(-90 35 35)" />
              </svg>
              <span className="consistency-value">{weeklyRate}/7</span>
            </div>
            <span className="consistency-label">Bu Hafta</span>
          </div>
          <div className="consistency-item">
            <div className="consistency-ring">
              <svg width="70" height="70">
                <circle cx="35" cy="35" r="30" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="6" />
                <circle cx="35" cy="35" r="30" fill="none" stroke="#22c55e" strokeWidth="6" strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 30}`}
                  strokeDashoffset={`${2 * Math.PI * 30 * (1 - monthlyRate / 30)}`}
                  transform="rotate(-90 35 35)" />
              </svg>
              <span className="consistency-value">{monthlyRate}/30</span>
            </div>
            <span className="consistency-label">Bu Ay</span>
          </div>
          <div className="consistency-item">
            <div className="consistency-ring">
              <svg width="70" height="70">
                <circle cx="35" cy="35" r="30" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="6" />
                <circle cx="35" cy="35" r="30" fill="none" stroke="#f59e0b" strokeWidth="6" strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 30}`}
                  strokeDashoffset={`${2 * Math.PI * 30 * (1 - Math.min(gameState.longestStreak || 0, 100) / 100)}`}
                  transform="rotate(-90 35 35)" />
              </svg>
              <span className="consistency-value">{gameState.longestStreak || 0}</span>
            </div>
            <span className="consistency-label">En İyi Seri</span>
          </div>
        </div>
      </div>

      {/* Heatmap */}
      <div className="stats-section">
        <h2 className="stats-section-title">30 Günlük Isı Haritası</h2>
        <div className="heatmap-grid">
          {last30.map(day => {
            const isCompleted = completionDays.includes(day);
            const isToday = day === getTodayKey();
            return (
              <div key={day} className={`heatmap-cell ${isCompleted ? 'active' : ''} ${isToday ? 'today' : ''}`} title={day} />
            );
          })}
        </div>
      </div>

      {/* Achievements Progress */}
      <div className="stats-section">
        <h2 className="stats-section-title">Başarılar</h2>
        <div className="achievement-progress-bar-wrap">
          <div className="achievement-progress-bar">
            <div className="achievement-progress-fill" style={{ width: `${(gameState.unlockedAchievements.length / ACHIEVEMENTS.length) * 100}%` }} />
          </div>
          <span className="achievement-progress-text">{gameState.unlockedAchievements.length} / {ACHIEVEMENTS.length} açıldı</span>
        </div>
      </div>

      {/* Rank */}
      <div className="stats-section">
        <h2 className="stats-section-title">Rütbe İlerlemesi</h2>
        <div className="rank-progress-display">
          <span className="rank-current-icon">{xpProgress.rank.icon}</span>
          <span className="rank-current-name" style={{ color: xpProgress.rank.color }}>{xpProgress.rank.name}</span>
          {xpProgress.nextRank && (
            <>
              <span className="rank-arrow">→</span>
              <span className="rank-next-icon">{xpProgress.nextRank.icon}</span>
              <span className="rank-next-name" style={{ color: xpProgress.nextRank.color }}>{xpProgress.nextRank.name}</span>
            </>
          )}
        </div>
      </div>

      {/* Challenges */}
      <div className="stats-section">
        <h2 className="stats-section-title">Biten Meydan Okumalar</h2>
        <div className="stat-card single">
          <span className="stat-card-icon">🏅</span>
          <span className="stat-card-value">{completedChallenges.length}</span>
          <span className="stat-card-label">Tamamlanan Meydan Okumalar</span>
        </div>
      </div>
    </div>
  );
}
