import { Clock, Zap, ChevronRight } from 'lucide-react';

export default function ChallengeCard({ challenge, enrollment, onClick }) {
  const isActive = !!enrollment;
  const daysCompleted = enrollment?.completedDays?.length || 0;
  const progress = isActive ? daysCompleted / challenge.duration : 0;

  return (
    <div className="challenge-card" onClick={onClick} style={{ '--card-color': challenge.color }}>
      <div className="challenge-card-header" style={{ background: challenge.gradient }}>
        <span className="challenge-emoji">{challenge.emoji}</span>
        <div className="challenge-badge-row">
          <span className={`difficulty-badge ${challenge.difficulty}`}>{challenge.difficulty}</span>
          <span className="challenge-duration"><Clock size={12} /> {challenge.duration} gün</span>
        </div>
      </div>
      <div className="challenge-card-body">
        <h3 className="challenge-card-title">{challenge.name}</h3>
        <p className="challenge-card-desc">{challenge.description.slice(0, 80)}...</p>
        {isActive ? (
          <div className="challenge-active-progress">
            <div className="challenge-progress-bar">
              <div className="challenge-progress-fill" style={{ width: `${progress * 100}%`, background: challenge.color }} />
            </div>
            <span className="challenge-day-counter">Gün {daysCompleted} / {challenge.duration}</span>
          </div>
        ) : (
          <div className="challenge-card-footer">
            <span className="challenge-xp-label"><Zap size={14} /> {challenge.totalXP} XP</span>
            <span className="challenge-view-btn">İncele <ChevronRight size={14} /></span>
          </div>
        )}
      </div>
    </div>
  );
}
