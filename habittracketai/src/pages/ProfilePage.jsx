import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Settings, ChevronRight, Edit3 } from 'lucide-react';
import XPBar from '../components/XPBar';
import StreakCounter from '../components/StreakCounter';
import AchievementBadge from '../components/AchievementBadge';
import { useGameState } from '../hooks/useGameState';
import { useHabits } from '../hooks/useHabits';
import { useChallenges } from '../hooks/useChallenges';
import { ACHIEVEMENTS } from '../data/achievements';
import { REWARD_POOL } from '../data/rewards';
import { getLastNDays, getTodayKey } from '../utils/dateUtils';

export default function ProfilePage() {
  const navigate = useNavigate();
  const { gameState, xpProgress, currentStreak } = useGameState();
  const { habits } = useHabits();
  const { activeChallenges, completedChallenges } = useChallenges();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const p = localStorage.getItem('habittracker_profile');
    if (p) setProfile(JSON.parse(p));
  }, []);

  const equippedTitle = gameState.equippedTitle
    ? REWARD_POOL.find(r => r.id === gameState.equippedTitle)?.titleText
    : null;

  const equippedBadge = gameState.equippedBadge
    ? REWARD_POOL.find(r => r.id === gameState.equippedBadge)?.icon
    : null;

  const last30Days = getLastNDays(30);
  const completionDates = gameState.completionDays || [];

  const handleLogout = () => {
    localStorage.removeItem('habittracker_user');
    navigate('/login');
  };

  const unlockedAchievements = ACHIEVEMENTS.filter(a => gameState.unlockedAchievements.includes(a.id));

  return (
    <div className="page profile-page-view">
      {/* Profile Header */}
      <div className="profile-header-section">
        <div className="profile-avatar-wrap">
          <div className="profile-avatar-large" style={{ borderColor: xpProgress.rank.color }}>
            {profile?.avatar || '😎'}
          </div>
          <div className="profile-rank-badge-large" style={{ background: xpProgress.rank.color }}>
            {xpProgress.rank.icon}
          </div>
        </div>
        <h1 className="profile-display-name">{profile?.name || 'Şampiyon'}</h1>
        {equippedTitle && <span className="profile-title-text">{equippedTitle}</span>}
        {equippedBadge && <span className="profile-equipped-badge">{equippedBadge}</span>}

        <div className="profile-quick-stats">
          <StreakCounter streak={currentStreak} />
          <div className="stat-item">
            <span className="stat-value">{gameState.longestStreak || 0}</span>
            <span className="stat-label">En İyi Seri</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{gameState.totalHabitsCompleted}</span>
            <span className="stat-label">Tamamlanan</span>
          </div>
        </div>
      </div>

      {/* XP */}
      <XPBar xpProgress={xpProgress} />

      {/* Hobbies */}
      {profile?.hobbies?.length > 0 && (
        <div className="profile-section">
          <h2 className="profile-section-title">Hobiler & İlgi Alanları</h2>
          <div className="profile-hobbies">
            {profile.hobbies.map(h => (
              <span key={h} className="hobby-pill">{h}</span>
            ))}
          </div>
        </div>
      )}

      {/* Heatmap */}
      <div className="profile-section">
        <h2 className="profile-section-title">Son 30 Gün</h2>
        <div className="heatmap-grid">
          {last30Days.map(day => {
            const isCompleted = completionDates.includes(day);
            const isToday = day === getTodayKey();
            return (
              <div
                key={day}
                className={`heatmap-cell ${isCompleted ? 'active' : ''} ${isToday ? 'today' : ''}`}
                title={day}
              />
            );
          })}
        </div>
      </div>

      {/* Active Habits */}
      <div className="profile-section">
        <h2 className="profile-section-title">Aktif Alışkanlıklar</h2>
        <div className="profile-habits-list">
          {habits.filter(h => !h.paused).slice(0, 5).map(h => (
            <div key={h.id} className="profile-habit-item">
              <span>{h.icon} {h.name}</span>
            </div>
          ))}
          {habits.filter(h => !h.paused).length === 0 && <p className="muted-text">Aktif alışkanlık yok</p>}
        </div>
      </div>

      {/* Challenges */}
      <div className="profile-section">
        <h2 className="profile-section-title">Meydan Okumalar</h2>
        <div className="profile-challenges-summary">
          <div className="stat-item">
            <span className="stat-value">{activeChallenges.length}</span>
            <span className="stat-label">Aktif</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{completedChallenges.length}</span>
            <span className="stat-label">Tamamlanan</span>
          </div>
        </div>
      </div>

      {/* Achievements Showcase */}
      {unlockedAchievements.length > 0 && (
        <div className="profile-section">
          <h2 className="profile-section-title">Başarılar ({unlockedAchievements.length}/{ACHIEVEMENTS.length})</h2>
          <div className="profile-achievements-row">
            {unlockedAchievements.slice(0, 8).map(a => (
              <AchievementBadge key={a.id} achievement={a} unlocked compact />
            ))}
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="profile-actions">
        <button className="profile-action-btn" onClick={() => navigate('/settings')}>
          <Settings size={18} /> Ayarlar <ChevronRight size={16} />
        </button>
        <button className="profile-action-btn" onClick={() => navigate('/setup')}>
          <Edit3 size={18} /> Profili Düzenle <ChevronRight size={16} />
        </button>
        <button className="profile-action-btn logout" onClick={handleLogout}>
          <LogOut size={18} /> Çıkış Yap
        </button>
      </div>
    </div>
  );
}
