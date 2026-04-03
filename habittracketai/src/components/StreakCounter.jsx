import { Flame } from 'lucide-react';

export default function StreakCounter({ streak = 0, label = 'Day Streak' }) {
  const isHot = streak >= 7;
  const isBlazing = streak >= 30;

  return (
    <div className={`streak-counter ${isHot ? 'hot' : ''} ${isBlazing ? 'blazing' : ''}`}>
      <div className="streak-flame-wrap">
        <Flame size={24} className="streak-flame-icon" />
        {isHot && <div className="streak-pulse" />}
      </div>
      <div className="streak-info">
        <span className="streak-number">{streak}</span>
        <span className="streak-label">Gün</span>
      </div>
    </div>
  );
}
